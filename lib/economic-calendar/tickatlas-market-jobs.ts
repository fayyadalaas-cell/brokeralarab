import "server-only";

import {
  getCalendarDatabase,
} from "./database";

import {
  getEventMarketSymbols,
  MARKET_ARCHIVE_CONFIG,
} from "./tickatlas-market-mapping";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const TABLE = "economic_market_archive_jobs";

const BATCH_SIZE = 100;

const MINUTE = 60_000;

const RETENTION_MS = 24 * 60 * MINUTE;

const RETENTION_SAFETY_MS = 60 * MINUTE;

const LOOKAHEAD_MS = 48 * 60 * MINUTE;

const FIRST_CHECK_DELAY_MS = 2 * MINUTE;

// ==========================================
// TYPES
// ==========================================

interface MarketJobEvent {

  event_key: string;

  event_code: string | null;

  currency: string;

  importance: number;

  event_datetime: string;

}

interface MarketArchiveJob {

  event_key: string;

  data_provider: string;

  symbol: string;

  timeframe: string;

  event_datetime: string;

  window_start: string;

  window_end: string;

  next_run_at: string;

  expires_at: string;

  expected_candles: number;

  status: "pending";

}

// ==========================================
// BUILD MARKET ARCHIVE JOBS
// ==========================================

export function buildMarketArchiveJobs(

  events: MarketJobEvent[],

  now: Date = new Date()

): MarketArchiveJob[] {

  const jobs =
    new Map<string, MarketArchiveJob>();

  const nowMs = now.getTime();

  for (const event of events) {

    const eventTime = Date.parse(
      event.event_datetime
    );

    if (!Number.isFinite(eventTime)) {
      continue;
    }

    // Minute-aligned candle boundaries.

    const minuteStart =

      Math.floor(eventTime / MINUTE) *
      MINUTE;

    const minuteEnd =

      Math.ceil(eventTime / MINUTE) *
      MINUTE;

    const windowStart =

      minuteStart -

      MARKET_ARCHIVE_CONFIG.minutesBefore *
        MINUTE;

    const windowEnd =

      minuteEnd +

      MARKET_ARCHIVE_CONFIG.minutesAfter *
        MINUTE;

    // Archive before the oldest required
    // candle expires at the provider.

    const expiresAt =

      windowStart +

      RETENTION_MS -

      RETENTION_SAFETY_MS;

    if (expiresAt <= nowMs) {
      continue;
    }

    if (
      eventTime >
      nowMs + LOOKAHEAD_MS
    ) {
      continue;
    }

    const symbols =
      getEventMarketSymbols(event);

    for (const symbol of symbols) {

      const key = [

        event.event_key,

        PROVIDER,

        symbol,

        MARKET_ARCHIVE_CONFIG.timeframe,

      ].join("|");

      jobs.set(key, {

        event_key: event.event_key,

        data_provider: PROVIDER,

        symbol,

        timeframe:
          MARKET_ARCHIVE_CONFIG.timeframe,

        event_datetime:
          new Date(eventTime).toISOString(),

        window_start:
          new Date(windowStart).toISOString(),

        window_end:
          new Date(windowEnd).toISOString(),

        next_run_at:
          new Date(

            Math.max(

              nowMs,

              minuteEnd +
                FIRST_CHECK_DELAY_MS

            )

          ).toISOString(),

        expires_at:
          new Date(expiresAt).toISOString(),

        expected_candles:

          (windowEnd - windowStart) /
          MINUTE,

        status: "pending",

      });

    }

  }

  return Array.from(jobs.values());

}

// ==========================================
// LOAD ELIGIBLE ECONOMIC EVENTS
// ==========================================

async function loadEligibleEvents(

  now: Date

): Promise<MarketJobEvent[]> {

  const database = getCalendarDatabase();

  const events: MarketJobEvent[] = [];

  const PAGE_SIZE = 500;

  let offset = 0;

  const from = new Date(

    now.getTime() - RETENTION_MS

  ).toISOString();

  const to = new Date(

    now.getTime() + LOOKAHEAD_MS

  ).toISOString();

  while (true) {

    const { data, error } = await database

      .from("economic_calendar_staging")

      .select(`
        event_key,
        event_code,
        currency,
        importance,
        event_datetime
      `)

      .eq("data_provider", PROVIDER)

      .eq("time_type", "scheduled")

      .eq("data_stale", false)

      .gte(
        "importance",
        MARKET_ARCHIVE_CONFIG.minimumImportance
      )

      .gte("event_datetime", from)

      .lte("event_datetime", to)

      .order("event_datetime", {
        ascending: true,
      })

      .order("event_key", {
        ascending: true,
      })

      .range(
        offset,
        offset + PAGE_SIZE - 1
      );

    if (error) {

      throw new Error(
        `Market event lookup failed: ${error.message}`
      );

    }

    const rows =
      (data ?? []) as MarketJobEvent[];

    events.push(...rows);

    if (rows.length < PAGE_SIZE) {
      break;
    }

    offset += PAGE_SIZE;

  }

  return events;

}

// ==========================================
// CREATE MARKET ARCHIVE JOBS
// ==========================================

export async function createMarketArchiveJobs(

  dryRun: boolean = true,

  now: Date = new Date()

) {

  const database = getCalendarDatabase();

let cancelled = 0;

if (!dryRun) {

  const { data, error } = await database.rpc(
    "cancel_invalid_tickatlas_market_jobs"
  );

  if (error) {

    throw new Error(
      `Market job cancellation failed: ${error.message}`
    );

  }

  cancelled = Number(data ?? 0);

}

const events =
  await loadEligibleEvents(now);

  const jobs =
    buildMarketArchiveJobs(events, now);

  let inserted = 0;

  let existing = 0;

  let scheduleConflicts = 0;

  let rescheduled = 0;

  let batches = 0;

  // ========================================
  // PROCESS JOBS IN BATCHES
  // ========================================

  for (

    let offset = 0;

    offset < jobs.length;

    offset += BATCH_SIZE

  ) {

    const batch = jobs.slice(

      offset,

      offset + BATCH_SIZE

    );

    const eventKeys = Array.from(

      new Set(
        batch.map(job => job.event_key)
      )

    );

    const existingMap = new Map<
  string,
  {
    eventDatetime: string;
    status: string;
  }
>();

const jobsToReconcile: MarketArchiveJob[] = [];

    const PAGE_SIZE = 500;

    let pageOffset = 0;

    while (true) {

      const { data, error } = await database

        .from(TABLE)

        .select(`
  event_key,
  symbol,
  timeframe,
  event_datetime,
  status
`)

        .eq("data_provider", PROVIDER)

        .in("event_key", eventKeys)

        .order("event_key")

        .order("symbol")

        .order("timeframe")

        .range(
          pageOffset,
          pageOffset + PAGE_SIZE - 1
        );

      if (error) {

        throw new Error(
          `Market job lookup failed: ${error.message}`
        );

      }

      const rows = data ?? [];

      for (const row of rows) {

        existingMap.set(

          [

            row.event_key,

            row.symbol,

            row.timeframe,

          ].join("|"),

          {
  eventDatetime: row.event_datetime,
  status: row.status,
}

        );

      }

      if (rows.length < PAGE_SIZE) {
        break;
      }

      pageOffset += PAGE_SIZE;

    }

    const newJobs = batch.filter(job => {

      const key = [

        job.event_key,

        job.symbol,

        job.timeframe,

      ].join("|");

      const previousJob = existingMap.get(key);

if (previousJob === undefined) {
  return true;
}

existing++;

const scheduleChanged =
  Date.parse(previousJob.eventDatetime) !==
  Date.parse(job.event_datetime);

const wasCancelled =
  previousJob.status === "cancelled";

if (scheduleChanged || wasCancelled) {

  scheduleConflicts++;

  jobsToReconcile.push(job);

}

return false;

    });

    if (dryRun) {

      inserted += newJobs.length;

    } else if (newJobs.length > 0) {

      const { data, error } = await database

        .from(TABLE)

        .upsert(newJobs, {

          onConflict:

            "event_key,data_provider,symbol,timeframe",

          ignoreDuplicates: true,

        })

        .select("event_key");

      if (error) {

        throw new Error(
          `Market job creation failed: ${error.message}`
        );

      }

      const written =
        data?.length ?? 0;

      inserted += written;

      existing +=
        newJobs.length - written;

    }

    // Reconcile changed event schedules.

for (const job of jobsToReconcile) {

  if (dryRun) {

    rescheduled++;

    continue;

  }

  const { data, error } = await database.rpc(
    "reconcile_tickatlas_market_job",
    {
      p_job: job,
    }
  );

  if (error) {

    throw new Error(
      `Market job reconciliation failed: ${error.message}`
    );

  }

  if (data === true) {

    rescheduled++;

  }

}

    batches++;

  }

  return {

    success: true,

    mode:
      dryRun ? "dry-run" : "write",

    eligibleEvents:
      events.length,

    plannedJobs:
      jobs.length,

    inserted,

    existing,

    scheduleConflicts,
    rescheduled,
    cancelled,

    batches,

    apiRequests: 0,

  };

}