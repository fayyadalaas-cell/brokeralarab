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
   ENGLISH ARTICLE — STANDARD VS RAW SPREAD
========================================================= */

const SLUG = "standard-vs-raw-spread";

const HERO_IMAGE = "/articles/standard-vs-raw-spread.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/forex-trading-guides-by-country";

const ARTICLE = {
  title:
    "Standard vs Raw Spread Accounts: Which Trading Account Is Better?",

  seoTitle:
    "Standard vs Raw Spread Accounts: Key Differences",

  shortTitle:
    "Standard vs Raw Spread Accounts",

  description:
    "Compare Standard and Raw Spread forex accounts, including spreads, commissions, execution costs, and practical examples to help you choose the right trading account.",

  heroDescription:
    "A comprehensive guide to Standard and Raw Spread trading accounts, explaining their pricing models, commissions, spreads, execution conditions, and actual trading costs through practical examples.",

  category: CATEGORY,

  subcategory: "Trading Accounts and Costs",

  author: "Broker Alarab Editorial Team",

  published: "2026-11-29",

  modified: "2026-11-29",

  heroAlt:
    "Comparison of Standard and Raw Spread forex trading accounts showing spreads, commissions, and overall trading costs",

  heroCaption:
    "Broker Alarab's guide to understanding forex account pricing models and calculating the actual cost of trading.",
};

/* =========================================================
   SEO METADATA
========================================================= */

const ARTICLE_KEYWORDS = [
  "standard vs raw spread account",
  "standard account vs raw spread",
  "raw spread vs standard account",
  "standard forex account",
  "raw spread account",
  "raw spread forex account",
  "forex trading account types",
  "raw spread account commission",
  "standard account spread",
  "zero spread forex account",
  "commission free forex account",
  "forex trading costs",
  "forex spreads and commissions",
  "best account for scalping",
  "best account for day trading",
  "best account for gold trading",
  "raw spread account advantages",
  "standard account advantages",
  "Exness Standard vs Raw Spread",
  "Pepperstone Standard vs Razor",
  "IC Markets Standard vs Raw Spread",
  "forex account comparison",
  "round turn commission",
  "forex execution costs",
  "raw spread vs ECN account",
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

  about: [
    {
      "@type": "Thing",
      name: "Standard Trading Account",
    },
    {
      "@type": "Thing",
      name: "Raw Spread Trading Account",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
    {
      "@type": "Thing",
      name: "Bid Ask Spread",
    },
    {
      "@type": "Thing",
      name: "Trading Commission",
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
    label: "Standard vs Raw Spread: Quick Summary",
  },
  {
    id: "standard-account",
    label: "What Is a Standard Account?",
  },
  {
    id: "raw-spread-account",
    label: "What Is a Raw Spread Account?",
  },
  {
    id: "comparison",
    label: "Standard vs Raw Spread Comparison",
  },
  {
    id: "spread-commission",
    label: "Spreads vs Commissions",
  },
  {
    id: "trading-cost",
    label: "How to Calculate Trading Costs",
  },
  {
    id: "cost-examples",
    label: "Practical Trading Cost Examples",
  },
  {
    id: "break-even",
    label: "When Is Raw Spread Cheaper?",
  },
  {
    id: "standard-pros-cons",
    label: "Standard Account Pros and Cons",
  },
  {
    id: "raw-pros-cons",
    label: "Raw Spread Account Pros and Cons",
  },
  {
    id: "beginners",
    label: "Best Account for Beginners",
  },
  {
    id: "scalping",
    label: "Best Account for Scalping and Day Trading",
  },
  {
    id: "gold-trading",
    label: "Standard vs Raw Spread for Gold Trading",
  },
  {
    id: "brokers",
    label: "Brokers Offering Both Account Types",
  },
  {
    id: "liquidity-news",
    label: "Market Liquidity and Economic News",
  },
  {
    id: "execution",
    label: "Execution Quality and Slippage",
  },
  {
    id: "common-mistakes",
    label: "Common Account Selection Mistakes",
  },
  {
    id: "choose-account",
    label: "How to Choose the Right Account",
  },
  {
    id: "countries",
    label: "Trading Accounts by Country",
  },
  {
    id: "conclusion",
    label: "Final Verdict",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "methodology",
    label: "Methodology and Sources",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  standard:
    "/en/best-brokers/accounts/standard",

  rawSpread:
    "/en/best-brokers/accounts/raw-spread",

  compareAccounts:
    "/en/compare-accounts",

  compare:
    "/en/compare",

  brokers:
    "/en/brokers",

  lowestSpread:
    "/en/lowest-spread-brokers",

  licenses:
    "/en/licenses#license-search",

  tools:
    "/en/tools",

  pipCalculator:
    "/en/tools/pip-calculator",

  marginCalculator:
    "/en/tools/margin-calculator",

  riskCalculator:
    "/en/tools/risk-calculator",

  strategies:
    "/en/strategies",

  marketHours:
    "/en/tools/market-hours",

  forexHours:
    "/en/articles/forex-market-hours",

  goldBeginners:
    "/en/articles/gold-trading-for-beginners",

  goldHours:
    "/en/articles/best-time-to-trade-gold",

  goldInflation:
    "/en/articles/us-inflation-impact-on-gold",

  goldFed:
    "/en/articles/gold-reaction-fed-decisions",

  scamBrokers:
    "/en/articles/how-to-detect-scam-brokers",
};

/* =========================================================
   FEATURED BROKERS
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "pepperstone",
  "icmarkets",
];

const BROKER_ACCOUNT_DETAILS: Record<
  string,
  {
    standard: string;
    raw: string;
    description: string;
  }
> = {
  exness: {
    standard: "Standard",
    raw: "Raw Spread",
    description:
      "Offers Standard accounts alongside a Raw Spread account within its professional account range.",
  },

  pepperstone: {
    standard: "Standard",
    raw: "Razor",
    description:
      "Offers spread-based forex pricing on Standard accounts and raw spread plus commission pricing on Razor accounts.",
  },

  icmarkets: {
    standard: "Standard",
    raw: "Raw Spread",
    description:
      "Offers Standard and Raw Spread accounts, with pricing conditions varying by account, platform, and entity.",
  },
};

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
      "Standard vs Raw Spread EN article brokers:",
      error.message
    );

    return [];
  }

  const brokers = (data ?? []) as ArticleBroker[];

  return BROKER_SLUGS
    .map((slug) =>
      brokers.find((broker) => broker.slug === slug)
    )
    .filter(
      (broker): broker is ArticleBroker =>
        broker !== undefined
    );
}

/* =========================================================
   SHARED INTERNAL LINK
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
      className="font-bold text-brand-600 underline decoration-blue-200 underline-offset-4 transition hover:text-brand-700 hover:decoration-brand-600"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   NUMERIC VALUES
========================================================= */

function Value({
  children,
  green = false,
}: {
  children: ReactNode;
  green?: boolean;
}) {
  return (
    <bdi
      dir="ltr"
      className={`font-black tabular-nums ${
        green
          ? "text-emerald-700"
          : "text-[#173c68]"
      }`}
    >
      {children}
    </bdi>
  );
}

/* =========================================================
   RESPONSIVE ARTICLE TABLE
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
    compact || headers.length <= 3;

  return (
    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="w-full overflow-x-auto rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="ltr"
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
                  className="break-words px-2 py-3 text-center align-middle font-black leading-6 text-[#173c68] sm:px-4 sm:py-3.5"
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
                className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fb] hover:bg-blue-50/60"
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
   ACCOUNT COMPARISON CTA
========================================================= */

function AccountComparisonCTA() {
  const accounts = [
    {
      name: "Standard",
      label: "Spread-Based Pricing",
      description:
        "Compare Standard trading accounts by spreads, minimum deposits, and trading conditions.",
      href: LINKS.standard,
      button: "Best Standard Accounts",
      number: "01",
    },
    {
      name: "Raw Spread",
      label: "Raw Spread Pricing",
      description:
        "Explore low-spread accounts and compare commissions and overall trading costs.",
      href: LINKS.rawSpread,
      button: "Best Raw Spread Accounts",
      number: "02",
    },
  ];

  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="border-b border-blue-100 px-4 py-4 sm:px-5">

        <span className="text-[11px] font-black text-brand-600">
          Broker Alarab Account Comparisons
        </span>

        <h3 className="mt-1 text-[17px] font-black leading-7 text-[#102747] sm:text-[20px]">
          Explore the Best Trading Accounts
        </h3>

      </div>

      <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-4">

        {accounts.map((account) => (

          <div
            key={account.name}
            className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-4 shadow-sm"
          >

            <div className="flex items-center justify-between gap-2">

              <div>

                <span className="block text-[20px] font-black text-[#102747]">
                  {account.name}
                </span>

                <span className="text-[11px] font-bold text-slate-500">
                  {account.label}
                </span>

              </div>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf2fd] text-[13px] font-black text-brand-600">
                {account.number}
              </span>

            </div>

            <p className="mt-3 text-[12px] leading-7 text-slate-600">
              {account.description}
            </p>

            <Link
              href={account.href}
              className="mt-auto flex min-h-[42px] items-center justify-center rounded-[9px] bg-brand-600 px-3 py-2 text-center text-[12px] font-black text-white transition hover:bg-brand-700"
            >
              {account.button}
              <span className="ml-2">→</span>
            </Link>

          </div>

        ))}

      </div>

      <div className="border-t border-blue-100 px-4 py-3 text-center">

        <Link
          href={LINKS.compareAccounts}
          className="text-[12px] font-black text-brand-600 hover:underline"
        >
          Explore All Trading Account Comparisons →
        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   QUICK ACCOUNT SUMMARY
========================================================= */

function QuickComparison() {
  return (
    <div className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-3">

      {[
        {
          name: "Standard",
          label: "Traditional Pricing",
          value: "Spread",
          description:
            "Forex trading costs are generally included in the spread, without a separate commission.",
        },
        {
          name: "Raw Spread",
          label: "Commission-Based Pricing",
          value: "Spread + Fee",
          description:
            "Generally offers tighter spreads with a separate trading commission.",
        },
      ].map((item) => (

        <div
          key={item.name}
          className="rounded-[14px] border border-blue-100 bg-[#f3f7fd] p-3 text-center sm:p-5"
        >

          <div className="text-[17px] font-black text-[#102747] sm:text-[23px]">
            {item.name}
          </div>

          <div className="mt-1 text-[11px] font-bold text-slate-500">
            {item.label}
          </div>

          <div className="my-4 rounded-lg bg-white px-2 py-3 text-[14px] font-black text-brand-600 sm:text-[22px]">
            {item.value}
          </div>

          <p className="text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
            {item.description}
          </p>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   TRADING COST FORMULA
========================================================= */

function CostFormula() {
  return (
    <div className="!my-6 rounded-[15px] border border-blue-100 bg-[#f1f6fd] p-4 text-center sm:p-6">

      <div className="text-[12px] font-black text-brand-600">
        Direct Trading Cost Formula
      </div>

      <div className="mt-3 text-[15px] font-black leading-8 text-[#102747] sm:text-[19px]">

        Spread Cost + Opening and Closing Commission

      </div>

      <div
        dir="ltr"
        className="mt-4 break-words rounded-[10px] border border-blue-100 bg-white p-3 text-[12px] font-black text-[#173c68] sm:text-[17px]"
      >
        Total Cost = Spread Cost + Commission
      </div>

      <p className="mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
        Overnight financing, slippage, currency conversion,
        and other applicable charges should also be considered.
      </p>

    </div>
  );
}

/* =========================================================
   COST EXAMPLE CARDS
========================================================= */

function CostExampleCards() {
  const cards = [
    {
      name: "Standard",
      spread: "1.2 Pips",
      spreadCost: "$12",
      commission: "$0",
      total: "$12",
      featured: false,
    },
    {
      name: "Raw Spread",
      spread: "0.1 Pip",
      spreadCost: "$1",
      commission: "$7",
      total: "$8",
      featured: true,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-4">

      {cards.map((card) => (

        <div
          key={card.name}
          className={`overflow-hidden rounded-[15px] border bg-white ${
            card.featured
              ? "border-blue-300 shadow-sm"
              : "border-slate-200"
          }`}
        >

          <div
            className={`px-3 py-4 text-center ${
              card.featured
                ? "bg-[#eaf2fd]"
                : "bg-[#f4f6f9]"
            }`}
          >

            <div className="text-[15px] font-black text-[#102747] sm:text-[20px]">
              {card.name}
            </div>

            <div className="mt-2 text-[29px] font-black leading-none text-brand-600 sm:text-[40px]">
              {card.total}
            </div>

            <div className="mt-2 text-[10px] font-bold text-slate-500">
              Hypothetical Direct Cost
            </div>

          </div>

          <div className="divide-y divide-slate-100 px-3 sm:px-4">

            {[
              ["Spread", card.spread],
              ["Spread Cost", card.spreadCost],
              ["Round-Turn Fee", card.commission],
            ].map(([label, value]) => (

              <div
                key={label}
                className="flex flex-wrap items-center justify-between gap-1 py-3"
              >

                <span className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  {label}
                </span>

                <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {value}
                </span>

              </div>

            ))}

          </div>

          <div className="border-t border-slate-100 px-3 py-3 text-center text-[10px] font-bold text-slate-500">
            EUR/USD — One Standard Lot
          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   COST COMPARISON CHART
========================================================= */

function CostComparisonChart() {
  const values = [
    {
      trades: "10 Trades",
      standard: 120,
      raw: 80,
    },
    {
      trades: "50 Trades",
      standard: 600,
      raw: 400,
    },
    {
      trades: "100 Trades",
      standard: 1200,
      raw: 800,
    },
  ];

  return (
    <figure className="!my-7 rounded-[16px] border border-slate-200 bg-white p-4 sm:p-6">

      <h3 className="text-center text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">
        Cumulative Trading Cost Comparison
      </h3>

      <p className="mt-1 text-center text-[11px] leading-6 text-slate-500">
        Hypothetical USD costs under unchanged pricing conditions
      </p>

      <div className="my-5 flex flex-wrap justify-center gap-4">

        <div className="flex items-center gap-2">

          <span className="h-3 w-3 rounded-sm bg-[#164c95]" />

          <span className="text-[11px] font-bold text-slate-600">
            Standard
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span className="h-3 w-3 rounded-sm bg-[#82b5e9]" />

          <span className="text-[11px] font-bold text-slate-600">
            Raw Spread
          </span>

        </div>

      </div>

      <div className="space-y-6">

        {values.map((item) => (

          <div key={item.trades}>

            <div className="mb-2 text-[12px] font-black text-[#102747]">
              {item.trades}
            </div>

            {[
              {
                name: "Standard",
                value: item.standard,
                color: "#164c95",
              },
              {
                name: "Raw Spread",
                value: item.raw,
                color: "#82b5e9",
              },
            ].map((bar) => (

              <div
                key={bar.name}
                className="mb-2 flex items-center gap-2"
              >

                <div className="h-6 min-w-0 flex-1 overflow-hidden rounded-md bg-slate-100 sm:h-8">

                  <div
                    className="h-full rounded-md"
                    style={{
                      width: `${(bar.value / 1200) * 100}%`,
                      backgroundColor: bar.color,
                    }}
                  />

                </div>

                <span className="w-[55px] shrink-0 text-center text-[11px] font-black text-[#102747] sm:w-[75px] sm:text-[13px]">
                  ${bar.value.toLocaleString("en-US")}
                </span>

              </div>

            ))}

          </div>

        ))}

      </div>

      <div className="mt-6 rounded-xl border border-blue-100 bg-[#f1f6fd] p-4 text-center">

        <div className="text-[11px] font-bold text-slate-500">
          Hypothetical Difference After 100 Trades
        </div>

        <div className="mt-2 text-[30px] font-black text-brand-600 sm:text-[36px]">
          $400
        </div>

      </div>

      <figcaption className="mt-4 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        Educational example assuming one standard lot per
        completed trade, with a direct cost of $12 for
        Standard and $8 for Raw Spread. These figures
        do not represent actual trading results.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   ADVANTAGES AND DISADVANTAGES
========================================================= */

function ProsCons({
  pros,
  cons,
}: {
  pros: string[];
  cons: string[];
}) {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      <div className="rounded-[14px] border border-emerald-100 bg-emerald-50/40 p-4">

        <h3 className="mb-4 flex items-center gap-2 text-[15px] font-black text-emerald-800">

          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-[15px]">
            ✓
          </span>

          Advantages

        </h3>

        <ul className="!m-0 !list-none space-y-3 !p-0">

          {pros.map((item) => (

            <li
              key={item}
              className="flex items-start gap-2 text-[12px] leading-7 text-slate-700 sm:text-[13px]"
            >

              <span className="mt-0.5 shrink-0 font-black text-emerald-600">
                ✓
              </span>

              <span>{item}</span>

            </li>

          ))}

        </ul>

      </div>

      <div className="rounded-[14px] border border-rose-100 bg-rose-50/40 p-4">

        <h3 className="mb-4 flex items-center gap-2 text-[15px] font-black text-rose-800">

          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-100 text-[16px]">
            −
          </span>

          Disadvantages

        </h3>

        <ul className="!m-0 !list-none space-y-3 !p-0">

          {cons.map((item) => (

            <li
              key={item}
              className="flex items-start gap-2 text-[12px] leading-7 text-slate-700 sm:text-[13px]"
            >

              <span className="mt-0.5 shrink-0 font-black text-rose-600">
                −
              </span>

              <span>{item}</span>

            </li>

          ))}

        </ul>

      </div>

    </div>
  );
}

/* =========================================================
   BROKER SHOWCASE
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
          Selected Brokers — Commercial Links
        </span>

      </div>

      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-3">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const details =
            BROKER_ACCOUNT_DETAILS[broker.slug];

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

              <div className="mt-2 text-center text-[14px] font-black text-[#102747]">
                {name}
              </div>

              {details && (

                <div className="my-3 grid grid-cols-2 gap-1.5">

                  <span className="rounded-lg border border-slate-200 bg-slate-50 px-1 py-2 text-center text-[10px] font-black text-slate-600">
                    {details.standard}
                  </span>

                  <span className="rounded-lg border border-blue-100 bg-[#edf4fc] px-1 py-2 text-center text-[10px] font-black text-brand-600">
                    {details.raw}
                  </span>

                </div>

              )}

              {details && (

                <p className="mb-3 text-[11px] leading-6 text-slate-500">
                  {details.description}
                </p>

              )}

              <div className="mt-auto grid grid-cols-2 gap-2 pt-3 sm:grid-cols-1 lg:grid-cols-2">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex min-h-[38px] items-center justify-center rounded-[9px] border border-slate-200 bg-white px-2 text-center text-[11px] font-black text-[#102747] transition hover:bg-slate-50"
                >
                  Read Review
                </Link>

                {accountUrl ? (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] bg-brand-600 px-2 text-center text-[11px] font-black text-white transition hover:bg-brand-700"
                  >
                    Open Account
                  </a>

                ) : (

                  <Link
                    href={`/en/brokers/${broker.slug}`}
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] bg-brand-600 px-2 text-center text-[11px] font-black text-white"
                  >
                    Broker Details
                  </Link>

                )}

              </div>

            </div>

          );
        })}

      </div>

      <div className="border-t border-slate-200 px-4 py-2.5 text-[10px] leading-5 text-slate-500">

        These brokers are presented as examples of different
        account pricing models, not as a ranking of the
        cheapest trading accounts. Broker Alarab may receive
        compensation through certain referral links. Verify
        account conditions, regulation, and availability in
        your country before opening an account.

      </div>

    </aside>
  );
}

/* =========================================================
   TRADING TOOLS CTA
========================================================= */

function TradingToolsCTA() {
  const tools = [
    {
      title: "Pip Value Calculator",
      description:
        "Calculate the monetary value of price movements based on your position size.",
      href: LINKS.pipCalculator,
      icon: "01",
    },
    {
      title: "Margin Calculator",
      description:
        "Estimate the margin required to open a trading position.",
      href: LINKS.marginCalculator,
      icon: "02",
    },
    {
      title: "Risk Calculator",
      description:
        "Estimate position sizes and the potential risk associated with a trade.",
      href: LINKS.riskCalculator,
      icon: "03",
    },
    {
      title: "Trading Account Comparison",
      description:
        "Compare pricing, account conditions, and trading costs across brokers.",
      href: LINKS.compareAccounts,
      icon: "04",
    },
  ];

  return (
    <div className="!my-6 rounded-[16px] border border-blue-100 bg-[#f3f7fd] p-3 sm:p-5">

      <h3 className="mb-4 text-[16px] font-black text-[#102747]">
        Tools to Help You Compare Trading Accounts
      </h3>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

        {tools.map((tool) => (

          <Link
            key={tool.href}
            href={tool.href}
            className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 hover:bg-blue-50/30"
          >

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fd] text-[11px] font-black text-brand-600">
              {tool.icon}
            </span>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black text-[#102747] group-hover:text-brand-600">
                {tool.title}
              </div>

              <p className="mt-1 text-[11px] leading-6 text-slate-500">
                {tool.description}
              </p>

            </div>

            <span className="shrink-0 text-brand-600">
              →
            </span>

          </Link>

        ))}

      </div>

    </div>
  );
}

/* =========================================================
   COUNTRY LINKS
========================================================= */

const COUNTRIES = [
  {
    code: "gb",
    name: "United Kingdom",
    href: "/en/brokers?country=GB",
  },
  {
    code: "au",
    name: "Australia",
    href: "/en/brokers?country=AU",
  },
  {
    code: "za",
    name: "South Africa",
    href: "/en/brokers?country=ZA",
  },
  {
    code: "sg",
    name: "Singapore",
    href: "/en/brokers?country=SG",
  },
  {
    code: "my",
    name: "Malaysia",
    href: "/en/brokers?country=MY",
  },
];

function CountryLinks() {
  return (
    <div className="!my-6 rounded-[16px] border border-slate-200 bg-[#f5f8fc] p-3 sm:p-4">

      <h3 className="mb-4 text-[15px] font-black text-[#102747]">
        Explore Forex Brokers by Country
      </h3>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">

        {COUNTRIES.map((country, index) => (

          <Link
            key={country.code}
            href={country.href}
            className={`flex min-w-0 flex-col items-center justify-center gap-2 rounded-[11px] border border-slate-200 bg-white px-2 py-4 text-center transition hover:border-blue-300 hover:bg-blue-50/30 ${
              index === COUNTRIES.length - 1
                ? "col-span-2 sm:col-span-1"
                : ""
            }`}
          >

            <img
              src={`https://flagcdn.com/w80/${country.code}.png`}
              alt={`${country.name} flag`}
              loading="lazy"
              width={40}
              height={28}
              className="!m-0 !h-7 !w-10 rounded-sm object-cover shadow-sm"
            />

            <span className="text-[12px] font-black text-[#102747]">
              {country.name}
            </span>

            <span className="text-[10px] font-bold text-brand-600">
              Explore Brokers →
            </span>

          </Link>

        ))}

      </div>

    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticleLinks() {
  const articles = [
    {
      title:
        "When Does the Forex Market Open and Close?",
      href: LINKS.forexHours,
      image: "/articles/forex-market-hours.webp",
      category: "Markets and Economy",
    },
    {
      title:
        "How to Trade Gold: A Beginner's Guide",
      href: LINKS.goldBeginners,
      image: "/articles/gold-trading-for-beginners.webp",
      category: "Trading Guides",
    },
    {
      title:
        "Best Times to Trade Gold",
      href: LINKS.goldHours,
      image: "/articles/best-time-to-trade-gold.webp",
      category: "Markets and Economy",
    },
    {
      title:
        "How to Identify a Scam Forex Broker",
      href: LINKS.scamBrokers,
      image: "/articles/how-to-detect-scam-brokers.webp",
      category: "Trading Guides",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {articles.map((article) => (

        <Link
          key={article.href}
          href={article.href}
          className="group flex min-w-0 gap-3 overflow-hidden rounded-[12px] border border-slate-200 bg-white p-2 transition hover:border-blue-300 hover:shadow-sm"
        >

          <div className="h-[76px] w-[100px] shrink-0 overflow-hidden rounded-lg bg-slate-100">

            <img
              src={article.image}
              alt={article.title}
              loading="lazy"
              className="!m-0 !h-full !w-full object-cover transition group-hover:scale-105"
            />

          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center">

            <span className="text-[10px] font-bold text-brand-600">
              {article.category}
            </span>

            <h4 className="mt-1 text-[12px] font-black leading-6 text-[#102747] group-hover:text-brand-600">
              {article.title}
            </h4>

            <span className="mt-1 text-[10px] font-bold text-slate-500">
              Read Article →
            </span>

          </div>

        </Link>

      ))}

    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What is the difference between a Standard and a Raw Spread account?",

    answer:
      "A Standard account generally includes forex trading costs within the spread without charging a separate commission. A Raw Spread account typically offers tighter spreads and charges a separate commission. The cheaper option depends on the total trading cost.",
  },
  {
    question:
      "Is a Raw Spread account better than a Standard account?",

    answer:
      "Not necessarily. A Raw Spread account may be cheaper when the spread savings exceed the commission. In other circumstances, a Standard account may offer lower overall costs or simpler pricing.",
  },
  {
    question:
      "Does a Raw Spread account have zero spreads?",

    answer:
      "No. Spreads may reach zero on certain instruments during particular market conditions, but they can widen as liquidity and volatility change. A separate commission may still apply when the spread reaches zero.",
  },
  {
    question:
      "Which forex account is best for beginners?",

    answer:
      "Standard accounts may be easier for beginners to understand because of their simpler pricing structure. However, minimum position sizes, deposit requirements, risk exposure, regulation, and overall trading costs should also be considered.",
  },
  {
    question:
      "Are Raw Spread accounts better for scalping?",

    answer:
      "Raw Spread accounts may suit scalping strategies when total trading costs are competitive and execution conditions are appropriate. Lower spreads alone do not guarantee profitable trading.",
  },
  {
    question:
      "Which account type is better for gold trading?",

    answer:
      "The answer depends on average gold spreads, commissions, contract specifications, slippage, and overnight financing. Account names alone cannot establish which option is cheaper for trading XAU/USD.",
  },
  {
    question:
      "Is a Razor account the same as a Raw Spread account?",

    answer:
      "Razor is Pepperstone's commercial account name. Its forex pricing model generally combines tighter spreads with separate commissions, making it similar in principle to Raw Spread pricing. Specific conditions may differ.",
  },
  {
    question:
      "Is Raw Spread commission charged only when opening a trade?",

    answer:
      "Brokers may quote commissions per side or per round turn. The timing of deductions can also vary. Traders should calculate the total commission associated with opening and closing the position.",
  },
  {
    question:
      "Can I use a Standard account for automated trading?",

    answer:
      "Yes, provided the broker and trading platform support automated strategies. Raw Spread pricing is not a requirement for running Expert Advisors, although trading costs can affect strategy performance.",
  },
  {
    question:
      "Can a Standard account be cheaper than a Raw Spread account?",

    answer:
      "Yes. If the additional commission on the Raw Spread account exceeds the savings achieved through tighter spreads, the Standard account may have a lower direct trading cost.",
  },
  {
    question:
      "Is a Raw Spread account necessarily an ECN account?",

    answer:
      "No. Raw Spread primarily describes an account pricing model. The name alone does not establish whether orders are executed through an Electronic Communication Network or another execution arrangement.",
  },
  {
    question:
      "Can Raw Spread accounts be swap-free?",

    answer:
      "Potentially. Swap-free status is independent of the account pricing model. Traders should check whether the broker offers a swap-free option and whether alternative administrative charges apply.",
  },
];

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    name: "Exness",
    title: "Standard Trading Accounts",
    description:
      "Official information about Standard account specifications, pricing, and trading conditions.",
    url: "https://www.exness.com/standard-accounts/",
  },
  {
    name: "Exness",
    title: "Professional Trading Accounts",
    description:
      "Official specifications for Raw Spread and other professional trading accounts.",
    url: "https://www.exness.com/pro-accounts/",
  },
  {
    name: "Pepperstone",
    title: "Standard and Razor Trading Accounts",
    description:
      "Official information about Standard and Razor account pricing structures.",
    url: "https://pepperstone.com/en/",
  },
  {
    name: "IC Markets Global",
    title: "Forex Trading Accounts",
    description:
      "Official broker information covering Standard and Raw Spread account models.",
    url: "https://www.icmarkets.com/global/en/",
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

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc] text-[10px] font-black text-brand-600">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0 flex-1">

            <div className="break-words text-left text-[12px] font-black leading-6 text-brand-600 sm:text-[13px]">
              {source.name}
            </div>

            <div className="mt-0.5 break-words text-left text-[11px] font-bold leading-5 text-[#102747]">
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
   MAIN ARTICLE PAGE
========================================================= */

export default async function StandardVsRawSpreadPageEN() {
  const brokers = await getArticleBrokers();

  return (

    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.heroDescription}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType="Trading Account Guide"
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

            When opening a forex trading account, one of
            the first decisions traders face is choosing
            between a{" "}

            <Strong>Standard account</Strong>

            {" "}and a{" "}

            <Strong>Raw Spread account</Strong>.

            {" "}Although both account types may provide
            access to similar financial instruments,
            their pricing structures can differ
            significantly.

          </Paragraph>

          <Paragraph>

            Standard accounts generally incorporate forex
            trading costs into the bid-ask spread, while
            Raw Spread accounts typically offer tighter
            spreads alongside a separate commission.

            A Raw Spread account may appear cheaper at
            first glance, but its actual cost can only
            be determined after including all applicable
            commissions and execution-related expenses.

          </Paragraph>

          <Paragraph>

            Understanding these differences is particularly
            important for active traders, scalpers, and
            algorithmic traders whose strategies may be
            sensitive to relatively small changes in
            transaction costs.

          </Paragraph>

          <Paragraph>

            In this comprehensive guide, the Broker Alarab
            editorial team examines how Standard and Raw
            Spread accounts work, compares their advantages
            and disadvantages, and provides practical cost
            examples to help traders make more informed
            account decisions.

          </Paragraph>

          <AccountComparisonCTA />

        </>

      }
    >

      {/* =====================================================
          01. QUICK SUMMARY
      ====================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="Quick Overview"
        title="Standard vs Raw Spread Accounts at a Glance"
      >

        <QuickComparison />

        <ArticleList
          items={[
            "Standard accounts generally include forex trading fees within the spread.",
            "Raw Spread accounts typically combine tighter spreads with separate commissions.",
            "A zero spread does not necessarily mean commission-free trading.",
            "Raw Spread accounts are not always cheaper than Standard accounts.",
            "An accurate comparison requires actual spreads, commissions, and execution quality.",
            "Account conditions may vary by jurisdiction, trading platform, and broker entity.",
            "Choosing an account type does not eliminate the risks associated with leveraged trading.",
          ]}
        />

        <Note title="The Key Difference">

          Standard accounts generally offer a simpler
          pricing structure. Raw Spread accounts separate
          the spread from the commission, which may result
          in lower total costs under certain conditions.

          The most important comparison is the overall
          cost of completing a trade, rather than the
          advertised minimum spread alone.

        </Note>

      </ArticleSection>

      {/* =====================================================
          02. STANDARD ACCOUNT
      ====================================================== */}

      <ArticleSection
        id="standard-account"
        eyebrow="Standard Account"
        title="What Is a Standard Forex Trading Account?"
      >

        <Paragraph>

          A Standard account is one of the most common
          trading account types offered by forex and CFD
          brokers.

          It generally uses a pricing structure in which
          the broker's forex trading charges are incorporated
          into the spread rather than charged as a separate
          transaction commission.

        </Paragraph>

        <Paragraph>

          This structure makes it relatively straightforward
          to estimate the direct cost of entering and exiting
          a forex position.

          However, the absence of a separate commission
          does not mean that trading is free.

        </Paragraph>

        <SubHeading>

          How Does a Standard Account Work?

        </SubHeading>

        <DataTable
          headers={["Trading Parameter", "Hypothetical Example"]}
          rows={[
            [
              "Currency Pair",
              <Value>EUR/USD</Value>,
            ],
            [
              "Bid Price",
              <Value>1.10000</Value>,
            ],
            [
              "Ask Price",
              <Value>1.10012</Value>,
            ],
            [
              "Spread",
              <Value>1.2 Pips</Value>,
            ],
            [
              "Separate Commission",
              <Value>$0</Value>,
            ],
            [
              "Cost per Standard Lot",
              <Value>$12</Value>,
            ],
          ]}
          caption="Educational example for a USD-denominated account, excluding financing charges and execution slippage."
        />

        <Paragraph>

          In this example, the difference between the bid
          and ask prices is 1.2 pips. With a standard EUR/USD
          position and a pip value of $10, the direct
          spread-related cost is approximately $12,
          assuming unchanged spread conditions.

        </Paragraph>

        <Paragraph>

          Standard accounts are not identical across brokers.
          Minimum deposits, maximum leverage, available
          instruments, average spreads, and execution
          arrangements can differ considerably.

        </Paragraph>

        <Paragraph>

          Traders can explore Broker Alarab's dedicated
          comparison of the{" "}

          <InternalLink href={LINKS.standard}>

            best brokers offering Standard accounts

          </InternalLink>

          {" "}to evaluate the available account options
          and their individual trading conditions.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          03. RAW SPREAD ACCOUNT
      ====================================================== */}

      <ArticleSection
        id="raw-spread-account"
        eyebrow="Raw Spread Account"
        title="What Is a Raw Spread Forex Account?"
      >

        <Paragraph>

          A Raw Spread account is a trading account that
          generally provides tighter bid-ask spreads while
          charging a separate commission on applicable
          transactions.

          Rather than incorporating all pricing charges
          into the spread, this model separates the
          spread-related cost from the trading commission.

        </Paragraph>

        <Paragraph>

          Brokers may use different commercial names
          for similar pricing structures, including Raw,
          Raw Spread, and Razor.

          However, these account labels do not establish
          identical execution arrangements or fee schedules.

        </Paragraph>

        <SubHeading>

          How Does Raw Spread Pricing Work?

        </SubHeading>

        <DataTable
          headers={["Trading Parameter", "Hypothetical Example"]}
          rows={[
            [
              "Currency Pair",
              <Value>EUR/USD</Value>,
            ],
            [
              "Bid Price",
              <Value>1.10000</Value>,
            ],
            [
              "Ask Price",
              <Value>1.10001</Value>,
            ],
            [
              "Spread",
              <Value>0.1 Pip</Value>,
            ],
            [
              "Opening Commission",
              <Value>$3.50</Value>,
            ],
            [
              "Closing Commission",
              <Value>$3.50</Value>,
            ],
            [
              "Total Direct Cost",
              <Value green>$8</Value>,
            ],
          ]}
          caption="Hypothetical example for one standard lot. These figures are not a live quotation from any featured broker."
        />

        <Paragraph>

          Raw Spread accounts may advertise spreads starting
          from 0.0 pips. This represents a potential minimum,
          not a guaranteed spread available continuously
          throughout the trading day.

        </Paragraph>

        <Paragraph>

          Actual spreads can widen during economic
          announcements, periods of reduced liquidity,
          market openings, and other volatile conditions.

          Commissions can also vary according to the trading
          platform, account currency, financial instrument,
          and legal entity providing the account.

        </Paragraph>

        <Paragraph>

          To compare this pricing model across different
          brokers, explore our guide to the{" "}

          <InternalLink href={LINKS.rawSpread}>

            best brokers offering Raw Spread accounts

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          04. FULL ACCOUNT COMPARISON
      ====================================================== */}

      <ArticleSection
        id="comparison"
        eyebrow="Account Comparison"
        title="Standard vs Raw Spread: Full Account Comparison"
      >

        <Paragraph>

          The following table highlights the typical
          differences between Standard and Raw Spread
          forex accounts.

          These characteristics are general pricing
          conventions rather than universal conditions
          guaranteed by every broker.

        </Paragraph>

        <DataTable
          headers={[
            "Feature",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            [
              "Pricing Model",
              "Spread-Based",
              "Spread + Commission",
            ],
            [
              "Typical Spreads",
              "Generally Wider",
              "Generally Tighter",
            ],
            [
              "Forex Commission",
              "Usually None",
              "Usually Charged",
            ],
            [
              "Cost Calculation",
              "Relatively Simple",
              "Requires Both Costs",
            ],
            [
              "Minimum Deposit",
              "Broker Dependent",
              "Broker Dependent",
            ],
            [
              "Leverage",
              "Account Dependent",
              "Account Dependent",
            ],
            [
              "Execution Model",
              "Broker Dependent",
              "Broker Dependent",
            ],
            [
              "Automated Trading",
              "May Be Available",
              "May Be Available",
            ],
            [
              "Scalping",
              "Subject to Conditions",
              "Subject to Conditions",
            ],
            [
              "Swap-Free Option",
              "If Available",
              "If Available",
            ],
            [
              "Overnight Financing",
              "Instrument Dependent",
              "Instrument Dependent",
            ],
            [
              "Total Trading Cost",
              "Spread + Applicable Fees",
              "Spread + Commission + Fees",
            ],
          ]}
          compact
          caption="General comparison of forex account pricing models. Actual conditions depend on the broker, regulatory entity, platform, and instrument."
        />

        <Paragraph>

          Neither account type guarantees lower costs
          in every situation. Even accounts offered
          by the same broker may have different
          pricing and execution conditions.

        </Paragraph>

        <Paragraph>

          Broker Alarab provides a dedicated{" "}

          <InternalLink href={LINKS.compareAccounts}>

            trading account comparison platform

          </InternalLink>

          {" "}where traders can examine account
          specifications and evaluate different
          pricing models side by side.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          05. SPREAD AND COMMISSION
      ====================================================== */}

      <ArticleSection
        id="spread-commission"
        eyebrow="Understanding Trading Costs"
        title="What Is the Difference Between a Spread and a Commission?"
      >

        <SubHeading>

          The Bid-Ask Spread

        </SubHeading>

        <Paragraph>

          The spread is the difference between the bid price
          at which an instrument can be sold and the ask
          price at which it can be purchased.

          It represents one of the direct costs associated
          with executing a forex or CFD transaction.

        </Paragraph>

        <div className="!my-6 grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-rose-100 bg-rose-50 p-4 text-center">

            <span className="text-[11px] font-black text-rose-700">
              Bid Price — Sell
            </span>

            <div className="mt-2 text-[23px] font-black text-rose-700 sm:text-[30px]">
              1.10000
            </div>

          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">

            <span className="text-[11px] font-black text-emerald-700">
              Ask Price — Buy
            </span>

            <div className="mt-2 text-[23px] font-black text-emerald-700 sm:text-[30px]">
              1.10012
            </div>

          </div>

          <div className="col-span-2 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">

            <span className="text-[11px] font-bold text-slate-500">
              Difference Between Bid and Ask
            </span>

            <div className="mt-2 text-[27px] font-black text-brand-600">
              1.2 Pips
            </div>

          </div>

        </div>

        <SubHeading>

          Trading Commission

        </SubHeading>

        <Paragraph>

          A trading commission is a separate fee that may
          be charged for executing a transaction.

          Depending on the broker and instrument,
          commissions may be calculated according to
          position size, notional trading value, or
          the number of units traded.

        </Paragraph>

        <Paragraph>

          One of the most important distinctions when
          comparing commissions is the difference between
          a per-side commission and a round-turn commission.

          A broker advertising a $3.50 commission per side
          may effectively charge $7 for opening and closing
          a one-lot position.

        </Paragraph>

        <DataTable
          headers={["Commission Type", "Example"]}
          rows={[
            [
              "Commission per Side",
              <Value>$3.50</Value>,
            ],
            [
              "Opening Commission",
              <Value>$3.50</Value>,
            ],
            [
              "Closing Commission",
              <Value>$3.50</Value>,
            ],
            [
              "Round-Turn Commission",
              <Value>$7.00</Value>,
            ],
          ]}
          caption="Illustrative example explaining per-side and round-turn commission terminology."
        />

      </ArticleSection>

      {/* =====================================================
          06. TOTAL TRADING COST
      ====================================================== */}

      <ArticleSection
        id="trading-cost"
        eyebrow="Trading Cost Calculation"
        title="How to Calculate the Actual Cost of a Forex Trade"
      >

        <Paragraph>

          To determine whether a Standard or Raw Spread
          account offers better pricing, both spread
          costs and commissions should be converted
          into the same monetary unit.

          Comparing spread values alone does not provide
          a complete picture of transaction costs.

        </Paragraph>

        <CostFormula />

        <SubHeading>

          Converting a Spread Into a Monetary Cost

        </SubHeading>

        <div className="!my-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 text-center">

          <div className="text-[14px] font-black leading-7 text-[#102747]">
            Spread Cost = Spread in Pips × Pip Value
          </div>

          <div className="mt-3 text-[18px] font-black text-brand-600">
            1.2 × $10 = $12
          </div>

        </div>

        <Paragraph>

          For a standard EUR/USD position of 100,000
          base currency units, one pip is worth $10
          when the account is denominated in US dollars.

          Smaller positions generally have proportionally
          lower pip values.

        </Paragraph>

        <DataTable
          headers={[
            "Position Size",
            "Pip Value",
          ]}
          rows={[
            [
              <Value>1.00 Lot</Value>,
              <Value>$10.00</Value>,
            ],
            [
              <Value>0.50 Lot</Value>,
              <Value>$5.00</Value>,
            ],
            [
              <Value>0.10 Lot</Value>,
              <Value>$1.00</Value>,
            ],
            [
              <Value>0.01 Lot</Value>,
              <Value>$0.10</Value>,
            ],
          ]}
          caption="EUR/USD pip values for a USD-denominated account, assuming conventional forex contract sizes."
        />

        <Paragraph>

          Pip values may differ for other currency pairs
          depending on the quote currency, exchange
          rate, contract size, and account currency.

          Traders can use Broker Alarab's{" "}

          <InternalLink href={LINKS.pipCalculator}>

            pip value calculator

          </InternalLink>

          {" "}to estimate the monetary value of
          price movements for different forex
          instruments and position sizes.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          07. PRACTICAL COST EXAMPLES
      ====================================================== */}

      <ArticleSection
        id="cost-examples"
        eyebrow="Practical Examples"
        title="Standard vs Raw Spread: Trading Cost Examples"
      >

        <Paragraph>

          Consider a hypothetical EUR/USD transaction
          involving one standard lot.

          Assume that the pip value is $10 and that both
          accounts offer the following spread and commission
          conditions.

        </Paragraph>

        <CostExampleCards />

        <Paragraph>

          Under these assumptions, the Standard account
          has a direct trading cost of $12, while the
          Raw Spread account has a total cost of $8
          after including the round-turn commission.

          The difference is $4 per completed transaction.

        </Paragraph>

        <CostComparisonChart />

        <Paragraph>

          This example demonstrates how relatively small
          differences in transaction costs may accumulate
          when a trader completes multiple positions.

          However, actual savings depend on market
          conditions and the pricing applied when trades
          are executed.

        </Paragraph>

        <SubHeading>

          Comparing Trading Costs Across Different Lot Sizes

        </SubHeading>

        <DataTable
          headers={[
            "Position Size",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            [
              <Value>1.00 Lot</Value>,
              <Value>$12.00</Value>,
              <Value>$8.00</Value>,
            ],
            [
              <Value>0.50 Lot</Value>,
              <Value>$6.00</Value>,
              <Value>$4.00</Value>,
            ],
            [
              <Value>0.10 Lot</Value>,
              <Value>$1.20</Value>,
              <Value>$0.80</Value>,
            ],
            [
              <Value>0.01 Lot</Value>,
              <Value>$0.12</Value>,
              <Value>$0.08</Value>,
            ],
          ]}
          compact
          caption="Assumes commissions scale proportionally with position size and that no minimum commission or additional transaction fee applies."
        />

        <Note title="Illustrative Figures, Not Live Broker Pricing">

          All figures used in these cost examples are
          hypothetical and intended for educational
          purposes.

          A Standard account may be cheaper under
          different spread, commission, or execution
          conditions.

        </Note>

      </ArticleSection>

      {/* =====================================================
          08. BREAK EVEN
      ====================================================== */}

      <ArticleSection
        id="break-even"
        eyebrow="Break-Even Analysis"
        title="When Is a Raw Spread Account Cheaper Than Standard?"
      >

        <Paragraph>

          One practical method for comparing account
          pricing is to convert the Raw Spread
          commission into its equivalent pip cost.

          This establishes how much tighter the raw
          spread must be to compensate for the
          additional commission.

        </Paragraph>

        <div className="!my-6 rounded-[15px] border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">

          <div className="text-[13px] font-black leading-7 text-[#102747]">
            Commission Equivalent in Pips =
            Round-Turn Commission ÷ Pip Value
          </div>

          <div className="my-4 text-[26px] font-black text-brand-600 sm:text-[34px]">
            $7 ÷ $10 = 0.7
          </div>

          <div className="text-[12px] font-bold text-slate-500">
            Commission Equivalent: 0.7 Pip
          </div>

        </div>

        <Paragraph>

          If the round-turn commission is equivalent
          to 0.7 pip and the actual raw spread is
          0.1 pip, the combined direct cost equals
          0.8 pip.

          In this example, the Raw Spread account
          becomes cheaper whenever the comparable
          Standard spread exceeds 0.8 pip, assuming
          no other differences in transaction costs.

        </Paragraph>

        <DataTable
          headers={[
            "Standard",
            "Raw Including Commission",
            "Lower Cost",
          ]}
          rows={[
            [
              <Value>0.6 Pip</Value>,
              <Value>0.8 Pip</Value>,
              "Standard",
            ],
            [
              <Value>0.8 Pip</Value>,
              <Value>0.8 Pip</Value>,
              "Equal",
            ],
            [
              <Value>1.0 Pip</Value>,
              <Value>0.8 Pip</Value>,
              "Raw Spread",
            ],
            [
              <Value>1.2 Pips</Value>,
              <Value>0.8 Pip</Value>,
              "Raw Spread",
            ],
          ]}
          compact
          caption="Hypothetical comparison excluding overnight financing and execution slippage."
        />

        <Paragraph>

          This break-even approach offers a more
          meaningful comparison than simply selecting
          the account advertising the lowest starting
          spread.

          It incorporates the direct financial effect
          of the commission into the account
          selection process.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          09. STANDARD PROS AND CONS
      ====================================================== */}

      <ArticleSection
        id="standard-pros-cons"
        eyebrow="Advantages and Disadvantages"
        title="Standard Account Pros and Cons"
      >

        <Paragraph>

          Standard accounts generally offer a relatively
          straightforward pricing structure.

          Nevertheless, they may not provide the lowest
          total transaction costs for every trading
          strategy or market condition.

        </Paragraph>

        <ProsCons
          pros={[
            "Simple and relatively easy-to-understand forex pricing.",
            "Usually no separate forex trading commission.",
            "Widely available across forex and CFD brokers.",
            "May be suitable for traders with lower transaction frequency.",
            "Potentially flexible minimum deposit requirements.",
          ]}
          cons={[
            "Spreads may be wider than commission-based account types.",
            "Higher spread costs can accumulate over frequent transactions.",
            "May be less cost-efficient for certain short-target strategies.",
            "The broker's pricing markup may be difficult to isolate.",
            "Spreads can widen during news releases and low-liquidity periods.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          10. RAW SPREAD PROS AND CONS
      ====================================================== */}

      <ArticleSection
        id="raw-pros-cons"
        eyebrow="Advantages and Disadvantages"
        title="Raw Spread Account Pros and Cons"
      >

        <Paragraph>

          Raw Spread accounts separate the spread from
          the commission, allowing traders to evaluate
          these components individually.

          This can be useful when comparing account
          pricing, especially for strategies that
          involve frequent transactions.

        </Paragraph>

        <ProsCons
          pros={[
            "Generally tighter spreads on major forex instruments.",
            "Separate commissions allow more detailed pricing comparisons.",
            "Potentially lower total costs for certain active trading strategies.",
            "Direct transaction costs can be calculated when pricing data is available.",
            "May suit certain scalping and algorithmic trading approaches.",
          ]}
          cons={[
            "Separate trading commissions usually apply.",
            "Requires calculating spreads and commissions together.",
            "Some brokers may impose higher initial deposit requirements.",
            "Tight spreads are not guaranteed under all market conditions.",
            "Total trading costs may exceed those of a Standard account.",
          ]}
        />

        <Paragraph>

          Traders looking for competitive pricing can
          explore our comparison of{" "}

          <InternalLink href={LINKS.lowestSpread}>

            the lowest-spread forex brokers

          </InternalLink>.

          {" "}Commission structures and average execution
          conditions should also be considered before
          drawing conclusions about overall costs.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          11. BEGINNER TRADERS
      ====================================================== */}

      <ArticleSection
        id="beginners"
        eyebrow="Beginner Trading"
        title="Standard vs Raw Spread: Which Account Is Better for Beginners?"
      >

        <Paragraph>

          For someone learning how forex trading works,
          a Standard account may be easier to understand
          because the primary forex transaction cost
          is generally incorporated into the spread.

          Some Standard accounts may also provide
          relatively flexible entry requirements.

        </Paragraph>

        <Paragraph>

          However, choosing an account type should not
          take priority over understanding leverage,
          position sizing, margin requirements,
          execution risks, and capital management.

          A simpler fee structure does not make leveraged
          forex trading inherently less risky.

        </Paragraph>

        <ArticleList
          items={[
            "Learn how trading platforms work using a demo account.",
            "Understand pip values and position sizes before trading.",
            "Review deposit requirements and withdrawal conditions.",
            "Compare overall transaction costs rather than minimum spreads alone.",
            "Verify the legal entity and its regulatory status.",
            "Avoid selecting excessive leverage simply because it is available.",
          ]}
        />

        <TradingToolsCTA />

      </ArticleSection>

      {/* =====================================================
          12. SCALPING AND DAY TRADING
      ====================================================== */}

      <ArticleSection
        id="scalping"
        eyebrow="Trading Strategies"
        title="Best Account for Scalping, Day Trading, and Automated Trading"
      >

        <Paragraph>

          Scalping strategies often attempt to capture
          relatively small price movements.

          As a result, transaction costs can represent
          a significant proportion of the gross return
          on an individual trade.

        </Paragraph>

        <Paragraph>

          When a strategy targets only a few pips,
          wider spreads, commissions, and execution
          slippage can materially affect its net
          financial outcome.

        </Paragraph>

        <SubHeading>

          Hypothetical Scalping Cost Comparison

        </SubHeading>

        <DataTable
          headers={[
            "Trading Parameter",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            [
              "Gross Price Movement",
              <Value>5 Pips</Value>,
              <Value>5 Pips</Value>,
            ],
            [
              "Equivalent Direct Cost",
              <Value>1.2 Pips</Value>,
              <Value>0.8 Pip</Value>,
            ],
            [
              "Return After Direct Cost",
              <Value>3.8 Pips</Value>,
              <Value>4.2 Pips</Value>,
            ],
            [
              "Cost as Share of Gross Return",
              <Value>24%</Value>,
              <Value>16%</Value>,
            ],
          ]}
          compact
          caption="Hypothetical example assuming a favourable five-pip price movement before transaction costs. It does not represent a tested trading strategy."
        />

        <Paragraph>

          Raw Spread accounts may offer competitive
          pricing for some scalping, day trading, or
          algorithmic trading strategies.

          However, execution speed, fill quality,
          slippage, and broker restrictions can be
          equally important.

        </Paragraph>

        <Paragraph>

          Automated trading does not inherently require
          a Raw Spread account.

          Expert Advisors and other trading algorithms
          may operate on either account type when
          supported by the broker and platform.

        </Paragraph>

        <Paragraph>

          Before relying on any particular trading
          approach, traders should evaluate the
          strategy under realistic cost and execution
          assumptions and explore our educational
          resources covering{" "}

          <InternalLink href={LINKS.strategies}>

            trading strategies

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          13. GOLD TRADING
      ====================================================== */}

      <ArticleSection
        id="gold-trading"
        eyebrow="Gold Trading"
        title="Standard vs Raw Spread: Which Account Is Better for Gold?"
      >

        <Paragraph>

          Gold is a widely traded financial instrument
          that can experience substantial changes in
          liquidity, volatility, and bid-ask spreads.

          These changes may become particularly
          noticeable around US economic announcements
          and monetary policy decisions.

        </Paragraph>

        <Paragraph>

          When comparing accounts for XAU/USD, traders
          should examine the specific pricing conditions
          applied to gold rather than relying exclusively
          on advertised spreads for major currency pairs.

        </Paragraph>

        <SubHeading>

          Hypothetical Gold Trading Cost Example

        </SubHeading>

        <Paragraph>

          Assume that a standard gold contract represents
          100 troy ounces and that a trader is comparing
          the direct transaction cost of a one-lot position.

        </Paragraph>

        <DataTable
          headers={[
            "Trading Parameter",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            [
              "Contract Size",
              "100 oz",
              "100 oz",
            ],
            [
              "Spread per Ounce",
              <Value>$0.30</Value>,
              <Value>$0.10</Value>,
            ],
            [
              "Spread Cost",
              <Value>$30</Value>,
              <Value>$10</Value>,
            ],
            [
              "Round-Turn Commission",
              <Value>$0</Value>,
              <Value>$7</Value>,
            ],
            [
              "Total Direct Cost",
              <Value>$30</Value>,
              <Value green>$17</Value>,
            ],
          ]}
          compact
          caption="Illustrative USD example. Gold contract specifications and commission schedules may differ across brokers and platforms."
        />

        <Paragraph>

          In this hypothetical scenario, the reduction
          in the spread more than compensates for
          the separate commission.

          This does not establish that Raw Spread
          accounts are always cheaper for gold trading.

        </Paragraph>

        <Paragraph>

          Traders should also evaluate overnight
          financing, execution slippage, contract
          specifications, and any instrument-specific
          administrative charges.

        </Paragraph>

        <Paragraph>

          For additional information, explore our{" "}

          <InternalLink href={LINKS.goldBeginners}>

            beginner's guide to trading gold

          </InternalLink>

          {" "}and our analysis of the{" "}

          <InternalLink href={LINKS.goldHours}>

            best times to trade gold

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          14. FEATURED BROKERS
      ====================================================== */}

      <ArticleSection
        id="brokers"
        eyebrow="Forex Broker Accounts"
        title="Forex Brokers Offering Standard and Raw Spread Accounts"
      >

        <Paragraph>

          Several international forex brokers offer
          multiple account pricing structures, allowing
          eligible clients to compare Standard and
          commission-based trading accounts.

        </Paragraph>

        <Paragraph>

          The following three brokers provide examples
          of how these pricing models are implemented
          through different commercial account names.

        </Paragraph>

        <BrokerShowcase
          brokers={brokers}
          title="Brokers Offering Standard and Raw Spread Pricing"
        />

        <DataTable
          headers={[
            "Forex Broker",
            "Standard Account",
            "Raw Pricing Account",
          ]}
          rows={[
            [
              <InternalLink href="/en/brokers/exness">
                Exness
              </InternalLink>,
              "Standard",
              "Raw Spread",
            ],
            [
              <InternalLink href="/en/brokers/pepperstone">
                Pepperstone
              </InternalLink>,
              "Standard",
              "Razor",
            ],
            [
              <InternalLink href="/en/brokers/icmarkets">
                IC Markets
              </InternalLink>,
              "Standard",
              "Raw Spread",
            ],
          ]}
          compact
          caption="Commercial account names used by the featured brokers. Availability depends on jurisdiction and the legal entity providing the service."
        />

        <SubHeading>

          Exness — Standard vs Raw Spread

        </SubHeading>

        <Paragraph>

          Exness offers a Standard account within
          its standard account range and a Raw Spread
          account within its professional account range.

          These accounts generally use different
          structures for calculating forex spreads
          and trading commissions.

        </Paragraph>

        <Paragraph>

          Traders interested in evaluating these
          conditions can explore our detailed{" "}

          <InternalLink href="/en/brokers/exness">

            Exness review

          </InternalLink>

          {" "}for additional information about the
          broker, available accounts, and trading
          conditions.

        </Paragraph>

        <SubHeading>

          Pepperstone — Standard vs Razor

        </SubHeading>

        <Paragraph>

          Pepperstone uses the name Razor for its
          raw spread pricing account.

          Its Standard forex account generally
          incorporates transaction charges into the
          spread, while Razor forex pricing typically
          includes a separate commission.

        </Paragraph>

        <Paragraph>

          Commission schedules may vary by trading
          platform, account currency, and financial
          instrument.

          Further information is available in our{" "}

          <InternalLink href="/en/brokers/pepperstone">

            Pepperstone review

          </InternalLink>.

        </Paragraph>

        <SubHeading>

          IC Markets — Standard vs Raw Spread

        </SubHeading>

        <Paragraph>

          IC Markets offers Standard and Raw Spread
          account options, with certain differences
          in pricing and commission structures
          depending on the trading platform and
          relevant broker entity.

        </Paragraph>

        <Paragraph>

          Traders can explore our comprehensive{" "}

          <InternalLink href="/en/brokers/icmarkets">

            IC Markets review

          </InternalLink>

          {" "}to learn more about the broker and
          compare the account conditions available
          to eligible clients.

        </Paragraph>

        <Note title="Account Examples, Not a Broker Ranking">

          The featured companies illustrate different
          account pricing models.

          Their inclusion does not establish that they
          provide the lowest trading costs or that
          their services are suitable or available
          for every trader.

        </Note>

        <AccountComparisonCTA />

      </ArticleSection>

      {/* =====================================================
          15. LIQUIDITY AND NEWS
      ====================================================== */}

      <ArticleSection
        id="liquidity-news"
        eyebrow="Market Conditions"
        title="How Market Liquidity and Economic News Affect Forex Spreads"
      >

        <Paragraph>

          Spreads on variable-pricing forex accounts
          do not remain constant throughout the
          trading day.

          They may narrow when sufficient liquidity
          is available and widen when market
          conditions become less favourable.

        </Paragraph>

        <DataTable
          headers={[
            "Market Condition",
            "Potential Spread Impact",
          ]}
          rows={[
            [
              "Higher Market Liquidity",
              "Potentially Tighter Spreads",
            ],
            [
              "Reduced Market Liquidity",
              "Potentially Wider Spreads",
            ],
            [
              "Inflation Data Releases",
              "Volatility and Possible Widening",
            ],
            [
              "Interest Rate Decisions",
              "Rapid Pricing Changes",
            ],
            [
              "Weekly Market Opening",
              "Potential Gaps and Wider Spreads",
            ],
            [
              "Daily Rollover Periods",
              "Potentially Reduced Liquidity",
            ],
          ]}
        />

        <Paragraph>

          Understanding the major forex trading sessions
          can help traders evaluate how changing market
          conditions may affect execution and transaction
          costs.

          Our guide explaining{" "}

          <InternalLink href={LINKS.forexHours}>

            when the forex market opens and closes

          </InternalLink>

          {" "}covers the major global trading sessions
          and their overlapping hours.

        </Paragraph>

        <Paragraph>

          Traders can also use the{" "}

          <InternalLink href={LINKS.marketHours}>

            financial market hours tool

          </InternalLink>

          {" "}to explore scheduled trading sessions
          across different time zones.

        </Paragraph>

        <Paragraph>

          Important economic developments may influence
          both forex and gold trading conditions.

          For additional context, explore our analysis
          of{" "}

          <InternalLink href={LINKS.goldInflation}>

            how US inflation affects gold prices

          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.goldFed}>

            how gold reacts to Federal Reserve decisions

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          16. EXECUTION AND SLIPPAGE
      ====================================================== */}

      <ArticleSection
        id="execution"
        eyebrow="Execution Quality"
        title="Does a Raw Spread Account Guarantee Better Trade Execution?"
      >

        <Paragraph>

          A Raw Spread account primarily describes
          a pricing structure.

          It does not inherently guarantee faster
          execution, better order fills, or reduced
          slippage compared with a Standard account.

        </Paragraph>

        <Paragraph>

          Execution quality depends on several factors,
          including market conditions, order size,
          order type, liquidity, and the broker's
          technical infrastructure and execution
          arrangements.

        </Paragraph>

        <SubHeading>

          What Is Trading Slippage?

        </SubHeading>

        <Paragraph>

          Slippage occurs when an order is executed
          at a different price from the expected
          or requested execution price.

          It can be favourable or unfavourable,
          depending on the circumstances surrounding
          the transaction.

        </Paragraph>

        <DataTable
          headers={[
            "Trading Parameter",
            "Hypothetical Example",
          ]}
          rows={[
            [
              "Expected Buy Price",
              <Value>1.10000</Value>,
            ],
            [
              "Actual Execution Price",
              <Value>1.10005</Value>,
            ],
            [
              "Unfavourable Slippage",
              <Value>0.5 Pip</Value>,
            ],
            [
              "Impact per EUR/USD Standard Lot",
              <Value>$5</Value>,
            ],
          ]}
        />

        <Paragraph>

          In this example, an unfavourable execution
          difference of 0.5 pip represents an
          additional $5 cost on a one-lot EUR/USD
          position.

          This amount exceeds the $4 difference
          between the hypothetical Standard and
          Raw Spread accounts illustrated earlier.

        </Paragraph>

        <Note title="A Low Spread Is Only One Part of Trading Costs">

          Traders should assess execution quality,
          total transaction costs, order handling,
          and broker trading policies alongside
          advertised spreads and commission rates.

        </Note>

      </ArticleSection>

      {/* =====================================================
          17. COMMON MISTAKES
      ====================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Common Trading Mistakes"
        title="Common Mistakes When Choosing Standard or Raw Spread Accounts"
      >

        <div className="!my-6 space-y-3">

          {[
            {
              title:
                "Focusing Only on Spreads Starting From Zero",
              text:
                "An advertised minimum spread does not necessarily reflect the average spread experienced throughout normal trading hours.",
            },
            {
              title:
                "Ignoring the Closing Commission",
              text:
                "A quoted commission may apply to only one side of the trade. Calculate the full round-turn commission.",
            },
            {
              title:
                "Comparing Different Financial Instruments",
              text:
                "Meaningful pricing comparisons should use the same instrument, position size, and reasonably comparable market conditions.",
            },
            {
              title:
                "Overlooking Execution Slippage",
              text:
                "Differences between expected and actual execution prices can materially change the overall cost comparison.",
            },
            {
              title:
                "Assuming Raw Spread Automatically Means ECN",
              text:
                "A commercial account name does not establish the broker's execution model or order-routing arrangements.",
            },
            {
              title:
                "Ignoring Overnight Financing",
              text:
                "For positions held over longer periods, financing costs may be more significant than the initial spread.",
            },
            {
              title:
                "Overlooking Broker Regulation",
              text:
                "Verify the relevant legal entity and its regulatory status instead of selecting a broker based solely on advertised trading costs.",
            },
          ].map((item, index) => (

            <div
              key={item.title}
              className="flex items-start gap-3 rounded-[12px] border border-slate-200 bg-[#f8fafc] p-4"
            >

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fd] text-[11px] font-black text-brand-600">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>

                <h3 className="text-[14px] font-black leading-7 text-[#102747]">
                  {item.title}
                </h3>

                <p className="mt-1 text-[12px] leading-7 text-slate-600">
                  {item.text}
                </p>

              </div>

            </div>

          ))}

        </div>

        <Paragraph>

          Traders should also be cautious of promotional
          statements suggesting guaranteed returns,
          risk-free trading, or completely free
          transactions without explaining the associated
          conditions.

        </Paragraph>

        <Paragraph>

          Our guide on{" "}

          <InternalLink href={LINKS.scamBrokers}>

            how to identify a scam forex broker

          </InternalLink>

          {" "}explains important warning signs to
          consider before opening an account or
          depositing funds.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          18. CHOOSE AN ACCOUNT
      ====================================================== */}

      <ArticleSection
        id="choose-account"
        eyebrow="Account Selection Guide"
        title="How to Choose the Right Forex Trading Account"
      >

        <Paragraph>

          Selecting between a Standard and Raw Spread
          account requires an assessment of trading
          frequency, position size, preferred financial
          instruments, and individual risk considerations.

          The account name alone should not determine
          the decision.

        </Paragraph>

        <DataTable
          headers={[
            "Trading Style",
            "Key Factors to Compare",
          ]}
          rows={[
            [
              "Beginner Trading",
              "Pricing Simplicity, Deposits, and Risk",
            ],
            [
              "Scalping",
              "Total Costs, Slippage, and Execution",
            ],
            [
              "Day Trading",
              "Average Spreads, Commissions, and Frequency",
            ],
            [
              "Longer-Term Trading",
              "Overnight Financing and Holding Costs",
            ],
            [
              "Algorithmic Trading",
              "Realistic Costs and Automation Conditions",
            ],
            [
              "Gold Trading",
              "Contract Size, Spreads, and Commissions",
            ],
          ]}
        />

        <SubHeading>

          Practical Steps Before Selecting an Account

        </SubHeading>

        <ArticleList
          items={[
            "Identify the instruments you expect to trade most frequently.",
            "Determine the position sizes associated with your trading approach.",
            "Estimate the number of completed transactions over a representative period.",
            "Compare actual spreads under reasonably similar market conditions.",
            "Include opening and closing commissions and other applicable fees.",
            "Review overnight financing if positions may be held beyond the trading day.",
            "Evaluate execution policies and restrictions affecting your trading approach.",
            "Verify the broker's regulatory status and the legal entity providing the account.",
          ]}
        />

        <Paragraph>

          Broker Alarab provides tools that allow users
          to{" "}

          <InternalLink href={LINKS.compareAccounts}>

            compare trading accounts

          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.compare}>

            compare forex brokers

          </InternalLink>

          {" "}across multiple criteria, including
          trading conditions, account specifications,
          platforms, and regulatory information.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          19. COUNTRIES
      ====================================================== */}

      <ArticleSection
        id="countries"
        eyebrow="International Forex Markets"
        title="Choosing a Standard or Raw Spread Account by Country"
      >

        <Paragraph>

          Forex account availability can vary
          significantly depending on the trader's
          country of residence and the legal entity
          through which a broker provides its
          services.

        </Paragraph>

        <Paragraph>

          A broker operating internationally may
          offer different account conditions in
          the United Kingdom, Australia, South
          Africa, Singapore, Malaysia, and other
          jurisdictions.

        </Paragraph>

        <Paragraph>

          These differences may affect available
          leverage, minimum deposits, investor
          protections, trading instruments, and
          account pricing.

          Traders should therefore verify the
          conditions applicable to their own
          jurisdiction.

        </Paragraph>

        <CountryLinks />

        <Note title="Verify Regulation Before Depositing Funds">

          Use Broker Alarab's{" "}

          <InternalLink href={LINKS.licenses}>

            broker licence search tool

          </InternalLink>

          {" "}to identify relevant regulatory
          information.

          Always confirm the broker's legal entity,
          authorisation, and current licence status
          directly with the appropriate financial
          regulator.

        </Note>

      </ArticleSection>

      {/* =====================================================
          20. CONCLUSION
      ====================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Broker Alarab Verdict"
        title="Final Verdict: Standard or Raw Spread?"
      >

        <Paragraph>

          The primary difference between Standard
          and Raw Spread accounts is how forex
          trading costs are structured.

          Standard accounts generally incorporate
          the broker's forex transaction charges
          within the spread, while Raw Spread
          accounts typically offer tighter spreads
          alongside a separate commission.

        </Paragraph>

        <Paragraph>

          Standard accounts may appeal to traders
          who prefer straightforward pricing.

          Raw Spread accounts may provide lower
          direct transaction costs under certain
          conditions, particularly when spread
          savings exceed the applicable commission.

        </Paragraph>

        <Paragraph>

          Nevertheless, the most appropriate account
          depends on actual trading costs, execution
          quality, financial instruments, position
          sizes, trading frequency, and jurisdictional
          conditions.

          Neither pricing model guarantees better
          trading results.

        </Paragraph>

        <div className="!my-6 rounded-[16px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-5">

          <h3 className="mb-3 text-[16px] font-black text-[#102747]">
            Key Takeaways
          </h3>

          <ArticleList
            items={[
              "No account type is universally better for all traders.",
              "Compare spread costs and commissions together.",
              "Use representative average spreads rather than advertised minimums.",
              "Calculate the complete round-turn commission.",
              "Account for slippage and overnight financing where applicable.",
              "Compare the specific instruments you intend to trade.",
              "Do not prioritise low trading costs over regulation and risk management.",
            ]}
          />

        </div>

        <SubHeading>

          Related Trading Guides and Market Analysis

        </SubHeading>

        <RelatedArticleLinks />

      </ArticleSection>

      {/* =====================================================
          21. FAQ
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Frequently Asked Questions About Standard and Raw Spread Accounts"
      >

        <Paragraph>

          Below are answers to common questions about
          Standard and Raw Spread forex accounts,
          commission structures, trading costs,
          and account selection.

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
        id="methodology"
        eyebrow="Editorial Transparency"
        title="Research Methodology and Official Sources"
      >

        <Paragraph>

          This educational guide was prepared by
          the Broker Alarab editorial team to explain
          the fundamental differences between forex
          trading account pricing models and provide
          a transparent framework for comparing
          transaction costs.

        </Paragraph>

        <ArticleList
          items={[
            "References to official broker descriptions of Standard and raw spread pricing models.",
            "Hypothetical calculations illustrating the financial impact of spreads and commissions.",
            "Inclusion of both opening and closing commissions in round-turn cost examples.",
            "Use of a conventional 100,000-unit forex contract for EUR/USD examples.",
            "Explicit assumptions about gold contract sizes and hypothetical commission schedules.",
            "Separation of educational examples from actual broker pricing and tested trading results.",
            "Distinction between transaction costs, regulatory status, and execution quality.",
          ]}
        />

        <SubHeading>

          Official References and Sources

        </SubHeading>

        <ArticleSources />

        <div className="!mt-7 rounded-[13px] border border-amber-100 bg-amber-50/60 p-4 sm:p-5">

          <p className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            <strong className="text-[#102747]">
              Risk Disclosure:
            </strong>

            {" "}

            This article is provided for educational
            and informational purposes only and does
            not constitute investment advice or a
            recommendation to buy or sell any financial
            instrument.

            Leveraged forex and CFD trading involves
            significant risk and may result in substantial
            financial losses.

            Account availability, spreads, commissions,
            execution conditions, and other trading
            charges may differ between brokers,
            regulatory entities, and trading platforms.

            Broker Alarab may receive compensation
            through certain commercial referral links
            included on the website.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */