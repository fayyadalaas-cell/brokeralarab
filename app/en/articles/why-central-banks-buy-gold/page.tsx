import type { ReactNode } from "react";
import Link from "next/link";

import {
  Landmark,
  Globe2,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Coins,
  Banknote,
  Scale,
  ChartNoAxesCombined,
  ChartColumnIncreasing,
  ArrowRight,
  ExternalLink,
  Vault,
  Layers3,
  Wallet,
  CircleDollarSign,
  CalendarDays,
  Info,
  Star,
  BookOpen,
  Building2,
  Target,
  ArrowDownUp,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Strong,
  Note,
  FAQItem,
} from "@/app/components/editorial/ArticleComponents";

import {
  createArticleMetadata,
  ArticleStructuredData,
  type ArticleSEOConfig,
} from "@/app/components/editorial/ArticleSEO";

/* =========================================================
   ARTICLE CONFIGURATION
========================================================= */

const SLUG = "why-central-banks-buy-gold";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Why Do Central Banks Buy Gold?",

  seoTitle: "Why Do Central Banks Buy Gold?",

  shortTitle: "Central Bank Gold Purchases",

  description:
    "Discover why central banks buy gold, which countries hold the largest gold reserves, how official gold demand affects prices and the outlook for 2027.",

  subcategory: "Markets & Economy",

  author: "Broker Alarab Research Team",

  published: "2026-12-21",

  modified: "2026-12-21",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  goldDollar:
    "/en/articles/gold-us-dollar-relationship",

  goldYields:
    "/en/articles/us-treasury-yields-impact-on-gold",

  goldFed:
    "/en/articles/gold-reaction-fed-decisions",

  goldInflation:
    "/en/articles/us-inflation-impact-on-gold",

  physicalGold:
    "/en/articles/gold-trading-vs-physical-gold",

  bestGoldTime:
    "/en/articles/best-time-to-trade-gold",

  goldJobs:
    "/en/articles/us-jobs-report-impact-on-gold",

  bestGoldBrokers:
    "/en/best-brokers/gold",

  economicCalendar:
    "/en/tools/economic-calendar",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    title: "World Gold Council – Gold Demand Trends Q3 2026",
    url: "https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-q3-2026/central-banks",
    description:
      "Estimated global official-sector gold purchases during the first nine months of 2026.",
  },
  {
    title: "World Gold Council – October 2026 Central Bank Buying",
    url: "https://www.gold.org/goldhub/gold-focus/2026/12/central-bank-gold-buying-marches-october",
    description:
      "Reported monthly and year-to-date gold purchases and sales by country.",
  },
  {
    title: "World Gold Council – Full Year 2025",
    url: "https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-full-year-2025/central-banks",
    description:
      "Annual comparison of central bank gold demand in 2024 and 2025.",
  },
  {
    title: "World Gold Council – Full Year 2024",
    url: "https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-full-year-2024/central-banks",
    description:
      "Historical average annual central bank gold purchases from 2010 to 2021.",
  },
  {
    title: "Central Bank Gold Reserves Survey 2026",
    url: "https://www.gold.org/goldhub/research/central-bank-gold-reserves-survey-2026",
    description:
      "Reserve management strategies and central bank expectations for gold.",
  },
  {
    title: "World Gold Council – Gold Reserves by Country",
    url: "https://www.gold.org/goldhub/data/gold-reserves-by-country",
    description:
      "International official gold reserve statistics.",
  },
  {
    title: "World Official Gold Holdings – November 2026",
    url: "https://www.goldreporter.de/wp-content/uploads/2026/11/Weltweite-Goldreserven-11-2026.pdf",
    description:
      "Published copy of the November 2026 reserve table, including country-specific reporting dates.",
  },
  {
    title: "Reuters – China's Gold Reserves, November 2026",
    url: "https://www.reuters.com/markets/asia/china-set-become-third-largest-country-holder-official-gold-reserves-2026-12-07/",
    description:
      "Updated Chinese official gold reserve figures released in December 2026.",
  },
];

/* =========================================================
   SEO
========================================================= */

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "en",

  slug: SLUG,

  title: ARTICLE.title,

  seoTitle: ARTICLE.seoTitle,

  description: ARTICLE.description,

  category: CATEGORY,

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "Central bank gold reserves, official gold purchases and their impact on global gold prices",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "Gold",
    "Central Banks",
    "Gold Reserves",
    "Gold Prices",
    "Global Economy",
    "US Dollar",
  ],

  keywords: [
    "why do central banks buy gold",
    "central bank gold purchases",
    "central bank gold buying 2026",
    "gold reserves by country",
    "largest gold reserves in the world",
    "central bank gold demand",
    "China gold reserves",
    "central bank gold purchases 2027",
    "impact of central bank buying on gold prices",
    "gold and foreign exchange reserves",
    "central banks buying gold instead of dollars",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Central Bank Gold Reserves",
    },
    {
      "@type": "Thing",
      name: "Gold",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "International Reserves",
    },
  ],

  sources: SOURCES.map(({ title, url }) => ({
    title,
    url,
  })),
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "gold-reserves",
    label: "What Are Central Bank Gold Reserves?",
  },
  {
    id: "why-central-banks-buy-gold",
    label: "Why Central Banks Buy Gold",
  },
  {
    id: "historical-purchases",
    label: "Historical Central Bank Gold Purchases",
  },
  {
    id: "central-bank-buyers-2026",
    label: "Largest Gold Buyers in 2026",
  },
  {
    id: "largest-gold-reserves",
    label: "Largest Gold Reserves by Country",
  },
  {
    id: "international-gold-reserves",
    label: "Gold Reserves Across Global Markets",
  },
  {
    id: "china-gold-reserves",
    label: "Why China Is Buying Gold",
  },
  {
    id: "gold-dollar-bonds",
    label: "Gold vs Dollars and Government Bonds",
  },
  {
    id: "gold-buying-storage",
    label: "How Central Banks Buy and Store Gold",
  },
  {
    id: "gold-price-impact",
    label: "Impact on Gold Prices",
  },
  {
    id: "central-bank-gold-outlook-2027",
    label: "Central Bank Gold Buying Outlook 2027",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   WORLD GOLD RESERVES
   November 2026 publication
========================================================= */

type GoldReserve = {
  name: string;
  flag: string;
  tonnes: number | null;
  date: string;
};

const WORLD_RESERVES: GoldReserve[] = [
  {
    name: "United States",
    flag: "us",
    tonnes: 8133.5,
    date: "Sep 2026",
  },
  {
    name: "Germany",
    flag: "de",
    tonnes: 3349.1,
    date: "Sep 2026",
  },
  {
    name: "Italy",
    flag: "it",
    tonnes: 2451.8,
    date: "Aug 2026",
  },
  {
    name: "France",
    flag: "fr",
    tonnes: 2437.0,
    date: "Jul 2026",
  },
  {
    name: "China",
    flag: "cn",
    tonnes: 2409.6,
    date: "Sep 2026",
  },
  {
    name: "Russia",
    flag: "ru",
    tonnes: 2264.3,
    date: "Sep 2026",
  },
  {
    name: "Switzerland",
    flag: "ch",
    tonnes: 1039.9,
    date: "Aug 2026",
  },
  {
    name: "India",
    flag: "in",
    tonnes: 880.5,
    date: "Sep 2026",
  },
  {
    name: "Japan",
    flag: "jp",
    tonnes: 846.0,
    date: "Sep 2026",
  },
  {
    name: "Poland",
    flag: "pl",
    tonnes: 672.9,
    date: "Sep 2026",
  },
];

/* =========================================================
   INTERNATIONAL TARGET MARKETS
========================================================= */

const INTERNATIONAL_RESERVES: GoldReserve[] = [
  {
    name: "United Kingdom",
    flag: "gb",
    tonnes: 310.3,
    date: "Sep 2026",
  },
  {
    name: "Thailand",
    flag: "th",
    tonnes: 234.5,
    date: "Sep 2026",
  },
  {
    name: "Singapore",
    flag: "sg",
    tonnes: 203.6,
    date: "Sep 2026",
  },
  {
    name: "Philippines",
    flag: "ph",
    tonnes: 133.5,
    date: "Sep 2026",
  },
  {
    name: "South Africa",
    flag: "za",
    tonnes: 125.5,
    date: "Sep 2026",
  },
  {
    name: "Indonesia",
    flag: "id",
    tonnes: 87.1,
    date: "Sep 2026",
  },
  {
    name: "Australia",
    flag: "au",
    tonnes: 79.9,
    date: "Sep 2026",
  },
  {
    name: "Malaysia",
    flag: "my",
    tonnes: 44.8,
    date: "Sep 2026",
  },
  {
    name: "Ghana",
    flag: "gh",
    tonnes: 25.2,
    date: "Sep 2026",
  },
  {
    name: "Nigeria",
    flag: "ng",
    tonnes: 21.5,
    date: "Sep 2026",
  },
  {
    name: "Vietnam",
    flag: "vn",
    tonnes: null,
    date: "No current figure",
  },
  {
    name: "Kenya",
    flag: "ke",
    tonnes: null,
    date: "Not available in table",
  },
];

/* =========================================================
   REPORTED GOLD PURCHASES
   January–October 2026
========================================================= */

const GOLD_BUYERS = [
  {
    name: "Poland",
    flag: "pl",
    tonnes: 140,
  },
  {
    name: "China",
    flag: "cn",
    tonnes: 129,
  },
  {
    name: "Uzbekistan",
    flag: "uz",
    tonnes: 63,
  },
  {
    name: "Kazakhstan",
    flag: "kz",
    tonnes: 35,
  },
  {
    name: "Czech Republic",
    flag: "cz",
    tonnes: 18,
  },
  {
    name: "Jordan",
    flag: "jo",
    tonnes: 8,
  },
  {
    name: "Malaysia",
    flag: "my",
    tonnes: 7,
  },
];

const GOLD_SELLERS = [
  {
    name: "Turkey",
    flag: "tr",
    tonnes: 83,
  },
  {
    name: "Russia",
    flag: "ru",
    tonnes: 72,
  },
];

/* =========================================================
   REASONS FOR BUYING GOLD
========================================================= */

const GOLD_REASONS = [
  {
    icon: Layers3,
    title: "Reserve Diversification",
    description:
      "Reduce dependence on individual currencies and distribute reserve risks across different asset classes.",
    color: "blue",
  },
  {
    icon: ShieldCheck,
    title: "Crisis Protection",
    description:
      "Maintain an internationally recognised asset during periods of financial and economic uncertainty.",
    color: "green",
  },
  {
    icon: Coins,
    title: "Long-Term Store of Value",
    description:
      "Support the long-term preservation of reserve purchasing power despite short-term price volatility.",
    color: "gold",
  },
  {
    icon: Landmark,
    title: "Lower Counterparty Exposure",
    description:
      "Directly owned physical gold does not depend on an issuer's obligation to repay its value.",
    color: "blue",
  },
  {
    icon: Globe2,
    title: "Geopolitical Risk",
    description:
      "Improve reserve resilience and reduce certain forms of external financial exposure.",
    color: "green",
  },
  {
    icon: CircleDollarSign,
    title: "Dollar Diversification",
    description:
      "Increase exposure to assets that are not US dollar-denominated financial liabilities.",
    color: "gold",
  },
  {
    icon: Vault,
    title: "Strategic Liquidity",
    description:
      "Maintain an asset that can potentially be sold or used in selected financing arrangements.",
    color: "blue",
  },
];

/* =========================================================
   BROKERS
========================================================= */

type BrokerRow = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

const FEATURED_BROKERS = [
  {
    slug: "exness",
    aliases: ["exness"],
    description:
      "Explore gold trading accounts, contract specifications, spreads and margin requirements.",
  },
  {
    slug: "xs",
    aliases: ["xs"],
    description:
      "Compare precious metals trading conditions, account types and associated trading costs.",
  },
  {
    slug: "icmarkets",
    aliases: ["icmarkets", "ic-markets"],
    description:
      "Review gold trading accounts, pricing, execution conditions and contract costs.",
  },
];

async function getFeaturedBrokers() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("brokers")
    .select(
      "slug,name,name_en,logo,rating,real_account_url"
    )
    .in(
      "slug",
      FEATURED_BROKERS.flatMap((item) => item.aliases)
    )
    .eq("publication_status", "published")
    .eq("is_full_review", true);

  if (error || !data) {
    return [];
  }

  const rows = data as BrokerRow[];

  return FEATURED_BROKERS.flatMap((item) => {
    const broker = rows.find((row) =>
      item.aliases.includes(row.slug)
    );

    if (!broker) {
      return [];
    }

    return [
      {
        ...broker,
        description: item.description,
      },
    ];
  });
}

/* =========================================================
   SHARED UI COMPONENTS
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
      className="font-bold text-[#176ac8] underline decoration-[#176ac8]/25 underline-offset-4 transition hover:text-[#102747]"
    >
      {children}
    </Link>
  );
}

function NumberValue({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block tabular-nums ${className}`}
    >
      {children}
    </bdi>
  );
}

function formatTonnes(value: number) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

function CountryFlag({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={`${name} flag`}
      width={36}
      height={24}
      loading="lazy"
      className="!m-0 !h-[20px] !w-[30px] shrink-0 rounded-[3px] object-cover shadow-sm ring-1 ring-black/5 sm:!h-[24px] sm:!w-[36px]"
    />
  );
}

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div
      dir="ltr"
      className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#f4f7fa] sm:my-7 sm:rounded-2xl"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 text-white sm:px-5 sm:py-4">
        {icon && (
          <span className="flex shrink-0 items-center justify-center text-[#e1b95c]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-base lg:text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-slate-200 bg-white/50 px-3.5 py-2.5 text-[10px] leading-5 text-slate-500 sm:px-5 sm:text-[11px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  description,
  color = "blue",
}: {
  label: string;
  value: string;
  description: string;
  color?: "blue" | "gold" | "green";
}) {
  const colors = {
    blue:
      "border-blue-100 bg-[#edf4fc] text-[#176ac8]",
    gold:
      "border-amber-100 bg-[#fffbec] text-amber-700",
    green:
      "border-emerald-100 bg-[#ecfaf5] text-emerald-700",
  };

  return (
    <div
      className={`rounded-xl border px-2.5 py-3 text-center sm:px-4 sm:py-5 ${colors[color]}`}
    >
      <div className="text-[10px] font-bold leading-5 sm:text-xs">
        {label}
      </div>

      <div className="my-1 text-[20px] font-black leading-tight sm:my-2 sm:text-3xl">
        <NumberValue>{value}</NumberValue>
      </div>

      <div className="text-[10px] leading-5 text-slate-600 sm:text-xs">
        {description}
      </div>
    </div>
  );
}

/* =========================================================
   REASONS GRID
========================================================= */

function ReasonsGrid() {
  const colors: Record<string, string> = {
    blue: "bg-[#edf4fc] text-[#176ac8]",
    green: "bg-emerald-50 text-emerald-700",
    gold: "bg-amber-50 text-amber-700",
  };

  return (
    <Panel
      title="Main Reasons Central Banks Hold Gold"
      icon={<Landmark size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {GOLD_REASONS.map(
          (
            {
              icon: Icon,
              title,
              description,
              color,
            },
            index
          ) => (
            <div
              key={title}
              className={`rounded-xl border border-slate-200 bg-white p-3 sm:p-4 ${
                index === GOLD_REASONS.length - 1
                  ? "lg:col-span-2"
                  : ""
              }`}
            >
              <div className="mb-1.5 flex items-center gap-2.5 sm:mb-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-11 sm:w-11 ${colors[color]}`}
                >
                  <Icon size={21} />
                </span>

                <h4 className="!m-0 text-[12px] font-black leading-5 text-[#102747] sm:text-sm">
                  {title}
                </h4>
              </div>

              <div className="text-[11px] leading-6 text-slate-600 sm:text-[12px] sm:leading-7">
                {description}
              </div>
            </div>
          )
        )}
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL PURCHASES
========================================================= */

function HistoricalPurchases() {
  const history = [
    {
      year: "2010–2021",
      value: "473",
      label: "Annual average",
      color: "bg-slate-400",
      width: 43.3,
    },
    {
      year: "2022",
      value: "1,000+",
      label: "Over 1,000 tonnes",
      color: "bg-[#176ac8]",
      width: 91.5,
    },
    {
      year: "2023",
      value: "1,000+",
      label: "Over 1,000 tonnes",
      color: "bg-[#176ac8]",
      width: 91.5,
    },
    {
      year: "2024",
      value: "1,092.4",
      label: "Full year",
      color: "bg-[#176ac8]",
      width: 100,
    },
    {
      year: "2025",
      value: "863.3",
      label: "Full year",
      color: "bg-amber-500",
      width: 79,
    },
    {
      year: "2026",
      value: "675",
      label: "January–September",
      color: "bg-emerald-500",
      width: 61.8,
    },
  ];

  return (
    <Panel
      title="Historical Net Central Bank Gold Purchases"
      icon={<ChartColumnIncreasing size={22} />}
      footnote={
        <>
          Figures are in metric tonnes. Values for 2022
          and 2023 represent approximate lower bounds
          rather than exact annual totals. The 2026
          figure covers nine months only. Source:
          World Gold Council reports. Estimates may
          be revised.
        </>
      }
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-semibold text-slate-600 sm:text-xs">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#176ac8]" />
            Full years
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
            Partial year
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-400" />
            Historical average
          </span>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {history.map((item) => (
            <div
              key={item.year}
              className="grid grid-cols-[88px_minmax(0,1fr)_59px] items-center gap-2 sm:grid-cols-[140px_minmax(0,1fr)_105px] sm:gap-4"
            >
              <div>
                <NumberValue className="text-[12px] font-black text-[#102747] sm:text-sm">
                  {item.year}
                </NumberValue>

                <div className="text-[9px] leading-4 text-slate-500 sm:text-[11px]">
                  {item.label}
                </div>
              </div>

              <div className="h-4 overflow-hidden rounded-md bg-slate-100 sm:h-7">
                <div
                  className={`h-full rounded-md ${item.color}`}
                  style={{
                    width: `${item.width}%`,
                  }}
                />
              </div>

              <div className="text-right">
                <NumberValue className="text-[12px] font-black text-[#102747] sm:text-base">
                  {item.value}
                </NumberValue>

                <span className="ml-1 hidden text-[10px] text-slate-500 sm:inline">
                  t
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        <StatCard
          label="Q3 2025"
          value="226.3"
          description="Tonnes"
        />

        <StatCard
          label="Q3 2026"
          value="321.2"
          description="Tonnes"
          color="green"
        />

        <StatCard
          label="Year-on-Year Growth"
          value="+42%"
          description="Third quarter"
          color="gold"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   CENTRAL BANK GOLD BUYERS
========================================================= */

function BuyersChart() {
  return (
    <Panel
      title="Leading Reported Central Bank Gold Buyers in 2026"
      icon={<TrendingUp size={22} />}
      footnote="Reported net purchases from January to October 2026, based on available figures in the World Gold Council report published on 3 December 2026. These figures do not include all estimated global official-sector demand."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {GOLD_BUYERS.map((item, index) => (
          <div
            key={item.flag}
            className={`grid grid-cols-[115px_minmax(0,1fr)_46px] items-center gap-2 px-2.5 py-3 sm:grid-cols-[185px_minmax(0,1fr)_100px] sm:gap-4 sm:px-4 sm:py-3.5 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f6f8fb]"
            }`}
          >
            <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
              <CountryFlag
                code={item.flag}
                name={item.name}
              />

              <span className="text-[10px] font-black leading-4 text-[#102747] sm:text-[13px]">
                {item.name}
              </span>
            </div>

            <div className="h-3.5 overflow-hidden rounded-full bg-slate-100 sm:h-5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#176ac8] to-[#55a5e7]"
                style={{
                  width: `${(item.tonnes / 140) * 100}%`,
                }}
              />
            </div>

            <div className="text-right text-[11px] font-black text-[#176ac8] sm:text-sm">
              <NumberValue>
                {`+${item.tonnes}`}
              </NumberValue>

              <span className="ml-1 text-[10px]">
                t
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        {GOLD_SELLERS.map((item) => (
          <div
            key={item.flag}
            className="flex items-center justify-between gap-2 rounded-xl border border-red-100 bg-red-50/70 p-2.5 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <CountryFlag
                code={item.flag}
                name={item.name}
              />

              <div className="text-[11px] font-bold text-[#102747] sm:text-sm">
                {item.name}
              </div>
            </div>

            <div className="text-right">
              <div className="text-[12px] font-black text-red-700 sm:text-lg">
                <NumberValue>
                  {`-${item.tonnes}`}
                </NumberValue>

                <span className="ml-1 text-[10px]">
                  t
                </span>
              </div>

              <div className="text-[9px] text-red-600 sm:text-[10px]">
                Net sales
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   REPORTED VS ESTIMATED GOLD DEMAND
========================================================= */

function ReportedDemandPanel() {
  return (
    <Panel
      title="Reported Purchases vs Estimated Global Demand"
      icon={<Scale size={22} />}
      footnote="Q3 2026. The gap may reflect delayed reporting, undisclosed transactions and differences between reported figures and estimated official-sector demand."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-slate-600 sm:text-sm">
            Estimated global demand
          </span>

          <span className="text-lg font-black text-[#102747] sm:text-2xl">
            <NumberValue>321.2</NumberValue>

            <span className="ml-1 text-xs">
              t
            </span>
          </span>
        </div>

        <div
          dir="ltr"
          className="flex h-8 overflow-hidden rounded-lg sm:h-12"
        >
          <div className="flex w-[37.4%] items-center justify-center bg-[#176ac8] text-[11px] font-black text-white sm:text-sm">
            37%
          </div>

          <div className="flex flex-1 items-center justify-center bg-[#d6e2ef] text-[11px] font-black text-[#102747] sm:text-sm">
            63%
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-4">
          <div className="rounded-lg bg-[#edf4fc] p-3 text-center">
            <div className="text-[10px] font-bold text-[#176ac8] sm:text-xs">
              Reported purchases
            </div>

            <div className="mt-1 text-lg font-black text-[#176ac8] sm:text-2xl">
              <NumberValue>120</NumberValue>

              <span className="ml-1 text-xs">
                t
              </span>
            </div>
          </div>

          <div className="rounded-lg bg-slate-100 p-3 text-center">
            <div className="text-[10px] font-bold text-slate-600 sm:text-xs">
              Estimated gap
            </div>

            <div className="mt-1 text-lg font-black text-[#102747] sm:text-2xl">
              <NumberValue>201.2</NumberValue>

              <span className="ml-1 text-xs">
                t
              </span>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   WORLD RESERVES TABLE
========================================================= */

function WorldReservesTable() {
  return (
    <Panel
      title="Countries with the Largest Official Gold Reserves"
      icon={<Globe2 size={22} />}
      footnote="Ranking based on the November 2026 publication of World Gold Council reserve statistics. Reporting dates vary by country. International institutions such as the IMF and European Central Bank are excluded."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full table-fixed border-collapse text-left">
          <thead className="bg-[#e8f0f9] text-[#102747]">
            <tr>
              <th className="w-[9%] px-1 py-3 text-center text-[10px] font-black sm:w-[7%] sm:text-xs">
                #
              </th>

              <th className="w-[38%] px-1.5 py-3 text-left text-[11px] font-black sm:w-[30%] sm:px-4 sm:text-xs">
                Country
              </th>

              <th className="w-[28%] px-1 py-3 text-center text-[10px] font-black sm:w-[23%] sm:text-xs">
                Gold (Tonnes)
              </th>

              <th className="hidden w-[20%] py-3 text-center text-xs font-black lg:table-cell">
                Relative Holdings
              </th>

              <th className="px-1 py-3 text-center text-[10px] font-black sm:text-xs">
                Data Date
              </th>
            </tr>
          </thead>

          <tbody>
            {WORLD_RESERVES.map((item, index) => (
              <tr
                key={item.flag}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fb]"
                }`}
              >
                <td className="px-1 py-3 text-center text-[11px] font-bold text-slate-500 sm:py-4 sm:text-xs">
                  {index + 1}
                </td>

                <td className="px-1.5 py-3 sm:px-4">
                  <div className="flex items-center gap-1.5 sm:gap-3">
                    <CountryFlag
                      code={item.flag}
                      name={item.name}
                    />

                    <span className="text-[10px] font-black leading-5 text-[#102747] sm:text-[13px]">
                      {item.name}
                    </span>
                  </div>
                </td>

                <td className="px-1 py-3 text-center text-[11px] font-black text-[#176ac8] sm:text-sm">
                  <NumberValue>
                    {item.tonnes !== null
                      ? formatTonnes(item.tonnes)
                      : "N/A"}
                  </NumberValue>
                </td>

                <td className="hidden px-3 lg:table-cell">
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#176ac8]"
                      style={{
                        width: `${
                          ((item.tonnes ?? 0) /
                            8133.5) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                </td>

                <td className="px-1 py-3 text-center text-[9px] leading-4 text-slate-500 sm:px-3 sm:text-[11px]">
                  {item.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 rounded-xl border border-amber-100 bg-[#fffbeb] px-3 py-3 sm:px-4">
        <div className="flex items-start gap-2.5">
          <Info
            size={18}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px]">
            <strong className="font-black">
              November 2026 update:
            </strong>{" "}
            China's gold reserves subsequently
            increased to approximately{" "}
            <NumberValue>2,455.3</NumberValue>{" "}
            tonnes, exceeding the figures shown
            above for Italy and France. A definitive
            updated ranking requires comparable
            reporting dates for all countries.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL GOLD RESERVES
========================================================= */

function InternationalReservesGrid() {
  return (
    <Panel
      title="Official Gold Reserves Across Selected Global Markets"
      icon={<Globe2 size={22} />}
      footnote="Source: World Gold Council reserve statistics, November 2026 publication. N/A indicates that a recent comparable reserve figure is unavailable in the referenced table; it does not establish that a country has no gold reserves."
    >
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {INTERNATIONAL_RESERVES.map((item) => (
          <div
            key={item.flag}
            className="flex min-w-0 flex-col items-center rounded-xl border border-slate-200 bg-white px-1.5 py-2.5 text-center sm:px-3 sm:py-4"
          >
            <div className="flex min-h-[24px] flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              <CountryFlag
                code={item.flag}
                name={item.name}
              />

              <span className="text-[10px] font-black leading-4 text-[#102747] sm:text-[12px]">
                {item.name}
              </span>
            </div>

            <div
              className={`mt-2 text-lg font-black leading-tight sm:mt-3 sm:text-2xl ${
                item.tonnes === null
                  ? "text-slate-400"
                  : "text-[#176ac8]"
              }`}
            >
              <NumberValue>
                {item.tonnes !== null
                  ? formatTonnes(item.tonnes)
                  : "N/A"}
              </NumberValue>
            </div>

            <div className="mt-0.5 text-[9px] text-slate-500 sm:text-[10px]">
              {item.tonnes !== null
                ? "Tonnes"
                : "Not reported"}
            </div>

            <div className="mt-1 text-[9px] leading-4 text-slate-500 sm:mt-2 sm:text-[10px]">
              {item.date}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CHINA GOLD RESERVES
========================================================= */

function ChinaGoldPanel() {
  return (
    <Panel
      title="China's Official Gold Reserves – November 2026"
      icon={<Globe2 size={22} />}
      footnote="Source: Reuters, 7 December 2026, based on Chinese official data. Figures are approximate, and the reserve allocation changes with asset valuations."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 px-3 py-3 sm:px-5 sm:py-4">
          <CountryFlag
            code="cn"
            name="China"
          />

          <div>
            <div className="text-[13px] font-black text-[#102747] sm:text-base">
              People's Bank of China
            </div>

            <div className="text-[10px] text-slate-500 sm:text-xs">
              PBoC – China's Central Bank
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 p-2.5 sm:grid-cols-4 sm:gap-3 sm:p-4">
          <StatCard
            label="Official Gold Reserves"
            value="2,455.3"
            description="Tonnes"
            color="gold"
          />

          <StatCard
            label="November Purchases"
            value="+19.9"
            description="Approx. tonnes"
            color="green"
          />

          <StatCard
            label="Buying Streak"
            value="25"
            description="Consecutive months"
          />

          <StatCard
            label="Gold Allocation"
            value="≈8%"
            description="Of total reserves"
          />
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   RESERVE ASSETS COMPARISON
========================================================= */

const RESERVE_ASSETS = [
  {
    title: "Physical Gold",
    icon: Coins,
    className:
      "border-amber-100 bg-[#fffbec]",
    iconColor:
      "bg-amber-100 text-amber-700",
    values: [
      {
        label: "Periodic income",
        value: "No inherent interest",
      },
      {
        label: "Counterparty exposure",
        value: "Reduced with direct ownership",
      },
      {
        label: "Primary purpose",
        value: "Diversification and value preservation",
      },
      {
        label: "Main risks",
        value: "Price and storage risks",
      },
    ],
  },
  {
    title: "Foreign Currencies",
    icon: Banknote,
    className:
      "border-blue-100 bg-[#edf4fc]",
    iconColor:
      "bg-blue-100 text-[#176ac8]",
    values: [
      {
        label: "Periodic income",
        value: "Depends on deposit structure",
      },
      {
        label: "Counterparty exposure",
        value: "Depends on holding arrangements",
      },
      {
        label: "Primary purpose",
        value: "Liquidity and FX intervention",
      },
      {
        label: "Main risks",
        value: "Currency and credit risks",
      },
    ],
  },
  {
    title: "Government Bonds",
    icon: Landmark,
    className:
      "border-emerald-100 bg-emerald-50/70",
    iconColor:
      "bg-emerald-100 text-emerald-700",
    values: [
      {
        label: "Periodic income",
        value: "Depends on bond structure",
      },
      {
        label: "Counterparty exposure",
        value: "Linked to the issuer",
      },
      {
        label: "Primary purpose",
        value: "Income and liquidity management",
      },
      {
        label: "Main risks",
        value: "Interest rate and credit risks",
      },
    ],
  },
];

function ReserveAssetsComparison() {
  return (
    <Panel
      title="Gold vs Foreign Currencies and Government Bonds"
      icon={<Scale size={22} />}
    >
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {RESERVE_ASSETS.map(
          ({
            title,
            icon: Icon,
            className,
            iconColor,
            values,
          }) => (
            <div
              key={title}
              className={`overflow-hidden rounded-xl border ${className}`}
            >
              <div className="flex items-center gap-2.5 px-3 py-3 sm:px-4 sm:py-4">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-11 sm:w-11 ${iconColor}`}
                >
                  <Icon size={21} />
                </span>

                <h4 className="!m-0 text-[13px] font-black text-[#102747] sm:text-base">
                  {title}
                </h4>
              </div>

              <div className="divide-y divide-slate-200/70 bg-white/75">
                {values.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[43%_1fr] items-center gap-2 px-3 py-2 text-[10px] sm:block sm:px-4 sm:py-3 sm:text-[11px]"
                  >
                    <span className="text-slate-500">
                      {row.label}
                    </span>

                    <span className="text-right font-bold leading-5 text-[#102747] sm:mt-1 sm:block sm:text-left sm:text-[12px]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD STORAGE
========================================================= */

function GoldStoragePanel() {
  const storage = [
    {
      icon: Vault,
      title: "Domestic Storage",
      description:
        "Gold bullion held in secure domestic facilities under national monetary authority arrangements.",
      advantage:
        "Direct control over access to assets.",
      limitation:
        "Security, storage and transportation costs.",
    },
    {
      icon: Landmark,
      title: "Overseas Storage",
      description:
        "Gold held with overseas central banks or international custody institutions.",
      advantage:
        "Access to international gold markets.",
      limitation:
        "Exposure to foreign legal frameworks.",
    },
  ];

  return (
    <Panel
      title="Where Do Central Banks Store Their Gold?"
      icon={<Vault size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {storage.map(
          ({
            icon: Icon,
            title,
            description,
            advantage,
            limitation,
          }) => (
            <div
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-5"
            >
              <div className="mb-2 flex items-center gap-2 sm:mb-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon size={20} />
                </span>

                <h4 className="!m-0 text-[12px] font-black leading-5 text-[#102747] sm:text-sm">
                  {title}
                </h4>
              </div>

              <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                {description}
              </div>

              <div className="mt-2.5 rounded-lg bg-emerald-50 p-2 text-[10px] leading-5 text-emerald-800 sm:mt-4 sm:p-3 sm:text-xs">
                <strong>Advantage:</strong>{" "}
                {advantage}
              </div>

              <div className="mt-2 rounded-lg bg-amber-50 p-2 text-[10px] leading-5 text-amber-900 sm:p-3 sm:text-xs">
                <strong>Challenge:</strong>{" "}
                {limitation}
              </div>
            </div>
          )
        )}
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD PRICE IMPACT
========================================================= */

const PRICE_SCENARIOS = [
  {
    buying: "Rising purchases",
    economy: "Falling real yields",
    impact: "Potential support",
    color: "green",
  },
  {
    buying: "Rising purchases",
    economy: "Stronger US dollar and yields",
    impact: "Mixed impact",
    color: "gold",
  },
  {
    buying: "Falling purchases",
    economy: "Rising investor demand",
    impact: "Prices may rise",
    color: "gold",
  },
  {
    buying: "Falling purchases",
    economy: "Weak investor demand",
    impact: "Potential pressure",
    color: "red",
  },
  {
    buying: "Stable purchases",
    economy: "Rising global uncertainty",
    impact: "Potential support",
    color: "green",
  },
];

function PriceImpactTable() {
  const colors: Record<string, string> = {
    green:
      "border-emerald-100 bg-emerald-50 text-emerald-700",
    red:
      "border-red-100 bg-red-50 text-red-700",
    gold:
      "border-amber-100 bg-amber-50 text-amber-700",
  };

  return (
    <Panel
      title="How Central Bank Buying Can Affect Gold Prices"
      icon={<ChartNoAxesCombined size={22} />}
      footnote="Illustrative scenarios, not guaranteed price outcomes or trading signals."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full table-fixed border-collapse">
          <thead className="bg-[#e8f0f9] text-[#102747]">
            <tr>
              <th className="w-[32%] px-2 py-3 text-left text-[10px] font-black sm:px-4 sm:text-[13px]">
                Gold Purchases
              </th>

              <th className="w-[35%] px-2 py-3 text-center text-[10px] font-black sm:px-4 sm:text-[13px]">
                Market Factors
              </th>

              <th className="w-[33%] px-2 py-3 text-center text-[10px] font-black sm:px-4 sm:text-[13px]">
                Potential Impact
              </th>
            </tr>
          </thead>

          <tbody>
            {PRICE_SCENARIOS.map((item, index) => (
              <tr
                key={index}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f8fb]"
                }`}
              >
                <td className="px-2 py-3 text-left text-[10px] font-black leading-5 text-[#102747] sm:px-4 sm:py-4 sm:text-[13px]">
                  {item.buying}
                </td>

                <td className="px-2 py-3 text-center text-[10px] leading-5 text-slate-600 sm:px-4 sm:py-4 sm:text-[12px]">
                  {item.economy}
                </td>

                <td className="px-1.5 py-3 text-center sm:px-4 sm:py-4">
                  <span
                    className={`inline-flex items-center justify-center rounded-md border px-1.5 py-1.5 text-[9px] font-black leading-4 sm:gap-1.5 sm:px-3 sm:text-[12px] ${colors[item.color]}`}
                  >
                    {item.color === "green" && (
                      <TrendingUp
                        size={14}
                        className="hidden shrink-0 sm:block"
                      />
                    )}

                    {item.color === "red" && (
                      <TrendingDown
                        size={14}
                        className="hidden shrink-0 sm:block"
                      />
                    )}

                    {item.color === "gold" && (
                      <ArrowDownUp
                        size={14}
                        className="hidden shrink-0 sm:block"
                      />
                    )}

                    {item.impact}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD VALUATION EXAMPLE
========================================================= */

function GoldValuationExample() {
  return (
    <Panel
      title="How Gold Reserve Values Can Rise Without New Purchases"
      icon={<Wallet size={22} />}
      footnote="Hypothetical example based on 100 metric tonnes of gold and market prices per troy ounce."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        <div className="col-span-2 rounded-xl border border-slate-200 bg-white p-3 text-center sm:col-span-1 sm:p-5">
          <div className="text-[11px] font-bold text-slate-500 sm:text-xs">
            Physical gold holdings
          </div>

          <div className="my-1 text-2xl font-black text-[#102747] sm:my-2 sm:text-3xl">
            <NumberValue>100</NumberValue>

            <span className="ml-1 text-sm">
              Tonnes
            </span>
          </div>

          <div className="text-[10px] text-slate-500 sm:text-xs">
            Same quantity in both scenarios
          </div>
        </div>

        <StatCard
          label="At $3,000 per ounce"
          value="$9.65B"
          description="Approximate market value"
        />

        <StatCard
          label="At $4,000 per ounce"
          value="$12.86B"
          description="Approximate market value"
          color="gold"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3 sm:p-4">
        <div className="flex items-center gap-2 text-[11px] font-black text-emerald-800 sm:text-sm">
          <TrendingUp
            size={20}
            className="shrink-0"
          />

          Increase in value without additional gold
        </div>

        <NumberValue className="text-lg font-black text-emerald-700 sm:text-2xl">
          +33.3%
        </NumberValue>
      </div>
    </Panel>
  );
}

/* =========================================================
   CENTRAL BANK SURVEY
========================================================= */

function SurveyPanel() {
  return (
    <Panel
      title="Central Bank Expectations for Gold Reserves"
      icon={<Target size={22} />}
      footnote="Source: World Gold Council Central Bank Gold Reserves Survey, June 2026. The survey included 76 central banks, with response totals varying by question."
    >
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <StatCard
          label="Higher Global Gold Reserves"
          value="89%"
          description="Next 12 months"
          color="gold"
        />

        <StatCard
          label="Higher Own Gold Reserves"
          value="45%"
          description="Next 12 months"
          color="green"
        />

        <StatCard
          label="Lower Global Dollar Share"
          value="74%"
          description="Next five years"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER CARDS
========================================================= */

function getLogoScale(slug: string) {
  const normalized = slug.toLowerCase();

  if (normalized === "exness") {
    return "scale(0.95)";
  }

  if (
    normalized === "ultimamarkets" ||
    normalized === "ultima-markets"
  ) {
    return "scale(0.8)";
  }

  return "scale(1.4)";
}

function getSafeAccountUrl(url: string | null) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
}

function BrokerCards({
  brokers,
}: {
  brokers: (BrokerRow & {
    description: string;
  })[];
}) {
  if (!brokers.length) {
    return null;
  }

  return (
    <div
      dir="ltr"
      className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-[#f4f7fa]"
    >
      <div className="bg-gradient-to-r from-[#102747] to-[#24445f] px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex items-center gap-2.5">
          <Coins
            size={23}
            className="shrink-0 text-[#e1b95c]"
          />

          <h3 className="!m-0 text-[15px] font-black !text-white sm:text-xl">
            Gold and Forex Trading Brokers
          </h3>
        </div>

        <div className="mt-2 hidden text-[12px] leading-6 text-white/80 sm:block">
          Compare gold trading accounts, contract
          specifications, spreads and execution
          conditions.
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 p-2 sm:gap-3 sm:p-4">
        {brokers.map((broker) => {
          const accountUrl =
            getSafeAccountUrl(
              broker.real_account_url
            );

          const rating =
            broker.rating == null ||
            broker.rating === ""
              ? null
              : Number(broker.rating);

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm sm:p-4"
            >
              <div className="flex h-[63px] items-center justify-center overflow-hidden sm:h-[110px]">
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`${name} logo`}
                    loading="lazy"
                    className="!m-0 !h-full !w-full object-contain"
                    style={{
                      transform:
                        getLogoScale(broker.slug),
                      transformOrigin: "center",
                    }}
                  />
                ) : (
                  <span className="break-words text-center text-[11px] font-black text-[#102747] sm:text-base">
                    {name}
                  </span>
                )}
              </div>

              {rating !== null &&
                Number.isFinite(rating) && (
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 rounded-md border border-blue-100 bg-[#edf4fc] px-1 py-2 sm:rounded-lg sm:py-3"
                  >
                    <Star
                      size={13}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <span className="text-[13px] font-black text-[#176ac8] sm:text-xl">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-slate-500 sm:text-xs">
                      / 5
                    </span>
                  </div>
                )}

              <div className="hidden text-center sm:block">
                <div className="mt-3 text-sm font-black text-[#102747]">
                  {name}
                </div>

                <div className="mt-2 text-[12px] leading-7 text-slate-600">
                  {broker.description}
                </div>
              </div>

              <div className="mt-auto space-y-1.5 pt-2 sm:space-y-2 sm:pt-4">
                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[32px] items-center justify-center rounded-md bg-[#176ac8] px-1 text-center text-[9px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:rounded-lg sm:px-3 sm:text-[12px]"
                  >
                    Open Account
                  </a>
                )}

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex min-h-[32px] items-center justify-center rounded-md border border-[#176ac8] bg-white px-1 text-center text-[9px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[43px] sm:rounded-lg sm:px-3 sm:text-[12px]"
                >
                  Broker Review
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-200 px-3 py-2.5 text-[9px] leading-5 text-slate-500 sm:px-5 sm:py-3 sm:text-[11px]">
        The brokers shown are selected listings from
        Broker Alarab's directory, not a ranking.
        Broker Alarab may receive compensation through
        affiliate links. Availability, regulation and
        trading conditions vary by country and legal
        entity. CFD trading involves a high risk of
        financial loss.
      </div>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

const RELATED_ARTICLES = [
  {
    href: LINKS.goldForecast,
    title: "Gold Price Forecast 2027",
    icon: TrendingUp,
  },
  {
    href: LINKS.goldDollar,
    title: "Gold and the US Dollar Relationship",
    icon: CircleDollarSign,
  },
  {
    href: LINKS.goldYields,
    title: "How US Treasury Yields Affect Gold",
    icon: ChartNoAxesCombined,
  },
  {
    href: LINKS.goldFed,
    title: "How Fed Rate Decisions Affect Gold",
    icon: Landmark,
  },
  {
    href: LINKS.goldJobs,
    title: "How the US Jobs Report Affects Gold",
    icon: ChartColumnIncreasing,
  },
  {
    href: LINKS.physicalGold,
    title: "Gold Trading vs Physical Gold",
    icon: Coins,
  },
];

function RelatedArticles() {
  return (
    <Panel
      title="Related Gold Market Research"
      icon={<BookOpen size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {RELATED_ARTICLES.map(
          ({ href, title, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50/50 sm:rounded-xl sm:p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                <Icon size={19} />
              </span>

              <span className="flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[12px]">
                {title}
              </span>

              <ArrowRight
                size={15}
                className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
              />
            </Link>
          )
        )}
      </div>
    </Panel>
  );
}

/* =========================================================
   SOURCES PANEL
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="Sources and References"
      icon={<BookOpen size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
              <BookOpen size={18} />
            </span>

            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[12px]">
                {source.title}
              </div>

              <div className="mt-1 hidden text-[11px] leading-6 text-slate-500 sm:block">
                {source.description}
              </div>
            </div>

            <ExternalLink
              size={15}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default async function WhyCentralBanksBuyGoldPage() {
  const brokers = await getFeaturedBrokers();

  return (
    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType="Economic Research"
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }
      heroImageCaption="Central banks hold gold as a strategic asset within their international reserve portfolios."
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>
          <Paragraph>
            Central banks buy gold to diversify
            international reserves, reduce certain
            forms of financial exposure and protect
            the long-term resilience of their reserve
            portfolios against economic and
            geopolitical uncertainty.
          </Paragraph>

          <Paragraph>
            Unlike government bonds, physical gold
            does not generate periodic interest or
            represent a financial obligation issued
            by another institution. These
            characteristics give gold a distinctive
            role within the international monetary
            system.
          </Paragraph>

          <Paragraph>
            Official-sector gold demand has become
            increasingly important in recent years,
            with countries including China and Poland
            continuing to accumulate reserves.
            Understanding why central banks buy gold
            can therefore provide valuable context
            when analysing the global gold market
            and its long-term price drivers.
          </Paragraph>

          <div className="my-5 rounded-2xl border border-slate-200 bg-[#f4f7fa] p-2.5 sm:p-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              <StatCard
                label="Global Purchases 2025"
                value="863.3"
                description="Tonnes"
                color="gold"
              />

              <StatCard
                label="Global Purchases 2026"
                value="675"
                description="January–September"
              />

              <StatCard
                label="Reported October Purchases"
                value="40"
                description="Tonnes"
                color="green"
              />

              <StatCard
                label="Expect Higher Global Reserves"
                value="89%"
                description="Survey respondents"
              />
            </div>

            <div className="mt-2 text-center text-[9px] leading-5 text-slate-500 sm:mt-3 sm:text-[11px]">
              World Gold Council data available as of
              21 December 2026. These indicators cover
              different reporting periods and
              methodologies.
            </div>
          </div>
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="gold-reserves"
        eyebrow="International Reserve Management"
        title="What Are Central Bank Gold Reserves?"
      >
        <Paragraph>
          Central bank gold reserves are official
          monetary gold holdings maintained by
          monetary authorities as part of their
          international reserve assets. These holdings
          frequently consist of physical gold bullion
          stored in secure facilities, alongside other
          recognised forms of monetary gold.
        </Paragraph>

        <Paragraph>
          Gold represents only one component of
          international reserves. Central banks also
          hold foreign currencies, government
          securities, Special Drawing Rights and
          reserve positions with the International
          Monetary Fund.
        </Paragraph>

        <Panel
          title="Main Components of International Reserves"
          icon={<Landmark size={22} />}
          footnote="Reserve allocations differ by country according to monetary policy objectives, liquidity requirements and risk management strategies."
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {[
              {
                icon: Coins,
                title: "Gold",
                text: "Official monetary gold holdings",
                color:
                  "bg-amber-50 text-amber-700",
              },
              {
                icon: Banknote,
                title: "Foreign Currencies",
                text: "Foreign currency balances and deposits",
                color:
                  "bg-blue-50 text-[#176ac8]",
              },
              {
                icon: Landmark,
                title: "Government Bonds",
                text: "Foreign government securities",
                color:
                  "bg-emerald-50 text-emerald-700",
              },
              {
                icon: Globe2,
                title: "Other Reserve Assets",
                text: "SDRs and reserve positions",
                color:
                  "bg-violet-50 text-violet-700",
              },
            ].map(
              ({
                icon: Icon,
                title,
                text,
                color,
              }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10 ${color}`}
                    >
                      <Icon size={20} />
                    </span>

                    <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                      {title}
                    </div>
                  </div>

                  <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
                    {text}
                  </div>
                </div>
              )
            )}
          </div>
        </Panel>

        <Paragraph>
          Central banks generally approach gold
          differently from individual investors.
          Rather than focusing on short-term price
          movements, monetary authorities manage
          reserve portfolios according to strategic
          objectives that may extend over several
          decades.
        </Paragraph>

        <Note title="Do gold reserves mean a currency is backed by gold?">
          Not necessarily. Holding official gold
          reserves does not mean a country's currency
          is convertible into gold at a fixed price.
          Most modern currencies operate under fiat
          monetary systems rather than a traditional
          gold standard.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="why-central-banks-buy-gold"
        eyebrow="Official Gold Demand"
        title="7 Main Reasons Central Banks Buy Gold"
      >
        <Paragraph>
          The motivations behind official gold
          purchases differ according to each
          country's economic structure, monetary
          policy, reserve composition and exposure
          to international financial risks.
          However, seven broad considerations help
          explain why central banks continue to
          accumulate gold.
        </Paragraph>

        <ReasonsGrid />

        <SubHeading>
          1. Diversifying International Reserves
        </SubHeading>

        <Paragraph>
          Maintaining a large proportion of reserves
          in a single currency can increase exposure
          to exchange rate fluctuations and monetary
          policy decisions made by another country.
          Gold provides an additional asset class
          through which central banks can distribute
          some of these risks.
        </Paragraph>

        <SubHeading>
          2. Protecting Reserves During Economic Crises
        </SubHeading>

        <Paragraph>
          Financial crises, banking instability and
          geopolitical disruptions can affect the
          availability and value of conventional
          financial assets. Directly held gold can
          contribute to reserve resilience under
          appropriate custody and legal arrangements.
          Nevertheless, gold prices can also decline
          during periods of market stress.
        </Paragraph>

        <SubHeading>
          3. Preserving Long-Term Purchasing Power
        </SubHeading>

        <Paragraph>
          Central banks may use gold to diversify
          risks related to currency depreciation and
          the erosion of purchasing power over long
          periods. This does not mean gold provides
          a reliable inflation hedge over every
          short-term investment horizon.
        </Paragraph>

        <Paragraph>
          For a more detailed examination of this
          relationship, see our research on{" "}
          <InternalLink href={LINKS.goldInflation}>
            how US inflation affects gold prices
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          4. Reducing Counterparty Risk
        </SubHeading>

        <Paragraph>
          A government bond represents an obligation
          of its issuer. Direct ownership of physical
          gold does not require an issuing institution
          to repay its principal at maturity.
          This distinguishes gold from many financial
          instruments, although custody, settlement
          and storage risks still exist.
        </Paragraph>

        <SubHeading>
          5. Managing Geopolitical and External Financial Risk
        </SubHeading>

        <Paragraph>
          Changes in geopolitical relationships may
          encourage monetary authorities to reconsider
          the geographical location and legal
          structure of their overseas assets.
          Domestic gold holdings may reduce certain
          external exposures, but gold ownership does
          not provide complete immunity from legal
          restrictions or financial sanctions.
        </Paragraph>

        <SubHeading>
          6. Diversifying Exposure to the US Dollar
        </SubHeading>

        <Paragraph>
          Central banks may increase their gold
          allocation to reduce concentration in
          dollar-denominated assets. However, buying
          gold does not automatically indicate that
          a central bank is selling US dollars.
          Both gold and foreign currency holdings
          can increase simultaneously when total
          reserves are expanding.
        </Paragraph>

        <SubHeading>
          7. Maintaining Strategic Liquidity
        </SubHeading>

        <Paragraph>
          Gold can potentially be sold, exchanged
          or used in selected financing arrangements.
          Its international recognition gives central
          banks additional reserve management options,
          even though it is not generally used for
          routine foreign exchange intervention in
          the same manner as liquid currency balances.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="historical-purchases"
        eyebrow="Global Gold Demand Trends"
        title="How Have Central Bank Gold Purchases Changed Since 2010?"
      >
        <Paragraph>
          The official gold market experienced a
          significant structural change following
          the global financial crisis. Since 2010,
          central banks collectively have been net
          buyers of gold, following earlier periods
          characterised by substantial official-sector
          gold sales.
        </Paragraph>

        <Paragraph>
          Buying accelerated considerably during
          the following decade. Global net purchases
          exceeded 1,000 tonnes annually in 2022,
          2023 and 2024 before declining to
          approximately{" "}
          <Strong>863.3 tonnes in 2025</Strong>.
          Despite that decline, annual demand
          remained above the historical average
          recorded between 2010 and 2021.
        </Paragraph>

        <HistoricalPurchases />

        <SubHeading>
          Central Bank Gold Demand in 2026
        </SubHeading>

        <Paragraph>
          Estimated net purchases by central banks
          and other official institutions reached
          approximately 675 tonnes during the first
          nine months of 2026, representing growth
          of around 6% compared with the corresponding
          period in 2025.
        </Paragraph>

        <Paragraph>
          The third quarter was particularly strong,
          with estimated demand reaching 321.2 tonnes
          compared with 226.3 tonnes during the third
          quarter of 2025. These figures demonstrate
          the continuing importance of official
          buying within the global gold market.
        </Paragraph>

        <Note title="Full-year 2026 figures are not yet available">
          The 2026 global estimate used in this
          comparison covers January through September.
          It should not be directly compared with
          complete annual totals without accounting
          for the different time periods. Estimates
          may also be revised as additional
          information becomes available.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="central-bank-buyers-2026"
        eyebrow="Gold Purchases by Country"
        title="Which Central Banks Bought the Most Gold in 2026?"
      >
        <Paragraph>
          Poland and China were among the largest
          reported official gold buyers during the
          first ten months of 2026. Uzbekistan,
          Kazakhstan and the Czech Republic also
          recorded significant additions to their
          official gold holdings.
        </Paragraph>

        <Paragraph>
          Reported global net purchases reached
          approximately 40 tonnes in October 2026.
          China added around 26 tonnes, while Poland
          added approximately 17 tonnes. Purchases
          by these countries were partially offset
          by reported sales elsewhere.
        </Paragraph>

        <BuyersChart />

        <SubHeading>
          Why Do Reported Gold Purchases Differ From Global Estimates?
        </SubHeading>

        <Paragraph>
          Not all central banks publish details of
          their gold transactions immediately.
          Official statistical releases may appear
          several months after transactions occur,
          while some changes in official holdings
          may not be disclosed through regular
          public reporting.
        </Paragraph>

        <ReportedDemandPanel />

        <Paragraph>
          During the third quarter of 2026, reported
          central bank buying totalled around
          120 tonnes. The World Gold Council's
          broader estimate of official-sector demand
          was 321.2 tonnes.
        </Paragraph>

        <Paragraph>
          This distinction is particularly important
          when comparing individual countries with
          total global demand. Reported transactions
          provide information about identifiable
          buyers and sellers, whereas estimated
          global demand attempts to capture a broader
          picture of official-sector activity.
        </Paragraph>

        <Paragraph>
          Central bank gold selling is also a normal
          part of reserve management. Some monetary
          authorities may reduce holdings to meet
          liquidity requirements or rebalance their
          international reserve portfolios.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="largest-gold-reserves"
        eyebrow="Global Official Gold Holdings"
        title="Which Countries Have the Largest Gold Reserves?"
      >
        <Paragraph>
          The United States holds the world's
          largest official gold reserve among
          countries, followed by Germany. Several
          leading European and Asian economies
          also maintain substantial monetary gold
          holdings.
        </Paragraph>

        <Paragraph>
          The following comparison uses the November
          2026 publication of official gold reserve
          statistics. Individual reporting dates
          are included because central banks do
          not necessarily publish their reserve
          figures simultaneously.
        </Paragraph>

        <WorldReservesTable />

        <SubHeading>
          Are the Largest Gold Holders Also the Largest Gold Buyers?
        </SubHeading>

        <Paragraph>
          Not necessarily. A country's total gold
          reserve represents accumulated holdings
          over time, while net purchases measure
          the amount of gold added or sold during
          a specified reporting period.
        </Paragraph>

        <Paragraph>
          A country can maintain exceptionally large
          gold reserves without making significant
          new purchases. Conversely, a central bank
          with relatively modest holdings may become
          one of the largest annual buyers.
        </Paragraph>

        <div className="my-5 grid grid-cols-2 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-3 sm:p-5">
            <div className="flex items-center gap-2">
              <Vault
                size={22}
                className="shrink-0 text-[#176ac8]"
              />

              <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                Gold Reserves
              </div>
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              Total gold holdings at a specific
              reporting date.
            </div>
          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 sm:p-5">
            <div className="flex items-center gap-2">
              <TrendingUp
                size={22}
                className="shrink-0 text-emerald-700"
              />

              <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                Gold Purchases
              </div>
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              Net purchases and sales during a
              defined reporting period.
            </div>
          </div>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="international-gold-reserves"
        eyebrow="International Market Comparison"
        title="Central Bank Gold Reserves Across Asia, Africa, Europe and Australia"
      >
        <Paragraph>
          Official gold reserve allocations vary
          considerably between developed and
          emerging economies. Differences reflect
          historical accumulation, foreign exchange
          requirements, domestic financial conditions
          and national reserve management strategies.
        </Paragraph>

        <Paragraph>
          Among selected international markets,
          the United Kingdom, Thailand and Singapore
          maintain comparatively large official
          gold holdings. The Philippines, South
          Africa and Indonesia also hold substantial
          quantities of monetary gold.
        </Paragraph>

        <InternationalReservesGrid />

        <SubHeading>
          Gold Reserves in Southeast Asia
        </SubHeading>

        <Paragraph>
          Southeast Asian economies demonstrate
          different approaches to reserve
          diversification. Thailand and Singapore
          hold considerably more official gold
          than Malaysia within the referenced
          dataset, while the Philippines and
          Indonesia maintain their own reserve
          allocations according to domestic
          monetary and financial objectives.
        </Paragraph>

        <Paragraph>
          Malaysia was also among the reported
          official gold buyers during 2026,
          highlighting the distinction between
          the size of existing reserves and new
          purchases during a reporting period.
        </Paragraph>

        <SubHeading>
          Gold Reserves in African Economies
        </SubHeading>

        <Paragraph>
          South Africa, Ghana and Nigeria maintain
          different levels of official monetary
          gold. Domestic gold production does not
          necessarily translate into equivalent
          central bank holdings because mining
          output, commercial exports and official
          reserve acquisition are separate economic
          activities.
        </Paragraph>

        <SubHeading>
          United Kingdom and Australia
        </SubHeading>

        <Paragraph>
          The United Kingdom and Australia provide
          additional examples of how advanced
          economies can maintain gold within
          broader reserve portfolios without gold
          representing the entirety of their
          international reserve assets.
        </Paragraph>

        <Note title="Why are some countries marked N/A?">
          In the referenced November 2026 table,
          recent comparable figures are unavailable
          for Vietnam and Kenya. This does not imply
          that their official holdings are zero.
          Older estimates should not be presented
          as current reserves without a clearly
          verified reporting date.
        </Note>

        <Paragraph>
          Official reserve strength cannot be
          assessed through gold holdings alone.
          Foreign currency assets, external debt,
          import coverage, monetary conditions and
          access to international financing are
          also relevant when assessing an economy's
          external financial position.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="china-gold-reserves"
        eyebrow="China's Reserve Strategy"
        title="Why Is China Buying So Much Gold?"
      >
        <Paragraph>
          China has become one of the most closely
          followed official gold buyers because
          of its economic size, substantial
          international reserves and continuing
          additions to reported monetary gold
          holdings.
        </Paragraph>

        <ChinaGoldPanel />

        <Paragraph>
          Potential explanations for China's gold
          accumulation include broader reserve
          diversification, reduced concentration
          in foreign currency assets and long-term
          management of international financial
          exposure.
        </Paragraph>

        <Paragraph>
          Despite the considerable quantity of
          physical gold held by China, gold still
          represents a comparatively limited
          proportion of its overall international
          reserves. This differs from some European
          economies where gold accounts for a much
          larger share of official reserve assets.
        </Paragraph>

        <SubHeading>
          Is China Buying Gold to Replace the US Dollar?
        </SubHeading>

        <Paragraph>
          Rising Chinese gold reserves should not
          automatically be interpreted as evidence
          of a complete withdrawal from the US
          dollar. Dollar-denominated assets continue
          to play an important role in international
          trade, financial markets and cross-border
          transactions.
        </Paragraph>

        <Paragraph>
          It is more appropriate to interpret
          China's gold purchases within the broader
          framework of reserve diversification
          unless specific policy objectives have
          been publicly confirmed by the relevant
          monetary authorities.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="gold-dollar-bonds"
        eyebrow="Reserve Asset Comparison"
        title="Gold vs US Dollars and Government Bonds"
      >
        <Paragraph>
          Physical gold, foreign currency balances
          and government securities have different
          financial characteristics. These
          differences explain why central banks
          generally maintain a combination of
          reserve assets rather than relying
          exclusively on gold.
        </Paragraph>

        <ReserveAssetsComparison />

        <SubHeading>
          Why Don't Central Banks Convert All Their Reserves Into Gold?
        </SubHeading>

        <Paragraph>
          Central banks require liquid foreign
          currency assets for international
          payments, foreign exchange intervention
          and certain external financial
          obligations. Currency balances and
          short-term securities may be more
          practical for these purposes.
        </Paragraph>

        <Paragraph>
          Physical gold does not independently
          generate interest income. During periods
          of elevated real bond yields, the
          opportunity cost of holding non-interest-
          bearing assets can increase.
        </Paragraph>

        <Paragraph>
          This relationship also matters to the
          broader gold market. Our research on{" "}
          <InternalLink href={LINKS.goldYields}>
            how US Treasury yields affect gold
          </InternalLink>{" "}
          and the{" "}
          <InternalLink href={LINKS.goldDollar}>
            relationship between gold and the US dollar
          </InternalLink>{" "}
          examines these economic drivers in
          greater detail.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="gold-buying-storage"
        eyebrow="Official Gold Acquisition"
        title="How Do Central Banks Buy and Store Gold?"
      >
        <Paragraph>
          Central banks do not generally accumulate
          monetary gold through the same leveraged
          trading arrangements used by retail
          forex traders.
        </Paragraph>

        <Paragraph>
          Official purchases are primarily intended
          to increase reserve assets rather than
          speculate on short-term gold price
          movements through leveraged derivatives.
        </Paragraph>

        <Panel
          title="How Central Banks Acquire Gold"
          icon={<Building2 size={22} />}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
            {[
              {
                icon: Globe2,
                title: "International Markets",
                text: "Purchases through specialist institutions and international bullion markets.",
              },
              {
                icon: Landmark,
                title: "Official Transactions",
                text: "Qualifying transactions with other official or financial institutions.",
              },
              {
                icon: Coins,
                title: "Domestic Gold Production",
                text: "Local acquisition programmes used by some gold-producing economies.",
              },
            ].map(
              ({
                icon: Icon,
                title,
                text,
              }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8]">
                      <Icon size={21} />
                    </span>

                    <h4 className="!m-0 text-[12px] font-black leading-5 text-[#102747] sm:text-sm">
                      {title}
                    </h4>
                  </div>

                  <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                    {text}
                  </div>
                </div>
              )
            )}
          </div>
        </Panel>

        <SubHeading>
          Domestic vs International Gold Storage
        </SubHeading>

        <Paragraph>
          Central banks can hold gold within
          domestic vaults or use overseas custody
          arrangements, including facilities
          operated by other central banks and
          recognised financial institutions.
        </Paragraph>

        <GoldStoragePanel />

        <Paragraph>
          Some monetary authorities distribute
          their gold across multiple locations
          to balance security, operational
          resilience, access to international
          markets and control over reserve assets.
        </Paragraph>

        <Paragraph>
          Physical ownership also differs
          fundamentally from trading derivatives
          linked to gold prices. See our comparison
          of{" "}
          <InternalLink href={LINKS.physicalGold}>
            gold trading versus buying physical gold
          </InternalLink>{" "}
          for more information.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="gold-price-impact"
        eyebrow="Gold Market Analysis"
        title="How Do Central Bank Gold Purchases Affect Gold Prices?"
      >
        <Paragraph>
          Central bank purchases represent an
          important source of demand in the
          international gold market. Sustained
          official-sector buying can provide
          structural support for gold prices,
          particularly when combined with strong
          investor demand or limited growth in
          available supply.
        </Paragraph>

        <Paragraph>
          However, gold prices are influenced
          by multiple economic variables.
          Increasing central bank demand does
          not guarantee rising prices, especially
          when the US dollar strengthens or
          real interest rates increase.
        </Paragraph>

        <PriceImpactTable />

        <SubHeading>
          Does a Central Bank Gold Purchase Announcement Immediately Move Prices?
        </SubHeading>

        <Paragraph>
          Not necessarily. Some transactions
          are completed before the corresponding
          official reserve update becomes public.
          Part of the market impact may therefore
          have already occurred by the time the
          figures are released.
        </Paragraph>

        <Paragraph>
          The size of the purchase, market
          expectations, liquidity and broader
          financial conditions also influence
          how gold prices respond.
        </Paragraph>

        <SubHeading>
          Gold Reserve Quantities vs Reserve Valuations
        </SubHeading>

        <Paragraph>
          The reported monetary value of gold
          reserves can increase even when a
          central bank has not purchased any
          additional bullion.
        </Paragraph>

        <Paragraph>
          This happens when the market price
          of existing gold holdings rises.
          Consequently, changes in the dollar
          value of official reserves should not
          automatically be interpreted as new
          gold purchases.
        </Paragraph>

        <GoldValuationExample />

        <Paragraph>
          Analysts can obtain a clearer picture
          of changes in official gold ownership
          by examining reported quantities in
          metric tonnes rather than relying
          exclusively on their market valuation.
        </Paragraph>

        <SubHeading>
          Other Important Drivers of Gold Prices
        </SubHeading>

        <div className="my-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Landmark,
              title: "Federal Reserve Decisions",
              href: LINKS.goldFed,
            },
            {
              icon: CircleDollarSign,
              title: "US Dollar Movements",
              href: LINKS.goldDollar,
            },
            {
              icon: ChartNoAxesCombined,
              title: "US Treasury Yields",
              href: LINKS.goldYields,
            },
            {
              icon: CalendarDays,
              title: "US Employment Data",
              href: LINKS.goldJobs,
            },
          ].map(
            ({ icon: Icon, title, href }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#f6f8fb] p-3 !no-underline transition hover:border-blue-300"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
                  <Icon size={20} />
                </span>

                <span className="flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[12px]">
                  {title}
                </span>

                <ArrowRight
                  size={14}
                  className="shrink-0 text-[#176ac8]"
                />
              </Link>
            )
          )}
        </div>

        <Paragraph>
          The{" "}
          <InternalLink href={LINKS.economicCalendar}>
            economic calendar
          </InternalLink>{" "}
          provides scheduled information on
          monetary policy announcements,
          employment reports and other economic
          releases relevant to gold markets.
        </Paragraph>

        <SubHeading>
          Trading Gold Through Forex and CFD Brokers
        </SubHeading>

        <Paragraph>
          Many online brokers provide exposure
          to international gold prices through
          contracts for difference, commonly
          associated with the trading symbol{" "}
          <NumberValue className="font-black text-[#102747]">
            XAUUSD
          </NumberValue>
          .
        </Paragraph>

        <Paragraph>
          Unlike monetary gold held by central
          banks, retail gold CFD positions
          generally do not provide ownership
          of physical bullion.
        </Paragraph>

        <Paragraph>
          Contract size, spreads, commissions,
          financing charges, leverage and
          applicable regulatory protections
          vary between brokers, account types
          and jurisdictions. Gold CFDs involve
          substantial financial risk and may
          not be available in every market.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <div className="my-5 flex flex-col gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">
              <Coins size={25} />
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-base">
                Compare Gold Trading Brokers
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
                Regulation, ratings, accounts and
                trading conditions.
              </div>
            </div>
          </div>

          <Link
            href={LINKS.bestGoldBrokers}
            className="flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
          >
            Best Gold Brokers
            <ArrowRight size={17} />
          </Link>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="central-bank-gold-outlook-2027"
        eyebrow="Official Gold Demand Outlook"
        title="Will Central Banks Continue Buying Gold in 2027?"
      >
        <Paragraph>
          The World Gold Council's 2026 central
          bank survey indicates that many
          participating monetary authorities
          continue to view gold as an important
          component of international reserve
          portfolios.
        </Paragraph>

        <SurveyPanel />

        <Paragraph>
          Approximately 89% of respondents
          answering the question about global
          holdings expected central bank gold
          reserves worldwide to increase over
          the following 12 months.
        </Paragraph>

        <Paragraph>
          Meanwhile, 45% expected their own
          institution's gold reserves to rise
          over the same period. The survey also
          indicated that many respondents
          anticipated a declining US dollar
          share of global reserves over a
          five-year horizon.
        </Paragraph>

        <Paragraph>
          These results reflect expectations
          recorded in June 2026. They are not
          commitments to purchase specific
          quantities of gold throughout 2027,
          and actual acquisition decisions may
          change with economic and financial
          conditions.
        </Paragraph>

        <Panel
          title="Factors That Could Influence Central Bank Buying in 2027"
          icon={<CalendarDays size={22} />}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {[
              {
                icon: Globe2,
                title: "Geopolitical Risk",
                text: "Demand for reserve diversification.",
              },
              {
                icon: Landmark,
                title: "Monetary Policy",
                text: "Global interest rates and real yields.",
              },
              {
                icon: CircleDollarSign,
                title: "US Dollar",
                text: "Changes in reserve allocations.",
              },
              {
                icon: Coins,
                title: "Gold Prices",
                text: "Acquisition costs and purchase timing.",
              },
            ].map(
              ({
                icon: Icon,
                title,
                text,
              }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-10 sm:w-10">
                      <Icon size={19} />
                    </span>

                    <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[12px]">
                      {title}
                    </div>
                  </div>

                  <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-xs">
                    {text}
                  </div>
                </div>
              )
            )}
          </div>
        </Panel>

        <Paragraph>
          Official-sector demand may remain an
          important gold market variable in 2027.
          However, assessing the future direction
          of gold prices also requires consideration
          of Federal Reserve policy, investment
          flows, real yields, currency movements
          and broader market conditions.
        </Paragraph>

        <div className="my-5 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-r from-[#102747] to-[#24445f] p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e1b95c] sm:h-14 sm:w-14">
                <TrendingUp size={27} />
              </span>

              <div>
                <div className="text-[15px] font-black text-white sm:text-xl">
                  Gold Price Forecast 2027
                </div>

                <div className="mt-2 text-[11px] leading-6 text-white/80 sm:text-[13px]">
                  Explore global bank forecasts,
                  key economic drivers and possible
                  gold market scenarios for 2027.
                </div>
              </div>
            </div>

            <Link
              href={LINKS.goldForecast}
              className="flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e1b95c] px-4 text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f0cf80]"
            >
              Read Full Forecast
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About Central Bank Gold Buying"
      >
        <FAQItem question="Why do central banks buy gold?">
          Central banks buy gold to diversify
          international reserves, reduce certain
          financial exposures, preserve long-term
          reserve resilience and manage risks
          associated with economic and geopolitical
          uncertainty.
        </FAQItem>

        <FAQItem question="Which country has the largest gold reserves in the world?">
          The United States holds the largest
          official gold reserve among countries,
          at approximately 8,133.5 tonnes,
          followed by Germany according to the
          reserve data used in this report.
        </FAQItem>

        <FAQItem question="Which central banks are buying the most gold in 2026?">
          Poland and China were among the leading
          reported official gold buyers during
          January–October 2026. Uzbekistan,
          Kazakhstan and the Czech Republic also
          recorded significant net purchases.
        </FAQItem>

        <FAQItem question="Is China still buying gold?">
          Chinese official data showed continued
          purchases through November 2026,
          marking 25 consecutive months of
          reported buying and bringing total
          holdings to approximately 2,455.3 tonnes.
          Future purchasing activity is not
          guaranteed.
        </FAQItem>

        <FAQItem question="Does central bank buying increase gold prices?">
          Increased central bank demand can
          support gold prices, but the overall
          market direction also depends on
          exchange rates, real yields, investment
          demand, supply and monetary policy.
        </FAQItem>

        <FAQItem question="Do central banks buy gold every day?">
          Purchase schedules vary by institution
          and reserve management strategy.
          Individual transactions are not always
          publicly disclosed, and reserve changes
          are often reported through monthly
          or other periodic statistical releases.
        </FAQItem>

        <FAQItem question="Why do some central banks sell gold?">
          Central banks may sell gold to meet
          liquidity requirements, rebalance
          reserve portfolios or manage specific
          financial and economic obligations.
        </FAQItem>

        <FAQItem question="Can gold replace the US dollar as a global reserve asset?">
          Gold plays an important diversification
          role, but it does not fulfil every
          function of foreign currency reserves.
          The US dollar remains widely used in
          global trade, international payments
          and financial markets.
        </FAQItem>

        <FAQItem question="Do central banks earn interest on gold reserves?">
          Physical gold does not generate periodic
          interest simply through ownership.
          Certain financial arrangements involving
          gold may produce additional returns,
          depending on their structure and
          associated risks.
        </FAQItem>

        <FAQItem question="Does an increase in gold reserve value mean a central bank bought more gold?">
          No. The market value of existing gold
          holdings can increase when gold prices
          rise, even if the physical quantity
          remains unchanged. Reserve figures in
          metric tonnes are useful when examining
          quantity changes.
        </FAQItem>

        <SubHeading>
          Conclusion
        </SubHeading>

        <Paragraph>
          Gold remains an important strategic
          asset within central bank reserve
          portfolios. Sustained official-sector
          demand has become an increasingly
          prominent factor in the international
          gold market, particularly as monetary
          authorities seek to diversify reserves
          and manage long-term uncertainty.
        </Paragraph>

        <Paragraph>
          Nevertheless, central bank gold
          accumulation should not automatically
          be interpreted as a complete shift
          away from the US dollar or a guarantee
          of higher gold prices.
        </Paragraph>

        <Paragraph>
          Understanding gold market developments
          requires a broader perspective that
          combines official reserve activity
          with monetary policy, real interest
          rates, currency movements and global
          investment demand.
        </Paragraph>

        <RelatedArticles />

        <SourcesPanel />

        <div className="my-5 rounded-xl border border-slate-200 bg-[#f6f8fb] p-3 sm:p-5">
          <div className="flex items-start gap-3">
            <Info
              size={20}
              className="mt-0.5 shrink-0 text-[#176ac8]"
            />

            <div>
              <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                Data Methodology and Risk Disclosure
              </div>

              <div className="mt-1 text-[10px] leading-6 text-slate-600 sm:text-[12px]">
                This article uses reports and
                statistical information available
                as of its preparation date.
                Reporting dates, reserve valuations
                and official-sector demand estimates
                may differ across countries and
                remain subject to revision.
                Broker Alarab provides educational
                information and market research.
                This content does not constitute
                a recommendation to buy or sell
                gold. Trading CFDs and other
                leveraged financial products
                involves a high risk of financial
                loss.
              </div>
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}