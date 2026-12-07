
import "server-only";
import { getCalendarDatabase } from "./database";

import {
  fetchFinanceCalendar,
  type FinanceCalendarEvent,
} from "./provider";

import {
  COUNTRY_CURRENCIES,
  getEventMapping,
  getImportance,
  getMeasureSuffix,
} from "./event-mapping";

const PROVIDER = "financecalendar";

const PROVIDER_URL =
  "https://www.financecalendar.com/";

const CALENDAR_TIMEZONE = "America/Toronto";


// ==========================================
// DATABASE ROW
// ==========================================

export interface EconomicCalendarSyncRow {

  event_key: string;
  event_code: string | null;

  event_name_ar: string;
  event_name_en: string;

  country_code: string;
  currency: string;

  event_date: string;
  event_datetime: string | null;

  time_type: "scheduled" | "tentative" | "all_day";

  importance: number;

  forecast: string | null;
  previous: string | null;
  actual: string | null;

  reference_period: string | null;

  source_url: string | null;
  source_name: string | null;

  week_start: string;
  sort_order: number;

  data_provider: string;

  provider_event_id: string;
  provider_series_code: string;
  provider_measure_key: string;

  unit: string | null;

  actual_status: string | null;

  provider_updated_at: string | null;
  last_verified_at: string | null;
  last_synced_at: string;

  data_stale: boolean;

  forecast_source_url: string | null;
  forecast_source_name: string | null;
  forecast_as_of: string | null;

}


// ==========================================
// DATE HELPERS
// ==========================================

function getTorontoDate(
  timestamp: string | null,
  fallback: string
): string {

  if (!timestamp) return fallback;

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return fallback;
  }

  const parts = new Intl.DateTimeFormat(
    "en-CA",
    {
      timeZone: CALENDAR_TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }
  ).formatToParts(date);

  const year = parts.find(
    (p) => p.type === "year"
  )?.value;

  const month = parts.find(
    (p) => p.type === "month"
  )?.value;

  const day = parts.find(
    (p) => p.type === "day"
  )?.value;

  return `${year}-${month}-${day}`;

}


function getWeekStart(
  date: string
): string {

  const value = new Date(
    `${date}T12:00:00Z`
  );

  value.setUTCDate(
    value.getUTCDate() - value.getUTCDay()
  );

  return value.toISOString().slice(0, 10);

}


// ==========================================
// NUMERIC FORMATTING
// ==========================================

function formatEconomicValue(
  value: string | number | null | undefined,
  unit: string | null
): string | null {

  if (
    value === null ||
    value === undefined ||
    String(value).trim() === ""
  ) {
    return null;
  }

  const raw = String(value).trim();

  const number = Number(
    raw.replace(/,/g, "")
  );

  if (!Number.isFinite(number)) {
    return raw;
  }

  const normalizedUnit =
    (unit ?? "").toLowerCase();

  // Percentage values

if (normalizedUnit.includes("%")) {

  const isInterestRate =
    /cash rate|policy rate|target range|ocr|bank rate/
      .test(normalizedUnit);

  return isInterestRate
    ? `${number.toFixed(2)}%`
    : `${number}%`;

}

// Abbreviated financial units

if (/\b(bn|bln)\b/.test(normalizedUnit)) {
  return `${number}B`;
}

if (/\b(mn|mln)\b/.test(normalizedUnit)) {
  return `${number}M`;
}

if (/\b(tn|trn)\b/.test(normalizedUnit)) {
  return `${number}T`;
}

if (/\bbcf\b/.test(normalizedUnit)) {
  return `${number} Bcf`;
}

  // Percentage-point values

  if (
    normalizedUnit.includes(
      "percentage point"
    )
  ) {

    return `${number} pp`;

  }

  // Jobless claims and other headcounts

  if (
    normalizedUnit === "claims" ||
    normalizedUnit === "persons" ||
    normalizedUnit === "people" ||
    normalizedUnit === "jobs"
  ) {

    if (Math.abs(number) >= 1000) {

      return `${Number(
        (number / 1000).toFixed(2)
      )}K`;

    }

    return String(number);

  }

  // Values already expressed in large units

  if (normalizedUnit.includes("trillion")) {

    return `${number}T`;

  }

  if (normalizedUnit.includes("billion")) {

    return `${number}B`;

  }

  if (normalizedUnit.includes("million")) {

    return `${number}M`;

  }

  if (normalizedUnit.includes("thousand")) {

    return `${number}K`;

  }

  return raw;

}


// ==========================================
// MEASURE HELPERS
// ==========================================

function getMeasureKey(
  unit: string | null
): string {

  const value = (unit ?? "").toLowerCase();

  if (value.includes("m/m")) return "mom";

  if (value.includes("y/y")) return "yoy";

  if (
    value.includes("q/q") &&
    (
      value.includes("annualised") ||
      value.includes("annualized")
    )
  ) {
    return "qoq-annualized";
  }

  if (value.includes("q/q")) return "qoq";

  return "main";

}


function getTimeType(
  event: FinanceCalendarEvent
): EconomicCalendarSyncRow["time_type"] {

  if (event.release_at_utc) {

    return "scheduled";

  }

  if (event.time_precision === "range") {

    return "tentative";

  }

  if (event.category === "central-bank-speeches") {

    return "tentative";

  }

  if (
    event.all_day &&
    event.category === "holidays"
  ) {

    return "all_day";

  }

  return "tentative";

}


// ==========================================
// NORMALIZED MEASURES
// ==========================================


interface NormalizedMeasure {
  key: string;
  unit: string | null;

  forecast: string | number | null;
  previous: string | number | null;
  actual: string | number | null;

  forecastAsOf: string | null;

  nameAr?: string;
  nameEn?: string;
  guide?: string | null;

  isPrimary: boolean;
}

interface MeasureDefinition {
  key: string;
  measure: string;
  nameAr: string;
  nameEn: string;
  guide: string | null;
}

interface MeasureGroup {
  primary: string;
  additional: MeasureDefinition[];
}

/* =========================================================
   SUPPORTED ECONOMIC MEASURE GROUPS
========================================================= */

const MEASURE_GROUPS: Record<string, MeasureGroup> = {

  "Germany CPI Flash": {

    primary: "CPI y/y",

    additional: [

      {
        key: "mom",
        measure: "CPI m/m",
        nameAr: "مؤشر أسعار المستهلكين الألماني (شهري)",
        nameEn: "Germany Consumer Price Index (m/m)",
        guide: "cpi",
      },

      {
        key: "hicp-yoy",
        measure: "HICP y/y",
        nameAr: "مؤشر أسعار المستهلكين المنسق الألماني (سنوي)",
        nameEn: "Germany Harmonised CPI (y/y)",
        guide: "cpi",
      },

    ],

  },

  "China Official PMI": {

    primary: "Official manufacturing PMI",

    additional: [

      {
        key: "non-manufacturing-pmi",
        measure: "Official non-manufacturing PMI",
        nameAr: "مؤشر مديري المشتريات غير الصناعي الصيني",
        nameEn: "China Official Non-Manufacturing PMI",
        guide: null,
      },

    ],

  },

  "Eurozone Flash CPI": {

    primary: "HICP y/y",

    additional: [

      {
        key: "core-yoy",
        measure: "Core HICP y/y",
        nameAr: "مؤشر أسعار المستهلكين الأساسي في منطقة اليورو (سنوي)",
        nameEn: "Eurozone Core HICP (y/y)",
        guide: "core_cpi",
      },

    ],

  },

  "Australia GDP": {

    primary: "GDP q/q",

    additional: [

      {
        key: "yoy",
        measure: "GDP y/y",
        nameAr: "الناتج المحلي الإجمالي الأسترالي (سنوي)",
        nameEn: "Australia GDP (y/y)",
        guide: "gdp",
      },

    ],

  },

  "Switzerland CPI": {

    primary: "CPI y/y",

    additional: [

      {
        key: "mom",
        measure: "CPI m/m",
        nameAr: "مؤشر أسعار المستهلكين السويسري (شهري)",
        nameEn: "Switzerland Consumer Price Index (m/m)",
        guide: "cpi",
      },

    ],

  },

  "Eurozone Producer Prices": {

    primary: "PPI m/m",

    additional: [

      {
        key: "yoy",
        measure: "PPI y/y",
        nameAr: "مؤشر أسعار المنتجين في منطقة اليورو (سنوي)",
        nameEn: "Eurozone Producer Price Index (y/y)",
        guide: "ppi",
      },

    ],

  },

  "Eurozone Composite PMI": {

    primary: "Composite PMI",

    additional: [

      {
        key: "services-pmi",
        measure: "Services PMI",
        nameAr: "مؤشر مديري المشتريات الخدمي في منطقة اليورو",
        nameEn: "Eurozone Services PMI",
        guide: "services_pmi",
      },

    ],

  },

  "Canada Labour Force Survey": {

    primary: "Unemployment rate",

    additional: [

      {
        key: "employment-change",
        measure: "Employment change",
        nameAr: "التغير في التوظيف الكندي",
        nameEn: "Canada Employment Change",
        guide: null,
      },

    ],

  },

  "US Employment Situation (Non-Farm Payrolls)": {

    primary: "Non-farm payrolls",

    additional: [

      {
        key: "unemployment-rate",
        measure: "Unemployment rate",
        nameAr: "معدل البطالة الأمريكية",
        nameEn: "US Unemployment Rate",
        guide: "unemployment_rate",
      },

      {
        key: "average-hourly-earnings-mom",
        measure: "Average hourly earnings m/m",
        nameAr: "متوسط الأجور الأمريكية بالساعة (شهري)",
        nameEn: "US Average Hourly Earnings (m/m)",
        guide: "average_earnings",
      },

    ],

  },

};

/* =========================================================
   MEASURE NAME NORMALIZATION
========================================================= */

function normalizeMeasureName(
  value: string | null | undefined
): string {

  return (value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

}

/* =========================================================
   PREPARE EVENT MEASURES
========================================================= */

function getEventMeasures(
  event: FinanceCalendarEvent
): NormalizedMeasure[] {

      const monthlyPrimarySeries = new Set([
    "de-factory-orders",
    "de-industrial-production",
    "us-wholesale-trade",
    "gb-construction-output",
  ]);

  const primaryKey =
    !event.unit &&
    monthlyPrimarySeries.has(event.series_code)
      ? "mom"
      : getMeasureKey(event.unit);

  const forecasts =
    event.forecasts ?? [];

  const eventWithSeriesName =
    event as FinanceCalendarEvent & {
      series_name?: string;
    };

  const seriesName =
    eventWithSeriesName.series_name ?? "";

  const group =
    MEASURE_GROUPS[seriesName];

  const primary: NormalizedMeasure = {

    key: primaryKey,

    unit: event.unit,

    forecast: event.consensus,

    previous: event.prior,

    actual: event.actual,

    forecastAsOf: null,

    isPrimary: true,

  };

  const measures: NormalizedMeasure[] = [
    primary,
  ];

  /* =====================================================
     MATCH PRIMARY FORECAST BY INDICATOR NAME
  ===================================================== */

  const findForecast = (name: string) =>

    forecasts.find(
      (forecast) =>
        normalizeMeasureName(
          forecast.measure
        ) ===
        normalizeMeasureName(name)
    );

  if (group) {

    const matchingForecast =
      findForecast(group.primary);

    if (
      matchingForecast &&
      normalizeMeasureName(matchingForecast.unit) ===
        normalizeMeasureName(event.unit)
    ) {

      // The provider's primary values remain authoritative.

      primary.forecast =
        event.consensus ??
        matchingForecast.value ??
        null;

      primary.previous =
        event.prior ??
        matchingForecast.previous ??
        null;

      if (
        matchingForecast.value != null &&
        String(primary.forecast) ===
          String(matchingForecast.value)
      ) {

        primary.forecastAsOf =
          matchingForecast.as_of ?? null;

      }

    }

  } else if (
    forecasts.length === 1 &&
    forecasts[0].unit === event.unit &&
    event.consensus != null &&
    String(forecasts[0].value) ===
      String(event.consensus)
  ) {

    // Attach provenance without overwriting the primary value.

    primary.forecastAsOf =
      forecasts[0].as_of ?? null;

  }

  /* =====================================================
     EXTRACT EXPLICITLY SUPPORTED SECONDARY MEASURES
  ===================================================== */

  if (group) {

    for (const definition of group.additional) {

      const forecast =
        findForecast(definition.measure);

      if (!forecast) continue;

      if (
        forecast.value == null &&
        forecast.previous == null
      ) {
        continue;
      }

      if (
        measures.some(
          (item) => item.key === definition.key
        )
      ) {
        continue;
      }

      measures.push({

        key: definition.key,

        unit: forecast.unit,

        forecast: forecast.value ?? null,

        previous: forecast.previous ?? null,

        // Never copy the primary actual value
        // into a different economic indicator.

        actual: null,

        forecastAsOf:
          forecast.as_of ?? null,

        nameAr: definition.nameAr,

        nameEn: definition.nameEn,

        guide: definition.guide,

        isPrimary: false,

      });

    }

  }

  /* =====================================================
     US CPI AND CORE CPI
     PRESERVE EXISTING MONTHLY / ANNUAL IDENTITIES
  ===================================================== */

  const isUSCPI =
    event.series_code === "us-cpi";

  const isUSCoreCPI =
    event.series_code === "us-core-cpi";

  if (isUSCPI || isUSCoreCPI) {

    const acceptedNames = isUSCoreCPI

      ? [
          "core cpi m/m",
          "core cpi y/y",
        ]

      : [
          "cpi m/m",
          "cpi y/y",
        ];

    for (const forecast of forecasts) {

      const name =
        normalizeMeasureName(
          forecast.measure
        );

      if (!acceptedNames.includes(name)) {

        continue;

      }

      const key =
        getMeasureKey(forecast.unit);

      if (
        key !== "mom" &&
        key !== "yoy"
      ) {

        continue;

      }

      if (
        (key === "mom" && !name.endsWith("m/m")) ||
        (key === "yoy" && !name.endsWith("y/y"))
      ) {

        continue;

      }

      const existing =
        measures.find(
          (item) => item.key === key
        );

      if (existing) {

        if (
          normalizeMeasureName(existing.unit) !==
          normalizeMeasureName(forecast.unit)
        ) {

          continue;

        }

        existing.forecast =
          existing.forecast ??
          forecast.value ??
          null;

        existing.previous =
          existing.previous ??
          forecast.previous ??
          null;

        if (
          forecast.value != null &&
          String(existing.forecast) ===
            String(forecast.value)
        ) {

          existing.forecastAsOf =
            forecast.as_of ?? null;

        }

        continue;

      }

      if (
        forecast.value == null &&
        forecast.previous == null
      ) {

        continue;

      }

      measures.push({

        key,

        unit: forecast.unit,

        forecast: forecast.value ?? null,

        previous: forecast.previous ?? null,

        actual: null,

        forecastAsOf:
          forecast.as_of ?? null,

        isPrimary: false,

      });

    }

  }

  return measures;

}


// ==========================================
// NORMALIZE INDIVIDUAL EVENT
// ==========================================

export function normalizeFinanceEvent(
  event: FinanceCalendarEvent
): EconomicCalendarSyncRow[] {

  const mapping = getEventMapping(event);

  // Untranslated events must be reviewed.

  if (!mapping.ar.trim()) {

    return [];

  }

  const currency =
    COUNTRY_CURRENCIES[event.country];

  if (!currency) {

    return [];

  }

  const eventDate = getTorontoDate(
    event.release_at_utc,
    event.date
  );

  const weekStart = getWeekStart(
    eventDate
  );

  const measures = getEventMeasures(
    event
  );

  return measures.map((measure) => {

    const forecast = formatEconomicValue(
      measure.forecast,
      measure.unit
    );

    const suffixAr = getMeasureSuffix(
      measure.unit,
      "ar"
    );

    const suffixEn = getMeasureSuffix(
      measure.unit,
      "en"
    );

    const eventKey = [

      "fc",

      event.id,

      measure.key,

    ].join(":");

    return {

      event_key: eventKey,

      event_code:
  measure.guide !== undefined
    ? measure.guide
    : mapping.guide,

event_name_ar:
  measure.nameAr ??
  (mapping.ar + suffixAr),

event_name_en:
  measure.nameEn ??
  (mapping.en + suffixEn),

      country_code: event.country,

      currency,

      event_date: eventDate,

      event_datetime:
        event.release_at_utc,

      time_type: getTimeType(event),

      importance:
        mapping.importance ??
        getImportance(event.impact),

      forecast,

      previous: formatEconomicValue(
        measure.previous,
        measure.unit
      ),

      actual: formatEconomicValue(
        measure.actual,
        measure.unit
      ),

      reference_period:
        event.period_iso ??
        event.period ??
        null,

      source_url: event.source_url,

      source_name: event.source_name,

      week_start: weekStart,

      sort_order: 0,

      data_provider: PROVIDER,

      provider_event_id: event.id,

      provider_series_code:
        event.series_code,

      provider_measure_key:
        measure.key,

      unit: measure.unit,

      actual_status:
  measure.isPrimary
    ? event.actual_status
    : measure.actual != null
      ? "available"
      : "not_collected",

      provider_updated_at:
        event.updated_at,

      last_verified_at:
        event.last_verified_at,

      last_synced_at:
        new Date().toISOString(),

      data_stale:
        event.data_stale ?? false,

      forecast_source_url:
        forecast
          ? PROVIDER_URL
          : null,

      forecast_source_name:
        forecast
          ? "Finance Calendar"
          : null,

      forecast_as_of:
        measure.forecastAsOf
          ?.slice(0, 10) ?? null,

    };

  });

}


// ==========================================
// PREPARE CALENDAR DATA
// ==========================================

export async function prepareEconomicCalendar(
  from: string,
  to: string
) {

  const response =
    await fetchFinanceCalendar(from, to);

  const rows: EconomicCalendarSyncRow[] = [];

  const skipped: {

    id: string;
    series_code: string;
    name: string;
    country: string;
    reason: string;

  }[] = [];

  for (const event of response.events) {

    if (
      ["cancelled", "canceled", "postponed"]
        .includes(
          event.status.toLowerCase()
        )
    ) {

      skipped.push({

        id: event.id,

        series_code: event.series_code,

        name: event.name,

        country: event.country,

        reason: event.status,

      });

      continue;

    }

    const normalized =
      normalizeFinanceEvent(event);

    if (!normalized.length) {

      skipped.push({

        id: event.id,

        series_code: event.series_code,

        name: event.name,

        country: event.country,

        reason:
          "Missing translation or currency mapping",

      });

      continue;

    }

    rows.push(...normalized);

  }


  // Prevent duplicate provider rows

  const uniqueRows = Array.from(

    new Map(

      rows.map((row) => [

        row.event_key,

        row,

      ])

    ).values()

  );


  // Keep chronological ordering

  uniqueRows.sort((a, b) => {

    const dateComparison =
      a.event_date.localeCompare(
        b.event_date
      );

    if (dateComparison !== 0) {

      return dateComparison;

    }

    const timeA = a.event_datetime
      ? Date.parse(a.event_datetime)
      : Infinity;

    const timeB = b.event_datetime
      ? Date.parse(b.event_datetime)
      : Infinity;

    if (timeA !== timeB) {

      return timeA < timeB ? -1 : 1;

    }

    return b.importance - a.importance;

  });


  uniqueRows.forEach((row, index) => {

    row.sort_order = index + 1;

  });


  return {

    provider: PROVIDER,

    from,

    to,

    summary: {

      received: response.events.length,

      normalized: uniqueRows.length,

      skipped: skipped.length,

      with_forecast: uniqueRows.filter(
        (row) => row.forecast !== null
      ).length,

      with_previous: uniqueRows.filter(
        (row) => row.previous !== null
      ).length,

      with_actual: uniqueRows.filter(
        (row) => row.actual !== null
      ).length,

      high_impact: uniqueRows.filter(
        (row) => row.importance === 3
      ).length,

      medium_impact: uniqueRows.filter(
        (row) => row.importance === 2
      ).length,

      low_impact: uniqueRows.filter(
        (row) => row.importance === 1
      ).length,

    },

    skipped,

    rows: uniqueRows,

    attribution: response.attribution,

    coverage: response.coverage,

  };

}


// ==========================================
// DATABASE SYNCHRONIZATION
// ==========================================

export async function syncEconomicCalendar(
  from: string,
  to: string,
  dryRun = true
) {

  const prepared =
    await prepareEconomicCalendar(from, to);

  if (prepared.rows.length === 0) {

    throw new Error(
      "Synchronization aborted: no calendar events"
    );

  }

  const db = getCalendarDatabase();

  // Load existing provider-linked events

  const { data: existing, error: readError } =
    await db
      .from("economic_calendar")
      .select("*")
      .eq("data_provider", "financecalendar")
      .in(
        "provider_event_id",
        [
          ...new Set(
            prepared.rows.map(
              (row) => row.provider_event_id
            )
          ),
        ]
      );

  if (readError) {

    throw new Error(
      `Calendar database read failed: ${readError.message}`
    );

  }

  const existingMap = new Map(

    (existing ?? []).map((row) => [

      `${row.provider_event_id}:${row.provider_measure_key}`,

      row,

    ])

  );

  const pendingRows: EconomicCalendarSyncRow[] = [];

  let inserted = 0;

  let updated = 0;

  let unchanged = 0;

  let staleSkipped = 0;

  for (const row of prepared.rows) {

    const identity =
      `${row.provider_event_id}:${row.provider_measure_key}`;

    const old = existingMap.get(identity);

    // Do not overwrite data with stale provider records

    if (row.data_stale) {

      staleSkipped++;

      continue;

    }

    if (old) {

      const incomingTime = Date.parse(
        row.provider_updated_at ?? ""
      );

      const existingTime = Date.parse(
        old.provider_updated_at ?? ""
      );

      if (
        Number.isFinite(incomingTime) &&
        Number.isFinite(existingTime) &&
        incomingTime < existingTime
      ) {

        staleSkipped++;

        continue;

      }

      // Preserve the original database event key

      row.event_key = old.event_key;

      // Preserve previously recorded actual results

      // Preserve previously recorded actual results.

if (
  row.actual == null &&
  old.actual != null
) {

  row.actual = old.actual;

  row.actual_status =
    old.actual_status ?? "available";

}

// Preserve previous readings when unavailable.

row.previous =
  row.previous ??
  old.previous ??
  null;

// Preserve existing forecasts and their provenance.

if (
  row.forecast == null &&
  old.forecast != null
) {

  row.forecast = old.forecast;

  row.forecast_source_url =
    old.forecast_source_url ?? null;

  row.forecast_source_name =
    old.forecast_source_name ?? null;

  row.forecast_as_of =
    old.forecast_as_of ?? null;

} else if (
  row.forecast != null &&
  row.forecast === old.forecast
) {

  row.forecast_as_of =
    row.forecast_as_of ??
    old.forecast_as_of ??
    null;

}
  
      // Keep editorial guide association

      row.event_code =
        row.event_code ??
        old.event_code ??
        null;

      // Compare before writing to the database

      const changed = Object.entries(row).some(
        ([key, value]) => {

          if (
            key === "last_synced_at" ||
            key === "last_verified_at"
          ) {

            return false;

          }

          if (
  (key === "provider_updated_at" ||
    key === "event_datetime") &&
  typeof old[key] === "string" &&
  typeof value === "string"
) {
  return (
    old[key].replace(/\+00:00$/, "Z") !==
    value.replace(/\+00:00$/, "Z")
  );
}

return old[key] !== value;

        }
      );

      if (!changed) {

        unchanged++;

        continue;

      }

      pendingRows.push(row);

      updated++;

    } else {

      pendingRows.push(row);

      inserted++;

    }

  }

  // Preview mode: no database changes

  if (dryRun) {

    return {

      success: true,

      mode: "dry-run",

      database_written: false,

      summary: {

        ...prepared.summary,

        to_insert: inserted,

        to_update: updated,

        unchanged,

        stale_skipped: staleSkipped,

      },

      pendingRows,

      skipped: prepared.skipped,

    };

  }

  // Write only changed or new records

  if (pendingRows.length > 0) {

    const { error: writeError } =
      await db
        .from("economic_calendar")
        .upsert(pendingRows, {

          onConflict: "event_key",

        });

    if (writeError) {

      throw new Error(
        `Calendar database write failed: ${writeError.message}`
      );

    }

  }

  return {

    success: true,

    mode: "sync",

    database_written: pendingRows.length > 0,

    summary: {

      ...prepared.summary,

      inserted,

      updated,

      unchanged,

      stale_skipped: staleSkipped,

    },

    skipped: prepared.skipped,

  };

}
