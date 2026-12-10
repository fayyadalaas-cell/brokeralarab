import "server-only";
import { withTickAtlasBudget } from "./tickatlas-api-budget";

// ==========================================
// CONFIGURATION
// ==========================================

const API_BASE = "https://tickatlas.com/v1";

const REQUEST_TIMEOUT = 15000;

export const MARKET_SYMBOLS = [
  "XAUUSD",
  "EURUSD",
  "GBPUSD",
  "USDJPY",
  "USDCAD",
  "AUDUSD",
  "NZDUSD",
  "USDCHF",
  "USTECH100",
  "US500",
  "WTI",
  "BRENT",
] as const;

export const MARKET_TIMEFRAMES = [
  "M1",
  "M5",
  "M15",
  "M30",
  "H1",
  "H4",
  "D1",
] as const;

// ==========================================
// TYPES
// ==========================================

export type MarketSymbol =
  (typeof MARKET_SYMBOLS)[number];

export type MarketTimeframe =
  (typeof MARKET_TIMEFRAMES)[number];

export interface MarketCandle {

  symbol: string;

  timeframe: MarketTimeframe;

  candle_time: string;

  open_price: number;

  high_price: number;

  low_price: number;

  close_price: number;

  volume: number | null;

  is_closed: boolean;

}

export interface MarketCandleOptions {

  symbol: MarketSymbol;

  timeframe: MarketTimeframe;

  limit?: number;

  from?: string;

  to?: string;

}

// ==========================================
// TIMEFRAME DURATIONS
// ==========================================

const TIMEFRAME_MS: Record<
  MarketTimeframe,
  number
> = {

  M1: 60_000,

  M5: 300_000,

  M15: 900_000,

  M30: 1_800_000,

  H1: 3_600_000,

  H4: 14_400_000,

  D1: 86_400_000,

};

// ==========================================
// SAFE NUMBER VALIDATION
// ==========================================

function readNumber(

  value: unknown,

  field: string

): number {

  if (

    typeof value !== "number" &&

    (
      typeof value !== "string" ||
      value.trim() === ""
    )

  ) {

    throw new Error(
      `Invalid candle field: ${field}`
    );

  }

  const numeric = Number(value);

  if (!Number.isFinite(numeric)) {

    throw new Error(
      `Invalid candle number: ${field}`
    );

  }

  return numeric;

}

// ==========================================
// CANDLE NORMALIZATION
// ==========================================

function normalizeCandle(

  raw: Record<string, unknown>,

  symbol: MarketSymbol,

  timeframe: MarketTimeframe,

  observedAt: number

): MarketCandle {

  const rawTime =

    raw.time ??

    raw.timestamp ??

    raw.datetime ??

    raw.t;

  let timestamp: number;

  if (

    typeof rawTime === "number" ||

    (
      typeof rawTime === "string" &&
      /^\d+$/.test(rawTime)
    )

  ) {

    const numeric = Number(rawTime);

    timestamp = numeric < 1e12

      ? numeric * 1000

      : numeric;

  } else if (
    typeof rawTime === "string"
  ) {

    timestamp = Date.parse(rawTime);

  } else {

    timestamp = NaN;

  }

  if (!Number.isFinite(timestamp)) {

    throw new Error(
      "Invalid candle timestamp"
    );

  }

  const open = readNumber(
    raw.open ?? raw.o,
    "open"
  );

  const high = readNumber(
    raw.high ?? raw.h,
    "high"
  );

  const low = readNumber(
    raw.low ?? raw.l,
    "low"
  );

  const close = readNumber(
    raw.close ?? raw.c,
    "close"
  );

  if (

    high < low ||

    open < low ||

    open > high ||

    close < low ||

    close > high

  ) {

    throw new Error(
      "Invalid OHLC price relationship"
    );

  }

  const rawVolume =
    raw.volume ?? raw.v ?? null;

  const volume =

    rawVolume === null

      ? null

      : readNumber(
          rawVolume,
          "volume"
        );

  if (
    volume !== null &&
    volume < 0
  ) {

    throw new Error(
      "Invalid candle volume"
    );

  }

  return {

    symbol,

    timeframe,

    candle_time:
      new Date(timestamp).toISOString(),

    open_price: open,

    high_price: high,

    low_price: low,

    close_price: close,

    volume,

    is_closed:

      timestamp + TIMEFRAME_MS[timeframe]

      <= observedAt,

  };

}

// ==========================================
// FETCH MARKET CANDLES
// ==========================================

export async function fetchTickAtlasCandles(

  options: MarketCandleOptions

) {

  const apiKey =
    process.env.TICKATLAS_API_KEY;

  if (!apiKey) {

    throw new Error(
      "TICKATLAS_API_KEY is missing"
    );

  }

  const limit = options.limit ?? 100;

  if (

    !Number.isInteger(limit) ||

    limit < 1 ||

    limit > 1000

  ) {

    throw new Error(
      "Candle limit must be between 1 and 1000"
    );

  }

  if (
    !MARKET_SYMBOLS.includes(options.symbol)
  ) {

    throw new Error(
      "Unsupported market symbol"
    );

  }

  if (
    !MARKET_TIMEFRAMES.includes(
      options.timeframe
    )
  ) {

    throw new Error(
      "Unsupported market timeframe"
    );

  }

  const params = new URLSearchParams({

    symbol: options.symbol,

    timeframe: options.timeframe,

    limit: String(limit),

  });

  if (options.from) {

    if (
      !Number.isFinite(
        Date.parse(options.from)
      )
    ) {

      throw new Error(
        "Invalid candle start date"
      );

    }

    params.set(
      "from",
      new Date(options.from).toISOString()
    );

  }

  if (options.to) {

    if (
      !Number.isFinite(
        Date.parse(options.to)
      )
    ) {

      throw new Error(
        "Invalid candle end date"
      );

    }

    params.set(
      "to",
      new Date(options.to).toISOString()
    );

  }

  if (

    options.from &&

    options.to &&

    Date.parse(options.from) >=
      Date.parse(options.to)

  ) {

    throw new Error(
      "Invalid candle date range"
    );

  }

  return withTickAtlasBudget("market", 2, async () => {
  const requestedAt = Date.now();

  const response = await fetch(

    `${API_BASE}/ohlc?${params.toString()}`,

    {

      method: "GET",

      headers: {

        "X-API-Key": apiKey,

        Accept: "application/json",

      },

      cache: "no-store",

      signal: AbortSignal.timeout(
        REQUEST_TIMEOUT
      ),

    }

  );

  if (!response.ok) {

    throw new Error(
      `TickAtlas OHLC HTTP ${response.status}`
    );

  }

  const payload = await response.json();

  if (payload?.success !== true) {

    throw new Error(
      "Invalid TickAtlas OHLC response"
    );

  }

  const data = payload.data;

  const rawCandles =

    Array.isArray(data)

      ? data

      : data?.candles ??

        data?.ohlc ??

        data?.bars;

  if (!Array.isArray(rawCandles)) {

    throw new Error(
      "OHLC candle array not found"
    );

  }

  const uniqueCandles =
    new Map<string, MarketCandle>();

  for (const raw of rawCandles) {

    if (
      !raw ||
      typeof raw !== "object" ||
      Array.isArray(raw)
    ) {

      throw new Error(
        "Invalid raw candle"
      );

    }

    const candle = normalizeCandle(

      raw,

      options.symbol,

      options.timeframe,

      requestedAt

    );

    const existing = uniqueCandles.get(
      candle.candle_time
    );

    if (existing) {

      if (

        JSON.stringify(existing) !==
        JSON.stringify(candle)

      ) {

        throw new Error(
          "Conflicting duplicate candle"
        );

      }

      continue;

    }

    uniqueCandles.set(

      candle.candle_time,

      candle

    );

  }

  const candles = Array.from(

    uniqueCandles.values()

  ).sort(

    (a, b) =>

      Date.parse(a.candle_time) -

      Date.parse(b.candle_time)

  );

  return {

    provider: "tickatlas",

    symbol: options.symbol,

    timeframe: options.timeframe,

    count: candles.length,

    closedCount: candles.filter(
      candle => candle.is_closed
    ).length,

    candles,

    requests: 1,

    fetchedAt:
      new Date().toISOString(),

  };


  });
}