"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

/* =========================================================
   BROKER ALARAB — MARKET HOURS SIDEBAR (ENGLISH)
========================================================= */

type MarketSession = {
  id: string;
  name: string;
  shortName: string;
  code: string;
  timezone: string;
  sessions: {
    open: number;
    close: number;
  }[];
};

type MarketState = {
  market: MarketSession;
  isOpen: boolean;
  currentMinutes: number;
  nextChangeMinutes: number;
  nextChangeType: "open" | "close";
};

/* =========================================================
   GLOBAL MARKETS
========================================================= */

const markets: MarketSession[] = [
  {
    id: "us",
    name: "U.S. Market",
    shortName: "NYSE / Nasdaq",
    code: "US",
    timezone: "America/New_York",
    sessions: [
      {
        open: 9 * 60 + 30,
        close: 16 * 60,
      },
    ],
  },
  {
    id: "london",
    name: "London Market",
    shortName: "London",
    code: "GB",
    timezone: "Europe/London",
    sessions: [
      {
        open: 8 * 60,
        close: 16 * 60 + 30,
      },
    ],
  },
  {
    id: "tokyo",
    name: "Tokyo Market",
    shortName: "Tokyo",
    code: "JP",
    timezone: "Asia/Tokyo",
    sessions: [
      {
        open: 9 * 60,
        close: 11 * 60 + 30,
      },
      {
        open: 12 * 60 + 30,
        close: 15 * 60 + 30,
      },
    ],
  },
  {
    id: "sydney",
    name: "Sydney Market",
    shortName: "Sydney",
    code: "AU",
    timezone: "Australia/Sydney",
    sessions: [
      {
        open: 10 * 60,
        close: 16 * 60,
      },
    ],
  },
];

/* =========================================================
   MARKET TIME HELPERS
========================================================= */

const weekdays = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

function weekdayIndex(day: string) {
  return weekdays.indexOf(day);
}

function getMarketTime(
  date: Date,
  timeZone: string
) {

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(date);

  const hour = Number(
    parts.find((part) => part.type === "hour")?.value ?? 0
  );

  const minute = Number(
    parts.find((part) => part.type === "minute")?.value ?? 0
  );

  const weekday =
    parts.find((part) => part.type === "weekday")?.value ?? "Sun";

  return {
    weekday,
    minutes: hour * 60 + minute,
  };

}

function isTradingDay(day: string) {
  return !["Sat", "Sun"].includes(day);
}

function daysUntilNextTradingDay(day: string) {

  const current = weekdayIndex(day);

  for (let i = 1; i <= 7; i++) {

    const next =
      weekdays[(current + i) % 7];

    if (isTradingDay(next)) {
      return i;
    }

  }

  return 1;

}

/* =========================================================
   CALCULATE MARKET STATE
========================================================= */

function calculateMarketState(
  market: MarketSession,
  now: Date
): MarketState {

  const { weekday, minutes } =
    getMarketTime(now, market.timezone);

  const tradingDay =
    isTradingDay(weekday);

  if (!tradingDay) {

    const days =
      daysUntilNextTradingDay(weekday);

    const firstOpen =
      market.sessions[0].open;

    return {
      market,
      isOpen: false,
      currentMinutes: minutes,
      nextChangeMinutes:
        days * 24 * 60 - minutes + firstOpen,
      nextChangeType: "open",
    };

  }

  for (let i = 0; i < market.sessions.length; i++) {

    const session = market.sessions[i];

    if (
      minutes >= session.open &&
      minutes < session.close
    ) {

      return {
        market,
        isOpen: true,
        currentMinutes: minutes,
        nextChangeMinutes:
          session.close - minutes,
        nextChangeType: "close",
      };

    }

    if (minutes < session.open) {

      return {
        market,
        isOpen: false,
        currentMinutes: minutes,
        nextChangeMinutes:
          session.open - minutes,
        nextChangeType: "open",
      };

    }

  }

  const days =
    daysUntilNextTradingDay(weekday);

  const firstOpen =
    market.sessions[0].open;

  return {
    market,
    isOpen: false,
    currentMinutes: minutes,
    nextChangeMinutes:
      days * 24 * 60 - minutes + firstOpen,
    nextChangeType: "open",
  };

}

/* =========================================================
   FORMAT COUNTDOWN
========================================================= */

function formatCountdown(totalMinutes: number) {

  const safeMinutes =
    Math.max(0, Math.floor(totalMinutes));

  const days =
    Math.floor(safeMinutes / 1440);

  const hours =
    Math.floor((safeMinutes % 1440) / 60);

  const minutes =
    safeMinutes % 60;

  if (days > 0) {

    if (hours > 0) {
      return `${days}d ${hours}h`;
    }

    return `${days}d`;

  }

  if (hours > 0) {

    if (minutes > 0) {
      return `${hours}h ${minutes}m`;
    }

    return `${hours}h`;

  }

  return `${minutes}m`;

}

/* =========================================================
   VISITOR TIMEZONE
========================================================= */

function getVisitorTimezone() {

  try {

    return Intl.DateTimeFormat()
      .resolvedOptions()
      .timeZone;

  } catch {

    return "UTC";

  }

}

function formatTimezoneName(timezone: string) {

  const city = timezone
    .split("/")
    .pop()
    ?.replaceAll("_", " ");

  if (!city) {
    return "Local Time";
  }

  const names: Record<string, string> = {
    Riyadh: "Riyadh",
    Dubai: "Dubai",
    Toronto: "Toronto",
    Montreal: "Montreal",
    Vancouver: "Vancouver",
    London: "London",
    Paris: "Paris",
    Berlin: "Berlin",
    Cairo: "Cairo",
    Amman: "Amman",
    Baghdad: "Baghdad",
    Kuwait: "Kuwait",
    Qatar: "Doha",
    Bahrain: "Manama",
    Muscat: "Muscat",
    Casablanca: "Casablanca",
    Tunis: "Tunis",
    Tokyo: "Tokyo",
    Sydney: "Sydney",
    "New York": "New York",
    Chicago: "Chicago",
    Detroit: "Detroit",
    Edmonton: "Edmonton",
    Halifax: "Halifax",
    Winnipeg: "Winnipeg",
  };

  return names[city] ?? city;

}

function formatVisitorTime(
  date: Date,
  timezone: string
) {

  try {

    return new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date);

  } catch {

    return "";

  }

}

function getUTCOffset(
  date: Date,
  timezone: string
) {

  try {

    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      timeZoneName: "shortOffset",
    }).formatToParts(date);

    const offset =
      parts.find(
        (part) => part.type === "timeZoneName"
      )?.value ?? "";

    return offset.replace("GMT", "UTC");

  } catch {

    return "";

  }

}

/* =========================================================
   SVG FLAGS
========================================================= */

function FlagIcon({
  country,
  className = "",
}: {
  country: "US" | "GB" | "JP" | "AU";
  className?: string;
}) {

  if (country === "US") {

    return (

      <svg
        viewBox="0 0 60 40"
        className={className}
        aria-label="United States"
      >

        <clipPath id="us-clip-en">
          <rect width="60" height="40" rx="4" />
        </clipPath>

        <g clipPath="url(#us-clip-en)">

          <rect
            width="60"
            height="40"
            fill="#fff"
          />

          {[0, 6.15, 12.3, 18.45, 24.6, 30.75, 36.9].map(
            (y) => (

              <rect
                key={y}
                y={y}
                width="60"
                height="3.08"
                fill="#B22234"
              />

            )
          )}

          <rect
            width="26"
            height="21.5"
            fill="#3C3B6E"
          />

          {[
            [4, 4],
            [9, 4],
            [14, 4],
            [19, 4],
            [24, 4],
            [6.5, 8],
            [11.5, 8],
            [16.5, 8],
            [21.5, 8],
            [4, 12],
            [9, 12],
            [14, 12],
            [19, 12],
            [24, 12],
            [6.5, 16],
            [11.5, 16],
            [16.5, 16],
            [21.5, 16],
          ].map(([cx, cy], index) => (

            <circle
              key={index}
              cx={cx}
              cy={cy}
              r="0.9"
              fill="#fff"
            />

          ))}

        </g>

      </svg>

    );

  }

  if (country === "GB") {

    return (

      <svg
        viewBox="0 0 60 40"
        className={className}
        aria-label="United Kingdom"
      >

        <clipPath id="gb-clip-en">
          <rect width="60" height="40" rx="4" />
        </clipPath>

        <g clipPath="url(#gb-clip-en)">

          <rect
            width="60"
            height="40"
            fill="#012169"
          />

          <path
            d="M0 0L60 40M60 0L0 40"
            stroke="#fff"
            strokeWidth="8"
          />

          <path
            d="M0 0L60 40M60 0L0 40"
            stroke="#C8102E"
            strokeWidth="4"
          />

          <path
            d="M30 0V40M0 20H60"
            stroke="#fff"
            strokeWidth="12"
          />

          <path
            d="M30 0V40M0 20H60"
            stroke="#C8102E"
            strokeWidth="7"
          />

        </g>

      </svg>

    );

  }

  if (country === "JP") {

    return (

      <svg
        viewBox="0 0 60 40"
        className={className}
        aria-label="Japan"
      >

        <rect
          width="60"
          height="40"
          rx="4"
          fill="#fff"
        />

        <circle
          cx="30"
          cy="20"
          r="10"
          fill="#BC002D"
        />

      </svg>

    );

  }

  return (

    <svg
      viewBox="0 0 60 40"
      className={className}
      aria-label="Australia"
    >

      <clipPath id="au-clip-en">
        <rect width="60" height="40" rx="4" />
      </clipPath>

      <g clipPath="url(#au-clip-en)">

        <rect
          width="60"
          height="40"
          fill="#012169"
        />

        <g transform="scale(.5)">

          <path
            d="M0 0L60 40M60 0L0 40"
            stroke="#fff"
            strokeWidth="8"
          />

          <path
            d="M0 0L60 40M60 0L0 40"
            stroke="#C8102E"
            strokeWidth="4"
          />

          <path
            d="M30 0V40M0 20H60"
            stroke="#fff"
            strokeWidth="12"
          />

          <path
            d="M30 0V40M0 20H60"
            stroke="#C8102E"
            strokeWidth="7"
          />

        </g>

        <circle cx="43" cy="10" r="2" fill="#fff" />
        <circle cx="49" cy="19" r="1.7" fill="#fff" />
        <circle cx="40" cy="27" r="1.7" fill="#fff" />
        <circle cx="53" cy="29" r="1.4" fill="#fff" />
        <circle cx="31" cy="31" r="2.2" fill="#fff" />

      </g>

    </svg>

  );

}

/* =========================================================
   MAIN SIDEBAR COMPONENT — PREMIUM MARKET STATUS
========================================================= */

export default function MarketHoursSidebarEn() {

  const [now, setNow] = useState<Date | null>(null);
  const [timezone, setTimezone] = useState("");

  useEffect(() => {
    setNow(new Date());
    setTimezone(getVisitorTimezone());

    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 30_000);

    return () => window.clearInterval(interval);
  }, []);

  const marketStates = useMemo(() => {
    if (!now) return [];

    return markets.map((market) =>
      calculateMarketState(market, now)
    );
  }, [now]);

  const openMarkets = marketStates.filter(
    (item) => item.isOpen
  );

  const nextMarket = [...marketStates]
    .filter((item) => !item.isOpen)
    .sort(
      (a, b) =>
        a.nextChangeMinutes - b.nextChangeMinutes
    )[0];

  const featuredMarket =
    openMarkets.find(
      (item) => item.market.id === "us"
    ) ??
    openMarkets[0] ??
    nextMarket;

  const visitorTime =
    now && timezone
      ? formatVisitorTime(now, timezone)
      : "";

  const utcOffset =
    now && timezone
      ? getUTCOffset(now, timezone)
      : "";

  return (
    <div
      dir="ltr"
      lang="en"
      className="flex h-full min-w-0 flex-1 flex-col"
    >

      {/* ===============================================
          EXTERNAL SECTION HEADER
      ================================================ */}

      <div className="mb-4 flex min-h-[44px] shrink-0 items-center">

        <h2 className="min-w-0 text-[24px] font-black leading-8 tracking-tight text-[#10233f]">

          <Link
            href="/en/tools/market-hours"
            className="group/title inline-flex items-center gap-2 transition duration-200 hover:text-brand-600"
          >

            Market Status

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 transition-transform duration-200 group-hover/title:translate-x-1"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>

          </Link>

        </h2>

      </div>

      {/* ===============================================
          PREMIUM MARKET SIDEBAR
      ================================================ */}

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-[#f5f8fc] shadow-[0_16px_45px_rgba(15,23,42,0.07)]">

        {/* ===========================================
            INTERNAL SIDEBAR HEADER
        ============================================ */}

        <div className="flex shrink-0 flex-col justify-center border-b border-slate-200 bg-[#f5f8fc] px-4 py-3">

          <div className="flex items-center justify-between gap-2">

            <div className="flex min-w-0 items-center gap-2">

              <span
                aria-hidden="true"
                className="h-[22px] w-[4px] shrink-0 rounded-full bg-brand-600"
              />

              <span className="text-[16px] font-black leading-6 text-[#10233f]">

                Global Markets

              </span>

            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1 text-[9px] font-black text-emerald-700">

              <span className="relative flex h-1.5 w-1.5">

                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />

                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />

              </span>

              LIVE

            </span>

          </div>

          <p className="mt-1 pl-3 text-[10px] font-medium leading-4 text-slate-500">

            Based on your local time

          </p>

        </div>

        {/* ===========================================
            MAIN SIDEBAR CONTENT
        ============================================ */}

        <div className="flex min-h-0 flex-1 flex-col px-3 pb-3 pt-3">

          {/* =========================================
              PREMIUM LOCAL TIME CARD
          ========================================== */}

          <div className="group relative shrink-0 overflow-hidden rounded-[16px] border border-[#d7e6ff] bg-[linear-gradient(145deg,#ffffff_0%,#eaf2ff_100%)] px-3 py-2.5 transition duration-300 hover:border-brand-400 hover:shadow-[0_8px_22px_rgba(37,99,235,0.10)]">

            {/* TOP BLUE ACCENT */}

            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-brand-600 via-blue-400 to-blue-100"
            />

            <div className="flex items-center justify-between gap-2">

              <div className="flex min-w-0 items-center gap-2.5">

                {/* CLOCK ICON */}

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border border-[#d7e6ff] bg-white text-brand-600 transition duration-300 group-hover:border-brand-400">

                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>

                </div>

                <div className="min-w-0">

                  <div className="text-[9px] font-bold text-slate-500">

                    Your Local Time

                  </div>

                  <div className="mt-0.5 truncate text-[12px] font-black text-[#10233f]">

                    {timezone
                      ? formatTimezoneName(timezone)
                      : "Detecting..."}

                  </div>

                </div>

              </div>

              <div className="shrink-0 text-right">

                <div className="whitespace-nowrap text-[21px] font-black leading-none tracking-tight tabular-nums text-brand-600">

                  {visitorTime || "--:--"}

                </div>

                <div className="mt-1 text-[9px] font-semibold text-slate-500">

                  {utcOffset || "UTC"}

                </div>

              </div>

            </div>

          </div>

          {/* =========================================
              LOADING STATE
          ========================================== */}

          {!now ? (

            <div className="flex flex-1 flex-col gap-2 py-3">

              {[1, 2, 3, 4].map((item) => (

                <div
                  key={item}
                  className="min-h-[48px] flex-1 animate-pulse rounded-[12px] bg-slate-200/70 motion-reduce:animate-none"
                />

              ))}

            </div>

          ) : (

            <>

              {/* =====================================
                  FEATURED MARKET
              ====================================== */}

              {featuredMarket && (

                <div
                  className={`group relative mt-2.5 shrink-0 overflow-hidden rounded-[16px] border px-3 py-2.5 transition duration-300 hover:shadow-[0_8px_20px_rgba(37,99,235,0.08)] ${
                    featuredMarket.isOpen
                      ? "border-emerald-200 bg-[linear-gradient(145deg,#ffffff_0%,#edf9f3_100%)]"
                      : "border-[#d7e6ff] bg-white hover:border-brand-400"
                  }`}
                >

                  {/* TOP ACCENT */}

                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] ${
                      featuredMarket.isOpen
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-200"
                        : "bg-gradient-to-r from-brand-600 to-blue-200"
                    }`}
                  />

                  <div className="mb-2 flex items-center justify-between gap-2">

                    <span className="text-[9px] font-black uppercase tracking-wide text-brand-600">

                      {featuredMarket.isOpen
                        ? "Featured Market"
                        : "Next to Open"}

                    </span>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-black ${
                        featuredMarket.isOpen
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >

                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          featuredMarket.isOpen
                            ? "animate-pulse bg-emerald-500 motion-reduce:animate-none"
                            : "bg-slate-400"
                        }`}
                      />

                      {featuredMarket.isOpen
                        ? "Open Now"
                        : "Closed"}

                    </span>

                  </div>

                  {/* FEATURED FLAG + COUNTDOWN */}

                  <div className="flex items-center justify-between gap-2">

                    <div className="flex min-w-0 items-center gap-2.5">

                      <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-slate-100 shadow-sm ring-1 ring-slate-200">

                        <FlagIcon
                          country={
                            featuredMarket.market.code as
                              | "US"
                              | "GB"
                              | "JP"
                              | "AU"
                          }
                          className="h-full w-full scale-[1.45] transition-transform duration-300 group-hover:scale-[1.55]"
                        />

                      </div>

                      <div className="min-w-0">

                        <div className="truncate text-[12px] font-black leading-tight text-[#10233f]">

                          {featuredMarket.market.name}

                        </div>

                        <div className="mt-1 truncate text-[9px] font-medium text-slate-500">

                          {featuredMarket.market.shortName}

                        </div>

                      </div>

                    </div>

                    <div className="shrink-0 border-l border-[#d7e6ff] pl-2 text-right">

                      <div
                        className={`whitespace-nowrap text-[19px] font-black leading-none tracking-tight tabular-nums ${
                          featuredMarket.isOpen
                            ? "text-emerald-700"
                            : "text-brand-600"
                        }`}
                      >

                        {formatCountdown(
                          featuredMarket.nextChangeMinutes
                        )}

                      </div>

                      <div className="mt-1 text-[9px] font-semibold text-slate-500">

                        {featuredMarket.nextChangeType === "close"
                          ? "Closes in"
                          : "Opens in"}

                      </div>

                    </div>

                  </div>

                  {/* DECORATIVE BLUE / GREEN LINE */}

                  <div
                    aria-hidden="true"
                    className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-[#e1eaf7]"
                  >

                    <div
                      className={`h-full w-full rounded-full transition-colors duration-300 ${
                        featuredMarket.isOpen
                          ? "bg-emerald-500"
                          : "bg-brand-600"
                      }`}
                    />

                  </div>

                </div>

              )}

              {/* =====================================
                  MARKET LIST HEADER
              ====================================== */}

              <div className="mt-2.5 flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 px-1 pb-1.5">

                <span className="text-[11px] font-black text-[#10233f]">

                  Trading Sessions

                </span>

                <span className="text-[9px] font-semibold text-slate-500">

                  Market Status

                </span>

              </div>

              {/* =====================================
                  MARKET ROWS — PREMIUM STYLE
              ====================================== */}

              <div className="flex min-h-0 flex-1 flex-col divide-y divide-slate-200">

                {marketStates
                  .filter(
                    (item) =>
                      item.market.id !==
                      featuredMarket?.market.id
                  )
                  .map((item) => (

                    <div
                      key={item.market.id}
                      className="group flex min-h-[59px] flex-1 flex-col justify-center rounded-[8px] px-1 py-1.5 transition-colors duration-200 hover:bg-[#eaf2ff]"
                    >

                      <div className="grid min-w-0 grid-cols-[34px_minmax(0,1fr)_78px] items-center gap-2">

                        {/* MARKET FLAG */}

                        <div className="flex h-[33px] w-[33px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-slate-100 shadow-sm ring-1 ring-slate-200 transition duration-300 group-hover:ring-brand-400">

                          <FlagIcon
                            country={
                              item.market.code as
                                | "US"
                                | "GB"
                                | "JP"
                                | "AU"
                            }
                            className="h-full w-full scale-[1.42] transition-transform duration-300 group-hover:scale-[1.52]"
                          />

                        </div>

                        {/* MARKET NAME */}

                        <div className="min-w-0">

                          <div className="truncate text-[12px] font-black text-[#10233f] transition-colors duration-200 group-hover:text-brand-600">

                            {item.market.name}

                          </div>

                          <div className="mt-0.5 flex items-center gap-1.5">

                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                item.isOpen
                                  ? "animate-pulse bg-emerald-500 motion-reduce:animate-none"
                                  : "bg-slate-400"
                              }`}
                            />

                            <span
                              className={`text-[9px] font-bold ${
                                item.isOpen
                                  ? "text-emerald-600"
                                  : "text-slate-500"
                              }`}
                            >

                              {item.isOpen
                                ? "Open"
                                : "Closed"}

                            </span>

                          </div>

                        </div>

                        {/* MARKET COUNTDOWN */}

                        <div className="min-w-0 text-right">

                          <div
                            className={`whitespace-nowrap text-[15px] font-black leading-none tracking-tight tabular-nums ${
                              item.isOpen
                                ? "text-emerald-700"
                                : "text-brand-600"
                            }`}
                          >

                            {formatCountdown(
                              item.nextChangeMinutes
                            )}

                          </div>

                          <div className="mt-1 text-[9px] font-semibold text-slate-500">

                            {item.nextChangeType === "close"
                              ? "Closes in"
                              : "Opens in"}

                          </div>

                        </div>

                      </div>

                      {/* BLUE ACCENT LINE */}

                      <div
                        aria-hidden="true"
                        className="relative mt-2 h-[3px] w-full overflow-hidden rounded-full bg-[#e1eaf7]"
                      >

                        <div
                          className={`h-full w-full rounded-full transition-colors duration-300 ${
                            item.isOpen
                              ? "bg-emerald-500/70 group-hover:bg-emerald-600"
                              : "bg-brand-500/50 group-hover:bg-brand-600"
                          }`}
                        />

                      </div>

                    </div>

                  ))}

              </div>

              

              {/* =====================================
                  PREMIUM FOOTER BUTTON
              ====================================== */}

              <Link
                href="/en/tools/market-hours"
                className="group mt-2.5 flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-[16px] bg-gradient-to-r from-brand-500 to-brand-600 px-3 text-[12px] font-extrabold text-white shadow-[0_14px_28px_rgba(37,99,235,0.24)] transition duration-300 hover:-translate-y-0.5 hover:brightness-110 motion-reduce:transform-none"
              >

                View All Market Hours

                <span
                  aria-hidden="true"
                  className="text-[15px] transition-transform duration-200 group-hover:translate-x-1"
                >

                  →

                </span>

              </Link>

            </>

          )}

        </div>

      </div>

    </div>
  );

}