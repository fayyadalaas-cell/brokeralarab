"use client";

import MarketWeather from "./MarketWeather";
import EconomicHeatmap from "./EconomicHeatmap";
import CalendarFilters from "./CalendarFilters";
import EconomicEventsTable from "./EconomicEventsTable";
import EventDetails from "./EventDetails";
import { buildMarketWeather } from "@/lib/economic-calendar/market-weather-engine";
import MarketImpact from "./MarketImpact";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type {
  CalendarApiResponse,
  CalendarPeriod,
  CalendarFiltersState,
  EconomicCalendarV2Props,
} from "./calendar-types";

import {
  DEFAULT_TIMEZONE,
  DEFAULT_FILTERS,
  getVisitorTimezone,
  isValidTimezone,
  getCalendarPeriod,
  getWeeklyEvents,
  filterCalendarEvents,
  groupEventsByDate,
  getNextEvent,
  formatWeekRange,
  formatTime,
  formatDate,
  dateKey,
  getTimezoneOffset,
} from "./calendar-utils";

import {
  getCalendarTranslations,
  CALENDAR_TIMEZONES,
} from "./calendar-translations";

/* =========================================================
   BROKER ALARAB
   ECONOMIC CALENDAR V2
========================================================= */

const API_URL =
  "/api/economic-calendar/v2/events";

const REFRESH_INTERVAL = 30_000;

const REQUEST_TIMEOUT = 15_000;

const TIMEZONE_STORAGE_KEY =
  "ba-economic-calendar-timezone";

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function EconomicCalendarV2({
  language,
  initialData,
  initialNow,
}: EconomicCalendarV2Props) {

  const ar = language === "ar";

  const t = getCalendarTranslations(language);

  /* =======================================================
     DATA STATE
  ======================================================= */

  const [data, setData] =
    useState<CalendarApiResponse | null>(
      initialData ?? null
    );

  const [loading, setLoading] =
    useState(!initialData);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [now, setNow] =
  useState<number | null>(
    initialNow ?? null
  );

  /* =======================================================
     TIMEZONE STATE
  ======================================================= */

  const [deviceTimezone, setDeviceTimezone] =
    useState(DEFAULT_TIMEZONE);

  const [selectedTimezone, setSelectedTimezone] =
    useState("auto");

  const timezone =
    selectedTimezone === "auto"
      ? deviceTimezone
      : selectedTimezone;

  /* =======================================================
     CALENDAR CONTROLS
  ======================================================= */

  const [period, setPeriod] =
    useState<CalendarPeriod>("this_week");

  const [selectedDay, setSelectedDay] =
    useState("");

  const [selectedHour, setSelectedHour] =
    useState<number | null>(null);

  const [filters, setFilters] =
    useState<CalendarFiltersState>({
      ...DEFAULT_FILTERS,
    });

  const [selectedEventKey, setSelectedEventKey] =
  useState<string | null>(null);

const [tableDay, setTableDay] =
  useState<string>("auto");

const [tablePage, setTablePage] =
  useState<number | null>(null);

const [weeklyPageSize, setPageSize] =
  useState(8);

useEffect(() => {

  function updatePageSize() {

    const width = window.innerWidth;

    setPageSize(
      width < 640
        ? 8
        : width < 1280
          ? 12
          : 15
    );

  }

  updatePageSize();

  window.addEventListener("resize", updatePageSize);

  return () =>
    window.removeEventListener("resize", updatePageSize);

}, []);

  /* =======================================================
     REQUEST MANAGEMENT
  ======================================================= */

  const requestRef =
    useRef<AbortController | null>(null);

  const etagRef =
    useRef<string | null>(null);

  const mountedRef =
    useRef(false);

  /* =======================================================
     REFRESH CALENDAR DATA
  ======================================================= */

  const refreshCalendar = useCallback(
    async (manual = false) => {

      if (

        !mountedRef.current ||

        requestRef.current ||

        !navigator.onLine ||

        (
          !manual &&
          document.visibilityState !== "visible"
        )

      ) {

        return;

      }

      const controller = new AbortController();

      requestRef.current = controller;

      setRefreshing(true);

      const timeout = window.setTimeout(
        () => controller.abort(),
        REQUEST_TIMEOUT
      );

      try {

        const headers: Record<string, string> = {};

        if (etagRef.current) {

          headers["If-None-Match"] =
            etagRef.current;

        }

        const response = await fetch(
          API_URL,
          {
            headers,
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (
          !mountedRef.current ||
          controller.signal.aborted
        ) {

          return;

        }

        if (response.status === 304) {

          setError(null);

          return;

        }

        if (!response.ok) {

          throw new Error(
            `Calendar HTTP ${response.status}`
          );

        }

        const result =
          await response.json();

        if (

          result.success !== true ||

          result.version !== 2 ||

          !Array.isArray(result.events) ||

          !result.info?.weeks ||

          !result.marketWeather

        ) {

          throw new Error(
            "Invalid calendar response"
          );

        }

        if (

          !mountedRef.current ||

          controller.signal.aborted

        ) {

          return;

        }

        etagRef.current =
          response.headers.get("etag");

        setData(result as CalendarApiResponse);

        setError(null);

      } catch (requestError) {

        if (

          mountedRef.current &&

          requestRef.current === controller

        ) {

          setError("refresh_failed");

        }

      } finally {

        window.clearTimeout(timeout);

        if (
          requestRef.current === controller
        ) {

          requestRef.current = null;

          if (mountedRef.current) {

            setLoading(false);

            setRefreshing(false);

          }

        }

      }

    },
    []
  );

  /* =======================================================
     AUTOMATIC REFRESH
  ======================================================= */

  useEffect(() => {

    mountedRef.current = true;

    const interval = window.setInterval(
      () => void refreshCalendar(),
      REFRESH_INTERVAL
    );

    const handleVisibility = () => {

      if (document.visibilityState === "visible") {

        void refreshCalendar();

      }

    };

    const handleOnline = () => {

      void refreshCalendar();

    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    window.addEventListener(
      "online",
      handleOnline
    );

    if (navigator.onLine) {

      void refreshCalendar();

    } else {

      setLoading(false);

      setError("refresh_failed");

    }

    return () => {

      mountedRef.current = false;

      requestRef.current?.abort();

      requestRef.current = null;

      window.clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      window.removeEventListener(
        "online",
        handleOnline
      );

    };

  }, [refreshCalendar]);

  /* =======================================================
     LOCAL TIMEZONE AND CLOCK
  ======================================================= */

  useEffect(() => {

    setNow(Date.now());

    setDeviceTimezone(
      getVisitorTimezone()
    );

    try {

      const saved = localStorage.getItem(
        TIMEZONE_STORAGE_KEY
      );

      if (

        saved &&

        (
          saved === "auto" ||
          isValidTimezone(saved)
        )

      ) {

        setSelectedTimezone(saved);

      }

    } catch {

      // Storage is optional.

    }

    const interval = window.setInterval(
      () => setNow(Date.now()),
      15_000
    );

    const updateClock = () => {

      setNow(Date.now());

    };

    document.addEventListener(
      "visibilitychange",
      updateClock
    );

    return () => {

      window.clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        updateClock
      );

    };

  }, []);

  /* =======================================================
   CHANGE TIMEZONE
======================================================= */

function changeTimezone(value: string) {

  if (
    value !== "auto" &&
    !isValidTimezone(value)
  ) {

    return;

  }

  setSelectedTimezone(value);

  setTableDay("auto");

  setTablePage(null);

  setSelectedHour(null);

  setSelectedEventKey(null);

  if (period === "day") {

    setPeriod("this_week");

    setSelectedDay("");

  }

  try {

    localStorage.setItem(
      TIMEZONE_STORAGE_KEY,
      value
    );

  } catch {

    // Storage is optional.

  }

}

/* =======================================================
   CHANGE PERIOD
======================================================= */

function changePeriod(value: CalendarPeriod) {

  setPeriod(value);

  setSelectedDay("");

  setSelectedHour(null);

  setSelectedEventKey(null);

  setTableDay("auto");

  setTablePage(null);

}

  /* =======================================================
     SELECT CALENDAR DAY
  ======================================================= */

  function selectDay(date: string) {

    setSelectedDay(date);

    setPeriod("day");

    setSelectedHour(null);

    setSelectedEventKey(null);

  }

  /* =======================================================
     SELECT HEATMAP HOUR
  ======================================================= */

  function selectHour(
  date: string,
  hour: number
) {

  if (
    !Number.isInteger(hour) ||
    hour < 0 ||
    hour > 23
  ) {
    return;
  }

  if (
    selectedDay === date &&
    selectedHour === hour
  ) {

    setSelectedHour(null);

    setSelectedEventKey(null);

    return;

  }

  setSelectedDay(date);

  setPeriod("day");

  setSelectedHour(hour);

  setSelectedEventKey(null);

}

  /* =======================================================
     FILTER CONTROLS
  ======================================================= */

  function updateFilters(
    value: Partial<CalendarFiltersState>
  ) {

    setFilters(previous => ({
      ...previous,
      ...value,
    }));

    setSelectedEventKey(null);

  }

  function resetFilters() {

    setFilters({
      ...DEFAULT_FILTERS,
    });

    setSelectedHour(null);

    setSelectedEventKey(null);

  }

  /* =======================================================
     CALENDAR DATES
  ======================================================= */

  const calendar = useMemo(() => {

    if (now === null) {

      return null;

    }

    return getCalendarPeriod(
      period,
      timezone,
      now,
      selectedDay
    );

  }, [
    period,
    timezone,
    now,
    selectedDay,
  ]);

  /* =======================================================
     WEEKLY EVENTS
  ======================================================= */

  const weeklyEvents = useMemo(() => {

    if (!data || !calendar) {

      return [];

    }

    return getWeeklyEvents(

      data.events,

      calendar.weekStart,

      calendar.weekEnd,

      timezone

    );

  }, [
    data,
    calendar,
    timezone,
  ]);

  /* =======================================================
   LOCAL TIMEZONE MARKET WEATHER
======================================================= */

const localMarketWeather = useMemo(() => {
  if (!data || !calendar) {
    return null;
  }

  return buildMarketWeather(
    data.events,
    calendar.weekStart,
    {
      timezone,
    }
  );
}, [
  data,
  calendar?.weekStart,
  timezone,
]);

/* =======================================================
   FILTERED WEEKLY EVENTS FOR HEATMAP
======================================================= */

const filteredWeeklyEvents = useMemo(() => {

  return filterCalendarEvents(

    weeklyEvents,

    filters,

    timezone,

    null,

    null

  );

}, [

  weeklyEvents,

  filters,

  timezone,

]);

  /* =======================================================
   TABLE DAYS
======================================================= */

const todayDate =
  now === null
    ? ""
    : dateKey(now, timezone);

const tableDays = useMemo(() => {

  if (!calendar) {
    return [];
  }

  const start = new Date(
    `${calendar.weekStart.slice(0, 10)}T12:00:00Z`
  );

  if (!Number.isFinite(start.getTime())) {
    return [];
  }

  return Array.from({ length: 7 }, (_, index) => {

    const value = new Date(start);

    value.setUTCDate(
      value.getUTCDate() + index
    );

    const date =
      value.toISOString().slice(0, 10);

    const count = groupEventsByDate(
  filteredWeeklyEvents,
  timezone
).find(
  ([groupDate]) => groupDate === date
)?.[1].length ?? 0;

    return {
      date,
      count,
      day: value.getUTCDate(),
      label: new Intl.DateTimeFormat(
        ar ? "ar-SA" : "en-GB",
        {
          weekday: "short",
          calendar: "gregory",
          timeZone: "UTC",
        }
      ).format(value),
    };

  });

}, [
  calendar?.weekStart,
  filteredWeeklyEvents,
  timezone,
  ar,
]);

/* =======================================================
   ACTIVE TABLE DAY
======================================================= */

const effectiveTableDay = useMemo(() => {

  if (calendar?.activeDay) {

    return calendar.activeDay;

  }

  if (tableDay === "all") {

    return null;

  }

  if (
    tableDay !== "auto" &&
    tableDays.some(day => day.date === tableDay)
  ) {

    return tableDay;

  }

  // Search across the entire week when
  // the automatic day mode is active.

  if (filters.search.trim()) {

    return null;

  }

  if (
    tableDays.some(day => day.date === todayDate)
  ) {

    return todayDate;

  }

  return (
    tableDays.find(day => day.count > 0)?.date
    ?? tableDays[0]?.date
    ?? null
  );

}, [
  calendar?.activeDay,
  tableDay,
  tableDays,
  todayDate,
  filters.search,
]);

/* =======================================================
   FILTERED EVENTS
======================================================= */

const filteredEvents = useMemo(() => {

  return filterCalendarEvents(

    weeklyEvents,

    filters,

    timezone,

    effectiveTableDay,

    selectedHour

  );

}, [
  weeklyEvents,
  filters,
  timezone,
  effectiveTableDay,
  selectedHour,
]);

/* =======================================================
   GROUPED EVENTS
======================================================= */

const groupedEvents = useMemo(() => {

  return groupEventsByDate(
    filteredEvents,
    timezone
  );

}, [
  filteredEvents,
  timezone,
]);

const orderedEvents = useMemo(

  () => groupedEvents.flatMap(
    ([, events]) => events
  ),

  [groupedEvents]

);

/* =======================================================
   NEXT UPCOMING EVENT
======================================================= */

const nextTableEvent = useMemo(() => {

  if (now === null) {
    return null;
  }

  return orderedEvents.reduce<
    CalendarApiResponse["events"][number] | null
  >((next, event) => {

    if (
      event.time_type !== "scheduled" ||
      !event.event_datetime
    ) {
      return next;
    }

    const timestamp =
      Date.parse(event.event_datetime);

    if (
      !Number.isFinite(timestamp) ||
      timestamp <= now
    ) {
      return next;
    }

    if (
      !next ||
      timestamp < Date.parse(next.event_datetime!)
    ) {
      return event;
    }

    return next;

  }, null);

}, [orderedEvents, now]);

const nextEventCountdown = useMemo(() => {

  if (
    now === null ||
    !nextTableEvent?.event_datetime
  ) {
    return "";
  }

  const remainingMinutes = Math.max(
    0,
    Math.ceil(
      (
        Date.parse(nextTableEvent.event_datetime)
        - now
      ) / 60000
    )
  );

  const hours =
    Math.floor(remainingMinutes / 60);

  const minutes =
    remainingMinutes % 60;

  return ar

    ? `${hours > 0 ? `${hours} س ` : ""}${minutes} د`

    : `${hours > 0 ? `${hours}h ` : ""}${minutes}m`;

}, [nextTableEvent, now, ar]);

/* =======================================================
   PREVIOUS AND NEXT TRADING DAY
======================================================= */

const navigationDays = tableDays.filter(day => {

  const weekday = new Date(
    `${day.date}T12:00:00Z`
  ).getUTCDay();

  // Trading week: Sunday to Friday.

  return weekday !== 6;

});

const previousTableDay = effectiveTableDay

  ? [...navigationDays]
      .reverse()
      .find(day => day.date < effectiveTableDay)

  : undefined;

const nextTableDay = effectiveTableDay

  ? navigationDays.find(
      day => day.date > effectiveTableDay
    )

  : undefined;

function navigateTableDay(date: string) {

  changePeriod(activeWeek);

  setTableDay(date);

  setTablePage(null);

  document
    .getElementById("economic-events-table")
    ?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

}

/* =======================================================
   TABLE PAGINATION
======================================================= */

const pageSize =
  effectiveTableDay !== null
    ? Math.max(orderedEvents.length, 1)
    : weeklyPageSize;

useEffect(() => {

  setTablePage(null);

}, [
  calendar?.weekStart,
  effectiveTableDay,
  selectedHour,
  filters,
  timezone,
  pageSize,
]);

const totalPages = Math.max(
  1,
  Math.ceil(orderedEvents.length / pageSize)
);

const nextEventIndex = nextTableEvent

  ? orderedEvents.findIndex(
      event =>
        event.event_key === nextTableEvent.event_key
    )

  : -1;

const nextEventPage = nextEventIndex >= 0

  ? Math.floor(nextEventIndex / pageSize)

  : 0;

const currentTablePage = Math.max(
  0,
  Math.min(
    tablePage ?? nextEventPage,
    totalPages - 1
  )
);

const visibleEvents = orderedEvents.slice(

  currentTablePage * pageSize,

  (currentTablePage + 1) * pageSize

);

const visibleGroupedEvents = groupEventsByDate(
  visibleEvents,
  timezone
);

  /* =======================================================
     SELECTED EVENT
  ======================================================= */

  const selectedEvent = useMemo(() => {

    return filteredEvents.find(
      event =>
        event.event_key === selectedEventKey
    ) ?? null;

  }, [
    filteredEvents,
    selectedEventKey,
  ]);

  /* =======================================================
     WEEKLY STATISTICS
  ======================================================= */

  const statistics = useMemo(() => {

    return {

      total: weeklyEvents.length,

      high: weeklyEvents.filter(
        event => event.importance === 3
      ).length,

      medium: weeklyEvents.filter(
        event => event.importance === 2
      ).length,

      low: weeklyEvents.filter(
        event => event.importance === 1
      ).length,

      currencies: new Set(
        weeklyEvents.map(
          event => event.currency
        )
      ).size,

      countries: new Set(
        weeklyEvents.map(
          event => event.country_code
        )
      ).size,

    };

  }, [weeklyEvents]);

  /* =======================================================
     NEXT HIGH IMPACT EVENT
  ======================================================= */

  const nextHighImpactEvent = useMemo(() => {

    if (!data || now === null) {

      return null;

    }

    return getNextEvent(
      data.events,
      now,
      true
    );

  }, [data, now]);

  /* =======================================================
     LAST DATA CHANGE
  ======================================================= */

  const lastUpdated = useMemo(() => {

    const timestamps = weeklyEvents

      .map(event =>
        Date.parse(
          event.updated_at ||
          event.created_at
        )
      )

      .filter(Number.isFinite);

    return timestamps.length > 0

      ? Math.max(...timestamps)

      : null;

  }, [weeklyEvents]);

  /* =======================================================
     ACTIVE WEEK
  ======================================================= */

  const activeWeek = useMemo(() => {

    if (!calendar || !data) {

      return "this_week";

    }

    if (
      calendar.weekStart ===
      data.info.weeks.lastWeek
    ) {

      return "last_week";

    }

    if (
      calendar.weekStart ===
      data.info.weeks.nextWeek
    ) {

      return "next_week";

    }

    return "this_week";

  }, [calendar, data]);

  /* =======================================================
     INITIAL LOADING
  ======================================================= */

  if (!data && loading) {

    return (

      <div
        dir={ar ? "rtl" : "ltr"}
        className="min-w-0 rounded-[20px] border border-slate-200 bg-white p-5 sm:p-6"
        aria-busy="true"
      >

        <div className="animate-pulse space-y-4">

          <div className="h-6 w-48 rounded bg-slate-200" />

          <div className="h-10 rounded-lg bg-slate-100" />

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">

            {Array.from({ length: 5 }, (_, index) => (

              <div
                key={index}
                className="h-28 rounded-xl bg-slate-100"
              />

            ))}

          </div>

          <div className="h-40 rounded-xl bg-slate-100" />

        </div>

        <p className="mt-4 text-center text-[13px] font-semibold text-slate-500">

          {t.loading}

        </p>

      </div>

    );

  }

  /* =======================================================
     INITIAL ERROR
  ======================================================= */

  if (!data) {

    return (

      <div
        dir={ar ? "rtl" : "ltr"}
        className="rounded-[20px] border border-slate-200 bg-white p-8 text-center"
      >

        <p className="text-[14px] font-bold text-slate-700">

          {t.loadingError}

        </p>

        <button
          type="button"
          onClick={() => void refreshCalendar(true)}
          disabled={refreshing}
          className="mt-4 rounded-lg bg-[#174b88] px-5 py-2.5 text-[13px] font-bold text-white disabled:opacity-50"
        >

          {refreshing
            ? t.refreshing
            : t.retry}

        </button>

      </div>

    );

  }

  /* =======================================================
     MAIN INTERFACE
  ======================================================= */

  return (

    <div
      dir={ar ? "rtl" : "ltr"}
      lang={language}
      className="w-full min-w-0 space-y-3 sm:space-y-4"
    >

      {/* ================================================
    CALENDAR HEADER
================================================ */}

<section className="overflow-hidden rounded-[16px] border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:rounded-[20px]">

  {/* HERO */}

  <div className="bg-[linear-gradient(120deg,#071a31_0%,#123967_65%,#2059a4_100%)] px-3 py-3 text-white sm:px-6 sm:py-5">

    <div className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-4">

      <div className="min-w-0 text-center sm:flex-1 sm:text-start">

  <h2 className="text-[18px] font-black leading-7 text-white sm:text-[24px] sm:leading-9 lg:text-[27px]">

    {ar
      ? "أخبار الفوركس والذهب والأسواق العالمية"
      : "Forex, Gold and Global Market News"}

  </h2>

  <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] font-medium leading-5 text-blue-100 sm:justify-start sm:text-[13px]">

    <span className="hidden sm:inline">

      {ar
        ? "المفكرة الاقتصادية الأسبوعية"
        : "Weekly Economic Calendar"}

    </span>

    <span
      aria-hidden="true"
      className="hidden text-blue-300/60 sm:inline"
    >
      •
    </span>

    <span className="font-semibold">

      {calendar
        ? formatWeekRange(
            calendar.weekStart,
            calendar.weekEnd,
            language
          )
        : "—"}

    </span>

  </div>

</div>

      {/* STATISTICS */}

      <div className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto">

        {[
          {
            label: t.weeklyEvents,
            value: statistics.total,
          },
          {
            label: t.highImpactEvents,
            value: statistics.high,
          },
          {
            label: t.currencies,
            value: statistics.currencies,
          },
        ].map(item => (

          <div
            key={item.label}
            className="min-w-0 rounded-lg border border-white/10 bg-white/10 px-1.5 py-1.5 text-center sm:min-w-[100px] sm:px-2 sm:py-2"
          >

            <div
              dir="ltr"
              className="text-[22px] font-black leading-7 tabular-nums sm:text-[25px] sm:leading-normal"
            >
              {item.value}
            </div>

            <div className="mt-0.5 text-[10px] font-semibold leading-4 text-blue-100 sm:text-[11px]">
              {item.label}
            </div>

          </div>

        ))}

      </div>

    </div>

  </div>

  {/* WEEK SELECTOR */}

  <div className="grid grid-cols-3 gap-1.5 border-b border-slate-200 bg-slate-50 p-2 sm:p-3">

    {([
      ["last_week", t.lastWeek],
      ["this_week", t.thisWeek],
      ["next_week", t.nextWeek],
    ] as const).map(([value, label]) => (

      <button
        key={value}
        type="button"
        onClick={() => changePeriod(value)}
        aria-pressed={activeWeek === value}
        className={`min-h-10 rounded-lg px-1 py-2 text-[11px] font-black transition sm:text-[13px] ${
          activeWeek === value
            ? "bg-[#174b88] text-white shadow-sm"
            : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50"
        }`}
      >
        {label}
      </button>

    ))}

  </div>

  {/* TIMEZONE AND REFRESH */}

  <div className="relative flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3">

    <div className="flex min-w-0 items-center gap-2">

      <select
        value={selectedTimezone}
        onChange={event =>
          changeTimezone(event.target.value)
        }
        aria-label={t.timezone}
        className="h-9 min-w-0 max-w-[135px] rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-semibold text-[#102747] sm:max-w-[180px] sm:px-2.5 sm:text-[12px]"
      >

        <option value="auto">
          {t.localTime}
        </option>

        {selectedTimezone !== "auto" &&
          !CALENDAR_TIMEZONES.some(
            item => item.timezone === selectedTimezone
          ) && (

            <option value={selectedTimezone}>
              {selectedTimezone}
            </option>

          )}

        {CALENDAR_TIMEZONES.map(item => (

          <option
            key={item.timezone}
            value={item.timezone}
          >
            {ar ? item.name_ar : item.name_en}
          </option>

        ))}

      </select>

      <span
        dir="ltr"
        className="shrink-0 text-[10px] font-bold text-[#174b88] sm:text-[11px]"
      >
        {now === null
          ? "—"
          : getTimezoneOffset(now, timezone)}
      </span>

    </div>

    <div className="contents sm:flex sm:flex-wrap sm:items-center sm:gap-3">

      {lastUpdated !== null && (

        <span className="order-last w-full text-center text-[10px] font-medium text-slate-400 sm:order-none sm:w-auto sm:text-[11px] sm:font-semibold sm:text-slate-500">

          {t.lastUpdated}:{" "}

          {formatDate(
            dateKey(lastUpdated, timezone),
            language,
            true
          )}

          {" · "}

          {formatTime(lastUpdated, timezone)}

        </span>

      )}

      <button
        type="button"
        onClick={() => void refreshCalendar(true)}
        disabled={refreshing}
        className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 px-3 text-[11px] font-bold text-[#174b88] transition hover:bg-blue-100 disabled:opacity-50 sm:h-auto sm:py-2"
      >

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className={`h-3.5 w-3.5 sm:hidden ${
            refreshing ? "animate-spin" : ""
          }`}
          aria-hidden="true"
        >
          <path d="M20 11a8 8 0 1 0-2.3 5.7" />
          <path d="M20 4v7h-7" />
        </svg>

        {refreshing
          ? t.refreshing
          : t.refresh}

      </button>

    </div>

  </div>

</section>

      {/* REFRESH ERROR */}

{error && (

  <div
    role="status"
    className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[12px] font-semibold text-amber-800"
  >
    {t.refreshError}
  </div>

)}

{/* ================================================
    MARKET IMPACT AND UPCOMING EVENT
================================================ */}

<div
  className={`grid min-w-0 grid-cols-1 gap-2.5 sm:gap-3 ${
    nextHighImpactEvent
      ? "xl:grid-cols-2"
      : ""
  }`}
>

  {/* MARKET IMPACT QUICK LINK */}

  <a
    href="#economic-market-impact"
    className="flex min-w-0 items-center gap-3 rounded-xl border border-blue-200 bg-[#edf4fc] px-3 py-3 transition hover:border-blue-400 hover:bg-blue-100 sm:px-4"
  >

    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-xl">

      📊

    </span>

    <div className="min-w-0 flex-1">

      <div className="text-[13px] font-black leading-5 text-[#102747] sm:text-[14px]">

        {ar
          ? "تحليل أثر الأخبار الاقتصادية على الأسواق"
          : "Economic Market Impact Analysis"}

      </div>

      <div className="mt-0.5 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        {ar
          ? "أبرز خمسة أحداث أسبوعياً مع تحليل الأسعار والتقلبات"
          : "Five key weekly events with price and volatility analysis"}

      </div>

    </div>

    <span className="hidden shrink-0 rounded-lg bg-[#174b88] px-3 py-2 text-[11px] font-bold text-white sm:inline-flex">

      {ar
        ? "استكشف التحليلات ↓"
        : "Explore analyses ↓"}

    </span>

    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4 shrink-0 text-[#174b88] sm:hidden"
      aria-hidden="true"
    >

      <path d="m6 9 6 6 6-6" />

    </svg>

  </a>

  {/* NEXT HIGH IMPACT EVENT */}

  {nextHighImpactEvent && (

    <section className="flex min-w-0 items-center gap-3 rounded-xl border border-blue-200 bg-[#edf4fc] px-3 py-3 sm:px-4">

      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#174b88]">

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5"
          aria-hidden="true"
        >

          <circle cx="12" cy="12" r="9" />

          <path
            d="M12 7v5l3 2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

        </svg>

      </span>

      <div className="min-w-0 flex-1">

        <div className="text-[10px] font-bold text-[#174b88] sm:text-[11px]">

          {t.nextHighImpact}

        </div>

        <div className="mt-0.5 break-words text-[12px] font-black leading-5 text-[#102747] sm:text-[14px]">

          {ar
            ? nextHighImpactEvent.event_name_ar
            : nextHighImpactEvent.event_name_en}

        </div>

      </div>

      <div className="shrink-0 rounded-lg border border-blue-100 bg-white px-2 py-1.5 text-center sm:px-3 sm:py-2">

        <div
          dir="ltr"
          className="text-[15px] font-black tabular-nums text-[#174b88]"
        >

          {nextHighImpactEvent.event_datetime

            ? formatTime(
                nextHighImpactEvent.event_datetime,
                timezone
              )

            : "—"}

        </div>

        {nextHighImpactEvent.event_datetime && (

          <div className="mt-0.5 text-[9px] font-semibold text-slate-500 sm:text-[10px]">

            {formatDate(
              dateKey(
                Date.parse(
                  nextHighImpactEvent.event_datetime
                ),
                timezone
              ),
              language,
              true
            )}

          </div>

        )}

      </div>

    </section>

  )}

</div>

      {/* ================================================
    MARKET WEATHER
================================================ */}

{localMarketWeather && (
  <MarketWeather
    key={`${localMarketWeather.weekStart}-${timezone}`}
    language={language}
    weather={localMarketWeather}
  />
)}

      



      {/* ================================================
    FILTERS AND EVENTS TABLE
================================================ */}

<section
  id="economic-events-table"
  className="min-w-0 scroll-mt-24 rounded-[16px] border border-slate-200 bg-white p-3 sm:rounded-[20px] sm:p-5"
>

  {/* TABLE HEADER */}

  <div className="flex flex-wrap items-center justify-between gap-2">

    <h3 className="text-[17px] font-black text-[#102747] sm:text-[21px]">
      {t.eventsTable}
    </h3>

    <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-[11px] font-bold text-[#174b88] sm:text-[12px]">
      {filteredEvents.length} {ar ? "حدث" : "Events"}
    </span>

  </div>

  {/* DAY SELECTOR */}

  <div className="mt-3 flex min-w-0 gap-1.5 overflow-x-auto pb-2 sm:gap-2">

    {tableDays.map(day => {

      const active =
        effectiveTableDay === day.date;

      const isToday =
        day.date === todayDate;

      return (

        <button
          key={day.date}
          type="button"
          aria-pressed={active}
          onClick={() => {

            changePeriod(activeWeek);

            setTableDay(day.date);

          }}
          className={`relative flex min-w-[58px] shrink-0 flex-col items-center justify-center rounded-lg border px-2 py-2 transition sm:min-w-[80px] sm:flex-1 ${
            active
              ? "border-[#174b88] bg-[#174b88] text-white"
              : "border-slate-200 bg-slate-50 text-[#102747] hover:border-blue-300 hover:bg-blue-50"
          }`}
        >

          <span className="text-[10px] font-semibold sm:text-[12px]">
            {day.label}
          </span>

          <span className="mt-0.5 text-lg font-black tabular-nums sm:text-xl">
            {day.day}
          </span>

          <span className={`text-[10px] font-semibold ${
            active
              ? "text-blue-100"
              : "text-slate-500"
          }`}>

            {day.count}

          </span>

          {isToday && (

            <span className={`absolute end-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${
              active
                ? "bg-white"
                : "bg-emerald-500"
            }`} />

          )}

        </button>

      );

    })}

  </div>

  {/* FULL WEEK AND NEXT EVENT */}

  <div className="mt-2 flex flex-wrap items-center gap-2">

    <button
      type="button"
      aria-pressed={effectiveTableDay === null}
      onClick={() => {

        changePeriod(activeWeek);

        setTableDay("all");

      }}
      className={`rounded-lg border px-3 py-2 text-[11px] font-bold transition ${
        effectiveTableDay === null
          ? "border-[#174b88] bg-[#174b88] text-white"
          : "border-slate-200 bg-white text-[#174b88] hover:bg-blue-50"
      }`}
    >

      {ar
        ? "الأسبوع كاملاً"
        : "Full week"}

    </button>

    {effectiveTableDay === null && nextTableEvent && (

  <button
        type="button"
        onClick={() =>
          setTablePage(nextEventPage)
        }
        className="flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-[11px] font-bold text-[#174b88]"
      >

        <span className="h-2 w-2 rounded-full bg-blue-500" />

        {ar
          ? "الانتقال للخبر القادم"
          : "Jump to next event"}

      </button>

    )}

  </div>

  {/* ACTIVE HOUR FILTER */}

  {selectedHour !== null && (

    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2">

      <div className="text-[12px] font-bold text-[#174b88]">

        {ar
          ? "عرض أخبار الساعة:"
          : "Showing events at:"}{" "}

        <span dir="ltr" className="inline-block tabular-nums">

          {String(selectedHour).padStart(2, "0")}:00

        </span>

      </div>

      <button
        type="button"
        onClick={() => {

          setSelectedHour(null);
          setSelectedEventKey(null);
          setTablePage(null);

        }}
        className="rounded-md border border-blue-200 bg-white px-3 py-1.5 text-[11px] font-bold text-[#174b88]"
      >

        {ar
          ? "عرض جميع ساعات اليوم ✕"
          : "Show all hours ✕"}

      </button>

    </div>

  )}

  {/* ADVANCED FILTERS */}

  <div className="mt-3 sm:mt-4">

    <CalendarFilters
      language={language}
      events={weeklyEvents}
      filters={filters}
      onChange={updateFilters}
      onReset={resetFilters}
    />

  </div>

  {/* EVENTS TABLE */}

  <div className="mt-3 sm:mt-4">

    <EconomicEventsTable

      language={language}

      timezone={timezone}

      groupedEvents={visibleGroupedEvents}

      selectedEventKey={selectedEventKey}

      nextEventKey={
        nextTableEvent?.event_key ?? null
      }

      nextEventCountdown={nextEventCountdown}

      onSelectEvent={(eventKey) =>

        setSelectedEventKey(previous =>

          previous === eventKey
            ? null
            : eventKey

        )

      }

    />

  </div>

  {/* ========================================
    EVENTS PAGINATION
======================================== */}

{effectiveTableDay === null && orderedEvents.length > 0 && (

  <div className="mt-3 flex flex-wrap items-center justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">

    <span className="text-[11px] font-medium text-slate-500">

      {ar ? "عرض" : "Showing"}{" "}

      <span
        dir="ltr"
        className="inline-block font-bold tabular-nums text-[#102747]"
      >

        {currentTablePage * pageSize + 1}

        {" – "}

        {Math.min(
          (currentTablePage + 1) * pageSize,
          orderedEvents.length
        )}

      </span>

      {" "}{ar ? "من" : "of"}{" "}

      {orderedEvents.length}{" "}

      {ar ? "حدث" : "events"}

    </span>

    {totalPages > 1 && (

      <div className="flex items-center gap-2">

        <span className="text-[11px] font-semibold text-slate-500">

          {ar ? "الصفحة" : "Page"}

        </span>

        <select
          dir="ltr"
          value={currentTablePage}
          onChange={event => {

            setTablePage(
              Number(event.target.value)
            );

          }}
          aria-label={
            ar ? "صفحة الأخبار" : "Events page"
          }
          className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-bold text-[#174b88]"
        >

          {Array.from(
            { length: totalPages },
            (_, index) => (

              <option
                key={index}
                value={index}
              >

                {index + 1} / {totalPages}

              </option>

            )
          )}

        </select>

      </div>

    )}

  </div>

)}

{/* ========================================
    PREVIOUS AND NEXT DAY NAVIGATION
======================================== */}

{effectiveTableDay && (

  <div className="mt-3 rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3">

    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">

      {/* PREVIOUS DAY */}

      <button
        type="button"
        disabled={!previousTableDay}
        onClick={() => {

          if (previousTableDay) {

            navigateTableDay(
              previousTableDay.date
            );

          }

        }}
        className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-[11px] font-bold text-[#174b88] transition hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-35 sm:text-[13px]"
      >

        <span aria-hidden="true">

          {ar ? "→" : "←"}

        </span>

        {ar
          ? "اليوم السابق"
          : "Previous day"}

      </button>

      {/* CURRENT DAY */}

      <div className="min-w-0 px-1 text-center">

        <div className="text-[11px] font-black text-[#102747] sm:text-[13px]">

          {formatDate(
            effectiveTableDay,
            language
          )}

        </div>

        <div className="mt-0.5 text-[10px] text-slate-500">

          {orderedEvents.length}{" "}

          {ar ? "حدث" : "Events"}

        </div>

      </div>

      {/* NEXT DAY */}

      <button
        type="button"
        disabled={!nextTableDay}
        onClick={() => {

          if (nextTableDay) {

            navigateTableDay(
              nextTableDay.date
            );

          }

        }}
        className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-[#174b88] px-2 py-2 text-[11px] font-bold text-white transition hover:bg-[#2059a4] disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 sm:text-[13px]"
      >

        {ar
          ? "اليوم التالي"
          : "Next day"}

        <span aria-hidden="true">

          {ar ? "←" : "→"}

        </span>

      </button>

    </div>

    {!nextTableDay && (

      <p className="mt-2 text-center text-[10px] font-medium text-slate-400 sm:text-[11px]">

        {ar
          ? "وصلت إلى آخر يوم تداول في الأسبوع"
          : "You have reached the last trading day of the week"}

      </p>

    )}

  </div>

)}

</section>

      {/* ================================================
    EVENT DETAILS
================================================ */}

{selectedEvent && (
  <EventDetails
    key={selectedEvent.event_key}
    language={language}
    timezone={timezone}
    event={selectedEvent}
    onClose={() => setSelectedEventKey(null)}
  />
)}

{/* ================================================
    ECONOMIC HEATMAP
================================================ */}

{calendar && (
  <EconomicHeatmap
    language={language}
    events={filteredWeeklyEvents}
    weekStart={calendar.weekStart}
    timezone={timezone}
    selectedDay={selectedDay}
    selectedHour={selectedHour}
    onSelectHour={selectHour}
  />
)}

{/* ================================================
    ECONOMIC MARKET IMPACT
================================================ */}

{calendar && (

  <div
    id="economic-market-impact"
    className="min-w-0 scroll-mt-24"
  >

    <MarketImpact
      key={`${calendar.weekStart}-${timezone}`}
      language={language}
      timezone={timezone}
      weekStart={calendar.weekStart}
    />

  </div>

)}

      {/* ================================================
          METHODOLOGY AND DISCLAIMER
      ================================================ */}

      <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">

        <p className="text-[11px] leading-6 text-slate-500 sm:text-[12px]">

          {t.riskDisclaimer}

        </p>

      </div>

    </div>

  );

}