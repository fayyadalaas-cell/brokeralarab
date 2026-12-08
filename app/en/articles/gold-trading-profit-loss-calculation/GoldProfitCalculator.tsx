
"use client";

import { useState } from "react";

import {
  Calculator,
  RotateCcw,
  HelpCircle,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Info,
  ShieldCheck,
} from "lucide-react";

type TradeSide = "buy" | "sell";
type CalculatorMode = "profit" | "risk";

const LOT_OPTIONS = [
  "0.01",
  "0.05",
  "0.10",
  "0.20",
  "0.50",
  "1.00",
  "2.00",
];

function formatUSD(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatSignedUSD(value: number) {
  return `${value > 0 ? "+" : ""}${formatUSD(value)}`;
}

export default function GoldProfitCalculator() {
  const [mode, setMode] =
    useState<CalculatorMode>("profit");

  const [side, setSide] =
    useState<TradeSide>("buy");

  const [entry, setEntry] = useState("4200");

  const [exit, setExit] = useState("4215");

  const [stopLoss, setStopLoss] = useState("4190");

  const [lot, setLot] = useState("0.10");

  const [contract, setContract] = useState("100");

  const [fees, setFees] = useState("0");

  const [balance, setBalance] = useState("1000");

  const [showContractHelp, setShowContractHelp] =
    useState(false);

  const [showMobileDetails, setShowMobileDetails] =
    useState(false);

  const [showMobileFeesHelp, setShowMobileFeesHelp] =
    useState(false);

  const entryValue = Number(entry);
  const exitValue = Number(exit);
  const stopValue = Number(stopLoss);
  const lotValue = Number(lot);
  const contractValue = Number(contract);
  const feesValue = Number(fees);
  const balanceValue = Number(balance);

  const targetValue =
    mode === "profit" ? exitValue : stopValue;

  const direction = side === "buy" ? 1 : -1;

  const ounces = lotValue * contractValue;

  const priceDifference = targetValue - entryValue;

  const grossResult =
    priceDifference * direction * ounces;

  const netResult = grossResult - feesValue;

  const riskAmount = Math.max(0, -netResult);

  const riskPercentage =
    balanceValue > 0
      ? (riskAmount / balanceValue) * 100
      : 0;

  const positionValue = entryValue * ounces;

  const dollarMovementValue = ounces;

  const invalidStop =
    mode === "risk" &&
    (
      (side === "buy" && stopValue >= entryValue) ||
      (side === "sell" && stopValue <= entryValue)
    );

  const valid =
    [
      entryValue,
      targetValue,
      lotValue,
      contractValue,
      feesValue,
      grossResult,
      netResult,
      positionValue,
      ounces,
    ].every(Number.isFinite) &&
    entry.trim() !== "" &&
    (mode === "profit"
      ? exit.trim()
      : stopLoss.trim()) !== "" &&
    entryValue > 0 &&
    targetValue > 0 &&
    lotValue > 0 &&
    contractValue > 0 &&
    feesValue >= 0 &&
    !invalidStop &&
    (
      mode !== "risk" ||
      (
        Number.isFinite(balanceValue) &&
        balanceValue > 0 &&
        Number.isFinite(riskPercentage)
      )
    );

  function resetCalculator() {
    setMode("profit");
    setSide("buy");
    setEntry("4200");
    setExit("4215");
    setStopLoss("4190");
    setLot("0.10");
    setContract("100");
    setFees("0");
    setBalance("1000");
    setShowContractHelp(false);
    setShowMobileDetails(false);
    setShowMobileFeesHelp(false);
  }

  function changeSide(nextSide: TradeSide) {
    setSide(nextSide);

    const currentEntry = Number(entry);

    if (Number.isFinite(currentEntry) && currentEntry > 0) {
      if (
        nextSide === "buy" &&
        Number(stopLoss) >= currentEntry
      ) {
        setStopLoss(
          Math.max(currentEntry * 0.99, 0.0001)
            .toFixed(4)
        );
      }

      if (
        nextSide === "sell" &&
        Number(stopLoss) <= currentEntry
      ) {
        setStopLoss(
          (currentEntry * 1.01).toFixed(4)
        );
      }
    }
  }

  const inputClass =
    "!m-0 h-[38px] w-full min-w-0 rounded-[8px] border border-slate-300 bg-white px-2.5 text-left text-[16px] font-bold text-[#102747] outline-none transition focus:border-[#176ac8] focus:ring-2 focus:ring-blue-100 sm:h-[46px] sm:rounded-[10px] sm:px-3";

  const labelClass =
    "mb-1 block text-[11px] font-bold leading-5 text-[#102747] sm:mb-2 sm:text-[13px] sm:leading-6";

  const resultDetails = [
    {
      label: "Gross Profit / Loss",
      value: formatSignedUSD(grossResult),
    },
    {
      label: "Total Trading Costs",
      value: formatUSD(feesValue),
    },
    {
      label: "Gold Price Movement",
      value: formatUSD(Math.abs(priceDifference)),
    },
    {
      label: "Position Size in Ounces",
      value: `${ounces.toLocaleString("en-US", {
        maximumFractionDigits: 4,
      })} oz`,
    },
    {
      label: "Notional Position Value",
      value: formatUSD(positionValue),
    },
    {
      label: "Value of a $1 Price Move",
      value: formatUSD(dollarMovementValue),
    },
  ];

  return (
    <section
      dir="ltr"
      aria-label="Gold Trading Profit and Loss Calculator"
      className="!my-5 overflow-hidden rounded-[14px] border border-[#dce6ef] bg-[#f5f8fc] sm:!my-7 sm:rounded-[18px]"
    >

      {/* HEADER */}

      <div className="flex items-center gap-2 bg-[#102747] p-3 sm:gap-3 sm:p-5">

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 sm:h-12 sm:w-12 sm:rounded-xl">
          <Calculator
            size={27}
            className="h-[21px] w-[21px] text-[#e8bd64] sm:h-[27px] sm:w-[27px]"
          />
        </span>

        <div className="min-w-0 flex-1">

          <h2 className="!m-0 text-[15px] font-black leading-5 !text-white sm:text-[23px] sm:leading-7">
            Gold Profit &amp; Loss Calculator
          </h2>

          <p className="!m-0 text-[9px] leading-4 !text-slate-300 sm:text-[12px] sm:leading-6">
            XAU/USD Trading Calculator
          </p>

        </div>

        <button
          type="button"
          onClick={resetCalculator}
          title="Reset calculator"
          aria-label="Reset calculator"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition hover:bg-white/20 sm:h-9 sm:w-9"
        >
          <RotateCcw size={17} />
        </button>

      </div>

      <div className="space-y-3 p-2.5 sm:space-y-5 sm:p-5">

        {/* CALCULATOR MODE */}

        <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-white p-1 sm:gap-2 sm:p-1.5">

          <button
            type="button"
            aria-pressed={mode === "profit"}
            onClick={() => setMode("profit")}
            className={`min-h-[35px] rounded-lg px-2 py-1.5 text-[11px] font-black leading-5 transition sm:min-h-[43px] sm:py-2 sm:text-[13px] ${
              mode === "profit"
                ? "bg-[#176ac8] text-white"
                : "text-slate-500 hover:bg-blue-50"
            }`}
          >
            Profit &amp; Loss
          </button>

          <button
            type="button"
            aria-pressed={mode === "risk"}
            onClick={() => setMode("risk")}
            className={`min-h-[35px] rounded-lg px-2 py-1.5 text-[11px] font-black leading-5 transition sm:min-h-[43px] sm:py-2 sm:text-[13px] ${
              mode === "risk"
                ? "bg-[#176ac8] text-white"
                : "text-slate-500 hover:bg-blue-50"
            }`}
          >
            Risk Calculator
          </button>

        </div>

        {/* TRADE DIRECTION */}

        <div>

          <div className={labelClass}>
            Trade Direction
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3">

            <button
              type="button"
              aria-pressed={side === "buy"}
              onClick={() => changeSide("buy")}
              className={`flex min-h-[36px] items-center justify-center gap-1.5 rounded-[8px] border text-[11px] font-black transition sm:min-h-[46px] sm:gap-2 sm:rounded-[10px] sm:text-[13px] ${
                side === "buy"
                  ? "border-[#14876b] bg-[#14876b] text-white"
                  : "border-emerald-200 bg-white text-[#14876b]"
              }`}
            >
              <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
              BUY / LONG
            </button>

            <button
              type="button"
              aria-pressed={side === "sell"}
              onClick={() => changeSide("sell")}
              className={`flex min-h-[36px] items-center justify-center gap-1.5 rounded-[8px] border text-[11px] font-black transition sm:min-h-[46px] sm:gap-2 sm:rounded-[10px] sm:text-[13px] ${
                side === "sell"
                  ? "border-[#c34b45] bg-[#c34b45] text-white"
                  : "border-red-200 bg-white text-[#c34b45]"
              }`}
            >
              <TrendingDown className="h-4 w-4 sm:h-5 sm:w-5" />
              SELL / SHORT
            </button>

          </div>

        </div>

        {/* ENTRY AND EXIT */}

        <div className="grid grid-cols-2 gap-2 sm:gap-4">

          <div className="min-w-0">

            <label
              htmlFor="gold-entry-price"
              className={labelClass}
            >
              Entry Price ($)
            </label>

            <input
              id="gold-entry-price"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
              className={inputClass}
            />

          </div>

          <div className="min-w-0">

            <label
              htmlFor="gold-target-price"
              className={labelClass}
            >
              {mode === "profit"
                ? "Exit Price ($)"
                : "Stop Loss Price ($)"}
            </label>

            <input
              id="gold-target-price"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={mode === "profit" ? exit : stopLoss}
              onChange={(e) => {
                if (mode === "profit") {
                  setExit(e.target.value);
                } else {
                  setStopLoss(e.target.value);
                }
              }}
              className={inputClass}
            />

          </div>

        </div>

        {/* =========================================
            MOBILE LOT SIZE AND CONTRACT SIZE
        ========================================== */}

        <div className="space-y-2 sm:hidden">

          <div className="grid grid-cols-2 gap-2">

            {/* MOBILE LOT SIZE */}

            <div className="min-w-0">

              <label
                htmlFor="mobile-gold-lot-size"
                className={labelClass}
              >
                Lot Size
              </label>

              <input
                id="mobile-gold-lot-size"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={lot}
                onChange={(e) => setLot(e.target.value)}
                className={inputClass}
              />

            </div>

            {/* MOBILE CONTRACT SIZE */}

            <div className="min-w-0">

              <div className="mb-1 flex items-center justify-between gap-1">

                <label
                  htmlFor="mobile-gold-contract-size"
                  className="text-[11px] font-bold leading-5 text-[#102747]"
                >
                  Contract (oz)
                </label>

                <button
                  type="button"
                  aria-label="Contract size information"
                  aria-expanded={showContractHelp}
                  aria-controls="mobile-contract-help"
                  onClick={() =>
                    setShowContractHelp(!showContractHelp)
                  }
                  className="flex h-5 w-5 shrink-0 items-center justify-center text-[#176ac8]"
                >
                  <HelpCircle size={16} />
                </button>

              </div>

              <input
                id="mobile-gold-contract-size"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={contract}
                onChange={(e) => setContract(e.target.value)}
                className={inputClass}
              />

            </div>

          </div>

          {/* MOBILE LOT PRESETS */}

          <div className="grid grid-cols-7 gap-1">

            {LOT_OPTIONS.map((item) => (

              <button
                type="button"
                key={item}
                aria-pressed={Number(lot) === Number(item)}
                onClick={() => setLot(item)}
                className={`min-h-[30px] min-w-0 rounded-md border px-0.5 text-[10px] font-black transition ${
                  Number(lot) === Number(item)
                    ? "border-[#176ac8] bg-[#176ac8] text-white"
                    : "border-slate-200 bg-white text-[#176ac8] hover:border-blue-300"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

          <div className="flex items-center justify-between gap-1 text-[10px] leading-5 text-slate-500">

            <span>
              Standard: 100 oz per lot
            </span>

            <button
              type="button"
              onClick={() => setContract("100")}
              className="shrink-0 font-bold text-[#176ac8]"
            >
              Use 100 oz
            </button>

          </div>

          {/* MOBILE CONTRACT HELP */}

          {showContractHelp && (

            <div
              id="mobile-contract-help"
              className="rounded-lg border border-blue-100 bg-[#edf4fc] p-3"
            >

              <div className="flex items-center gap-2 text-[12px] font-black text-[#102747]">
                <Info size={16} />
                What Is Contract Size?
              </div>

              <p className="!my-2 text-[11px] leading-6 text-slate-600">
                Contract size is the number of troy
                ounces represented by one lot.
                A common standard is 100 ounces,
                but your broker may use a different size.
              </p>

              <div className="grid grid-cols-3 gap-1.5">

                {[
                  { label: "0.01 Lot", value: "1 oz" },
                  { label: "0.10 Lot", value: "10 oz" },
                  { label: "1.00 Lot", value: "100 oz" },
                ].map((item) => (

                  <div
                    key={item.label}
                    className="rounded-md border border-blue-100 bg-white p-2 text-center"
                  >

                    <div className="text-[10px] text-slate-500">
                      {item.label}
                    </div>

                    <div className="mt-1 text-[12px] font-black text-[#176ac8]">
                      {item.value}
                    </div>

                  </div>

                ))}

              </div>

              <div className="mt-3 text-[12px] font-black text-[#102747]">
                Find Your Contract Size in MT4 / MT5
              </div>

              <ol className="!my-2 space-y-1 !pl-4 text-[11px] leading-6 text-slate-600">

                <li>Open Market Watch.</li>

                <li>Right-click XAUUSD or your gold symbol.</li>

                <li>Select Specification.</li>

                <li>Find Contract Size.</li>

              </ol>

              <p className="!m-0 text-[10px] leading-5 text-slate-500">
                Cent and Micro accounts may use different
                contract sizes or lot units.
              </p>

            </div>

          )}

        </div>

        {/* =========================================
            DESKTOP LOT SIZE — ORIGINAL DESIGN
        ========================================== */}

        <div className="hidden sm:block">

          <label
            htmlFor="gold-lot-size"
            className={labelClass}
          >
            Gold Position Size (Lots)
          </label>

          <input
            id="gold-lot-size"
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            value={lot}
            onChange={(e) => setLot(e.target.value)}
            className={inputClass}
          />

          <div className="mt-2 grid grid-cols-7 gap-1.5">

            {LOT_OPTIONS.map((item) => (

              <button
                type="button"
                key={item}
                aria-pressed={Number(lot) === Number(item)}
                onClick={() => setLot(item)}
                className={`min-h-[32px] rounded-md border px-1 text-[11px] font-black transition ${
                  Number(lot) === Number(item)
                    ? "border-[#176ac8] bg-[#176ac8] text-white"
                    : "border-slate-200 bg-white text-[#176ac8] hover:border-blue-300"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

        </div>

        {/* =========================================
            DESKTOP CONTRACT SIZE — ORIGINAL DESIGN
        ========================================== */}

        <div className="hidden rounded-[12px] border border-blue-100 bg-white p-3 sm:block sm:p-4">

          <div className="mb-2 flex items-center justify-between gap-2">

            <label
              htmlFor="gold-contract-size"
              className="text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]"
            >
              Contract Size (Ounces per Lot)
            </label>

            <button
              type="button"
              aria-expanded={showContractHelp}
              aria-controls="gold-contract-help"
              onClick={() =>
                setShowContractHelp(!showContractHelp)
              }
              className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-[#176ac8] sm:text-[11px]"
            >
              <HelpCircle size={16} />
              What is this?
            </button>

          </div>

          <input
            id="gold-contract-size"
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            value={contract}
            onChange={(e) => setContract(e.target.value)}
            className={inputClass}
          />

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">

            <span className="text-[11px] leading-6 text-slate-500">
              Common standard contract: 100 troy ounces per lot.
            </span>

            <button
              type="button"
              onClick={() => setContract("100")}
              className="rounded-md bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold text-[#176ac8]"
            >
              Use Standard Contract
            </button>

          </div>

          <div className="mt-3 rounded-lg bg-[#f5f8fc] px-3 py-2 text-[11px] leading-7 text-slate-600 sm:text-[12px]">
            With a standard contract size of 100 ounces,
            0.01 lot represents 1 ounce, 0.10 lot
            represents 10 ounces, and 1 full lot
            represents 100 ounces. Contract specifications
            may differ between brokers and account types.
          </div>

          {showContractHelp && (

            <div
              id="gold-contract-help"
              className="mt-3 rounded-lg border border-blue-100 bg-[#edf4fc] p-3"
            >

              <div className="flex items-center gap-2 text-[12px] font-black text-[#102747]">
                <Info size={17} />
                How to Find Your Gold Contract Size
              </div>

              <ol className="!my-2 space-y-1.5 !pl-5 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

                <li>
                  Open MetaTrader 4 or MetaTrader 5 on your computer.
                </li>

                <li>
                  Open the Market Watch window.
                </li>

                <li>
                  Right-click XAUUSD or the gold symbol used by your broker.
                </li>

                <li>
                  Select Specification.
                </li>

                <li>
                  Locate Contract Size and enter that value into the calculator.
                </li>

              </ol>

              <p className="!m-0 text-[11px] leading-7 text-slate-500">
                Pay particular attention to Cent and
                Micro accounts, where lot units and
                contract specifications may differ
                from standard trading accounts.
              </p>

            </div>

          )}

        </div>

        {/* =========================================
            MOBILE TRADING COSTS AND BALANCE
        ========================================== */}

        <div className="sm:hidden">

          <div
            className={`grid gap-2 ${
              mode === "risk"
                ? "grid-cols-2"
                : "grid-cols-1"
            }`}
          >

            <div className="min-w-0">

              <div className="mb-1 flex items-center justify-between gap-1">

                <label
                  htmlFor="mobile-gold-trading-costs"
                  className="text-[11px] font-bold leading-5 text-[#102747]"
                >
                  Trading Costs ($)
                </label>

                <button
                  type="button"
                  aria-label="Trading costs information"
                  aria-expanded={showMobileFeesHelp}
                  aria-controls="mobile-fees-help"
                  onClick={() =>
                    setShowMobileFeesHelp(
                      !showMobileFeesHelp
                    )
                  }
                  className="flex h-5 w-5 shrink-0 items-center justify-center text-[#176ac8]"
                >
                  <HelpCircle size={15} />
                </button>

              </div>

              <input
                id="mobile-gold-trading-costs"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={fees}
                onChange={(e) => setFees(e.target.value)}
                className={inputClass}
              />

            </div>

            {mode === "risk" && (

              <div className="min-w-0">

                <label
                  htmlFor="mobile-gold-account-balance"
                  className={labelClass}
                >
                  Balance ($)
                </label>

                <input
                  id="mobile-gold-account-balance"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={balance}
                  onChange={(e) => setBalance(e.target.value)}
                  className={inputClass}
                />

              </div>

            )}

          </div>

          {showMobileFeesHelp && (

            <div
              id="mobile-fees-help"
              className="mt-2 rounded-lg border border-blue-100 bg-[#edf4fc] p-2.5 text-[11px] leading-6 text-slate-600"
            >
              Include commissions and other costs not
              already reflected in execution prices.
              Do not deduct the spread twice if it is
              already included in your entry and exit prices.
            </div>

          )}

        </div>

        {/* =========================================
            DESKTOP TRADING COSTS — ORIGINAL DESIGN
        ========================================== */}

        <div className="hidden sm:block">

          <label
            htmlFor="gold-trading-costs"
            className={labelClass}
          >
            Total Trading Costs ($)
          </label>

          <input
            id="gold-trading-costs"
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            value={fees}
            onChange={(e) => setFees(e.target.value)}
            className={inputClass}
          />

          <div className="mt-1.5 text-[11px] leading-6 text-slate-500">
            Include commissions and other costs not
            already reflected in execution prices.
            Do not deduct the spread twice if it is
            already included in your entry and exit prices.
          </div>

        </div>

        {/* DESKTOP ACCOUNT BALANCE */}

        {mode === "risk" && (

          <div className="hidden sm:block">

            <label
              htmlFor="gold-account-balance"
              className={labelClass}
            >
              Account Balance ($)
            </label>

            <input
              id="gold-account-balance"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              className={inputClass}
            />

          </div>

        )}

        {/* VALIDATION */}

        {!valid && (

          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-[11px] font-bold leading-6 text-red-700 sm:p-3 sm:text-[12px] sm:leading-7"
          >

            {invalidStop
              ? side === "buy"
                ? "For a buy trade, the initial stop loss must be below the entry price."
                : "For a sell trade, the initial stop loss must be above the entry price."
              : "Please enter valid prices, position size, contract size and financial values."}

          </div>

        )}

        {/* =========================================
            MAIN RESULT
        ========================================== */}

        {valid && (

          <div
            aria-live="polite"
            className="overflow-hidden rounded-[12px] border border-[#dce6ef] bg-white sm:rounded-[15px]"
          >

            <div
              className={`border-b p-3 text-center sm:p-6 ${
                mode === "risk" || netResult < 0
                  ? "border-red-100 bg-red-50"
                  : netResult > 0
                    ? "border-emerald-100 bg-emerald-50"
                    : "border-slate-100 bg-slate-50"
              }`}
            >

              <div className="text-[11px] font-bold text-slate-600 sm:text-[14px]">

                {mode === "risk"
                  ? "Estimated Loss at Stop Loss"
                  : netResult > 0
                    ? "Estimated Net Profit"
                    : netResult < 0
                      ? "Estimated Net Loss"
                      : "Net Trade Result"}

              </div>

              <div
                className={`mt-1 break-words text-[29px] font-black leading-tight tracking-tight sm:mt-2 sm:text-[44px] ${
                  netResult < 0 || mode === "risk"
                    ? "text-[#c34b45]"
                    : netResult > 0
                      ? "text-[#14876b]"
                      : "text-[#102747]"
                }`}
              >

                {mode === "risk"
                  ? formatUSD(-riskAmount)
                  : formatSignedUSD(netResult)}

              </div>

              <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                USD after the entered trading costs
              </div>

            </div>

            {/* MOBILE QUICK RESULTS */}

            <div className="grid grid-cols-2 divide-x divide-slate-100 sm:hidden">

              <div className="p-2 text-center">

                <div className="text-[10px] font-bold leading-5 text-slate-500">
                  Gross Profit / Loss
                </div>

                <div className="mt-1 break-words text-[15px] font-black text-[#102747]">
                  {formatSignedUSD(grossResult)}
                </div>

              </div>

              <div className="p-2 text-center">

                <div className="text-[10px] font-bold leading-5 text-slate-500">
                  Trading Costs
                </div>

                <div className="mt-1 break-words text-[15px] font-black text-[#102747]">
                  {formatUSD(feesValue)}
                </div>

              </div>

            </div>

            {/* MOBILE EXPANDABLE DETAILS */}

            <div className="border-t border-slate-100 sm:hidden">

              <button
                type="button"
                aria-expanded={showMobileDetails}
                aria-controls="mobile-gold-result-details"
                onClick={() =>
                  setShowMobileDetails(!showMobileDetails)
                }
                className="flex w-full items-center justify-center gap-2 bg-[#f8fafc] px-3 py-2.5 text-[11px] font-bold text-[#176ac8]"
              >

                {showMobileDetails
                  ? "Hide Calculation Details"
                  : "View Calculation Details"}

                <ChevronDown
                  size={15}
                  className={`transition-transform ${
                    showMobileDetails ? "rotate-180" : ""
                  }`}
                />

              </button>

              {showMobileDetails && (

                <div
                  id="mobile-gold-result-details"
                  className="grid grid-cols-2 divide-x divide-slate-100"
                >

                  {resultDetails.slice(2).map((item) => (

                    <div
                      key={item.label}
                      className="min-w-0 border-b border-slate-100 p-2.5 text-center"
                    >

                      <div className="text-[10px] font-bold leading-5 text-slate-500">
                        {item.label}
                      </div>

                      <div className="mt-1 break-words text-[15px] font-black text-[#102747]">
                        {item.value}
                      </div>

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* DESKTOP RESULT DETAILS — ORIGINAL DESIGN */}

            <div className="hidden grid-cols-2 divide-x divide-slate-100 sm:grid">

              {resultDetails.map((item) => (

                <div
                  key={item.label}
                  className="min-w-0 border-b border-slate-100 p-3 text-center sm:p-4"
                >

                  <div className="text-[10px] font-bold leading-6 text-slate-500 sm:text-[12px]">
                    {item.label}
                  </div>

                  <div className="mt-1 break-words text-[16px] font-black text-[#102747] sm:text-[20px]">
                    {item.value}
                  </div>

                </div>

              ))}

            </div>

            {/* RISK PERCENTAGE */}

            {mode === "risk" && (

              <div className="border-t border-slate-100 p-3 sm:p-4">

                <div className="flex items-center justify-between gap-2">

                  <div className="flex items-center gap-2 text-[11px] font-bold text-[#102747] sm:text-[12px]">

                    <ShieldCheck
                      size={19}
                      className="shrink-0"
                    />

                    <span className="sm:hidden">
                      Risk of Account Balance
                    </span>

                    <span className="hidden sm:inline">
                      Estimated Risk as a Percentage of Balance
                    </span>

                  </div>

                  <span className="text-[20px] font-black text-[#c34b45] sm:text-[23px]">
                    {riskPercentage.toFixed(2)}%
                  </span>

                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 sm:mt-3 sm:h-3">

                  <div
                    className="h-full rounded-full bg-[#c34b45]"
                    style={{
                      width: `${Math.min(
                        riskPercentage,
                        100
                      )}%`,
                    }}
                  />

                </div>

                <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-[11px] sm:leading-6">

                  <span className="sm:hidden">
                    Actual losses may differ due to slippage
                    and price gaps. Stop-loss execution
                    is not guaranteed at the specified price.
                  </span>

                  <span className="hidden sm:inline">
                    Actual losses may differ due to price
                    gaps, slippage and execution conditions.
                    A stop-loss order does not guarantee
                    execution at a specific price.
                  </span>

                </div>

              </div>

            )}

          </div>

        )}

        {/* CALCULATOR FORMULA */}

        <details className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-3">

          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-[11px] font-bold text-[#176ac8] sm:text-[12px]">
            How Does the Calculator Work?
            <ChevronDown size={16} />
          </summary>

          <div className="mt-2 space-y-2 text-[11px] leading-6 text-slate-600 sm:mt-3 sm:text-[12px] sm:leading-7">

            <div>
              Buy trade: (Exit price − Entry price)
              × Lots × Contract size.
            </div>

            <div>
              Sell trade: (Entry price − Exit price)
              × Lots × Contract size.
            </div>

            <div>
              Net profit or loss = Gross trade result
              − Entered trading costs.
            </div>

          </div>

        </details>

        {/* DISCLAIMER */}

        <div className="flex items-start gap-1.5 text-[10px] leading-5 text-slate-500 sm:gap-2 sm:text-[11px] sm:leading-6">

          <Info
            size={16}
            className="mt-1 shrink-0 text-[#176ac8]"
          />

          <span className="sm:hidden">
            Educational estimates in USD. Prices are
            hypothetical. Contract sizes and trading
            costs vary by broker and account.
          </span>

          <span className="hidden sm:inline">
            This educational calculator is designed
            for linear gold contracts quoted in US
            dollars. Default prices are hypothetical,
            not live market prices. Contract
            specifications and trading costs vary
            between brokers and accounts.
          </span>

        </div>

      </div>

    </section>
  );
}
