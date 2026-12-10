"use client";

import {
  useEffect,
  useMemo,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import type {
  CalendarApiResponse,
} from "./calendar-types";

/* =========================================================
   BROKER ALARAB — MARKET REACTION V2
========================================================= */

type CalendarEvent =
  CalendarApiResponse["events"][number];

type Props = {
  language: "ar" | "en";
  timezone: string;
  event: CalendarEvent;
};

type ReactionStatus =
  | "upcoming"
  | "pending"
  | "partial"
  | "completed"
  | "unavailable";

type Candle = {
  time: string | number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number | null;
};

type ReactionResponse = {
  success: boolean;
  version: number;
  symbol: string;
  status: ReactionStatus;
  timeframe: string;
  candles: Candle[];
  coveragePercent: number | null;
  reaction: Record<string, unknown> | null;
  window: {
    from: string;
    to: string;
    minutesBefore: number;
    minutesAfter: number;
    expectedCandles: number;
  };
};

const API_URL =
  "/api/economic-calendar/v2/reactions";

const SUPPORTED_SYMBOLS = [
  "XAUUSD",
  "EURUSD",
  "GBPUSD",
  "USDJPY",
  "USDCAD",
  "AUDUSD",
  "NZDUSD",
  "USDCHF",
  "USTECH100",
  "US500",
  "WTI",
  "BRENT",
];

const REACTION_PERIODS = [
  1, 5, 15, 30, 60, 120,
];

const STATUS_CONFIG = {
  upcoming: {
    ar: "لم يصدر الخبر بعد",
    en: "Upcoming event",
    color: "bg-blue-50 text-blue-700",
  },
  pending: {
    ar: "بانتظار بيانات السوق",
    en: "Awaiting market data",
    color: "bg-amber-50 text-amber-700",
  },
  partial: {
    ar: "بيانات جزئية",
    en: "Partial data",
    color: "bg-orange-50 text-orange-700",
  },
  completed: {
    ar: "البيانات مكتملة",
    en: "Data completed",
    color: "bg-emerald-50 text-emerald-700",
  },
  unavailable: {
    ar: "البيانات غير متوفرة",
    en: "Data unavailable",
    color: "bg-slate-100 text-slate-500",
  },
};

/* =========================================================
   HELPERS
========================================================= */

function toNumber(value: unknown): number | null {
  if (
    value === null ||
    value === undefined ||
    (typeof value === "string" &&
      !value.trim())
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

function formatPrice(value: unknown) {
  const number = toNumber(value);

  if (number === null) {
    return "—";
  }

  return number.toLocaleString("en-US", {
    maximumFractionDigits: 6,
  });
}

function formatChange(value: unknown) {
  const number = toNumber(value);

  if (number === null) {
    return "—";
  }

  return `${number > 0 ? "+" : ""}${number.toFixed(3)}%`;
}

function getTimestamp(value: string | number) {
  if (typeof value === "number") {
    return value < 1e12
      ? value * 1000
      : value;
  }

  return Date.parse(value);
}

/* =========================================================
   PRICE CHART
========================================================= */

export function PriceChart({
  candles,
  language,
  timezone,
  eventTimestamp,
  windowFrom,
  windowTo,
}: {
  candles: Candle[];
  language: "ar" | "en";
  timezone: string;
  eventTimestamp: number;
  windowFrom: string;
  windowTo: string;
}) {

  const ar = language === "ar";

  const [timeframe, setTimeframe] =
    useState<"M1" | "M5" | "M15">("M1");

  const [selectedTime, setSelectedTime] =
    useState<number | null>(null);

    const [cursorPrice, setCursorPrice] =
  useState<number | null>(null);

  const minutes =
    timeframe === "M15" ? 15 :
    timeframe === "M5" ? 5 : 1;

  const interval = minutes * 60_000;

  // ========================================
  // NORMALIZE AND AGGREGATE CANDLES
  // ========================================

  const points = useMemo(() => {

    const groups = new Map<
      number,
      {
        time: number;
        open: number;
        high: number;
        low: number;
        close: number;
      }[]
    >();

    for (const candle of candles) {

      const time = getTimestamp(candle.time);

      const open = toNumber(candle.open);
      const high = toNumber(candle.high);
      const low = toNumber(candle.low);
      const close = toNumber(candle.close);

      if (
        !Number.isFinite(time) ||
        time % 60_000 !== 0 ||
        open === null ||
        high === null ||
        low === null ||
        close === null ||
        high < Math.max(open, close, low) ||
        low > Math.min(open, close)
      ) {
        continue;
      }

      const bucket =
        Math.floor(time / interval) * interval;

      const group = groups.get(bucket) ?? [];

      group.push({
        time,
        open,
        high,
        low,
        close,
      });

      groups.set(bucket, group);

    }

    return Array.from(groups.entries())

      .sort((a, b) => a[0] - b[0])

      .flatMap(([time, group]) => {

        group.sort((a, b) => a.time - b.time);

        // Do not construct incomplete candles.

        if (
          group.length !== minutes ||
          group.some(
            (candle, index) =>
              candle.time !==
                time + index * 60_000
          )
        ) {
          return [];
        }

        return [{
          time,
          open: group[0].open,
          high: Math.max(
            ...group.map(candle => candle.high)
          ),
          low: Math.min(
            ...group.map(candle => candle.low)
          ),
          close: group[group.length - 1].close,
        }];

      });

  }, [candles, interval, minutes]);

  // ========================================
  // CHART DIMENSIONS
  // ========================================

  const width = 900;
  const height = 330;

  const left = 18;
  const right = 85;
  const top = 28;
  const bottom = 40;

  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;

  const from = Date.parse(windowFrom);
  const to = Date.parse(windowTo);

  const firstTime = Number.isFinite(from)
    ? from
    : points[0]?.time ?? 0;

  const lastTime =
    Number.isFinite(to) && to > firstTime
      ? to
      : (points[points.length - 1]?.time ??
          firstTime) + interval;

  const timeRange =
    Math.max(lastTime - firstTime, interval);

  const minPrice = points.length
    ? Math.min(...points.map(c => c.low))
    : 0;

  const maxPrice = points.length
    ? Math.max(...points.map(c => c.high))
    : 1;

  const padding = Math.max(
    (maxPrice - minPrice) * 0.08,
    Math.abs(minPrice) * 0.00001,
    0.000001
  );

  const lower = minPrice - padding;
  const upper = maxPrice + padding;

  const x = (time: number) =>
    left +
    ((time - firstTime) / timeRange) *
      chartWidth;

  const y = (price: number) =>
    top +
    ((upper - price) / (upper - lower)) *
      chartHeight;

  const candleWidth = Math.max(
    1,
    Math.min(
      32,
      (interval / timeRange) * chartWidth * 0.72
    )
  );

  const timeFormatter =
    new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });

  const selected =
    points.find(c => c.time === selectedTime)
    ?? points.find(
      c => c.time <= eventTimestamp &&
        c.time + interval > eventTimestamp
    )
    ?? points[points.length - 1];

  const selectedIndex = selected
    ? points.findIndex(
        c => c.time === selected.time
      )
    : -1;

  const showEventLine =
    Number.isFinite(eventTimestamp) &&
    eventTimestamp >= firstTime &&
    eventTimestamp <= lastTime;

    // ========================================
// INTERACTIVE CROSSHAIR
// ========================================

const crosshairPrice = Math.max(
  lower,
  Math.min(
    upper,
    cursorPrice ?? selected?.close ?? lower
  )
);

const crosshairX = selected
  ? x(selected.time + interval / 2)
  : left;

const crosshairY = y(crosshairPrice);

const timeLabelWidth = 58;

const timeLabelX = Math.max(
  left,
  Math.min(
    width - right - timeLabelWidth,
    crosshairX - timeLabelWidth / 2
  )
);

function updateCrosshair(
  event: ReactPointerEvent<SVGRectElement>
) {

  const svg =
    event.currentTarget.ownerSVGElement;

  if (!svg) {
    return;
  }

  const matrix = svg.getScreenCTM();

  if (!matrix) {
    return;
  }

  const point = svg.createSVGPoint();

  point.x = event.clientX;
  point.y = event.clientY;

  const position = point.matrixTransform(
    matrix.inverse()
  );

  if (
    !Number.isFinite(position.x) ||
    !Number.isFinite(position.y)
  ) {
    return;
  }

  const cursorX = Math.max(
    left,
    Math.min(
      width - right - 0.0001,
      position.x
    )
  );

  const cursorY = Math.max(
    top,
    Math.min(
      height - bottom,
      position.y
    )
  );

  const hoveredTime =
    firstTime +
    ((cursorX - left) / chartWidth) *
      timeRange;

  const candleTime =
    Math.floor(hoveredTime / interval) *
    interval;

  const hoveredCandle = points.find(
    candle => candle.time === candleTime
  );

  if (!hoveredCandle) {
    return;
  }

  const price =
    upper -
    ((cursorY - top) / chartHeight) *
      (upper - lower);

  setSelectedTime(hoveredCandle.time);

  setCursorPrice(price);

}

  // ========================================
  // INTERFACE
  // ========================================

  return (

    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

      {/* CHART TOOLBAR */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">

        <div>
          <div className="text-[13px] font-black text-[#102747]">
            {ar
              ? "حركة السعر حول الخبر"
              : "Price Action Around Release"}
          </div>

          <div className="mt-1 text-[11px] text-slate-500">
            {ar
              ? "الشموع اليابانية"
              : "Candlestick Chart"}
          </div>
        </div>

        <div
          dir="ltr"
          className="flex gap-1 rounded-lg bg-slate-100 p-1"
        >

          {(["M1", "M5", "M15"] as const).map(
            item => (

              <button
                key={item}
                type="button"
                aria-pressed={timeframe === item}
                onClick={() => {
  setTimeframe(item);
  setSelectedTime(null);
  setCursorPrice(null);
}}
                className={`rounded-md px-4 py-2 text-[12px] font-black transition ${
                  timeframe === item
                    ? "bg-[#174b88] text-white shadow-sm"
                    : "text-slate-500 hover:bg-white"
                }`}
              >
                {item}
              </button>

            )
          )}

        </div>

      </div>

      {/* SELECTED CANDLE INFORMATION */}

      {selected && (

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">

          <div
            dir="ltr"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] tabular-nums"
          >

            <span className="font-bold text-[#174b88]">
              {timeFormatter.format(selected.time)}
            </span>

            {[
              ["O", selected.open],
              ["H", selected.high],
              ["L", selected.low],
              ["C", selected.close],
            ].map(([label, price]) => (

              <span
                key={label}
                className="text-slate-500"
              >
                {label}:{" "}
                <strong className="text-[#102747]">
                  {formatPrice(price)}
                </strong>
              </span>

            ))}

          </div>

          <div dir="ltr" className="flex gap-1">

            <button
              type="button"
              aria-label={
                ar
                  ? "الشمعة السابقة"
                  : "Previous candle"
              }
              disabled={selectedIndex <= 0}
              onClick={() => {
  setSelectedTime(
    points[selectedIndex - 1].time
  );
  setCursorPrice(null);
}}
              className="rounded-md border border-slate-200 px-3 py-1 text-slate-600 disabled:opacity-30"
            >
              ‹
            </button>

            <button
              type="button"
              aria-label={
                ar
                  ? "الشمعة التالية"
                  : "Next candle"
              }
              disabled={
                selectedIndex >= points.length - 1
              }
              onClick={() => {
  setSelectedTime(
    points[selectedIndex + 1].time
  );
  setCursorPrice(null);
}}
              className="rounded-md border border-slate-200 px-3 py-1 text-slate-600 disabled:opacity-30"
            >
              ›
            </button>

          </div>

        </div>

      )}

      {/* CANDLESTICK CHART */}

      {points.length === 0 ? (

        <div className="p-10 text-center text-[13px] text-slate-500">

          {ar
            ? "لا تتوفر شموع مكتملة لهذا الإطار الزمني حالياً."
            : "No complete candles are available for this timeframe."}

        </div>

      ) : (

        <div
          dir="ltr"
          className="overflow-x-auto p-3"
        >

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full min-w-[540px]"
            role="img"
            aria-label={
              ar
                ? "شارت حركة السعر بالشموع اليابانية"
                : "Market reaction candlestick chart"
            }
          >

            {/* BEFORE AND AFTER BACKGROUND */}

            {showEventLine && (

              <>
                <rect
                  x={left}
                  y={top}
                  width={x(eventTimestamp) - left}
                  height={chartHeight}
                  fill="#f1f5f9"
                />

                <rect
                  x={x(eventTimestamp)}
                  y={top}
                  width={
                    width - right - x(eventTimestamp)
                  }
                  height={chartHeight}
                  fill="#f0fdf4"
                  opacity="0.55"
                />
              </>

            )}

            {/* PRICE GRID */}

            {[0, 1, 2, 3, 4, 5].map(index => {

              const price =
                upper -
                ((upper - lower) * index) / 5;

              const position = y(price);

              return (

                <g key={index}>

                  <line
                    x1={left}
                    x2={width - right}
                    y1={position}
                    y2={position}
                    stroke="#e2e8f0"
                    strokeDasharray="4 4"
                  />

                  <text
                    x={width - right + 10}
                    y={position + 4}
                    fontSize="11"
                    fill="#64748b"
                  >
                    {formatPrice(price)}
                  </text>

                </g>

              );

            })}

            {/* CANDLESTICKS */}

            {points.map(candle => {

              const center = x(
                candle.time + interval / 2
              );

              const color =
                candle.close >= candle.open
                  ? "#059669"
                  : "#dc2626";

              return (

                <g key={candle.time}>

                  <line
                    x1={center}
                    x2={center}
                    y1={y(candle.high)}
                    y2={y(candle.low)}
                    stroke={color}
                    strokeWidth="1.2"
                  />

                  <rect
                    x={center - candleWidth / 2}
                    y={Math.min(
                      y(candle.open),
                      y(candle.close)
                    )}
                    width={candleWidth}
                    height={Math.max(
                      1.2,
                      Math.abs(
                        y(candle.open) -
                        y(candle.close)
                      )
                    )}
                    fill={color}
                    rx="0.5"
                  />

                </g>

              );

            })}

            

            {/* NEWS RELEASE LINE */}

            {showEventLine && (

              <g pointerEvents="none">

                <line
                  x1={x(eventTimestamp)}
                  x2={x(eventTimestamp)}
                  y1={top}
                  y2={height - bottom}
                  stroke="#d97706"
                  strokeWidth="1.8"
                  strokeDasharray="5 4"
                />

                <text
                  x={x(eventTimestamp)}
                  y={16}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#b45309"
                >
                  {ar ? "موعد الخبر" : "News Release"}
                </text>

              </g>

            )}

            {/* INTERACTIVE CHART AREA */}

<rect
  x={left}
  y={top}
  width={chartWidth}
  height={chartHeight}
  fill="transparent"
  className="cursor-crosshair"
  onPointerEnter={updateCrosshair}
  onPointerMove={updateCrosshair}
  onPointerDown={updateCrosshair}
/>

            {/* TIME AXIS */}

            {[0, 1, 2, 3, 4, 5].map(index => {

              const time =
                firstTime +
                (timeRange * index) / 5;

              return (

                <text
                  key={index}
                  x={x(time)}
                  y={height - 14}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#64748b"
                >
                  {timeFormatter.format(time)}
                </text>

              );

            })}

            {/* INTERACTIVE CROSSHAIR AND AXIS LABELS */}

{selected && (

  <g pointerEvents="none">

    {/* VERTICAL CROSSHAIR */}

    <line
      x1={crosshairX}
      x2={crosshairX}
      y1={top}
      y2={height - bottom}
      stroke="#64748b"
      strokeWidth="0.9"
      strokeDasharray="4 3"
      opacity="0.85"
    />

    {/* HORIZONTAL CROSSHAIR */}

    <line
      x1={left}
      x2={width - right}
      y1={crosshairY}
      y2={crosshairY}
      stroke="#64748b"
      strokeWidth="0.9"
      strokeDasharray="4 3"
      opacity="0.85"
    />

    {/* LIVE PRICE LABEL */}

    <rect
      x={width - right + 2}
      y={crosshairY - 10}
      width={right - 4}
      height={20}
      rx={3}
      fill="#174b88"
    />

    <text
      x={width - right + right / 2}
      y={crosshairY + 3.8}
      textAnchor="middle"
      fontSize="10.5"
      fontWeight="bold"
      fill="#ffffff"
    >
      {formatPrice(crosshairPrice)}
    </text>

    {/* LIVE TIME LABEL */}

    <rect
      x={timeLabelX}
      y={height - 28}
      width={timeLabelWidth}
      height={21}
      rx={3}
      fill="#174b88"
    />

    <text
      x={timeLabelX + timeLabelWidth / 2}
      y={height - 14}
      textAnchor="middle"
      fontSize="11"
      fontWeight="bold"
      fill="#ffffff"
    >
      {timeFormatter.format(selected.time)}
    </text>

  </g>

)}

          </svg>

        </div>

      )}

      {/* LEGEND */}

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-100 px-3 py-3 text-[11px] text-slate-500">

        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
          {ar ? "ارتفاع السعر" : "Bullish"}
        </span>

        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-red-600" />
          {ar ? "انخفاض السعر" : "Bearish"}
        </span>

        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-amber-600" />
          {ar ? "موعد الخبر" : "News Release"}
        </span>

        <span dir="ltr">
          {points.length} {ar ? "شمعة" : "candles"} · {timeframe}
        </span>

      </div>

      {minutes > 1 && (

        <p className="px-4 pb-3 text-center text-[10px] text-slate-400">

          {ar
            ? "تم تجميع الشموع من بيانات الدقيقة الواحدة، مع استبعاد الفترات غير المكتملة."
            : "Candles are aggregated from M1 data, excluding incomplete intervals."}

        </p>

      )}

    </div>

  );

}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function MarketReaction({
  language,
  timezone,
  event,
}: Props) {
  const ar = language === "ar";

  const assets = useMemo(() => {
    return Array.from(
      new Set(event.market_symbols ?? [])
    ).filter((symbol) =>
      SUPPORTED_SYMBOLS.includes(symbol)
    );
  }, [event.market_symbols]);

  const [selectedSymbol, setSelectedSymbol] =
  useState<string>("");

const symbol =
  assets.find((asset) => asset === selectedSymbol)
  ?? assets[0]
  ?? "";

  const [result, setResult] =
    useState<ReactionResponse | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [requestVersion, setRequestVersion] =
    useState(0);

  const validEventKey =
    /^ta:[a-f0-9]{16}$/.test(event.event_key);

  /* =======================================================
     FETCH STORED MARKET REACTION
  ======================================================= */

  useEffect(() => {

  setResult(null);
  setError(null);

  if (!symbol || !validEventKey) {

    setLoading(false);

    return;

  }

  let active = true;

  let hasResult = false;

  let controller: AbortController | null = null;

  let nextTimer: number | undefined;

  const eventTime = event.event_datetime
    ? Date.parse(event.event_datetime)
    : NaN;

  const REFRESH_INTERVAL = 30_000;

  const ERROR_INTERVAL = 60_000;

  const ARCHIVE_WATCH_WINDOW =
    23 * 60 * 60_000;

  // ========================================
  // CHECK REFRESH ELIGIBILITY
  // ========================================

  function canRefresh() {

    return (

      active &&

      Number.isFinite(eventTime) &&

      Date.now() <
        eventTime + ARCHIVE_WATCH_WINDOW

    );

  }

  // ========================================
  // SCHEDULE NEXT REFRESH
  // ========================================

  function scheduleRefresh(delay: number) {

    if (!canRefresh()) {
      return;
    }

    if (nextTimer !== undefined) {

      window.clearTimeout(nextTimer);

    }

    nextTimer = window.setTimeout(() => {

      void loadReaction();

    }, delay);

  }

  // ========================================
  // LOAD MARKET REACTION
  // ========================================

  async function loadReaction() {

    if (!active) {
      return;
    }

    const currentController =
      new AbortController();

    controller = currentController;

    const timeout = window.setTimeout(

      () => currentController.abort(),

      12000

    );

    if (!hasResult) {

      setLoading(true);

    }

    try {

      const params = new URLSearchParams({

        event: event.event_key,

        symbol,

      });

      const response = await fetch(

        `${API_URL}?${params.toString()}`,

        {

          signal: currentController.signal,

          cache: "no-store",

        }

      );

      if (response.status === 404) {

        if (active && !hasResult) {

          setError("not_found");

        }

        return;

      }

      if (!response.ok) {

        throw new Error(

          `Market reaction HTTP ${response.status}`

        );

      }

      const payload: ReactionResponse =
        await response.json();

      if (

        payload.success !== true ||

        payload.version !== 2 ||

        payload.symbol !== symbol ||

        !Array.isArray(payload.candles) ||

        !Object.prototype.hasOwnProperty.call(

          STATUS_CONFIG,

          payload.status

        )

      ) {

        throw new Error(
          "Invalid market reaction response"
        );

      }

      if (!active) {
        return;
      }

      hasResult = true;

      setResult(payload);

      setError(null);

      // Completed reactions do not
      // require continuous refreshing.

      if (payload.status === "completed") {

        return;

      }

      // Upcoming events can refresh less
      // frequently until the release approaches.

      if (payload.status === "upcoming") {

        const timeUntilEvent =
          eventTime - Date.now();

        const delay = Math.max(

          REFRESH_INTERVAL,

          Math.min(

            300_000,

            timeUntilEvent

          )

        );

        scheduleRefresh(delay);

        return;

      }

      // Pending, partial and temporarily
      // unavailable market data.

      scheduleRefresh(REFRESH_INTERVAL);

    } catch {

      if (!active) {
        return;
      }

      // Keep existing chart data visible
      // during temporary refresh failures.

      if (!hasResult) {

        setError("request_failed");

      }

      scheduleRefresh(ERROR_INTERVAL);

    } finally {

      window.clearTimeout(timeout);

      if (active) {

        setLoading(false);

      }

    }

  }

  void loadReaction();

  // ========================================
  // CLEANUP
  // ========================================

  return () => {

    active = false;

    controller?.abort();

    if (nextTimer !== undefined) {

      window.clearTimeout(nextTimer);

    }

  };

}, [

  event.event_key,

  event.event_datetime,

  symbol,

  validEventKey,

  requestVersion,

]);

  const status = result
    ? STATUS_CONFIG[result.status]
    : null;

  const eventTimestamp = event.event_datetime
    ? Date.parse(event.event_datetime)
    : NaN;

  const coverage = toNumber(
    result?.coveragePercent
  );

  /* =======================================================
     NO SUPPORTED ASSETS
  ======================================================= */

  if (!validEventKey || assets.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">

        <h3 className="text-[15px] font-black text-[#102747]">
          {ar
            ? "رد فعل الأسواق"
            : "Market Reaction"}
        </h3>

        <p className="mt-2 text-[13px] text-slate-500">
          {ar
            ? "لا تتوفر بيانات حركة أسعار مرتبطة بهذا الحدث حالياً."
            : "Market reaction data is not currently available for this event."}
        </p>

      </div>
    );
  }

  /* =======================================================
     INTERFACE
  ======================================================= */

  return (
    <div
      dir={ar ? "rtl" : "ltr"}
      className="space-y-4"
    >

      {/* HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <h3 className="text-[16px] font-black text-[#102747]">
            {ar
              ? "رد فعل الأسواق"
              : "Market Reaction"}
          </h3>

          <p className="mt-1 text-[12px] text-slate-500">
            {ar
              ? "30 دقيقة قبل الخبر و120 دقيقة بعده"
              : "30 minutes before and 120 minutes after release"}
          </p>
        </div>

        {status && (
          <span className={`rounded-lg px-3 py-2 text-[11px] font-bold ${status.color}`}>
            {ar ? status.ar : status.en}
          </span>
        )}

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
            ? "جاري تحميل بيانات السوق..."
            : "Loading market data..."}
        </div>
      )}

      {/* ERROR */}

      {error && !loading && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">

          <p className="text-[13px] text-slate-600">
            {error === "not_found"
              ? ar
                ? "لا توجد بيانات محفوظة لهذا الحدث والأصل المالي."
                : "No stored data is available for this event and asset."
              : ar
                ? "تعذر تحميل بيانات السوق."
                : "Unable to load market data."}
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

      {/* MARKET DATA */}

      {result &&
        result.symbol === symbol &&
        !loading &&
        !error && (
          <>

            {result.status === "upcoming" ? (

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-8 text-center text-[13px] text-[#174b88]">
                {ar
                  ? "سيتم عرض رد فعل السوق عند توفر البيانات بعد صدور الخبر."
                  : "Market reaction will appear when data becomes available after the event."}
              </div>

            ) : (

              <>

                {/* COVERAGE */}

                {coverage !== null && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">

                    <div className="mb-2 flex items-center justify-between text-[12px] font-semibold text-slate-600">
                      <span>
                        {ar
                          ? "نسبة تغطية البيانات"
                          : "Data coverage"}
                      </span>

                      <span dir="ltr">
                        {Math.min(
                          100,
                          Math.max(0, coverage)
                        ).toFixed(1)}%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-[#2059a4]"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.max(0, coverage)
                          )}%`,
                        }}
                      />
                    </div>

                  </div>
                )}

                {/* PRICE CHART */}

                <PriceChart
  candles={result.candles}
  language={language}
  timezone={timezone}
  eventTimestamp={eventTimestamp}
  windowFrom={result.window.from}
  windowTo={result.window.to}
/>

                {/* BASELINE PRICE */}

                {toNumber(
                  result.reaction?.baseline_price
                ) !== null && (
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">

                    <span className="text-[12px] font-semibold text-slate-600">
                      {ar
                        ? "السعر المرجعي"
                        : "Baseline price"}
                    </span>

                    <span
                      dir="ltr"
                      className="text-[15px] font-black text-[#102747]"
                    >
                      {formatPrice(
                        result.reaction?.baseline_price
                      )}
                    </span>

                  </div>
                )}

{/* MARKET VOLATILITY */}

{result.reaction && (

  <div className="rounded-xl border border-slate-200 bg-white p-4">

    <h4 className="mb-4 text-[14px] font-black text-[#102747]">
      {ar
        ? "تحليل حركة السوق والتقلبات"
        : "Market Movement & Volatility"}
    </h4>

    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

      {[
        {
          ar: "أقصى ارتفاع",
          en: "Maximum Upside",
          value: result.reaction.max_up_pct,
          color: "text-emerald-600",
          signed: true,
        },
        {
          ar: "أقصى انخفاض",
          en: "Maximum Downside",
          value: result.reaction.max_down_pct,
          color: "text-rose-600",
          signed: true,
        },
        {
          ar: "التقلبات قبل الخبر",
          en: "Pre-release Volatility",
          value: result.reaction.volatility_before,
          color: "text-[#102747]",
          signed: false,
        },
        {
          ar: "التقلبات بعد الخبر",
          en: "Post-release Volatility",
          value: result.reaction.volatility_after,
          color: "text-[#102747]",
          signed: false,
        },
      ].map((item) => {

        const value = toNumber(item.value);

        return (

          <div
            key={item.en}
            className="rounded-xl border border-slate-100 bg-slate-50 p-3"
          >

            <div className="text-[11px] font-semibold text-slate-500">
              {ar ? item.ar : item.en}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[18px] font-black tabular-nums ${
                value === null
                  ? "text-slate-400"
                  : item.color
              }`}
            >

              {value === null

                ? "—"

                : item.signed

                  ? formatChange(value)

                  : `${value.toFixed(4)}%`}

            </div>

          </div>

        );

      })}

    </div>

    {(() => {

      const ratio = toNumber(
        result.reaction.volatility_ratio
      );

      if (ratio === null || ratio < 0) {
        return null;
      }

      const maximum = Math.max(1, ratio);

      return (

        <div className="mt-5 border-t border-slate-100 pt-4">

          <div className="mb-4 flex items-center justify-between gap-3">

            <span className="text-[12px] font-bold text-slate-600">
              {ar
                ? "مقارنة التقلبات قبل الخبر وبعده"
                : "Volatility Comparison"}
            </span>

            <span
              dir="ltr"
              className="text-[20px] font-black text-amber-600"
            >
              {ratio.toFixed(2)}×
            </span>

          </div>

          <div className="space-y-3">

            {[
              {
                label: ar ? "قبل الخبر" : "Before",
                value: 1,
                color: "bg-slate-400",
              },
              {
                label: ar ? "بعد الخبر" : "After",
                value: ratio,
                color: "bg-amber-500",
              },
            ].map((item) => (

              <div
                key={item.label}
                className="flex items-center gap-3"
              >

                <span className="w-20 shrink-0 text-[11px] font-semibold text-slate-500">
                  {item.label}
                </span>

                <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">

                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${(item.value / maximum) * 100}%`,
                    }}
                  />

                </div>

                <span
                  dir="ltr"
                  className="w-14 text-end text-[12px] font-bold text-slate-600"
                >
                  {item.value.toFixed(2)}×
                </span>

              </div>

            ))}

          </div>

        </div>

      );

    })()}

  </div>

)}

                {/* REACTION PERIODS */}

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">

                  {REACTION_PERIODS.map(
                    (minutes) => {

                      const change = toNumber(
                        result.reaction?.[
                          `change_${minutes}m_pct`
                        ]
                      );

                      const color =
                        change === null
                          ? "text-slate-400"
                          : change > 0
                            ? "text-emerald-600"
                            : change < 0
                              ? "text-rose-600"
                              : "text-slate-600";

                      return (
                        <div
                          key={minutes}
                          className="rounded-xl border border-slate-200 bg-white p-3 text-center"
                        >

                          <div className="text-[11px] font-semibold text-slate-500">
                            {ar
                              ? `بعد ${minutes} دقيقة`
                              : `After ${minutes}m`}
                          </div>

                          <div
                            dir="ltr"
                            className={`mt-2 text-[16px] font-black tabular-nums ${color}`}
                          >
                            {formatChange(change)}
                          </div>

                        </div>
                      );
                    }
                  )}

                </div>

              </>

            )}

          </>
        )}

      {/* DISCLAIMER */}

      <p className="border-t border-slate-100 pt-3 text-[11px] leading-6 text-slate-500">
        {ar
          ? "تعرض البيانات حركة السعر المسجلة حول موعد الحدث الاقتصادي، ولا تعني بالضرورة أن الحدث كان السبب الوحيد لهذه الحركة. البيانات التاريخية لا تضمن النتائج المستقبلية."
          : "The data reflects recorded price movements around the economic release and does not establish that the event was their sole cause. Historical performance does not guarantee future results."}
      </p>

    </div>
  );
}