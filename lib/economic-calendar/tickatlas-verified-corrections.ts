import "server-only";

import { getCalendarDatabase } from "./database";

import type { TickAtlasEvent } from "./tickatlas-provider";

import type {
  NormalizedTickAtlasEvent as NormalizedEvent,
} from "./tickatlas-normalizer";

type ValueOrigin = "primary" | "secondary";

export interface VerifiedCorrection {
  event_key: string;
  provider_series_id: string;
  original_event_datetime: string;
  corrected_event_datetime: string | null;
  apply_schedule_before_normalization: boolean;
  actual_value: string | null;
  forecast_value: string | null;
  previous_value: string | null;
  forecast_origin: ValueOrigin | null;
  previous_origin: ValueOrigin | "official" | null;
  secondary_event_id: string | null;
  excluded_event_key: string | null;
  excluded_event_datetime: string | null;
}

// ==========================================
// CALENDAR DATE HELPERS
// ==========================================

function getCalendarDates(timestamp: string) {

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(timestamp));

  const year = parts.find(part => part.type === "year")!.value;
  const month = parts.find(part => part.type === "month")!.value;
  const day = parts.find(part => part.type === "day")!.value;

  const eventDate = `${year}-${month}-${day}`;

  const week = new Date(`${eventDate}T12:00:00Z`);

  week.setUTCDate(
    week.getUTCDate() - week.getUTCDay()
  );

  return {
    event_date: eventDate,
    week_start: week.toISOString().slice(0, 10),
  };

}

// ==========================================
// APPLY VERIFIED CORRECTIONS
// ==========================================

function applyCorrections(
  events: NormalizedEvent[],
  corrections: VerifiedCorrection[],
  now = Date.now()
): NormalizedEvent[] {

  const byKey = new Map(
    corrections.map(correction => [
      correction.event_key,
      correction,
    ])
  );

  const excluded = new Map<string, VerifiedCorrection>();

  for (const correction of corrections) {

    if (correction.excluded_event_key) {

      if (byKey.has(correction.excluded_event_key)) {
        throw new Error("Conflicting verified calendar corrections");
      }

      excluded.set(
        correction.excluded_event_key,
        correction
      );

    }

  }

  const result: NormalizedEvent[] = [];

  for (const event of events) {

    const timestamp = Date.parse(event.event_datetime);

    const duplicate = excluded.get(event.event_key);

    if (
      duplicate &&
      duplicate.provider_series_id === event.provider_series_code &&
      duplicate.excluded_event_datetime &&
      timestamp === Date.parse(duplicate.excluded_event_datetime) &&
      timestamp <= now
    ) {
      continue;
    }

    const correction = byKey.get(event.event_key);

    if (
      !correction ||
      correction.apply_schedule_before_normalization ||
      correction.provider_series_id !== event.provider_series_code ||
      !Number.isFinite(timestamp)
    ) {
      result.push(event);
      continue;
    }

    const originalTime = Date.parse(
      correction.original_event_datetime
    );

    const correctedTime = correction.corrected_event_datetime
      ? Date.parse(correction.corrected_event_datetime)
      : originalTime;

    if (
      !Number.isFinite(originalTime) ||
      !Number.isFinite(correctedTime) ||
      (timestamp !== originalTime && timestamp !== correctedTime) ||
      originalTime > now ||
      correctedTime > now
    ) {
      result.push(event);
      continue;
    }

    const row = { ...event };

    if (correction.corrected_event_datetime) {

      row.event_datetime =
        new Date(correctedTime).toISOString();

      Object.assign(
        row,
        getCalendarDates(row.event_datetime)
      );

    }

    if (
      correction.actual_value !== null &&
      row.actual_status !== "not_applicable"
    ) {

      row.actual = correction.actual_value;

      row.actual_status = "released";

    }

    if (
      correction.forecast_value !== null &&
      correction.forecast_origin !== null
    ) {

      row.forecast = correction.forecast_value;

      row.forecast_origin = correction.forecast_origin;

    }

    if (
      correction.previous_value !== null &&
      correction.previous_origin !== null
    ) {

      row.previous = correction.previous_value;

      row.previous_origin = correction.previous_origin;

    }

    if (correction.secondary_event_id !== null) {

      row.secondary_event_id =
        correction.secondary_event_id;

    }

    result.push(row);

  }

  return result;

}

// ==========================================
// LOAD ACTIVE VERIFIED CORRECTIONS
// ==========================================

export async function loadVerifiedCalendarCorrections(): Promise<VerifiedCorrection[]> {

  const database = getCalendarDatabase();

  const corrections: VerifiedCorrection[] = [];

  const PAGE_SIZE = 500;

  const MAX_PAGES = 20;

  for (let page = 0; page < MAX_PAGES; page++) {

    const offset = page * PAGE_SIZE;

    const { data, error } = await database

      .from("economic_calendar_verified_corrections")

      .select(`
        event_key,
        provider_series_id,
        original_event_datetime,
        corrected_event_datetime,
        apply_schedule_before_normalization,
        actual_value,
        forecast_value,
        previous_value,
        forecast_origin,
        previous_origin,
        secondary_event_id,
        excluded_event_key,
        excluded_event_datetime
      `)

      .eq("is_active", true)

      .order("event_key", { ascending: true })

      .range(offset, offset + PAGE_SIZE - 1);

    if (error) {

      throw new Error(
        `Verified calendar corrections lookup failed: ${error.message}`
      );

    }

    const rows = (data ?? []) as VerifiedCorrection[];

    corrections.push(...rows);

    if (rows.length < PAGE_SIZE) {

      return corrections;

    }

  }

  throw new Error(
    "Verified calendar corrections pagination limit reached"
  );

}

// ==========================================
// VERIFIED SCHEDULE CORRECTIONS
// ==========================================

export function applyVerifiedScheduleCorrections(
  events: TickAtlasEvent[],
  corrections: VerifiedCorrection[]
): TickAtlasEvent[] {

  const schedules = new Map(
    corrections
      .filter(c => c.apply_schedule_before_normalization)
      .map(c => [c.event_key, c])
  );

  return events.map(event => {

    if (event.source !== "primary") {
      return event;
    }

    const correction = schedules.get("ta:" + event.id);

    if (
      !correction ||
      correction.provider_series_id !== event.series_id ||
      !correction.corrected_event_datetime ||
      correction.actual_value !== null ||
      correction.forecast_value !== null ||
      correction.previous_value !== null ||
      correction.excluded_event_key !== null
    ) {
      return event;
    }

    const incoming = Date.parse(event.datetime);

    const original = Date.parse(
      correction.original_event_datetime
    );

    const corrected = Date.parse(
      correction.corrected_event_datetime
    );

    if (
      !Number.isFinite(incoming) ||
      !Number.isFinite(original) ||
      !Number.isFinite(corrected) ||
      (incoming !== original && incoming !== corrected)
    ) {
      return event;
    }

    return {
      ...event,
      datetime: new Date(corrected).toISOString(),
    };

  });

}

// ==========================================
// APPLY VERIFIED CALENDAR VALUE CORRECTIONS
// ==========================================

export async function applyVerifiedCalendarCorrections(
  events: NormalizedEvent[],
  corrections?: VerifiedCorrection[]
): Promise<NormalizedEvent[]> {

  if (events.length === 0) {
    return events;
  }

  const activeCorrections =
    corrections ?? await loadVerifiedCalendarCorrections();

  return applyCorrections(events, activeCorrections);

}
