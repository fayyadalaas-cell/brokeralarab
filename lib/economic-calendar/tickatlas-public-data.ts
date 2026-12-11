import "server-only";

import {
  buildMarketWeather,
} from "./tickatlas-market-weather";

import { unstable_cache } from "next/cache";

import {
  getCalendarDatabase,
} from "./database";

import {
  getCalendarWeeks,
} from "@/app/tools/economic-calendar/economic-calendar-data";

import {
  getEventMarketSymbols,
} from "./tickatlas-market-mapping";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const PAGE_SIZE = 500;

const MAX_PAGES = 10;

const CACHE_SECONDS = 30;

// ==========================================
// PUBLIC EVENT FIELDS
// ==========================================

const EVENT_FIELDS = `
  id,
  event_key,
  event_code,
  event_name_ar,
  event_name_en,
  country_code,
  currency,
  event_date,
  event_datetime,
  time_type,
  importance,
  actual,
  forecast,
  previous,
  unit,
  actual_status,
  reference_period,
  source_url,
  source_name,
  week_start,
  sort_order,
  created_at,
  updated_at
`;

// ==========================================
// LOAD ECONOMIC EVENT GUIDES
// ==========================================

const loadPublicGuides = unstable_cache(

  async () => {

    const database = getCalendarDatabase();

    const { data, error } = await database

      .from("economic_event_guides")

      .select(`
        event_code,
        title_ar,
        title_en,
        description_ar,
        description_en,
        impact_ar,
        impact_en,
        affected_assets
      `)

      .order("event_code")

      .limit(500);

    if (error) {

      throw new Error(
        `Economic guides lookup failed: ${error.message}`
      );

    }

    return data ?? [];

  },

  ["economic-calendar-v2-guides"],

  {
    revalidate: 3600,
    tags: ["economic-calendar-v2-guides"],
  }

);

// ==========================================
// LOAD CALENDAR EVENTS
// ==========================================

async function loadPublicCalendarEvents(

  lastWeek: string,

  thisWeek: string,

  nextWeek: string

) {

  const database = getCalendarDatabase();

  const allEvents = [];

  let finished = false;

  for (

    let page = 0;

    page < MAX_PAGES;

    page++

  ) {

    const offset = page * PAGE_SIZE;

    const { data, error } = await database

      .from("economic_calendar_staging")

      .select(EVENT_FIELDS)

      .eq("data_provider", PROVIDER)

      .eq("data_stale", false)

      .gte("importance", 1)

      .in("week_start", [

        lastWeek,

        thisWeek,

        nextWeek,

      ])

      .order("event_date", {
        ascending: true,
      })

      .order("event_datetime", {
        ascending: true,
        nullsFirst: true,
      })

      .order("sort_order", {
        ascending: true,
      })

      .order("id", {
        ascending: true,
      })

      .range(
        offset,
        offset + PAGE_SIZE - 1
      );

    if (error) {

      throw new Error(
        `Calendar data lookup failed: ${error.message}`
      );

    }

    const rows = data ?? [];

    allEvents.push(...rows);

    if (rows.length < PAGE_SIZE) {

      finished = true;

      break;

    }

  }

  if (!finished) {

    throw new Error(
      "Economic calendar pagination limit reached"
    );

  }

  // ========================================
  // ATTACH EVENT GUIDES
  // ========================================

  const guides = await loadPublicGuides();

  const guidesMap = new Map(

    guides.map(guide => [

      guide.event_code,

      guide,

    ])

  );

  return allEvents.map(event => ({

    ...event,

    guide: event.event_code

      ? guidesMap.get(event.event_code) ?? null

      : null,

    market_symbols: getEventMarketSymbols({

      event_code: event.event_code,

      currency: event.currency,

      importance: event.importance,

    }),

  }));

}

// ==========================================
// CACHE SHARED CALENDAR DATA
// ==========================================

const getCachedCalendarEvents = unstable_cache(

  loadPublicCalendarEvents,

  ["economic-calendar-v2-events"],

  {

    revalidate: CACHE_SECONDS,

    tags: ["economic-calendar-v2-events"],

  }

);

// ==========================================
// PUBLIC CALENDAR DATA
// ==========================================

export async function getTickAtlasPublicCalendar() {

  const weeks = getCalendarWeeks();

  const events = await getCachedCalendarEvents(

    weeks.lastWeek,

    weeks.thisWeek,

    weeks.nextWeek

  );

  const currentWeekEvents = events.filter(

    event => event.week_start === weeks.thisWeek

  );

  const currencies = Array.from(

    new Set(

      currentWeekEvents.map(
        event => event.currency
      )

    )

  ).sort();

  const countries = Array.from(

    new Set(

      currentWeekEvents.map(
        event => event.country_code
      )

    )

  ).sort();

  const timestamps = currentWeekEvents

    .map(event =>

      Date.parse(

        event.updated_at ||

        event.created_at

      )

    )

    .filter(Number.isFinite);

  const highImpactCount =

    currentWeekEvents.filter(

      event => event.importance === 3

    ).length;

  const mediumImpactCount =

    currentWeekEvents.filter(

      event => event.importance === 2

    ).length;

  const lowImpactCount =

    currentWeekEvents.filter(

      event => event.importance === 1

    ).length;

  return {

    events,

    count: events.length,

    info: {

      timezone: "America/Toronto",

      weekStart: weeks.thisWeek,

      weekEnd: weeks.thisWeekEnd,

      lastUpdated: timestamps.length > 0

        ? new Date(
            Math.max(...timestamps)
          ).toISOString()

        : null,

      totalEvents:
        currentWeekEvents.length,

      totalAvailableEvents:
        events.length,

      totalCurrencies:
        currencies.length,

      totalCountries:
        countries.length,

      highImpactCount,

      mediumImpactCount,

      lowImpactCount,

      currencies,

      countries,

      actualCount: currentWeekEvents.filter(

        event =>
          event.actual !== null &&
          event.actual_status === "released"

      ).length,

      lastWeekCount: events.filter(

        event =>
          event.week_start === weeks.lastWeek

      ).length,

      currentWeekCount:
        currentWeekEvents.length,

      nextWeekCount: events.filter(

        event =>
          event.week_start === weeks.nextWeek

      ).length,

      weeks,

    },

  };

}

// ==========================================
// SHARED PUBLIC CALENDAR RESPONSE
// SERVER RENDERING + PUBLIC API
// ==========================================

export async function getTickAtlasPublicCalendarResponse() {

  const calendar =
    await getTickAtlasPublicCalendar();

  const marketWeather = {

    lastWeek: buildMarketWeather(
      calendar.events,
      calendar.info.weeks.lastWeek
    ),

    currentWeek: buildMarketWeather(
      calendar.events,
      calendar.info.weeks.thisWeek
    ),

    nextWeek: buildMarketWeather(
      calendar.events,
      calendar.info.weeks.nextWeek
    ),

  };

  return {

    success: true as const,

    version: 2 as const,

    events: calendar.events,

    count: calendar.count,

    info: calendar.info,

    marketWeather,

  };

}