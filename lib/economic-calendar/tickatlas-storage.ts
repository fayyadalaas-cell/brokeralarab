import "server-only";

import {
  getCalendarDatabase,
} from "./database";

import type {
  TickAtlasEvent,
} from "./tickatlas-provider";

import type {
  TickAtlasNormalizationResult,
} from "./tickatlas-normalizer";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const BATCH_SIZE = 100;

// ==========================================
// TYPES
// ==========================================

type ProcessingStatus =
  | "pending"
  | "normalized"
  | "merged"
  | "unmapped"
  | "conflict"
  | "ignored";

interface RawProviderEventRow {

  data_provider: string;

  provider_event_id: string;

  provider_series_id: string | null;

  provider_source: string;

  event_name: string;

  currency: string;

  event_datetime: string;

  raw_payload: TickAtlasEvent;

  processing_status: ProcessingStatus;

  processing_note: string | null;

  last_seen_at: string;

}

interface ProcessingInformation {

  status: ProcessingStatus;

  note: string | null;

}

export interface TickAtlasStorageResult {

  received: number;

  inserted: number;

  updated: number;

  unchanged: number;

  batches: number;

}

// ==========================================
// BUILD PROCESSING STATUS INDEX
// ==========================================

function buildProcessingIndex(
  result: TickAtlasNormalizationResult
): Map<string, ProcessingInformation> {

  const index = new Map<
    string,
    ProcessingInformation
  >();

  for (const event of result.unmapped) {

    index.set(event.id, {

      status: "unmapped",

      note: "Indicator requires registry review",

    });

  }

  for (const event of result.unmatchedSecondary) {

    index.set(event.id, {

      status: "pending",

      note: "Secondary event requires matching review",

    });

  }

  for (const event of result.events) {

    index.set(event.primary_event_id, {

      status: "normalized",

      note: null,

    });

    if (event.secondary_event_id) {

      index.set(event.secondary_event_id, {

        status: "merged",

        note:
          `Merged with ${event.primary_event_id}`,

      });

    }

  }

  for (const conflict of result.conflicts) {

    for (const event of conflict.events) {

      index.set(event.id, {

        status: "conflict",

        note: conflict.reason,

      });

    }

  }

  return index;

}

// ==========================================
// STABLE JSON COMPARISON
// ==========================================

function stableSerialize(
  value: unknown
): string {

  if (value === null) {
    return "null";
  }

  if (Array.isArray(value)) {

    return "[" +
      value.map(stableSerialize).join(",") +
      "]";

  }

  if (typeof value === "object") {

    const object =
      value as Record<string, unknown>;

    return "{" +

      Object.keys(object)
        .sort()
        .map(key =>

          JSON.stringify(key) +
          ":" +
          stableSerialize(object[key])

        )
        .join(",") +

      "}";

  }

  return JSON.stringify(value) ?? "null";

}

// ==========================================
// CHECK WHETHER A ROW HAS CHANGED
// ==========================================

function hasChanged(

  existing: Record<string, unknown>,

  incoming: RawProviderEventRow

): boolean {

  return (

    existing.provider_series_id !==
      incoming.provider_series_id ||

    existing.provider_source !==
      incoming.provider_source ||

    existing.event_name !==
      incoming.event_name ||

    existing.currency !==
      incoming.currency ||

    Date.parse(
      String(existing.event_datetime)
    ) !==
      Date.parse(incoming.event_datetime) ||

    existing.processing_status !==
      incoming.processing_status ||

    existing.processing_note !==
      incoming.processing_note ||

    stableSerialize(existing.raw_payload) !==
      stableSerialize(incoming.raw_payload)

  );

}

// ==========================================
// STORE RAW EVENTS
// ==========================================

export async function storeTickAtlasRawEvents(

  rawEvents: TickAtlasEvent[],

  normalized: TickAtlasNormalizationResult

): Promise<TickAtlasStorageResult> {

  const database =
    getCalendarDatabase();

  const now =
    new Date().toISOString();

  const processingIndex =
    buildProcessingIndex(normalized);

  const uniqueEvents = new Map<
    string,
    TickAtlasEvent
  >();

  for (const event of rawEvents) {

    const existing =
      uniqueEvents.get(event.id);

    if (
      existing &&
      stableSerialize(existing) !==
        stableSerialize(event)
    ) {

      throw new Error(
        `Conflicting duplicate event ID: ${event.id}`
      );

    }

    uniqueEvents.set(
      event.id,
      event
    );

  }

  const rows: RawProviderEventRow[] =
    Array.from(uniqueEvents.values())
      .map(event => {

        const processing =
          processingIndex.get(event.id);

        return {

          data_provider: PROVIDER,

          provider_event_id: event.id,

          provider_series_id:
            event.series_id,

          provider_source:
            event.source,

          event_name:
            event.event,

          currency:
            event.currency,

          event_datetime:
            new Date(event.datetime)
              .toISOString(),

          raw_payload:
            event,

          processing_status:
            processing?.status ?? "pending",

          processing_note:
            processing?.note ?? null,

          last_seen_at:
            now,

        };

      });

  let inserted = 0;

  let updated = 0;

  let unchanged = 0;

  let batches = 0;

  // ========================================
  // PROCESS BATCHES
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

    const ids = batch.map(
      row => row.provider_event_id
    );

    const {
      data: existingRows,
      error: readError,
    } = await database

      .from("economic_provider_events")

      .select(`
        provider_event_id,
        provider_series_id,
        provider_source,
        event_name,
        currency,
        event_datetime,
        raw_payload,
        processing_status,
        processing_note
      `)

      .eq("data_provider", PROVIDER)

      .in("provider_event_id", ids);

    if (readError) {

      throw new Error(
        `Raw event read failed: ${readError.message}`
      );

    }

    const existingMap = new Map(

      (existingRows ?? []).map(row => [

        row.provider_event_id,

        row,

      ])

    );

    const changedRows:
      RawProviderEventRow[] = [];

    let batchInserted = 0;

    let batchUpdated = 0;

    for (const row of batch) {

      const existing =
        existingMap.get(row.provider_event_id);

      if (!existing) {

        changedRows.push(row);

        batchInserted++;

        continue;

      }

      if (hasChanged(existing, row)) {

        changedRows.push(row);

        batchUpdated++;

      } else {

        unchanged++;

      }

    }

    if (changedRows.length > 0) {

      const { error: writeError } =
        await database

          .from("economic_provider_events")

          .upsert(changedRows, {

            onConflict:
              "data_provider,provider_event_id",

          });

      if (writeError) {

        throw new Error(
          `Raw event write failed: ${writeError.message}`
        );

      }

      inserted += batchInserted;

      updated += batchUpdated;

    }

    batches++;

  }

  return {

    received: rawEvents.length,

    inserted,

    updated,

    unchanged,

    batches,

  };

}