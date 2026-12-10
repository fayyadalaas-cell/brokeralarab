import "server-only";

import {
  getCalendarDatabase,
} from "./database";

import {
  fetchTickAtlasCandles,
  MARKET_SYMBOLS,
  type MarketSymbol,
} from "./tickatlas-market-provider";

import {
  storeTickAtlasCandles,
} from "./tickatlas-market-storage";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const TABLE = "economic_market_archive_jobs";

const MINUTE = 60_000;
const MAX_FINAL_ATTEMPTS = 3;

const MAX_JOBS_PER_RUN = 12;

const MAX_API_REQUESTS = 3;
const MAX_ARCHIVE_RUNTIME_MS = 25000;

const CHECKPOINTS = [
  1,
  5,
  15,
  30,
  60,
  120,
];

// ==========================================
// TYPES
// ==========================================

interface ArchiveJob {

  event_key: string;

  data_provider: string;

  symbol: string;

  timeframe: string;

  event_datetime: string;

  window_start: string;

  window_end: string;

  next_run_at: string;

  expires_at: string;

  status: string;

  expected_candles: number;

  stored_candles: number;

  attempts: number;
  final_attempts: number;
  last_progress_at: string | null;

  api_requests: number;

}

interface MissingRange {

  from: number;

  to: number;

}

// ==========================================
// LOAD DUE ARCHIVE JOBS
// ==========================================

async function loadDueJobs(
  now: Date,
  eventKey?: string
): Promise<ArchiveJob[]> {

  const database = getCalendarDatabase();

  let query = database

    .from(TABLE)

    .select("*")

    .eq("data_provider", PROVIDER)

    .eq("timeframe", "M1")

    .in("status", [
      "pending",
      "partial",
    ])

    .lte(
      "next_run_at",
      now.toISOString()
    );

  if (eventKey) {

    query = query.eq(
      "event_key",
      eventKey
    );

  }

  const { data, error } = await query

    .order("expires_at", {
      ascending: true,
    })

    .order("event_key")

    .order("symbol")

    .limit(MAX_JOBS_PER_RUN);

  if (error) {

    throw new Error(
      `Market archive jobs lookup failed: ${error.message}`
    );

  }

  return (data ?? []) as ArchiveJob[];

}

// ==========================================
// LOAD EXISTING CLOSED CANDLES
// ==========================================

async function loadStoredTimes(

  symbol: string,

  from: number,

  to: number

): Promise<Set<number>> {

  const database = getCalendarDatabase();

  const { data, error } = await database

    .from("market_candles")

    .select("candle_time")

    .eq("data_provider", PROVIDER)

    .eq("symbol", symbol)

    .eq("timeframe", "M1")

    .eq("is_closed", true)

    .gte(
      "candle_time",
      new Date(from).toISOString()
    )

    .lt(
      "candle_time",
      new Date(to).toISOString()
    )

    .order("candle_time")

    .limit(500);

  if (error) {

    throw new Error(
      `Stored candles lookup failed: ${error.message}`
    );

  }

  return new Set(

    (data ?? []).map(
      row => Date.parse(row.candle_time)
    )

  );

}

// ==========================================
// FIND MISSING CANDLE RANGES
// ==========================================

export function findMissingCandleRanges(

  existing: Set<number>,

  from: number,

  to: number

): MissingRange[] {

  const ranges: MissingRange[] = [];

  let rangeStart: number | null = null;

  for (

    let timestamp = from;

    timestamp < to;

    timestamp += MINUTE

  ) {

    if (!existing.has(timestamp)) {

      if (rangeStart === null) {

        rangeStart = timestamp;

      }

    } else if (rangeStart !== null) {

      ranges.push({

        from: rangeStart,

        to: timestamp,

      });

      rangeStart = null;

    }

  }

  if (rangeStart !== null) {

    ranges.push({

      from: rangeStart,

      to,

    });

  }

  return ranges;

}

// ==========================================
// UPDATE ARCHIVE JOB
// ==========================================

async function updateArchiveJob(

  job: ArchiveJob,

  values: Record<string, unknown>

) {

  const database = getCalendarDatabase();

  const { error } = await database

    .from(TABLE)

    .update({

      ...values,

      updated_at:
        new Date().toISOString(),

    })

    .eq("event_key", job.event_key)

    .eq("data_provider", PROVIDER)

    .eq("symbol", job.symbol)

    .eq("timeframe", job.timeframe)

    .in("status", [
      "pending",
      "partial",
    ]);

  if (error) {

    throw new Error(
      `Market archive job update failed: ${error.message}`
    );

  }

}

// ==========================================
// CALCULATE NEXT CHECKPOINT
// ==========================================

function getNextCheckpoint(

  job: ArchiveJob,

  now: number

): string {

  const eventTime =

    Math.ceil(

      Date.parse(job.event_datetime) /
      MINUTE

    ) * MINUTE;

  const expiresAt =
    Date.parse(job.expires_at);

  for (const checkpoint of CHECKPOINTS) {

    const nextTime =

      eventTime +

      checkpoint * MINUTE +

      MINUTE;

    if (nextTime > now) {

      return new Date(

        Math.min(
          nextTime,
          expiresAt
        )

      ).toISOString();

    }

  }

  const retryDelay = Math.min(

    15 * Math.pow(
      2,
      Math.min(job.attempts, 4)
    ),

    120

  ) * MINUTE;

  return new Date(

    Math.min(

      now + retryDelay,

      expiresAt

    )

  ).toISOString();

}

// ==========================================
// PROCESS MARKET ARCHIVE JOBS
// ==========================================

export async function processMarketArchiveJobs(

  dryRun: boolean = true,

  now: Date = new Date(),

  requestLimit: number = MAX_API_REQUESTS,

  eventKey?: string

) {

  const archiveStartedMs = Date.now();

  const jobs = await loadDueJobs(
    now,
    eventKey
  );
  const nowMs = now.getTime();

  const latestClosedBoundary =

    Math.floor(nowMs / MINUTE) *
      MINUTE;

  let apiRequests = 0;

  let insertedCandles = 0;

  let updatedCandles = 0;

  let reusedCandles = 0;

  let completedJobs = 0;

  let partialJobs = 0;

  let unavailableJobs = 0;

  let deferredJobs = 0;

  let failedJobs = 0;

  let plannedRequests = 0;

  const details = [];

  for (const job of jobs) {

    let jobRequests = 0;

    try {

      const windowStart =
        Date.parse(job.window_start);

      const windowEnd =
        Date.parse(job.window_end);

      const expiresAt =
        Date.parse(job.expires_at);

      // ====================================
      // VERIFY CURRENT EVENT SCHEDULE
      // ====================================

      const database =
        getCalendarDatabase();

      const { data: currentEvent, error: eventError } =
        await database

          .from("economic_calendar_staging")

          .select(`
            event_datetime,
            data_stale,
            importance
          `)

          .eq("event_key", job.event_key)

          .eq("data_provider", PROVIDER)

          .maybeSingle();

      if (eventError) {
        throw eventError;
      }

      if (

        !currentEvent ||

        currentEvent.data_stale === true ||

        currentEvent.importance !== 3 ||

        Date.parse(
          currentEvent.event_datetime
        ) !==
        Date.parse(job.event_datetime)

      ) {

        deferredJobs++;

        details.push({

          eventKey: job.event_key,

          symbol: job.symbol,

          status: "schedule-review-required",

        });

        if (!dryRun) {

          await updateArchiveJob(job, {

            status: "cancelled",

            last_error:
              "Event schedule or eligibility changed",

          });

        }

        continue;

      }

      const availableEnd = Math.min(

        windowEnd,

        latestClosedBoundary

      );

      if (availableEnd <= windowStart) {

        deferredJobs++;

        continue;

      }

      // ====================================
      // REUSE STORED CANDLES
      // ====================================

      let existing = await loadStoredTimes(

        job.symbol,

        windowStart,

        availableEnd

      );

      reusedCandles += existing.size;

      // ====================================
      // IDENTIFY MISSING DATA
      // ====================================

      const missing = findMissingCandleRanges(

        existing,

        windowStart,

        availableEnd

      );

      // ====================================
      // HANDLE EXPIRED JOBS
      // ====================================

      if (expiresAt <= nowMs) {

        const complete =

          existing.size ===
          job.expected_candles;

        if (complete) {

          completedJobs++;

        } else {

          unavailableJobs++;

        }

        if (!dryRun) {

          await updateArchiveJob(job, {

            status: complete
              ? "completed"
              : "unavailable",

            stored_candles:
              existing.size,

            completed_at:
              now.toISOString(),

            last_error: complete

              ? null

              : "Archive retention window expired",

          });

        }

        continue;

      }

      // ====================================
      // DRY RUN — NO API CALLS
      // ====================================

      if (dryRun) {

        plannedRequests += missing.length;

        details.push({

          eventKey: job.event_key,

          symbol: job.symbol,

          storedCandles: existing.size,

          missingRanges: missing.length,

        });

        continue;

      }

      // ====================================
      // FETCH MISSING CANDLE RANGES
      // ====================================

      if (

        !MARKET_SYMBOLS.includes(
          job.symbol as MarketSymbol
        )

      ) {

        throw new Error(
          "Unsupported archive symbol"
        );

      }

      const previousCandleCount = job.stored_candles;
      let budgetExhausted = false;

      for (const range of missing) {

        if (
          apiRequests >= Math.max(0, Math.min(MAX_API_REQUESTS, requestLimit)) ||
          Date.now() - archiveStartedMs >= MAX_ARCHIVE_RUNTIME_MS
        ) {

          budgetExhausted = true;

          break;

        }

        // Count attempted API calls,
        // including failed requests.

        apiRequests++;

        jobRequests++;

        const result =
          await fetchTickAtlasCandles({

            symbol:
              job.symbol as MarketSymbol,

            timeframe: "M1",

            from:
              new Date(
                range.from
              ).toISOString(),

            to:
              new Date(
                range.to
              ).toISOString(),

            limit: Math.min(

              1000,

              Math.ceil(

                (range.to - range.from) /
                MINUTE

              ) + 1

            ),

          });

        // TickAtlas includes the ending
        // boundary. Exclude that extra candle.

        const usableCandles =

          result.candles.filter(candle => {

            const time = Date.parse(
              candle.candle_time
            );

            return (

              candle.is_closed &&

              time >= range.from &&

              time < range.to &&

              time % MINUTE === 0

            );

          });

        if (usableCandles.length > 0) {

          const storage =
            await storeTickAtlasCandles(

              usableCandles,

              false

            );

          insertedCandles +=
            storage.inserted;

          updatedCandles +=
            storage.updated;

        }

      }

      // ====================================
      // VERIFY AVAILABLE CANDLES
      // ====================================

      if (jobRequests > 0) {

        existing = await loadStoredTimes(

          job.symbol,

          windowStart,

          availableEnd

        );

      }

      const complete =

        availableEnd >= windowEnd &&

        existing.size ===
          job.expected_candles;

      if (complete) {

        completedJobs++;

      } else if (budgetExhausted) {

        deferredJobs++;

      } else {

        partialJobs++;

      }

      // ====================================
      // UPDATE JOB STATUS
      // ====================================

      const madeProgress = existing.size > previousCandleCount;
      const finalAttempts = madeProgress ? 0 : job.final_attempts + (availableEnd >= windowEnd && jobRequests > 0 && !budgetExhausted ? 1 : 0);
      const terminate = !complete && finalAttempts >= MAX_FINAL_ATTEMPTS;

      await updateArchiveJob(job, {

        status: terminate ? "unavailable" : complete ? "completed"

          : existing.size > 0
            ? "partial"
            : "pending",

        stored_candles: existing.size,
        final_attempts: finalAttempts,
        last_progress_at: madeProgress ? now.toISOString() : job.last_progress_at,
        termination_reason: terminate ? "No additional candles after final retries" : null,

        attempts:

          job.attempts +

          (jobRequests > 0 ? 1 : 0),

        api_requests:

          job.api_requests +

          jobRequests,

        last_attempt_at:
          now.toISOString(),

        completed_at: (complete || terminate)

            ? now.toISOString()

            : null,

        next_run_at:

          complete

            ? now.toISOString()

            : budgetExhausted

              ? new Date(

                  Math.min(
                    nowMs + MINUTE,
                    expiresAt
                  )

                ).toISOString()

              : getNextCheckpoint(
                  job,
                  nowMs
                ),

        last_error: null,

      });

      details.push({

        eventKey: job.event_key,

        symbol: job.symbol,

        storedCandles: existing.size,

        expectedCandles:
          job.expected_candles,

        apiRequests: jobRequests,

        status: complete

          ? "completed"

          : budgetExhausted

            ? "deferred"

            : "partial",

      });

    } catch (error) {

      failedJobs++;

      const message =

        error instanceof Error

          ? error.message

          : "Market archive failed";

      details.push({

        eventKey: job.event_key,

        symbol: job.symbol,

        status: "failed",

        error: message,

      });

      if (dryRun) {
        continue;
      }

      const expiresAt =
        Date.parse(job.expires_at);

      await updateArchiveJob(job, {

        attempts:
          job.attempts + 1,

        api_requests:
          job.api_requests +
          jobRequests,

        last_attempt_at:
          now.toISOString(),

        next_run_at:

          new Date(

            Math.min(

              nowMs + 15 * MINUTE,

              expiresAt

            )

          ).toISOString(),

        last_error:
          message.slice(0, 500),

      });

    }

  }

  return {

    success: failedJobs === 0,

    mode:
      dryRun ? "dry-run" : "write",

    dueJobs: jobs.length,

    plannedRequests,

    apiRequests,

    insertedCandles,

    updatedCandles,

    reusedCandles,

    completedJobs,

    partialJobs,

    unavailableJobs,

    deferredJobs,

    failedJobs,

    details,

  };

}