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
  loadTickAtlasRegistry,
} = require(
  "../lib/economic-calendar/tickatlas-registry.ts"
);

const {
  normalizeTickAtlasEvents,
} = require(
  "../lib/economic-calendar/tickatlas-normalizer.ts"
);

async function main() {

  console.log(
    "Loading registry from Supabase..."
  );

  const registry =
    await loadTickAtlasRegistry();

  console.log(
    "Active indicators:",
    registry.size
  );

  const sample = JSON.parse(
    fs.readFileSync(
      "tickatlas-calendar-sample.txt",
      "utf8"
    )
  );

  if (!Array.isArray(sample.data?.events)) {
    throw new Error(
      "Invalid calendar sample"
    );
  }

  const result = normalizeTickAtlasEvents(
    sample.data.events,
    registry
  );

  console.log("\n=== NORMALIZATION STATS ===");

  console.log(
    JSON.stringify(result.stats, null, 2)
  );

  console.log("\n=== COVERAGE ===");

  console.log(
    (
      result.stats.normalized /
      result.stats.primary *
      100
    ).toFixed(2) + "%"
  );

  const canada = result.events.find(
    e =>
      e.provider_series_code ===
      "71881499a7c1c8af"
  );

  console.log("\n=== CANADA RATE TEST ===");

  console.log(
    JSON.stringify(canada, null, 2)
  );

  if (
    registry.size !== 315 ||
    result.stats.received !== 469 ||
    result.stats.normalized !== 358 ||
    result.stats.unmapped !== 75 ||
    result.stats.conflicts !== 2 ||
    canada?.forecast !== "2.75%" ||
    canada?.forecast_origin !== "secondary"
  ) {

    throw new Error(
      "Registry test differs from the expected baseline"
    );

  }

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Supabase registry integration works."
  );

  console.log(
    "No database records were modified."
  );

}

main().catch(error => {

  console.error(
    "TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});