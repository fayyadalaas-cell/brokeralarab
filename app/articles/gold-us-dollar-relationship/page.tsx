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
   ARABIC ARTICLE — GOLD AND US DOLLAR RELATIONSHIP
========================================================= */

const SLUG = "gold-us-dollar-relationship";

const HERO_IMAGE =
  "/articles/gold-us-dollar-relationship.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const ARTICLE = {
  title:
    "العلاقة بين الذهب والدولار الأمريكي: كيف يؤثر الدولار على أسعار الذهب؟",

  seoTitle:
    "العلاقة بين الذهب والدولار الأمريكي وتأثير مؤشر DXY",

  shortTitle:
    "العلاقة بين الذهب والدولار الأمريكي",

  description:
    "تعرف على العلاقة بين الذهب والدولار الأمريكي وتأثير مؤشر DXY والفائدة والعوائد الحقيقية على أسعار الذهب، مع تحليل تاريخي يوضح متى يرتفع الذهب والدولار معاً.",

  heroDescription:
    "تحليل اقتصادي للعلاقة بين أسعار الذهب والدولار الأمريكي، يستعرض تأثير مؤشر الدولار DXY وأسعار الفائدة والتضخم والعوائد الحقيقية، مع أمثلة تاريخية وسيناريوهات تساعد على فهم تحركات الذهب عالمياً ومحلياً.",

  category: CATEGORY,

  subcategory: CATEGORY,

  author: "فريق بروكر العرب",

  published: "2026-11-30",

  modified: "2026-11-30",

  heroAlt:
    "العلاقة بين أسعار الذهب والدولار الأمريكي ومؤشر الدولار DXY والعوامل الاقتصادية المؤثرة في حركة الذهب",

  heroCaption:
    "تحليل بروكر العرب للعلاقة بين الذهب والدولار الأمريكي وتأثير السياسة النقدية والعوائد الحقيقية على أسعار المعدن النفيس.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldBrokers: "/best-brokers/gold",

  commoditiesBrokers: "/best-brokers/commodities",

  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  lowestSpread: "/lowest-spread-brokers",

  licenses: "/licenses#license-search",

  marketHours: "/tools/market-hours",

  riskCalculator: "/tools/risk-calculator",

  goldForecast:
    "/articles/gold-price-forecast-2027",

  goldInflation:
    "/articles/us-inflation-impact-on-gold",

  goldFed:
    "/articles/gold-reaction-fed-decisions",

  goldCrashes:
    "/articles/gold-price-crashes-history",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  goldHours:
    "/articles/best-time-to-trade-gold",

  forexHours:
    "/articles/forex-market-hours",
};

/* =========================================================
   OFFICIAL RESEARCH SOURCES
========================================================= */

const sources = [
  {
    title:
      "World Gold Council — Gold Tracks the Dollar as Rates Take a Back Seat",

    url:
      "https://www.gold.org/goldhub/research/investment-update-gold-tracks-dollar-rates-take-back-seat",

    description:
      "دراسة العلاقة بين الذهب والدولار وأسعار الفائدة وتغير قوة الارتباط عبر الزمن.",
  },
  {
    title:
      "ICE — Managing U.S. Dollar Risk in Uncertain Times",

    url:
      "https://www.ice.com/insights/indexation-and-etfs/managing-us-dollar-risk-in-uncertain_times",

    description:
      "منهجية مؤشر الدولار الأمريكي ومكوناته والأوزان النسبية للعملات الست.",
  },
  {
    title:
      "World Gold Council — Gold Demand Trends 2020",

    url:
      "https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-full-year-2020",

    description:
      "الأداء السنوي للذهب خلال أزمة كورونا والطلب الاستثماري.",
  },
  {
    title:
      "World Gold Council — December 2022 Market Commentary",

    url:
      "https://www.gold.org/goldhub/research/gold-market-commentary-december-2022",

    description:
      "تحليل أداء الذهب خلال عام ارتفاع الفائدة وقوة الدولار.",
  },
  {
    title:
      "World Gold Council — Gold Demand Trends 2023",

    url:
      "https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-full-year-2023",

    description:
      "الأداء السنوي للذهب في عام 2023 والعوامل المرتبطة بالطلب.",
  },
  {
    title:
      "World Gold Council — December 2024 Market Commentary",

    url:
      "https://www.gold.org/goldhub/research/gold-market-commentary-december-2024",

    description:
      "أداء الذهب خلال عام 2024 وتحليل العلاقة مع الدولار والعوائد الحقيقية.",
  },
  {
    title:
      "World Gold Council — December 2025 Market Commentary",

    url:
      "https://www.gold.org/goldhub/research/gold-market-commentary-december-2025",

    description:
      "أداء الذهب السنوي خلال 2025 وتحليل العوامل الاقتصادية والاستثمارية.",
  },
  {
    title:
      "World Gold Council — January 2025 Market Commentary",

    url:
      "https://www.gold.org/goldhub/research/gold-market-commentary-january-2025",

    description:
      "دراسة الارتباط المتحرك للعوائد الشهرية للذهب والدولار وعوائد السندات.",
  },
  {
    title:
      "World Gold Council — September 2026 Market Commentary",

    url:
      "https://www.gold.org/goldhub/research/gold-market-commentary-september-2026",

    description:
      "تحليل تأثير ارتفاع الدولار وعوائد السندات على الذهب خلال سبتمبر 2026.",
  },
  {
    title:
      "World Gold Council — November 2026 Weekly Markets Monitor",

    url:
      "https://www.gold.org/goldhub/gold-focus/2026/11/weekly-markets-monitor-waller-dollar",

    description:
      "تحليل قوة الدولار وتغير توقعات الفائدة والعوائد الحقيقية خلال نوفمبر 2026.",
  },
  {
    title:
      "FRED — 10-Year Treasury Inflation-Indexed Yield",

    url:
      "https://fred.stlouisfed.org/series/DFII10",

    description:
      "البيانات التاريخية للعائد الحقيقي على سندات الخزانة الأمريكية لأجل عشر سنوات.",
  },
  {
    title:
      "FRED — Nominal Broad U.S. Dollar Index",

    url:
      "https://fred.stlouisfed.org/series/DTWEXBGS",

    description:
      "مؤشر الدولار الواسع المرجح بالتجارة، وهو مؤشر مختلف عن DXY.",
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const ARTICLE_KEYWORDS = [
  "العلاقة بين الذهب والدولار الأمريكي",
  "علاقة الذهب بالدولار",
  "تأثير الدولار على أسعار الذهب",
  "العلاقة بين الذهب ومؤشر الدولار",
  "العلاقة بين الذهب ومؤشر DXY",
  "لماذا ينخفض الذهب عند ارتفاع الدولار",
  "هل يرتفع الذهب عند انخفاض الدولار",
  "متى يرتفع الذهب والدولار معاً",
  "العلاقة العكسية بين الذهب والدولار",
  "مؤشر الدولار الأمريكي DXY",
  "تأثير الفائدة الأمريكية على الذهب",
  "العوائد الحقيقية وأسعار الذهب",
  "تحليل الذهب والدولار",
  "تأثير الدولار على سعر الذهب في مصر",
  "سعر الذهب والعملات المحلية",
  "Gold and US Dollar Relationship",
  "Gold vs Dollar Index",
  "XAUUSD DXY Correlation",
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

  sources: sources.map((source) => ({
    title: source.title,
    url: source.url,
  })),

  about: [
    {
      "@type": "Thing",
      name: "Gold",
    },
    {
      "@type": "Thing",
      name: "United States Dollar",
    },
    {
      "@type": "Thing",
      name: "US Dollar Index",
    },
    {
      "@type": "Thing",
      name: "Gold Price",
    },
    {
      "@type": "Thing",
      name: "Real Interest Rates",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Inflation",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "summary",
    label: "العلاقة بين الذهب والدولار في سطور",
  },
  {
    id: "gold-dollar-relationship",
    label: "ما العلاقة بين الذهب والدولار؟",
  },
  {
    id: "why-gold-priced-in-dollars",
    label: "لماذا يرتبط سعر الذهب بالدولار؟",
  },
  {
    id: "dollar-index",
    label: "ما هو مؤشر الدولار DXY؟",
  },
  {
    id: "historical-relationship",
    label: "العلاقة التاريخية بين الذهب والدولار",
  },
  {
    id: "correlation",
    label: "معامل الارتباط بين الذهب والدولار",
  },
  {
    id: "both-rise",
    label: "متى يرتفع الذهب والدولار معاً؟",
  },
  {
    id: "interest-rates",
    label: "تأثير الفائدة والعوائد الحقيقية",
  },
  {
    id: "inflation",
    label: "تأثير التضخم على الذهب والدولار",
  },
  {
    id: "market-scenarios",
    label: "سيناريوهات حركة الذهب والدولار",
  },
  {
    id: "arab-currencies",
    label: "تأثير الدولار على الذهب في الدول العربية",
  },
  {
    id: "trading-analysis",
    label: "كيف تستخدم الدولار في تحليل الذهب؟",
  },
  {
    id: "conclusion",
    label: "تحليل وخلاصة بروكر العرب",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "sources",
    label: "المصادر والمنهجية",
  },
];

/* =========================================================
   BROKER GROUPS
========================================================= */

const GOLD_BROKERS = [
  "icmarkets",
  "exness",
  "xs",
];

const COMMODITIES_BROKERS = [
  "capital-com",
  "oneroyal",
  "pepperstone",
];

const BROKER_SLUGS = [
  ...GOLD_BROKERS,
  ...COMMODITIES_BROKERS,
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("brokers")
    .select(
      "slug, name, name_en, logo, rating"
    )
    .in("slug", BROKER_SLUGS)
    .eq("publication_status", "published")
    .eq("is_full_review", true);

  if (error) {
    console.error(
      "Gold dollar article brokers:",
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
   INTERNAL LINK COMPONENT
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
   COUNTRY FLAGS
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
        className="!m-0 !h-full !w-full object-contain"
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
   RESPONSIVE TABLES
   All cells centred on all screen sizes
========================================================= */

function DataTable({
  headers,
  rows,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  caption?: string;
}) {
  return (
    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="w-full overflow-hidden rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="rtl"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse !text-center text-[11px] sm:text-[13px]"
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className="whitespace-normal break-words px-1.5 py-3 !text-center align-middle font-black leading-5 text-[#173c68] sm:px-4 sm:py-3.5 sm:leading-6"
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
                className="border-b border-slate-100 transition-colors last:border-b-0 odd:bg-white even:bg-[#f5f8fb] hover:bg-blue-50/50"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-1.5 py-3 !text-center align-middle leading-5 sm:px-4 sm:py-3.5 sm:leading-7 ${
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

        <figcaption className="mt-2 !text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">

          {caption}

        </figcaption>

      )}

    </figure>
  );
}

/* =========================================================
   NUMERIC VALUE
========================================================= */

function Value({
  children,
  tone = "blue",
}: {
  children: ReactNode;
  tone?: "blue" | "green" | "red" | "gold";
}) {
  const colors = {
    blue: "text-[#174c96]",
    green: "text-emerald-700",
    red: "text-rose-700",
    gold: "text-amber-700",
  };

  return (
    <bdi
      dir="ltr"
      className={`font-black tabular-nums ${colors[tone]}`}
    >

      {children}

    </bdi>
  );
}

/* =========================================================
   BROKER SHOWCASE
   Fixed logo heights — aligned cards
========================================================= */

function BrokerShowcase({
  brokers,
  title,
  description,
  categoryHref,
  categoryLabel,
}: {
  brokers: ArticleBroker[];
  title: string;
  description: string;
  categoryHref: string;
  categoryLabel: string;
}) {
  return (
    <aside className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]">

      {/* HEADER */}

      <div className="border-b border-slate-200 px-3 py-3.5 sm:px-4">

        <div className="flex flex-wrap items-center justify-between gap-2">

          <h3 className="text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">

            {title}

          </h3>

          <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-slate-500">

            شركات مختارة — روابط تجارية

          </span>

        </div>

        <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

          {description}

        </p>

      </div>

      {/* BROKER CARDS */}

      {brokers.length > 0 && (

        <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-3">

          {brokers.map((broker) => {

            const name =
              broker.name_en ||
              broker.name ||
              broker.slug;

            return (

              <div
                key={broker.slug}
                className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm"
              >

                <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-stretch">

                  {/* FIXED LOGO AREA */}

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

                  {/* RATING */}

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

                      <span className="text-amber-500">

                        ★

                      </span>

                      {" "}من 5

                    </div>

                  </div>

                </div>

                {/* BROKER NAME */}

                <div
                  dir="ltr"
                  className="mt-2 text-center text-[13px] font-black text-[#102747]"
                >

                  {name}

                </div>

                {/* ALIGNED ACTION BUTTONS */}

                <div className="mt-auto grid grid-cols-2 gap-2 pt-3 sm:grid-cols-1 lg:grid-cols-2">

                  <Link
                    href={`/brokers/${broker.slug}`}
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] border border-slate-200 bg-white px-2 text-center text-[11px] font-black !text-[#102747] no-underline transition hover:bg-slate-50"
                  >

                    اقرأ التقييم

                  </Link>

                  <Link
                    href={`/brokers/${broker.slug}`}
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] bg-brand-600 px-2 text-center text-[11px] font-black !text-white no-underline transition hover:bg-brand-700"
                  >

                    تفاصيل الحسابات

                  </Link>

                </div>

              </div>

            );
          })}

        </div>

      )}

      {/* CATEGORY CTA */}

      <div className="px-3 pb-3">

        <Link
          href={categoryHref}
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-brand-500 to-brand-600 px-3 text-center text-[12px] font-black !text-white no-underline shadow-[0_8px_20px_rgba(37,99,235,0.15)] transition hover:opacity-90 sm:text-[13px]"
        >

          {categoryLabel}

          <span aria-hidden="true">←</span>

        </Link>

      </div>

      <div className="border-t border-slate-200 px-4 py-2.5 text-[10px] leading-5 text-slate-500">

        قد يحصل بروكر العرب على مقابل من بعض
        روابط الإحالة التجارية. تختلف المنتجات
        المتاحة وشروط التداول حسب الدولة والكيان
        القانوني الذي يدير الحساب.

      </div>

    </aside>
  );
}

/* =========================================================
   GOLD VS DOLLAR — CONCEPTUAL DIAGRAM
   Illustration only — not historical data
========================================================= */

function GoldDollarRelationshipChart() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-slate-200 bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 sm:p-5">

        <h3 className="text-[16px] font-black text-[#102747] sm:text-[20px]">

          العلاقة العكسية التقليدية بين الذهب والدولار

        </h3>

        <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

          نموذج توضيحي لحركة الأصلين في اتجاهين متعاكسين.

        </p>

      </div>

      <div className="p-3 sm:p-5">

        <svg
          viewBox="0 0 640 250"
          role="img"
          aria-label="رسم توضيحي غير تاريخي يبين ارتفاع الذهب بالتزامن مع انخفاض الدولار"
          className="mx-auto block h-auto w-full"
        >

          <defs>

            <linearGradient
              id="goldRelationshipGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#c99a30"
                stopOpacity="0.15"
              />

              <stop
                offset="100%"
                stopColor="#c99a30"
                stopOpacity="0"
              />

            </linearGradient>

          </defs>

          {[40, 80, 120, 160, 200].map(
            (y) => (

              <line
                key={y}
                x1="20"
                x2="620"
                y1={y}
                y2={y}
                stroke="#e2e8f0"
                strokeWidth="1"
              />

            )
          )}

          {[20, 120, 220, 320, 420, 520, 620].map(
            (x) => (

              <line
                key={x}
                x1={x}
                x2={x}
                y1="20"
                y2="220"
                stroke="#f1f5f9"
                strokeWidth="1"
              />

            )
          )}

          <path
            d="M20 183 L65 169 L110 185 L155 139 L200 150 L245 115 L290 132 L335 86 L380 100 L425 64 L470 79 L515 40 L565 53 L620 22 L620 220 L20 220 Z"
            fill="url(#goldRelationshipGradient)"
          />

          {/* GOLD LINE */}

          <path
            d="M20 183 L65 169 L110 185 L155 139 L200 150 L245 115 L290 132 L335 86 L380 100 L425 64 L470 79 L515 40 L565 53 L620 22"
            stroke="#c99a30"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* DOLLAR LINE */}

          <path
            d="M20 34 L65 51 L110 37 L155 82 L200 66 L245 103 L290 89 L335 135 L380 118 L425 158 L470 143 L515 183 L565 171 L620 207"
            stroke="#2563eb"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          <circle
            cx="620"
            cy="22"
            r="6"
            fill="#c99a30"
            stroke="white"
            strokeWidth="2"
          />

          <circle
            cx="620"
            cy="207"
            r="6"
            fill="#2563eb"
            stroke="white"
            strokeWidth="2"
          />

          <text
            x="20"
            y="242"
            fontSize="11"
            fill="#64748b"
          >

            Time →

          </text>

        </svg>

        {/* LEGEND */}

        <div className="mt-3 flex flex-wrap justify-center gap-5">

          <div className="flex items-center gap-2">

            <span className="h-2.5 w-6 rounded-full bg-[#c99a30]" />

            <span className="text-[11px] font-black text-[#102747] sm:text-[13px]">

              الذهب XAUUSD

            </span>

          </div>

          <div className="flex items-center gap-2">

            <span className="h-2.5 w-6 rounded-full bg-[#2563eb]" />

            <span className="text-[11px] font-black text-[#102747] sm:text-[13px]">

              مؤشر الدولار DXY

            </span>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500">

        رسم تعليمي يوضح مفهوم العلاقة العكسية.
        الخطوط لا تمثل أسعاراً أو عوائد تاريخية،
        ولا تعني أن الأصلين يتحركان دائماً بصورة متعاكسة.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   US DOLLAR INDEX — CURRENCY WEIGHTS
   Source: ICE
========================================================= */

const dollarIndexCurrencies = [
  {
    code: "eu",
    name: "اليورو",
    symbol: "EUR",
    weight: 57.6,
    color: "#2563eb",
  },
  {
    code: "jp",
    name: "الين الياباني",
    symbol: "JPY",
    weight: 13.6,
    color: "#0891b2",
  },
  {
    code: "gb",
    name: "الجنيه الإسترليني",
    symbol: "GBP",
    weight: 11.9,
    color: "#6366f1",
  },
  {
    code: "ca",
    name: "الدولار الكندي",
    symbol: "CAD",
    weight: 9.1,
    color: "#dc2626",
  },
  {
    code: "se",
    name: "الكرونة السويدية",
    symbol: "SEK",
    weight: 4.2,
    color: "#d97706",
  },
  {
    code: "ch",
    name: "الفرنك السويسري",
    symbol: "CHF",
    weight: 3.6,
    color: "#059669",
  },
];

function DollarIndexWeights() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-slate-200 bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 sm:p-5">

        <h3 className="text-[16px] font-black text-[#102747] sm:text-[20px]">

          مكونات مؤشر الدولار الأمريكي DXY

        </h3>

        <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

          الأوزان النسبية للعملات الست وفق منهجية ICE.

        </p>

      </div>

      <div className="p-4 sm:p-5">

        {/* STACKED WEIGHT BAR */}

        <div
          dir="ltr"
          className="flex h-[30px] overflow-hidden rounded-xl sm:h-[40px]"
        >

          {dollarIndexCurrencies.map((currency) => (

            <div
              key={currency.symbol}
              title={`${currency.symbol}: ${currency.weight}%`}
              style={{
                width: `${currency.weight}%`,
                backgroundColor: currency.color,
              }}
              className="flex items-center justify-center border-r border-white/40 last:border-r-0"
            >

              {currency.weight >= 10 && (

                <span className="text-[9px] font-black text-white sm:text-[11px]">

                  {currency.symbol}

                </span>

              )}

            </div>

          ))}

        </div>

        {/* CURRENCY BREAKDOWN */}

        <div className="mt-5 space-y-3">

          {dollarIndexCurrencies.map((currency) => (

            <div
              key={currency.symbol}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_46px] items-center gap-2 sm:grid-cols-[170px_minmax(0,1fr)_65px]"
            >

              <div className="flex min-w-0 items-center gap-2">

                <CountryFlag
                  code={currency.code}
                  className="!h-[16px] !w-[24px] sm:!h-[20px] sm:!w-[30px]"
                />

                <div className="min-w-0">

                  <span className="block text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]">

                    {currency.name}

                  </span>

                  <span
                    dir="ltr"
                    className="block text-right text-[9px] font-bold text-slate-400"
                  >

                    {currency.symbol}

                  </span>

                </div>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-100 sm:h-4">

                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${currency.weight}%`,
                    backgroundColor: currency.color,
                  }}
                />

              </div>

              <div
                dir="ltr"
                className="text-center text-[11px] font-black tabular-nums text-[#102747] sm:text-[13px]"
              >

                {currency.weight.toFixed(1)}%

              </div>

            </div>

          ))}

        </div>

        <div className="mt-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 text-center">

          <div
            dir="ltr"
            className="text-[28px] font-black leading-none text-brand-600 sm:text-[34px]"
          >

            57.6%

          </div>

          <div className="mt-2 text-[11px] font-bold leading-6 text-[#102747]">

            وزن اليورو وحده في مؤشر الدولار الأمريكي

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500">

        المصدر: ICE، منهجية مؤشر الدولار الأمريكي USDX.
        الأوزان ثابتة ضمن تركيبة المؤشر المستخدمة هنا.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   HISTORICAL GOLD PERFORMANCE
   Published annual gold returns — WGC
========================================================= */

const historicalGoldReturns = [
  {
    year: "2020",
    value: 25,
    display: "+25%",
    approximate: true,
  },
  {
    year: "2023",
    value: 15,
    display: "+15%",
    approximate: true,
  },
  {
    year: "2024",
    value: 25.5,
    display: "+25.5%",
    approximate: false,
  },
  {
    year: "2025",
    value: 67,
    display: "+67%",
    approximate: true,
  },
];

function HistoricalGoldChart() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-slate-200 bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 sm:p-5">

        <h3 className="text-[16px] font-black text-[#102747] sm:text-[20px]">

          أداء الذهب بالدولار خلال سنوات مختارة

        </h3>

        <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

          العوائد السنوية وفق تقارير مجلس الذهب العالمي.

        </p>

      </div>

      <div className="p-4 sm:p-6">

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-3 text-center sm:p-5">

            <span className="text-[11px] font-bold text-slate-500">

              أداء الذهب 2024

            </span>

            <div
              dir="ltr"
              className="mt-2 text-[28px] font-black leading-none text-amber-700 sm:text-[40px]"
            >

              +25.5%

            </div>

          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-5">

            <span className="text-[11px] font-bold text-slate-500">

              أداء الذهب 2025 تقريباً

            </span>

            <div
              dir="ltr"
              className="mt-2 text-[28px] font-black leading-none text-emerald-700 sm:text-[40px]"
            >

              +67%

            </div>

          </div>

        </div>

        <div className="mt-6 space-y-4">

          {historicalGoldReturns.map((item) => (

            <div
              key={item.year}
              dir="ltr"
              className="grid grid-cols-[42px_minmax(0,1fr)_58px] items-center gap-2 sm:grid-cols-[55px_minmax(0,1fr)_75px]"
            >

              <span className="text-[12px] font-black text-[#102747]">

                {item.year}

              </span>

              <div className="h-[28px] overflow-hidden rounded-md bg-slate-100 sm:h-[36px]">

                <div
                  className={`h-full rounded-md ${
                    item.year === "2025"
                      ? "bg-gradient-to-r from-[#b88625] to-[#e0b752]"
                      : "bg-[#d7b66a]"
                  }`}
                  style={{
                    width: `${(item.value / 70) * 100}%`,
                  }}
                />

              </div>

              <span className="text-center text-[12px] font-black tabular-nums text-amber-700 sm:text-[14px]">

                {item.approximate ? "≈" : ""}
                {item.display}

              </span>

            </div>

          ))}

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        المصدر: تقارير مجلس الذهب العالمي للأعوام
        2020 و2023 و2024 و2025.
        يعرض الرسم سنوات مختارة وليس سلسلة سنوية
        متصلة، ولا يقيس معامل الارتباط مع الدولار.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   CORRELATION EXPLANATION
========================================================= */

function CorrelationScale() {
  return (
    <figure className="!my-6 overflow-hidden rounded-[16px] border border-slate-200 bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] px-4 py-3.5">

        <h3 className="text-[15px] font-black text-[#102747] sm:text-[18px]">

          كيف نقرأ معامل الارتباط؟

        </h3>

      </div>

      <div className="p-4 sm:p-5">

        <div
          dir="ltr"
          className="h-4 rounded-full bg-gradient-to-r from-[#d19d35] via-[#e2e8f0] to-[#2563eb]"
        />

        <div
          dir="ltr"
          className="mt-2 flex justify-between text-[10px] font-black tabular-nums text-[#102747] sm:text-[12px]"
        >

          <span>−1</span>

          <span>−0.5</span>

          <span>0</span>

          <span>+0.5</span>

          <span>+1</span>

        </div>

        <div
          dir="ltr"
          className="mt-5 grid grid-cols-3 gap-2"
        >

          <div
            dir="rtl"
            className="rounded-xl border border-amber-100 bg-amber-50/70 p-2.5 text-center"
          >

            <div className="text-[12px] font-black text-amber-700">

              ارتباط عكسي

            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600">

              ميل للتحرك في اتجاهين مختلفين

            </div>

          </div>

          <div
            dir="rtl"
            className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center"
          >

            <div className="text-[12px] font-black text-slate-600">

              قرب الصفر

            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600">

              ارتباط خطي محدود

            </div>

          </div>

          <div
            dir="rtl"
            className="rounded-xl border border-blue-100 bg-blue-50 p-2.5 text-center"
          >

            <div className="text-[12px] font-black text-brand-600">

              ارتباط طردي

            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600">

              ميل للتحرك في الاتجاه نفسه

            </div>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500">

        مقياس توضيحي لمعامل ارتباط بيرسون،
        وليس قياساً حالياً لمعامل ارتباط الذهب والدولار.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   ECONOMIC SCENARIOS
========================================================= */

const scenarios = [
  {
    dollar: "ارتفاع",
    dollarDirection: "↑",
    dollarColor: "text-emerald-700",

    yields: "ارتفاع",
    yieldsDirection: "↑",
    yieldsColor: "text-emerald-700",

    result: "ضغوط هبوطية محتملة",
    resultColor: "text-rose-700",

    background:
      "border-rose-100 bg-rose-50/50",

    description:
      "ارتفاع الدولار والعوائد الحقيقية قد يقلل جاذبية الذهب نسبياً ويزيد تكلفة الفرصة البديلة للاحتفاظ به.",
  },
  {
    dollar: "انخفاض",
    dollarDirection: "↓",
    dollarColor: "text-rose-700",

    yields: "انخفاض",
    yieldsDirection: "↓",
    yieldsColor: "text-rose-700",

    result: "دعم محتمل لأسعار الذهب",
    resultColor: "text-emerald-700",

    background:
      "border-emerald-100 bg-emerald-50/50",

    description:
      "ضعف الدولار وتراجع العوائد الحقيقية قد يجعلان الذهب أكثر جاذبية للمستثمرين.",
  },
  {
    dollar: "ارتفاع",
    dollarDirection: "↑",
    dollarColor: "text-emerald-700",

    yields: "انخفاض",
    yieldsDirection: "↓",
    yieldsColor: "text-rose-700",

    result: "إشارات اقتصادية متعارضة",
    resultColor: "text-amber-700",

    background:
      "border-amber-100 bg-amber-50/50",

    description:
      "قوة الدولار قد تضغط على الذهب، بينما يمكن لانخفاض العوائد الحقيقية أن يدعم الطلب عليه.",
  },
  {
    dollar: "انخفاض",
    dollarDirection: "↓",
    dollarColor: "text-rose-700",

    yields: "ارتفاع",
    yieldsDirection: "↑",
    yieldsColor: "text-emerald-700",

    result: "إشارات اقتصادية متعارضة",
    resultColor: "text-amber-700",

    background:
      "border-amber-100 bg-amber-50/50",

    description:
      "ضعف الدولار قد يدعم الذهب، لكن ارتفاع العوائد الحقيقية قد يزيد جاذبية الأصول المدرة للعائد.",
  },
];

function ScenarioCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {scenarios.map((scenario, index) => (

        <article
          key={index}
          className={`flex min-w-0 flex-col rounded-[15px] border p-3.5 sm:p-4 ${scenario.background}`}
        >

          <div className="flex items-center justify-between">

            <span className="text-[11px] font-black text-[#102747]">

              السيناريو {index + 1}

            </span>

            <span className="text-[20px] font-black text-slate-300">

              {String(index + 1).padStart(2, "0")}

            </span>

          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">

            <div className="rounded-xl border border-white bg-white/90 p-3 text-center">

              <div className="text-[10px] font-bold text-slate-500">

                مؤشر الدولار

              </div>

              <div className={`mt-1 text-[23px] font-black leading-none ${scenario.dollarColor}`}>

                {scenario.dollarDirection}

              </div>

              <div className={`mt-1 text-[12px] font-black ${scenario.dollarColor}`}>

                {scenario.dollar}

              </div>

            </div>

            <div className="rounded-xl border border-white bg-white/90 p-3 text-center">

              <div className="text-[10px] font-bold text-slate-500">

                العوائد الحقيقية

              </div>

              <div className={`mt-1 text-[23px] font-black leading-none ${scenario.yieldsColor}`}>

                {scenario.yieldsDirection}

              </div>

              <div className={`mt-1 text-[12px] font-black ${scenario.yieldsColor}`}>

                {scenario.yields}

              </div>

            </div>

          </div>

          <div className={`mt-3 text-center text-[13px] font-black ${scenario.resultColor}`}>

            {scenario.result}

          </div>

          <p className="!mb-0 mt-2 flex-1 text-[11px] leading-7 text-slate-600 sm:text-[12px]">

            {scenario.description}

          </p>

        </article>

      ))}

    </div>
  );
}

/* =========================================================
   LOCAL GOLD PRICE — HYPOTHETICAL EXAMPLE
========================================================= */

function LocalGoldPriceExample() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-slate-200 bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4">

        <h3 className="text-[16px] font-black text-[#102747] sm:text-[19px]">

          كيف يرتفع الذهب محلياً رغم انخفاضه عالمياً؟

        </h3>

      </div>

      <div className="p-4 sm:p-5">

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-rose-100 bg-rose-50 p-3 text-center sm:p-5">

            <div className="text-[11px] font-bold text-slate-500">

              سعر الذهب عالمياً

            </div>

            <div
              dir="ltr"
              className="mt-2 text-[30px] font-black leading-none text-rose-700 sm:text-[40px]"
            >

              −5%

            </div>

          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-5">

            <div className="text-[11px] font-bold text-slate-500">

              الدولار مقابل العملة المحلية

            </div>

            <div
              dir="ltr"
              className="mt-2 text-[30px] font-black leading-none text-emerald-700 sm:text-[40px]"
            >

              +10%

            </div>

          </div>

        </div>

        <div
          dir="ltr"
          className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-center text-[13px] font-black tabular-nums text-[#102747] sm:text-[17px]"
        >

          (0.95 × 1.10 − 1) × 100

        </div>

        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">

          <div className="text-[12px] font-bold text-emerald-700">

            التغير النظري في سعر الذهب محلياً

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[36px] font-black leading-none text-emerald-700 sm:text-[48px]"
          >

            +4.5%

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500">

        مثال حسابي افتراضي يوضح أثر سعر الصرف،
        قبل المصنعية والضرائب والرسوم وفروق التسعير المحلية.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   FAQ
========================================================= */

const FAQs = [
  {
    question:
      "ما العلاقة بين الذهب والدولار الأمريكي؟",

    answer:
      "يميل الذهب والدولار إلى التحرك بصورة عكسية في كثير من الفترات، لأن قوة الدولار قد تزيد تكلفة الذهب بالنسبة لحائزي العملات الأخرى. لكن العلاقة ليست ثابتة، وتتأثر بالفائدة والعوائد الحقيقية والطلب الاستثماري والمخاطر الاقتصادية.",
  },
  {
    question:
      "هل ينخفض الذهب دائماً عند ارتفاع الدولار؟",

    answer:
      "لا. قد يرتفع الذهب بالتزامن مع ارتفاع الدولار عندما يكون الطلب على الملاذات الآمنة أو مشتريات البنوك المركزية أو التدفقات الاستثمارية أقوى من التأثير السلبي لارتفاع العملة الأمريكية.",
  },
  {
    question:
      "لماذا يرتفع الذهب عندما ينخفض الدولار؟",

    answer:
      "قد يجعل ضعف الدولار الذهب أقل تكلفة بالنسبة لحائزي العملات الأخرى عند ثبات سعره بالدولار، وقد يتزامن أيضاً مع انخفاض العوائد أو تغير توقعات السياسة النقدية، مما يدعم الطلب على الذهب.",
  },
  {
    question:
      "ما هو مؤشر الدولار DXY؟",

    answer:
      "هو مؤشر يقيس قيمة الدولار الأمريكي مقابل سلة من ست عملات رئيسية، تشمل اليورو والين الياباني والجنيه الإسترليني والدولار الكندي والكرونة السويدية والفرنك السويسري.",
  },
  {
    question:
      "هل يمكن تحليل الذهب باستخدام مؤشر الدولار وحده؟",

    answer:
      "لا يكفي مؤشر الدولار وحده لتحليل الذهب. ينبغي النظر أيضاً إلى العوائد الحقيقية وتوقعات الفائدة والطلب الاستثماري ومشتريات البنوك المركزية والمخاطر الجيوسياسية وظروف السوق.",
  },
  {
    question:
      "ما معامل الارتباط بين الذهب والدولار؟",

    answer:
      "لا توجد قيمة ثابتة لمعامل الارتباط. تتغير النتيجة بحسب الفترة الزمنية وتكرار البيانات والمؤشر المستخدم. وينبغي حساب الارتباط بين العوائد المتزامنة بدلاً من افتراض علاقة عكسية دائمة.",
  },
  {
    question:
      "متى يرتفع الذهب والدولار معاً؟",

    answer:
      "قد يحدث ذلك خلال بعض الأزمات المالية والجيوسياسية، عندما يرتفع الطلب على الدولار لأغراض السيولة والتمويل، بينما يتزايد الطلب على الذهب لأغراض التحوط أو تنويع الأصول.",
  },
  {
    question:
      "كيف تؤثر أسعار الفائدة الأمريكية على الذهب؟",

    answer:
      "قد يزيد ارتفاع العوائد الحقيقية على السندات تكلفة الفرصة البديلة للاحتفاظ بالذهب، لأنه لا يدفع فائدة دورية. لكن أثر قرارات الفائدة يعتمد أيضاً على توقعات السوق والتضخم والدولار والطلب على الذهب.",
  },
  {
    question:
      "هل ارتفاع التضخم يؤدي دائماً إلى ارتفاع الذهب؟",

    answer:
      "ليس بالضرورة. قد يدعم التضخم الطلب على الذهب، لكن إذا أدى إلى ارتفاع توقعات الفائدة والعوائد الحقيقية وقوة الدولار، فقد يتعرض الذهب لضغوط هبوطية على المدى القصير.",
  },
  {
    question:
      "ما الفرق بين XAUUSD ومؤشر الدولار؟",

    answer:
      "يمثل XAUUSD سعر الذهب مقوماً بالدولار الأمريكي، بينما يقيس DXY قيمة الدولار مقابل سلة محددة من العملات. وهما ليسا مقياسين متماثلين.",
  },
  {
    question:
      "هل ارتفاع الدولار يرفع سعر الذهب في مصر؟",

    answer:
      "قد يرتفع سعر الذهب بالجنيه المصري عندما يرتفع سعر صرف الدولار مقابل الجنيه، حتى إذا كان سعر الذهب بالدولار مستقراً أو منخفضاً بدرجة محدودة. وتتأثر الأسعار المحلية أيضاً بالمصنعية والرسوم وظروف العرض والطلب.",
  },
  {
    question:
      "هل ينطبق تأثير الدولار على السلع الأخرى؟",

    answer:
      "يمكن أن تؤثر قوة الدولار على السلع المسعرة بالدولار مثل النفط والفضة والنحاس، لكن لكل سلعة عوامل عرض وطلب خاصة بها، ولذلك تختلف قوة العلاقة واتجاهها عبر الزمن.",
  },
];

/* =========================================================
   OFFICIAL SOURCE CARDS
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2">

      {sources.map((source, index) => (

        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 items-start gap-3 rounded-[12px] border border-slate-200 bg-[#fbfdff] p-3 no-underline transition hover:border-blue-300 hover:bg-blue-50/40 sm:p-4"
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
              className="break-words text-right text-[11px] font-black leading-6 text-brand-600 sm:text-[13px]"
            >

              {source.title}

            </div>

            <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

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
   MAIN ARTICLE PAGE
========================================================= */

export default async function GoldDollarRelationshipPage() {

  const brokers = await getArticleBrokers();

  const goldBrokerGroup = selectBrokerGroup(
    brokers,
    GOLD_BROKERS
  );

  const commoditiesBrokerGroup = selectBrokerGroup(
    brokers,
    COMMODITIES_BROKERS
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

            ترتبط أسعار الذهب والدولار الأمريكي
            بعلاقة عكسية في كثير من الفترات؛
            فعندما تزداد قوة الدولار، قد يتعرض
            الذهب لضغوط هبوطية، بينما يمكن
            أن يدعم ضعف الدولار ارتفاع أسعار
            المعدن النفيس.

            لكن هذه العلاقة ليست قاعدة ثابتة،
            ولا يكفي ارتفاع الدولار وحده للتنبؤ
            بانخفاض الذهب.

          </Paragraph>

          <Paragraph>

            فقد ارتفع الذهب بنسبة 25.5% خلال
            عام 2024 وفق بيانات مجلس الذهب
            العالمي، رغم قوة الدولار خلال العام.
            وفي فترات أخرى، ساهم ارتفاع الدولار
            والعوائد الأمريكية في الضغط على
            أسعار الذهب.

            وتوضح هذه الاختلافات أهمية النظر
            إلى الصورة الاقتصادية الكاملة،
            وليس إلى مؤشر الدولار بمعزل عن
            العوامل الأخرى.

          </Paragraph>

          <Paragraph>

            يستعرض فريق بروكر العرب في هذا
            التقرير طبيعة العلاقة بين الذهب
            والدولار الأمريكي، وكيفية قراءة مؤشر
            الدولار DXY، وتأثير الفائدة والتضخم
            والعوائد الحقيقية، مع أمثلة تاريخية
            وسيناريوهات توضح أثر هذه العوامل
            على أسعار الذهب عالمياً وفي الدول
            العربية.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          01. QUICK SUMMARY
      ====================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="ملخص التقرير"
        title="العلاقة بين الذهب والدولار الأمريكي في سطور"
      >

        <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-3">

          {[
            {
              value: "XAUUSD",
              title: "سعر الذهب",
              note: "الذهب مقوماً بالدولار الأمريكي",
              color: "text-amber-700",
              background:
                "border-amber-100 bg-amber-50/60",
            },
            {
              value: "DXY",
              title: "مؤشر الدولار",
              note: "قوة الدولار مقابل ست عملات",
              color: "text-brand-600",
              background:
                "border-blue-100 bg-[#edf4fc]",
            },
            {
              value: "57.6%",
              title: "وزن اليورو",
              note: "أكبر مكونات مؤشر الدولار",
              color: "text-brand-600",
              background:
                "border-blue-100 bg-[#f3f7fd]",
            },
            {
              value: "+25.5%",
              title: "أداء الذهب 2024",
              note: "مثال على عدم ثبات العلاقة العكسية",
              color: "text-emerald-700",
              background:
                "border-emerald-100 bg-emerald-50",
            },
          ].map((item) => (

            <div
              key={item.title}
              className={`rounded-[14px] border p-3 text-center sm:p-5 ${item.background}`}
            >

              <div
                dir="ltr"
                className={`text-[24px] font-black leading-none tabular-nums sm:text-[34px] ${item.color}`}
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
            "العلاقة العكسية بين الذهب والدولار شائعة، لكنها ليست ثابتة.",
            "ارتفاع الدولار قد يزيد تكلفة الذهب لحائزي العملات الأخرى.",
            "العوائد الحقيقية على السندات من أهم العوامل المكملة لتحليل الذهب.",
            "قد يرتفع الذهب والدولار معاً خلال بعض الأزمات.",
            "مؤشر DXY لا يقيس الدولار مقابل جميع العملات العالمية.",
            "سعر الذهب المحلي يتأثر بالسعر العالمي وسعر صرف العملة المحلية.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          02. GOLD AND DOLLAR RELATIONSHIP
      ====================================================== */}

      <ArticleSection
        id="gold-dollar-relationship"
        eyebrow="العلاقة الاقتصادية"
        title="ما العلاقة بين الذهب والدولار الأمريكي؟"
      >

        <Paragraph>

          يتداول الذهب في الأسواق الدولية
          باستخدام الدولار الأمريكي باعتباره
          إحدى أهم عملات التسعير والتسوية.

          ونتيجة لذلك تؤثر تغيرات قيمة الدولار
          على تكلفة شراء الذهب بالنسبة
          للمستثمرين الذين يحتفظون بعملات أخرى.

          كما قد تعكس تحركات الدولار تغيراً
          في توقعات أسعار الفائدة والسيولة
          العالمية والطلب على الأصول الأمريكية.

        </Paragraph>

        <GoldDollarRelationshipChart />

        <SubHeading>

          ماذا يحدث للذهب عندما يرتفع الدولار؟

        </SubHeading>

        <Paragraph>

          عندما ترتفع قيمة الدولار مقابل
          العملات الأخرى، يصبح شراء الكمية
          نفسها من الذهب أكثر تكلفة بالنسبة
          لحائزي تلك العملات، بافتراض ثبات
          السعر العالمي للذهب بالدولار.

          وقد يؤدي ذلك إلى تراجع جزء من
          الطلب أو زيادة الضغوط على السعر.

        </Paragraph>

        <SubHeading>

          ماذا يحدث للذهب عندما ينخفض الدولار؟

        </SubHeading>

        <Paragraph>

          قد يصبح الذهب أقل تكلفة بالنسبة
          للمستثمرين الذين تحسنت قيمة عملاتهم
          أمام الدولار.

          وقد يتزامن ضعف الدولار أيضاً مع
          تراجع العوائد الأمريكية أو تغير
          توقعات السياسة النقدية، مما يوفر
          دعماً إضافياً للذهب.

        </Paragraph>

        <DataTable
          headers={[
            "حركة الدولار",
            "التأثير التقليدي المحتمل",
          ]}
          rows={[
            [
              <Value tone="green">ارتفاع الدولار ↑</Value>,
              "ضغوط هبوطية على الذهب",
            ],
            [
              <Value tone="red">انخفاض الدولار ↓</Value>,
              "دعم لأسعار الذهب",
            ],
            [
              "استقرار الدولار",
              "زيادة أهمية العوامل الاقتصادية الأخرى",
            ],
          ]}
          caption="تفترض العلاقة التقليدية ثبات العوامل الأخرى، وهو افتراض لا يتحقق دائماً في الأسواق."
        />

        <Note title="العلاقة العكسية ليست إشارة تداول مستقلة">

          انخفاض الدولار لا يضمن ارتفاع الذهب،
          كما أن ارتفاعه لا يضمن هبوط المعدن
          النفيس. فالأسواق تستجيب في الوقت
          نفسه لمجموعة من العوامل الاقتصادية
          والاستثمارية المتغيرة.

        </Note>

      </ArticleSection>

      {/* =====================================================
          03. GOLD PRICING IN US DOLLARS
      ====================================================== */}

      <ArticleSection
        id="why-gold-priced-in-dollars"
        eyebrow="التسعير العالمي"
        title="لماذا يرتبط سعر الذهب بالدولار الأمريكي؟"
      >

        <Paragraph>

          يحتل الدولار دوراً مركزياً في
          التجارة الدولية والأسواق المالية
          وتسعير السلع العالمية.

          وتستخدم الأسواق سعر أونصة الذهب
          بالدولار مرجعاً واسع الانتشار،
          بينما تحول الأسعار إلى العملات
          المحلية وفق أسعار الصرف.

        </Paragraph>

        <Paragraph>

          ولهذا لا يقتصر تأثير الدولار
          على المستثمر الأمريكي، وإنما يمتد
          إلى المشترين والمستثمرين في أوروبا
          وآسيا والشرق الأوسط وغيرها.

        </Paragraph>

        <SubHeading>

          مثال على تأثير قوة الدولار في تكلفة شراء الذهب

        </SubHeading>

        <Paragraph>

          لنفترض أن سعر أونصة الذهب يبلغ
          3,000 دولار في مثال تعليمي افتراضي،
          وأن سعر صرف اليورو مقابل الدولار
          انخفض من 1.10 إلى 1.00 دولار لكل يورو.

          مع ثبات سعر الذهب بالدولار، ستتغير
          تكلفة الأونصة بالنسبة للمشتري الأوروبي.

        </Paragraph>

        <DataTable
          headers={[
            "العنصر",
            "قبل ارتفاع الدولار",
            "بعد ارتفاع الدولار",
          ]}
          rows={[
            [
              "الذهب بالدولار",
              <Value>$3,000</Value>,
              <Value>$3,000</Value>,
            ],
            [
              "EUR/USD",
              <Value>1.10</Value>,
              <Value>1.00</Value>,
            ],
            [
              "الذهب باليورو",
              <Value>€2,727.27</Value>,
              <Value tone="gold">€3,000</Value>,
            ],
          ]}
          caption="مثال افتراضي يفترض ثبات سعر الذهب بالدولار، قبل تكاليف المعاملات."
        />

        <div className="!my-5 rounded-[14px] border border-amber-100 bg-amber-50/60 p-4 text-center">

          <div className="text-[11px] font-bold text-slate-500">

            الارتفاع النظري في تكلفة الذهب باليورو

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[32px] font-black leading-none text-amber-700 sm:text-[40px]"
          >

            +10%

          </div>

        </div>

        <Paragraph>

          يوضح المثال أن سعر الذهب قد يبقى
          ثابتاً بالدولار، بينما يرتفع بالعملات
          الأخرى نتيجة تغير أسعار الصرف.

          وهذه إحدى القنوات التي يمكن من
          خلالها لقوة الدولار التأثير على
          الطلب العالمي على الذهب.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          04. US DOLLAR INDEX
      ====================================================== */}

      <ArticleSection
        id="dollar-index"
        eyebrow="مؤشرات الأسواق العالمية"
        title="ما هو مؤشر الدولار الأمريكي DXY وعلاقته بالذهب؟"
      >

        <Paragraph>

          مؤشر الدولار الأمريكي، المعروف
          بالرمز DXY أو USDX، هو مقياس لقيمة
          الدولار مقابل سلة محددة من ست
          عملات رئيسية.

          يستخدمه المتداولون والمحللون لمتابعة
          الاتجاه العام للدولار وفهم بعض
          التحركات المرتبطة بالذهب والعملات
          والسلع العالمية.

        </Paragraph>

        <DollarIndexWeights />

        <Paragraph>

          يمثل اليورو وحده 57.6% من وزن
          المؤشر، ولذلك قد تؤدي تحركات العملة
          الأوروبية إلى تغيرات ملحوظة في DXY،
          حتى عندما لا يتحرك الدولار بالاتجاه
          نفسه مقابل جميع العملات الأخرى.

        </Paragraph>

        <SubHeading>

          الفرق بين DXY ومؤشر الدولار الواسع

        </SubHeading>

        <DataTable
          headers={[
            "المؤشر",
            "ما الذي يقيسه؟",
          ]}
          rows={[
            [
              <Value>DXY / USDX</Value>,
              "الدولار مقابل سلة ثابتة من ست عملات رئيسية.",
            ],
            [
              "مؤشر الدولار الواسع",
              "الدولار مقابل مجموعة أوسع من العملات بأوزان مرتبطة بالتجارة.",
            ],
            [
              <Value>EUR/USD</Value>,
              "سعر صرف اليورو مقابل الدولار فقط.",
            ],
            [
              <Value tone="gold">XAU/USD</Value>,
              "سعر الذهب مقوماً بالدولار الأمريكي.",
            ],
          ]}
        />

        <Paragraph>

          ويجب الانتباه إلى أن مؤشر الدولار
          الواسع الصادر عن الاحتياطي الفيدرالي
          والمتاح عبر FRED ليس هو مؤشر DXY
          الذي توفره ICE.

          قد يتشابهان في بعض الاتجاهات، لكن
          اختلاف العملات والأوزان قد يؤدي
          إلى اختلاف الأداء ومعاملات الارتباط.

        </Paragraph>

        <Note title="اختيار المؤشر الصحيح">

          عند دراسة العلاقة الإحصائية بين
          الذهب والدولار، يجب تحديد مؤشر
          الدولار المستخدم بدقة، وعدم استخدام
          بيانات مؤشر مختلف تحت اسم DXY.

        </Note>

      </ArticleSection>

      {/* =====================================================
          05. HISTORICAL GOLD AND DOLLAR RELATIONSHIP
      ====================================================== */}

      <ArticleSection
        id="historical-relationship"
        eyebrow="البيانات التاريخية"
        title="العلاقة التاريخية بين الذهب والدولار الأمريكي"
      >

        <Paragraph>

          توضح التقارير التاريخية أن أداء
          الذهب لا يعتمد على الدولار وحده.

          ففي بعض السنوات ارتفع الذهب مع ضعف
          العملة الأمريكية، بينما استطاع
          تحقيق مكاسب في سنوات شهدت قوة
          الدولار أو ارتفاع أسعار الفائدة.

          وتساعد مقارنة هذه الفترات على فهم
          حدود العلاقة العكسية التقليدية.

        </Paragraph>

        <HistoricalGoldChart />

        <SubHeading>

          2020: أزمة كورونا والطلب الاستثماري

        </SubHeading>

        <Paragraph>

          حقق الذهب مكاسب تقارب 25% خلال
          عام 2020 وفق مجلس الذهب العالمي.

          جاءت هذه المكاسب في بيئة اتسمت
          بالاضطرابات الاقتصادية والتحفيز
          النقدي وانخفاض أسعار الفائدة
          وزيادة الطلب الاستثماري.

          لكن الأزمة شهدت أيضاً فترات من
          الطلب المرتفع على الدولار، مما
          يوضح أن تأثير السيولة والتحوط قد
          يتغير خلال مراحل الأزمة نفسها.

        </Paragraph>

        <SubHeading>

          2022: قوة الدولار وارتفاع أسعار الفائدة

        </SubHeading>

        <Paragraph>

          شهد عام 2022 تشديداً نقدياً أمريكياً
          وارتفاعاً ملحوظاً في الدولار،
          وهي ظروف شكلت ضغوطاً على الذهب
          خلال أجزاء من العام.

          ومع ذلك، أنهى الذهب العام بمكاسب
          طفيفة وفق التقرير السنوي لمجلس
          الذهب العالمي، مستفيداً من تغير
          ظروف السوق وعوامل الطلب الأخرى.

        </Paragraph>

        <SubHeading>

          2023: المخاطر المالية والطلب على الذهب

        </SubHeading>

        <Paragraph>

          ارتفع الذهب بنحو 15% خلال عام
          2023، وأنهى العام عند مستوى
          مرجعي تجاوز 2,078 دولاراً للأونصة.

          وتزامن ذلك مع مخاوف اقتصادية
          ومصرفية وتغير توقعات السياسة
          النقدية واستمرار الطلب على الذهب
          من فئات مختلفة من المستثمرين.

        </Paragraph>

        <SubHeading>

          2024: ارتفاع الذهب رغم قوة الدولار

        </SubHeading>

        <Paragraph>

          يعد عام 2024 مثالاً مهماً على
          عدم ثبات العلاقة العكسية بين الذهب
          والدولار.

          فقد سجل الذهب ارتفاعاً بنسبة
          25.5% وفق السعر المرجعي لمجلس
          الذهب العالمي، رغم قوة الدولار
          خلال العام.

          وساهمت المخاطر الجيوسياسية والطلب
          الاستثماري ومشتريات البنوك المركزية
          في دعم الذهب.

        </Paragraph>

        <SubHeading>

          2025: ضعف الدولار وعوامل الطلب

        </SubHeading>

        <Paragraph>

          حقق الذهب خلال 2025 مكاسب سنوية
          بلغت نحو 67% وفق التقرير المنشور
          في يناير 2026 من مجلس الذهب العالمي.

          وجاء هذا الأداء نتيجة مجموعة من
          العوامل، شملت المخاطر الجيوسياسية
          وضعف الدولار خلال فترات من العام
          والنشاط الاستثماري في سوق الذهب.

          ولا يمكن تفسير كامل الارتفاع
          باستخدام حركة الدولار وحدها.

        </Paragraph>

        <SubHeading>

          2026: عودة تأثير الدولار والعوائد

        </SubHeading>

        <Paragraph>

          أشار تقرير مجلس الذهب العالمي
          عن سبتمبر 2026 إلى أن ارتفاع
          الدولار وعوائد سندات الخزانة
          الأمريكية ساهم في الضغط على
          أسعار الذهب خلال الشهر.

          وفي نوفمبر 2026، أظهرت تحليلات
          المجلس استمرار أهمية توقعات
          الفائدة الأمريكية والعوائد الحقيقية
          وقوة الدولار عند تقييم ظروف السوق.

        </Paragraph>

        <DataTable
          headers={[
            "الفترة",
            "أداء الذهب بالدولار",
            "العامل البارز",
          ]}
          rows={[
            [
              "2020",
              <Value tone="green">≈ +25%</Value>,
              "التحفيز والطلب الاستثماري",
            ],
            [
              "2022",
              "ارتفاع طفيف",
              "قوة الدولار والفائدة",
            ],
            [
              "2023",
              <Value tone="green">≈ +15%</Value>,
              "المخاطر والطلب",
            ],
            [
              "2024",
              <Value tone="green">+25.5%</Value>,
              "مكاسب رغم قوة الدولار",
            ],
            [
              "2025",
              <Value tone="green">≈ +67%</Value>,
              "عوامل طلب وضعف الدولار",
            ],
            [
              "سبتمبر 2026",
              "ضغوط هبوطية",
              "الدولار والعوائد",
            ],
          ]}
          caption="المصدر: تقارير مجلس الذهب العالمي. بيانات 2026 تشير إلى فترات محددة ولا تمثل أداء السنة بأكملها."
        />

        <Paragraph>

          وتوضح دراسة{" "}

          <InternalLink href={LINKS.goldCrashes}>

            تاريخ انهيارات أسعار الذهب

          </InternalLink>

          {" "}أن فهم الانخفاضات الكبرى يتطلب
          دراسة الظروف النقدية والاقتصادية
          المحيطة بكل فترة، بدلاً من الاعتماد
          على تغير مؤشر واحد فقط.

        </Paragraph>

        {/* GOLD BROKER GROUP */}

        <BrokerShowcase
          brokers={goldBrokerGroup}
          title="شركات تداول الذهب المختارة"
          description="قارن تقييمات الوسطاء وشروط الحسابات وتكاليف تداول الذهب قبل اختيار شركة التداول المناسبة."
          categoryHref={LINKS.goldBrokers}
          categoryLabel="عرض أفضل شركات تداول الذهب"
        />

      </ArticleSection>

      {/* =====================================================
          06. CORRELATION
      ====================================================== */}

      <ArticleSection
        id="correlation"
        eyebrow="التحليل الإحصائي"
        title="كيف نقيس معامل الارتباط بين الذهب والدولار؟"
      >

        <Paragraph>

          يستخدم معامل الارتباط لقياس اتجاه
          وقوة العلاقة الخطية بين مجموعتين
          من البيانات.

          وتتراوح قيمة معامل ارتباط بيرسون
          بين سالب واحد وموجب واحد، حيث
          تشير القيم السالبة إلى علاقة
          عكسية، وتشير القيم الموجبة إلى
          علاقة طردية.

        </Paragraph>

        <CorrelationScale />

        <DataTable
          headers={[
            "معامل الارتباط",
            "التفسير",
          ]}
          rows={[
            [
              <Value tone="gold">−1.00</Value>,
              "ارتباط عكسي خطي كامل",
            ],
            [
              <Value tone="gold">−0.50</Value>,
              "ارتباط عكسي متوسط تقريباً",
            ],
            [
              <Value>0.00</Value>,
              "عدم وجود ارتباط خطي",
            ],
            [
              <Value>+0.50</Value>,
              "ارتباط طردي متوسط تقريباً",
            ],
            [
              <Value>+1.00</Value>,
              "ارتباط طردي خطي كامل",
            ],
          ]}
          caption="قيم تعليمية لتفسير المقياس، وليست نتائج دراسة إحصائية لأسعار الذهب الحالية."
        />

        <SubHeading>

          لماذا يتغير معامل الارتباط؟

        </SubHeading>

        <Paragraph>

          قد تكون العلاقة العكسية قوية خلال
          فترة تهيمن فيها السياسة النقدية
          الأمريكية على حركة الأسواق، بينما
          تضعف عندما يصبح الطلب على الملاذات
          الآمنة أو شراء الذهب من البنوك
          المركزية أكثر تأثيراً.

          كما تختلف نتائج الارتباط اليومي
          عن الأسبوعي أو الشهري، وتتغير
          بحسب طول الفترة التي تغطيها الدراسة.

        </Paragraph>

        <Paragraph>

          يستخدم مجلس الذهب العالمي في
          بعض أبحاثه معاملات ارتباط متحركة
          تمتد لثلاث سنوات، اعتماداً على
          العوائد الشهرية للذهب ومؤشر
          الدولار وعوائد السندات.

          ويساعد هذا الأسلوب على ملاحظة
          تغير العلاقة عبر الزمن بدلاً من
          افتراض وجود معامل ثابت.

        </Paragraph>

        <SubHeading>

          ما الطريقة الصحيحة لحساب الارتباط؟

        </SubHeading>

        <ArticleList
          items={[
            "اختيار سلسلة تاريخية موثوقة لأسعار الذهب بالدولار.",
            "تحديد مؤشر الدولار المستخدم وعدم الخلط بين المؤشرات المختلفة.",
            "توحيد تواريخ البيانات وتكرارها الزمني.",
            "حساب العوائد الشهرية لكل سلسلة بدلاً من استخدام مستويات الأسعار فقط.",
            "حساب معامل الارتباط للعوائد المتزامنة.",
            "مقارنة النتائج عبر فترات زمنية متعددة.",
          ]}
        />

        <div className="!my-5 rounded-[14px] border border-blue-100 bg-[#f3f7fd] p-4 text-center">

          <div className="text-[12px] font-black text-[#102747]">

            معادلة العائد الشهري

          </div>

          <div
            dir="ltr"
            className="mt-3 break-words text-[13px] font-black tabular-nums text-brand-600 sm:text-[17px]"
          >

            Return = (Pt / Pt−1 − 1) × 100

          </div>

          <div className="mt-2 text-[10px] leading-6 text-slate-500">

            سعر نهاية الشهر الحالي مقسوماً على
            سعر نهاية الشهر السابق، ناقص واحد.

          </div>

        </div>

        <Note title="الارتباط لا يعني السببية">

          حتى إذا ظهر ارتباط عكسي مرتفع خلال
          فترة معينة، فهذا لا يعني أن الدولار
          تسبب وحده في جميع تحركات الذهب.

          كما لا يضمن استمرار العلاقة نفسها
          خلال الفترات المقبلة.

        </Note>

      </ArticleSection>

      {/* =====================================================
          07. WHEN GOLD AND THE DOLLAR RISE TOGETHER
      ====================================================== */}

      <ArticleSection
        id="both-rise"
        eyebrow="استثناءات العلاقة التقليدية"
        title="متى يرتفع الذهب والدولار الأمريكي معاً؟"
      >

        <Paragraph>

          يمكن أن يرتفع الذهب والدولار في
          الوقت نفسه عندما تؤثر عوامل مختلفة
          في الطلب على كل منهما.

          ففي حين يستخدم الدولار على نطاق
          واسع للسيولة والتمويل والتسويات
          الدولية، قد يزداد الطلب على الذهب
          باعتباره أصلاً للتحوط وتنويع
          الاحتياطيات والاستثمارات.

        </Paragraph>

        <div className="!my-6 grid grid-cols-2 gap-3">

          <div className="rounded-[14px] border border-amber-100 bg-amber-50/60 p-3 text-center sm:p-5">

            <div
              dir="ltr"
              className="text-[22px] font-black text-amber-700 sm:text-[28px]"
            >

              XAUUSD ↑

            </div>

            <div className="mt-2 text-[12px] font-black text-[#102747]">

              ارتفاع الذهب

            </div>

            <p className="!mb-0 mt-2 text-[10px] leading-6 text-slate-600 sm:text-[12px]">

              الطلب على التحوط والملاذات الآمنة

            </p>

          </div>

          <div className="rounded-[14px] border border-blue-100 bg-blue-50/70 p-3 text-center sm:p-5">

            <div
              dir="ltr"
              className="text-[22px] font-black text-brand-600 sm:text-[28px]"
            >

              DXY ↑

            </div>

            <div className="mt-2 text-[12px] font-black text-[#102747]">

              ارتفاع الدولار

            </div>

            <p className="!mb-0 mt-2 text-[10px] leading-6 text-slate-600 sm:text-[12px]">

              الطلب على السيولة والأصول الدولارية

            </p>

          </div>

        </div>

        <SubHeading>

          1. الأزمات المالية والجيوسياسية

        </SubHeading>

        <Paragraph>

          قد يدفع ارتفاع عدم اليقين بعض
          المستثمرين إلى زيادة حيازاتهم من
          الدولار، بينما يتجه آخرون إلى الذهب
          للتحوط من المخاطر.

          وفي هذه الحالة يمكن أن يرتفع
          الطلب على الأصلين بالتزامن.

          ومع ذلك، قد يتعرض الذهب أيضاً
          للبيع أثناء أزمات السيولة الحادة
          إذا اضطر المستثمرون إلى توفير
          النقد أو تغطية التزامات مالية.

        </Paragraph>

        <SubHeading>

          2. مشتريات البنوك المركزية

        </SubHeading>

        <Paragraph>

          لا تعتمد قرارات شراء الذهب من
          البنوك المركزية بالضرورة على
          تحركات الدولار قصيرة الأجل.

          فقد ترتبط هذه المشتريات بإدارة
          الاحتياطيات وتنويع الأصول وتقييم
          المخاطر على مدى زمني طويل.

          ويمكن أن يدعم الطلب الرسمي سعر
          الذهب خلال فترات لا تكون فيها
          حركة الدولار داعمة له.

        </Paragraph>

        <SubHeading>

          3. ارتفاع الدولار نتيجة ضعف عملات أخرى

        </SubHeading>

        <Paragraph>

          قد يرتفع مؤشر DXY نتيجة تراجع
          اليورو أو الين، وليس بالضرورة
          بسبب تغير مباشر في الظروف
          المؤثرة على الذهب.

          وفي الوقت نفسه قد يرتفع الذهب
          نتيجة زيادة الطلب الاستثماري
          أو تغير توقعات المخاطر العالمية.

        </Paragraph>

        <SubHeading>

          4. اختلاف الأفق الزمني

        </SubHeading>

        <Paragraph>

          قد يظهر الذهب والدولار علاقة
          عكسية خلال عدد من أيام التداول،
          بينما يحققان مكاسب خلال السنة
          نفسها.

          ولذلك لا ينبغي مقارنة الحركة
          اليومية لأحد الأصلين بالأداء
          السنوي للأصل الآخر لاستخلاص
          نتيجة عن الارتباط بينهما.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          08. INTEREST RATES AND REAL YIELDS
      ====================================================== */}

      <ArticleSection
        id="interest-rates"
        eyebrow="السياسة النقدية الأمريكية"
        title="كيف تؤثر أسعار الفائدة والعوائد الحقيقية على الذهب؟"
      >

        <Paragraph>

          لا يدفع الذهب فائدة دورية لحامله،
          ولذلك يقارن المستثمرون بين تكلفة
          الاحتفاظ به والعوائد المتاحة من
          أصول أخرى مثل سندات الخزانة.

          وعندما ترتفع العوائد الحقيقية،
          قد تزداد تكلفة الفرصة البديلة
          للاحتفاظ بالذهب.

        </Paragraph>

        <SubHeading>

          ما المقصود بالعائد الحقيقي؟

        </SubHeading>

        <Paragraph>

          يعبر العائد الحقيقي بصورة مبسطة
          عن العائد بعد مراعاة أثر التضخم.

          ولأغراض التحليل المستقبلي، يمكن
          تقريب العائد الحقيقي بطرح التضخم
          المتوقع من العائد الاسمي.

        </Paragraph>

        <div className="!my-6 rounded-[16px] border border-blue-100 bg-[#f3f7fd] p-4 text-center sm:p-5">

          <h3 className="text-[15px] font-black text-[#102747]">

            معادلة العائد الحقيقي التقريبية

          </h3>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">

            <div className="rounded-xl border border-blue-100 bg-white p-3">

              <div className="text-[11px] font-bold text-slate-500">

                العائد الاسمي

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[27px] font-black text-brand-600"
              >

                4.5%

              </div>

            </div>

            <div className="rounded-xl border border-amber-100 bg-white p-3">

              <div className="text-[11px] font-bold text-slate-500">

                التضخم المتوقع

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[27px] font-black text-amber-700"
              >

                2.5%

              </div>

            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3">

              <div className="text-[11px] font-bold text-emerald-700">

                العائد الحقيقي التقريبي

              </div>

              <div
                dir="ltr"
                className="mt-1 text-[27px] font-black text-emerald-700"
              >

                2.0%

              </div>

            </div>

          </div>

          <p className="!mb-0 mt-3 text-[10px] leading-6 text-slate-500">

            مثال افتراضي لتوضيح المفهوم، وليس
            قراءة حالية للعوائد أو التضخم الأمريكي.

          </p>

        </div>

        <SubHeading>

          العائد الحقيقي قد يرتفع حتى عند ثبات الفائدة

        </SubHeading>

        <DataTable
          headers={[
            "العائد الاسمي",
            "التضخم المتوقع",
            "العائد الحقيقي التقريبي",
          ]}
          rows={[
            [
              <Value>4.5%</Value>,
              <Value>3.5%</Value>,
              <Value>1.0%</Value>,
            ],
            [
              <Value>4.5%</Value>,
              <Value>2.5%</Value>,
              <Value>2.0%</Value>,
            ],
            [
              <Value>4.5%</Value>,
              <Value>1.5%</Value>,
              <Value>3.0%</Value>,
            ],
          ]}
          caption="أمثلة افتراضية باستخدام معادلة تقريبية للعائد الحقيقي."
        />

        <Paragraph>

          يوضح الجدول أن ثبات العائد الاسمي
          لا يعني ثبات العائد الحقيقي.

          فإذا انخفضت توقعات التضخم، فقد
          يرتفع العائد الحقيقي حتى دون
          تغير العائد الاسمي، مما قد يؤثر
          على جاذبية الذهب مقارنة بالسندات.

        </Paragraph>

        <SubHeading>

          أي عوائد ينبغي متابعتها عند تحليل الذهب؟

        </SubHeading>

        <Paragraph>

          تعد عوائد سندات الخزانة الأمريكية
          المحمية من التضخم لأجل عشر سنوات،
          المعروفة باسم TIPS، من المؤشرات
          المستخدمة في تحليل العلاقة بين
          العوائد الحقيقية والذهب.

          ويمكن متابعة هذه البيانات مباشرة
          من خلال{" "}

          <a
            href="https://fred.stlouisfed.org/series/DFII10"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-brand-600 hover:underline"
          >

            قاعدة بيانات الاحتياطي الفيدرالي FRED

          </a>

          .

        </Paragraph>

        <Paragraph>

          وللتعرف على كيفية تغير توقعات
          الأسواق عند صدور قرارات الفائدة،
          يمكن الرجوع إلى تقرير{" "}

          <InternalLink href={LINKS.goldFed}>

            كيف يتفاعل الذهب مع قرارات الفيدرالي؟

          </InternalLink>

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          09. GOLD, DOLLAR AND INFLATION
      ====================================================== */}

      <ArticleSection
        id="inflation"
        eyebrow="التضخم والقوة الشرائية"
        title="ما العلاقة بين التضخم والذهب والدولار الأمريكي؟"
      >

        <Paragraph>

          يرتبط التضخم بالذهب من خلال
          تراجع القوة الشرائية للنقود،
          وتوقعات أسعار الفائدة،
          والعوائد الحقيقية.

          وقد يدعم ارتفاع التضخم الطلب
          على الذهب لأغراض التحوط، لكنه
          قد يدفع البنك المركزي أيضاً إلى
          تشديد السياسة النقدية.

        </Paragraph>

        <Paragraph>

          إذا أدى ارتفاع التضخم إلى زيادة
          توقعات الفائدة وصعود الدولار
          والعوائد الحقيقية، فقد يتعرض الذهب
          لضغوط على المدى القصير، حتى
          في بيئة تتسم بارتفاع الأسعار.

        </Paragraph>

        <DataTable
          headers={[
            "الظروف الاقتصادية",
            "التأثير المحتمل على الذهب",
          ]}
          rows={[
            [
              "تضخم مرتفع وعوائد حقيقية منخفضة",
              "دعم محتمل للطلب على الذهب",
            ],
            [
              "تضخم مرتفع وتشديد نقدي قوي",
              "ضغوط أو تقلبات حسب العوائد والدولار",
            ],
            [
              "انخفاض التضخم وتراجع العوائد",
              "دعم محتمل للذهب",
            ],
            [
              "انخفاض التضخم وارتفاع العوائد الحقيقية",
              "ارتفاع تكلفة الفرصة البديلة",
            ],
          ]}
        />

        <Paragraph>

          لذلك فإن تحليل بيانات التضخم
          يحتاج إلى فهم توقعات السوق قبل
          صدور البيانات، وما إذا كانت
          النتائج ستغير مسار السياسة
          النقدية أو العوائد الحقيقية.

        </Paragraph>

        <Paragraph>

          وقد تناولنا هذه العلاقة بصورة
          أكثر تفصيلاً، مع بيانات تاريخية،
          في تقرير{" "}

          <InternalLink href={LINKS.goldInflation}>

            تأثير التضخم الأمريكي على أسعار الذهب

          </InternalLink>

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          10. MARKET SCENARIOS
      ====================================================== */}

      <ArticleSection
        id="market-scenarios"
        eyebrow="سيناريوهات التحليل الاقتصادي"
        title="أربعة سيناريوهات لحركة الذهب والدولار"
      >

        <Paragraph>

          يمكن تحسين فهم تحركات الذهب
          من خلال متابعة اتجاه الدولار
          والعوائد الحقيقية معاً.

          وعندما يتحرك العاملان بما يدعم
          الاتجاه نفسه، يصبح التفسير
          الاقتصادي أكثر اتساقاً.

          أما عندما يقدمان إشارات متعارضة،
          فتزداد أهمية عوامل الطلب
          والمخاطر الاقتصادية الأخرى.

        </Paragraph>

        <ScenarioCards />

        <SubHeading>

          عوامل قد تغير هذه السيناريوهات

        </SubHeading>

        <ArticleList
          items={[
            "تصاعد المخاطر الجيوسياسية والمالية.",
            "زيادة مشتريات البنوك المركزية من الذهب.",
            "التدفقات الاستثمارية إلى صناديق الذهب أو خارجها.",
            "تغير مراكز المستثمرين في أسواق العقود الآجلة.",
            "أزمات السيولة والحاجة إلى توفير النقد.",
            "تغير توقعات النمو والتضخم والسياسة النقدية.",
          ]}
        />

        <Paragraph>

          وتدخل هذه العوامل ضمن السيناريوهات
          التي ينبغي مراعاتها عند قراءة{" "}

          <InternalLink href={LINKS.goldForecast}>

            توقعات أسعار الذهب لعام 2027

          </InternalLink>

          ، لأن تغير العلاقة بين الدولار
          والعوائد والطلب قد يؤدي إلى
          اختلاف النتائج عن التوقعات
          الأساسية.

        </Paragraph>

        <SubHeading>

          هل يؤثر الدولار على النفط والفضة والنحاس أيضاً؟

        </SubHeading>

        <Paragraph>

          يمكن أن تؤثر قوة الدولار على
          أسعار سلع أخرى يتم تسعيرها
          بالعملة الأمريكية، مثل النفط
          والفضة والنحاس.

          لكن النفط يتأثر بصورة كبيرة
          بالإنتاج والاستهلاك العالمي،
          بينما تتأثر الفضة والنحاس
          أيضاً بالطلب الصناعي.

          ولذلك لا يمكن تطبيق العلاقة
          بين الذهب والدولار آلياً على
          جميع السلع الأخرى.

        </Paragraph>

        <DataTable
          headers={[
            "السلعة",
            "عوامل إضافية مؤثرة",
          ]}
          rows={[
            [
              "الذهب",
              "العوائد الحقيقية والطلب الاستثماري والبنوك المركزية",
            ],
            [
              "الفضة",
              "الطلب الصناعي والاستثماري",
            ],
            [
              "النفط",
              "الإنتاج والمخزونات والطلب العالمي",
            ],
            [
              "النحاس",
              "النمو الصناعي والبناء والاستثمار",
            ],
            [
              "الغاز الطبيعي",
              "الطقس والمخزونات والإنتاج والطلب الإقليمي",
            ],
          ]}
        />

        {/* COMMODITIES BROKER GROUP */}

        <BrokerShowcase
          brokers={commoditiesBrokerGroup}
          title="شركات تداول الذهب والسلع العالمية"
          description="استعرض تقييمات الوسطاء وقارن المنتجات المتاحة وشروط تداول المعادن والطاقة والسلع."
          categoryHref={LINKS.commoditiesBrokers}
          categoryLabel="عرض أفضل شركات تداول السلع"
        />

      </ArticleSection>

      {/* =====================================================
          11. LOCAL GOLD PRICES IN ARAB COUNTRIES
      ====================================================== */}

      <ArticleSection
        id="arab-currencies"
        eyebrow="الذهب والعملات العربية"
        title="كيف يؤثر الدولار على أسعار الذهب في الدول العربية؟"
      >

        <Paragraph>

          لا يعتمد سعر الذهب في الأسواق
          المحلية على سعر الأونصة بالدولار
          وحده، بل يتأثر أيضاً بسعر صرف
          الدولار مقابل العملة المحلية.

          ولذلك قد يختلف أداء الذهب
          المقوم بالجنيه المصري عن أدائه
          بالريال السعودي أو الدرهم
          الإماراتي خلال الفترة نفسها.

        </Paragraph>

        <div className="!my-6 rounded-[15px] border border-amber-100 bg-amber-50/60 p-4 text-center sm:p-5">

          <h3 className="text-[15px] font-black text-[#102747]">

            معادلة سعر أونصة الذهب محلياً

          </h3>

          <div className="mt-4 rounded-xl border border-amber-100 bg-white p-3 text-[13px] font-black leading-7 text-amber-800 sm:text-[16px]">

            سعر الأونصة بالدولار × سعر الدولار بالعملة المحلية

          </div>

          <p className="!mb-0 mt-3 text-[11px] leading-6 text-slate-500">

            سعر نظري قبل تكاليف المعاملات والرسوم
            وفروق الأسعار في السوق المحلية.

          </p>

        </div>

        <LocalGoldPriceExample />

        <SubHeading>

          مثال حسابي لسعر غرام الذهب

        </SubHeading>

        <Paragraph>

          إذا كان سعر أونصة الذهب العالمية
          3,000 دولار في مثال افتراضي،
          وكان سعر الصرف 3.75 ريال سعودي
          لكل دولار، فإن القيمة النظرية
          للأونصة تساوي 11,250 ريالاً.

          وبقسمة هذه القيمة على وزن أونصة
          تروي البالغ نحو 31.1035 غرام،
          يمكن تقدير سعر غرام الذهب الخالص.

        </Paragraph>

        <DataTable
          headers={[
            "العنصر",
            "القيمة الافتراضية",
          ]}
          rows={[
            [
              "سعر الأونصة بالدولار",
              <Value>$3,000</Value>,
            ],
            [
              "سعر الصرف",
              "3.75 ريال لكل دولار",
            ],
            [
              "سعر الأونصة بالريال",
              "11,250 ريال",
            ],
            [
              "غرام الذهب عيار 24",
              "361.70 ريال تقريباً",
            ],
            [
              "غرام الذهب عيار 21",
              "316.48 ريال تقريباً",
            ],
          ]}
          caption="مثال تعليمي قبل المصنعية والضرائب والرسوم، وليس عرضاً لأسعار الذهب الحالية."
        />

        <SubHeading>

          لماذا تختلف حركة الذهب من دولة عربية إلى أخرى؟

        </SubHeading>

        <DataTable
          headers={[
            "الدولة",
            "أهمية سعر الصرف",
          ]}
          rows={[
            [
              <CountryName code="sa" name="السعودية" />,
              "ارتباط الريال بالدولار يجعل تغير سعر الذهب العالمي عاملاً رئيسياً.",
            ],
            [
              <CountryName code="ae" name="الإمارات" />,
              "استقرار الدرهم مقابل الدولار يحد من أثر تغير سعر الصرف.",
            ],
            [
              <CountryName code="kw" name="الكويت" />,
              "يرتبط الدينار بسلة عملات، وقد تؤثر تغيرات الصرف على التسعير المحلي.",
            ],
            [
              <CountryName code="jo" name="الأردن" />,
              "ارتباط الدينار بالدولار يحد عادة من تقلبات سعر الصرف الثنائي.",
            ],
            [
              <CountryName code="eg" name="مصر" />,
              "قد يؤدي تغير سعر الدولار مقابل الجنيه إلى اختلاف كبير بين السعر المحلي والعالمي.",
            ],
          ]}
          caption="شرح عام لاختلاف أنظمة أسعار الصرف، وليس توقعاً لمستويات أسعار العملات."
        />

        <SubHeading>

          العلاقة بين الدولار وسعر الذهب في مصر

        </SubHeading>

        <Paragraph>

          عندما ترتفع قيمة الدولار مقابل
          الجنيه المصري، يمكن أن ترتفع
          القيمة النظرية للذهب بالجنيه
          حتى لو لم يرتفع سعره العالمي.

          وفي المقابل، قد يحد تحسن قيمة
          الجنيه مقابل الدولار من أثر
          ارتفاع الذهب عالمياً.

          ولهذا يحتاج تحليل الذهب في مصر
          إلى متابعة السعر العالمي وسعر
          الصرف المحلي معاً.

        </Paragraph>

        <Note title="الذهب المحلي ليس مطابقاً لسعر XAUUSD">

          تختلف أسعار الذهب الفعلي عن
          أسعار عقود الذهب المتداولة على
          المنصات، بسبب العيار والمصنعية
          والضرائب وفروق الشراء والبيع
          وظروف العرض والطلب المحلية.

        </Note>

      </ArticleSection>

      {/* =====================================================
          12. PRACTICAL GOLD MARKET ANALYSIS
      ====================================================== */}

      <ArticleSection
        id="trading-analysis"
        eyebrow="التحليل التطبيقي"
        title="كيف تستخدم مؤشر الدولار في تحليل الذهب؟"
      >

        <Paragraph>

          لا يكفي الاعتماد على ارتفاع
          مؤشر الدولار أو انخفاضه لاتخاذ
          قرار تداول الذهب.

          والأفضل استخدامه ضمن مجموعة
          من المؤشرات التي تساعد على
          تفسير البيئة الاقتصادية وحركة
          الأسعار ومخاطر التنفيذ.

        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">

          {[
            {
              title: "اتجاه مؤشر الدولار DXY",

              text:
                "متابعة الاتجاه خلال إطار زمني يتناسب مع مدة الصفقة أو الدراسة.",
            },
            {
              title: "العوائد الحقيقية الأمريكية",

              text:
                "مراقبة تغير عوائد سندات الخزانة المحمية من التضخم.",
            },
            {
              title: "توقعات أسعار الفائدة",

              text:
                "متابعة تغير توقعات الأسواق لمسار السياسة النقدية الأمريكية.",
            },
            {
              title: "بيانات التضخم والتوظيف",

              text:
                "فهم أثر البيانات الاقتصادية على توقعات الدولار والعوائد.",
            },
            {
              title: "الطلب والمخاطر العالمية",

              text:
                "مراقبة الطلب الاستثماري ومشتريات البنوك المركزية والمخاطر الجيوسياسية.",
            },
            {
              title: "حركة الذهب الفنية",

              text:
                "دراسة الاتجاه والتقلبات ومستويات الأسعار دون افتراض استمرار الارتباط.",
            },
          ].map((item, index) => (

            <div
              key={item.title}
              className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-[#f7faff] p-3"
            >

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e7effb] text-[11px] font-black text-brand-600">

                {String(index + 1).padStart(2, "0")}

              </span>

              <div className="min-w-0">

                <h4 className="text-[13px] font-black leading-6 text-[#102747]">

                  {item.title}

                </h4>

                <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

                  {item.text}

                </p>

              </div>

            </div>

          ))}

        </div>

        <SubHeading>

          ماذا يعني عدم استجابة الذهب لارتفاع الدولار؟

        </SubHeading>

        <Paragraph>

          عندما يرتفع الدولار دون انخفاض
          الذهب، فقد يشير ذلك إلى وجود
          عوامل داعمة للمعدن النفيس
          تعوض أثر العملة الأمريكية.

          لكن هذا الاختلاف لا يمثل بحد
          ذاته إشارة مؤكدة لاستمرار
          ارتفاع الذهب.

          فقد تتغير العلاقة لاحقاً مع صدور
          بيانات جديدة أو تغير التدفقات
          الاستثمارية وظروف السوق.

        </Paragraph>

        <SubHeading>

          متى تزداد أهمية متابعة الذهب والدولار معاً؟

        </SubHeading>

        <DataTable
          headers={[
            "الفترة أو الحدث",
            "ما ينبغي مراقبته",
          ]}
          rows={[
            [
              "قرارات الفيدرالي",
              "توقعات الفائدة والدولار والعوائد",
            ],
            [
              "بيانات التضخم CPI",
              "الفرق بين النتائج والتوقعات",
            ],
            [
              "تقرير الوظائف NFP",
              "أثر البيانات على السياسة النقدية",
            ],
            [
              "جلسة نيويورك",
              "حركة الدولار والسيولة والتقلبات",
            ],
            [
              "الأزمات المفاجئة",
              "الطلب على السيولة والتحوط",
            ],
          ]}
        />

        <Paragraph>

          يمكن للمتداول الاستفادة من دليل{" "}

          <InternalLink href={LINKS.goldHours}>

            أفضل أوقات تداول الذهب خلال اليوم

          </InternalLink>

          {" "}وتقرير{" "}

          <InternalLink href={LINKS.forexHours}>

            متى يفتح ويغلق سوق الفوركس؟

          </InternalLink>

          {" "}لفهم تغير النشاط بين المراكز
          المالية خلال ساعات التداول العالمية.

        </Paragraph>

        {/* MARKET HOURS TOOL CTA */}

        <div className="!my-6 rounded-[15px] border border-blue-100 bg-[#edf4fc] p-4 sm:p-5">

          <div className="flex items-start gap-3">

            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-brand-600">

              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >

                <circle cx="12" cy="12" r="9" />

                <path d="M12 7v5l4 2" />

              </svg>

            </span>

            <div className="min-w-0">

              <h3 className="text-[15px] font-black text-[#102747] sm:text-[18px]">

                تابع جلسات التداول العالمية

              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                تعرف على ساعات جلسات لندن ونيويورك
                وطوكيو وسيدني، ومواعيد افتتاح
                وإغلاق السوق وفق توقيت بلدك.

              </p>

            </div>

          </div>

          <Link
            href={LINKS.marketHours}
            className="mt-4 flex min-h-[43px] w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-3 text-center text-[12px] font-black !text-white no-underline transition hover:bg-brand-700"
          >

            أداة ساعات الأسواق المالية

            <span aria-hidden="true">←</span>

          </Link>

        </div>

        <Paragraph>

          وينبغي للمتداول الذي لا يمتلك
          خبرة كافية في عقود الذهب الرجوع
          إلى دليل{" "}

          <InternalLink href={LINKS.goldBeginners}>

            كيفية تداول الذهب للمبتدئين

          </InternalLink>

          {" "}لفهم حجم العقد والرافعة
          المالية والهامش والتكاليف،
          قبل استخدام المؤشرات الاقتصادية
          ضمن أي استراتيجية تداول.

        </Paragraph>

        <Note title="إدارة المخاطر أهم من الاعتماد على الارتباط">

          قد تتحرك أسعار الذهب والدولار
          بصورة غير متوقعة خلال الأخبار
          والأزمات. ويمكن أن يؤدي التداول
          بالرافعة المالية إلى خسائر كبيرة،
          حتى عندما يكون التفسير الاقتصادي
          للاتجاه صحيحاً على المدى الطويل.

        </Note>

      </ArticleSection>

      {/* =====================================================
          13. EDITORIAL CONCLUSION
      ====================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="تحليل بروكر العرب"
        title="خلاصة فريق بروكر العرب حول العلاقة بين الذهب والدولار"
      >

        <Paragraph>

          يرى فريق بروكر العرب أن العلاقة
          بين الذهب والدولار تمثل جزءاً
          مهماً من التحليل الاقتصادي،
          لكنها لا توفر تفسيراً كاملاً
          لحركة أسعار الذهب.

          فقد تدعم قوة الدولار سيناريوهات
          هبوط الذهب في بعض الظروف، بينما
          يتجاوز الطلب الاستثماري أو الرسمي
          هذا التأثير في ظروف أخرى.

        </Paragraph>

        <Paragraph>

          ومن الناحية التحليلية، يصبح
          استخدام مؤشر الدولار أكثر فائدة
          عندما يقترن بمراقبة العوائد
          الحقيقية وتوقعات الفائدة والطلب
          الاستثماري والمخاطر العالمية.

          كما ينبغي تحديد الأفق الزمني
          للدراسة وعدم افتراض استمرار
          العلاقات التاريخية دون تغيير.

        </Paragraph>

        <div className="!my-6 rounded-[16px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-5">

          <h3 className="mb-3 text-[16px] font-black text-[#102747]">

            أهم الاستنتاجات

          </h3>

          <ArticleList
            items={[
              "العلاقة العكسية بين الذهب والدولار اتجاه اقتصادي شائع وليست قانوناً ثابتاً.",
              "مؤشر DXY يقيس الدولار مقابل ست عملات، ويمثل اليورو أكثر من نصف وزنه.",
              "ارتفاع العوائد الحقيقية قد يزيد تكلفة الفرصة البديلة للاحتفاظ بالذهب.",
              "ارتفاع الذهب والدولار معاً ممكن خلال بعض الظروف الاقتصادية.",
              "تختلف العلاقة التاريخية حسب الفترة الزمنية والبيانات المستخدمة.",
              "سعر الذهب محلياً يتأثر بالسعر العالمي وسعر صرف العملة المحلية.",
              "لا يكفي أي مؤشر اقتصادي منفرد لاتخاذ قرارات التداول.",
            ]}
          />

        </div>

        {/* COMMERCIAL INTERNAL LINKS */}

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <Link
            href={LINKS.goldBrokers}
            className="group flex min-w-0 flex-col rounded-[14px] border border-amber-100 bg-amber-50/50 p-4 no-underline transition hover:border-amber-300"
          >

            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-100 bg-white text-amber-700">

              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >

                <path d="m6 4-4 7h10L8 4z" />

                <path d="m16 4-4 7h10l-4-7z" />

                <path d="m11 13-4 7h10l-4-7z" />

              </svg>

            </span>

            <h3 className="mt-3 text-[15px] font-black text-[#102747]">

              أفضل شركات تداول الذهب

            </h3>

            <p className="!mb-0 mt-2 flex-1 text-[11px] leading-6 text-slate-600">

              قارن تقييمات الوسطاء وتكاليف
              تداول الذهب وشروط الحسابات.

            </p>

            <span className="mt-3 border-t border-amber-100 pt-3 text-[12px] font-black text-amber-700">

              استعرض الشركات ←

            </span>

          </Link>

          <Link
            href={LINKS.commoditiesBrokers}
            className="group flex min-w-0 flex-col rounded-[14px] border border-blue-100 bg-[#f3f7fd] p-4 no-underline transition hover:border-blue-300"
          >

            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-white text-brand-600">

              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >

                <path d="M3 3v18h18" />

                <path d="m6 15 5-5 4 3 6-8" />

              </svg>

            </span>

            <h3 className="mt-3 text-[15px] font-black text-[#102747]">

              أفضل شركات تداول السلع

            </h3>

            <p className="!mb-0 mt-2 flex-1 text-[11px] leading-6 text-slate-600">

              تعرف على الوسطاء ومنتجات
              المعادن والطاقة والسلع العالمية.

            </p>

            <span className="mt-3 border-t border-blue-100 pt-3 text-[12px] font-black text-brand-600">

              استعرض الشركات ←

            </span>

          </Link>

        </div>

        <Paragraph>

          وقبل اختيار أي شركة تداول، ينبغي
          التحقق من الكيان القانوني والتراخيص
          والمنتجات المتاحة في دولة الإقامة،
          باستخدام{" "}

          <InternalLink href={LINKS.licenses}>

            أداة التحقق من تراخيص شركات التداول

          </InternalLink>

          {" "}ومراجعة شروط الحسابات والتكاليف
          ومخاطر المنتجات المالية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          14. FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="أسئلة شائعة حول العلاقة بين الذهب والدولار الأمريكي"
      >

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
          15. RESEARCH METHODOLOGY AND SOURCES
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المصادر والشفافية"
        title="منهجية إعداد التقرير والمصادر المعتمدة"
      >

        <Paragraph>

          اعتمد فريق بروكر العرب في إعداد
          هذا التقرير على أبحاث مجلس الذهب
          العالمي وتقاريره السنوية والشهرية،
          ومنهجية مؤشر الدولار الصادرة عن ICE،
          وبيانات العوائد ومؤشرات الدولار
          المتاحة عبر FRED.

        </Paragraph>

        <ArticleList
          items={[
            "استخدام بيانات أداء الذهب المنشورة في تقارير مجلس الذهب العالمي.",
            "عرض سنوات تاريخية مختارة لتوضيح تغير العلاقة بين الذهب والدولار.",
            "الفصل بين مؤشر DXY ومؤشر الدولار الواسع المرجح بالتجارة.",
            "التمييز بين البيانات التاريخية والأمثلة والرسومات التعليمية.",
            "عدم افتراض قيمة ثابتة لمعامل الارتباط بين الذهب والدولار.",
            "استخدام أمثلة حسابية افتراضية لتوضيح تأثير أسعار الصرف والعوائد الحقيقية.",
            "عدم تقديم بيانات عام 2026 الجزئية على أنها نتائج سنوية مكتملة.",
          ]}
        />

        <SubHeading>

          المصادر والمراجع

        </SubHeading>

        <ArticleSources />

        <div className="!mt-7 rounded-[13px] border border-amber-100 bg-amber-50/60 p-4 sm:p-5">

          <p className="!mb-0 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            <strong className="text-[#102747]">

              إخلاء المسؤولية:

            </strong>

            {" "}أعد هذا التقرير لأغراض
            البحث والتحليل والتثقيف المالي،
            ولا يمثل توصية استثمارية أو
            دعوة لشراء أو بيع الذهب أو
            العملات أو السلع.

            الأداء التاريخي لا يضمن النتائج
            المستقبلية، وقد تتغير العلاقات
            بين الأصول المالية بصورة ملحوظة.

            ينطوي التداول باستخدام الرافعة
            المالية على مخاطر خسارة كبيرة،
            وقد يحصل بروكر العرب على مقابل
            من بعض روابط الإحالة التجارية.

          </p>

        </div>

      </ArticleSection>

      {/* =====================================================
          RELATED ARTICLES
          Automatically rendered by ArticleLayout
          Do not duplicate here.
      ====================================================== */}

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */