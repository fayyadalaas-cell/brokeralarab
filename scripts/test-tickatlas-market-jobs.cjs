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
  createMarketArchiveJobs,
  buildMarketArchiveJobs,
} = require(
  "../lib/economic-calendar/tickatlas-market-jobs.ts"
);

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  const now = new Date();

  // ========================================
  // TEST MINUTE ALIGNMENT
  // ========================================

  const simulatedTime = new Date(
    Math.floor(now.getTime() / 60000) *
    60000 + 3600000 + 15000
  ).toISOString();

  const simulatedJobs =
    buildMarketArchiveJobs(
      [
        {

          event_key: "test-market-job",

          event_code: "boc_rate",

          currency: "CAD",

          importance: 3,

          event_datetime: simulatedTime,

        },
      ],
      now
    );

  assert.equal(simulatedJobs.length, 1);

  assert.equal(
    simulatedJobs[0].symbol,
    "USDCAD"
  );

  assert.equal(
    simulatedJobs[0].expected_candles,
    151
  );

  console.log(
    "\n=== MINUTE ALIGNMENT TEST ==="
  );

  console.log(simulatedJobs[0]);

  // ========================================
  // DRY RUN
  // ========================================

  const preview =
    await createMarketArchiveJobs(
      true,
      now
    );

  console.log("\n=== DRY RUN ===");

  console.log(
    JSON.stringify(preview, null, 2)
  );

  if (preview.plannedJobs === 0) {

    console.log(
      "No eligible market archive jobs found."
    );

    return;

  }

  // ========================================
  // FIRST STORAGE TEST
  // ========================================

  const first =
    await createMarketArchiveJobs(
      false,
      now
    );

  console.log(
    "\n=== FIRST JOB CREATION ==="
  );

  console.log(
    JSON.stringify(first, null, 2)
  );

  assert.equal(
    first.inserted + first.existing,
    first.plannedJobs
  );

  // ========================================
  // SECOND STORAGE TEST
  // ========================================

  const second =
    await createMarketArchiveJobs(
      false,
      now
    );

  console.log(
    "\n=== DUPLICATE PREVENTION TEST ==="
  );

  console.log(
    JSON.stringify(second, null, 2)
  );

  assert.equal(second.inserted, 0);

  assert.equal(
    second.existing,
    second.plannedJobs
  );

  assert.equal(second.apiRequests, 0);

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Market archive job creation works."
  );

  console.log(
    "SUCCESS: Duplicate jobs prevented."
  );

  console.log(
    "SUCCESS: Minute alignment works."
  );

  console.log(
    "SUCCESS: No TickAtlas API requests were made."
  );

}

main().catch(error => {

  console.error(
    "MARKET JOB TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});