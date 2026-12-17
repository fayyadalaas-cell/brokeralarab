import "server-only";

import { getCalendarDatabase } from "./database";

import { loadTickAtlasRegistry } from "./tickatlas-registry";

import { normalizeTickAtlasEvents } from "./tickatlas-normalizer";

import {
  loadVerifiedCalendarCorrections,
  applyVerifiedScheduleCorrections,
} from "./tickatlas-verified-corrections";

import type { TickAtlasEvent } from "./tickatlas-provider";

import { randomUUID } from "node:crypto";

import {
  insertReprocessedCalendarEvents,
} from "./tickatlas-calendar-storage";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const PAGE_SIZE = 500;

// ==========================================
// TYPES
// ==========================================

interface StoredRawEvent {

  provider_event_id: string;

  raw_payload: TickAtlasEvent;

  processing_status: string;

  last_seen_at: string;

}

// ==========================================
// LOAD STORED RAW EVENTS
// ==========================================

async function loadStoredTickAtlasEvents():

  Promise<StoredRawEvent[]> {

  const database = getCalendarDatabase();

  const rows: StoredRawEvent[] = [];

  let offset = 0;

  while (true) {

    const { data, error } = await database

      .from("economic_provider_events")

      .select(`
        provider_event_id,
        raw_payload,
        processing_status,
        last_seen_at
      `)

      .eq("data_provider", PROVIDER)

      .order("provider_event_id", {
        ascending: true,
      })

      .range(
        offset,
        offset + PAGE_SIZE - 1
      );

    if (error) {

      throw new Error(
        `Stored TickAtlas events read failed: ${error.message}`
      );

    }

    const page =
      (data ?? []) as StoredRawEvent[];

    rows.push(...page);

    if (page.length < PAGE_SIZE) {

      break;

    }

    offset += PAGE_SIZE;

  }

  return rows;

}

// ==========================================
// REPROCESS STORED EVENTS — DRY RUN
// ==========================================

async function runStoredReprocess(
  apply: boolean = false,
  expectedCandidates?: number
) {

  const startTime = Date.now();

  // ----------------------------------------
  // LOAD CURRENT REGISTRY
  // ----------------------------------------

  const registry = await loadTickAtlasRegistry();

  // ----------------------------------------
  // LOAD STORED EVENTS
  // ----------------------------------------

  const storedRows =
    await loadStoredTickAtlasEvents();

  if (storedRows.length === 0) {

    throw new Error(
      "No stored TickAtlas events found"
    );

  }

  // ----------------------------------------
  // VALIDATE STORED PAYLOADS
  // ----------------------------------------

  const rawEvents: TickAtlasEvent[] = [];

  for (const row of storedRows) {

    const event = row.raw_payload;

    if (

      !event ||

      typeof event.id !== "string" ||

      event.id !== row.provider_event_id ||

      typeof event.event !== "string" ||

      typeof event.currency !== "string" ||

      !Number.isFinite(
        Date.parse(event.datetime)
      )

    ) {

      throw new Error(
        `Invalid stored event: ${row.provider_event_id}`
      );

    }

    rawEvents.push(event);

  }

  // ----------------------------------------
  // NORMALIZE USING CURRENT REGISTRY
  // ----------------------------------------

  const verifiedCorrections =
    await loadVerifiedCalendarCorrections();

  const normalized = normalizeTickAtlasEvents(

    applyVerifiedScheduleCorrections(
      rawEvents,
      verifiedCorrections
    ),

    registry

  );

  // ----------------------------------------
  // IDENTIFY NEWLY ELIGIBLE EVENTS
  // ----------------------------------------

  const storedMap = new Map(

    storedRows.map(row => [

      row.provider_event_id,

      row,

    ])

  );

  const newlyEligible = normalized.events.filter(

    event => {

      const stored = storedMap.get(
        event.primary_event_id
      );

      return (

        stored?.processing_status === "unmapped" ||

        stored?.processing_status === "pending"

      );

    }

  );

  // ----------------------------------------
  // GROUP NEWLY ELIGIBLE EVENTS BY DATE
  // ----------------------------------------

  const dailyCounts: Record<string, number> = {};

  for (const event of newlyEligible) {

    const date = event.event_date;

    dailyCounts[date] =
      (dailyCounts[date] ?? 0) + 1;

  }

    // ----------------------------------------
  // CHECK EXISTING CALENDAR EVENTS
  // ----------------------------------------

  const database = getCalendarDatabase();

  const existingKeys = new Set<string>();

  const existingPrimaryIds = new Set<string>();

  for (
    let offset = 0;
    offset < newlyEligible.length;
    offset += 25
  ) {

    const batch = newlyEligible.slice(
      offset,
      offset + 25
    );

    const keys = batch.map(
      event => event.event_key
    );

    const primaryIds = batch.map(
      event => event.primary_event_id
    );

    const {
      data: keyRows,
      error: keyError,
    } = await database

      .from("economic_calendar_staging")

      .select("event_key")

      .in("event_key", keys);

    if (keyError) {

      throw new Error(
        `Existing calendar key check failed: ${keyError.message}`
      );

    }

    for (const row of keyRows ?? []) {

      existingKeys.add(row.event_key);

    }

    const {
      data: primaryRows,
      error: primaryError,
    } = await database

      .from("economic_calendar_staging")

      .select("primary_event_id")

      .eq("data_provider", PROVIDER)

      .in("primary_event_id", primaryIds);

    if (primaryError) {

      throw new Error(
        `Existing primary event check failed: ${primaryError.message}`
      );

    }

    for (const row of primaryRows ?? []) {

      if (row.primary_event_id) {

        existingPrimaryIds.add(
          row.primary_event_id
        );

      }

    }

  }

  const insertCandidates = newlyEligible.filter(

    event =>

      !existingKeys.has(event.event_key) &&

      !existingPrimaryIds.has(
        event.primary_event_id
      )

  );

  const duplicateCandidateKeys =

    insertCandidates.length -

    new Set(
      insertCandidates.map(
        event => event.event_key
      )
    ).size;

  const duplicateCandidatePrimaryIds =

    insertCandidates.length -

    new Set(
      insertCandidates.map(
        event => event.primary_event_id
      )
    ).size;

  const candidateDailyCounts: Record<
    string,
    number
  > = {};

  for (const event of insertCandidates) {

    candidateDailyCounts[event.event_date] =

      (candidateDailyCounts[event.event_date] ?? 0) + 1;

  }

   // ----------------------------------------
  // SAFE INSERT — APPLY MODE ONLY
  // ----------------------------------------

  let calendarStorage: {
    received: number;
    inserted: number;
  } | null = null;

  if (apply) {

    if (
      duplicateCandidateKeys !== 0 ||
      duplicateCandidatePrimaryIds !== 0
    ) {

      throw new Error(
        "Duplicate reprocess candidates detected"
      );

    }

    if (
      expectedCandidates === undefined ||
      !Number.isInteger(expectedCandidates) ||
      expectedCandidates <= 0 ||
      insertCandidates.length !== expectedCandidates
    ) {

      throw new Error(
        `Candidate count mismatch. Expected ${expectedCandidates}, found ${insertCandidates.length}`
      );

    }

    const observedAtByPrimaryId = new Map<
      string,
      string
    >();

    for (const event of insertCandidates) {

      const stored = storedMap.get(
        event.primary_event_id
      );

      if (!stored) {

        throw new Error(
          `Stored event not found: ${event.primary_event_id}`
        );

      }

      observedAtByPrimaryId.set(
        event.primary_event_id,
        stored.last_seen_at
      );

    }

    calendarStorage =
      await insertReprocessedCalendarEvents(
        insertCandidates,
        observedAtByPrimaryId
      );

  }

  // ----------------------------------------
  // FINAL REPROCESS RESULT
  // ----------------------------------------

  return {

    success: true,

        mode: apply
      ? "stored-reprocess-apply"
      : "stored-reprocess-dry-run",

    provider: PROVIDER,

    apiRequests: 0,

        databaseWrites:
      calendarStorage?.inserted ?? 0,

    calendarStorage,

    rawStatusesUpdated: false,

    registrySize: registry.size,

    storedEvents: storedRows.length,

    normalization: normalized.stats,

    newlyEligibleEvents: newlyEligible.length,

        newlyEligibleByDate: dailyCounts,

    existingCalendarEvents:
      newlyEligible.length - insertCandidates.length,

    insertCandidates:
      insertCandidates.length,

    duplicateCandidateKeys,

    duplicateCandidatePrimaryIds,

    insertCandidatesByDate:
      candidateDailyCounts,

    durationMs: Date.now() - startTime,

  };

}

// ==========================================
// PUBLIC REPROCESS ENGINE WITH SYNC LOCK
// ==========================================

export async function reprocessTickAtlasCalendar(

  options: {
    apply?: boolean;
    expectedCandidates?: number;
  } = {}

) {

  const apply = options.apply ?? false;

  if (!apply) {

    return runStoredReprocess(false);

  }

  const database = getCalendarDatabase();

  const lockToken = randomUUID();

  let lockAcquired = false;

  try {

    const { data, error } = await database.rpc(
      "acquire_calendar_sync_lock",
      {
        p_lock_token: lockToken,
      }
    );

    if (error) {

      throw new Error(
        `Reprocess lock failed: ${error.message}`
      );

    }

    if (data !== true) {

      throw new Error(
        "Another calendar synchronization is running"
      );

    }

    lockAcquired = true;

    return await runStoredReprocess(
      true,
      options.expectedCandidates
    );

  } finally {

    if (lockAcquired) {

      try {

        const { error } = await database.rpc(
          "release_calendar_sync_lock",
          {
            p_lock_token: lockToken,
          }
        );

        if (error) {

          console.error(
            "[TickAtlas Reprocess Lock Release]",
            error
          );

        }

      } catch (error) {

        console.error(
          "[TickAtlas Reprocess Lock Release]",
          error
        );

      }

    }

  }

}