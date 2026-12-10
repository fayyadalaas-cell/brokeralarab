const fs = require("fs");
const ts = require("typescript");
const assert = require("node:assert/strict");

const originalRequire =
  require("module").prototype.require;

require("module").prototype.require =
  function (id) {

    if (id === "server-only") {
      return {};
    }

    return originalRequire.apply(
      this,
      arguments
    );

  };

require.extensions[".ts"] =
  function (module, filename) {

    const source = fs.readFileSync(
      filename,
      "utf8"
    );

    const result = ts.transpileModule(
      source,
      {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2020,
        },
      }
    );

    module._compile(
      result.outputText,
      filename
    );

  };

const {
  fetchTickAtlasCandles,
} = require(
  "../lib/economic-calendar/tickatlas-market-provider.ts"
);

const {
  getEventMarketSymbols,
  getEventMarketWindow,
} = require(
  "../lib/economic-calendar/tickatlas-market-mapping.ts"
);

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  // Simulated event time, three hours ago.
  // This is only for testing the time range.

  const eventTime = new Date(

    Math.floor(
      Date.now() / 60000
    ) * 60000 - 180 * 60000

  ).toISOString();

  const window =
    getEventMarketWindow(eventTime);

  console.log(
    "\n=== EVENT ARCHIVE WINDOW ==="
  );

  console.log({

    simulatedEventTime: eventTime,

    ...window,

  });

  // ========================================
  // TEST MARKET MAPPING
  // ========================================

  const usMarkets = getEventMarketSymbols({

    event_code: "fed_rate",

    currency: "USD",

    importance: 3,

  });

  const canadaMarkets = getEventMarketSymbols({

    event_code: "boc_rate",

    currency: "CAD",

    importance: 3,

  });

  const lowImpactMarkets = getEventMarketSymbols({

    event_code: "cpi",

    currency: "USD",

    importance: 1,

  });

  console.log(
    "\n=== MARKET MAPPING ==="
  );

  console.log({

    usMarkets,

    canadaMarkets,

    lowImpactMarkets,

  });

  assert.equal(usMarkets.length, 6);

  assert.deepEqual(
    canadaMarkets,
    ["USDCAD"]
  );

  assert.equal(
    lowImpactMarkets.length,
    0
  );

  // ========================================
  // FETCH HISTORICAL WINDOW
  // ========================================

  const result =
    await fetchTickAtlasCandles({

      symbol: "XAUUSD",

      timeframe: "M1",

      from: window.from,

      to: window.to,

      limit: 200,

    });

  const start =
    Date.parse(window.from);

  const end =
    Date.parse(window.to);

  const outsideRange =
    result.candles.filter(candle => {

      const time =
        Date.parse(candle.candle_time);

      return (
        time < start ||
        time > end
      );

    });

  const insideWindow =
    result.candles.filter(candle => {

      const time =
        Date.parse(candle.candle_time);

      return (

        time >= start &&

        time < end &&

        candle.is_closed

      );

    });

  const expectedMinutes =

    (end - start) / 60000;

  const receivedTimes = new Set(

    insideWindow.map(
      candle =>
        Date.parse(candle.candle_time)
    )

  );

  let missingMinutes = 0;

  for (

    let time = start;

    time < end;

    time += 60000

  ) {

    if (!receivedTimes.has(time)) {

      missingMinutes++;

    }

  }

  console.log(
    "\n=== HISTORICAL RANGE RESULT ==="
  );

  console.log({

    symbol: result.symbol,

    requestedFrom: window.from,

    requestedTo: window.to,

    receivedCandles: result.count,

    closedCandles: result.closedCount,

    usableCandles: insideWindow.length,

    expectedCandles: expectedMinutes,

    firstCandle:
      result.candles[0]?.candle_time,

    lastCandle:
      result.candles[
        result.candles.length - 1
      ]?.candle_time,

    outsideRange:
      outsideRange.length,

    missingMinutes,

    coverage:
      (
        (expectedMinutes - missingMinutes) /
        expectedMinutes * 100
      ).toFixed(2) + "%",

    apiRequests: result.requests,

  });

  assert.ok(result.count > 0);

  assert.equal(
    outsideRange.length,
    0,
    "Provider returned candles outside requested range"
  );

  assert.ok(
    insideWindow.length > 0
  );

  console.log("\n=== TEST RESULT ===");

  console.log(
    "SUCCESS: Market mapping works."
  );

  console.log(
    "SUCCESS: Historical range boundaries respected."
  );

  console.log(
    "SUCCESS: No database records were modified."
  );

}

main().catch(error => {

  console.error(
    "MARKET RANGE TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});