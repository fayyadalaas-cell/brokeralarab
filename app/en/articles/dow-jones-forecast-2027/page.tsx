import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  TrendingUp,
  TrendingDown,
  BarChart3,
  ChartNoAxesCombined,
  Landmark,
  Globe2,
  Activity,
  Info,
  AlertTriangle,
  ExternalLink,
  CircleDollarSign,
  Star,
  CalendarDays,
  ShieldCheck,
  Wallet,
  Clock3,
  BookOpen,
  CheckCircle2,
  Scale,
} from "lucide-react";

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

export const dynamic = "force-dynamic";

const SLUG = "dow-jones-forecast-2027";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Dow Jones Forecast 2027",

  seoTitle: "Dow Jones Forecast 2027: Outlook and Targets",

  shortTitle: "Dow Jones Forecast 2027",

  description:
    "Explore the Dow Jones forecast for 2027, Wall Street price targets, Federal Reserve projections, key technical levels, bullish and bearish US30 scenarios, and index trading risks.",

  subcategory: CATEGORY,

  author: "Broker Alarab Research Team",

  published: "2026-12-23",

  modified: "2026-12-23",

  heroAlt:
    "Dow Jones Industrial Average forecast for 2027 with US stock market trends and index price analysis",

  heroCaption:
    "The Dow Jones outlook for 2027 depends on corporate earnings, US economic growth, interest rates and global market conditions.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  indicesBrokers:
    "/en/best-brokers/indices",

  compareAccounts:
    "/en/compare-accounts",

  licenses:
    "/en/licenses",

  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  oilForecast:
    "/en/articles/oil-price-forecast-2027",

  usdForecast:
    "/en/articles/us-dollar-forecast-2027",

  eurUsdForecast:
    "/en/articles/eur-usd-forecast-2027",

  interestRates:
    "/en/articles/us-interest-rate-forecast-2027",

  usMarketHours:
    "/en/articles/us-stock-market-hours",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  economicCalendar:
    "/en/tools/economic-calendar",

  marketHours:
    "/en/tools/market-hours",
};

/* =========================================================
   RESEARCH SOURCES
========================================================= */

const SOURCES = [
  {
    title:
      "Federal Reserve Bank of St. Louis – DJIA Historical Data",

    url:
      "https://fred.stlouisfed.org/series/DJIA",
  },

  {
    title:
      "Reuters – Wall Street Stock Market Forecasts, November 2026",

    url:
      "https://www.reuters.com/world/bruised-sp-500-seen-gaining-more-than-12-by-end-2027-2026-11-24/",
  },

  {
    title:
      "Federal Reserve – December 2026 Economic Projections",

    url:
      "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm?v=2",
  },
];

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

  imageAlt: ARTICLE.heroAlt,

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  indexable: true,

  tags: [
    "Dow Jones",
    "DJIA",
    "US30",
    "Stock Market Forecast",
    "Market Outlook 2027",
    "US Stock Market",
    "Federal Reserve",
    "Index Trading",
  ],

  keywords: [
    "Dow Jones forecast 2027",
    "Dow Jones prediction 2027",
    "DJIA forecast 2027",
    "US30 forecast 2027",
    "Dow Jones price prediction 2027",
    "Dow Jones outlook 2027",
    "Dow Jones target 2027",
    "Will the Dow Jones rise in 2027",
    "Dow Jones technical analysis",
    "US30 technical analysis",
    "US stock market forecast 2027",
    "Dow Jones bullish scenario",
    "Dow Jones bearish scenario",
    "Dow Jones support and resistance",
    "US30 trading brokers",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Dow Jones Industrial Average",
    },
    {
      "@type": "Thing",
      name: "US Stock Market",
    },
    {
      "@type": "Thing",
      name: "Stock Market Forecasts",
    },
    {
      "@type": "Organization",
      name: "Federal Reserve",
    },
  ],

  sources: SOURCES,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "forecast-overview",
    label: "Dow Jones Forecast 2027 Overview",
  },
  {
    id: "performance-2026",
    label: "Dow Jones Performance in 2026",
  },
  {
    id: "analyst-forecasts",
    label: "Wall Street Forecasts for 2027",
  },
  {
    id: "fed-rates",
    label: "Federal Reserve and Interest Rates",
  },
  {
    id: "us-economy",
    label: "US Economic Outlook",
  },
  {
    id: "corporate-earnings",
    label: "Corporate Earnings and Market Drivers",
  },
  {
    id: "technical-analysis",
    label: "Dow Jones Technical Analysis",
  },
  {
    id: "forecast-scenarios",
    label: "Bullish and Bearish Scenarios",
  },
  {
    id: "market-risks",
    label: "Key Risks for 2027",
  },
  {
    id: "trading-us30",
    label: "How to Trade the Dow Jones",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   MARKET DATA
========================================================= */

const MARKET_DATA = {
  close2024: 42544.22,

  close2025: 48063.29,

  august2026: 54349.12,

  decemberHighReference: 51257.32,

  decemberLowReference: 47713.51,

  latestClose: 49781.23,

  latestDate: "December 22, 2026",

  analystTarget: 53800,
};

const PERFORMANCE_2025 =
  (
    (MARKET_DATA.close2025 /
      MARKET_DATA.close2024 -
      1) *
    100
  ).toFixed(2);

const PERFORMANCE_2026 =
  (
    (MARKET_DATA.latestClose /
      MARKET_DATA.close2025 -
      1) *
    100
  ).toFixed(2);

const TARGET_CHANGE =
  (
    (MARKET_DATA.analystTarget /
      MARKET_DATA.latestClose -
      1) *
    100
  ).toFixed(1);

const AUGUST_CHANGE =
  (
    (MARKET_DATA.latestClose /
      MARKET_DATA.august2026 -
      1) *
    100
  ).toFixed(2);

/* =========================================================
   DYNAMIC INDEX BROKERS
   SAME RANKING LOGIC AS THE INDEX BROKER CATEGORY
========================================================= */

type BrokerRow = Record<string, any>;

type IndexBroker = {
  id: number | string;

  name: string;

  slug: string | null;

  logo: string | null;

  rating: number | string | null;

  accountUrl: string | null;

  websiteUrl: string | null;

  indexScore: number;
};

function getBrokerName(broker: BrokerRow) {
  return (
    broker?.name_en ||
    broker?.name ||
    broker?.title ||
    broker?.broker_name ||
    broker?.name_ar ||
    broker?.slug ||
    `Broker ${broker?.id}`
  );
}

function getBrokerSlug(broker: BrokerRow) {
  return (
    broker?.slug ||
    broker?.broker_slug ||
    null
  );
}

function getBrokerLogo(broker: BrokerRow) {
  return (
    broker?.logo ||
    broker?.logo_url ||
    broker?.image ||
    null
  );
}

function getBrokerRating(broker: BrokerRow) {
  return (
    broker?.rating ??
    broker?.score ??
    broker?.overall_rating ??
    null
  );
}

function getBrokerAccountUrl(broker: BrokerRow) {
  return (
    broker?.real_account_url ||
    broker?.account_url ||
    broker?.website_url ||
    null
  );
}

function getBrokerWebsiteUrl(broker: BrokerRow) {
  return (
    broker?.website_url ||
    broker?.account_url ||
    null
  );
}

function getMinimumDeposit(broker: BrokerRow) {
  return (
    broker?.min_deposit ??
    broker?.minimum_deposit ??
    broker?.deposit_min ??
    null
  );
}

function getPlatforms(broker: BrokerRow) {
  return (
    broker?.platforms ??
    broker?.trading_platforms ??
    broker?.platform ??
    null
  );
}

function getTradingAssets(broker: BrokerRow) {
  return (
    broker?.trading_assets ??
    broker?.assets ??
    broker?.instruments ??
    null
  );
}

function getIslamicAccount(broker: BrokerRow) {
  return (
    broker?.islamic_ar ??
    broker?.islamic_account ??
    broker?.islamic ??
    broker?.islamic_en ??
    null
  );
}

function getArabicSupport(broker: BrokerRow) {
  return (
    broker?.arabic_support ??
    broker?.arabic_sup ??
    null
  );
}

function getRegulation(broker: BrokerRow) {
  return (
    broker?.regulation ??
    broker?.regulations ??
    broker?.licenses ??
    null
  );
}

function normalizeText(value: unknown) {
  if (value === null || value === undefined) {
    return "";
  }

  if (Array.isArray(value)) {
    return value.join(" ").toLowerCase();
  }

  if (typeof value === "object") {
    return JSON.stringify(value).toLowerCase();
  }

  return String(value).toLowerCase();
}

function supportsIndices(broker: BrokerRow) {
  const assets = normalizeText(
    getTradingAssets(broker)
  );

  return (
    assets.includes("index") ||
    assets.includes("indices") ||
    assets.includes("index cfd") ||
    assets.includes("index cfds") ||
    assets.includes("مؤشر") ||
    assets.includes("مؤشرات") ||
    assets.includes("المؤشرات")
  );
}

function hasIslamicAccount(value: unknown) {
  if (typeof value === "boolean") {
    return value;
  }

  const normalized = normalizeText(value);

  if (!normalized) {
    return false;
  }

  return (
    normalized.includes("yes") ||
    normalized.includes("available") ||
    normalized.includes("متاح") ||
    normalized.includes("نعم") ||
    normalized.includes("islamic") ||
    normalized.includes("إسلامي") ||
    normalized.includes("اسلامي")
  );
}

function calculateIndexScore(broker: BrokerRow) {
  let score = 0;

  const rating = Number(
    getBrokerRating(broker)
  );

  if (Number.isFinite(rating)) {
    score += rating * 10;
  }

  if (getPlatforms(broker)) {
    score += 4;
  }

  if (getRegulation(broker)) {
    score += 4;
  }

  if (getMinimumDeposit(broker) !== null) {
    score += 2;
  }

  if (
    hasIslamicAccount(
      getIslamicAccount(broker)
    )
  ) {
    score += 2;
  }

  if (getArabicSupport(broker)) {
    score += 1;
  }

  return score;
}

async function getFeaturedIndexBrokers(): Promise<
  IndexBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("*")
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error || !data) {
      return [];
    }

    return (data as BrokerRow[])
      .filter(supportsIndices)
      .map((broker) => ({
        id: broker.id,

        name: getBrokerName(broker),

        slug: getBrokerSlug(broker),

        logo: getBrokerLogo(broker),

        rating: getBrokerRating(broker),

        accountUrl: getBrokerAccountUrl(broker),

        websiteUrl: getBrokerWebsiteUrl(broker),

        indexScore:
          calculateIndexScore(broker),
      }))
      .sort((a, b) => {
        if (b.indexScore !== a.indexScore) {
          return b.indexScore - a.indexScore;
        }

        return (
          (Number(b.rating) || 0) -
          (Number(a.rating) || 0)
        );
      })
      .slice(0, 3);
  } catch (error) {
    console.error(
      "Unable to load index brokers:",
      error
    );

    return [];
  }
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
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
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
        <div className="border-t border-slate-200 bg-white/70 px-3.5 py-3 text-[11px] leading-5 text-slate-500 sm:px-5 sm:text-xs sm:leading-6">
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
  color?: "blue" | "green" | "red" | "gold";
}) {
  const colors = {
    blue: "text-[#176ac8]",
    green: "text-emerald-700",
    red: "text-red-600",
    gold: "text-[#98731c]",
  };

  return (
    <div className="flex min-w-0 flex-col justify-center rounded-xl border border-slate-200 bg-white px-2.5 py-4 text-center sm:px-4 sm:py-6">
      <div className="text-[11px] font-bold leading-5 text-slate-500 sm:text-xs">
        {label}
      </div>

      <div
        className={`mt-2 break-words text-xl font-black tabular-nums sm:text-2xl lg:text-3xl ${colors[color]}`}
      >
        {value}
      </div>

      <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
        {description}
      </div>
    </div>
  );
}

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="break-words px-2 py-3 text-[11px] font-black leading-5 text-[#102747] sm:px-4 sm:text-[13px]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className="border-t border-slate-200 even:bg-slate-50/70"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="break-words px-2 py-3 align-middle text-[11px] leading-5 text-slate-700 sm:px-4 sm:py-4 sm:text-[13px] sm:leading-6"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Value({
  children,
  color = "navy",
}: {
  children: ReactNode;
  color?: "navy" | "green" | "red" | "blue";
}) {
  const colors = {
    navy: "text-[#102747]",
    green: "text-emerald-700",
    red: "text-red-600",
    blue: "text-[#176ac8]",
  };

  return (
    <span
      className={`font-black tabular-nums ${colors[color]}`}
    >
      {children}
    </span>
  );
}

/* =========================================================
   FORECAST SUMMARY
========================================================= */

function ForecastSummary() {
  return (
    <Panel
  title="Follow Market Forecasts and Economic Events"
  icon={<Globe2 size={21} />}
>
  <div className="grid grid-cols-3 gap-2 sm:gap-3">
    {[
      {
        title: "Gold Price Forecast 2027",
        href: "/en/articles/gold-price-forecast-2027",
        icon: TrendingUp,
      },
      {
        title: "Oil Price Forecast 2027",
        href: "/en/articles/oil-price-forecast-2027",
        icon: CircleDollarSign,
      },
      {
        title: "Economic Calendar",
        href: "/en/tools/economic-calendar",
        icon: CalendarDays,
      },
    ].map((item) => {
      const Icon = item.icon;

      return (
        <Link
          key={item.href}
          href={item.href}
          className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50/40 sm:p-4 lg:min-h-[76px] lg:flex-row lg:gap-3 xl:p-5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
            <Icon size={21} />
          </span>

          <span className="text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[13px] lg:flex-1 lg:text-left">
            {item.title}
          </span>

          <ArrowRight
            size={16}
            className="shrink-0 text-[#176ac8]"
          />
        </Link>
      );
    })}
  </div>
</Panel>
  );
}

/* =========================================================
   HISTORICAL PERFORMANCE CHART
========================================================= */

const PERFORMANCE_ITEMS = [
  {
    label: "End of 2024",
    value: MARKET_DATA.close2024,
    color: "bg-[#98adc6]",
    forecast: false,
  },
  {
    label: "End of 2025",
    value: MARKET_DATA.close2025,
    color: "bg-[#176ac8]",
    forecast: false,
  },
  {
    label: "December 22, 2026",
    value: MARKET_DATA.latestClose,
    color: "bg-[#102747]",
    forecast: false,
  },
  {
    label: "End of 2027 Forecast",
    value: MARKET_DATA.analystTarget,
    color: "bg-[#d5ab50]",
    forecast: true,
  },
];

function PerformanceChart() {
  return (
    <Panel
      title="Dow Jones Historical Performance and 2027 Target"
      icon={<ChartNoAxesCombined size={21} />}
      footnote="Historical closing levels: FRED/S&P Dow Jones Indices. The 2027 target is from the November 2026 Reuters survey."
    >
      <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-3 sm:space-y-6 sm:p-6">
        {PERFORMANCE_ITEMS.map((item) => (
          <div key={item.label}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-slate-600 sm:text-[13px]">
                {item.label}
              </span>

              <span className="shrink-0 text-[13px] font-black tabular-nums text-[#102747] sm:text-base">
                {item.value.toLocaleString(
                  "en-US",
                  {
                    maximumFractionDigits: 0,
                  }
                )}
              </span>
            </div>

            <div
              role="img"
              aria-label={`${item.label}: ${item.value.toLocaleString(
                "en-US"
              )} points`}
              className="h-5 overflow-hidden rounded-md bg-slate-100 sm:h-7"
            >
              <div
                className={`h-full rounded-md ${item.color} ${
                  item.forecast
                    ? "border border-dashed border-[#98731c]"
                    : ""
                }`}
                style={{
                  width: `${(item.value / 60000) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}

        <div className="flex justify-between border-t border-slate-200 pt-3 text-[10px] tabular-nums text-slate-400 sm:text-xs">
          <span>0</span>
          <span>15,000</span>
          <span>30,000</span>
          <span>45,000</span>
          <span>60,000</span>
        </div>

        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#102747]" />
            Historical data
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#d5ab50]" />
            Analyst forecast
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   2026 PERFORMANCE TABLE
========================================================= */

function PerformanceTable() {
  return (
    <Panel
      title="Dow Jones Selected Closing Levels"
      icon={<CalendarDays size={20} />}
      footnote="The December 22 figure is a year-to-date reference, not the final closing level for 2026."
    >
      <DataTable
        headers={[
          "Date",
          "Index Level",
          "Context",
        ]}
        rows={[
          [
            "Dec. 31, 2024",
            <Value key="2024">42,544.22</Value>,
            "2024 year-end",
          ],
          [
            "Dec. 31, 2025",
            <Value key="2025">48,063.29</Value>,
            "2025 year-end",
          ],
          [
            "Aug. 5, 2026",
            <Value key="aug">54,349.12</Value>,
            "August reference",
          ],
          [
            "Dec. 2, 2026",
            <Value key="dec2">51,257.32</Value>,
            "Early December",
          ],
          [
            "Dec. 15, 2026",
            <Value key="dec15">47,713.51</Value>,
            "Recent lower reference",
          ],
          [
            "Dec. 22, 2026",
            <Value key="dec22" color="blue">
              49,781.23
            </Value>,
            "Latest research reference",
          ],
        ]}
      />

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        <StatCard
          label="2025 Performance"
          value={`+${PERFORMANCE_2025}%`}
          description="Full calendar year"
          color="green"
        />

        <StatCard
          label="2026 Performance"
          value={`+${PERFORMANCE_2026}%`}
          description="Through December 22"
          color="green"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   WALL STREET TARGET
========================================================= */

function AnalystForecastPanel() {
  return (
    <Panel
      title="Wall Street Dow Jones Forecast"
      icon={<Landmark size={21} />}
      footnote="Source: Reuters survey published November 24, 2026. The 8.5% projection was calculated using the November 23 closing level."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="2027 Median Target"
          value="53,800"
          description="Index points"
          color="gold"
        />

        <StatCard
          label="Original Projected Rise"
          value="+8.5%"
          description="From November 23 close"
          color="green"
        />

        <StatCard
          label="Updated Comparison"
          value={`+${TARGET_CHANGE}%`}
          description="From December 22 close"
          color="green"
        />

        <StatCard
          label="Survey Participants"
          value="42"
          description="Market professionals"
        />
      </div>

      <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-blue-100 bg-[#edf4fc] p-3 sm:p-4">
        <Info
          size={19}
          className="mt-0.5 shrink-0 text-[#176ac8]"
        />

        <p className="!m-0 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
          The median forecast represents a survey
          estimate rather than a guaranteed target.
          It may change as earnings expectations,
          monetary policy and market valuations
          evolve throughout 2027.
        </p>
      </div>
    </Panel>
  );
}

/* =========================================================
   FEDERAL RESERVE ECONOMIC PROJECTIONS
========================================================= */

function EconomicProjectionsTable() {
  return (
    <Panel
      title="Federal Reserve Economic Projections"
      icon={<Landmark size={21} />}
      footnote="Median projections from the December 2026 FOMC meeting. GDP and PCE inflation are measured fourth quarter over fourth quarter. Unemployment is the fourth-quarter average, and policy rates refer to year-end levels."
    >
      <DataTable
        headers={[
          "Economic Indicator",
          "2026",
          "2027",
        ]}
        rows={[
          [
            "Real GDP Growth",
            <Value key="gdp26">2.9%</Value>,
            <Value key="gdp27">2.5%</Value>,
          ],
          [
            "Unemployment",
            <Value key="u26">4.1%</Value>,
            <Value key="u27">4.2%</Value>,
          ],
          [
            "PCE Inflation",
            <Value key="p26">3.7%</Value>,
            <Value key="p27" color="green">
              2.4%
            </Value>,
          ],
          [
            "Federal Funds Rate",
            <Value key="r26">4.1%</Value>,
            <Value key="r27" color="blue">
              4.6%
            </Value>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   INTEREST RATE IMPACT
========================================================= */

function InterestRateImpact() {
  const items = [
    {
      title: "Higher Interest Rates",

      icon: TrendingUp,

      iconColor: "text-red-600",

      background: "bg-red-50",

      points: [
        "Higher corporate borrowing costs",
        "Potential pressure on stock valuations",
        "Greater competition from bond yields",
      ],
    },

    {
      title: "Lower Interest Rates",

      icon: TrendingDown,

      iconColor: "text-emerald-700",

      background: "bg-emerald-50",

      points: [
        "Potentially lower financing costs",
        "Support for equity valuations",
        "Possible increase in risk appetite",
      ],
    },
  ];

  return (
    <Panel
      title="How Interest Rates Can Affect the Dow Jones"
      icon={<Activity size={21} />}
      footnote="The market reaction also depends on the reason for the policy change and whether that change was already anticipated by investors."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.background} ${item.iconColor}`}
                >
                  <Icon size={23} />
                </div>

                <h4 className="!m-0 text-[13px] font-black text-[#102747] sm:text-base">
                  {item.title}
                </h4>
              </div>

              <div className="mt-4 space-y-3">
                {item.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2 text-[12px] leading-5 text-slate-600 sm:text-[13px]"
                  >
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-[#176ac8]"
                    />

                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   FUNDAMENTAL MARKET DRIVERS
========================================================= */

const MARKET_DRIVERS = [
  {
    title: "Corporate Earnings",
    description:
      "Revenue growth, profit margins and forward guidance from major Dow components.",
    icon: BarChart3,
  },
  {
    title: "US Monetary Policy",
    description:
      "Federal Reserve decisions, interest rate expectations and Treasury yields.",
    icon: Landmark,
  },
  {
    title: "Inflation",
    description:
      "Changes in consumer prices, operating costs and household purchasing power.",
    icon: Activity,
  },
  {
    title: "Economic Growth",
    description:
      "GDP, employment, industrial activity and consumer spending.",
    icon: Globe2,
  },
  {
    title: "Technology Investment",
    description:
      "Spending on artificial intelligence, productivity and business infrastructure.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Global Trade",
    description:
      "Trade policy, international demand, tariffs and supply-chain conditions.",
    icon: Scale,
  },
];

function MarketDriversPanel() {
  return (
    <Panel
      title="Major Dow Jones Market Drivers for 2027"
      icon={<Globe2 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
        {MARKET_DRIVERS.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-11 sm:w-11">
                <Icon size={22} />
              </div>

              <div className="mt-3 text-[12px] font-black leading-5 text-[#102747] sm:text-sm">
                {item.title}
              </div>

              <div className="mt-2 text-[11px] leading-5 text-slate-600 sm:text-xs sm:leading-6">
                {item.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   TECHNICAL LEVELS
========================================================= */

function TechnicalLevelsPanel() {
  const levels = [
    {
      value: "54,350",
      title: "August Reference Zone",
      description:
        "Rounded August 5 closing level.",
      color: "text-emerald-700",
      background: "bg-emerald-50",
    },

    {
      value: "51,250",
      title: "Upper Reference Zone",
      description:
        "Rounded December 2 closing level.",
      color: "text-emerald-700",
      background: "bg-emerald-50",
    },

    {
      value: "50,000",
      title: "Psychological Level",
      description:
        "Major round-number market reference.",
      color: "text-[#98731c]",
      background: "bg-amber-50",
    },

    {
      value: "49,781",
      title: "Latest Reference Close",
      description:
        "December 22, 2026.",
      color: "text-[#176ac8]",
      background: "bg-[#edf4fc]",
    },

    {
      value: "47,700",
      title: "Lower Reference Zone",
      description:
        "Rounded December 15 closing level.",
      color: "text-red-600",
      background: "bg-red-50",
    },
  ];

  return (
    <Panel
      title="Dow Jones Key Price Levels"
      icon={<ChartNoAxesCombined size={21} />}
      footnote="These are selected historical closing levels and a psychological reference. They are not independently confirmed support or resistance levels, price guarantees or trade signals."
    >
      <div className="space-y-2">
        {levels.map((level) => (
          <div
            key={level.value}
            className="grid grid-cols-[90px_1fr] items-center gap-3 rounded-xl border border-slate-200 bg-white p-2.5 sm:grid-cols-[155px_1fr] sm:gap-5 sm:p-4"
          >
            <div
              className={`rounded-lg px-2 py-4 text-center text-[17px] font-black tabular-nums sm:text-2xl ${level.color} ${level.background}`}
            >
              {level.value}
            </div>

            <div>
              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-sm">
                {level.title}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
                {level.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   2027 FORECAST SCENARIOS
========================================================= */

const SCENARIOS = [
  {
    title: "Bearish Scenario",

    range: "42,300–45,800",

    performance: "-15% to -8%",

    description:
      "Persistent inflation, restrictive monetary policy and weaker corporate earnings.",

    conditions: [
      "Slower business activity",
      "Earnings disappointments",
      "Higher interest rates or bond yields",
    ],

    icon: TrendingDown,

    color: "text-red-700",

    background: "bg-red-50",

    border: "border-red-200",
  },

  {
    title: "Base Scenario",

    range: "51,800–54,800",

    performance: "+4% to +10%",

    description:
      "Continued economic expansion and moderate corporate earnings growth.",

    conditions: [
      "Stable economic activity",
      "Gradually easing inflation",
      "Resilient company earnings",
    ],

    icon: Activity,

    color: "text-[#176ac8]",

    background: "bg-[#edf4fc]",

    border: "border-blue-200",
  },

  {
    title: "Bullish Scenario",

    range: "55,800–58,700",

    performance: "+12% to +18%",

    description:
      "Stronger earnings, improving productivity and expanding investor confidence.",

    conditions: [
      "Stronger-than-expected earnings",
      "Favorable inflation developments",
      "Improved investor risk appetite",
    ],

    icon: TrendingUp,

    color: "text-emerald-700",

    background: "bg-emerald-50",

    border: "border-emerald-200",
  },
];

function ForecastScenarios() {
  return (
    <Panel
      title="Dow Jones Forecast Scenarios for 2027"
      icon={<Scale size={21} />}
      footnote="Illustrative Broker Alarab scenarios calculated from the December 22, 2026 reference close. Ranges are rounded and do not represent statistical confidence intervals, assigned probabilities or institutional price targets."
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {SCENARIOS.map((scenario) => {
          const Icon = scenario.icon;

          return (
            <div
              key={scenario.title}
              className={`flex min-w-0 flex-col overflow-hidden rounded-xl border bg-white ${scenario.border}`}
            >
              <div
                className={`p-4 text-center sm:p-5 ${scenario.background}`}
              >
                <Icon
                  size={25}
                  className={`mx-auto mb-2 ${scenario.color}`}
                />

                <div
                  className={`text-[13px] font-black sm:text-sm ${scenario.color}`}
                >
                  {scenario.title}
                </div>

                <div
                  className={`mt-3 whitespace-nowrap text-xl font-black tabular-nums sm:text-2xl md:text-[19px] xl:text-2xl ${scenario.color}`}
                >
                  {scenario.range}
                </div>

                <div
                  className={`mt-2 text-xs font-bold sm:text-sm ${scenario.color}`}
                >
                  {scenario.performance}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                  {scenario.description}
                </div>

                <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                  {scenario.conditions.map(
                    (condition) => (
                      <div
                        key={condition}
                        className="flex items-start gap-2 text-[11px] leading-5 text-slate-600 sm:text-xs"
                      >
                        <CheckCircle2
                          size={15}
                          className={`mt-0.5 shrink-0 ${scenario.color}`}
                        />

                        <span>{condition}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   SCENARIO RANGE VISUALIZATION
========================================================= */

function ScenarioRangeChart() {
  const minValue = 40000;
  const maxValue = 60000;

  const ranges = [
    {
      title: "Bearish",
      low: 42300,
      high: 45800,
      color: "bg-red-500",
      textColor: "text-red-700",
    },
    {
      title: "Base",
      low: 51800,
      high: 54800,
      color: "bg-[#176ac8]",
      textColor: "text-[#176ac8]",
    },
    {
      title: "Bullish",
      low: 55800,
      high: 58700,
      color: "bg-emerald-500",
      textColor: "text-emerald-700",
    },
  ];

  const referencePosition =
    ((MARKET_DATA.latestClose - minValue) /
      (maxValue - minValue)) *
    100;

  return (
    <Panel
      title="Comparison of 2027 Forecast Ranges"
      icon={<BarChart3 size={20} />}
      footnote="The dashed marker represents the December 22 reference close. The displayed ranges are hypothetical year-end outcomes, not an exhaustive range of possible market results."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-6">
        <div className="space-y-6">
          {ranges.map((range) => {
            const left =
              ((range.low - minValue) /
                (maxValue - minValue)) *
              100;

            const width =
              ((range.high - range.low) /
                (maxValue - minValue)) *
              100;

            return (
              <div key={range.title}>
                <div className="mb-3 flex justify-between gap-2 text-[11px] sm:text-sm">
                  <span
                    className={`font-black ${range.textColor}`}
                  >
                    {range.title}
                  </span>

                  <span className="font-bold tabular-nums text-[#102747]">
                    {range.low.toLocaleString("en-US")}
                    {" – "}
                    {range.high.toLocaleString("en-US")}
                  </span>
                </div>

                <div
                  role="img"
                  aria-label={`${range.title} forecast: ${range.low} to ${range.high} points`}
                  className="relative h-6 rounded-lg bg-slate-100 sm:h-8"
                >
                  <div
                    className={`absolute top-0 h-full rounded-md ${range.color}`}
                    style={{
                      left: `${left}%`,
                      width: `${width}%`,
                    }}
                  />

                  <div
                    className="absolute inset-y-0 z-10 border-l-2 border-dashed border-[#102747]"
                    style={{
                      left: `${referencePosition}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex justify-between border-t border-slate-200 pt-3 text-[10px] font-medium tabular-nums text-slate-500 sm:text-xs">
          <span>40K</span>
          <span>45K</span>
          <span>50K</span>
          <span>55K</span>
          <span>60K</span>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-slate-600 sm:text-xs">
          <span className="h-3 border-l-2 border-dashed border-[#102747]" />
          Reference close: 49,781
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   RISK FACTORS
========================================================= */

const MARKET_RISKS = [
  {
    title: "Persistent Inflation",
    description:
      "Inflation above expectations could lead to a more restrictive interest rate outlook.",
  },
  {
    title: "Economic Slowdown",
    description:
      "Weak consumer demand and business activity could reduce corporate earnings.",
  },
  {
    title: "Higher Bond Yields",
    description:
      "Rising Treasury yields can make equity valuations less attractive.",
  },
  {
    title: "Technology Valuations",
    description:
      "Unrealistic expectations about returns on technology investment may create market volatility.",
  },
  {
    title: "Trade and Geopolitical Risks",
    description:
      "Trade restrictions, geopolitical tensions and supply-chain disruptions can affect global demand.",
  },
  {
    title: "Corporate Earnings Surprises",
    description:
      "Disappointing quarterly results or weaker forward guidance may trigger abrupt repricing.",
  },
];

function MarketRisksPanel() {
  return (
    <Panel
      title="Key Risks to the 2027 Forecast"
      icon={<AlertTriangle size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
        {MARKET_RISKS.map((risk) => (
          <div
            key={risk.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <AlertTriangle size={19} />
            </div>

            <div>
              <div className="text-[13px] font-black text-[#102747]">
                {risk.title}
              </div>

              <div className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {risk.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   DOW JONES TRADING METHODS
========================================================= */

function TradingMethodsPanel() {
  return (
    <Panel
      title="Ways to Gain Exposure to the Dow Jones"
      icon={<Wallet size={21} />}
    >
      <DataTable
        headers={[
          "Instrument",
          "How It Works",
          "Key Consideration",
        ]}
        rows={[
          [
            <Value key="etf">ETFs</Value>,
            "Funds designed to track the index",
            "Management fees and tracking differences",
          ],

          [
            <Value key="futures">
              Futures
            </Value>,
            "Exchange-traded index contracts",
            "Margin, expiry and contract size",
          ],

          [
            <Value key="cfd">CFDs</Value>,
            "Contracts based on price movements",
            "Spread, financing and leverage risk",
          ],

          [
            <Value key="stocks">
              Individual Stocks
            </Value>,
            "Shares of constituent companies",
            "Company-specific exposure",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   BROKER LOGO SIZING
========================================================= */

function getLogoScaleClass(
  slug: string | null
) {
  const normalized = (slug ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  if (normalized === "exness") {
    return "scale-110 sm:scale-125 lg:scale-[1.35]";
  }

  if (normalized === "ultimamarkets") {
    return "scale-90 sm:scale-100";
  }

  return "scale-[1.65] sm:scale-[1.75] lg:scale-[1.8]";
}

function getSafeExternalUrl(
  url: string | null
) {
  if (!url) {
    return null;
  }

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
}

/* =========================================================
   DYNAMIC BROKER CARDS
========================================================= */

function IndexBrokerCards({
  brokers,
}: {
  brokers: IndexBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  return (
    <Panel
      title="Leading Index Trading Brokers"
      icon={<ShieldCheck size={21} />}
      footnote="Brokers are selected dynamically using the Broker Alarab index broker ranking. Dow Jones instrument availability, costs and conditions may differ by account, legal entity and country. Broker Alarab may receive compensation through referral links. CFDs involve a high risk of loss."
    >
      <div
        className={`grid gap-1.5 sm:gap-3 ${
          brokers.length === 1
            ? "grid-cols-1"
            : brokers.length === 2
              ? "grid-cols-2"
              : "grid-cols-3"
        }`}
      >
        {brokers.map((broker) => {
          const accountUrl =
            getSafeExternalUrl(
              broker.accountUrl
            ) ||
            getSafeExternalUrl(
              broker.websiteUrl
            );

          const rating =
            broker.rating === null ||
            broker.rating === ""
              ? null
              : Number(broker.rating);

          return (
            <div
              key={broker.id}
              className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm sm:p-4"
            >
              <div className="flex h-[78px] items-center justify-center overflow-hidden sm:h-[115px] lg:h-[125px]">
  {broker.logo ? (
    <img
      src={broker.logo}
      alt={`${broker.name} logo`}
      loading="lazy"
      className={`!m-0 !block !h-[72%] !w-[76%] !max-w-full !rounded-none object-contain sm:!h-[78%] sm:!w-[80%] ${getLogoScaleClass(
        broker.slug
      )}`}
    />
  ) : (
    <span className="break-words px-1 text-center text-[13px] font-black text-[#102747] sm:text-[21px]">
      {broker.name}
    </span>
  )}
</div>

              {rating !== null &&
                Number.isFinite(rating) && (
                  <div className="flex items-center justify-center gap-1 rounded-md bg-emerald-50 px-1 py-2 sm:gap-1.5 sm:rounded-lg sm:py-3">
                    <Star
                      size={14}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <span className="text-[13px] font-black text-emerald-700 sm:text-lg">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-slate-500 sm:text-xs">
                      / 5
                    </span>
                  </div>
                )}

              <div className="mt-3 hidden text-center text-sm font-black text-[#102747] sm:block">
                {broker.name}
              </div>

              <div className="mt-2 hidden rounded-lg bg-[#f5f8fb] px-3 py-3 text-center text-xs leading-6 text-slate-600 sm:block">
                Explore available index instruments,
                trading platforms, account types,
                regulation and trading costs.
              </div>

              <div className="mt-auto space-y-1.5 pt-2 sm:space-y-2 sm:pt-4">
                {broker.slug && (
                  <Link
                    href={`/en/brokers/${broker.slug}`}
                    className="flex min-h-[38px] items-center justify-center gap-1 rounded-md border border-blue-100 bg-[#edf4fc] px-1 text-center text-[10px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[44px] sm:gap-2 sm:rounded-lg sm:px-3 sm:text-xs"
                  >
                    Review

                    <ArrowRight
                      size={14}
                      className="hidden sm:block"
                    />
                  </Link>
                )}

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[38px] items-center justify-center gap-1 rounded-md bg-[#176ac8] px-1 text-center text-[10px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[44px] sm:gap-2 sm:rounded-lg sm:px-3 sm:text-xs"
                  >
                    Open Account

                    <ExternalLink
                      size={13}
                      className="hidden sm:block"
                    />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   INDEX BROKER CTA
========================================================= */

function IndicesCTA() {
  return (
    <div className="my-6 flex flex-col gap-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">
          <BarChart3 size={25} />
        </div>

        <div>
          <div className="text-[13px] font-black text-[#102747] sm:text-base">
            Compare Index Trading Brokers
          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs sm:leading-6">
            Compare regulation, platforms, accounts
            and trading conditions.
          </div>
        </div>
      </div>

      <Link
        href={LINKS.indicesBrokers}
        className="flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-xs font-black !text-white !no-underline transition hover:bg-[#1058a9]"
      >
        Best Indices Brokers

        <ArrowRight size={16} />
      </Link>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

const RELATED_ITEMS = [
  {
    title: "Gold Price Forecast 2027",
    href: LINKS.goldForecast,
    icon: TrendingUp,
  },
  {
    title: "Oil Price Forecast 2027",
    href: LINKS.oilForecast,
    icon: Activity,
  },
  {
    title: "US Dollar Forecast 2027",
    href: LINKS.usdForecast,
    icon: Globe2,
  },
  {
    title: "EUR/USD Forecast 2027",
    href: LINKS.eurUsdForecast,
    icon: ChartNoAxesCombined,
  },
  {
    title: "US Interest Rate Forecast 2027",
    href: LINKS.interestRates,
    icon: Landmark,
  },
  {
    title: "US Stock Market Trading Hours",
    href: LINKS.usMarketHours,
    icon: Clock3,
  },
];

function RelatedArticles() {
  return (
    <Panel
      title="Related Market Forecasts and Analysis"
      icon={<BookOpen size={20} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {RELATED_ITEMS.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-[66px] items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={19} />
              </span>

              <span className="flex-1 text-[12px] font-black leading-5 text-[#102747] sm:text-[13px]">
                {item.title}
              </span>

              <ArrowRight
                size={15}
                className="shrink-0 text-[#176ac8]"
              />
            </Link>
          );
        })}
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
      title="Research Sources and References"
      icon={<BookOpen size={20} />}
      footnote="This outlook was prepared using information available on December 23, 2026. The forecasts and illustrative scenarios may become outdated as market conditions change."
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={17} />
            </span>

            <span className="flex-1 text-[11px] font-bold leading-5 text-[#102747] sm:text-[13px]">
              {source.title}
            </span>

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
   ARTICLE PAGE
========================================================= */

export default async function DowJonesForecast2027Page() {
  const brokers =
    await getFeaturedIndexBrokers();

  return (
    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType="Financial Market Outlook"
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE.heroAlt}
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>
          <Paragraph>
            The{" "}
            <Strong>
              Dow Jones Industrial Average
              (DJIA)
            </Strong>{" "}
            enters the 2027 outlook period amid
            changing interest rate expectations,
            uncertainty over corporate earnings
            and continued debate about valuations
            across the US stock market.
          </Paragraph>

          <Paragraph>
            Following significant gains in 2025
            and a volatile performance during
            2026, investors are assessing whether
            the Dow Jones can resume its upward
            momentum and establish new highs
            during 2027.
          </Paragraph>

          <Paragraph>
            A Reuters survey published in
            November 2026 placed the median
            year-end 2027 Dow Jones forecast at{" "}
            <Strong>53,800 points</Strong>.
            However, the actual performance of
            the index will depend on inflation,
            Federal Reserve policy, economic
            growth and the earnings of its
            constituent companies.
          </Paragraph>

          <Paragraph>
            In this research report, Broker
            Alarab examines the Dow Jones
            forecast for 2027, recent market
            performance, key technical reference
            levels and potential bullish,
            base and bearish scenarios.
          </Paragraph>

          <ForecastSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="forecast-overview"
        eyebrow="2027 Market Outlook"
        title="What Is the Dow Jones Forecast for 2027?"
      >
        <Paragraph>
          The Dow Jones outlook for 2027 is
          moderately positive under a scenario
          in which the US economy continues to
          expand, inflation moderates and major
          listed companies maintain resilient
          earnings growth.
        </Paragraph>

        <Paragraph>
          Based on the December 22, 2026
          closing level of 49,781.23 points,
          an illustrative base scenario places
          the index between{" "}
          <Strong>
            51,800 and 54,800 points
          </Strong>{" "}
          by the end of 2027.
        </Paragraph>

        <Paragraph>
          Stronger-than-expected economic and
          corporate performance could support
          higher valuations, while renewed
          inflation pressures or deteriorating
          earnings could result in a significant
          market correction.
        </Paragraph>

        <SubHeading>
          What is the Dow Jones Industrial Average?
        </SubHeading>

        <Paragraph>
          The Dow Jones Industrial Average is
          a price-weighted stock market index
          consisting of 30 prominent US
          companies across several industries.
          It is widely followed as a measure of
          the performance of established
          American corporations.
        </Paragraph>

        <Paragraph>
          Unlike market-capitalization-weighted
          indices, the Dow assigns greater
          influence to companies with higher
          individual share prices. As a result,
          its performance can differ considerably
          from that of the S&amp;P 500 or
          Nasdaq 100.
        </Paragraph>

        <Note
          title="DJIA, Dow Jones and US30"
          tone="blue"
        >
          DJIA is the abbreviation of the
          underlying Dow Jones Industrial
          Average. US30 is a common symbol
          used by online brokers for instruments
          linked to the index. Pricing and
          contract specifications may differ
          between brokers.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="performance-2026"
        eyebrow="Historical Market Performance"
        title="How Did the Dow Jones Perform in 2026?"
      >
        <Paragraph>
          Understanding the index's recent
          performance provides important
          context for assessing the Dow Jones
          forecast for 2027.
        </Paragraph>

        <Paragraph>
          The Dow ended 2024 at 42,544.22
          points and closed 2025 at 48,063.29,
          representing a calendar-year increase
          of approximately{" "}
          <Strong>
            {PERFORMANCE_2025}%
          </Strong>.
        </Paragraph>

        <Paragraph>
          During 2026, the index experienced
          substantial fluctuations and recorded
          a closing level of 54,349.12 points
          on August 5. By December 22, it had
          retreated to 49,781.23 points.
        </Paragraph>

        <PerformanceTable />

        <PerformanceChart />

        <Paragraph>
          Relative to the selected August
          closing level, the December 22 price
          represented a decline of approximately{" "}
          <Strong>
            {Math.abs(Number(AUGUST_CHANGE))}%
          </Strong>.
          Nevertheless, the index remained above
          its closing level at the end of 2025.
        </Paragraph>

        <Paragraph>
          These movements illustrate why a
          positive long-term market outlook does
          not necessarily translate into steady
          gains throughout the year. Investors
          should distinguish annual performance
          from the volatility experienced between
          individual reporting periods.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="analyst-forecasts"
        eyebrow="Wall Street Expectations"
        title="What Are Wall Street Analysts Predicting for the Dow Jones in 2027?"
      >
        <Paragraph>
          A November 2026 Reuters poll of
          market strategists, analysts and
          portfolio managers indicated that
          participants generally expected
          US stock prices to recover and
          advance through the end of 2027.
        </Paragraph>

        <Paragraph>
          The survey placed the median Dow
          Jones target at{" "}
          <Strong>53,800 points</Strong>,
          approximately 8.5% above the
          November 23 closing level.
        </Paragraph>

        <AnalystForecastPanel />

        <Paragraph>
          Compared with the more recent
          December 22 reference closing level,
          the same target implies an increase
          of approximately {TARGET_CHANGE}%.
          This calculation differs from the
          original survey percentage because
          the reference price has changed.
        </Paragraph>

        <SubHeading>
          What supports the positive Wall Street outlook?
        </SubHeading>

        <Paragraph>
          The constructive outlook reflects
          expectations that companies can
          continue generating profits despite
          uncertainty surrounding monetary
          policy and market valuations.
        </Paragraph>

        <Paragraph>
          However, economic growth alone does
          not guarantee higher equity prices.
          The market must also assess whether
          expected earnings growth is already
          reflected in current share prices.
        </Paragraph>

        <Note
          title="Understanding analyst price targets"
          tone="blue"
        >
          The 53,800-point figure is the median
          target from a particular survey.
          It should not be interpreted as a
          unanimous institutional forecast or
          a guaranteed closing level for 2027.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="fed-rates"
        eyebrow="Monetary Policy"
        title="How Will Federal Reserve Interest Rates Affect the Dow Jones in 2027?"
      >
        <Paragraph>
          Federal Reserve policy is likely
          to remain one of the most important
          variables influencing US stock market
          valuations in 2027.
        </Paragraph>

        <Paragraph>
          In its December 2026 economic
          projections, Federal Reserve
          participants reported median
          appropriate policy rates of 4.1%
          for the end of 2026 and 4.6%
          for the end of 2027.
        </Paragraph>

        <Paragraph>
          These projections suggest that
          investors should not assume that
          monetary easing will automatically
          support the equity market throughout
          2027.
        </Paragraph>

        <InterestRateImpact />

        <SubHeading>
          Why higher interest rates can pressure stock prices
        </SubHeading>

        <Paragraph>
          Higher policy rates can increase
          financing expenses for companies
          and reduce the present value of
          expected future cash flows.
        </Paragraph>

        <Paragraph>
          At the same time, higher yields on
          government bonds may provide an
          alternative to equities, particularly
          for investors seeking relatively
          predictable income.
        </Paragraph>

        <SubHeading>
          Would interest rate cuts support the Dow Jones?
        </SubHeading>

        <Paragraph>
          Lower rates can support share prices
          when they accompany declining
          inflation and stable economic growth.
          However, cuts introduced in response
          to a severe economic slowdown may
          coincide with deteriorating earnings
          and weaker equity markets.
        </Paragraph>

        <Paragraph>
          For a more detailed assessment of
          monetary policy expectations, see
          our{" "}
          <InternalLink
            href={LINKS.interestRates}
          >
            US interest rate forecast for 2027
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="us-economy"
        eyebrow="Economic Fundamentals"
        title="US Economic Growth and Inflation Outlook for 2027"
      >
        <Paragraph>
          The performance of the US economy
          has a direct influence on corporate
          revenue, investment activity, consumer
          spending and stock market valuations.
        </Paragraph>

        <Paragraph>
          The Federal Reserve's December 2026
          projections indicate continued economic
          expansion in 2027, alongside a decline
          in projected inflation and a modest
          increase in unemployment.
        </Paragraph>

        <EconomicProjectionsTable />

        <SubHeading>
          Economic growth
        </SubHeading>

        <Paragraph>
          Real GDP growth is projected to
          moderate from 2.9% in 2026 to 2.5%
          in 2027. If realized, continued
          expansion could help support business
          revenues and reduce the risk of
          widespread earnings deterioration.
        </Paragraph>

        <SubHeading>
          Inflation and household spending
        </SubHeading>

        <Paragraph>
          The median PCE inflation projection
          falls from 3.7% in 2026 to 2.4%
          in 2027. Lower inflation could improve
          household purchasing power and reduce
          some cost pressures facing businesses.
        </Paragraph>

        <Paragraph>
          However, if inflation remains above
          expectations, monetary policy could
          become more restrictive, potentially
          limiting the upside for major US
          equity indices.
        </Paragraph>

        <SubHeading>
          Employment conditions
        </SubHeading>

        <Paragraph>
          A relatively stable labour market
          may support consumer demand and
          economic activity. A more pronounced
          deterioration in employment would
          represent a downside risk to the
          current market outlook.
        </Paragraph>

        <Paragraph>
          Investors can follow upcoming
          inflation reports, employment data,
          GDP releases and Federal Reserve
          meetings through the{" "}
          <InternalLink
            href={LINKS.economicCalendar}
          >
            economic calendar
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="corporate-earnings"
        eyebrow="Fundamental Analysis"
        title="Corporate Earnings and Other Dow Jones Market Drivers"
      >
        <Paragraph>
          Corporate earnings are central to
          the Dow Jones outlook because the
          index reflects the share prices of
          its constituent companies rather
          than economic growth alone.
        </Paragraph>

        <Paragraph>
          Quarterly financial results,
          operating margins, management
          guidance and capital investment
          plans could determine whether the
          index meets or exceeds current
          analyst expectations.
        </Paragraph>

        <MarketDriversPanel />

        <SubHeading>
          Artificial intelligence and technology investment
        </SubHeading>

        <Paragraph>
          Ongoing investment in artificial
          intelligence, automation and digital
          infrastructure could improve
          productivity across several sectors.
        </Paragraph>

        <Paragraph>
          Nevertheless, investors will need
          to assess whether companies are
          generating sufficient returns from
          these investments. Higher capital
          expenditure without corresponding
          earnings growth could place pressure
          on valuations.
        </Paragraph>

        <SubHeading>
          The US dollar and international revenues
        </SubHeading>

        <Paragraph>
          Several Dow Jones constituents
          generate a substantial portion of
          their revenue outside the United
          States. Exchange rate movements can
          therefore affect reported financial
          results and the competitiveness of
          their products.
        </Paragraph>

        <Paragraph>
          A stronger dollar may reduce the
          translated value of overseas earnings,
          while a weaker dollar can provide
          a translation benefit for some
          multinational businesses.
        </Paragraph>

        <Paragraph>
          Read our{" "}
          <InternalLink
            href={LINKS.usdForecast}
          >
            US dollar forecast for 2027
          </InternalLink>{" "}
          for more context on currency-market
          developments.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="technical-analysis"
        eyebrow="Technical Outlook"
        title="Dow Jones Technical Analysis and Key Price Levels for 2027"
      >
        <Paragraph>
          From a technical perspective, the
          Dow Jones enters the 2027 outlook
          period close to the psychological
          50,000-point level following a
          retreat from substantially higher
          levels observed in August 2026.
        </Paragraph>

        <Paragraph>
          Selected historical closing levels
          provide useful reference points when
          assessing whether the market is
          recovering or experiencing renewed
          selling pressure.
        </Paragraph>

        <TechnicalLevelsPanel />

        <SubHeading>
          The 50,000-point level
        </SubHeading>

        <Paragraph>
          The 50,000-point area is a prominent
          psychological reference because
          investors frequently monitor major
          round-number levels across financial
          markets.
        </Paragraph>

        <Paragraph>
          Sustained trading above this area,
          accompanied by improving market
          breadth and earnings expectations,
          could indicate strengthening
          investor confidence.
        </Paragraph>

        <SubHeading>
          Higher price reference zones
        </SubHeading>

        <Paragraph>
          The 51,250 and 54,350 areas
          correspond approximately to selected
          historical closing levels during 2026.
          These zones may be useful when
          evaluating the strength of a
          potential market recovery.
        </Paragraph>

        <SubHeading>
          Lower price reference zone
        </SubHeading>

        <Paragraph>
          The area around 47,700 points
          corresponds to the December 15
          closing reference. Renewed weakness
          below this area could warrant further
          assessment of the broader market trend.
        </Paragraph>

        <Note
          title="Technical levels are not trade signals"
          tone="blue"
        >
          These reference zones are based on
          historical prices, not a live chart
          assessment or a validated trading
          strategy. Technical conditions may
          change considerably throughout 2027.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="forecast-scenarios"
        eyebrow="Market Forecast Scenarios"
        title="Dow Jones Price Prediction 2027: Bullish, Base and Bearish Scenarios"
      >
        <Paragraph>
          Rather than relying on a single
          price target, investors can examine
          several possible outcomes based on
          different economic, monetary policy
          and corporate earnings conditions.
        </Paragraph>

        <Paragraph>
          The following illustrative year-end
          scenarios use the December 22, 2026
          closing level of 49,781.23 points as
          their calculation reference.
        </Paragraph>

        <ForecastScenarios />

        <ScenarioRangeChart />

        <SubHeading>
          Base scenario: 51,800–54,800 points
        </SubHeading>

        <Paragraph>
          The base scenario assumes continued
          economic expansion, moderating
          inflation and reasonably resilient
          corporate earnings.
        </Paragraph>

        <Paragraph>
          This range includes the 53,800-point
          median target from the November
          Reuters survey. It represents an
          illustrative increase of approximately
          4% to 10% from the December 22
          reference close.
        </Paragraph>

        <SubHeading>
          Bullish scenario: 55,800–58,700 points
        </SubHeading>

        <Paragraph>
          A stronger market outcome could
          develop if corporate profits exceed
          expectations, productivity improves
          and inflation trends reduce pressure
          on equity valuations.
        </Paragraph>

        <Paragraph>
          Under these assumptions, the index
          could experience gains of approximately
          12% to 18% from the reference level.
          Achieving this outcome would depend
          on a combination of favorable
          fundamental developments.
        </Paragraph>

        <SubHeading>
          Bearish scenario: 42,300–45,800 points
        </SubHeading>

        <Paragraph>
          A negative outcome could become
          more plausible if inflation remains
          elevated, interest rates exceed
          expectations or corporate earnings
          weaken substantially.
        </Paragraph>

        <Paragraph>
          Under this illustrative scenario,
          the Dow could decline by approximately
          8% to 15%. More severe losses are
          also possible under adverse market
          conditions.
        </Paragraph>

        <Note
          title="How these ranges were calculated"
          tone="blue"
        >
          The ranges are rounded estimates
          derived by applying hypothetical
          percentage changes to the December
          22 closing level. They are not
          independent Wall Street forecasts
          and do not assign probabilities
          to individual outcomes.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="market-risks"
        eyebrow="Market Risk Assessment"
        title="What Could Cause the Dow Jones to Fall in 2027?"
      >
        <Paragraph>
          Although analyst expectations
          indicate potential upside, several
          economic and market risks could
          cause the Dow Jones to underperform
          during 2027.
        </Paragraph>

        <MarketRisksPanel />

        <Paragraph>
          A particularly challenging environment
          for equities could emerge if persistent
          inflation coincides with weakening
          economic activity. In such conditions,
          businesses may face higher operating
          costs while central banks have limited
          flexibility to support growth through
          easier monetary policy.
        </Paragraph>

        <Paragraph>
          Investors should also monitor
          developments in energy markets.
          Higher oil prices can increase
          transportation, manufacturing and
          household expenses, although their
          impact varies across industries.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink
            href={LINKS.oilForecast}
          >
            oil price forecast for 2027
          </InternalLink>{" "}
          provides additional context on
          energy-related risks.
        </Paragraph>

        <Paragraph>
          Even under a broadly constructive
          annual outlook, unexpected economic
          releases, earnings announcements
          and policy decisions may produce
          significant short-term market
          corrections.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="trading-us30"
        eyebrow="Index Trading"
        title="How Can Investors Trade the Dow Jones in 2027?"
      >
        <Paragraph>
          Investors can gain exposure to
          the Dow Jones through several
          financial instruments, including
          exchange-traded funds, index
          futures and contracts for difference.
        </Paragraph>

        <TradingMethodsPanel />

        <SubHeading>
          What is the US30 trading symbol?
        </SubHeading>

        <Paragraph>
          US30 is a widely used trading
          symbol for instruments associated
          with the Dow Jones Industrial
          Average.
        </Paragraph>

        <Paragraph>
          Depending on the broker and
          platform, similar instruments may
          be identified by symbols such as
          US30, DJ30, Wall Street 30 or
          other broker-specific names.
        </Paragraph>

        <Paragraph>
          Different instruments may have
          different contract sizes, minimum
          trade volumes, spreads, overnight
          financing costs and trading hours.
          Traders should review the actual
          instrument specifications before
          placing an order.
        </Paragraph>

        <SubHeading>
          Dow Jones trading hours
        </SubHeading>

        <Paragraph>
          The regular US stock market
          session generally operates between
          9:30 a.m. and 4:00 p.m. Eastern
          Time on trading days.
        </Paragraph>

        <Paragraph>
          Index futures and broker-provided
          CFDs may be available outside the
          regular stock exchange session.
          Trading availability and liquidity
          can differ significantly during
          extended hours.
        </Paragraph>

        <Paragraph>
          Explore our guide to{" "}
          <InternalLink
            href={LINKS.usMarketHours}
          >
            US stock market opening and closing times
          </InternalLink>{" "}
          or check different market sessions
          using the{" "}
          <InternalLink
            href={LINKS.marketHours}
          >
            market hours tool
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Choosing a Dow Jones trading broker
        </SubHeading>

        <Paragraph>
          Traders considering Dow Jones
          CFDs should compare broker
          regulation, index availability,
          contract specifications, spreads,
          financing fees and margin
          requirements.
        </Paragraph>

        <Paragraph>
          The following companies are drawn
          dynamically from the Broker Alarab
          index broker comparison database.
        </Paragraph>

        <IndexBrokerCards brokers={brokers} />

        <IndicesCTA />

        <Paragraph>
          Investors can also use the{" "}
          <InternalLink
            href={LINKS.compareAccounts}
          >
            trading account comparison tool
          </InternalLink>{" "}
          to examine differences between
          available account types and verify
          regulatory information through
          our{" "}
          <InternalLink
            href={LINKS.licenses}
          >
            financial regulation directory
          </InternalLink>
          .
        </Paragraph>

        <Note
          title="Leverage and index trading risk"
          tone="blue"
        >
          Leveraged index trading can result
          in substantial losses even when
          the longer-term market outlook
          is positive. A forecast is not
          a substitute for understanding
          contract specifications, position
          exposure and margin requirements.
          Learn more about the{" "}
          <InternalLink
            href={LINKS.leverage}
          >
            risks of high leverage
          </InternalLink>
          .
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Dow Jones Forecast 2027 – Frequently Asked Questions"
      >
        <FAQItem question="What is the Dow Jones forecast for 2027?">
          A Reuters survey published in
          November 2026 placed the median
          end-of-2027 Dow Jones forecast at
          53,800 points. Broker Alarab's
          illustrative base scenario ranges
          from 51,800 to 54,800 points.
          Actual market performance may
          differ substantially.
        </FAQItem>

        <FAQItem question="Will the Dow Jones rise in 2027?">
          The outlook is moderately positive
          under assumptions of continued
          economic expansion and resilient
          earnings. However, higher inflation,
          restrictive monetary policy and
          weaker economic activity could
          result in falling stock prices.
        </FAQItem>

        <FAQItem question="Could the Dow Jones reach 55,000 points in 2027?">
          A level of 55,000 points is possible
          under favorable market conditions.
          Reaching or maintaining that level
          would depend on corporate earnings,
          valuations, economic growth and
          investor confidence.
        </FAQItem>

        <FAQItem question="Could the Dow Jones reach 60,000 points in 2027?">
          While such an outcome cannot be
          ruled out, 60,000 points is above
          the Reuters median forecast and
          the illustrative bullish range
          presented in this report.
          It would require a stronger
          increase from the December 2026
          reference level.
        </FAQItem>

        <FAQItem question="What is the bearish Dow Jones forecast for 2027?">
          An illustrative bearish scenario
          places the index between 42,300
          and 45,800 points, based on
          hypothetical declines of 8%
          to 15% from the December 22,
          2026 reference close.
          Losses outside this range are
          also possible.
        </FAQItem>

        <FAQItem question="Is US30 the same as the Dow Jones?">
          US30 commonly refers to a trading
          instrument linked to the Dow Jones
          Industrial Average. However, the
          broker's instrument price, financing
          fees and contract specifications
          may differ from the underlying
          cash index.
        </FAQItem>

        <FAQItem question="How do Federal Reserve interest rates affect the Dow Jones?">
          Interest rate changes influence
          corporate borrowing costs, equity
          valuations, Treasury yields and
          investor demand for risk assets.
          Their actual impact depends on
          economic conditions and whether
          the policy decision was already
          anticipated by the market.
        </FAQItem>

        <FAQItem question="Is trading the Dow Jones suitable for beginners?">
          Dow Jones instruments can involve
          considerable volatility, especially
          leveraged CFDs and futures.
          Beginners should understand
          contract sizes, trading costs,
          margin requirements and the
          possibility of substantial losses
          before using these instruments.
        </FAQItem>

        <FAQItem question="Can I trade the Dow Jones on MetaTrader 4 or MetaTrader 5?">
          Many online brokers offer
          Dow-related instruments through
          MetaTrader platforms. Availability
          depends on the broker, account
          type, legal entity and the
          client's country of residence.
        </FAQItem>

        <FAQItem question="What are the best brokers for trading the Dow Jones?">
          There is no single broker that
          is suitable for every trader.
          Regulation, US30 contract
          specifications, spreads, financing
          fees, platform availability and
          execution conditions should all
          be considered. Visit our{" "}
          <InternalLink
            href={LINKS.indicesBrokers}
          >
            index trading broker comparison
          </InternalLink>{" "}
          to review available options.
        </FAQItem>

        <div className="mt-8 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:p-6">
          <div className="mb-3 flex items-center gap-2.5">
            <BarChart3
              size={23}
              className="shrink-0 text-[#176ac8]"
            />

            <h3 className="!m-0 text-sm font-black text-[#102747] sm:text-lg">
              Broker Alarab Research Outlook
            </h3>
          </div>

          <p className="!m-0 text-[13px] leading-7 text-slate-700 sm:text-[14px] sm:leading-8">
            The Dow Jones forecast for
            2027 indicates potential upside
            if the US economy continues
            expanding and corporate earnings
            remain resilient. The 53,800-point
            Wall Street survey target provides
            a useful reference, while
            monetary policy, inflation and
            valuations remain important
            sources of uncertainty.
            Market expectations should be
            reassessed as new economic
            and financial data becomes
            available throughout the year.
          </p>
        </div>

        <div className="my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div>
            <div className="text-[13px] font-black text-amber-900">
              Research and Risk Disclaimer
            </div>

            <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-xs">
              This article is provided for
              informational and educational
              purposes. Market forecasts,
              price ranges and technical
              references are subject to
              change and should not be
              considered personalized
              investment advice or
              recommendations to buy or
              sell financial instruments.
              Past performance does not
              guarantee future results.
            </p>
          </div>
        </div>

        <RelatedArticles />

        <SourcesPanel />
      </ArticleSection>
    </ArticleLayout>
  );
}