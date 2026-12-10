"use client";
import MarketReaction from "./MarketReaction";
import HistoricalReplay from "./HistoricalReplay";
import CountryFlag from "./CountryFlag";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  CalendarApiResponse,
} from "./calendar-types";

import {
  formatTime,
  formatDate,
  dateKey,
} from "./calendar-utils";

/* =========================================================
   BROKER ALARAB — EVENT DETAILS V2
========================================================= */

type CalendarEvent =
  CalendarApiResponse["events"][number];

type EventTab =
  | "overview"
  | "reaction"
  | "history";

type Props = {
  language: "ar" | "en";
  timezone: string;
  event: CalendarEvent;
  onClose: () => void;
};

function displayValue(value: unknown): string {
  if (value === null || value === undefined) {
    return "—";
  }

  if (typeof value === "number") {
    return Number.isFinite(value)
      ? String(value)
      : "—";
  }

  if (typeof value === "string") {
    return value.trim() || "—";
  }

  return "—";
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function EventDetails({
  language,
  timezone,
  event,
  onClose,
}: Props) {
  const ar = language === "ar";

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const [activeTab, setActiveTab] =
    useState<EventTab>("overview");

  const guide = event.guide;

  const eventName = ar
    ? event.event_name_ar
    : event.event_name_en;

  const description = ar
    ? guide?.description_ar
    : guide?.description_en;

  const impact = ar
    ? guide?.impact_ar
    : guide?.impact_en;

  const assets = Array.isArray(
    guide?.affected_assets
  )
    ? guide.affected_assets.filter(
        (asset): asset is string =>
          typeof asset === "string"
      )
    : [];

  const timestamp = event.event_datetime
    ? Date.parse(event.event_datetime)
    : NaN;

  const eventDate = Number.isFinite(timestamp)
    ? dateKey(timestamp, timezone)
    : event.event_date;

  const importanceLabel =
    event.importance === 3
      ? ar
        ? "أهمية مرتفعة"
        : "High impact"
      : event.importance === 2
        ? ar
          ? "أهمية متوسطة"
          : "Medium impact"
        : event.importance === 1
          ? ar
            ? "أهمية منخفضة"
            : "Low impact"
          : ar
            ? "أهمية غير محددة"
            : "Unknown impact";

  const importanceColor =
    event.importance === 3
      ? "bg-rose-50 text-rose-600"
      : event.importance === 2
        ? "bg-orange-50 text-orange-600"
        : event.importance === 1
          ? "bg-amber-50 text-amber-700"
          : "bg-slate-100 text-slate-500";

  /* =======================================================
     OPEN MODAL
  ======================================================= */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        previousOverflow;
    };
  }, []);

  const tabs: {
    id: EventTab;
    ar: string;
    en: string;
  }[] = [
    {
      id: "overview",
      ar: "نظرة عامة",
      en: "Overview",
    },
    {
      id: "reaction",
      ar: "رد فعل السوق",
      en: "Market Reaction",
    },
    {
      id: "history",
      ar: "السجل التاريخي",
      en: "Historical Replay",
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      dir={ar ? "rtl" : "ltr"}
      aria-label={eventName}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-24px)] max-w-[1100px] overflow-y-auto rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/60"
    >
      <div className="w-full">

        {/* HEADER */}

        <header className="bg-[linear-gradient(120deg,#071a31_0%,#123967_65%,#2059a4_100%)] px-4 py-4 text-white sm:px-6 sm:py-5">

          <div className="flex items-start justify-between gap-4">

            <div className="min-w-0">

              <div className="mb-2 flex flex-wrap items-center gap-2">

                <span
  dir="ltr"
  className="inline-flex items-center gap-2 rounded-md bg-white/10 px-2.5 py-1 text-xs font-black"
>
  <CountryFlag countryCode={event.country_code} />
  {event.currency}
</span>

                <span className={`rounded-md px-2.5 py-1 text-[11px] font-bold ${importanceColor}`}>
                  ● {importanceLabel}
                </span>

              </div>

              <h2 className="text-[18px] font-black leading-7 sm:text-[23px] sm:leading-9">
  {eventName}
</h2>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px] text-blue-100">

                <span>
                  {eventDate
                    ? formatDate(eventDate, language)
                    : "—"}
                </span>

                <span>·</span>

                <span dir="ltr">
                  {Number.isFinite(timestamp)
                    ? formatTime(timestamp, timezone)
                    : "—"}
                </span>

                {event.reference_period && (
                  <>
                    <span>·</span>
                    <span>
                      {event.reference_period}
                    </span>
                  </>
                )}

              </div>

            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={ar ? "إغلاق" : "Close"}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-lg transition hover:bg-white/20"
            >
              ✕
            </button>

          </div>

        </header>

        {/* CONTENT */}

        <div className="p-4 sm:p-6">

          {/* ECONOMIC VALUES */}

          <div className="grid grid-cols-3 gap-2 sm:gap-3">

            {[
              {
                label: ar ? "الفعلي" : "Actual",
                value: event.actual,
              },
              {
                label: ar ? "المتوقع" : "Forecast",
                value: event.forecast,
              },
              {
                label: ar ? "السابق" : "Previous",
                value: event.previous,
              },
            ].map((item, index) => (

              <div
                key={item.label}
                className={`min-w-0 rounded-xl border px-2 py-3 text-center sm:px-4 sm:py-4 ${
  index === 0
    ? "border-blue-200 bg-[#edf4fc]"
    : "border-slate-200 bg-white"
}`}
              >

                <div className="text-[12px] font-semibold text-slate-500">
                  {item.label}
                </div>

                <div
                  dir="ltr"
                  className="mt-2 break-words text-xl font-black tabular-nums text-[#102747] sm:text-2xl"
                >
                  {displayValue(item.value)}
                </div>

              </div>

            ))}

          </div>

          {/* TABS */}

          <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200 bg-[#f8fafc] p-1.5">

            {tabs.map((tab) => (

              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={activeTab === tab.id}
                className={`min-h-10 rounded-lg px-1 py-2 text-[11px] font-bold transition sm:text-[13px] ${
                  activeTab === tab.id
                    ? "bg-[#174b88] text-white shadow-sm"
                    : "text-slate-600 hover:bg-white"
                }`}
              >
                {ar ? tab.ar : tab.en}
              </button>

            ))}

          </div>

          {/* OVERVIEW */}

          {activeTab === "overview" && (

            <div className="mt-5 space-y-4">

              <section className="rounded-xl border border-slate-200 p-4">

                <h3 className="text-[15px] font-black text-[#102747]">
                  {ar
                    ? "عن المؤشر الاقتصادي"
                    : "About this economic indicator"}
                </h3>

                <p className="mt-3 whitespace-pre-line text-[13px] leading-7 text-slate-600 sm:text-[14px]">
                  {description ||
                    (ar
                      ? "لا يتوفر شرح تفصيلي لهذا الحدث حالياً."
                      : "A detailed description is not currently available for this event.")}
                </p>

              </section>

              {impact && (

                <section className="rounded-xl border border-blue-100 bg-[#f3f7fc] p-4">

                  <h3 className="text-[15px] font-black text-[#102747]">
                    {ar
                      ? "كيف يؤثر الخبر على الأسواق؟"
                      : "How does this event affect markets?"}
                  </h3>

                  <p className="mt-3 whitespace-pre-line text-[13px] leading-7 text-slate-600 sm:text-[14px]">
                    {impact}
                  </p>

                </section>

              )}

              {assets.length > 0 && (

                <section className="rounded-xl border border-slate-200 p-4">

                  <h3 className="mb-3 text-[15px] font-black text-[#102747]">
                    {ar
                      ? "الأصول المالية المتأثرة"
                      : "Affected financial assets"}
                  </h3>

                  <div className="flex flex-wrap gap-2">

                    {assets.map((asset, index) => (

                      <span
                        key={`${asset}-${index}`}
                        dir="ltr"
                        className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-[12px] font-bold text-[#174b88]"
                      >
                        {asset}
                      </span>

                    ))}

                  </div>

                </section>

              )}

            </div>

          )}

          {/* MARKET REACTION */}

{activeTab === "reaction" && (
  <div className="mt-5">
    <MarketReaction
      key={event.event_key}
      language={language}
      timezone={timezone}
      event={event}
    />
  </div>
)}

          {/* HISTORICAL REPLAY */}

{activeTab === "history" && (
  <div className="mt-5">
    <HistoricalReplay
      key={event.event_key}
      language={language}
      timezone={timezone}
      event={event}
    />
  </div>
)}

      

          {/* DISCLAIMER */}

          <p className="mt-5 border-t border-slate-100 pt-3 text-[11px] leading-6 text-slate-500">

            {ar
              ? "المعلومات المقدمة لأغراض تعليمية وإعلامية، ولا تمثل توصية استثمارية أو ضماناً لاتجاه حركة الأسواق."
              : "Information is provided for educational and informational purposes and does not constitute an investment recommendation or guarantee market direction."}

          </p>

        </div>

      </div>
    </dialog>
  );
}