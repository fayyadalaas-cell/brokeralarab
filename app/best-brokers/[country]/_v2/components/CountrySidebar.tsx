"use client";

import { useRef } from "react";

import {
  List,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

/* =========================================================
   COUNTRY PAGES V2 — TABLE OF CONTENTS
========================================================= */

export type CountryContentItem = {
  id: string;
  label: string;
};

type CountrySidebarProps = {
  contents: CountryContentItem[];
  language?: "ar" | "en";
};

export default function CountrySidebar({
  contents,
  language = "ar",
}: CountrySidebarProps) {

  const mobileMenu =
    useRef<HTMLDetailsElement>(null);

  if (!contents.length) return null;

  const isArabic = language === "ar";

  const Arrow = isArabic
    ? ChevronLeft
    : ChevronRight;

  const title = isArabic
    ? "محتويات الدليل"
    : "Table of contents";

  const countLabel = isArabic
    ? `${contents.length} موضوعاً`
    : `${contents.length} topics`;

  return (

    <aside className="w-full min-w-0">

      {/* MOBILE CONTENTS MENU */}

      <details
        ref={mobileMenu}
        className="group overflow-hidden rounded-[13px] border border-[#dce5ef] bg-white shadow-sm sm:hidden"
      >

        <summary className="flex min-h-[54px] cursor-pointer list-none items-center gap-2.5 px-3 py-3 [&::-webkit-details-marker]:hidden">

          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf3ff] text-[#176ac8]">

            <List
              size={18}
              aria-hidden="true"
            />

          </div>

          <span className="flex-1 text-[14px] font-black text-[#102747]">

            {title}

          </span>

          <span className="text-[11px] font-medium text-slate-500">

            {countLabel}

          </span>

          <ChevronDown
            size={17}
            className="shrink-0 text-[#176ac8] transition-transform group-open:rotate-180"
            aria-hidden="true"
          />

        </summary>

        <nav
          aria-label={title}
          className="max-h-[45vh] overflow-y-auto border-t border-[#dce5ef] p-2"
        >

          <ul className="space-y-0.5">

            {contents.map((item) => (

              <li key={item.id}>

                <a
                  href={`#${item.id}`}
                  onClick={() => {
                    if (mobileMenu.current) {
                      mobileMenu.current.open = false;
                    }
                  }}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-[13px] font-semibold leading-6 text-slate-600 hover:bg-[#edf5ff] hover:text-[#176ac8]"
                >

                  <Arrow
                    size={13}
                    className="shrink-0 text-[#176ac8]"
                    aria-hidden="true"
                  />

                  {item.label}

                </a>

              </li>

            ))}

          </ul>

        </nav>

      </details>

      {/* ORIGINAL DESKTOP SIDEBAR */}

      <nav
        aria-label={title}
        className="hidden overflow-hidden rounded-[18px] border border-[#dce5ef] bg-white shadow-[0_4px_15px_rgba(15,23,42,0.04)] sm:block"
      >

        <div className="border-b border-[#dce8f5] bg-[#eef5fd] px-4 py-4">

          <div className="flex items-center gap-2.5">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">

              <List
                size={19}
                strokeWidth={2}
                aria-hidden="true"
              />

            </div>

            <div>

              <p className="text-[14px] font-black text-[#102747]">

                {title}

              </p>

              <p className="mt-0.5 text-[11px] font-medium text-slate-500">

                {countLabel}

              </p>

            </div>

          </div>

        </div>

        <ul className="flex gap-1.5 overflow-x-auto p-2 xl:max-h-[calc(100vh-230px)] xl:flex-col xl:overflow-x-hidden xl:overflow-y-auto xl:[scrollbar-width:thin]">

          {contents.map((item) => (

            <li
              key={item.id}
              className="shrink-0"
            >

              <a
                href={`#${item.id}`}
                className="group flex items-center gap-2 rounded-lg px-3 py-2.5 text-[13px] font-semibold leading-6 text-slate-600 transition-colors hover:bg-[#eaf3ff] hover:text-[#176ac8]"
              >

                <Arrow
                  size={13}
                  strokeWidth={2}
                  className="shrink-0 text-[#8ca8c6] transition-colors group-hover:text-[#176ac8]"
                  aria-hidden="true"
                />

                <span className="whitespace-nowrap xl:whitespace-normal">

                  {item.label}

                </span>

              </a>

            </li>

          ))}

        </ul>

      </nav>

    </aside>

  );

}
