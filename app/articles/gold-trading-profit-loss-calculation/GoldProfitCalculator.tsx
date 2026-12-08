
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
      label: "الربح أو الخسارة قبل التكاليف",
      value: formatSignedUSD(grossResult),
    },
    {
      label: "إجمالي تكاليف التداول",
      value: formatUSD(feesValue),
    },
    {
      label: "فرق سعر الذهب",
      value: formatUSD(Math.abs(priceDifference)),
    },
    {
      label: "حجم الصفقة بالأونصة",
      value: `${ounces.toLocaleString("en-US", {
        maximumFractionDigits: 4,
      })} oz`,
    },
    {
      label: "قيمة الصفقة الاسمية",
      value: formatUSD(positionValue),
    },
    {
      label: "قيمة حركة دولار واحد",
      value: formatUSD(dollarMovementValue),
    },
  ];

  return (
    <section
      dir="rtl"
      aria-label="حاسبة أرباح وخسائر تداول الذهب"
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
            حاسبة أرباح وخسائر الذهب
          </h2>

          <p
            dir="ltr"
            className="!m-0 text-right text-[9px] leading-4 !text-slate-300 sm:text-[12px] sm:leading-6"
          >
            XAU/USD Trading Calculator
          </p>

        </div>

        <button
          type="button"
          onClick={resetCalculator}
          title="إعادة ضبط الحاسبة"
          aria-label="إعادة ضبط الحاسبة"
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
            الأرباح والخسائر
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
            حساب المخاطرة
          </button>

        </div>

        {/* TRADE DIRECTION */}

        <div>

          <div className={labelClass}>
            اتجاه الصفقة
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
              شراء BUY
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
              بيع SELL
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
              سعر الدخول ($)
            </label>

            <input
              id="gold-entry-price"
              dir="ltr"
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
                ? "سعر الخروج ($)"
                : "وقف الخسارة ($)"}
            </label>

            <input
              id="gold-target-price"
              dir="ltr"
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
                حجم اللوت (Lot)
              </label>

              <input
                id="mobile-gold-lot-size"
                dir="ltr"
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
                  حجم العقد (أونصة)
                </label>

                <button
                  type="button"
                  aria-label="معلومات حجم العقد"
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
                dir="ltr"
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

          <div
            dir="ltr"
            className="grid grid-cols-7 gap-1"
          >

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
              الحجم القياسي: 100 أونصة لكل لوت
            </span>

            <button
              type="button"
              onClick={() => setContract("100")}
              className="shrink-0 font-bold text-[#176ac8]"
            >
              استخدام 100 أونصة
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
                ما هو حجم العقد؟
              </div>

              <p className="!my-2 text-[11px] leading-6 text-slate-600">
                حجم العقد هو عدد أونصات الذهب التي
                يمثلها لوت واحد. الحجم القياسي الشائع
                هو 100 أونصة تروي، ولكن قد يختلف
                حجم العقد لدى شركة التداول الخاصة بك.
              </p>

              <div
                dir="ltr"
                className="grid grid-cols-3 gap-1.5"
              >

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
                كيف تعرف حجم العقد في MT4 وMT5؟
              </div>

              <ol className="!my-2 space-y-1 !pr-4 text-[11px] leading-6 text-slate-600">

                <li>
                  افتح نافذة Market Watch.
                </li>

                <li>
                  اضغط بزر الفأرة الأيمن على XAUUSD
                  أو رمز الذهب في حسابك.
                </li>

                <li>
                  اختر Specification (المواصفات).
                </li>

                <li>
                  ابحث عن خانة Contract Size.
                </li>

              </ol>

              <p className="!m-0 text-[10px] leading-5 text-slate-500">
                قد تستخدم حسابات Cent وMicro أحجام
                عقود أو وحدات لوت مختلفة عن الحسابات
                القياسية.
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
            حجم صفقة الذهب (Lot)
          </label>

          <input
            id="gold-lot-size"
            dir="ltr"
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            value={lot}
            onChange={(e) => setLot(e.target.value)}
            className={inputClass}
          />

          <div
            dir="ltr"
            className="mt-2 grid grid-cols-7 gap-1.5"
          >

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
              حجم العقد لكل لوت (أونصة)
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
              ما هذا؟
            </button>

          </div>

          <input
            id="gold-contract-size"
            dir="ltr"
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
              حجم العقد القياسي الشائع: 100 أونصة تروي لكل لوت.
            </span>

            <button
              type="button"
              onClick={() => setContract("100")}
              className="rounded-md bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold text-[#176ac8]"
            >
              استخدام الحجم القياسي
            </button>

          </div>

          <div className="mt-3 rounded-lg bg-[#f5f8fc] px-3 py-2 text-[11px] leading-7 text-slate-600 sm:text-[12px]">
            بافتراض حجم عقد قياسي قدره 100 أونصة،
            فإن 0.01 لوت يمثل أونصة واحدة، و0.10 لوت
            يمثل 10 أونصات، بينما يمثل اللوت الكامل
            100 أونصة. قد تختلف مواصفات العقود
            بين شركات التداول وأنواع الحسابات.
          </div>

          {showContractHelp && (

            <div
              id="gold-contract-help"
              className="mt-3 rounded-lg border border-blue-100 bg-[#edf4fc] p-3"
            >

              <div className="flex items-center gap-2 text-[12px] font-black text-[#102747]">
                <Info size={17} />
                كيفية معرفة حجم عقد الذهب
              </div>

              <ol className="!my-2 space-y-1.5 !pr-5 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

                <li>
                  افتح منصة MetaTrader 4 أو MetaTrader 5
                  على جهاز الكمبيوتر.
                </li>

                <li>
                  افتح نافذة Market Watch.
                </li>

                <li>
                  اضغط بزر الفأرة الأيمن على XAUUSD
                  أو رمز الذهب المستخدم لدى الوسيط.
                </li>

                <li>
                  اختر Specification أو المواصفات.
                </li>

                <li>
                  ابحث عن Contract Size وأدخل القيمة
                  الموجودة في الحاسبة.
                </li>

              </ol>

              <p className="!m-0 text-[11px] leading-7 text-slate-500">
                انتبه بشكل خاص إلى حسابات Cent
                وMicro، فقد تختلف وحدات اللوت
                ومواصفات العقود عن حسابات
                التداول القياسية.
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
                  تكاليف التداول ($)
                </label>

                <button
                  type="button"
                  aria-label="معلومات تكاليف التداول"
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
                dir="ltr"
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
                  رصيد الحساب ($)
                </label>

                <input
                  id="mobile-gold-account-balance"
                  dir="ltr"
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
              أدخل العمولات والرسوم غير المحتسبة
              في أسعار التنفيذ. لا تخصم السبريد
              مرتين إذا كان متضمناً بالفعل في
              سعري الدخول والخروج.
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
            إجمالي تكاليف الصفقة بالدولار
          </label>

          <input
            id="gold-trading-costs"
            dir="ltr"
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            value={fees}
            onChange={(e) => setFees(e.target.value)}
            className={inputClass}
          />

          <div className="mt-1.5 text-[11px] leading-6 text-slate-500">
            أدخل العمولات والرسوم الأخرى غير المحتسبة
            في أسعار التنفيذ. لا تخصم السبريد مرة أخرى
            إذا كان متضمناً بالفعل في سعري الدخول
            والخروج.
          </div>

        </div>

        {/* DESKTOP ACCOUNT BALANCE */}

        {mode === "risk" && (

          <div className="hidden sm:block">

            <label
              htmlFor="gold-account-balance"
              className={labelClass}
            >
              رصيد الحساب بالدولار
            </label>

            <input
              id="gold-account-balance"
              dir="ltr"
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
                ? "يجب أن يكون وقف الخسارة الأولي أقل من سعر الدخول في صفقة الشراء."
                : "يجب أن يكون وقف الخسارة الأولي أعلى من سعر الدخول في صفقة البيع."
              : "يرجى إدخال أسعار وحجم صفقة وحجم عقد وقيم مالية صحيحة."}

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
                  ? "الخسارة المقدرة عند وقف الخسارة"
                  : netResult > 0
                    ? "صافي الربح المتوقع"
                    : netResult < 0
                      ? "صافي الخسارة المتوقعة"
                      : "صافي نتيجة الصفقة"}

              </div>

              <div
                dir="ltr"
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
                بالدولار الأمريكي بعد التكاليف المدخلة
              </div>

            </div>

            {/* MOBILE QUICK RESULTS */}

            <div className="grid grid-cols-2 divide-x divide-x-reverse divide-slate-100 sm:hidden">

              <div className="p-2 text-center">

                <div className="text-[10px] font-bold leading-5 text-slate-500">
                  النتيجة قبل التكاليف
                </div>

                <div
                  dir="ltr"
                  className="mt-1 break-words text-[15px] font-black text-[#102747]"
                >
                  {formatSignedUSD(grossResult)}
                </div>

              </div>

              <div className="p-2 text-center">

                <div className="text-[10px] font-bold leading-5 text-slate-500">
                  تكاليف التداول
                </div>

                <div
                  dir="ltr"
                  className="mt-1 break-words text-[15px] font-black text-[#102747]"
                >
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
                  ? "إخفاء تفاصيل الحساب"
                  : "عرض تفاصيل الحساب"}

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
                  className="grid grid-cols-2 divide-x divide-x-reverse divide-slate-100"
                >

                  {resultDetails.slice(2).map((item) => (

                    <div
                      key={item.label}
                      className="min-w-0 border-b border-slate-100 p-2.5 text-center"
                    >

                      <div className="text-[10px] font-bold leading-5 text-slate-500">
                        {item.label}
                      </div>

                      <div
                        dir="ltr"
                        className="mt-1 break-words text-[15px] font-black text-[#102747]"
                      >
                        {item.value}
                      </div>

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* DESKTOP RESULT DETAILS — ORIGINAL DESIGN */}

            <div className="hidden grid-cols-2 divide-x divide-x-reverse divide-slate-100 sm:grid">

              {resultDetails.map((item) => (

                <div
                  key={item.label}
                  className="min-w-0 border-b border-slate-100 p-3 text-center sm:p-4"
                >

                  <div className="text-[10px] font-bold leading-6 text-slate-500 sm:text-[12px]">
                    {item.label}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 break-words text-[16px] font-black text-[#102747] sm:text-[20px]"
                  >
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
                      نسبة المخاطرة من الرصيد
                    </span>

                    <span className="hidden sm:inline">
                      نسبة الخسارة المقدرة من رصيد الحساب
                    </span>

                  </div>

                  <span
                    dir="ltr"
                    className="text-[20px] font-black text-[#c34b45] sm:text-[23px]"
                  >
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
                    قد تختلف الخسارة الفعلية بسبب
                    الانزلاق والفجوات السعرية.
                    تنفيذ وقف الخسارة بالسعر المحدد
                    غير مضمون.
                  </span>

                  <span className="hidden sm:inline">
                    قد تختلف الخسائر الفعلية بسبب
                    الفجوات السعرية والانزلاق السعري
                    وظروف التنفيذ. لا يضمن أمر
                    وقف الخسارة تنفيذ الصفقة
                    عند سعر محدد.
                  </span>

                </div>

              </div>

            )}

          </div>

        )}

        {/* CALCULATOR FORMULA */}

        <details className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-3">

          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-[11px] font-bold text-[#176ac8] sm:text-[12px]">
            كيف تعمل حاسبة أرباح الذهب؟
            <ChevronDown size={16} />
          </summary>

          <div className="mt-2 space-y-2 text-[11px] leading-6 text-slate-600 sm:mt-3 sm:text-[12px] sm:leading-7">

            <div>
              صفقة الشراء: (سعر الخروج − سعر الدخول)
              × حجم اللوت × حجم العقد.
            </div>

            <div>
              صفقة البيع: (سعر الدخول − سعر الخروج)
              × حجم اللوت × حجم العقد.
            </div>

            <div>
              صافي الربح أو الخسارة = نتيجة الصفقة
              قبل التكاليف − تكاليف التداول المدخلة.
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
            حسابات تقديرية تعليمية بالدولار الأمريكي.
            الأسعار افتراضية، وتختلف أحجام العقود
            وتكاليف التداول حسب الوسيط والحساب.
          </span>

          <span className="hidden sm:inline">
            صُممت هذه الحاسبة التعليمية لعقود
            الذهب الخطية المقومة بالدولار الأمريكي.
            الأسعار الافتراضية أمثلة تعليمية وليست
            أسعاراً لحظية. تختلف مواصفات العقود
            وتكاليف التداول بين شركات الوساطة
            وأنواع الحسابات.
          </span>

        </div>

      </div>

    </section>
  );
}
