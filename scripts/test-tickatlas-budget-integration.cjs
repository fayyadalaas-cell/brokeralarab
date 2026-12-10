const fs = require("fs");
const ts = require("typescript");
const assert = require("node:assert/strict");

const originalRequire =
  require("module").prototype.require;

const calls = [];
let allowReservation = true;
let failRequest = false;

const mockDatabase = {
  async rpc(name, args) {

    calls.push({
      type: "rpc",
      name,
      args,
    });

    if (name === "reserve_financial_api_request") {
      return {
        data: allowReservation,
        error: null,
      };
    }

    if (name === "settle_financial_api_request") {
      return {
        data: true,
        error: null,
      };
    }

    throw new Error(`Unexpected RPC: ${name}`);

  },
};

require("module").prototype.require =
  function (id) {

    if (id === "server-only") {
      return {};
    }

    if (id === "./database") {
      return {
        getCalendarDatabase: () => mockDatabase,
      };
    }

    return originalRequire.apply(this, arguments);

  };

require.extensions[".ts"] =
  function (module, filename) {

    const source = fs.readFileSync(filename, "utf8");

    const result = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
      },
    });

    module._compile(result.outputText, filename);

  };

const {
  fetchTickAtlasCalendar,
} = require(
  "../lib/economic-calendar/tickatlas-provider.ts"
);

const {
  fetchTickAtlasCandles,
} = require(
  "../lib/economic-calendar/tickatlas-market-provider.ts"
);

// ==========================================
// MOCK API — NO REAL NETWORK REQUESTS
// ==========================================

process.env.TICKATLAS_API_KEY = "mock-test-key";
process.env.TICKATLAS_DAILY_UNIT_LIMIT = "200";

global.fetch = async function (url) {

  calls.push({
    type: "fetch",
    url: String(url),
  });

  if (failRequest) {

    return new Response("Service unavailable", {
      status: 503,
    });

  }

  if (String(url).includes("/calendar?")) {

    return Response.json({
      success: true,
      data: {
        events: [],
        count: 0,
        pagination: {
          offset: 0,
          limit: 500,
          total: 0,
          has_more: false,
        },
      },
    });

  }

  if (String(url).includes("/ohlc?")) {

    return Response.json({
      success: true,
      data: {
        candles: [
          {
            time: "2026-01-01T10:00:00Z",
            open: 100,
            high: 102,
            low: 99,
            close: 101,
          },
        ],
      },
    });

  }

  throw new Error("Unexpected API endpoint");

};

// ==========================================
// VERIFY REQUEST ACCOUNTING
// ==========================================

function verifyRequest(requestType, success) {

  assert.equal(calls.length, 3);

  assert.equal(
    calls[0].name,
    "reserve_financial_api_request"
  );

  assert.equal(
    calls[0].args.p_request_type,
    requestType
  );

  assert.equal(
    calls[0].args.p_units,
    2
  );

  assert.equal(calls[1].type, "fetch");

  assert.equal(
    calls[2].name,
    "settle_financial_api_request"
  );

  assert.equal(
    calls[2].args.p_consumed_units,
    2
  );

  assert.equal(
    calls[2].args.p_success,
    success
  );

  assert.equal(
    calls[0].args.p_reservation_id,
    calls[2].args.p_reservation_id
  );

}

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  // Test economic calendar.

  calls.length = 0;

  const calendar =
    await fetchTickAtlasCalendar({
      nextHours: 1,
      prevHours: 1,
    });

  assert.equal(calendar.requests, 1);

  verifyRequest("calendar", true);

  console.log(
    "SUCCESS: Calendar budget protection verified."
  );

  // Test market candles.

  calls.length = 0;

  const market =
    await fetchTickAtlasCandles({
      symbol: "XAUUSD",
      timeframe: "M1",
      limit: 1,
    });

  assert.equal(market.count, 1);

  verifyRequest("market", true);

  console.log(
    "SUCCESS: Market budget protection verified."
  );

  // Test exhausted budget.

  calls.length = 0;
  allowReservation = false;

  await assert.rejects(
    () => fetchTickAtlasCalendar({
      nextHours: 1,
    }),
    /budget exhausted/
  );

  assert.equal(calls.length, 1);

  assert.equal(
    calls.filter(call => call.type === "fetch").length,
    0
  );

  calls.length = 0;

  await assert.rejects(
    () => fetchTickAtlasCandles({
      symbol: "XAUUSD",
      timeframe: "M1",
      limit: 1,
    }),
    /budget exhausted/
  );

  assert.equal(calls.length, 1);

  assert.equal(
    calls.filter(call => call.type === "fetch").length,
    0
  );

  console.log(
    "SUCCESS: Exhausted budget blocks both providers."
  );

  // Test failed provider request.

  calls.length = 0;
  allowReservation = true;
  failRequest = true;

  await assert.rejects(
    () => fetchTickAtlasCandles({
      symbol: "XAUUSD",
      timeframe: "M1",
      limit: 1,
    }),
    /503/
  );

  verifyRequest("market", false);

  console.log(
    "SUCCESS: Failed requests accounted for correctly."
  );

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Integrated API budget protection works."
  );

  console.log(
    "SUCCESS: No real TickAtlas requests were made."
  );

  console.log(
    "SUCCESS: No Supabase records were modified."
  );

}

main().catch(error => {

  console.error(
    "BUDGET INTEGRATION TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});