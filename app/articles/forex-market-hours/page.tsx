import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Strong,
  ArticleList,
  Note,
  FAQItem,
} from "@/app/components/editorial/ArticleComponents";

import {
  createArticleMetadata,
  ArticleStructuredData,
  type ArticleSEOConfig,
} from "@/app/components/editorial/ArticleSEO";

/* =========================================================
   BROKER ALARAB
   ARABIC ARTICLE — FOREX MARKET HOURS
========================================================= */

const SLUG = "forex-market-hours";

const HERO_IMAGE = "/articles/forex-market-hours.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const ARTICLE = {
  title: "متى يفتح ويغلق سوق الفوركس؟ دليل ساعات التداول العالمية",

  seoTitle: "متى يفتح ويغلق سوق الفوركس؟ ساعات التداول العالمية",

  shortTitle: "متى يفتح ويغلق سوق الفوركس؟",

  description:
    "تعرف على مواعيد فتح وإغلاق سوق الفوركس بتوقيت الدول العربية، وساعات جلسات سيدني وطوكيو ولندن ونيويورك وفترات التداخل وتأثير التوقيت الصيفي.",

  heroDescription:
    "دليل شامل لساعات تداول العملات الأجنبية، ومواعيد الافتتاح والإغلاق الأسبوعي في الدول العربية، وجلسات التداول العالمية وفترات تداخلها، وتأثير السيولة والأخبار الاقتصادية والتوقيت الصيفي على ظروف التداول.",

  category: CATEGORY,

  subcategory: CATEGORY,

  author: "فريق بروكر العرب",

  published: "2026-11-28",

  modified: "2026-11-28",

  heroAlt:
    "ساعات تداول الفوركس العالمية ومواعيد فتح وإغلاق السوق وجلسات التداول في سيدني وطوكيو ولندن ونيويورك",

  heroCaption:
    "دليل بروكر العرب لساعات تداول الفوركس والمراكز المالية العالمية وتأثير اختلاف المناطق الزمنية على مواعيد التداول.",
};

/* =========================================================
   SEO METADATA
========================================================= */

const ARTICLE_KEYWORDS = [
  "متى يفتح سوق الفوركس",
  "متى يغلق سوق الفوركس",
  "ساعات تداول الفوركس",
  "مواعيد فتح سوق الفوركس",
  "مواعيد إغلاق سوق الفوركس",
  "ساعات تداول العملات",
  "مواعيد جلسات الفوركس",
  "جلسات التداول العالمية",
  "مواعيد الفوركس بتوقيت السعودية",
  "مواعيد الفوركس بتوقيت الكويت",
  "مواعيد الفوركس بتوقيت الإمارات",
  "مواعيد الفوركس بتوقيت مصر",
  "جلسة لندن للفوركس",
  "جلسة نيويورك للفوركس",
  "جلسة طوكيو",
  "جلسة سيدني",
  "تداخل جلسات الفوركس",
  "أفضل أوقات تداول الفوركس",
  "هل سوق الفوركس مفتوح الآن",
  "Forex Market Hours",
  "Forex Trading Sessions",
];

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "ar",
  slug: SLUG,

  title: ARTICLE.title,
  seoTitle: ARTICLE.seoTitle,
  description: ARTICLE.description,

  category: ARTICLE.subcategory,
  categoryName: CATEGORY,
  categoryHref: CATEGORY_HREF,

  author: ARTICLE.author,

  published: ARTICLE.published,
  modified: ARTICLE.modified,

  image: HERO_IMAGE,
  imageAlt: ARTICLE.heroAlt,
  imageWidth: 1774,
  imageHeight: 887,

  hasTranslation: true,
  indexable: true,

  tags: ARTICLE_KEYWORDS,
  keywords: ARTICLE_KEYWORDS,

  about: [
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Forex Market Hours",
    },
    {
      "@type": "Thing",
      name: "Forex Trading Sessions",
    },
    {
      "@type": "Thing",
      name: "Market Liquidity",
    },
    {
      "@type": "Thing",
      name: "Daylight Saving Time",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "summary", label: "ساعات الفوركس في سطور" },
  { id: "opening-closing", label: "متى يفتح ويغلق سوق الفوركس؟" },
  { id: "why-24-hours", label: "لماذا يعمل الفوركس 24 ساعة؟" },
  { id: "market-size", label: "حجم سوق الفوركس عالمياً" },
  { id: "trading-sessions", label: "جلسات الفوركس الأربع" },
  { id: "session-hours", label: "جدول ساعات جلسات الفوركس" },
  { id: "arab-countries", label: "مواعيد الفوركس في الدول العربية" },
  { id: "saudi-arabia", label: "جلسات الفوركس بتوقيت السعودية" },
  { id: "uae-kuwait", label: "جلسات الفوركس بتوقيت الإمارات والكويت" },
  { id: "daylight-saving", label: "التوقيت الصيفي والشتوي" },
  { id: "session-overlap", label: "تداخل جلسات التداول" },
  { id: "best-trading-hours", label: "أفضل أوقات تداول العملات" },
  { id: "low-liquidity", label: "الفترات ذات مخاطر التنفيذ المرتفعة" },
  { id: "economic-news", label: "تأثير الأخبار الاقتصادية" },
  { id: "different-markets", label: "ساعات الفوركس والذهب والأسهم" },
  { id: "weekend-risk", label: "الصفقات المفتوحة خلال عطلة الأسبوع" },
  { id: "holidays", label: "التداول خلال العطلات الرسمية" },
  { id: "market-hours-tool", label: "كيف تعرف حالة السوق الآن؟" },
  { id: "forex-brokers", label: "اختيار شركة تداول الفوركس" },
  { id: "conclusion", label: "خلاصة فريق بروكر العرب" },
  { id: "faq", label: "الأسئلة الشائعة" },
  { id: "sources", label: "المصادر والمنهجية" },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  marketHours: "/tools/market-hours",
  brokers: "/brokers",
  compare: "/compare",
  compareAccounts: "/compare-accounts",
  lowestSpread: "/lowest-spread-brokers",
  licenses: "/licenses#license-search",
  riskCalculator: "/tools/risk-calculator",
  marginCalculator: "/tools/margin-calculator",
  pipCalculator: "/tools/pip-calculator",
  strategies: "/strategies",

  goldHours: "/articles/best-time-to-trade-gold",
  goldBeginners: "/articles/gold-trading-for-beginners",
  goldInflation: "/articles/us-inflation-impact-on-gold",
  goldFed: "/articles/gold-reaction-fed-decisions",
  goldForecast: "/articles/gold-price-forecast-2027",
  scamBrokers: "/articles/how-to-detect-scam-brokers",

  saudiAccount:
    "/articles/open-forex-account-saudi-arabia",

  kuwaitAccount:
    "/articles/open-forex-account-kuwait",
};

/* =========================================================
   BROKER GROUPS
========================================================= */

const BROKER_GROUP_ONE = [
  "icmarkets",
  "pepperstone",
  "exness",
];

const BROKER_GROUP_TWO = [
  "capital-com",
  "oneroyal",
  "xs",
];

const BROKER_SLUGS = [
  ...BROKER_GROUP_ONE,
  ...BROKER_GROUP_TWO,
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("brokers")
    .select(
      "slug, name, name_en, logo, rating, real_account_url"
    )
    .in("slug", BROKER_SLUGS)
    .eq("publication_status", "published")
    .eq("is_full_review", true);

  if (error) {
    console.error(
      "Forex market hours article brokers:",
      error.message
    );

    return [];
  }

  return (data ?? []) as ArticleBroker[];
}

function selectBrokerGroup(
  brokers: ArticleBroker[],
  slugs: string[]
): ArticleBroker[] {
  return slugs
    .map((slug) =>
      brokers.find((broker) => broker.slug === slug)
    )
    .filter(
      (broker): broker is ArticleBroker =>
        broker !== undefined
    );
}

/* =========================================================
   SHARED INTERNAL ARTICLE LINK
========================================================= */

function InternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-bold text-[#176ac8] transition hover:text-[#124c93] hover:underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   COUNTRY FLAG
========================================================= */

function CountryFlag({
  code,
  className = "",
}: {
  code: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-[20px] w-[30px] shrink-0 overflow-hidden rounded-[4px] border border-slate-200 bg-white shadow-sm ${className}`}
    >
      <img
        src={`https://flagcdn.com/${code}.svg`}
        alt=""
        aria-hidden="true"
        width={30}
        height={20}
        loading="lazy"
        className="h-full w-full object-contain"
      />
    </span>
  );
}

function CountryName({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-2">
      <CountryFlag code={code} />
      <span>{name}</span>
    </span>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
   All headings and cells are centred.
   Two-column tables fit the mobile viewport.
========================================================= */

function DataTable({
  headers,
  rows,
  caption,
  compact = false,
}: {
  headers: string[];
  rows: ReactNode[][];
  caption?: string;
  compact?: boolean;
}) {
  const fitMobile =
    compact || headers.length === 2;

  return (
    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="w-full overflow-x-auto rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="rtl"
          className={`w-full border-collapse text-center text-[11px] sm:text-[13px] ${
            fitMobile
              ? "min-w-0 table-fixed"
              : "min-w-[580px]"
          }`}
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className={`px-2 py-3 text-center align-middle font-black leading-6 text-[#173c68] sm:px-4 sm:py-3.5 ${
                    fitMobile
                      ? "whitespace-normal break-words"
                      : "whitespace-nowrap"
                  }`}
                >

                  {header}

                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {rows.map((row, rowIndex) => (

              <tr
                key={rowIndex}
                className="border-b border-slate-100 transition-colors last:border-b-0 odd:bg-white even:bg-[#f5f8fb] hover:bg-blue-50/60"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-2 py-3 text-center align-middle leading-6 sm:px-4 sm:py-3.5 sm:leading-7 ${
                      cellIndex === 0
                        ? "font-bold text-[#102747]"
                        : "font-medium text-slate-600"
                    }`}
                  >

                    {cell}

                  </td>

                ))}

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {caption && (

        <figcaption className="mt-2 text-center text-[11px] leading-6 text-slate-500 sm:text-[12px]">

          {caption}

        </figcaption>

      )}

    </figure>
  );
}

/* =========================================================
   NUMERIC TIME VALUE
========================================================= */

function TimeValue({
  children,
  green = false,
}: {
  children: ReactNode;
  green?: boolean;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block whitespace-nowrap font-black tabular-nums ${
        green
          ? "text-emerald-700"
          : "text-[#174c96]"
      }`}
    >
      {children}
    </bdi>
  );
}

/* =========================================================
   MARKET HOURS TOOL CTA
========================================================= */

function MarketHoursCTA() {
  return (
    <aside className="!my-7 overflow-hidden rounded-[19px] border border-[#cedff5] bg-[linear-gradient(135deg,#edf4ff_0%,#f9fbff_100%)]">

      <div className="p-4 sm:p-6">

        <div className="flex items-start gap-3 sm:items-center sm:gap-4">

          <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#2058af] shadow-sm sm:h-[60px] sm:w-[60px]">

            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 6v6l4 2" />
            </svg>

          </span>

          <div className="min-w-0">

            <span className="text-[10px] font-black text-brand-600 sm:text-[11px]">

              أداة مجانية من بروكر العرب

            </span>

            <h3 className="mt-1 text-[19px] font-black leading-7 text-[#102747] sm:text-[24px]">

              هل سوق الفوركس مفتوح الآن؟

            </h3>

            <p className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

              تعرف على حالة سوق الفوركس وفق جدول
              التداول المعتاد، والجلسات النشطة،
              والوقت المتبقي حتى الافتتاح والإغلاق
              حسب توقيت بلدك.

            </p>

          </div>

        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">

          {[
            ["01", "توقيت دولتك"],
            ["02", "عداد تنازلي"],
            ["03", "جلسات التداول"],
          ].map(([number, title]) => (

            <div
              key={number}
              className="rounded-xl border border-blue-100 bg-white px-2 py-3 text-center"
            >

              <span
                dir="ltr"
                className="text-[16px] font-black text-brand-600"
              >

                {number}

              </span>

              <div className="mt-1 text-[10px] font-bold leading-5 text-[#102747] sm:text-[12px]">

                {title}

              </div>

            </div>

          ))}

        </div>

        <Link
          href={LINKS.marketHours}
          className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-brand-500 to-brand-600 px-3 text-center text-[12px] font-black text-white shadow-[0_8px_22px_rgba(37,99,235,0.16)] transition hover:opacity-90 sm:text-[14px]"
        >

          استخدم أداة ساعات الأسواق المالية

          <span aria-hidden="true">←</span>

        </Link>

      </div>

      <div className="border-t border-blue-100 bg-white/60 px-4 py-2.5 text-center text-[10px] leading-5 text-slate-500">

        تحويل تلقائي للمناطق الزمنية والتوقيت الصيفي.
        لا تشمل الحسابات العطلات والإغلاقات الاستثنائية.

      </div>

    </aside>
  );
}

/* =========================================================
   COMMERCIAL BROKER CARDS
========================================================= */

function BrokerShowcase({
  brokers,
  title,
}: {
  brokers: ArticleBroker[];
  title: string;
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3.5">

        <h3 className="text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">

          {title}

        </h3>

        <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-slate-500">

          شركات مختارة — روابط تجارية

        </span>

      </div>

      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-3">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            broker.real_account_url?.startsWith("https://") ||
            broker.real_account_url?.startsWith("http://")
              ? broker.real_account_url
              : null;

          return (

            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm"
            >

              <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-stretch">

                <Link
  href={`/brokers/${broker.slug}`}
  className="flex h-[64px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[100px] sm:w-full sm:flex-none"
>

  {broker.logo ? (

    <img
      src={broker.logo}
      alt={`شعار ${name}`}
      loading="lazy"
      className="!m-0 !h-[56px] !w-[150px] max-w-full object-contain sm:!h-[76px] sm:!w-[190px]"
    />

  ) : (

    <span
      dir="ltr"
      className="text-center text-[17px] font-black text-[#102747]"
    >
      {name}
    </span>

  )}

</Link>

                <div className="shrink-0 rounded-xl border border-blue-100 bg-[#edf4fc] px-3 py-2 text-center sm:w-full">

                  <div
                    dir="ltr"
                    className="text-[23px] font-black leading-none tabular-nums text-brand-600"
                  >

                    {broker.rating != null
                      ? Number(broker.rating).toFixed(2)
                      : "—"}

                  </div>

                  <div className="mt-1 text-[10px] font-bold text-slate-500">

                    <span className="text-amber-500">★</span>

                    {" "}من 5

                  </div>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-2 text-center text-[13px] font-black text-[#102747]"
              >

                {name}

              </div>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-3 sm:grid-cols-1 lg:grid-cols-2">

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex min-h-[38px] items-center justify-center rounded-[9px] border border-slate-200 bg-white px-2 text-center text-[11px] font-black text-[#102747] transition hover:bg-slate-50"
                >

                  اقرأ التقييم

                </Link>

                {accountUrl ? (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] bg-brand-600 px-2 text-center text-[11px] font-black text-white transition hover:bg-brand-700"
                  >

                    فتح حساب

                  </a>

                ) : (

                  <Link
                    href={`/brokers/${broker.slug}`}
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] bg-brand-600 px-2 text-center text-[11px] font-black text-white"
                  >

                    تفاصيل الشركة

                  </Link>

                )}

              </div>

            </div>

          );
        })}

      </div>

      <div className="border-t border-slate-200 px-4 py-2.5 text-[10px] leading-5 text-slate-500">

        قد يحصل بروكر العرب على مقابل من بعض روابط
        الإحالة. لا يعني ترتيب العرض أن الشركات توفر
        ساعات تنفيذ متطابقة. تحقق من التراخيص وتوفر
        الحسابات وشروط التداول في دولتك.

      </div>

    </aside>
  );
}

/* =========================================================
   BIS FOREIGN EXCHANGE TURNOVER
   Revised 2025 figure: approximately USD 9.5 trillion
========================================================= */

const turnoverData = [
  { year: "2016", value: 5.1 },
  { year: "2019", value: 6.6 },
  { year: "2022", value: 7.5 },
  { year: "2025", value: 9.5 },
];

function TurnoverChart() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-slate-200 bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 sm:p-5">

        <h3 className="text-[16px] font-black text-[#102747] sm:text-[20px]">

          تطور حجم التداول اليومي في سوق العملات

        </h3>

        <p className="mt-1 text-[11px] leading-6 text-slate-500">

          متوسط التداول اليومي العالمي — تريليون دولار أمريكي

        </p>

      </div>

      <div className="grid grid-cols-2 gap-3 p-4 sm:p-5">

        <div className="rounded-[13px] border border-blue-100 bg-[#edf4fc] p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">

            أبريل 2025

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[32px] font-black leading-none text-brand-600 sm:text-[42px]"
          >

            $9.5T

          </div>

          <div className="mt-2 text-[10px] font-bold text-slate-500">

            متوسط التداول اليومي

          </div>

        </div>

        <div className="rounded-[13px] border border-emerald-100 bg-emerald-50 p-3 text-center">

          <div className="text-[11px] font-bold text-emerald-700">

            النمو مقارنة بعام 2022

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[32px] font-black leading-none text-emerald-700 sm:text-[42px]"
          >

            +27%

          </div>

          <div className="mt-2 text-[10px] font-bold text-slate-500">

            وفق مراجعة BIS اللاحقة

          </div>

        </div>

      </div>

      <div className="space-y-4 px-4 pb-5 sm:px-6">

        {turnoverData.map((item) => (

          <div
            key={item.year}
            dir="ltr"
            className="grid grid-cols-[38px_minmax(0,1fr)_50px] items-center gap-2 sm:grid-cols-[55px_minmax(0,1fr)_65px]"
          >

            <span className="text-[12px] font-black text-[#102747]">

              {item.year}

            </span>

            <div className="h-[26px] overflow-hidden rounded-md bg-slate-100 sm:h-[33px]">

              <div
                className={`h-full rounded-md ${
                  item.year === "2025"
                    ? "bg-gradient-to-r from-brand-500 to-brand-600"
                    : "bg-[#96b6e1]"
                }`}
                style={{
                  width: `${(item.value / 9.5) * 100}%`,
                }}
              />

            </div>

            <span className="text-center text-[13px] font-black tabular-nums text-brand-600">

              {item.value.toFixed(1)}

            </span>

          </div>

        ))}

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        المصدر: بنك التسويات الدولية BIS، المسوح
        الدورية لسوق الصرف الأجنبي، ونتائج مراجعة
        بيانات أبريل 2025 المنشورة في ديسمبر 2025.
        الأرقام مقربة إلى منزلة عشرية واحدة.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   FOREX SESSION DIRECTORY
========================================================= */

const sessions = [
  {
    code: "au",
    name: "جلسة سيدني",
    english: "Sydney Session",
    region: "أوقيانوسيا",
    localHours: "08:00 – 17:00",
    winterUTC: "21:00 – 06:00",
    summerUTC: "22:00 – 07:00",
    color: "#0891b2",

    pairs: ["AUD/USD", "NZD/USD", "AUD/JPY"],

    description:
      "تمثل بداية النشاط اليومي في منطقة أوقيانوسيا، وتتأثر بالتطورات الاقتصادية في أستراليا ونيوزيلندا والأسواق الآسيوية. قد تكون السيولة محدودة في بعض ساعاتها مقارنة بتداخل أوروبا وأمريكا.",
  },

  {
    code: "jp",
    name: "جلسة طوكيو",
    english: "Tokyo Session",
    region: "آسيا",
    localHours: "09:00 – 18:00",
    winterUTC: "00:00 – 09:00",
    summerUTC: "00:00 – 09:00",
    color: "#d97706",

    pairs: ["USD/JPY", "AUD/JPY", "EUR/JPY"],

    description:
      "تعد من أبرز فترات النشاط في الأسواق الآسيوية. تتأثر ببيانات الاقتصاد الياباني وقرارات بنك اليابان، وقد تشهد أزواج الين نشاطاً ملحوظاً وفق الظروف الاقتصادية.",
  },

  {
    code: "gb",
    name: "جلسة لندن",
    english: "London Session",
    region: "أوروبا",
    localHours: "08:00 – 17:00",
    winterUTC: "08:00 – 17:00",
    summerUTC: "07:00 – 16:00",
    color: "#2563eb",

    pairs: ["EUR/USD", "GBP/USD", "EUR/GBP"],

    description:
      "تتميز بمشاركة واسعة من المؤسسات المالية الأوروبية والدولية، وقد ترتفع خلالها سيولة العملات الرئيسية، خصوصاً عند تداخلها مع جلسة نيويورك.",
  },

  {
    code: "us",
    name: "جلسة نيويورك",
    english: "New York Session",
    region: "أمريكا الشمالية",
    localHours: "08:00 – 17:00",
    winterUTC: "13:00 – 22:00",
    summerUTC: "12:00 – 21:00",
    color: "#6366f1",

    pairs: ["EUR/USD", "USD/CAD", "GBP/USD"],

    description:
      "تتأثر ببيانات الاقتصاد الأمريكي وقرارات الاحتياطي الفيدرالي وتحركات عوائد السندات والدولار، وقد تشهد تقلبات مرتفعة خلال الإعلانات الاقتصادية المهمة.",
  },
];

function SessionCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {sessions.map((session) => (

        <article
          key={session.code}
          className="relative flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-slate-200 bg-[#fbfdff] p-4"
        >

          <span
            className="absolute inset-x-0 top-0 h-[3px]"
            style={{
              backgroundColor: session.color,
            }}
          />

          <div className="flex items-center gap-3">

            <CountryFlag
              code={session.code}
              className="!h-[31px] !w-[46px]"
            />

            <div>

              <h3 className="text-[16px] font-black text-[#102747]">

                {session.name}

              </h3>

              <p
                dir="ltr"
                className="text-right text-[10px] font-bold text-slate-500"
              >

                {session.english}

              </p>

            </div>

          </div>

          <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-center">

            <div
              dir="ltr"
              className="text-[20px] font-black tabular-nums"
              style={{
                color: session.color,
              }}
            >

              {session.localHours}

            </div>

            <div className="mt-1 text-[10px] font-bold text-slate-500">

              بالتوقيت المحلي للمدينة

            </div>

          </div>

          <p className="mb-3 mt-3 flex-1 text-[12px] leading-7 text-slate-600">

            {session.description}

          </p>

          <div className="border-t border-slate-100 pt-3">

            <div className="mb-2 text-[10px] font-bold text-slate-500">

              أمثلة لأزواج العملات المرتبطة بالجلسة

            </div>

            <div
              dir="ltr"
              className="flex flex-wrap justify-center gap-1.5"
            >

              {session.pairs.map((pair) => (

                <span
                  key={pair}
                  className="rounded-md border border-blue-100 bg-[#edf4fc] px-2 py-1 text-[10px] font-black text-brand-600"
                >

                  {pair}

                </span>

              ))}

            </div>

          </div>

        </article>

      ))}

    </div>
  );
}

/* =========================================================
   FOREX SESSIONS TIMELINE
   Northern Hemisphere winter / normal weekday
========================================================= */

const timelineSessions = [
  {
    code: "au",
    name: "سيدني",
    color: "#0891b2",
    ranges: [[0, 6], [21, 24]],
    hours: "21:00 – 06:00",
  },
  {
    code: "jp",
    name: "طوكيو",
    color: "#d97706",
    ranges: [[0, 9]],
    hours: "00:00 – 09:00",
  },
  {
    code: "gb",
    name: "لندن",
    color: "#2563eb",
    ranges: [[8, 17]],
    hours: "08:00 – 17:00",
  },
  {
    code: "us",
    name: "نيويورك",
    color: "#6366f1",
    ranges: [[13, 22]],
    hours: "13:00 – 22:00",
  },
];

function ForexSessionTimeline() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-slate-200 bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4">

        <h3 className="text-[16px] font-black text-[#102747] sm:text-[20px]">

          الخريطة الزمنية لجلسات الفوركس

        </h3>

        <p className="mt-1 text-[11px] leading-6 text-slate-500">

          مثال ليوم تداول اعتيادي خلال الشتاء في
          نصف الكرة الشمالي — بتوقيت UTC.

        </p>

      </div>

      <div className="p-3 sm:p-5">

        <div
          dir="ltr"
          className="grid grid-cols-[65px_minmax(0,1fr)] gap-2 sm:grid-cols-[100px_minmax(0,1fr)]"
        >

          <div />

          <div className="flex justify-between text-[8px] font-bold tabular-nums text-slate-500 sm:text-[11px]">

            {["00", "04", "08", "12", "16", "20", "24"].map(
              (hour) => (

                <span key={hour}>{hour}:00</span>

              )
            )}

          </div>

        </div>

        <div className="mt-3 space-y-4">

          {timelineSessions.map((session) => (

            <div
              key={session.code}
              dir="ltr"
              className="grid grid-cols-[65px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[100px_minmax(0,1fr)]"
            >

              <div className="flex min-w-0 items-center gap-1.5">

                <CountryFlag
                  code={session.code}
                  className="!h-[15px] !w-[22px]"
                />

                <span className="text-[10px] font-black text-[#102747] sm:text-[12px]">

                  {session.name}

                </span>

              </div>

              <div className="relative h-[31px] overflow-hidden rounded-md border border-slate-200 bg-[#f1f5f9] sm:h-[40px]">

                <div className="absolute inset-0 grid grid-cols-6">

                  {Array.from({ length: 6 }).map(
                    (_, index) => (

                      <div
                        key={index}
                        className="border-r border-slate-200 last:border-r-0"
                      />

                    )
                  )}

                </div>

                <div
                  className="absolute inset-y-0 bg-emerald-200/70"
                  style={{
                    left: `${(13 / 24) * 100}%`,
                    width: `${(4 / 24) * 100}%`,
                  }}
                />

                {session.ranges.map(([start, end], index) => (

                  <div
                    key={index}
                    className="absolute top-1/2 h-[17px] -translate-y-1/2 rounded-md sm:h-[24px]"
                    style={{
                      left: `${(start / 24) * 100}%`,
                      width: `${((end - start) / 24) * 100}%`,
                      backgroundColor: session.color,
                    }}
                  />

                ))}

              </div>

              <div className="col-start-2 text-right text-[10px] font-bold tabular-nums text-slate-500">

                {session.hours} UTC

              </div>

            </div>

          ))}

        </div>

        <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3">

          <span className="h-3 w-5 shrink-0 rounded bg-emerald-200" />

          <div className="text-center text-[11px] font-black leading-6 text-emerald-700 sm:text-[13px]">

            تداخل لندن ونيويورك:

            {" "}

            <bdi dir="ltr">13:00 – 17:00 UTC</bdi>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500">

        الرسم توضيحي وليس تغذية مباشرة لحالة السوق.
        تمتد جلسة سيدني عبر منتصف الليل بتوقيت UTC.
        تتغير المواعيد خلال التوقيت الصيفي وفترات
        الانتقال الموسمي.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   ARAB COUNTRIES — FIXED OFFSET EXAMPLES
========================================================= */

const fixedCountryHours = [
  {
    code: "sa",
    name: "السعودية",
    summerOpen: "الاثنين 00:00",
    winterOpen: "الاثنين 01:00",
    summerClose: "السبت 00:00",
    winterClose: "السبت 01:00",
  },
  {
    code: "ae",
    name: "الإمارات",
    summerOpen: "الاثنين 01:00",
    winterOpen: "الاثنين 02:00",
    summerClose: "السبت 01:00",
    winterClose: "السبت 02:00",
  },
  {
    code: "kw",
    name: "الكويت",
    summerOpen: "الاثنين 00:00",
    winterOpen: "الاثنين 01:00",
    summerClose: "السبت 00:00",
    winterClose: "السبت 01:00",
  },
  {
    code: "qa",
    name: "قطر",
    summerOpen: "الاثنين 00:00",
    winterOpen: "الاثنين 01:00",
    summerClose: "السبت 00:00",
    winterClose: "السبت 01:00",
  },
  {
    code: "bh",
    name: "البحرين",
    summerOpen: "الاثنين 00:00",
    winterOpen: "الاثنين 01:00",
    summerClose: "السبت 00:00",
    winterClose: "السبت 01:00",
  },
  {
    code: "om",
    name: "عُمان",
    summerOpen: "الاثنين 01:00",
    winterOpen: "الاثنين 02:00",
    summerClose: "السبت 01:00",
    winterClose: "السبت 02:00",
  },
  {
    code: "jo",
    name: "الأردن",
    summerOpen: "الاثنين 00:00",
    winterOpen: "الاثنين 01:00",
    summerClose: "السبت 00:00",
    winterClose: "السبت 01:00",
  },
  {
    code: "iq",
    name: "العراق",
    summerOpen: "الاثنين 00:00",
    winterOpen: "الاثنين 01:00",
    summerClose: "السبت 00:00",
    winterClose: "السبت 01:00",
  },
  {
    code: "dz",
    name: "الجزائر",
    summerOpen: "الأحد 22:00",
    winterOpen: "الأحد 23:00",
    summerClose: "الجمعة 22:00",
    winterClose: "الجمعة 23:00",
  },
  {
    code: "tn",
    name: "تونس",
    summerOpen: "الأحد 22:00",
    winterOpen: "الأحد 23:00",
    summerClose: "الجمعة 22:00",
    winterClose: "الجمعة 23:00",
  },
  {
    code: "ly",
    name: "ليبيا",
    summerOpen: "الأحد 23:00",
    winterOpen: "الاثنين 00:00",
    summerClose: "الجمعة 23:00",
    winterClose: "السبت 00:00",
  },
  {
    code: "sy",
    name: "سوريا",
    summerOpen: "الاثنين 00:00",
    winterOpen: "الاثنين 01:00",
    summerClose: "السبت 00:00",
    winterClose: "السبت 01:00",
  },
];

const variableCountryHours = [
  {
    code: "eg",
    name: "مصر",
    offset: "UTC+2 / UTC+3",
    note: "تتغير المواعيد وفق التوقيت المصري والأمريكي.",
  },
  {
    code: "lb",
    name: "لبنان",
    offset: "UTC+2 / UTC+3",
    note: "يجب مراعاة مواعيد تغيير الساعة محلياً.",
  },
  {
    code: "ps",
    name: "فلسطين",
    offset: "UTC+2 / UTC+3",
    note: "تعتمد المواعيد على التاريخ وقواعد التوقيت المحلي.",
  },
  {
    code: "ma",
    name: "المغرب",
    offset: "UTC+0 / UTC+1",
    note: "تؤخذ تغييرات الساعة الموسمية والاستثنائية بالحسبان.",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question: "متى يفتح سوق الفوركس أسبوعياً؟",
    answer:
      "يبدأ التداول الأسبوعي عادة يوم الأحد عند الساعة 17:00 بتوقيت نيويورك، الموافق مساء الأحد أو صباح الاثنين في الدول الأخرى. قد تختلف مواعيد التنفيذ الفعلية بين شركات التداول.",
  },
  {
    question: "متى يغلق سوق الفوركس يوم الجمعة؟",
    answer:
      "يغلق السوق عادة عند الساعة الخامسة مساءً بتوقيت نيويورك يوم الجمعة. وقد يوافق ذلك منتصف الليل أو الساعات الأولى من يوم السبت في الدول العربية.",
  },
  {
    question: "متى يفتح سوق الفوركس بتوقيت السعودية؟",
    answer:
      "وفق الموعد المرجعي، يفتح الفوركس عند الساعة 00:00 من يوم الاثنين خلال التوقيت الصيفي الأمريكي، وعند 01:00 صباح الاثنين خلال التوقيت الشتوي الأمريكي.",
  },
  {
    question: "متى يفتح سوق الفوركس بتوقيت الإمارات؟",
    answer:
      "يفتح السوق عادة عند الساعة 01:00 صباح الاثنين خلال التوقيت الصيفي الأمريكي، والساعة 02:00 خلال التوقيت الشتوي الأمريكي.",
  },
  {
    question: "متى يغلق الفوركس بتوقيت الكويت؟",
    answer:
      "وفق الجدول المرجعي، يغلق الفوركس عند منتصف ليلة الجمعة على السبت خلال التوقيت الصيفي الأمريكي، وعند الساعة الواحدة صباح السبت خلال التوقيت الشتوي.",
  },
  {
    question: "هل سوق الفوركس مفتوح يوم الأحد؟",
    answer:
      "يستأنف سوق الفوركس نشاطه عادة مساء الأحد بتوقيت نيويورك. وقد يكون الوقت المحلي لدى بعض المتداولين قد تجاوز منتصف الليل وأصبح يوم الاثنين.",
  },
  {
    question: "هل يمكن تداول الفوركس يوم السبت؟",
    answer:
      "تكون أسواق الفوركس التقليدية مغلقة عادة خلال عطلة نهاية الأسبوع. قد تقدم بعض المنصات منتجات خاصة بالتداول في العطلات، لكنها ليست بالضرورة جزءاً من سوق العملات الاعتيادي.",
  },
  {
    question: "ما هي جلسات الفوركس الأربع؟",
    answer:
      "جلسة سيدني، وجلسة طوكيو، وجلسة لندن، وجلسة نيويورك. وهي فترات نشاط مرجعية مرتبطة بالمراكز المالية العالمية، وليست بورصات مركزية مستقلة.",
  },
  {
    question: "ما أفضل جلسة لتداول الفوركس؟",
    answer:
      "لا توجد جلسة مثالية لجميع المتداولين. تتميز فترة تداخل لندن ونيويورك عادة بنشاط وسيولة أعلى في عدد من العملات الرئيسية، لكن ذلك لا يضمن تحقيق الأرباح.",
  },
  {
    question: "كم تستمر فترة تداخل لندن ونيويورك؟",
    answer:
      "تستمر عادة نحو أربع ساعات، وقد تتغير خلال الأسابيع التي تختلف فيها مواعيد تطبيق التوقيت الصيفي بين بريطانيا والولايات المتحدة.",
  },
  {
    question: "هل يتغير موعد فتح الفوركس في رمضان؟",
    answer:
      "لا يتغير الجدول العالمي للفوركس بسبب شهر رمضان بحد ذاته، لكن بعض الدول قد تعدل توقيتها المحلي، كما قد تتغير ساعات عمل المؤسسات أو ترتيبات بعض مزودي الخدمات.",
  },
  {
    question: "هل ساعات تداول الذهب مطابقة للفوركس؟",
    answer:
      "ليس بالضرورة. تختلف ساعات الذهب حسب نوع العقد والوسيط، وقد تتضمن توقفات يومية أو مواعيد إغلاق مختلفة عن تداول العملات.",
  },
  {
    question: "لماذا يزداد السبريد قبل إغلاق السوق؟",
    answer:
      "قد يتسع السبريد بسبب انخفاض السيولة وتراجع عدد الأسعار المتاحة أو ارتفاع مخاطر التنفيذ. تختلف هذه الظروف من وسيط وأداة مالية إلى أخرى.",
  },
  {
    question: "هل جميع شركات الفوركس تفتح في الوقت نفسه؟",
    answer:
      "تتقارب المواعيد الأسبوعية لدى معظم الوسطاء، لكن قد تختلف ببضع دقائق أو أكثر نتيجة الصيانة وفترات التوقف ونوع الأداة المالية والكيان الذي يدير الحساب.",
  },
  {
    question: "كيف أعرف إذا كان الفوركس مفتوحاً الآن؟",
    answer:
      "يمكن استخدام أداة ساعات الأسواق المالية في بروكر العرب لمعرفة الحالة المحسوبة حسب الجدول المعتاد، ومواعيد الجلسات والعدادات وفق توقيت جهازك أو الدولة المختارة.",
  },
  {
    question: "هل يعمل سوق الفوركس في الأعياد الرسمية؟",
    answer:
      "قد يستمر تداول بعض العملات خلال العطلات المحلية، لكن السيولة وساعات التنفيذ قد تتغير. يجب الرجوع إلى جدول العطلات الخاص بالوسيط والأداة المالية.",
  },
];

/* =========================================================
   ARTICLE SOURCES
========================================================= */

const sources = [
  {
    name: "Bank for International Settlements — BIS",

    title:
      "Global FX markets when hedging takes centre stage",

    description:
      "بيانات حجم التداول العالمي في أبريل 2025 وفق المراجعة المنشورة في ديسمبر 2025.",

    url: "https://www.bis.org/publications/qr-202512/global-fx-markets-when-hedging-takes-centre-stage",
  },
  {
    name: "BIS — Triennial Central Bank Survey",

    title:
      "OTC foreign exchange turnover in April 2025",

    description:
      "الإصدار الأولي للمسح الدوري لعام 2025 وهيكل سوق الصرف الأجنبي.",

    url: "https://www.bis.org/publications/202509-commentary-otc-derivatives",
  },
  {
    name: "BIS — Data Portal",

    title: "Foreign exchange turnover statistics",

    description:
      "الجداول الإحصائية الرسمية والمسوح التاريخية لسوق العملات.",

    url: "https://data.bis.org/topics/DER",
  },
  {
    name: "FOREX.com",

    title: "Market Trading Hours and Holidays",

    description:
      "مرجع للمواعيد الأسبوعية لتداول الفوركس واختلاف ساعات الأسواق.",

    url: "https://www.forex.com/en-us/help-and-support/market-trading-hours/",
  },
  {
    name: "OANDA Global Markets",

    title: "Trading Hours of Operation",

    description:
      "مثال على اختلاف المواعيد الفعلية لافتتاح وإغلاق أدوات الفوركس لدى الوسطاء.",

    url: "https://www.oanda.com/bvi-en/cfds/hours-of-operation/",
  },
  {
    name: "New York Stock Exchange — NYSE",

    title: "Hours and Calendars",

    description:
      "المواعيد الرسمية لجلسات الأسهم الأمريكية وتقاويم العطلات.",

    url: "https://www.nyse.com/markets/hours-calendars",
  },
  {
    name: "IANA",

    title: "Time Zone Database",

    description:
      "مرجع المناطق الزمنية والتغييرات الموسمية لقواعد التوقيت المحلي.",

    url: "https://www.iana.org/time-zones",
  },
];

function ArticleSources() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2">

      {sources.map((source, index) => (

        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 items-start gap-3 rounded-[12px] border border-slate-200 bg-[#fbfdff] p-3 transition hover:border-blue-300 hover:bg-blue-50/40 sm:p-4"
        >

          <span
            dir="ltr"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc] text-[10px] font-black text-brand-600"
          >

            {String(index + 1).padStart(2, "0")}

          </span>

          <div className="min-w-0 flex-1">

            <div
              dir="ltr"
              className="break-words text-right text-[12px] font-black leading-6 text-brand-600 sm:text-[13px]"
            >

              {source.name}

            </div>

            <div
              dir="ltr"
              className="mt-0.5 break-words text-right text-[11px] font-bold leading-5 text-[#102747]"
            >

              {source.title}

            </div>

            <p className="mt-1 text-[11px] leading-6 text-slate-500">

              {source.description}

            </p>

          </div>

          <span
            aria-hidden="true"
            className="shrink-0 text-brand-600"
          >

            ↗

          </span>

        </a>

      ))}

    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticleLinks() {
  const articles = [
    {
      title: "أفضل أوقات تداول الذهب خلال اليوم",
      href: LINKS.goldHours,
      image: "/articles/best-time-to-trade-gold.webp",
      category: "الأسواق والاقتصاد",
    },
    {
      title: "كيفية تداول الذهب للمبتدئين",
      href: LINKS.goldBeginners,
      image: "/articles/gold-trading-for-beginners.webp",
      category: "أدلة التداول",
    },
    {
      title: "تأثير التضخم الأمريكي على أسعار الذهب",
      href: LINKS.goldInflation,
      image: "/articles/us-inflation-impact-on-gold.webp",
      category: "الأسواق والاقتصاد",
    },
    {
      title: "كيف يتفاعل الذهب مع قرارات الفيدرالي؟",
      href: LINKS.goldFed,
      image: "/articles/gold-reaction-fed-decisions.webp",
      category: "الأسواق والاقتصاد",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">

      {articles.map((article) => (

        <Link
          key={article.href}
          href={article.href}
          className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-[#fbfdff] p-2.5 transition hover:border-brand-300 hover:bg-blue-50/40"
        >

          <div className="h-[60px] w-[90px] shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-[#edf4fc]">

            <img
              src={article.image}
              alt=""
              loading="lazy"
              width={180}
              height={120}
              className="h-full w-full object-cover"
            />

          </div>

          <div className="min-w-0 flex-1">

            <span className="text-[9px] font-bold text-brand-600">

              {article.category}

            </span>

            <h4 className="mt-1 text-[12px] font-black leading-6 text-[#102747] group-hover:text-brand-600">

              {article.title}

            </h4>

          </div>

          <span
            aria-hidden="true"
            className="shrink-0 text-brand-600"
          >

            ←

          </span>

        </Link>

      ))}

    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function ForexMarketHoursPage() {

  const brokers = await getArticleBrokers();

  const firstBrokerGroup = selectBrokerGroup(
    brokers,
    BROKER_GROUP_ONE
  );

  const secondBrokerGroup = selectBrokerGroup(
    brokers,
    BROKER_GROUP_TWO
  );

  return (

    <ArticleLayout

      language="ar"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.heroDescription}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="تقرير اقتصادي وتحليل الأسواق"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={ARTICLE.heroAlt}

      heroImageCaption={ARTICLE.heroCaption}

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={

        <>

          <Paragraph>

            متى يفتح سوق الفوركس يوم الاثنين؟
            ومتى يغلق يوم الجمعة؟ ولماذا تختلف
            ساعات تداول العملات الأجنبية من دولة
            إلى أخرى رغم أن المتداولين يتعاملون
            مع السوق العالمي نفسه؟

          </Paragraph>

          <Paragraph>

            يعمل سوق الفوركس بطريقة تختلف عن
            أسواق الأسهم التقليدية. فهو ليس بورصة
            مركزية واحدة تمتلك ساعات افتتاح وإغلاق
            موحدة، وإنما شبكة عالمية مترابطة من
            البنوك والمؤسسات المالية ومزودي السيولة
            وشركات التداول والمتعاملين في العملات.

            ونتيجة انتقال النشاط بين المراكز المالية
            الدولية، يستمر التداول على مدار 24 ساعة
            تقريباً خلال خمسة أيام في الأسبوع.

          </Paragraph>

          <Paragraph>

            وعلى الرغم من استمرار السوق معظم ساعات
            أيام العمل، فإن مستويات السيولة والتذبذب
            وفروق الأسعار لا تبقى ثابتة طوال اليوم.

            وقد تختلف ظروف تنفيذ الأوامر اختلافاً
            كبيراً بين افتتاح الأسبوع، والجلسة الآسيوية،
            وتداخل لندن ونيويورك، والفترات التي تسبق
            الإغلاق الأسبوعي.

          </Paragraph>

          <Paragraph>

            يقدم فريق بروكر العرب في هذا التقرير
            شرحاً متكاملاً لمواعيد تداول الفوركس
            حسب الدول العربية، مع جداول للتوقيت
            الصيفي والشتوي، ورسومات توضيحية لجلسات
            التداول العالمية، وشرح لتأثير ساعات
            السوق على السيولة وتكاليف التنفيذ.

          </Paragraph>

          <MarketHoursCTA />

        </>

      }

    >

      {/* =====================================================
          01. QUICK SUMMARY
      ====================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="ملخص التقرير"
        title="ساعات تداول الفوركس في سطور"
      >

        <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-3">

          {[
            {
              value: "24/5",
              title: "ساعات عمل الفوركس تقريباً",
              note: "خلال خمسة أيام أسبوعياً",
            },
            {
              value: "04",
              title: "جلسات التداول الرئيسية",
              note: "سيدني وطوكيو ولندن ونيويورك",
            },
            {
              value: "17:00",
              title: "الافتتاح الأسبوعي",
              note: "الأحد بتوقيت نيويورك",
            },
            {
              value: "17:00",
              title: "الإغلاق الأسبوعي",
              note: "الجمعة بتوقيت نيويورك",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="rounded-[14px] border border-blue-100 bg-[#f3f7fd] p-3 text-center sm:p-5"
            >

              <div
                dir="ltr"
                className="text-[28px] font-black leading-none tabular-nums text-brand-600 sm:text-[38px]"
              >

                {item.value}

              </div>

              <div className="mt-2 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">

                {item.title}

              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

                {item.note}

              </div>

            </div>

          ))}

        </div>

        <ArticleList
          items={[
            "يبدأ الأسبوع المرجعي للفوركس مساء الأحد بتوقيت نيويورك.",
            "ينتهي التداول الأسبوعي عادة مساء الجمعة بتوقيت نيويورك.",
            "قد يكون موعد الافتتاح في الدول العربية يوم الاثنين بعد منتصف الليل.",
            "تتغير المواعيد المحلية عند تطبيق التوقيت الصيفي أو إلغائه.",
            "تختلف ساعات التنفيذ الدقيقة بين شركات التداول والأدوات المالية.",
            "تداخل لندن ونيويورك من الفترات المهمة من حيث نشاط سوق العملات.",
            "ارتفاع السيولة لا يعني بالضرورة انخفاض جميع المخاطر أو زيادة فرص الربح.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          02. WEEKLY FOREX OPEN AND CLOSE
      ====================================================== */}

      <ArticleSection
        id="opening-closing"
        eyebrow="مواعيد التداول الأسبوعية"
        title="متى يفتح ويغلق سوق الفوركس؟"
      >

        <Paragraph>

          يبدأ سوق الفوركس أسبوع التداول عادة يوم
          الأحد الساعة الخامسة مساءً بتوقيت نيويورك،
          ويستمر النشاط حتى يوم الجمعة الساعة الخامسة
          مساءً بالتوقيت نفسه.

          ويعتمد هذا الموعد باعتباره مرجعاً شائعاً
          في سوق تداول العملات، لكنه لا يمثل قراراً
          صادراً عن بورصة مركزية تتحكم في جميع
          معاملات الصرف الأجنبي عالمياً.

        </Paragraph>

        <DataTable
          headers={[
            "الحدث",
            "الموعد بتوقيت نيويورك",
          ]}
          rows={[
            [
              "الافتتاح الأسبوعي",
              <TimeValue green>Sunday 17:00</TimeValue>,
            ],
            [
              "الإغلاق الأسبوعي",
              <TimeValue>Friday 17:00</TimeValue>,
            ],
            [
              "الافتتاح بتوقيت UTC صيفاً",
              <TimeValue>Sunday 21:00</TimeValue>,
            ],
            [
              "الافتتاح بتوقيت UTC شتاءً",
              <TimeValue>Sunday 22:00</TimeValue>,
            ],
          ]}
          caption="مواعيد مرجعية شائعة لتداول العملات. قد تختلف ساعات التنفيذ الفعلية لدى الوسطاء."
        />

        <SubHeading>

          لماذا يختلف موعد افتتاح الفوركس بين الشركات؟

        </SubHeading>

        <Paragraph>

          يعتمد وصول المتداول إلى سوق العملات على
          شركة التداول والكيان القانوني الذي يدير
          الحساب ومزودي السيولة وترتيبات التنفيذ.

          لذلك يمكن أن تبدأ بعض الشركات استقبال
          الأوامر بعد الموعد المرجعي ببضع دقائق،
          أو توقف التداول قبل نهاية الأسبوع بقليل.

        </Paragraph>

        <DataTable
          headers={[
            "الوسيط — مثال مرجعي",
            "الافتتاح",
            "الإغلاق",
          ]}
          compact
          rows={[
            [
              "FOREX.com",
              <TimeValue>17:00</TimeValue>,
              <TimeValue>17:00</TimeValue>,
            ],
            [
              "OANDA Global Markets",
              <TimeValue>17:05</TimeValue>,
              <TimeValue>16:59</TimeValue>,
            ],
          ]}
          caption="المواعيد بتوقيت نيويورك: افتتاح الأحد وإغلاق الجمعة، وفق جداول الشركتين المرجعية. لا يعني ذلك توفر الحسابات لدى هاتين الشركتين في جميع الدول."
        />

        <Paragraph>

          يمكن مراجعة المواعيد من خلال{" "}

          <a
            href="https://www.forex.com/en-us/help-and-support/market-trading-hours/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-brand-600 hover:underline"
          >
            جدول FOREX.com
          </a>

          {" "}و{" "}

          <a
            href="https://www.oanda.com/bvi-en/cfds/hours-of-operation/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-brand-600 hover:underline"
          >
            جدول OANDA Global Markets
          </a>

          .

          وتوضح هذه الأمثلة أهمية الرجوع إلى مواصفات
          الأداة المالية لدى الوسيط الفعلي بدلاً
          من افتراض تطابق مواعيد جميع الشركات.

        </Paragraph>

        <Note title="ملاحظة مهمة">

          الساعة 17:00 بتوقيت نيويورك لا تعني
          الساعة 22:00 بتوقيت UTC طوال العام.
          تصبح 21:00 UTC خلال التوقيت الصيفي
          الأمريكي، و22:00 UTC خلال التوقيت الشتوي.

        </Note>

      </ArticleSection>

      {/* =====================================================
          03. WHY FOREX OPERATES AROUND THE CLOCK
      ====================================================== */}

      <ArticleSection
        id="why-24-hours"
        eyebrow="هيكل السوق العالمي"
        title="لماذا يعمل سوق الفوركس 24 ساعة يومياً؟"
      >

        <Paragraph>

          يختلف سوق العملات الأجنبية عن بورصة
          الأسهم التي تعمل داخل موقع جغرافي محدد
          وفق ساعات رسمية.

          فسوق الصرف الأجنبي يعمل في جانب كبير
          منه خارج البورصات المركزية، وهو ما يعرف
          باسم Over-the-Counter أو OTC.

        </Paragraph>

        <Paragraph>

          عندما يبدأ النشاط المالي في أستراليا
          ونيوزيلندا، تنتقل المشاركة لاحقاً إلى
          المراكز المالية الآسيوية، ثم أوروبا،
          ثم أمريكا الشمالية.

          وتتداخل هذه الفترات بدلاً من أن تبدأ
          كل جلسة بعد انتهاء الجلسة السابقة مباشرة.

          ولهذا يستمر توفر معاملات الصرف الأجنبي
          معظم ساعات أيام العمل.

        </Paragraph>

        <SubHeading>

          من يشارك في سوق العملات الأجنبية؟

        </SubHeading>

        <ArticleList
          items={[
            "البنوك التجارية والمؤسسات المالية الدولية.",
            "البنوك المركزية والجهات الرسمية.",
            "صناديق الاستثمار وإدارة الأصول.",
            "الشركات متعددة الجنسيات التي تحتاج إلى تحويل العملات والتحوط.",
            "مزودو السيولة وشركات التداول.",
            "المتداولون الأفراد عبر منصات التداول المتاحة لهم.",
          ]}
        />

        <Paragraph>

          لا تدخل جميع هذه الأطراف السوق لتحقيق
          أرباح من تغيرات الأسعار قصيرة الأجل.
          فقد تحتاج شركة صناعية إلى تحويل إيراداتها
          من عملة أجنبية إلى عملتها المحلية، بينما
          يستخدم صندوق استثماري عقود العملات
          للتحوط من مخاطر تغير سعر الصرف.

          ويساعد تنوع احتياجات المشاركين على
          استمرار النشاط عبر المراكز المالية.

        </Paragraph>

        <Note title="ملاحظة مهمة">

          استمرار نشاط سوق الصرف الأجنبي لا يعني
          أن كل منصة تداول متاحة دون توقف، ولا أن
          جميع أزواج العملات تتمتع بالسيولة نفسها
          في كل ساعة من اليوم.

        </Note>

      </ArticleSection>

      {/* =====================================================
          04. GLOBAL MARKET TURNOVER
      ====================================================== */}

      <ArticleSection
        id="market-size"
        eyebrow="البيانات والإحصائيات"
        title="كم يبلغ حجم التداول في سوق الفوركس عالمياً؟"
      >

        <Paragraph>

          يعد سوق الصرف الأجنبي من أكبر الأسواق
          المالية العالمية من حيث قيمة المعاملات.

          ووفق التحليل المنشور من بنك التسويات
          الدولية في ديسمبر 2025، بلغ متوسط
          حجم التداول اليومي في سوق العملات
          خارج البورصات نحو{" "}

          <Strong>9.5 تريليون دولار</Strong>

          {" "}خلال أبريل 2025، بزيادة تقارب
          27% مقارنة بمسح أبريل 2022.

        </Paragraph>

        <TurnoverChart />

        <SubHeading>

          ماذا يعني هذا الرقم بالنسبة للمتداول؟

        </SubHeading>

        <Paragraph>

          يعكس الرقم إجمالي النشاط الذي يشمله
          المسح، بما في ذلك معاملات الصرف الفوري
          ومقايضات العملات والعقود الآجلة خارج
          البورصة وغيرها من الأدوات المرتبطة
          بسوق الصرف الأجنبي.

          ولا يمثل حجم تداول المتداولين الأفراد
          وحدهم، أو حجم عقود الفروقات لدى شركات
          الفوركس.

        </Paragraph>

        <Paragraph>

          كما أن المتوسط اليومي لا يوضح توزيع
          المعاملات على ساعات اليوم. فلا يمكن
          الاستنتاج منه وحده أن الساعة الأولى
          من جلسة معينة تحقق أعلى سيولة أو
          أقل سبريد لجميع أزواج العملات.

        </Paragraph>

        <SubHeading>

          لماذا تتركز أهمية بعض المراكز المالية؟

        </SubHeading>

        <Paragraph>

          تشغل المملكة المتحدة والولايات المتحدة
          وسنغافورة وهونغ كونغ مواقع مهمة في
          شبكة تداول العملات الدولية.

          وتنبع أهمية هذه المراكز من وجود البنوك
          والمؤسسات المالية ومزودي السيولة
          وخدمات إدارة المخاطر والتحوط.

          ورغم استخدام أربعة أسماء شائعة لوصف
          جلسات الفوركس، فإن النشاط الحقيقي لا
          يقتصر على أربع مدن فقط.

        </Paragraph>

        <Note title="ملاحظة مهمة">

          مسح BIS يقيس النشاط خلال شهر أبريل من
          سنة المسح، وليس متوسطاً ثابتاً لكل أيام
          السنة. ولا يتيح استخدام إجمالي التداول
          اليومي وحده استنتاج أفضل ساعة للتداول.

        </Note>

      </ArticleSection>

      {/* =====================================================
          05. THE FOUR FOREX SESSIONS
      ====================================================== */}

      <ArticleSection
        id="trading-sessions"
        eyebrow="المراكز المالية العالمية"
        title="ما هي جلسات تداول الفوركس الأربع؟"
      >

        <Paragraph>

          يستخدم المتداولون تقسيم اليوم إلى أربع
          جلسات رئيسية لتحديد فترات النشاط المرتبطة
          بالمراكز المالية المختلفة.

          وتعتمد هذه التقسيمات على ساعات مرجعية
          متعارف عليها، وليست مواعيد افتتاح رسمية
          لبورصات مستقلة لسوق العملات الأجنبية.

        </Paragraph>

        <SessionCards />

        <SubHeading>

          هل لكل جلسة عملات خاصة بها؟

        </SubHeading>

        <Paragraph>

          لا توجد قاعدة تمنع تداول زوج اليورو
          والدولار خلال جلسة طوكيو، أو تداول
          الدولار الأسترالي خلال جلسة لندن.

          تستطيع معظم العملات الرئيسية التداول
          خلال ساعات السوق المتاحة لدى الوسيط،
          لكن الأخبار المحلية ومشاركة المؤسسات
          من مناطق جغرافية معينة قد تؤثر على
          مستوى نشاط بعض الأزواج.

        </Paragraph>

        <Paragraph>

          ولذلك فإن ربط أزواج العملات بالجلسات
          يساعد على فهم مصادر النشاط المحتملة،
          ولكنه ليس توصية بتداول زوج محدد أو
          ضماناً لزيادة حجم تحركه السعري.

        </Paragraph>

        <BrokerShowcase
          brokers={firstBrokerGroup}
          title="شركات تداول الفوركس — خيارات للمقارنة"
        />

      </ArticleSection>

      {/* =====================================================
          06. SESSION HOURS IN UTC
      ====================================================== */}

      <ArticleSection
        id="session-hours"
        eyebrow="جداول ساعات التداول"
        title="جدول ساعات جلسات الفوركس بالتوقيت العالمي UTC"
      >

        <Paragraph>

          يعد التوقيت العالمي UTC نقطة مرجعية
          مناسبة لمقارنة ساعات التداول بين
          المراكز المالية، لأنه لا يتغير بسبب
          تطبيق التوقيت الصيفي.

          لكن ساعات الجلسات عند تحويلها إلى UTC
          قد تتغير نتيجة تغيير الساعة المحلية
          في المدن التي تستخدم التوقيت الصيفي.

        </Paragraph>

        <DataTable
          headers={[
            "الجلسة",
            "الشتاء الشمالي",
            "الصيف الشمالي",
          ]}
          compact
          rows={sessions.map((session) => [
            <CountryName
              code={session.code}
              name={session.name}
            />,
            <TimeValue>
              {session.winterUTC}
            </TimeValue>,
            <TimeValue>
              {session.summerUTC}
            </TimeValue>,
          ])}
          caption="جميع الأوقات بتوقيت UTC، وفق تعريف الجلسات المستخدم في أداة بروكر العرب. قد تختلف المواعيد أثناء أسابيع الانتقال الموسمي."
        />

        <ForexSessionTimeline />

        <Paragraph>

          يوضح الرسم كيف تمتد جلسة سيدني عبر
          منتصف الليل بالتوقيت العالمي، ثم
          تتداخل مع جلسة طوكيو خلال جزء من
          الساعات الآسيوية.

          وبعد ذلك يبدأ النشاط الأوروبي، قبل
          دخول المؤسسات المالية الأمريكية
          وتداخل لندن ونيويورك.

        </Paragraph>

        <Paragraph>

          لا ينبغي التعامل مع الرسم على أنه
          مخطط لحجم التداول الفعلي خلال كل ساعة،
          إذ يبين الفترات الزمنية المرجعية فقط،
          ولا يقيس السيولة أو عدد الصفقات أو
          التقلبات اللحظية.

        </Paragraph>

        <Note title="ملاحظة مهمة">

          تختلف بداية الأسبوع ونهايته عن يوم
          التداول الاعتيادي في منتصف الأسبوع.
          قد يتم اقتطاع جزء من جلسة سيدني أو
          غيرها عند حدود الافتتاح والإغلاق الأسبوعي.

        </Note>

      </ArticleSection>

      {/* =====================================================
          07. ARAB COUNTRY MARKET HOURS
      ====================================================== */}

      <ArticleSection
        id="arab-countries"
        eyebrow="مواعيد التداول المحلية"
        title="مواعيد فتح وإغلاق الفوركس حسب الدول العربية"
      >

        <Paragraph>

          يبحث كثير من المتداولين العرب عن موعد
          فتح السوق بتوقيت بلدهم، وليس بتوقيت
          نيويورك أو لندن.

          ولهذا قمنا بتحويل الموعد الأسبوعي
          المرجعي إلى التوقيت المحلي للدول
          العربية، مع الفصل بين الافتتاح
          والإغلاق والتوقيت الصيفي والشتوي الأمريكي.

        </Paragraph>

        <SubHeading>

          جدول افتتاح سوق الفوركس في الدول العربية

        </SubHeading>

        <DataTable
          headers={[
            "الدولة",
            "الصيف الأمريكي",
            "الشتاء الأمريكي",
          ]}
          compact
          rows={fixedCountryHours.map((country) => [
            <CountryName
              code={country.code}
              name={country.name}
            />,
            <span className="font-bold text-emerald-700">
              {country.summerOpen}
            </span>,
            <span className="font-bold text-brand-600">
              {country.winterOpen}
            </span>,
          ])}
          caption="المواعيد بالتوقيت المحلي للدول، وفق افتتاح الأحد عند 17:00 بتوقيت نيويورك وقواعد المناطق الزمنية المفترضة في الجدول."
        />

        <SubHeading>

          جدول إغلاق سوق الفوركس في الدول العربية

        </SubHeading>

        <DataTable
          headers={[
            "الدولة",
            "الصيف الأمريكي",
            "الشتاء الأمريكي",
          ]}
          compact
          rows={fixedCountryHours.map((country) => [
            <CountryName
              code={country.code}
              name={country.name}
            />,
            <span className="font-bold text-[#102747]">
              {country.summerClose}
            </span>,
            <span className="font-bold text-brand-600">
              {country.winterClose}
            </span>,
          ])}
          caption="المواعيد وفق الإغلاق الأسبوعي المرجعي يوم الجمعة عند 17:00 بتوقيت نيويورك."
        />

        <SubHeading>

          ساعات الفوركس في مصر ولبنان وفلسطين والمغرب

        </SubHeading>

        <Paragraph>

          تحتاج هذه الدول إلى مراعاة التغييرات
          المحلية في الساعة، بالإضافة إلى
          التوقيت الصيفي الأمريكي.

          ولذلك لا يكفي استخدام فرق ساعات ثابت
          على مدار العام، خصوصاً خلال الأسابيع
          التي تختلف فيها تواريخ تغيير الساعة.

        </Paragraph>

        <div className="!my-5 grid grid-cols-1 gap-2 sm:grid-cols-2">

          {variableCountryHours.map((country) => (

            <div
              key={country.code}
              className="rounded-[13px] border border-slate-200 bg-[#f7faff] p-3"
            >

              <div className="flex items-center justify-between gap-2">

                <CountryName
                  code={country.code}
                  name={country.name}
                />

                <bdi
                  dir="ltr"
                  className="text-[10px] font-black text-brand-600"
                >

                  {country.offset}

                </bdi>

              </div>

              <p className="mt-2 text-[11px] leading-6 text-slate-500">

                {country.note}

              </p>

            </div>

          ))}

        </div>

        <DataTable
          headers={[
            "فرق التوقيت عند الافتتاح",
            "الموعد المحلي",
          ]}
          rows={[
            [
              "UTC+0 / الصيف الأمريكي",
              "الأحد 21:00",
            ],
            [
              "UTC+1 / الصيف الأمريكي",
              "الأحد 22:00",
            ],
            [
              "UTC+2 / الصيف الأمريكي",
              "الأحد 23:00",
            ],
            [
              "UTC+3 / الصيف الأمريكي",
              "الاثنين 00:00",
            ],
            [
              "UTC+0 / الشتاء الأمريكي",
              "الأحد 22:00",
            ],
            [
              "UTC+1 / الشتاء الأمريكي",
              "الأحد 23:00",
            ],
            [
              "UTC+2 / الشتاء الأمريكي",
              "الاثنين 00:00",
            ],
            [
              "UTC+3 / الشتاء الأمريكي",
              "الاثنين 01:00",
            ],
          ]}
          caption="جدول تحويل مرجعي. اختر الدولة داخل الأداة لمعرفة فرق التوقيت الصحيح للتاريخ المطلوب."
        />

        <Paragraph>

          تعرض{" "}

          <InternalLink href={LINKS.marketHours}>
            أداة ساعات الأسواق المالية
          </InternalLink>

          {" "}مواعيد الافتتاح والإغلاق للأسبوع
          الجاري أو القادم، باستخدام المنطقة الزمنية
          المختارة وقواعد التوقيت المتاحة في المتصفح،
          بدلاً من الاعتماد على جدول ثابت.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          08. SAUDI ARABIA TRADING HOURS
      ====================================================== */}

      <ArticleSection
        id="saudi-arabia"
        eyebrow="السعودية"
        title="متى تفتح جلسات الفوركس بتوقيت السعودية؟"
      >

        <Paragraph>

          تعمل المملكة العربية السعودية وفق توقيت
          UTC+3 طوال العام وفق القواعد الزمنية
          الحالية، بينما تطبق مراكز مالية مثل
          لندن ونيويورك وسيدني تغييرات موسمية
          في توقيتها.

          ونتيجة لذلك تتغير مواعيد الجلسات
          بالنسبة للمتداول السعودي رغم ثبات
          توقيت المملكة.

        </Paragraph>

        <DataTable
          headers={[
            "الجلسة",
            "الشتاء الشمالي",
            "الصيف الشمالي",
          ]}
          compact
          rows={[
            [
              <CountryName code="au" name="سيدني" />,
              <TimeValue>00:00 – 09:00</TimeValue>,
              <TimeValue>01:00 – 10:00</TimeValue>,
            ],
            [
              <CountryName code="jp" name="طوكيو" />,
              <TimeValue>03:00 – 12:00</TimeValue>,
              <TimeValue>03:00 – 12:00</TimeValue>,
            ],
            [
              <CountryName code="gb" name="لندن" />,
              <TimeValue>11:00 – 20:00</TimeValue>,
              <TimeValue>10:00 – 19:00</TimeValue>,
            ],
            [
              <CountryName code="us" name="نيويورك" />,
              <TimeValue>16:00 – 01:00</TimeValue>,
              <TimeValue>15:00 – 00:00</TimeValue>,
            ],
          ]}
          caption="بتوقيت الرياض، في الفترات الموسمية الاعتيادية. تمتد جلسة نيويورك إلى منتصف الليل أو اليوم التالي، مع مراعاة حدود الإغلاق الأسبوعي."
        />

        <SubHeading>

          تداخل لندن ونيويورك بتوقيت السعودية

        </SubHeading>

        <div className="!my-5 grid grid-cols-2 gap-3">

          <div className="rounded-[13px] border border-blue-100 bg-[#edf4fc] p-3 text-center sm:p-5">

            <span className="text-[11px] font-bold text-slate-500">

              الشتاء الشمالي

            </span>

            <div
              dir="ltr"
              className="mt-2 text-[22px] font-black text-brand-600 sm:text-[28px]"
            >

              16:00 – 20:00

            </div>

          </div>

          <div className="rounded-[13px] border border-amber-100 bg-amber-50 p-3 text-center sm:p-5">

            <span className="text-[11px] font-bold text-slate-500">

              الصيف الشمالي

            </span>

            <div
              dir="ltr"
              className="mt-2 text-[22px] font-black text-amber-700 sm:text-[28px]"
            >

              15:00 – 19:00

            </div>

          </div>

        </div>

        <Paragraph>

          خلال أسابيع انتقال التوقيت بين الولايات
          المتحدة وبريطانيا، قد تختلف فترة التداخل
          عن الساعات الموضحة أعلاه.

          وتوفر الأداة التفاعلية حساباً خاصاً
          بالتاريخ الفعلي بدلاً من الاكتفاء
          بالجدول الموسمي.

        </Paragraph>

        <Paragraph>

          ويمكن للمتداولين في المملكة الاطلاع
          أيضاً على دليل{" "}

          <InternalLink href={LINKS.saudiAccount}>

            فتح حساب فوركس في السعودية

          </InternalLink>

          {" "}للتعرف على الخطوات الأساسية
          للتحقق من الوسيط وشروط فتح الحساب.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          09. UAE AND KUWAIT
      ====================================================== */}

      <ArticleSection
        id="uae-kuwait"
        eyebrow="الإمارات والكويت"
        title="مواعيد جلسات الفوركس بتوقيت الإمارات والكويت"
      >

        <Paragraph>

          تتقدم الإمارات بساعة واحدة على توقيت
          السعودية والكويت.

          وتستخدم الإمارات توقيت UTC+4، بينما
          تستخدم الكويت توقيت UTC+3 وفق قواعد
          التوقيت الحالية.

          ولذلك تكون مواعيد الكويت مطابقة
          للمواعيد السعودية في الجداول السابقة.

        </Paragraph>

        <SubHeading>

          جلسات الفوركس بتوقيت الإمارات

        </SubHeading>

        <DataTable
          headers={[
            "الجلسة",
            "الشتاء الشمالي",
            "الصيف الشمالي",
          ]}
          compact
          rows={[
            [
              <CountryName code="au" name="سيدني" />,
              <TimeValue>01:00 – 10:00</TimeValue>,
              <TimeValue>02:00 – 11:00</TimeValue>,
            ],
            [
              <CountryName code="jp" name="طوكيو" />,
              <TimeValue>04:00 – 13:00</TimeValue>,
              <TimeValue>04:00 – 13:00</TimeValue>,
            ],
            [
              <CountryName code="gb" name="لندن" />,
              <TimeValue>12:00 – 21:00</TimeValue>,
              <TimeValue>11:00 – 20:00</TimeValue>,
            ],
            [
              <CountryName code="us" name="نيويورك" />,
              <TimeValue>17:00 – 02:00</TimeValue>,
              <TimeValue>16:00 – 01:00</TimeValue>,
            ],
          ]}
          caption="بتوقيت دبي، مع مراعاة أن بعض الجلسات تمتد إلى اليوم التالي وأن أسابيع الانتقال الموسمي قد تختلف."
        />

        <SubHeading>

          جلسات الفوركس بتوقيت الكويت

        </SubHeading>

        <DataTable
          headers={[
            "الجلسة",
            "الشتاء الشمالي",
            "الصيف الشمالي",
          ]}
          compact
          rows={[
            [
              "سيدني",
              <TimeValue>00:00 – 09:00</TimeValue>,
              <TimeValue>01:00 – 10:00</TimeValue>,
            ],
            [
              "طوكيو",
              <TimeValue>03:00 – 12:00</TimeValue>,
              <TimeValue>03:00 – 12:00</TimeValue>,
            ],
            [
              "لندن",
              <TimeValue>11:00 – 20:00</TimeValue>,
              <TimeValue>10:00 – 19:00</TimeValue>,
            ],
            [
              "نيويورك",
              <TimeValue>16:00 – 01:00</TimeValue>,
              <TimeValue>15:00 – 00:00</TimeValue>,
            ],
          ]}
          caption="المواعيد بتوقيت الكويت خلال الفترات الموسمية الاعتيادية."
        />

        <Paragraph>

          يمكن اختيار الإمارات أو الكويت من
          قائمة المناطق الزمنية في أداة بروكر العرب
          لمعرفة المواعيد المناسبة للتاريخ الفعلي.

          كما يمكن الرجوع إلى دليل{" "}

          <InternalLink href={LINKS.kuwaitAccount}>

            كيفية فتح حساب فوركس في الكويت

          </InternalLink>

          {" "}للتعرف على الاعتبارات المتعلقة
          باختيار شركة التداول.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          10. DAYLIGHT SAVING TIME
      ====================================================== */}

      <ArticleSection
        id="daylight-saving"
        eyebrow="المناطق الزمنية"
        title="كيف يؤثر التوقيت الصيفي والشتوي على ساعات الفوركس؟"
      >

        <Paragraph>

          التوقيت الصيفي هو تعديل موسمي للساعة
          المحلية تطبقه بعض الدول والمناطق.
          وتختلف مواعيد بدء هذا التعديل وانتهائه
          بين الولايات المتحدة وبريطانيا وأستراليا.

          لذلك قد تتغير ساعات الفوركس بالنسبة
          للمتداول في دولة أخرى، دون أن تتغير
          ساعات العمل المعتادة داخل المركز
          المالي نفسه.

        </Paragraph>

        <DataTable
          headers={[
            "المدينة",
            "التوقيت القياسي",
            "التوقيت الصيفي",
          ]}
          compact
          rows={[
            [
              <CountryName code="us" name="نيويورك" />,
              <TimeValue>UTC−5</TimeValue>,
              <TimeValue>UTC−4</TimeValue>,
            ],
            [
              <CountryName code="gb" name="لندن" />,
              <TimeValue>UTC+0</TimeValue>,
              <TimeValue>UTC+1</TimeValue>,
            ],
            [
              <CountryName code="au" name="سيدني" />,
              <TimeValue>UTC+10</TimeValue>,
              <TimeValue>UTC+11</TimeValue>,
            ],
            [
              <CountryName code="jp" name="طوكيو" />,
              <TimeValue>UTC+9</TimeValue>,
              "لا يوجد تغيير موسمي",
            ],
          ]}
        />

        <SubHeading>

          لماذا تتغير فترة تداخل الجلسات أحياناً؟

        </SubHeading>

        <Paragraph>

          عندما تنتقل الولايات المتحدة إلى
          التوقيت الصيفي قبل بريطانيا، تتحرك
          جلسة نيويورك ساعة واحدة إلى وقت
          أبكر بتوقيت UTC، بينما تبقى جلسة لندن
          مؤقتاً على توقيتها الشتوي.

          وفي تعريف الجلسات المستخدم هنا،
          يؤدي ذلك إلى تغير مدة التداخل من
          أربع ساعات إلى خمس ساعات خلال
          فترة الانتقال.

        </Paragraph>

        <DataTable
          headers={[
            "الحالة الموسمية",
            "التداخل بتوقيت UTC",
          ]}
          rows={[
            [
              "البلدان على التوقيت الشتوي",
              <TimeValue>13:00 – 17:00</TimeValue>,
            ],
            [
              "البلدان على التوقيت الصيفي",
              <TimeValue>12:00 – 16:00</TimeValue>,
            ],
            [
              "أمريكا صيفي وبريطانيا شتوي",
              <TimeValue>12:00 – 17:00</TimeValue>,
            ],
          ]}
        />

        <Paragraph>

          وتختلف أستراليا عن أوروبا وأمريكا
          الشمالية لأنها تقع في نصف الكرة
          الجنوبي، ولهذا لا يتزامن صيف سيدني
          مع الصيف الأوروبي والأمريكي.

          ومن هنا تأتي أهمية استخدام قواعد
          المناطق الزمنية المعتمدة، وليس
          إضافة عدد ثابت من الساعات طوال العام.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          11. TRADING SESSION OVERLAP
      ====================================================== */}

      <ArticleSection
        id="session-overlap"
        eyebrow="السيولة العالمية"
        title="ما أهمية تداخل جلسات تداول الفوركس؟"
      >

        <Paragraph>

          يحدث تداخل الجلسات عندما تكون
          مؤسسات مالية من أكثر من مركز عالمي
          نشطة في الوقت نفسه.

          وقد يؤدي ذلك إلى زيادة عدد المشاركين
          والأسعار المتاحة وحجم المعاملات،
          خصوصاً في أزواج العملات التي تتأثر
          بالمراكز المالية المتداخلة.

        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="rounded-[14px] border border-slate-200 bg-[#f5f8fc] p-4">

            <div className="flex items-center justify-center gap-3">

              <CountryFlag
                code="au"
                className="!h-[28px] !w-[42px]"
              />

              <span className="font-black text-brand-600">+</span>

              <CountryFlag
                code="jp"
                className="!h-[28px] !w-[42px]"
              />

            </div>

            <h3 className="mt-3 text-center text-[15px] font-black text-[#102747]">

              تداخل سيدني وطوكيو

            </h3>

            <p className="mt-2 text-[12px] leading-7 text-slate-600">

              يجمع بين النشاط المالي في أوقيانوسيا
              وآسيا، وقد يكون مهماً لمتابعة العملات
              المرتبطة بالاقتصادين الأسترالي والياباني.

            </p>

          </div>

          <div className="rounded-[14px] border border-emerald-200 bg-emerald-50/60 p-4">

            <div className="flex items-center justify-center gap-3">

              <CountryFlag
                code="gb"
                className="!h-[28px] !w-[42px]"
              />

              <span className="font-black text-emerald-700">+</span>

              <CountryFlag
                code="us"
                className="!h-[28px] !w-[42px]"
              />

            </div>

            <h3 className="mt-3 text-center text-[15px] font-black text-[#102747]">

              تداخل لندن ونيويورك

            </h3>

            <p className="mt-2 text-[12px] leading-7 text-slate-600">

              يجمع بين النشاط الأوروبي والأمريكي،
              وقد ترتفع خلاله سيولة أزواج العملات
              الرئيسية، إلى جانب إمكانية ارتفاع
              التذبذب عند صدور الأخبار.

            </p>

          </div>

        </div>

        <SubHeading>

          ما الفرق بين السيولة والتذبذب؟

        </SubHeading>

        <Paragraph>

          تعبر السيولة عن إمكانية إجراء المعاملات
          دون إحداث تأثير سعري كبير نسبياً،
          بينما يشير التذبذب إلى مقدار وسرعة
          تغير الأسعار.

          قد يتمتع السوق بسيولة مرتفعة وتذبذب
          مرتفع في الوقت نفسه، خصوصاً عندما
          يواجه المشاركون معلومات اقتصادية جديدة.

        </Paragraph>

        <Paragraph>

          ولذلك لا تعني السيولة المرتفعة أن
          حركة الأسعار ستكون هادئة دائماً.
          كما أن ارتفاع التذبذب قد يزيد
          احتمالات الربح والخسارة معاً.

        </Paragraph>

        <DataTable
          headers={[
            "العنصر",
            "التأثير المحتمل",
          ]}
          rows={[
            [
              "ارتفاع السيولة",
              "توفر أسعار وتنفيذ أفضل في بعض الظروف",
            ],
            [
              "ارتفاع التذبذب",
              "تحركات سعرية أكبر ومخاطر أعلى",
            ],
            [
              "تداخل الجلسات",
              "زيادة المشاركة من مراكز مالية متعددة",
            ],
            [
              "صدور أخبار مفاجئة",
              "اتساع السبريد والانزلاق المحتمل",
            ],
          ]}
        />

        <BrokerShowcase
          brokers={secondBrokerGroup}
          title="وسطاء فوركس إضافيون للمقارنة"
        />

      </ArticleSection>

      {/* =====================================================
          12. BEST TIME TO TRADE
      ====================================================== */}

      <ArticleSection
        id="best-trading-hours"
        eyebrow="اختيار وقت التداول"
        title="ما أفضل أوقات تداول أزواج العملات؟"
      >

        <Paragraph>

          لا يمكن تحديد أفضل ساعة لتداول جميع
          أزواج العملات باستخدام قاعدة واحدة.

          فقد يفضل متداول قصير الأجل فترة تتسم
          بارتفاع السيولة، بينما يبحث متداول آخر
          عن ظروف أكثر هدوءاً، أو يتجنب التداول
          عند صدور البيانات الاقتصادية المهمة.

        </Paragraph>

        <Paragraph>

          ومن الناحية العملية، يمكن استخدام
          الجلسات العالمية لتحديد الفترات التي
          تستحق المراقبة وفق طبيعة العملة
          والاستراتيجية والأحداث الاقتصادية.

        </Paragraph>

        <DataTable
          headers={[
            "زوج العملات",
            "فترات تستحق المتابعة",
          ]}
          rows={[
            [
              <TimeValue>EUR/USD</TimeValue>,
              "لندن ونيويورك وفترة التداخل",
            ],
            [
              <TimeValue>GBP/USD</TimeValue>,
              "جلسة لندن والتداخل الأمريكي",
            ],
            [
              <TimeValue>USD/JPY</TimeValue>,
              "طوكيو ونيويورك",
            ],
            [
              <TimeValue>AUD/USD</TimeValue>,
              "سيدني وطوكيو ونشاط الدولار الأمريكي",
            ],
            [
              <TimeValue>NZD/USD</TimeValue>,
              "النشاط في أوقيانوسيا وآسيا",
            ],
            [
              <TimeValue>USD/CAD</TimeValue>,
              "جلسة أمريكا الشمالية",
            ],
            [
              <TimeValue>EUR/GBP</TimeValue>,
              "ساعات النشاط الأوروبي",
            ],
          ]}
          caption="أمثلة نوعية لتحديد فترات المراقبة، وليست نتائج اختبار تاريخي أو توصيات تداول."
        />

        <SubHeading>

          اختيار الجلسة حسب أسلوب التداول

        </SubHeading>

        <DataTable
          headers={[
            "الأسلوب",
            "ما ينبغي مراقبته",
          ]}
          rows={[
            [
              "السكالبينج",
              "السبريد والعمولات وسرعة التنفيذ",
            ],
            [
              "التداول اليومي",
              "السيولة والتذبذب والمواعيد الاقتصادية",
            ],
            [
              "التداول المتأرجح",
              "الاتجاه العام والأخبار ومخاطر الاحتفاظ",
            ],
            [
              "التداول حول الأخبار",
              "اتساع السبريد والانزلاق السعري",
            ],
          ]}
        />

        <Paragraph>

          يمكن الرجوع إلى قسم{" "}

          <InternalLink href={LINKS.strategies}>

            استراتيجيات التداول

          </InternalLink>

          {" "}في بروكر العرب للتعرف على
          أساليب تحليل الأسواق وإدارة الصفقات.

          ويجب اختبار أي استراتيجية باستخدام
          بيانات مناسبة تتضمن تكاليف التداول
          وظروف التنفيذ الواقعية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          13. LOW LIQUIDITY PERIODS
      ====================================================== */}

      <ArticleSection
        id="low-liquidity"
        eyebrow="تكاليف التداول والتنفيذ"
        title="متى ترتفع مخاطر التداول بسبب انخفاض السيولة؟"
      >

        <Paragraph>

          قد ترتفع تكاليف التنفيذ خلال فترات
          انخفاض مشاركة المؤسسات المالية
          أو عند اختلال التوازن بين أوامر
          الشراء والبيع.

          ولا يعني استمرار السوق مفتوحاً أن
          ظروف التداول تبقى مناسبة لكل
          استراتيجية طوال اليوم.

        </Paragraph>

        <SubHeading>

          1. الدقائق الأولى من افتتاح الأسبوع

        </SubHeading>

        <Paragraph>

          قد تكون الأسعار المتاحة محدودة في
          بداية الأسبوع، كما يمكن أن تظهر
          فجوات سعرية بسبب التطورات السياسية
          والاقتصادية التي حدثت أثناء العطلة.

          وقد يكون السبريد في هذه الفترة أوسع
          من المستويات المعتادة.

        </Paragraph>

        <SubHeading>

          2. فترة التبييت اليومية

        </SubHeading>

        <Paragraph>

          تتزامن نهاية يوم التداول لدى عدد
          من الوسطاء مع الساعة الخامسة مساءً
          بتوقيت نيويورك.

          وقد تشهد هذه الفترة تغييرات في
          السيولة واحتساب رسوم التبييت
          أو توقفات فنية قصيرة حسب شركة التداول.

        </Paragraph>

        <SubHeading>

          3. الساعات الأخيرة من يوم الجمعة

        </SubHeading>

        <Paragraph>

          قد يتراجع نشاط بعض المؤسسات قبل
          عطلة نهاية الأسبوع، مع إغلاق
          المراكز المالية أو تخفيض التعرض
          للمخاطر.

          وتختلف مستويات السيولة الفعلية
          وفق زوج العملات والأخبار المتاحة
          وظروف السوق في ذلك اليوم.

        </Paragraph>

        <SubHeading>

          4. العطلات الرسمية والأخبار المفاجئة

        </SubHeading>

        <Paragraph>

          قد تؤدي العطلات في المراكز المالية
          الرئيسية إلى انخفاض المشاركة،
          بينما يمكن للأخبار المفاجئة أن
          تجعل مزودي السيولة أكثر تحفظاً
          في تقديم الأسعار.

          وفي الحالتين قد تتغير ظروف التنفيذ
          دون أن يكون السوق مغلقاً بالكامل.

        </Paragraph>

        <DataTable
          headers={[
            "الفترة",
            "المخاطر المحتملة",
          ]}
          rows={[
            ["افتتاح الأسبوع", "فجوات سعرية وسبريد متغير"],
            ["التبييت اليومي", "اتساع السبريد وتوقفات محتملة"],
            ["قبل إغلاق الجمعة", "تراجع السيولة لدى بعض المشاركين"],
            ["العطلات الرسمية", "نقص المشاركة وتغير المواعيد"],
            ["الأخبار المفاجئة", "انزلاق سعري وتقلبات حادة"],
          ]}
        />

        <SubHeading>

          مثال على تأثير السبريد في تكلفة الصفقة

        </SubHeading>

        <Paragraph>

          إذا افترضنا صفقة بحجم عقد قياسي واحد
          على EUR/USD، وكانت قيمة النقطة
          الواحدة 10 دولارات أمريكية، فإن
          تغير السبريد يؤدي إلى تغير التكلفة
          المباشرة الناتجة عن فرق سعري البيع
          والشراء.

        </Paragraph>

        <DataTable
          headers={[
            "السبريد",
            "التكلفة التقديرية",
          ]}
          rows={[
            ["0.2 نقطة", <TimeValue>$2</TimeValue>],
            ["0.5 نقطة", <TimeValue>$5</TimeValue>],
            ["1 نقطة", <TimeValue>$10</TimeValue>],
            ["2 نقطة", <TimeValue>$20</TimeValue>],
            ["3 نقاط", <TimeValue>$30</TimeValue>],
          ]}
          caption="مثال افتراضي لعقد قياسي على EUR/USD وحساب بالدولار. لا يشمل العمولات أو رسوم التبييت أو الانزلاق السعري."
        />

        <Paragraph>

          ويمكن استخدام{" "}

          <InternalLink href={LINKS.pipCalculator}>

            حاسبة قيمة النقطة

          </InternalLink>

          {" "}لتقدير الأثر المالي لتحركات
          أسعار العملات، إلى جانب مقارنة{" "}

          <InternalLink href={LINKS.lowestSpread}>

            شركات التداول من حيث السبريد

          </InternalLink>

          {" "}مع مراعاة أن الحد الأدنى المعلن
          ليس بالضرورة متوسط التكلفة الفعلية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          14. ECONOMIC NEWS AND TRADING HOURS
      ====================================================== */}

      <ArticleSection
        id="economic-news"
        eyebrow="الأحداث الاقتصادية"
        title="كيف تؤثر الأخبار الاقتصادية على جلسات الفوركس؟"
      >

        <Paragraph>

          تتأثر العملات بتوقعات أسعار الفائدة
          والتضخم والنمو الاقتصادي والتوظيف
          والسياسات النقدية.

          وعند صدور بيانات تختلف عن توقعات
          المشاركين، قد تتغير الأسعار بسرعة
          نتيجة إعادة تقييم الأوضاع الاقتصادية.

        </Paragraph>

        <Paragraph>

          لا يرتبط تأثير الخبر بقوة الرقم
          المنشور وحده، وإنما يتأثر أيضاً
          بتوقعات السوق السابقة ومراجعة
          البيانات القديمة والظروف الاقتصادية
          والسياسية المحيطة بالإعلان.

        </Paragraph>

        <DataTable
          headers={[
            "الحدث الاقتصادي",
            "العملات التي قد تتأثر",
          ]}
          rows={[
            ["قرارات الاحتياطي الفيدرالي", "USD والعملات المقابلة"],
            ["بيانات التضخم الأمريكية CPI", "USD والعملات الرئيسية"],
            ["تقرير الوظائف الأمريكية NFP", "USD والعملات المقابلة"],
            ["قرارات البنك المركزي الأوروبي", "EUR"],
            ["قرارات بنك إنجلترا", "GBP"],
            ["قرارات بنك اليابان", "JPY"],
            ["قرارات البنك المركزي الأسترالي", "AUD"],
          ]}
        />

        <SubHeading>

          لماذا تعتبر جلسة نيويورك مهمة للأخبار؟

        </SubHeading>

        <Paragraph>

          تصدر خلال ساعات النشاط الأمريكي
          مجموعة من البيانات المؤثرة في
          توقعات السياسة النقدية والدولار.

          ويعني وجود الدولار في عدد كبير
          من معاملات العملات العالمية أن
          تأثير بعض الإعلانات قد يمتد إلى
          أزواج متعددة، وإلى أسواق السندات
          والذهب والأسهم.

        </Paragraph>

        <Paragraph>

          وقد تناولنا هذه العلاقات بصورة
          أكثر تخصصاً في تقرير{" "}

          <InternalLink href={LINKS.goldInflation}>

            تأثير التضخم الأمريكي على أسعار الذهب

          </InternalLink>

          {" "}ودراسة{" "}

          <InternalLink href={LINKS.goldFed}>

            كيفية تفاعل الذهب مع قرارات الفيدرالي

          </InternalLink>

          .

        </Paragraph>

        <Note title="ملاحظة مهمة">

          عند صدور الأخبار المهمة قد يتحرك
          السعر بصورة أسرع من قدرة الأوامر
          على التنفيذ بالسعر المتوقع.
          كما يمكن أن تختلف استجابة السوق
          من إعلان اقتصادي إلى آخر.

        </Note>

      </ArticleSection>

      {/* =====================================================
          15. FOREX VS GOLD VS STOCK MARKETS
      ====================================================== */}

      <ArticleSection
        id="different-markets"
        eyebrow="الأسواق والأدوات المالية"
        title="ما الفرق بين ساعات تداول الفوركس والذهب والأسهم؟"
      >

        <Paragraph>

          قد توفر منصة تداول واحدة العملات
          والذهب ومؤشرات الأسهم والسلع،
          لكن ذلك لا يعني أن جميع الأدوات
          تعمل وفق جدول تداول موحد.

          تعتمد ساعات كل أداة على طبيعة
          السوق والعقد ومزود الأسعار
          والوسيط الذي يتيح تنفيذ الصفقات.

        </Paragraph>

        <DataTable
          headers={[
            "السوق",
            "طبيعة ساعات التداول",
          ]}
          rows={[
            [
              "الفوركس",
              "24 ساعة تقريباً خلال خمسة أيام أسبوعياً",
            ],
            [
              "الذهب XAUUSD",
              "حسب الوسيط والعقد مع توقفات يومية محتملة",
            ],
            [
              "الأسهم الأمريكية",
              "جلسة عادية من 09:30 إلى 16:00 بتوقيت نيويورك",
            ],
            [
              "مؤشرات الأسهم",
              "تختلف حسب العقود والسوق المرجعي",
            ],
            [
              "العملات الرقمية",
              "تداول مستمر غالباً مع اختلاف المنصات والمنتجات",
            ],
          ]}
        />

        <SubHeading>

          هل يغلق الذهب في نفس موعد إغلاق الفوركس؟

        </SubHeading>

        <Paragraph>

          قد تختلف ساعات تداول الذهب عن العملات
          الأجنبية لدى شركة التداول نفسها.

          فعقود الذهب الآجلة وعقود الفروقات
          والمنتجات الأخرى قد تتضمن توقفات
          يومية ومواعيد مختلفة للبدء والانتهاء.

          لذلك ينبغي الرجوع إلى مواصفات
          عقد الذهب المعني بدلاً من تطبيق
          جدول الفوركس عليه تلقائياً.

        </Paragraph>

        <Paragraph>

          ويمكن للمهتمين بتداول الذهب الاطلاع
          على دراسة{" "}

          <InternalLink href={LINKS.goldHours}>

            أفضل أوقات تداول الذهب خلال اليوم

          </InternalLink>

          {" "}ودليل{" "}

          <InternalLink href={LINKS.goldBeginners}>

            كيفية تداول الذهب للمبتدئين

          </InternalLink>

          .

        </Paragraph>

        <SubHeading>

          الفرق بين جلسة نيويورك وبورصة نيويورك

        </SubHeading>

        <DataTable
          headers={[
            "السوق أو الجلسة",
            "التوقيت المحلي",
          ]}
          rows={[
            [
              "جلسة نيويورك للفوركس",
              <TimeValue>08:00 – 17:00</TimeValue>,
            ],
            [
              "بورصة نيويورك للأسهم",
              <TimeValue>09:30 – 16:00</TimeValue>,
            ],
          ]}
          caption="بتوقيت نيويورك في أيام التداول الاعتيادية. جلسة الفوركس مرجعية، بينما ساعات الأسهم تخص جلسة التداول العادية."
        />

        <Paragraph>

          تعرض أداة ساعات الأسواق المالية
          تبويبين مستقلين للفوركس والبورصات
          العالمية، حتى يستطيع المتداول
          التمييز بين مواعيد جلسات العملات
          وساعات التداول الرسمية للأسهم.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          16. WEEKEND TRADING RISKS
      ====================================================== */}

      <ArticleSection
        id="weekend-risk"
        eyebrow="إدارة المخاطر"
        title="ماذا يحدث للصفقات المفتوحة عند إغلاق سوق الفوركس؟"
      >

        <Paragraph>

          عند إغلاق التداول الأسبوعي، تبقى
          الصفقات المفتوحة عادة قائمة وفق
          شروط الحساب والوسيط، ولكن قد لا
          يكون من الممكن إغلاقها أو تعديلها
          وتنفيذ الأوامر بالطريقة المعتادة
          حتى يعود التداول.

        </Paragraph>

        <Paragraph>

          وقد تقع أحداث اقتصادية أو سياسية
          مهمة أثناء عطلة نهاية الأسبوع.
          وعندما يعاد فتح السوق، يمكن أن
          تبدأ الأسعار عند مستوى مختلف عن
          آخر سعر كان متاحاً قبل الإغلاق.

          ويعرف هذا الاختلاف بالفجوة السعرية.

        </Paragraph>

        <SubHeading>

          مثال افتراضي على فجوة افتتاح الأسبوع

        </SubHeading>

        <DataTable
          headers={[
            "العنصر",
            "القيمة",
          ]}
          rows={[
            [
              "زوج العملات",
              <TimeValue>EUR/USD</TimeValue>,
            ],
            [
              "سعر الإغلاق يوم الجمعة",
              <TimeValue>1.1000</TimeValue>,
            ],
            [
              "سعر الافتتاح التالي",
              <TimeValue>1.0950</TimeValue>,
            ],
            [
              "الفجوة السعرية",
              <TimeValue>50 Pips</TimeValue>,
            ],
            [
              "حجم الصفقة المفترض",
              <TimeValue>0.10 Lot</TimeValue>,
            ],
            [
              "الأثر التقريبي على صفقة شراء",
              <bdi
                dir="ltr"
                className="font-black text-rose-700"
              >
                −$50
              </bdi>,
            ],
          ]}
          caption="مثال تعليمي افتراضي لحساب بالدولار، قبل الرسوم وفروق الأسعار والانزلاق السعري."
        />

        <Paragraph>

          في هذا المثال، إذا كان أمر وقف
          الخسارة موضوعاً بين سعر الإغلاق
          السابق وسعر الافتتاح الجديد، فقد
          لا يتم تنفيذه عند المستوى المحدد
          بسبب عدم توفر سعر قابل للتنفيذ
          عند ذلك المستوى.

          ويعتمد الأمر على شروط التنفيذ
          ونوع أمر الوقف والضمانات المتاحة
          لدى شركة التداول.

        </Paragraph>

        <SubHeading>

          ما الذي ينبغي مراجعته قبل عطلة الأسبوع؟

        </SubHeading>

        <ArticleList
          items={[
            "حجم الصفقات المفتوحة وإجمالي التعرض المالي.",
            "الهامش المتاح ومستوى الرافعة المالية.",
            "الأحداث الاقتصادية والسياسية المرتقبة.",
            "شروط تنفيذ أوامر وقف الخسارة.",
            "احتمال تغير السبريد عند إعادة الافتتاح.",
            "تكاليف الاحتفاظ بالصفقات ورسوم التبييت.",
          ]}
        />

        <Paragraph>

          توفر أدوات بروكر العرب، ومنها{" "}

          <InternalLink href={LINKS.riskCalculator}>

            حاسبة إدارة المخاطر

          </InternalLink>

          {" "}و{" "}

          <InternalLink href={LINKS.marginCalculator}>

            حاسبة الهامش

          </InternalLink>

          ، وسائل تقديرية لفهم التعرض المالي
          قبل اتخاذ قرارات التداول.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          17. PUBLIC HOLIDAYS
      ====================================================== */}

      <ArticleSection
        id="holidays"
        eyebrow="العطلات والإغلاقات الاستثنائية"
        title="هل يعمل سوق الفوركس خلال العطلات الرسمية؟"
      >

        <Paragraph>

          نظراً للطبيعة الدولية لسوق الصرف
          الأجنبي، لا تؤدي كل عطلة رسمية
          في دولة واحدة إلى توقف جميع
          معاملات العملات عالمياً.

          ومع ذلك قد تؤثر العطلات في عدد
          المشاركين والسيولة المتاحة وساعات
          التنفيذ لدى شركات التداول.

        </Paragraph>

        <DataTable
          headers={[
            "المناسبة",
            "التأثير المحتمل",
          ]}
          rows={[
            [
              "عيد الميلاد",
              "إغلاقات أو ساعات مختصرة لدى العديد من الوسطاء",
            ],
            [
              "رأس السنة الميلادية",
              "تغييرات في الافتتاح والإغلاق والسيولة",
            ],
            [
              "الجمعة العظيمة",
              "اختلاف ساعات بعض الأسواق والأدوات",
            ],
            [
              "العطلات الأمريكية",
              "تغير نشاط المؤسسات الأمريكية أو ساعات بعض المنتجات",
            ],
            [
              "العطلات البريطانية",
              "تغير المشاركة في المركز المالي البريطاني",
            ],
          ]}
        />

        <Paragraph>

          وقد تظل العملات قابلة للتداول لدى
          بعض الوسطاء بينما تكون أسواق
          الأسهم أو عقود السلع مغلقة أو
          تعمل لساعات مختصرة.

          ولذلك يجب قراءة إشعار ساعات
          التداول الخاص بالوسيط، وعدم افتراض
          أن موعد الإغلاق الأسبوعي المعتاد
          ينطبق على جميع العطلات.

        </Paragraph>

        <Note title="ملاحظة مهمة">

          أداة ساعات الأسواق في بروكر العرب
          تعتمد حالياً على الجداول الاعتيادية
          وقواعد المناطق الزمنية، ولا تتضمن
          تقاويم العطلات والإغلاقات المبكرة
          والتوقفات الاستثنائية.

        </Note>

      </ArticleSection>

      {/* =====================================================
          18. MARKET HOURS TOOL
      ====================================================== */}

      <ArticleSection
        id="market-hours-tool"
        eyebrow="أدوات بروكر العرب"
        title="كيف تعرف ما إذا كان سوق الفوركس مفتوحاً الآن؟"
      >

        <Paragraph>

          توفر{" "}

          <InternalLink href={LINKS.marketHours}>

            أداة ساعات تداول الفوركس والأسواق العالمية

          </InternalLink>

          {" "}في بروكر العرب وسيلة لمتابعة
          مواعيد الأسواق حسب توقيت جهاز
          المستخدم أو المنطقة الزمنية التي
          يختارها.

        </Paragraph>

        <Paragraph>

          وتساعد الأداة على تجاوز مشكلة
          الجداول الثابتة التي قد تصبح غير
          دقيقة عندما تتغير قواعد التوقيت
          الصيفي أو عند الانتقال بين الدول.

        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">

          {[
            {
              title: "تحديد توقيت الجهاز",
              text: "تحويل المواعيد تلقائياً وفق إعدادات المنطقة الزمنية.",
            },
            {
              title: "اختيار الدولة",
              text: "عرض ساعات التداول وفق التوقيت المحلي للدولة المختارة.",
            },
            {
              title: "حالة السوق",
              text: "معرفة الحالة المحسوبة لسوق الفوركس حسب الجدول الأسبوعي.",
            },
            {
              title: "العداد التنازلي",
              text: "معرفة الوقت المتبقي حتى الافتتاح أو الإغلاق المجدول.",
            },
            {
              title: "جلسات الفوركس",
              text: "متابعة جلسات سيدني وطوكيو ولندن ونيويورك.",
            },
            {
              title: "خريطة التداول",
              text: "عرض فترات التداول اليومية وتداخل لندن ونيويورك.",
            },
          ].map((item, index) => (

            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#f7faff] p-3"
            >

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e7effb] text-[11px] font-black text-brand-600">

                {String(index + 1).padStart(2, "0")}

              </span>

              <div>

                <h4 className="text-[13px] font-black text-[#102747]">

                  {item.title}

                </h4>

                <p className="mt-1 text-[11px] leading-6 text-slate-500">

                  {item.text}

                </p>

              </div>

            </div>

          ))}

        </div>

        <MarketHoursCTA />

        <Paragraph>

          تستمد الأداة التوقيت المحلي من
          إعدادات المتصفح والجهاز، ولا تحتاج
          إلى الحصول على الموقع الجغرافي
          الدقيق للمستخدم.

          وتعتمد حالة السوق على الجدول الزمني
          المحسوب، وليس على اتصال مباشر
          بأنظمة تنفيذ الصفقات لدى الوسطاء.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          19. FOREX BROKER SELECTION
      ====================================================== */}

      <ArticleSection
        id="forex-brokers"
        eyebrow="اختيار شركة التداول"
        title="كيف تختار شركة فوركس تتناسب مع ساعات تداولك؟"
      >

        <Paragraph>

          لا يكفي اختيار شركة تداول لأنها
          تتيح الوصول إلى سوق الفوركس طوال
          أيام العمل.

          تختلف جودة تنفيذ الأوامر والتكاليف
          والأدوات المتاحة وشروط الحساب
          والتراخيص بين الشركات والكيانات
          التي تدير حسابات العملاء.

        </Paragraph>

        <Paragraph>

          ويجب أن ينظر المتداول إلى ساعات
          التداول الفعلية للأداة المالية
          التي يهتم بها، وإلى ظروف التنفيذ
          في الفترات التي يستخدم فيها
          استراتيجيته عادة.

        </Paragraph>

        <ArticleList
          items={[
            "التحقق من الترخيص والكيان القانوني الذي يدير الحساب.",
            "مراجعة مواصفات عقود العملات وساعات التداول.",
            "مقارنة متوسط السبريد والعمولات الفعلية.",
            "معرفة فترات التوقف اليومية والصيانة.",
            "مراجعة شروط التبييت والاحتفاظ بالصفقات.",
            "التحقق من سياسات تنفيذ الأوامر والانزلاق السعري.",
            "التأكد من توفر خدمات الوسيط في دولة المتداول.",
            "فهم حدود الحماية التنظيمية والرافعة المالية.",
          ]}
        />

        <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">

          {[
            {
              title: "تقييمات شركات التداول",
              href: LINKS.brokers,
              description: "استعراض تقييمات الوسطاء وشروط الحسابات.",
            },
            {
              title: "مقارنة شركات التداول",
              href: LINKS.compare,
              description: "مقارنة الوسطاء وفق المعايير التنظيمية والفنية.",
            },
            {
              title: "مقارنة حسابات التداول",
              href: LINKS.compareAccounts,
              description: "دراسة الاختلافات بين أنواع حسابات الفوركس.",
            },
            {
              title: "التحقق من تراخيص شركات التداول",
              href: LINKS.licenses,
              description: "مراجعة التراخيص والجهات الرقابية.",
            },
          ].map((item) => (

            <Link
              key={item.href}
              href={item.href}
              className="group rounded-[13px] border border-blue-100 bg-[#f3f7fd] p-3 transition hover:border-blue-300"
            >

              <h4 className="flex items-center justify-between gap-2 text-[13px] font-black leading-6 text-[#102747] group-hover:text-brand-600">

                {item.title}

                <span
                  aria-hidden="true"
                  className="shrink-0 text-brand-600"
                >

                  ←

                </span>

              </h4>

              <p className="mt-1 text-[11px] leading-6 text-slate-500">

                {item.description}

              </p>

            </Link>

          ))}

        </div>

        <Paragraph>

          وقبل إيداع الأموال لدى أي وسيط،
          ننصح بمراجعة دليل{" "}

          <InternalLink href={LINKS.scamBrokers}>

            كيفية كشف شركات التداول النصابة

          </InternalLink>

          {" "}والتحقق من بيانات الترخيص
          وهوية الشركة والموقع الإلكتروني
          الرسمي وشروط السحب.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          20. EDITORIAL CONCLUSION
      ====================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة التقرير"
        title="خلاصة فريق بروكر العرب حول ساعات تداول الفوركس"
      >

        <Paragraph>

          توفر الطبيعة الدولية لسوق الفوركس
          إمكانية متابعة العملات الأجنبية
          خلال معظم ساعات أيام العمل.

          إلا أن هذا الامتداد الزمني لا يعني
          أن ظروف التداول متساوية في جميع
          الجلسات، أو أن مجرد اختيار جلسة
          نشطة يكفي لتحقيق نتائج إيجابية.

        </Paragraph>

        <Paragraph>

          تتغير السيولة والتذبذب والتكاليف
          بحسب مشاركة المؤسسات المالية
          والأحداث الاقتصادية والأداة المالية
          والوسيط المستخدم.

          ولذلك فإن فهم ساعات التداول
          يساعد المتداول على تنظيم وقته
          ومراقبة الأحداث وتقدير مخاطر
          التنفيذ بصورة أفضل.

        </Paragraph>

        <div className="!my-6 rounded-[16px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-5">

          <h3 className="mb-3 text-[16px] font-black text-[#102747]">

            أهم ما ينبغي تذكره

          </h3>

          <ArticleList
            items={[
              "الافتتاح الأسبوعي المرجعي يوم الأحد الساعة 17:00 بتوقيت نيويورك.",
              "الإغلاق الأسبوعي المرجعي يوم الجمعة الساعة 17:00 بتوقيت نيويورك.",
              "التوقيت الصيفي يغير مواعيد الجلسات بالنسبة للمتداولين العرب.",
              "جلسات الفوركس ليست بورصات مستقلة ذات ساعات رسمية موحدة.",
              "تداخل لندن ونيويورك فترة مهمة لمراقبة نشاط العملات الرئيسية.",
              "ارتفاع النشاط لا يضمن ربحية التداول.",
              "ينبغي مراجعة ساعات التنفيذ الفعلية لدى شركة التداول.",
            ]}
          />

        </div>

        <SubHeading>

          مقالات وأبحاث مرتبطة بساعات التداول

        </SubHeading>

        <RelatedArticleLinks />

      </ArticleSection>

      {/* =====================================================
          21. FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="أسئلة شائعة حول مواعيد فتح وإغلاق سوق الفوركس"
      >

        <Paragraph>

          فيما يلي إجابات عن أبرز الأسئلة
          المتعلقة بساعات تداول العملات
          الأجنبية، ومواعيد افتتاح السوق
          وإغلاقه في الدول العربية، وجلسات
          التداول العالمية.

        </Paragraph>

        <div className="!my-6 rounded-[16px] border border-slate-200 bg-[#fcfdff] p-3 sm:p-6">

          {FAQs.map((faq) => (

            <FAQItem
              key={faq.question}
              question={faq.question}
            >

              {faq.answer}

            </FAQItem>

          ))}

        </div>

      </ArticleSection>

      {/* =====================================================
          22. METHODOLOGY AND SOURCES
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المصادر والشفافية"
        title="منهجية إعداد التقرير والمصادر المعتمدة"
      >

        <Paragraph>

          أعد فريق بروكر العرب هذا التقرير
          باستخدام مجموعة من المراجع
          الاقتصادية والوثائق المتعلقة
          بساعات التداول والمناطق الزمنية.

          ويعتمد التقرير على الفصل بين
          المواعيد الأسبوعية المرجعية
          لسوق العملات، وفترات نشاط
          المراكز المالية، والمواعيد
          الرسمية لبورصات الأسهم.

        </Paragraph>

        <ArticleList
          items={[
            "اعتماد الساعة 17:00 بتوقيت نيويورك مرجعاً للافتتاح والإغلاق الأسبوعي المعتاد.",
            "تحويل المواعيد وفق الفترات الموسمية في المناطق الزمنية المختلفة.",
            "استخدام تعريفات جلسات التداول المعتمدة في أداة ساعات الأسواق المالية.",
            "استخدام مراجعة بيانات BIS المنشورة في ديسمبر 2025 لحجم التداول العالمي.",
            "عرض أمثلة افتراضية للتكاليف والفجوات السعرية لأغراض تعليمية.",
            "عدم تقديم الجداول المرجعية على أنها بيانات سيولة لحظية أو نتائج لاختبار استراتيجيات التداول.",
          ]}
        />

        <SubHeading>

          المصادر والمراجع الرسمية

        </SubHeading>

        <ArticleSources />

        <div className="!mt-7 rounded-[13px] border border-amber-100 bg-amber-50/60 p-4 sm:p-5">

          <p className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            <strong className="text-[#102747]">

              إخلاء المسؤولية:

            </strong>

            {" "}أعد هذا التقرير لأغراض بحثية
            وتثقيفية فقط، ولا يمثل توصية
            استثمارية أو دعوة لشراء أو بيع
            العملات أو أي أداة مالية أخرى.

            وقد يؤدي التداول باستخدام الرافعة
            المالية إلى خسائر كبيرة، كما
            تختلف ساعات التنفيذ وظروف التداول
            باختلاف الوسيط والأداة المالية.

            لا تمثل أداة ساعات الأسواق اتصالاً
            مباشراً بأنظمة التداول، وقد يحصل
            بروكر العرب على مقابل من بعض
            روابط الإحالة التجارية في الموقع.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */