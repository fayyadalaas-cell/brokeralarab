import "server-only";

import { randomUUID } from "node:crypto";

import {
  getCalendarDatabase,
} from "./database";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const DEFAULT_DAILY_LIMIT = 200;

// ==========================================
// TYPES
// ==========================================

export type TickAtlasRequestType =
  | "calendar"
  | "market"
  | "other";

// ==========================================
// BUDGET ERROR
// ==========================================

export class TickAtlasBudgetError extends Error {

  constructor() {

    super("TickAtlas daily API budget exhausted");

    this.name = "TickAtlasBudgetError";

  }

}

// ==========================================
// READ DAILY LIMIT
// ==========================================

export function getTickAtlasDailyLimit(): number {

  const value =
    process.env.TICKATLAS_DAILY_UNIT_LIMIT;

  if (value === undefined) {

    return DEFAULT_DAILY_LIMIT;

  }

  const limit = Number(value);

  if (

    !Number.isSafeInteger(limit) ||

    limit < 1 ||

    limit > 1000000

  ) {

    throw new Error(
      "Invalid TickAtlas daily unit limit"
    );

  }

  return limit;

}

// ==========================================
// RESERVE API REQUEST
// ==========================================

export async function reserveTickAtlasRequest(

  requestType: TickAtlasRequestType,

  units: number

): Promise<string> {

  if (

    !Number.isSafeInteger(units) ||

    units <= 0

  ) {

    throw new Error(
      "Invalid TickAtlas request units"
    );

  }

  const database =
    getCalendarDatabase();

  const reservationId =
    randomUUID();

  const { data, error } = await database.rpc(

    "reserve_financial_api_request",

    {

      p_reservation_id: reservationId,

      p_provider: PROVIDER,

      p_request_type: requestType,

      p_units: units,

      p_daily_limit:
        getTickAtlasDailyLimit(),

    }

  );

  if (error) {

    throw new Error(
      `TickAtlas budget reservation failed: ${error.message}`
    );

  }

  if (data !== true) {

    throw new TickAtlasBudgetError();

  }

  return reservationId;

}

// ==========================================
// SETTLE API REQUEST
// ==========================================

export async function settleTickAtlasRequest(

  reservationId: string,

  units: number,

  success: boolean

): Promise<void> {

  const database =
    getCalendarDatabase();

  const { data, error } = await database.rpc(

    "settle_financial_api_request",

    {

      p_reservation_id: reservationId,

      p_consumed_units: units,

      p_success: success,

    }

  );

  if (error || data !== true) {

    throw new Error(

      `TickAtlas settlement failed: ${
        error?.message ?? "Reservation rejected"
      }`

    );

  }

}

// ==========================================
// PROTECTED API EXECUTION
// ==========================================

export async function withTickAtlasBudget<T>(

  requestType: TickAtlasRequestType,

  units: number,

  execute: () => Promise<T>

): Promise<T> {

  const reservationId =
    await reserveTickAtlasRequest(

      requestType,

      units

    );

  let result: T;

  try {

    result = await execute();

  } catch (requestError) {

    try {

      // Conservatively charge failed requests.

      await settleTickAtlasRequest(

        reservationId,

        units,

        false

      );

    } catch (settlementError) {

      console.error(

        "[TickAtlas Budget Settlement]",

        settlementError

      );

    }

    throw requestError;

  }

  await settleTickAtlasRequest(

    reservationId,

    units,

    true

  );

  return result;

}

// ==========================================
// EXPIRED RESERVATION CLEANUP
// ==========================================

export async function expireTickAtlasReservations(

  batchLimit: number = 100

): Promise<number> {

  const database =
    getCalendarDatabase();

  const { data, error } = await database.rpc(

    "expire_financial_api_reservations",

    {

      p_batch_limit: batchLimit,

    }

  );

  if (error) {

    throw new Error(
      `TickAtlas reservation cleanup failed: ${error.message}`
    );

  }

  return Number(data ?? 0);

}