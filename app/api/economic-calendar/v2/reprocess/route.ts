import { NextResponse } from "next/server";

import {
  timingSafeEqual,
} from "node:crypto";

import {
  reprocessTickAtlasCalendar,
} from "../../../../../lib/economic-calendar/tickatlas-reprocess";

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

// ==========================================
// LOCAL DRY RUN
// ==========================================

export async function GET() {

  if (process.env.NODE_ENV !== "development") {

    return NextResponse.json(
      {
        success: false,
        error: "Not found",
      },
      {
        status: 404,
      }
    );

  }

  try {

    const result =
      await reprocessTickAtlasCalendar();

    return NextResponse.json(
      result,
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );

  } catch (error) {

    console.error(
      "[TickAtlas Reprocess]",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Stored event reprocessing failed",
      },
      {
        status: 500,
      }
    );

  }

}

// ==========================================
// SECURE AUTHORIZATION
// ==========================================

function isAuthorized(request: Request): boolean {

  const secret = process.env.CRON_SECRET;

  if (!secret) {
    return false;
  }

  const authorization =
    request.headers.get("authorization") ?? "";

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
// LOCAL APPLY — INSERT NEW EVENTS ONLY
// ==========================================

export async function POST(request: Request) {

  if (process.env.NODE_ENV !== "development") {

    return NextResponse.json(
      {
        success: false,
        error: "Not found",
      },
      {
        status: 404,
      }
    );

  }

  if (!isAuthorized(request)) {

    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized",
      },
      {
        status: 401,
      }
    );

  }

  try {

    const body = await request.json();

    if (

      body?.confirmation !==
        "INSERT_STORED_EVENTS" ||

      typeof body?.expectedCandidates !== "number" ||

      !Number.isInteger(body.expectedCandidates) ||

      body.expectedCandidates <= 0

    ) {

      return NextResponse.json(
        {
          success: false,
          error: "Invalid reprocess confirmation",
        },
        {
          status: 400,
        }
      );

    }

    const result =
      await reprocessTickAtlasCalendar({

        apply: true,

        expectedCandidates:
          body.expectedCandidates,

      });

    return NextResponse.json(
      result,
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );

  } catch (error) {

    console.error(
      "[TickAtlas Reprocess Apply]",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Stored event insertion failed",
      },
      {
        status: 500,
      }
    );

  }

}