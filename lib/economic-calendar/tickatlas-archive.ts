import "server-only";

import {
  getCalendarDatabase,
} from "./database";

import type {
  TickAtlasNormalizationResult,
} from "./tickatlas-normalizer";

// ==========================================
// CONFIGURATION
// ==========================================

const TABLE = "economic_event_archive";

const PROVIDER = "tickatlas";

const BATCH_SIZE = 100;

const PRE_RELEASE_WINDOW_MS =
  60 * 60 * 1000;

const INITIAL_RELEASE_WINDOW_MS =
  5 * 60 * 1000;

// ==========================================
// TYPES
// ==========================================

type NormalizedEvent =
  TickAtlasNormalizationResult["events"][number];

type SnapshotType =
  | "pre_release"
  | "initial_release"
  | "revision";

interface ParsedValue {

  value: number;

  unit: string;

}

interface ArchiveRecord {

  event_key: string;

  snapshot_type: SnapshotType;

  revision_number: number;

  actual_value: string | null;

  forecast_value: string | null;

  previous_value: string | null;

  forecast_origin: string | null;

  previous_origin: string | null;

  event_datetime: string;

  captured_at: string;

}

// ==========================================
// SAFE NUMERIC VALUE PARSER
// ==========================================

function parseEconomicValue(
  input: string | null
): ParsedValue | null {

  if (!input?.trim()) {
    return null;
  }

  const cleaned = input
    .trim()
    .replace(/\u2212/g, "-");

  const match = cleaned.match(
    /^([+-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s*(%|K|M|B|T)?$/i
  );

  if (!match) {
    return null;
  }

  const numeric = Number(
    match[1].replace(/,/g, "")
  );

  if (!Number.isFinite(numeric)) {
    return null;
  }

  const suffix =
    (match[2] ?? "").toUpperCase();

  const multipliers: Record<string, number> = {
    K: 1000,
    M: 1000000,
    B: 1000000000,
    T: 1000000000000,
  };

  const value =
    numeric * (multipliers[suffix] ?? 1);

  if (!Number.isFinite(value)) {
    return null;
  }

  return {

    value,

    unit: suffix === "%"
      ? "percent"
      : "number",

  };

}

// ==========================================
// CALCULATE ECONOMIC SURPRISE
// ==========================================

function calculateSurprise(

  actual: string | null,

  forecast: string | null

) {

  const actualParsed =
    parseEconomicValue(actual);

  const forecastParsed =
    parseEconomicValue(forecast);

  if (

    !actualParsed ||

    !forecastParsed ||

    actualParsed.unit !== forecastParsed.unit

  ) {

    return {

      surprise_value: null,

      surprise_percent: null,

    };

  }

  const difference =
    actualParsed.value -
    forecastParsed.value;

  const relativeDifference =
    forecastParsed.value !== 0

      ? (
          difference /
          Math.abs(forecastParsed.value)
        ) * 100

      : null;

  return {

    surprise_value:
      Number.isFinite(difference)
        ? difference
        : null,

    surprise_percent:
      relativeDifference !== null &&
      Number.isFinite(relativeDifference)

        ? relativeDifference

        : null,

  };

}

// ==========================================
// PREPARE ARCHIVE SNAPSHOT
// ==========================================

function prepareSnapshot(

  event: NormalizedEvent,

  snapshotType: SnapshotType,

  revisionNumber: number,

  capturedAt: string,

  preRelease?: ArchiveRecord

) {

  const actualValue =
    snapshotType === "pre_release"

      ? null

      : event.actual;

  // Never reconstruct a pre-release forecast
  // from data first received after publication.

  const forecastValue =
    snapshotType === "pre_release"

      ? event.forecast

      : preRelease?.forecast_value ?? null;

  const previousValue =
    snapshotType === "pre_release"

      ? event.previous

      : preRelease
        ? preRelease.previous_value
        : event.previous;

  const actualNumeric =
    parseEconomicValue(actualValue);

  const forecastNumeric =
    parseEconomicValue(forecastValue);

  const previousNumeric =
    parseEconomicValue(previousValue);

  const surprise = calculateSurprise(
    actualValue,
    forecastValue
  );

  return {

    event_key: event.event_key,

    data_provider: PROVIDER,

    provider_event_id:
      event.provider_event_id,

    provider_series_id:
      event.provider_series_code,

    event_code:
      event.event_code,

    event_name_ar:
      event.event_name_ar,

    event_name_en:
      event.event_name_en,

    country_code:
      event.country_code,

    currency:
      event.currency,

    measure_key:
      event.provider_measure_key,

    importance:
      event.importance,

    event_datetime:
      event.event_datetime,

    reference_period:
      event.reference_period,

    unit:
      actualNumeric?.unit ??
      forecastNumeric?.unit ??
      previousNumeric?.unit ??
      null,

    previous_value:
      previousValue,

    forecast_value:
      forecastValue,

    actual_value:
      actualValue,

    forecast_origin:
      snapshotType === "pre_release"

        ? event.forecast_origin

        : preRelease?.forecast_origin ?? null,

    previous_origin:
      snapshotType === "pre_release"

        ? event.previous_origin

        : preRelease
          ? preRelease.previous_origin
          : event.previous_origin,

    actual_origin:
      actualValue !== null
        ? "primary"
        : null,

    actual_numeric:
      actualNumeric?.value ?? null,

    forecast_numeric:
      forecastNumeric?.value ?? null,

    previous_numeric:
      previousNumeric?.value ?? null,

    ...surprise,

    revision_number:
      revisionNumber,

    snapshot_type:
      snapshotType,

    captured_at:
      capturedAt,

  };

}

// ==========================================
// STORE ECONOMIC ARCHIVE
// ==========================================

export async function archiveTickAtlasEvents(

  normalized: TickAtlasNormalizationResult,

  observedAt: Date = new Date(),

  dryRun: boolean = true

) {

  const database =
    getCalendarDatabase();

  const capturedAt =
    observedAt.toISOString();

  const nowMs =
    observedAt.getTime();

  const candidates =
    normalized.events.filter(event => {

      const releaseTime =
        Date.parse(event.event_datetime);

      if (!Number.isFinite(releaseTime)) {
        return false;
      }

      if (!event.provider_series_code) {
        return false;
      }

      if (
        event.actual_status === "not_applicable"
      ) {
        return false;
      }

      const timeUntilRelease =
        releaseTime - nowMs;

      const isPreRelease =

        timeUntilRelease > 0 &&

        timeUntilRelease <=
          PRE_RELEASE_WINDOW_MS &&

        event.actual === null &&

        (
          event.forecast !== null ||
          event.previous !== null
        );

      const isReleased =

        releaseTime <= nowMs &&

        event.actual_status === "released" &&

        event.actual !== null &&

        event.actual.trim().length > 0;

      return isPreRelease || isReleased;

    });

  let preReleaseInserted = 0;

  let preReleaseUpdated = 0;

    let initialReleaseInserted = 0;

  let lateInitialReleaseSkipped = 0;

  let revisionsInserted = 0;

  let unchanged = 0;

  // ========================================
  // PROCESS ARCHIVE CANDIDATES
  // ========================================

  for (

    let offset = 0;

    offset < candidates.length;

    offset += BATCH_SIZE

  ) {

    const batch = candidates.slice(
      offset,
      offset + BATCH_SIZE
    );

    const keys = batch.map(
      event => event.event_key
    );

    const archiveMap =
      new Map<string, ArchiveRecord[]>();

    const PAGE_SIZE = 500;

    let pageOffset = 0;

    // ======================================
    // LOAD EXISTING ARCHIVE
    // ======================================

    while (true) {

      const { data, error } =
        await database

          .from(TABLE)

          .select(`
            event_key,
            snapshot_type,
            revision_number,
            actual_value,
            forecast_value,
            previous_value,
            forecast_origin,
            previous_origin,
            event_datetime,
            captured_at
          `)

          .eq("data_provider", PROVIDER)

          .in("event_key", keys)

          .order("id", {
            ascending: true,
          })

          .range(
            pageOffset,
            pageOffset + PAGE_SIZE - 1
          );

      if (error) {

        throw new Error(
          `Economic archive read failed: ${error.message}`
        );

      }

      const rows =
        (data ?? []) as ArchiveRecord[];

      for (const row of rows) {

        const records =
          archiveMap.get(row.event_key) ?? [];

        records.push(row);

        archiveMap.set(
          row.event_key,
          records
        );

      }

      if (rows.length < PAGE_SIZE) {
        break;
      }

      pageOffset += PAGE_SIZE;

    }

    const inserts:
      ReturnType<typeof prepareSnapshot>[] = [];

    const preReleaseUpdates:
      ReturnType<typeof prepareSnapshot>[] = [];

    // ======================================
    // BUILD ARCHIVE SNAPSHOTS
    // ======================================

    for (const event of batch) {

      const history =
        archiveMap.get(event.event_key) ?? [];

      const releaseTime =
        Date.parse(event.event_datetime);

      const preRelease = history.find(
        item =>
          item.snapshot_type === "pre_release"
      );

      const initialRelease = history.find(
        item =>
          item.snapshot_type === "initial_release"
      );

      // ====================================
      // PRE-RELEASE SNAPSHOT
      // ====================================

      if (releaseTime > nowMs) {

        // Do not change the original forecast
        // after an initial result was recorded.

        if (initialRelease) {

          unchanged++;

          continue;

        }

        if (!preRelease) {

          inserts.push(

            prepareSnapshot(
              event,
              "pre_release",
              0,
              capturedAt
            )

          );

          preReleaseInserted++;

        } else {

          const mergedEvent = {

            ...event,

            forecast:
              event.forecast ??
              preRelease.forecast_value,

            previous:
              event.previous ??
              preRelease.previous_value,

            forecast_origin:
              event.forecast === null

                ? preRelease.forecast_origin as
                    NormalizedEvent["forecast_origin"]

                : event.forecast_origin,

            previous_origin:
              event.previous === null

                ? preRelease.previous_origin as
                    NormalizedEvent["previous_origin"]

                : event.previous_origin,

          };

          if (

            Date.parse(preRelease.captured_at)
              < nowMs &&

            (

              preRelease.forecast_value !==
                mergedEvent.forecast ||

              preRelease.previous_value !==
                mergedEvent.previous ||

              preRelease.forecast_origin !==
                mergedEvent.forecast_origin ||

              preRelease.previous_origin !==
                mergedEvent.previous_origin ||

              Date.parse(
                preRelease.event_datetime
              ) !== releaseTime

            )

          ) {

            preReleaseUpdates.push(

              prepareSnapshot(
                mergedEvent,
                "pre_release",
                0,
                capturedAt
              )

            );

            preReleaseUpdated++;

          } else {

            unchanged++;

          }

        }

        continue;

      }

      // ====================================
      // INITIAL RELEASE
      // ====================================

      const validPreRelease =

        preRelease &&

        Date.parse(preRelease.captured_at)
          < releaseTime &&

        Date.parse(preRelease.event_datetime)
          === releaseTime

          ? preRelease

          : undefined;

            if (!initialRelease) {

        const releaseDelayMs =
          nowMs - releaseTime;

        if (
          event.time_type !== "scheduled" ||
          releaseDelayMs < 0 ||
          releaseDelayMs > INITIAL_RELEASE_WINDOW_MS
        ) {

          lateInitialReleaseSkipped++;

          continue;

        }

        inserts.push(

          prepareSnapshot(

            event,

            "initial_release",

            0,

            capturedAt,

            validPreRelease

          )

        );

        initialReleaseInserted++;

        continue;

      }

      // ====================================
      // ECONOMIC REVISIONS
      // ====================================

      const revisions = history

        .filter(
          item =>
            item.snapshot_type === "revision"
        )

        .sort(
          (a, b) =>
            b.revision_number -
            a.revision_number
        );

      const latest =
        revisions[0] ?? initialRelease;

      const previousActual =
        parseEconomicValue(latest.actual_value);

      const currentActual =
        parseEconomicValue(event.actual);

      const sameNumericValue =

        previousActual !== null &&

        currentActual !== null &&

        previousActual.unit ===
          currentActual.unit &&

        previousActual.value ===
          currentActual.value;

      if (

        latest.actual_value === event.actual ||

        sameNumericValue ||

        Date.parse(latest.captured_at) >= nowMs

      ) {

        unchanged++;

        continue;

      }

      // Changed provider reading:
      // preserve the original result.

      inserts.push(

        prepareSnapshot(

          event,

          "revision",

          latest.revision_number + 1,

          capturedAt,

          validPreRelease

        )

      );

      revisionsInserted++;

    }

    // ======================================
    // DRY RUN — NO WRITES
    // ======================================

    if (dryRun) {
      continue;
    }

    // ======================================
    // INSERT IMMUTABLE SNAPSHOTS
    // ======================================

    if (inserts.length > 0) {

      const { error } =
        await database

          .from(TABLE)

          .insert(inserts);

      if (error) {

        throw new Error(
          `Economic archive insert failed: ${error.message}`
        );

      }

    }

    // ======================================
    // UPDATE PRE-RELEASE SNAPSHOTS
    // ======================================

    for (const row of preReleaseUpdates) {

      const { error } =
        await database

          .from(TABLE)

          .update(row)

          .eq("data_provider", PROVIDER)

          .eq("event_key", row.event_key)

          .eq("snapshot_type", "pre_release")

          .eq("revision_number", 0)

          .lt("captured_at", capturedAt);

      if (error) {

        throw new Error(
          `Pre-release archive update failed: ${error.message}`
        );

      }

    }

  }

  return {

    mode:
      dryRun ? "dry-run" : "write",

    received:
      normalized.events.length,

    eligible:
      candidates.length,

    preReleaseInserted,

    preReleaseUpdated,

        initialReleaseInserted,

    lateInitialReleaseSkipped,

    revisionsInserted,

    unchanged,

  };

}