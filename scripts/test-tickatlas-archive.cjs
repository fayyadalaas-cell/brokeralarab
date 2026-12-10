const fs = require("fs");
const ts = require("typescript");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");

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
  archiveTickAtlasEvents,
} = require(
  "../lib/economic-calendar/tickatlas-archive.ts"
);

// ==========================================
// ISOLATED TEST DATA
// ==========================================

const TEST_ID = `archive-test-${randomUUID()}`;

const TEST_KEY = `ta:${TEST_ID}`;

const RELEASE_TIME =
  "2026-01-01T15:00:00.000Z";

const baseEvent = {

  event_key: TEST_KEY,

  event_code: "cpi",

  event_name_ar: "اختبار مؤشر التضخم",

  event_name_en: "TEST CPI",

  country_code: "US",

  currency: "USD",

  event_date: "2026-01-01",

  event_datetime: RELEASE_TIME,

  time_type: "scheduled",

  importance: 3,

  forecast: "2.8%",

  previous: "2.7%",

  actual: null,

  reference_period: null,

  week_start: "2025-12-28",

  data_provider: "tickatlas",

  provider_event_id: TEST_ID,

  provider_series_code: TEST_ID,

  provider_measure_key: "yoy",

  primary_event_id: TEST_ID,

  secondary_event_id: null,

  forecast_origin: "primary",

  previous_origin: "primary",

  actual_status: "pending",

};

function makeResult(changes = {}) {

  return {

    events: [
      {
        ...baseEvent,
        ...changes,
      },
    ],

    unmapped: [],

    unmatchedSecondary: [],

    conflicts: [],

    stats: {

      received: 1,

      primary: 1,

      secondary: 0,

      normalized: 1,

      merged: 0,

      unmapped: 0,

      unmatchedSecondary: 0,

      conflicts: 0,

    },

  };

}

// ==========================================
// RUN ARCHIVE TEST
// ==========================================

async function main() {

  const database = getCalendarDatabase();

  try {

    // ======================================
    // 1. DRY RUN
    // ======================================

    const dryRun = await archiveTickAtlasEvents(

      makeResult(),

      new Date("2026-01-01T14:10:00Z"),

      true

    );

    console.log(
      "\n=== DRY RUN ===",
      dryRun
    );

    assert.equal(
      dryRun.preReleaseInserted,
      1
    );

    const {
      count: dryCount,
      error: dryError,
    } = await database

      .from("economic_event_archive")

      .select("*", {
        count: "exact",
        head: true,
      })

      .eq("event_key", TEST_KEY);

    if (dryError) {
      throw dryError;
    }

    assert.equal(dryCount, 0);

    // ======================================
    // 2. FIRST PRE-RELEASE SNAPSHOT
    // ======================================

    const preRelease = await archiveTickAtlasEvents(

      makeResult(),

      new Date("2026-01-01T14:10:00Z"),

      false

    );

    console.log(
      "\n=== PRE-RELEASE INSERT ===",
      preRelease
    );

    assert.equal(
      preRelease.preReleaseInserted,
      1
    );

    // ======================================
    // 3. UPDATE FORECAST BEFORE RELEASE
    // ======================================

    const forecastUpdate =
      await archiveTickAtlasEvents(

        makeResult({
          forecast: "2.9%",
        }),

        new Date("2026-01-01T14:55:00Z"),

        false

      );

    console.log(
      "\n=== FORECAST UPDATE ===",
      forecastUpdate
    );

    assert.equal(
      forecastUpdate.preReleaseUpdated,
      1
    );

    // ======================================
    // 4. FIRST ACTUAL RELEASE
    // ======================================

    const initialRelease =
      await archiveTickAtlasEvents(

        makeResult({

          actual: "3.1%",

          forecast: "3.5%",

          actual_status: "released",

        }),

        new Date("2026-01-01T15:01:00Z"),

        false

      );

    console.log(
      "\n=== INITIAL RELEASE ===",
      initialRelease
    );

    assert.equal(
      initialRelease.initialReleaseInserted,
      1
    );

    // ======================================
    // 5. DUPLICATE ACTUAL
    // ======================================

    const duplicate =
      await archiveTickAtlasEvents(

        makeResult({

          actual: "3.10%",

          actual_status: "released",

        }),

        new Date("2026-01-01T15:05:00Z"),

        false

      );

    console.log(
      "\n=== DUPLICATE PREVENTION ===",
      duplicate
    );

    assert.equal(
      duplicate.revisionsInserted,
      0
    );

    assert.equal(
      duplicate.unchanged,
      1
    );

    // ======================================
    // 6. ACTUAL REVISION
    // ======================================

    const revision =
      await archiveTickAtlasEvents(

        makeResult({

          actual: "3.0%",

          actual_status: "released",

        }),

        new Date("2026-01-01T16:00:00Z"),

        false

      );

    console.log(
      "\n=== REVISION ===",
      revision
    );

    assert.equal(
      revision.revisionsInserted,
      1
    );

    // ======================================
    // 7. VERIFY FINAL ARCHIVE
    // ======================================

    const { data, error } = await database

      .from("economic_event_archive")

      .select(`
        snapshot_type,
        revision_number,
        forecast_value,
        previous_value,
        actual_value,
        surprise_value,
        surprise_percent
      `)

      .eq("event_key", TEST_KEY)

      .order("id", {
        ascending: true,
      });

    if (error) {
      throw error;
    }

    console.log(
      "\n=== FINAL ARCHIVE ==="
    );

    console.table(data);

    assert.equal(data.length, 3);

    const initial = data.find(
      row =>
        row.snapshot_type === "initial_release"
    );

    const revised = data.find(
      row =>
        row.snapshot_type === "revision"
    );

    assert.equal(
      initial.forecast_value,
      "2.9%"
    );

    assert.equal(
      initial.actual_value,
      "3.1%"
    );

    assert.ok(
      Math.abs(
        initial.surprise_value - 0.2
      ) < 0.000001
    );

    assert.equal(
      revised.actual_value,
      "3.0%"
    );

    assert.equal(
      revised.revision_number,
      1
    );

    console.log(
      "\nSUCCESS: All archive tests passed."
    );

  } finally {

    // ======================================
    // DELETE ONLY ISOLATED TEST RECORDS
    // ======================================

    const { error } = await database

      .from("economic_event_archive")

      .delete()

      .eq("data_provider", "tickatlas")

      .eq("event_key", TEST_KEY)

      .eq("provider_event_id", TEST_ID);

    if (error) {
      throw error;
    }

    const {
      count,
      error: cleanupError,
    } = await database

      .from("economic_event_archive")

      .select("*", {
        count: "exact",
        head: true,
      })

      .eq("event_key", TEST_KEY);

    if (cleanupError) {
      throw cleanupError;
    }

    assert.equal(count, 0);

    console.log(
      "SUCCESS: Test records removed."
    );

  }

  console.log(
    "SUCCESS: No TickAtlas API requests were made."
  );

}

main().catch(error => {

  console.error(
    "ARCHIVE TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});