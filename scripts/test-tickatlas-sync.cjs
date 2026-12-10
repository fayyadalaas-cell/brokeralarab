const fs = require("fs");
const ts = require("typescript");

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
// IMPORT SYNCHRONIZATION ENGINE
// ==========================================

const {
  syncTickAtlasCalendar,
} = require(
  "../lib/economic-calendar/tickatlas-sync.ts"
);

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  const apply =
    process.argv.includes("--apply");

  console.log(
    "\n=== TICKATLAS LIVE SYNC TEST ==="
  );

  console.log(
    "Mode:",
    apply ? "STAGING WRITE" : "DRY RUN"
  );

  const result =
    await syncTickAtlasCalendar({

      dryRun: !apply,

      nextHours: 336,

      prevHours: 96,

    });

  console.log(
    "\n=== SYNCHRONIZATION RESULT ==="
  );

  console.log(
    JSON.stringify(result, null, 2)
  );

  if (
    !result.success ||
    result.mode === "skipped"
  ) {

    throw new Error(
      "Synchronization did not complete"
    );

  }

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Live TickAtlas synchronization completed."
  );

  if (!apply) {

    console.log(
      "No database records were modified."
    );

  } else {

    console.log(
      "Staging records were stored."
    );

  }

  console.log(
    "The live economic calendar was not modified."
  );

}

main().catch(error => {

  console.error(
    "SYNC TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});