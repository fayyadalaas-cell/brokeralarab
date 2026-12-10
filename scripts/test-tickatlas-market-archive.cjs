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
  findMissingCandleRanges,
  processMarketArchiveJobs,
} = require(
  "../lib/economic-calendar/tickatlas-market-archive.ts"
);

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  const MINUTE = 60000;

  const start = Date.parse(
    "2026-01-01T10:00:00Z"
  );

  const end =
    start + 10 * MINUTE;

  // ========================================
  // TEST COMPLETE CANDLE WINDOW
  // ========================================

  const complete = new Set(

    Array.from(
      { length: 10 },
      (_, i) => start + i * MINUTE
    )

  );

  const completeRanges =
    findMissingCandleRanges(
      complete,
      start,
      end
    );

  assert.equal(
    completeRanges.length,
    0
  );

  console.log(
    "SUCCESS: Complete candle window requires no API requests."
  );

  // ========================================
  // TEST PARTIALLY STORED CANDLES
  // ========================================

  const partial = new Set(complete);

  partial.delete(
    start + 2 * MINUTE
  );

  partial.delete(
    start + 3 * MINUTE
  );

  partial.delete(
    start + 7 * MINUTE
  );

  const missingRanges =
    findMissingCandleRanges(
      partial,
      start,
      end
    );

  assert.deepEqual(

    missingRanges,

    [

      {
        from: start + 2 * MINUTE,
        to: start + 4 * MINUTE,
      },

      {
        from: start + 7 * MINUTE,
        to: start + 8 * MINUTE,
      },

    ]

  );

  console.log(
    "\n=== MISSING CANDLE RANGES ==="
  );

  console.log(

    missingRanges.map(range => ({

      from:
        new Date(range.from).toISOString(),

      to:
        new Date(range.to).toISOString(),

      minutes:
        (range.to - range.from) / MINUTE,

    }))

  );

  // ========================================
  // TEST EMPTY CANDLE WINDOW
  // ========================================

  const emptyRanges =
    findMissingCandleRanges(

      new Set(),

      start,

      end

    );

  assert.deepEqual(

    emptyRanges,

    [
      {
        from: start,
        to: end,
      },
    ]

  );

  console.log(
    "\nSUCCESS: Missing candles grouped correctly."
  );

  // ========================================
  // TEST REAL ARCHIVE JOBS — DRY RUN
  // ========================================

  const result =
    await processMarketArchiveJobs(
      true
    );

  console.log(
    "\n=== MARKET ARCHIVE DRY RUN ==="
  );

  console.log(
    JSON.stringify(result, null, 2)
  );

  assert.equal(
    result.apiRequests,
    0
  );

  assert.equal(
    result.insertedCandles,
    0
  );

  assert.equal(
    result.updatedCandles,
    0
  );

  assert.equal(
    result.failedJobs,
    0
  );

  console.log(
    "\n=== TEST RESULT ==="
  );

  console.log(
    "SUCCESS: Missing candle detection works."
  );

  console.log(
    "SUCCESS: Existing candles can be reused."
  );

  console.log(
    "SUCCESS: Market archive dry run completed."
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
    "MARKET ARCHIVE TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});