import CountryHeroDescription from "./CountryHeroDescription";
import Link from "next/link";
import Image from "next/image";
import type { CountryPage } from "../lib/types";

export type CountryHeroProps = {
  page: CountryPage;
  title: string;
  description: string;
  mobileDescription?: string;
  language?: "ar" | "en";
  updatedAt?: string;
  heroImage?: string;
  heroImageAlt?: string;
  heroImageCaption?: string;
  author?: string;
};

export default function CountryHero({
  page,
  title,
  description,
  mobileDescription,
  language = "ar",
  updatedAt,
  heroImage,
  heroImageAlt,
  heroImageCaption,
  author,
}: CountryHeroProps) {
  const isArabic = language === "ar";
  const prefix = isArabic ? "" : "/en";

  const countryName = isArabic
    ? page.country_name_ar
    : page.country_name_en;

  const date = updatedAt ? new Date(updatedAt) : null;

  const formattedDate =
    date && !Number.isNaN(date.getTime())
      ? new Intl.DateTimeFormat(
          isArabic ? "ar-SA" : "en-GB",
          {
            calendar: "gregory",
            numberingSystem: "latn",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          }
        ).format(date)
      : null;

  return (
    <header className="border-b border-slate-200 bg-gradient-to-b from-white to-[#f3f7fc]">
      <div className="mx-auto w-full max-w-[1520px] px-4 pb-7 pt-4 sm:px-6 sm:pb-9 lg:px-8">
        <nav
          aria-label={isArabic ? "مسار التنقل" : "Breadcrumb"}
          className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500"
        >
          <Link
            href={prefix || "/"}
            className="hover:text-[#176ac8]"
          >
            {isArabic ? "الرئيسية" : "Home"}
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href={`${prefix}/best-brokers`}
            className="hover:text-[#176ac8]"
          >
            {isArabic ? "أفضل شركات التداول" : "Best Brokers"}
          </Link>

          <span aria-hidden="true">/</span>

          <span aria-current="page" className="text-slate-800">
            {countryName}
          </span>
        </nav>

        <div className="mt-5 sm:mt-7 max-sm:mt-3">
          <h1 className="w-full text-[30px] max-sm:text-[25px] font-black leading-[1.35] tracking-tight text-[#101d35] sm:text-[42px] lg:text-[48px]">
            {title}
          </h1>

          <CountryHeroDescription
      description={description}
      mobileDescription={mobileDescription}
      className="mt-4 w-full text-[15px] leading-[2] text-slate-600 sm:text-[17px] lg:text-[18px]"
      isArabic={isArabic}
    />

          {author && (
            <div className="mt-4 text-[13px] font-bold max-sm:mt-2 max-sm:text-[11px] text-[#102a4a]">
              {author}
            </div>
          )}

          {formattedDate && updatedAt && (
            <div className="mt-4 text-xs font-medium max-sm:mt-1 max-sm:text-[10px] text-slate-500">
              {isArabic ? "آخر مراجعة: " : "Last reviewed: "}
              <time dateTime={updatedAt}>{formattedDate}</time>
            </div>
          )}
        </div>
        {heroImage ? (
          <figure className="mt-6 sm:mt-8">
            <div className="relative aspect-[3/1] w-full overflow-hidden rounded-[20px] border border-slate-200">
              <Image
                src={heroImage}
                alt={heroImageAlt || title}
                fill
                priority
                quality={85}
                sizes="(max-width: 640px) 100vw, 95vw"
                className="object-cover object-center"
              />
            </div>
            {heroImageCaption && (
              <figcaption className="mt-2 text-center text-xs leading-6 text-slate-500">
                {heroImageCaption}
              </figcaption>
            )}
          </figure>
        ) : process.env.NODE_ENV === "development" ? (
          <div
            data-hero-placeholder
            className="mt-6 flex aspect-[3/1] items-center justify-center rounded-[20px] border-2 border-dashed border-slate-300 bg-slate-100 text-sm font-medium text-slate-500"
          >
            Country Hero Image - 1800 x 600
          </div>
        ) : null}
      </div>
    </header>
  );
}
