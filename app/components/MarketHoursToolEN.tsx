"use client";

import { useEffect, useMemo, useState } from "react";

/* =========================================================
   BROKER ALARAB — GLOBAL MARKET HOURS ENGINE
   ENGLISH VERSION
========================================================= */

type MarketMode = "forex" | "stocks";

type Session = {
  open: number;
  close: number;
};

type Market = {
  id: string;
  name: string;
  shortName: string;
  flag: string;
  timezone: string;
  color: string;
  sessions: Session[];
};

type Interval = {
  start: number;
  end: number;
};

type MarketState = {
  market: Market;
  isOpen: boolean;
  nextChange: number | null;
  nextChangeType: "open" | "close";
  intervals: Interval[];
};

type CalendarDate = {
  year: number;
  month: number;
  day: number;
};

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/* =========================================================
   FOREX SESSIONS — LOCAL FINANCIAL CENTRE HOURS
========================================================= */

const forexMarkets: Market[] = [
  {
    id: "sydney",
    name: "Sydney Session",
    shortName: "Australian Trading Session",
    flag: "🇦🇺",
    timezone: "Australia/Sydney",
    color: "#0891b2",
    sessions: [{ open: 8 * 60, close: 17 * 60 }],
  },
  {
    id: "tokyo",
    name: "Tokyo Session",
    shortName: "Asian Trading Session",
    flag: "🇯🇵",
    timezone: "Asia/Tokyo",
    color: "#d97706",
    sessions: [{ open: 9 * 60, close: 18 * 60 }],
  },
  {
    id: "london",
    name: "London Session",
    shortName: "European Trading Session",
    flag: "🇬🇧",
    timezone: "Europe/London",
    color: "#2563eb",
    sessions: [{ open: 8 * 60, close: 17 * 60 }],
  },
  {
    id: "new-york",
    name: "New York Session",
    shortName: "North American Trading Session",
    flag: "🇺🇸",
    timezone: "America/New_York",
    color: "#6366f1",
    sessions: [{ open: 8 * 60, close: 17 * 60 }],
  },
];

/* =========================================================
   STOCK EXCHANGES — REGULAR TRADING HOURS
========================================================= */

const stockMarkets: Market[] = [
  {
    id: "us",
    name: "US Stock Market",
    shortName: "NYSE / Nasdaq",
    flag: "🇺🇸",
    timezone: "America/New_York",
    color: "#2563eb",
    sessions: [{ open: 9 * 60 + 30, close: 16 * 60 }],
  },
  {
    id: "lse",
    name: "London Stock Exchange",
    shortName: "London Stock Exchange — LSE",
    flag: "🇬🇧",
    timezone: "Europe/London",
    color: "#0891b2",
    sessions: [{ open: 8 * 60, close: 16 * 60 + 30 }],
  },
  {
    id: "jpx",
    name: "Tokyo Stock Exchange",
    shortName: "Japan Exchange Group — JPX",
    flag: "🇯🇵",
    timezone: "Asia/Tokyo",
    color: "#d97706",
    sessions: [
      { open: 9 * 60, close: 11 * 60 + 30 },
      { open: 12 * 60 + 30, close: 15 * 60 + 30 },
    ],
  },
  {
    id: "asx",
    name: "Sydney Stock Exchange",
    shortName: "Australian Securities Exchange",
    flag: "🇦🇺",
    timezone: "Australia/Sydney",
    color: "#6366f1",
    sessions: [{ open: 10 * 60, close: 16 * 60 }],
  },
];

/* =========================================================
   INTERNATIONAL COUNTRY TIMEZONE DIRECTORY
========================================================= */

const countries = [
  {
    name: "United States",
    city: "New York",
    flag: "🇺🇸",
    timezone: "America/New_York",
  },
  {
    name: "United Kingdom",
    city: "London",
    flag: "🇬🇧",
    timezone: "Europe/London",
  },
  {
    name: "Canada",
    city: "Toronto",
    flag: "🇨🇦",
    timezone: "America/Toronto",
  },
  {
    name: "Australia",
    city: "Sydney",
    flag: "🇦🇺",
    timezone: "Australia/Sydney",
  },
  {
    name: "Germany",
    city: "Berlin",
    flag: "🇩🇪",
    timezone: "Europe/Berlin",
  },
  {
    name: "France",
    city: "Paris",
    flag: "🇫🇷",
    timezone: "Europe/Paris",
  },
  {
    name: "Switzerland",
    city: "Zurich",
    flag: "🇨🇭",
    timezone: "Europe/Zurich",
  },
  {
    name: "Japan",
    city: "Tokyo",
    flag: "🇯🇵",
    timezone: "Asia/Tokyo",
  },
  {
    name: "Singapore",
    city: "Singapore",
    flag: "🇸🇬",
    timezone: "Asia/Singapore",
  },
  {
    name: "Malaysia",
    city: "Kuala Lumpur",
    flag: "🇲🇾",
    timezone: "Asia/Kuala_Lumpur",
  },
  {
    name: "Hong Kong",
    city: "Hong Kong",
    flag: "🇭🇰",
    timezone: "Asia/Hong_Kong",
  },
  {
    name: "India",
    city: "Mumbai",
    flag: "🇮🇳",
    timezone: "Asia/Kolkata",
  },
  {
    name: "New Zealand",
    city: "Auckland",
    flag: "🇳🇿",
    timezone: "Pacific/Auckland",
  },
  {
    name: "South Africa",
    city: "Johannesburg",
    flag: "🇿🇦",
    timezone: "Africa/Johannesburg",
  },
  {
    name: "Thailand",
    city: "Bangkok",
    flag: "🇹🇭",
    timezone: "Asia/Bangkok",
  },
  {
    name: "Philippines",
    city: "Manila",
    flag: "🇵🇭",
    timezone: "Asia/Manila",
  },
];

/* =========================================================
   ADDITIONAL INTERNATIONAL TIMEZONES
========================================================= */

const internationalZones = [
  {
    name: "Coordinated Universal Time — UTC",
    timezone: "UTC",
  },
  {
    name: "United States — Chicago",
    timezone: "America/Chicago",
  },
  {
    name: "United States — Denver",
    timezone: "America/Denver",
  },
  {
    name: "United States — Los Angeles",
    timezone: "America/Los_Angeles",
  },
  {
    name: "Canada — Vancouver",
    timezone: "America/Vancouver",
  },
  {
    name: "Australia — Perth",
    timezone: "Australia/Perth",
  },
  {
    name: "Indonesia — Jakarta",
    timezone: "Asia/Jakarta",
  },
  {
    name: "Vietnam — Ho Chi Minh City",
    timezone: "Asia/Ho_Chi_Minh",
  },
  {
    name: "South Korea — Seoul",
    timezone: "Asia/Seoul",
  },
  {
    name: "Brazil — São Paulo",
    timezone: "America/Sao_Paulo",
  },
  {
    name: "Nigeria — Lagos",
    timezone: "Africa/Lagos",
  },
  {
    name: "United Arab Emirates — Dubai",
    timezone: "Asia/Dubai",
  },
];

/* =========================================================
   DATE / TIME FORMATTER CACHE
========================================================= */

const formatterCache = new Map<
  string,
  Intl.DateTimeFormat
>();

function getPartsFormatter(timezone: string) {
  const key = `parts:${timezone}`;

  let formatter = formatterCache.get(key);

  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });

    formatterCache.set(key, formatter);
  }

  return formatter;
}

function getZonedParts(
  timestamp: number,
  timezone: string
) {
  const parts = getPartsFormatter(timezone)
    .formatToParts(new Date(timestamp));

  const value = (type: string) =>
    Number(
      parts.find((part) => part.type === type)
        ?.value ?? 0
    );

  return {
    year: value("year"),
    month: value("month"),
    day: value("day"),
    hour: value("hour"),
    minute: value("minute"),
    second: value("second"),
  };
}

/* =========================================================
   TIMEZONE CONVERSION ENGINE
========================================================= */

function getCalendarDate(
  timestamp: number,
  timezone: string
): CalendarDate {
  const parts = getZonedParts(timestamp, timezone);

  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
  };
}

function addCalendarDays(
  date: CalendarDate,
  days: number
): CalendarDate {
  const value = new Date(
    Date.UTC(
      date.year,
      date.month - 1,
      date.day + days
    )
  );

  return {
    year: value.getUTCFullYear(),
    month: value.getUTCMonth() + 1,
    day: value.getUTCDate(),
  };
}

function calendarWeekday(date: CalendarDate) {
  return new Date(
    Date.UTC(
      date.year,
      date.month - 1,
      date.day
    )
  ).getUTCDay();
}

function zonedToTimestamp(
  date: CalendarDate,
  minutes: number,
  timezone: string
): number {
  const requested = Date.UTC(
    date.year,
    date.month - 1,
    date.day,
    0,
    minutes,
    0
  );

  let result = requested;

  for (let i = 0; i < 5; i++) {
    const parts = getZonedParts(result, timezone);

    const represented = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second
    );

    const difference = requested - represented;

    if (difference === 0) {
      return result;
    }

    result += difference;
  }

  return result;
}

/* =========================================================
   WEEKLY FOREX SCHEDULE

   Standard reference:
   Sunday 17:00 New York
   Friday 17:00 New York
========================================================= */

function getForexWeeks(
  timestamp: number
): Interval[] {
  const timezone = "America/New_York";

  const today = getCalendarDate(
    timestamp,
    timezone
  );

  const sunday = addCalendarDays(
    today,
    -calendarWeekday(today)
  );

  return [-1, 0, 1, 2].map((offset) => {
    const startDate = addCalendarDays(
      sunday,
      offset * 7
    );

    const endDate = addCalendarDays(
      startDate,
      5
    );

    return {
      start: zonedToTimestamp(
        startDate,
        17 * 60,
        timezone
      ),
      end: zonedToTimestamp(
        endDate,
        17 * 60,
        timezone
      ),
    };
  });
}

/* =========================================================
   INTERVAL UTILITIES
========================================================= */

function intersectIntervals(
  first: Interval[],
  second: Interval[]
): Interval[] {
  return first
    .flatMap((a) =>
      second.flatMap((b) => {
        const start = Math.max(a.start, b.start);
        const end = Math.min(a.end, b.end);

        return end > start
          ? [{ start, end }]
          : [];
      })
    )
    .sort((a, b) => a.start - b.start);
}

function buildMarketIntervals(
  market: Market,
  timestamp: number,
  mode: MarketMode,
  forexWeeks: Interval[]
): Interval[] {
  const today = getCalendarDate(
    timestamp,
    market.timezone
  );

  const intervals: Interval[] = [];

  for (let offset = -2; offset <= 8; offset++) {
    const date = addCalendarDays(today, offset);

    const weekday = calendarWeekday(date);

    if (weekday === 0 || weekday === 6) {
      continue;
    }

    for (const session of market.sessions) {
      const start = zonedToTimestamp(
        date,
        session.open,
        market.timezone
      );

      const end = zonedToTimestamp(
        date,
        session.close,
        market.timezone
      );

      intervals.push({ start, end });
    }
  }

  return mode === "forex"
    ? intersectIntervals(intervals, forexWeeks)
    : intervals.sort(
        (a, b) => a.start - b.start
      );
}

function getIntervalState(
  intervals: Interval[],
  timestamp: number
) {
  const current = intervals.find(
    (item) =>
      timestamp >= item.start &&
      timestamp < item.end
  );

  if (current) {
    return {
      isOpen: true,
      nextChange: current.end,
      nextChangeType: "close" as const,
    };
  }

  const next = intervals.find(
    (item) => item.start > timestamp
  );

  return {
    isOpen: false,
    nextChange: next?.start ?? null,
    nextChangeType: "open" as const,
  };
}

/* =========================================================
   DISPLAY FORMATTERS
========================================================= */

function formatTime(
  timestamp: number,
  timezone: string,
  seconds = false
) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    ...(seconds
      ? { second: "2-digit" as const }
      : {}),
    hourCycle: "h23",
  }).format(new Date(timestamp));
}

function formatDay(
  timestamp: number,
  timezone: string
) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    weekday: "long",
  }).format(new Date(timestamp));
}

function formatDate(
  timestamp: number,
  timezone: string
) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(timestamp));
}

function getUTCOffset(
  timestamp: number,
  timezone: string
) {
  const parts = new Intl.DateTimeFormat(
    "en-US",
    {
      timeZone: timezone,
      timeZoneName: "shortOffset",
    }
  ).formatToParts(new Date(timestamp));

  return (
    parts.find(
      (part) => part.type === "timeZoneName"
    )?.value ?? "GMT"
  ).replace("GMT", "UTC");
}

function formatCountdown(
  target: number | null,
  timestamp: number
) {
  if (target === null) return "—";

  const total = Math.max(
    0,
    Math.ceil((target - timestamp) / 1000)
  );

  const days = Math.floor(total / 86400);

  const hours = Math.floor(
    (total % 86400) / 3600
  );

  const minutes = Math.floor(
    (total % 3600) / 60
  );

  const seconds = total % 60;

  const clock = [hours, minutes, seconds]
    .map((value) =>
      String(value).padStart(2, "0")
    )
    .join(":");

  return days > 0
    ? `${days}d ${clock}`
    : clock;
}

function formatEvent(
  timestamp: number | null,
  timezone: string
) {
  if (timestamp === null) return "—";

  return `${formatDay(
    timestamp,
    timezone
  )} · ${formatTime(
    timestamp,
    timezone
  )}`;
}

function getVisitorTimezone() {
  try {
    return (
      Intl.DateTimeFormat()
        .resolvedOptions()
        .timeZone || "UTC"
    );
  } catch {
    return "UTC";
  }
}

/* =========================================================
   COUNTRY FLAG — SVG IMAGE
========================================================= */

function CountryFlag({
  flag,
  className = "",
}: {
  flag: string;
  className?: string;
}) {
  const code = Array.from(flag)
    .map((character) =>
      String.fromCharCode(
        (character.codePointAt(0) ?? 0) -
          0x1f1e6 +
          65
      )
    )
    .join("")
    .toLowerCase();

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[5px] border border-slate-200 bg-white shadow-sm ${className}`}
    >
      <img
        src={`https://flagcdn.com/${code}.svg`}
        alt=""
        aria-hidden="true"
        width={40}
        height={28}
        className="h-full w-full object-cover"
        draggable={false}
      />
    </span>
  );
}

/* =========================================================
   SHARED STATUS COMPONENT
========================================================= */

function Status({
  active,
  activeLabel = "Open now",
  inactiveLabel = "Closed",
}: {
  active: boolean;
  activeLabel?: string;
  inactiveLabel?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-black ${
        active
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-slate-100 text-slate-500"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          active
            ? "bg-emerald-500"
            : "bg-slate-400"
        }`}
      />

      {active
        ? activeLabel
        : inactiveLabel}
    </span>
  );
}

/* =========================================================
   MARKET / SESSION CARD
========================================================= */

function MarketCard({
  item,
  now,
  timezone,
  mode,
}: {
  item: MarketState;
  now: number;
  timezone: string;
  mode: MarketMode;
}) {
  return (
    <article
      className={`relative min-w-0 overflow-hidden rounded-[20px] border p-4 sm:p-5 ${
        item.isOpen
          ? "border-emerald-200 bg-[#f6fcf8]"
          : "border-slate-200 bg-white"
      }`}
    >
      <div
        className="absolute inset-x-0 top-0 h-[4px]"
        style={{
          backgroundColor: item.market.color,
        }}
      />

      {/* FLAG AND MARKET STATUS */}

      <div className="flex flex-wrap items-center justify-between gap-2">

        <div className="flex h-[48px] w-[62px] shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">

          <CountryFlag
            flag={item.market.flag}
            className="h-[28px] w-[42px]"
          />

        </div>

        <Status
          active={item.isOpen}
          activeLabel={
            mode === "forex"
              ? "Active session"
              : "Open now"
          }
          inactiveLabel={
            mode === "forex"
              ? "Inactive"
              : "Closed"
          }
        />

      </div>

      {/* MARKET NAME */}

      <h3 className="mt-3 text-[17px] font-black text-[#102747]">

        {item.market.name}

      </h3>

      <p className="mt-1 text-[10px] font-semibold leading-5 text-slate-500">

        {item.market.shortName}

      </p>

      {/* NEXT OPEN OR CLOSE */}

      <div className="mt-4 rounded-xl border border-slate-200/80 bg-white/90 p-3">

        <div className="text-[10px] font-bold text-slate-500">

          {item.nextChangeType === "close"
            ? "Next closing time"
            : "Next opening time"}

        </div>

        <div className="mt-1 text-[13px] font-black leading-6 text-brand-600">

          {formatEvent(
            item.nextChange,
            timezone
          )}

        </div>

      </div>

      {/* COUNTDOWN */}

      <div className="mt-4 flex items-center justify-between gap-2">

        <span className="text-[10px] font-bold text-slate-500">

          Time remaining

        </span>

        <span
          dir="ltr"
          className="text-[15px] font-black tabular-nums text-[#102747]"
        >

          {formatCountdown(
            item.nextChange,
            now
          )}

        </span>

      </div>

      {/* LOCAL MARKET CLOCK */}

      <div className="mt-3 border-t border-slate-200/70 pt-3">

        <div className="text-[10px] font-semibold text-slate-400">

          Local market time

        </div>

        <div
          dir="ltr"
          className="mt-1 text-left text-[14px] font-black tabular-nums text-slate-700"
        >

          {formatTime(
            now,
            item.market.timezone
          )}

          {" "}

          <span className="text-[9px] text-slate-400">

            {getUTCOffset(
              now,
              item.market.timezone
            )}

          </span>

        </div>

      </div>

    </article>
  );
}

/* =========================================================
   DAILY MARKET TIMELINE
========================================================= */

function MarketTimeline({
  states,
  timezone,
  now,
  mode,
}: {
  states: MarketState[];
  timezone: string;
  now: number;
  mode: MarketMode;
}) {
  const today = getCalendarDate(
    now,
    timezone
  );

  const dayStart = zonedToTimestamp(
    today,
    0,
    timezone
  );

  const dayEnd = zonedToTimestamp(
    addCalendarDays(today, 1),
    0,
    timezone
  );

  const duration = dayEnd - dayStart;

  const currentPosition = Math.min(
    100,
    Math.max(
      0,
      ((now - dayStart) / duration) * 100
    )
  );

  const dayInterval = [
    { start: dayStart, end: dayEnd },
  ];

  const rows = states.map((item) => ({
    ...item,
    segments: intersectIntervals(
      item.intervals,
      dayInterval
    ),
  }));

  const london = rows.find(
    (item) => item.market.id === "london"
  );

  const newYork = rows.find(
    (item) => item.market.id === "new-york"
  );

  const overlap =
    mode === "forex" && london && newYork
      ? intersectIntervals(
          london.segments,
          newYork.segments
        )
      : [];

  const hourTicks = Array.from(
    { length: 5 },
    (_, index) => {
      const timestamp =
        dayStart + (duration * index) / 4;

      return index === 4
        ? "24:00"
        : formatTime(timestamp, timezone);
    }
  );

  return (
    <section className="border-t border-slate-200 px-4 py-5 sm:px-6 sm:py-7">

      {/* TIMELINE HEADER */}

      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">

        <div>

          <h2 className="text-[20px] font-black text-[#102747] sm:text-[25px]">

            Daily Trading Hours Timeline

          </h2>

          <p className="mt-1 text-[11px] font-semibold leading-6 text-slate-500">

            {formatDate(now, timezone)}
            {" — "}
            Times shown in your selected time zone

          </p>

        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2">

          <div className="text-[9px] font-bold text-slate-500">

            Current time

          </div>

          <div
            dir="ltr"
            className="text-[15px] font-black tabular-nums text-brand-600"
          >

            {formatTime(
              now,
              timezone,
              true
            )}

          </div>

        </div>

      </div>

      {/* TIMELINE HOURS */}

      <div className="grid grid-cols-1 gap-3 md:grid-cols-[145px_minmax(0,1fr)]">

        <div className="hidden md:block" />

        <div
          dir="ltr"
          className="flex justify-between text-[9px] font-bold tabular-nums text-slate-500 sm:text-[11px]"
        >

          {hourTicks.map((hour, index) => (

            <span key={index}>

              {hour}

            </span>

          ))}

        </div>

      </div>

      {/* TIMELINE ROWS */}

      <div className="mt-3 space-y-4">

        {rows.map((item) => (

          <div
            key={item.market.id}
            className="grid min-w-0 items-center gap-2 md:grid-cols-[145px_minmax(0,1fr)] md:gap-3"
          >

            {/* SESSION LABEL */}

            <div className="flex min-w-0 items-center gap-2">

              <CountryFlag
                flag={item.market.flag}
                className="h-[19px] w-[28px]"
              />

              <span className="text-[12px] font-black leading-5 text-[#102747]">

                {item.market.name}

              </span>

              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  item.isOpen
                    ? "bg-emerald-500"
                    : "bg-slate-300"
                }`}
              />

            </div>

            {/* TIMELINE TRACK */}

            <div
              dir="ltr"
              className="relative h-[34px] overflow-hidden rounded-[10px] border border-slate-200 bg-[#f1f5f9] sm:h-[42px]"
            >

              <div className="absolute inset-0 grid grid-cols-4">

                {[0, 1, 2, 3].map((index) => (

                  <div
                    key={index}
                    className="border-r border-slate-200 last:border-r-0"
                  />

                ))}

              </div>

              {/* LONDON / NEW YORK OVERLAP */}

              {overlap.map((period, index) => (

                <div
                  key={`overlap-${index}`}
                  className="absolute inset-y-0 bg-emerald-200/50"
                  style={{
                    left: `${
                      ((period.start - dayStart) /
                        duration) * 100
                    }%`,
                    width: `${
                      ((period.end - period.start) /
                        duration) * 100
                    }%`,
                  }}
                />

              ))}

              {/* SCHEDULED TRADING PERIODS */}

              {item.segments.map((segment, index) => (

                <div
                  key={index}
                  title={`${formatTime(
                    segment.start,
                    timezone
                  )} – ${
                    segment.end === dayEnd
                      ? "24:00"
                      : formatTime(
                          segment.end,
                          timezone
                        )
                  }`}
                  className="absolute top-1/2 flex h-[18px] -translate-y-1/2 items-center justify-center overflow-hidden rounded-full sm:h-[23px]"
                  style={{
                    left: `${
                      ((segment.start - dayStart) /
                        duration) * 100
                    }%`,
                    width: `${
                      ((segment.end - segment.start) /
                        duration) * 100
                    }%`,
                    backgroundColor:
                      item.market.color,
                  }}
                >

                  <span className="hidden whitespace-nowrap px-1 text-[9px] font-bold text-white lg:block">

                    {formatTime(
                      segment.start,
                      timezone
                    )}

                    {" – "}

                    {segment.end === dayEnd
                      ? "24:00"
                      : formatTime(
                          segment.end,
                          timezone
                        )}

                  </span>

                </div>

              ))}

              {/* CURRENT TIME MARKER */}

              <div
                className="absolute inset-y-0 z-20 w-[2px] bg-rose-500"
                style={{
                  left: `${currentPosition}%`,
                }}
              />

            </div>

            {/* DAILY HOURS BELOW EACH TRACK */}

            <div className="text-[10px] font-semibold leading-5 text-slate-500 md:col-start-2">

              {item.segments.length
                ? item.segments
                    .map(
                      (period) =>
                        `${formatTime(
                          period.start,
                          timezone
                        )} – ${
                          period.end === dayEnd
                            ? "24:00"
                            : formatTime(
                                period.end,
                                timezone
                              )
                        }`
                    )
                    .join(" / ")
                : "No trading session scheduled today"}

            </div>

          </div>

        ))}

      </div>

      {/* TIMELINE LEGEND */}

      <div className="mt-5 flex flex-wrap items-center gap-4 text-[10px] font-semibold text-slate-500">

        <span className="flex items-center gap-2">

          <span className="h-3 w-6 rounded-full bg-brand-500" />

          Scheduled trading period

        </span>

        <span className="flex items-center gap-2">

          <span className="h-4 w-[2px] bg-rose-500" />

          Current time

        </span>

        {mode === "forex" && (

          <span className="flex items-center gap-2">

            <span className="h-3 w-6 rounded bg-emerald-200" />

            London–New York overlap

          </span>

        )}

      </div>

      {/* SESSION OVERLAP SUMMARY */}

      {mode === "forex" && (

        <div className="mt-5 rounded-[15px] border border-emerald-100 bg-[#f0f9f4] p-4">

          <div className="text-[13px] font-black text-emerald-800">

            Today's London–New York Session Overlap

          </div>

          <div className="mt-2 text-[13px] font-bold leading-7 text-emerald-700">

            {overlap.length
              ? overlap
                  .map(
                    (period) =>
                      `${formatTime(
                        period.start,
                        timezone
                      )} – ${
                        period.end === dayEnd
                          ? "24:00"
                          : formatTime(
                              period.end,
                              timezone
                            )
                      }`
                  )
                  .join(" / ")
              : "No session overlap scheduled today"}

          </div>

          <p className="mt-1 text-[11px] leading-6 text-slate-600">

            Liquidity and volatility may increase
            during overlapping sessions, but higher
            market activity does not guarantee
            more profitable trading opportunities.

          </p>

        </div>

      )}

      {/* DAYLIGHT SAVING TIME NOTICE */}

      {duration !== DAY && (

        <p className="mt-3 text-[11px] leading-6 text-slate-500">

          This day differs from 24 hours because
          of a daylight saving time transition
          in the selected time zone. The timeline
          reflects the actual duration of the day.

        </p>

      )}

    </section>
  );
}

/* =========================================================
   FOREX WEEKLY HOURS BY COUNTRY — RESPONSIVE COMPACT
========================================================= */

function CountryHours({
  now,
  weeks,
  timezone,
  onSelectTimezone,
}: {
  now: number;
  weeks: Interval[];
  timezone: string;
  onSelectTimezone: (timezone: string) => void;
}) {
  const [showAllCountries, setShowAllCountries] =
    useState(false);

  const week = weeks.find(
    (item) => item.end > now
  );

  if (!week) return null;

  return (
    <section className="mt-5 overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_12px_36px_rgba(15,23,42,0.045)]">

      {/* SECTION HEADER */}

      <div className="border-b border-slate-200 bg-[#f5f8fc] px-3 py-4 sm:px-6 sm:py-5">

        <h2 className="text-[18px] font-black leading-7 text-[#102747] sm:text-[27px]">

          Forex Market Opening and Closing Times by Country

        </h2>

        {/* MOBILE DESCRIPTION */}

        <p className="mt-1.5 text-[11px] font-medium leading-6 text-slate-500 sm:hidden">

          Select your country to view trading hours
          in your local time zone.

        </p>

        {/* DESKTOP DESCRIPTION */}

        <p className="mt-2 hidden text-[12px] font-medium leading-7 text-slate-500 sm:block">

          Explore the current or upcoming forex
          trading week in different international
          markets, with automatic adjustments for
          local time zones and daylight saving time.
          Select a country below to change the
          time zone used throughout the tool.

        </p>

      </div>

      {/* ===============================================
          MOBILE — COMPACT COUNTRY LIST
      ================================================ */}

      <div className="p-2.5 sm:hidden">

        {/* COLUMN HEADINGS */}

        <div className="mb-2 grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-1.5 px-2 text-[10px] font-bold">

          <span className="text-left text-slate-500">

            Country

          </span>

          <span className="text-center text-emerald-700">

            Opens

          </span>

          <span className="text-center text-slate-500">

            Closes

          </span>

        </div>

        <div className="space-y-1.5">

          {(showAllCountries
            ? countries
            : countries.slice(0, 5)
          ).map((country) => (

            <button
              key={country.timezone}
              type="button"
              aria-pressed={
                timezone === country.timezone
              }
              onClick={() =>
                onSelectTimezone(country.timezone)
              }
              className={`grid w-full min-w-0 grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-1.5 rounded-[11px] border p-2 text-left transition ${
                timezone === country.timezone
                  ? "border-brand-400 bg-blue-50"
                  : "border-slate-200 bg-[#fbfdff]"
              }`}
            >

              {/* COUNTRY FLAG AND NAME */}

              <div className="flex min-w-0 items-center gap-1.5">

                <CountryFlag
                  flag={country.flag}
                  className="h-[19px] w-[28px]"
                />

                <div className="min-w-0">

                  <div className="break-words text-[11px] font-black leading-[15px] text-[#102747]">

                    {country.name}

                  </div>

                  <div
                    dir="ltr"
                    className="mt-0.5 text-left text-[8px] font-bold text-slate-400"
                  >

                    {getUTCOffset(
                      now,
                      country.timezone
                    )}

                  </div>

                </div>

              </div>

              {/* OPENING TIME */}

              <div className="rounded-lg bg-emerald-50 px-1 py-1.5 text-center">

                <div
                  dir="ltr"
                  className="text-[15px] font-black leading-5 tabular-nums text-emerald-700"
                >

                  {formatTime(
                    week.start,
                    country.timezone
                  )}

                </div>

                <div className="text-[9px] font-medium leading-4 text-slate-500">

                  {formatDay(
                    week.start,
                    country.timezone
                  )}

                </div>

              </div>

              {/* CLOSING TIME */}

              <div className="rounded-lg bg-slate-100 px-1 py-1.5 text-center">

                <div
                  dir="ltr"
                  className="text-[15px] font-black leading-5 tabular-nums text-[#102747]"
                >

                  {formatTime(
                    week.end,
                    country.timezone
                  )}

                </div>

                <div className="text-[9px] font-medium leading-4 text-slate-500">

                  {formatDay(
                    week.end,
                    country.timezone
                  )}

                </div>

              </div>

            </button>

          ))}

        </div>

        {/* SHOW MORE / SHOW LESS */}

        {countries.length > 5 && (

          <button
            type="button"
            aria-expanded={showAllCountries}
            onClick={() =>
              setShowAllCountries(
                (previous) => !previous
              )
            }
            className="mt-3 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[11px] border border-brand-200 bg-brand-50 px-3 text-[12px] font-black text-brand-600 transition hover:bg-blue-100"
          >

            {showAllCountries
              ? "Show Fewer Countries"
              : `Show More Countries (${countries.length - 5})`}

            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={`transition-transform ${
                showAllCountries
                  ? "rotate-180"
                  : ""
              }`}
            >

              <path d="m6 9 6 6 6-6" />

            </svg>

          </button>

        )}

      </div>

      {/* ===============================================
          TABLET & DESKTOP — ORIGINAL COUNTRY CARDS
      ================================================ */}

      <div className="hidden gap-3 p-4 sm:grid sm:grid-cols-2 xl:grid-cols-4">

        {countries.map((country) => (

          <button
            key={country.timezone}
            type="button"
            aria-pressed={
              timezone === country.timezone
            }
            onClick={() =>
              onSelectTimezone(country.timezone)
            }
            className={`min-w-0 rounded-[15px] border p-4 text-left transition hover:border-blue-400 ${
              timezone === country.timezone
                ? "border-blue-400 bg-blue-50"
                : "border-slate-200 bg-[#fbfdff]"
            }`}
          >

            {/* COUNTRY FLAG / NAME / TIMEZONE */}

            <div className="flex items-center justify-between gap-3">

              <div className="flex min-w-0 items-center gap-2.5">

                <CountryFlag
                  flag={country.flag}
                  className="h-[25px] w-[37px]"
                />

                <div className="min-w-0">

                  <div className="text-[14px] font-black leading-6 text-[#102747]">

                    {country.name}

                  </div>

                  <div className="text-[10px] font-medium leading-4 text-slate-500">

                    {country.city}

                  </div>

                </div>

              </div>

              <span
                dir="ltr"
                className="shrink-0 rounded-md border border-blue-100 bg-[#edf4fc] px-2 py-1 text-[10px] font-bold text-brand-600"
              >

                {getUTCOffset(
                  now,
                  country.timezone
                )}

              </span>

            </div>

            {/* WEEKLY OPEN AND CLOSE */}

            <div className="mt-3 grid grid-cols-2 gap-2">

              {/* WEEKLY OPENING */}

              <div className="rounded-xl bg-emerald-50 p-2 text-center">

                <div className="text-[10px] font-bold text-emerald-700">

                  Market Opens

                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[18px] font-black tabular-nums text-emerald-700"
                >

                  {formatTime(
                    week.start,
                    country.timezone
                  )}

                </div>

                <div className="mt-1 text-[10px] font-semibold text-slate-600">

                  {formatDay(
                    week.start,
                    country.timezone
                  )}

                </div>

              </div>

              {/* WEEKLY CLOSING */}

              <div className="rounded-xl bg-slate-100 p-2 text-center">

                <div className="text-[10px] font-bold text-slate-600">

                  Market Closes

                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[18px] font-black tabular-nums text-[#102747]"
                >

                  {formatTime(
                    week.end,
                    country.timezone
                  )}

                </div>

                <div className="mt-1 text-[10px] font-semibold text-slate-600">

                  {formatDay(
                    week.end,
                    country.timezone
                  )}

                </div>

              </div>

            </div>

          </button>

        ))}

      </div>

      {/* COUNTRY HOURS DISCLOSURE */}

      <div className="border-t border-amber-100 bg-amber-50/70 px-3 py-2.5 text-[10px] leading-5 text-amber-900 sm:px-6 sm:py-3 sm:text-[11px] sm:leading-6">

        Times are based on the reference weekly
        forex opening at 17:00 New York time on
        Sunday and closing at 17:00 on Friday.
        Actual trading hours may vary by broker,
        financial instrument and public holidays.
        Countries with multiple time zones are
        represented by the cities shown.

      </div>

    </section>
  );
}

/* =========================================================
   MAIN MARKET HOURS COMPONENT — ENGLISH
========================================================= */

export default function MarketHoursToolEN() {
  const [now, setNow] =
    useState<number | null>(null);

  const [deviceTimezone, setDeviceTimezone] =
    useState("UTC");

  const [selectedTimezone, setSelectedTimezone] =
    useState("auto");

  const [mode, setMode] =
    useState<MarketMode>("forex");

  /* =====================================================
     AUTOMATIC LOCAL TIMEZONE AND LIVE CLOCK
  ===================================================== */

  useEffect(() => {
    setNow(Date.now());

    setDeviceTimezone(
      getVisitorTimezone()
    );

    const interval = window.setInterval(
      () => setNow(Date.now()),
      1000
    );

    return () =>
      window.clearInterval(interval);
  }, []);

  const timezone =
    selectedTimezone === "auto"
      ? deviceTimezone
      : selectedTimezone;

  /* =====================================================
     SCHEDULE CALCULATION — ONCE PER MINUTE
  ===================================================== */

  const scheduleTimestamp =
    now === null
      ? null
      : Math.floor(now / MINUTE) * MINUTE;

  const forexWeeks = useMemo(
    () =>
      scheduleTimestamp === null
        ? []
        : getForexWeeks(scheduleTimestamp),
    [scheduleTimestamp]
  );

  const scheduledMarkets = useMemo(() => {
    if (scheduleTimestamp === null) {
      return [];
    }

    const markets =
      mode === "forex"
        ? forexMarkets
        : stockMarkets;

    return markets.map((market) => ({
      market,
      intervals: buildMarketIntervals(
        market,
        scheduleTimestamp,
        mode,
        forexWeeks
      ),
    }));
  }, [
    scheduleTimestamp,
    mode,
    forexWeeks,
  ]);

  const states: MarketState[] =
    now === null
      ? []
      : scheduledMarkets.map((item) => ({
          ...item,
          ...getIntervalState(
            item.intervals,
            now
          ),
        }));

  const openMarkets = states.filter(
    (item) => item.isOpen
  );

  const nextMarket = states
    .filter(
      (item) =>
        !item.isOpen &&
        item.nextChange !== null
    )
    .sort(
      (a, b) =>
        (a.nextChange ?? Infinity) -
        (b.nextChange ?? Infinity)
    )[0];

  /* =====================================================
     LOADING STATE
  ===================================================== */

  if (now === null) {
    return (
      <div
        dir="ltr"
        className="rounded-[26px] border border-slate-200 bg-white p-4 sm:p-6"
      >

        <div className="h-20 animate-pulse rounded-xl bg-slate-100" />

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

          {[1, 2, 3, 4].map((item) => (

            <div
              key={item}
              className="h-52 animate-pulse rounded-[18px] bg-slate-100"
            />

          ))}

        </div>

        <p className="mt-4 text-center text-[12px] font-semibold text-slate-500">

          Calculating market hours in your local time zone...

        </p>

      </div>
    );
  }

  const forexState = getIntervalState(
    forexWeeks,
    now
  );

  return (
    <div dir="ltr" className="min-w-0">

      <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.065)]">

        {/* =============================================
            TOOL HEADER / MARKET SWITCHER
        ============================================== */}

        <div className="border-b border-slate-200 bg-[#f5f8fc] px-3 py-3 sm:px-5 sm:py-3.5">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="min-w-0">

              <h2 className="text-[18px] font-black text-[#102747] sm:text-[23px]">

                Global Market Hours Centre

              </h2>

              <p className="mt-1 text-[11px] font-semibold leading-6 text-slate-500 sm:text-[13px]">

                Market status calculated automatically
                according to regular trading schedules.

              </p>

            </div>

            {/* FOREX / STOCKS SWITCHER */}

            <div
              role="group"
              aria-label="Market type"
              className="grid grid-cols-2 gap-1 rounded-[15px] border border-slate-200 bg-white p-1.5"
            >

              <button
                type="button"
                aria-pressed={mode === "forex"}
                onClick={() => setMode("forex")}
                className={`min-h-[43px] rounded-[11px] px-3 text-center text-[12px] font-black transition sm:px-6 ${
                  mode === "forex"
                    ? "bg-brand-600 text-white shadow-sm"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >

                Forex Sessions

              </button>

              <button
                type="button"
                aria-pressed={mode === "stocks"}
                onClick={() => setMode("stocks")}
                className={`min-h-[43px] rounded-[11px] px-3 text-center text-[12px] font-black transition sm:px-6 ${
                  mode === "stocks"
                    ? "bg-brand-600 text-white shadow-sm"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >

                Global Stock Exchanges

              </button>

            </div>

          </div>

        </div>

        {/* =============================================
            COMPACT MARKET CONTROL CENTER
        ============================================== */}

        <div className="border-b border-slate-200 bg-[#fbfdff] px-3 py-3 sm:px-5 sm:py-4">

          <div className="grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2 xl:grid-cols-4">

            {/* =========================================
                01 — COUNTRY & TIMEZONE SELECTOR
            ========================================== */}

            <div className="flex min-w-0 flex-col justify-center rounded-[14px] border border-blue-100 bg-white p-3">

              <label
                htmlFor="market-hours-timezone-en"
                className="flex cursor-pointer items-center gap-2 text-[13px] font-black text-[#102747]"
              >

                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                  className="shrink-0 text-brand-600"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18" />
                  <ellipse
                    cx="12"
                    cy="12"
                    rx="4"
                    ry="9"
                  />
                </svg>

                Select Your Time Zone

              </label>

              {/* TIMEZONE DROPDOWN */}

              <div className="relative mt-2">

                <select
                  id="market-hours-timezone-en"
                  value={selectedTimezone}
                  onChange={(event) =>
                    setSelectedTimezone(
                      event.target.value
                    )
                  }
                  className="h-[40px] w-full cursor-pointer appearance-none rounded-[10px] border border-[#bdcfe7] bg-[#f4f8fd] pl-3 pr-9 text-[12px] font-bold text-[#102747] outline-none transition hover:border-brand-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                >

                  <option value="auto">

                    My Local Time — Automatic

                  </option>

                  <optgroup label="Select Your Country">

                    {countries.map((country) => (

                      <option
                        key={country.timezone}
                        value={country.timezone}
                      >

                        {country.name} — {country.city}

                      </option>

                    ))}

                  </optgroup>

                  <optgroup label="Additional Time Zones">

                    {internationalZones.map((zone) => (

                      <option
                        key={zone.timezone}
                        value={zone.timezone}
                      >

                        {zone.name}

                      </option>

                    ))}

                  </optgroup>

                </select>

                {/* CUSTOM DROPDOWN ARROW */}

                <span className="pointer-events-none absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md bg-brand-600 text-white">

                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >

                    <path d="m6 9 6 6 6-6" />

                  </svg>

                </span>

              </div>

              {/* TIMEZONE CONFIRMATION */}

              <div className="mt-2 flex flex-wrap items-center justify-between gap-1">

                <span className="text-[10px] font-bold text-emerald-700">

                  {selectedTimezone === "auto"
                    ? "● Local time zone detected automatically"
                    : "● Selected time zone applied"}

                </span>

                {selectedTimezone !== "auto" && (

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedTimezone("auto")
                    }
                    className="text-[10px] font-bold text-brand-600 hover:underline"
                  >

                    Reset to local time

                  </button>

                )}

              </div>

            </div>

            {/* =========================================
                02 — LOCAL CLOCK
            ========================================== */}

            <div className="flex min-w-0 flex-col items-center justify-center rounded-[14px] border border-blue-100 bg-[#f1f6fd] p-3 text-center">

              <div className="text-[11px] font-bold text-slate-500">

                Your Selected Local Time

              </div>

              <div
                dir="ltr"
                className="mt-2 text-[29px] font-black leading-none tracking-tight tabular-nums text-brand-600 sm:text-[32px]"
              >

                {formatTime(
                  now,
                  timezone,
                  true
                )}

              </div>

              <div className="mt-2 text-[10px] font-bold text-[#102747]">

                {formatDate(now, timezone)}

              </div>

              <div
                dir="ltr"
                className="mt-1 flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-semibold text-slate-500"
              >

                <span className="break-all">

                  {timezone}

                </span>

                <span>·</span>

                <span className="font-black text-brand-600">

                  {getUTCOffset(
                    now,
                    timezone
                  )}

                </span>

              </div>

            </div>

            {/* =========================================
                03 — MARKET STATUS
            ========================================== */}

            <div
              className={`flex min-w-0 flex-col items-center justify-center rounded-[14px] border p-3 text-center ${
                mode === "forex" && forexState.isOpen
                  ? "border-emerald-200 bg-[#f0faf4]"
                  : "border-slate-200 bg-[#f5f8fc]"
              }`}
            >

              <div className="text-[14px] font-black text-[#102747]">

                {mode === "forex"
                  ? "Forex Market"
                  : "Global Stock Exchanges"}

              </div>

              {mode === "forex" ? (

                <div className="mt-2">

                  <Status
                    active={forexState.isOpen}
                    activeLabel="Open as scheduled"
                    inactiveLabel="Closed as scheduled"
                  />

                </div>

              ) : (

                <div
                  dir="ltr"
                  className="mt-2 text-[26px] font-black leading-none text-brand-600"
                >

                  {openMarkets.length} / 4

                </div>

              )}

              <div className="mt-2 text-[11px] font-bold text-slate-500">

                {mode === "forex"
                  ? "Active sessions:"
                  : "Open exchanges:"}

                {" "}

                <bdi className="font-black text-brand-600">

                  {openMarkets.length} / 4

                </bdi>

              </div>

            </div>

            {/* =========================================
                04 — MARKET COUNTDOWN
            ========================================== */}

            <div className="flex min-w-0 flex-col items-center justify-center rounded-[14px] border border-blue-100 bg-[#edf4fc] p-3 text-center">

              <div className="text-[11px] font-bold leading-5 text-slate-500">

                {mode === "forex"
                  ? forexState.isOpen
                    ? "Time Until Weekly Close"
                    : "Time Until Weekly Open"
                  : "Next Exchange Opening"}

              </div>

              <div
                dir="ltr"
                className="mt-2 whitespace-nowrap text-[25px] font-black leading-none tracking-tight tabular-nums text-brand-600 sm:text-[29px]"
              >

                {formatCountdown(
                  mode === "forex"
                    ? forexState.nextChange
                    : nextMarket?.nextChange ?? null,
                  now
                )}

              </div>

              <div className="mt-2 text-[11px] font-black text-[#102747]">

                {mode === "forex"
                  ? formatEvent(
                      forexState.nextChange,
                      timezone
                    )
                  : nextMarket?.market.name ??
                    "All exchanges are active"}

              </div>

            </div>

          </div>

        </div>

        {/* =============================================
            MARKET CARDS CONTAINER
        ============================================== */}

        <div className="px-3 pb-4 pt-2 sm:px-5 sm:pb-5">

          {/* MARKET CARDS HEADER */}

          <div className="mt-5 flex items-center justify-between gap-2">

            <h2 className="text-[17px] font-black text-[#102747] sm:text-[21px]">

              {mode === "forex"
                ? "Major Forex Trading Sessions"
                : "Major Global Stock Exchanges"}

            </h2>

            <span className="shrink-0 text-[10px] font-bold text-slate-500">

              {openMarkets.length} of 4

            </span>

          </div>

          {/* SESSION CARDS */}

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

            {states.map((item) => (

              <MarketCard
                key={item.market.id}
                item={item}
                now={now}
                timezone={timezone}
                mode={mode}
              />

            ))}

          </div>

        </div>

        {/* =============================================
            DAILY MARKET TIMELINE
        ============================================== */}

        <MarketTimeline
          states={states}
          timezone={timezone}
          now={now}
          mode={mode}
        />

        {/* =============================================
            SCHEDULE DISCLOSURE
        ============================================== */}

        <div className="border-t border-amber-100 bg-amber-50/70 px-4 py-3 text-[11px] leading-6 text-amber-900 sm:px-6">

          Market status and countdowns are calculated
          using regular scheduled trading hours and
          do not represent a direct connection to
          brokers or stock exchanges.

          Current calculations do not include public
          holiday calendars, early market closures
          or exceptional trading interruptions.

          Forex sessions represent conventional
          periods of market activity rather than
          formal opening and closing hours of
          centralised currency exchanges.

        </div>

      </div>

      {/* ===============================================
          COUNTRY-SPECIFIC FOREX HOURS
      ================================================ */}

      {mode === "forex" && (

        <CountryHours
          now={now}
          weeks={forexWeeks}
          timezone={timezone}
          onSelectTimezone={
            setSelectedTimezone
          }
        />

      )}

    </div>
  );
}