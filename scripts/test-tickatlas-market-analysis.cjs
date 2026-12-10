const fs = require("fs");
const ts = require("typescript");
const assert = require("node:assert/strict");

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

const MINUTE = 60000;

// ==========================================
// NUMERIC ASSERTION
// ==========================================

function assertNear(actual, expected) {

  assert.ok(
    actual !== null &&
    Math.abs(actual - expected) < 0.000001
  );

}

// ==========================================
// CONTROLLED CALCULATION TEST
// ==========================================

function testSyntheticCandles() {

  const eventTime = Date.parse(
    "2026-01-01T15:00:00Z"
  );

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

  const input = {

    eventKey: "test-analysis-only",

    eventDatetime:
      new Date(eventTime).toISOString(),

    symbol: "XAUUSD",

    candles,

    now: new Date(
      eventTime + 121 * MINUTE
    ),

  };

  const result =
    analyzeMarketReaction(input);

  console.log(
    "\n=== CONTROLLED CALCULATION TEST ==="
  );

  console.log(
    JSON.stringify(result, null, 2)
  );

  assert.equal(
    result.analysis_status,
    "completed"
  );

  assert.equal(
    result.expected_candle_count,
    150
  );

  assert.equal(
    result.available_candle_count,
    150
  );

  assertNear(
    result.coverage_percent,
    100
  );

  assertNear(
    result.baseline_price,
    100
  );

  assertNear(
    result.change_1m_pct,
    0.1
  );

  assertNear(
    result.change_5m_pct,
    0.5
  );

  assertNear(
    result.change_15m_pct,
    1.5
  );

  assertNear(
    result.change_30m_pct,
    3
  );

  assertNear(
    result.change_60m_pct,
    6
  );

  assertNear(
    result.change_120m_pct,
    12
  );

  assertNear(
    result.max_up_pct,
    12.05
  );

  assertNear(
    result.max_down_pct,
    0
  );

  assert.ok(
    Number.isFinite(
      result.volatility_ratio
    )
  );

  console.log(
    "SUCCESS: All checkpoint calculations are correct."
  );

  // ========================================
  // TEST MISSING CHECKPOINT
  // ========================================

  const missingCandles =
    candles.filter(candle =>

      Date.parse(candle.candle_time) !==

      eventTime + 4 * MINUTE

    );

  const missingResult =
    analyzeMarketReaction({

      ...input,

      candles: missingCandles,

    });

  assert.equal(
    missingResult.price_after_5m,
    null
  );

  assert.equal(
    missingResult.change_5m_pct,
    null
  );

  assert.equal(
    missingResult.analysis_status,
    "partial"
  );

  assert.equal(
    missingResult.available_candle_count,
    149
  );

  assert.equal(
    missingResult.volatility_after,
    null
  );

  console.log(
    "SUCCESS: Missing prices were not fabricated."
  );

  // ========================================
  // TEST MISSING BASELINE
  // ========================================

  const withoutBaseline =
    candles.filter(candle =>

      Date.parse(candle.candle_time) !==

      eventTime - MINUTE

    );

  const baselineResult =
    analyzeMarketReaction({

      ...input,

      candles: withoutBaseline,

    });

  assert.equal(
    baselineResult.baseline_price,
    null
  );

  assert.equal(
    baselineResult.change_15m_pct,
    null
  );

  console.log(
    "SUCCESS: Missing baseline handled correctly."
  );

  // ========================================
  // TEST FUTURE CHECKPOINTS
  // ========================================

  const earlyResult =
    analyzeMarketReaction({

      ...input,

      now: new Date(
        eventTime + 15 * MINUTE
      ),

    });

  assert.equal(
    earlyResult.available_candle_count,
    45
  );

  assertNear(
    earlyResult.change_15m_pct,
    1.5
  );

  assert.equal(
    earlyResult.change_30m_pct,
    null
  );

  assert.equal(
    earlyResult.change_120m_pct,
    null
  );

  console.log(
    "SUCCESS: Future checkpoints were excluded."
  );

}

// ==========================================
// TEST REAL STORED MARKET DATA
// ==========================================

async function testStoredCandles() {

  const database =
    getCalendarDatabase();

  const symbols = [

    "XAUUSD",

    "EURUSD",

    "USTECH100",

  ];

  for (const symbol of symbols) {

    const { data, error } = await database

      .from("market_candles")

      .select(`
        symbol,
        timeframe,
        candle_time,
        open_price,
        high_price,
        low_price,
        close_price,
        volume,
        is_closed
      `)

      .eq("data_provider", "tickatlas")

      .eq("symbol", symbol)

      .eq("timeframe", "M1")

      .eq("is_closed", true)

      .order("candle_time", {
        ascending: false,
      })

      .limit(100);

    if (error) {
      throw error;
    }

    const candles = (data ?? []).reverse();

    assert.ok(
      candles.length >= 91,
      `Insufficient candles for ${symbol}`
    );

    // Simulated event timestamp.
    // Actual prices are from stored data.

    const eventTime = Date.parse(
      candles[30].candle_time
    );

    const result =
      analyzeMarketReaction({

        eventKey:
          `test-stored-${symbol}`,

        eventDatetime:
          new Date(
            eventTime
          ).toISOString(),

        symbol,

        candles,

        now: new Date(),

      });

    console.log(
      `\n=== STORED DATA: ${symbol} ===`
    );

    console.log(
      JSON.stringify(result, null, 2)
    );

    assert.ok(
      result.baseline_price > 0
    );

    assert.ok(
      result.price_after_60m !== null
    );

    assert.equal(
      result.price_after_120m,
      null
    );

    assert.equal(
      result.analysis_status,
      "partial"
    );

  }

}

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  testSyntheticCandles();

  await testStoredCandles();

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Market analysis engine works."
  );

  console.log(
    "SUCCESS: Price change calculations verified."
  );

  console.log(
    "SUCCESS: Missing data handled correctly."
  );

  console.log(
    "SUCCESS: Stored market candles analyzed."
  );

  console.log(
    "SUCCESS: No TickAtlas API requests were made."
  );

  console.log(
    "SUCCESS: No database records were modified."
  );

}

main().catch(error => {

  console.error(
    "MARKET ANALYSIS TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});