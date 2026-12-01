"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

const ITEMS_AR = [
  "تأكدت من قبول الشركة للعملاء في دولة إقامتي.",
  "تحققت من ترخيص الكيان القانوني الذي سأفتح الحساب لديه.",
  "راجعت آلية حفظ أموال العملاء والحماية التنظيمية المتاحة.",
  "قارنت السبريد والعمولات وتكاليف التداول الفعلية.",
  "اخترت نوع الحساب المناسب لرأس مالي وأسلوب تداولي.",
  "راجعت الرافعة المالية والهامش ومستويات الإغلاق الإجباري.",
  "تحققت من طرق الإيداع والسحب والرسوم والحدود.",
  "راجعت رسوم التبييت وشروط الحساب الإسلامي إن وجد.",
  "اختبرت منصة التداول وخصائصها باستخدام الحساب التجريبي.",
  "قرأت اتفاقية العميل وسياسة تنفيذ الأوامر وإجراءات الشكاوى.",
];

const ITEMS_EN = [
  "I confirmed that the broker accepts residents of my country.",
  "I verified the licence of the legal entity holding my account.",
  "I reviewed client money arrangements and available regulatory protections.",
  "I compared spreads, commissions and actual trading costs.",
  "I selected an account type suitable for my capital and trading style.",
  "I reviewed leverage, margin requirements and stop-out levels.",
  "I checked deposit and withdrawal methods, fees and limits.",
  "I reviewed overnight charges and swap-free account conditions.",
  "I tested the trading platform using a demo account.",
  "I reviewed the client agreement, execution policy and complaints procedures.",
];

export default function ForexBrokerChecklist({
  language = "ar",
}: {
  language?: "ar" | "en";
}) {
  const isArabic = language === "ar";

  const items = isArabic
    ? ITEMS_AR
    : ITEMS_EN;

  const [checked, setChecked] = useState<number[]>([]);

  const completed = checked.length;

  const percentage =
    Math.round((completed / items.length) * 100);

  const isComplete = completed === items.length;

  function toggleItem(index: number) {
    setChecked((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white"
    >

      {/* HEADER */}

      <div className="bg-[#102747] px-4 py-5 text-white sm:px-6">

        <div className="flex items-start gap-3">

          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">

            <ClipboardCheck
              size={25}
              aria-hidden="true"
            />

          </span>

          <div className="min-w-0">

            <h3 className="!m-0 text-[17px] font-black leading-8 !text-white sm:text-[21px]">

              {isArabic
                ? "قائمة التحقق قبل اختيار وسيط الفوركس"
                : "Forex Broker Due Diligence Checklist"}

            </h3>

            <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">

              {isArabic
                ? "راجع هذه المعايير قبل اتخاذ قرار فتح حساب تداول."
                : "Review these criteria before opening a trading account."}

            </p>

          </div>

        </div>

        {/* PROGRESS */}

        <div className="mt-5">

          <div className="mb-2 flex items-center justify-between text-[12px] font-bold">

            <span>

              {isArabic
                ? "نسبة اكتمال التحقق"
                : "Verification progress"}

            </span>

            <span
              dir="ltr"
              className="tabular-nums"
              aria-live="polite"
            >

              {completed} / {items.length}

            </span>

          </div>

          <div
            role="progressbar"
            aria-label={
              isArabic
                ? "نسبة اكتمال التحقق"
                : "Verification progress"
            }
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percentage}
            className="h-2.5 overflow-hidden rounded-full bg-white/15"
          >

            <div
              className="h-full rounded-full bg-[#65b3ff] transition-all duration-300"
              style={{
                width: `${percentage}%`,
              }}
            />

          </div>

        </div>

      </div>

      {/* CHECKLIST */}

      <div className="grid grid-cols-1 gap-2.5 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-5">

        {items.map((item, index) => {

          const selected = checked.includes(index);

          return (

            <label
              key={index}
              className={`flex min-h-[76px] cursor-pointer items-center gap-3 rounded-[12px] border p-3 transition-colors ${
                selected
                  ? "border-emerald-200 bg-emerald-50"
                  : "border-[#dce6ef] bg-white hover:border-blue-300"
              }`}
            >

              <input
                type="checkbox"
                checked={selected}
                onChange={() => toggleItem(index)}
                className="sr-only peer"
              />

              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 ${
                selected
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-slate-300 bg-slate-50 text-slate-400"
              }`}>

                {selected ? (

                  <CheckCircle2 size={18} />

                ) : (

                  <span className="text-[11px] font-black">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                )}

              </span>

              <span className={`text-[12px] font-bold leading-6 sm:text-[13px] ${
                selected
                  ? "text-emerald-800"
                  : "text-[#243b57]"
              }`}>

                {item}

              </span>

            </label>

          );
        })}

      </div>

      {/* FOOTER */}

      <div className="border-t border-slate-200 p-4 sm:p-5">

        <div className={`flex items-start gap-3 rounded-xl border p-3 ${
          isComplete
            ? "border-emerald-200 bg-emerald-50"
            : "border-blue-100 bg-[#edf4fc]"
        }`}>

          <ShieldCheck
            size={22}
            className={`mt-0.5 shrink-0 ${
              isComplete
                ? "text-emerald-700"
                : "text-[#176ac8]"
            }`}
            aria-hidden="true"
          />

          <p
            aria-live="polite"
            className="!m-0 text-[11px] font-medium leading-6 text-slate-600 sm:text-[12px]"
          >

            {isComplete
              ? (
                  isArabic
                    ? "أكملت قائمة التحقق. استكمل مراجعة الوثائق الرسمية قبل اتخاذ قرارك؛ اكتمال القائمة لا يضمن سلامة الوسيط أو نجاح التداول."
                    : "You have completed the checklist. Review the official documentation before making a decision. Completion does not guarantee broker safety or trading success."
                )
              : (
                  isArabic
                    ? "قائمة تعليمية لمساعدتك على تنظيم عملية المقارنة والتحقق، وليست شهادة اعتماد لأي شركة تداول."
                    : "An educational checklist to support broker due diligence, not an endorsement of any trading provider."
                )}

          </p>

        </div>

        <button
          type="button"
          onClick={() => setChecked([])}
          disabled={completed === 0}
          className="mt-3 flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-[12px] font-bold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >

          <RotateCcw size={15} />

          {isArabic
            ? "إعادة قائمة التحقق"
            : "Reset Checklist"}

        </button>

      </div>

    </section>
  );
}