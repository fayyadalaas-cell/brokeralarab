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

  /* =========================================================
     ACTIVE SESSION PROGRESS
  ========================================================= */

  const activeSession = featuredMarket?.isOpen
    ? featuredMarket.market.sessions.find(
        (session) =>
          featuredMarket.currentMinutes >= session.open &&
          featuredMarket.currentMinutes < session.close
      )
    : undefined;

  const sessionProgress =
    featuredMarket && activeSession
      ? Math.min(
          100,
          Math.max(
            0,
            (
              (featuredMarket.currentMinutes -
                activeSession.open) /
              (activeSession.close - activeSession.open)
            ) * 100
          )
        )
      : 0;

  /* =========================================================
     REMAINING MARKETS
  ========================================================= */

  const remainingMarkets = marketStates
    .filter(
      (item) =>
        item.market.id !== featuredMarket?.market.id
    )
    .sort((a, b) => {

      if (a.isOpen !== b.isOpen) {
        return Number(b.isOpen) - Number(a.isOpen);
      }

      return a.nextChangeMinutes - b.nextChangeMinutes;

    });

  /* =========================================================
     MAIN COMPONENT
  ========================================================= */

  return (

    <div
      dir="ltr"
      lang="en"
      className="
        flex
        h-full
        min-w-0
        flex-1
        flex-col
      "
    >

      {/* =====================================================
          EXTERNAL SECTION HEADER
      ====================================================== */}

      <div className="mb-4 flex min-h-[44px] shrink-0 items-center">

        <h2
          className="
            min-w-0
            text-[24px]
            font-black
            leading-8
            tracking-tight
            text-[#10233f]
          "
        >

          <Link
            href="/en/tools/market-hours"
            className="
              group/title
              inline-flex
              items-center
              gap-2
              transition
              duration-200
              hover:text-brand-600
            "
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
              className="
                shrink-0
                transition-transform
                duration-200
                group-hover/title:translate-x-1
              "
            >

              <path d="m9 18 6-6-6-6" />

            </svg>

          </Link>

        </h2>

      </div>

      {/* =====================================================
          MARKET HOURS SIDEBAR
      ====================================================== */}

      <div
        className="
          flex
          min-h-0
          flex-1
          flex-col
          overflow-hidden
          rounded-[24px]
          border
          border-slate-200
          bg-[#f6f9fc]
          shadow-[0_16px_45px_rgba(15,23,42,0.065)]
        "
      >

        {/* =================================================
            HEADER — MARKET STATUS AND LOCAL TIME
        ================================================== */}

        <div
          className="
            flex
            shrink-0
            items-center
            justify-between
            gap-3
            border-b
            border-slate-200
            px-4
            py-4
          "
        >

          {/* LEFT SIDE — TITLE */}

          <div className="min-w-0 flex-1">

            <div className="flex items-center gap-2">

              <span
                aria-hidden="true"
                className="
                  h-[19px]
                  w-[4px]
                  shrink-0
                  rounded-full
                  bg-[#194b92]
                "
              />

              <h3
                className="
                  text-[16px]
                  font-black
                  leading-6
                  text-[#10233f]
                "
              >

                Global Markets

              </h3>

            </div>

            <div
              className="
                mt-1
                flex
                items-center
                gap-1.5
                text-[11px]
                font-medium
                text-slate-500
              "
            >

              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="shrink-0 text-slate-400"
              >

                <circle cx="12" cy="12" r="9" />

                <path d="M12 7v5l3 2" />

              </svg>

              <span className="truncate">

                {timezone
                  ? `${formatTimezoneName(timezone)} time`
                  : "Your local time"}

              </span>

            </div>

          </div>

          {/* RIGHT SIDE — VISITOR TIME */}

          <div
            dir="ltr"
            className="
              shrink-0
              text-right
            "
          >

            <div
              className="
                whitespace-nowrap
                text-[19px]
                font-black
                leading-6
                tracking-tight
                tabular-nums
                text-[#194b92]
              "
            >

              {visitorTime || "--:--"}

            </div>

            <div
              className="
                mt-0.5
                text-[10px]
                font-semibold
                text-slate-400
              "
            >

              {utcOffset || "UTC"}

            </div>

          </div>

        </div>

        {/* =================================================
            CONTENT
        ================================================== */}

        <div
          className="
            flex
            min-h-0
            flex-1
            flex-col
            px-3
            pb-3
            pt-3
          "
        >

          {!now || !featuredMarket ? (

            /* =============================================
               LOADING STATE
            ============================================== */

            <div
              className="
                flex
                flex-1
                animate-pulse
                flex-col
                gap-3
              "
            >

              <div
                className="
                  h-[150px]
                  rounded-[18px]
                  border
                  border-slate-200
                  bg-white
                "
              />

              {[1, 2, 3].map((item) => (

                <div
                  key={item}
                  className="
                    flex
                    min-h-[58px]
                    flex-1
                    items-center
                    justify-between
                    gap-3
                  "
                >

                  <div className="flex items-center gap-3">

                    <div className="h-9 w-9 rounded-full bg-slate-200" />

                    <div className="space-y-2">

                      <div className="h-3 w-20 rounded-full bg-slate-200" />

                      <div className="h-2 w-12 rounded-full bg-slate-200" />

                    </div>

                  </div>

                  <div className="h-4 w-16 rounded-full bg-slate-200" />

                </div>

              ))}

            </div>

          ) : (

            <>

              {/* ===========================================
                  FEATURED MARKET
              ============================================ */}

              <div
                className="
                  relative
                  shrink-0
                  overflow-hidden
                  rounded-[18px]
                  border
                  border-[#d8e5f7]
                  bg-[linear-gradient(215deg,#ffffff_0%,#f3f7fe_55%,#e9f1fd_100%)]
                  px-3.5
                  pb-3
                  pt-3.5
                  shadow-[0_4px_14px_rgba(25,75,146,0.045)]
                "
              >

                {/* TOP ACCENT */}

                <div
                  aria-hidden="true"
                  className="
                    absolute
                    inset-x-0
                    top-0
                    h-[3px]
                    bg-gradient-to-r
                    from-[#194b92]
                    via-[#6799e5]
                    to-[#c6daf7]
                  "
                />

                {/* MARKET IDENTITY */}

                <div
                  className="
                    flex
                    items-center
                    justify-between
                    gap-2
                  "
                >

                  <div className="flex min-w-0 items-center gap-2.5">

                    {/* COUNTRY FLAG */}

                    <div
                      className="
                        flex
                        h-[40px]
                        w-[40px]
                        shrink-0
                        items-center
                        justify-center
                        overflow-hidden
                        rounded-full
                        bg-white
                        ring-2
                        ring-white
                        shadow-[0_2px_7px_rgba(15,23,42,0.12)]
                      "
                    >

                      <FlagIcon
                        country={
                          featuredMarket.market.code as
                            | "US"
                            | "GB"
                            | "JP"
                            | "AU"
                        }
                        className="
                          h-[40px]
                          w-[60px]
                          max-w-none
                          shrink-0
                        "
                      />

                    </div>

                    {/* MARKET NAME */}

                    <div className="min-w-0">

                      <div
                        className="
                          text-[14px]
                          font-black
                          leading-5
                          text-[#10233f]
                        "
                      >

                        {featuredMarket.market.name}

                      </div>

                      <div
                        className="
                          mt-0.5
                          text-left
                          text-[10px]
                          font-medium
                          leading-4
                          text-slate-500
                        "
                      >

                        {featuredMarket.market.shortName}

                      </div>

                    </div>

                  </div>

                  {/* MARKET STATUS */}

                  <span
                    className={`
                      inline-flex
                      shrink-0
                      items-center
                      gap-1.5
                      rounded-full
                      border
                      px-2
                      py-1
                      text-[10px]
                      font-bold
                      leading-4

                      ${
                        featuredMarket.isOpen
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-white text-slate-600"
                      }
                    `}
                  >

                    <span
                      className={`
                        h-1.5
                        w-1.5
                        rounded-full

                        ${
                          featuredMarket.isOpen
                            ? "bg-emerald-500"
                            : "bg-slate-400"
                        }
                      `}
                    />

                    {featuredMarket.isOpen
                      ? "Open Now"
                      : "Closed"}

                  </span>

                </div>

                {/* =========================================
                    MAIN COUNTDOWN
                ========================================= */}

                <div
                  className="
                    mt-3
                    flex
                    min-h-[45px]
                    items-center
                    justify-between
                    gap-2
                    border-t
                    border-[#dce7f6]
                    pt-2.5
                  "
                >

                  <span
                    className="
                      shrink-0
                      text-[11px]
                      font-semibold
                      text-slate-500
                    "
                  >

                    {featuredMarket.isOpen
                      ? "Closes in"
                      : "Opens in"}

                  </span>

                  <span
                    className="
                      text-right
                      text-[18px]
                      font-black
                      leading-6
                      tabular-nums
                      text-[#194b92]
                    "
                  >

                    {formatCountdown(
                      featuredMarket.nextChangeMinutes
                    )}

                  </span>

                </div>

                {/* =========================================
                    SESSION PROGRESS
                ========================================= */}

                {featuredMarket.isOpen && activeSession ? (

                  <div
                    className="
                      mt-2.5
                      h-[5px]
                      overflow-hidden
                      rounded-full
                      bg-[#dce7f7]
                    "
                    role="progressbar"
                    aria-label="Trading session progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(sessionProgress)}
                  >

                    <div
                      className="
                        h-full
                        rounded-full
                        bg-gradient-to-r
                        from-[#194b92]
                        to-[#6198e8]
                        transition-all
                        duration-700
                      "
                      style={{
                        width: `${sessionProgress}%`,
                      }}
                    />

                  </div>

                ) : (

                  <div
                    className="
                      mt-2.5
                      text-[10px]
                      font-semibold
                      text-[#5277aa]
                    "
                  >

                    Next market to open

                  </div>

                )}

              </div>

              {/* ===========================================
                  REMAINING MARKETS HEADER
              ============================================ */}

              <div
                className="
                  mt-4
                  flex
                  shrink-0
                  items-center
                  justify-between
                  gap-2
                  px-1
                  pb-1.5
                "
              >

                <span
                  className="
                    text-[13px]
                    font-black
                    text-[#10233f]
                  "
                >

                  Trading Sessions

                </span>

                <span
                  className="
                    text-[10px]
                    font-medium
                    text-slate-400
                  "
                >

                  Time Remaining

                </span>

              </div>

              {/* ===========================================
                  CLEAN MARKET LIST
              ============================================ */}

              <div
                className="
                  flex
                  min-h-0
                  flex-1
                  flex-col
                  divide-y
                  divide-slate-200/90
                "
              >

                {remainingMarkets.map((item) => (

                  <div
                    key={item.market.id}
                    className="
                      flex
                      min-h-[61px]
                      flex-1
                      items-center
                      justify-between
                      gap-2
                      px-1
                      py-2
                    "
                  >

                    {/* =====================================
                        MARKET FLAG AND NAME
                    ====================================== */}

                    <div
                      className="
                        flex
                        min-w-0
                        items-center
                        gap-2.5
                      "
                    >

                      {/* FLAG */}

                      <div
                        className="
                          flex
                          h-[34px]
                          w-[34px]
                          shrink-0
                          items-center
                          justify-center
                          overflow-hidden
                          rounded-full
                          bg-white
                          ring-2
                          ring-white
                          shadow-[0_2px_6px_rgba(15,23,42,0.10)]
                        "
                      >

                        <FlagIcon
                          country={
                            item.market.code as
                              | "US"
                              | "GB"
                              | "JP"
                              | "AU"
                          }
                          className="
                            h-[34px]
                            w-[51px]
                            max-w-none
                            shrink-0
                          "
                        />

                      </div>

                      {/* MARKET INFORMATION */}

                      <div className="min-w-0">

                        <div
                          className="
                            text-[13px]
                            font-bold
                            leading-5
                            text-[#10233f]
                          "
                        >

                          {item.market.name}

                        </div>

                        <div
                          className={`
                            mt-0.5
                            flex
                            items-center
                            gap-1.5
                            text-[11px]
                            font-medium
                            leading-4

                            ${
                              item.isOpen
                                ? "text-emerald-700"
                                : "text-slate-500"
                            }
                          `}
                        >

                          <span
                            aria-hidden="true"
                            className={`
                              h-1.5
                              w-1.5
                              shrink-0
                              rounded-full

                              ${
                                item.isOpen
                                  ? "bg-emerald-500"
                                  : "bg-slate-400"
                              }
                            `}
                          />

                          {item.isOpen
                            ? "Open"
                            : "Closed"}

                        </div>

                      </div>

                    </div>

                    {/* =====================================
                        MARKET COUNTDOWN
                    ====================================== */}

                    <div
                      className="
                        shrink-0
                        text-right
                      "
                      aria-label={`${
                        item.isOpen
                          ? "Closes in"
                          : "Opens in"
                      } ${formatCountdown(
                        item.nextChangeMinutes
                      )}`}
                    >

                      <div
                        className="
                          whitespace-nowrap
                          text-[15px]
                          font-black
                          leading-5
                          tabular-nums
                          text-[#194b92]
                        "
                      >

                        {formatCountdown(
                          item.nextChangeMinutes
                        )}

                      </div>

                      <div
                        className="
                          mt-0.5
                          text-[10px]
                          font-medium
                          leading-4
                          text-slate-400
                        "
                      >

                        {item.nextChangeType === "close"
                          ? "Until close"
                          : "Until open"}

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </>

          )}

          {/* ===============================================
              VIEW ALL MARKET HOURS BUTTON
          ================================================ */}

          <div className="mt-3 shrink-0">

            <Link
              href="/en/tools/market-hours"
              className="
                group
                flex
                min-h-[48px]
                w-full
                items-center
                justify-center
                gap-2.5
                rounded-[13px]
                bg-[linear-gradient(110deg,#194b92_0%,#1d56aa_55%,#245fbc_100%)]
                px-3
                py-3
                text-[13px]
                font-black
                text-white
                shadow-[0_5px_14px_rgba(25,75,146,0.16)]
                transition
                duration-300
                hover:brightness-110
              "
            >

              View All Market Hours

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="
                  shrink-0
                  transition-transform
                  duration-200
                  group-hover:translate-x-1
                "
              >

                <path d="M5 12h14" />

                <path d="m12 5 7 7-7 7" />

              </svg>

            </Link>

          </div>

        </div>

      </div>

    </div>

  );

}