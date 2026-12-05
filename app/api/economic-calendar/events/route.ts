
import { NextRequest, NextResponse } from "next/server";
import { createHash } from "node:crypto";

import {
  getEconomicCalendarEvents,
} from "@/app/tools/economic-calendar/economic-calendar-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 15;


// ==========================================
// PUBLIC ECONOMIC CALENDAR API
// ==========================================

export async function GET(request: NextRequest) {

  try {

    const events =
      await getEconomicCalendarEvents();

    const payload = JSON.stringify({
      success: true,
      events,
      count: events.length,
    });

    const etag = `"${createHash("sha256")
      .update(payload)
      .digest("hex")}"`;

    const headers = {
      "Cache-Control":
        "public, max-age=0, s-maxage=30, stale-while-revalidate=15",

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
      "[Economic Calendar Public API]",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Unable to load economic calendar",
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
