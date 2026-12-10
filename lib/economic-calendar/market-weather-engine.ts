/* =========================================================
   BROKER ALARAB — SHARED MARKET WEATHER ENGINE
========================================================= */

const DEFAULT_TIMEZONE = "America/Toronto";

const DAILY_PRESSURE_SCALE = 85;

const HOURLY_PRESSURE_SCALE = 25;

const MIN_HIGH_IMPACT_DAILY_SCORE = 30;

const IMPACT_WEIGHTS: Record<number, number> = {
  1: 0.5,
  2: 2,
  3: 15,
};

/* =========================================================
   TYPES
========================================================= */

export interface WeatherEvent {
  event_key: string;
  event_code: string | null;
  event_name_ar: string;
  event_name_en: string;
  event_datetime: string | null;
  event_date: string;
  week_start: string;
  currency: string;
  importance: number;
  time_type: string;
  market_symbols?: readonly string[];
}

export type WeatherLevel =
  | "calm"
  | "moderate"
  | "storm"
  | "unknown";

type WeatherOptions = {
  currency?: string;
  symbol?: string;
  timezone?: string;
};

/* =========================================================
   WEATHER CLASSIFICATION
========================================================= */

function classifyWeather(
  score: number
): WeatherLevel {
  if (score >= 70) return "storm";

  if (score >= 30) return "moderate";

  return "calm";
}

function normalizeScore(
  weight: number,
  scale: number
): number {

  return Math.max(
    0,
    Math.min(
      100,
      Math.round(
        100 * (1 - Math.exp(-weight / scale))
      )
    )
  );

}

/* =========================================================
   DATE UTILITIES
========================================================= */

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

function getLocalParts(
  datetime: string,
  formatter: Intl.DateTimeFormat
) {
  const timestamp = Date.parse(datetime);

  if (!Number.isFinite(timestamp)) {
    return null;
  }

  const parts = formatter.formatToParts(
    new Date(timestamp)
  );

  const get = (type: string) =>
    parts.find(
      (part) => part.type === type
    )?.value;

  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    hour: Number(get("hour")),
  };
}

/* =========================================================
   WEIGHTED ECONOMIC PRESSURE
========================================================= */

function calculateWeight(
  events: WeatherEvent[]
): number {
  const groups =
    new Map<string, number[]>();

  for (const event of events) {
    const key = event.event_datetime
      ? `${event.currency}|${Date.parse(event.event_datetime)}`
      : event.event_key;

    const weights = groups.get(key) ?? [];

    weights.push(
      IMPACT_WEIGHTS[event.importance] ?? 0
    );

    groups.set(key, weights);
  }

  let total = 0;

  for (const weights of groups.values()) {
    weights.sort((a, b) => b - a);

    total += weights[0] ?? 0;

    total += weights
      .slice(1)
      .reduce(
        (sum, weight) =>
          sum + weight * 0.35,
        0
      );
  }

  return total;
}

/* =========================================================
   MAIN MARKET WEATHER ENGINE
========================================================= */

export function buildMarketWeather(
  events: WeatherEvent[],
  weekStart: string,
  options: WeatherOptions = {}
) {
  const timezone =
    options.timezone ?? DEFAULT_TIMEZONE;

  const useLocalDates =
    options.timezone !== undefined;

  const weekEnd = addDays(weekStart, 6);

  const formatter =
    new Intl.DateTimeFormat(
      "en-CA",
      {
        timeZone: timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        hourCycle: "h23",
      }
    );

  /* =======================================================
     PREPARE EVENTS
  ======================================================= */

  const selected = events
    .filter((event) => {
      if (
        event.importance < 1 ||
        event.importance > 3
      ) {
        return false;
      }

      if (
        options.currency &&
        event.currency !== options.currency
      ) {
        return false;
      }

      if (
        options.symbol &&
        !event.market_symbols?.includes(
          options.symbol
        )
      ) {
        return false;
      }

      return true;
    })
    .map((event) => {
      const localParts =
        event.time_type === "scheduled" &&
        event.event_datetime
          ? getLocalParts(
              event.event_datetime,
              formatter
            )
          : null;

      const date = useLocalDates
        ? localParts?.date ?? event.event_date
        : event.event_date;

      return {
        event,
        date,
        localParts,
      };
    })
    .filter((item) => {
      if (!useLocalDates) {
        return (
          item.event.week_start === weekStart
        );
      }

      return (
        item.date >= weekStart &&
        item.date <= weekEnd
      );
    });

  /* =======================================================
     BUILD DAILY MARKET WEATHER
  ======================================================= */

  const days = [];

  // Sunday-based week.
  // Display Monday through Friday.

  for (let day = 1; day <= 5; day++) {
    const date = addDays(
      weekStart,
      day
    );

    const dailyItems = selected.filter(
      (item) => item.date === date
    );

    const dailyEvents = dailyItems.map(
      (item) => item.event
    );

    const scheduledItems =
      dailyItems.filter(
        (item) => item.localParts !== null
      );

    const scheduledEvents =
      scheduledItems.map(
        (item) => item.event
      );

    const hasData = scheduledEvents.length > 0;

    /* =====================================================
       HOURLY ECONOMIC PRESSURE
    ===================================================== */

    const hours = Array.from(
      { length: 24 },
      (_, hour) => {
        const hourlyEvents =
          scheduledItems
            .filter(
              (item) =>
                item.localParts?.date === date &&
                item.localParts?.hour === hour
            )
            .map((item) => item.event);

        const score = normalizeScore(
  calculateWeight(hourlyEvents),
  HOURLY_PRESSURE_SCALE
);

        return {
          hour,

          score: hasData
            ? score
            : null,

          level: hasData
            ? classifyWeather(score)
            : "unknown",

          eventCount: hourlyEvents.length,

          highImpactCount:
            hourlyEvents.filter(
              (event) =>
                event.importance === 3
            ).length,

          eventKeys: hourlyEvents.map(
            (event) => event.event_key
          ),
        };
      }
    );

    /* =====================================================
       DAILY SCORE
    ===================================================== */

    const dailyWeight =
  calculateWeight(scheduledEvents);

const hasHighImpact =
  scheduledEvents.some(
    event => event.importance === 3
  );

const baseScore = normalizeScore(
  dailyWeight,
  DAILY_PRESSURE_SCALE
);

const score = Math.max(

  baseScore,

  hasHighImpact
    ? MIN_HIGH_IMPACT_DAILY_SCORE
    : 0

);

    days.push({
      date,

      score: hasData
        ? score
        : null,

      level: hasData
        ? classifyWeather(score)
        : "unknown",

      totalEvents: dailyEvents.length,

      scheduledCount:
        scheduledEvents.length,

      unscheduledCount:
        dailyEvents.length -
        scheduledEvents.length,

      highImpactCount:
        dailyEvents.filter(
          (event) => event.importance === 3
        ).length,

      mediumImpactCount:
        dailyEvents.filter(
          (event) => event.importance === 2
        ).length,

      lowImpactCount:
        dailyEvents.filter(
          (event) => event.importance === 1
        ).length,

      peakHours: hours
        .filter(
          (hour) => hour.eventCount > 0
        )
        .sort(
          (a, b) =>
            (b.score ?? 0) -
            (a.score ?? 0)
        )
        .slice(0, 3)
        .map(
          (hour) => hour.hour
        ),

      majorEvents: dailyEvents
        .filter(
          (event) => event.importance === 3
        )
        .map((event) => ({
          eventKey: event.event_key,

          nameAr: event.event_name_ar,

          nameEn: event.event_name_en,

          currency: event.currency,

          datetime: event.event_datetime,
        })),

      hours,
    });
  }

  /* =======================================================
     FINAL RESPONSE
  ======================================================= */

  return {
    timezone,

    weekStart,

    weekEnd,

    methodology:
      "scheduled-economic-pressure",

    calculationVersion: 3,

    currency:
      options.currency ?? null,

    symbol:
      options.symbol ?? null,

    totalEvents: selected.length,

    days,
  };
}