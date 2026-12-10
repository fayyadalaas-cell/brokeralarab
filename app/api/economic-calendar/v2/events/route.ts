import { buildMarketWeather } from "@/lib/economic-calendar/tickatlas-market-weather";
import { NextRequest, NextResponse } from "next/server";

import { createHash } from "node:crypto";

import {
  getTickAtlasPublicCalendar,
} from "@/lib/economic-calendar/tickatlas-public-data";

// ==========================================
// CONFIGURATION
// ==========================================

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export const maxDuration = 15;

// ==========================================
// ECONOMIC CALENDAR V2 API
// ==========================================

export async function GET(
  request: NextRequest
) {

  // Keep the new API unavailable in production
  // until the official launch.

  if (
    process.env.NODE_ENV === "production" &&
    process.env.ECONOMIC_CALENDAR_V2_ENABLED !== "true"
  ) {

    return NextResponse.json(

      {
        success: false,
        error: "Not found",
      },

      {
        status: 404,
        headers: {
          "Cache-Control": "no-store",
        },
      }

    );

  }

  try {

    const calendar =
      await getTickAtlasPublicCalendar();

    const marketWeather = {
      lastWeek: buildMarketWeather(calendar.events, calendar.info.weeks.lastWeek),
      currentWeek: buildMarketWeather(calendar.events, calendar.info.weeks.thisWeek),
      nextWeek: buildMarketWeather(calendar.events, calendar.info.weeks.nextWeek),
    };

    const payload = JSON.stringify({

      success: true,

      version: 2,

      events: calendar.events,

      count: calendar.count,

      info: calendar.info,
      marketWeather,

    });

    // ======================================
    // RESPONSE CACHE VALIDATION
    // ======================================

    const etag = `"${createHash("sha256")
      .update(payload)
      .digest("hex")}"`;

    const headers = {

      "Cache-Control":

        process.env.NODE_ENV === "production"

          ? "public, max-age=0, s-maxage=30, stale-while-revalidate=15"

          : "no-store",

      "ETag": etag,

      "X-Content-Type-Options": "nosniff",

    };

    const clientEtag =
      request.headers.get("if-none-match");

    if (clientEtag === etag) {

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

      "[Economic Calendar V2 API]",

      error

    );

    return NextResponse.json(

      {

        success: false,

        error:
          "Unable to load economic calendar",

      },

      {

        status: 503,

        headers: {

          "Cache-Control": "no-store",

        },

      }

    );

  }

}