"use client";

import CalendarSectionHeader from "./CalendarSectionHeader";

import CountryFlag from "./CountryFlag";

import {
  useEffect,
  useState,
} from "react";

import { PriceChart } from "./MarketReaction";

import {
  dateKey,
  formatDate,
  formatTime,
} from "./calendar-utils";

/* =========================================================
   BROKER ALARAB — ECONOMIC MARKET IMPACT
========================================================= */

type Props = {
  language: "ar" | "en";
  timezone: string;
  weekStart: string;
};

type ImpactAsset = {
  symbol: string;
  coverage_percent: number;
  change_60m_pct: number | null;
  volatility_ratio: number | null;
};

type EventStatus =
  | "upcoming"
  | "awaiting_analysis"
  | "completed";

type ImpactEvent = {
  event_key: string;
  event_code: string | null;
  event_name_ar: string;
  event_name_en: string;
  event_datetime: string;
  currency: string;
  country_code: string;
  event_family: string;
  priority_score: number;
  status: EventStatus;
  assets: ImpactAsset[];
};

type ImpactResponse = {
  success: boolean;
  version: number;
  weekStart: string;
  weekEnd: string;
  timezone: string;
  status: "available" | "collecting";
  totalEvents: number;
  completedEvents: number;
  upcomingEvents: number;
  awaitingAnalysisEvents: number;
  events: ImpactEvent[];
};

type Candle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number | null;
};

type ReactionResponse = {
  success: boolean;
  version: number;
  symbol: string;
  timeframe: string;
  status: string;
  coveragePercent: number;

  event: {
    event_key: string;
    event_datetime: string;
    actual: string | number | null;
    forecast: string | number | null;
    previous: string | number | null;
  };

  window: {
    from: string;
    to: string;
    expectedCandles: number;
  };

  candles: Candle[];

  reaction: Record<string, unknown> | null;
};

/* =========================================================
   CONFIGURATION
========================================================= */

const IMPACT_API =
  "/api/economic-calendar/v2/market-impact";

const REACTION_API =
  "/api/economic-calendar/v2/reactions";

const REFRESH_INTERVAL = 60_000;

const REQUEST_TIMEOUT = 15_000;

const PERIODS = [
  1, 5, 15, 30, 60, 120,
] as const;



const EVENT_STATUS = {
  completed: {
    ar: "التحليل مكتمل",
    en: "Analysis completed",
    icon: "✓",
    color: "bg-emerald-50 text-emerald-700",
  },

  upcoming: {
    ar: "حدث مرتقب",
    en: "Upcoming event",
    icon: "◷",
    color: "bg-blue-50 text-blue-700",
  },

  awaiting_analysis: {
  ar: "التحليل غير متاح",
  en: "Analysis unavailable",
  icon: "◷",
  color: "bg-amber-50 text-amber-700",
},
} as const;

/* =========================================================
   HELPERS
========================================================= */

function toNumber(
  value: unknown
): number | null {

  if (
    value === null ||
    value === undefined ||
    (
      typeof value !== "number" &&
      typeof value !== "string"
    ) ||
    (
      typeof value === "string" &&
      !value.trim()
    )
  ) {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : null;
}

function formatPercent(
  value: unknown,
  decimals = 3
) {

  const number = toNumber(value);

  if (number === null) {
    return "—";
  }

  return `${number > 0 ? "+" : ""}${number.toFixed(decimals)}%`;

}

function formatRatio(value: unknown) {

  const number = toNumber(value);

  return number === null
    ? "—"
    : `${number.toFixed(2)}×`;

}

function displayValue(value: unknown) {

  if (
    typeof value === "string" &&
    value.trim()
  ) {
    return value;
  }

  if (
    typeof value === "number" &&
    Number.isFinite(value)
  ) {
    return String(value);
  }

  return "—";

}

function changeColor(value: unknown) {

  const number = toNumber(value);

  if (number === null) {
    return "text-slate-400";
  }

  if (number > 0) {
    return "text-emerald-600";
  }

  if (number < 0) {
    return "text-rose-600";
  }

  return "text-[#102747]";

}

function eventDate(
  datetime: string,
  timezone: string,
  language: "ar" | "en"
) {

  const timestamp = Date.parse(datetime);

  if (!Number.isFinite(timestamp)) {
    return "—";
  }

  return formatDate(
    dateKey(timestamp, timezone),
    language
  );

}

/* =========================================================
   METRIC CARD
========================================================= */

function MetricCard({
  label,
  value,
  color = "text-[#102747]",
}: {
  label: string;
  value: string;
  color?: string;
}) {

  return (

    <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-4 text-center">

      <div className="text-[11px] font-semibold leading-5 text-slate-500 sm:text-[12px]">
        {label}
      </div>

      <div
        dir="ltr"
        className={`mt-2 break-words text-[19px] font-black tabular-nums sm:text-[23px] ${color}`}
      >
        {value}
      </div>

    </div>

  );

}

/* =========================================================
   MARKET IMPACT ANALYSIS
========================================================= */

function ImpactAnalysis({
  event,
  asset,
  language,
  timezone,
}: {
  event: ImpactEvent;
  asset: ImpactAsset;
  language: "ar" | "en";
  timezone: string;
}) {

  const ar = language === "ar";

  const [result, setResult] =
    useState<ReactionResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  const [retry, setRetry] =
    useState(0);

  useEffect(() => {

    let active = true;

    const controller =
      new AbortController();

    const timeout = window.setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT
    );

    setLoading(true);
    setError(false);
    setResult(null);

    async function loadReaction() {

      try {

        const params = new URLSearchParams({

          event: event.event_key,

          symbol: asset.symbol,

        });

        const response = await fetch(

          `${REACTION_API}?${params.toString()}`,

          {
            signal: controller.signal,
            cache: "no-store",
          }

        );

        if (!response.ok) {

          throw new Error(
            `Reaction HTTP ${response.status}`
          );

        }

        const payload: ReactionResponse =
          await response.json();

        if (

          payload.success !== true ||

          payload.version !== 2 ||

          payload.symbol !== asset.symbol ||

          payload.event?.event_key !==
            event.event_key ||

          Date.parse(
            payload.event.event_datetime
          ) !== Date.parse(event.event_datetime) ||

          payload.timeframe !== "M1" ||

          !Array.isArray(payload.candles) ||

          !payload.window ||

          !Number.isFinite(
            Date.parse(payload.window.from)
          ) ||

          !Number.isFinite(
            Date.parse(payload.window.to)
          )

        ) {

          throw new Error(
            "Invalid market reaction response"
          );

        }

        if (active) {
          setResult(payload);
        }

      } catch {

        if (active) {
          setError(true);
        }

      } finally {

        window.clearTimeout(timeout);

        if (active) {
          setLoading(false);
        }

      }

    }

    void loadReaction();

    return () => {

      active = false;

      controller.abort();

      window.clearTimeout(timeout);

    };

  }, [
    event.event_key,
    event.event_datetime,
    asset.symbol,
    retry,
  ]);

  const reaction = result?.reaction;

  const completed =
    result?.status === "completed" &&
    result.coveragePercent === 100;

  const after60m = completed
    ? reaction?.change_60m_pct
    : asset.change_60m_pct;

  const volatilityRatio = completed
    ? reaction?.volatility_ratio
    : asset.volatility_ratio;

  const beforeVolatility =
    toNumber(reaction?.volatility_before);

  const afterVolatility =
    toNumber(reaction?.volatility_after);

  const volatilityMaximum = Math.max(
    beforeVolatility ?? 0,
    afterVolatility ?? 0,
    0.000001
  );

  return (

    <div className="min-w-0 space-y-4">

      {/* ECONOMIC AND MARKET METRICS */}

      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 xl:grid-cols-6">

        <MetricCard
          label={ar ? "الفعلي" : "Actual"}
          value={displayValue(
            result?.event.actual
          )}
          color="text-[#174b88]"
        />

        <MetricCard
          label={ar ? "المتوقع" : "Forecast"}
          value={displayValue(
            result?.event.forecast
          )}
        />

        <MetricCard
          label={ar ? "السابق" : "Previous"}
          value={displayValue(
            result?.event.previous
          )}
        />

        <MetricCard
          label={
            ar
              ? "حركة السعر بعد ساعة"
              : "Price change after 60m"
          }
          value={formatPercent(after60m)}
          color={changeColor(after60m)}
        />

        <MetricCard
          label={
            ar
              ? "نسبة التقلبات"
              : "Volatility ratio"
          }
          value={formatRatio(volatilityRatio)}
          color="text-amber-600"
        />

        <MetricCard
          label={
            ar
              ? "تغطية البيانات"
              : "Data coverage"
          }
          value={`${
            result
              ? result.coveragePercent
              : asset.coverage_percent
          }%`}
          color="text-[#174b88]"
        />

      </div>

      {/* LOADING */}

      {loading && (

        <div
          role="status"
          className="flex min-h-[300px] animate-pulse items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[13px] font-semibold text-slate-500"
        >

          {ar
            ? "جاري تحميل حركة الأسواق..."
            : "Loading market movements..."}

        </div>

      )}

      {/* ERROR */}

      {error && !loading && (

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">

          <p className="text-[13px] text-slate-600">

            {ar
              ? "تعذر تحميل الشارت وتحليل الأسواق."
              : "Unable to load the chart and market analysis."}

          </p>

          <button
            type="button"
            onClick={() =>
              setRetry(previous => previous + 1)
            }
            className="mt-3 rounded-lg bg-[#174b88] px-4 py-2 text-[12px] font-bold text-white"
          >

            {ar ? "إعادة المحاولة" : "Retry"}

          </button>

        </div>

      )}

      {/* MARKET ANALYSIS */}

      {result && !loading && !error && (

        <>

          {!completed && (

            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-[12px] text-amber-800">

              {ar
                ? "بيانات التحليل التفصيلية غير مكتملة حالياً."
                : "Detailed market analysis is currently incomplete."}

            </div>

          )}

          {/* INTERACTIVE CANDLESTICK CHART */}

          {result.candles.length > 0 && (

            <PriceChart

              key={`${event.event_key}-${asset.symbol}`}

              candles={result.candles}

              language={language}

              timezone={timezone}

              eventTimestamp={
                Date.parse(
                  result.event.event_datetime
                )
              }

              windowFrom={result.window.from}

              windowTo={result.window.to}

            />

          )}

          {result.candles.length === 0 && (

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-[12px] text-slate-500">

              {ar
                ? "لا تتوفر شموع سعرية لهذا الحدث حالياً."
                : "Price candles are currently unavailable for this event."}

            </div>

          )}

          {/* MARKET REACTION PERIODS */}

{reaction && (

  <>

    <section className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">

      <h3 className="mb-3 text-[14px] font-black text-[#102747]">

        {ar
          ? "تغير السعر بعد صدور الخبر"
          : "Price Changes After Release"}

      </h3>

      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 lg:grid-cols-6">

        {PERIODS.map(minutes => {

          const field =
            `change_${minutes}m_pct`;

          const change =
            reaction[field];

          return (

            <MetricCard
              key={minutes}
              label={
                ar
                  ? `بعد ${minutes} دقيقة`
                  : `After ${minutes}m`
              }
              value={formatPercent(change)}
              color={changeColor(change)}
            />

          );

        })}

      </div>

    </section>

              {/* VOLATILITY ANALYSIS */}

              <section className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">

                <h3 className="mb-4 text-[14px] font-black text-[#102747]">

                  {ar
                    ? "تحليل حركة الأسواق والتقلبات"
                    : "Market Movement and Volatility"}

                </h3>

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

                  <MetricCard
                    label={
                      ar
                        ? "أقصى ارتفاع"
                        : "Maximum upward move"
                    }
                    value={formatPercent(
                      reaction.max_up_pct
                    )}
                    color={changeColor(
                      reaction.max_up_pct
                    )}
                  />

                  <MetricCard
                    label={
                      ar
                        ? "أقصى انخفاض"
                        : "Maximum downward move"
                    }
                    value={formatPercent(
                      reaction.max_down_pct
                    )}
                    color={changeColor(
                      reaction.max_down_pct
                    )}
                  />

                  <MetricCard
                    label={
                      ar
                        ? "التقلبات قبل الخبر"
                        : "Volatility before release"
                    }
                    value={
                      beforeVolatility === null
                        ? "—"
                        : `${beforeVolatility.toFixed(4)}%`
                    }
                  />

                  <MetricCard
                    label={
                      ar
                        ? "التقلبات بعد الخبر"
                        : "Volatility after release"
                    }
                    value={
                      afterVolatility === null
                        ? "—"
                        : `${afterVolatility.toFixed(4)}%`
                    }
                  />

                </div>

                {beforeVolatility !== null &&
                  afterVolatility !== null && (

                  <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                    <div className="flex items-center justify-between gap-2">

                      <h4 className="text-[12px] font-bold text-slate-600">

                        {ar
                          ? "مقارنة التقلبات قبل الخبر وبعده"
                          : "Volatility Before vs. After"}

                      </h4>

                      <span
                        dir="ltr"
                        className="text-xl font-black text-amber-600"
                      >

                        {formatRatio(
                          reaction.volatility_ratio
                        )}

                      </span>

                    </div>

                    {[
                      {
                        label: ar
                          ? "قبل الخبر"
                          : "Before",

                        value: beforeVolatility,

                        color: "bg-slate-400",
                      },
                      {
                        label: ar
                          ? "بعد الخبر"
                          : "After",

                        value: afterVolatility,

                        color: "bg-amber-500",
                      },
                    ].map(item => (

                      <div
                        key={item.label}
                        className="flex items-center gap-3"
                      >

                        <span className="w-[75px] shrink-0 text-[11px] font-semibold text-slate-500">

                          {item.label}

                        </span>

                        <div className="h-3 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-100">

                          <div

                            className={`h-full rounded-full ${item.color}`}

                            style={{
                              width: `${
                                Math.max(
                                  0,
                                  item.value /
                                    volatilityMaximum *
                                    100
                                )
                              }%`,
                            }}

                          />

                        </div>

                        <span
                          dir="ltr"
                          className="w-[65px] shrink-0 text-center text-[11px] font-bold tabular-nums text-[#102747]"
                        >

                          {item.value.toFixed(4)}%

                        </span>

                      </div>

                    ))}

                  </div>

                )}

              </section>

            </>

          )}

        </>

      )}

    </div>

  );

}

/* =========================================================
   MAIN MARKET IMPACT COMPONENT
========================================================= */

export default function MarketImpact({
  language,
  timezone,
  weekStart,
}: Props) {

  const ar = language === "ar";

  const [events, setEvents] =
    useState<ImpactEvent[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  const [selectedEventKey, setSelectedEventKey] =
    useState("");

  const [selectedSymbol, setSelectedSymbol] =
    useState("");

  const [retry, setRetry] =
    useState(0);

  /* =======================================================
     REFRESH COMPLETED MARKET EVENTS
  ======================================================= */

  useEffect(() => {

    let active = true;

    let timer: number | undefined;

    let controller: AbortController | null =
      null;

    async function loadEvents() {

      if (!active) {
        return;
      }

      if (
        document.visibilityState !== "visible"
      ) {

        setLoading(false);

        timer = window.setTimeout(
          loadEvents,
          REFRESH_INTERVAL
        );

        return;

      }

      controller = new AbortController();

      const requestController = controller;

      const timeout = window.setTimeout(

        () => requestController.abort(),

        REQUEST_TIMEOUT

      );

      try {

        const params = new URLSearchParams({
  weekStart,
  timezone,
});

const response = await fetch(

  `${IMPACT_API}?${params.toString()}`,

          {

            signal: requestController.signal,

            cache: "no-store",

          }

        );

        if (!response.ok) {

          throw new Error(
            `Market Impact HTTP ${response.status}`
          );

        }

        const payload: ImpactResponse =
          await response.json();

        if (

          payload.success !== true ||

          payload.version !== 2 ||

          !Array.isArray(payload.events) ||

payload.weekStart !== weekStart ||

payload.timezone !== timezone

        ) {

          throw new Error(
            "Invalid market impact response"
          );

        }

        if (active) {

          setEvents(
  payload.events
    .filter(item =>

      Array.isArray(item.assets) &&

      [
        "upcoming",
        "awaiting_analysis",
        "completed",
      ].includes(item.status)

    )
    .slice(0, 5)
);

          setError(false);

        }

      } catch {

        if (active) {
          setError(true);
        }

      } finally {

        window.clearTimeout(timeout);

        controller = null;

        if (active) {

          setLoading(false);

          timer = window.setTimeout(
            loadEvents,
            REFRESH_INTERVAL
          );

        }

      }

    }

    void loadEvents();

    return () => {

      active = false;

      controller?.abort();

      if (timer !== undefined) {
        window.clearTimeout(timer);
      }

    };

  }, [retry, weekStart, timezone]);

  /* =======================================================
     ACTIVE EVENT AND MARKET SYMBOL
  ======================================================= */

  const selectedEvent =

  events.find(
    event =>
      event.event_key === selectedEventKey
  ) ??

  events.find(
    event =>
      event.status === "completed" &&
      event.assets.length > 0
  ) ??

  events[0] ??

  null;

const completedCount = events.filter(
  event => event.status === "completed"
).length;

  const selectedAsset =

    selectedEvent?.assets.find(
      asset =>
        asset.symbol === selectedSymbol
    ) ??

    selectedEvent?.assets[0] ??

    null;

  /* =======================================================
     MAIN INTERFACE
  ======================================================= */

  return (

    <section

      dir={ar ? "rtl" : "ltr"}

      className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"

    >

      {/* PREMIUM SECTION HEADER */}

<CalendarSectionHeader

  title={
    ar
      ? "أثر الأخبار الاقتصادية على الأسواق"
      : "Economic Events Market Impact"
  }

  subtitle={
    ar
      ? "تحليل حركة الأسعار والتقلبات قبل صدور الأخبار الاقتصادية وبعدها"
      : "Price movements and volatility before and after economic releases"
  }

/>

      <div className="space-y-4 p-3 sm:p-5 lg:p-6">

        {/* TIMEZONE AND METHODOLOGY */}

        <div className="flex flex-wrap items-center justify-between gap-2">

          <span className="text-[12px] font-semibold text-slate-500">

            {ar
  ? "أهم الأحداث الاقتصادية للأسبوع المختار"
  : "Key economic events for the selected week"}

          </span>

          <span
            dir="ltr"
            className="rounded-lg bg-blue-50 px-3 py-2 text-[11px] font-bold text-[#174b88]"
          >

            {timezone}

          </span>

        </div>

        {/* INITIAL LOADING */}

        {loading && events.length === 0 && (

          <div className="animate-pulse rounded-xl bg-slate-50 p-10 text-center text-[13px] text-slate-500">

            {ar
              ? "جاري تحميل أحدث تحليلات الأسواق..."
              : "Loading latest market analyses..."}

          </div>

        )}

        {/* ERROR STATE */}

        {error && (

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] text-amber-800">

            <span>

              {ar
                ? "تعذر تحديث قائمة التحليلات."
                : "Unable to refresh the analysis list."}

            </span>

            <button
              type="button"
              onClick={() =>
                setRetry(previous => previous + 1)
              }
              className="rounded-md border border-amber-200 bg-white px-3 py-1.5 font-bold"
            >

              {ar ? "إعادة المحاولة" : "Retry"}

            </button>

          </div>

        )}

        {/* COLLECTING DATA */}

        {!loading &&
          !error &&
          events.length === 0 && (

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-8 text-center">

            <h3 className="font-black text-[#174b88]">

              {ar
                ? "تحليلات الأسواق قيد التجميع"
                : "Collecting market analyses"}

            </h3>

            <p className="mt-2 text-[12px] leading-6 text-slate-600">

              {ar
                ? "ستظهر أحدث الأخبار الاقتصادية هنا بعد اكتمال جمع الأسعار وتحليل حركة الأسواق."
                : "Recent economic events will appear once price collection and market analysis are completed."}

            </p>

          </div>

        )}

        {/* EVENT SELECTOR */}

{events.length > 0 && (

  <div className="min-w-0">

    {/* SECTION HEADER */}

    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">

      <h3 className="text-[13px] font-black text-[#102747] sm:text-[15px]">

        {ar
          ? "أبرز الأحداث الاقتصادية لهذا الأسبوع"
          : "Key Economic Events This Week"}

      </h3>

      <span className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 sm:text-[11px]">

        <span
          dir="ltr"
          className="font-bold tabular-nums text-[#174b88]"
        >

          {completedCount}/{events.length}

        </span>

        {ar
          ? "تحليلات مكتملة"
          : "Completed analyses"}

      </span>

    </div>

    {/* MOBILE SWIPE HINT */}

    <div className="mb-2 flex items-center justify-between text-[10px] text-slate-400 sm:hidden">

      <span>

        {ar
          ? "اسحب لاختيار الحدث"
          : "Swipe to select an event"}

      </span>

      <span dir="ltr">‹ ›</span>

    </div>

    {/* EVENT CARDS */}

    <div className="grid min-w-0 auto-cols-[155px] grid-flow-col gap-2 overflow-x-auto px-0.5 pb-2 pt-0.5 sm:auto-cols-[210px] lg:gap-2.5 xl:grid-flow-row xl:grid-cols-5 xl:overflow-visible">

      {events.map(item => {

        const active =
          selectedEvent?.event_key ===
          item.event_key;

        const status =
          EVENT_STATUS[item.status];

        return (

          <button
            key={item.event_key}
            type="button"
            aria-pressed={active}
            onClick={() => {

              setSelectedEventKey(
                item.event_key
              );

              setSelectedSymbol("");

            }}
            className={[
              "relative flex min-w-0 flex-col rounded-xl border p-2.5 text-start transition-all sm:p-3",

              active
                ? "border-blue-400 bg-[#eff6ff] ring-1 ring-blue-200"
                : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50",
            ].join(" ")}
          >

            {/* FLAG AND CURRENCY */}

            <div className="flex items-center justify-between gap-2">

              <CountryFlag
                countryCode={item.country_code}
                className="h-4 w-6 rounded-[2px] object-cover sm:h-5 sm:w-7"
              />

              <div className="flex items-center gap-1.5">

                {active && (

                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#174b88] text-[10px] font-bold text-white">

                    ✓

                  </span>

                )}

                <span
                  dir="ltr"
                  className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-black text-slate-600 sm:px-2 sm:py-1 sm:text-[10px]"
                >

                  {item.currency}

                </span>

              </div>

            </div>

            {/* EVENT NAME */}

            <div className="mt-2 min-h-[36px] break-words text-[12px] font-bold leading-[18px] text-[#102747] sm:min-h-[40px] sm:text-[13px] sm:leading-5">

              {ar
                ? item.event_name_ar
                : item.event_name_en}

            </div>

            {/* EVENT DATE */}

            <div className="mt-1 text-[9px] leading-4 text-slate-500 sm:text-[11px]">

              {eventDate(
                item.event_datetime,
                timezone,
                language
              )}

              {" · "}

              <span
                dir="ltr"
                className="inline-block tabular-nums"
              >

                {formatTime(
                  item.event_datetime,
                  timezone
                )}

              </span>

            </div>

            {/* EVENT STATUS */}

            <div className="mt-auto pt-2">

              <span
                className={`inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[9px] font-bold sm:px-2 sm:text-[10px] ${status.color}`}
              >

                {status.icon}

                {ar
                  ? status.ar
                  : status.en}

              </span>

            </div>

          </button>

        );

      })}

    </div>

  </div>

)}

        {/* SELECTED EVENT */}

        {selectedEvent && !selectedAsset && (

  <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-8 text-center sm:py-10">

    <div className="mb-3 flex justify-center">

  <CountryFlag
    countryCode={selectedEvent.country_code}
    className="h-[32px] w-[46px] rounded-md"
  />

</div>

    <h3 className="text-[17px] font-black text-[#102747]">

      {ar
        ? selectedEvent.event_name_ar
        : selectedEvent.event_name_en}

    </h3>

    <div className="mt-2 text-[12px] font-semibold text-slate-500">

      {eventDate(
        selectedEvent.event_datetime,
        timezone,
        language
      )}

      {" · "}

      {formatTime(
        selectedEvent.event_datetime,
        timezone
      )}

    </div>

    <div className={`mx-auto mt-4 inline-flex rounded-lg px-4 py-2 text-[12px] font-bold ${
      EVENT_STATUS[selectedEvent.status].color
    }`}>

      {ar
        ? EVENT_STATUS[selectedEvent.status].ar
        : EVENT_STATUS[selectedEvent.status].en}

    </div>

    <p className="mx-auto mt-4 max-w-[600px] text-[13px] leading-7 text-slate-500">

      {selectedEvent.status === "upcoming"

        ? ar

          ? "لم يصدر هذا الخبر الاقتصادي بعد. عند توفر البيانات السعرية الكافية واكتمال التحليل، سيظهر هنا الشارت التفاعلي ونتائج حركة الأسواق."

          : "This economic event has not been released yet. The interactive chart and market reaction will appear once sufficient price data is collected and analysis is complete."

        : ar

          ? "لا يتوفر تحليل سعري مكتمل لهذا الحدث حالياً. ستظهر النتائج إذا توفرت البيانات المطلوبة واكتمل التحليل."

          : "A completed market analysis is not currently available for this event. Results will appear if the required price data becomes available and analysis is completed."

      }

    </p>

  </div>

)}

        {selectedEvent && selectedAsset && (

          <>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

              <div>

                <h3 className="flex items-center gap-2 text-[16px] font-black text-[#102747] sm:text-[19px]">

  <CountryFlag
    countryCode={selectedEvent.country_code}
    className="h-[23px] w-[32px] shrink-0 rounded-sm"
  />

  <span>
    {ar
      ? selectedEvent.event_name_ar
      : selectedEvent.event_name_en}
  </span>

</h3>

                <p className="mt-1 text-[11px] text-slate-500">

                  {ar
                    ? "30 دقيقة قبل الخبر — 120 دقيقة بعده"
                    : "30 minutes before — 120 minutes after release"}

                </p>

              </div>

              <span className="rounded-lg bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700">

                {ar
                  ? "تحليل مكتمل في الأرشيف"
                  : "Completed archived analysis"}

              </span>

            </div>

            {/* MARKET SYMBOL SELECTOR */}

            <div className="flex flex-wrap items-center gap-2">

              <span className="me-1 text-[12px] font-bold text-slate-500">

                {ar
                  ? "الأداة المالية:"
                  : "Market instrument:"}

              </span>

              {selectedEvent.assets.map(asset => (

                <button

                  key={asset.symbol}

                  dir="ltr"

                  type="button"

                  aria-pressed={
                    selectedAsset.symbol === asset.symbol
                  }

                  onClick={() =>
                    setSelectedSymbol(asset.symbol)
                  }

                  className={`rounded-lg border px-4 py-2 text-[12px] font-black transition ${
                    selectedAsset.symbol === asset.symbol
                      ? "border-[#174b88] bg-[#174b88] text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-blue-50"
                  }`}

                >

                  {asset.symbol}

                </button>

              ))}

            </div>

            {/* FULL MARKET ANALYSIS */}

            <ImpactAnalysis

              key={`${selectedEvent.event_key}-${selectedAsset.symbol}`}

              event={selectedEvent}

              asset={selectedAsset}

              language={language}

              timezone={timezone}

            />

          </>

        )}

        {/* DISCLAIMER */}

        <p className="border-t border-slate-100 pt-3 text-[11px] leading-6 text-slate-500">

          {ar
            ? "تعرض هذه التحليلات حركة الأسعار الفعلية حول توقيت صدور الأحداث الاقتصادية. ولا تعني بالضرورة أن الخبر كان السبب الوحيد لحركة السوق، كما لا تضمن البيانات التاريخية النتائج المستقبلية."
            : "These analyses show recorded price movements around economic releases. They do not establish that the release was the sole cause of market movements, and historical data does not guarantee future results."}

        </p>

      </div>

    </section>

  );

}
