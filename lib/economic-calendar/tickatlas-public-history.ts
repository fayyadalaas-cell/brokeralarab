import "server-only";

import { unstable_cache } from "next/cache";

import {
  getCalendarDatabase,
} from "./database";

import {
  getEventMarketSymbols,
} from "./tickatlas-market-mapping";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const MAX_RELEASES = 12;

const MINIMUM_SAMPLE_SIZE = 3;

// ==========================================
// STATISTICAL UTILITIES
// ==========================================

function average(
  values: number[]
): number | null {

  if (values.length === 0) {
    return null;
  }

  return values.reduce(
    (sum, value) => sum + value,
    0
  ) / values.length;

}

function validNumbers(
  values: unknown[]
): number[] {

  return values.filter(
    (value): value is number =>
      typeof value === "number" &&
      Number.isFinite(value)
  );

}

// ==========================================
// LOAD HISTORICAL RELEASES
// ==========================================

async function loadHistoricalReleases(
  eventKey: string,
  symbol: string
) {

  const database = getCalendarDatabase();

  // Identify the exact economic indicator.

  const { data: event, error: eventError } =
    await database
      .from("economic_calendar_staging")
      .select(`
        event_key,
        event_code,
        event_name_ar,
        event_name_en,
        event_datetime,
        currency,
        importance,
        country_code,
        provider_series_code,
        provider_measure_key
      `)
      .eq("data_provider", PROVIDER)
      .eq("event_key", eventKey)
      .eq("data_stale", false)
      .eq("importance", 3)
      .eq("time_type", "scheduled")
      .maybeSingle();

  if (eventError) {
    throw new Error(eventError.message);
  }

  if (
    !event ||
    !event.provider_series_code ||
    !event.event_datetime
  ) {
    return null;
  }

  const supportedSymbols =
    getEventMarketSymbols(event);

  if (!supportedSymbols.some(
    item => item === symbol
  )) {
    return null;
  }

  const cutoff = new Date(
    Math.min(
      Date.parse(event.event_datetime),
      Date.now()
    )
  ).toISOString();

  // ========================================
  // FIND PREVIOUS RELEASES OF SAME INDICATOR
  // ========================================

  const {
    data: releases,
    error: releaseError,
  } = await database

    .from("economic_event_archive")

    .select(`
      event_key,
      event_datetime,
      reference_period,
      actual_value,
      forecast_value,
      previous_value,
      actual_numeric,
      forecast_numeric,
      surprise_value,
      surprise_percent,
      unit
    `)

    .eq("data_provider", PROVIDER)

    .eq(
      "provider_series_id",
      event.provider_series_code
    )

    .eq(
      "measure_key",
      event.provider_measure_key
    )

    .eq("currency", event.currency)

    .eq("snapshot_type", "initial_release")

    .lt("event_datetime", cutoff)

    .neq("event_key", eventKey)

    .order("event_datetime", {
      ascending: false,
    })

    .order("event_key")

    .limit(MAX_RELEASES);

  if (releaseError) {
    throw new Error(releaseError.message);
  }

  const historicalReleases = releases ?? [];

  // ========================================
  // LOAD STORED MARKET REACTIONS
  // ========================================

  const reactionsMap = new Map<
    string,
    Record<string, any>
  >();

  if (historicalReleases.length > 0) {

    const { data, error } = await database

      .from("economic_event_market_reactions")

      .select(`
        event_key,
        event_datetime,
        baseline_price,
        change_1m_pct,
        change_5m_pct,
        change_15m_pct,
        change_30m_pct,
        change_60m_pct,
        change_120m_pct,
        max_up_pct,
        max_down_pct,
        volatility_before,
        volatility_after,
        volatility_ratio,
        coverage_percent,
        analysis_status,
        calculation_version
      `)

      .eq("data_provider", PROVIDER)

      .eq("symbol", symbol)

      .in(
        "event_key",
        historicalReleases.map(
          release => release.event_key
        )
      )

      .in("analysis_status", [
        "partial",
        "completed",
      ]);

    if (error) {
      throw new Error(error.message);
    }

    for (const row of data ?? []) {

      reactionsMap.set(
        row.event_key,
        row
      );

    }

  }

  // ========================================
  // MERGE ECONOMIC AND PRICE HISTORY
  // ========================================

  const history = historicalReleases.map(
    release => {

      const stored =
        reactionsMap.get(release.event_key);

      const reaction =

        stored &&

        Date.parse(stored.event_datetime) ===
          Date.parse(release.event_datetime)

          ? stored

          : null;

      return {

        ...release,

        reaction,

      };

    }
  );

  // Use completed analyses only
  // for aggregate statistics.

  const completed = history.filter(
    item =>
      item.reaction?.analysis_status === "completed"
  );

  const changes60m = validNumbers(

    completed.map(
      item => item.reaction?.change_60m_pct
    )

  );

  const volatilityRatios = validNumbers(

    completed.map(
      item => item.reaction?.volatility_ratio
    )

  );

  const enoughSamples =

    changes60m.length >= MINIMUM_SAMPLE_SIZE;

  const enoughVolatilitySamples =

    volatilityRatios.length >= MINIMUM_SAMPLE_SIZE;

  // ========================================
  // PUBLIC RESPONSE
  // ========================================

  return {

    event: {

      event_key: event.event_key,

      event_code: event.event_code,

      event_name_ar: event.event_name_ar,

      event_name_en: event.event_name_en,

      event_datetime: event.event_datetime,

      currency: event.currency,

      country_code: event.country_code,

    },

    symbol,

    supportedSymbols,

    status:

      history.length === 0

        ? "collecting"

        : enoughSamples

          ? "available"

          : "insufficient_history",

    history,

    statistics: {

      releaseCount: history.length,

      completedReactionCount: completed.length,

      minimumSampleSize: MINIMUM_SAMPLE_SIZE,

      sampleSize60m: changes60m.length,

      volatilitySampleSize:
        volatilityRatios.length,

      averageChange60m:

        enoughSamples

          ? average(changes60m)

          : null,

      averageAbsoluteChange60m:

        enoughSamples

          ? average(
              changes60m.map(Math.abs)
            )

          : null,

      positiveReleaseCount:

        enoughSamples

          ? changes60m.filter(
              value => value > 0
            ).length

          : null,

      negativeReleaseCount:

        enoughSamples

          ? changes60m.filter(
              value => value < 0
            ).length

          : null,

      averageVolatilityRatio:

        enoughVolatilitySamples

          ? average(volatilityRatios)

          : null,

    },

  };

}

// ==========================================
// SHARED SERVER CACHE
// ==========================================

const getCachedHistory = unstable_cache(

  loadHistoricalReleases,

  ["economic-calendar-v2-history"],

  {

    revalidate: 300,

    tags: [
      "economic-calendar-v2-history",
    ],

  }

);

// ==========================================
// PUBLIC ENTRY POINT
// ==========================================

export async function getTickAtlasPublicHistory(
  eventKey: string,
  symbol: string
) {

  return getCachedHistory(
    eventKey,
    symbol
  );

}