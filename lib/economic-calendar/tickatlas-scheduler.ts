import "server-only";

import { getCalendarDatabase } from "./database";

// ==========================================
// TYPES
// ==========================================

export interface TickAtlasSyncJob {

  job_key: string;

  data_provider: string;

  is_enabled: boolean;

  interval_seconds: number;

  last_started_at: string | null;

  last_success_at: string | null;

  next_run_at: string;

  consecutive_failures: number;

  last_error: string | null;

}

// ==========================================
// LOAD DUE JOBS
// ==========================================

export async function getDueTickAtlasJobs(

  now: Date = new Date()

): Promise<TickAtlasSyncJob[]> {

  const database = getCalendarDatabase();

  const { data, error } = await database

    .from("economic_sync_jobs")

    .select(`
      job_key,
      data_provider,
      is_enabled,
      interval_seconds,
      last_started_at,
      last_success_at,
      next_run_at,
      consecutive_failures,
      last_error
    `)

    .eq("data_provider", "tickatlas")

    .eq("is_enabled", true)

    .lte("next_run_at", now.toISOString())

    .order("next_run_at", {
      ascending: true,
    });

  if (error) {

    throw new Error(
      `TickAtlas scheduler read failed: ${error.message}`
    );

  }

  return (data ?? []) as TickAtlasSyncJob[];

}

// ==========================================
// FIND RECENT ECONOMIC RELEASES
// ==========================================

export async function getRecentReleaseCounts(

  now: Date = new Date()

) {

  const database = getCalendarDatabase();

  const currentTime = now.toISOString();

  const windowStart = new Date(

    now.getTime() - 30 * 60 * 1000

  ).toISOString();

  const { data, error } = await database

    .from("economic_calendar_staging")

    .select(`
      event_key,
      event_datetime,
      importance,
      actual,
      actual_status
    `)

    .eq("data_provider", "tickatlas")

    .eq("time_type", "scheduled")

    .eq("data_stale", false)

    .gte("event_datetime", windowStart)

    .lte("event_datetime", currentTime)

    .gte("importance", 1)

    .is("actual", null)

    .in("actual_status", [
      "pending",
      "unavailable",
    ]);

  if (error) {

    throw new Error(
      `Release window lookup failed: ${error.message}`
    );

  }

  const events = data ?? [];

  return {

    high: events.filter(
      event => event.importance === 3
    ).length,

    medium: events.filter(
      event => event.importance === 2
    ).length,

    low: events.filter(
      event => event.importance === 1
    ).length,

    total: events.length,

  };

}

// ==========================================
// FIND UPCOMING PRE-RELEASE EVENTS
// ==========================================

export async function getUpcomingReleaseCount(
  now: Date = new Date()
): Promise<number> {

  const database = getCalendarDatabase();

  const windowEnd = new Date(
    now.getTime() + 60 * 60 * 1000
  ).toISOString();

  const { count, error } = await database

    .from("economic_calendar_staging")

    .select("event_key", {
      count: "exact",
      head: true,
    })

    .eq("data_provider", "tickatlas")

    .eq("time_type", "scheduled")

    .eq("data_stale", false)

    .gte("importance", 2)

    .gt("event_datetime", now.toISOString())

    .lte("event_datetime", windowEnd)

    .is("actual", null)

    .eq("actual_status", "pending");

  if (error) {

    throw new Error(
      `Upcoming release lookup failed: ${error.message}`
    );

  }

  return count ?? 0;

}

// ==========================================
// BUILD SYNCHRONIZATION PLAN
// ==========================================

export async function buildTickAtlasSyncPlan(

  now: Date = new Date()

) {

  const jobs = await getDueTickAtlasJobs(now);

  // No enabled or due jobs:
  // No additional database or provider requests.

  if (jobs.length === 0) {

    return {

      shouldSyncCalendar: false,

      dueJobs: [],

      selectedJobs: [],

      skippedJobs: [],

      reasons: [],

      nextHours: null,

      prevHours: null,

      providerRequests: 0,

    };

  }

  const keys = new Set(
    jobs.map(job => job.job_key)
  );

  const selectedJobs: string[] = [];

  const skippedJobs: string[] = [];

  const reasons: string[] = [];

  let nextHours = 0;

  let prevHours = 0;

  // ========================================
  // UPDATE UPCOMING SCHEDULE
  // ========================================

  if (keys.has("calendar_schedule")) {

    selectedJobs.push(
      "calendar_schedule"
    );

    reasons.push(
      "Scheduled calendar refresh"
    );

    nextHours = Math.max(
      nextHours,
      336
    );

    prevHours = Math.max(
      prevHours,
      24
    );

  }

  // ========================================
  // CHECK RECENT RELEASES
  // ========================================

  const releaseJobs = [

    "calendar_high_impact",

    "calendar_medium_impact",

    "calendar_low_impact",

  ];

  if (
    releaseJobs.some(key => keys.has(key))
  ) {

    const releases =
      await getRecentReleaseCounts(now);

    const checks = [

      {
        key: "calendar_high_impact",
        count: releases.high,
      },

      {
        key: "calendar_medium_impact",
        count: releases.medium,
      },

      {
        key: "calendar_low_impact",
        count: releases.low,
      },

    ];

    for (const check of checks) {

      if (!keys.has(check.key)) {
        continue;
      }

      if (check.count > 0) {

        selectedJobs.push(check.key);

        reasons.push(
          `${check.key}: ${check.count} pending releases`
        );

        nextHours = Math.max(
          nextHours,
          1
        );

        prevHours = Math.max(
          prevHours,
          1
        );

      } else {

        skippedJobs.push(check.key);

      }

    }

  }

  // ========================================
// CAPTURE PRE-RELEASE FORECASTS
// ========================================

if (keys.has("calendar_pre_release")) {

  const upcoming =
    await getUpcomingReleaseCount(now);

  if (upcoming > 0) {

    selectedJobs.push(
      "calendar_pre_release"
    );

    reasons.push(
      `Pre-release forecasts: ${upcoming} upcoming events`
    );

    nextHours = Math.max(
      nextHours,
      1
    );

    prevHours = Math.max(
      prevHours,
      1
    );

  } else {

    skippedJobs.push(
      "calendar_pre_release"
    );

  }

}

  // ========================================
  // CHECK HISTORICAL REVISIONS
  // ========================================

  if (keys.has("calendar_revisions")) {

    selectedJobs.push(
      "calendar_revisions"
    );

    reasons.push(
      "Historical release verification"
    );

    nextHours = Math.max(
      nextHours,
      1
    );

    prevHours = Math.max(
      prevHours,
      96
    );

  }

  // ========================================
// MARKET ARCHIVE AND REACTION JOBS
// ========================================

if (keys.has("market_candles")) {

  selectedJobs.push("market_candles");

  reasons.push(
    "Market candle archive maintenance"
  );

}

if (keys.has("market_reactions")) {

  selectedJobs.push("market_reactions");

  reasons.push(
    "Market reaction analysis maintenance"
  );

}

  // ========================================
  // RETURN COMBINED PLAN
  // ========================================

  return {

    shouldSyncCalendar:
  nextHours > 0 && prevHours > 0,

    dueJobs:
      jobs.map(job => job.job_key),

    selectedJobs,

    skippedJobs,

    reasons,

    nextHours:
      nextHours || null,

    prevHours:
      prevHours || null,

    providerRequests: 0,

  };

}