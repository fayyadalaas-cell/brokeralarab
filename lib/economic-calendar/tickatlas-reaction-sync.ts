import "server-only";

import {
  getCalendarDatabase,
} from "./database";

import {
  analyzeMarketReaction,
} from "./tickatlas-market-analysis";

import {
  storeTickAtlasMarketReactions,
} from "./tickatlas-reaction-storage";

import type {
  MarketCandle,
} from "./tickatlas-market-provider";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const MAX_JOBS_PER_RUN = 30;
const MAX_REACTION_RUNTIME_MS = 15000;

const LOOKBACK_HOURS = 48;

const MINUTE = 60_000;

// ==========================================
// TYPES
// ==========================================

interface ReactionJob {

  event_key: string;

  symbol: string;

  event_datetime: string;

  window_start: string;

  window_end: string;

  stored_candles: number;

  status: string;

  updated_at: string;

}

type MarketReaction =
  ReturnType<typeof analyzeMarketReaction>;

// ==========================================
// LOAD ELIGIBLE ARCHIVE JOBS
// ==========================================

async function loadReactionJobs(
  now: Date
): Promise<ReactionJob[]> {

  const database =
    getCalendarDatabase();

  const from = new Date(

    now.getTime() -

    LOOKBACK_HOURS * 60 * MINUTE

  ).toISOString();

  const jobs: ReactionJob[] = [];

  const PAGE_SIZE = 500;

  let offset = 0;

  while (true) {

    const { data, error } = await database

      .from("economic_market_archive_jobs")

      .select(`
        event_key,
        symbol,
        event_datetime,
        window_start,
        window_end,
        stored_candles,
        status,
        updated_at
      `)

      .eq("data_provider", PROVIDER)

      .eq("timeframe", "M1")

      .in("status", [

        "partial",

        "completed",

        "unavailable",

      ])

      .gt("stored_candles", 0)

      .gte("event_datetime", from)

      .lte(
        "event_datetime",
        now.toISOString()
      )

      .order("event_datetime")

      .order("event_key")

      .order("symbol")

      .range(
        offset,
        offset + PAGE_SIZE - 1
      );

    if (error) {

      throw new Error(
        `Reaction jobs lookup failed: ${error.message}`
      );

    }

    const rows =
      (data ?? []) as ReactionJob[];

    jobs.push(...rows);

    if (rows.length < PAGE_SIZE) {

      break;

    }

    offset += PAGE_SIZE;

  }

  return jobs;

}

// ==========================================
// LOAD EXISTING ANALYSES
// ==========================================

async function loadExistingReactions(
  jobs: ReactionJob[]
) {

  const database =
    getCalendarDatabase();

  const existing = new Map<
    string,
    {
      event_datetime: string;
      available_candle_count: number | null;
      analysis_status: string;
      updated_at: string;
    }
  >();

  const eventKeys = Array.from(

    new Set(
      jobs.map(job => job.event_key)
    )

  );

  const BATCH_SIZE = 100;

  for (

    let offset = 0;

    offset < eventKeys.length;

    offset += BATCH_SIZE

  ) {

    const batch = eventKeys.slice(

      offset,

      offset + BATCH_SIZE

    );

    let pageOffset = 0;

    while (true) {

      const { data, error } =
        await database

          .from(
            "economic_event_market_reactions"
          )

          .select(`
            event_key,
            symbol,
            event_datetime,
            available_candle_count,
            analysis_status,
            updated_at
          `)

          .eq("data_provider", PROVIDER)

          .in("event_key", batch)

          .order("event_key")

          .order("symbol")

          .range(
            pageOffset,
            pageOffset + 499
          );

      if (error) {

        throw new Error(
          `Existing reactions lookup failed: ${error.message}`
        );

      }

      const rows = data ?? [];

      for (const row of rows) {

        existing.set(

          `${row.event_key}|${row.symbol}`,

          row

        );

      }

      if (rows.length < 500) {

        break;

      }

      pageOffset += 500;

    }

  }

  return existing;

}

// ==========================================
// LOAD STORED MARKET CANDLES
// ==========================================

async function loadJobCandles(
  job: ReactionJob
): Promise<MarketCandle[]> {

  const database =
    getCalendarDatabase();

  const { data, error } = await database

    .from("market_candles")

    .select(`
      symbol,
      timeframe,
      candle_time,
      open_price,
      high_price,
      low_price,
      close_price,
      volume,
      is_closed
    `)

    .eq("data_provider", PROVIDER)

    .eq("symbol", job.symbol)

    .eq("timeframe", "M1")

    .eq("is_closed", true)

    .gte("candle_time", job.window_start)

    .lt("candle_time", job.window_end)

    .order("candle_time")

    .limit(500);

  if (error) {

    throw new Error(
      `Reaction candle lookup failed: ${error.message}`
    );

  }

  return (data ?? []) as MarketCandle[];

}

// ==========================================
// MAIN REACTION SYNC
// ==========================================

export async function syncTickAtlasMarketReactions(

  dryRun: boolean = true,

  now: Date = new Date(),

  eventKey?: string

) {

  const reactionStartedMs = Date.now();

  const loadedJobs =
    await loadReactionJobs(now);

  const jobs = eventKey

    ? loadedJobs.filter(
        job => job.event_key === eventKey
      )

    : loadedJobs;

  const existing =
    await loadExistingReactions(jobs);

  const reactions: MarketReaction[] = [];

  let unchangedJobs = 0;

  let scheduleConflicts = 0;

  let failedJobs = 0;

  let processedJobs = 0;

  let deferredJobs = 0;

  let candleReads = 0;

  const details = [];

  // Reuse identical candle windows
  // during the same execution.

  const candleCache =
    new Map<string, MarketCandle[]>();

  for (const job of jobs) {

    const key =
      `${job.event_key}|${job.symbol}`;

    const previous =
      existing.get(key);

    if (previous) {

      if (

        Date.parse(previous.event_datetime) !==

        Date.parse(job.event_datetime)

      ) {

        scheduleConflicts++;

        continue;

      }

      const sameCoverage =

        previous.available_candle_count ===

        job.stored_candles;

      const alreadyProcessed =

        Date.parse(previous.updated_at) >=

        Date.parse(job.updated_at);

      if (

        sameCoverage &&

        alreadyProcessed

      ) {

        unchangedJobs++;

        continue;

      }

    }

    if (
      processedJobs >= MAX_JOBS_PER_RUN ||
      Date.now() - reactionStartedMs >= MAX_REACTION_RUNTIME_MS
    ) {

      deferredJobs++;

      continue;

    }

    processedJobs++;

    try {

      // Verify event eligibility before
      // calculating or storing results.

      const database =
        getCalendarDatabase();

      const { data: event, error } =
        await database

          .from("economic_calendar_staging")

          .select(`
            event_datetime,
            importance,
            data_stale,
            time_type
          `)

          .eq("data_provider", PROVIDER)

          .eq("event_key", job.event_key)

          .maybeSingle();

      if (error) {

        throw error;

      }

      if (

        !event ||

        event.data_stale === true ||

        event.importance !== 3 ||

        event.time_type !== "scheduled" ||

        Date.parse(event.event_datetime) !==

        Date.parse(job.event_datetime)

      ) {

        scheduleConflicts++;

        continue;

      }

      const cacheKey = [

        job.symbol,

        Date.parse(job.window_start),

        Date.parse(job.window_end),

      ].join("|");

      let candles =
        candleCache.get(cacheKey);

      if (!candles) {

        candles =
          await loadJobCandles(job);

        candleCache.set(
          cacheKey,
          candles
        );

        candleReads++;

      }

      const result =
        analyzeMarketReaction({

          eventKey: job.event_key,

          eventDatetime:
            job.event_datetime,

          symbol: job.symbol,

          candles,

          now,

        });

      reactions.push(result);

      details.push({

        eventKey: job.event_key,

        symbol: job.symbol,

        status: result.analysis_status,

        availableCandles:
          result.available_candle_count,

        expectedCandles:
          result.expected_candle_count,

        coverage:
          result.coverage_percent,

        change60m:
          result.change_60m_pct,

        change120m:
          result.change_120m_pct,

      });

    } catch (error) {

      failedJobs++;

      details.push({

        eventKey: job.event_key,

        symbol: job.symbol,

        status: "failed",

        error:

          error instanceof Error

            ? error.message

            : String(error),

      });

    }

  }

  // ========================================
  // STORE CALCULATED REACTIONS
  // ========================================

  const storage =
    await storeTickAtlasMarketReactions(

      reactions,

      dryRun

    );

  return {

    success: failedJobs === 0,

    mode:
      dryRun ? "dry-run" : "write",

    eligibleJobs: jobs.length,

    processedJobs,

    unchangedJobs,

    scheduleConflicts,

    deferredJobs,

    failedJobs,

    candleReads,

    calculatedReactions:
      reactions.length,

    completedReactions:

      reactions.filter(

        reaction =>
          reaction.analysis_status ===
          "completed"

      ).length,

    partialReactions:

      reactions.filter(

        reaction =>
          reaction.analysis_status ===
          "partial"

      ).length,

    apiRequests: 0,

    storage,

    details,

  };

}