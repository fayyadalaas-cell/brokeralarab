import { NextRequest, NextResponse } from "next/server";

import {
  timingSafeEqual,
} from "node:crypto";

import {
  runTickAtlasJobs,
} from "@/lib/economic-calendar/tickatlas-job-runner";

// ==========================================
// CONFIGURATION
// ==========================================

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export const maxDuration = 60;

// ==========================================
// SECURE RESPONSE
// ==========================================

function jsonResponse(
  payload: Record<string, unknown>,
  status: number = 200
) {

  return NextResponse.json(payload, {

    status,

    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },

  });

}

// ==========================================
// CRON AUTHENTICATION
// ==========================================

function isAuthorized(
  request: NextRequest
): boolean {

  const secret = process.env.CRON_SECRET;

  if (!secret) {
    return false;
  }

  const authorization =
    request.headers.get("authorization");

  if (!authorization) {
    return false;
  }

  const expected = Buffer.from(
    `Bearer ${secret}`
  );

  const received = Buffer.from(
    authorization
  );

  if (expected.length !== received.length) {
    return false;
  }

  return timingSafeEqual(
    expected,
    received
  );

}

// ==========================================
// PROTECTED SCHEDULER ENDPOINT
// ==========================================

export async function GET(
  request: NextRequest
) {

  // Keep synchronization disabled in
  // production until the official launch.

  if (

    process.env.NODE_ENV === "production" &&

    process.env.ECONOMIC_CALENDAR_V2_SYNC_ENABLED
      !== "true"

  ) {

    return jsonResponse({

      success: false,

      error: "Not found",

    }, 404);

  }

  // ========================================
  // VERIFY AUTHORIZATION
  // ========================================

  if (!isAuthorized(request)) {

    return jsonResponse({

      success: false,

      error: "Unauthorized",

    }, 401);

  }

  // ========================================
  // DETERMINE EXECUTION MODE
  // ========================================

  const params =
    request.nextUrl.searchParams;

  const mode =
    params.get("mode") ?? "dry-run";

  if (

    params.getAll("mode").length > 1 ||

    !["dry-run", "write"].includes(mode)

  ) {

    return jsonResponse({

      success: false,

      error: "Invalid execution mode",

    }, 400);

  }

  const dryRun =
    mode !== "write";

  // Additional protection against
  // accidental writes.

  if (

    !dryRun &&

    process.env.ECONOMIC_CALENDAR_V2_SYNC_ENABLED
      !== "true"

  ) {

    return jsonResponse({

      success: false,

      error: "Synchronization writes disabled",

    }, 403);

  }

  // ========================================
  // EXECUTE SMART SCHEDULER
  // ========================================

  try {

    const result =
      await runTickAtlasJobs({

        dryRun,

      });

    return jsonResponse({

      ...result,

      version: 2,

    }, result.success ? 200 : 503);

  } catch (error) {

    console.error(

      "[Economic Calendar V2 Sync]",

      error

    );

    return jsonResponse({

      success: false,

      error: "Synchronization failed",

    }, 503);

  }

}