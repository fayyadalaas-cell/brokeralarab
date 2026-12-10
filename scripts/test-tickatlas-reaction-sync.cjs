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
  syncTickAtlasMarketReactions,
} = require(
  "../lib/economic-calendar/tickatlas-reaction-sync.ts"
);

// ==========================================
// DATABASE COUNTS
// ==========================================

async function countRows(table) {

  const database = getCalendarDatabase();

  const { count, error } = await database

    .from(table)

    .select("*", {
      count: "exact",
      head: true,
    })

    .eq("data_provider", "tickatlas");

  if (error) {
    throw new Error(error.message);
  }

  return count;

}

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  const now = new Date();

  const before = {

    archiveJobs: await countRows(
      "economic_market_archive_jobs"
    ),

    candles: await countRows(
      "market_candles"
    ),

    reactions: await countRows(
      "economic_event_market_reactions"
    ),

  };

  console.log("\n=== DATABASE BEFORE TEST ===");
  console.log(before);

  // ========================================
  // FIRST DRY RUN
  // ========================================

  const first =
    await syncTickAtlasMarketReactions(
      true,
      now
    );

  console.log("\n=== REACTION SYNC DRY RUN ===");

  console.log(
    JSON.stringify(first, null, 2)
  );

  assert.equal(first.success, true);

  assert.equal(first.apiRequests, 0);

  assert.equal(first.failedJobs, 0);

  // ========================================
  // SECOND DRY RUN
  // ========================================

  const second =
    await syncTickAtlasMarketReactions(
      true,
      now
    );

  console.log("\n=== REPEAT DRY RUN ===");

  console.log(
    JSON.stringify(second, null, 2)
  );

  assert.equal(second.success, true);

  assert.equal(second.apiRequests, 0);

  assert.equal(second.failedJobs, 0);

  assert.equal(
    first.eligibleJobs,
    second.eligibleJobs
  );

  assert.equal(
    first.calculatedReactions,
    second.calculatedReactions
  );

  // ========================================
  // VERIFY DATABASE WAS NOT MODIFIED
  // ========================================

  const after = {

    archiveJobs: await countRows(
      "economic_market_archive_jobs"
    ),

    candles: await countRows(
      "market_candles"
    ),

    reactions: await countRows(
      "economic_event_market_reactions"
    ),

  };

  console.log("\n=== DATABASE AFTER TEST ===");
  console.log(after);

  assert.deepEqual(before, after);

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Reaction sync dry run works."
  );

  console.log(
    "SUCCESS: Repeated execution is consistent."
  );

  console.log(
    "SUCCESS: Database row counts unchanged."
  );

  console.log(
    "SUCCESS: No TickAtlas API requests were made."
  );

  if (first.eligibleJobs === 0) {

    console.log(
      "NOTICE: No archived event jobs eligible yet."
    );

    console.log(
      "NOTICE: Active reaction sync requires a separate test."
    );

  }

}

main().catch(error => {

  console.error(
    "REACTION SYNC TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});