import "server-only";

import { getCalendarDatabase } from "./database";

import type {
  TickAtlasEventMapping,
} from "./tickatlas-mapping";

// ==========================================
// TYPES
// ==========================================

export interface TickAtlasRegistryRow {
  provider_series_id: string;
  original_name: string;
  name_ar: string | null;
  name_en: string | null;
  country_code: string | null;
  currency: string;
  event_code: string | null;
  measure_key: string | null;
  unit: string | null;
  importance: number | null;
  review_status: string;
  is_active: boolean;
}

export type TickAtlasRegistry = Map<
  string,
  TickAtlasEventMapping
>;

// ==========================================
// LOAD APPROVED INDICATORS
// ==========================================

export async function loadTickAtlasRegistry():
  Promise<TickAtlasRegistry> {

  const database = getCalendarDatabase();

  const registry: TickAtlasRegistry = new Map();

  const PAGE_SIZE = 1000;

  let offset = 0;

  while (true) {

    const { data, error } = await database
      .from("economic_indicator_registry")
      .select(`
        provider_series_id,
        original_name,
        name_ar,
        name_en,
        country_code,
        currency,
        event_code,
        measure_key,
        unit,
        importance,
        review_status,
        is_active
      `)
      .eq("data_provider", "tickatlas")
      .eq("review_status", "approved")
      .eq("is_active", true)
      .order("provider_series_id", {
        ascending: true,
      })
      .range(
        offset,
        offset + PAGE_SIZE - 1
      );

    if (error) {

      throw new Error(
        `TickAtlas registry load failed: ${error.message}`
      );

    }

    const rows =
      (data ?? []) as TickAtlasRegistryRow[];

    for (const row of rows) {

      if (
        !row.provider_series_id ||
        !row.name_ar?.trim() ||
        !row.name_en?.trim() ||
        !row.country_code?.trim() ||
        !row.measure_key?.trim() ||
        !/^[A-Z]{3}$/.test(row.currency) ||
        (
          row.importance !== 1 &&
          row.importance !== 2 &&
          row.importance !== 3
        )
      ) {

        throw new Error(
          `Invalid approved indicator: ${row.provider_series_id}`
        );

      }

      registry.set(
        row.provider_series_id,
        {

          country: row.country_code,

          currency: row.currency,

          ar: row.name_ar,

          en: row.name_en,

          guide: row.event_code,

          importance: row.importance,

          measure: row.measure_key,

        }
      );

    }

    if (rows.length < PAGE_SIZE) {
      break;
    }

    offset += PAGE_SIZE;

  }

  if (registry.size === 0) {

    throw new Error(
      "TickAtlas registry is empty"
    );

  }

  return registry;

}

// ==========================================
// RESOLVE ECONOMIC INDICATOR
// ==========================================

export function resolveTickAtlasMapping(
  registry: TickAtlasRegistry,
  seriesId: string | null,
  currency: string
): TickAtlasEventMapping | null {

  if (!seriesId) {
    return null;
  }

  const mapping = registry.get(seriesId);

  if (!mapping) {
    return null;
  }

  if (mapping.currency !== currency) {
    return null;
  }

  return mapping;

}