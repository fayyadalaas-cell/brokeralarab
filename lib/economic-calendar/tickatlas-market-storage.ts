import "server-only";

import {
  getCalendarDatabase,
} from "./database";

import type {
  MarketCandle,
} from "./tickatlas-market-provider";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const TABLE = "market_candles";

const BATCH_SIZE = 200;

// ==========================================
// TYPES
// ==========================================

interface CandleWriteRow extends MarketCandle {

  data_provider: string;

}

export interface MarketStorageResult {

  received: number;

  closedCandles: number;

  skippedOpenCandles: number;

  duplicates: number;

  inserted: number;

  updated: number;

  unchanged: number;

  batches: number;

}

// ==========================================
// BUILD UNIQUE CANDLE KEY
// ==========================================

function candleKey(
  candle: MarketCandle
): string {

  return [

    candle.symbol,

    candle.timeframe,

    new Date(
      candle.candle_time
    ).toISOString(),

  ].join("|");

}

// ==========================================
// VALIDATE CANDLE
// ==========================================

function validateCandle(
  candle: MarketCandle
) {

  if (

    !candle.symbol ||

    !Number.isFinite(
      Date.parse(candle.candle_time)
    ) ||

    ![
      candle.open_price,
      candle.high_price,
      candle.low_price,
      candle.close_price,
    ].every(Number.isFinite)

  ) {

    throw new Error(
      "Invalid market candle"
    );

  }

  if (

    candle.high_price <
      candle.low_price ||

    candle.open_price <
      candle.low_price ||

    candle.open_price >
      candle.high_price ||

    candle.close_price <
      candle.low_price ||

    candle.close_price >
      candle.high_price

  ) {

    throw new Error(
      "Invalid candle price range"
    );

  }

  if (

    candle.volume !== null &&

    (
      !Number.isFinite(candle.volume) ||
      candle.volume < 0
    )

  ) {

    throw new Error(
      "Invalid candle volume"
    );

  }

}

// ==========================================
// DETECT CHANGED CANDLE
// ==========================================

function hasChanged(

  existing: Record<string, unknown>,

  incoming: MarketCandle

): boolean {

  return (

    Number(existing.open_price) !==
      incoming.open_price ||

    Number(existing.high_price) !==
      incoming.high_price ||

    Number(existing.low_price) !==
      incoming.low_price ||

    Number(existing.close_price) !==
      incoming.close_price ||

    (
      existing.volume === null

        ? null

        : Number(existing.volume)

    ) !== incoming.volume ||

    existing.is_closed !==
      incoming.is_closed

  );

}

// ==========================================
// STORE MARKET CANDLES
// ==========================================

export async function storeTickAtlasCandles(

  candles: MarketCandle[],

  dryRun: boolean = true

): Promise<MarketStorageResult> {

  const database =
    getCalendarDatabase();

  const uniqueCandles =
    new Map<string, CandleWriteRow>();

  let skippedOpenCandles = 0;

  let duplicates = 0;

  // ========================================
  // PREPARE CLOSED CANDLES
  // ========================================

  for (const candle of candles) {

    validateCandle(candle);

    if (!candle.is_closed) {

      skippedOpenCandles++;

      continue;

    }

    const row: CandleWriteRow = {

      ...candle,

      candle_time:
        new Date(
          candle.candle_time
        ).toISOString(),

      data_provider: PROVIDER,

    };

    const key = candleKey(row);

    const existing =
      uniqueCandles.get(key);

    if (existing) {

      if (hasChanged(
        existing as unknown as
          Record<string, unknown>,
        row
      )) {

        throw new Error(
          `Conflicting candle: ${key}`
        );

      }

      duplicates++;

      continue;

    }

    uniqueCandles.set(key, row);

  }

  // ========================================
  // GROUP BY SYMBOL AND TIMEFRAME
  // ========================================

  const groups =
    new Map<string, CandleWriteRow[]>();

  for (const row of uniqueCandles.values()) {

    const key =

      `${row.symbol}|${row.timeframe}`;

    const group =
      groups.get(key) ?? [];

    group.push(row);

    groups.set(key, group);

  }

  let inserted = 0;

  let updated = 0;

  let unchanged = 0;

  let batches = 0;

  const now = new Date().toISOString();

  // ========================================
  // PROCESS GROUPED CANDLES
  // ========================================

  for (const rows of groups.values()) {

    rows.sort(

      (a, b) =>

        Date.parse(a.candle_time) -

        Date.parse(b.candle_time)

    );

    for (

      let offset = 0;

      offset < rows.length;

      offset += BATCH_SIZE

    ) {

      const batch = rows.slice(

        offset,

        offset + BATCH_SIZE

      );

      const first = batch[0];

      const timestamps = batch.map(
        row => row.candle_time
      );

      // ====================================
      // LOAD EXISTING CANDLES
      // ====================================

      const {
        data: existingRows,
        error: readError,
      } = await database

        .from(TABLE)

        .select(`
          candle_time,
          open_price,
          high_price,
          low_price,
          close_price,
          volume,
          is_closed
        `)

        .eq("data_provider", PROVIDER)

        .eq("symbol", first.symbol)

        .eq("timeframe", first.timeframe)

        .in("candle_time", timestamps);

      if (readError) {

        throw new Error(
          `Candle read failed: ${readError.message}`
        );

      }

      const existingMap = new Map(

        (existingRows ?? []).map(row => [

          new Date(
            row.candle_time
          ).toISOString(),

          row,

        ])

      );

      const changedRows = [];

      // ====================================
      // DETECT INSERTS AND UPDATES
      // ====================================

      for (const row of batch) {

        const existing =
          existingMap.get(
            row.candle_time
          );

        if (!existing) {

          changedRows.push({

            ...row,

            updated_at: now,

          });

          inserted++;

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

      // ====================================
      // WRITE CHANGED CANDLES ONLY
      // ====================================

      if (
        !dryRun &&
        changedRows.length > 0
      ) {

        const { error: writeError } =
          await database

            .from(TABLE)

            .upsert(changedRows, {

              onConflict:

                "data_provider,symbol,timeframe,candle_time",

            });

        if (writeError) {

          throw new Error(
            `Candle write failed: ${writeError.message}`
          );

        }

      }

      batches++;

    }

  }

  return {

    received: candles.length,

    closedCandles:
      uniqueCandles.size,

    skippedOpenCandles,

    duplicates,

    inserted,

    updated,

    unchanged,

    batches,

  };

}