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

const {
  runTickAtlasJobs,
} = require(
  "../lib/economic-calendar/tickatlas-job-runner.ts"
);

async function main() {

  console.log(
    "\n=== TICKATLAS JOB RUNNER TEST ==="
  );

  // ========================================
  // DRY RUN TEST
  // ========================================

  const dryRun = await runTickAtlasJobs({
    dryRun: true,
  });

  console.log("\n=== DRY RUN RESULT ===");

  console.log(
    JSON.stringify(dryRun, null, 2)
  );

  if (
    !dryRun.success ||
    dryRun.mode !== "dry-run" ||
    dryRun.plan.dueJobs.length !== 0 ||
    dryRun.apiRequests !== 0 ||
    dryRun.databaseWrites !== 0
  ) {

    throw new Error(
      "Dry run test failed"
    );

  }

  // ========================================
  // IDLE EXECUTION TEST
  // ========================================

  const idle = await runTickAtlasJobs({
    dryRun: false,
  });

  console.log("\n=== IDLE EXECUTION RESULT ===");

  console.log(
    JSON.stringify(idle, null, 2)
  );

  if (
    !idle.success ||
    idle.mode !== "idle" ||
    idle.apiRequests !== 0 ||
    idle.databaseWrites !== 0
  ) {

    throw new Error(
      "Idle execution test failed"
    );

  }

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Job runner works in disabled mode."
  );

  console.log(
    "SUCCESS: No disabled jobs were executed."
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