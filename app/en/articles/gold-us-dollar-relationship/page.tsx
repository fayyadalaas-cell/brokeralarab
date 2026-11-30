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
   ENGLISH ARTICLE — GOLD AND US DOLLAR RELATIONSHIP
========================================================= */

const SLUG = "gold-us-dollar-relationship";

const HERO_IMAGE =
  "/articles/gold-us-dollar-relationship.webp";

const CATEGORY = "Markets & Economics";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const ARTICLE = {
  title:
    "Gold and the US Dollar: Understanding Their Relationship",

  seoTitle:
    "Gold and US Dollar Relationship: How DXY Affects Gold",

  shortTitle:
    "Gold and the US Dollar Relationship",

  description:
    "Understand the relationship between gold and the US dollar, how DXY, real yields and inflation affect gold prices, and why gold and the dollar sometimes rise together.",

  heroDescription:
    "An economic analysis of the relationship between gold and the US dollar, examining the US Dollar Index, real yields, monetary policy, historical gold performance and the impact of exchange rates on international gold prices.",

  category: CATEGORY,

  subcategory: CATEGORY,

  author: "Broker Alarab Editorial Team",

  published: "2026-11-30",

  modified: "2026-11-30",

  heroAlt:
    "Relationship between gold prices and the US dollar index DXY, including monetary policy and global economic factors",

  heroCaption:
    "Broker Alarab's analysis of gold, the US dollar and the economic factors influencing international gold prices.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldBrokers: "/en/best-brokers/gold",

  commoditiesBrokers: "/en/best-brokers/commodities",

  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  lowestSpread: "/en/lowest-spread-brokers",

  licenses: "/en/licenses#license-search",

  marketHours: "/en/tools/market-hours",

  riskCalculator: "/en/tools/risk-calculator",

  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  goldInflation:
    "/en/articles/us-inflation-impact-on-gold",

  goldFed:
    "/en/articles/gold-reaction-fed-decisions",

  goldCrashes:
    "/en/articles/gold-price-crashes-history",

  goldBeginners:
    "/en/articles/gold-trading-for-beginners",

  goldHours:
    "/en/articles/best-time-to-trade-gold",

  forexHours:
    "/en/articles/forex-market-hours",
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
      "Research examining the changing relationship between gold, the US dollar and interest rates.",
  },
  {
    title:
      "ICE — Managing U.S. Dollar Risk in Uncertain Times",

    url:
      "https://www.ice.com/insights/indexation-and-etfs/managing-us-dollar-risk-in-uncertain_times",

    description:
      "US Dollar Index methodology, currency composition and relative currency weights.",
  },
  {
    title:
      "World Gold Council — Gold Demand Trends 2020",

    url:
      "https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-full-year-2020",

    description:
      "Annual gold performance and investment demand during the COVID-19 crisis.",
  },
  {
    title:
      "World Gold Council — December 2022 Market Commentary",

    url:
      "https://www.gold.org/goldhub/research/gold-market-commentary-december-2022",

    description:
      "Gold performance during a year of monetary tightening and US dollar strength.",
  },
  {
    title:
      "World Gold Council — Gold Demand Trends 2023",

    url:
      "https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-full-year-2023",

    description:
      "Annual gold performance and global demand conditions in 2023.",
  },
  {
    title:
      "World Gold Council — December 2024 Market Commentary",

    url:
      "https://www.gold.org/goldhub/research/gold-market-commentary-december-2024",

    description:
      "Gold performance in 2024 and analysis of the dollar, yields and investment demand.",
  },
  {
    title:
      "World Gold Council — December 2025 Market Commentary",

    url:
      "https://www.gold.org/goldhub/research/gold-market-commentary-december-2025",

    description:
      "Annual gold performance in 2025 and its principal economic and investment drivers.",
  },
  {
    title:
      "World Gold Council — January 2025 Market Commentary",

    url:
      "https://www.gold.org/goldhub/research/gold-market-commentary-january-2025",

    description:
      "Research into rolling correlations between gold, the dollar and bond yields.",
  },
  {
    title:
      "World Gold Council — September 2026 Market Commentary",

    url:
      "https://www.gold.org/goldhub/research/gold-market-commentary-september-2026",

    description:
      "Analysis of dollar strength, Treasury yields and gold price movements during September 2026.",
  },
  {
    title:
      "World Gold Council — November 2026 Weekly Markets Monitor",

    url:
      "https://www.gold.org/goldhub/gold-focus/2026/11/weekly-markets-monitor-waller-dollar",

    description:
      "Analysis of monetary policy expectations, dollar movements and real yields during November 2026.",
  },
  {
    title:
      "FRED — 10-Year Treasury Inflation-Indexed Yield",

    url:
      "https://fred.stlouisfed.org/series/DFII10",

    description:
      "Historical data for the US 10-year inflation-indexed Treasury yield.",
  },
  {
    title:
      "FRED — Nominal Broad U.S. Dollar Index",

    url:
      "https://fred.stlouisfed.org/series/DTWEXBGS",

    description:
      "The Federal Reserve's broad trade-weighted dollar index, distinct from the ICE US Dollar Index.",
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const ARTICLE_KEYWORDS = [
  "gold and US dollar relationship",
  "gold and dollar correlation",
  "gold vs US dollar",
  "gold vs DXY",
  "XAUUSD DXY correlation",
  "gold dollar inverse relationship",
  "how the dollar affects gold prices",
  "why gold rises when the dollar falls",
  "why gold falls when the dollar rises",
  "can gold and the dollar rise together",
  "US Dollar Index and gold",
  "DXY gold correlation",
  "gold and real yields",
  "gold and interest rates",
  "gold and inflation",
  "gold price currency exchange rates",
  "gold price in different currencies",
  "gold market analysis",
  "gold trading economic indicators",
];

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "en",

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
    label: "Gold and the Dollar at a Glance",
  },
  {
    id: "gold-dollar-relationship",
    label: "The Gold and US Dollar Relationship",
  },
  {
    id: "why-gold-priced-in-dollars",
    label: "Why Is Gold Priced in US Dollars?",
  },
  {
    id: "dollar-index",
    label: "Understanding the US Dollar Index",
  },
  {
    id: "historical-relationship",
    label: "Historical Gold and Dollar Performance",
  },
  {
    id: "correlation",
    label: "Gold and Dollar Correlation",
  },
  {
    id: "both-rise",
    label: "When Gold and the Dollar Rise Together",
  },
  {
    id: "interest-rates",
    label: "Interest Rates and Real Yields",
  },
  {
    id: "inflation",
    label: "Gold, the Dollar and Inflation",
  },
  {
    id: "market-scenarios",
    label: "Four Economic Market Scenarios",
  },
  {
    id: "international-currencies",
    label: "Gold Prices in International Currencies",
  },
  {
    id: "trading-analysis",
    label: "Using DXY to Analyse Gold",
  },
  {
    id: "conclusion",
    label: "Broker Alarab's Conclusion",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "sources",
    label: "Research Methodology and Sources",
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
      "English gold dollar article brokers:",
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
   Centred headings and values on all devices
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
          dir="ltr"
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
   Fixed logo heights and aligned buttons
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

            Selected Brokers — Commercial Links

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
                    href={`/en/brokers/${broker.slug}`}
                    className="flex h-[64px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[100px] sm:w-full sm:flex-none"
                  >

                    {broker.logo ? (

                      <img
                        src={broker.logo}
                        alt={`${name} logo`}
                        loading="lazy"
                        className="!m-0 !h-[56px] !w-[150px] max-w-full object-contain sm:!h-[76px] sm:!w-[190px]"
                      />

                    ) : (

                      <span className="text-center text-[17px] font-black text-[#102747]">

                        {name}

                      </span>

                    )}

                  </Link>

                  {/* RATING */}

                  <div className="shrink-0 rounded-xl border border-blue-100 bg-[#edf4fc] px-3 py-2 text-center sm:w-full">

                    <div className="text-[23px] font-black leading-none tabular-nums text-brand-600">

                      {broker.rating != null
                        ? Number(broker.rating).toFixed(2)
                        : "—"}

                    </div>

                    <div className="mt-1 text-[10px] font-bold text-slate-500">

                      <span className="text-amber-500">

                        ★

                      </span>

                      {" "}out of 5

                    </div>

                  </div>

                </div>

                {/* BROKER NAME */}

                <div className="mt-2 text-center text-[13px] font-black text-[#102747]">

                  {name}

                </div>

                {/* ALIGNED ACTION BUTTONS */}

                <div className="mt-auto grid grid-cols-2 gap-2 pt-3 sm:grid-cols-1 lg:grid-cols-2">

                  <Link
                    href={`/en/brokers/${broker.slug}`}
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] border border-slate-200 bg-white px-2 text-center text-[11px] font-black !text-[#102747] no-underline transition hover:bg-slate-50"
                  >

                    Read Review

                  </Link>

                  <Link
                    href={`/en/brokers/${broker.slug}`}
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] bg-brand-600 px-2 text-center text-[11px] font-black !text-white no-underline transition hover:bg-brand-700"
                  >

                    Account Details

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
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-3 text-center text-[12px] font-black !text-white no-underline shadow-[0_8px_20px_rgba(37,99,235,0.15)] transition hover:opacity-90 sm:text-[13px]"
        >

          {categoryLabel}

          <span aria-hidden="true">→</span>

        </Link>

      </div>

      <div className="border-t border-slate-200 px-4 py-2.5 text-[10px] leading-5 text-slate-500">

        Broker Alarab may receive compensation through
        certain commercial referral links.
        Product availability, account eligibility
        and trading conditions vary by jurisdiction
        and regulated legal entity. Inclusion does
        not imply that every broker accepts residents
        of every country.

      </div>

    </aside>
  );
}

/* =========================================================
   GOLD VS DOLLAR — CONCEPTUAL DIAGRAM
   Illustrative only — not historical data
========================================================= */

function GoldDollarRelationshipChart() {
  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-slate-200 bg-white">

      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4 sm:p-5">

        <h3 className="text-[16px] font-black text-[#102747] sm:text-[20px]">

          The Traditional Inverse Gold–Dollar Relationship

        </h3>

        <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

          An illustrative example of gold and the
          US dollar moving in opposite directions.

        </p>

      </div>

      <div className="p-3 sm:p-5">

        <svg
          viewBox="0 0 640 250"
          role="img"
          aria-label="Illustrative chart showing gold rising as the US dollar declines, not historical market data"
          className="mx-auto block h-auto w-full"
        >

          <defs>

            <linearGradient
              id="goldRelationshipGradientEN"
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
            fill="url(#goldRelationshipGradientEN)"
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

              Gold — XAUUSD

            </span>

          </div>

          <div className="flex items-center gap-2">

            <span className="h-2.5 w-6 rounded-full bg-[#2563eb]" />

            <span className="text-[11px] font-black text-[#102747] sm:text-[13px]">

              US Dollar Index — DXY

            </span>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500">

        Conceptual illustration only.
        The lines do not represent historical
        prices or investment returns and do not
        imply a permanently inverse relationship.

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
    name: "Euro",
    symbol: "EUR",
    weight: 57.6,
    color: "#2563eb",
  },
  {
    code: "jp",
    name: "Japanese Yen",
    symbol: "JPY",
    weight: 13.6,
    color: "#0891b2",
  },
  {
    code: "gb",
    name: "British Pound",
    symbol: "GBP",
    weight: 11.9,
    color: "#6366f1",
  },
  {
    code: "ca",
    name: "Canadian Dollar",
    symbol: "CAD",
    weight: 9.1,
    color: "#dc2626",
  },
  {
    code: "se",
    name: "Swedish Krona",
    symbol: "SEK",
    weight: 4.2,
    color: "#d97706",
  },
  {
    code: "ch",
    name: "Swiss Franc",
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

          US Dollar Index Currency Composition

        </h3>

        <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

          Relative currency weights under
          the ICE US Dollar Index methodology.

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
              className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_46px] items-center gap-2 sm:grid-cols-[170px_minmax(0,1fr)_65px]"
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

                  <span className="block text-left text-[9px] font-bold text-slate-400">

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

              <div className="text-center text-[11px] font-black tabular-nums text-[#102747] sm:text-[13px]">

                {currency.weight.toFixed(1)}%

              </div>

            </div>

          ))}

        </div>

        <div className="mt-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 text-center">

          <div className="text-[28px] font-black leading-none text-brand-600 sm:text-[34px]">

            57.6%

          </div>

          <div className="mt-2 text-[11px] font-bold leading-6 text-[#102747]">

            The Euro's Weight in the US Dollar Index

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500">

        Source: ICE US Dollar Index methodology.
        Weights represent the fixed currency
        composition used in this index.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   HISTORICAL GOLD PERFORMANCE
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

          Gold Performance in Selected Years

        </h3>

        <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">

          Annual gold returns in US dollars,
          based on World Gold Council reports.

        </p>

      </div>

      <div className="p-4 sm:p-6">

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-3 text-center sm:p-5">

            <span className="text-[11px] font-bold text-slate-500">

              Gold Performance 2024

            </span>

            <div className="mt-2 text-[28px] font-black leading-none text-amber-700 sm:text-[40px]">

              +25.5%

            </div>

          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-5">

            <span className="text-[11px] font-bold text-slate-500">

              Gold Performance 2025

            </span>

            <div className="mt-2 text-[28px] font-black leading-none text-emerald-700 sm:text-[40px]">

              ≈ +67%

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

        Source: World Gold Council reports for
        2020, 2023, 2024 and 2025.
        Selected annual observations only,
        not a continuous time series or a
        measured gold–dollar correlation.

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

          Understanding the Correlation Coefficient

        </h3>

      </div>

      <div className="p-4 sm:p-5">

        <div
          dir="ltr"
          className="h-4 rounded-full bg-gradient-to-r from-[#d19d35] via-[#e2e8f0] to-[#2563eb]"
        />

        <div className="mt-2 flex justify-between text-[10px] font-black tabular-nums text-[#102747] sm:text-[12px]">

          <span>−1</span>

          <span>−0.5</span>

          <span>0</span>

          <span>+0.5</span>

          <span>+1</span>

        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">

          <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-2.5 text-center">

            <div className="text-[11px] font-black text-amber-700 sm:text-[12px]">

              Negative Correlation

            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600">

              Tendency to move in opposite directions

            </div>

          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center">

            <div className="text-[11px] font-black text-slate-600 sm:text-[12px]">

              Near Zero

            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600">

              Limited linear relationship

            </div>

          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-2.5 text-center">

            <div className="text-[11px] font-black text-brand-600 sm:text-[12px]">

              Positive Correlation

            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600">

              Tendency to move in the same direction

            </div>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500">

        Educational Pearson correlation scale,
        not a current measurement of the
        relationship between gold and DXY.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   ECONOMIC SCENARIOS
========================================================= */

const scenarios = [
  {
    dollar: "Rising",
    dollarDirection: "↑",
    dollarColor: "text-emerald-700",

    yields: "Rising",
    yieldsDirection: "↑",
    yieldsColor: "text-emerald-700",

    result: "Potential Downward Pressure",
    resultColor: "text-rose-700",

    background:
      "border-rose-100 bg-rose-50/50",

    description:
      "A stronger dollar and higher real yields may reduce gold's relative attractiveness and increase its opportunity cost.",
  },
  {
    dollar: "Falling",
    dollarDirection: "↓",
    dollarColor: "text-rose-700",

    yields: "Falling",
    yieldsDirection: "↓",
    yieldsColor: "text-rose-700",

    result: "Potential Support for Gold",
    resultColor: "text-emerald-700",

    background:
      "border-emerald-100 bg-emerald-50/50",

    description:
      "A weaker dollar and declining real yields may improve gold's relative attractiveness and support investment demand.",
  },
  {
    dollar: "Rising",
    dollarDirection: "↑",
    dollarColor: "text-emerald-700",

    yields: "Falling",
    yieldsDirection: "↓",
    yieldsColor: "text-rose-700",

    result: "Conflicting Economic Signals",
    resultColor: "text-amber-700",

    background:
      "border-amber-100 bg-amber-50/50",

    description:
      "Dollar strength may pressure gold, while falling real yields may support demand for the precious metal.",
  },
  {
    dollar: "Falling",
    dollarDirection: "↓",
    dollarColor: "text-rose-700",

    yields: "Rising",
    yieldsDirection: "↑",
    yieldsColor: "text-emerald-700",

    result: "Conflicting Economic Signals",
    resultColor: "text-amber-700",

    background:
      "border-amber-100 bg-amber-50/50",

    description:
      "Dollar weakness may support gold, while higher real yields can increase the attractiveness of interest-bearing assets.",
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

              Scenario {index + 1}

            </span>

            <span className="text-[20px] font-black text-slate-300">

              {String(index + 1).padStart(2, "0")}

            </span>

          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">

            <div className="rounded-xl border border-white bg-white/90 p-3 text-center">

              <div className="text-[10px] font-bold text-slate-500">

                US Dollar Index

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

                Real Yields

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

          How Gold Can Fall in USD but Rise in Local Currency

        </h3>

      </div>

      <div className="p-4 sm:p-5">

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-rose-100 bg-rose-50 p-3 text-center sm:p-5">

            <div className="text-[11px] font-bold text-slate-500">

              Gold Price in USD

            </div>

            <div className="mt-2 text-[30px] font-black leading-none text-rose-700 sm:text-[40px]">

              −5%

            </div>

          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-5">

            <div className="text-[11px] font-bold text-slate-500">

              USD Against Local Currency

            </div>

            <div className="mt-2 text-[30px] font-black leading-none text-emerald-700 sm:text-[40px]">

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

            Theoretical Local Gold Price Change

          </div>

          <div className="mt-2 text-[36px] font-black leading-none text-emerald-700 sm:text-[48px]">

            +4.5%

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500">

        Hypothetical currency conversion example,
        excluding dealer premiums, taxes,
        transaction charges and local pricing differences.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What is the relationship between gold and the US dollar?",

    answer:
      "Gold and the US dollar frequently exhibit an inverse relationship. Dollar strength can increase gold's cost for holders of other currencies, while dollar weakness may support demand. However, the relationship changes with interest rates, real yields, investment flows and economic conditions.",
  },
  {
    question:
      "Does gold always fall when the US dollar rises?",

    answer:
      "No. Gold can rise alongside a stronger dollar when safe-haven demand, central bank purchases, investment flows or other supportive factors outweigh the negative influence of dollar strength.",
  },
  {
    question:
      "Why does gold often rise when the dollar falls?",

    answer:
      "A weaker dollar can make gold less expensive for buyers using currencies that have appreciated against the dollar, assuming its USD price is unchanged. Dollar weakness may also coincide with falling real yields or expectations of easier monetary policy.",
  },
  {
    question:
      "What is the US Dollar Index DXY?",

    answer:
      "DXY measures the value of the US dollar against a fixed basket of six currencies: the euro, Japanese yen, British pound, Canadian dollar, Swedish krona and Swiss franc.",
  },
  {
    question:
      "Can DXY alone predict gold prices?",

    answer:
      "No. DXY is one economic indicator. Gold is also influenced by real yields, interest rate expectations, central bank purchases, investment demand, geopolitical developments and market positioning.",
  },
  {
    question:
      "What is the correlation coefficient between gold and DXY?",

    answer:
      "There is no permanent correlation coefficient. The result depends on the observation period, data frequency and dollar index used. A meaningful calculation requires aligned gold and dollar return series rather than an assumed constant relationship.",
  },
  {
    question:
      "Can gold and the US dollar rise at the same time?",

    answer:
      "Yes. During certain financial or geopolitical crises, demand for dollars may increase because of liquidity and funding requirements, while investors and central banks may simultaneously increase demand for gold.",
  },
  {
    question:
      "How do US interest rates affect gold?",

    answer:
      "Higher real interest rates may increase the opportunity cost of holding gold because physical gold does not pay regular interest. However, the effect depends on market expectations, inflation, dollar movements and other demand factors.",
  },
  {
    question:
      "Does higher inflation always increase gold prices?",

    answer:
      "No. Inflation can support demand for gold as a hedge, but it can also lead to tighter monetary policy, stronger real yields and dollar appreciation. These developments may place downward pressure on gold.",
  },
  {
    question:
      "What is the difference between XAUUSD and DXY?",

    answer:
      "XAUUSD represents the price of gold expressed in US dollars, while DXY measures the dollar's value against a specified currency basket. They measure different financial variables.",
  },
  {
    question:
      "Why can gold rise in Australian dollars or British pounds while falling in USD?",

    answer:
      "Local gold prices depend on both the international USD gold price and the exchange rate. If the local currency weakens sufficiently against the US dollar, gold may rise in local currency even when its USD price falls.",
  },
  {
    question:
      "Does the US dollar also affect other commodity prices?",

    answer:
      "Dollar movements can influence commodities priced internationally in US dollars, including silver, oil and copper. However, each commodity has distinct supply, demand, inventory and economic drivers.",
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

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc] text-[10px] font-black text-brand-600">

            {String(index + 1).padStart(2, "0")}

          </span>

          <div className="min-w-0 flex-1">

            <div className="break-words text-left text-[11px] font-black leading-6 text-brand-600 sm:text-[13px]">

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

export default async function GoldDollarRelationshipPageEN() {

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

      language="en"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.heroDescription}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="Economic Research & Market Analysis"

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

            Gold and the US dollar frequently
            exhibit an inverse relationship.
            When the dollar strengthens,
            gold may face downward pressure,
            while a weaker dollar can support
            precious metal prices.

            However, this relationship is not
            permanent, and dollar movements
            alone cannot reliably predict
            the direction of gold prices.

          </Paragraph>

          <Paragraph>

            In 2024, for example, gold gained
            25.5% according to World Gold
            Council benchmark data despite
            strength in the US dollar.

            During other periods, rising US
            Treasury yields and dollar appreciation
            have placed pressure on gold.

            These contrasting outcomes illustrate
            why gold analysis requires a broader
            economic perspective.

          </Paragraph>

          <Paragraph>

            This Broker Alarab research guide
            examines the relationship between
            gold and the US dollar, the composition
            of the US Dollar Index, historical
            gold performance, real yields,
            inflation and the economic conditions
            that can alter the traditional
            gold–dollar relationship.

            It also explains why gold returns
            can differ significantly across
            international currencies.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          01. QUICK SUMMARY
      ====================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="Report Summary"
        title="Gold and the US Dollar Relationship at a Glance"
      >

        <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-3">

          {[
            {
              value: "XAUUSD",
              title: "Gold Price",
              note: "Gold quoted in US dollars",
              color: "text-amber-700",
              background:
                "border-amber-100 bg-amber-50/60",
            },
            {
              value: "DXY",
              title: "US Dollar Index",
              note: "USD against six currencies",
              color: "text-brand-600",
              background:
                "border-blue-100 bg-[#edf4fc]",
            },
            {
              value: "57.6%",
              title: "Euro Weight",
              note: "Largest component of DXY",
              color: "text-brand-600",
              background:
                "border-blue-100 bg-[#f3f7fd]",
            },
            {
              value: "+25.5%",
              title: "Gold Return in 2024",
              note: "An exception to the traditional inverse relationship",
              color: "text-emerald-700",
              background:
                "border-emerald-100 bg-emerald-50",
            },
          ].map((item) => (

            <div
              key={item.title}
              className={`rounded-[14px] border p-3 text-center sm:p-5 ${item.background}`}
            >

              <div className={`text-[24px] font-black leading-none tabular-nums sm:text-[34px] ${item.color}`}>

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
            "Gold and the US dollar often move inversely, but the relationship is not constant.",
            "Dollar appreciation may increase gold's cost for buyers using other currencies.",
            "Real Treasury yields are an important complementary indicator.",
            "Gold and the dollar can rise together during certain economic conditions.",
            "DXY measures the dollar against six currencies, not every international currency.",
            "Local gold returns depend on both the global gold price and currency exchange rates.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          02. GOLD AND DOLLAR RELATIONSHIP
      ====================================================== */}

      <ArticleSection
        id="gold-dollar-relationship"
        eyebrow="Economic Relationship"
        title="What Is the Relationship Between Gold and the US Dollar?"
      >

        <Paragraph>

          Gold is widely priced in US dollars
          across international financial markets.

          Consequently, changes in the dollar's
          exchange value can affect the cost
          of purchasing gold for investors
          using other currencies.

          Dollar movements may also reflect
          changes in monetary policy expectations,
          global liquidity and demand for
          US financial assets.

        </Paragraph>

        <GoldDollarRelationshipChart />

        <SubHeading>

          What Happens to Gold When the Dollar Rises?

        </SubHeading>

        <Paragraph>

          When the dollar strengthens against
          another currency, purchasing the
          same quantity of gold becomes more
          expensive for holders of that currency,
          assuming the USD gold price remains unchanged.

          This can weaken some sources of demand
          and contribute to downward pressure
          on gold prices.

        </Paragraph>

        <SubHeading>

          What Happens to Gold When the Dollar Falls?

        </SubHeading>

        <Paragraph>

          A weaker dollar may reduce the cost
          of gold for buyers whose currencies
          appreciate against it.

          Dollar weakness may also accompany
          falling US yields or expectations
          of easier monetary policy, providing
          additional support for gold.

        </Paragraph>

        <DataTable
          headers={[
            "US Dollar Movement",
            "Traditional Potential Effect",
          ]}
          rows={[
            [
              <Value tone="green">Dollar Rising ↑</Value>,
              "Downward pressure on gold",
            ],
            [
              <Value tone="red">Dollar Falling ↓</Value>,
              "Support for gold prices",
            ],
            [
              "Stable Dollar",
              "Other economic factors become more important",
            ],
          ]}
          caption="The traditional relationship assumes other factors remain unchanged, which rarely occurs in actual financial markets."
        />

        <Note title="An Inverse Relationship Is Not a Standalone Trading Signal">

          A falling dollar does not guarantee
          higher gold prices, and dollar strength
          does not guarantee that gold will decline.

          Financial markets respond simultaneously
          to multiple economic and investment factors.

        </Note>

      </ArticleSection>

      {/* =====================================================
          03. GOLD PRICING IN US DOLLARS
      ====================================================== */}

      <ArticleSection
        id="why-gold-priced-in-dollars"
        eyebrow="International Gold Pricing"
        title="Why Is Gold Priced in US Dollars?"
      >

        <Paragraph>

          The US dollar plays a central role
          in international trade, financial
          transactions and commodity pricing.

          The USD price per troy ounce is
          therefore widely used as a reference
          for international gold markets,
          while prices in other currencies
          incorporate prevailing exchange rates.

        </Paragraph>

        <Paragraph>

          This means that the dollar affects
          not only US investors but also
          gold buyers across Europe, Australia,
          Asia and other international markets.

        </Paragraph>

        <SubHeading>

          Example: How Dollar Strength Changes the Cost of Gold

        </SubHeading>

        <Paragraph>

          Assume a hypothetical gold price
          of USD 3,000 per ounce.

          If EUR/USD declines from 1.10
          to 1.00, the euro has weakened
          against the US dollar.

          Even if gold's USD price remains
          unchanged, its cost in euros increases.

        </Paragraph>

        <DataTable
          headers={[
            "Variable",
            "Before USD Rise",
            "After USD Rise",
          ]}
          rows={[
            [
              "Gold in USD",
              <Value>$3,000</Value>,
              <Value>$3,000</Value>,
            ],
            [
              "EUR/USD",
              <Value>1.10</Value>,
              <Value>1.00</Value>,
            ],
            [
              "Gold in EUR",
              <Value>€2,727.27</Value>,
              <Value tone="gold">€3,000</Value>,
            ],
          ]}
          caption="Hypothetical example assuming an unchanged USD gold price and excluding transaction costs."
        />

        <div className="!my-5 rounded-[14px] border border-amber-100 bg-amber-50/60 p-4 text-center">

          <div className="text-[11px] font-bold text-slate-500">

            Theoretical Increase in Gold's Euro Price

          </div>

          <div className="mt-2 text-[32px] font-black leading-none text-amber-700 sm:text-[40px]">

            +10%

          </div>

        </div>

        <Paragraph>

          This example demonstrates that gold
          can remain unchanged in US dollars
          while becoming more expensive in
          other currencies.

          It illustrates one mechanism through
          which exchange rates may influence
          international gold demand.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          04. US DOLLAR INDEX
      ====================================================== */}

      <ArticleSection
        id="dollar-index"
        eyebrow="Global Market Indicators"
        title="What Is the US Dollar Index DXY and How Does It Affect Gold?"
      >

        <Paragraph>

          The US Dollar Index, commonly
          identified by the symbols DXY or USDX,
          measures the dollar against a specified
          basket of six major currencies.

          Traders and economists use the index
          to monitor dollar strength and assess
          its potential implications for gold,
          foreign exchange and commodity markets.

        </Paragraph>

        <DollarIndexWeights />

        <Paragraph>

          The euro accounts for{" "}

          <Strong>57.6% of the index</Strong>

          .

          As a result, substantial movements
          in the euro can strongly influence
          DXY, even when the US dollar is
          behaving differently against
          other international currencies.

        </Paragraph>

        <SubHeading>

          DXY vs the Broad Trade-Weighted Dollar Index

        </SubHeading>

        <DataTable
          headers={[
            "Indicator",
            "What It Measures",
          ]}
          rows={[
            [
              <Value>DXY / USDX</Value>,
              "US dollar against a fixed basket of six currencies.",
            ],
            [
              "Broad US Dollar Index",
              "US dollar against a wider basket of trade-weighted currencies.",
            ],
            [
              <Value>EUR/USD</Value>,
              "The euro's exchange rate against the US dollar.",
            ],
            [
              <Value tone="gold">XAU/USD</Value>,
              "The price of gold expressed in US dollars.",
            ],
          ]}
        />

        <Paragraph>

          The Federal Reserve's broad dollar
          index, available through FRED, is
          not interchangeable with the ICE
          US Dollar Index.

          Their different currency coverage
          and weighting methodologies can
          produce different performance
          and correlation results.

        </Paragraph>

        <Note title="Use the Correct Dollar Index">

          Research into the relationship between
          gold and the US dollar should clearly
          identify which dollar index is used.

          Data from a broad trade-weighted
          index should not be presented
          as historical DXY data.

        </Note>

      </ArticleSection>

      {/* =====================================================
          05. HISTORICAL PERFORMANCE
      ====================================================== */}

      <ArticleSection
        id="historical-relationship"
        eyebrow="Historical Market Research"
        title="The Historical Relationship Between Gold and the US Dollar"
      >

        <Paragraph>

          Historical market performance
          demonstrates that the dollar
          is only one of several important
          drivers of gold prices.

          Gold has experienced substantial
          gains during periods of dollar
          weakness, but it has also recorded
          positive returns during years
          characterised by dollar strength
          or restrictive monetary policy.

        </Paragraph>

        <HistoricalGoldChart />

        <SubHeading>

          2020: COVID-19 and Investment Demand

        </SubHeading>

        <Paragraph>

          Gold gained approximately 25%
          in 2020 according to the
          World Gold Council.

          The year was characterised by
          economic uncertainty, extensive
          monetary stimulus, low interest
          rates and strong investment demand.

          However, the crisis also produced
          periods of intense demand for
          US dollar liquidity, demonstrating
          how gold and dollar behaviour
          can change across different
          stages of a financial crisis.

        </Paragraph>

        <SubHeading>

          2022: Dollar Strength and Monetary Tightening

        </SubHeading>

        <Paragraph>

          The Federal Reserve's monetary
          tightening cycle and a stronger
          dollar created significant headwinds
          for gold during parts of 2022.

          Nevertheless, gold ended the year
          with a marginal positive return
          under the benchmark used by
          the World Gold Council.

          Changes in economic conditions
          and other sources of demand helped
          offset some of the pressure.

        </Paragraph>

        <SubHeading>

          2023: Financial Uncertainty and Gold Demand

        </SubHeading>

        <Paragraph>

          Gold gained approximately 15%
          during 2023, ending the year
          above USD 2,078 per ounce under
          the reference benchmark.

          Banking sector concerns, changing
          monetary policy expectations and
          sustained demand from different
          categories of investors contributed
          to the broader market environment.

        </Paragraph>

        <SubHeading>

          2024: Gold Rises Despite a Strong Dollar

        </SubHeading>

        <Paragraph>

          The year 2024 provides an important
          example of the limitations of the
          traditional inverse relationship.

          Gold gained 25.5% under the World
          Gold Council's reference benchmark,
          despite US dollar strength.

          Geopolitical uncertainty, central
          bank purchases and investment demand
          helped support gold prices.

        </Paragraph>

        <SubHeading>

          2025: Dollar Weakness and Strong Demand

        </SubHeading>

        <Paragraph>

          According to World Gold Council
          reporting published in January 2026,
          gold achieved an annual gain of
          approximately 67% during 2025.

          Its performance reflected multiple
          influences, including geopolitical
          risk, periods of dollar weakness
          and investment demand.

          The magnitude of the increase
          cannot be attributed to the dollar alone.

        </Paragraph>

        <SubHeading>

          2026: Renewed Pressure from Dollar Strength and Yields

        </SubHeading>

        <Paragraph>

          World Gold Council analysis of
          September 2026 identified higher
          US Treasury yields and dollar
          strength as factors contributing
          to pressure on gold during the month.

          Its November 2026 commentary also
          highlighted the continuing importance
          of interest rate expectations and
          real yields in gold market analysis.

        </Paragraph>

        <DataTable
          headers={[
            "Period",
            "Gold Return in USD",
            "Key Market Conditions",
          ]}
          rows={[
            [
              "2020",
              <Value tone="green">≈ +25%</Value>,
              "Monetary stimulus and investment demand",
            ],
            [
              "2022",
              "Marginal Gain",
              "Dollar strength and higher rates",
            ],
            [
              "2023",
              <Value tone="green">≈ +15%</Value>,
              "Financial uncertainty and demand",
            ],
            [
              "2024",
              <Value tone="green">+25.5%</Value>,
              "Gold gains despite dollar strength",
            ],
            [
              "2025",
              <Value tone="green">≈ +67%</Value>,
              "Investment demand and periods of dollar weakness",
            ],
            [
              "September 2026",
              "Downward Pressure",
              "Dollar strength and higher yields",
            ],
          ]}
          caption="Source: World Gold Council reports. The 2026 observations relate to specific periods and do not represent a full-year return."
        />

        <Paragraph>

          Our research on{" "}

          <InternalLink href={LINKS.goldCrashes}>

            historical gold price crashes

          </InternalLink>

          {" "}provides additional examples of
          why major gold price movements
          must be examined in their broader
          monetary and economic context.

        </Paragraph>

        {/* GOLD BROKER GROUP */}

        <BrokerShowcase
          brokers={goldBrokerGroup}
          title="Selected Gold Trading Brokers"
          description="Compare broker ratings, account conditions and gold trading costs before evaluating a suitable provider in your jurisdiction."
          categoryHref={LINKS.goldBrokers}
          categoryLabel="View the Best Gold Trading Brokers"
        />

      </ArticleSection>

      {/* =====================================================
          06. GOLD AND DOLLAR CORRELATION
      ====================================================== */}

      <ArticleSection
        id="correlation"
        eyebrow="Statistical Analysis"
        title="How Is the Correlation Between Gold and the US Dollar Measured?"
      >

        <Paragraph>

          A correlation coefficient measures
          the direction and strength of a
          linear relationship between two
          sets of observations.

          The Pearson correlation coefficient
          ranges from negative one to positive
          one, with negative values indicating
          inverse relationships and positive
          values indicating positive relationships.

        </Paragraph>

        <CorrelationScale />

        <DataTable
          headers={[
            "Correlation Coefficient",
            "Interpretation",
          ]}
          rows={[
            [
              <Value tone="gold">−1.00</Value>,
              "Perfect negative linear correlation",
            ],
            [
              <Value tone="gold">−0.50</Value>,
              "Moderate negative correlation",
            ],
            [
              <Value>0.00</Value>,
              "No linear correlation",
            ],
            [
              <Value>+0.50</Value>,
              "Moderate positive correlation",
            ],
            [
              <Value>+1.00</Value>,
              "Perfect positive linear correlation",
            ],
          ]}
          caption="Illustrative coefficient values, not measured results for the current gold and dollar relationship."
        />

        <SubHeading>

          Why Does the Gold–Dollar Correlation Change?

        </SubHeading>

        <Paragraph>

          The inverse relationship may be
          more pronounced when monetary
          policy is a dominant driver
          of financial markets.

          It may weaken when safe-haven
          demand, central bank purchases
          or investment flows become
          more influential.

          Correlation results also depend
          on whether daily, weekly or
          monthly returns are measured,
          and on the length of the
          observation period.

        </Paragraph>

        <Paragraph>

          World Gold Council research
          has used rolling three-year
          correlations based on monthly
          observations to examine the
          changing relationship between
          gold, the dollar and bond yields.

          Rolling analysis provides more
          information about changing market
          conditions than assuming a single
          permanent correlation coefficient.

        </Paragraph>

        <SubHeading>

          How to Calculate Gold and Dollar Correlation

        </SubHeading>

        <ArticleList
          items={[
            "Obtain a reliable historical gold price series denominated in US dollars.",
            "Identify the specific US dollar index being studied.",
            "Align observation dates and data frequency across both series.",
            "Calculate monthly or daily returns rather than relying on raw price levels.",
            "Calculate the Pearson correlation coefficient between aligned returns.",
            "Compare results across multiple periods or rolling observation windows.",
          ]}
        />

        <div className="!my-5 rounded-[14px] border border-blue-100 bg-[#f3f7fd] p-4 text-center">

          <div className="text-[12px] font-black text-[#102747]">

            Monthly Return Formula

          </div>

          <div
            dir="ltr"
            className="mt-3 break-words text-[13px] font-black tabular-nums text-brand-600 sm:text-[17px]"
          >

            Return = (Pt / Pt−1 − 1) × 100

          </div>

          <div className="mt-2 text-[10px] leading-6 text-slate-500">

            Current month-end price divided by
            the previous month-end price,
            minus one, expressed as a percentage.

          </div>

        </div>

        <Note title="Correlation Does Not Establish Causation">

          A strong negative correlation during
          a particular period does not establish
          that dollar movements independently
          caused every change in gold prices.

          Nor does it guarantee that the
          same relationship will persist.

        </Note>

      </ArticleSection>

      {/* =====================================================
          07. GOLD AND DOLLAR RISING TOGETHER
      ====================================================== */}

      <ArticleSection
        id="both-rise"
        eyebrow="Exceptions to the Traditional Relationship"
        title="Why Do Gold and the US Dollar Sometimes Rise Together?"
      >

        <Paragraph>

          Gold and the dollar can appreciate
          simultaneously when different
          economic factors support demand
          for each asset.

          The dollar is widely used for
          liquidity, funding and international
          payments, while gold may be held
          for diversification, reserve
          management and protection against
          certain financial risks.

        </Paragraph>

        <div className="!my-6 grid grid-cols-2 gap-3">

          <div className="rounded-[14px] border border-amber-100 bg-amber-50/60 p-3 text-center sm:p-5">

            <div className="text-[22px] font-black text-amber-700 sm:text-[28px]">

              XAUUSD ↑

            </div>

            <div className="mt-2 text-[12px] font-black text-[#102747]">

              Rising Gold

            </div>

            <p className="!mb-0 mt-2 text-[10px] leading-6 text-slate-600 sm:text-[12px]">

              Diversification and safe-haven demand

            </p>

          </div>

          <div className="rounded-[14px] border border-blue-100 bg-blue-50/70 p-3 text-center sm:p-5">

            <div className="text-[22px] font-black text-brand-600 sm:text-[28px]">

              DXY ↑

            </div>

            <div className="mt-2 text-[12px] font-black text-[#102747]">

              Rising US Dollar

            </div>

            <p className="!mb-0 mt-2 text-[10px] leading-6 text-slate-600 sm:text-[12px]">

              Demand for dollar liquidity and assets

            </p>

          </div>

        </div>

        <SubHeading>

          1. Financial and Geopolitical Crises

        </SubHeading>

        <Paragraph>

          During periods of heightened
          uncertainty, some investors
          may increase their dollar holdings,
          while others increase exposure
          to gold.

          Demand for both assets can therefore
          rise at the same time.

          However, during severe liquidity
          shortages, investors may also
          sell gold to obtain cash or meet
          financial obligations.

        </Paragraph>

        <SubHeading>

          2. Central Bank Gold Purchases

        </SubHeading>

        <Paragraph>

          Central bank gold purchases are
          not necessarily driven by short-term
          movements in the US dollar.

          Reserve diversification, long-term
          risk management and strategic
          asset allocation may motivate
          official-sector gold demand.

          Such purchases can support gold
          even when dollar movements
          would otherwise be unfavourable.

        </Paragraph>

        <SubHeading>

          3. Weakness in Other Major Currencies

        </SubHeading>

        <Paragraph>

          DXY can rise because the euro
          or Japanese yen weakens,
          rather than because conditions
          affecting gold have changed directly.

          At the same time, gold may benefit
          from investment flows or changing
          expectations of global economic risk.

        </Paragraph>

        <SubHeading>

          4. Different Investment Time Horizons

        </SubHeading>

        <Paragraph>

          Gold and the dollar may move
          in opposite directions during
          several trading days while both
          record gains over an entire year.

          Comparisons should therefore
          use matching observation periods
          rather than mixing daily movements
          with annual investment returns.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          08. INTEREST RATES AND REAL YIELDS
      ====================================================== */}

      <ArticleSection
        id="interest-rates"
        eyebrow="US Monetary Policy"
        title="How Do Interest Rates and Real Yields Affect Gold?"
      >

        <Paragraph>

          Physical gold does not generate
          regular interest payments.

          Investors may therefore compare
          the opportunity cost of holding
          gold with the returns available
          from interest-bearing assets,
          including government bonds.

          Higher real yields can increase
          this opportunity cost.

        </Paragraph>

        <SubHeading>

          What Is a Real Yield?

        </SubHeading>

        <Paragraph>

          A real yield represents a return
          adjusted for inflation.

          For forward-looking economic
          analysis, a simplified estimate
          subtracts expected inflation
          from a nominal interest rate
          or bond yield.

        </Paragraph>

        <div className="!my-6 rounded-[16px] border border-blue-100 bg-[#f3f7fd] p-4 text-center sm:p-5">

          <h3 className="text-[15px] font-black text-[#102747]">

            Approximate Real Yield Calculation

          </h3>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">

            <div className="rounded-xl border border-blue-100 bg-white p-3">

              <div className="text-[11px] font-bold text-slate-500">

                Nominal Yield

              </div>

              <div className="mt-1 text-[27px] font-black text-brand-600">

                4.5%

              </div>

            </div>

            <div className="rounded-xl border border-amber-100 bg-white p-3">

              <div className="text-[11px] font-bold text-slate-500">

                Expected Inflation

              </div>

              <div className="mt-1 text-[27px] font-black text-amber-700">

                2.5%

              </div>

            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3">

              <div className="text-[11px] font-bold text-emerald-700">

                Approximate Real Yield

              </div>

              <div className="mt-1 text-[27px] font-black text-emerald-700">

                2.0%

              </div>

            </div>

          </div>

          <p className="!mb-0 mt-3 text-[10px] leading-6 text-slate-500">

            Hypothetical illustration only.
            These figures do not represent
            current US inflation or Treasury yields.

          </p>

        </div>

        <SubHeading>

          Real Yields Can Rise Without Higher Nominal Rates

        </SubHeading>

        <DataTable
          headers={[
            "Nominal Yield",
            "Expected Inflation",
            "Approx. Real Yield",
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
          caption="Hypothetical examples using the approximate real yield formula."
        />

        <Paragraph>

          An unchanged nominal yield does
          not necessarily imply an unchanged
          real yield.

          Falling inflation expectations
          can increase real yields even
          if the nominal yield remains stable,
          potentially altering gold's relative
          attractiveness.

        </Paragraph>

        <SubHeading>

          Which Real Yield Indicator Should Gold Traders Monitor?

        </SubHeading>

        <Paragraph>

          The 10-year US Treasury
          Inflation-Protected Securities
          yield is a widely referenced
          market indicator when analysing
          gold and real interest rates.

          Historical observations are
          available through the{" "}

          <a
            href="https://fred.stlouisfed.org/series/DFII10"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-brand-600 hover:underline"
          >

            Federal Reserve Economic Data database

          </a>

          .

        </Paragraph>

        <Paragraph>

          For a more detailed examination
          of monetary policy expectations,
          explore our report on{" "}

          <InternalLink href={LINKS.goldFed}>

            how gold reacts to Federal Reserve decisions

          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          09. GOLD, DOLLAR AND INFLATION
      ====================================================== */}

      <ArticleSection
        id="inflation"
        eyebrow="Inflation and Purchasing Power"
        title="How Do Inflation, Gold and the US Dollar Interact?"
      >

        <Paragraph>

          Inflation influences gold through
          changes in purchasing power,
          monetary policy expectations
          and real interest rates.

          Higher inflation may encourage
          investment in gold as a potential
          hedge, but it may also prompt
          central banks to tighten
          monetary policy.

        </Paragraph>

        <Paragraph>

          If rising inflation leads to
          higher expected interest rates,
          stronger real yields and dollar
          appreciation, gold may face
          downward pressure even during
          a period of elevated inflation.

        </Paragraph>

        <DataTable
          headers={[
            "Economic Conditions",
            "Potential Effect on Gold",
          ]}
          rows={[
            [
              "High Inflation and Low Real Yields",
              "Potential support for gold demand",
            ],
            [
              "High Inflation and Restrictive Monetary Policy",
              "Pressure or volatility depending on yields and the dollar",
            ],
            [
              "Falling Inflation and Declining Yields",
              "Potential support for gold prices",
            ],
            [
              "Falling Inflation and Rising Real Yields",
              "Higher opportunity cost of holding gold",
            ],
          ]}
        />

        <Paragraph>

          The implications of inflation
          reports depend on existing market
          expectations and whether new
          information changes the anticipated
          direction of monetary policy.

        </Paragraph>

        <Paragraph>

          This relationship is examined
          in greater detail in our
          historical research on{" "}

          <InternalLink href={LINKS.goldInflation}>

            how US inflation affects gold prices

          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          10. ECONOMIC MARKET SCENARIOS
      ====================================================== */}

      <ArticleSection
        id="market-scenarios"
        eyebrow="Economic Scenario Analysis"
        title="Four Scenarios for Gold, the Dollar and Real Yields"
      >

        <Paragraph>

          Monitoring the direction of
          the dollar and real yields
          together can provide a more
          comprehensive economic framework
          for understanding gold prices.

          When both factors suggest a
          similar outcome, the economic
          interpretation may be more consistent.

          When they provide conflicting
          signals, additional sources of
          demand and financial risk become
          particularly important.

        </Paragraph>

        <ScenarioCards />

        <SubHeading>

          Factors That Can Override These Scenarios

        </SubHeading>

        <ArticleList
          items={[
            "Escalating financial or geopolitical uncertainty.",
            "Changes in official-sector gold purchases.",
            "Investment flows into or out of gold-backed funds.",
            "Changes in futures market positioning.",
            "Financial liquidity shortages and demand for cash.",
            "Unexpected developments in growth, inflation or monetary policy.",
          ]}
        />

        <Paragraph>

          These variables should also be
          considered when evaluating our{" "}

          <InternalLink href={LINKS.goldForecast}>

            gold price forecast for 2027

          </InternalLink>

          .

          Changes in the relationship between
          the dollar, yields and investment
          demand can materially alter
          future gold price scenarios.

        </Paragraph>

        <SubHeading>

          Does the Dollar Affect Silver, Oil and Copper as Well?

        </SubHeading>

        <Paragraph>

          Dollar movements can influence
          other internationally priced
          commodities, including silver,
          crude oil and copper.

          However, crude oil is strongly
          affected by production and
          consumption, while copper and
          silver are also influenced by
          industrial demand.

          The gold–dollar relationship
          should therefore not be applied
          mechanically to every commodity.

        </Paragraph>

        <DataTable
          headers={[
            "Commodity",
            "Additional Price Drivers",
          ]}
          rows={[
            [
              "Gold",
              "Real yields, investment demand and central bank purchases",
            ],
            [
              "Silver",
              "Industrial and investment demand",
            ],
            [
              "Crude Oil",
              "Production, inventories and global consumption",
            ],
            [
              "Copper",
              "Industrial growth, construction and investment",
            ],
            [
              "Natural Gas",
              "Weather, inventories, production and regional demand",
            ],
          ]}
        />

        {/* COMMODITIES BROKER GROUP */}

        <BrokerShowcase
          brokers={commoditiesBrokerGroup}
          title="Gold and Commodities Trading Brokers"
          description="Explore broker reviews and compare access to metals, energy markets and other commodity-related financial instruments."
          categoryHref={LINKS.commoditiesBrokers}
          categoryLabel="View the Best Commodities Trading Brokers"
        />

      </ArticleSection>

      {/* =====================================================
          11. GOLD PRICES IN INTERNATIONAL CURRENCIES
========================================================= */}

      <ArticleSection
        id="international-currencies"
        eyebrow="International Gold Markets"
        title="How Does the US Dollar Affect Gold Prices in Other Currencies?"
      >

        <Paragraph>

          International investors should
          distinguish between gold's price
          in US dollars and its price
          in their own domestic currency.

          Gold priced in British pounds,
          euros, Australian dollars,
          Singapore dollars or Japanese yen
          can deliver different returns
          over the same observation period.

          The difference arises from
          movements in currency exchange rates.

        </Paragraph>

        <div className="!my-6 rounded-[15px] border border-amber-100 bg-amber-50/60 p-4 text-center sm:p-5">

          <h3 className="text-[15px] font-black text-[#102747]">

            Local Currency Gold Price Formula

          </h3>

          <div className="mt-4 rounded-xl border border-amber-100 bg-white p-3 text-[13px] font-black leading-7 text-amber-800 sm:text-[16px]">

            Gold Price in USD × Local Currency Units per USD

          </div>

          <p className="!mb-0 mt-3 text-[11px] leading-6 text-slate-500">

            Theoretical conversion before transaction
            costs, taxes, physical gold premiums
            and local market pricing differences.

          </p>

        </div>

        <LocalGoldPriceExample />

        <SubHeading>

          Example: Gold Prices in Australian Dollars

        </SubHeading>

        <Paragraph>

          Assume a hypothetical international
          gold price of USD 3,000 per ounce
          and an AUD/USD exchange rate of 0.65.

          Dividing the USD gold price by
          the exchange rate gives an estimated
          Australian dollar value of approximately
          AUD 4,615.38 per troy ounce.

          If the Australian dollar weakens
          to 0.60 while the USD gold price
          remains unchanged, the theoretical
          local gold price rises to AUD 5,000.

        </Paragraph>

        <DataTable
          headers={[
            "Variable",
            "Initial Value",
            "After AUD Weakness",
          ]}
          rows={[
            [
              "Gold Price in USD",
              <Value>$3,000</Value>,
              <Value>$3,000</Value>,
            ],
            [
              "AUD/USD",
              <Value>0.65</Value>,
              <Value>0.60</Value>,
            ],
            [
              "Gold Price in AUD",
              <Value>A$4,615.38</Value>,
              <Value tone="gold">A$5,000</Value>,
            ],
          ]}
          caption="Hypothetical exchange rate example, not current Australian dollar or gold market prices."
        />

        <div className="!my-5 rounded-[14px] border border-emerald-100 bg-emerald-50 p-4 text-center">

          <div className="text-[11px] font-bold text-emerald-700">

            Increase in Gold's Australian Dollar Price

          </div>

          <div className="mt-2 text-[32px] font-black leading-none text-emerald-700 sm:text-[40px]">

            +8.33%

          </div>

        </div>

        <SubHeading>

          How Gold Pricing Differs Across International Markets

        </SubHeading>

        <DataTable
          headers={[
            "Market",
            "Currency Considerations",
          ]}
          rows={[
            [
              <CountryName code="us" name="United States" />,
              "USD-denominated gold provides the direct international price reference.",
            ],
            [
              <CountryName code="gb" name="United Kingdom" />,
              "GBP/USD movements influence gold returns in British pounds.",
            ],
            [
              <CountryName code="eu" name="Euro Area" />,
              "EUR/USD movements affect gold prices in euros.",
            ],
            [
              <CountryName code="au" name="Australia" />,
              "AUD/USD movements influence local gold valuations.",
            ],
            [
              <CountryName code="sg" name="Singapore" />,
              "USD/SGD changes can affect gold prices in Singapore dollars.",
            ],
            [
              <CountryName code="jp" name="Japan" />,
              "USD/JPY movements influence the yen-denominated price of gold.",
            ],
            [
              <CountryName code="my" name="Malaysia" />,
              "USD/MYR movements contribute to differences between global and local gold prices.",
            ],
            [
              <CountryName code="za" name="South Africa" />,
              "USD/ZAR movements can materially affect gold valuations in rand.",
            ],
          ]}
          caption="General currency conversion considerations rather than current exchange rates or investment forecasts."
        />

        <SubHeading>

          Does Buying Gold in a Local Currency Remove Currency Risk?

        </SubHeading>

        <Paragraph>

          Purchasing a gold-related investment
          quoted in a local currency does not
          automatically eliminate currency exposure.

          The result depends on how the
          investment is structured, whether
          the underlying gold exposure is
          priced internationally in dollars,
          and whether currency hedging is used.

          Currency-hedged and unhedged
          gold investments may therefore
          deliver different returns.

        </Paragraph>

        <Note title="Physical Gold Prices and XAUUSD Are Not Identical">

          Retail gold prices can include
          dealer premiums, manufacturing
          costs, taxes and local supply
          and demand conditions.

          Gold CFDs, futures and exchange-traded
          products have their own contract
          specifications, costs and risks.

        </Note>

      </ArticleSection>

      {/* =====================================================
          12. PRACTICAL GOLD MARKET ANALYSIS
      ====================================================== */}

      <ArticleSection
        id="trading-analysis"
        eyebrow="Practical Market Analysis"
        title="How to Use the US Dollar Index to Analyse Gold"
      >

        <Paragraph>

          Dollar strength or weakness alone
          is insufficient for evaluating
          gold trading opportunities.

          A broader analytical framework
          incorporates monetary policy,
          real yields, investment demand,
          market conditions and execution risk.

        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">

          {[
            {
              title: "US Dollar Index Direction",

              text:
                "Monitor DXY using a time frame consistent with the intended market analysis or investment horizon.",
            },
            {
              title: "US Real Treasury Yields",

              text:
                "Observe changes in inflation-indexed Treasury yields and the potential opportunity cost of holding gold.",
            },
            {
              title: "Interest Rate Expectations",

              text:
                "Follow changes in market expectations for the Federal Reserve's future monetary policy.",
            },
            {
              title: "Inflation and Employment Data",

              text:
                "Evaluate how economic releases alter dollar and interest rate expectations.",
            },
            {
              title: "Global Gold Demand and Risk",

              text:
                "Monitor investment flows, central bank purchases and geopolitical developments.",
            },
            {
              title: "Gold Price Behaviour",

              text:
                "Examine market trends, volatility and price levels without assuming a permanent correlation.",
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

          What Does It Mean When Gold Does Not Fall as DXY Rises?

        </SubHeading>

        <Paragraph>

          If the dollar strengthens without
          a corresponding decline in gold,
          supportive demand or other economic
          developments may be offsetting
          the dollar's influence.

          This divergence is useful for
          investigating market conditions,
          but it does not independently
          establish that gold will
          continue to rise.

          New information, investment flows
          and changes in market positioning
          can quickly alter the relationship.

        </Paragraph>

        <SubHeading>

          When Is Monitoring Gold and the Dollar Particularly Useful?

        </SubHeading>

        <DataTable
          headers={[
            "Event or Period",
            "Factors to Monitor",
          ]}
          rows={[
            [
              "Federal Reserve Decisions",
              "Interest rate expectations, dollar movements and yields",
            ],
            [
              "US CPI Releases",
              "Inflation surprises and changes in policy expectations",
            ],
            [
              "US Nonfarm Payrolls",
              "Labour market conditions and monetary policy implications",
            ],
            [
              "New York Trading Session",
              "Dollar activity, liquidity and market volatility",
            ],
            [
              "Unexpected Financial Crises",
              "Liquidity requirements and safe-haven demand",
            ],
          ]}
        />

        <Paragraph>

          Our guides to the{" "}

          <InternalLink href={LINKS.goldHours}>

            best times to trade gold

          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.forexHours}>

            global forex market opening and closing times

          </InternalLink>

          {" "}examine how financial market
          activity changes throughout
          international trading sessions.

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

                Track Global Trading Sessions

              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                Explore scheduled London, New York,
                Tokyo and Sydney trading sessions,
                market opening times and countdowns
                in your local time zone.

              </p>

            </div>

          </div>

          <Link
            href={LINKS.marketHours}
            className="mt-4 flex min-h-[43px] w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-3 text-center text-[12px] font-black !text-white no-underline transition hover:bg-brand-700"
          >

            Global Market Hours Tool

            <span aria-hidden="true">→</span>

          </Link>

        </div>

        <Paragraph>

          Traders who are unfamiliar with
          leveraged gold products can also
          explore our guide to{" "}

          <InternalLink href={LINKS.goldBeginners}>

            gold trading for beginners

          </InternalLink>

          {" "}to understand contract sizes,
          margin requirements, leverage
          and trading costs before applying
          economic indicators to market analysis.

        </Paragraph>

        <Note title="Correlation Is Not a Substitute for Risk Management">

          Gold and the dollar can behave
          unexpectedly during financial crises
          and major economic announcements.

          Leveraged trading may result in
          substantial losses even when
          a longer-term economic interpretation
          ultimately proves correct.

        </Note>

      </ArticleSection>

      {/* =====================================================
          13. EDITORIAL CONCLUSION
      ====================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Broker Alarab Market Analysis"
        title="Broker Alarab's Conclusion on Gold and the US Dollar"
      >

        <Paragraph>

          The relationship between gold
          and the US dollar provides
          an important component of
          economic market analysis,
          but it does not offer a
          complete explanation of
          gold price movements.

          Dollar strength can place
          pressure on gold under certain
          conditions, while official-sector
          demand, investment flows and
          financial uncertainty can
          outweigh that influence.

        </Paragraph>

        <Paragraph>

          In our assessment, DXY is most
          useful when considered alongside
          real yields, monetary policy
          expectations, global demand
          and financial risk.

          It is equally important to
          identify the relevant time horizon
          and recognise that historical
          relationships are subject to change.

        </Paragraph>

        <div className="!my-6 rounded-[16px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-5">

          <h3 className="mb-3 text-[16px] font-black text-[#102747]">

            Key Findings

          </h3>

          <ArticleList
            items={[
              "The inverse gold–dollar relationship is a common tendency, not a permanent rule.",
              "DXY measures the US dollar against six currencies and is heavily weighted towards the euro.",
              "Higher real yields may increase the opportunity cost of holding gold.",
              "Gold and the US dollar can appreciate simultaneously.",
              "Historical correlation varies across observation periods and data frequencies.",
              "International gold returns depend partly on currency exchange rates.",
              "No individual economic indicator is sufficient for making trading decisions.",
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

              Best Gold Trading Brokers

            </h3>

            <p className="!mb-0 mt-2 flex-1 text-[11px] leading-6 text-slate-600">

              Compare broker reviews, gold trading
              conditions, account features and
              trading-related costs.

            </p>

            <span className="mt-3 border-t border-amber-100 pt-3 text-[12px] font-black text-amber-700">

              Explore Gold Brokers →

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

              Best Commodities Trading Brokers

            </h3>

            <p className="!mb-0 mt-2 flex-1 text-[11px] leading-6 text-slate-600">

              Explore brokers offering access
              to metals, energy and other
              international commodity markets.

            </p>

            <span className="mt-3 border-t border-blue-100 pt-3 text-[12px] font-black text-brand-600">

              Explore Commodities Brokers →

            </span>

          </Link>

        </div>

        <Paragraph>

          Before selecting a trading provider,
          verify the regulated legal entity,
          applicable investor protections,
          account eligibility and available
          financial products in your jurisdiction.

          Broker Alarab's{" "}

          <InternalLink href={LINKS.licenses}>

            broker licence verification tool

          </InternalLink>

          {" "}provides regulatory references
          that can support this process.

          International broker availability
          should not be interpreted as
          authorisation to provide every
          financial product in every country.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          14. FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Gold and US Dollar Relationship FAQ"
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
        eyebrow="Research Methodology and Transparency"
        title="Research Methodology and Reference Sources"
      >

        <Paragraph>

          This report was prepared using
          World Gold Council research,
          annual and monthly gold market
          reports, ICE US Dollar Index
          methodology and publicly
          available economic data from FRED.

        </Paragraph>

        <ArticleList
          items={[
            "Using gold performance figures published in World Gold Council reports.",
            "Examining selected historical periods to illustrate changes in gold and dollar relationships.",
            "Distinguishing the ICE US Dollar Index from the Federal Reserve's broad trade-weighted dollar index.",
            "Separating published historical observations from conceptual illustrations and hypothetical examples.",
            "Avoiding an assumed permanent correlation coefficient between gold and the dollar.",
            "Using hypothetical currency conversions and real yield calculations for educational purposes.",
            "Distinguishing partial-year 2026 market observations from completed annual performance.",
          ]}
        />

        <SubHeading>

          Official Sources and References

        </SubHeading>

        <ArticleSources />

        <div className="!mt-7 rounded-[13px] border border-amber-100 bg-amber-50/60 p-4 sm:p-5">

          <p className="!mb-0 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            <strong className="text-[#102747]">

              Risk Disclaimer:

            </strong>

            {" "}This report is provided for
            research, economic analysis and
            educational purposes only.

            It does not constitute investment
            advice or a recommendation to
            buy or sell gold, currencies,
            commodities or any other
            financial instrument.

            Historical performance does not
            guarantee future results, and
            relationships between financial
            assets can change substantially.

            Trading leveraged financial products
            involves a significant risk of loss.

            Broker Alarab may receive compensation
            through certain commercial referral
            links displayed on the website.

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