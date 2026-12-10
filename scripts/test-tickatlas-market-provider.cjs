const fs = require("fs");
const ts = require("typescript");
const assert = require("node:assert/strict");

// ==========================================
// TYPESCRIPT LOADER
// ==========================================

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

// ==========================================
// IMPORT MARKET PROVIDER
// ==========================================

const {
  fetchTickAtlasCandles,
} = require(
  "../lib/economic-calendar/tickatlas-market-provider.ts"
);

// ==========================================
// MAIN TEST
// ==========================================

async function main() {

  const symbols = [
    "XAUUSD",
    "EURUSD",
    "USTECH100",
  ];

  let requests = 0;

  for (const symbol of symbols) {

    const startedAt = Date.now();

    const result =
      await fetchTickAtlasCandles({

        symbol,

        timeframe: "M1",

        limit: 100,

      });

    requests += result.requests;

    console.log(
      `\n=== ${symbol} — M1 ===`
    );

    assert.ok(
      result.count > 0 &&
      result.count <= 100
    );

    const candles = result.candles;

    let missingMinutes = 0;

    for (
      let i = 1;
      i < candles.length;
      i++
    ) {

      const difference =

        Date.parse(
          candles[i].candle_time
        ) -

        Date.parse(
          candles[i - 1].candle_time
        );

      assert.ok(difference > 0);

      if (difference > 60000) {

        missingMinutes += Math.max(
          0,
          Math.floor(difference / 60000) - 1
        );

      }

    }

    console.log({

      symbol: result.symbol,

      timeframe: result.timeframe,

      candles: result.count,

      closedCandles:
        result.closedCount,

      openCandles:
        result.count - result.closedCount,

      firstCandle:
        candles[0].candle_time,

      lastCandle:
        candles[candles.length - 1].candle_time,

      highestPrice:
        Math.max(
          ...candles.map(c => c.high_price)
        ),

      lowestPrice:
        Math.min(
          ...candles.map(c => c.low_price)
        ),

      lastClose:
        candles[candles.length - 1].close_price,

      missingMinutes,

      durationMs:
        Date.now() - startedAt,

    });

    console.log("\nFIRST CANDLE:");

    console.log(candles[0]);

    console.log("\nLAST CANDLE:");

    console.log(
      candles[candles.length - 1]
    );

  }

  console.log("\n=== TEST RESULT ===");

  console.log({
    status: "SUCCESS",
    testedSymbols: symbols.length,
    apiRequests: requests,
    databaseWrites: 0,
  });

}

main().catch(error => {

  console.error(
    "MARKET TEST FAILED:",
    error.message ?? error
  );

  process.exitCode = 1;

});