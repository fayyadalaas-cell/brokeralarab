/* =========================================================
   BROKER ALARAB
   ECONOMIC CALENDAR V2 — FRONTEND TYPES
========================================================= */

export type CalendarLanguage = "ar" | "en";

export type EventImportance = 0 | 1 | 2 | 3;

export type EventTimeType =
  | "scheduled"
  | "tentative"
  | "all_day";

export type CalendarPeriod =
  | "last_week"
  | "this_week"
  | "next_week"
  | "yesterday"
  | "today"
  | "tomorrow"
  | "day";

export type WeatherLevel =
  | "calm"
  | "moderate"
  | "storm"
  | "unknown";

export type MarketSymbol =
  | "XAUUSD"
  | "EURUSD"
  | "GBPUSD"
  | "USDJPY"
  | "USDCAD"
  | "AUDUSD"
  | "NZDUSD"
  | "USDCHF"
  | "USTECH100"
  | "US500"
  | "WTI"
  | "BRENT";

export type ChartTimeframe =
  | "M1"
  | "M5"
  | "M15";

export type EventDetailsTab =
  | "overview"
  | "reaction"
  | "history";

/* =========================================================
   ECONOMIC EVENT GUIDES
========================================================= */

export interface EconomicEventGuide {

  event_code: string;

  title_ar: string;
  title_en: string;

  description_ar: string;
  description_en: string;

  impact_ar: string;
  impact_en: string;

  affected_assets: string[];

}

/* =========================================================
   PUBLIC ECONOMIC EVENT
========================================================= */

export interface EconomicCalendarEvent {

  id: number;

  event_key: string;

  event_code: string | null;

  event_name_ar: string;
  event_name_en: string;

  country_code: string;
  currency: string;

  event_date: string;
  event_datetime: string | null;

  time_type: EventTimeType;

  importance: EventImportance;

  actual: string | null;
  forecast: string | null;
  previous: string | null;

  unit: string | null;

  actual_status: string | null;

  reference_period: string | null;

  source_url: string | null;
  source_name: string | null;

  week_start: string;
  sort_order: number;

  created_at: string;
  updated_at: string;

  guide: EconomicEventGuide | null;

  market_symbols: MarketSymbol[];

}

/* =========================================================
   CALENDAR WEEKS
========================================================= */

export interface CalendarWeeks {

  today: string;

  yesterday: string;

  tomorrow: string;

  lastWeek: string;

  thisWeek: string;

  nextWeek: string;

  lastWeekEnd: string;

  thisWeekEnd: string;

  nextWeekEnd: string;

}

/* =========================================================
   CALENDAR INFORMATION
========================================================= */

export interface CalendarInfo {

  timezone: string;

  weekStart: string;
  weekEnd: string;

  lastUpdated: string | null;

  totalEvents: number;

  totalAvailableEvents: number;

  totalCurrencies: number;

  totalCountries: number;

  currencies: string[];

  countries: string[];

  highImpactCount: number;

  mediumImpactCount: number;

  lowImpactCount: number;

  actualCount: number;

  lastWeekCount: number;

  currentWeekCount: number;

  nextWeekCount: number;

  weeks: CalendarWeeks;

}

/* =========================================================
   MARKET WEATHER — HOURLY CELL
========================================================= */

export interface MarketWeatherHour {

  hour: number;

  score: number | null;

  level: WeatherLevel;

  eventCount: number;

  highImpactCount: number;

  eventKeys: string[];

}

/* =========================================================
   MARKET WEATHER — MAJOR EVENTS
========================================================= */

export interface MarketWeatherMajorEvent {

  eventKey: string;

  nameAr: string;

  nameEn: string;

  currency: string;

  datetime: string | null;

}

/* =========================================================
   MARKET WEATHER — DAILY SUMMARY
========================================================= */

export interface MarketWeatherDay {

  date: string;

  score: number | null;

  level: WeatherLevel;

  totalEvents: number;

  scheduledCount: number;

  unscheduledCount: number;

  highImpactCount: number;

  mediumImpactCount: number;

  lowImpactCount: number;

  peakHours: number[];

  majorEvents: MarketWeatherMajorEvent[];

  hours: MarketWeatherHour[];

}

/* =========================================================
   MARKET WEATHER — WEEKLY SUMMARY
========================================================= */

export interface MarketWeatherWeek {

  timezone: string;

  weekStart: string;

  weekEnd: string;

  methodology: string;

  calculationVersion: number;

  currency: string | null;

  symbol: string | null;

  totalEvents: number;

  days: MarketWeatherDay[];

}

/* =========================================================
   CALENDAR API RESPONSE
========================================================= */

export interface CalendarApiResponse {

  success: true;

  version: number;

  count: number;

  events: EconomicCalendarEvent[];

  info: CalendarInfo;

  marketWeather: {

    lastWeek: MarketWeatherWeek;

    currentWeek: MarketWeatherWeek;

    nextWeek: MarketWeatherWeek;

  };

}

/* =========================================================
   MARKET CHART CANDLES
========================================================= */

export interface MarketCandle {

  time: number;

  open: number;

  high: number;

  low: number;

  close: number;

  volume: number | null;

}

/* =========================================================
   MARKET REACTION
========================================================= */

export interface MarketReaction {

  event_datetime: string;

  baseline_price: number | null;

  price_after_1m: number | null;
  price_after_5m: number | null;
  price_after_15m: number | null;
  price_after_30m: number | null;
  price_after_60m: number | null;
  price_after_120m: number | null;

  change_1m_pct: number | null;
  change_5m_pct: number | null;
  change_15m_pct: number | null;
  change_30m_pct: number | null;
  change_60m_pct: number | null;
  change_120m_pct: number | null;

  max_up_pct: number | null;
  max_down_pct: number | null;

  volatility_before: number | null;
  volatility_after: number | null;
  volatility_ratio: number | null;

  expected_candle_count: number;

  available_candle_count: number;

  coverage_percent: number;

  analysis_status:
    | "pending"
    | "partial"
    | "completed"
    | "unavailable";

  calculation_version: number;

  calculated_at: string;

}

/* =========================================================
   MARKET REACTION API
========================================================= */

export interface MarketReactionApiResponse {

  success: true;

  version: number;

  event: Pick<
    EconomicCalendarEvent,
    | "event_key"
    | "event_code"
    | "event_name_ar"
    | "event_name_en"
    | "event_datetime"
    | "time_type"
    | "currency"
    | "importance"
    | "actual"
    | "forecast"
    | "previous"
    | "actual_status"
  >;

  symbol: MarketSymbol;

  timeframe: "M1";

  supportedSymbols: MarketSymbol[];

  window: {

    from: string;

    to: string;

    minutesBefore: number;

    minutesAfter: number;

    expectedCandles: number;

  };

  status:
    | "upcoming"
    | "pending"
    | "partial"
    | "completed"
    | "unavailable";

  candles: MarketCandle[];

  reaction: MarketReaction | null;

  coveragePercent: number | null;

  archiveStatus: string | null;

}

/* =========================================================
   HISTORICAL REPLAY
========================================================= */

export interface HistoricalRelease {

  event_key: string;

  event_datetime: string;

  reference_period: string | null;

  actual_value: string | null;

  forecast_value: string | null;

  previous_value: string | null;

  actual_numeric: number | null;

  forecast_numeric: number | null;

  surprise_value: number | null;

  surprise_percent: number | null;

  unit: string | null;

  reaction: Pick<
    MarketReaction,
    | "event_datetime"
    | "baseline_price"
    | "change_1m_pct"
    | "change_5m_pct"
    | "change_15m_pct"
    | "change_30m_pct"
    | "change_60m_pct"
    | "change_120m_pct"
    | "max_up_pct"
    | "max_down_pct"
    | "volatility_before"
    | "volatility_after"
    | "volatility_ratio"
    | "coverage_percent"
    | "analysis_status"
    | "calculation_version"
  > | null;

}

export interface HistoricalStatistics {

  releaseCount: number;

  completedReactionCount: number;

  minimumSampleSize: number;

  sampleSize60m: number;

  volatilitySampleSize: number;

  averageChange60m: number | null;

  averageAbsoluteChange60m: number | null;

  positiveReleaseCount: number | null;

  negativeReleaseCount: number | null;

  averageVolatilityRatio: number | null;

}

export interface HistoricalReplayApiResponse {

  success: true;

  version: number;

  event: Pick<
    EconomicCalendarEvent,
    | "event_key"
    | "event_code"
    | "event_name_ar"
    | "event_name_en"
    | "event_datetime"
    | "currency"
    | "country_code"
  >;

  symbol: MarketSymbol;

  supportedSymbols: MarketSymbol[];

  status:
    | "collecting"
    | "insufficient_history"
    | "available";

  history: HistoricalRelease[];

  statistics: HistoricalStatistics;

}

/* =========================================================
   CALENDAR FILTERS
========================================================= */

export interface CalendarFiltersState {

  country: string;

  currency: string;

  importance: "all" | "1" | "2" | "3";

  asset: "all" | MarketSymbol;

  search: string;

}

/* =========================================================
   COUNTRY AND TIMEZONE
========================================================= */

export interface CalendarCountry {

  code: string;

  name_ar: string;

  name_en: string;

}

export interface CalendarTimezone {

  timezone: string;

  name_ar: string;

  name_en: string;

}

/* =========================================================
   MAIN COMPONENT PROPS
========================================================= */

export interface EconomicCalendarV2Props {

  language: CalendarLanguage;

  initialData?: CalendarApiResponse;

  initialNow?: number;

}