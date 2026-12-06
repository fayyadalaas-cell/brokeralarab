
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
      color: "text-[#25364d]",
    },
  ];

  return (

    <div className="mt-2 grid w-full min-w-0 grid-cols-3 overflow-hidden rounded-lg border border-slate-200/80 bg-white/80">

      {values.map((item, index) => (

        <div
          key={item.key}
          className={`flex min-w-0 flex-col items-center justify-center gap-0.5 px-1.5 py-1.5 ${
            index > 0
              ? "border-s border-slate-200/80"
              : ""
          }`}
        >

          <span className="text-[10px] font-semibold leading-4 text-slate-500">

            {item.label}

          </span>

          <span
            dir="ltr"
            className={`max-w-full break-words text-center text-[14px] font-black leading-5 tabular-nums ${
              item.value === "—"
                ? "text-slate-400"
                : item.color
            }`}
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
     WEEK PRESENTATION & UPCOMING EVENT
  ======================================================= */

  const weeklyHighImpactCount = useMemo(
    () =>
      weeklyEvents.filter(
        (event) => event.importance === 3
      ).length,
    [weeklyEvents]
  );

  const upcomingEvent = useMemo(() => {
    if (now === null) return null;

    return (
      filteredEvents
        .filter(
          (event) =>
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
  }, [filteredEvents, now]);

  const upcomingEventKey =
    upcomingEvent?.event_key ?? null;

      const weekRangeLabel = useMemo(() => {

    if (!weekStart || !weekEnd) return "";

    const start = new Date(
      `${weekStart}T12:00:00Z`
    );

    const end = new Date(
      `${weekEnd}T12:00:00Z`
    );

    const sameYear =
      start.getUTCFullYear() ===
      end.getUTCFullYear();

    const sameMonth =
      sameYear &&
      start.getUTCMonth() ===
        end.getUTCMonth();

    /* ENGLISH DATE RANGE — HYDRATION SAFE */

    if (!ar) {

      const months = [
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

      const startDay = start.getUTCDate();
      const endDay = end.getUTCDate();

      const startMonth = months[start.getUTCMonth()];
      const endMonth = months[end.getUTCMonth()];

      const startYear = start.getUTCFullYear();
      const endYear = end.getUTCFullYear();

      if (sameMonth) {

        return `${startDay} – ${endDay} ${endMonth} ${endYear}`;

      }

      if (sameYear) {

        return `${startDay} ${startMonth} – ${endDay} ${endMonth} ${endYear}`;

      }

      return `${startDay} ${startMonth} ${startYear} – ${endDay} ${endMonth} ${endYear}`;

    }

    /* ARABIC DATE RANGE */

    const locale = "ar-SA-u-ca-gregory-nu-latn";

    const fullFormatter = new Intl.DateTimeFormat(
      locale,
      {
        timeZone: "UTC",
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );

    if (sameMonth) {

      return `من ${start.getUTCDate()} إلى ${fullFormatter.format(end)}`;

    }

    if (sameYear) {

      const shortFormatter =
        new Intl.DateTimeFormat(locale, {
          timeZone: "UTC",
          day: "numeric",
          month: "long",
        });

      return `من ${shortFormatter.format(start)} إلى ${fullFormatter.format(end)}`;

    }

    return `من ${fullFormatter.format(start)} إلى ${fullFormatter.format(end)}`;

  }, [weekStart, weekEnd, ar]);

  const displayedWeekPeriod: Period =
    weekStart === lastWeekStart
      ? "last_week"
      : weekStart === nextWeekStart
        ? "next_week"
        : "week";

    const weekHeading =
    displayedWeekPeriod === "last_week"
      ? ar
        ? "أخبار الفوركس للأسبوع الماضي"
        : "Last Week's Forex News"
      : displayedWeekPeriod === "next_week"
        ? ar
          ? "أخبار الفوركس للأسبوع القادم"
          : "Next Week's Forex News"
        : ar
          ? "أخبار الفوركس لهذا الأسبوع"
          : "Forex News This Week";

  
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
        className="w-full min-w-0 max-w-full scroll-mt-24 rounded-[16px] border border-slate-200 bg-white shadow-[0_12px_38px_rgba(15,23,42,0.065)] sm:rounded-[22px]"
      >

                  {/* =============================================
            PREMIUM WEEKLY CALENDAR HEADER
        ============================================= */}

                {/* =============================================
            MOBILE WEEKLY CALENDAR HEADER
        ============================================= */}

        <div className="overflow-hidden rounded-t-[16px] border-b border-blue-100 bg-[linear-gradient(135deg,#ffffff_0%,#edf4fc_100%)] px-3 py-3 md:hidden">

          {/* WEEK TITLE AND DATE */}

          <div className="text-center">

            <h2 className="flex items-center justify-center gap-1.5 text-[16px] font-black leading-6 text-[#102747]">

              <CalendarIcon className="text-brand-600" />

              {weekHeading}

            </h2>

            <div className="mt-0.5 text-[16px] font-black leading-7 text-[#174b88]">

              {weekRangeLabel}

            </div>

            {activeDay && (

              <div className="mt-1 text-[11px] font-bold text-slate-600">

                {formatDate(activeDay, ar)}

              </div>

            )}

          </div>

          {/* COMPACT WEEKLY STATISTICS */}

          <div className="mt-2 flex items-center justify-center gap-3">

            <div className="flex items-center gap-1.5">

              <span className="text-[16px] font-black tabular-nums text-[#174b88]">

                {weeklyEvents.length}

              </span>

              <span className="text-[11px] font-bold text-slate-600">

                {ar ? "أحداث الأسبوع" : "Weekly events"}

              </span>

            </div>

            <span className="h-4 w-px bg-blue-200" />

            <div className="flex items-center gap-1.5">

              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />

              <span className="text-[16px] font-black tabular-nums text-rose-600">

                {weeklyHighImpactCount}

              </span>

              <span className="text-[11px] font-bold text-slate-600">

                {ar ? "أخبار مهمة" : "High impact"}

              </span>

            </div>

          </div>

        </div>

        {/* =============================================
            DESKTOP AND TABLET WEEKLY HEADER
        ============================================= */}

        <div className="relative hidden overflow-hidden rounded-t-[16px] border-b border-blue-200 bg-[linear-gradient(250deg,#ffffff_0%,#f4f8fd_55%,#e7f1fc_100%)] px-3 py-3 sm:rounded-t-[22px] sm:px-5 sm:py-4 md:block">

          <div className="absolute inset-y-0 start-0 w-1 bg-gradient-to-b from-[#3185df] to-[#164b91]" />

          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">

            {/* WEEK TITLE */}

            <div className="min-w-0 text-start md:ps-5 lg:ps-7">

              <h2 className="flex items-center gap-2 text-[17px] font-black leading-[1.5] text-[#102747] sm:text-[22px] lg:text-[25px]">

                <CalendarIcon className="text-brand-600" />

                {weekHeading}

              </h2>

              <div className="mt-0.5 ps-6 text-[16px] font-black leading-7 text-brand-600 sm:text-[20px] lg:text-[23px]">

  {weekRangeLabel}

</div>

              {activeDay && (

                <div className="mt-1 text-[11px] font-bold text-slate-600">

                  {ar ? "اليوم المختار: " : "Selected day: "}

                  {formatDate(activeDay, ar)}

                </div>

              )}

            </div>

            {/* WEEKLY STATISTICS */}

            <div className="flex shrink-0 items-center overflow-hidden rounded-xl border border-blue-100 bg-white shadow-[0_3px_12px_rgba(15,23,42,0.06)]">

              <div className="min-w-[85px] px-3 py-2 text-center sm:min-w-[110px] sm:px-4">

                <div className="text-[20px] font-black leading-7 tabular-nums text-brand-600 sm:text-[25px]">

                  {weeklyEvents.length}

                </div>

                <div className="text-[10px] font-bold text-slate-600 sm:text-[11px]">

                  {ar ? "أحداث الأسبوع" : "Weekly events"}

                </div>

              </div>

              <div className="min-w-[85px] border-s border-slate-200 px-3 py-2 text-center sm:min-w-[110px] sm:px-4">

                <div className="text-[20px] font-black leading-7 tabular-nums text-rose-600 sm:text-[25px]">

                  {weeklyHighImpactCount}

                </div>

                <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-slate-600 sm:text-[11px]">

                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />

                  {ar ? "أخبار مهمة" : "High impact"}

                </div>

              </div>

            </div>

          </div>

          {/* TIMEZONE & DATA UPDATE */}

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-blue-100 pt-2.5">

            <div className="flex min-w-0 items-center gap-2 text-slate-600">

              <ClockIcon />

              <select
                aria-label={
                  ar ? "المنطقة الزمنية" : "Time zone"
                }
                value={selectedTimezone}
                onChange={(event) =>
                  changeTimezone(event.target.value)
                }
                className={`${selectClass} !h-8 max-w-[180px] !text-[11px]`}
              >

                <option value="auto">

                  {ar ? "التوقيت المحلي" : "Local time"}

                </option>

                {TIMEZONES.map(
                  ([zone, nameAr, nameEn]) => (

                    <option key={zone} value={zone}>

                      {ar ? nameAr : nameEn}

                    </option>

                  )
                )}

              </select>

              <span
                dir="ltr"
                className="shrink-0 text-[11px] font-black tabular-nums text-brand-600"
              >

                {now === null
                  ? "—"
                  : getOffset(now, timezone)}

              </span>

            </div>

            {lastUpdated !== null && (

              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold text-slate-600 sm:text-[11px]">

                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />

                {ar
                  ? "آخر تعديل للبيانات:"
                  : "Data last changed:"}

                <time
                  dateTime={
                    new Date(lastUpdated).toISOString()
                  }
                  className="font-bold text-slate-700"
                >

                  {formatDate(
                    dateKey(lastUpdated, timezone),
                    ar,
                    true
                  )}

                  {" · "}

                  {formatTime(lastUpdated, timezone)}

                </time>

              </div>

            )}

          </div>

        </div>

        

                      {/* =============================================
            PERIOD SELECTOR
        ============================================= */}

        <div className="border-b border-slate-200 bg-[#f1f5f9] px-2 py-1.5 md:px-2.5 md:py-2.5 md:sm:px-5">

          <div className="grid w-full min-w-0 grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-white p-1 md:gap-1.5 md:rounded-xl">

            {periods.map((item) => {

              const active =
                displayedWeekPeriod === item.value;

              return (

                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    changePeriod(item.value)
                  }
                  className={`min-h-8 min-w-0 rounded-md px-1 py-1.5 text-[11px] font-black leading-5 transition md:min-h-9 md:rounded-lg md:py-2 md:text-[13px] lg:min-h-[42px] lg:text-[14px] ${
                    active
                      ? "bg-[linear-gradient(135deg,#123967_0%,#2059a4_100%)] text-white shadow-[0_3px_10px_rgba(29,78,145,0.18)]"
                      : "text-slate-600 hover:bg-blue-50 hover:text-brand-600"
                  }`}
                >

                  {item.label}

                </button>

              );

            })}

          </div>

        </div>

                {/* =============================================
            PREMIUM WEEK DAYS
            DESKTOP AND TABLET ONLY
        ============================================= */}

        {weekDays.length > 0 && (

          <div className="hidden border-b border-slate-200 bg-[#f8fafc] px-3 py-2.5 sm:px-4 md:block">

            <div className="grid w-full min-w-0 grid-cols-7 gap-1.5 lg:gap-2">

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
                    aria-current={
                      isToday ? "date" : undefined
                    }
                    aria-label={formatDate(day, ar)}
                    title={formatDate(day, ar)}
                    onClick={() => {

                      if (active) {

                        setSelectedDay("");

                        changePeriod(
                          displayedWeekPeriod
                        );

                        return;

                      }

                      setSelectedDay(day);

                      setPeriod("day");

                      setExpandedEvent(null);

                      setShowAllMobileEvents(false);

                    }}
                    className={`relative min-w-0 overflow-hidden rounded-lg border px-1 py-2 text-center transition lg:px-2 ${
                      active
                        ? "border-brand-500 bg-brand-50 ring-1 ring-brand-500 shadow-sm"
                        : isToday
                          ? "border-blue-300 bg-[#eaf3ff] shadow-sm"
                          : "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50"
                    }`}
                  >

                    {(active || isToday) && (

                      <span className="absolute inset-x-0 top-0 h-[3px] bg-brand-500" />

                    )}

                    <div className={`truncate text-[11px] font-bold lg:text-[12px] ${
                      active || isToday
                        ? "text-brand-600"
                        : "text-slate-600"
                    }`}>

                      {formatWeekday(day, ar)}

                    </div>

                    <div className={`mt-0.5 text-[19px] font-black leading-6 tabular-nums lg:text-[22px] ${
                      active || isToday
                        ? "text-brand-600"
                        : "text-[#102747]"
                    }`}>

                      {Number(day.slice(8, 10))}

                    </div>

                    <div className="mt-1 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">

                      <span className="text-[10px] font-semibold text-slate-500 lg:text-[11px]">

                        {count.total}

                        {" "}

                        {ar ? "أخبار" : "events"}

                      </span>

                      {count.high > 0 && (

                        <span className="inline-flex items-center gap-1 text-[9px] font-black text-rose-600 lg:text-[10px]">

                          <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />

                          {count.high}

                          {" "}

                          {ar ? "مهمة" : "high"}

                        </span>

                      )}

                    </div>

                    {isToday && (

                      <span className="absolute end-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-500" />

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
            MOBILE TIMEZONE & LAST UPDATE
        ============================================= */}

        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-slate-200 bg-[#f8fafc] px-2.5 py-1.5 md:hidden">

          <div className="flex min-w-0 items-center gap-1.5 text-slate-500">

            <ClockIcon />

            <select
              aria-label={
                ar ? "المنطقة الزمنية" : "Time zone"
              }
              value={selectedTimezone}
              onChange={(event) =>
                changeTimezone(event.target.value)
              }
              className="h-8 w-[110px] min-w-0 rounded-md border border-slate-200 bg-white px-1.5 text-[11px] font-bold text-[#102747] outline-none focus:border-brand-500"
            >

              <option value="auto">

                {ar ? "التوقيت المحلي" : "Local time"}

              </option>

              {TIMEZONES.map(
                ([zone, nameAr, nameEn]) => (

                  <option key={zone} value={zone}>

                    {ar ? nameAr : nameEn}

                  </option>

                )
              )}

            </select>

            <span
              dir="ltr"
              className="shrink-0 text-[10px] font-black tabular-nums text-brand-600"
            >

              {now === null
                ? "—"
                : getOffset(now, timezone)}

            </span>

          </div>

          {lastUpdated !== null && (

            <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500">

              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />

              {ar ? "آخر تعديل:" : "Updated:"}

              <time
                dateTime={
                  new Date(lastUpdated).toISOString()
                }
                title={formatDate(
                  dateKey(lastUpdated, timezone),
                  ar,
                  true
                )}
                className="font-bold tabular-nums text-slate-700"
              >

                {formatTime(lastUpdated, timezone)}

              </time>

            </div>

          )}

        </div>

                {/* =============================================
            IMPORTANCE LEGEND & RESULTS
        ============================================= */}

        <div className="hidden items-center justify-between gap-3 border-b border-slate-200 bg-[#f8fafc] px-5 py-2.5 sm:flex">

          <div className="flex flex-wrap items-center gap-4">

            {[3, 2, 1].map((level) => (

              <span
                key={level}
                className={`flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-bold ${
                  level === 3
                    ? "bg-rose-50 text-rose-700"
                    : level === 2
                      ? "bg-orange-50 text-orange-700"
                      : "bg-amber-50 text-amber-700"
                }`}
              >

                <Importance
                  level={level}
                  ar={ar}
                />

                {ar
                  ? level === 3
                    ? "مرتفعة الأهمية"
                    : level === 2
                      ? "متوسطة الأهمية"
                      : "منخفضة الأهمية"
                  : level === 3
                    ? "High impact"
                    : level === 2
                      ? "Medium impact"
                      : "Low impact"}

              </span>

            ))}

          </div>

          <div className="shrink-0 text-[11px] font-bold text-slate-500">

            {ar
              ? `عرض ${filteredEvents.length} حدث اقتصادي`
              : `Showing ${filteredEvents.length} economic events`}

          </div>

        </div>

                    {/* =============================================
            PREMIUM DESKTOP ECONOMIC CALENDAR
        ============================================= */}

        {groupedEvents.length > 0 && (

          <div className="hidden w-full min-w-0 max-w-full md:block">

            <table className="w-full table-fixed border-separate border-spacing-0">

              <colgroup>

                <col className="w-[9%]" />

                <col className="w-[9%]" />

                <col className="w-[7%]" />

                <col className="w-[39%]" />

                <col className="w-[12%]" />

                <col className="w-[12%]" />

                <col className="w-[12%]" />

              </colgroup>

              {/* =========================================
                  TABLE HEADING
              ========================================= */}

              <thead className="sticky top-[72px] z-20 bg-[linear-gradient(270deg,#071c34_0%,#0b3157_55%,#0d426f_100%)] text-white shadow-[0_4px_12px_rgba(15,23,42,0.18)]">

                <tr className="text-[12px] font-black lg:text-[14px]">

                  <th
                    scope="col"
                    className="border-b border-white/10 px-2 py-3.5 text-center"
                  >

                    {ar ? "الوقت" : "Time"}

                  </th>

                  <th
                    scope="col"
                    className="border-b border-white/10 px-2 py-3.5 text-center"
                  >

                    {ar ? "العملة" : "Currency"}

                  </th>

                  <th
                    scope="col"
                    className="border-b border-white/10 px-1 py-3.5 text-center"
                  >

                    {ar ? "الأهمية" : "Impact"}

                  </th>

                  <th
                    scope="col"
                    className="border-b border-white/10 px-3 py-3.5 text-start lg:px-4"
                  >

                    {ar
                      ? "الحدث الاقتصادي"
                      : "Economic event"}

                  </th>

                  <th
                    scope="col"
                    className="border-b border-s border-white/10 px-1 py-3.5 text-center"
                  >

                    {ar ? "الفعلي" : "Actual"}

                  </th>

                  <th
                    scope="col"
                    className="border-b border-s border-white/10 px-1 py-3.5 text-center"
                  >

                    {ar ? "المتوقع" : "Forecast"}

                  </th>

                  <th
                    scope="col"
                    className="border-b border-s border-white/10 px-1 py-3.5 text-center"
                  >

                    {ar ? "السابق" : "Previous"}

                  </th>

                </tr>

              </thead>

              {/* =========================================
                  DAILY GROUPS
              ========================================= */}

              {groupedEvents.map(([date, items]) => {

                const isToday =
                  date === today;

                const highCount =
                  items.filter(
                    (event) =>
                      event.importance === 3
                  ).length;

                return (

                  <tbody key={date}>

                    {/* =================================
                        DAILY SECTION HEADER
                    ================================= */}

                    <tr>

                      <th
                        scope="rowgroup"
                        colSpan={7}
                        className={`border-b px-3 py-3 text-start lg:px-4 ${
                          isToday
                            ? "border-blue-300 bg-[#d3e5fb]"
                            : "border-[#c9d6e5] bg-[#e0e9f3]"
                        }`}
                      >

                        <div className="flex items-center justify-between gap-3">

                          {/* DATE */}

                          <div className="flex min-w-0 items-center gap-2.5">

                            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                              isToday
                                ? "bg-white text-brand-600"
                                : "bg-[#cedbea] text-[#244d77]"
                            }`}>

                              <CalendarIcon />

                            </span>

                            <span className="text-[13px] font-black leading-6 text-[#102747] lg:text-[15px]">

                              {formatDate(date, ar)}

                            </span>

                            {isToday && (

                              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#174b88] px-2.5 py-1 text-[10px] font-black text-white">

                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />

                                {ar ? "اليوم" : "Today"}

                              </span>

                            )}

                          </div>

                          {/* DAILY STATISTICS */}

                          <div className="flex shrink-0 items-center gap-2 lg:gap-3">

                            {highCount > 0 && (

                              <span className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-[#fff0f2] px-2 py-1 text-[10px] font-black text-rose-700 lg:text-[11px]">

                                <span className="h-1.5 w-1.5 rounded-full bg-rose-600" />

                                {highCount}

                                {" "}

                                {ar
                                  ? "أخبار مهمة"
                                  : "high impact"}

                              </span>

                            )}

                            <span className="rounded-md border border-white/70 bg-white/70 px-2.5 py-1 text-[11px] font-bold text-slate-600">

                              {items.length}

                              {" "}

                              {ar ? "أحداث" : "events"}

                            </span>

                          </div>

                        </div>

                      </th>

                    </tr>

                    {/* =================================
                        ECONOMIC EVENT ROWS
                    ================================= */}

                    {items.map((event, index) => {

                      const expanded =
                        expandedEvent ===
                        event.event_key;

                      const past =
                        isPast(event);

                      const isUpcoming =
                        event.event_key ===
                        upcomingEventKey;

                      const isHighImpact =
                        event.importance === 3;

                      /* ROW BACKGROUND */

                      const rowBackground =
                        isUpcoming
                          ? "bg-[#e2efff] hover:bg-[#d7e9ff]"
                          : isHighImpact
                            ? "bg-[#fff0f2] hover:bg-[#ffe6eb]"
                            : index % 2 === 0
                              ? "bg-white hover:bg-[#edf5ff]"
                              : "bg-[#f5f8fc] hover:bg-[#edf5ff]";

                      /* ROW BORDER */

                      const rowBorder =
                        isUpcoming
                          ? "border-b border-blue-300 shadow-[inset_0_1px_0_#93baf0]"
                          : isHighImpact
                            ? "border-b border-rose-200"
                            : "border-b border-[#dce4ee]";

                      /* EVENT TITLE */

                      const eventTitleClass =
                        `min-w-0 break-words text-[13px] leading-[1.65] lg:text-[15px] ${
                          isUpcoming
                            ? "font-black text-[#164b91]"
                            : isHighImpact
                              ? "font-black text-[#102747]"
                              : "font-semibold text-[#334155]"
                        }`;

                      /* VALUE COLORS */

                      const actualColor =
                        formatCalendarValue(
                          event.actual
                        ) === "—"
                          ? "text-slate-400"
                          : getValueColor(
                              event.actual,
                              event.forecast
                            ).replace(
                              "text-slate-500",
                              "text-slate-800"
                            ).replace(
                              "text-slate-600",
                              "text-slate-800"
                            );

                      const forecastColor =
                        formatCalendarValue(
                          event.forecast
                        ) === "—"
                          ? "text-slate-400"
                          : getValueColor(
                              event.forecast,
                              event.previous
                            ).replace(
                              "text-slate-500",
                              "text-slate-800"
                            ).replace(
                              "text-slate-600",
                              "text-slate-800"
                            );

                      return (

                        <Fragment key={event.event_key}>

                          <tr
                            id={`desktop-event-${event.event_key}`}
                            className={`scroll-mt-32 transition-colors duration-150 ${rowBackground}`}
                          >

                            {/* =========================
                                TIME
                            ========================= */}

                            <td className={`relative px-1.5 py-3 text-center align-middle lg:px-2 lg:py-3.5 ${rowBorder}`}>

                              {(isUpcoming ||
                                isHighImpact) && (

                                <span className={`absolute inset-y-0 start-0 w-1 ${
                                  isUpcoming
                                    ? "bg-[#2471df]"
                                    : "bg-[#e11d48]"
                                }`} />

                              )}

                              <div className="flex flex-col items-center justify-center gap-1">

                                <span
                                  dir="ltr"
                                  className={`text-[12px] font-extrabold tabular-nums lg:text-[14px] ${
                                    isUpcoming
                                      ? "text-blue-700"
                                      : past
                                        ? "text-slate-400"
                                        : "text-[#102747]"
                                  }`}
                                >

                                  {getTimeLabel(event)}

                                </span>

                                {isUpcoming && (

                                  <span className="inline-flex items-center gap-1 rounded-md bg-[#2471df] px-2 py-0.5 text-[9px] font-black text-white shadow-sm lg:text-[10px]">

                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />

                                    {ar ? "القادم" : "Next"}

                                  </span>

                                )}

                              </div>

                            </td>

                            {/* =========================
                                CURRENCY
                            ========================= */}

                            <td className={`px-1 py-3 text-center align-middle lg:px-2 ${rowBorder}`}>

                              <div className="flex items-center justify-center gap-1.5">

                                <CountryFlag
                                  code={event.country_code}
                                />

                                <span
                                  dir="ltr"
                                  className="text-[12px] font-black text-[#102747] lg:text-[13px]"
                                >

                                  {event.currency}

                                </span>

                              </div>

                            </td>

                            {/* =========================
                                IMPORTANCE
                            ========================= */}

                            <td className={`px-1 py-3 text-center align-middle ${rowBorder}`}>

                              <span className={`inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg ${
                                isHighImpact
                                  ? "border border-rose-200 bg-rose-100"
                                  : ""
                              }`}>

                                <Importance
                                  level={event.importance}
                                  ar={ar}
                                />

                              </span>

                            </td>

                            {/* =========================
                                EVENT NAME
                            ========================= */}

                            <td className={`min-w-0 px-3 py-3 text-start align-middle lg:px-4 lg:py-3.5 ${rowBorder}`}>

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
                                  className="inline-flex max-w-full items-center gap-2 text-start transition hover:text-brand-600"
                                >

                                  <span className={eventTitleClass}>

                                    {getEventName(event)}

                                  </span>

                                  <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[13px] font-black transition lg:h-[22px] lg:w-[22px] ${
                                    expanded
                                      ? "border-brand-500 bg-brand-600 text-white"
                                      : "border-blue-200 bg-[#eaf2fc] text-brand-600 hover:border-brand-400 hover:bg-blue-100"
                                  }`}>

                                    {expanded ? "−" : "+"}

                                  </span>

                                </button>

                              ) : (

                                <span className={eventTitleClass}>

                                  {getEventName(event)}

                                </span>

                              )}

                            </td>

                            {/* =========================
                                ACTUAL VALUE
                            ========================= */}

                            <td className={`border-s border-slate-200/60 px-1.5 py-3 text-center align-middle lg:px-2 ${rowBorder}`}>

                              <span
                                dir="ltr"
                                className={`inline-block max-w-full break-words text-[13px] font-black leading-6 tabular-nums lg:text-[15px] ${actualColor}`}
                              >

                                {formatCalendarValue(
                                  event.actual
                                )}

                              </span>

                            </td>

                            {/* =========================
                                FORECAST VALUE
                            ========================= */}

                            <td className={`border-s border-slate-200/60 px-1.5 py-3 text-center align-middle lg:px-2 ${rowBorder}`}>

                              <span
                                dir="ltr"
                                className={`inline-block max-w-full break-words text-[13px] font-extrabold leading-6 tabular-nums lg:text-[15px] ${forecastColor}`}
                              >

                                {formatCalendarValue(
                                  event.forecast
                                )}

                              </span>

                            </td>

                                                        {/* =========================
                                PREVIOUS VALUE
                            ========================= */}

                            <td className={`border-s border-slate-200/60 px-1.5 py-3 text-center align-middle lg:px-2 ${rowBorder}`}>

                              <span
                                dir="ltr"
                                className={`inline-block max-w-full break-words text-[13px] font-bold leading-6 tabular-nums lg:text-[15px] ${
                                  formatCalendarValue(
                                    event.previous
                                  ) === "—"
                                    ? "text-slate-400"
                                    : "text-[#25364d]"
                                }`}
                              >

                                {formatCalendarValue(
                                  event.previous
                                )}

                              </span>

                                                        </td>

                          </tr>

                          {/* =========================
                              EXPANDED EVENT GUIDE
                          ========================= */}

                          {expanded && event.guide && (

                            <tr className="bg-[#edf5ff]">

                              <td
                                colSpan={7}
                                className="border-b border-blue-200 p-3 lg:p-4"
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

                );

              })}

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

          {mobileGroupedEvents.map(([date, items]) => {

            const isToday =
              date === today;

            return (

              <div
                key={date}
                className="w-full min-w-0 max-w-full"
              >

                {/* MOBILE DATE HEADER */}

                <div className={`flex min-w-0 items-center justify-between gap-2 border-y px-3 py-3 ${
                  isToday
                    ? "border-blue-700 bg-[#174b88]"
                    : "border-[#203b5c] bg-[#102747]"
                }`}>

                  <div className="flex min-w-0 items-center gap-2">

                    <CalendarIcon className="text-blue-200" />

                    <h3 className="min-w-0 text-[12px] font-black leading-6 text-white">

                      {formatDate(date, ar)}

                    </h3>

                    {isToday && (

                      <span className="shrink-0 rounded-md bg-white/15 px-1.5 py-0.5 text-[10px] font-bold text-white">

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
                    expandedEvent ===
                    event.event_key;

                  const isUpcoming =
                    event.event_key ===
                    upcomingEventKey;

                  const isHighImpact =
                    event.importance === 3;

                  const past =
                    isPast(event);

                  return (

                    <article
                      id={`mobile-event-${event.event_key}`}
                      key={event.event_key}
                      className={`relative w-full min-w-0 max-w-full scroll-mt-28 border-b px-2.5 py-2.5 ${
                        isUpcoming
                          ? "border-blue-200 bg-[#eaf4ff]"
                          : isHighImpact
                            ? "border-rose-100 bg-[#fff6f7]"
                            : index % 2 === 0
                              ? "border-slate-200 bg-white"
                              : "border-slate-200 bg-[#fafbfd]"
                      }`}
                    >

                      {(isUpcoming ||
                        isHighImpact) && (

                        <span className={`absolute inset-y-0 start-0 w-[3px] ${
                          isUpcoming
                            ? "bg-blue-500"
                            : "bg-rose-400"
                        }`} />

                      )}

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

                          {isUpcoming && (

                            <span className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-1.5 py-0.5 text-[9px] font-black text-white">

                              <span className="h-1.5 w-1.5 rounded-full bg-white motion-safe:animate-pulse" />

                              {ar
                                ? "القادم"
                                : "Next"}

                            </span>

                          )}

                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">

                          {past && (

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
                            className={`text-[13px] font-black tabular-nums ${
                              past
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
                            isUpcoming
                              ? "font-black text-blue-800"
                              : isHighImpact
                                ? "font-extrabold text-[#102747]"
                                : "font-medium text-slate-700"
                          }`}>

                            {getEventName(event)}

                          </span>

                          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[14px] font-black ${
                            expanded
                              ? "bg-brand-600 text-white"
                              : "bg-blue-50 text-brand-600"
                          }`}>

                            {expanded ? "−" : "+"}

                          </span>

                        </button>

                      ) : (

                        <h4 className={`mt-1.5 min-w-0 break-words text-[14px] leading-[1.6] ${
                          isUpcoming
                            ? "font-black text-blue-800"
                            : isHighImpact
                              ? "font-extrabold text-[#102747]"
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

                      {/* EXPANDED GUIDE */}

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

            );

          })}

          {/* MOBILE — SHOW MORE EVENTS */}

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

                  <span aria-hidden="true">↓</span>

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
                      .getElementById(
                        "economic-events-table"
                      )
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

                  <span aria-hidden="true">↑</span>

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
