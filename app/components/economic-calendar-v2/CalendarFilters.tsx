"use client";

import { useMemo, useState } from "react";

import type {
  CalendarApiResponse,
  CalendarFiltersState,
} from "./calendar-types";

/* =========================================================
   BROKER ALARAB — ADVANCED CALENDAR FILTERS
========================================================= */

type Props = {
  language: "ar" | "en";
  events: CalendarApiResponse["events"];
  filters: CalendarFiltersState;
  onChange: (
    filters: Partial<CalendarFiltersState>
  ) => void;
  onReset: () => void;
};

const SELECT_CLASS =
  "h-10 w-full min-w-0 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-[13px] font-semibold text-[#102747] outline-none transition hover:border-blue-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

const LABEL_CLASS =
  "mb-1 block text-[12px] font-semibold text-slate-600";

export default function CalendarFilters({
  language,
  events,
  filters,
  onChange,
  onReset,
}: Props) {
  const ar = language === "ar";

const [mobileFiltersOpen, setMobileFiltersOpen] =
  useState(false);

  /* =======================================================
     AVAILABLE COUNTRIES
  ======================================================= */

  const countries = useMemo(() => {
    return Array.from(
      new Set(
        events
          .map((event) => event.country_code)
          .filter(Boolean)
      )
    ).sort();
  }, [events]);

  /* =======================================================
     AVAILABLE CURRENCIES
  ======================================================= */

  const currencies = useMemo(() => {
    return Array.from(
      new Set(
        events
          .map((event) => event.currency)
          .filter(Boolean)
      )
    ).sort();
  }, [events]);

  /* =======================================================
     AVAILABLE MARKET SYMBOLS
  ======================================================= */

  const assets = useMemo(() => {
    return Array.from(
      new Set(
        events.flatMap(
          (event) => event.market_symbols ?? []
        )
      )
    ).sort();
  }, [events]);

  /* =======================================================
     ACTIVE FILTERS
  ======================================================= */

  const activeFiltersCount = [
    filters.country !== "all",
    filters.currency !== "all",
    filters.importance !== "all",
    filters.asset !== "all",
    filters.search.trim() !== "",
  ].filter(Boolean).length;

  /* =======================================================
     COUNTRY NAME
  ======================================================= */

  function getCountryName(code: string) {
    try {
      const names = new Intl.DisplayNames(
        [ar ? "ar" : "en"],
        { type: "region" }
      );

      return names.of(code) || code;
    } catch {
      return code;
    }
  }

  /* =======================================================
     MAIN INTERFACE
  ======================================================= */

  return (
    <div
      dir={ar ? "rtl" : "ltr"}
      className="w-full min-w-0 rounded-xl border border-slate-200 bg-[#f8fafc] p-3 sm:p-4"
    >
      {/* MOBILE FILTER HEADER */}

<div className="flex items-center justify-between gap-2 sm:hidden">

  <button
    type="button"
    aria-expanded={mobileFiltersOpen}
    onClick={() =>
      setMobileFiltersOpen(previous => !previous)
    }
    className="flex min-w-0 flex-1 items-center gap-2 py-1 text-start"
  >

    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-4 w-4 shrink-0 text-[#174b88]"
      aria-hidden="true"
    >
      <path d="M4 7h16M7 12h10M10 17h4" />
      <circle cx="8" cy="7" r="2" fill="white" />
      <circle cx="15" cy="12" r="2" fill="white" />
    </svg>

    <span className="text-[12px] font-black leading-5 text-[#102747]">
      {ar
        ? "تصفية الأحداث"
        : "Event filters"}
    </span>

    {activeFiltersCount > 0 && (

      <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-[#174b88]">
        {activeFiltersCount}
      </span>

    )}

    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
        mobileFiltersOpen ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>

  </button>

  <button
    type="button"
    onClick={onReset}
    className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[10px] font-bold text-[#174b88]"
  >

    {ar ? "إعادة الضبط" : "Reset"}

  </button>

</div>

{/* DESKTOP HEADER */}

<div className="mb-3 hidden flex-wrap items-center justify-between gap-2 sm:flex">

  <div className="flex items-center gap-2">

    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5 text-[#174b88]"
      aria-hidden="true"
    >
      <path d="M4 7h16M7 12h10M10 17h4" />
      <circle cx="8" cy="7" r="2" fill="white" />
      <circle cx="15" cy="12" r="2" fill="white" />
    </svg>

    <h3 className="text-[14px] font-black text-[#102747]">

      {ar
        ? "تصفية الأحداث الاقتصادية"
        : "Filter Economic Events"}

    </h3>

    {activeFiltersCount > 0 && (

      <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-[#174b88]">
        {activeFiltersCount}
      </span>

    )}

  </div>

  <button
    type="button"
    onClick={onReset}
    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-bold text-[#174b88] transition hover:border-blue-200 hover:bg-blue-50"
  >

    {ar
      ? "إعادة ضبط الفلاتر"
      : "Reset filters"}

  </button>

</div>

{/* FILTER GRID */}

<div
  className={`grid-cols-2 gap-2 md:grid-cols-4 lg:gap-3 ${
    mobileFiltersOpen
      ? "mt-3 grid sm:mt-0"
      : "hidden sm:grid"
  }`}
>
        {/* COUNTRY */}

        <label className="min-w-0">
          <span className={LABEL_CLASS}>
            {ar ? "الدولة" : "Country"}
          </span>

          <select
            value={filters.country}
            onChange={(event) =>
              onChange({
                country: event.target.value,
              })
            }
            className={SELECT_CLASS}
          >
            <option value="all">
              {ar ? "جميع الدول" : "All countries"}
            </option>

            {filters.country !== "all" &&
              !countries.includes(filters.country) && (
                <option value={filters.country}>
                  {getCountryName(filters.country)}
                </option>
              )}

            {countries.map((country) => (
              <option
                key={country}
                value={country}
              >
                {getCountryName(country)}
              </option>
            ))}
          </select>
        </label>

        {/* CURRENCY */}

        <label className="min-w-0">
          <span className={LABEL_CLASS}>
            {ar ? "العملة" : "Currency"}
          </span>

          <select
            value={filters.currency}
            onChange={(event) =>
              onChange({
                currency: event.target.value,
              })
            }
            className={SELECT_CLASS}
          >
            <option value="all">
              {ar
                ? "جميع العملات"
                : "All currencies"}
            </option>

            {filters.currency !== "all" &&
              !currencies.includes(filters.currency) && (
                <option value={filters.currency}>
                  {filters.currency}
                </option>
              )}

            {currencies.map((currency) => (
              <option
                key={currency}
                value={currency}
              >
                {currency}
              </option>
            ))}
          </select>
        </label>

        {/* IMPORTANCE */}

        <label className="min-w-0">
          <span className={LABEL_CLASS}>
            {ar ? "الأهمية" : "Importance"}
          </span>

          <select
            value={filters.importance}
            onChange={(event) =>
              onChange({
                importance:
                  event.target
                    .value as CalendarFiltersState["importance"],
              })
            }
            className={SELECT_CLASS}
          >
            <option value="all">
              {ar
                ? "جميع المستويات"
                : "All impact levels"}
            </option>

            <option value="3">
              🔴 {ar ? "أهمية مرتفعة" : "High impact"}
            </option>

            <option value="2">
              🟠 {ar ? "أهمية متوسطة" : "Medium impact"}
            </option>

            <option value="1">
              🟡 {ar ? "أهمية منخفضة" : "Low impact"}
            </option>
          </select>
        </label>

        {/* MARKET ASSET */}

        <label className="min-w-0">
          <span className={LABEL_CLASS}>
            {ar ? "الأصل المالي" : "Market asset"}
          </span>

          <select
            value={filters.asset}
            onChange={(event) =>
              onChange({
                asset:
                  event.target
                    .value as CalendarFiltersState["asset"],
              })
            }
            className={SELECT_CLASS}
          >
            <option value="all">
              {ar ? "جميع الأصول" : "All assets"}
            </option>

            {filters.asset !== "all" &&
              !assets.includes(filters.asset) && (
                <option value={filters.asset}>
                  {filters.asset}
                </option>
              )}

            {assets.map((asset) => (
              <option
                key={asset}
                value={asset}
              >
                {asset}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* SEARCH */}

      <div className="mt-3 flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 transition hover:border-blue-300 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5 shrink-0 text-slate-400"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>

        <input
          type="search"
          value={filters.search}
          onChange={(event) =>
            onChange({
              search: event.target.value,
            })
          }
          aria-label={
            ar
              ? "البحث عن حدث اقتصادي"
              : "Search economic events"
          }
          placeholder={
            ar
              ? "ابحث عن خبر أو مؤشر اقتصادي..."
              : "Search for an economic event or indicator..."
          }
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#102747] outline-none placeholder:text-slate-400"
        />

        {filters.search && (
          <button
            type="button"
            onClick={() =>
              onChange({ search: "" })
            }
            aria-label={
              ar ? "مسح البحث" : "Clear search"
            }
            className="rounded-md px-2 py-1 text-slate-500 hover:bg-slate-100"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}