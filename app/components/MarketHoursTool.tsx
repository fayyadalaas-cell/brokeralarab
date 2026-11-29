"use client";

import { useEffect, useMemo, useState } from "react";

/* =========================================================
   BROKER ALARAB — GLOBAL MARKET HOURS ENGINE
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
    name: "جلسة سيدني",
    shortName: "Sydney Session",
    flag: "🇦🇺",
    timezone: "Australia/Sydney",
    color: "#0891b2",
    sessions: [
      { open: 8 * 60, close: 17 * 60 },
    ],
  },
  {
    id: "tokyo",
    name: "جلسة طوكيو",
    shortName: "Tokyo Session",
    flag: "🇯🇵",
    timezone: "Asia/Tokyo",
    color: "#d97706",
    sessions: [
      { open: 9 * 60, close: 18 * 60 },
    ],
  },
  {
    id: "london",
    name: "جلسة لندن",
    shortName: "London Session",
    flag: "🇬🇧",
    timezone: "Europe/London",
    color: "#2563eb",
    sessions: [
      { open: 8 * 60, close: 17 * 60 },
    ],
  },
  {
    id: "new-york",
    name: "جلسة نيويورك",
    shortName: "New York Session",
    flag: "🇺🇸",
    timezone: "America/New_York",
    color: "#6366f1",
    sessions: [
      { open: 8 * 60, close: 17 * 60 },
    ],
  },
];

/* =========================================================
   STOCK EXCHANGES — REGULAR TRADING HOURS
========================================================= */

const stockMarkets: Market[] = [
  {
    id: "us",
    name: "السوق الأمريكي",
    shortName: "NYSE / Nasdaq",
    flag: "🇺🇸",
    timezone: "America/New_York",
    color: "#2563eb",
    sessions: [
      { open: 9 * 60 + 30, close: 16 * 60 },
    ],
  },
  {
    id: "lse",
    name: "بورصة لندن",
    shortName: "London Stock Exchange",
    flag: "🇬🇧",
    timezone: "Europe/London",
    color: "#0891b2",
    sessions: [
      { open: 8 * 60, close: 16 * 60 + 30 },
    ],
  },
  {
    id: "jpx",
    name: "بورصة طوكيو",
    shortName: "Tokyo Stock Exchange",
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
    name: "بورصة سيدني",
    shortName: "Australian Securities Exchange",
    flag: "🇦🇺",
    timezone: "Australia/Sydney",
    color: "#6366f1",
    sessions: [
      { open: 10 * 60, close: 16 * 60 },
    ],
  },
];

/* =========================================================
   ARABIC TIMEZONE DIRECTORY
========================================================= */

const countries = [
  {
    name: "السعودية",
    city: "الرياض",
    flag: "🇸🇦",
    timezone: "Asia/Riyadh",
  },
  {
    name: "الإمارات",
    city: "دبي",
    flag: "🇦🇪",
    timezone: "Asia/Dubai",
  },
  {
    name: "الكويت",
    city: "الكويت",
    flag: "🇰🇼",
    timezone: "Asia/Kuwait",
  },
  {
    name: "قطر",
    city: "الدوحة",
    flag: "🇶🇦",
    timezone: "Asia/Qatar",
  },
  {
    name: "البحرين",
    city: "المنامة",
    flag: "🇧🇭",
    timezone: "Asia/Bahrain",
  },
  {
    name: "عُمان",
    city: "مسقط",
    flag: "🇴🇲",
    timezone: "Asia/Muscat",
  },
  {
    name: "الأردن",
    city: "عمّان",
    flag: "🇯🇴",
    timezone: "Asia/Amman",
  },
  {
    name: "مصر",
    city: "القاهرة",
    flag: "🇪🇬",
    timezone: "Africa/Cairo",
  },
  {
    name: "العراق",
    city: "بغداد",
    flag: "🇮🇶",
    timezone: "Asia/Baghdad",
  },
  {
    name: "لبنان",
    city: "بيروت",
    flag: "🇱🇧",
    timezone: "Asia/Beirut",
  },
  {
    name: "فلسطين",
    city: "القدس",
    flag: "🇵🇸",
    timezone: "Asia/Hebron",
  },
  {
    name: "سوريا",
    city: "دمشق",
    flag: "🇸🇾",
    timezone: "Asia/Damascus",
  },
  {
    name: "المغرب",
    city: "الدار البيضاء",
    flag: "🇲🇦",
    timezone: "Africa/Casablanca",
  },
  {
    name: "الجزائر",
    city: "الجزائر",
    flag: "🇩🇿",
    timezone: "Africa/Algiers",
  },
  {
    name: "تونس",
    city: "تونس",
    flag: "🇹🇳",
    timezone: "Africa/Tunis",
  },
  {
    name: "ليبيا",
    city: "طرابلس",
    flag: "🇱🇾",
    timezone: "Africa/Tripoli",
  },
];

const internationalZones = [
  {
    name: "التوقيت العالمي UTC",
    timezone: "UTC",
  },
  {
    name: "نيويورك",
    timezone: "America/New_York",
  },
  {
    name: "لندن",
    timezone: "Europe/London",
  },
  {
    name: "تورونتو",
    timezone: "America/Toronto",
  },
  {
    name: "فانكوفر",
    timezone: "America/Vancouver",
  },
  {
    name: "باريس",
    timezone: "Europe/Paris",
  },
  {
    name: "برلين",
    timezone: "Europe/Berlin",
  },
  {
    name: "سنغافورة",
    timezone: "Asia/Singapore",
  },
  {
    name: "كوالالمبور",
    timezone: "Asia/Kuala_Lumpur",
  },
  {
    name: "طوكيو",
    timezone: "Asia/Tokyo",
  },
  {
    name: "سيدني",
    timezone: "Australia/Sydney",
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
    const parts = getZonedParts(
      result,
      timezone
    );

    const represented = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second
    );

    const difference =
      requested - represented;

    if (difference === 0) {
      return result;
    }

    result += difference;
  }

  return result;
}

/* =========================================================
   WEEKLY FOREX SCHEDULE
   Standard reference: Sunday 17:00 New York
   until Friday 17:00 New York.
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
  return first.flatMap((a) =>
    second.flatMap((b) => {
      const start = Math.max(
        a.start,
        b.start
      );

      const end = Math.min(
        a.end,
        b.end
      );

      return end > start
        ? [{ start, end }]
        : [];
    })
  ).sort((a, b) => a.start - b.start);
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
    const date = addCalendarDays(
      today,
      offset
    );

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
    ? intersectIntervals(
        intervals,
        forexWeeks
      )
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
  return new Intl.DateTimeFormat(
    "ar-SA-u-ca-gregory-nu-latn",
    {
      timeZone: timezone,
      weekday: "long",
    }
  ).format(new Date(timestamp));
}

function formatDate(
  timestamp: number,
  timezone: string
) {
  return new Intl.DateTimeFormat(
    "ar-SA-u-ca-gregory-nu-latn",
    {
      timeZone: timezone,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  ).format(new Date(timestamp));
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
    Math.ceil(
      (target - timestamp) / 1000
    )
  );

  const days = Math.floor(total / 86400);
  const hours = Math.floor(
    (total % 86400) / 3600
  );
  const minutes = Math.floor(
    (total % 3600) / 60
  );
  const seconds = total % 60;

  const clock = [
    hours,
    minutes,
    seconds,
  ].map((value) =>
    String(value).padStart(2, "0")
  ).join(":");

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
    return Intl.DateTimeFormat()
      .resolvedOptions()
      .timeZone || "UTC";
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
  activeLabel = "مفتوح الآن",
  inactiveLabel = "مغلق",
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
              ? "جلسة نشطة"
              : "مفتوح الآن"
          }
          inactiveLabel={
            mode === "forex"
              ? "غير نشطة"
              : "مغلق"
          }
        />

      </div>

      <h3 className="mt-3 text-[17px] font-black text-[#102747]">

        {item.market.name}

      </h3>

      <p className="mt-1 text-[10px] font-semibold leading-5 text-slate-500">

        {item.market.shortName}

      </p>

      <div className="mt-4 rounded-xl border border-slate-200/80 bg-white/90 p-3">

        <div className="text-[10px] font-bold text-slate-500">

          {item.nextChangeType === "close"
            ? "موعد الإغلاق التالي"
            : "موعد الافتتاح التالي"}

        </div>

        <div className="mt-1 text-[13px] font-black leading-6 text-brand-600">

          {formatEvent(
            item.nextChange,
            timezone
          )}

        </div>

      </div>

      <div className="mt-4 flex items-center justify-between gap-2">

        <span className="text-[10px] font-bold text-slate-500">

          الوقت المتبقي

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

      <div className="mt-3 border-t border-slate-200/70 pt-3">

        <div className="text-[10px] font-semibold text-slate-400">

          الساعة في السوق

        </div>

        <div
          dir="ltr"
          className="mt-1 text-right text-[14px] font-black tabular-nums text-slate-700"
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
   DAILY TIMELINE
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
        dayStart +
        (duration * index) / 4;

      return index === 4
        ? "24:00"
        : formatTime(timestamp, timezone);
    }
  );

  return (
    <section className="border-t border-slate-200 px-4 py-5 sm:px-6 sm:py-7">

      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">

        <div>

          <h2 className="text-[20px] font-black text-[#102747] sm:text-[25px]">

            خريطة ساعات التداول اليومية

          </h2>

          <p className="mt-1 text-[11px] font-semibold leading-6 text-slate-500">

            {formatDate(now, timezone)} — المواعيد وفق المنطقة الزمنية المختارة

          </p>

        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2">

          <div className="text-[9px] font-bold text-slate-500">

            الوقت الحالي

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

            <div className="flex items-center gap-2">

  <CountryFlag
    flag={item.market.flag}
    className="h-[19px] w-[28px]"
  />

  <span className="text-[12px] font-black text-[#102747]">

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

              {/* ACTIVE LONDON / NEW YORK OVERLAP */}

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

              {/* TRADING PERIODS */}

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

            {/* ACCESSIBLE DAILY HOURS */}

            <div className="text-[10px] font-semibold leading-5 text-slate-500 md:col-start-2">

              {item.segments.length
                ? item.segments.map(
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
                  ).join("  /  ")
                : "لا توجد جلسة تداول مجدولة اليوم"}

            </div>

          </div>

        ))}

      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 text-[10px] font-semibold text-slate-500">

        <span className="flex items-center gap-2">

          <span className="h-3 w-6 rounded-full bg-brand-500" />

          فترة التداول المجدولة

        </span>

        <span className="flex items-center gap-2">

          <span className="h-4 w-[2px] bg-rose-500" />

          الوقت الحالي

        </span>

        {mode === "forex" && (

          <span className="flex items-center gap-2">

            <span className="h-3 w-6 rounded bg-emerald-200" />

            تداخل لندن ونيويورك

          </span>

        )}

      </div>

      {mode === "forex" && (

        <div className="mt-5 rounded-[15px] border border-emerald-100 bg-[#f0f9f4] p-4">

          <div className="text-[13px] font-black text-emerald-800">

            تداخل جلسة لندن ونيويورك اليوم

          </div>

          <div className="mt-2 text-[13px] font-bold leading-7 text-emerald-700">

            {overlap.length
              ? overlap.map((period) =>
                  `${formatTime(
                    period.start,
                    timezone
                  )} – ${formatTime(
                    period.end,
                    timezone
                  )}`
                ).join(" / ")
              : "لا توجد فترة تداخل مجدولة اليوم"}

          </div>

          <p className="mt-1 text-[11px] leading-6 text-slate-600">

            قد ترتفع السيولة والتقلبات خلال فترات
            التداخل، لكنها لا تضمن فرصاً أكثر ربحية.

          </p>

        </div>

      )}

      {duration !== DAY && (

        <p className="mt-3 text-[11px] leading-6 text-slate-500">

          يختلف طول هذا اليوم عن 24 ساعة بسبب
          انتقال المنطقة الزمنية بين التوقيت
          الصيفي والشتوي. يعكس الرسم المدة
          الفعلية لهذا اليوم.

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

          مواعيد فتح وإغلاق الفوركس حسب الدولة

        </h2>

        {/* MOBILE DESCRIPTION */}

        <p className="mt-1.5 text-[11px] font-medium leading-6 text-slate-500 sm:hidden">

          اختر دولتك لعرض ساعات التداول حسب توقيتك المحلي.

        </p>

        {/* DESKTOP DESCRIPTION */}

        <p className="mt-2 hidden text-[12px] font-medium leading-7 text-slate-500 sm:block">

          مواعيد الأسبوع الجاري أو الأسبوع القادم
          عند إغلاق السوق، محسوبة وفق توقيت كل
          دولة والتغييرات الموسمية الفعلية.
          اضغط على اسم الدولة لتغيير توقيت الأداة.

        </p>

      </div>

      {/* ===============================================
          MOBILE — COMPACT COUNTRY LIST
      ================================================ */}

      <div className="p-2.5 sm:hidden">

        {/* COLUMN HEADINGS */}

        <div className="mb-2 grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-1.5 px-2 text-[10px] font-bold">

          <span className="text-right text-slate-500">
            الدولة
          </span>

          <span className="text-center text-emerald-700">
            الافتتاح
          </span>

          <span className="text-center text-slate-500">
            الإغلاق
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
              className={`grid w-full min-w-0 grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-1.5 rounded-[11px] border p-2 text-right transition ${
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

                  <div className="text-[11px] font-black leading-5 text-[#102747]">

                    {country.name}

                  </div>

                  <div
                    dir="ltr"
                    className="text-right text-[8px] font-bold text-slate-400"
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
              setShowAllCountries((previous) => !previous)
            }
            className="mt-3 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[11px] border border-brand-200 bg-brand-50 px-3 text-[12px] font-black text-brand-600 transition hover:bg-blue-100"
          >

            {showAllCountries
              ? "عرض دول أقل"
              : `عرض المزيد من الدول (${countries.length - 5})`}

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
                showAllCountries ? "rotate-180" : ""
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
            className={`min-w-0 rounded-[15px] border p-4 text-right transition hover:border-blue-400 ${
              timezone === country.timezone
                ? "border-blue-400 bg-blue-50"
                : "border-slate-200 bg-[#fbfdff]"
            }`}
          >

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

            <div className="mt-3 grid grid-cols-2 gap-2">

              <div className="rounded-xl bg-emerald-50 p-2 text-center">

                <div className="text-[10px] font-bold text-emerald-700">

                  الافتتاح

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

              <div className="rounded-xl bg-slate-100 p-2 text-center">

                <div className="text-[10px] font-bold text-slate-600">

                  الإغلاق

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

      {/* SCHEDULE DISCLOSURE */}

      <div className="border-t border-amber-100 bg-amber-50/70 px-3 py-2.5 text-[10px] leading-5 text-amber-900 sm:px-6 sm:py-3 sm:text-[11px] sm:leading-6">

        تعتمد المواعيد على افتتاح الفوركس الأسبوعي
        المرجعي يوم الأحد الساعة 17:00 بتوقيت نيويورك
        والإغلاق يوم الجمعة في الساعة نفسها.
        قد تختلف ساعات التنفيذ الفعلية حسب الوسيط
        والأداة المالية والعطلات الرسمية.

      </div>

    </section>
  );
}

/* =========================================================
   MAIN MARKET HOURS COMPONENT
========================================================= */

export default function MarketHoursTool() {
  const [now, setNow] =
    useState<number | null>(null);

  const [deviceTimezone, setDeviceTimezone] =
    useState("UTC");

  const [selectedTimezone, setSelectedTimezone] =
    useState("auto");

  const [mode, setMode] =
    useState<MarketMode>("forex");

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

  /*
    Rebuild schedules once per minute rather than
    recalculating all timezone conversions every second.
  */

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

  if (now === null) {
    return (
      <div className="rounded-[26px] border border-slate-200 bg-white p-4 sm:p-6">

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

          جارٍ احتساب ساعات الأسواق حسب توقيتك...

        </p>

      </div>
    );
  }

  const forexState = getIntervalState(
    forexWeeks,
    now
  );

  return (
    <div dir="rtl" className="min-w-0">

      <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.065)]">

        {/* =============================================
            TOOL HEADER / MARKET SWITCHER
        ============================================== */}

        <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 sm:p-6">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <h2 className="text-[20px] font-black text-[#102747] sm:text-[27px]">

                مركز ساعات التداول العالمية

              </h2>

              <p className="mt-1 text-[11px] font-semibold leading-6 text-slate-500 sm:text-[13px]">

                حالة الأسواق محسوبة تلقائياً حسب
                جدول التداول المعتاد.

              </p>

            </div>

            <div
              role="group"
              aria-label="نوع السوق"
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

                جلسات الفوركس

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

                البورصات العالمية

              </button>

            </div>

          </div>

        </div>

        {/* =============================================
    COMPACT MARKET CONTROL CENTER
============================================== */}

<div className="border-b border-slate-200 bg-[#fbfdff] px-3 py-3 sm:px-5 sm:py-4">

  <div className="grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2 xl:grid-cols-4">

    {/* 01 — COUNTRY & TIMEZONE SELECTOR */}

    <div className="flex min-w-0 flex-col justify-center rounded-[14px] border border-blue-100 bg-white p-3">

      <label
        htmlFor="market-hours-timezone"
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
          <ellipse cx="12" cy="12" rx="4" ry="9" />
        </svg>

        اختر توقيت دولتك

      </label>

      <div className="relative mt-2">

        <select
          id="market-hours-timezone"
          value={selectedTimezone}
          onChange={(event) =>
            setSelectedTimezone(event.target.value)
          }
          className="h-[40px] w-full cursor-pointer appearance-none rounded-[10px] border border-[#bdcfe7] bg-[#f4f8fd] pl-9 pr-3 text-[12px] font-bold text-[#102747] outline-none transition hover:border-brand-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        >

          <option value="auto">
            توقيت جهازي تلقائياً
          </option>

          <optgroup label="اختر دولتك العربية">

            {countries.map((country) => (
              <option
                key={country.timezone}
                value={country.timezone}
              >
                {country.name} — {country.city}
              </option>
            ))}

          </optgroup>

          <optgroup label="المناطق الزمنية العالمية">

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

        <span className="pointer-events-none absolute left-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md bg-brand-600 text-white">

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

      <div className="mt-2 flex flex-wrap items-center justify-between gap-1">

        <span className="text-[10px] font-bold text-emerald-700">

          {selectedTimezone === "auto"
            ? "● تم تحديد توقيتك تلقائياً"
            : "● تم اعتماد التوقيت المختار"}

        </span>

        {selectedTimezone !== "auto" && (
          <button
            type="button"
            onClick={() => setSelectedTimezone("auto")}
            className="text-[10px] font-bold text-brand-600 hover:underline"
          >
            استعادة توقيتي
          </button>
        )}

      </div>

    </div>

    {/* 02 — LOCAL CLOCK */}

    <div className="flex min-w-0 flex-col items-center justify-center rounded-[14px] border border-blue-100 bg-[#f1f6fd] p-3 text-center">

      <div className="text-[11px] font-bold text-slate-500">

        الوقت المحلي الآن

      </div>

      <div
        dir="ltr"
        className="mt-2 text-[29px] font-black leading-none tracking-tight tabular-nums text-brand-600 sm:text-[32px]"
      >

        {formatTime(now, timezone, true)}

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
          {getUTCOffset(now, timezone)}
        </span>

      </div>

    </div>

    {/* 03 — MARKET STATUS */}

    <div
      className={`flex min-w-0 flex-col items-center justify-center rounded-[14px] border p-3 text-center ${
        mode === "forex" && forexState.isOpen
          ? "border-emerald-200 bg-[#f0faf4]"
          : "border-slate-200 bg-[#f5f8fc]"
      }`}
    >

      <div className="text-[14px] font-black text-[#102747]">

        {mode === "forex"
          ? "سوق الفوركس"
          : "البورصات العالمية"}

      </div>

      {mode === "forex" ? (

        <div className="mt-2">

          <Status
            active={forexState.isOpen}
            activeLabel="مفتوح حسب الجدول"
            inactiveLabel="مغلق حسب الجدول"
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
          ? "الجلسات النشطة:"
          : "البورصات المفتوحة:"}

        {" "}

        <bdi className="font-black text-brand-600">

          {openMarkets.length} / 4

        </bdi>

      </div>

    </div>

    {/* 04 — MARKET COUNTDOWN */}

    <div className="flex min-w-0 flex-col items-center justify-center rounded-[14px] border border-blue-100 bg-[#edf4fc] p-3 text-center">

      <div className="text-[11px] font-bold leading-5 text-slate-500">

        {mode === "forex"
          ? forexState.isOpen
            ? "الوقت المتبقي للإغلاق الأسبوعي"
            : "الوقت المتبقي للافتتاح الأسبوعي"
          : "أقرب افتتاح للبورصات"}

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
            "جميع البورصات نشطة"}

      </div>

    </div>

  </div>

</div>

{/* =============================================
    MARKET CARDS CONTAINER
============================================== */}

<div className="px-3 pb-4 pt-2 sm:px-5 sm:pb-5">

          {/* MARKET CARDS */}

          <div className="mt-5 flex items-center justify-between gap-2">

            <h2 className="text-[17px] font-black text-[#102747] sm:text-[21px]">

              {mode === "forex"
                ? "جلسات الفوركس الرئيسية"
                : "البورصات العالمية الرئيسية"}

            </h2>

            <span className="text-[10px] font-bold text-slate-500">

              {openMarkets.length} من 4

            </span>

          </div>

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

        {/* SCHEDULE DISCLOSURE */}

        <div className="border-t border-amber-100 bg-amber-50/70 px-4 py-3 text-[11px] leading-6 text-amber-900 sm:px-6">

          تعتمد الحالة والعدادات على المواعيد
          المجدولة المعتادة، ولا تمثل اتصالاً
          مباشراً بمنصات التداول أو البورصات.
          لا تشمل الحسابات الحالية تقاويم العطلات
          الرسمية والإغلاقات المبكرة والتوقفات
          الاستثنائية. جلسات الفوركس فترات
          نشاط مرجعية وليست بورصات ذات
          ساعات افتتاح وإغلاق رسمية.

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