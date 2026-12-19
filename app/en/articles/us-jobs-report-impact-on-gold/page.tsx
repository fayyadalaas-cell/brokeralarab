import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowDown,
  BriefcaseBusiness,
  Users,
  Wallet,
  Landmark,
  CalendarDays,
  Clock3,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  CircleDollarSign,
  BarChart3,
  AlertTriangle,
  ExternalLink,
  BookOpen,
  ChartCandlestick,
  ShieldCheck,
  Info,
  Coins,
  Activity,
} from "lucide-react";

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
   MARKETS & ECONOMY
   US JOBS REPORT IMPACT ON GOLD
========================================================= */

const SLUG = "us-jobs-report-impact-on-gold";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE =
  "/articles/us-jobs-report-impact-on-gold.webp";

const ARTICLE = {
  title: "How Does the US Jobs Report Affect Gold Prices?",

  seoTitle: "NFP Impact on Gold Prices: US Jobs Report Explained",

  shortTitle: "NFP Impact on Gold",

  description:
    "Discover how US nonfarm payrolls (NFP), unemployment and wage growth affect gold prices, with a real XAU/USD market case study and the 2027 NFP release calendar.",

  subcategory: CATEGORY,

  author: "Broker Alarab Research Team",

  published: "2026-12-19",

  modified: "2026-12-19",
};

/* =========================================================
   RESEARCH SOURCES
========================================================= */

const RESEARCH = {
  employment: {
    title:
      "BLS – The Employment Situation, November 2026",
    url:
      "https://www.bls.gov/news.release/archives/empsit_12042026.pdf",
  },

  calendar: {
    title:
      "BLS – Employment Situation Release Schedule",
    url:
      "https://www.bls.gov/schedule/news_release/empsit.htm",
  },

  goldReaction: {
    title:
      "Reuters – Gold Market Reaction, December 4, 2026",
    url:
      "https://ca.marketscreener.com/news/gold-heads-for-second-weekly-gain-as-weak-us-jobs-data-eases-higher-rate-worries-ce7851d2dc89f122",
  },
};

const sources = Object.values(RESEARCH);

/* =========================================================
   SEO CONFIGURATION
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
    "US nonfarm payrolls report, unemployment, wage growth and their impact on gold prices, XAU/USD and the US dollar",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "Gold",
    "Nonfarm Payrolls",
    "NFP",
    "US Jobs Report",
    "Unemployment Rate",
    "US Dollar",
    "Federal Reserve",
    "XAU/USD",
  ],

  keywords: [
    "NFP impact on gold",
    "how does NFP affect gold prices",
    "US jobs report and gold prices",
    "nonfarm payrolls impact on gold",
    "gold price reaction to NFP",
    "NFP XAUUSD analysis",
    "US unemployment rate impact on gold",
    "average hourly earnings and gold",
    "NFP release dates 2027",
    "nonfarm payrolls calendar 2027",
    "NFP release time UK",
    "NFP release time Australia",
    "NFP release time Malaysia",
    "NFP release time Indonesia",
    "NFP release time Singapore",
    "NFP release time South Africa",
    "gold trading during NFP",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Gold",
    },
    {
      "@type": "Thing",
      name: "Nonfarm Payrolls",
    },
    {
      "@type": "Thing",
      name: "Unemployment Rate",
    },
    {
      "@type": "Thing",
      name: "Average Hourly Earnings",
    },
    {
      "@type": "Thing",
      name: "XAU/USD",
    },
    {
      "@type": "Organization",
      name: "Federal Reserve",
      url: "https://www.federalreserve.gov/",
    },
    {
      "@type": "Organization",
      name: "U.S. Bureau of Labor Statistics",
      url: "https://www.bls.gov/",
    },
  ],

  sources,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-nfp",
    label: "What Is the US Nonfarm Payrolls Report?",
  },
  {
    id: "employment-indicators",
    label: "Key US Employment Indicators",
  },
  {
    id: "why-nfp-affects-gold",
    label: "Why Does NFP Affect Gold Prices?",
  },
  {
    id: "gold-reaction-scenarios",
    label: "NFP and Gold Price Scenarios",
  },
  {
    id: "unexpected-gold-reactions",
    label: "Why Gold Can React Unexpectedly",
  },
  {
    id: "nfp-historical-case",
    label: "Historical NFP and Gold Case Study",
  },
  {
    id: "latest-us-jobs-report",
    label: "Latest US Jobs Report Analysis",
  },
  {
    id: "nfp-release-dates-2027",
    label: "NFP Release Dates and Times in 2027",
  },
  {
    id: "gold-news-trading-risks",
    label: "Risks of Trading Gold During NFP",
  },
  {
    id: "gold-trading-brokers",
    label: "Gold Trading Brokers",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  economicCalendar:
    "/en/tools/economic-calendar",

  inflationGold:
    "/en/articles/us-inflation-impact-on-gold",

  treasuryGold:
    "/en/articles/us-treasury-yields-impact-on-gold",

  fedGold:
    "/en/articles/gold-reaction-fed-decisions",

  interestRateForecast:
    "/en/articles/us-interest-rate-forecast-2027",

  dollarForecast:
    "/en/articles/us-dollar-forecast-2027",

  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  bestGoldTime:
    "/en/articles/best-time-to-trade-gold",

  newYorkSession:
    "/en/articles/new-york-forex-session",

  leverageRisks:
    "/en/articles/high-leverage-trading-risks",

  fedRates:
    "/en/interest-rates/fed",

  marketHours:
    "/en/tools/market-hours",

  brokers: "/en/brokers",

  compare: "/en/compare",
};

/* =========================================================
   SHARED COMPONENTS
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
      className="font-bold !text-[#176ac8] underline decoration-blue-200 underline-offset-4 transition hover:!text-[#1058a9]"
    >
      {children}
    </Link>
  );
}

function SourceLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-bold !text-[#176ac8] hover:underline"
    >
      {children}

      <ExternalLink size={12} className="shrink-0" />
    </a>
  );
}

function Panel({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white sm:!my-7">

      <div className="flex items-center gap-2.5 bg-[#102747] px-3 py-3 sm:px-5 sm:py-4">

        {icon && (
          <span className="shrink-0 text-[#dfb65a]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">
          {title}
        </h3>

      </div>

      <div className="bg-[#f5f8fc] p-2.5 sm:p-4">
        {children}
      </div>

    </div>
  );
}

function MetricCard({
  label,
  value,
  description,
  tone = "blue",
}: {
  label: string;
  value: string;
  description?: string;
  tone?: "blue" | "green" | "red" | "gold";
}) {
  const colors = {
    blue:
      "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
    green:
      "border-emerald-100 bg-emerald-50 text-emerald-700",
    red:
      "border-red-100 bg-red-50 text-red-700",
    gold:
      "border-amber-200 bg-amber-50 text-amber-800",
  };

  return (
    <div
      className={`flex min-w-0 flex-col justify-between rounded-xl border p-3 sm:p-4 ${colors[tone]}`}
    >

      <div className="text-[11px] font-bold leading-5 text-slate-600 sm:text-[13px]">
        {label}
      </div>

      <div
        dir="ltr"
        className="my-1.5 text-[22px] font-black leading-tight tracking-tight sm:my-2 sm:text-[28px] lg:text-[32px]"
      >
        {value}
      </div>

      {description && (
        <div className="text-[10px] leading-5 text-slate-500 sm:text-[12px]">
          {description}
        </div>
      )}

    </div>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  return (
    <Panel
      title="NFP Impact on Gold at a Glance"
      icon={<Activity size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

        <MetricCard
          label="NFP Release Time"
          value="08:30"
          description="New York time"
        />

        <MetricCard
          label="Gold Trading Symbol"
          value="XAU/USD"
          description="Gold against the US dollar"
          tone="gold"
        />

        <MetricCard
          label="Above-Forecast Jobs"
          value="NFP ↑"
          description="Potential pressure on gold"
          tone="red"
        />

        <MetricCard
          label="Below-Forecast Jobs"
          value="NFP ↓"
          description="Potential support for gold"
          tone="green"
        />

      </div>

      <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-[11px] leading-6 text-slate-600 sm:p-3 sm:text-[13px]">

        <Info
          size={17}
          className="mt-0.5 shrink-0 text-[#176ac8]"
        />

        Gold reacts to the entire employment report
        relative to market expectations, not simply
        whether the US economy adds or loses jobs.

      </div>

    </Panel>
  );
}

/* =========================================================
   EMPLOYMENT INDICATORS
========================================================= */

const employmentIndicators = [
  {
    title: "Nonfarm Payrolls",
    code: "NFP",
    icon: BriefcaseBusiness,
    description:
      "Measures the monthly change in employment on US nonfarm payrolls.",
    classes:
      "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
  },
  {
    title: "Unemployment Rate",
    code: "Labour Market",
    icon: Users,
    description:
      "Measures unemployed people as a percentage of the civilian labour force.",
    classes:
      "border-emerald-100 bg-emerald-50 text-emerald-700",
  },
  {
    title: "Average Hourly Earnings",
    code: "Wage Growth",
    icon: Wallet,
    description:
      "Tracks earnings of private nonfarm employees and helps assess wage-related inflation pressures.",
    classes:
      "border-amber-200 bg-amber-50 text-amber-800",
  },
];

function EmploymentIndicators() {
  return (
    <Panel
      title="Three Key Indicators in the US Jobs Report"
      icon={<BarChart3 size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {employmentIndicators.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.code}
              className={`rounded-xl border p-3 sm:p-4 ${item.classes}`}
            >

              <div className="flex items-center gap-2.5">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/80 sm:h-12 sm:w-12">
                  <Icon size={22} />
                </div>

                <div className="min-w-0">

                  <div className="text-[12px] font-black leading-5 sm:text-[14px]">
                    {item.title}
                  </div>

                  <div className="mt-0.5 text-[10px] font-bold opacity-80 sm:text-[12px]">
                    {item.code}
                  </div>

                </div>

              </div>

              <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:!mt-3 sm:text-[13px] sm:leading-7">
                {item.description}
              </p>

            </div>
          );
        })}

      </div>

    </Panel>
  );
}

/* =========================================================
   ECONOMIC TRANSMISSION
========================================================= */

function EconomicTransmission() {
  return (
    <Panel
      title="How US Employment Data Influences Gold"
      icon={<ArrowLeftRight size={21} />}
    >

      <div className="grid grid-cols-1 items-stretch gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1.25fr_auto_1fr] lg:gap-2.5">

        <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-[#edf5ff] p-3 lg:flex-col lg:justify-center lg:p-4 lg:text-center">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
            <BriefcaseBusiness size={23} />
          </div>

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              US Jobs Report
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600">
              Actual versus expected results
            </div>

          </div>

        </div>

        <div className="flex justify-center text-slate-400 lg:items-center">
          <ArrowDown size={19} className="lg:hidden" />
          <ArrowRight size={21} className="hidden lg:block" />
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 lg:flex-col lg:justify-center lg:p-4 lg:text-center">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#102747]">
            <Landmark size={23} />
          </div>

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              Fed Expectations
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600">
              Repricing the interest rate outlook
            </div>

          </div>

        </div>

        <div className="flex justify-center text-slate-400 lg:items-center">
          <ArrowDown size={19} className="lg:hidden" />
          <ArrowRight size={21} className="hidden lg:block" />
        </div>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">

          <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3">

            <CircleDollarSign
              size={21}
              className="shrink-0 text-emerald-700"
            />

            <div className="min-w-0 text-[12px] font-black text-emerald-800 sm:text-[13px]">
              US Dollar
            </div>

          </div>

          <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-[#edf5ff] p-3">

            <BarChart3
              size={21}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0 text-[12px] font-black text-[#176ac8] sm:text-[13px]">
              Treasury Yields
            </div>

          </div>

        </div>

        <div className="flex justify-center text-slate-400 lg:items-center">
          <ArrowDown size={19} className="lg:hidden" />
          <ArrowRight size={21} className="hidden lg:block" />
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 lg:flex-col lg:justify-center lg:p-4 lg:text-center">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700">
            <Coins size={24} />
          </div>

          <div>

            <div className="text-[13px] font-black text-amber-900 sm:text-[15px]">
              Gold Prices
            </div>

            <div className="mt-1 text-[12px] font-black text-amber-700">
              XAU/USD
            </div>

          </div>

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   NFP MARKET SCENARIOS
========================================================= */

type Direction = "up" | "down" | "neutral";

const goldScenarios: {
  title: string;
  dollar: Direction;
  gold: Direction;
  description: string;
}[] = [
  {
    title: "NFP Above Forecast",
    dollar: "up",
    gold: "down",
    description:
      "Rate-cut expectations may decline, supporting the US dollar.",
  },
  {
    title: "NFP Below Forecast",
    dollar: "down",
    gold: "up",
    description:
      "Expectations of monetary easing may increase and yields may fall.",
  },
  {
    title: "Higher-Than-Expected Unemployment",
    dollar: "down",
    gold: "up",
    description:
      "Concerns about labour market weakness may increase.",
  },
  {
    title: "Stronger-Than-Expected Wage Growth",
    dollar: "up",
    gold: "down",
    description:
      "Inflation concerns may support expectations of higher interest rates.",
  },
  {
    title: "Mixed Employment Data",
    dollar: "neutral",
    gold: "neutral",
    description:
      "Markets may experience volatility and movements in both directions.",
  },
  {
    title: "Results In Line With Forecasts",
    dollar: "neutral",
    gold: "neutral",
    description:
      "The impact may be limited if there are no additional surprises.",
  },
];

function DirectionBadge({
  direction,
}: {
  direction: Direction;
}) {
  const config = {
    up: {
      label: "Bullish",
      icon: TrendingUp,
      style:
        "border-emerald-100 bg-emerald-50 text-emerald-700",
    },

    down: {
      label: "Bearish",
      icon: TrendingDown,
      style:
        "border-red-100 bg-red-50 text-red-700",
    },

    neutral: {
      label: "Mixed",
      icon: ArrowLeftRight,
      style:
        "border-amber-100 bg-amber-50 text-amber-700",
    },
  };

  const item = config[direction];

  const Icon = item.icon;

  return (
    <span
      className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md border px-1.5 py-1 text-[10px] font-black sm:gap-1.5 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-[12px] ${item.style}`}
    >

      <Icon size={13} className="shrink-0" />

      {item.label}

    </span>
  );
}

function GoldScenarioTable() {
  return (
    <Panel
      title="Potential NFP Impact on the US Dollar and Gold"
      icon={<ChartCandlestick size={21} />}
    >

      {/* Mobile */}

      <div className="space-y-2 md:hidden">

        {goldScenarios.map((row) => (
          <div
            key={row.title}
            className="rounded-lg border border-[#dce6ef] bg-white p-2.5"
          >

            <div className="mb-2 text-[12px] font-black text-[#102747]">
              {row.title}
            </div>

            <div className="grid grid-cols-2 gap-2">

              <div className="flex items-center justify-between gap-1 rounded-md bg-slate-50 px-2 py-1.5">

                <span className="text-[10px] font-bold text-slate-600">
                  USD
                </span>

                <DirectionBadge direction={row.dollar} />

              </div>

              <div className="flex items-center justify-between gap-1 rounded-md bg-slate-50 px-2 py-1.5">

                <span className="text-[10px] font-bold text-slate-600">
                  Gold
                </span>

                <DirectionBadge direction={row.gold} />

              </div>

            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-500">
              {row.description}
            </div>

          </div>
        ))}

      </div>

      {/* Tablet & Desktop */}

<div className="hidden overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:block">

  <table className="!m-0 w-full table-fixed border-collapse text-left">

    <thead>

      <tr className="bg-[#e8f0f8] text-[#102747]">

        <th className="w-[27%] p-3 text-[12px] font-black lg:text-[14px]">
          Employment Outcome
        </th>

        <th className="w-[15%] p-3 !text-center text-[12px] font-black lg:text-[14px]">
          US Dollar
        </th>

        <th className="w-[15%] p-3 !text-center text-[12px] font-black lg:text-[14px]">
          Gold
        </th>

        <th className="w-[43%] p-3 !text-center text-[12px] font-black lg:text-[14px]">
          Potential Explanation
        </th>

      </tr>

    </thead>

    <tbody>

      {goldScenarios.map((row, index) => (
        <tr
          key={row.title}
          className={`border-t border-[#e5edf5] ${
            index % 2 ? "bg-[#f8fafc]" : "bg-white"
          }`}
        >

          <td className="p-3 text-[12px] font-bold leading-6 text-[#102747] lg:text-[13px]">
            {row.title}
          </td>

          <td className="p-3 !text-center">
            <DirectionBadge direction={row.dollar} />
          </td>

          <td className="p-3 !text-center">
            <DirectionBadge direction={row.gold} />
          </td>

          <td className="px-4 py-3 !text-center text-[11px] leading-6 text-slate-600 lg:text-[13px]">
            {row.description}
          </td>

        </tr>
      ))}

    </tbody>

  </table>

</div>

      <div className="mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
        These illustrative scenarios assume other factors
        remain unchanged. They are not guaranteed market
        outcomes or trading signals.
      </div>

    </Panel>
  );
}

/* =========================================================
   EXPECTATIONS VS ACTUAL RESULTS
========================================================= */

function ExpectationsExample() {
  const examples = [
    {
      title: "Example One",
      expected: "+100K",
      actual: "+180K",
      difference: "+80K",
      result: "Positive Employment Surprise",
      style: "border-blue-100 bg-[#edf5ff]",
      resultStyle: "text-[#176ac8]",
    },
    {
      title: "Example Two",
      expected: "+250K",
      actual: "+180K",
      difference: "-70K",
      result: "Negative Employment Surprise",
      style: "border-amber-200 bg-amber-50",
      resultStyle: "text-amber-800",
    },
  ];

  return (
    <Panel
      title="The Same NFP Reading Can Produce Different Reactions"
      icon={<ArrowLeftRight size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

        {examples.map((example) => (
          <div
            key={example.title}
            className={`rounded-xl border p-3 sm:p-4 ${example.style}`}
          >

            <div className="mb-2 text-[13px] font-black text-[#102747]">
              {example.title}
            </div>

            <div className="grid grid-cols-3 gap-2">

              <div className="rounded-lg bg-white p-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Forecast
                </div>

                <div className="mt-1 text-[17px] font-black text-[#102747] sm:text-[23px]">
                  {example.expected}
                </div>

              </div>

              <div className="rounded-lg bg-white p-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Actual
                </div>

                <div className="mt-1 text-[17px] font-black text-[#102747] sm:text-[23px]">
                  {example.actual}
                </div>

              </div>

              <div className="rounded-lg bg-white p-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Surprise
                </div>

                <div className={`mt-1 text-[17px] font-black sm:text-[23px] ${example.resultStyle}`}>
                  {example.difference}
                </div>

              </div>

            </div>

            <div className={`mt-2.5 text-center text-[12px] font-black sm:text-[14px] ${example.resultStyle}`}>
              {example.result}
            </div>

          </div>
        ))}

      </div>

      <div className="mt-2.5 text-[11px] leading-5 text-slate-500">
        Hypothetical examples for illustration. K represents
        one thousand jobs.
      </div>

    </Panel>
  );
}

/* =========================================================
   HISTORICAL CASE STUDY
   DECEMBER 4, 2026
========================================================= */

const CASE_STUDY = {
  date: "December 4, 2026",

  referenceMonth: "November 2026",

  expectedNfp: 90000,

  actualNfp: -6000,

  previousOctober: 165000,

  revisedOctober: 144000,

  previousSeptember: 60000,

  revisedSeptember: 3000,

  unemployment: 4.0,

  earningsMonthly: 0.2,

  earningsAnnual: 3.0,

  goldPrice: 3766.92,

  goldSessionChange: 1.4,

  goldObservationTime: "14:15",
};

const surprise =
  CASE_STUDY.actualNfp -
  CASE_STUDY.expectedNfp;

const totalRevisions =
  CASE_STUDY.revisedSeptember -
  CASE_STUDY.previousSeptember +
  CASE_STUDY.revisedOctober -
  CASE_STUDY.previousOctober;

function GoldCaseStudy() {
  return (
    <Panel
      title="NFP and Gold Case Study – December 4, 2026"
      icon={<BarChart3 size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

        <MetricCard
          label="NFP Forecast"
          value="+90K"
          description="Reuters economist poll"
        />

        <MetricCard
          label="Actual NFP"
          value="-6K"
          description="Initial reported figure"
          tone="red"
        />

        <MetricCard
          label="Employment Surprise"
          value={`${surprise / 1000}K`}
          description="Actual minus forecast"
          tone="red"
        />

        <MetricCard
          label="Spot Gold Price"
          value={`$${CASE_STUDY.goldPrice.toLocaleString("en-US")}`}
          description="At 14:15 New York time"
          tone="gold"
        />

      </div>

      <div className="mt-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-5">

        <div className="mb-3 flex items-center justify-between gap-2">

          <div>

            <h4 className="!m-0 text-[13px] font-black text-[#102747] sm:text-[16px]">
              Actual NFP Versus Market Expectations
            </h4>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
              Employment change in thousands
            </div>

          </div>

          <span className="shrink-0 rounded-lg bg-red-50 px-2 py-1 text-[14px] font-black text-red-700 sm:text-[18px]">
            -96K
          </span>

        </div>

        <div className="space-y-4">

          <div>

            <div className="mb-1.5 flex justify-between gap-2 text-[11px] sm:text-[13px]">

              <span className="font-bold text-slate-600">
                Market Forecast
              </span>

              <span className="font-black text-[#176ac8]">
                +90,000
              </span>

            </div>

            <div
              dir="ltr"
              className="relative h-4 overflow-hidden rounded-md bg-slate-100 sm:h-6"
            >

              <div className="absolute bottom-0 left-[12%] top-0 w-[79.2%] rounded-r-md bg-[#176ac8]" />

              <div className="absolute bottom-0 left-[12%] top-0 w-px bg-slate-500" />

            </div>

          </div>

          <div>

            <div className="mb-1.5 flex justify-between gap-2 text-[11px] sm:text-[13px]">

              <span className="font-bold text-slate-600">
                Actual Result
              </span>

              <span className="font-black text-red-700">
                -6,000
              </span>

            </div>

            <div
              dir="ltr"
              className="relative h-4 overflow-hidden rounded-md bg-slate-100 sm:h-6"
            >

              <div className="absolute bottom-0 left-[6.72%] top-0 w-[5.28%] rounded-l-md bg-red-500" />

              <div className="absolute bottom-0 left-[12%] top-0 w-px bg-slate-500" />

            </div>

          </div>

        </div>

        <div
          dir="ltr"
          className="relative mt-1.5 h-5 text-[10px] text-slate-400"
        >

          <span className="absolute left-[12%] -translate-x-1/2">
            0
          </span>

          <span className="absolute right-0">
            +100K
          </span>

        </div>

      </div>

      <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-5">

        <div className="flex items-center justify-between gap-3">

          <div className="flex min-w-0 items-center gap-2.5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700 sm:h-12 sm:w-12">
              <Coins size={24} />
            </div>

            <div className="min-w-0">

              <div className="text-[13px] font-black text-amber-900 sm:text-[16px]">
                Gold&apos;s Session Reaction
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
                Spot gold at the reported observation time
              </div>

            </div>

          </div>

          <div className="shrink-0 text-[28px] font-black text-emerald-700 sm:text-[38px]">
            +{CASE_STUDY.goldSessionChange.toFixed(1)}%
          </div>

        </div>

        <p className="!mb-0 !mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">

          According to Reuters, spot gold recovered from
          an earlier session decline of more than 2%,
          reaching $3,766.92 per ounce and trading 1.4%
          higher at 14:15 New York time.

        </p>

      </div>

      <div className="mt-3 text-[10px] leading-6 text-slate-500 sm:text-[12px]">

        Sources:{" "}

        <SourceLink href={RESEARCH.employment.url}>
          US Bureau of Labor Statistics
        </SourceLink>

        {" and "}

        <SourceLink href={RESEARCH.goldReaction.url}>
          Reuters
        </SourceLink>

        . Gold performance refers to the reported
        session change, not a return calculated from
        the exact NFP release time.

      </div>

    </Panel>
  );
}

/* =========================================================
   LATEST EMPLOYMENT REPORT
========================================================= */

function LatestEmploymentReport() {
  return (
    <Panel
      title="November 2026 US Employment Report"
      icon={<BriefcaseBusiness size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

        <MetricCard
          label="Nonfarm Payrolls"
          value="-6,000"
          description="Monthly employment change"
          tone="red"
        />

        <MetricCard
          label="Unemployment Rate"
          value={`${CASE_STUDY.unemployment.toFixed(1)}%`}
          description="November 2026"
        />

        <MetricCard
          label="Monthly Wage Growth"
          value={`+${CASE_STUDY.earningsMonthly.toFixed(1)}%`}
          description="Average hourly earnings"
          tone="green"
        />

        <MetricCard
          label="Annual Wage Growth"
          value={`+${CASE_STUDY.earningsAnnual.toFixed(1)}%`}
          description="Year-over-year change"
          tone="gold"
        />

      </div>

    </Panel>
  );
}

const revisions = [
  {
    month: "September 2026",
    previous: "+60,000",
    revised: "+3,000",
    change: "-57,000",
  },
  {
    month: "October 2026",
    previous: "+165,000",
    revised: "+144,000",
    change: "-21,000",
  },
];

function EmploymentRevisions() {
  return (
    <Panel
      title="Revisions to Previous NFP Readings"
      icon={<BarChart3 size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

        {revisions.map((item) => (
          <div
            key={item.month}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            <div className="mb-2.5 flex items-center justify-between gap-2">

              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {item.month}
              </div>

              <CalendarDays size={19} className="text-[#176ac8]" />

            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">

              <div className="rounded-lg bg-slate-50 p-1.5 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Previous
                </div>

                <div className="mt-1 text-[13px] font-black text-[#102747] sm:text-[19px]">
                  {item.previous}
                </div>

              </div>

              <div className="rounded-lg bg-blue-50 p-1.5 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Revised
                </div>

                <div className="mt-1 text-[13px] font-black text-[#176ac8] sm:text-[19px]">
                  {item.revised}
                </div>

              </div>

              <div className="rounded-lg bg-red-50 p-1.5 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  Change
                </div>

                <div className="mt-1 text-[13px] font-black text-red-700 sm:text-[19px]">
                  {item.change}
                </div>

              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 p-3 sm:mt-3 sm:p-4">

        <div>

          <div className="text-[12px] font-black text-red-800 sm:text-[14px]">
            Combined Downward Revisions
          </div>

          <div className="mt-1 text-[10px] text-slate-600 sm:text-[12px]">
            September and October 2026
          </div>

        </div>

        <div className="shrink-0 text-[23px] font-black text-red-700 sm:text-[32px]">
          {totalRevisions.toLocaleString("en-US")}
        </div>

      </div>

      <div className="mt-2.5 text-[11px] text-slate-500">

        Source:{" "}

        <SourceLink href={RESEARCH.employment.url}>
          BLS Employment Situation, December 4, 2026
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   NFP RELEASE DATES 2027
========================================================= */

const releaseDates = [
  {
    month: "January",
    day: "08",
    period: "Dec 2026",
  },
  {
    month: "February",
    day: "05",
    period: "Jan 2027",
  },
  {
    month: "March",
    day: "05",
    period: "Feb 2027",
  },
  {
    month: "April",
    day: "02",
    period: "Mar 2027",
  },
  {
    month: "May",
    day: "07",
    period: "Apr 2027",
  },
  {
    month: "June",
    day: "04",
    period: "May 2027",
  },
  {
    month: "July",
    day: "02",
    period: "Jun 2027",
  },
  {
    month: "August",
    day: "06",
    period: "Jul 2027",
  },
  {
    month: "September",
    day: "03",
    period: "Aug 2027",
  },
  {
    month: "October",
    day: "08",
    period: "Sep 2027",
  },
  {
    month: "November",
    day: "05",
    period: "Oct 2027",
  },
  {
    month: "December",
    day: "03",
    period: "Nov 2027",
  },
];

function ReleaseCalendar() {
  return (
    <Panel
      title="2027 Nonfarm Payrolls Release Calendar"
      icon={<CalendarDays size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 sm:gap-3">

        {releaseDates.map((item) => (
          <div
            key={item.month}
            className="flex min-w-0 items-center gap-2 rounded-lg border border-[#dce6ef] bg-white p-2 sm:gap-3 sm:rounded-xl sm:p-3"
          >

            <div className="flex h-[48px] w-[40px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-lg border border-blue-100 bg-[#edf5ff] sm:h-[60px] sm:w-[49px]">

              <div className="text-[9px] font-bold text-[#176ac8] sm:text-[10px]">
                FRI
              </div>

              <div className="text-[23px] font-black leading-tight text-[#102747] sm:text-[28px]">
                {item.day}
              </div>

            </div>

            <div className="min-w-0">

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                {item.month} 2027
              </div>

              <div className="mt-0.5 text-[9px] leading-5 text-slate-500 sm:text-[11px]">
                {item.period} data
              </div>

              <div className="text-[10px] font-bold text-[#176ac8] sm:text-[12px]">
                08:30 ET
              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-[11px] leading-6 text-slate-600 sm:p-3 sm:text-[12px]">

        <Info size={17} className="mt-0.5 shrink-0 text-[#176ac8]" />

        <div>

          Dates follow the official schedule available
          on December 19, 2026, and may change because
          of schedule revisions or exceptional circumstances.{" "}

          <SourceLink href={RESEARCH.calendar.url}>
            Official BLS calendar
          </SourceLink>

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL RELEASE TIMES
   12 TARGET MARKETS
========================================================= */

const internationalTimeZones = [
  {
    name: "United Kingdom",
    city: "London",
    flag: "gb",
    january: "13:30",
    july: "13:30",
  },
  {
    name: "Australia",
    city: "Sydney",
    flag: "au",
    january: "00:30 +1",
    july: "22:30",
  },
  {
    name: "Indonesia",
    city: "Jakarta",
    flag: "id",
    january: "20:30",
    july: "19:30",
  },
  {
    name: "Malaysia",
    city: "Kuala Lumpur",
    flag: "my",
    january: "21:30",
    july: "20:30",
  },
  {
    name: "Thailand",
    city: "Bangkok",
    flag: "th",
    january: "20:30",
    july: "19:30",
  },
  {
    name: "Vietnam",
    city: "Ho Chi Minh City",
    flag: "vn",
    january: "20:30",
    july: "19:30",
  },
  {
    name: "Philippines",
    city: "Manila",
    flag: "ph",
    january: "21:30",
    july: "20:30",
  },
  {
    name: "Singapore",
    city: "Singapore",
    flag: "sg",
    january: "21:30",
    july: "20:30",
  },
  {
    name: "South Africa",
    city: "Johannesburg",
    flag: "za",
    january: "15:30",
    july: "14:30",
  },
  {
    name: "Kenya",
    city: "Nairobi",
    flag: "ke",
    january: "16:30",
    july: "15:30",
  },
  {
    name: "Nigeria",
    city: "Lagos",
    flag: "ng",
    january: "14:30",
    july: "13:30",
  },
  {
    name: "Ghana",
    city: "Accra",
    flag: "gh",
    january: "13:30",
    july: "12:30",
  },
];

function CountryFlag({
  country,
  name,
}: {
  country: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/w80/${country}.png`}
      alt={`${name} flag`}
      loading="lazy"
      width={36}
      height={25}
      className="!m-0 !h-[21px] !w-[30px] shrink-0 rounded-[3px] border border-slate-200 object-cover sm:!h-[25px] sm:!w-[36px]"
    />
  );
}

function InternationalTimeZones() {
  return (
    <Panel
      title="NFP Release Times Around the World"
      icon={<Clock3 size={21} />}
    >

      <div className="mb-3 grid grid-cols-2 gap-2 sm:gap-3">

        <div className="flex items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4">

          <CountryFlag country="us" name="United States" />

          <div className="min-w-0">

            <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
              New York
            </div>

            <div className="text-[18px] font-black text-[#102747] sm:text-[24px]">
              08:30 ET
            </div>

          </div>

        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4">

          <Clock3
            size={25}
            className="shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0">

            <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
              Coordinated Universal Time
            </div>

            <div className="text-[15px] font-black text-[#102747] sm:text-[22px]">
              13:30 / 12:30
            </div>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 sm:gap-3">

        {internationalTimeZones.map((item) => (
          <div
            key={item.flag}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="mb-2 flex items-center gap-2 sm:mb-3">

              <CountryFlag
                country={item.flag}
                name={item.name}
              />

              <div className="min-w-0">

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {item.name}
                </div>

                <div className="hidden text-[10px] leading-5 text-slate-500 sm:block">
                  {item.city}
                </div>

              </div>

            </div>

            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">

              <div className="rounded-md bg-[#edf5ff] p-1.5 text-center sm:p-2">

                <div className="text-[9px] text-slate-600 sm:text-[10px]">
                  Jan 8
                </div>

                <div className="mt-1 text-[13px] font-black tracking-tight text-[#176ac8] sm:text-[17px]">
                  {item.january}
                </div>

              </div>

              <div className="rounded-md bg-amber-50 p-1.5 text-center sm:p-2">

                <div className="text-[9px] text-slate-600 sm:text-[10px]">
                  Jul 2
                </div>

                <div className="mt-1 text-[13px] font-black tracking-tight text-amber-700 sm:text-[17px]">
                  {item.july}
                </div>

              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

        Local release times are calculated for January 8
        and July 2, 2027, as representative winter and
        summer schedules in New York.

        The United Kingdom and Australia change their
        clocks on different dates from the United States,
        so release times may differ during transition
        periods. The +1 indicator means the following
        local calendar day. Indonesia and Australia
        have multiple time zones; the examples use
        Jakarta and Sydney respectively.

      </div>

    </Panel>
  );
}

/* =========================================================
   ECONOMIC CALENDAR CTA
========================================================= */

function EconomicCalendarCTA() {
  return (
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#24486f] bg-gradient-to-r from-[#102747] to-[#20486f] p-3.5 sm:!my-7 sm:p-6">

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-5">

        <div className="flex min-w-0 items-center gap-3 sm:gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#dfb65a] sm:h-16 sm:w-16">
            <CalendarDays size={29} />
          </div>

          <div className="min-w-0">

            <h3 className="!m-0 text-[15px] font-black leading-6 !text-white sm:text-[21px]">
              Track NFP With Our Economic Calendar
            </h3>

            <p className="!mb-0 !mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
              Release schedules, forecasts, actual results
              and major economic events affecting gold.
            </p>

          </div>

        </div>

        <Link
          href={LINKS.economicCalendar}
          className="flex min-h-[43px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#dfb65a] px-5 py-2 text-[12px] font-black !text-[#102747] !no-underline hover:bg-amber-300 sm:text-[13px]"
        >

          Economic Calendar

          <ArrowRight size={16} />

        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   TRADING RISKS
========================================================= */

const newsRisks = [
  {
    title: "Wider Spreads",
    icon: ArrowLeftRight,
    description:
      "Bid-ask spreads may widen as volatility increases or available liquidity declines.",
  },
  {
    title: "Price Slippage",
    icon: Activity,
    description:
      "The execution price may differ from the requested price, positively or negatively.",
  },
  {
    title: "Price Reversals",
    icon: TrendingDown,
    description:
      "Gold may reverse its initial direction as markets digest additional employment data.",
  },
  {
    title: "Leverage Risk",
    icon: AlertTriangle,
    description:
      "Rapid price movements can cause significant losses and forced position closures.",
  },
];

function NewsRiskCards() {
  return (
    <Panel
      title="Key Risks During NFP Announcements"
      icon={<AlertTriangle size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 sm:gap-3">

        {newsRisks.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-amber-200 bg-amber-50 p-2.5 sm:p-4"
            >

              <div className="flex items-center gap-2">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700 sm:h-10 sm:w-10">
                  <Icon size={19} />
                </div>

                <div className="text-[12px] font-black leading-5 text-amber-900 sm:text-[14px]">
                  {item.title}
                </div>

              </div>

              <p className="!mb-0 !mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {item.description}
              </p>

            </div>
          );
        })}

      </div>

    </Panel>
  );
}

/* =========================================================
   BROKER COMMERCIAL PLACEMENTS
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "equiti",
  "multibank",
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

const brokerDescriptions: Record<string, string> = {
  exness:
    "Explore trading accounts, gold contract specifications, spreads and order execution policies.",

  equiti:
    "Review gold and forex trading accounts, costs, margin requirements and execution conditions.",

  multibank:
    "Compare available account types, precious metal contracts, trading costs and commissions.",
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  try {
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
        "NFP gold EN article brokers:",
        error.message
      );

      return [];
    }

    const brokers =
      (data ?? []) as ArticleBroker[];

    return BROKER_SLUGS
      .map((slug) =>
        brokers.find((broker) => broker.slug === slug)
      )
      .filter(
        (broker): broker is ArticleBroker =>
          broker !== undefined
      );
  } catch (error) {
    console.error(
      "NFP gold EN broker request failed:",
      error
    );

    return [];
  }
}

function getSafeAccountUrl(url: string | null) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}

function GoldBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-r from-[#102747] to-[#284666] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <Coins
            size={25}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">
            Gold and Forex Trading Brokers
          </h3>

        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
          Compare gold trading accounts, contract
          specifications, spreads and execution conditions.
        </p>

      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">

        {brokers.map((broker) => {
          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeAccountUrl(
              broker.real_account_url
            );

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-2.5 shadow-sm sm:p-4"
            >

              <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex h-[70px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[110px] sm:w-full sm:flex-none lg:h-[125px]"
                >

                  {broker.logo ? (
  <img
    src={broker.logo}
    alt={`${name} broker logo`}
    loading="lazy"
    className="!m-0 !block !h-[70px] !w-[155px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
    style={{
      transform:
        broker.slug === "exness"
          ? "scale(0.95)"
          : "scale(1.4)",
    }}
  />
) : (
  <span className="text-center text-[19px] font-black text-[#102747]">
    {name}
  </span>
)}

                </Link>

                <div className="flex h-[49px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[55px] sm:w-full">

                  <span className="text-[17px] text-amber-500">
                    ★
                  </span>

                  <span className="text-[19px] font-black text-[#176ac8] sm:text-[24px]">

                    {broker.rating !== null
                      ? Number(broker.rating).toFixed(2)
                      : "—"}

                  </span>

                  <span className="text-[10px] text-slate-500">
                    / 5
                  </span>

                </div>

              </div>

              <div className="mt-3 hidden text-center text-[16px] font-black text-[#102747] sm:block">
                {name}
              </div>

              <p className="!my-3 hidden flex-1 text-center text-[11px] leading-6 text-slate-600 sm:block sm:text-[12px]">
                {brokerDescriptions[broker.slug]}
              </p>

              <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-auto sm:grid-cols-1">

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
                  >
                    Open Account
                  </a>
                )}

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 ${
                    !accountUrl
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
                >
                  Broker Review
                </Link>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">

        Featured companies are drawn from the Broker
        Alarab directory and do not represent a ranking
        of the best brokers.

        Broker Alarab may receive compensation through
        affiliate links. Trading conditions, regulatory
        protections and service availability vary by
        jurisdiction and legal entity.

        CFDs involve a high risk of financial loss.

      </div>

    </aside>
  );
}

/* =========================================================
   RELATED RESEARCH
========================================================= */

const relatedArticles = [
  {
    title: "How US Inflation Affects Gold",
    description:
      "Understand inflation, interest rates and gold prices.",
    href: LINKS.inflationGold,
    icon: TrendingUp,
  },
  {
    title: "How US Treasury Yields Affect Gold",
    description:
      "Real yields and the opportunity cost of holding gold.",
    href: LINKS.treasuryGold,
    icon: BarChart3,
  },
  {
    title: "How Fed Decisions Affect Gold",
    description:
      "Gold market reactions to monetary policy decisions.",
    href: LINKS.fedGold,
    icon: Landmark,
  },
  {
    title: "Best Time to Trade Gold",
    description:
      "Gold market activity, liquidity and trading sessions.",
    href: LINKS.bestGoldTime,
    icon: Clock3,
  },
];

function RelatedResearch() {
  return (
    <Panel
      title="Further Gold Market Research"
      icon={<BookOpen size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

        {relatedArticles.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
            >

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#176ac8] sm:h-12 sm:w-12">

                <Icon size={22} />

              </span>

              <div className="min-w-0 flex-1">

                <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>

                <div className="hidden text-[11px] leading-5 text-slate-500 sm:block">
                  {item.description}
                </div>

              </div>

              <ArrowRight
                size={17}
                className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
              />

            </Link>
          );
        })}

      </div>

    </Panel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "How does the NFP report affect gold prices?",

    answer:
      "Nonfarm payrolls affect gold mainly through changes in Federal Reserve interest rate expectations, the US dollar and Treasury yields. Weaker-than-expected employment data may support gold if it increases expectations of monetary easing, while stronger data may put pressure on gold. These relationships are not guaranteed.",
  },

  {
    question:
      "Does gold rise when US unemployment increases?",

    answer:
      "Gold may rise when unemployment exceeds market expectations and increases the likelihood of monetary easing or lowers US Treasury yields. However, the outcome also depends on wage growth, employment figures, inflation expectations and broader market conditions.",
  },

  {
    question:
      "When is the US nonfarm payrolls report released?",

    answer:
      "The Employment Situation report is generally released near the beginning of each month, often on a Friday, at 8:30 a.m. New York time. Publication dates can change because of holidays, schedule revisions or exceptional circumstances.",
  },

  {
    question:
      "What time is NFP released in GMT?",

    answer:
      "NFP is normally released at 13:30 GMT when New York observes Eastern Standard Time and at 12:30 GMT during Eastern Daylight Time. In the United Kingdom, local release times can differ during weeks when US and UK daylight saving schedules do not align.",
  },

  {
    question:
      "What time is NFP released in Malaysia and Singapore?",

    answer:
      "NFP is generally released at 9:30 p.m. in Malaysia and Singapore during US standard time, and at 8:30 p.m. during US daylight saving time. Both countries use UTC+8 throughout the year.",
  },

  {
    question:
      "Why does gold sometimes fall after weak NFP data?",

    answer:
      "Weak employment figures may already be reflected in market prices, wage growth may exceed expectations, or Treasury yields may increase for unrelated reasons. Market positioning, liquidity and demand for the US dollar can also influence gold's reaction.",
  },

  {
    question:
      "What is the difference between NFP and ADP employment data?",

    answer:
      "NFP is part of the official US Employment Situation report and includes private and government nonfarm payroll employment. The ADP employment report is a separate estimate covering private-sector employment. The reports use different data sources and methodologies and do not necessarily produce matching results.",
  },

  {
    question:
      "How long does NFP affect gold prices?",

    answer:
      "There is no fixed duration. Gold may experience substantial volatility during the first few minutes, followed by additional movements as markets reassess the data. If a report materially changes monetary policy expectations, its influence can extend into subsequent trading sessions.",
  },

  {
    question:
      "Can gold prices be predicted before the NFP release?",

    answer:
      "Market expectations and previous economic data can support the development of potential scenarios, but neither the actual employment figures nor the direction of gold can be predicted with certainty. Gold may react differently from conventional economic expectations.",
  },
];

/* =========================================================
   RESEARCH SOURCES
========================================================= */

function ResearchSources() {
  return (
    <Panel
      title="Sources and Research Methodology"
      icon={<BookOpen size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300"
          >

            <span className="min-w-0 text-[10px] font-bold leading-5 text-[#102747] sm:text-[12px]">
              {source.title}
            </span>

            <ExternalLink
              size={14}
              className="shrink-0 text-[#176ac8]"
            />

          </a>
        ))}

      </div>

      <p className="!mb-0 !mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

        Employment figures are taken from the original
        BLS publication. Market expectations and the
        reported spot gold observation are based on
        Reuters coverage dated December 4, 2026.

        Employment surprises and combined revisions
        are calculated by Broker Alarab.

        The historical example represents a single
        documented market event rather than a statistical
        study of all NFP releases.

      </p>

    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function USJobsReportImpactOnGoldENPage() {
  const brokers = await getArticleBrokers();

  return (
    <ArticleLayout

      language="en"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="Economic Analysis"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }

      heroImageCaption="The impact of US employment data on gold prices, the US dollar and Federal Reserve monetary policy expectations – Broker Alarab"

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={
        <>
          <Paragraph>

            The US Nonfarm Payrolls report, commonly
            known as{" "}

            <Strong>NFP</Strong>

            , is one of the most closely watched economic
            releases among gold, forex and financial
            market participants.

            Changes in US employment influence expectations
            for future interest rates, the US dollar
            and Treasury yields, all of which can
            affect the price of gold.

          </Paragraph>

          <Paragraph>

            Although weaker-than-expected employment
            data may support gold and stronger data
            may place downward pressure on the metal,
            the relationship between NFP and XAU/USD
            is considerably more complex.

            Gold can rise after strong employment
            figures or decline after disappointing results.

          </Paragraph>

          <Paragraph>

            In this Broker Alarab research article,
            we examine how US employment data affects
            gold prices, why unemployment and wage
            growth matter, a documented historical market
            reaction and the scheduled NFP release dates
            and international release times for 2027.

          </Paragraph>

        </>
      }

    >

      {/* ===================================================
          01. WHAT IS NFP?
      ==================================================== */}

      <ArticleSection
        id="what-is-nfp"
        eyebrow="Understanding Economic Data"
        title="What Is the US Nonfarm Payrolls Report?"
      >

        <Paragraph>

          Nonfarm Payrolls, or NFP, measures the monthly
          change in the number of jobs on nonfarm
          payrolls in the United States.

          The figures are published as part of the
          Employment Situation report by the US
          Bureau of Labor Statistics (BLS).

        </Paragraph>

        <Paragraph>

          The data covers employment across major
          industries, including manufacturing, trade,
          healthcare, professional services and government.

          It excludes specific categories such as
          agricultural workers, private household
          employees and the self-employed.

        </Paragraph>

        <QuickSummary />

        <Paragraph>

          NFP does not directly measure the number of
          individual people who found new employment
          during a month.

          Instead, it measures the net change in
          payroll jobs within the scope of the survey.

          A negative reading indicates that the
          number of jobs lost exceeded the number
          of jobs added.

        </Paragraph>

        <Note title="Why Is NFP a High-Impact Economic Event?">

          Labour market conditions are central to the
          Federal Reserve&apos;s monetary policy objectives.

          Unexpected employment figures can therefore
          trigger rapid changes in financial market
          expectations for interest rates and economic growth.

        </Note>

      </ArticleSection>

      {/* ===================================================
          02. MAIN EMPLOYMENT INDICATORS
      ==================================================== */}

      <ArticleSection
        id="employment-indicators"
        eyebrow="Employment Report Components"
        title="Key Indicators in the US Jobs Report"
      >

        <Paragraph>

          Financial market headlines often focus on
          the main nonfarm payrolls figure.

          However, the US Employment Situation report
          contains several indicators that can influence
          the market&apos;s overall assessment of the economy.

          The combination of these figures is particularly
          relevant to gold and the US dollar.

        </Paragraph>

        <EmploymentIndicators />

        <SubHeading>
          Nonfarm Payroll Employment
        </SubHeading>

        <Paragraph>

          Payroll growth provides insight into the pace
          of job creation and economic activity.

          For financial markets, the most important
          consideration is often the difference between
          the actual figure and the forecast that had
          already been reflected in asset prices.

        </Paragraph>

        <SubHeading>
          US Unemployment Rate
        </SubHeading>

        <Paragraph>

          The unemployment rate measures unemployed
          people as a percentage of the civilian labour force.

          A falling unemployment rate may reflect stronger
          employment conditions, but it can also result
          from changes in labour force participation.

          Participation data therefore provides additional
          context when interpreting unemployment figures.

        </Paragraph>

        <SubHeading>
          Average Hourly Earnings
        </SubHeading>

        <Paragraph>

          Wage growth provides information about
          household purchasing power and potential
          inflation pressures.

          Persistent wage growth above expectations may
          increase concerns about inflation, particularly
          when it is not accompanied by corresponding
          improvements in productivity.

        </Paragraph>

        <SubHeading>
          Revisions to Previous Employment Data
        </SubHeading>

        <Paragraph>

          Employment estimates are subject to revision
          as additional survey responses become available
          and seasonal adjustment factors are updated.

          Significant downward revisions can weaken
          the interpretation of an otherwise positive
          headline NFP result.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          03. WHY NFP AFFECTS GOLD
      ==================================================== */}

      <ArticleSection
        id="why-nfp-affects-gold"
        eyebrow="Fundamental Analysis"
        title="Why Does the NFP Report Affect Gold Prices?"
      >

        <Paragraph>

          The effect of US employment data on gold
          is largely indirect.

          Rather than responding exclusively to the number
          of jobs created, gold reacts to the implications
          of the report for economic growth, monetary
          policy and financial conditions.

        </Paragraph>

        <EconomicTransmission />

        <SubHeading>
          Federal Reserve Interest Rate Expectations
        </SubHeading>

        <Paragraph>

          Stronger-than-expected employment may reduce
          expectations of interest rate cuts, particularly
          when inflation remains elevated.

          Conversely, a significant deterioration in
          labour market conditions may increase
          expectations of monetary easing if inflation
          conditions allow.

        </Paragraph>

        <Paragraph>

          The broader relationship is examined in our
          research on{" "}

          <InternalLink href={LINKS.fedGold}>
            how Federal Reserve rate decisions affect gold
          </InternalLink>

          {" "}and our dedicated{" "}

          <InternalLink href={LINKS.fedRates}>
            US interest rate page
          </InternalLink>

          .

        </Paragraph>

        <SubHeading>
          The US Dollar
        </SubHeading>

        <Paragraph>

          Gold is primarily quoted in US dollars
          in international financial markets.

          A stronger dollar can increase the cost
          of purchasing gold for holders of other
          currencies, while a weaker dollar may
          support demand for the precious metal.

          Nevertheless, gold and the US dollar can
          appreciate simultaneously during periods of
          financial or geopolitical stress.

        </Paragraph>

        <SubHeading>
          US Treasury Yields and Real Interest Rates
        </SubHeading>

        <Paragraph>

          Physical gold does not generate periodic
          interest income.

          Rising real Treasury yields may therefore
          increase the opportunity cost of holding gold,
          while declining real yields can improve its
          relative attractiveness when other factors
          remain unchanged.

        </Paragraph>

        <Paragraph>

          Our dedicated analysis of{" "}

          <InternalLink href={LINKS.treasuryGold}>
            how US Treasury yields affect gold prices
          </InternalLink>

          {" "}explains the distinction between nominal
          and real yields and their importance in
          fundamental gold market analysis.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          04. GOLD REACTION SCENARIOS
      ==================================================== */}

      <ArticleSection
        id="gold-reaction-scenarios"
        eyebrow="Market Reaction Scenarios"
        title="How Different NFP Results Can Affect Gold Prices"
      >

        <Paragraph>

          Financial markets respond to economic surprises
          relative to expectations.

          Consequently, a positive employment figure
          may weaken the US dollar if it falls below
          the market forecast.

          Similarly, an employment contraction that is
          smaller than expected may produce a less
          negative market reaction.

        </Paragraph>

        <GoldScenarioTable />

        <SubHeading>
          Why Market Expectations Matter More Than the Headline Alone
        </SubHeading>

        <Paragraph>

          Suppose the US economy adds 180,000 jobs
          during a particular month.

          This would represent a substantial positive
          surprise if the consensus forecast was
          100,000 jobs, but a negative surprise if
          economists were expecting 250,000 jobs.

        </Paragraph>

        <ExpectationsExample />

        <Paragraph>

          Although the actual employment reading
          is identical in both examples, the information
          received by financial markets is different.

          This helps explain why two seemingly similar
          NFP releases can generate very different
          reactions in XAU/USD.

        </Paragraph>

        <Note title="Employment Surprises Are Only Part of the Picture">

          A positive payroll surprise may coincide
          with disappointing wage growth, rising
          unemployment or negative revisions.

          Gold&apos;s reaction may therefore differ from
          the direction suggested by the headline
          employment figure.

        </Note>

      </ArticleSection>

      {/* ===================================================
          05. UNEXPECTED MARKET REACTIONS
      ==================================================== */}

      <ArticleSection
        id="unexpected-gold-reactions"
        eyebrow="Understanding Market Behaviour"
        title="Why Can Gold Rise After Strong NFP Data?"
      >

        <Paragraph>

          A common misconception is that strong US
          employment figures always cause gold to fall,
          while weak figures always cause it to rise.

          In practice, expectations, market positioning
          and the other components of the employment
          report can significantly influence the outcome.

        </Paragraph>

        <div className="!my-5 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

          {[
            {
              title: "Expectations Already Priced In",
              description:
                "Markets may have anticipated strong employment figures before the official release.",
              icon: Clock3,
            },
            {
              title: "Weaker Wage Growth",
              description:
                "Disappointing earnings data may reduce inflation concerns despite strong payroll growth.",
              icon: Wallet,
            },
            {
              title: "Negative Employment Revisions",
              description:
                "Downward revisions to previous readings may weaken the overall employment outlook.",
              icon: BarChart3,
            },
            {
              title: "Safe-Haven Demand",
              description:
                "Geopolitical and financial risks may support gold even when the dollar or yields rise.",
              icon: ShieldCheck,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f7faff] p-3 sm:p-4"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#176ac8] sm:h-12 sm:w-12">
                  <Icon size={23} />
                </div>

                <div className="min-w-0">

                  <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                    {item.description}
                  </div>

                </div>

              </div>
            );
          })}

        </div>

        <SubHeading>
          Strong Employment Does Not Always Mean Higher Inflation
        </SubHeading>

        <Paragraph>

          Employment growth does not necessarily cause
          inflation to accelerate.

          An economy can experience stronger employment
          alongside improvements in productivity and
          an expanding labour supply.

          Employment data therefore needs to be
          interpreted alongside wage growth, inflation
          and broader indicators of economic activity.

        </Paragraph>

        <Paragraph>

          For additional context, see our article on{" "}

          <InternalLink href={LINKS.inflationGold}>
            how US inflation and CPI data affect gold prices
          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. HISTORICAL CASE STUDY
      ==================================================== */}

      <ArticleSection
        id="nfp-historical-case"
        eyebrow="Historical Market Case Study"
        title="How Gold Reacted to the December 2026 NFP Release"
      >

        <Paragraph>

          The US employment report released on Friday,
          December 4, 2026, provides a documented
          example of how a substantial employment
          surprise can influence gold market expectations.

          Economists surveyed by Reuters expected
          November employment to increase by 90,000 jobs.

          Instead, the official report showed a
          decline of 6,000 jobs.

        </Paragraph>

        <GoldCaseStudy />

        <SubHeading>
          Broker Alarab Research Assessment
        </SubHeading>

        <Paragraph>

          The employment surprise amounted to
          96,000 fewer jobs than the market forecast.

          In addition, September and October payroll
          estimates were revised downward by a combined
          78,000 jobs, presenting a weaker labour market
          picture than some earlier estimates suggested.

        </Paragraph>

        <Paragraph>

          According to contemporaneous market reporting,
          the disappointing employment data helped
          reduce concerns about interest rates remaining
          elevated for longer.

          Gold recovered from substantial earlier session
          losses as markets reassessed the economic outlook.

        </Paragraph>

        <Paragraph>

          The episode illustrates the importance of
          unexpected economic information in financial
          market pricing.

          It does not establish that gold will react
          in the same way to every weak NFP report.

        </Paragraph>

        <Note title="Case Study Limitations">

          The displayed gold percentage represents the
          session change at the reported observation
          time, rather than a return measured during
          the first five minutes or first hour after
          the announcement.

          The case study does not independently isolate
          the impact of NFP from other market factors.

        </Note>

      </ArticleSection>

      {/* ===================================================
          07. LATEST EMPLOYMENT REPORT
      ==================================================== */}

      <ArticleSection
        id="latest-us-jobs-report"
        eyebrow="Latest Employment Data"
        title="What Did the Latest US Jobs Report Reveal?"
      >

        <Paragraph>

          According to the latest employment report
          available when this article was prepared,
          US nonfarm payroll employment declined by
          6,000 jobs in November 2026, while the
          unemployment rate stood at 4.0%.

        </Paragraph>

        <LatestEmploymentReport />

        <Paragraph>

          Average hourly earnings for private nonfarm
          employees increased by 0.2% during the month
          and by 3.0% over the preceding twelve months.

          These figures provide additional information
          about wage-related inflation pressures,
          beyond the headline employment contraction.

        </Paragraph>

        <SubHeading>
          Why September and October Employment Revisions Matter
        </SubHeading>

        <EmploymentRevisions />

        <Paragraph>

          The BLS revised September payroll growth
          from 60,000 to 3,000 jobs and October growth
          from 165,000 to 144,000 jobs.

          These adjustments demonstrate why initial
          employment estimates should not be interpreted
          as final figures.

        </Paragraph>

        <SubHeading>
          What Could the Employment Data Mean for Gold?
        </SubHeading>

        <Paragraph>

          Slowing employment growth may influence the
          future path of US monetary policy.

          However, the direction of gold will also depend
          on inflation developments, real Treasury yields,
          the US dollar and global investment demand.

        </Paragraph>

        <Paragraph>

          Our{" "}

          <InternalLink href={LINKS.interestRateForecast}>
            US interest rate forecast for 2027
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.goldForecast}>
            gold price forecast for 2027
          </InternalLink>

          {" "}examine these broader economic conditions
          and potential future scenarios.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          08. NFP RELEASE DATES 2027
      ==================================================== */}

      <ArticleSection
        id="nfp-release-dates-2027"
        eyebrow="Economic Release Schedule"
        title="NFP Release Dates and Times in 2027"
      >

        <Paragraph>

          The US Nonfarm Payrolls report is released
          monthly, usually near the beginning of the
          month following the employment reference period.

          The standard publication time is 8:30 a.m.
          Eastern Time in New York.

        </Paragraph>

        <ReleaseCalendar />

        <Paragraph>

          The report is not always published on the
          first Friday of every month.

          Public holidays, schedule adjustments and
          exceptional circumstances may affect the
          publication date.

          For example, the December 2026 employment
          report is scheduled for Friday, January 8, 2027.

        </Paragraph>

        <SubHeading>
          What Time Is NFP Released in the UK, Australia and Asia?
        </SubHeading>

        <Paragraph>

          The local release time depends on the difference
          between each market&apos;s time zone and New York.

          For traders in Indonesia, Malaysia, Thailand,
          Singapore and other Asian markets, the report
          is generally published during local evening hours.

          In Sydney, Australia, it may arrive late at
          night or shortly after midnight.

        </Paragraph>

        <InternationalTimeZones />

        <Paragraph>

          In UTC terms, NFP is normally released at
          13:30 when New York observes standard time,
          and 12:30 when New York observes daylight
          saving time.

          Our{" "}

          <InternalLink href={LINKS.marketHours}>
            global forex market hours tool
          </InternalLink>

          {" "}provides additional information about trading
          sessions and time-zone differences.

        </Paragraph>

        <EconomicCalendarCTA />

        <Paragraph>

  The NFP announcement takes place during the
  New York forex trading session, one hour before
  the regular US stock market opens.

  It can influence gold prices, major currency pairs
  and US equity index futures.

  For more information about trading hours and
  market activity, see our guide to the{" "}

  <InternalLink href={LINKS.newYorkSession}>
    New York forex trading session
  </InternalLink>.

</Paragraph>

      </ArticleSection>

      {/* ===================================================
          09. GOLD NEWS TRADING RISKS
      ==================================================== */}

      <ArticleSection
        id="gold-news-trading-risks"
        eyebrow="Market Risk"
        title="What Are the Risks of Trading Gold During NFP?"
      >

        <Paragraph>

          Gold prices can experience significant
          volatility during major US economic
          announcements, particularly when employment
          figures differ substantially from market
          expectations.

          The risks extend beyond predicting the
          direction of gold prices and include
          changing liquidity, transaction costs
          and order execution conditions.

        </Paragraph>

        <NewsRiskCards />

        <SubHeading>
          Why Can Trading Results Differ From Gold Price Movements?
        </SubHeading>

        <Paragraph>

          A trader may correctly anticipate the
          overall direction of gold following the
          employment report, yet experience a
          different trading outcome due to wider
          spreads, price slippage or a temporary
          reversal during the initial market reaction.

          Standard stop-loss orders do not always
          guarantee execution at the specified price
          during rapidly moving market conditions.

        </Paragraph>

        <SubHeading>
          Factors That Influence Trading Risk During NFP
        </SubHeading>

        <ArticleList
          items={[
            "Effective exposure to gold prices relative to account equity.",
            "Margin requirements and leverage conditions during economic announcements.",
            "Gold spreads, trading commissions and contract specifications.",
            "Market order and pending order execution policies.",
            "Potential differences between requested and executed prices.",
            "Conflicting employment, unemployment and wage growth data.",
          ]}
        />

        <Paragraph>

          These factors become particularly important
          when trading leveraged gold CFDs.

          Even relatively small movements in the
          underlying gold price can result in
          substantial changes in account equity
          when position sizes are large.

          Our guide to the{" "}

          <InternalLink href={LINKS.leverageRisks}>
            risks of high-leverage trading
          </InternalLink>

          {" "}explains how market exposure can affect
          potential losses and available margin.

        </Paragraph>

        <Note title="High volatility does not guarantee favourable trading conditions">

          Increased market activity following an NFP
          announcement does not necessarily mean
          improved liquidity or lower trading costs.

          Execution conditions may deteriorate
          temporarily, and the initial price movement
          may not reflect the direction of gold
          throughout the remainder of the session.

        </Note>

      </ArticleSection>

      {/* ===================================================
          10. GOLD TRADING BROKERS
      ==================================================== */}

      <ArticleSection
        id="gold-trading-brokers"
        eyebrow="Broker Comparison"
        title="Gold Trading Brokers and Economic News"
      >

        <Paragraph>

          Gold trading conditions can vary significantly
          between forex and CFD brokers, individual
          account types and regulated legal entities.

          These differences may include contract sizes,
          spreads, commissions, leverage limits,
          margin requirements and order execution
          policies during periods of elevated volatility.

        </Paragraph>

        <Paragraph>

          Through the Broker Alarab broker directory,
          traders can explore available account types,
          regulatory information, trading costs
          and financial instrument specifications
          across different providers.

        </Paragraph>

        <GoldBrokerShowcase brokers={brokers} />

        <SubHeading>
          What Should a Gold Broker Comparison Include?
        </SubHeading>

        <Paragraph>

          The advertised minimum spread represents
          only one component of the overall trading cost.

          During major economic releases such as
          Nonfarm Payrolls, actual spreads and
          execution conditions may differ from
          those observed under normal market conditions.

          Trading restrictions and account protections
          may also vary according to the broker&apos;s
          legal entity and the client&apos;s country
          of residence.

        </Paragraph>

        <Paragraph>

          A meaningful comparison therefore considers
          the complete account structure rather than
          relying exclusively on advertised spreads,
          maximum leverage or the number of available
          trading instruments.

        </Paragraph>

        <div className="!my-5 flex flex-col gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:p-5 md:flex-row md:items-center md:justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">

              <ArrowLeftRight size={24} />

            </div>

            <div className="min-w-0">

              <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
                Compare Forex and Gold Brokers
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                Compare regulation, trading costs,
                account types and financial instrument
                specifications.

              </div>

            </div>

          </div>

          <Link
            href={LINKS.compare}
            className="flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-5 py-2 text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
          >

            Compare Brokers

            <ArrowRight size={16} />

          </Link>

        </div>

        <div className="!my-6 rounded-[15px] border border-[#dce6ef] bg-white p-4 sm:p-6">

          <div className="flex items-center gap-2.5">

            <Landmark
              size={23}
              className="shrink-0 text-[#176ac8]"
            />

            <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[20px]">

              Broker Alarab Research Perspective

            </h3>

          </div>

          <p className="!mb-0 !mt-3 text-[12px] leading-7 text-slate-600 sm:text-[14px] sm:leading-8">

            The importance of the US employment
            report lies in its ability to influence
            investor expectations regarding economic
            growth and the future direction of
            Federal Reserve monetary policy.

            However, understanding how Nonfarm Payrolls
            affects gold requires more than examining
            the headline employment figure.

            Unemployment, wage growth, revisions to
            previous employment estimates and changes
            in the US dollar and Treasury yields
            can all influence the market reaction.

            NFP remains an important component of
            fundamental gold analysis, but it is
            not a standalone indicator capable of
            reliably predicting gold prices under
            every market condition.

          </p>

        </div>

        <RelatedResearch />

      </ArticleSection>

      {/* ===================================================
          11. FREQUENTLY ASKED QUESTIONS
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="FAQs About Nonfarm Payrolls and Gold Prices"
      >

        <div className="!my-5 rounded-[15px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

          {FAQs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
            >

              {faq.answer}

            </FAQItem>
          ))}

        </div>

        <ResearchSources />

        <div className="!mt-6 rounded-[14px] border border-amber-200 bg-amber-50/60 p-3 sm:p-5">

          <div className="flex items-center gap-2.5">

            <AlertTriangle
              size={21}
              className="shrink-0 text-amber-700"
            />

            <h3 className="!m-0 text-[14px] font-black text-[#102747] sm:text-[16px]">

              Risk Disclaimer

            </h3>

          </div>

          <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:!mt-3 sm:text-[13px] sm:leading-7">

            Broker Alarab provides economic research,
            market analysis and educational information.

            The scenarios presented in this article
            do not constitute personalised investment
            recommendations or instructions to buy
            or sell financial instruments.

            Historical market reactions do not
            guarantee future performance.

            Trading leveraged gold, forex and CFDs
            involves significant financial risk
            and may result in the loss of invested capital.

            Product availability, trading conditions
            and regulatory protections may vary
            according to jurisdiction and
            the applicable legal entity.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}