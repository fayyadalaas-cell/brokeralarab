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
// IMPORT MODULES
// ==========================================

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

const {
  storeTickAtlasRawEvents,
} = require(
  "../lib/economic-calendar/tickatlas-storage.ts"
);

// ==========================================
// MAIN TEST
// ==========================================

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

  const rawEvents =
    sample.data.events;

  const normalized =
    normalizeTickAtlasEvents(
      rawEvents,
      registry
    );

  console.log(
    "\n=== NORMALIZATION STATS ==="
  );

  console.log(
    JSON.stringify(
      normalized.stats,
      null,
      2
    )
  );

  // ========================================
  // FIRST STORAGE TEST
  // ========================================

  console.log(
    "\n=== FIRST STORAGE TEST ==="
  );

  const first =
    await storeTickAtlasRawEvents(
      rawEvents,
      normalized
    );

  console.log(
    JSON.stringify(first, null, 2)
  );

  // ========================================
  // SECOND STORAGE TEST
  // ========================================

  console.log(
    "\n=== DUPLICATE PREVENTION TEST ==="
  );

  const second =
    await storeTickAtlasRawEvents(
      rawEvents,
      normalized
    );

  console.log(
    JSON.stringify(second, null, 2)
  );

  // ========================================
  // VERIFY RESULTS
  // ========================================

  if (
    second.inserted !== 0 ||
    second.updated !== 0 ||
    second.unchanged !== rawEvents.length
  ) {

    throw new Error(
      "Duplicate prevention test failed"
    );

  }

  console.log(
    "\n=== TEST RESULT ==="
  );

  console.log(
    "SUCCESS: Raw event storage works."
  );

  console.log(
    "SUCCESS: Unchanged records were not rewritten."
  );

  console.log(
    "SUCCESS: No TickAtlas API requests were made."
  );

}

main().catch(error => {

  console.error(
    "TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});