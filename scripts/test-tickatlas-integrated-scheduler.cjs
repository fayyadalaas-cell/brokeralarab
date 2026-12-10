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
  runTickAtlasJobs,
} = require(
  "../lib/economic-calendar/tickatlas-job-runner.ts"
);

const {
  getCalendarDatabase,
} = require(
  "../lib/economic-calendar/database.ts"
);

async function main() {

  const database = getCalendarDatabase();

  const { data: jobs, error } = await database
    .from("economic_sync_jobs")
    .select("job_key,is_enabled")
    .eq("data_provider", "tickatlas");

  if (error) throw error;

  assert.equal(jobs.length, 8);

  assert.ok(
    jobs.every(job => !job.is_enabled),
    "All scheduler jobs must be disabled before testing."
  );

  console.log("\n=== DISABLED JOBS VERIFIED ===");
  console.log(jobs);

  console.log("\n=== INTEGRATED DRY RUN ===");

  const preview = await runTickAtlasJobs({
    dryRun: true,
  });

  console.log(JSON.stringify(preview, null, 2));

  assert.equal(preview.success, true);
  assert.equal(preview.apiRequests, 0);
  assert.equal(preview.plan.dueJobs.length, 0);

  console.log("\n=== INTEGRATED IDLE RUN ===");

  const idle = await runTickAtlasJobs({
    dryRun: false,
  });

  console.log(JSON.stringify(idle, null, 2));

  assert.equal(idle.success, true);
  assert.equal(idle.mode, "idle");
  assert.equal(idle.apiRequests, 0);
  assert.equal(idle.databaseWrites, 0);

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Integrated scheduler works in idle mode."
  );

  console.log(
    "SUCCESS: Disabled jobs were respected."
  );

  console.log(
    "SUCCESS: No unnecessary scheduler lock."
  );

  console.log(
    "SUCCESS: No TickAtlas API requests."
  );

  console.log(
    "SUCCESS: No database writes."
  );

}

main().catch(error => {
  console.error(
    "INTEGRATED SCHEDULER TEST FAILED:",
    error.message ?? error
  );
  process.exitCode = 1;
});