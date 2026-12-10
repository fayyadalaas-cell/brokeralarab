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
  getCalendarDatabase,
} = require(
  "../lib/economic-calendar/database.ts"
);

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
  storeTickAtlasCalendarEvents,
} = require(
  "../lib/economic-calendar/tickatlas-calendar-storage.ts"
);

// ==========================================
// LOAD STORED RAW EVENTS
// ==========================================

async function loadRawEvents(database) {

  const events = [];

  const PAGE_SIZE = 500;

  let offset = 0;

  while (true) {

    const { data, error } = await database

      .from("economic_provider_events")

      .select("provider_event_id, raw_payload")

      .eq("data_provider", "tickatlas")

      .order("provider_event_id", {
        ascending: true,
      })

      .range(
        offset,
        offset + PAGE_SIZE - 1
      );

    if (error) {
      throw error;
    }

    const rows = data ?? [];

    for (const row of rows) {

      if (
        !row.raw_payload ||
        row.raw_payload.id !==
          row.provider_event_id
      ) {

        throw new Error(
          "Invalid stored raw event"
        );

      }

      events.push(row.raw_payload);

    }

    if (rows.length < PAGE_SIZE) {
      break;
    }

    offset += PAGE_SIZE;

  }

  return events;

}

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  const database =
    getCalendarDatabase();

  console.log(
    "Loading registry from Supabase..."
  );

  const registry =
    await loadTickAtlasRegistry();

  console.log(
    "Active indicators:",
    registry.size
  );

  console.log(
    "Loading stored raw events..."
  );

  const rawEvents =
    await loadRawEvents(database);

  console.log(
    "Raw events:",
    rawEvents.length
  );

  if (rawEvents.length === 0) {

    throw new Error(
      "No stored raw events found"
    );

  }

  // ========================================
  // NORMALIZE STORED EVENTS
  // ========================================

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

  if (normalized.events.length === 0) {

    throw new Error(
      "No normalized events available"
    );

  }

  // ========================================
  // FIRST STORAGE TEST
  // ========================================

  console.log(
    "\n=== FIRST CALENDAR STORAGE TEST ==="
  );

  const first =
    await storeTickAtlasCalendarEvents(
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
    await storeTickAtlasCalendarEvents(
      normalized
    );

  console.log(
    JSON.stringify(second, null, 2)
  );

  if (

    second.inserted !== 0 ||

    second.updated !== 0 ||

    second.unchanged !==
      normalized.events.length

  ) {

    throw new Error(
      "Calendar duplicate prevention test failed"
    );

  }

  // ========================================
  // VERIFY DATABASE
  // ========================================

  const { count, error } = await database

    .from("economic_calendar_staging")

    .select("*", {
      count: "exact",
      head: true,
    })

    .eq("data_provider", "tickatlas");

  if (error) {
    throw error;
  }

  console.log(
    "\n=== DATABASE RESULT ==="
  );

  console.log({

    staging_events: count,

    normalized_events:
      normalized.events.length,

  });

  if (
    count !== normalized.events.length
  ) {

    throw new Error(
      "Staging event count differs from normalized result"
    );

  }

  console.log(
    "\n=== TEST RESULT ==="
  );

  console.log(
    "SUCCESS: Normalized calendar storage works."
  );

  console.log(
    "SUCCESS: Unchanged events were not rewritten."
  );

  console.log(
    "SUCCESS: No TickAtlas API requests were made."
  );

  console.log(
    "The live economic calendar was not modified."
  );

}

main().catch(error => {

  console.error(
    "TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});