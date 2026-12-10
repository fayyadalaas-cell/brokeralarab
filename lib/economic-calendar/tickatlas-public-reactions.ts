import "server-only";

import { unstable_cache } from "next/cache";

import {
  getCalendarDatabase,
} from "./database";

import {
  getEventMarketSymbols,
} from "./tickatlas-market-mapping";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";
const MINUTE = 60_000;

// ==========================================
// PUBLIC MARKET REACTION
// ==========================================

async function loadMarketReaction(
  eventKey: string,
  symbol: string
) {

  const database = getCalendarDatabase();

  // Verify the event is available publicly.

  const { data: event, error: eventError } =
    await database
      .from("economic_calendar_staging")
      .select(`
        event_key,
        event_code,
        event_name_ar,
        event_name_en,
        event_datetime,
        time_type,
        currency,
        importance,
        actual,
        forecast,
        previous,
        actual_status
      `)
      .eq("data_provider", PROVIDER)
      .eq("event_key", eventKey)
      .eq("data_stale", false)
      .eq("time_type", "scheduled")
      .eq("importance", 3)
      .maybeSingle();

  if (eventError) {
    throw new Error(
      `Market event lookup failed: ${eventError.message}`
    );
  }

  if (!event || !event.event_datetime) {
    return null;
  }

  const supportedSymbols =
    getEventMarketSymbols(event);

  if (!supportedSymbols.some(
    item => item === symbol
  )) {
    return null;
  }

  const eventTime =
    Date.parse(event.event_datetime);

  if (!Number.isFinite(eventTime)) {
    return null;
  }

  // ========================================
  // CALCULATE ARCHIVE WINDOW
  // ========================================

  const windowStart =

    Math.floor(eventTime / MINUTE) *
      MINUTE - 30 * MINUTE;

  const windowEnd =

    Math.ceil(eventTime / MINUTE) *
      MINUTE + 120 * MINUTE;

  const expectedCandles =
    (windowEnd - windowStart) / MINUTE;

  const window = {
    from: new Date(windowStart).toISOString(),
    to: new Date(windowEnd).toISOString(),
    minutesBefore: 30,
    minutesAfter: 120,
    expectedCandles,
  };

  // ========================================
  // UPCOMING EVENT
  // ========================================

  if (eventTime > Date.now()) {

    return {
      event,
      symbol,
      timeframe: "M1",
      supportedSymbols,
      window,
      status: "upcoming",
      candles: [],
      reaction: null,
      coveragePercent: null,
      archiveStatus: "pending",
    };

  }

  // ========================================
  // LOAD ARCHIVE STATUS
  // ========================================

  const { data: archiveJob, error: archiveError } =
    await database
      .from("economic_market_archive_jobs")
      .select(`
        event_datetime,
        status,
        stored_candles,
        expected_candles
      `)
      .eq("data_provider", PROVIDER)
      .eq("event_key", eventKey)
      .eq("symbol", symbol)
      .eq("timeframe", "M1")
      .maybeSingle();

  if (archiveError) {
    throw new Error(
      `Archive status lookup failed: ${archiveError.message}`
    );
  }

  const validArchive =

    archiveJob &&

    archiveJob.status !== "cancelled" &&

    Date.parse(archiveJob.event_datetime) ===
      eventTime;

  if (!validArchive) {

    return {
      event,
      symbol,
      timeframe: "M1",
      supportedSymbols,
      window,
      status: "unavailable",
      candles: [],
      reaction: null,
      coveragePercent: null,
      archiveStatus: null,
    };

  }

  // ========================================
  // LOAD CANDLES AND STORED ANALYSIS
  // ========================================

  const latestClosedBoundary =
    Math.floor(Date.now() / MINUTE) * MINUTE;

  const availableEnd = Math.min(
    windowEnd,
    latestClosedBoundary
  );

  const [candleResult, reactionResult] =
    await Promise.all([

      database
        .from("market_candles")
        .select(`
          candle_time,
          open_price,
          high_price,
          low_price,
          close_price,
          volume
        `)
        .eq("data_provider", PROVIDER)
        .eq("symbol", symbol)
        .eq("timeframe", "M1")
        .eq("is_closed", true)
        .gte(
          "candle_time",
          window.from
        )
        .lt(
          "candle_time",
          new Date(availableEnd).toISOString()
        )
        .order("candle_time")
        .limit(200),

      database
        .from("economic_event_market_reactions")
        .select(`
          event_datetime,
          baseline_price,
          price_after_1m,
          price_after_5m,
          price_after_15m,
          price_after_30m,
          price_after_60m,
          price_after_120m,
          change_1m_pct,
          change_5m_pct,
          change_15m_pct,
          change_30m_pct,
          change_60m_pct,
          change_120m_pct,
          max_up_pct,
          max_down_pct,
          volatility_before,
          volatility_after,
          volatility_ratio,
          expected_candle_count,
          available_candle_count,
          coverage_percent,
          analysis_status,
          calculation_version,
          calculated_at
        `)
        .eq("data_provider", PROVIDER)
        .eq("event_key", eventKey)
        .eq("symbol", symbol)
        .maybeSingle(),

    ]);

  if (candleResult.error) {

    throw new Error(
      `Chart candles lookup failed: ${candleResult.error.message}`
    );

  }

  if (reactionResult.error) {

    throw new Error(
      `Market reaction lookup failed: ${reactionResult.error.message}`
    );

  }

  // ========================================
  // VALIDATE STORED ANALYSIS
  // ========================================

  const storedReaction = reactionResult.data;

  const reaction =

    storedReaction &&

    Date.parse(storedReaction.event_datetime)
      === eventTime

      ? storedReaction

      : null;

  // ========================================
  // FORMAT CHART CANDLES
  // ========================================

  const candles = (candleResult.data ?? [])
    .filter(candle => {

      const timestamp =
        Date.parse(candle.candle_time);

      return (

        Number.isFinite(timestamp) &&

        timestamp % MINUTE === 0 &&

        timestamp >= windowStart &&

        timestamp < availableEnd

      );

    })
    .map(candle => ({

      time: Math.floor(
        Date.parse(candle.candle_time) / 1000
      ),

      open: candle.open_price,

      high: candle.high_price,

      low: candle.low_price,

      close: candle.close_price,

      volume: candle.volume,

    }));

  const coveragePercent =

    Math.min(
      100,
      candles.length / expectedCandles * 100
    );

  // ========================================
  // CLASSIFY PUBLIC STATUS
  // ========================================

  let status = "pending";

  if (

    candles.length === expectedCandles &&

    reaction?.analysis_status === "completed"

  ) {

    status = "completed";

  } else if (candles.length > 0) {

    status = "partial";

  } else if (

    archiveJob.status === "unavailable" ||

    archiveJob.status === "completed"

  ) {

    status = "unavailable";

  }

  return {
    event,
    symbol,
    timeframe: "M1",
    supportedSymbols,
    window,
    status,
    candles,
    reaction,
    coveragePercent,
    archiveStatus: archiveJob.status,
  };

}

// ==========================================
// SHARED SERVER CACHE
// ==========================================

const getCachedMarketReaction =
  unstable_cache(

    loadMarketReaction,

    ["economic-calendar-v2-market-reaction"],

    {
      revalidate: 30,
      tags: [
        "economic-calendar-v2-market-reactions",
      ],
    }

  );

// ==========================================
// PUBLIC DATA ENTRY POINT
// ==========================================

export async function getTickAtlasPublicReaction(
  eventKey: string,
  symbol: string
) {

  return getCachedMarketReaction(
    eventKey,
    symbol
  );

}