import { NextRequest, NextResponse } from "next/server";
import { createHash } from "node:crypto";

import {
  getCalendarDatabase,
} from "@/lib/economic-calendar/database";

import {
  MARKET_SYMBOLS,
  type MarketSymbol,
} from "@/lib/economic-calendar/tickatlas-market-provider";

/* =========================================================
   BROKER ALARAB — WEEKLY MARKET IMPACT API
========================================================= */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 15;

const DEFAULT_TIMEZONE = "America/Toronto";

const MAX_EVENTS = 5;

/* =========================================================
   TYPES
========================================================= */

type EventStatus =
  | "upcoming"
  | "awaiting_analysis"
  | "completed";

type MarketImpactAsset = {
  symbol: MarketSymbol;
  coverage_percent: number;
  change_60m_pct: number | null;
  volatility_ratio: number | null;
};

type MarketImpactEvent = {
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
  assets: MarketImpactAsset[];
};

/* =========================================================
   VALIDATION UTILITIES
========================================================= */

function toNumber(value: unknown): number | null {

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

function isValidTimezone(
  timezone: string
): boolean {

  if (
    !timezone ||
    timezone.length > 80 ||
    !/^[A-Za-z0-9_+/-]+$/.test(timezone)
  ) {
    return false;
  }

  try {

    new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
    });

    return true;

  } catch {

    return false;

  }

}

function isValidWeekStart(
  value: string
): boolean {

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(
    `${value}T00:00:00Z`
  );

  if (!Number.isFinite(date.getTime())) {
    return false;
  }

  return (

    date.toISOString().slice(0, 10) === value &&

    date.getUTCFullYear() >= 2000 &&

    date.getUTCFullYear() <= 2100 &&

    date.getUTCDay() === 0

  );

}

/* =========================================================
   CURRENT WEEK FALLBACK
========================================================= */

function getCurrentWeekStart(
  timezone: string
): string {

  const parts = new Intl.DateTimeFormat(
    "en-CA",
    {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }
  ).formatToParts(new Date());

  const getPart = (type: string) =>
    parts.find(
      part => part.type === type
    )?.value;

  const date = new Date(

    `${getPart("year")}-${getPart("month")}-${getPart("day")}T00:00:00Z`

  );

  date.setUTCDate(

    date.getUTCDate() -
    date.getUTCDay()

  );

  return date.toISOString().slice(0, 10);

}

function getWeekEnd(
  weekStart: string
): string {

  const date = new Date(
    `${weekStart}T00:00:00Z`
  );

  date.setUTCDate(
    date.getUTCDate() + 6
  );

  return date.toISOString().slice(0, 10);

}

/* =========================================================
   ERROR RESPONSE
========================================================= */

function errorResponse(
  message: string,
  status: number
) {

  return NextResponse.json(

    {
      success: false,
      error: message,
    },

    {
      status,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    }

  );

}

/* =========================================================
   WEEKLY MARKET IMPACT API
========================================================= */

export async function GET(
  request: NextRequest
) {

  // Prevent premature production access.

  if (

    process.env.NODE_ENV === "production" &&

    process.env.ECONOMIC_CALENDAR_V2_ENABLED !== "true"

  ) {

    return errorResponse(
      "Not found",
      404
    );

  }

  /* =======================================================
     VALIDATE REQUEST PARAMETERS
  ======================================================= */

  const params =
    request.nextUrl.searchParams;

  if (

    params.getAll("weekStart").length > 1 ||

    params.getAll("timezone").length > 1

  ) {

    return errorResponse(
      "Duplicate request parameters",
      400
    );

  }

  const timezone =
    params.get("timezone") ??
    DEFAULT_TIMEZONE;

  if (!isValidTimezone(timezone)) {

    return errorResponse(
      "Invalid timezone",
      400
    );

  }

  const weekStart =
    params.get("weekStart") ??
    getCurrentWeekStart(timezone);

  if (!isValidWeekStart(weekStart)) {

    return errorResponse(
      "Invalid week start. Sunday is required.",
      400
    );

  }

  const weekEnd =
    getWeekEnd(weekStart);

  /* =======================================================
     LOAD WEEKLY MARKET IMPACT
  ======================================================= */

  try {

    const database =
      getCalendarDatabase();

    const {
      data,
      error,
    } = await database.rpc(

      "get_tickatlas_weekly_market_impact",

      {
        p_week_start: weekStart,
        p_timezone: timezone,
      }

    );

    if (error) {

      throw new Error(
        error.message
      );

    }

    /* =====================================================
       GROUP RESULTS BY ECONOMIC EVENT
    ===================================================== */

    const eventsMap = new Map<
      string,
      MarketImpactEvent
    >();

    for (const row of data ?? []) {

      if (

        typeof row.event_key !== "string" ||

        !/^ta:[a-f0-9]{16}$/.test(
          row.event_key
        ) ||

        !Number.isFinite(
          Date.parse(row.event_datetime)
        ) ||

        ![
          "upcoming",
          "awaiting_analysis",
          "completed",
        ].includes(row.event_status)

      ) {

        continue;

      }

      let event = eventsMap.get(
        row.event_key
      );

      if (!event) {

        event = {

          event_key: row.event_key,

          event_code:
            row.event_code ?? null,

          event_name_ar:
            row.event_name_ar,

          event_name_en:
            row.event_name_en,

          event_datetime:
            row.event_datetime,

          currency:
            row.currency,

          country_code:
            row.country_code,

          event_family:
            row.event_family,

          priority_score:
            toNumber(row.priority_score) ?? 0,

          status:
            row.event_status as EventStatus,

          assets: [],

        };

        eventsMap.set(
          row.event_key,
          event
        );

      }

      // Upcoming and unavailable events
      // must remain visible without price data.

      if (event.status !== "completed") {

        continue;

      }

      if (

        !row.symbol ||

        !MARKET_SYMBOLS.includes(
          row.symbol as MarketSymbol
        )

      ) {

        continue;

      }

      const coverage =
        toNumber(row.coverage_percent);

      if (coverage !== 100) {

        continue;

      }

      if (

        event.assets.some(
          asset =>
            asset.symbol === row.symbol
        )

      ) {

        continue;

      }

      event.assets.push({

        symbol:
          row.symbol as MarketSymbol,

        coverage_percent:
          coverage,

        change_60m_pct:
          toNumber(
            row.change_60m_pct
          ),

        volatility_ratio:
          toNumber(
            row.volatility_ratio
          ),

      });

    }

    /* =====================================================
       VALIDATE EVENT STATUS
    ===================================================== */

    const events = Array.from(
      eventsMap.values()
    )

      .map(event => {

        if (

          event.status === "completed" &&

          event.assets.length === 0

        ) {

          return {

            ...event,

            status:
              "awaiting_analysis" as const,

          };

        }

        return event;

      })

      .sort(

        (a, b) =>

          Date.parse(a.event_datetime) -
          Date.parse(b.event_datetime) ||

          a.event_key.localeCompare(
            b.event_key
          )

      )

      .slice(0, MAX_EVENTS);

    /* =====================================================
       WEEKLY STATISTICS
    ===================================================== */

    const completedEvents =
      events.filter(
        event => event.status === "completed"
      ).length;

    const upcomingEvents =
      events.filter(
        event => event.status === "upcoming"
      ).length;

    const awaitingAnalysisEvents =
      events.filter(
        event =>
          event.status === "awaiting_analysis"
      ).length;

    /* =====================================================
       PUBLIC RESPONSE
    ===================================================== */

    const payload = JSON.stringify({

      success: true,

      version: 2,

      weekStart,

      weekEnd,

      timezone,

      status:
        events.length > 0
          ? "available"
          : "collecting",

      totalEvents:
        events.length,

      completedEvents,

      upcomingEvents,

      awaitingAnalysisEvents,

      events,

    });

    /* =====================================================
       CACHE VALIDATION
    ===================================================== */

    const etag = `"${createHash("sha256")
      .update(payload)
      .digest("hex")}"`;

    const headers = {

      "Cache-Control":

        process.env.NODE_ENV === "production"

          ? "public, max-age=0, s-maxage=30, stale-while-revalidate=30"

          : "no-store",

      "ETag":
        etag,

      "X-Content-Type-Options":
        "nosniff",

    };

    if (

      request.headers.get(
        "if-none-match"
      ) === etag

    ) {

      return new NextResponse(null, {

        status: 304,

        headers,

      });

    }

    return new NextResponse(payload, {

      status: 200,

      headers: {

        ...headers,

        "Content-Type":
          "application/json; charset=utf-8",

      },

    });

  } catch (error) {

    console.error(

      "[Economic Calendar V2 Weekly Market Impact]",

      error

    );

    return errorResponse(

      "Unable to load weekly market impact",

      503

    );

  }

}