import { NextRequest, NextResponse } from "next/server";

import {
  getCalendarDatabase,
} from "@/lib/economic-calendar/database";

import {
  getTickAtlasPublicHistory,
} from "@/lib/economic-calendar/tickatlas-public-history";

import {
  MARKET_SYMBOLS,
  type MarketSymbol,
} from "@/lib/economic-calendar/tickatlas-market-provider";

// ==========================================
// CONFIGURATION
// ==========================================

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export const maxDuration = 15;

const PROVIDER = "tickatlas";

const MINUTE = 60_000;

// ==========================================
// ERROR RESPONSE
// ==========================================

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

// ==========================================
// HISTORICAL CANDLES API
// ==========================================

export async function GET(
  request: NextRequest
) {

  if (
    process.env.NODE_ENV === "production" &&
    process.env.ECONOMIC_CALENDAR_V2_ENABLED !== "true"
  ) {

    return errorResponse(
      "Not found",
      404
    );

  }

  const params =
    request.nextUrl.searchParams;

  const eventKey = params.get("event");

  const releaseKey = params.get("release");

  const symbol = params.get("symbol");

  // ========================================
  // VALIDATE PARAMETERS
  // ========================================

  if (

    !eventKey ||

    !releaseKey ||

    !/^ta:[a-f0-9]{16}$/.test(eventKey) ||

    !/^ta:[a-f0-9]{16}$/.test(releaseKey)

  ) {

    return errorResponse(
      "Invalid event identifier",
      400
    );

  }

  if (

    !symbol ||

    !MARKET_SYMBOLS.includes(
      symbol as MarketSymbol
    )

  ) {

    return errorResponse(
      "Unsupported market symbol",
      400
    );

  }

  if (

    params.getAll("event").length !== 1 ||

    params.getAll("release").length !== 1 ||

    params.getAll("symbol").length !== 1

  ) {

    return errorResponse(
      "Duplicate request parameters",
      400
    );

  }

  // ========================================
  // VERIFY HISTORICAL RELEASE
  // ========================================

  try {

    const history =
      await getTickAtlasPublicHistory(
        eventKey,
        symbol
      );

    if (!history) {

      return errorResponse(
        "Historical data not found",
        404
      );

    }

    const release = history.history.find(

      item => item.event_key === releaseKey

    );

    if (!release) {

      return errorResponse(
        "Historical release not found",
        404
      );

    }

    const eventTime =
      Date.parse(release.event_datetime);

    if (

      !Number.isFinite(eventTime) ||

      eventTime >= Date.now()

    ) {

      return errorResponse(
        "Invalid historical release",
        404
      );

    }

    // ======================================
    // CALCULATE HISTORICAL WINDOW
    // ======================================

    const windowStart =

      Math.floor(eventTime / MINUTE) *
        MINUTE - 30 * MINUTE;

    const windowEnd =

      Math.ceil(eventTime / MINUTE) *
        MINUTE + 120 * MINUTE;

    const expectedCandles =
      (windowEnd - windowStart) / MINUTE;

    const window = {

      from:
        new Date(windowStart).toISOString(),

      to:
        new Date(windowEnd).toISOString(),

      minutesBefore: 30,

      minutesAfter: 120,

      expectedCandles,

    };

    const database =
      getCalendarDatabase();

    // ======================================
    // VERIFY ARCHIVED MARKET JOB
    // ======================================

    const {
      data: archiveJob,
      error: archiveError,
    } = await database

      .from("economic_market_archive_jobs")

      .select(`
        event_datetime,
        window_start,
        window_end,
        status,
        stored_candles
      `)

      .eq("data_provider", PROVIDER)

      .eq("event_key", releaseKey)

      .eq("symbol", symbol)

      .eq("timeframe", "M1")

      .maybeSingle();

    if (archiveError) {

      throw new Error(
        archiveError.message
      );

    }

    const validArchive =

      archiveJob &&

      archiveJob.status !== "cancelled" &&

      Date.parse(
        archiveJob.event_datetime
      ) === eventTime &&

      Date.parse(
        archiveJob.window_start
      ) === windowStart &&

      Date.parse(
        archiveJob.window_end
      ) === windowEnd;

    if (!validArchive) {

      return NextResponse.json(

        {
          success: true,

          version: 2,

          eventKey,

          releaseKey,

          eventDatetime:
            release.event_datetime,

          symbol,

          timeframe: "M1",

          status: "unavailable",

          window,

          candles: [],

          coveragePercent: 0,

        },

        {
          headers: {
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
          },
        }

      );

    }

    // ======================================
    // LOAD STORED HISTORICAL CANDLES
    // ======================================

    const {
      data,
      error,
    } = await database

      .from("market_candles")

      .select(`
        candle_time,
        open_price,
        high_price,
        low_price,
        close_price,
        volume
      `)

      .eq("data_provider", PROVIDER)

      .eq("symbol", symbol)

      .eq("timeframe", "M1")

      .eq("is_closed", true)

      .gte(
        "candle_time",
        window.from
      )

      .lt(
        "candle_time",
        window.to
      )

      .order("candle_time")

      .limit(200);

    if (error) {

      throw new Error(
        error.message
      );

    }

    // ======================================
    // VALIDATE AND FORMAT CANDLES
    // ======================================

    const candles = (data ?? [])

      .filter(candle => {

        const timestamp =
          Date.parse(candle.candle_time);

        return (

          Number.isFinite(timestamp) &&

          timestamp % MINUTE === 0 &&

          timestamp >= windowStart &&

          timestamp < windowEnd

        );

      })

      .map(candle => ({

        time: Math.floor(
          Date.parse(candle.candle_time) / 1000
        ),

        open: candle.open_price,

        high: candle.high_price,

        low: candle.low_price,

        close: candle.close_price,

        volume: candle.volume,

      }));

    const coveragePercent = Math.min(

      100,

      candles.length /
        expectedCandles * 100

    );

    const status =

      candles.length === expectedCandles

        ? "completed"

        : candles.length > 0

          ? "partial"

          : "unavailable";

    // ======================================
    // PUBLIC RESPONSE
    // ======================================

    return NextResponse.json(

      {

        success: true,

        version: 2,

        eventKey,

        releaseKey,

        eventDatetime:
          release.event_datetime,

        symbol,

        timeframe: "M1",

        status,

        window,

        candles,

        coveragePercent,

        archiveStatus: archiveJob.status,

      },

      {

        headers: {

          "Cache-Control":

            process.env.NODE_ENV !== "production"

              ? "no-store"

              : status === "completed"

                ? "public, max-age=0, s-maxage=300, stale-while-revalidate=30"

                : "no-store",

          "X-Content-Type-Options":
            "nosniff",

        },

      }

    );

  } catch (error) {

    console.error(
      "[Historical Candles API]",
      error
    );

    return errorResponse(
      "Unable to load historical candles",
      503
    );

  }

}