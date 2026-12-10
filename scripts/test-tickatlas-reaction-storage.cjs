const fs = require("fs");
const ts = require("typescript");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");

const originalRequire =
  require("module").prototype.require;

require("module").prototype.require =
  function (id) {

    if (id === "server-only") {
      return {};
    }

    return originalRequire.apply(
      this,
      arguments
    );

  };

require.extensions[".ts"] =
  function (module, filename) {

    const source = fs.readFileSync(
      filename,
      "utf8"
    );

    const result = ts.transpileModule(
      source,
      {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2020,
        },
      }
    );

    module._compile(
      result.outputText,
      filename
    );

  };

// ==========================================
// IMPORT MODULES
// ==========================================

const {
  getCalendarDatabase,
} = require(
  "../lib/economic-calendar/database.ts"
);

const {
  analyzeMarketReaction,
} = require(
  "../lib/economic-calendar/tickatlas-market-analysis.ts"
);

const {
  storeTickAtlasMarketReactions,
} = require(
  "../lib/economic-calendar/tickatlas-reaction-storage.ts"
);

const TABLE =
  "economic_event_market_reactions";

const MINUTE = 60000;

// ==========================================
// BUILD ISOLATED TEST DATA
// ==========================================

function buildTestCandles(eventTime) {

  const candles = [];

  for (let i = -30; i < 120; i++) {

    const close = i < 0

      ? 100 + (i + 1) * 0.01

      : 100 + (i + 1) * 0.1;

    candles.push({

      symbol: "XAUUSD",

      timeframe: "M1",

      candle_time: new Date(
        eventTime + i * MINUTE
      ).toISOString(),

      open_price: close - 0.02,

      high_price: close + 0.05,

      low_price: close - 0.05,

      close_price: close,

      volume: null,

      is_closed: true,

    });

  }

  return candles;

}

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  const database =
    getCalendarDatabase();

  const eventKey =
    `test-reaction-storage-${randomUUID()}`;

  const eventTime = Date.parse(
    "2026-01-01T15:00:00Z"
  );

  const candles =
    buildTestCandles(eventTime);

  const input = {

    eventKey,

    eventDatetime:
      new Date(eventTime).toISOString(),

    symbol: "XAUUSD",

    candles,

  };

  const partial =
    analyzeMarketReaction({

      ...input,

      now: new Date(
        eventTime + 60 * MINUTE
      ),

    });

  const completed =
    analyzeMarketReaction({

      ...input,

      now: new Date(
        eventTime + 121 * MINUTE
      ),

    });

  assert.equal(
    partial.analysis_status,
    "partial"
  );

  assert.equal(
    completed.analysis_status,
    "completed"
  );

  try {

    // ======================================
    // DRY RUN TEST
    // ======================================

    const preview =
      await storeTickAtlasMarketReactions(
        [partial],
        true
      );

    console.log("\n=== DRY RUN ===");
    console.log(preview);

    assert.equal(preview.inserted, 1);

    const { count, error: previewError } =
      await database

        .from(TABLE)

        .select("*", {
          count: "exact",
          head: true,
        })

        .eq("event_key", eventKey);

    if (previewError) {
      throw previewError;
    }

    assert.equal(count, 0);

    // ======================================
    // INSERT PARTIAL ANALYSIS
    // ======================================

    const first =
      await storeTickAtlasMarketReactions(
        [partial],
        false
      );

    console.log(
      "\n=== FIRST INSERT ==="
    );

    console.log(first);

    assert.equal(first.inserted, 1);

    // ======================================
    // DUPLICATE PREVENTION
    // ======================================

    const duplicate =
      await storeTickAtlasMarketReactions(
        [
          {
            ...partial,
            calculated_at: new Date(
              eventTime + 61 * MINUTE
            ).toISOString(),
          },
        ],
        false
      );

    console.log(
      "\n=== DUPLICATE PREVENTION ==="
    );

    console.log(duplicate);

    assert.equal(duplicate.inserted, 0);
    assert.equal(duplicate.updated, 0);
    assert.equal(duplicate.unchanged, 1);

    // ======================================
    // UPDATE TO COMPLETED ANALYSIS
    // ======================================

    const upgrade =
      await storeTickAtlasMarketReactions(
        [completed],
        false
      );

    console.log(
      "\n=== COMPLETED ANALYSIS UPDATE ==="
    );

    console.log(upgrade);

    assert.equal(upgrade.updated, 1);

    // ======================================
    // PROTECT COMPLETED ANALYSIS
    // ======================================

    const downgrade =
      await storeTickAtlasMarketReactions(
        [
          {
            ...partial,
            calculated_at: new Date(
              eventTime + 122 * MINUTE
            ).toISOString(),
          },
        ],
        false
      );

    console.log(
      "\n=== COMPLETED ANALYSIS PROTECTION ==="
    );

    console.log(downgrade);

    assert.equal(downgrade.updated, 0);
    assert.equal(downgrade.skipped, 1);

    // ======================================
    // PROTECT AGAINST OLDER CALCULATIONS
    // ======================================

    const older =
      await storeTickAtlasMarketReactions(
        [
          {
            ...completed,
            calculated_at: new Date(
              eventTime + 120 * MINUTE
            ).toISOString(),
          },
        ],
        false
      );

    console.log(
      "\n=== OLDER CALCULATION PROTECTION ==="
    );

    console.log(older);

    assert.equal(older.updated, 0);
    assert.equal(older.skipped, 1);

    // ======================================
    // VERIFY FINAL DATABASE RECORD
    // ======================================

    const { data, error } =
      await database

        .from(TABLE)

        .select("*")

        .eq("event_key", eventKey)

        .eq("data_provider", "tickatlas")

        .eq("symbol", "XAUUSD")

        .single();

    if (error) {
      throw error;
    }

    assert.equal(
      data.analysis_status,
      "completed"
    );

    assert.equal(
      data.available_candle_count,
      150
    );

    assert.equal(
      data.coverage_percent,
      100
    );

    assert.equal(
      data.baseline_price,
      100
    );

    assert.equal(
      data.price_after_120m,
      112
    );

    assert.equal(
      data.change_120m_pct,
      12
    );

    console.log(
      "\n=== FINAL STORED REACTION ==="
    );

    console.log(
      JSON.stringify(data, null, 2)
    );

  } finally {

    // ======================================
    // REMOVE ISOLATED TEST RECORD
    // ======================================

    const { error } =
      await database

        .from(TABLE)

        .delete()

        .eq("event_key", eventKey)

        .eq("data_provider", "tickatlas")

        .eq("symbol", "XAUUSD");

    if (error) {

      console.error(
        "CLEANUP FAILED:",
        eventKey
      );

      throw error;

    }

    const {
      count,
      error: verificationError,
    } = await database

      .from(TABLE)

      .select("*", {
        count: "exact",
        head: true,
      })

      .eq("event_key", eventKey);

    if (verificationError) {
      throw verificationError;
    }

    assert.equal(count, 0);

    console.log(
      "\nSUCCESS: Test record removed."
    );

  }

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Dry run verified."
  );

  console.log(
    "SUCCESS: Reaction storage works."
  );

  console.log(
    "SUCCESS: Duplicate writes prevented."
  );

  console.log(
    "SUCCESS: Partial analysis upgraded."
  );

  console.log(
    "SUCCESS: Completed analysis protected."
  );

  console.log(
    "SUCCESS: Older calculations rejected."
  );

  console.log(
    "SUCCESS: No test records remain."
  );

  console.log(
    "SUCCESS: No TickAtlas API requests were made."
  );

}

main().catch(error => {

  console.error(
    "REACTION STORAGE TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});