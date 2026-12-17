import "server-only";

import {
  applyVerifiedCalendarCorrections,
  type VerifiedCorrection,
} from "./tickatlas-verified-corrections";

import {
  getCalendarDatabase,
} from "./database";

import type {
  TickAtlasNormalizationResult,
} from "./tickatlas-normalizer";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const TABLE = "economic_calendar_staging";

const BATCH_SIZE = 100;

// ==========================================
// TYPES
// ==========================================

type NormalizedEvent =
  TickAtlasNormalizationResult["events"][number];

export interface CalendarStorageResult {
  received: number;
  inserted: number;
  updated: number;
  unchanged: number;
  batches: number;
}

// ==========================================
// PREPARE DATABASE ROW
// ==========================================

// ==========================================
// PRIORITY FOR SIMULTANEOUS RATE DECISIONS
// ==========================================

function getCalendarSortOrder(
  event: NormalizedEvent
): number {

  if (event.event_code === "ecb_rate") {

    switch (event.provider_measure_key) {

      case "deposit-rate":
        return -30;

      case "main":
        return -20;

      case "lending-rate":
        return -10;

      default:
        return 0;

    }

  }

  if (
    event.provider_measure_key === "main" &&
    event.event_code !== null &&
    [
      "fed_rate",
      "boe_rate",
      "boc_rate",
      "boj_rate",
      "rba_rate",
      "rbnz_rate",
      "snb_rate",
    ].includes(event.event_code)
  ) {

    return -30;

  }

  return 0;

}

function prepareRow(event: NormalizedEvent) {

  return {

    event_key: event.event_key,

    event_code: event.event_code,

    event_name_ar: event.event_name_ar,

    event_name_en: event.event_name_en,

    country_code: event.country_code,

    currency: event.currency,

    event_date: event.event_date,

    event_datetime: event.event_datetime,

    time_type: event.time_type,

    importance: event.importance,

    forecast: event.forecast,

    previous: event.previous,

    actual: event.actual,

    actual_status: event.actual_status,

    reference_period: event.reference_period,

    week_start: event.week_start,

    sort_order: getCalendarSortOrder(event),

    data_provider: PROVIDER,

    provider_event_id: event.provider_event_id,

    provider_series_code: event.provider_series_code,

    provider_measure_key: event.provider_measure_key,

    primary_event_id: event.primary_event_id,

    secondary_event_id: event.secondary_event_id,

    forecast_origin: event.forecast_origin,

    previous_origin: event.previous_origin,

    data_stale: false,
    missing_sync_count: 0,
    last_missing_at: null,

  };

}

type CalendarWriteRow =
  ReturnType<typeof prepareRow>;

// ==========================================
// PRESERVE PREVIOUSLY RECEIVED VALUES
// ==========================================

function preserveExistingValues(

  incoming: CalendarWriteRow,

  existing: Record<string, unknown>

): CalendarWriteRow {

  const row = { ...incoming };

  if (Date.parse(String(existing.event_datetime)) !== Date.parse(row.event_datetime)) {
    return row;
  }

  if (
    row.actual === null &&
    typeof existing.actual === "string"
  ) {

    row.actual = existing.actual;

    row.actual_status = "released";

  }

  if (
    row.forecast === null &&
    typeof existing.forecast === "string"
  ) {

    row.forecast = existing.forecast;

    if (
      existing.forecast_origin === "primary" ||
      existing.forecast_origin === "secondary"
    ) {

      row.forecast_origin =
        existing.forecast_origin;

    }

  }

  if (
    row.previous === null &&
    typeof existing.previous === "string"
  ) {

    row.previous = existing.previous;

    if (
      existing.previous_origin === "primary" ||
      existing.previous_origin === "secondary" ||
      existing.previous_origin === "official"
    ) {

      row.previous_origin =
        existing.previous_origin;

    }

  }


  if (
    row.secondary_event_id === null &&
    typeof existing.secondary_event_id === "string"
  ) {

    row.secondary_event_id =
      existing.secondary_event_id;

  }

  return row;

}

// ==========================================
// COMPARE EXISTING AND INCOMING DATA
// ==========================================

function hasChanged(

  existing: Record<string, unknown>,

  incoming: CalendarWriteRow

): boolean {

  for (const [key, value] of Object.entries(incoming)) {

    if (key === "event_datetime") {

      if (
        Date.parse(String(existing[key])) !==
        Date.parse(String(value))
      ) {

        return true;

      }

      continue;

    }

    if (existing[key] !== value) {

      return true;

    }

  }

  return false;

}

// ==========================================
// STORE NORMALIZED CALENDAR EVENTS
// ==========================================

export async function storeTickAtlasCalendarEvents(

  normalized: TickAtlasNormalizationResult,

  verifiedCorrections?: VerifiedCorrection[]

): Promise<CalendarStorageResult> {

    normalized = {

    ...normalized,

    events: await applyVerifiedCalendarCorrections(
      normalized.events,
      verifiedCorrections
    ),

  };

  const database = getCalendarDatabase();

  const now = new Date().toISOString();

  const uniqueEvents =
    new Map<string, CalendarWriteRow>();

  for (const event of normalized.events) {

    if (uniqueEvents.has(event.event_key)) {

      throw new Error(
        `Duplicate normalized event: ${event.event_key}`
      );

    }

    uniqueEvents.set(
      event.event_key,
      prepareRow(event)
    );

  }

  const rows = Array.from(
    uniqueEvents.values()
  );

  let inserted = 0;

  let updated = 0;

  let unchanged = 0;

  let batches = 0;

  // ========================================
  // PROCESS DATABASE BATCHES
  // ========================================

  for (

    let offset = 0;

    offset < rows.length;

    offset += BATCH_SIZE

  ) {

    const batch = rows.slice(
      offset,
      offset + BATCH_SIZE
    );

    const keys = batch.map(
      row => row.event_key
    );

    // ======================================
    // LOAD EXISTING RECORDS
    // ======================================

    const {
      data: existingRows,
      error: readError,
    } = await database

      .from(TABLE)

      .select(`
        event_key,
        event_code,
        event_name_ar,
        event_name_en,
        country_code,
        currency,
        event_date,
        event_datetime,
        time_type,
        importance,
        forecast,
        previous,
        actual,
        actual_status,
        reference_period,
        week_start,
        sort_order,
        data_provider,
        provider_event_id,
        provider_series_code,
        provider_measure_key,
        primary_event_id,
        secondary_event_id,
        forecast_origin,
        previous_origin,
        data_stale,
        missing_sync_count,
        last_missing_at
      `)

      .eq("data_provider", PROVIDER)

      .in("event_key", keys);

    if (readError) {

      throw new Error(
        `Calendar staging read failed: ${readError.message}`
      );

    }

    const existingMap = new Map(

      (existingRows ?? []).map(row => [

        row.event_key,

        row,

      ])

    );

    const changedRows = [];

    let batchInserted = 0;

    let batchUpdated = 0;

    // ======================================
    // DETECT NEW AND CHANGED EVENTS
    // ======================================

    for (const incoming of batch) {

      const existing =
        existingMap.get(incoming.event_key);

      if (!existing) {

        changedRows.push({

          ...incoming,

          last_synced_at: now,

          updated_at: now,

        });

        batchInserted++;

        continue;

      }

      const merged = preserveExistingValues(

        incoming,

        existing

      );

      if (hasChanged(existing, merged)) {

        changedRows.push({

          ...merged,

          last_synced_at: now,

          updated_at: now,

        });

        batchUpdated++;

      } else {

        unchanged++;

      }

    }

    // ======================================
    // WRITE CHANGED RECORDS ONLY
    // ======================================

    if (changedRows.length > 0) {

      const { error: writeError } =
        await database

          .from(TABLE)

          .upsert(changedRows, {

            onConflict: "event_key",

          });

      if (writeError) {

        throw new Error(
          `Calendar staging write failed: ${writeError.message}`
        );

      }

      inserted += batchInserted;

      updated += batchUpdated;

    }

    batches++;

  }

  return {

    received: normalized.events.length,

    inserted,

    updated,

    unchanged,

    batches,

  };

}

// ==========================================
// INSERT REPROCESSED EVENTS ONLY
// ==========================================

export async function insertReprocessedCalendarEvents(

  events: NormalizedEvent[],

  observedAtByPrimaryId: ReadonlyMap<string, string>

) {

    events = await applyVerifiedCalendarCorrections(events);

  const database = getCalendarDatabase();

  if (events.length === 0) {

    return {
      received: 0,
      inserted: 0,
    };

  }

  const keys = new Set<string>();

  const primaryIds = new Set<string>();

  const now = new Date().toISOString();

  const rows = events.map(event => {

    if (keys.has(event.event_key)) {

      throw new Error(
        `Duplicate event key: ${event.event_key}`
      );

    }

    if (primaryIds.has(event.primary_event_id)) {

      throw new Error(
        `Duplicate primary event: ${event.primary_event_id}`
      );

    }

    keys.add(event.event_key);

    primaryIds.add(event.primary_event_id);

    const observedAt = observedAtByPrimaryId.get(
      event.primary_event_id
    );

    if (
      !observedAt ||
      !Number.isFinite(Date.parse(observedAt))
    ) {

      throw new Error(
        `Missing original observation time: ${event.primary_event_id}`
      );

    }

    return {

      ...prepareRow(event),

      last_synced_at:
        new Date(observedAt).toISOString(),

      updated_at: now,

    };

  });

  const { data, error } = await database

    .from(TABLE)

    .insert(rows)

    .select("event_key");

  if (error) {

    throw new Error(
      `Reprocessed calendar insert failed: ${error.message}`
    );

  }

  return {

    received: events.length,

    inserted: (data ?? []).length,

  };

}