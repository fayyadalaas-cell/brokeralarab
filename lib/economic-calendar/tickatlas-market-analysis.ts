import "server-only";

import type {
  MarketCandle,
} from "./tickatlas-market-provider";

// ==========================================
// CONFIGURATION
// ==========================================

const MINUTE = 60_000;

const CHECKPOINTS = [
  1,
  5,
  15,
  30,
  60,
  120,
] as const;

// ==========================================
// TYPES
// ==========================================

export interface MarketAnalysisInput {

  eventKey: string;

  eventDatetime: string;

  symbol: string;

  candles: MarketCandle[];

  now?: Date;

}

type AnalysisStatus =
  | "pending"
  | "partial"
  | "completed"
  | "unavailable";

// ==========================================
// SAFE PERCENTAGE CALCULATION
// ==========================================

function percentageChange(

  price: number | null,

  baseline: number | null

): number | null {

  if (

    price === null ||

    baseline === null ||

    !Number.isFinite(price) ||

    !Number.isFinite(baseline) ||

    baseline <= 0

  ) {

    return null;

  }

  return (

    (price - baseline) /

    baseline

  ) * 100;

}

// ==========================================
// VALIDATE PRICE CANDLE
// ==========================================

function isValidCandle(
  candle: MarketCandle
): boolean {

  const time =
    Date.parse(candle.candle_time);

  return (

    candle.is_closed === true &&

    candle.timeframe === "M1" &&

    Number.isFinite(time) &&

    time % MINUTE === 0 &&

    [

      candle.open_price,

      candle.high_price,

      candle.low_price,

      candle.close_price,

    ].every(
      value =>
        Number.isFinite(value) &&
        value > 0
    ) &&

    candle.high_price >= candle.low_price &&

    candle.open_price >= candle.low_price &&

    candle.open_price <= candle.high_price &&

    candle.close_price >= candle.low_price &&

    candle.close_price <= candle.high_price

  );

}

// ==========================================
// STANDARD DEVIATION OF MINUTE RETURNS
// ==========================================

function calculateVolatility(

  candles: MarketCandle[]

): number | null {

  if (candles.length < 2) {

    return null;

  }

  const returns: number[] = [];

  for (

    let index = 1;

    index < candles.length;

    index++

  ) {

    const previous =
      candles[index - 1];

    const current =
      candles[index];

    const timeDifference =

      Date.parse(current.candle_time) -

      Date.parse(previous.candle_time);

    // Never calculate a one-minute return
    // across missing candles.

    if (timeDifference !== MINUTE) {

      return null;

    }

    const value = Math.log(

      current.close_price /

      previous.close_price

    ) * 100;

    if (!Number.isFinite(value)) {

      return null;

    }

    returns.push(value);

  }

  if (returns.length < 2) {

    return null;

  }

  const mean =

    returns.reduce(

      (sum, value) => sum + value,

      0

    ) / returns.length;

  const variance =

    returns.reduce(

      (sum, value) =>

        sum + Math.pow(
          value - mean,
          2
        ),

      0

    ) / (returns.length - 1);

  return Math.sqrt(variance);

}

// ==========================================
// MAIN MARKET ANALYSIS ENGINE
// ==========================================

export function analyzeMarketReaction(

  input: MarketAnalysisInput

) {

  const now = input.now ?? new Date();

  const nowMs = now.getTime();

  const eventTime = Date.parse(
    input.eventDatetime
  );

  if (

    !Number.isFinite(eventTime) ||

    !Number.isFinite(nowMs)

  ) {

    throw new Error(
      "Invalid market analysis date"
    );

  }

  // ========================================
  // ALIGN EVENT TO CANDLE BOUNDARIES
  // ========================================

  const minuteStart =

    Math.floor(eventTime / MINUTE) *
    MINUTE;

  const minuteEnd =

    Math.ceil(eventTime / MINUTE) *
    MINUTE;

  const windowStart =

    minuteStart - 30 * MINUTE;

  const windowEnd =

    minuteEnd + 120 * MINUTE;

  const expectedCandles =

    (windowEnd - windowStart) /
    MINUTE;

  const latestClosedBoundary =

    Math.floor(nowMs / MINUTE) *
    MINUTE;

  // ========================================
  // BUILD VALID CANDLE INDEX
  // ========================================

  const candleMap =
    new Map<number, MarketCandle>();

  for (const candle of input.candles) {

    if (candle.symbol !== input.symbol) {

      continue;

    }

    if (!isValidCandle(candle)) {

      continue;

    }

    const timestamp =
      Date.parse(candle.candle_time);

    if (

      timestamp < windowStart ||

      timestamp >= windowEnd ||

      timestamp >= latestClosedBoundary

    ) {

      continue;

    }

    const existing =
      candleMap.get(timestamp);

    if (existing) {

      if (

        existing.open_price !== candle.open_price ||

        existing.high_price !== candle.high_price ||

        existing.low_price !== candle.low_price ||

        existing.close_price !== candle.close_price

      ) {

        throw new Error(
          "Conflicting analysis candles"
        );

      }

      continue;

    }

    candleMap.set(
      timestamp,
      candle
    );

  }

  const availableCandles = Array.from(

    candleMap.values()

  ).sort(

    (a, b) =>

      Date.parse(a.candle_time) -

      Date.parse(b.candle_time)

  );

  // ========================================
  // BASELINE PRICE
  // ========================================

  // Use the last fully closed candle
  // before the event minute.

  const baselineCandle =

    candleMap.get(
      minuteStart - MINUTE
    );

  const baselinePrice =

    baselineCandle?.close_price ?? null;

  // ========================================
  // CHECKPOINT PRICES
  // ========================================

  const prices = new Map<
    number,
    number | null
  >();

  const changes = new Map<
    number,
    number | null
  >();

  for (const checkpoint of CHECKPOINTS) {

    const checkpointEnd =

      minuteEnd +

      checkpoint * MINUTE;

    const candle =

      candleMap.get(
        checkpointEnd - MINUTE
      );

    const price =

      checkpointEnd <= nowMs

        ? candle?.close_price ?? null

        : null;

    prices.set(
      checkpoint,
      price
    );

    changes.set(

      checkpoint,

      percentageChange(
        price,
        baselinePrice
      )

    );

  }

  // ========================================
  // POST-RELEASE PRICE EXTREMES
  // ========================================

  const postReleaseCandles =
    availableCandles.filter(candle => {

      return Date.parse(
        candle.candle_time
      ) >= minuteEnd;

    });

  const fullPostWindow =

    nowMs >= windowEnd &&

    postReleaseCandles.length === 120;

  const maxPrice =

    fullPostWindow

      ? Math.max(

          ...postReleaseCandles.map(
            candle => candle.high_price
          )

        )

      : null;

  const minPrice =

    fullPostWindow

      ? Math.min(

          ...postReleaseCandles.map(
            candle => candle.low_price
          )

        )

      : null;

  const maxUp = percentageChange(
    maxPrice,
    baselinePrice
  );

  const maxDown = percentageChange(
    minPrice,
    baselinePrice
  );

  // ========================================
  // COMPARE EQUAL VOLATILITY WINDOWS
  // ========================================

  const beforeCandles =
    availableCandles.filter(candle => {

      const timestamp =
        Date.parse(candle.candle_time);

      return (

        timestamp >=
          minuteStart - 30 * MINUTE &&

        timestamp < minuteStart

      );

    });

  const afterCandles =
    availableCandles.filter(candle => {

      const timestamp =
        Date.parse(candle.candle_time);

      return (

        timestamp >= minuteEnd &&

        timestamp <
          minuteEnd + 30 * MINUTE

      );

    });

  const volatilityBefore =

    beforeCandles.length === 30

      ? calculateVolatility(
          beforeCandles
        )

      : null;

  const volatilityAfter =

    afterCandles.length === 30

      ? calculateVolatility(
          afterCandles
        )

      : null;

  const volatilityRatio =

    volatilityBefore !== null &&

    volatilityBefore > 0 &&

    volatilityAfter !== null

      ? volatilityAfter /
        volatilityBefore

      : null;

  // ========================================
  // ANALYSIS COMPLETENESS
  // ========================================

  const availableCount =
    availableCandles.length;

  const coverage =

    availableCount /

    expectedCandles * 100;

  const hasCheckpointPrices =

    CHECKPOINTS.every(
      checkpoint =>
        prices.get(checkpoint) !== null
    );

  let analysisStatus: AnalysisStatus =
    "pending";

  if (nowMs >= eventTime) {

    if (

      baselinePrice !== null &&

      availableCount === expectedCandles &&

      hasCheckpointPrices &&

      nowMs >= windowEnd

    ) {

      analysisStatus = "completed";

    } else if (

      baselinePrice !== null &&

      postReleaseCandles.length > 0

    ) {

      analysisStatus = "partial";

    } else if (nowMs >= windowEnd) {

      analysisStatus = "unavailable";

    }

  }

  // ========================================
  // FINAL ANALYSIS RESULT
  // ========================================

  return {

    event_key: input.eventKey,

    data_provider: "tickatlas",

    symbol: input.symbol,

    event_datetime:
      new Date(eventTime).toISOString(),

    baseline_price: baselinePrice,

    price_after_1m:
      prices.get(1) ?? null,

    price_after_5m:
      prices.get(5) ?? null,

    price_after_15m:
      prices.get(15) ?? null,

    price_after_30m:
      prices.get(30) ?? null,

    price_after_60m:
      prices.get(60) ?? null,

    price_after_120m:
      prices.get(120) ?? null,

    change_1m_pct:
      changes.get(1) ?? null,

    change_5m_pct:
      changes.get(5) ?? null,

    change_15m_pct:
      changes.get(15) ?? null,

    change_30m_pct:
      changes.get(30) ?? null,

    change_60m_pct:
      changes.get(60) ?? null,

    change_120m_pct:
      changes.get(120) ?? null,

    max_up_pct:
      maxUp === null
        ? null
        : Math.max(0, maxUp),

    max_down_pct:
      maxDown === null
        ? null
        : Math.min(0, maxDown),

    volatility_before:
      volatilityBefore,

    volatility_after:
      volatilityAfter,

    volatility_ratio:
      volatilityRatio,

    expected_candle_count:
      expectedCandles,

    available_candle_count:
      availableCount,

    coverage_percent:
      coverage,

    analysis_status:
      analysisStatus,

    calculation_version: 1,

    calculated_at:
      now.toISOString(),

  };

}