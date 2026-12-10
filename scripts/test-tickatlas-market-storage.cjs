const fs = require("fs");
const ts = require("typescript");
const assert = require("node:assert/strict");

// ==========================================
// TYPESCRIPT LOADER
// ==========================================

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
  fetchTickAtlasCandles,
} = require(
  "../lib/economic-calendar/tickatlas-market-provider.ts"
);

const {
  storeTickAtlasCandles,
} = require(
  "../lib/economic-calendar/tickatlas-market-storage.ts"
);

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  const symbols = [
    "XAUUSD",
    "EURUSD",
    "USTECH100",
  ];

  const allCandles = [];

  let apiRequests = 0;

  console.log(
    "\n=== FETCH MARKET CANDLES ==="
  );

  // ========================================
  // FETCH EACH SYMBOL ONCE
  // ========================================

  for (const symbol of symbols) {

    const result =
      await fetchTickAtlasCandles({

        symbol,

        timeframe: "M1",

        limit: 100,

      });

    assert.ok(result.count > 0);

    apiRequests += result.requests;

    allCandles.push(
      ...result.candles
    );

    console.log({

      symbol,

      received: result.count,

      closed: result.closedCount,

    });

  }

  const closedCandles =
    allCandles.filter(
      candle => candle.is_closed
    );

  assert.ok(closedCandles.length > 0);

  // ========================================
  // DRY RUN
  // ========================================

  const preview =
    await storeTickAtlasCandles(
      allCandles,
      true
    );

  console.log(
    "\n=== DRY RUN ==="
  );

  console.log(
    JSON.stringify(preview, null, 2)
  );

  // ========================================
  // FIRST STORAGE TEST
  // ========================================

  const first =
    await storeTickAtlasCandles(
      allCandles,
      false
    );

  console.log(
    "\n=== FIRST STORAGE TEST ==="
  );

  console.log(
    JSON.stringify(first, null, 2)
  );

  assert.equal(

    first.inserted +
    first.updated +
    first.unchanged,

    closedCandles.length

  );

  // ========================================
  // SECOND STORAGE TEST
  // ========================================

  const second =
    await storeTickAtlasCandles(
      allCandles,
      false
    );

  console.log(
    "\n=== DUPLICATE PREVENTION TEST ==="
  );

  console.log(
    JSON.stringify(second, null, 2)
  );

  assert.equal(second.inserted, 0);

  assert.equal(second.updated, 0);

  assert.equal(
    second.unchanged,
    closedCandles.length
  );

  // ========================================
  // FINAL RESULT
  // ========================================

  console.log(
    "\n=== TEST RESULT ==="
  );

  console.log({

    status: "SUCCESS",

    symbols: symbols.length,

    receivedCandles:
      allCandles.length,

    closedCandles:
      closedCandles.length,

    apiRequests,

    repeatedWrites:
      second.inserted + second.updated,

  });

  console.log(
    "SUCCESS: Market candle storage works."
  );

  console.log(
    "SUCCESS: Unchanged candles were not rewritten."
  );

}

main().catch(error => {

  console.error(
    "MARKET STORAGE TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});