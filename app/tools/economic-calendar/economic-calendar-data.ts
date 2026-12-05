
import "server-only";

import { supabase } from "../../../lib/supabase";

import type {
  EconomicCalendarEvent,
  EconomicEventGuide,
} from "./economic-calendar-types";

/* =========================================================
   BROKER ALARAB — ECONOMIC CALENDAR DATA
========================================================= */

type CalendarRow = Omit<EconomicCalendarEvent, "guide">;

const CALENDAR_TIMEZONE = "America/Toronto";

/* =========================================================
   DATE UTILITIES
========================================================= */

function getCalendarDate(): string {

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: CALENDAR_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find(
    (part) => part.type === "year"
  )?.value;

  const month = parts.find(
    (part) => part.type === "month"
  )?.value;

  const day = parts.find(
    (part) => part.type === "day"
  )?.value;

  return `${year}-${month}-${day}`;

}

function addDays(
  date: string,
  days: number
): string {

  const value = new Date(
    `${date}T00:00:00Z`
  );

  value.setUTCDate(
    value.getUTCDate() + days
  );

  return value.toISOString().slice(0, 10);

}

/* =========================================================
   CALCULATE CALENDAR WEEKS
========================================================= */

export function getCalendarWeeks() {

  const today = getCalendarDate();

  const currentDate = new Date(
    `${today}T00:00:00Z`
  );

  const dayOfWeek = currentDate.getUTCDay();

  const thisWeek = addDays(
    today,
    -dayOfWeek
  );

  const lastWeek = addDays(
    thisWeek,
    -7
  );

  const nextWeek = addDays(
    thisWeek,
    7
  );

  return {

    today,

    yesterday: addDays(today, -1),

    tomorrow: addDays(today, 1),

    lastWeek,

    thisWeek,

    nextWeek,

    lastWeekEnd: addDays(lastWeek, 6),

    thisWeekEnd: addDays(thisWeek, 6),

    nextWeekEnd: addDays(nextWeek, 6),

  };

}

/* =========================================================
   FETCH THREE WEEKS OF ECONOMIC EVENTS
========================================================= */

export async function getEconomicCalendarEvents():
  Promise<EconomicCalendarEvent[]> {

  const weeks = getCalendarWeeks();

  const { data: events, error: eventsError } =
    await supabase
      .from("economic_calendar")
      .select(`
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
        forecast_source_url,
        forecast_source_name,
        forecast_as_of,
        data_provider,
        provider_event_id,
        provider_series_code,
        provider_measure_key,
        provider_updated_at,
        last_verified_at,
        last_synced_at,
        data_stale,
        week_start,
        sort_order,
        created_at,
        updated_at
      `)
      .in("week_start", [
        weeks.lastWeek,
        weeks.thisWeek,
        weeks.nextWeek,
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
      });

  if (eventsError) {

    console.error(
      "[Economic Calendar] Events fetch error:",
      eventsError.message
    );

    throw new Error(
      "Unable to load economic events."
    );

  }

  if (!events?.length) {

    return [];

  }

  /* =======================================================
     FETCH LINKED EVENT GUIDES
  ======================================================= */

  const eventCodes = Array.from(
    new Set(
      events
        .map((event) => event.event_code)
        .filter(
          (code): code is string => Boolean(code)
        )
    )
  );

  const guidesMap =
    new Map<string, EconomicEventGuide>();

  if (eventCodes.length > 0) {

    const { data: guides, error: guidesError } =
      await supabase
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
        .in("event_code", eventCodes);

    if (guidesError) {

      console.error(
        "[Economic Calendar] Guides fetch error:",
        guidesError.message
      );

    } else {

      for (const guide of guides ?? []) {

        guidesMap.set(
          guide.event_code,
          guide as EconomicEventGuide
        );

      }

    }

  }

  /* =======================================================
     MERGE EVENTS AND GUIDES
  ======================================================= */

  return (events as CalendarRow[]).map(
    (event) => ({

      ...event,

      guide: event.event_code
        ? guidesMap.get(event.event_code) ?? null
        : null,

    })
  );

}

/* =========================================================
   WEEKLY CALENDAR INFORMATION
========================================================= */

export function getEconomicCalendarInfo(
  events: EconomicCalendarEvent[]
) {

  const weeks = getCalendarWeeks();

  const currentWeekEvents = events.filter(
    (event) =>
      event.week_start === weeks.thisWeek
  );

  const currencies = Array.from(
    new Set(
      currentWeekEvents.map(
        (event) => event.currency
      )
    )
  );

  const countries = Array.from(
    new Set(
      currentWeekEvents.map(
        (event) => event.country_code
      )
    )
  );

  const highImpactEvents =
    currentWeekEvents.filter(
      (event) => event.importance === 3
    );

  const timestamps = currentWeekEvents
    .map((event) =>
      Date.parse(
        event.updated_at ||
        event.created_at
      )
    )
    .filter(Number.isFinite);

  const lastUpdated =
    timestamps.length > 0
      ? new Date(
          Math.max(...timestamps)
        ).toISOString()
      : null;

  return {

    weekStart: weeks.thisWeek,

    weekEnd: weeks.thisWeekEnd,

    lastUpdated,

    totalEvents: currentWeekEvents.length,

    totalCurrencies: currencies.length,

    totalCountries: countries.length,

    highImpactCount: highImpactEvents.length,

    currencies,

    countries,

    totalAvailableEvents: events.length,

    lastWeekCount: events.filter(
      (event) =>
        event.week_start === weeks.lastWeek
    ).length,

    currentWeekCount: currentWeekEvents.length,

    nextWeekCount: events.filter(
      (event) =>
        event.week_start === weeks.nextWeek
    ).length,

    actualCount: currentWeekEvents.filter(
      (event) => event.actual !== null
    ).length,

    weeks,

  };

}
