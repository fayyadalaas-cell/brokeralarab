import type { ReactNode } from "react";

import { Note } from "@/app/components/editorial/ArticleComponents";

import CountryFAQ, {
  type CountryFaqItem,
} from "./components/CountryFAQ";

import CountrySources, {
  type CountrySource,
} from "./components/CountrySources";

import CountryHero, {
  type CountryHeroProps,
} from "./components/CountryHero";

import CountrySidebar, {
  type CountryContentItem,
} from "./components/CountrySidebar";

/* =========================================================
   BROKER ALARAB
   COUNTRY PAGES V2 — SHARED EDITORIAL LAYOUT
========================================================= */

type CountryLayoutProps = {
  hero: CountryHeroProps;
  contents: CountryContentItem[];
  overview?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  beforeFaq?: ReactNode;
  structuredData?: ReactNode;
  faqs?: CountryFaqItem[];
  sources?: CountrySource[];
  riskWarning?: string;
};

/* =========================================================
   MAIN LAYOUT
========================================================= */

export default function CountryLayout({
  hero,
  contents,
  overview,
  children,
  footer,
  beforeFaq,
  structuredData,
  faqs = [],
  sources = [],
  riskWarning,
}: CountryLayoutProps) {

  const language = hero.language || "ar";
  const isArabic = language === "ar";

  return (

    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className="min-h-screen overflow-x-clip bg-[#f4f7fb] text-slate-950"
    >

      {structuredData}

      {/* PAGE HEADER */}

      <CountryHero {...hero} />

      <div className="mx-auto w-full max-w-[1520px] px-3 pb-14 pt-5 sm:px-6 sm:pt-8 lg:px-8">

        {/* BROKERS AND ACCOUNT COMPARISONS */}

        {overview && (
          <div className="mb-7 space-y-6 sm:mb-9 sm:space-y-7">

            {overview}

          </div>
        )}

        {/* EDITORIAL CONTENT */}

        <div
          className={
            contents.length
              ? "grid grid-cols-1 items-start gap-5 xl:grid-cols-[250px_minmax(0,1fr)] xl:gap-6"
              : "grid grid-cols-1 gap-6"
          }
        >

          {/* TABLE OF CONTENTS */}

          {contents.length > 0 && (

            <div className="min-w-0 xl:sticky xl:top-24 xl:self-start">

              <CountrySidebar
                contents={contents}
                language={language}
              />

            </div>

          )}

          {/* MAIN COUNTRY GUIDE */}

          <article className="min-w-0 w-full rounded-[20px] border border-[#dde5ef] bg-white px-4 py-5 shadow-[0_4px_20px_rgba(15,23,42,0.025)] sm:px-6 sm:py-7 lg:px-7 lg:py-8">

            {children}

            {/* FAQ */}

            {beforeFaq}

            <CountryFAQ questions={faqs} language={language} />

            {/* OFFICIAL SOURCES */}

            <CountrySources sources={language === "en" ? sources : sources.slice(0, 2)} language={language} />

            {/* RISK DISCLAIMER */}



          </article>

        </div>

        {/* RELATED ARTICLES */}

        {footer && (
      <div className="mt-9 sm:mt-12 max-sm:[&_h2]:text-[18px]">
        {footer}
      </div>
    )}

    {riskWarning && (
      <div className="mt-6 sm:mt-9">

        <Note
          title={isArabic ? "تحذير المخاطر" : "Risk Warning"}
          tone="amber"
        >
          {riskWarning}
        </Note>

      </div>
    )}

      </div>

    </main>

  );
}
