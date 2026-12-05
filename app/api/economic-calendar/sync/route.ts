
import { NextRequest, NextResponse } from "next/server";
import {
  timingSafeEqual,
  randomUUID,
} from "node:crypto";

import {
  getCalendarDatabase,
} from "@/lib/economic-calendar/database";

import {
  syncEconomicCalendar,
} from "@/lib/economic-calendar/sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const DAY = 86_400_000;
const TIMEZONE = "America/Toronto";


// ==========================================
// DATE HELPERS
// ==========================================

function getToday(): string {

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;

}

function addDays(date: string, days: number) {

  return new Date(
    Date.parse(`${date}T00:00:00Z`) + days * DAY
  ).toISOString().slice(0, 10);

}

function getCurrentWeek() {

  const today = getToday();

  return addDays(
    today,
    -new Date(`${today}T00:00:00Z`).getUTCDay()
  );

}


// ==========================================
// SECURITY
// ==========================================

function isAuthorized(request: NextRequest) {

  const secret = process.env.CRON_SECRET;

  const authorization =
    request.headers.get("authorization");

  if (!secret || !authorization) return false;

  const expected = Buffer.from(`Bearer ${secret}`);
  const received = Buffer.from(authorization);

  return (
    expected.length === received.length &&
    timingSafeEqual(expected, received)
  );

}


// ==========================================
// PROTECTED CALENDAR SYNCHRONIZATION
// ==========================================

export async function GET(request: NextRequest) {

  if (!isAuthorized(request)) {

    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized",
      },
      {
        status: 401,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );

  }

  const { searchParams } = request.nextUrl;

  const scope = searchParams.get("scope");

  let from = searchParams.get("from");
  let to = searchParams.get("to");

  const writeEnabled =
    searchParams.get("write") === "true";


  // ========================================
  // AUTOMATIC DATE RANGE
  // ========================================

  if (scope) {

    const currentWeek = getCurrentWeek();

    switch (scope) {

      case "current":

        from = currentWeek;
        to = addDays(currentWeek, 6);

        break;

      case "next":

        from = addDays(currentWeek, 7);
        to = addDays(currentWeek, 13);

        break;

      case "last":

        from = addDays(currentWeek, -7);
        to = addDays(currentWeek, -1);

        break;

      default:

        return NextResponse.json(
          {
            success: false,
            error: "Invalid synchronization scope",
          },
          { status: 400 }
        );

    }

  }


  // ========================================
  // DATE VALIDATION
  // ========================================

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  if (
    !from ||
    !to ||
    !datePattern.test(from) ||
    !datePattern.test(to)
  ) {

    return NextResponse.json(
      {
        success: false,
        error: "Valid date range is required",
      },
      { status: 400 }
    );

  }

  const start = Date.parse(`${from}T00:00:00Z`);
  const end = Date.parse(`${to}T00:00:00Z`);

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    new Date(start).toISOString().slice(0, 10) !== from ||
    new Date(end).toISOString().slice(0, 10) !== to ||
    end < start ||
    end - start > 14 * DAY
  ) {

    return NextResponse.json(
      {
        success: false,
        error: "Invalid date range",
      },
      { status: 400 }
    );

  }


  
  // ========================================
  // RUN PROTECTED SYNCHRONIZATION
  // ========================================

  const lockToken = randomUUID();

  const database = getCalendarDatabase();

  let lockAcquired = false;

  try {

    if (writeEnabled) {

      const { data, error } = await database.rpc(
        "acquire_calendar_sync_lock",
        {
          p_lock_token: lockToken,
        }
      );

      if (error) {
        throw error;
      }

      if (data !== true) {

        return NextResponse.json(
          {
            success: true,
            mode: "skipped",
            reason: "Synchronization already running",
          },
          {
            headers: {
              "Cache-Control": "no-store",
            },
          }
        );

      }

      lockAcquired = true;

    }

    const result = await syncEconomicCalendar(
      from,
      to,
      !writeEnabled
    );

    return NextResponse.json(
      {
        scope: scope ?? "manual",
        from,
        to,
        ...result,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );

  } catch (error) {

    console.error(
      "[Economic Calendar Sync]",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Calendar synchronization failed",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );

  } finally {

    if (lockAcquired) {

      try {

        const { error } = await database.rpc(
          "release_calendar_sync_lock",
          {
            p_lock_token: lockToken,
          }
        );

        if (error) {
          console.error(
            "[Calendar Lock Release]",
            error
          );
        }

      } catch (error) {

        console.error(
          "[Calendar Lock Release]",
          error
        );

      }

    }

  }

}
