"use client";
import { PriceChart } from "./MarketReaction";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import type {
  CalendarApiResponse,
} from "./calendar-types";

import {
  dateKey,
  formatDate,
  formatTime,
} from "./calendar-utils";

/* =========================================================
   BROKER ALARAB — HISTORICAL REPLAY V2
========================================================= */

type CalendarEvent =
  CalendarApiResponse["events"][number];

type Props = {
  language: "ar" | "en";
  timezone: string;
  event: CalendarEvent;
};

type HistoricalReaction = {
  baseline_price: number | null;
  change_1m_pct: number | null;
  change_5m_pct: number | null;
  change_15m_pct: number | null;
  change_30m_pct: number | null;
  change_60m_pct: number | null;
  change_120m_pct: number | null;
  max_up_pct: number | null;
  max_down_pct: number | null;
  volatility_ratio: number | null;
  coverage_percent: number | null;
  analysis_status: "partial" | "completed";
};

type HistoricalRelease = {
  event_key: string;
  event_datetime: string;
  reference_period: string | null;
  actual_value: string | number | null;
  forecast_value: string | number | null;
  previous_value: string | number | null;
  actual_numeric: number | null;
  forecast_numeric: number | null;
  surprise_value: number | null;
  surprise_percent: number | null;
  unit: string | null;
  reaction: HistoricalReaction | null;
};

type HistoricalStatistics = {
  releaseCount: number;
  completedReactionCount: number;
  minimumSampleSize: number;
  sampleSize60m: number;
  volatilitySampleSize: number;
  averageChange60m: number | null;
  averageAbsoluteChange60m: number | null;
  positiveReleaseCount: number | null;
  negativeReleaseCount: number | null;
  averageVolatilityRatio: number | null;
};

type HistoricalResponse = {
  success: boolean;
  version: number;
  symbol: string;
  supportedSymbols: string[];
  status:
    | "collecting"
    | "available"
    | "insufficient_history";
  history: HistoricalRelease[];
  statistics: HistoricalStatistics;
};

const API_URL =
  "/api/economic-calendar/v2/history";

const REACTION_PERIODS = [
  1, 5, 15, 30, 60, 120,
] as const;

/* =========================================================
   HELPERS
========================================================= */

function toNumber(value: unknown): number | null {
  if (
    value === null ||
    value === undefined ||
    (typeof value === "string" && !value.trim())
  ) {
    return null;
  }

  if (
    typeof value !== "number" &&
    typeof value !== "string"
  ) {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : null;
}

function displayValue(value: unknown): string {
  if (typeof value === "string") {
    return value.trim() || "—";
  }

  if (
    typeof value === "number" &&
    Number.isFinite(value)
  ) {
    return String(value);
  }

  return "—";
}

function formatPercent(value: unknown): string {
  const number = toNumber(value);

  if (number === null) {
    return "—";
  }

  return `${number > 0 ? "+" : ""}${number.toFixed(3)}%`;
}

function formatAbsolutePercent(
  value: unknown
): string {
  const number = toNumber(value);

  return number === null
    ? "—"
    : `${number.toFixed(3)}%`;
}

function getChangeColor(value: unknown) {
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

  return "text-slate-600";
}

function formatReleaseDate(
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
   STATISTIC CARD
========================================================= */

function StatisticCard({
  label,
  value,
  color = "text-[#102747]",
  subtitle,
}: {
  label: string;
  value: string;
  color?: string;
  subtitle?: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center sm:p-4">

      <div className="text-[11px] font-semibold text-slate-500 sm:text-[12px]">
        {label}
      </div>

      <div
        dir="ltr"
        className={`mt-2 break-words text-xl font-black tabular-nums ${color}`}
      >
        {value}
      </div>

      {subtitle && (
        <div className="mt-1 text-[10px] text-slate-500">
          {subtitle}
        </div>
      )}

    </div>
  );
}

/* =========================================================
   HISTORICAL ECONOMIC CHART
========================================================= */

function HistoricalChart({
  history,
  language,
  timezone,
}: {
  history: HistoricalRelease[];
  language: "ar" | "en";
  timezone: string;
}) {
  const ar = language === "ar";

  const releases = useMemo(() => {
    return [...history]
      .filter((item) =>
        Number.isFinite(
          Date.parse(item.event_datetime)
        )
      )
      .sort(
        (a, b) =>
          Date.parse(a.event_datetime) -
          Date.parse(b.event_datetime)
      );
  }, [history]);

  const units = new Set(
    releases.map((item) =>
      item.unit ?? ""
    )
  );

  const points = releases.map((item) => ({
    date: item.event_datetime,
    actual: toNumber(item.actual_numeric),
    forecast: toNumber(item.forecast_numeric),
  }));

  const values = points
    .flatMap((point) => [
      point.actual,
      point.forecast,
    ])
    .filter(
      (value): value is number =>
        value !== null
    );

  const actualCount = points.filter(
    (point) => point.actual !== null
  ).length;

  const forecastCount = points.filter(
    (point) => point.forecast !== null
  ).length;

  if (
    points.length < 2 ||
    values.length === 0 ||
    Math.max(actualCount, forecastCount) < 2 ||
    units.size > 1
  ) {
    return null;
  }

  const width = 800;
  const height = 250;

  const left = 75;
  const right = 25;
  const top = 20;
  const bottom = 40;

  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;

  const minimum = Math.min(...values);
  const maximum = Math.max(...values);

  const padding = Math.max(
    (maximum - minimum) * 0.1,
    Math.abs(minimum) * 0.001,
    0.001
  );

  const lower = minimum - padding;
  const upper = maximum + padding;

  const x = (index: number) =>
    left +
    (index / Math.max(points.length - 1, 1)) *
      chartWidth;

  const y = (value: number) =>
    top +
    ((upper - value) / (upper - lower)) *
      chartHeight;

  function buildPath(
    field: "actual" | "forecast"
  ) {
    let previousAvailable = false;

    return points
      .map((point, index) => {
        const value = point[field];

        if (value === null) {
          previousAvailable = false;
          return "";
        }

        const command = previousAvailable
          ? "L"
          : "M";

        previousAvailable = true;

        return `${command}${x(index)},${y(value)}`;
      })
      .filter(Boolean)
      .join(" ");
  }

  const dateFormatter =
    new Intl.DateTimeFormat(
      ar ? "ar-SA" : "en-GB",
      {
        day: "numeric",
        month: "short",
        calendar: "gregory",
        numberingSystem: "latn",
        timeZone: timezone,
      }
    );

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">

      <h4 className="mb-4 text-[14px] font-black text-[#102747]">
        {ar
          ? "تطور القراءات الاقتصادية"
          : "Historical Economic Readings"}
      </h4>

      <div
        dir="ltr"
        className="overflow-x-auto"
      >

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto min-w-[480px] w-full"
          role="img"
          aria-label={
            ar
              ? "القراءات الفعلية والمتوقعة"
              : "Actual and forecast readings"
          }
        >

          {[0, 1, 2, 3, 4].map((index) => {
            const value =
              upper -
              ((upper - lower) * index) / 4;

            return (
              <g key={index}>

                <line
                  x1={left}
                  x2={width - right}
                  y1={y(value)}
                  y2={y(value)}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                />

                <text
                  x={left - 8}
                  y={y(value) + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#64748b"
                >
                  {value.toLocaleString("en-US", {
                    maximumFractionDigits: 6,
                  })}
                </text>

              </g>
            );
          })}

          <path
            d={buildPath("forecast")}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeDasharray="5 4"
          />

          <path
            d={buildPath("actual")}
            fill="none"
            stroke="#2059a4"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {points.map((point, index) => (

            <g key={`${point.date}-${index}`}>

              {point.forecast !== null && (
                <circle
                  cx={x(index)}
                  cy={y(point.forecast)}
                  r="3"
                  fill="#94a3b8"
                >
                  <title>
                    {displayValue(point.forecast)}
                  </title>
                </circle>
              )}

              {point.actual !== null && (
                <circle
                  cx={x(index)}
                  cy={y(point.actual)}
                  r="3.5"
                  fill="#2059a4"
                >
                  <title>
                    {displayValue(point.actual)}
                  </title>
                </circle>
              )}

              <text
                x={x(index)}
                y={height - 13}
                textAnchor="middle"
                fontSize="9"
                fill="#64748b"
              >
                {dateFormatter.format(
                  new Date(point.date)
                )}
              </text>

            </g>

          ))}

        </svg>

      </div>

      <div className="mt-2 flex flex-wrap justify-center gap-5 text-[11px] font-semibold text-slate-500">

        <span className="flex items-center gap-2">
          <span className="h-1 w-5 rounded-full bg-[#2059a4]" />
          {ar ? "الفعلي" : "Actual"}
        </span>

        <span className="flex items-center gap-2">
          <span className="h-1 w-5 rounded-full bg-slate-400" />
          {ar ? "المتوقع" : "Forecast"}
        </span>

      </div>

    </section>
  );
}

/* =========================================================
   HISTORICAL MARKET REACTION CHART
========================================================= */

function HistoricalMarketChart({
  history,
  language,
  timezone,
  symbol,
}: {
  history: HistoricalRelease[];
  language: "ar" | "en";
  timezone: string;
  symbol: string;
}) {

  const ar = language === "ar";

  const [period, setPeriod] =
    useState<(typeof REACTION_PERIODS)[number]>(60);

  const field =
    `change_${period}m_pct` as const;

  const points = useMemo(() => {

    return [...history]

      .filter(item =>
        Number.isFinite(
          Date.parse(item.event_datetime)
        )
      )

      .sort(
        (a, b) =>
          Date.parse(a.event_datetime) -
          Date.parse(b.event_datetime)
      )

      .map(item => ({

        eventKey: item.event_key,

        date: item.event_datetime,

        value:
          item.reaction?.analysis_status === "completed"

            ? toNumber(item.reaction[field])

            : null,

      }));

  }, [history, field]);

  const values = points

    .map(point => point.value)

    .filter(
      (value): value is number =>
        value !== null
    );

  const maximum = Math.max(
    0.01,
    ...values.map(Math.abs)
  ) * 1.2;

  const width = Math.max(
    800,
    points.length * 85 + 100
  );

  const height = 290;

  const left = 75;
  const right = 25;
  const top = 25;
  const bottom = 45;

  const chartWidth =
    width - left - right;

  const chartHeight =
    height - top - bottom;

  const columnWidth =
    chartWidth / Math.max(points.length, 1);

  const barWidth =
    Math.min(48, columnWidth * 0.55);

  const y = (value: number) =>
    top +
    ((maximum - value) / (maximum * 2)) *
      chartHeight;

  const zeroY = y(0);

  const dateFormatter =
    new Intl.DateTimeFormat(
      ar ? "ar-SA" : "en-GB",
      {
        day: "numeric",
        month: "short",
        year: "2-digit",
        calendar: "gregory",
        numberingSystem: "latn",
        timeZone: timezone,
      }
    );

  return (

    <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-4">

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

        <div>

          <h4 className="text-[14px] font-black text-[#102747]">

            {ar
              ? "مقارنة رد فعل الأسواق تاريخياً"
              : "Historical Market Reaction"}

          </h4>

          <p
            dir="ltr"
            className="mt-1 text-[11px] font-semibold text-slate-500"
          >
            {symbol}
          </p>

        </div>

        <div
          dir="ltr"
          className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
        >

          {REACTION_PERIODS.map(minutes => (

            <button
              key={minutes}
              type="button"
              aria-pressed={period === minutes}
              onClick={() => setPeriod(minutes)}
              className={`rounded-md px-3 py-2 text-[11px] font-black transition ${
                period === minutes
                  ? "bg-[#174b88] text-white"
                  : "text-slate-500 hover:bg-white"
              }`}
            >
              {minutes}m
            </button>

          ))}

        </div>

      </div>

      {values.length === 0 ? (

        <div className="rounded-xl bg-slate-50 p-8 text-center text-[12px] text-slate-500">

          {ar
            ? "لا تتوفر تحليلات سعرية مكتملة لهذه الفترة حتى الآن."
            : "No completed market analyses are available for this period yet."}

        </div>

      ) : (

        <div
          dir="ltr"
          className="overflow-x-auto"
        >

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full min-w-[600px]"
            role="img"
            aria-label={
              ar
                ? "مقارنة حركة السعر بين الإصدارات السابقة"
                : "Market movements across previous releases"
            }
          >

            {/* PRICE CHANGE GRID */}

            {[1, 0.5, 0, -0.5, -1].map(ratio => {

              const value = maximum * ratio;

              return (

                <g key={ratio}>

                  <line
                    x1={left}
                    x2={width - right}
                    y1={y(value)}
                    y2={y(value)}
                    stroke={
                      ratio === 0
                        ? "#94a3b8"
                        : "#e2e8f0"
                    }
                    strokeDasharray={
                      ratio === 0
                        ? undefined
                        : "4 4"
                    }
                  />

                  <text
                    x={left - 8}
                    y={y(value) + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748b"
                  >
                    {value.toFixed(3)}%
                  </text>

                </g>

              );

            })}

            {/* HISTORICAL RELEASE BARS */}

            {points.map((point, index) => {

              const center =
                left +
                (index + 0.5) * columnWidth;

              const value = point.value;

              const color =
                value === null
                  ? "#94a3b8"
                  : value > 0
                    ? "#059669"
                    : value < 0
                      ? "#dc2626"
                      : "#64748b";

              return (

                <g key={point.eventKey}>

                  {value !== null ? (

                    <>

                      <rect
                        x={center - barWidth / 2}
                        y={Math.min(
                          zeroY,
                          y(value)
                        )}
                        width={barWidth}
                        height={Math.max(
                          1,
                          Math.abs(
                            y(value) - zeroY
                          )
                        )}
                        fill={color}
                        rx="2"
                      >

                        <title>
                          {formatPercent(value)}
                        </title>

                      </rect>

                      <text
                        x={center}
                        y={
                          value >= 0
                            ? y(value) - 8
                            : y(value) + 14
                        }
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="bold"
                        fill={color}
                      >
                        {formatPercent(value)}
                      </text>

                    </>

                  ) : (

                    <text
                      x={center}
                      y={zeroY - 8}
                      textAnchor="middle"
                      fontSize="12"
                      fill="#94a3b8"
                    >
                      —
                    </text>

                  )}

                  <text
                    x={center}
                    y={height - 15}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#64748b"
                  >

                    {dateFormatter.format(
                      new Date(point.date)
                    )}

                  </text>

                </g>

              );

            })}

          </svg>

        </div>

      )}

      <div className="mt-3 flex flex-wrap justify-center gap-5 text-[11px] font-semibold text-slate-500">

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-emerald-600" />
          {ar ? "ارتفاع السعر" : "Price increase"}
        </span>

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-red-600" />
          {ar ? "انخفاض السعر" : "Price decrease"}
        </span>

        <span>
          {ar
            ? `${values.length} تحليل مكتمل`
            : `${values.length} completed analyses`}
        </span>

      </div>

      <p className="mt-3 text-center text-[10px] leading-5 text-slate-400">

        {ar
          ? "تعرض الأعمدة تغير السعر بعد الفترة المحددة مقارنة بالسعر المرجعي قبل الخبر. لا يتم احتساب التحليلات الجزئية."
          : "Bars represent price changes after the selected period relative to the pre-release baseline. Partial analyses are excluded."}

      </p>

    </section>

  );

}

/* =========================================================
   HISTORICAL RELEASE CANDLESTICK CHART
========================================================= */

type HistoricalCandlesResponse = {
  success: boolean;
  version: number;
  eventKey: string;
  releaseKey: string;
  eventDatetime: string;
  symbol: string;
  timeframe: string;
  status: "completed" | "partial" | "unavailable";
  coveragePercent: number;
  window: {
    from: string;
    to: string;
    expectedCandles: number;
  };
  candles: {
    time: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number | null;
  }[];
};

function HistoricalReleaseChart({
  eventKey,
  releaseKey,
  symbol,
  language,
  timezone,
}: {
  eventKey: string;
  releaseKey: string;
  symbol: string;
  language: "ar" | "en";
  timezone: string;
}) {

  const ar = language === "ar";

  const [result, setResult] =
    useState<HistoricalCandlesResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  const [requestVersion, setRequestVersion] =
    useState(0);

  useEffect(() => {

    let active = true;

    const controller = new AbortController();

    const timeout = window.setTimeout(
      () => controller.abort(),
      12000
    );

    setLoading(true);
    setResult(null);
    setError(false);

    async function loadCandles() {

      try {

        const params = new URLSearchParams({
          event: eventKey,
          release: releaseKey,
          symbol,
        });

        const response = await fetch(

          `/api/economic-calendar/v2/history/candles?${params.toString()}`,

          {
            signal: controller.signal,
          }

        );

        if (!response.ok) {

          throw new Error(
            `Historical candles HTTP ${response.status}`
          );

        }

        const payload: HistoricalCandlesResponse =
          await response.json();

        if (

          payload.success !== true ||

          payload.version !== 2 ||

          payload.eventKey !== eventKey ||

          payload.releaseKey !== releaseKey ||

          payload.symbol !== symbol ||

          payload.timeframe !== "M1" ||

          !Array.isArray(payload.candles) ||

          !payload.window ||

          !Number.isFinite(
            Date.parse(payload.window.from)
          ) ||

          !Number.isFinite(
            Date.parse(payload.window.to)
          ) ||

          !Number.isFinite(
            Date.parse(payload.eventDatetime)
          ) ||

          ![
            "completed",
            "partial",
            "unavailable",
          ].includes(payload.status)

        ) {

          throw new Error(
            "Invalid historical candles response"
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

    void loadCandles();

    return () => {

      active = false;

      controller.abort();

      window.clearTimeout(timeout);

    };

  }, [
    eventKey,
    releaseKey,
    symbol,
    requestVersion,
  ]);

  return (

    <section className="mt-4 min-w-0 space-y-3">

      <h5 className="text-[13px] font-black text-[#102747]">

        {ar
          ? "حركة السعر التاريخية حول موعد الخبر"
          : "Historical Price Action Around Release"}

      </h5>

      {loading && (

        <div
          role="status"
          className="animate-pulse rounded-xl border border-slate-200 bg-white p-8 text-center text-[12px] text-slate-500"
        >

          {ar
            ? "جاري تحميل الأسعار التاريخية..."
            : "Loading historical prices..."}

        </div>

      )}

      {error && !loading && (

        <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">

          <p className="text-[12px] text-slate-500">

            {ar
              ? "تعذر تحميل الشارت التاريخي."
              : "Unable to load the historical chart."}

          </p>

          <button
            type="button"
            onClick={() =>
              setRequestVersion(
                previous => previous + 1
              )
            }
            className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-4 py-2 text-[12px] font-bold text-[#174b88]"
          >

            {ar ? "إعادة المحاولة" : "Retry"}

          </button>

        </div>

      )}

      {result && !loading && !error && (

        <>

          {result.candles.length > 0 ? (

            <>

              <div className="flex flex-wrap items-center justify-between gap-2">

                <span
                  dir="ltr"
                  className="text-[12px] font-black text-[#174b88]"
                >
                  {symbol}
                </span>

                <span
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${
                    result.status === "completed"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >

                  {ar
                    ? "تغطية البيانات:"
                    : "Data coverage:"}{" "}

                  {Math.min(
                    100,
                    Math.max(
                      0,
                      toNumber(result.coveragePercent) ?? 0
                    )
                  ).toFixed(1)}%

                </span>

              </div>

              <PriceChart

                key={`${releaseKey}-${symbol}`}

                candles={result.candles}

                language={language}

                timezone={timezone}

                eventTimestamp={
                  Date.parse(result.eventDatetime)
                }

                windowFrom={result.window.from}

                windowTo={result.window.to}

              />

              {result.status === "partial" && (

                <p className="rounded-lg bg-amber-50 p-3 text-[11px] leading-6 text-amber-700">

                  {ar
                    ? "بعض بيانات الأسعار التاريخية غير متوفرة لهذا الإصدار."
                    : "Some historical price data is unavailable for this release."}

                </p>

              )}

            </>

          ) : (

            <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-[12px] text-slate-500">

              {ar
                ? "لا توجد شموع سعرية محفوظة لهذا الإصدار التاريخي."
                : "No archived price candles are available for this historical release."}

            </div>

          )}

        </>

      )}

    </section>

  );

}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function HistoricalReplay({
  language,
  timezone,
  event,
}: Props) {
  const ar = language === "ar";

  const assets = useMemo(() => {
    return Array.from(
      new Set(event.market_symbols ?? [])
    );
  }, [event.market_symbols]);

  const [selectedSymbol, setSelectedSymbol] =
    useState<string>("");

  const symbol =
    assets.find(
      (asset) => asset === selectedSymbol
    ) ??
    assets[0] ??
    "";

  const [result, setResult] =
    useState<HistoricalResponse | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [requestVersion, setRequestVersion] =
    useState(0);

  const [expandedRelease, setExpandedRelease] =
    useState<string | null>(null);

  const eligible =
    event.importance === 3 &&
    /^ta:[a-f0-9]{16}$/.test(event.event_key) &&
    Boolean(symbol);

  /* =======================================================
     LOAD STORED HISTORICAL DATA
  ======================================================= */

  useEffect(() => {
    setResult(null);
    setError(null);
    setExpandedRelease(null);

    if (!eligible || !symbol) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    let active = true;

    const timeout = window.setTimeout(
      () => controller.abort(),
      15000
    );

    async function loadHistory() {
      setLoading(true);

      try {
        const params = new URLSearchParams({
          event: event.event_key,
          symbol,
        });

        const response = await fetch(
          `${API_URL}?${params.toString()}`,
          {
            signal: controller.signal,
          }
        );

        if (response.status === 404) {
          if (active) {
            setError("not_found");
          }

          return;
        }

        if (!response.ok) {
          throw new Error(
            `Historical API HTTP ${response.status}`
          );
        }

        const payload = await response.json();

        if (
          payload.success !== true ||
          payload.version !== 2 ||
          payload.symbol !== symbol ||
          !Array.isArray(payload.history) ||
          !payload.statistics ||
          ![
            "collecting",
            "available",
            "insufficient_history",
          ].includes(payload.status)
        ) {
          throw new Error(
            "Invalid historical response"
          );
        }

        if (active) {
          setResult(payload);
        }

      } catch {
        if (active) {
          setError("request_failed");
        }

      } finally {
        window.clearTimeout(timeout);

        if (active) {
          setLoading(false);
        }
      }
    }

    void loadHistory();

    return () => {
      active = false;

      controller.abort();

      window.clearTimeout(timeout);
    };

  }, [
    event.event_key,
    symbol,
    eligible,
    requestVersion,
  ]);

  const statistics = result?.statistics;

  const headerCell =
    "whitespace-nowrap px-3 py-3 text-center text-[11px] font-bold text-slate-600";

  const valueCell =
    "whitespace-nowrap px-3 py-3 text-center text-[12px] font-semibold tabular-nums";

  /* =======================================================
     UNSUPPORTED EVENT
  ======================================================= */

  if (!eligible) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">

        <h3 className="text-[15px] font-black text-[#102747]">
          {ar
            ? "السجل التاريخي"
            : "Historical Replay"}
        </h3>

        <p className="mt-2 text-[13px] leading-7 text-slate-500">
          {ar
            ? "السجل التاريخي متاح للأحداث الاقتصادية مرتفعة الأهمية والمدعومة ببيانات تاريخية مرتبطة بالأسواق."
            : "Historical replay is available for supported high-impact economic events with associated market data."}
        </p>

      </div>
    );
  }

  /* =======================================================
     MAIN INTERFACE
  ======================================================= */

  return (
    <div
      dir={ar ? "rtl" : "ltr"}
      className="min-w-0 space-y-4"
    >

      {/* HEADER */}

      <div>

        <h3 className="text-[16px] font-black text-[#102747]">
          {ar
            ? "السجل التاريخي للمؤشر الاقتصادي"
            : "Historical Economic Replay"}
        </h3>

        <p className="mt-1 text-[12px] text-slate-500">
          {ar
            ? "تحليل الإصدارات السابقة ورد فعل الأسواق حول موعد صدورها"
            : "Previous economic releases and associated market price movements"}
        </p>

      </div>

      {/* MARKET SYMBOLS */}

      <div className="flex flex-wrap gap-2">

        {assets.map((asset) => (

          <button
            key={asset}
            type="button"
            dir="ltr"
            aria-pressed={symbol === asset}
            onClick={() =>
              setSelectedSymbol(asset)
            }
            className={`rounded-lg border px-4 py-2 text-[12px] font-black transition ${
              symbol === asset
                ? "border-[#174b88] bg-[#174b88] text-white"
                : "border-slate-200 bg-white text-slate-600 hover:bg-blue-50"
            }`}
          >
            {asset}
          </button>

        ))}

      </div>

      {/* LOADING */}

      {loading && (
        <div
          role="status"
          className="animate-pulse rounded-xl border border-slate-200 bg-slate-50 p-10 text-center text-[13px] text-slate-500"
        >
          {ar
            ? "جاري تحميل البيانات التاريخية..."
            : "Loading historical data..."}
        </div>
      )}

      {/* ERROR */}

      {error && !loading && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">

          <p className="text-[13px] text-slate-600">

            {error === "not_found"
              ? ar
                ? "لا تتوفر بيانات تاريخية لهذا الحدث والأصل المالي."
                : "Historical data is unavailable for this event and asset."
              : ar
                ? "تعذر تحميل السجل التاريخي."
                : "Unable to load historical data."}

          </p>

          <button
            type="button"
            onClick={() =>
              setRequestVersion(
                (previous) => previous + 1
              )
            }
            className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-4 py-2 text-[12px] font-bold text-[#174b88]"
          >
            {ar ? "إعادة المحاولة" : "Retry"}
          </button>

        </div>
      )}

      {/* HISTORICAL DATA */}

      {result &&
        result.symbol === symbol &&
        statistics &&
        !loading &&
        !error && (

          <>

            {/* COLLECTING DATA */}

            {result.status === "collecting" && (

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-8 text-center">

                <div className="text-[15px] font-black text-[#174b88]">
                  {ar
                    ? "البيانات التاريخية قيد التجميع"
                    : "Collecting historical data"}
                </div>

                <p className="mt-2 text-[12px] leading-7 text-slate-600">
                  {ar
                    ? "لم يتم تسجيل إصدارات سابقة لهذا المؤشر في الأرشيف بعد. ستظهر البيانات عند توفرها."
                    : "No previous releases have been archived for this indicator yet. Data will appear when available."}
                </p>

              </div>

            )}

            {result.history.length > 0 && (

              <>

                {/* STATISTICS */}

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">

                  <StatisticCard
                    label={
                      ar
                        ? "الإصدارات السابقة"
                        : "Previous releases"
                    }
                    value={String(
                      statistics.releaseCount
                    )}
                  />

                  <StatisticCard
                    label={
                      ar
                        ? "التحليلات المكتملة"
                        : "Completed reactions"
                    }
                    value={String(
                      statistics.completedReactionCount
                    )}
                  />

                  <StatisticCard
                    label={
                      ar
                        ? "متوسط التغير بعد ساعة"
                        : "Average 60m change"
                    }
                    value={formatPercent(
                      statistics.averageChange60m
                    )}
                    color={getChangeColor(
                      statistics.averageChange60m
                    )}
                    subtitle={
                      ar
                        ? `${statistics.sampleSize60m} عينة`
                        : `${statistics.sampleSize60m} samples`
                    }
                  />

                  <StatisticCard
                    label={
                      ar
                        ? "متوسط الحركة المطلقة"
                        : "Average absolute move"
                    }
                    value={formatAbsolutePercent(
                      statistics.averageAbsoluteChange60m
                    )}
                  />

                  <StatisticCard
                    label={
                      ar
                        ? "متوسط نسبة التقلب"
                        : "Average volatility ratio"
                    }
                    value={
                      statistics.averageVolatilityRatio === null
                        ? "—"
                        : `${statistics.averageVolatilityRatio.toFixed(2)}×`
                    }
                    subtitle={
                      ar
                        ? `${statistics.volatilitySampleSize} عينة`
                        : `${statistics.volatilitySampleSize} samples`
                    }
                  />

                  <StatisticCard
                    label={
                      ar
                        ? "ارتفاع / انخفاض بعد ساعة"
                        : "Up / Down after 60m"
                    }
                    value={
                      statistics.positiveReleaseCount === null ||
                      statistics.negativeReleaseCount === null
                        ? "—"
                        : `${statistics.positiveReleaseCount} / ${statistics.negativeReleaseCount}`
                    }
                  />

                </div>

                {/* INSUFFICIENT HISTORY */}

                {result.status === "insufficient_history" && (

                  <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[12px] leading-6 text-amber-800">
                    {ar
                      ? `العينة التاريخية غير كافية لعرض متوسطات حركة السعر. يتطلب التحليل ${statistics.minimumSampleSize} عينات صالحة على الأقل من التحليلات المكتملة.`
                      : `Insufficient historical data for average market movements. At least ${statistics.minimumSampleSize} valid samples from completed analyses are required.`}
                  </div>

                )}

                {/* ECONOMIC CHART */}

<HistoricalChart
  history={result.history}
  language={language}
  timezone={timezone}
/>

{/* HISTORICAL MARKET REACTION CHART */}

<HistoricalMarketChart
  history={result.history}
  language={language}
  timezone={timezone}
  symbol={symbol}
/>

                {/* HISTORICAL RELEASES */}

                <section className="min-w-0">

                  <h4 className="mb-3 text-[14px] font-black text-[#102747]">
                    {ar
                      ? "الإصدارات الاقتصادية السابقة"
                      : "Previous Economic Releases"}
                  </h4>

                  <div className="w-full overflow-x-auto rounded-xl border border-slate-200">

                    <table className="w-full min-w-[700px] border-collapse">

                      <thead className="bg-slate-100">

                        <tr>

                          <th className={headerCell}>
                            {ar ? "التاريخ" : "Date"}
                          </th>

                          <th className={headerCell}>
                            {ar ? "الفعلي" : "Actual"}
                          </th>

                          <th className={headerCell}>
                            {ar ? "المتوقع" : "Forecast"}
                          </th>

                          <th className={headerCell}>
                            {ar ? "السابق" : "Previous"}
                          </th>

                          <th className={headerCell}>
                            {ar
                              ? "المفاجأة"
                              : "Surprise"}
                          </th>

                          <th className={headerCell}>
                            {ar
                              ? "بعد 60 دقيقة"
                              : "After 60m"}
                          </th>

                          <th className={headerCell}>
                            {ar
                              ? "التفاصيل"
                              : "Details"}
                          </th>

                        </tr>

                      </thead>

                      {result.history.map((release) => {

                        const expanded =
                          expandedRelease ===
                          release.event_key;

                        const reaction =
                          release.reaction;

                        return (

                          <tbody
                            key={release.event_key}
                            className="border-t border-slate-200"
                          >

                            <tr className="transition hover:bg-slate-50">

                              <td className="whitespace-nowrap px-3 py-3 text-[12px] font-bold text-[#102747]">

                                <div>
                                  {formatReleaseDate(
                                    release.event_datetime,
                                    timezone,
                                    language
                                  )}
                                </div>

                                {release.reference_period && (
                                  <div className="mt-1 text-[10px] font-medium text-slate-400">
                                    {release.reference_period}
                                  </div>
                                )}

                              </td>

                              <td
                                dir="ltr"
                                className={`${valueCell} font-black text-[#102747]`}
                              >
                                {displayValue(
                                  release.actual_value
                                )}
                              </td>

                              <td
                                dir="ltr"
                                className={`${valueCell} text-slate-600`}
                              >
                                {displayValue(
                                  release.forecast_value
                                )}
                              </td>

                              <td
                                dir="ltr"
                                className={`${valueCell} text-slate-500`}
                              >
                                {displayValue(
                                  release.previous_value
                                )}
                              </td>

                              <td
                                dir="ltr"
                                className={`${valueCell} text-slate-600`}
                              >
                                {displayValue(
                                  release.surprise_value
                                )}
                              </td>

                              <td
                                dir="ltr"
                                className={`${valueCell} ${getChangeColor(
                                  reaction?.change_60m_pct
                                )}`}
                              >
                                {formatPercent(
                                  reaction?.change_60m_pct
                                )}

                                {reaction?.analysis_status === "partial" && (
                                  <div className="mt-1 text-[10px] font-medium text-amber-600">
                                    {ar ? "جزئي" : "Partial"}
                                  </div>
                                )}
                              </td>

                              <td className="px-3 py-3 text-center">

                                <button
                                  type="button"
                                  aria-expanded={expanded}
                                  onClick={() =>
                                    setExpandedRelease(
                                      expanded
                                        ? null
                                        : release.event_key
                                    )
                                  }
                                  className={`rounded-lg border px-3 py-1.5 text-[11px] font-bold ${
                                    expanded
                                      ? "border-blue-200 bg-blue-100 text-[#174b88]"
                                      : "border-slate-200 bg-white text-slate-500 hover:bg-blue-50"
                                  }`}
                                >
                                  {expanded
                                    ? ar
                                      ? "إغلاق"
                                      : "Close"
                                    : ar
                                      ? "عرض"
                                      : "View"}
                                </button>

                              </td>

                            </tr>

                            {/* EXPANDED RELEASE */}

                            {expanded && (

                              <tr>

                                <td
                                  colSpan={7}
                                  className="bg-slate-50 p-4"
                                >

                                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

                                    <h5 className="text-[13px] font-black text-[#102747]">
                                      {ar
                                        ? "رد فعل السوق لهذا الإصدار"
                                        : "Market reaction for this release"}
                                    </h5>

                                    <span
                                      dir="ltr"
                                      className="text-[11px] font-bold text-slate-500"
                                    >
                                      {formatTime(
                                        release.event_datetime,
                                        timezone
                                      )} · {symbol}
                                    </span>

                                  </div>

<HistoricalReleaseChart

  key={`${event.event_key}-${release.event_key}-${symbol}`}

  eventKey={event.event_key}

  releaseKey={release.event_key}

  symbol={symbol}

  language={language}

  timezone={timezone}

/>

                                  {reaction ? (

                                    <>

                                      <div className="mb-3 flex flex-wrap gap-3 text-[11px] font-semibold text-slate-500">

                                        <span>
                                          {reaction.analysis_status === "completed"
                                            ? ar
                                              ? "تحليل مكتمل"
                                              : "Completed analysis"
                                            : ar
                                              ? "تحليل جزئي"
                                              : "Partial analysis"}
                                        </span>

                                        {toNumber(
                                          reaction.coverage_percent
                                        ) !== null && (
                                          <span>
                                            {ar
                                              ? "التغطية:"
                                              : "Coverage:"}{" "}
                                            {Number(
                                              reaction.coverage_percent
                                            ).toFixed(1)}%
                                          </span>
                                        )}

                                      </div>

                                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">

                                        {REACTION_PERIODS.map(
                                          (minutes) => {

                                            const field =
                                              `change_${minutes}m_pct` as const;

                                            const change =
                                              reaction[field];

                                            return (

                                              <StatisticCard
                                                key={minutes}
                                                label={
                                                  ar
                                                    ? `بعد ${minutes} دقيقة`
                                                    : `After ${minutes}m`
                                                }
                                                value={formatPercent(change)}
                                                color={getChangeColor(change)}
                                              />

                                            );
                                          }
                                        )}

                                      </div>

                                      <div className="mt-3 grid grid-cols-3 gap-2">

                                        <StatisticCard
                                          label={
                                            ar
                                              ? "أقصى ارتفاع"
                                              : "Maximum upward move"
                                          }
                                          value={formatPercent(
                                            reaction.max_up_pct
                                          )}
                                          color={getChangeColor(
                                            reaction.max_up_pct
                                          )}
                                        />

                                        <StatisticCard
                                          label={
                                            ar
                                              ? "أقصى انخفاض"
                                              : "Maximum downward move"
                                          }
                                          value={formatPercent(
                                            reaction.max_down_pct
                                          )}
                                          color={getChangeColor(
                                            reaction.max_down_pct
                                          )}
                                        />

                                        <StatisticCard
                                          label={
                                            ar
                                              ? "نسبة التقلب"
                                              : "Volatility ratio"
                                          }
                                          value={
                                            toNumber(
                                              reaction.volatility_ratio
                                            ) === null
                                              ? "—"
                                              : `${Number(
                                                  reaction.volatility_ratio
                                                ).toFixed(2)}×`
                                          }
                                        />

                                      </div>

                                    </>

                                  ) : (

                                    <p className="rounded-lg border border-slate-200 bg-white p-4 text-center text-[12px] text-slate-500">
                                      {ar
                                        ? "لا تتوفر بيانات سعرية محفوظة لهذا الإصدار."
                                        : "No stored market reaction is available for this release."}
                                    </p>

                                  )}

                                </td>

                              </tr>

                            )}

                          </tbody>

                        );
                      })}

                    </table>

                  </div>

                </section>

              </>

            )}

          </>

        )}

      {/* METHODOLOGY */}

      <p className="border-t border-slate-100 pt-3 text-[11px] leading-6 text-slate-500">

        {ar
          ? "تعتمد الإحصائيات على الإصدارات السابقة للمؤشر الاقتصادي نفسه والتحليلات السعرية المكتملة. لا تمثل حركة الأسعار التاريخية توقعاً لنتائج الإصدارات المستقبلية، ولا تثبت أن الخبر كان السبب الوحيد لحركة السوق."
          : "Statistics are based on previous releases of the same economic indicator and completed market reaction analyses. Historical price movements do not predict future outcomes or establish that the release was their sole cause."}

      </p>

    </div>
  );
}