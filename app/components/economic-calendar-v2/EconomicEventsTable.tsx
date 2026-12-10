"use client";

import CountryFlag from "./CountryFlag";

import type {
  CalendarApiResponse,
} from "./calendar-types";

import {
  formatTime,
  formatDate,
  groupEventsByDate,
} from "./calendar-utils";

/* =========================================================
   BROKER ALARAB — ECONOMIC EVENTS TABLE V2
========================================================= */

type CalendarEvent =
  CalendarApiResponse["events"][number];

type Props = {
  language: "ar" | "en";
  timezone: string;
  groupedEvents: ReturnType<typeof groupEventsByDate>;
  selectedEventKey: string | null;
  nextEventKey: string | null;
  nextEventCountdown: string;
  onSelectEvent: (eventKey: string) => void;
};

/* =========================================================
   DISPLAY ECONOMIC VALUES
========================================================= */

function formatValue(value: unknown): string {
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
   IMPORTANCE INDICATOR
========================================================= */

function ImportanceIndicator({
  importance,
  language,
}: {
  importance: number;
  language: "ar" | "en";
}) {
  const ar = language === "ar";

  const level =
    importance === 3
      ? 3
      : importance === 2
        ? 2
        : importance === 1
          ? 1
          : 0;

  const color =
    level === 3
      ? "bg-rose-500"
      : level === 2
        ? "bg-orange-400"
        : "bg-amber-400";

  const title =
    level === 3
      ? ar
        ? "أهمية مرتفعة"
        : "High impact"
      : level === 2
        ? ar
          ? "أهمية متوسطة"
          : "Medium impact"
        : level === 1
          ? ar
            ? "أهمية منخفضة"
            : "Low impact"
          : ar
            ? "غير محددة"
            : "Unknown";

  return (
    <div
      dir="ltr"
      role="img"
      title={title}
      aria-label={title}
      className="flex h-6 items-end justify-center gap-[3px]"
    >
      {[1, 2, 3].map((bar) => (
        <span
          key={bar}
          className={`w-[5px] rounded-[2px] ${
            bar <= level
              ? color
              : "bg-slate-200"
          }`}
          style={{
            height: `${6 + bar * 4}px`,
          }}
        />
      ))}
    </div>
  );
}

/* =========================================================
   TABLE STYLES
========================================================= */

const HEADER_CELL =
  "whitespace-nowrap px-3 py-2.5 text-[13px] font-bold text-[#102747]";

const VALUE_CELL =
  "whitespace-nowrap px-3 py-2.5 text-center text-[13px] font-semibold tabular-nums";

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function EconomicEventsTable({
  language,
  timezone,
  groupedEvents,
  selectedEventKey,
  nextEventKey,
  nextEventCountdown,
  onSelectEvent,
}: Props) {

  const ar = language === "ar";

  /* =======================================================
     DESKTOP AND TABLET EVENT ROW
  ======================================================= */

  function renderEvent(event: CalendarEvent) {

    const selected =
      selectedEventKey === event.event_key;

    const isNextEvent =
      nextEventKey === event.event_key;

    const actual = formatValue(event.actual);

    const forecast = formatValue(event.forecast);

    const previous = formatValue(event.previous);

    const eventName = ar
      ? event.event_name_ar
      : event.event_name_en;

    const unit = formatValue(event.unit);

    return (
      <tr
        key={event.event_key}
        className={`group border-b transition ${
          isNextEvent
            ? "border-blue-200 bg-[#dbeafe] hover:bg-blue-100"
            : selected
              ? "border-slate-100 bg-blue-50"
              : "border-slate-100 bg-white hover:bg-[#f1f6fc]"
        }`}
      >

        {/* TIME */}

        <td
          className={`whitespace-nowrap px-3 py-2.5 text-center ${
            isNextEvent
              ? "border-s-[3px] border-s-[#174b88]"
              : ""
          }`}
        >

          <span
            dir="ltr"
            className={`text-[12px] font-bold tabular-nums ${
              isNextEvent
                ? "text-[#174b88]"
                : "text-slate-600"
            }`}
          >
            {event.event_datetime
              ? formatTime(
                  event.event_datetime,
                  timezone
                )
              : "—"}
          </span>

          {/* NEXT EVENT INDICATOR */}

          {isNextEvent && (

            <div className="mt-1 flex flex-col items-center gap-0.5">

              <span className="rounded-md bg-[#174b88] px-2 py-0.5 text-[9px] font-bold text-white">

                {ar
                  ? "الخبر القادم"
                  : "Next event"}

              </span>

              {nextEventCountdown && (

                <span className="text-[10px] font-bold text-[#174b88]">

                  {nextEventCountdown}

                </span>

              )}

            </div>

          )}

        </td>

        {/* COUNTRY AND CURRENCY */}

        <td className="whitespace-nowrap px-3 py-2.5">

          <div
            dir="ltr"
            className="flex items-center justify-center gap-2"
          >

            <CountryFlag
              countryCode={event.country_code}
            />

            <span className="text-[12px] font-black text-[#174b88]">

              {event.currency}

            </span>

          </div>

        </td>

        {/* EVENT NAME */}

        <td className="min-w-[230px] px-3 py-2.5">

          <button
            type="button"
            aria-expanded={selected}
            onClick={() =>
              onSelectEvent(event.event_key)
            }
            className="w-full text-start text-[13px] font-bold leading-6 text-[#102747] transition hover:text-[#2059a4] sm:text-[14px]"
          >

            {eventName}

          </button>

          {(event.reference_period ||
            unit !== "—") && (

            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[10px] font-medium text-slate-400">

              {event.reference_period && (

                <span>
                  {event.reference_period}
                </span>

              )}

              {unit !== "—" && (

                <span dir="ltr">
                  {unit}
                </span>

              )}

            </div>

          )}

        </td>

        {/* IMPORTANCE */}

        <td className="px-3 py-2.5 text-center">

          <ImportanceIndicator
            importance={event.importance}
            language={language}
          />

        </td>

        {/* ACTUAL */}

        <td
          dir="ltr"
          className={`${VALUE_CELL} ${
            actual === "—"
              ? "text-slate-400"
              : "font-black text-[#102747]"
          }`}
        >

          {actual}

        </td>

        {/* FORECAST */}

        <td
          dir="ltr"
          className={`${VALUE_CELL} text-slate-600`}
        >

          {forecast}

        </td>

        {/* PREVIOUS */}

        <td
          dir="ltr"
          className={`${VALUE_CELL} text-slate-500`}
        >

          {previous}

        </td>

        {/* DETAILS */}

        <td className="px-3 py-2.5 text-center">

          <button
            type="button"
            aria-expanded={selected}
            aria-label={
              ar
                ? `تفاصيل ${eventName}`
                : `${eventName} details`
            }
            onClick={() =>
              onSelectEvent(event.event_key)
            }
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
              selected
                ? "border-blue-200 bg-blue-100 text-[#174b88]"
                : "border-slate-200 bg-white text-slate-400 hover:border-blue-200 hover:bg-blue-50 hover:text-[#174b88]"
            }`}
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-4 w-4"
              aria-hidden="true"
            >

              <circle
                cx="12"
                cy="12"
                r="9"
              />

              <path d="M12 11v5" />

              <circle
                cx="12"
                cy="8"
                r=".5"
                fill="currentColor"
              />

            </svg>

          </button>

        </td>

      </tr>
    );
  }

  /* =======================================================
     EMPTY STATE
  ======================================================= */

  if (groupedEvents.length === 0) {

    return (

      <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-12 text-center">

        <div className="text-3xl">
          📅
        </div>

        <h3 className="mt-3 text-[15px] font-black text-[#102747]">

          {ar
            ? "لا توجد أحداث اقتصادية"
            : "No economic events"}

        </h3>

        <p className="mt-2 text-[12px] text-slate-500">

          {ar
            ? "لا توجد أحداث مطابقة لاختياراتك الحالية. جرب تغيير الفلاتر أو الفترة الزمنية."
            : "No events match your selection. Try changing the filters or date range."}

        </p>

      </div>

    );
  }

  /* =======================================================
     MAIN TABLE
  ======================================================= */

  return (

    <div
      dir={ar ? "rtl" : "ltr"}
      className="w-full min-w-0 overflow-x-auto rounded-xl border border-slate-200"
    >

      {/* ========================================
          MOBILE ECONOMIC EVENTS
      ======================================== */}

      <div className="min-w-0 sm:hidden">

        {groupedEvents.map(([date, events]) => (

          <div key={date}>

            {/* MOBILE DAY HEADER */}

            <div className="flex items-center justify-between gap-2 border-y border-blue-100 bg-[#eaf1f9] px-3 py-3">

              <span className="text-[12px] font-black text-[#102747]">

                {formatDate(date, language)}

              </span>

              <span className="shrink-0 text-[10px] font-semibold text-slate-500">

                {events.length}{" "}
                {ar ? "حدث" : "Events"}

              </span>

            </div>

            {/* MOBILE EVENT CARDS */}

            {events.map((event) => {

              const selected =
                selectedEventKey === event.event_key;

              const isNextEvent =
                nextEventKey === event.event_key;

              const eventName = ar
                ? event.event_name_ar
                : event.event_name_en;

              const actual =
                formatValue(event.actual);

              const forecast =
                formatValue(event.forecast);

              const previous =
                formatValue(event.previous);

              const unit =
                formatValue(event.unit);

              return (

                <button
                  key={event.event_key}
                  type="button"
                  aria-expanded={selected}
                  onClick={() =>
                    onSelectEvent(event.event_key)
                  }
                  className={`block w-full min-w-0 border-b px-3 py-3 text-start transition last:border-b-0 ${
                    isNextEvent
                      ? "border-blue-200 border-s-[3px] border-s-[#174b88] bg-[#dbeafe] ring-1 ring-inset ring-blue-300"
                      : selected
                        ? "border-slate-100 bg-blue-50"
                        : "border-slate-100 bg-white hover:bg-slate-50"
                  }`}
                >

                  {/* TIME, FLAG AND IMPORTANCE */}

                  <div className="flex items-center justify-between gap-2">

                    <div
                      dir="ltr"
                      className="flex shrink-0 items-center gap-1.5"
                    >

                      <CountryFlag
                        countryCode={event.country_code}
                      />

                      <span className="text-[11px] font-black text-[#174b88]">

                        {event.currency}

                      </span>

                    </div>

                    <div className="flex items-center gap-3">

                      <ImportanceIndicator
                        importance={event.importance}
                        language={language}
                      />

                      <span
                        dir="ltr"
                        className={`text-[11px] font-bold tabular-nums ${
                          isNextEvent
                            ? "text-[#174b88]"
                            : "text-slate-600"
                        }`}
                      >

                        {event.event_datetime
                          ? formatTime(
                              event.event_datetime,
                              timezone
                            )
                          : "—"}

                      </span>

                    </div>

                  </div>

                  {/* NEXT EVENT INDICATOR */}

                  {isNextEvent && (

                    <div className="mt-2 flex items-center justify-between gap-2">

                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#174b88] px-2.5 py-1 text-[10px] font-bold text-white">

                        <span className="h-1.5 w-1.5 rounded-full bg-white" />

                        {ar
                          ? "الخبر القادم"
                          : "Next event"}

                      </span>

                      {nextEventCountdown && (

                        <span className="text-[11px] font-bold text-[#174b88]">

                          {ar ? "متبقي:" : "In:"}{" "}
                          {nextEventCountdown}

                        </span>

                      )}

                    </div>

                  )}

                  {/* FULL EVENT NAME */}

                  <div className="mt-2 flex items-center justify-between gap-2">

                    <div className="min-w-0 flex-1 break-words text-[13px] font-bold leading-6 text-[#102747]">

                      {eventName}

                    </div>

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className={`h-4 w-4 shrink-0 text-[#174b88] ${
                        ar ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    >

                      <path d="m9 18 6-6-6-6" />

                    </svg>

                  </div>

                  {/* REFERENCE PERIOD AND UNIT */}

                  {(event.reference_period ||
                    unit !== "—") && (

                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[10px] font-medium text-slate-400">

                      {event.reference_period && (

                        <span>
                          {event.reference_period}
                        </span>

                      )}

                      {unit !== "—" && (

                        <span dir="ltr">
                          {unit}
                        </span>

                      )}

                    </div>

                  )}

                  {/* ECONOMIC VALUES */}

                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">

                    {/* ACTUAL */}

                    <div className={`min-w-0 rounded-lg px-1 py-2 text-center ${
                      isNextEvent
                        ? "bg-white/80"
                        : "bg-blue-50"
                    }`}>

                      <div className="text-[10px] font-semibold text-slate-500">

                        {ar ? "الفعلي" : "Actual"}

                      </div>

                      <div
                        dir="ltr"
                        className={`mt-1 break-all text-[13px] font-black tabular-nums ${
                          actual === "—"
                            ? "text-slate-400"
                            : "text-[#102747]"
                        }`}
                      >

                        {actual}

                      </div>

                    </div>

                    {/* FORECAST */}

                    <div className={`min-w-0 rounded-lg px-1 py-2 text-center ${
                      isNextEvent
                        ? "bg-white/80"
                        : "bg-slate-50"
                    }`}>

                      <div className="text-[10px] font-semibold text-slate-500">

                        {ar ? "المتوقع" : "Forecast"}

                      </div>

                      <div
                        dir="ltr"
                        className="mt-1 break-all text-[13px] font-bold tabular-nums text-slate-600"
                      >

                        {forecast}

                      </div>

                    </div>

                    {/* PREVIOUS */}

                    <div className={`min-w-0 rounded-lg px-1 py-2 text-center ${
                      isNextEvent
                        ? "bg-white/80"
                        : "bg-slate-50"
                    }`}>

                      <div className="text-[10px] font-semibold text-slate-500">

                        {ar ? "السابق" : "Previous"}

                      </div>

                      <div
                        dir="ltr"
                        className="mt-1 break-all text-[13px] font-bold tabular-nums text-slate-500"
                      >

                        {previous}

                      </div>

                    </div>

                  </div>

                </button>

              );

            })}

          </div>

        ))}

      </div>

      {/* ========================================
          DESKTOP AND TABLET TABLE
      ======================================== */}

      <table className="hidden w-full min-w-[850px] border-collapse sm:table">

        <thead className="border-b border-slate-200 bg-[#f8fafc]">

          <tr>

            <th
              scope="col"
              className={`${HEADER_CELL} w-[90px] text-center`}
            >

              {ar ? "الوقت" : "Time"}

            </th>

            <th
              scope="col"
              className={`${HEADER_CELL} w-[110px] text-center`}
            >

              {ar ? "العملة" : "Currency"}

            </th>

            <th
              scope="col"
              className={`${HEADER_CELL} text-start`}
            >

              {ar
                ? "الحدث الاقتصادي"
                : "Economic event"}

            </th>

            <th
              scope="col"
              className={`${HEADER_CELL} w-[90px] text-center`}
            >

              {ar ? "الأهمية" : "Impact"}

            </th>

            <th
              scope="col"
              className={`${HEADER_CELL} w-[100px] text-center`}
            >

              {ar ? "الفعلي" : "Actual"}

            </th>

            <th
              scope="col"
              className={`${HEADER_CELL} w-[100px] text-center`}
            >

              {ar ? "المتوقع" : "Forecast"}

            </th>

            <th
              scope="col"
              className={`${HEADER_CELL} w-[100px] text-center`}
            >

              {ar ? "السابق" : "Previous"}

            </th>

            <th
              scope="col"
              className={`${HEADER_CELL} w-[65px] text-center`}
            >

              {ar ? "تفاصيل" : "Details"}

            </th>

          </tr>

        </thead>

        {groupedEvents.map(([date, events]) => (

          <tbody key={date}>

            {/* DAY HEADER */}

            <tr className="border-y border-blue-100 bg-[#eaf1f9]">

              <th
                scope="rowgroup"
                colSpan={8}
                className="px-4 py-2.5"
              >

                <div className="flex items-center justify-between gap-3">

                  <span className="text-[13px] font-black text-[#102747]">

                    {formatDate(date, language)}

                  </span>

                  <span className="text-[11px] font-semibold text-slate-500">

                    {events.length}{" "}
                    {ar ? "حدث" : "Events"}

                  </span>

                </div>

              </th>

            </tr>

            {/* EVENTS */}

            {events.map(renderEvent)}

          </tbody>

        ))}

      </table>

    </div>

  );
}