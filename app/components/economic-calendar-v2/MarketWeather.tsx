"use client";

import { useState } from "react";
import type { MarketWeatherWeek } from "./calendar-types";

type Props = {
  language: "ar" | "en";
  weather: MarketWeatherWeek | null | undefined;
};

const LEVELS = {
  calm: {
    ar: "هادئ",
    en: "Calm",
    icon: "☀️",
    text: "text-emerald-700",
    bg: "bg-white",
    border: "border-emerald-200",
    bar: "bg-emerald-500",
  },
  moderate: {
    ar: "متوسط",
    en: "Moderate",
    icon: "🌤️",
    text: "text-amber-700",
    bg: "bg-white",
    border: "border-amber-200",
    bar: "bg-amber-500",
  },
  storm: {
    ar: "مرتفع",
    en: "High",
    icon: "⛈️",
    text: "text-rose-700",
    bg: "bg-white",
    border: "border-rose-200",
    bar: "bg-rose-500",
  },
  unknown: {
    ar: "غير متاح",
    en: "Unavailable",
    icon: "☁️",
    text: "text-slate-500",
    bg: "bg-white",
    border: "border-slate-200",
    bar: "bg-slate-300",
  },
};

function formatDate(date: string, language: "ar" | "en") {
  return new Intl.DateTimeFormat(
    language === "ar" ? "ar-SA" : "en-GB",
    {
      weekday: "long",
      day: "numeric",
      month: "short",
      calendar: "gregory",
      numberingSystem: "latn",
      timeZone: "UTC",
    }
  ).format(new Date(`${date.slice(0, 10)}T12:00:00Z`));
}

export default function MarketWeather({
  language,
  weather,
}: Props) {
  const isAr = language === "ar";

  const [selectedDate, setSelectedDate] =
    useState<string | null>(null);

  if (!weather?.days?.length) {
    return null;
  }

  const selectedDay = weather.days.find(
    (day) => day.date === selectedDate
  );

  return (
    <section
      dir={isAr ? "rtl" : "ltr"}
      className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6"
    >
      {/* HEADER */}

      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#102b46]">
            {isAr
              ? "حالة النشاط الاقتصادي للأسواق"
              : "Market Weather"}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "مؤشر كثافة وأهمية الأحداث الاقتصادية خلال الأسبوع"
              : "Weekly economic event intensity and importance"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
  <span
    dir="ltr"
    className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-[11px] font-bold text-[#174b88]"
  >
    {weather.timezone}
  </span>

  <span className="rounded-lg bg-slate-100 px-3 py-2 text-[11px] font-semibold text-slate-600">
    {weather.totalEvents}{" "}
    {isAr ? "حدث اقتصادي" : "Economic events"}
  </span>
</div>
      </div>

      {/* DAILY CARDS */}

<div className="mb-2 flex items-center justify-between text-[10px] font-medium text-slate-400 sm:hidden">
  <span>
    {isAr
      ? "اسحب لاستعراض أيام الأسبوع"
      : "Swipe to explore the week"}
  </span>

  <span dir="ltr">‹ ›</span>
</div>

<div className="flex min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-3 pt-1 sm:grid sm:grid-cols-5 sm:overflow-visible sm:p-0 lg:gap-3">

  {weather.days.map((day) => {

    const level =
      LEVELS[day.level] ?? LEVELS.unknown;

    const hasScore =
      typeof day.score === "number" &&
      Number.isFinite(day.score);

    const score = hasScore
      ? Math.min(
          100,
          Math.max(0, Number(day.score))
        )
      : 0;

    const isSelected =
      selectedDate === day.date;

    return (

      <button
        key={day.date}
        type="button"
        aria-pressed={isSelected}
        onClick={() =>
          setSelectedDate(
            isSelected ? null : day.date
          )
        }
        className={[
          "w-[142px] shrink-0 snap-start rounded-xl border p-2.5 text-center transition",
          "sm:w-auto sm:min-w-0 sm:p-3",
          level.bg,
          level.border,
          isSelected
            ? "ring-2 ring-[#205493]"
            : "hover:shadow-md",
        ].join(" ")}
      >

        <div className="text-[12px] font-bold text-slate-700 sm:text-sm">
          {formatDate(day.date, language)}
        </div>

        <div className="my-2 text-3xl sm:my-3 sm:text-4xl">
          {level.icon}
        </div>

        <div
          dir="ltr"
          className={`text-2xl font-bold sm:text-3xl ${level.text}`}
        >
          {hasScore ? Math.round(score) : "—"}

          <span className="text-[10px] font-normal text-slate-500 sm:text-xs">
            /100
          </span>
        </div>

        <div className="my-2 h-1.5 overflow-hidden rounded-full bg-slate-100 sm:my-3 sm:h-2 sm:bg-white">

          <div
            className={`h-full rounded-full ${level.bar}`}
            style={{ width: `${score}%` }}
          />

        </div>

        <div className={`text-[12px] font-bold sm:text-sm ${level.text}`}>
          {isAr ? level.ar : level.en}
        </div>

        <div className="mt-1 text-[11px] text-slate-600 sm:mt-2 sm:text-xs">
          {day.totalEvents}{" "}
          {isAr ? "حدث" : "Events"}
        </div>

        {/* PEAK HOURS */}

        <div className="mt-2 rounded-lg bg-slate-50 px-1 py-1.5 sm:mt-3 sm:px-2 sm:py-2">

          <div className="text-[10px] font-semibold text-slate-500">
            {isAr ? "ساعات الذروة" : "Peak Hours"}
          </div>

          <div
            dir="ltr"
            className="mt-1 flex flex-wrap justify-center gap-1 text-[10px] font-bold tabular-nums text-[#174b88] sm:text-[11px]"
          >

            {day.peakHours.length > 0

              ? day.peakHours.map((hour) => (

                  <span key={hour}>
                    {String(hour).padStart(2, "0")}:00
                  </span>

                ))

              : "—"}

          </div>

        </div>

        {/* IMPACT COUNTS */}

        <div className="mt-2 flex flex-wrap justify-center gap-1.5 border-t border-slate-200 pt-2 text-[10px] font-semibold sm:mt-3 sm:gap-2 sm:pt-3 sm:text-xs">

          <span className="text-rose-600">
            ● {day.highImpactCount}
          </span>

          <span className="text-orange-500">
            ● {day.mediumImpactCount}
          </span>

          <span className="text-yellow-600">
            ● {day.lowImpactCount}
          </span>

        </div>

      </button>

    );

  })}

</div>

      {/* SELECTED DAY DETAILS */}

      {selectedDay && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold text-[#102b46]">
              {formatDate(selectedDay.date, language)}
            </h3>

            <button
              type="button"
              onClick={() => setSelectedDate(null)}
              aria-label={isAr ? "إغلاق" : "Close"}
              className="rounded-md px-3 py-1 text-slate-500 hover:bg-slate-200"
            >
              ✕
            </button>
          </div>

          <h4 className="mb-3 text-sm font-semibold text-slate-700">
            {isAr
              ? "كثافة الأحداث حسب الساعة"
              : "Hourly event intensity"}
          </h4>

          <div
            dir="ltr"
            className="grid grid-cols-6 gap-1.5 sm:grid-cols-12 xl:grid-cols-[repeat(24,minmax(0,1fr))]"
          >
            {selectedDay.hours.map((hour) => {
              const level =
                LEVELS[hour.level] ?? LEVELS.unknown;

              return (
                <div
                  key={hour.hour}
                  title={`${hour.hour}:00 — ${hour.eventCount} ${
                    isAr ? "حدث" : "events"
                  }`}
                  className="min-w-0 text-center"
                >
                  <div
                    className={`flex h-9 items-center justify-center rounded-md text-xs font-bold text-white ${level.bar}`}
                  >
                    {hour.eventCount}
                  </div>

                  <div className="mt-1 text-[10px] text-slate-500">
                    {String(hour.hour).padStart(2, "0")}
                  </div>
                </div>
              );
            })}
          </div>

          {selectedDay.majorEvents.length > 0 && (
            <div className="mt-5 border-t border-slate-200 pt-4">
              <h4 className="mb-3 text-sm font-bold text-[#102b46]">
                {isAr
                  ? "أبرز الأحداث الاقتصادية"
                  : "Major economic events"}
              </h4>

              <div className="grid gap-2 md:grid-cols-2">
                {selectedDay.majorEvents.map((event) => (
                  <div
                    key={event.eventKey}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-sm"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-rose-500" />

                    <span className="font-bold text-slate-500">
                      {event.currency}
                    </span>

                    <span className="text-slate-700">
                      {isAr ? event.nameAr : event.nameEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* LEGEND */}

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
        <span className="font-semibold">
          {isAr ? "أهمية الأحداث:" : "Event importance:"}
        </span>

        <span>🔴 {isAr ? "مرتفعة" : "High"}</span>
        <span>🟠 {isAr ? "متوسطة" : "Medium"}</span>
        <span>🟡 {isAr ? "منخفضة" : "Low"}</span>
      </div>

      {/* DISCLAIMER */}

      <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
        {isAr
          ? "يعتمد المؤشر على كثافة وأهمية الأحداث الاقتصادية المجدولة، ولا يمثل توقعاً لاتجاه الأسعار أو قياساً للتقلبات الفعلية في الأسواق."
          : "This indicator reflects the intensity and importance of scheduled economic events. It does not predict price direction or measure actual market volatility."}
      </p>
    </section>
  );
}