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

const {
  getCalendarDatabase,
} = require(
  "../lib/economic-calendar/database.ts"
);

async function main() {

  const database = getCalendarDatabase();

  try {

    console.log(
      "\n=== ACTIVE SCHEDULER TEST ==="
    );

    const preview = await runTickAtlasJobs({
      dryRun: true,
    });

    console.log(
      "\n=== EXECUTION PLAN ==="
    );

    console.log(
      JSON.stringify(preview, null, 2)
    );

    if (
      !preview.plan?.shouldSyncCalendar ||
      preview.plan.selectedJobs.length !== 1 ||
      preview.plan.selectedJobs[0] !==
        "calendar_schedule"
    ) {

      throw new Error(
        "Unexpected synchronization plan"
      );

    }

    const first = await runTickAtlasJobs({
      dryRun: false,
    });

    console.log(
      "\n=== FIRST EXECUTION ==="
    );

    console.log(
      JSON.stringify(first, null, 2)
    );

    if (
      !first.success ||
      first.mode !== "completed"
    ) {

      throw new Error(
        "Scheduled synchronization failed"
      );

    }

    const second = await runTickAtlasJobs({
      dryRun: false,
    });

    console.log(
      "\n=== SECOND EXECUTION ==="
    );

    console.log(
      JSON.stringify(second, null, 2)
    );

    if (
      second.mode !== "idle" ||
      second.apiRequests !== 0
    ) {

      throw new Error(
        "Unexpected repeated synchronization"
      );

    }

    console.log("\n=== TEST RESULT ===");

    console.log(
      "SUCCESS: Active scheduler works."
    );

    console.log(
      "SUCCESS: Repeated API requests prevented."
    );

  } finally {

    const { error } = await database

      .from("economic_sync_jobs")

      .update({
        is_enabled: false,
        updated_at: new Date().toISOString(),
      })

      .eq("data_provider", "tickatlas")

      .eq("job_key", "calendar_schedule");

    if (error) {
      throw error;
    }

    console.log(
      "SUCCESS: Test job disabled again."
    );

  }

}

main().catch(error => {

  console.error(
    "TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});