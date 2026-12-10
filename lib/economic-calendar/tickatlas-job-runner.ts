import "server-only";
import { expireTickAtlasReservations } from "./tickatlas-api-budget";

import { randomUUID } from "node:crypto";

import { getCalendarDatabase } from "./database";

import {
  getDueTickAtlasJobs,
  buildTickAtlasSyncPlan,
  type TickAtlasSyncJob,
} from "./tickatlas-scheduler";

import {
  syncTickAtlasCalendar,
} from "./tickatlas-sync";

import {
  createMarketArchiveJobs,
} from "./tickatlas-market-jobs";

import {
  processMarketArchiveJobs,
} from "./tickatlas-market-archive";

import {
  syncTickAtlasMarketReactions,
} from "./tickatlas-reaction-sync";

// ==========================================
// CONFIGURATION
// ==========================================

const PROVIDER = "tickatlas";

const CALENDAR_JOBS = new Set([
  "calendar_schedule",
  "calendar_high_impact",
  "calendar_medium_impact",
  "calendar_low_impact",
  "calendar_revisions",
  "calendar_pre_release",
]);

// ==========================================
// TYPES
// ==========================================

interface JobRunnerOptions {
  dryRun?: boolean;
}

// ==========================================
// UPDATE JOB STATE
// ==========================================

async function updateJob(
  jobKey: string,
  values: Record<string, unknown>
) {

  const database = getCalendarDatabase();

  const { error } = await database
    .from("economic_sync_jobs")
    .update({
      ...values,
      updated_at: new Date().toISOString(),
    })
    .eq("data_provider", PROVIDER)
    .eq("job_key", jobKey)
    .eq("is_enabled", true);

  if (error) {

    throw new Error(
      `Job update failed: ${jobKey}: ${error.message}`
    );

  }

}

// ==========================================
// CALCULATE NEXT SCHEDULED RUN
// ==========================================

function getNextRun(
  intervalSeconds: number,
  now: Date = new Date()
): string {

  const intervalMs =
    Math.max(60, intervalSeconds) * 1000;

  const nextTime =

    (
      Math.floor(
        now.getTime() / intervalMs
      ) + 1
    ) * intervalMs;

  return new Date(nextTime).toISOString();

}

// ==========================================
// MARK JOB SUCCESS
// ==========================================

async function markJobSuccess(
  job: TickAtlasSyncJob,
  startedAt: string
) {

  const now = new Date();

  await updateJob(job.job_key, {

    last_started_at: startedAt,

    last_success_at: now.toISOString(),

    next_run_at: getNextRun(
      job.interval_seconds,
      now
    ),

    consecutive_failures: 0,

    last_error: null,

  });

}

// ==========================================
// RESCHEDULE SKIPPED JOB
// ==========================================

async function rescheduleJob(
  job: TickAtlasSyncJob
) {

  await updateJob(job.job_key, {

    next_run_at: getNextRun(
      job.interval_seconds
    ),

  });

}

// ==========================================
// FAILURE BACKOFF
// ==========================================

async function markJobFailure(

  job: TickAtlasSyncJob,

  startedAt: string,

  message: string

) {

  const failures =
    job.consecutive_failures + 1;

  const delay = Math.min(

    Math.max(
      job.interval_seconds,
      60
    ) * Math.pow(
      2,
      Math.min(failures, 6)
    ),

    86400

  );

  await updateJob(job.job_key, {

    last_started_at: startedAt,

    consecutive_failures: failures,

    next_run_at: new Date(
      Date.now() + delay * 1000
    ).toISOString(),

    last_error: message.slice(0, 500),

  });

}

// ==========================================
// ERROR MESSAGE
// ==========================================

function getErrorMessage(
  error: unknown
): string {

  return error instanceof Error
    ? error.message
    : String(error);

}

// ==========================================
// SMART JOB RUNNER
// ==========================================

async function executeTickAtlasJobs(
  options: JobRunnerOptions = {}
) {

  const dryRun =
    options.dryRun ?? true;

  const now = new Date();

  const startedAt =
    now.toISOString();

  const startedMs =
    Date.now();

  const plan =
    await buildTickAtlasSyncPlan(now);

  // ========================================
  // DRY RUN
  // ========================================

  if (dryRun) {

    return {

      success: true,

      mode: "dry-run",

      plan,

      apiRequests: 0,

      databaseWrites: 0,

      durationMs:
        Date.now() - startedMs,

    };

  }

  // ========================================
  // NOTHING IS DUE
  // ========================================

  if (plan.dueJobs.length === 0) {

    return {

      success: true,

      mode: "idle",

      reason: "No due jobs",

      apiRequests: 0,

      durationMs:
        Date.now() - startedMs,

    };

  }

  const jobs =
    await getDueTickAtlasJobs(now);

  const selectedJobs = jobs.filter(
    job =>
      plan.selectedJobs.includes(
        job.job_key
      )
  );

  const skippedJobs = jobs.filter(
    job =>
      plan.skippedJobs.includes(
        job.job_key
      )
  );

  const calendarJobs =
    selectedJobs.filter(
      job =>
        CALENDAR_JOBS.has(job.job_key)
    );

  const candleJob =
    selectedJobs.find(
      job => job.job_key === "market_candles"
    );

  const reactionJob =
    selectedJobs.find(
      job => job.job_key === "market_reactions"
    );

  const executedJobs: string[] = [];

  const rescheduledJobs: string[] = [];

  const deferredJobs: string[] = [];

  const failedJobs: {
    jobKey: string;
    error: string;
  }[] = [];

  let apiRequests = 0;

  let expiredReservations = 0;

  if (calendarJobs.some(job => job.job_key === "calendar_schedule")) {
    expiredReservations = await expireTickAtlasReservations(100);
  }

  let synchronization: unknown = null;

  let marketJobCreation: unknown = null;

  let marketArchive: unknown = null;

  let marketReactions: unknown = null;

  // ========================================
  // FAILURE HANDLER
  // ========================================

  async function recordFailure(

    job: TickAtlasSyncJob,

    error: unknown

  ) {

    const message =
      getErrorMessage(error);

    failedJobs.push({

      jobKey: job.job_key,

      error: message,

    });

    await markJobFailure(

      job,

      startedAt,

      message

    );

  }

  // ========================================
  // RESCHEDULE SKIPPED JOBS
  // ========================================

  for (const job of skippedJobs) {

    await rescheduleJob(job);

    rescheduledJobs.push(
      job.job_key
    );

  }

  // ========================================
  // EXECUTE CALENDAR SYNCHRONIZATION
  // ========================================

  if (

    plan.shouldSyncCalendar &&

    calendarJobs.length > 0

  ) {

    try {

      const result =
        await syncTickAtlasCalendar({

          dryRun: false,

          nextHours:
            plan.nextHours ?? 1,

          prevHours:
            plan.prevHours ?? 1,

        });

      synchronization = result;

      if (result.mode === "skipped") {

        deferredJobs.push(

          ...calendarJobs.map(
            job => job.job_key
          )

        );

      } else {

        apiRequests +=
          result.apiRequests ?? 0;

        if (

          !result.success ||

          result.mode !== "staging"

        ) {

          throw new Error(
            "Calendar synchronization incomplete"
          );

        }

        for (const job of calendarJobs) {

          await markJobSuccess(
            job,
            startedAt
          );

          executedJobs.push(
            job.job_key
          );

        }

      }

    } catch (error) {

      for (const job of calendarJobs) {

        await recordFailure(
          job,
          error
        );

      }

    }

  }

  // ========================================
  // EXECUTE MARKET CANDLE ARCHIVE
  // ========================================

  const calendarWasSelected = calendarJobs.length > 0 && plan.shouldSyncCalendar;
  const calendarCompleted = calendarJobs.every(job => executedJobs.includes(job.job_key));

  if (candleJob) {

    // Keep calendar synchronization
    // and provider-heavy market work
    // in separate scheduler executions.

    if (

      calendarWasSelected && (Date.now() - startedMs >= 10000 || !calendarCompleted)

    ) {

      deferredJobs.push(
        candleJob.job_key
      );

    } else {

      try {

        // Create missing archive jobs.

        const creation =
          await createMarketArchiveJobs(
            false,
            new Date()
          );

        marketJobCreation = creation;

        // Fetch only missing candles.

        const archive =
          await processMarketArchiveJobs(false, new Date(), calendarWasSelected ? 1 : 3);

        marketArchive = archive;

        apiRequests +=
          archive.apiRequests;

        if (!archive.success) {

          throw new Error(
            "Market candle archive partially failed"
          );

        }

        await markJobSuccess(
          candleJob,
          startedAt
        );

        executedJobs.push(
          candleJob.job_key
        );

      } catch (error) {

        await recordFailure(
          candleJob,
          error
        );

      }

    }

  }

  // ========================================
  // EXECUTE MARKET REACTION ANALYSIS
  // ========================================

  if (reactionJob) {

  // Market reaction analysis uses stored candles
  // and does not consume provider API requests.
  // Defer only when the execution time budget
  // has already been exceeded.

  if (Date.now() - startedMs >= 30000) {

      deferredJobs.push(
        reactionJob.job_key
      );

    } else {

      try {

        const reactions =
          await syncTickAtlasMarketReactions(
            false,
            new Date()
          );

        marketReactions = reactions;

        if (!reactions.success) {

          throw new Error(
            "Market reaction synchronization partially failed"
          );

        }

        await markJobSuccess(
          reactionJob,
          startedAt
        );

        executedJobs.push(
          reactionJob.job_key
        );

      } catch (error) {

        await recordFailure(
          reactionJob,
          error
        );

      }

    }

  }

  // ========================================
  // FINAL RESULT
  // ========================================

  return {

    success:
      failedJobs.length === 0,

    mode:

      failedJobs.length > 0

        ? "partial"

        : executedJobs.length > 0

          ? "completed"

          : deferredJobs.length > 0

            ? "skipped"

            : "idle",

    executedJobs,

    rescheduledJobs,

    deferredJobs,

    failedJobs,

    apiRequests,

    expiredReservations,
    synchronization,

    marketJobCreation,

    marketArchive,

    marketReactions,

    durationMs:
      Date.now() - startedMs,

  };

}

// ==========================================
// PROTECTED SCHEDULER ENTRY POINT
// ==========================================

export async function runTickAtlasJobs(
  options: JobRunnerOptions = {}
) {

  const dryRun =
    options.dryRun ?? true;

  if (dryRun) {

    return executeTickAtlasJobs(
      options
    );

  }

  const startedMs =
    Date.now();

  // Check for due work before acquiring
  // the database scheduler lock.

  const dueJobs =
    await getDueTickAtlasJobs();

  if (dueJobs.length === 0) {

    return {

      success: true,

      mode: "idle",

      reason: "No due jobs",

      apiRequests: 0,

      databaseWrites: 0,

      durationMs:
        Date.now() - startedMs,

    };

  }

  const database =
    getCalendarDatabase();

  const lockToken =
    randomUUID();

  let lockAcquired = false;

  try {

    const { data, error } =
      await database.rpc(

        "acquire_tickatlas_scheduler_lock",

        {

          p_lock_token: lockToken,

        }

      );

    if (error) {
      throw error;
    }

    if (data !== true) {

      return {

        success: true,

        mode: "skipped",

        reason: "Scheduler already running",

        apiRequests: 0,

        durationMs:
          Date.now() - startedMs,

      };

    }

    lockAcquired = true;

    return await executeTickAtlasJobs(
      options
    );

  } finally {

    if (lockAcquired) {

      try {

        const { error } =
          await database.rpc(

            "release_tickatlas_scheduler_lock",

            {

              p_lock_token: lockToken,

            }

          );

        if (error) {

          console.error(

            "[TickAtlas Scheduler Lock Release]",

            error

          );

        }

      } catch (error) {

        console.error(

          "[TickAtlas Scheduler Lock Release]",

          error

        );

      }

    }

  }

}