import "server-only";

import {
  getCalendarDatabase,
} from "./database";

import type {
  analyzeMarketReaction,
} from "./tickatlas-market-analysis";

// ==========================================
// CONFIGURATION
// ==========================================

const TABLE = "economic_event_market_reactions";

const PROVIDER = "tickatlas";

const BATCH_SIZE = 100;

// ==========================================
// TYPES
// ==========================================

type MarketReaction =
  ReturnType<typeof analyzeMarketReaction>;

export interface ReactionStorageResult {

  mode: "dry-run" | "write";

  received: number;

  inserted: number;

  updated: number;

  unchanged: number;

  skipped: number;

  batches: number;

}

// ==========================================
// BUILD UNIQUE REACTION KEY
// ==========================================

function reactionKey(
  reaction: MarketReaction
): string {

  return [

    reaction.event_key,

    reaction.data_provider,

    reaction.symbol,

  ].join("|");

}

// ==========================================
// COMPARE REACTION VALUES
// ==========================================

function hasChanged(

  existing: Record<string, unknown>,

  incoming: MarketReaction

): boolean {

  for (
    const [key, value] of Object.entries(incoming)
  ) {

    // Do not rewrite identical calculations
    // merely because their timestamp changed.

    if (
      key === "calculated_at"
    ) {

      continue;

    }

    if (key === "event_datetime") {

      if (

        Date.parse(String(existing[key])) !==

        Date.parse(String(value))

      ) {

        return true;

      }

      continue;

    }

    const oldValue = existing[key];

if (
  typeof value === "number" &&
  typeof oldValue === "number"
) {

  const tolerance = Math.max(
    1e-12,
    Math.abs(value) * 1e-12,
    Math.abs(oldValue) * 1e-12
  );

  if (
    Math.abs(oldValue - value) > tolerance
  ) {

    return true;

  }

  continue;

}

if (oldValue !== value) {

  return true;

}

  }

  return false;

}

// ==========================================
// VALIDATE REACTION
// ==========================================

function validateReaction(
  reaction: MarketReaction
) {

  if (

    !reaction.event_key ||

    !reaction.symbol ||

    reaction.data_provider !== PROVIDER ||

    !Number.isFinite(
      Date.parse(reaction.event_datetime)
    ) ||

    !Number.isFinite(
      Date.parse(reaction.calculated_at)
    )

  ) {

    throw new Error(
      "Invalid market reaction"
    );

  }

  if (

    !Number.isFinite(
      reaction.coverage_percent
    ) ||

    reaction.coverage_percent < 0 ||

    reaction.coverage_percent > 100

  ) {

    throw new Error(
      "Invalid market reaction coverage"
    );

  }

  if (

    !Number.isInteger(
      reaction.expected_candle_count
    ) ||

    !Number.isInteger(
      reaction.available_candle_count
    ) ||

    reaction.expected_candle_count <= 0 ||

    reaction.available_candle_count < 0 ||

    reaction.available_candle_count >
      reaction.expected_candle_count

  ) {

    throw new Error(
      "Invalid market reaction candle count"
    );

  }

  for (
    const value of Object.values(reaction)
  ) {

    if (

      typeof value === "number" &&

      !Number.isFinite(value)

    ) {

      throw new Error(
        "Invalid numeric reaction value"
      );

    }

  }

}

// ==========================================
// STORE MARKET REACTIONS
// ==========================================

export async function storeTickAtlasMarketReactions(

  reactions: MarketReaction[],

  dryRun: boolean = true

): Promise<ReactionStorageResult> {

  const database =
    getCalendarDatabase();

  const uniqueReactions =
    new Map<string, MarketReaction>();

  let skipped = 0;

  // ========================================
  // VALIDATE AND DEDUPLICATE INPUT
  // ========================================

  for (const reaction of reactions) {

    validateReaction(reaction);

    if (
      reaction.analysis_status === "pending"
    ) {

      skipped++;

      continue;

    }

    const key =
      reactionKey(reaction);

    const existing =
      uniqueReactions.get(key);

    if (existing) {

      if (

        hasChanged(

          existing as unknown as
            Record<string, unknown>,

          reaction

        )

      ) {

        throw new Error(
          `Conflicting reaction: ${key}`
        );

      }

      skipped++;

      continue;

    }

    uniqueReactions.set(
      key,
      reaction
    );

  }

  const rows = Array.from(
    uniqueReactions.values()
  );

  let inserted = 0;

  let updated = 0;

  let unchanged = 0;

  let batches = 0;

  const now =
    new Date().toISOString();

  // ========================================
  // PROCESS REACTIONS IN BATCHES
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

    const eventKeys = Array.from(

      new Set(
        batch.map(
          row => row.event_key
        )
      )

    );

    const existingMap =
      new Map<string, Record<string, unknown>>();

    const PAGE_SIZE = 500;

    let pageOffset = 0;

    // ======================================
    // LOAD EXISTING REACTIONS
    // ======================================

    while (true) {

      const { data, error } =
        await database

          .from(TABLE)

          .select("*")

          .eq("data_provider", PROVIDER)

          .in("event_key", eventKeys)

          .order("event_key")

          .order("symbol")

          .range(

            pageOffset,

            pageOffset + PAGE_SIZE - 1

          );

      if (error) {

        throw new Error(
          `Reaction lookup failed: ${error.message}`
        );

      }

      const records = data ?? [];

      for (const record of records) {

        const key = [

          record.event_key,

          record.data_provider,

          record.symbol,

        ].join("|");

        existingMap.set(
          key,
          record
        );

      }

      if (
        records.length < PAGE_SIZE
      ) {

        break;

      }

      pageOffset += PAGE_SIZE;

    }

    const changedRows = [];

    // ======================================
    // DETECT NEW OR CHANGED REACTIONS
    // ======================================

    for (const row of batch) {

      const existing =
        existingMap.get(
          reactionKey(row)
        );

      if (!existing) {

        changedRows.push({

          ...row,

          updated_at: now,

        });

        inserted++;

        continue;

      }

      // Never replace a newer calculation
      // with an older observation.

      if (

        Date.parse(
          String(existing.calculated_at)
        ) >

        Date.parse(row.calculated_at)

      ) {

        skipped++;

        continue;

      }

      // A changed event schedule requires
      // explicit review and recalculation.

      if (

        Date.parse(
          String(existing.event_datetime)
        ) !==

        Date.parse(row.event_datetime)

      ) {

        skipped++;

        continue;

      }

      // Preserve completed analysis if a
      // later read returns incomplete data.

      if (

        existing.analysis_status ===
          "completed" &&

        row.analysis_status !==
          "completed"

      ) {

        skipped++;

        continue;

      }

      // Do not replace better coverage with
      // an incomplete candle set.

      if (

        typeof existing.available_candle_count
          === "number" &&

        existing.available_candle_count >

          row.available_candle_count

      ) {

        skipped++;

        continue;

      }

      if (hasChanged(existing, row)) {

        changedRows.push({

          ...row,

          updated_at: now,

        });

        updated++;

      } else {

        unchanged++;

      }

    }

    // ======================================
    // WRITE ONLY CHANGED REACTIONS
    // ======================================

    if (

      !dryRun &&

      changedRows.length > 0

    ) {

      const { error } =
        await database

          .from(TABLE)

          .upsert(changedRows, {

            onConflict:

              "event_key,data_provider,symbol",

          });

      if (error) {

        throw new Error(
          `Reaction storage failed: ${error.message}`
        );

      }

    }

    batches++;

  }

  return {

    mode:
      dryRun ? "dry-run" : "write",

    received:
      reactions.length,

    inserted,

    updated,

    unchanged,

    skipped,

    batches,

  };

}