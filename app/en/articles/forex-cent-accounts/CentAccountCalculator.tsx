"use client";

import { useState } from "react";

import {
  Calculator,
  RotateCcw,
  Coins,
  Wallet,
  TrendingUp,
  TrendingDown,
  Info,
  AlertTriangle,
} from "lucide-react";

/* =========================================================
   BROKER ALARAB
   FOREX CENT ACCOUNT CALCULATOR — ENGLISH
========================================================= */

const DEFAULT_VALUES = {
  deposit: "50",

  lot: "0.10",

  pips: "50",

  contractSize: "1000",
};

/* =========================================================
   NUMBER FORMATTING
========================================================= */

function formatNumber(
  value: number,
  minimumDigits = 2,
  maximumDigits = 2
) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: minimumDigits,

    maximumFractionDigits: maximumDigits,
  });
}

function formatSigned(
  value: number,
  digits = 2
) {
  const sign =
    value > 0
      ? "+"
      : value < 0
        ? "-"
        : "";

  return (
    sign +
    formatNumber(
      Math.abs(value),
      digits,
      digits
    )
  );
}

/* =========================================================
   MAIN CALCULATOR COMPONENT
========================================================= */

export default function CentAccountCalculator() {
  const [deposit, setDeposit] =
    useState(DEFAULT_VALUES.deposit);

  const [lot, setLot] =
    useState(DEFAULT_VALUES.lot);

  const [pips, setPips] =
    useState(DEFAULT_VALUES.pips);

  const [contractSize, setContractSize] =
    useState(DEFAULT_VALUES.contractSize);

  const depositValue = Number(deposit);

  const lotValue = Number(lot);

  const pipMovement = Number(pips);

  const contractValue = Number(contractSize);

  const isValid =
    deposit.trim() !== "" &&
    lot.trim() !== "" &&
    pips.trim() !== "" &&
    contractSize.trim() !== "" &&
    Number.isFinite(depositValue) &&
    Number.isFinite(lotValue) &&
    Number.isFinite(pipMovement) &&
    Number.isFinite(contractValue) &&
    depositValue > 0 &&
    depositValue <= 100000000 &&
    lotValue > 0 &&
    lotValue <= 100000 &&
    Math.abs(pipMovement) <= 100000 &&
    contractValue > 0 &&
    contractValue <= 10000000;

  /* =======================================================
     CALCULATIONS
  ======================================================= */

  const depositUSC =
    isValid
      ? depositValue * 100
      : 0;

  const positionUnits =
    isValid
      ? lotValue * contractValue
      : 0;

  const standardLotEquivalent =
    isValid
      ? positionUnits / 100000
      : 0;

  const pipValueUSD =
    isValid
      ? positionUnits * 0.0001
      : 0;

  const pipValueUSC =
    pipValueUSD * 100;

  const profitUSD =
    isValid
      ? pipValueUSD * pipMovement
      : 0;

  const profitUSC =
    profitUSD * 100;

  const balanceAfterUSD =
    isValid
      ? depositValue + profitUSD
      : 0;

  const balanceAfterUSC =
    balanceAfterUSD * 100;

  const percentageChange =
    isValid
      ? (profitUSD / depositValue) * 100
      : 0;

  const resultColor =
    profitUSD > 0
      ? "#14876b"
      : profitUSD < 0
        ? "#b94c4c"
        : "#102747";

  const resultBackground =
    profitUSD > 0
      ? "#edf8f4"
      : profitUSD < 0
        ? "#fdf2f2"
        : "#f5f8fc";

  const ResultIcon =
    profitUSD < 0
      ? TrendingDown
      : TrendingUp;

  const inputClass =
  "h-[40px] sm:h-[46px] w-full min-w-0 rounded-lg border border-[#dce6ef] bg-white px-3 text-[16px] font-bold text-[#102747] outline-none transition focus:border-[#176ac8] focus:ring-2 focus:ring-blue-100";

  function resetCalculator() {
    setDeposit(DEFAULT_VALUES.deposit);

    setLot(DEFAULT_VALUES.lot);

    setPips(DEFAULT_VALUES.pips);

    setContractSize(
      DEFAULT_VALUES.contractSize
    );
  }

    return (
    <div
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white"
    >

      {/* ===================================================
          HEADER
      =================================================== */}

      <div className="bg-[#102747] px-3 py-3 sm:px-5 sm:py-5">

        <div className="flex items-center gap-2 sm:gap-3">

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-[52px] sm:w-[52px]">

            <Calculator
              size={27}
              className="text-[#e8bd64]"
            />

          </div>

          <div className="min-w-0 flex-1">

            <div className="text-[15px] font-black !leading-6 !text-white sm:text-[21px] sm:!leading-7">
              Forex Cent Account Calculator
            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
              Calculate balance, pip value and theoretical trading results
            </div>

          </div>

          <button
            type="button"
            onClick={resetCalculator}
            aria-label="Reset calculator"
            title="Reset calculator"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white transition hover:bg-white/15 sm:h-10 sm:w-10"
          >

            <RotateCcw size={17} />

          </button>

        </div>

      </div>

      {/* ===================================================
          CALCULATOR BODY
      =================================================== */}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr]">

        {/* =================================================
            CALCULATOR INPUTS
        ================================================= */}

        <div className="min-w-0 bg-[#f5f8fc] p-3 sm:p-5">

          <div className="mb-2 text-[13px] font-black text-[#102747] sm:mb-4 sm:text-[16px]">
            Trading Account Details
          </div>

          <div className="space-y-2.5 sm:space-y-4">

            {/* DEPOSIT */}

            <div>

              <label
                htmlFor="cent-deposit"
                className="mb-1.5 block text-[12px] font-bold text-[#102747] sm:mb-2"
              >
                Deposit Amount in US Dollars
              </label>

              <div className="relative">

                <input
                  id="cent-deposit"
                  type="number"
                  inputMode="decimal"
                  min="0.01"
                  step="any"
                  dir="ltr"
                  value={deposit}
                  onChange={(event) =>
                    setDeposit(event.target.value)
                  }
                  className={`${inputClass} !pr-12`}
                />

                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-black text-slate-400">
                  USD
                </span>

              </div>

              <div className="mt-1.5 grid grid-cols-4 gap-2 sm:mt-2">

                {["10", "25", "50", "100"].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setDeposit(value)}
                    aria-pressed={depositValue === Number(value)}
                    className={`min-h-[32px] rounded-md border px-1 text-[11px] font-bold transition ${
                      depositValue === Number(value)
                        ? "border-[#176ac8] bg-[#edf4fc] text-[#176ac8]"
                        : "border-[#dce6ef] bg-white text-slate-500 hover:border-blue-300"
                    }`}
                  >
                    ${value}
                  </button>
                ))}

              </div>

            </div>

            {/* CONTRACT SIZE */}

            <div>

              <label
                htmlFor="cent-contract-size"
                className="mb-1.5 block text-[12px] font-bold text-[#102747] sm:mb-2"
              >
                Contract Size per Lot
              </label>

              <input
                id="cent-contract-size"
                type="number"
                inputMode="decimal"
                min="1"
                step="any"
                dir="ltr"
                value={contractSize}
                onChange={(event) =>
                  setContractSize(event.target.value)
                }
                className={inputClass}
              />

              <div className="mt-1.5 text-[10px] leading-4 text-slate-500 sm:leading-5">

                The default contract size is
                1,000 base currency units per
                cent lot. Adjust this value
                according to your broker's
                actual contract specifications.

              </div>

            </div>

            {/* LOT SIZE */}

            <div>

              <label
                htmlFor="cent-lot-size"
                className="mb-1.5 block text-[12px] font-bold text-[#102747] sm:mb-2"
              >
                Trading Volume in Lots
              </label>

              <div className="relative">

                <input
                  id="cent-lot-size"
                  type="number"
                  inputMode="decimal"
                  min="0.001"
                  step="any"
                  dir="ltr"
                  value={lot}
                  onChange={(event) =>
                    setLot(event.target.value)
                  }
                  className={`${inputClass} !pr-12`}
                />

                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-black text-slate-400">
                  LOT
                </span>

              </div>

              <div className="mt-1.5 grid grid-cols-4 gap-2 sm:mt-2">

                {["0.01", "0.10", "0.50", "1.00"].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setLot(value)}
                    aria-pressed={lotValue === Number(value)}
                    className={`min-h-[32px] rounded-md border px-1 text-[11px] font-bold transition ${
                      lotValue === Number(value)
                        ? "border-[#176ac8] bg-[#edf4fc] text-[#176ac8]"
                        : "border-[#dce6ef] bg-white text-slate-500 hover:border-blue-300"
                    }`}
                  >
                    {value}
                  </button>
                ))}

              </div>

              <div className="mt-1.5 text-[10px] leading-4 text-slate-500 sm:leading-5">

                The calculator accepts
                theoretical volumes.
                Check the minimum lot size
                and volume increment permitted
                by your broker.

              </div>

            </div>

            {/* PIP MOVEMENT */}

            <div>

              <label
                htmlFor="cent-pip-movement"
                className="mb-1.5 block text-[12px] font-bold text-[#102747] sm:mb-2"
              >
                Price Movement in Pips
              </label>

              <div className="relative">

                <input
                  id="cent-pip-movement"
                  type="number"
                  inputMode="decimal"
                  step="any"
                  dir="ltr"
                  value={pips}
                  onChange={(event) =>
                    setPips(event.target.value)
                  }
                  className={`${inputClass} !pr-14`}
                />

                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-black text-slate-400">
                  PIPS
                </span>

              </div>

              <div className="mt-2 sm:mt-3">

                <input
                  type="range"
                  min="-200"
                  max="200"
                  step="5"
                  dir="ltr"
                  aria-label="Price movement in pips"
                  value={
                    Number.isFinite(pipMovement)
                      ? Math.min(
                          200,
                          Math.max(-200, pipMovement)
                        )
                      : 0
                  }
                  onChange={(event) =>
                    setPips(event.target.value)
                  }
                  className="block h-2 w-full cursor-pointer accent-[#176ac8]"
                />

                <div className="mt-2 flex justify-between text-[10px] font-bold tabular-nums sm:mt-3">

                  <span className="text-[#b94c4c]">
                    -200
                  </span>

                  <span className="text-slate-400">
                    0
                  </span>

                  <span className="text-[#14876b]">
                    +200
                  </span>

                </div>

              </div>

              <div className="mt-2 text-[10px] leading-4 text-slate-500 sm:leading-5">

                Positive values represent
                favorable price movements.
                Negative values represent
                adverse movements, regardless
                of whether the position
                is long or short.

              </div>

            </div>

          </div>

          {!isValid && (
            <div
              role="alert"
              className="mt-2 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5 sm:mt-4 sm:p-3"
            >

              <AlertTriangle
                size={17}
                className="mt-0.5 shrink-0 text-[#b94c4c]"
              />

              <span className="text-[11px] leading-6 text-[#b94c4c]">

                Please enter valid numbers.
                Deposit amount, trading volume
                and contract size must be
                greater than zero and within
                the calculator's supported
                limits.

              </span>

            </div>
          )}

        </div>

        {/* =================================================
            CALCULATOR RESULTS
        ================================================= */}

        <div
          aria-live="polite"
          aria-atomic="true"
          className="min-w-0 border-t border-[#dce6ef] p-3 sm:p-5 lg:border-l lg:border-t-0"
        >

          <div className="mb-2 flex items-center justify-between gap-3 sm:mb-4">

            <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
              Calculation Results
            </div>

            <span className="rounded-md bg-[#edf4fc] px-2.5 py-1.5 text-[11px] font-black text-[#176ac8]">
              EUR/USD
            </span>

          </div>

          {/* MAIN BALANCE */}

          <div className="rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-2.5 sm:p-4">

            <div className="flex items-center gap-2">

              <Coins
                size={21}
                className="shrink-0 text-[#176ac8]"
              />

              <span className="text-[12px] font-black text-[#102747]">
                Cent Account Balance
              </span>

            </div>

            <div className="mt-2 break-words text-center text-[28px] font-black !leading-tight tabular-nums text-[#176ac8] sm:mt-4 sm:text-[38px]">

              {isValid
                ? formatNumber(depositUSC, 0, 2)
                : "—"}

            </div>

            <div className="mt-1 text-center text-[11px] font-bold text-slate-500">
              USC
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#dce6ef] pt-2 sm:mt-3 sm:pt-3">

              <span className="text-[11px] text-slate-500">
                Dollar Equivalent
              </span>

              <span className="text-[17px] font-black text-[#102747]">

                {isValid
                  ? `$${formatNumber(depositValue)}`
                  : "—"}

              </span>

            </div>

          </div>

          {/* PIP VALUES */}

          <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-3">

            <div className="min-w-0 rounded-lg border border-[#dce6ef] p-2 text-center sm:p-3">

              <div className="text-[10px] font-bold leading-5 text-slate-500">
                Pip Value in USD
              </div>

              <div className="mt-1 break-words text-[20px] font-black tabular-nums text-[#102747] sm:mt-2 sm:text-[25px]">

                {isValid
                  ? `$${formatNumber(pipValueUSD, 2, 8)}`
                  : "—"}

              </div>

            </div>

            <div className="min-w-0 rounded-lg border border-[#dce6ef] p-2 text-center sm:p-3">

              <div className="text-[10px] font-bold leading-5 text-slate-500">
                Pip Value in USC
              </div>

              <div className="mt-1 break-words text-[20px] font-black tabular-nums text-[#102747] sm:mt-2 sm:text-[25px]">

                {isValid
                  ? formatNumber(pipValueUSC, 2, 6)
                  : "—"}

              </div>

              <div className="mt-1 text-[9px] text-slate-500">
                USC
              </div>

            </div>

          </div>

          {/* PROFIT OR LOSS */}

          <div
            className="mt-2 rounded-xl border border-[#dce6ef] p-2.5 sm:mt-3 sm:p-4"
            style={{
              backgroundColor: resultBackground,
            }}
          >

            <div className="flex items-center gap-2">

              <ResultIcon
                size={22}
                className="shrink-0"
                style={{
                  color: resultColor,
                }}
              />

              <span
                className="text-[12px] font-black"
                style={{
                  color: resultColor,
                }}
              >

                {profitUSD > 0
                  ? "Theoretical Profit"
                  : profitUSD < 0
                    ? "Theoretical Loss"
                    : "Trading Result"}

              </span>

            </div>

            <div
              className="mt-2 break-words text-center text-[30px] font-black !leading-tight tabular-nums sm:mt-4 sm:text-[43px]"
              style={{
                color: resultColor,
              }}
            >

              {isValid
                ? `${
                    profitUSD > 0
                      ? "+"
                      : profitUSD < 0
                        ? "-"
                        : ""
                  }$${formatNumber(
                    Math.abs(profitUSD),
                    2,
                    6
                  )}`
                : "—"}

            </div>

            <div
              className="mt-1 break-words text-center text-[14px] font-black tabular-nums sm:mt-2 sm:text-[16px]"
              style={{
                color: resultColor,
              }}
            >

              {isValid
                ? `${formatSigned(profitUSC, 2)} USC`
                : "—"}

            </div>

            <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-white/80 p-2 sm:mt-3 sm:p-3">

              <span className="text-[11px] font-bold text-slate-600">
                Change in Capital
              </span>

              <span
                className="text-[17px] font-black tabular-nums sm:text-[19px]"
                style={{
                  color: resultColor,
                }}
              >

                {isValid
                  ? `${formatSigned(percentageChange)}%`
                  : "—"}

              </span>

            </div>

          </div>

          {/* POSITION EXPOSURE */}

          <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-3">

            <div className="min-w-0 rounded-lg border border-[#dce6ef] p-2 text-center sm:p-3">

              <div className="text-[10px] leading-5 text-slate-500">
                Base Currency Units
              </div>

              <div className="mt-1 break-words text-[16px] font-black text-[#102747] sm:mt-2 sm:text-[19px]">

                {isValid
                  ? formatNumber(positionUnits, 0, 4)
                  : "—"}

              </div>

            </div>

            <div className="min-w-0 rounded-lg border border-[#dce6ef] p-2 text-center sm:p-3">

              <div className="text-[10px] leading-5 text-slate-500">
                Standard Lot Equivalent
              </div>

              <div className="mt-1 break-words text-[16px] font-black text-[#102747] sm:mt-2 sm:text-[19px]">

                {isValid
                  ? formatNumber(standardLotEquivalent, 0, 8)
                  : "—"}

              </div>

            </div>

          </div>

          {/* FINAL BALANCE */}

          <div className="mt-2 rounded-lg border border-[#dce6ef] bg-[#f5f8fc] p-2 sm:mt-3 sm:p-3">

            <div className="flex items-center gap-2">

              <Wallet
                size={19}
                className="shrink-0 text-[#176ac8]"
              />

              <span className="text-[11px] font-black text-[#102747]">
                Theoretical Balance After Trade
              </span>

            </div>

            <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-3">

              <div className="min-w-0 rounded-lg bg-white p-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500">
                  US Dollars
                </div>

                <div className="mt-1 break-words text-[18px] font-black text-[#102747] sm:text-[20px]">

                  {isValid
                    ? `$${formatNumber(balanceAfterUSD)}`
                    : "—"}

                </div>

              </div>

              <div className="min-w-0 rounded-lg bg-white p-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500">
                  US Cents
                </div>

                <div className="mt-1 break-words text-[18px] font-black text-[#176ac8] sm:text-[20px]">

                  {isValid
                    ? formatNumber(balanceAfterUSC, 0, 2)
                    : "—"}

                </div>

              </div>

            </div>

          </div>

          {isValid && balanceAfterUSD <= 0 && (
            <div className="mt-2 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5 sm:mt-3 sm:p-3">

              <AlertTriangle
                size={18}
                className="mt-0.5 shrink-0 text-[#b94c4c]"
              />

              <div className="text-[11px] leading-6 text-[#b94c4c]">

                The theoretical loss equals
                or exceeds the starting
                account capital. Forced
                position closure may occur
                before this result is reached,
                depending on margin requirements,
                stop-out conditions and
                applicable account protections.

              </div>

            </div>
          )}

        </div>

      </div>

      {/* ===================================================
          CALCULATION METHODOLOGY
      =================================================== */}

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-2 sm:px-5 sm:py-3">

        <Info
          size={17}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[10px] leading-5 text-slate-500 sm:text-[11px] sm:leading-6">

          This calculator is designed
          for EUR/USD using USD or
          USC account denomination
          and a pip size of 0.0001.
          All results are theoretical
          and exclude spreads,
          commissions, financing
          charges and slippage.
          The calculator does not
          calculate required margin
          or simulate actual order
          execution.

        </div>

      </div>

    </div>
  );
}