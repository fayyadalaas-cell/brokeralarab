import "server-only";

import type {
  TickAtlasEvent,
} from "./tickatlas-provider";

import {
  resolveTickAtlasMapping,
  type TickAtlasRegistry,
} from "./tickatlas-registry";

// ==========================================
// CONFIGURATION
// ==========================================

const CALENDAR_TIMEZONE = "America/Toronto";

const MATCH_TOLERANCE_MS = 2 * 60 * 1000;

// ==========================================
// NORMALIZED EVENT
// ==========================================

export interface NormalizedTickAtlasEvent {

  event_key: string;

  event_code: string | null;

  event_name_ar: string;
  event_name_en: string;

  country_code: string;
  currency: string;

  event_date: string;
  event_datetime: string;

  time_type: "scheduled";

  importance: number;

  forecast: string | null;
  previous: string | null;
  actual: string | null;

  reference_period: string | null;

  week_start: string;

  data_provider: "tickatlas";

  provider_event_id: string;
  provider_series_code: string;
  provider_measure_key: string;

  primary_event_id: string;
  secondary_event_id: string | null;

  forecast_origin:
    | "primary"
    | "secondary"
    | null;

  previous_origin:
    | "primary"
    | "secondary"
    | null;

  actual_status:
    | "released"
    | "pending"
    | "unavailable"
    | "not_applicable";

}

// ==========================================
// NORMALIZATION RESULT
// ==========================================

export interface TickAtlasConflict {

  reason: string;

  events: TickAtlasEvent[];

}

export interface TickAtlasNormalizationResult {

  events: NormalizedTickAtlasEvent[];

  unmapped: TickAtlasEvent[];

  unmatchedSecondary: TickAtlasEvent[];

  conflicts: TickAtlasConflict[];

  stats: {

    received: number;

    primary: number;

    secondary: number;

    normalized: number;

    merged: number;

    unmapped: number;

    unmatchedSecondary: number;

    conflicts: number;

  };

}

// ==========================================
// VERIFIED SECONDARY ALIASES
// ==========================================

const SECONDARY_ALIASES: Record<
  string,
  string
> = {

  "CAD:overnight rate":
    "71881499a7c1c8af",

  "CHF:snb policy rate":
    "d8aa325bc4b75d55",

  "GBP:official bank rate":
    "e7287c2033da976d",

  "NZD:official cash rate":
    "52161ea2a91ba52c",

  "AUD:cash rate":
    "ceed97dcfcf2c08a",

  "JPY:boj policy rate":
    "aa2d2ae627b45ef6",

};

// ==========================================
// SERIES REQUIRING SCHEDULE REVIEW
// ==========================================

const SINGLE_RELEASE_SERIES = new Set([

  // Swiss interest rate decision

  "d8aa325bc4b75d55",

  // Swiss monetary policy assessment

  "552c8e70f46cea20",

]);

// ==========================================
// VALUE HELPERS
// ==========================================

function cleanValue(
  value: string | null | undefined
): string | null {

  if (value == null) {
    return null;
  }

  const result = String(value).trim();

  if (
    result === "" ||
    result === "-" ||
    result === "—" ||
    result.toLowerCase() === "n/a" ||
    result.toLowerCase() === "null"
  ) {
    return null;
  }

  return result;

}

function normalizeName(
  value: string
): string {

  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

}

// ==========================================
// DATE HELPERS
// ==========================================

function getTorontoDate(
  timestamp: string
): string {

  const date = new Date(timestamp);

  if (
    Number.isNaN(date.getTime())
  ) {
    throw new Error(
      "Invalid TickAtlas event timestamp"
    );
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
    p => p.type === "year"
  )?.value;

  const month = parts.find(
    p => p.type === "month"
  )?.value;

  const day = parts.find(
    p => p.type === "day"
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
    value.getUTCDate() -
    value.getUTCDay()
  );

  return value
    .toISOString()
    .slice(0, 10);

}

function getTimeDifference(
  first: string,
  second: string
): number {

  return Math.abs(
    Date.parse(first) -
    Date.parse(second)
  );

}

// ==========================================
// SECONDARY SOURCE MATCHING
// ==========================================

function getSecondarySeriesId(
  event: TickAtlasEvent
): string | null {

  const key = [

    event.currency,

    normalizeName(event.event),

  ].join(":");

  // Do not merge ambiguous Japanese
  // policy rate values.

  if (key === "JPY:boj policy rate") {

    const rateValues = [

      cleanValue(event.forecast),

      cleanValue(event.previous),

    ];

    if (
      rateValues.some(
        value =>
          value !== null &&
          !/^[+-]?\d+(?:\.\d+)?\s*%$/.test(value)
      )
    ) {

      return null;

    }

  }

  return SECONDARY_ALIASES[key] ?? null;

}

// ==========================================
// MAIN NORMALIZER
// ==========================================

export function normalizeTickAtlasEvents(
  rawEvents: TickAtlasEvent[],
  registry: TickAtlasRegistry,
  now: Date = new Date()
): TickAtlasNormalizationResult {

  const primaryEvents = rawEvents.filter(
    event => event.source === "primary"
  );

  const secondaryEvents = rawEvents.filter(
    event => event.source === "secondary"
  );

  const normalized:
    NormalizedTickAtlasEvent[] = [];

  const unmapped:
    TickAtlasEvent[] = [];

  const conflicts:
    TickAtlasConflict[] = [];

  const usedSecondary =
    new Set<string>();

  const blockedPrimary =
    new Set<string>();

  let merged = 0;

  // ========================================
  // DETECT CONFLICTING PRIMARY SCHEDULES
  // ========================================

  const scheduleGroups = new Map<
    string,
    TickAtlasEvent[]
  >();

  for (const event of primaryEvents) {

    if (
      !event.series_id ||
      !SINGLE_RELEASE_SERIES.has(
        event.series_id
      )
    ) {
      continue;
    }

    const date = new Date(
      event.datetime
    ).toISOString().slice(0, 10);

    const key = [

      event.currency,

      event.series_id,

      date,

    ].join(":");

    const group =
      scheduleGroups.get(key) ?? [];

    group.push(event);

    scheduleGroups.set(key, group);

  }

  for (const group of scheduleGroups.values()) {

    if (group.length < 2) {
      continue;
    }

    conflicts.push({

      reason:
        "Multiple primary records for a single scheduled release",

      events: group,

    });

    for (const event of group) {

      blockedPrimary.add(event.id);

    }

  }

  // ========================================
  // INDEX PRIMARY EVENTS BY SERIES
  // ========================================

  const primaryBySeries = new Map<
    string,
    TickAtlasEvent[]
  >();

  for (const event of primaryEvents) {

    if (!event.series_id) {
      continue;
    }

    const group =
      primaryBySeries.get(
        event.series_id
      ) ?? [];

    group.push(event);

    primaryBySeries.set(
      event.series_id,
      group
    );

  }

  // ========================================
  // NORMALIZE PRIMARY EVENTS
  // ========================================

  for (const primary of primaryEvents) {

    if (blockedPrimary.has(primary.id)) {
      continue;
    }

    const mapping = resolveTickAtlasMapping(
  registry,
  primary.series_id,
  primary.currency
);

    if (!mapping || !primary.series_id) {

      unmapped.push(primary);

      continue;

    }

    const timestamp = new Date(
      primary.datetime
    ).toISOString();

    const eventDate =
      getTorontoDate(timestamp);

    const isNarrativeEvent = [

      "statement",
      "conference",
      "projections",
      "speech",

    ].includes(mapping.measure);

    const isFuture =
      Date.parse(timestamp) > now.getTime();

    let forecast =
      cleanValue(primary.forecast);

    let previous =
      cleanValue(primary.previous);

    const actual =

      isFuture || isNarrativeEvent

        ? null

        : cleanValue(primary.actual);

    let forecastOrigin:
      "primary" | "secondary" | null =

      forecast !== null

        ? "primary"

        : null;

    let previousOrigin:
      "primary" | "secondary" | null =

      previous !== null

        ? "primary"

        : null;

    let secondaryEventId:
      string | null = null;

    // ======================================
    // FIND VERIFIED SECONDARY MATCHES
    // ======================================

    const candidates =
      secondaryEvents.filter(secondary => {

        if (
          usedSecondary.has(secondary.id)
        ) {
          return false;
        }

        if (
          secondary.currency !==
          primary.currency
        ) {
          return false;
        }

        const targetSeries =
          getSecondarySeriesId(secondary);

        if (
          targetSeries !== primary.series_id
        ) {
          return false;
        }

        return getTimeDifference(

          primary.datetime,

          secondary.datetime

        ) <= MATCH_TOLERANCE_MS;

      });

    if (candidates.length > 1) {

      conflicts.push({

        reason:
          "Multiple secondary matches",

        events: [

          primary,

          ...candidates,

        ],

      });

    }

    if (candidates.length === 1) {

      const secondary = candidates[0];

      const possiblePrimaryMatches = (

        primaryBySeries.get(
          primary.series_id
        ) ?? []

      ).filter(event =>

        event.currency ===
          secondary.currency &&

        getTimeDifference(

          event.datetime,

          secondary.datetime

        ) <= MATCH_TOLERANCE_MS

      );

      if (
        possiblePrimaryMatches.length === 1
      ) {

        const secondaryForecast =
          cleanValue(secondary.forecast);

        const secondaryPrevious =
          cleanValue(secondary.previous);

        const previousDisagreement =

          previous !== null &&

          secondaryPrevious !== null &&

          previous !== secondaryPrevious;

                if (previousDisagreement) {

          conflicts.push({

            reason:
              "Primary and secondary previous values disagree",

            events: [
              primary,
              secondary,
            ],

          });

        }

        const isBoeRate =
          primary.series_id === "e7287c2033da976d";

        // Verified correction for this specific release only.
        const verifiedPreviousCorrection =
          isBoeRate &&
          previousDisagreement &&
          primary.id === "44200477797f987e" &&
          secondary.id === "7d63dee97d761475" &&
          secondaryPrevious === "4.00%";

        if (!previousDisagreement || isBoeRate) {

          let appliedSecondaryValue = false;

          if (
            forecast === null &&
            secondaryForecast !== null
          ) {
            forecast = secondaryForecast;
            forecastOrigin = "secondary";
            appliedSecondaryValue = true;
          }

          if (
            secondaryPrevious !== null &&
            (
              previous === null ||
              verifiedPreviousCorrection
            )
          ) {
            previous = secondaryPrevious;
            previousOrigin = "secondary";
            appliedSecondaryValue = true;
          }

          if (
            !previousDisagreement ||
            appliedSecondaryValue
          ) {
            secondaryEventId = secondary.id;
            usedSecondary.add(secondary.id);
            merged++;
          }

        }

      } else {

        conflicts.push({

          reason:
            "Secondary event matches multiple primary records",

          events: [

            secondary,

            ...possiblePrimaryMatches,

          ],

        });

      }

    }

    // ======================================
    // ACTUAL STATUS
    // ======================================

    let actualStatus:
      NormalizedTickAtlasEvent["actual_status"];

    if (isNarrativeEvent) {

      actualStatus = "not_applicable";

    } else if (actual !== null) {

      actualStatus = "released";

    } else if (isFuture) {

      actualStatus = "pending";

    } else {

      actualStatus = "unavailable";

    }

    // ======================================
    // BUILD NORMALIZED EVENT
    // ======================================

    normalized.push({

      event_key:
        `ta:${primary.id}`,

      event_code:
        mapping.guide,

      event_name_ar:
        mapping.ar,

      event_name_en:
        mapping.en,

      country_code:
        mapping.country,

      currency:
        mapping.currency,

      event_date:
        eventDate,

      event_datetime:
        timestamp,

      time_type:
        "scheduled",

      importance:
        mapping.importance,

      forecast,

      previous,

      actual,

      reference_period:
        null,

      week_start:
        getWeekStart(eventDate),

      data_provider:
        "tickatlas",

      provider_event_id:
        primary.id,

      provider_series_code:
        primary.series_id,

      provider_measure_key:
        mapping.measure,

      primary_event_id:
        primary.id,

      secondary_event_id:
        secondaryEventId,

      forecast_origin:
        forecastOrigin,

      previous_origin:
        previousOrigin,

      actual_status:
        actualStatus,

    });

  }

  // ========================================
  // UNMATCHED SECONDARY EVENTS
  // ========================================

  const unmatchedSecondary =
    secondaryEvents.filter(event =>

      !usedSecondary.has(event.id)

    );

  // ========================================
  // SORT CHRONOLOGICALLY
  // ========================================

  normalized.sort((first, second) =>

    Date.parse(first.event_datetime) -
    Date.parse(second.event_datetime)

  );

  // ========================================
  // RETURN RESULTS
  // ========================================

  return {

    events: normalized,

    unmapped,

    unmatchedSecondary,

    conflicts,

    stats: {

      received:
        rawEvents.length,

      primary:
        primaryEvents.length,

      secondary:
        secondaryEvents.length,

      normalized:
        normalized.length,

      merged,

      unmapped:
        unmapped.length,

      unmatchedSecondary:
        unmatchedSecondary.length,

      conflicts:
        conflicts.length,

    },

  };

}