"use client";

import { tr, type CountryLanguage } from "../lib/localization";


import type { ReactNode } from "react";

import { useState } from "react";

import {
  ChevronDown,
  ChevronUp,
} from "lucide-react";

/* =========================================================
   COUNTRY PAGES V2 — ACCOUNT CATEGORY TABS
========================================================= */

type ComparisonTab = {
  type: string;
  label: string;
  accountCount: number;
  cards: {
    href: string;
    content: ReactNode;
  }[];
};

type AccountComparisonTabsProps = {
  language?: CountryLanguage;
  groups: ComparisonTab[];
};

export default function AccountComparisonTabs({
  language = "ar",
  groups,
}: AccountComparisonTabsProps) {

  const defaultType =
    groups.find((group) => group.type === "standard")?.type ||
    groups[0]?.type ||
    "";

  const [selectedType, setSelectedType] =
    useState(defaultType);

  const [expanded, setExpanded] =
    useState(false);

  if (!groups.length) return null;

  const activeGroup =
    groups.find((group) => group.type === selectedType) ||
    groups[0];

  function selectGroup(type: string) {

    setSelectedType(type);
    setExpanded(false);

  }

  return (

    <div>

      {/* ACCOUNT CATEGORY SELECTOR */}

      <div className="border-b border-[#dce5ef] bg-[#f7f9fc] px-4 py-4 sm:px-6">

        <div className="flex flex-wrap items-center gap-2 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:pb-1 max-sm:[scrollbar-width:none]">

          {groups.map((group) => {

            const active =
              activeGroup.type === group.type;

            return (

              <button
                key={group.type}
                type="button"
                aria-pressed={active}
                onClick={() => selectGroup(group.type)}
                className={`rounded-[10px] border px-4 py-2.5 text-[13px] max-sm:shrink-0 max-sm:whitespace-nowrap max-sm:px-2.5 max-sm:py-2 max-sm:text-[11px] font-extrabold leading-6 transition-colors sm:px-5 sm:text-[14px] ${
                  active
                    ? "border-[#194b92] bg-[#194b92] text-white shadow-sm"
                    : "border-[#dce5ef] bg-white text-[#36516e] hover:border-[#9bc2ed] hover:bg-[#edf5ff] hover:text-[#176ac8]"
                }`}
              >

                {group.label}

              </button>

            );

          })}

        </div>

      </div>

      {/* COMPARISON INFORMATION */}

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-2 pt-5 sm:px-6">

        <h3 className="text-[16px] font-black text-[#102747] sm:text-[19px]">

          {language === "en" ? `Compare ${activeGroup.label}` : `مقارنة ${activeGroup.label}`}

        </h3>

        <span className="rounded-lg bg-[#eaf3ff] px-3 py-1.5 text-[11px] font-bold text-[#194b92] sm:text-[12px]">

          {language === "en" ? `${activeGroup.cards.length} comparisons available` : `${activeGroup.cards.length} مقارنات متاحة`}

        </span>

      </div>

      {/* ACTIVE COMPARISONS */}

      <div className="p-3 sm:p-5">

        {groups.map((group) => (

          <div
            key={group.type}
            hidden={group.type !== activeGroup.type}
          >

            <div className={
    "grid grid-cols-1 gap-3 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:px-0.5 max-sm:pb-2 max-sm:scroll-px-0.5 max-sm:[scrollbar-width:thin] " +
    (
      group.cards.length === 1
        ? "mx-auto w-full max-w-[620px]"
        : group.cards.length === 2
          ? "md:grid-cols-2"
          : group.cards.length === 3
            ? "md:grid-cols-2 lg:grid-cols-3"
            : "md:grid-cols-2 xl:grid-cols-4"
    )
  }>

              {group.cards.map((card, index) => (

                <div
                  key={card.href}
                  className={
                    expanded
                      ? "min-w-0 max-sm:w-[92%] max-sm:shrink-0 max-sm:snap-start max-sm:snap-always"
                      : index < 3
                        ? "min-w-0 max-sm:w-[92%] max-sm:shrink-0 max-sm:snap-start max-sm:snap-always"
                        : index === 3
                          ? "hidden min-w-0 md:block"
                          : "hidden"
                  }
                >

                  {card.content}

                </div>

              ))}

            </div>

          </div>

        ))}

        {activeGroup.cards.length > 1 && (
      <p className="mt-1 text-center text-[10px] font-medium text-slate-500 sm:hidden">
        {tr(language, "اسحب لاستعراض المقارنات", "Swipe to browse comparisons")}
      </p>
    )}

    {/* SHOW MORE */}

        {activeGroup.cards.length > 3 && (

          <div
            className={`mt-5 max-sm:mt-2 ${
              activeGroup.cards.length === 4 &&
              !expanded
                ? "md:hidden"
                : ""
            }`}
          >

            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
              className="mx-auto flex min-h-[44px] max-sm:min-h-[34px] max-sm:border-0 max-sm:bg-transparent max-sm:text-[12px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#dce5ef] bg-[#f4f8fd] px-5 text-[13px] font-extrabold text-[#176ac8] transition hover:border-blue-300 hover:bg-[#eaf3ff] sm:w-auto sm:min-w-[260px]"
            >

              {expanded ? (

                <>

                  {tr(language, "عرض مقارنات أقل", "Show fewer comparisons")}

                  <ChevronUp size={16} />

                </>

              ) : (

                <>

                  {tr(language, "عرض المزيد من المقارنات", "Show more comparisons")}

                  <ChevronDown size={16} />

                </>

              )}

            </button>

          </div>

        )}

      </div>

    </div>

  );

}
