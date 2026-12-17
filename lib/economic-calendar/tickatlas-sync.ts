import "server-only";

import { randomUUID } from "node:crypto";

import {
  getCalendarDatabase,
} from "./database";

import {
  fetchTickAtlasCalendar,
} from "./tickatlas-provider";

import {
  loadTickAtlasRegistry,
} from "./tickatlas-registry";

import {
  normalizeTickAtlasEvents,
} from "./tickatlas-normalizer";

import {
  loadVerifiedCalendarCorrections,
  applyVerifiedScheduleCorrections,
} from "./tickatlas-verified-corrections";

import {
  storeTickAtlasRawEvents,
} from "./tickatlas-storage";

import {
  storeTickAtlasCalendarEvents,
} from "./tickatlas-calendar-storage";

import {
  archiveTickAtlasEvents,
} from "./tickatlas-archive";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const BATCH_SIZE = 100;

const CURRENCIES = [
  "USD",
  "EUR",
  "GBP",
  "JPY",
  "CAD",
  "AUD",
  "NZD",
  "CHF",
  "CNY",
];

const IMPORTANCE = {
  holiday: 0,
  none: 0,
  low: 1,
  medium: 2,
  high: 3,
} as const;

// ==========================================
// TYPES
// ==========================================

export interface TickAtlasSyncOptions {

  dryRun?: boolean;

  nextHours?: number;

  prevHours?: number;

}

// ==========================================
// MAIN SYNCHRONIZATION ENGINE
// ==========================================

export async function syncTickAtlasCalendar(

  options: TickAtlasSyncOptions = {}

) {

  const dryRun = options.dryRun ?? true;

  const nextHours =
    options.nextHours ?? 336;

  const prevHours =
    options.prevHours ?? 96;

  const database =
    getCalendarDatabase();

  const lockToken =
    randomUUID();

  const startedAt =
    new Date().toISOString();

  const startTime =
    Date.now();

  let lockAcquired = false;

  let runId: number | null = null;

  try {

    // ======================================
    // ACQUIRE SYNCHRONIZATION LOCK
    // ======================================

    if (!dryRun) {

      const { data, error } =
        await database.rpc(
          "acquire_calendar_sync_lock",
          {
            p_lock_token: lockToken,
          }
        );

      if (error) {
        throw error;
      }

      if (data !== true) {

        return {

          success: true,

          mode: "skipped",

          reason:
            "Synchronization already running",

        };

      }

      lockAcquired = true;

      // ====================================
      // CREATE SYNC MONITORING RECORD
      // ====================================

      const {
        data: run,
        error: runError,
      } = await database

        .from("economic_sync_runs")

        .insert({

          data_provider: PROVIDER,

          job_type: "calendar_staging",

          status: "running",

          started_at: startedAt,

        })

        .select("id")

        .single();

      if (runError) {
        throw runError;
      }

      runId = run.id;

    }

    // ======================================
    // LOAD APPROVED REGISTRY
    // ======================================

    const registry =
      await loadTickAtlasRegistry();

    // ======================================
    // FETCH PROVIDER DATA
    // ======================================

    const providerResult =
      await fetchTickAtlasCalendar({

        nextHours,

        prevHours,

        currencies: CURRENCIES,

      });

    const rawEvents =
      providerResult.events;
      const observedAt = new Date();

    if (rawEvents.length === 0) {

      throw new Error(
        "TickAtlas returned no calendar events"
      );

    }

    // ======================================
    // NORMALIZE EVENTS
    // ======================================

    const verifiedCorrections =
      await loadVerifiedCalendarCorrections();

    const normalized =
      normalizeTickAtlasEvents(

        applyVerifiedScheduleCorrections(
          rawEvents,
          verifiedCorrections
        ),

        registry

      );

    // ======================================
    // DISCOVER NEW INDICATORS
    // ======================================

    const discovered =
      new Map<string, {

        data_provider: string;

        provider_series_id: string;

        original_name: string;

        name_en: string;

        currency: string;

        importance: number;

        review_status: string;

        is_active: boolean;

      }>();

    for (const event of rawEvents) {

      if (

        event.source !== "primary" ||

        !event.series_id ||

        registry.has(event.series_id)

      ) {
        continue;
      }

      if (
        discovered.has(event.series_id)
      ) {
        continue;
      }

      discovered.set(

        event.series_id,

        {

          data_provider: PROVIDER,

          provider_series_id:
            event.series_id,

          original_name:
            event.event,

          name_en:
            event.event,

          currency:
            event.currency,

          importance:
            IMPORTANCE[event.impact] ?? 1,

          review_status: "pending",

          is_active: false,

        }

      );

    }

    const discoveredRows =
      Array.from(discovered.values());

    // ======================================
    // DRY RUN — NO DATABASE WRITES
    // ======================================

    if (dryRun) {

      return {

        success: true,

        mode: "dry-run",

        provider: PROVIDER,

        registrySize: registry.size,

        apiRequests:
          providerResult.requests,

        receivedEvents:
          rawEvents.length,

        normalization:
          normalized.stats,

        unapprovedSeriesFound:
          discoveredRows.length,

        calendarDataWrites: 0,
      budgetAccountingEnabled: true,

        durationMs:
          Date.now() - startTime,

      };

    }

    // ======================================
    // REGISTER UNKNOWN INDICATORS
    // ======================================

    for (

      let offset = 0;

      offset < discoveredRows.length;

      offset += BATCH_SIZE

    ) {

      const batch =
        discoveredRows.slice(
          offset,
          offset + BATCH_SIZE
        );

      const { error } =
        await database

          .from("economic_indicator_registry")

          .upsert(batch, {

            onConflict:
              "data_provider,provider_series_id",

            ignoreDuplicates: true,

          });

      if (error) {
        throw error;
      }

    }

    // ======================================
    // STORE RAW EVENTS
    // ======================================

    const storage =
      await storeTickAtlasRawEvents(

        rawEvents,

        normalized

      );

      const calendarStorage =
  await storeTickAtlasCalendarEvents(
    normalized,
    verifiedCorrections
  );

  const archiveStorage =
  await archiveTickAtlasEvents(
    normalized,
    observedAt,
    false
  );

    let missingEvents = null;
    if (nextHours >= 336 && providerResult.confirmedRange) {
      const seenIds = rawEvents.filter(event => event.source === "primary").map(event => event.id);
      if (seenIds.length > 0) {
        const { data, error } = await database.rpc("reconcile_tickatlas_missing_events", {
          p_range_start: providerResult.confirmedRange.from,
          p_range_end: providerResult.confirmedRange.to,
          p_seen_event_ids: seenIds,
          p_observed_at: observedAt.toISOString(),
        });
        if (error) throw new Error(`Missing event reconciliation failed: ${error.message}`);
        missingEvents = data;
      }
    }


    // ======================================
    // COMPLETE SYNC MONITORING RECORD
    // ======================================

    if (runId !== null) {

      const { error } =
        await database

          .from("economic_sync_runs")

          .update({

            status: "success",

            api_requests:
              providerResult.requests,

            received_events:
              storage.received,

            inserted_events:
              storage.inserted,

            updated_events:
              storage.updated,

            unchanged_events:
              storage.unchanged,

            unmapped_events:
              normalized.stats.unmapped,

            conflict_count:
              normalized.stats.conflicts,

            finished_at:
              new Date().toISOString(),

            metadata: {

              mode: "staging",

              calendar_inserted: calendarStorage.inserted,

calendar_updated: calendarStorage.updated,

calendar_unchanged: calendarStorage.unchanged,

calendar_received: calendarStorage.received,

archive_pre_release_inserted:
  archiveStorage.preReleaseInserted,

archive_pre_release_updated:
  archiveStorage.preReleaseUpdated,

archive_initial_releases:
  archiveStorage.initialReleaseInserted,

archive_revisions:
  archiveStorage.revisionsInserted,

archive_unchanged:
  archiveStorage.unchanged,

              registry_size:
                registry.size,

              normalized_events:
                normalized.stats.normalized,

              merged_events:
                normalized.stats.merged,

              unapproved_series_found:
                discoveredRows.length,

              duration_ms:
                Date.now() - startTime,

            },

          })

          .eq("id", runId);

      if (error) {
        throw error;
      }

    }

    // ======================================
    // FINAL RESULT
    // ======================================

    return {

      success: true,

      mode: "staging",

      provider: PROVIDER,

      registrySize:
        registry.size,

      apiRequests:
        providerResult.requests,

      normalization:
        normalized.stats,

      storage,

      calendarStorage,
      archiveStorage,
      missingEvents,

      unapprovedSeriesFound:
        discoveredRows.length,

      durationMs:
        Date.now() - startTime,

    };

  } catch (error) {

    // ======================================
    // RECORD FAILED SYNCHRONIZATION
    // ======================================

    if (runId !== null) {

      try {

        const { error: logError } =
          await database

            .from("economic_sync_runs")

            .update({

              status: "failed",

              error_message:
                "TickAtlas staging synchronization failed",

              finished_at:
                new Date().toISOString(),

            })

            .eq("id", runId);

        if (logError) {

          console.error(
            "[TickAtlas Sync Log]",
            logError
          );

        }

      } catch (logError) {

        console.error(
          "[TickAtlas Sync Log]",
          logError
        );

      }

    }

    throw error;

  } finally {

    // ======================================
    // ALWAYS RELEASE LOCK
    // ======================================

    if (lockAcquired) {

      try {

        const { error } =
          await database.rpc(
            "release_calendar_sync_lock",
            {
              p_lock_token: lockToken,
            }
          );

        if (error) {

          console.error(
            "[TickAtlas Lock Release]",
            error
          );

        }

      } catch (error) {

        console.error(
          "[TickAtlas Lock Release]",
          error
        );

      }

    }

  }

}