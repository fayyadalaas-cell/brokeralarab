import "server-only";
import { withTickAtlasBudget } from "./tickatlas-api-budget";

const API_BASE = "https://tickatlas.com/v1";

export const TICKATLAS_CURRENCIES = [
  "USD",
  "EUR",
  "GBP",
  "JPY",
  "CAD",
  "AUD",
  "NZD",
  "CHF",
  "CNY",
] as const;

const PAGE_LIMIT = 500;
const MAX_PAGES = 10;
const REQUEST_TIMEOUT = 15000;
const MAX_CALENDAR_FETCH_MS = 25000;

export type TickAtlasCurrency =
  (typeof TICKATLAS_CURRENCIES)[number];

export type TickAtlasImpact =
  "high" | "medium" | "low" | "none" | "holiday";

export type TickAtlasSource =
  "primary" | "secondary";

export interface TickAtlasEvent {
  id: string;
  datetime: string;
  currency: string;
  event: string;
  impact: TickAtlasImpact;
  forecast: string | null;
  previous: string | null;
  actual: string | null;
  source: TickAtlasSource;
  series_id: string | null;
}

export interface TickAtlasPagination {
  offset: number;
  limit: number;
  total: number;
  has_more: boolean;
}

export interface TickAtlasCalendarPage {
  success: boolean;

  data: {
    events: TickAtlasEvent[];
    count: number;

    pagination: TickAtlasPagination;

    range?: {
      from: string;
      to: string;
    };
  };
}

export interface TickAtlasCalendarOptions {
  nextHours?: number;
  prevHours?: number;
  from?: string;
  to?: string;
  currencies?: readonly string[];
  impact?: TickAtlasImpact;
  source?: TickAtlasSource;
}

export interface TickAtlasCalendarResult {
  confirmedRange: { from: string; to: string } | null;
  events: TickAtlasEvent[];
  count: number;
  total: number;
  requests: number;
  fetchedAt: string;
}

// ==========================================
// API CLIENT
// ==========================================

async function tickAtlasRequest<T>(
  endpoint: string,
  params: URLSearchParams
): Promise<T> {

  const apiKey = process.env.TICKATLAS_API_KEY;

  if (!apiKey) {
    throw new Error(
      "TICKATLAS_API_KEY is missing"
    );
  }

  return withTickAtlasBudget<T>("calendar", 2, async () => {
  const response = await fetch(
    `${API_BASE}${endpoint}?${params.toString()}`,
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

    if (response.status === 429) {
      throw new Error(
        "TickAtlas API rate limit exceeded"
      );
    }

    if (response.status === 401) {
      throw new Error(
        "TickAtlas API authentication failed"
      );
    }

    if (response.status === 403) {
      throw new Error(
        "TickAtlas API permission denied"
      );
    }

    throw new Error(
      `TickAtlas API HTTP ${response.status}`
    );
  }

  return (await response.json()) as T;
  });
}

// ==========================================
// CALENDAR QUERY PARAMETERS
// ==========================================

function buildCalendarParams(
  options: TickAtlasCalendarOptions
): URLSearchParams {

  const params = new URLSearchParams();

  const next = options.nextHours;
  const prev = options.prevHours;

  if (
    next !== undefined &&
    (
      !Number.isInteger(next) ||
      next < 1 ||
      next > 720
    )
  ) {
    throw new Error(
      "nextHours must be between 1 and 720"
    );
  }

  if (
    prev !== undefined &&
    (
      !Number.isInteger(prev) ||
      prev < 1 ||
      prev > 96
    )
  ) {
    throw new Error(
      "prevHours must be between 1 and 96"
    );
  }

  if (
    (next ?? 0) + (prev ?? 0) > 720
  ) {
    throw new Error(
      "TickAtlas calendar range exceeds 30 days"
    );
  }

  if (
    (next !== undefined || prev !== undefined) &&
    (options.from || options.to)
  ) {
    throw new Error(
      "Use relative hours or explicit dates, not both"
    );
  }

  if (next !== undefined) {
    params.set("next_hours", String(next));
  }

  if (prev !== undefined) {
    params.set("prev_hours", String(prev));
  }

  if (options.from) {
    params.set("from", options.from);
  }

  if (options.to) {
    params.set("to", options.to);
  }

  if (
    next === undefined &&
    prev === undefined &&
    !options.from &&
    !options.to
  ) {
    params.set("next_hours", "168");
  }

  params.set(
    "currencies",
    (
      options.currencies ??
      TICKATLAS_CURRENCIES
    ).join(",")
  );

  if (options.impact) {
    params.set("impact", options.impact);
  }

  if (options.source) {
    params.set("source", options.source);
  }

  params.set("limit", String(PAGE_LIMIT));

  return params;
}

// ==========================================
// EVENT VALIDATION
// ==========================================

function isNullableString(
  value: unknown
): boolean {

  return (
    value === null ||
    typeof value === "string"
  );
}

function isValidEvent(
  event: TickAtlasEvent
): boolean {

  if (!event || typeof event !== "object") {
    return false;
  }

  return (

    typeof event.id === "string" &&
    event.id.trim().length > 0 &&

    typeof event.event === "string" &&
    event.event.trim().length > 0 &&

    typeof event.currency === "string" &&
    /^[A-Z]{3}$/.test(event.currency) &&

    typeof event.datetime === "string" &&
    Number.isFinite(
      Date.parse(event.datetime)
    ) &&

    ["high", "medium", "low", "none", "holiday"].includes(
      event.impact
    ) &&

    ["primary", "secondary"].includes(
      event.source
    ) &&

    isNullableString(event.forecast) &&
    isNullableString(event.previous) &&
    isNullableString(event.actual) &&
    isNullableString(event.series_id)

  );
}

// ==========================================
// FETCH ECONOMIC CALENDAR
// ==========================================

export async function fetchTickAtlasCalendar(
  options: TickAtlasCalendarOptions = {}
): Promise<TickAtlasCalendarResult> {

  const params = buildCalendarParams(options);

  const events = new Map<
    string,
    TickAtlasEvent
  >();

  let offset = 0;
  let requests = 0;
  let received = 0;
  let total: number | null = null;
  let rangeStart = -Infinity;
  let rangeEnd = Infinity;
  let rangeConfirmed = true;

  const fetchedAt = new Date().toISOString();
  const fetchStartedMs = Date.now();

  for (
    let page = 0;
    page < MAX_PAGES;
    page++
  ) {

    if (Date.now() - fetchStartedMs >= MAX_CALENDAR_FETCH_MS) {
      throw new Error("TickAtlas calendar fetch deadline exceeded");
    }


    params.set(
      "offset",
      String(offset)
    );

    const response =
      await tickAtlasRequest<TickAtlasCalendarPage>(
        "/calendar",
        params
      );

    requests++;

    if (
      response?.success !== true ||
      !Array.isArray(response.data?.events) ||
      !response.data?.pagination
    ) {
      throw new Error(
        "Invalid TickAtlas calendar response"
      );
    }

    const batch = response.data.events;
    const pagination = response.data.pagination;

    if (
      !Number.isInteger(pagination.total) ||
      pagination.total < 0 ||
      pagination.offset !== offset ||
      !Number.isInteger(pagination.limit) ||
      pagination.limit < 1 ||
      batch.length > pagination.limit ||
      response.data.count !== batch.length ||
      typeof pagination.has_more !== "boolean"
    ) {
      throw new Error(
        "Invalid TickAtlas pagination metadata"
      );
    }

    if (
      total !== null &&
      total !== pagination.total
    ) {
      throw new Error(
        "TickAtlas calendar changed during pagination"
      );
    }

    total = pagination.total;

    const from = Date.parse(response.data.range?.from ?? "");
    const to = Date.parse(response.data.range?.to ?? "");
    if (!Number.isFinite(from) || !Number.isFinite(to) || from >= to) {
      rangeConfirmed = false;
    } else {
      rangeStart = Math.max(rangeStart, from);
      rangeEnd = Math.min(rangeEnd, to);
    }

    for (const event of batch) {

      if (!isValidEvent(event)) {

  console.error(
    "[TickAtlas Invalid Event]",
    JSON.stringify(event, null, 2)
  );

  throw new Error(
    "Invalid economic event received"
  );

}

      if (events.has(event.id)) {
        throw new Error(
          "Duplicate TickAtlas event ID received"
        );
      }

      events.set(event.id, event);
    }

    received += batch.length;

    if (!pagination.has_more) {

      if (received !== total) {
        throw new Error(
          "Incomplete TickAtlas calendar response"
        );
      }

      const sortedEvents = Array.from(
        events.values()
      ).sort(
        (a, b) =>
          Date.parse(a.datetime) -
          Date.parse(b.datetime)
      );

      return {

        events: sortedEvents,
         confirmedRange: rangeConfirmed && rangeStart < rangeEnd ? { from: new Date(rangeStart).toISOString(), to: new Date(rangeEnd).toISOString() } : null,

        count: sortedEvents.length,

        total,

        requests,

        fetchedAt,

      };
    }

    if (
      batch.length === 0 ||
      received >= total
    ) {
      throw new Error(
        "TickAtlas pagination did not advance"
      );
    }

    offset += pagination.limit;
  }

  throw new Error(
    "TickAtlas maximum pagination limit reached"
  );
}