"use client";

import Link from "next/link";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import CountryFlag from "./economic-calendar-v2/CountryFlag";

import type {
  CalendarApiResponse,
} from "./economic-calendar-v2/calendar-types";

import {
  dateKey,
  formatDate,
  formatTime,
  getVisitorTimezone,
  DEFAULT_TIMEZONE,
} from "./economic-calendar-v2/calendar-utils";

/* =========================================================
   BROKER ALARAB — HOME ECONOMIC CALENDAR
========================================================= */

type CalendarEvent =
  CalendarApiResponse["events"][number];

type Props = {
  language?: "ar" | "en";
};

const API_URL =
  "/api/economic-calendar/v2/events";

const REFRESH_INTERVAL = 60_000;

/* =========================================================
   IMPORTANCE INDICATOR
========================================================= */

function ImpactBars({
  importance,
}: {
  importance: number;
}) {

  const color =
    importance === 3
      ? "bg-rose-500"
      : importance === 2
        ? "bg-orange-400"
        : "bg-amber-400";

  return (

    <div className="flex h-5 shrink-0 items-end justify-center gap-[3px]">

      {[1, 2, 3].map((bar) => (

        <span
          key={bar}
          className={`w-[5px] rounded-[2px] ${
            bar <= importance
              ? color
              : "bg-slate-200"
          }`}
          style={{
            height: `${5 + bar * 4}px`,
          }}
        />

      ))}

    </div>

  );

}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function HomeEconomicCalendar({
  language = "ar",
}: Props) {

  const ar = language === "ar";

  const calendarHref = ar
    ? "/tools/economic-calendar"
    : "/en/tools/economic-calendar";

  const [events, setEvents] =
    useState<CalendarEvent[]>([]);

  const [now, setNow] =
    useState<number | null>(null);

  const [timezone, setTimezone] =
    useState(DEFAULT_TIMEZONE);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  /* =======================================================
     LOAD AND REFRESH CALENDAR
  ======================================================= */

  useEffect(() => {

    setTimezone(getVisitorTimezone());

    setNow(Date.now());

    let mounted = true;

    let controller: AbortController | null = null;

    let etag: string | null = null;

    async function loadEvents() {

      if (
        !mounted ||
        controller ||
        !navigator.onLine ||
        document.visibilityState !== "visible"
      ) {
        return;
      }

      const request = new AbortController();

      controller = request;

      const timeout = window.setTimeout(
        () => request.abort(),
        15000
      );

      try {

        const headers: Record<string, string> = {};

        if (etag) {
          headers["If-None-Match"] = etag;
        }

        const response = await fetch(
          API_URL,
          {
            headers,
            signal: request.signal,
            cache: "no-store",
          }
        );

        if (response.status === 304) {

          if (mounted) {
            setError(false);
          }

          return;

        }

        if (!response.ok) {

          throw new Error(
            "Economic calendar request failed"
          );

        }

        const result =
          await response.json() as CalendarApiResponse;

        if (
          result.success !== true ||
          result.version !== 2 ||
          !Array.isArray(result.events)
        ) {

          throw new Error(
            "Invalid economic calendar response"
          );

        }

        if (!mounted) {
          return;
        }

        etag = response.headers.get("etag");

        setEvents(result.events);

        setError(false);

      } catch {

        if (mounted) {
          setError(true);
        }

      } finally {

        window.clearTimeout(timeout);

        if (controller === request) {
          controller = null;
        }

        if (mounted) {
          setLoading(false);
        }

      }

    }

    function handleVisibility() {

      if (document.visibilityState === "visible") {

        setNow(Date.now());

        void loadEvents();

      }

    }

    function handleOnline() {

      void loadEvents();

    }

    if (navigator.onLine) {

      void loadEvents();

    } else {

      setLoading(false);

      setError(true);

    }

    const refreshTimer = window.setInterval(
      () => void loadEvents(),
      REFRESH_INTERVAL
    );

    const clockTimer = window.setInterval(
      () => setNow(Date.now()),
      15000
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    window.addEventListener(
      "online",
      handleOnline
    );

    return () => {

      mounted = false;

      controller?.abort();

      window.clearInterval(refreshTimer);

      window.clearInterval(clockTimer);

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      window.removeEventListener(
        "online",
        handleOnline
      );

    };

  }, []);

  /* =======================================================
     VALID ECONOMIC EVENTS
  ======================================================= */

  const scheduledEvents = useMemo(() => {

    return events

      .filter(event =>

        event.time_type === "scheduled" &&

        Boolean(event.event_datetime) &&

        Number.isFinite(
          Date.parse(event.event_datetime!)
        ) &&

        [1, 2, 3].includes(event.importance)

      )

      .sort((a, b) =>

        Date.parse(a.event_datetime!) -

        Date.parse(b.event_datetime!)

      );

  }, [events]);

  /* =======================================================
     NEXT UPCOMING EVENT
  ======================================================= */

  const nextEvent = useMemo(() => {

    if (now === null) {
      return null;
    }

    return scheduledEvents.find(event =>

      Date.parse(event.event_datetime!) > now

    ) ?? null;

  }, [scheduledEvents, now]);

  /* =======================================================
   TODAY AND DISPLAY DATE
======================================================= */

const today = now === null
  ? ""
  : dateKey(now, timezone);

const displayDate = useMemo(() => {

  if (!today || now === null) {
    return "";
  }

  const hasUpcomingToday =
    scheduledEvents.some(event =>

      dateKey(
        Date.parse(event.event_datetime!),
        timezone
      ) === today &&

      Date.parse(event.event_datetime!) > now

    );

  if (hasUpcomingToday) {
    return today;
  }

  if (nextEvent?.event_datetime) {

    return dateKey(
      Date.parse(nextEvent.event_datetime),
      timezone
    );

  }

  return today;

}, [
  now,
  scheduledEvents,
  today,
  nextEvent,
  timezone,
]);

  /* =======================================================
   SELECT FIVE IMPORTANT EVENTS
======================================================= */

const featuredEvents = useMemo(() => {

  if (!displayDate) {
    return [];
  }

  const dailyEvents = scheduledEvents.filter(event =>

    dateKey(
      Date.parse(event.event_datetime!),
      timezone
    ) === displayDate

  );

  /* ============================================
     ECONOMIC EVENT PRIORITY — AR & EN
  ============================================ */

  function getEventPriority(event: CalendarEvent) {

    const name = (
      event.event_name_en || ""
    ).toLowerCase();

    const isNonNumeric =

      (
        "actual_status" in event &&
        event.actual_status === "not_applicable"
      ) ||

      /\b(speech|speaks|statement|press conference|meeting minutes|fomc minutes|testimony|economic projections|panel discussion|interview|remarks)\b/i.test(name);

    const isCoreEconomicRelease =

      /\b(interest rate decision|rate decision|consumer price index|cpi|inflation|nonfarm payrolls|non-farm payrolls|unemployment|jobless claims|employment change|gdp|gross domestic product|retail sales|pce|pmi)\b/i.test(name);

    let score = event.importance * 100;

    /* Prioritize important numeric releases */

    if (
      !isNonNumeric &&
      event.importance >= 2
    ) {

      score += 150;

    }

    /* Prioritize major economic indicators */

    if (
      !isNonNumeric &&
      isCoreEconomicRelease
    ) {

      score += 50;

    }

    return score;

  }

  /* ============================================
     RANK EVENTS BY PRIORITY
  ============================================ */

  const ranked = [...dailyEvents].sort((a, b) =>

    getEventPriority(b) -
    getEventPriority(a) ||

    Date.parse(a.event_datetime!) -
    Date.parse(b.event_datetime!)

  );

  const selected = ranked.slice(0, 5);

  /* ============================================
     ALWAYS INCLUDE THE NEXT EVENT
  ============================================ */

  const nextDailyEvent = dailyEvents.find(event =>

    event.event_key === nextEvent?.event_key

  );

  if (
    nextDailyEvent &&
    !selected.some(event =>

      event.event_key === nextDailyEvent.event_key

    )
  ) {

    selected.pop();

    selected.push(nextDailyEvent);

  }

  /* ============================================
     DISPLAY IN CHRONOLOGICAL ORDER
  ============================================ */

  return selected.sort((a, b) =>

    Date.parse(a.event_datetime!) -
    Date.parse(b.event_datetime!)

  );

}, [
  scheduledEvents,
  displayDate,
  timezone,
  nextEvent,
]);

  /* =======================================================
     COUNTDOWN
  ======================================================= */

  const countdown = useMemo(() => {

    if (
      now === null ||
      !nextEvent?.event_datetime
    ) {
      return null;
    }

    const minutes = Math.max(
      0,
      Math.ceil(
        (
          Date.parse(nextEvent.event_datetime) - now
        ) / 60000
      )
    );

    const days = Math.floor(minutes / 1440);

    const hours = Math.floor(
      (minutes % 1440) / 60
    );

    const remainingMinutes = minutes % 60;

    return {
      days,
      hours,
      minutes: remainingMinutes,
    };

  }, [now, nextEvent]);

  /* =======================================================
     DISPLAY HELPERS
  ======================================================= */

  function eventName(event: CalendarEvent) {

    return ar

      ? event.event_name_ar || event.event_name_en

      : event.event_name_en || event.event_name_ar;

  }

  const title = displayDate === today || !displayDate

    ? ar
      ? "أهم الأحداث الاقتصادية اليوم"
      : "Today's Key Economic Events"

    : ar
      ? "أهم الأحداث الاقتصادية القادمة"
      : "Upcoming Economic Events";

  /* =======================================================
   MAIN INTERFACE
======================================================= */

return (

  <section
    dir={ar ? "rtl" : "ltr"}
    lang={language}
    className="mt-2 w-full min-w-0 pb-2 pt-1 sm:pb-4 sm:pt-4"
  >

    <div className="grid min-w-0 grid-cols-1 items-stretch gap-3 xl:grid-cols-[minmax(0,1fr)_310px]">

      {/* =================================================
          MAIN CONTENT — ECONOMIC EVENTS
      ================================================= */}

      <div className="flex min-w-0 flex-col">

        {/* SECTION TITLE */}

        <div className="mb-2 flex min-h-[32px] items-center justify-start sm:mb-4 sm:min-h-[44px]">

          <Link
            href={calendarHref}
            prefetch={false}
            className="group inline-flex items-center gap-2"
          >

            <h2 className="text-start text-[20px] font-black leading-8 text-[#102747] transition-colors group-hover:text-brand-600 sm:text-[24px]">

              {title}

            </h2>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`h-4 w-4 shrink-0 text-[#102747] ${
                ar ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            >

              <path d="m9 18 6-6-6-6" />

            </svg>

          </Link>

        </div>

        {/* =================================================
            ECONOMIC EVENTS TABLE
        ================================================= */}

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm xl:min-h-[360px]">

          {/* TABLE TOP HEADER */}

          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#f5f8fc] px-3 py-2.5 sm:px-4 sm:py-3">

            {/* CURRENT DATE */}

            <div className="flex min-w-0 items-center gap-2">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 shrink-0 text-brand-600"
                aria-hidden="true"
              >

                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="16"
                  rx="2"
                />

                <path d="M16 3v4M8 3v4M3 10h18" />

              </svg>

              <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">

                {displayDate
                  ? formatDate(displayDate, language)
                  : ar
                    ? "الأحداث الاقتصادية"
                    : "Economic events"}

              </span>

            </div>

            {/* FULL CALENDAR LINK */}

            <Link
              href={calendarHref}
              prefetch={false}
              className="group inline-flex min-h-[34px] shrink-0 items-center justify-center gap-2 rounded-[9px] border border-blue-200 bg-[#eaf2fc] px-3 text-[11px] font-bold text-[#174b88] transition hover:border-brand-400 hover:bg-brand-600 hover:text-white sm:px-4 sm:text-[12px]"
            >

              <span className="sm:hidden">

  {ar
    ? "التقويم الكامل"
    : "Full Calendar"}

</span>

<span className="hidden sm:inline">

  {ar
    ? "التقويم الاقتصادي الكامل"
    : "Full Economic Calendar"}

</span>

              <span
                aria-hidden="true"
                className={`text-[15px] transition-transform ${
                  ar
                    ? "group-hover:-translate-x-0.5"
                    : "group-hover:translate-x-0.5"
                }`}
              >

                {ar ? "←" : "→"}

              </span>

            </Link>

          </div>

          {/* COLUMN HEADINGS */}

          <div className="hidden grid-cols-[75px_95px_minmax(0,1fr)_75px] items-center gap-2 border-b border-slate-200 bg-[#fbfdff] px-4 py-2.5 text-[12px] font-bold text-slate-500 sm:grid">

            <span className="text-center">

              {ar ? "الوقت" : "Time"}

            </span>

            <span className="text-center">

              {ar ? "العملة" : "Currency"}

            </span>

            <span className="text-start">

              {ar
                ? "الحدث الاقتصادي"
                : "Economic event"}

            </span>

            <span className="text-center">

              {ar ? "الأهمية" : "Impact"}

            </span>

          </div>

          {/* LOADING STATE */}

          {loading && featuredEvents.length === 0 && (

            <div className="flex flex-1 flex-col justify-center space-y-3 p-4">

              {[1, 2, 3, 4, 5].map(index => (

                <div
                  key={index}
                  className="h-9 animate-pulse rounded-lg bg-slate-100"
                />

              ))}

            </div>

          )}

          {/* EMPTY STATE */}

          {!loading && featuredEvents.length === 0 && (

            <div className="flex min-h-[200px] flex-1 flex-col items-center justify-center px-4 py-6 text-center">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-10 w-10 text-slate-400"
                aria-hidden="true"
              >

                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="16"
                  rx="2"
                />

                <path d="M8 3v4M16 3v4M3 10h18" />

              </svg>

              <p className="mt-3 text-[14px] font-bold text-[#102747]">

                {error

                  ? ar
                    ? "البيانات غير متوفرة مؤقتاً"
                    : "Data temporarily unavailable"

                  : ar
                    ? "لا توجد أحداث اقتصادية مجدولة"
                    : "No scheduled economic events"}

              </p>

            </div>

          )}

          {/* =================================================
    ECONOMIC EVENT ROWS
================================================= */}

<div className="flex flex-1 flex-col">

  {featuredEvents.map((event) => {

    const isNext =
      event.event_key === nextEvent?.event_key;

    return (

      <Link
        key={event.event_key}
        href={`${calendarHref}#economic-events-table`}
        prefetch={false}
        className={`group grid min-w-0 grid-cols-[50px_75px_minmax(0,1fr)_30px] items-center gap-2 border-b border-slate-100 px-3 py-3 transition last:border-b-0 sm:min-h-[48px] sm:flex-1 sm:grid-cols-[75px_95px_minmax(0,1fr)_75px] sm:px-4 ${
          isNext
            ? "bg-[#e5efff] hover:bg-blue-100"
            : "bg-white hover:bg-[#f5f8fc]"
        }`}
      >

        {/* TIME */}

        <span
          dir="ltr"
          className="col-start-1 row-start-1 text-center text-[12px] font-bold tabular-nums text-slate-600 sm:text-[13px]"
        >

          {formatTime(
            event.event_datetime!,
            timezone
          )}

        </span>

        {/* COUNTRY AND CURRENCY */}

        <div
          dir="ltr"
          className="col-start-2 row-start-1 flex items-center justify-center gap-1.5 sm:gap-2"
        >

          <CountryFlag
            countryCode={event.country_code}
          />

          <span className="text-[11px] font-black text-[#174b88] sm:text-[13px]">

            {event.currency}

          </span>

        </div>

        {/* EVENT NAME */}

        <div className="col-span-4 row-start-2 flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 sm:col-span-1 sm:col-start-3 sm:row-start-1">

          <span className="min-w-0 break-words text-start text-[13px] font-bold leading-6 text-[#102747] transition-colors group-hover:text-brand-600 sm:text-[14px]">

            {eventName(event)}

          </span>

          {isNext && (

            <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-bold leading-4 text-[#174b88]">

              {ar
                ? "الخبر القادم"
                : "Next event"}

            </span>

          )}

        </div>

        {/* IMPORTANCE */}

        <div className="col-start-4 row-start-1 flex items-center justify-center">

          <ImpactBars
            importance={event.importance}
          />

        </div>

      </Link>

    );

  })}

</div>

          {/* =================================================
              INTEGRATED TABLE FOOTER
          ================================================= */}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-[#f5f8fc] px-3 py-2.5 sm:px-4">

            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 sm:text-[11px]">

              <span className={`h-2 w-2 shrink-0 rounded-full ${
                error
                  ? "bg-amber-500"
                  : loading
                    ? "bg-slate-400"
                    : "bg-emerald-500"
              }`} />

              {error

                ? ar
                  ? "تأخر تحديث البيانات"
                  : "Data refresh delayed"

                : loading

                  ? ar
                    ? "جارٍ تحديث البيانات"
                    : "Updating data"

                  : ar
                    ? "تحديث تلقائي للبيانات"
                    : "Automatic data updates"}

            </div>

            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 sm:text-[11px]">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              >

                <circle cx="12" cy="12" r="9" />

                <path d="M12 7v5l3 2" />

              </svg>

              {ar ? "التوقيت المحلي" : "Local time"}

            </div>

          </div>

        </div>

      </div>

      {/* =================================================
          SIDEBAR — NEXT ECONOMIC EVENT
      ================================================= */}

      <aside className="order-first hidden min-w-0 flex-col sm:flex xl:order-none">

        {/* SIDEBAR TITLE */}

        <div className="mb-2 flex min-h-[32px] items-center justify-start sm:mb-4 sm:min-h-[44px]">

          <h2 className="text-start text-[20px] font-black leading-8 text-[#102747] sm:text-[24px]">

            {ar
              ? "الخبر الاقتصادي القادم"
              : "Next Economic Event"}

          </h2>

        </div>

        {/* =================================================
            NEXT EVENT CARD
        ================================================= */}

        <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[18px] border border-[#244c77] bg-[linear-gradient(145deg,#081b32_0%,#123967_65%,#2059a4_100%)] p-4 text-white shadow-sm sm:p-5">

          {/* BACKGROUND EFFECT */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-16 -top-20 h-48 w-48 rounded-full bg-blue-400/15 blur-3xl"
          />

          {/* CARD STATUS */}

          <div className="relative flex items-center justify-between gap-2">

            <span className="flex items-center gap-2 text-[12px] font-bold text-blue-100">

              <span className="h-2 w-2 shrink-0 rounded-full bg-sky-400" />

              {ar
                ? "الأحداث المجدولة"
                : "Scheduled events"}

            </span>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-5 w-5 shrink-0 text-blue-300"
              aria-hidden="true"
            >

              <circle cx="12" cy="12" r="9" />

              <path d="M12 7v5l3 2" />

            </svg>

          </div>

          {nextEvent && countdown ? (

            <>

              <div className="relative flex flex-1 flex-col items-center justify-center gap-2 py-2 text-center sm:gap-3 sm:py-4">

                {/* COUNTRY AND CURRENCY */}

                <div
                  dir="ltr"
                  className="flex items-center gap-2 rounded-[10px] border border-white/15 bg-white/10 px-3 py-2"
                >

                  <CountryFlag
                    countryCode={nextEvent.country_code}
                  />

                  <span className="text-[14px] font-black">

                    {nextEvent.currency}

                  </span>

                </div>

                {/* EVENT NAME */}

                <h3 className="max-w-full break-words text-[14px] font-black leading-6 text-white sm:text-[16px] sm:leading-7">

                  {eventName(nextEvent)}

                </h3>

                {/* COUNTDOWN LABEL */}

                <div className="text-[12px] font-semibold text-blue-200">

                  {ar
                    ? "الوقت المتبقي"
                    : "Time remaining"}

                </div>

                {/* COUNTDOWN BOXES */}

                <div
                  dir="ltr"
                  className="flex items-center justify-center gap-2 tabular-nums"
                >

                  {(countdown.days > 0

                    ? [
                        {
                          value: countdown.days,
                          label: ar ? "يوم" : "Days",
                        },
                        {
                          value: countdown.hours,
                          label: ar ? "ساعة" : "Hours",
                        },
                        {
                          value: countdown.minutes,
                          label: ar ? "دقيقة" : "Mins",
                        },
                      ]

                    : [
                        {
                          value: countdown.hours,
                          label: ar ? "ساعة" : "Hours",
                        },
                        {
                          value: countdown.minutes,
                          label: ar ? "دقيقة" : "Mins",
                        },
                      ]

                  ).map(item => (

                    <div
                      key={item.label}
                      className="min-w-[55px] rounded-[10px] border border-white/15 bg-white/10 px-2 py-1.5 sm:min-w-[65px] sm:rounded-[12px] sm:px-2.5 sm:py-2"
                    >

                      <div className="text-[24px] font-black leading-7 tracking-tight text-white sm:text-[30px] sm:leading-9">

                        {String(item.value).padStart(2, "0")}

                      </div>

                      <div className="mt-0.5 text-[11px] font-semibold text-blue-200">

                        {item.label}

                      </div>

                    </div>

                  ))}

                </div>

                {/* IMPACT LEVEL */}

                <div className="flex items-center justify-center gap-2">

                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      nextEvent.importance === 3
                        ? "bg-rose-400"
                        : nextEvent.importance === 2
                          ? "bg-orange-400"
                          : "bg-amber-300"
                    }`}
                  />

                  <span className="text-[12px] font-bold text-blue-100">

                    {nextEvent.importance === 3

                      ? ar
                        ? "أهمية مرتفعة"
                        : "High impact"

                      : nextEvent.importance === 2

                        ? ar
                          ? "أهمية متوسطة"
                          : "Medium impact"

                        : ar
                          ? "أهمية منخفضة"
                          : "Low impact"}

                  </span>

                </div>

              </div>

              {/* DATE AND TIME */}

              <div className="relative flex flex-wrap items-center justify-center gap-2 border-t border-white/15 pt-3 text-[11px] font-bold leading-5 text-blue-200">

                {formatDate(
                  dateKey(
                    Date.parse(nextEvent.event_datetime!),
                    timezone
                  ),
                  language
                )}

                <span>·</span>

                <span dir="ltr">

                  {formatTime(
                    nextEvent.event_datetime!,
                    timezone
                  )}

                </span>

              </div>

            </>

          ) : (

            <div className="flex min-h-[150px] flex-1 flex-col items-center justify-center py-5 text-center">

              <p className="text-[14px] font-bold text-blue-100">

                {loading

                  ? ar
                    ? "جارٍ تحديث الأحداث..."
                    : "Loading economic events..."

                  : error

                    ? ar
                      ? "البيانات غير متوفرة مؤقتاً"
                      : "Data temporarily unavailable"

                    : ar
                      ? "لا توجد أحداث قادمة متاحة حالياً"
                      : "No upcoming events available"}

              </p>

            </div>

          )}

        </div>

      </aside>

    </div>

  </section>

);

}