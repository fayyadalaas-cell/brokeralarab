
/* =========================================================
   BROKER ALARAB — ECONOMIC CALENDAR TYPES
========================================================= */

export type CalendarLanguage = "ar" | "en";

export type EventImportance = 0 | 1 | 2 | 3;

export type EventTimeType =
  | "scheduled"
  | "tentative"
  | "all_day";

export type CalendarPeriod =
  | "yesterday"
  | "today"
  | "tomorrow"
  | "last_week"
  | "this_week"
  | "next_week";

export type EconomicEventGuide = {
  event_code: string;

  title_ar: string;
  title_en: string;

  description_ar: string;
  description_en: string;

  impact_ar: string;
  impact_en: string;

  affected_assets: string[];
};

export type EconomicCalendarEvent = {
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

  forecast_source_url: string | null;
  forecast_source_name: string | null;
  forecast_as_of: string | null;

  data_provider: string | null;
  provider_event_id: string | null;
  provider_series_code: string | null;
  provider_measure_key: string;

  provider_updated_at: string | null;
  last_verified_at: string | null;
  last_synced_at: string | null;

  data_stale: boolean;

  week_start: string;
  sort_order: number;

  created_at: string;
  updated_at: string;

  guide: EconomicEventGuide | null;
};

export type EconomicCalendarToolProps = {
  language: CalendarLanguage;
  events: EconomicCalendarEvent[];
};

export type CalendarCountry = {
  code: string;
  name_ar: string;
  name_en: string;
  currency: string;
};

export type CalendarTimezone = {
  timezone: string;
  name_ar: string;
  name_en: string;
};
