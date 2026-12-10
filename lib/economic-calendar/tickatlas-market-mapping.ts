import "server-only";

import type {
  MarketSymbol,
} from "./tickatlas-market-provider";

// ==========================================
// MARKET ARCHIVE CONFIGURATION
// ==========================================

export const MARKET_ARCHIVE_CONFIG = {

  minimumImportance: 3,

  minutesBefore: 30,

  minutesAfter: 120,

  timeframe: "M1",

  checkpoints: [
    1,
    5,
    15,
    30,
    60,
    120,
  ],

} as const;

// ==========================================
// CURRENCY TO MARKET MAPPING
// ==========================================

const CURRENCY_MARKETS: Record<
  string,
  readonly MarketSymbol[]
> = {

  USD: [
    "XAUUSD",
    "EURUSD",
    "GBPUSD",
    "USDJPY",
    "USTECH100",
    "US500",
  ],

  EUR: [
    "EURUSD",
    "XAUUSD",
  ],

  GBP: [
    "GBPUSD",
    "XAUUSD",
  ],

  JPY: [
    "USDJPY",
    "XAUUSD",
  ],

  CAD: [
    "USDCAD",
  ],

  AUD: [
    "AUDUSD",
  ],

  NZD: [
    "NZDUSD",
  ],

  CHF: [
    "USDCHF",
  ],

  CNY: [
    "XAUUSD",
    "AUDUSD",
    "WTI",
    "BRENT",
  ],

};

// ==========================================
// EVENT-SPECIFIC MARKET MAPPING
// ==========================================

const EVENT_MARKETS: Record<
  string,
  readonly MarketSymbol[]
> = {

  crude_oil_inventories: [
    "WTI",
    "BRENT",
  ],

  fed_rate: [
    "XAUUSD",
    "EURUSD",
    "GBPUSD",
    "USDJPY",
    "USTECH100",
    "US500",
  ],

  boc_rate: [
    "USDCAD",
  ],

  ecb_rate: [
    "EURUSD",
    "XAUUSD",
  ],

  boe_rate: [
    "GBPUSD",
    "XAUUSD",
  ],

  boj_rate: [
    "USDJPY",
    "XAUUSD",
  ],

  rba_rate: [
    "AUDUSD",
  ],

  rbnz_rate: [
    "NZDUSD",
  ],

  snb_rate: [
    "USDCHF",
  ],

};

// ==========================================
// EVENT INPUT
// ==========================================

export interface MarketMappingEvent {

  event_code: string | null;

  currency: string;

  importance: number;

}

// ==========================================
// RESOLVE RELATED MARKET SYMBOLS
// ==========================================

export function getEventMarketSymbols(

  event: MarketMappingEvent

): MarketSymbol[] {

  if (

    event.importance <
      MARKET_ARCHIVE_CONFIG.minimumImportance

  ) {

    return [];

  }

  if (event.event_code) {

    const specificMarkets =
      EVENT_MARKETS[event.event_code];

    if (specificMarkets) {

      return Array.from(
        new Set(specificMarkets)
      );

    }

  }

  const currencyMarkets =
    CURRENCY_MARKETS[
      event.currency.toUpperCase()
    ];

  if (!currencyMarkets) {

    return [];

  }

  return Array.from(
    new Set(currencyMarkets)
  );

}

// ==========================================
// GET MARKET ARCHIVE WINDOW
// ==========================================

export function getEventMarketWindow(

  eventDatetime: string

) {

  const timestamp =
    Date.parse(eventDatetime);

  if (!Number.isFinite(timestamp)) {

    throw new Error(
      "Invalid economic event datetime"
    );

  }

  const from = new Date(

    timestamp -

    MARKET_ARCHIVE_CONFIG.minutesBefore *
      60_000

  ).toISOString();

  const to = new Date(

    timestamp +

    MARKET_ARCHIVE_CONFIG.minutesAfter *
      60_000

  ).toISOString();

  return {

    from,

    to,

    timeframe:
      MARKET_ARCHIVE_CONFIG.timeframe,

    minutesBefore:
      MARKET_ARCHIVE_CONFIG.minutesBefore,

    minutesAfter:
      MARKET_ARCHIVE_CONFIG.minutesAfter,

    checkpoints:
      MARKET_ARCHIVE_CONFIG.checkpoints,

  };

}