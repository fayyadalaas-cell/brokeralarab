
"use client";

import {
  Fragment,
  useEffect,
  useMemo,
  useState,
} from "react";

import type {
  EconomicCalendarToolProps,
  EconomicCalendarEvent,
} from "../tools/economic-calendar/economic-calendar-types";

/* =========================================================
   BROKER ALARAB
   ECONOMIC CALENDAR — V3
========================================================= */

const DAY = 86_400_000;

type Period =
  | "week"
  | "last_week"
  | "next_week"
  | "yesterday"
  | "today"
  | "tomorrow"
  | "day";

/* =========================================================
   COUNTRIES
========================================================= */

const COUNTRIES: Record<string, [string, string]> = {
  US: ["الولايات المتحدة", "United States"],
  EU: ["منطقة اليورو", "Eurozone"],
  GB: ["بريطانيا", "United Kingdom"],
  JP: ["اليابان", "Japan"],
  CA: ["كندا", "Canada"],
  AU: ["أستراليا", "Australia"],
  NZ: ["نيوزيلندا", "New Zealand"],
  CH: ["سويسرا", "Switzerland"],
  CN: ["الصين", "China"],
  DE: ["ألمانيا", "Germany"],
  FR: ["فرنسا", "France"],
  IT: ["إيطاليا", "Italy"],
  ES: ["إسبانيا", "Spain"],
  SE: ["السويد", "Sweden"],
  NO: ["النرويج", "Norway"],
  IN: ["الهند", "India"],
  SG: ["سنغافورة", "Singapore"],
  HK: ["هونغ كونغ", "Hong Kong"],
  KR: ["كوريا الجنوبية", "South Korea"],
  TR: ["تركيا", "Turkey"],
  ZA: ["جنوب أفريقيا", "South Africa"],
  MX: ["المكسيك", "Mexico"],
  BR: ["البرازيل", "Brazil"],
  TH: ["تايلند", "Thailand"],
  ID: ["إندونيسيا", "Indonesia"],
  MY: ["ماليزيا", "Malaysia"],
  SA: ["السعودية", "Saudi Arabia"],
  AE: ["الإمارات", "United Arab Emirates"],
  KW: ["الكويت", "Kuwait"],
  QA: ["قطر", "Qatar"],
  EG: ["مصر", "Egypt"],
  OM: ["عُمان", "Oman"],
  BH: ["البحرين", "Bahrain"],
  JO: ["الأردن", "Jordan"],
  IQ: ["العراق", "Iraq"],
};

/* =========================================================
   TIMEZONES
========================================================= */

const TIMEZONES = [
  ["Asia/Riyadh", "السعودية", "Saudi Arabia"],
  ["Asia/Dubai", "الإمارات", "United Arab Emirates"],
  ["Asia/Kuwait", "الكويت", "Kuwait"],
  ["Asia/Qatar", "قطر", "Qatar"],
  ["Asia/Bahrain", "البحرين", "Bahrain"],
  ["Asia/Muscat", "عُمان", "Oman"],
  ["Asia/Amman", "الأردن", "Jordan"],
  ["Africa/Cairo", "مصر", "Egypt"],
  ["Asia/Baghdad", "العراق", "Iraq"],
  ["Asia/Beirut", "لبنان", "Lebanon"],
  ["Asia/Hebron", "فلسطين", "Palestine"],
  ["Asia/Damascus", "سوريا", "Syria"],
  ["Africa/Casablanca", "المغرب", "Morocco"],
  ["Africa/Algiers", "الجزائر", "Algeria"],
  ["Africa/Tunis", "تونس", "Tunisia"],
  ["Africa/Tripoli", "ليبيا", "Libya"],
  ["America/Toronto", "تورنتو", "Toronto"],
  ["America/Vancouver", "فانكوفر", "Vancouver"],
  ["America/New_York", "نيويورك", "New York"],
  ["America/Chicago", "شيكاغو", "Chicago"],
  ["America/Los_Angeles", "لوس أنجلوس", "Los Angeles"],
  ["Europe/London", "لندن", "London"],
  ["Europe/Paris", "باريس", "Paris"],
  ["Europe/Berlin", "برلين", "Berlin"],
  ["Europe/Zurich", "زيورخ", "Zurich"],
  ["Europe/Istanbul", "إسطنبول", "Istanbul"],
  ["Asia/Tokyo", "طوكيو", "Tokyo"],
  ["Asia/Shanghai", "الصين", "China"],
  ["Asia/Hong_Kong", "هونغ كونغ", "Hong Kong"],
  ["Asia/Seoul", "سيول", "Seoul"],
  ["Asia/Singapore", "سنغافورة", "Singapore"],
  ["Asia/Kuala_Lumpur", "ماليزيا", "Malaysia"],
  ["Asia/Bangkok", "تايلند", "Thailand"],
  ["Asia/Jakarta", "إندونيسيا", "Indonesia"],
  ["Asia/Kolkata", "الهند", "India"],
  ["Australia/Sydney", "سيدني", "Sydney"],
  ["Pacific/Auckland", "نيوزيلندا", "New Zealand"],
  ["UTC", "التوقيت العالمي UTC", "UTC"],
];

/* =========================================================
   RELATED FINANCIAL ASSETS
========================================================= */

const CURRENCY_ASSETS: Record<string, string[]> = {
  USD: ["XAU/USD", "EUR/USD", "GBP/USD", "USD/JPY", "US100", "US500"],
  EUR: ["EUR/USD", "EUR/GBP", "EUR/JPY", "GER40"],
  GBP: ["GBP/USD", "EUR/GBP", "GBP/JPY", "UK100"],
  JPY: ["USD/JPY", "EUR/JPY", "GBP/JPY", "JPN225"],
  CAD: ["USD/CAD", "CAD/JPY", "EUR/CAD"],
  AUD: ["AUD/USD", "AUD/JPY", "AUD/NZD"],
  NZD: ["NZD/USD", "NZD/JPY", "AUD/NZD"],
  CHF: ["USD/CHF", "EUR/CHF", "CHF/JPY"],
  CNY: ["USD/CNH", "AUD/USD", "COPPER"],
};


/* =========================================================
   VALUE FORMATTERS
========================================================= */

function formatCalendarValue(
  value: string | null | undefined
) {

  if (value == null || value.trim() === "") {
    return "—";
  }

  const raw = value.trim();

  // Treasury auction rate or yield

  const auctionRate = raw.match(
    /high\s+(?:rate|yield)\s*:?\s*([+-]?\d+(?:\.\d+)?%?)/i
  );

  if (auctionRate) {
    return auctionRate[1];
  }

  // Floating-rate Treasury note discount margin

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

function parseEconomicValue(
  value: string | null | undefined
) {

  if (value == null || value.trim() === "") {
    return null;
  }

  const clean = formatCalendarValue(value)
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

    value: number * (multipliers[unit] ?? 1),

    isPercentage: unit === "%",

  };

}


/* =========================================================
   ECONOMIC VALUE COLORS
========================================================= */

function getValueColor(
  value: string | null,
  reference: string | null
) {

  const current = parseEconomicValue(value);

  const previous = parseEconomicValue(reference);

  if (
    !current ||
    !previous ||
    current.isPercentage !== previous.isPercentage
  ) {

    return "text-slate-500";

  }

  if (current.value > previous.value) {

    return "text-emerald-600";

  }

  if (current.value < previous.value) {

    return "text-red-600";

  }

  return "text-slate-600";

}


/* =========================================================
   DATE AND TIME HELPERS
========================================================= */

function getVisitorTimezone() {
  try {
    return (
      Intl.DateTimeFormat()
        .resolvedOptions().timeZone || "UTC"
    );
  } catch {
    return "UTC";
  }
}

function dateKey(
  timestamp: string | number,
  timezone: string
) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(timestamp));

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

function addDays(date: string, days: number) {
  return new Date(
    Date.parse(`${date}T00:00:00Z`) + days * DAY
  )
    .toISOString()
    .slice(0, 10);
}

function startOfWeek(date: string) {
  return addDays(
    date,
    -new Date(`${date}T12:00:00Z`).getUTCDay()
  );
}

function formatTime(
  timestamp: string | number,
  timezone: string
) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(timestamp));
}

function formatDate(
  date: string,
  ar: boolean,
  short = false
) {
  return new Intl.DateTimeFormat(
    ar ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB",
    {
      timeZone: "UTC",
      weekday: short ? undefined : "long",
      day: "numeric",
      month: short ? "short" : "long",
      year: short ? undefined : "numeric",
    }
  ).format(new Date(`${date}T12:00:00Z`));
}

function formatWeekday(
  date: string,
  ar: boolean
) {
  return new Intl.DateTimeFormat(
    ar ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB",
    {
      timeZone: "UTC",
      weekday: ar ? "long" : "short",
    }
  ).format(new Date(`${date}T12:00:00Z`));
}

function getOffset(
  timestamp: number,
  timezone: string
) {
  return (
    new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      timeZoneName: "shortOffset",
    })
      .formatToParts(new Date(timestamp))
      .find((part) => part.type === "timeZoneName")
      ?.value || "GMT"
  ).replace("GMT", "UTC");
}

function getEventDate(
  event: EconomicCalendarEvent,
  timezone: string
) {
  return event.event_datetime
    ? dateKey(event.event_datetime, timezone)
    : event.event_date;
}

/* =========================================================
   COUNTRY FLAG
========================================================= */

function CountryFlag({
  code,
}: {
  code: string;
}) {
  if (!/^[A-Z]{2}$/i.test(code)) return null;

  return (
    <span className="inline-flex h-[16px] w-[23px] shrink-0 overflow-hidden rounded-[3px] border border-slate-200 bg-white">

      <img
        src={`https://flagcdn.com/${code.toLowerCase()}.svg`}
        alt=""
        aria-hidden="true"
        width={23}
        height={16}
        className="h-full w-full object-cover"
        draggable={false}
      />

    </span>
  );
}

/* =========================================================
   IMPORTANCE INDICATOR
========================================================= */

function Importance({
  level,
  ar,
}: {
  level: number;
  ar: boolean;
}) {
  const labels = ar
    ? ["عطلة رسمية", "منخفضة", "متوسطة", "مرتفعة"]
    : ["Holiday", "Low", "Medium", "High"];

  const color =
    level === 3
      ? "bg-rose-500"
      : level === 2
        ? "bg-orange-400"
        : level === 1
          ? "bg-amber-400"
          : "bg-slate-400";

  return (
    <span
      dir="ltr"
      title={labels[level]}
      aria-label={labels[level]}
      className="inline-flex shrink-0 items-end justify-center gap-[2px]"
    >

      {[1, 2, 3].map((item) => (
        <span
          key={item}
          aria-hidden="true"
          className={`w-[4px] rounded-[1.5px] ${
            item <= level ? color : "bg-slate-200"
          }`}
          style={{
            height: `${4 + item * 4}px`,
          }}
        />
      ))}

    </span>
  );
}

/* =========================================================
   ICONS
========================================================= */

function CalendarIcon({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-4 w-4 shrink-0 ${className}`}
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4M17 3v4M3 10h18" />
      <path d="M8 14h2M14 14h2M8 17h2" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path d="M4 7h16M7 12h10M10 17h4" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

/* =========================================================
   COMPACT COUNTDOWN
========================================================= */

function EventCountdown({
  target,
  ar,
}: {
  target: number;
  ar: boolean;
}) {
  const [now, setNow] =
    useState<number | null>(null);

  useEffect(() => {

    setNow(Date.now());

    const interval = window.setInterval(
      () => setNow(Date.now()),
      1000
    );

    return () => window.clearInterval(interval);

  }, []);

  const remaining =
    now === null
      ? 0
      : Math.max(
          0,
          Math.floor((target - now) / 1000)
        );

  const days =
    Math.floor(remaining / 86400);

  const hours =
    Math.floor((remaining % 86400) / 3600);

  const minutes =
    Math.floor((remaining % 3600) / 60);

  const seconds =
    remaining % 60;

  return (
    <div className="flex shrink-0 items-center gap-1.5">

      {days > 0 && (

        <span className="whitespace-nowrap text-[11px] font-bold text-brand-600">

          {days} {ar ? "يوم" : "d"}

        </span>

      )}

      <span
        dir="ltr"
        className="whitespace-nowrap rounded-md bg-blue-50 px-2 py-1.5 text-[12px] font-black tabular-nums text-brand-600 sm:text-[14px]"
      >

        {now === null
          ? "--:--:--"
          : [hours, minutes, seconds]
              .map((value) =>
                String(value).padStart(2, "0")
              )
              .join(":")}

      </span>

    </div>
  );
}

/* =========================================================
   EVENT GUIDE
========================================================= */

function EventGuide({
  event,
  ar,
}: {
  event: EconomicCalendarEvent;
  ar: boolean;
}) {
  if (!event.guide) return null;

  const guide = event.guide;

  const assets =
    event.event_code === "crude_oil_inventories"
      ? guide.affected_assets
      : Array.from(
          new Set([
            ...guide.affected_assets.filter(
              (asset) =>
                asset === event.currency ||
                asset.includes(`${event.currency}/`) ||
                asset.includes(`/${event.currency}`)
            ),
            ...(CURRENCY_ASSETS[event.currency] ?? []),
          ])
        );

  return (
    <div className="min-w-0 max-w-full rounded-lg border border-blue-100 bg-[#f4f8fd] p-3 sm:p-4">

      <h4 className="text-[13px] font-black text-[#102747]">

        {ar
          ? "ما أهمية هذا الخبر؟"
          : "Why does this event matter?"}

      </h4>

      <p className="mt-2 break-words text-[12px] leading-7 text-slate-600 sm:text-[13px]">

        {ar
          ? guide.description_ar
          : guide.description_en}

      </p>

      <h4 className="mt-3 text-[13px] font-black text-brand-600">

        {ar
          ? "التأثير المحتمل على الأسواق"
          : "Potential market impact"}

      </h4>

      <p className="mt-2 break-words text-[12px] leading-7 text-slate-600 sm:text-[13px]">

        {ar
          ? guide.impact_ar
          : guide.impact_en}

      </p>

      {assets.length > 0 && (

        <div className="mt-3 border-t border-blue-100 pt-3">

          <div className="mb-2 text-[11px] font-bold text-slate-500">

            {ar
              ? "الأصول والعملات المرتبطة"
              : "Related currencies and assets"}

          </div>

          <div
            dir="ltr"
            className="flex flex-wrap gap-1.5"
          >

            {assets.map((asset) => (

              <span
                key={asset}
                className="rounded-md border border-blue-100 bg-white px-2 py-1 text-[11px] font-bold text-brand-600"
              >

                {asset}

              </span>

            ))}

          </div>

        </div>

      )}

      {event.source_url &&
        /^https?:\/\//i.test(event.source_url) && (

          <a
            href={event.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-[11px] font-bold text-brand-600 hover:underline"
          >

            {ar ? "مصدر الخبر ↗" : "Event source ↗"}

          </a>

        )}

    </div>
  );
}



function MobileEventValues({
  event,
  ar,
}: {
  event: EconomicCalendarEvent;
  ar: boolean;
}) {

  const values = [
    {
      key: "actual",
      label: ar ? "الفعلي" : "Actual",
      value: formatCalendarValue(event.actual),
      color: getValueColor(
        event.actual,
        event.forecast
      ),
    },
    {
      key: "forecast",
      label: ar ? "المتوقع" : "Forecast",
      value: formatCalendarValue(event.forecast),
      color: getValueColor(
        event.forecast,
        event.previous
      ),
    },
    {
      key: "previous",
      label: ar ? "السابق" : "Previous",
      value: formatCalendarValue(event.previous),
      color: "text-slate-600",
    },
  ];

  return (

    <div className="mt-2 grid w-full min-w-0 grid-cols-3 rounded-md bg-[#f3f6f9] py-2">

      {values.map((item, index) => (

        <div
          key={item.key}
          className={`flex min-w-0 flex-wrap items-center justify-center gap-x-1 gap-y-0.5 px-1 ${
            index > 0
              ? "border-s border-slate-200"
              : ""
          }`}
        >

          <span className="text-[10px] font-medium text-slate-500">

            {item.label}:

          </span>

          <span
            dir="ltr"
            className={`max-w-full break-all text-[13px] font-black leading-5 tabular-nums ${item.color}`}
          >

            {item.value}

          </span>

        </div>

      ))}

    </div>

  );

}


/* =========================================================
   MAIN ECONOMIC CALENDAR
========================================================= */

export default function EconomicCalendarTool({
  language,
  events: initialEvents,
}: EconomicCalendarToolProps) {

  const ar = language === "ar";

  const [events, setEvents] =
    useState<EconomicCalendarEvent[]>(initialEvents);

  const [now, setNow] =
    useState<number | null>(null);

  const [deviceTimezone, setDeviceTimezone] =
    useState("UTC");

  const [selectedTimezone, setSelectedTimezone] =
    useState("auto");

  const [period, setPeriod] =
  useState<Period>("week");

  const [selectedDay, setSelectedDay] =
    useState("");

  const [showFilters, setShowFilters] =
  useState(false);

const [showAllMobileEvents, setShowAllMobileEvents] =
  useState(false);

  const [country, setCountry] =
    useState("all");

  const [currency, setCurrency] =
    useState("all");

  const [importance, setImportance] =
    useState("all");

  const [search, setSearch] =
    useState("");

  const [expandedEvent, setExpandedEvent] =
    useState<string | null>(null);

  /* =======================================================
     AUTOMATIC DATA REFRESH
  ======================================================= */

  useEffect(() => {

    let active = true;
    let refreshing = false;

    let controller: AbortController | null = null;

    async function refreshCalendar() {

      if (
        !active ||
        refreshing ||
        document.visibilityState !== "visible" ||
        !navigator.onLine
      ) {
        return;
      }

      refreshing = true;

      controller = new AbortController();

      const timeout = window.setTimeout(
        () => controller?.abort(),
        15000
      );

      try {

        const response = await fetch(
          "/api/economic-calendar/events",
          {
            signal: controller.signal,
          }
        );

        if (response.status === 304) return;

        if (!response.ok) return;

        const result = await response.json();

        if (
          active &&
          result.success === true &&
          Array.isArray(result.events)
        ) {
          setEvents(result.events);
        }

      } catch (error) {

        if (
          active &&
          !(error instanceof Error &&
            error.name === "AbortError")
        ) {

          console.warn(
            "[Economic Calendar] Refresh failed",
            error
          );

        }

      } finally {

        window.clearTimeout(timeout);

        refreshing = false;

        controller = null;

      }

    }

    const interval = window.setInterval(
      refreshCalendar,
      30000
    );

    document.addEventListener(
      "visibilitychange",
      refreshCalendar
    );

    window.addEventListener(
      "online",
      refreshCalendar
    );

    void refreshCalendar();

    return () => {

      active = false;

      controller?.abort();

      window.clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        refreshCalendar
      );

      window.removeEventListener(
        "online",
        refreshCalendar
      );

    };

  }, []);

  /* =======================================================
     LOCAL TIMEZONE
  ======================================================= */

  useEffect(() => {

    setNow(Date.now());

    setDeviceTimezone(getVisitorTimezone());

    try {

      const saved = localStorage.getItem(
        "ba-economic-calendar-timezone"
      );

      if (
        saved &&
        TIMEZONES.some(([zone]) => zone === saved)
      ) {
        setSelectedTimezone(saved);
      }

    } catch {
      // Local storage is optional.
    }

    const timer = window.setInterval(
      () => setNow(Date.now()),
      15000
    );

    const updateClock = () => setNow(Date.now());

    document.addEventListener(
      "visibilitychange",
      updateClock
    );

    return () => {

      window.clearInterval(timer);

      document.removeEventListener(
        "visibilitychange",
        updateClock
      );

    };

  }, []);

  const timezone =
    selectedTimezone === "auto"
      ? deviceTimezone
      : selectedTimezone;

  function changeTimezone(value: string) {

    setSelectedTimezone(value);

    setExpandedEvent(null);

    try {

      localStorage.setItem(
        "ba-economic-calendar-timezone",
        value
      );

    } catch {
      // Local storage is optional.
    }

  }

  /* =======================================================
     CALENDAR DATES
  ======================================================= */

  const today =
    now === null
      ? null
      : dateKey(now, timezone);

  const yesterday =
    today ? addDays(today, -1) : null;

  const tomorrow =
    today ? addDays(today, 1) : null;

  const availableWeeks = useMemo(
    () =>
      Array.from(
        new Set(
          events.map((event) => event.week_start)
        )
      ).sort(),
    [events]
  );

  const baseDate =
    today ??
    availableWeeks[
      Math.floor(availableWeeks.length / 2)
    ] ??
    null;

  const currentWeekStart =
    baseDate ? startOfWeek(baseDate) : null;

  const lastWeekStart =
    currentWeekStart
      ? addDays(currentWeekStart, -7)
      : null;

  const nextWeekStart =
    currentWeekStart
      ? addDays(currentWeekStart, 7)
      : null;

  const activeDay =
    period === "day"
      ? selectedDay
      : period === "yesterday"
        ? yesterday
        : period === "tomorrow"
          ? tomorrow
          : period === "today"
            ? today
            : null;

  const weekStart =
    activeDay
      ? startOfWeek(activeDay)
      : period === "last_week"
        ? lastWeekStart
        : period === "next_week"
          ? nextWeekStart
          : currentWeekStart;

  const weekEnd =
    weekStart ? addDays(weekStart, 6) : null;

  /* =======================================================
     WEEKLY EVENTS
  ======================================================= */

  const weeklyEvents = useMemo(() => {

    if (!weekStart || !weekEnd) return [];

    return events.filter((event) => {

      const localDay =
        getEventDate(event, timezone);

      return (
        localDay >= weekStart &&
        localDay <= weekEnd
      );

    });

  }, [events, timezone, weekStart, weekEnd]);

  const dayCounts = useMemo(() => {

    const counts = new Map<
      string,
      {
        total: number;
        high: number;
      }
    >();

    for (const event of weeklyEvents) {

      const day =
        getEventDate(event, timezone);

      const count =
        counts.get(day) ?? {
          total: 0,
          high: 0,
        };

      count.total += 1;

      if (event.importance === 3) {
        count.high += 1;
      }

      counts.set(day, count);

    }

    return counts;

  }, [weeklyEvents, timezone]);

  const weekDays = useMemo(() => {

    if (!weekStart) return [];

    return Array.from(
      { length: 7 },
      (_, index) => addDays(weekStart, index)
    );

  }, [weekStart]);

  /* =======================================================
     AVAILABLE FILTERS
  ======================================================= */

  const currencies = useMemo(
    () =>
      Array.from(
        new Set(
          events.map((event) => event.currency)
        )
      ).sort(),
    [events]
  );

  const countries = useMemo(
    () =>
      Array.from(
        new Set(
          events.map((event) => event.country_code)
        )
      ).sort(),
    [events]
  );

  const lastUpdated = useMemo(() => {

    const timestamps = weeklyEvents
      .map((event) =>
        Date.parse(
          event.updated_at || event.created_at
        )
      )
      .filter(Number.isFinite);

    return timestamps.length
      ? Math.max(...timestamps)
      : null;

  }, [weeklyEvents]);

  /* =======================================================
     NEXT HIGH-IMPACT EVENT
  ======================================================= */

  const nextEvent = useMemo(() => {

    if (now === null) return null;

    return (
      events
        .filter(
          (event) =>
            event.importance === 3 &&
            event.time_type === "scheduled" &&
            event.event_datetime &&
            Date.parse(event.event_datetime) > now
        )
        .sort(
          (a, b) =>
            Date.parse(a.event_datetime!) -
            Date.parse(b.event_datetime!)
        )[0] ?? null
    );

  }, [events, now]);

  /* =======================================================
     FILTER EVENTS
  ======================================================= */

  const filteredEvents = useMemo(() => {

    const query =
      search.trim().toLowerCase();

    return weeklyEvents.filter((event) => {

      const localDay =
        getEventDate(event, timezone);

      if (
        activeDay &&
        localDay !== activeDay
      ) {
        return false;
      }

      if (
        country !== "all" &&
        event.country_code !== country
      ) {
        return false;
      }

      if (
        currency !== "all" &&
        event.currency !== currency
      ) {
        return false;
      }

      if (
        importance !== "all" &&
        event.importance !== Number(importance)
      ) {
        return false;
      }

      if (query) {

        const countryName =
          COUNTRIES[event.country_code] ??
          ["", ""];

        const text = [
          event.event_name_ar,
          event.event_name_en,
          event.currency,
          ...countryName,
        ]
          .join(" ")
          .toLowerCase();

        if (!text.includes(query)) {
          return false;
        }

      }

      return true;

    });

  }, [
    weeklyEvents,
    timezone,
    activeDay,
    country,
    currency,
    importance,
    search,
  ]);

  /* =======================================================
     GROUP EVENTS BY LOCAL DATE
  ======================================================= */

  const groupedEvents = useMemo(() => {

    const groups = new Map<
      string,
      EconomicCalendarEvent[]
    >();

    for (const event of filteredEvents) {

      const day =
        getEventDate(event, timezone);

      if (!groups.has(day)) {
        groups.set(day, []);
      }

      groups.get(day)!.push(event);

    }

    return Array.from(groups.entries())
      .sort(([a], [b]) =>
        a.localeCompare(b)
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

          return (
            first - second ||
            a.sort_order - b.sort_order
          );

        }),

      ] as const);

  }, [filteredEvents, timezone]);

  /* =======================================================
     DAILY EDUCATIONAL GUIDES
  ======================================================= */

  const dailyGuides = useMemo(() => {

    if (!today) return [];

    const unique = new Map<
      string,
      EconomicCalendarEvent
    >();

    for (const event of events) {

      if (
        !event.guide ||
        event.importance !== 3 ||
        getEventDate(event, timezone) !== today
      ) {
        continue;
      }

      const key =
        `${event.currency}-${event.event_code}`;

      if (!unique.has(key)) {
        unique.set(key, event);
      }

    }

    return Array.from(unique.values());

  }, [events, today, timezone]);

  /* =======================================================
     FILTER CONTROLS
  ======================================================= */

  function resetFilters() {

    setCountry("all");
    setCurrency("all");
    setImportance("all");
    setSearch("");
    setExpandedEvent(null);

  }

  function changePeriod(value: Period) {

  setPeriod(value);
  setExpandedEvent(null);
  setShowAllMobileEvents(false);

}

  const filterCount =
    Number(country !== "all") +
    Number(currency !== "all") +
    Number(importance !== "all") +
    Number(search.trim() !== "");

  
  const hasFilters =
    filterCount > 0;

  /* =======================================================
     MOBILE EVENTS — COMPACT VIEW
  ======================================================= */

  const mobileGroupedEvents = useMemo(() => {

    // Show all matching results when filters are active
    // or when a specific day has been selected.

    if (
      showAllMobileEvents ||
      hasFilters ||
      activeDay
    ) {
      return groupedEvents;
    }

    // Previous week: show the last two available days.

    if (period === "last_week") {
      return groupedEvents.slice(-2);
    }

    // Next week: show the first two available days.

    if (period === "next_week") {
      return groupedEvents.slice(0, 2);
    }

    // Current week: show today and tomorrow.

    if (today && tomorrow) {

      const upcomingGroups = groupedEvents.filter(
        ([date]) =>
          date >= today &&
          date <= tomorrow
      );

      if (upcomingGroups.length > 0) {
        return upcomingGroups;
      }

      // If there are no events today or tomorrow,
      // show the nearest upcoming days in this week.

      const nextAvailableGroups = groupedEvents.filter(
        ([date]) => date >= today
      );

      if (nextAvailableGroups.length > 0) {
        return nextAvailableGroups.slice(0, 2);
      }

      // If the week's events have already ended,
      // show the last two available days.

      return groupedEvents.slice(-2);

    }

    return groupedEvents.slice(0, 2);

  }, [
    groupedEvents,
    showAllMobileEvents,
    hasFilters,
    activeDay,
    period,
    today,
    tomorrow,
  ]);

  const mobileVisibleCount =
    mobileGroupedEvents.reduce(
      (total, [, items]) =>
        total + items.length,
      0
    );

  const mobileHiddenCount =
    Math.max(
      0,
      filteredEvents.length - mobileVisibleCount
    );


  const selectClass =
    "h-9 w-full min-w-0 max-w-full rounded-md border border-slate-200 bg-white px-2.5 text-[12px] font-semibold text-[#102747] outline-none transition focus:border-brand-500 focus:ring-1 focus:ring-brand-100";

  const periods: {
  value: Period;
  label: string;
}[] = [
  {
    value: "last_week",
    label: ar ? "الأسبوع الماضي" : "Last Week",
  },
  {
    value: "week",
    label: ar ? "الأسبوع الحالي" : "This Week",
  },
  {
    value: "next_week",
    label: ar ? "الأسبوع القادم" : "Next Week",
  },
];

  /* =======================================================
     EVENT LABELS
  ======================================================= */

  function getTimeLabel(
    event: EconomicCalendarEvent
  ) {

    if (event.time_type === "all_day") {
      return ar ? "طوال اليوم" : "All day";
    }

    if (event.time_type === "tentative") {
      return ar ? "غير محدد" : "Tentative";
    }

    return event.event_datetime
      ? formatTime(event.event_datetime, timezone)
      : "—";

  }

  function getEventName(
    event: EconomicCalendarEvent
  ) {
    return ar
      ? event.event_name_ar
      : event.event_name_en;
  }

  function getCountryName(code: string) {
    return COUNTRIES[code]?.[ar ? 0 : 1] ?? code;
  }

  function isPast(
    event: EconomicCalendarEvent
  ) {
    return Boolean(
      now !== null &&
      event.time_type === "scheduled" &&
      event.event_datetime &&
      Date.parse(event.event_datetime) <= now
    );
  }

  /* =======================================================
     RENDER
  ======================================================= */

  return (

    <div
      dir={ar ? "rtl" : "ltr"}
      className="w-full min-w-0 max-w-full space-y-3"
    >

      {/* ===============================================
          MAIN ECONOMIC CALENDAR
      =============================================== */}

      <section
        id="economic-events-table"
        className="w-full min-w-0 max-w-full scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white"
      >

        {/* =============================================
            COMPACT TABLE HEADER
        ============================================= */}

        <div className="border-b border-slate-200 px-3 py-2.5 sm:px-4">

          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">

            <h2 className="flex min-w-0 items-center gap-1.5 text-[15px] font-black text-[#102747] sm:text-[19px]">

              <CalendarIcon className="text-brand-600" />

              {ar
                ? "الأخبار الاقتصادية"
                : "Economic Calendar"}

            </h2>

            <span className="shrink-0 text-[11px] font-semibold text-slate-500">

              {filteredEvents.length}

              {" "}

              {ar ? "حدث" : "events"}

            </span>

          </div>

          <div className="mt-2 flex min-w-0 flex-wrap items-center justify-between gap-2">

            <div className="text-[11px] font-semibold text-slate-600">

              {activeDay ? (

                formatDate(activeDay, ar)

              ) : weekStart && weekEnd ? (

                `${formatDate(
                  weekStart,
                  ar,
                  true
                )} — ${formatDate(
                  weekEnd,
                  ar,
                  true
                )} ${weekEnd.slice(0, 4)}`

              ) : (

                ar ? "التقويم الاقتصادي" : "Economic Calendar"

              )}

            </div>

            <div className="flex min-w-0 max-w-full items-center gap-1.5">

              <ClockIcon />

              <select
                aria-label={
                  ar ? "المنطقة الزمنية" : "Time zone"
                }
                value={selectedTimezone}
                onChange={(event) =>
                  changeTimezone(event.target.value)
                }
                className={`${selectClass} !h-8 max-w-[160px] flex-1 !text-[11px] sm:max-w-[190px]`}
              >

                <option value="auto">

                  {ar
                    ? "التوقيت المحلي"
                    : "Local time"}

                </option>

                {TIMEZONES.map(
                  ([zone, nameAr, nameEn]) => (

                    <option
                      key={zone}
                      value={zone}
                    >

                      {ar ? nameAr : nameEn}

                    </option>

                  )
                )}

              </select>

              <span
                dir="ltr"
                className="shrink-0 whitespace-nowrap text-[10px] font-bold tabular-nums text-brand-600"
              >

                {now === null
                  ? "—"
                  : getOffset(now, timezone)}

              </span>

            </div>

          </div>

        </div>

        {/* =============================================
            PERIOD SELECTOR
        ============================================= */}

        <div className="border-b border-slate-200 bg-[#f8fafc] px-2.5 py-2 sm:px-4">

          <div className="grid w-full min-w-0 grid-cols-3 gap-1.5">

            {periods.map((item) => (

              <button
                key={item.value}
                type="button"
                aria-pressed={period === item.value}
                onClick={() =>
                  changePeriod(item.value)
                }
                className={`min-h-9 min-w-0 rounded-md px-1 py-1.5 text-[11px] font-bold leading-5 transition sm:text-[12px] lg:min-h-[42px] lg:text-[14px] ${
                  period === item.value
                    ? "bg-brand-600 text-white"
                    : "text-slate-600 hover:bg-white hover:text-brand-600"
                }`}
              >

                {item.label}

              </button>

            ))}

          </div>

        </div>

        {/* =============================================
            COMPACT WEEK DAYS — NO HORIZONTAL SCROLL
        ============================================= */}

        {weekDays.length > 0 && (

          <div className="hidden border-b border-slate-200 bg-white px-2.5 py-2 sm:px-4 md:block">

            <div className="grid w-full min-w-0 grid-cols-7 gap-1 sm:gap-2">

              {weekDays.map((day) => {

                const count =
                  dayCounts.get(day) ?? {
                    total: 0,
                    high: 0,
                  };

                const active =
                  activeDay === day;

                const isToday =
                  today === day;

                return (

                  <button
                    key={day}
                    type="button"
                    aria-pressed={active}
                    aria-label={
                      formatDate(day, ar)
                    }
                    title={
                      formatDate(day, ar)
                    }
                    onClick={() => {

  setSelectedDay(day);

  setPeriod("day");

  setExpandedEvent(null);

  setShowAllMobileEvents(false);

}}

                    
                    className={`relative min-w-0 rounded-md border px-0.5 py-1.5 text-center transition sm:px-2 sm:py-2 ${
                      active
                        ? "border-brand-500 bg-brand-50"
                        : "border-slate-200 bg-white hover:border-blue-300"
                    }`}
                  >

                    <div className="truncate text-[9px] font-medium text-slate-500 sm:text-[11px]">

                      {formatWeekday(day, ar)}

                    </div>

                    <div className={`mt-0.5 text-[15px] font-black leading-5 tabular-nums sm:text-[18px] ${
                      active
                        ? "text-brand-600"
                        : "text-[#102747]"
                    }`}>

                      {Number(day.slice(8, 10))}

                    </div>

                    <div className="mt-0.5 flex min-w-0 items-center justify-center gap-1">

                      {count.high > 0 && (

                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />

                      )}

                      <span className="text-[9px] font-medium text-slate-500 sm:text-[10px]">

                        {count.total}

                        <span className="hidden sm:inline">

                          {" "}

                          {ar ? "أخبار" : "events"}

                        </span>

                      </span>

                    </div>

                    {isToday && (

                      <span className="absolute end-1 top-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />

                    )}

                  </button>

                );

              })}

            </div>

          </div>

        )}

        {/* =============================================
            FILTER TOOLBAR
        ============================================= */}

        <div className="border-b border-slate-200 bg-white px-2.5 py-2 sm:px-4">

          {/* MOBILE QUICK FILTERS */}

          <div className="grid min-w-0 grid-cols-2 gap-2 lg:hidden">

            <select
              aria-label={
                ar ? "أهمية الأخبار" : "Event importance"
              }
              value={importance}
              onChange={(event) =>
                setImportance(event.target.value)
              }
              className={selectClass}
            >

              <option value="all">

                {ar ? "جميع الأخبار" : "All events"}

              </option>

              <option value="3">

                {ar ? "الأخبار المهمة" : "High impact"}

              </option>

              <option value="2">

                {ar ? "متوسطة الأهمية" : "Medium impact"}

              </option>

              <option value="1">

                {ar ? "منخفضة الأهمية" : "Low impact"}

              </option>

              <option value="0">

                {ar ? "العطلات الرسمية" : "Holidays"}

              </option>

            </select>

            <button
              type="button"
              aria-expanded={showFilters}
              aria-controls="economic-calendar-filters"
              onClick={() =>
                setShowFilters((previous) => !previous)
              }
              className="flex h-9 min-w-0 items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 text-[12px] font-bold text-[#102747]"
            >

              <FilterIcon />

              {ar ? "الفلاتر" : "Filters"}

              {filterCount > 0 && (

                <span className="flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-brand-600 px-1 text-[9px] text-white">

                  {filterCount}

                </span>

              )}

              <span className="text-brand-600">

                {showFilters ? "−" : "+"}

              </span>

            </button>

          </div>

          {/* FULL FILTERS */}

          <div
            id="economic-calendar-filters"
            className={`min-w-0 grid-cols-2 gap-2 lg:!mt-0 lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)] ${
              showFilters
                ? "mt-2 grid"
                : "hidden"
            }`}
          >

            <div className="relative col-span-2 min-w-0 lg:col-span-1">

              <span className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-400">

                <SearchIcon />

              </span>

              <input
                type="search"
                value={search}
                aria-label={
                  ar ? "البحث عن خبر" : "Search events"
                }
                placeholder={
                  ar
                    ? "ابحث عن خبر اقتصادي..."
                    : "Search economic events..."
                }
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                className={`${selectClass} !ps-9`}
              />

            </div>

            <select
              aria-label={
                ar ? "الدولة" : "Country"
              }
              value={country}
              onChange={(event) =>
                setCountry(event.target.value)
              }
              className={selectClass}
            >

              <option value="all">

                {ar ? "جميع الدول" : "All countries"}

              </option>

              {countries.map((item) => (

                <option
                  key={item}
                  value={item}
                >

                  {getCountryName(item)}

                </option>

              ))}

            </select>

            <select
              aria-label={
                ar ? "العملة" : "Currency"
              }
              value={currency}
              onChange={(event) =>
                setCurrency(event.target.value)
              }
              className={selectClass}
            >

              <option value="all">

                {ar ? "جميع العملات" : "All currencies"}

              </option>

              {currencies.map((item) => (

                <option
                  key={item}
                  value={item}
                >

                  {item}

                </option>

              ))}

            </select>

            <select
              aria-label={
                ar ? "أهمية الأخبار" : "Event importance"
              }
              value={importance}
              onChange={(event) =>
                setImportance(event.target.value)
              }
              className={`${selectClass} hidden lg:block`}
            >

              <option value="all">

                {ar
                  ? "جميع درجات الأهمية"
                  : "All impacts"}

              </option>

              <option value="3">

                {ar ? "مرتفعة الأهمية" : "High impact"}

              </option>

              <option value="2">

                {ar ? "متوسطة الأهمية" : "Medium impact"}

              </option>

              <option value="1">

                {ar ? "منخفضة الأهمية" : "Low impact"}

              </option>

              <option value="0">

                {ar ? "العطلات الرسمية" : "Holidays"}

              </option>

            </select>

          </div>

          {hasFilters && (

            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 text-[11px] font-bold text-brand-600 hover:underline"
            >

              {ar
                ? "إعادة ضبط الفلاتر"
                : "Reset filters"}

            </button>

          )}

        </div>

        {/* =============================================
            IMPORTANCE LEGEND
        ============================================= */}

        <div className="hidden items-center justify-between gap-3 border-b border-slate-200 px-4 py-2 sm:flex">

          <div className="flex flex-wrap items-center gap-4">

            {[3, 2, 1].map((level) => (

              <span
                key={level}
                className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500"
              >

                <Importance
                  level={level}
                  ar={ar}
                />

                {ar
                  ? level === 3
                    ? "مرتفعة"
                    : level === 2
                      ? "متوسطة"
                      : "منخفضة"
                  : level === 3
                    ? "High"
                    : level === 2
                      ? "Medium"
                      : "Low"}

              </span>

            ))}

          </div>

          {lastUpdated !== null && (

            <span className="text-[10px] text-slate-500">

              {ar
                ? "آخر تعديل للبيانات: "
                : "Data last changed: "}

              <time
                dateTime={
                  new Date(lastUpdated).toISOString()
                }
              >

                {formatDate(
                  dateKey(lastUpdated, timezone),
                  ar,
                  true
                )}

                {" · "}

                {formatTime(lastUpdated, timezone)}

              </time>

            </span>

          )}

        </div>

        {/* =============================================
            DESKTOP TABLE
        ============================================= */}

        {groupedEvents.length > 0 && (

          <div className="hidden w-full min-w-0 max-w-full overflow-x-auto md:block">

            <table className="w-full min-w-[680px] table-fixed border-collapse">

              <colgroup>

                <col className="w-[9%]" />
                <col className="w-[11%]" />
                <col className="w-[7%]" />
                <col className="w-[43%]" />
                <col className="w-[10%]" />
                <col className="w-[10%]" />
                <col className="w-[10%]" />

              </colgroup>

              <thead className="bg-[#102747] text-white">

                <tr className="text-[12px] font-bold">

                  <th
                    scope="col"
                    className="px-2 py-3 text-center"
                  >

                    {ar ? "الوقت" : "Time"}

                  </th>

                  <th
                    scope="col"
                    className="px-2 py-3 text-center"
                  >

                    {ar ? "العملة" : "Currency"}

                  </th>

                  <th
                    scope="col"
                    className="px-2 py-3 text-center"
                  >

                    {ar ? "الأهمية" : "Impact"}

                  </th>

                  <th
                    scope="col"
                    className="px-3 py-3 text-start"
                  >

                    {ar
                      ? "الحدث الاقتصادي"
                      : "Economic event"}

                  </th>

                  <th
                    scope="col"
                    className="px-2 py-3 text-center"
                  >

                    {ar ? "الفعلي" : "Actual"}

                  </th>

                  <th
                    scope="col"
                    className="px-2 py-3 text-center"
                  >

                    {ar ? "المتوقع" : "Forecast"}

                  </th>

                  <th
                    scope="col"
                    className="px-2 py-3 text-center"
                  >

                    {ar ? "السابق" : "Previous"}

                  </th>

                </tr>

              </thead>

              {groupedEvents.map(([date, items]) => (

                <tbody key={date}>

                  {/* DATE GROUP */}

                  <tr className="border-b border-blue-100 bg-[#eaf1f9]">

                    <th
                      scope="rowgroup"
                      colSpan={7}
                      className="px-3 py-2 text-start"
                    >

                      <div className="flex items-center justify-between gap-2">

                        <div className="flex items-center gap-2 text-[12px] font-black text-[#102747]">

                          <CalendarIcon className="text-brand-600" />

                          {formatDate(date, ar)}

                          {date === today && (

                            <span className="rounded bg-brand-600 px-2 py-0.5 text-[9px] text-white">

                              {ar ? "اليوم" : "Today"}

                            </span>

                          )}

                        </div>

                        <span className="text-[10px] font-medium text-slate-500">

                          {items.length}

                          {" "}

                          {ar ? "أحداث" : "events"}

                        </span>

                      </div>

                    </th>

                  </tr>

                  {/* EVENT ROWS */}

                  {items.map((event, index) => {

                    const expanded =
                      expandedEvent === event.event_key;

                    const past =
                      isPast(event);

                    return (

                      <Fragment key={event.event_key}>

                        <tr className={`border-b border-slate-100 transition hover:bg-blue-50/60 ${
                          index % 2 === 0
                            ? "bg-white"
                            : "bg-[#f8fafc]"
                        }`}>

                          {/* TIME */}

                          <td className="px-2 py-2.5 text-center">

                            <span
                              dir="ltr"
                              className={`text-[12px] font-bold tabular-nums ${
                                past
                                  ? "text-slate-400"
                                  : "text-[#102747]"
                              }`}
                            >

                              {getTimeLabel(event)}

                            </span>

                          </td>

                          {/* CURRENCY */}

                          <td className="px-2 py-2.5">

                            <div className="flex items-center justify-center gap-1.5">

                              <CountryFlag
                                code={event.country_code}
                              />

                              <span
                                dir="ltr"
                                className="text-[12px] font-bold text-[#102747]"
                              >

                                {event.currency}

                              </span>

                            </div>

                          </td>

                          {/* IMPORTANCE */}

                          <td className="px-2 py-2.5 text-center">

                            <Importance
                              level={event.importance}
                              ar={ar}
                            />

                          </td>

                          {/* EVENT NAME */}

                          <td className="min-w-0 px-3 py-2.5">

                            {event.guide ? (

                              <button
                                type="button"
                                aria-expanded={expanded}
                                onClick={() =>
                                  setExpandedEvent(
                                    expanded
                                      ? null
                                      : event.event_key
                                  )
                                }
                                className="flex w-full min-w-0 items-center justify-between gap-2 text-start hover:text-brand-600"
                              >

                                <span className={`min-w-0 break-words text-[13px] leading-6 ${
                                  event.importance === 3
                                    ? "font-bold text-[#102747]"
                                    : "font-medium text-slate-700"
                                }`}>

                                  {getEventName(event)}

                                </span>

                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[13px] font-bold text-brand-600">

                                  {expanded ? "−" : "+"}

                                </span>

                              </button>

                            ) : (

                              <span className={`break-words text-[13px] leading-6 ${
                                event.importance === 3
                                  ? "font-bold text-[#102747]"
                                  : "font-medium text-slate-700"
                              }`}>

                                {getEventName(event)}

                              </span>

                            )}

                          </td>

                          {/* ACTUAL */}

                          <td
                            dir="ltr"
                            className={`break-words px-2 py-2.5 text-center text-[13px] font-black tabular-nums ${getValueColor(
                              event.actual,
                              event.forecast
                            )}`}
                          >

                            {formatCalendarValue(
                              event.actual
                            )}

                          </td>

                          {/* FORECAST */}

                          <td
                            dir="ltr"
                            className={`break-words px-2 py-2.5 text-center text-[13px] font-bold tabular-nums ${getValueColor(
                              event.forecast,
                              event.previous
                            )}`}
                          >

                            {formatCalendarValue(
                              event.forecast
                            )}

                          </td>

                          {/* PREVIOUS */}

                          <td
                            dir="ltr"
                            className="break-words px-2 py-2.5 text-center text-[13px] font-medium tabular-nums text-slate-500"
                          >

                            {formatCalendarValue(
                              event.previous
                            )}

                          </td>

                        </tr>

                        {expanded && event.guide && (

                          <tr>

                            <td
                              colSpan={7}
                              className="p-3"
                            >

                              <EventGuide
                                event={event}
                                ar={ar}
                              />

                            </td>

                          </tr>

                        )}

                      </Fragment>

                    );

                  })}

                </tbody>

              ))}

            </table>

          </div>

        )}

               {/* =============================================
            MOBILE ECONOMIC EVENTS
        ============================================= */}

        <div
          id="mobile-economic-events"
          className="w-full min-w-0 max-w-full md:hidden"
        >

          {mobileGroupedEvents.map(([date, items]) => (

            <div
              key={date}
              className="w-full min-w-0 max-w-full"
            >

              {/* DATE HEADER */}

              <div className="flex min-w-0 items-center justify-between gap-2 border-y border-[#203b5c] bg-[#102747] px-3 py-3">

                <div className="flex min-w-0 items-center gap-2">

                  <CalendarIcon className="text-blue-200" />

                  <h3 className="min-w-0 text-[12px] font-black leading-6 text-white">

                    {formatDate(date, ar)}

                  </h3>

                  {date === today && (

                    <span className="shrink-0 rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-bold text-white">

                      {ar ? "اليوم" : "Today"}

                    </span>

                  )}

                </div>

                <span className="shrink-0 text-[11px] font-medium text-blue-100">

                  {items.length}

                  {" "}

                  {ar ? "أخبار" : "events"}

                </span>

              </div>

              {/* MOBILE EVENT ROWS */}

              {items.map((event, index) => {

                const expanded =
                  expandedEvent === event.event_key;

                return (

                  <article
                    key={event.event_key}
                    className={`w-full min-w-0 max-w-full border-b border-slate-200 px-2.5 py-2.5 ${
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-[#fafbfd]"
                    }`}
                  >

                    {/* TIME, CURRENCY AND IMPORTANCE */}

                    <div className="flex min-w-0 items-center justify-between gap-2">

                      <div className="flex min-w-0 items-center gap-1.5">

                        <CountryFlag
                          code={event.country_code}
                        />

                        <span
                          dir="ltr"
                          className="text-[12px] font-black text-[#102747]"
                        >

                          {event.currency}

                        </span>

                        <Importance
                          level={event.importance}
                          ar={ar}
                        />

                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">

                        {isPast(event) && (

                          <span
                            title={
                              ar
                                ? "مضى الموعد"
                                : "Time passed"
                            }
                            className="h-1.5 w-1.5 rounded-full bg-slate-300"
                          />

                        )}

                        <span
                          dir="ltr"
                          className={`text-[13px] font-bold tabular-nums ${
                            isPast(event)
                              ? "text-slate-400"
                              : "text-brand-600"
                          }`}
                        >

                          {getTimeLabel(event)}

                        </span>

                      </div>

                    </div>

                    {/* EVENT NAME */}

                    {event.guide ? (

                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() =>
                          setExpandedEvent(
                            expanded
                              ? null
                              : event.event_key
                          )
                        }
                        className="mt-1.5 flex w-full min-w-0 max-w-full items-center justify-between gap-2 text-start"
                      >

                        <span className={`min-w-0 break-words text-[14px] leading-[1.6] ${
                          event.importance === 3
                            ? "font-bold text-[#102747]"
                            : "font-medium text-slate-700"
                        }`}>

                          {getEventName(event)}

                        </span>

                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[14px] font-bold text-brand-600">

                          {expanded ? "−" : "+"}

                        </span>

                      </button>

                    ) : (

                      <h4 className={`mt-1.5 min-w-0 break-words text-[14px] leading-[1.6] ${
                        event.importance === 3
                          ? "font-bold text-[#102747]"
                          : "font-medium text-slate-700"
                      }`}>

                        {getEventName(event)}

                      </h4>

                    )}

                    {/* ACTUAL / FORECAST / PREVIOUS */}

                    <MobileEventValues
                      event={event}
                      ar={ar}
                    />

                    {/* EXPANDED EVENT GUIDE */}

                    {expanded && event.guide && (

                      <div className="mt-3 min-w-0 max-w-full">

                        <EventGuide
                          event={event}
                          ar={ar}
                        />

                      </div>

                    )}

                  </article>

                );

              })}

            
            </div>

          ))}


          {/* ===========================================
              MOBILE — SHOW MORE EVENTS
          =========================================== */}

          {!hasFilters &&
            !activeDay &&
            mobileHiddenCount > 0 && (

              <div className="border-t border-slate-200 bg-white px-3 py-3">

                <p className="mb-2 text-center text-[11px] font-medium text-slate-500">

                  {ar
                    ? `عرض ${mobileVisibleCount} من أصل ${filteredEvents.length} حدث اقتصادي`
                    : `Showing ${mobileVisibleCount} of ${filteredEvents.length} economic events`}

                </p>

                <button
                  type="button"
                  aria-expanded={showAllMobileEvents}
                  aria-controls="mobile-economic-events"
                  onClick={() =>
                    setShowAllMobileEvents(true)
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-[#edf4fc] px-3 py-3 text-[13px] font-black text-brand-600 transition hover:bg-blue-100"
                >

                  {ar
                    ? `عرض المزيد من الأخبار (${mobileHiddenCount})`
                    : `Show more events (${mobileHiddenCount})`}

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0"
                  >

                    <path d="m6 9 6 6 6-6" />

                  </svg>

                </button>

              </div>

            )}


          {/* MOBILE — COLLAPSE EVENTS */}

          {showAllMobileEvents &&
            !hasFilters &&
            !activeDay &&
            groupedEvents.length > 1 && (

              <div className="border-t border-slate-200 bg-white px-3 py-3">

                <button
                  type="button"
                  onClick={() => {

                    setShowAllMobileEvents(false);

                    document
                      .getElementById("economic-events-table")
                      ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });

                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-[13px] font-bold text-brand-600"
                >

                  {ar
                    ? "عرض مختصر للأخبار"
                    : "Show fewer events"}

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0"
                  >

                    <path d="m6 15 6-6 6 6" />

                  </svg>

                </button>

              </div>

            )}

        </div>

        {/* =============================================
            EMPTY STATE
        ============================================= */}


        {groupedEvents.length === 0 && (

          <div className="px-4 py-8 text-center sm:py-12">

            <CalendarIcon className="mx-auto !h-8 !w-8 text-slate-300" />

            <h3 className="mt-3 text-[14px] font-bold text-[#102747]">

              {hasFilters
                ? ar
                  ? "لا توجد أخبار مطابقة للفلاتر"
                  : "No events match your filters"
                : ar
                  ? "لا توجد أخبار متاحة لهذه الفترة"
                  : "No events available for this period"}

            </h3>

            <p className="mt-2 text-[12px] leading-6 text-slate-500">

              {ar
                ? "يمكنك تغيير الفترة الزمنية أو عرض جميع أخبار الأسبوع."
                : "Choose another period or view the weekly calendar."}

            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2">

              {hasFilters && (

                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-md border border-slate-200 px-3 py-2 text-[11px] font-bold text-brand-600"
                >

                  {ar
                    ? "إعادة ضبط الفلاتر"
                    : "Reset filters"}

                </button>

              )}

              <button
                type="button"
                onClick={() => {

                  resetFilters();

                  changePeriod("week");

                }}
                className="rounded-md bg-brand-600 px-4 py-2 text-[11px] font-bold text-white"
              >

                {ar
                  ? "عرض أخبار هذا الأسبوع"
                  : "View this week's events"}

              </button>

              <button
                type="button"
                onClick={() => {

                  resetFilters();

                  changePeriod("next_week");

                }}
                className="rounded-md border border-slate-200 px-3 py-2 text-[11px] font-bold text-brand-600"
              >

                {ar
                  ? "الأسبوع القادم"
                  : "Next week"}

              </button>

            </div>

          </div>

        )}

        {/* =============================================
            COMPACT TABLE FOOTER
        ============================================= */}

        
        <div className="min-w-0 border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 sm:px-4">

          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold">

              <span className="flex items-center gap-1.5 text-emerald-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />

                {ar ? "أعلى من المرجع" : "Above reference"}
              </span>

              <span className="flex items-center gap-1.5 text-red-600">
                <span className="h-2 w-2 rounded-full bg-red-500" />

                {ar ? "أقل من المرجع" : "Below reference"}
              </span>

              <span className="flex items-center gap-1.5 text-slate-500">
                <span className="h-2 w-2 rounded-full bg-slate-400" />

                {ar ? "محايد أو غير متاح" : "Neutral or unavailable"}
              </span>

            </div>

            {lastUpdated !== null && (

              <span className="text-[11px] font-medium text-slate-500">

                {ar ? "آخر تعديل للبيانات: " : "Data last changed: "}

                {formatDate(
                  dateKey(lastUpdated, timezone),
                  ar,
                  true
                )}

                {" · "}

                {formatTime(lastUpdated, timezone)}

              </span>

            )}

          </div>

          <details className="mt-2 border-t border-slate-200 pt-2">

            <summary className="cursor-pointer text-[11px] font-bold text-brand-600">

              {ar
                ? "معلومات البيانات وطريقة قراءة النتائج"
                : "Data information and reading guide"}

            </summary>

            <div className="mt-2 space-y-2 text-[11px] leading-6 text-slate-500">

              <p>
                {ar
                  ? "تُقارن النتائج الفعلية بالتوقعات، والتوقعات بالقراءات السابقة. ولا تشير الألوان بالضرورة إلى اتجاه حركة السوق."
                  : "Actual values are compared with forecasts, and forecasts with previous readings. Colors do not necessarily indicate market direction."}
              </p>

              <p>
                {ar
                  ? "يتم التحقق من البيانات بصورة دورية. وقد تتغير المواعيد والتوقعات أو تتأخر بعض النتائج الفعلية."
                  : "Data is checked periodically. Release times and forecasts may change, and actual results may be delayed."}
              </p>

              <p>
                {ar ? "مزود البيانات: " : "Data provider: "}

                <a
                  href="https://www.financecalendar.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-brand-600 hover:underline"
                >
                  Finance Calendar
                </a>

                {" — "}

                {ar
                  ? "الترجمة والشروحات: بروكر العرب"
                  : "Translations and guides: Broker Alarab"}

              </p>

            </div>

          </details>

        </div>
</section>

      {/* ===============================================
          NEXT IMPORTANT ECONOMIC EVENT
          BELOW THE MAIN CALENDAR
      =============================================== */}

      {nextEvent && now !== null && (

        <section className="w-full min-w-0 max-w-full rounded-xl border border-slate-200 bg-white p-3 sm:px-4">

          <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex min-w-0 flex-1 items-start gap-2">

              <CountryFlag
                code={nextEvent.country_code}
              />

              <div className="min-w-0">

                <div className="flex items-center gap-1.5 text-[10px] font-bold text-brand-600">

                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />

                  {ar
                    ? "الخبر المهم القادم"
                    : "Next high-impact event"}

                </div>

                <h3 className="mt-0.5 break-words text-[13px] font-bold leading-6 text-[#102747] sm:text-[14px]">

                  {getEventName(nextEvent)}

                </h3>

                <div className="mt-0.5 text-[10px] font-medium text-slate-500">

                  {formatDate(
                    getEventDate(nextEvent, timezone),
                    ar,
                    true
                  )}

                  {" · "}

                  {getTimeLabel(nextEvent)}

                  {" · "}

                  {nextEvent.currency}

                </div>

              </div>

            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">

              <span className="text-[10px] font-medium text-slate-500">

                {ar
                  ? "الوقت المتبقي"
                  : "Time remaining"}

              </span>

              <EventCountdown
                target={
                  Date.parse(
                    nextEvent.event_datetime!
                  )
                }
                ar={ar}
              />

            </div>

          </div>

        </section>

      )}

      {/* ===============================================
          CENTRAL BANK INTEREST RATES
          RESERVED FOR VERIFIED DATA
      =============================================== */}

      {/* ===============================================
          TODAY'S ECONOMIC EVENT GUIDES
      =============================================== */}

      {dailyGuides.length > 0 && (

        <section className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white">

          <div className="border-b border-slate-200 bg-[#f8fafc] p-3 sm:p-4">

            <h2 className="text-[17px] font-black leading-7 text-[#102747] sm:text-[21px]">

              {ar
                ? "أهم الأخبار الاقتصادية اليوم"
                : "Today's Key Economic Events"}

            </h2>

            <p className="mt-1 text-[12px] leading-6 text-slate-500">

              {ar
                ? "شرح أبرز المؤشرات الاقتصادية وتأثيرها المحتمل على العملات والذهب والأسواق المالية."
                : "Understand major economic releases and their potential impact on currencies, gold and financial markets."}

            </p>

          </div>

          <div className="grid min-w-0 grid-cols-1 gap-2.5 p-3 lg:grid-cols-2">

            {dailyGuides.map((event) => (

              <details
                key={
                  `${event.currency}-${event.event_code}`
                }
                className="group min-w-0 max-w-full rounded-lg border border-slate-200 bg-white"
              >

                <summary className="flex min-w-0 cursor-pointer list-none items-center justify-between gap-3 p-3 [&::-webkit-details-marker]:hidden">

                  <div className="min-w-0 flex-1">

                    <div className="flex items-center gap-2">

                      <CountryFlag
                        code={event.country_code}
                      />

                      <span className="text-[11px] font-bold text-[#102747]">

                        {event.currency}

                      </span>

                      <Importance
                        level={event.importance}
                        ar={ar}
                      />

                    </div>

                    <h3 className="mt-1.5 break-words text-[13px] font-bold leading-6 text-[#102747]">

                      {getEventName(event)}

                    </h3>

                    <span className="text-[11px] font-medium text-brand-600">

                      {getTimeLabel(event)}

                    </span>

                  </div>

                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-600 transition group-open:rotate-45">

                    +

                  </span>

                </summary>

                <div className="min-w-0 border-t border-slate-100 p-2.5">

                  <EventGuide
                    event={event}
                    ar={ar}
                  />

                </div>

              </details>

            ))}

          </div>

        </section>

      )}

    </div>

  );

}
