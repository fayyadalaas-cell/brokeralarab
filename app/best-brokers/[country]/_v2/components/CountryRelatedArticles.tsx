import Link from "next/link";
import { BookOpen } from "lucide-react";

import EditorialArticleCard from "./CountryRelatedArticleCard";

import {
  EDITORIAL_CATEGORIES,
  getEditorialCategoryHref,
  type EditorialLanguage,
} from "@/lib/editorial";

import {
  getCountryRelatedArticles,
} from "../lib/getCountryRelatedArticles";

type CountryRelatedArticlesProps = {
  countryCode: string | null;
  countryName: string;
  language?: EditorialLanguage;
  fallbackSlugs?: string[];
};

export default async function CountryRelatedArticles({
  countryCode,
  countryName,
  language = "ar",
  fallbackSlugs = [],
}: CountryRelatedArticlesProps) {

  const articles = await getCountryRelatedArticles({
    countryCode,
    language,
    fallbackSlugs,
    limit: 3,
  });

  if (!articles.length) return null;

  const isArabic = language === "ar";

  const allLocal = Boolean(countryCode) &&
    articles.every(
      (article) =>
        article.country_code?.toUpperCase() ===
        countryCode?.toUpperCase()
    );

  const title = allLocal
    ? isArabic
      ? `أدلة التداول في ${countryName}`
      : `Trading Guides in ${countryName}`
    : isArabic
      ? "أدلة تداول ذات صلة"
      : "Related Trading Guides";

  return (
    <section
      id="related-articles"
      className="scroll-mt-24 border-t border-slate-200 pt-7 sm:pt-9"
    >

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-center gap-3">

          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf3ff] text-[#176ac8]">
            <BookOpen size={20} aria-hidden="true" />
          </span>

          <h2 className="text-[22px] font-black leading-relaxed text-[#101d35] sm:text-[28px]">
            {title}
          </h2>

        </div>

        <Link
          href={getEditorialCategoryHref(
            EDITORIAL_CATEGORIES.COUNTRY_GUIDES,
            language
          )}
          className="text-xs font-bold text-[#176ac8] hover:underline sm:text-sm"
        >
          {isArabic
            ? "جميع أدلة التداول"
            : "All Trading Guides"}
        </Link>

      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {articles.map((article) => (
          <EditorialArticleCard
            key={article.id}
            article={article}
            language={language}
          />
        ))}

      </div>

    </section>
  );
}
