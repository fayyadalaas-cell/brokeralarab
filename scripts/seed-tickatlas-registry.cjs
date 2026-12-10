const fs = require("fs");
const ts = require("typescript");
const { createClient } = require("@supabase/supabase-js");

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
// ENVIRONMENT
// ==========================================

const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL;

const secretKey =
  process.env.SUPABASE_SECRET_KEY;

if (!url || !secretKey) {

  throw new Error(
    "Supabase credentials are missing"
  );

}

const supabase = createClient(
  url,
  secretKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  }
);

// ==========================================
// LOAD LOCAL DICTIONARY
// ==========================================

const {
  TICKATLAS_EVENT_MAPPINGS,
} = require(
  "../lib/economic-calendar/tickatlas-mapping.ts"
);

const sample = JSON.parse(
  fs.readFileSync(
    "tickatlas-calendar-sample.txt",
    "utf8"
  )
);

if (!Array.isArray(sample.data?.events)) {

  throw new Error(
    "Invalid TickAtlas sample"
  );

}

const rawEvents = sample.data.events;

const BATCH_SIZE = 100;

const IMPORTANCE = {
  low: 1,
  medium: 2,
  high: 3,
};

// ==========================================
// MAIN IMPORT
// ==========================================

async function main() {

  const now = new Date().toISOString();

  console.log(
    "Loading educational guides..."
  );

  const {
    data: guides,
    error: guidesError,
  } = await supabase
    .from("economic_event_guides")
    .select("event_code");

  if (guidesError) {
    throw guidesError;
  }

  const validGuides = new Set(
    guides.map(g => g.event_code)
  );

  // ========================================
  // INDEX ORIGINAL PROVIDER INDICATORS
  // ========================================

  const originalSeries = new Map();

  for (const event of rawEvents) {

    if (
      event.source !== "primary" ||
      !event.series_id
    ) {
      continue;
    }

    if (
      !originalSeries.has(event.series_id)
    ) {

      originalSeries.set(
        event.series_id,
        event
      );

    }

  }

  const rows = new Map();

  const missingGuides = new Set();

  // ========================================
  // TRANSLATED INDICATORS
  // ========================================

  for (const [
    seriesId,
    mapping,
  ] of Object.entries(
    TICKATLAS_EVENT_MAPPINGS
  )) {

    const original =
      originalSeries.get(seriesId);

    const guide =
      mapping.guide &&
      validGuides.has(mapping.guide)
        ? mapping.guide
        : null;

    if (mapping.guide && !guide) {

      missingGuides.add(
        mapping.guide
      );

    }

    if (
      original &&
      original.currency !== mapping.currency
    ) {

      throw new Error(
        `Currency mismatch: ${seriesId}`
      );

    }

    rows.set(seriesId, {

      data_provider: "tickatlas",

      provider_series_id: seriesId,

      original_name:
        original?.event ?? mapping.en,

      name_ar: mapping.ar,

      name_en: mapping.en,

      country_code: mapping.country,

      currency: mapping.currency,

      event_code: guide,

      measure_key: mapping.measure,

      unit: null,

      importance: mapping.importance,

      review_status: "approved",

      is_active: true,

      last_seen_at: now,

      updated_at: now,

    });

  }

  // ========================================
  // UNMAPPED INDICATORS
  // ========================================

  for (const [
    seriesId,
    event,
  ] of originalSeries.entries()) {

    if (rows.has(seriesId)) {
      continue;
    }

    rows.set(seriesId, {

      data_provider: "tickatlas",

      provider_series_id: seriesId,

      original_name: event.event,

      name_ar: null,

      name_en: event.event,

      country_code: null,

      currency: event.currency,

      event_code: null,

      measure_key: null,

      unit: null,

      importance:
        IMPORTANCE[event.impact] ?? 1,

      review_status: "pending",

      is_active: false,

      last_seen_at: now,

      updated_at: now,

    });

  }

  // ========================================
  // PREPARE IMPORT
  // ========================================

  const allRows =
    Array.from(rows.values());

  const approved = allRows.filter(
    row => row.review_status === "approved"
  );

  const pending = allRows.filter(
    row => row.review_status === "pending"
  );

  console.log("\n=== REGISTRY SUMMARY ===");

  console.log({
    total: allRows.length,
    approved: approved.length,
    pending: pending.length,
    educational_guides: validGuides.size,
    missing_guides: [...missingGuides],
  });

  // ========================================
  // DRY RUN
  // ========================================

  if (
    !process.argv.includes("--apply")
  ) {

    console.log(
      "\nDRY RUN: No data was written."
    );

    return;

  }

  // ========================================
  // IMPORT WITHOUT OVERWRITING EXISTING ROWS
  // ========================================

  for (
    let i = 0;
    i < allRows.length;
    i += BATCH_SIZE
  ) {

    const batch = allRows.slice(
      i,
      i + BATCH_SIZE
    );

    const { error } = await supabase
      .from("economic_indicator_registry")
      .upsert(batch, {
        onConflict:
          "data_provider,provider_series_id",
        ignoreDuplicates: true,
      });

    if (error) {
      throw error;
    }

    console.log(
      `Processed ${Math.min(
        i + BATCH_SIZE,
        allRows.length
      )} / ${allRows.length}`
    );

  }

  // ========================================
  // VERIFY DATABASE
  // ========================================

  const {
    count,
    error: countError,
  } = await supabase
    .from("economic_indicator_registry")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("data_provider", "tickatlas");

  if (countError) {
    throw countError;
  }

  console.log("\n=== DATABASE RESULT ===");

  console.log({
    registry_total: count,
    status: "success",
  });

}

main().catch(error => {

  console.error(
    "IMPORT FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});