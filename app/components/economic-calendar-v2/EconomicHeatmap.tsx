"use client";

import { useMemo } from "react";

import type { CalendarApiResponse } from "./calendar-types";

import { dateKey } from "./calendar-utils";

type Props = {
  language: "ar" | "en";
  events: CalendarApiResponse["events"];
  weekStart: string;
  timezone: string;
  selectedDay: string;
  selectedHour: number | null;
  onSelectHour: (date: string, hour: number) => void;
};

type HeatmapCell = {
  date: string;
  hour: number;
  total: number;
  high: number;
  medium: number;
  low: number;
};

const HOURS = Array.from(
  { length: 24 },
  (_, index) => index
);

function getWorkingDays(weekStart: string) {
  const days: string[] = [];

  const start = new Date(
    `${weekStart.slice(0, 10)}T12:00:00Z`
  );

  if (!Number.isFinite(start.getTime())) {
    return days;
  }

  for (let index = 0; index < 7; index++) {
    const date = new Date(start);

    date.setUTCDate(date.getUTCDate() + index);

    const weekday = date.getUTCDay();

    if (weekday === 0 || weekday === 6) {
      continue;
    }

    days.push(date.toISOString().slice(0, 10));
  }

  return days;
}

function getDayLabel(
  date: string,
  language: "ar" | "en"
) {
  return new Intl.DateTimeFormat(
    language === "ar" ? "ar-SA" : "en-GB",
    {
      weekday: "long",
      day: "numeric",
      calendar: "gregory",
      numberingSystem: "latn",
      timeZone: "UTC",
    }
  ).format(new Date(`${date}T12:00:00Z`));
}

function getCellColor(cell: HeatmapCell) {
  if (cell.high > 0) {
    return "border-rose-200 bg-rose-500 text-white hover:bg-rose-600";
  }

  if (cell.medium > 0) {
    return "border-orange-200 bg-orange-400 text-white hover:bg-orange-500";
  }

  if (cell.low > 0) {
    return "border-amber-200 bg-amber-300 text-amber-950 hover:bg-amber-400";
  }

  return "border-slate-100 bg-slate-50 text-slate-300";
}

export default function EconomicHeatmap({
  language,
  events,
  weekStart,
  timezone,
  selectedDay,
  selectedHour,
  onSelectHour,
}: Props) {
  const ar = language === "ar";

  const days = useMemo(
    () => getWorkingDays(weekStart),
    [weekStart]
  );

  const cells = useMemo(() => {
    const map = new Map<string, HeatmapCell>();

    for (const date of days) {
      for (const hour of HOURS) {
        map.set(`${date}-${hour}`, {
          date,
          hour,
          total: 0,
          high: 0,
          medium: 0,
          low: 0,
        });
      }
    }

    const hourFormatter = new Intl.DateTimeFormat(
      "en-GB",
      {
        timeZone: timezone,
        hour: "2-digit",
        hourCycle: "h23",
      }
    );

    for (const event of events) {

  if (

    event.time_type !== "scheduled" ||

    !event.event_datetime ||

    ![1, 2, 3].includes(event.importance)

  ) {

    continue;

  }

      const timestamp = Date.parse(
        event.event_datetime
      );

      if (!Number.isFinite(timestamp)) {
        continue;
      }

      const date = dateKey(timestamp, timezone);

      const hour = Number(
        hourFormatter.format(timestamp)
      );

      const cell = map.get(`${date}-${hour}`);

      if (!cell) {
        continue;
      }

      cell.total += 1;

      if (event.importance === 3) {
        cell.high += 1;
      } else if (event.importance === 2) {
        cell.medium += 1;
      } else {
        cell.low += 1;
      }
    }

    return map;
  }, [events, days, timezone]);

  return (
    <section
      dir={ar ? "rtl" : "ltr"}
      className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 lg:p-5"
    >
      {/* HEADER */}

      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#102b46]">
            {ar
              ? "الخريطة الحرارية للأحداث الاقتصادية"
              : "Economic Events Heatmap"}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {ar
              ? "توزيع الأحداث الاقتصادية حسب اليوم والساعة"
              : "Economic event distribution by day and hour"}
          </p>
        </div>

        <span
          dir="ltr"
          className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-[#174b88]"
        >
          {timezone}
        </span>
      </div>

      {/* HEATMAP */}

<div className="mb-3 flex items-center justify-between text-[10px] font-medium text-slate-400 sm:hidden">

  <span>
    {ar
      ? "اسحب أفقياً لاستعراض جميع الساعات"
      : "Swipe horizontally to explore all hours"}
  </span>

  <span dir="ltr">‹ ›</span>

</div>

{ar ? (

  /* ==========================================
     ARABIC HEATMAP — FIXED DAY COLUMN
  ========================================== */

  <div
    dir="rtl"
    className="flex w-full min-w-0 items-start gap-1 lg:gap-1.5"
  >

    {/* FIXED DAYS COLUMN */}

    <div className="grid w-[110px] shrink-0 gap-1 bg-white lg:gap-1.5">

      {/* EMPTY HEADER */}

      <div className="h-4" />

      {days.map((date) => (

        <div
          key={`${date}-label`}
          dir="rtl"
          className="flex h-8 items-center justify-center whitespace-nowrap bg-white px-2 text-[11px] font-bold text-[#102747] sm:justify-start sm:text-[12px]"
        >

          {getDayLabel(date, language)}

        </div>

      ))}

    </div>

    {/* SCROLLABLE HOURS AND CELLS */}

    <div
      dir="rtl"
      className="min-w-0 flex-1 overflow-x-auto pb-2"
    >

      <div
        dir="rtl"
        className="grid min-w-[736px] items-center gap-1 lg:gap-1.5"
        style={{
          gridTemplateColumns:
            "repeat(24, minmax(0, 1fr))",
        }}
      >

        {/* HOURS HEADER */}

        {HOURS.map((hour) => (

          <div
            key={hour}
            className="flex h-4 items-center justify-center text-[11px] font-semibold tabular-nums text-slate-500"
          >

            {String(hour).padStart(2, "0")}

          </div>

        ))}

        {/* HEATMAP CELLS */}

        {days.flatMap((date) =>

          HOURS.map((hour) => {

            const cell = cells.get(
              `${date}-${hour}`
            )!;

            const active =
              selectedDay === date &&
              selectedHour === hour;

            const hourLabel =
              `${String(hour).padStart(2, "0")}:00`;

            const tooltip =
              `${getDayLabel(date, language)} — ${hourLabel} | الأحداث: ${cell.total} | مرتفعة: ${cell.high} | متوسطة: ${cell.medium} | منخفضة: ${cell.low}`;

            return (

              <button
                key={`${date}-${hour}`}
                type="button"
                title={tooltip}
                aria-label={tooltip}
                aria-pressed={active}
                disabled={cell.total === 0}
                onClick={() =>
                  onSelectHour(date, hour)
                }
                className={[

                  "flex h-8 min-w-0 items-center justify-center rounded-[5px] border text-[12px] font-bold tabular-nums transition",

                  getCellColor(cell),

                  active
                    ? "ring-2 ring-[#174b88] ring-offset-1"
                    : "",

                  cell.total > 0
                    ? "cursor-pointer"
                    : "cursor-default",

                ].join(" ")}
              >

                {cell.total > 0
                  ? cell.total
                  : ""}

              </button>

            );

          })

        )}

      </div>

    </div>

  </div>

) : (

  /* ==========================================
     ENGLISH HEATMAP — EXISTING LAYOUT
  ========================================== */

  <div
    dir="ltr"
    className="w-full min-w-0 overflow-x-auto pb-2"
  >

    <div
      dir="ltr"
      className="grid min-w-[850px] items-center gap-1 lg:gap-1.5"
      style={{
        gridTemplateColumns:
          "110px repeat(24, minmax(0, 1fr))",
      }}
    >

      {/* HOURS HEADER */}

      <div className="sticky left-0 z-20 self-stretch bg-white" />

      {HOURS.map((hour) => (

        <div
          key={hour}
          className="text-center text-[11px] font-semibold tabular-nums text-slate-500"
        >

          {String(hour).padStart(2, "0")}

        </div>

      ))}

      {/* DAYS AND CELLS */}

      {days.flatMap((date) => [

        <div
          key={`${date}-label`}
          dir="ltr"
          className={[
            "sticky left-0 z-20 whitespace-nowrap bg-white",
            "px-2 text-[12px] font-bold text-[#102747]",
            "max-sm:flex max-sm:h-8 max-sm:items-center",
            "max-sm:justify-center max-sm:border-r",
            "max-sm:border-slate-200 max-sm:text-[11px]",
          ].join(" ")}
        >

          {getDayLabel(date, language)}

        </div>,

        ...HOURS.map((hour) => {

          const cell = cells.get(
            `${date}-${hour}`
          )!;

          const active =
            selectedDay === date &&
            selectedHour === hour;

          const hourLabel =
            `${String(hour).padStart(2, "0")}:00`;

          const tooltip =
            `${getDayLabel(date, language)} — ${hourLabel} | Events: ${cell.total} | High: ${cell.high} | Medium: ${cell.medium} | Low: ${cell.low}`;

          return (

            <button
              key={`${date}-${hour}`}
              type="button"
              title={tooltip}
              aria-label={tooltip}
              aria-pressed={active}
              disabled={cell.total === 0}
              onClick={() =>
                onSelectHour(date, hour)
              }
              className={[

                "flex h-8 min-w-0 items-center justify-center rounded-[5px] border text-[12px] font-bold tabular-nums transition",

                getCellColor(cell),

                active
                  ? "ring-2 ring-[#174b88] ring-offset-1"
                  : "",

                cell.total > 0
                  ? "cursor-pointer"
                  : "cursor-default",

              ].join(" ")}
            >

              {cell.total > 0
                ? cell.total
                : ""}

            </button>

          );

        }),

      ])}

    </div>

  </div>

)}

      {/* LEGEND */}

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
        {[
          {
            ar: "لا أحداث",
            en: "No events",
            color: "bg-slate-200",
          },
          {
            ar: "أهمية منخفضة",
            en: "Low impact",
            color: "bg-amber-300",
          },
          {
            ar: "أهمية متوسطة",
            en: "Medium impact",
            color: "bg-orange-400",
          },
          {
            ar: "أهمية مرتفعة",
            en: "High impact",
            color: "bg-rose-500",
          },
        ].map((item) => (
          <div
            key={item.en}
            className="flex items-center gap-1.5"
          >
            <span
              className={`h-3 w-3 rounded-sm ${item.color}`}
            />

            <span>
              {ar ? item.ar : item.en}
            </span>
          </div>
        ))}
      </div>

      {/* EXPLANATION */}

      <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
        {ar
          ? "يمثل الرقم داخل كل مربع عدد الأحداث الاقتصادية المجدولة خلال الساعة، بينما يعبر اللون عن أعلى مستوى أهمية بينها. اضغط على أي مربع يحتوي على أحداث لعرضها في جدول الأخبار."
          : "Each cell displays the number of scheduled economic events during that hour. Its color represents the highest impact level. Select an occupied cell to view its events in the calendar."}
      </p>
    </section>
  );
}