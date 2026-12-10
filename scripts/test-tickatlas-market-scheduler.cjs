const fs = require("fs");
const ts = require("typescript");
const assert = require("node:assert/strict");

const originalRequire =
  require("module").prototype.require;

require("module").prototype.require =
  function (id) {
    if (id === "server-only") return {};
    return originalRequire.apply(this, arguments);
  };

require.extensions[".ts"] =
  function (module, filename) {
    const source = fs.readFileSync(filename, "utf8");

    const result = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
      },
    });

    module._compile(result.outputText, filename);
  };

const {
  getCalendarDatabase,
} = require(
  "../lib/economic-calendar/database.ts"
);

const {
  runTickAtlasJobs,
} = require(
  "../lib/economic-calendar/tickatlas-job-runner.ts"
);

const MARKET_JOBS = [
  "market_candles",
  "market_reactions",
];

async function main() {

  const database = getCalendarDatabase();

  const { data: original, error } = await database
    .from("economic_sync_jobs")
    .select("*")
    .eq("data_provider", "tickatlas");

  if (error) throw error;

  assert.equal(original.length, 8);

  assert.ok(
    original.every(job => !job.is_enabled),
    "All jobs must be disabled before testing."
  );

  const originalMarketJobs = original.filter(
    job => MARKET_JOBS.includes(job.job_key)
  );

  assert.equal(originalMarketJobs.length, 2);

  // Verify no market archive is due.
  // This prevents unintended provider requests.

  const { count, error: dueError } = await database
    .from("economic_market_archive_jobs")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("data_provider", "tickatlas")
    .in("status", ["pending", "partial"])
    .lte(
      "next_run_at",
      new Date(Date.now() + 300000).toISOString()
    );

  if (dueError) throw dueError;

  assert.equal(
    count,
    0,
    "Market archive jobs are due soon. Stop this idle integration test."
  );

  console.log(
    "\n=== SAFETY CHECKS PASSED ==="
  );

  try {

    // Enable only market jobs temporarily.

    const { error: enableError } = await database
      .from("economic_sync_jobs")
      .update({
        is_enabled: true,
        next_run_at: new Date().toISOString(),
      })
      .eq("data_provider", "tickatlas")
      .in("job_key", MARKET_JOBS);

    if (enableError) throw enableError;

    // Verify the scheduler selects market jobs
    // without requesting the economic calendar.

    const preview = await runTickAtlasJobs({
      dryRun: true,
    });

    console.log("\n=== MARKET JOB PLAN ===");

    console.log(
      JSON.stringify(preview, null, 2)
    );

    assert.equal(preview.success, true);

    assert.equal(
      preview.plan.shouldSyncCalendar,
      false
    );

    assert.deepEqual(
      [...preview.plan.selectedJobs].sort(),
      [...MARKET_JOBS].sort()
    );

    assert.equal(preview.apiRequests, 0);

    // Execute integrated market jobs.

    const result = await runTickAtlasJobs({
      dryRun: false,
    });

    console.log("\n=== MARKET EXECUTION ===");

    console.log(
      JSON.stringify(result, null, 2)
    );

    assert.equal(result.success, true);

    assert.equal(result.mode, "completed");

    assert.equal(result.apiRequests, 0);

    assert.equal(result.synchronization, null);

    assert.deepEqual(
      [...result.executedJobs].sort(),
      [...MARKET_JOBS].sort()
    );

    assert.equal(
      result.marketArchive.failedJobs,
      0
    );

    assert.equal(
      result.marketReactions.failedJobs,
      0
    );

    // Verify immediate repeat is idle.

    const repeat = await runTickAtlasJobs({
      dryRun: false,
    });

    console.log("\n=== IMMEDIATE REPEAT ===");

    console.log(
      JSON.stringify(repeat, null, 2)
    );

    assert.equal(repeat.apiRequests, 0);

    assert.equal(repeat.mode, "idle");

  } finally {

    // Restore the original scheduler settings.

    for (const job of originalMarketJobs) {

      const { error: restoreError } =
        await database
          .from("economic_sync_jobs")
          .update({
            is_enabled: false,
            next_run_at: job.next_run_at,
            last_started_at: job.last_started_at,
            last_success_at: job.last_success_at,
            consecutive_failures:
              job.consecutive_failures,
            last_error: job.last_error,
            updated_at: job.updated_at,
          })
          .eq("data_provider", "tickatlas")
          .eq("job_key", job.job_key);

      if (restoreError) throw restoreError;

    }

    const { data: finalJobs, error: finalError } =
      await database
        .from("economic_sync_jobs")
        .select("job_key,is_enabled")
        .eq("data_provider", "tickatlas");

    if (finalError) throw finalError;

    assert.ok(
      finalJobs.every(job => !job.is_enabled)
    );

    console.log(
      "\nSUCCESS: All scheduler jobs disabled again."
    );

  }

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Independent market scheduler works."
  );

  console.log(
    "SUCCESS: Market archive engine connected."
  );

  console.log(
    "SUCCESS: Market reaction engine connected."
  );

  console.log(
    "SUCCESS: No calendar synchronization required."
  );

  console.log(
    "SUCCESS: No TickAtlas API requests."
  );

}

main().catch(error => {

  console.error(
    "MARKET SCHEDULER TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});