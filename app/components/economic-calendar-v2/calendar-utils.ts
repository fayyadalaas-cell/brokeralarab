import type {
  CalendarLanguage,
  CalendarPeriod,
  CalendarFiltersState,
  EconomicCalendarEvent,
  MarketCandle,
  ChartTimeframe,
} from "./calendar-types";

/* =========================================================
   BROKER ALARAB
   ECONOMIC CALENDAR V2 — UTILITIES
========================================================= */

export const DEFAULT_TIMEZONE = "America/Toronto";

const DAY_MS = 86_400_000;

/* =========================================================
   DEFAULT FILTERS
========================================================= */

export const DEFAULT_FILTERS: CalendarFiltersState = {
  country: "all",
  currency: "all",
  importance: "all",
  asset: "all",
  search: "",
};

/* =========================================================
   TIMEZONE VALIDATION
========================================================= */

export function isValidTimezone(
  timezone: string
): boolean {

  try {

    new Intl.DateTimeFormat("en", {
      timeZone: timezone,
    });

    return true;

  } catch {

    return false;

  }

}

export function getVisitorTimezone(): string {

  try {

    const timezone =
      Intl.DateTimeFormat()
        .resolvedOptions().timeZone;

    return timezone &&
      isValidTimezone(timezone)

      ? timezone

      : DEFAULT_TIMEZONE;

  } catch {

    return DEFAULT_TIMEZONE;

  }

}

/* =========================================================
   DATE KEY
========================================================= */

export function dateKey(
  timestamp: string | number,
  timezone: string
): string {

  const parts = new Intl.DateTimeFormat(
    "en-GB",
    {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }
  ).formatToParts(new Date(timestamp));

  const get = (type: string) =>
    parts.find(
      part => part.type === type
    )?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;

}

/* =========================================================
   DATE ARITHMETIC
========================================================= */

export function addDays(
  date: string,
  days: number
): string {

  return new Date(
    Date.parse(`${date}T00:00:00Z`) +
      days * DAY_MS
  )
    .toISOString()
    .slice(0, 10);

}

export function startOfWeek(
  date: string
): string {

  return addDays(
    date,
    -new Date(
      `${date}T12:00:00Z`
    ).getUTCDay()
  );

}

export function getWeekDays(
  weekStart: string,
  weekdaysOnly = false
): string[] {

  return Array.from(

    {
      length: weekdaysOnly ? 5 : 7,
    },

    (_, index) =>
      addDays(
        weekStart,
        weekdaysOnly ? index + 1 : index
      )

  );

}

/* =========================================================
   CALENDAR PERIOD
========================================================= */

export function getCalendarPeriod(
  period: CalendarPeriod,
  timezone: string,
  now: number,
  selectedDay?: string
) {

  const today = dateKey(
    now,
    timezone
  );

  const currentWeek =
    startOfWeek(today);

  let weekStart = currentWeek;

  let activeDay: string | null = null;

  switch (period) {

    case "last_week":

      weekStart = addDays(currentWeek, -7);
      break;

    case "next_week":

      weekStart = addDays(currentWeek, 7);
      break;

    case "yesterday":

      activeDay = addDays(today, -1);
      break;

    case "today":

      activeDay = today;
      break;

    case "tomorrow":

      activeDay = addDays(today, 1);
      break;

    case "day":

      activeDay = selectedDay || today;
      break;

  }

  if (activeDay) {

    weekStart = startOfWeek(activeDay);

  }

  return {

    today,

    yesterday: addDays(today, -1),

    tomorrow: addDays(today, 1),

    weekStart,

    weekEnd: addDays(weekStart, 6),

    activeDay,

    days: getWeekDays(weekStart),

    tradingDays: getWeekDays(
      weekStart,
      true
    ),

  };

}

/* =========================================================
   TIME FORMATTING
========================================================= */

export function formatTime(
  timestamp: string | number,
  timezone: string
): string {

  return new Intl.DateTimeFormat(
    "en-GB",
    {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }
  ).format(new Date(timestamp));

}

export function formatDate(
  date: string,
  language: CalendarLanguage,
  short = false
): string {

  return new Intl.DateTimeFormat(

    language === "ar"
      ? "ar-SA-u-ca-gregory-nu-latn"
      : "en-GB",

    {

      timeZone: "UTC",

      weekday: short
        ? undefined
        : "long",

      day: "numeric",

      month: short
        ? "short"
        : "long",

      year: short
        ? undefined
        : "numeric",

    }

  ).format(
    new Date(`${date}T12:00:00Z`)
  );

}

export function formatWeekday(
  date: string,
  language: CalendarLanguage,
  short = false
): string {

  return new Intl.DateTimeFormat(

    language === "ar"
      ? "ar-SA-u-ca-gregory-nu-latn"
      : "en-GB",

    {

      timeZone: "UTC",

      weekday: short
        ? "short"
        : "long",

    }

  ).format(
    new Date(`${date}T12:00:00Z`)
  );

}

export function formatWeekRange(
  weekStart: string,
  weekEnd: string,
  language: CalendarLanguage
): string {

  const months = language === "ar"
    ? [
        "يناير",
        "فبراير",
        "مارس",
        "أبريل",
        "مايو",
        "يونيو",
        "يوليو",
        "أغسطس",
        "سبتمبر",
        "أكتوبر",
        "نوفمبر",
        "ديسمبر",
      ]
    : [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];

  const [startYear, startMonth, startDay] =
    weekStart.split("-").map(Number);

  const [endYear, endMonth, endDay] =
    weekEnd.split("-").map(Number);

  const startMonthName =
    months[startMonth - 1];

  const endMonthName =
    months[endMonth - 1];

  if (startYear === endYear) {

    if (startMonth === endMonth) {

      return `${startDay} – ${endDay} ${endMonthName} ${endYear}`;

    }

    return `${startDay} ${startMonthName} – ${endDay} ${endMonthName} ${endYear}`;

  }

  return `${startDay} ${startMonthName} ${startYear} – ${endDay} ${endMonthName} ${endYear}`;

}

/* =========================================================
   UTC OFFSET
========================================================= */

export function getTimezoneOffset(
  timestamp: number,
  timezone: string
): string {

  const offset =
    new Intl.DateTimeFormat(
      "en-US",
      {
        timeZone: timezone,
        timeZoneName: "shortOffset",
      }
    )
      .formatToParts(
        new Date(timestamp)
      )
      .find(
        part => part.type === "timeZoneName"
      )?.value || "GMT";

  return offset.replace(
    "GMT",
    "UTC"
  );

}

/* =========================================================
   EVENT LOCAL DATE AND TIME
========================================================= */

export function getEventDate(
  event: EconomicCalendarEvent,
  timezone: string
): string {

  return event.time_type === "scheduled" &&
    event.event_datetime

    ? dateKey(
        event.event_datetime,
        timezone
      )

    : event.event_date;

}

export function getEventHour(
  event: EconomicCalendarEvent,
  timezone: string
): number | null {

  if (
    event.time_type !== "scheduled" ||
    !event.event_datetime
  ) {

    return null;

  }

  const parts =
    new Intl.DateTimeFormat(
      "en-GB",
      {
        timeZone: timezone,
        hour: "2-digit",
        hourCycle: "h23",
      }
    ).formatToParts(
      new Date(event.event_datetime)
    );

  const hour = Number(
    parts.find(
      part => part.type === "hour"
    )?.value
  );

  return Number.isInteger(hour) &&
    hour >= 0 &&
    hour <= 23

    ? hour

    : null;

}

export function getEventTimeLabel(
  event: EconomicCalendarEvent,
  timezone: string,
  language: CalendarLanguage
): string {

  if (event.time_type === "all_day") {

    return language === "ar"
      ? "طوال اليوم"
      : "All day";

  }

  if (event.time_type === "tentative") {

    return language === "ar"
      ? "غير محدد"
      : "Tentative";

  }

  return event.event_datetime

    ? formatTime(
        event.event_datetime,
        timezone
      )

    : "—";

}

/* =========================================================
   ECONOMIC VALUE FORMATTING
========================================================= */

export function formatCalendarValue(
  value: string | null | undefined
): string {

  if (
    value == null ||
    value.trim() === ""
  ) {

    return "—";

  }

  const raw = value.trim();

  const auctionRate = raw.match(
    /high\s+(?:rate|yield)\s*:?\s*([+-]?\d+(?:\.\d+)?%?)/i
  );

  if (auctionRate) {

    return auctionRate[1];

  }

  const discountMargin = raw.match(
    /high\s+discount\s+margin\s*:?\s*([+-]?\d+(?:\.\d+)?%?)/i
  );

  if (discountMargin) {

    return discountMargin[1];

  }

  return raw;

}

/* =========================================================
   PARSE ECONOMIC VALUES
========================================================= */

export function parseEconomicValue(
  value: string | null | undefined
) {

  if (
    value == null ||
    value.trim() === ""
  ) {

    return null;

  }

  const clean =
    formatCalendarValue(value)
      .trim()
      .replace(/,/g, "")
      .replace(/−/g, "-")
      .toUpperCase();

  const match = clean.match(
    /^([+-]?\d*\.?\d+)\s*([KMBT%]?)$/
  );

  if (!match) {

    return null;

  }

  const number = Number(match[1]);

  if (!Number.isFinite(number)) {

    return null;

  }

  const unit = match[2];

  const multipliers: Record<string, number> = {

    K: 1_000,

    M: 1_000_000,

    B: 1_000_000_000,

    T: 1_000_000_000_000,

  };

  return {

    value:
      number * (multipliers[unit] ?? 1),

    isPercentage: unit === "%",

  };

}

/* =========================================================
   ECONOMIC VALUE COMPARISON
========================================================= */

export function getValueColor(
  value: string | null,
  reference: string | null
): string {

  const current =
    parseEconomicValue(value);

  const previous =
    parseEconomicValue(reference);

  if (

    !current ||

    !previous ||

    current.isPercentage !==
      previous.isPercentage

  ) {

    return "text-slate-500";

  }

  if (current.value > previous.value) {

    return "text-emerald-600";

  }

  if (current.value < previous.value) {

    return "text-rose-600";

  }

  return "text-slate-600";

}

/* =========================================================
   PRICE CHANGE FORMATTING
========================================================= */

export function formatPercentage(
  value: number | null | undefined,
  decimals = 2
): string {

  if (
    value == null ||
    !Number.isFinite(value)
  ) {

    return "—";

  }

  const rounded = Number(
    value.toFixed(decimals)
  );

  return `${rounded > 0 ? "+" : ""}${rounded.toFixed(decimals)}%`;

}

export function formatRatio(
  value: number | null | undefined
): string {

  if (
    value == null ||
    !Number.isFinite(value)
  ) {

    return "—";

  }

  return `${value.toFixed(2)}×`;

}

export function getPriceChangeColor(
  value: number | null | undefined
): string {

  if (
    value == null ||
    !Number.isFinite(value) ||
    Math.abs(value) < 0.005
  ) {

    return "text-slate-500";

  }

  return value > 0
    ? "text-emerald-600"
    : "text-rose-600";

}

/* =========================================================
   COUNTRY NAME
========================================================= */

export function getCountryName(
  code: string,
  language: CalendarLanguage
): string {

  if (code === "EU") {

    return language === "ar"
      ? "منطقة اليورو"
      : "Eurozone";

  }

  try {

    return new Intl.DisplayNames(
      [language],
      {
        type: "region",
      }
    ).of(code) || code;

  } catch {

    return code;

  }

}

/* =========================================================
   FILTER WEEKLY EVENTS
========================================================= */

export function getWeeklyEvents(
  events: EconomicCalendarEvent[],
  weekStart: string,
  weekEnd: string,
  timezone: string
): EconomicCalendarEvent[] {

  return events.filter(event => {

    const date =
      getEventDate(
        event,
        timezone
      );

    return date >= weekStart &&
      date <= weekEnd;

  });

}

/* =========================================================
   APPLY CALENDAR FILTERS
========================================================= */

export function filterCalendarEvents(
  events: EconomicCalendarEvent[],
  filters: CalendarFiltersState,
  timezone: string,
  activeDay: string | null = null,
  activeHour: number | null = null
): EconomicCalendarEvent[] {

  const query =
    filters.search.trim().toLowerCase();

  return events.filter(event => {

    if (
      activeDay &&
      getEventDate(
        event,
        timezone
      ) !== activeDay
    ) {

      return false;

    }

    if (
      activeHour !== null &&
      getEventHour(
        event,
        timezone
      ) !== activeHour
    ) {

      return false;

    }

    if (
      filters.country !== "all" &&
      event.country_code !== filters.country
    ) {

      return false;

    }

    if (
      filters.currency !== "all" &&
      event.currency !== filters.currency
    ) {

      return false;

    }

    if (
      filters.importance !== "all" &&
      event.importance !== Number(
        filters.importance
      )
    ) {

      return false;

    }

    if (
      filters.asset !== "all" &&
      !(event.market_symbols ?? [])
        .includes(filters.asset)
    ) {

      return false;

    }

    if (query) {

      const text = [

        event.event_name_ar,

        event.event_name_en,

        event.currency,

        event.country_code,

        getCountryName(
          event.country_code,
          "ar"
        ),

        getCountryName(
          event.country_code,
          "en"
        ),

        event.event_code ?? "",

      ]
        .join(" ")
        .toLowerCase();

      if (!text.includes(query)) {

        return false;

      }

    }

    return true;

  });

}

/* =========================================================
   GROUP EVENTS BY LOCAL DATE
========================================================= */

export function groupEventsByDate(
  events: EconomicCalendarEvent[],
  timezone: string
) {

  const groups = new Map<
    string,
    EconomicCalendarEvent[]
  >();

  for (const event of events) {

    const date = getEventDate(
      event,
      timezone
    );

    const items =
      groups.get(date) ?? [];

    items.push(event);

    groups.set(date, items);

  }

  return Array.from(
    groups.entries()
  )

    .sort(
      ([a], [b]) => a.localeCompare(b)
    )

    .map(([date, items]) => [

      date,

      items.sort((a, b) => {

        const first =
          a.event_datetime
            ? Date.parse(a.event_datetime)
            : 0;

        const second =
          b.event_datetime
            ? Date.parse(b.event_datetime)
            : 0;

        return first - second ||

          a.sort_order - b.sort_order ||

          a.id - b.id;

      }),

    ] as const);

}

/* =========================================================
   NEXT ECONOMIC EVENT
========================================================= */

export function getNextEvent(
  events: EconomicCalendarEvent[],
  now: number,
  highImpactOnly = false
): EconomicCalendarEvent | null {

  return events

    .filter(event =>

      event.time_type === "scheduled" &&

      event.event_datetime &&

      Date.parse(
        event.event_datetime
      ) > now &&

      (
        !highImpactOnly ||
        event.importance === 3
      )

    )

    .sort(
      (a, b) =>

        Date.parse(a.event_datetime!) -

        Date.parse(b.event_datetime!)

    )[0] ?? null;

}

/* =========================================================
   CHART CANDLE AGGREGATION

   M1 → M5 / M15

   No additional provider requests.
   Incomplete buckets are excluded.
========================================================= */

export function aggregateCandles(
  candles: MarketCandle[],
  timeframe: ChartTimeframe
): MarketCandle[] {

  const minutes =
    timeframe === "M15"
      ? 15
      : timeframe === "M5"
        ? 5
        : 1;

  const interval = minutes * 60;

  const sorted = [...candles].sort(
    (a, b) => a.time - b.time
  );

  if (timeframe === "M1") {

    return sorted;

  }

  const buckets = new Map<
    number,
    MarketCandle[]
  >();

  for (const candle of sorted) {

    const bucketTime =

      Math.floor(
        candle.time / interval
      ) * interval;

    const items =
      buckets.get(bucketTime) ?? [];

    items.push(candle);

    buckets.set(bucketTime, items);

  }

  const aggregated: MarketCandle[] = [];

  for (const [time, items] of buckets) {

    if (items.length !== minutes) {

      continue;

    }

    const complete = items.every(
      (item, index) =>
        item.time === time + index * 60
    );

    if (!complete) {

      continue;

    }

    aggregated.push({

      time,

      open: items[0].open,

      high: Math.max(
        ...items.map(item => item.high)
      ),

      low: Math.min(
        ...items.map(item => item.low)
      ),

      close:
        items[items.length - 1].close,

      volume: items.every(
        item => item.volume !== null
      )

        ? items.reduce(
            (sum, item) =>
              sum + (item.volume ?? 0),
            0
          )

        : null,

    });

  }

  return aggregated.sort(
    (a, b) => a.time - b.time
  );

}