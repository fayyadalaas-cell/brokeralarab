
import "server-only";

const API_BASE =
  "https://www.financecalendar.com/wp-json/fc/v1";

export const FINANCE_CALENDAR_COUNTRIES = [
  "US",
  "GB",
  "EU",
  "DE",
  "JP",
  "CA",
  "AU",
  "CN",
  "CH",
  "NZ",
] as const;

export interface FinanceCalendarForecast {
  measure: string;
  unit: string | null;
  value: string | number | null;
  previous: string | number | null;
  kind?: string;
  basis?: string;
  method?: string;
  source_families?: number;
  as_of?: string | null;
}

export interface FinanceCalendarEvent {
  id: string;
  series_code: string;
  series_name: string;
  name: string;
  title: string;
  country: string;
  category: string;
  impact: "high" | "medium" | "low";
  date: string;
  release_at_utc: string | null;
  release_tz: string | null;
  all_day: boolean;
  period: string | null;
  period_iso?: string | null;
  status: string;
  consensus: string | number | null;
  prior: string | number | null;
  actual: string | number | null;
  unit: string | null;
  source_url: string | null;
  source_name: string | null;
  source_id: string | null;
  time_precision: string | null;
  last_verified_at: string | null;
  data_stale: boolean;
  updated_at: string | null;
  actual_status: string | null;
  actual_as_released?: string | number | null;
  forecasts?: FinanceCalendarForecast[];
  source_license?: unknown;
  source_rights?: unknown;
  data_quality?: unknown;
  time_window_start?: string | null;
  time_window_end?: string | null;
  note?: string | null;
}

export interface FinanceCalendarResponse {
  from: string;
  to: string;
  count: number;
  total: number;
  events: FinanceCalendarEvent[];

  attribution?: {
    source: string;
    terms?: string;
    terms_url?: string;
    docs?: string;
  };

  coverage?: {
    snapshot_generated_at?: string;
    result?: string;
    sources_reported?: number;
    sources_not_healthy?: string[];
  };
}

export async function fetchFinanceCalendar(
  from: string,
  to: string
): Promise<FinanceCalendarResponse> {

  const apiKey = process.env.FINANCE_CALENDAR_API_KEY;

  if (!apiKey) {
    throw new Error(
      "FINANCE_CALENDAR_API_KEY is missing"
    );
  }

  const params = new URLSearchParams({
    from,
    to,
    country: FINANCE_CALENDAR_COUNTRIES.join(","),
    limit: "500",
  });

  const url = `${API_BASE}/calendar?${params.toString()}`;

  const response = await fetch(url, {
    method: "GET",

    headers: {
      "X-API-Key": apiKey,
      Accept: "application/json",
    },

    cache: "no-store",

    signal: AbortSignal.timeout(30000),
  });

  if (!response.ok) {
    throw new Error(
      `Finance Calendar API HTTP ${response.status}`
    );
  }

  const data =
    (await response.json()) as FinanceCalendarResponse;

  if (!Array.isArray(data.events)) {
    throw new Error(
      "Invalid Finance Calendar API response"
    );
  }

  if (
    typeof data.total !== "number" ||
    data.events.length < data.total
  ) {
    throw new Error(
      "Incomplete Finance Calendar API response"
    );
  }

  return data;
}
