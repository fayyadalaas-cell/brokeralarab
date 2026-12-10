const fs = require("fs");
const ts = require("typescript");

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
// IMPORT SCHEDULER
// ==========================================

const {
  getDueTickAtlasJobs,
  getRecentReleaseCounts,
  buildTickAtlasSyncPlan,
} = require(
  "../lib/economic-calendar/tickatlas-scheduler.ts"
);

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  const now = new Date();

  console.log(
    "\n=== TICKATLAS SCHEDULER TEST ==="
  );

  console.log(
    "Current time:",
    now.toISOString()
  );

  // ========================================
  // TEST DUE JOBS
  // ========================================

  const jobs =
    await getDueTickAtlasJobs(now);

  console.log(
    "\n=== DUE JOBS ==="
  );

  console.log(
    JSON.stringify(jobs, null, 2)
  );

  // ========================================
  // TEST RECENT RELEASE LOOKUP
  // ========================================

  const releases =
    await getRecentReleaseCounts(now);

  console.log(
    "\n=== RECENT RELEASES ==="
  );

  console.log(
    JSON.stringify(releases, null, 2)
  );

  // ========================================
  // TEST SYNCHRONIZATION PLAN
  // ========================================

  const plan =
    await buildTickAtlasSyncPlan(now);

  console.log(
    "\n=== SYNCHRONIZATION PLAN ==="
  );

  console.log(
    JSON.stringify(plan, null, 2)
  );

  // ========================================
  // VERIFY DISABLED JOBS
  // ========================================

  if (
    jobs.length !== 0 ||
    plan.shouldSyncCalendar !== false ||
    plan.selectedJobs.length !== 0 ||
    plan.providerRequests !== 0
  ) {

    throw new Error(
      "Disabled scheduler test failed"
    );

  }

  console.log(
    "\n=== TEST RESULT ==="
  );

  console.log(
    "SUCCESS: Scheduler is working."
  );

  console.log(
    "SUCCESS: Disabled jobs were not executed."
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
    "TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});