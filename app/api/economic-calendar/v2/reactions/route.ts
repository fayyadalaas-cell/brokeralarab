import { NextRequest, NextResponse } from "next/server";

import { createHash } from "node:crypto";

import {
  getTickAtlasPublicReaction,
} from "@/lib/economic-calendar/tickatlas-public-reactions";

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
// PUBLIC MARKET REACTION API
// ==========================================

export async function GET(
  request: NextRequest
) {

  // Prevent premature production access.

  if (
    process.env.NODE_ENV === "production" &&
    process.env.ECONOMIC_CALENDAR_V2_ENABLED !== "true"
  ) {

    return errorResponse("Not found", 404);

  }

  // ========================================
  // VALIDATE REQUEST PARAMETERS
  // ========================================

  const params = request.nextUrl.searchParams;

  const eventKey = params.get("event");

  const symbol = params.get("symbol");

  if (
    !eventKey ||
    !/^ta:[a-f0-9]{16}$/.test(eventKey)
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
    params.getAll("symbol").length !== 1
  ) {

    return errorResponse(
      "Duplicate request parameters",
      400
    );

  }

  // ========================================
  // LOAD MARKET REACTION
  // ========================================

  try {

    const result =
      await getTickAtlasPublicReaction(
        eventKey,
        symbol
      );

    if (!result) {

      return errorResponse(
        "Market reaction not found",
        404
      );

    }

    const payload = JSON.stringify({
      success: true,
      version: 2,
      ...result,
    });

    const etag = `"${createHash("sha256")
      .update(payload)
      .digest("hex")}"`;

    // ======================================
    // CACHE POLICY
    // ======================================

    const cacheControl =

      process.env.NODE_ENV !== "production"

        ? "no-store"

        : result.status === "completed"

          ? "public, max-age=0, s-maxage=300, stale-while-revalidate=30"

          : "public, max-age=0, s-maxage=30, stale-while-revalidate=15";

    const headers = {

      "Cache-Control": cacheControl,

      "ETag": etag,

      "X-Content-Type-Options": "nosniff",

    };

    if (
      request.headers.get("if-none-match") === etag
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
      "[Economic Calendar V2 Reactions API]",
      error
    );

    return errorResponse(
      "Unable to load market reaction",
      503
    );

  }

}