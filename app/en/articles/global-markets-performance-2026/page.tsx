import type { ReactNode } from "react";
import Link from "next/link";

import {
  Activity,
  ArrowRight,
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Globe2,
  Scale,
  Landmark,
  Droplets,
  CalendarDays,
  Bitcoin,
  CheckCircle2,
  BookOpen,
  ExternalLink,
  Layers3,
  Target,
  Clock3,
  Percent,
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

const SLUG = "global-markets-performance-2026";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/articles";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Global Financial Markets in 2026: Winners and Losers",

  seoTitle: "Financial Markets in 2026: Winners and Losers",

  shortTitle: "Global Markets Review 2026",

  description:
    "Explore global financial market performance in 2026, including the biggest winners and losers across gold, oil, the US dollar, stocks, bonds and cryptocurrencies, with key economic events and insights for 2027.",

  subcategory: CATEGORY,

  articleType: "Annual Financial Markets Review",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-31",

  modified: "2026-12-31",

  heroAlt:
    "Global financial markets performance in 2026 comparing gold, crude oil, the US dollar, stock indices, bonds and cryptocurrencies",

  heroCaption:
    "Global financial markets experienced sharply contrasting performances in 2026 amid monetary tightening, energy supply disruptions and technology sector volatility.",
};

/* =========================================================
   DATA STATUS

   Fixed historical reference dates for the 2026 market review.
========================================================= */

const REPORT = {
  year: 2026,

  dataDate: "December 30, 2026",

  gulfDataDate: "December 4, 2026",

};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  dowForecast:
    "/en/articles/dow-jones-forecast-2027",

  eurusdForecast:
    "/en/articles/eur-usd-forecast-2027",

  oilDollar:
    "/en/articles/oil-prices-us-dollar-relationship",

  oilInventories:
    "/en/articles/us-oil-inventories-impact-on-prices",

  naturalGas:
    "/en/articles/factors-affecting-natural-gas-prices",

  vix:
    "/en/articles/vix-volatility-index",

  goldFed:
    "/en/articles/gold-reaction-fed-decisions",

  goldSilver:
    "/en/articles/gold-silver-ratio",

  us30:
    "/en/articles/how-to-trade-us30",

  fundamentalAnalysis:
    "/en/articles/what-is-fundamental-analysis",

  technicalAnalysis:
    "/en/articles/what-is-technical-analysis",

  riskManagement:
    "/en/articles/forex-risk-money-management",

  calendar:
    "/en/tools/economic-calendar",

  articles:
    "/en/articles",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    id: "reuters-markets",

    title:
      "Reuters – Global Financial Markets Year-End Review 2026",

    url:
      "https://www.investing.com/news/economy-news/markets-in-2026-bombs-bonds-and-bots-5107292",
  },
  {
    id: "reuters-oil",

    title:
      "Reuters / Euronext – Brent and WTI Crude Oil Settlements, December 30, 2026",

    url:
      "https://live.euronext.com/en/financial-news/oil-down-3-us-inventories-rise-prices-still-sharply-year",
  },
  {
    id: "reuters-fx",

    title:
      "Reuters – US Dollar and Major Currency Performance, December 30, 2026",

    url:
      "https://www.reuters.com/world/africa/dollar-perched-near-22-month-high-ahead-fed-minutes-2026-12-30/",
  },
  {
    id: "ap",

    title:
      "Associated Press – US Stock Market Index Closing Levels, December 30, 2026",

    url:
      "https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-wednesday-12302026-139269383",
  },
  {
    id: "spglobal",

    title:
      "S&P Dow Jones Indices – Index Performance and Returns",

    url:
      "https://www.spglobal.com/spdji/en/indices/equity/sp-500/",
  },
  {
    id: "fed",

    title:
      "Federal Reserve – Historical Federal Funds Rate Decisions",

    url:
      "https://www.federalreserve.gov/monetarypolicy/openmarket.htm",
  },
  {
    id: "ecb",

    title:
      "European Central Bank – Monetary Policy Decisions, December 2026",

    url:
      "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html",
  },
  {
    id: "ecb-2025",

    title:
      "European Central Bank – Monetary Policy Decisions, December 2025",

    url:
      "https://www.ecb.europa.eu/press/pr/date/2025/html/ecb.mp251218~58b0e415a6.en.html",
  },
  {
    id: "gcc",

    title:
      "Coast Investment & Development – GCC Market Performance Through December 4, 2026",

    url:
      "https://www.coast.com.kw/wp-content/uploads/2026/12/Coast-Global-Markets-Performance-YTD-04-Dec-2026.pdf",
  },
  {
    id: "bitcoin",

    title:
      "Bitcoin Magazine – Bitcoin Market Performance, December 30, 2026",

    url:
      "https://bitcoinmagazine.com/markets/bitcoin-price-holds-near-48600",
  },
  {
    id: "ethereum",

    title:
      "CoinGecko – Ethereum Historical Price Data",

    url:
      "https://www.coingecko.com/en/coins/ethereum/historical_data",
  },
  {
    id: "eia",

    title:
      "US Energy Information Administration – Daily Energy Prices",

    url:
      "https://www.eia.gov/Todayinenergy/prices.php",
  },
  {
    id: "natural-gas",

    title:
      "Business Recorder – US Natural Gas Futures Performance in Late December",

    url:
      "https://www.brecorder.com/news/40455903/us-natgas-prices-lower-on-mild-weather-outlook",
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

  tags: [
    "Global Markets 2026",
    "Financial Markets Review",
    "Asset Class Performance",
    "Gold Prices",
    "Crude Oil",
    "US Dollar",
    "Stock Markets",
    "Federal Reserve",
    "Bitcoin",
    "Market Outlook 2027",
  ],

  keywords: [
    "global financial markets performance 2026",
    "financial markets winners and losers 2026",
    "2026 financial markets review",
    "2026 market performance",
    "global markets year in review 2026",
    "best performing assets in 2026",
    "worst performing assets in 2026",
    "gold performance 2026",
    "oil price performance 2026",
    "US dollar performance 2026",
    "stock market performance 2026",
    "S&P 500 performance 2026",
    "Dow Jones performance 2026",
    "Nasdaq performance 2026",
    "Asian stock markets performance 2026",
    "GCC stock market performance 2026",
    "Bitcoin performance 2026",
    "Federal Reserve interest rates 2026",
    "asset class returns 2026",
    "financial markets outlook 2027",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Global Financial Markets",
    },
    {
      "@type": "Thing",
      name: "Asset Class Performance",
    },
    {
      "@type": "Thing",
      name: "Stock Market Indices",
    },
    {
      "@type": "Thing",
      name: "Gold Prices",
    },
    {
      "@type": "Thing",
      name: "Crude Oil Prices",
    },
    {
      "@type": "Thing",
      name: "United States Dollar",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Government Bonds",
    },
    {
      "@type": "Thing",
      name: "Bitcoin",
    },
  ],

  sources: SOURCES.filter((source) => source.id === "reuters-markets" || source.title.includes("S&P Dow Jones Indices")).map(({ title, url }) => ({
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
    id: "market-overview",
    label: "2026 Global Markets Overview",
  },
  {
    id: "winners-losers",
    label: "Best and Worst Performing Assets",
  },
  {
    id: "precious-metals",
    label: "Gold and Silver Performance",
  },
  {
    id: "energy-markets",
    label: "Oil and Natural Gas Markets",
  },
  {
    id: "currency-markets",
    label: "US Dollar and Forex Markets",
  },
  {
    id: "us-stock-markets",
    label: "US Stock Market Performance",
  },
  {
    id: "international-stock-markets",
    label: "European and Asian Stock Markets",
  },
  {
    id: "gcc-stock-markets",
    label: "GCC Stock Market Performance",
  },
  {
    id: "crypto-markets",
    label: "Bitcoin and Cryptocurrencies",
  },
  {
    id: "central-banks",
    label: "Central Banks and Interest Rates",
  },
  {
    id: "bond-markets",
    label: "US Treasury Bond Markets",
  },
  {
    id: "annual-timeline",
    label: "Major Market Events in 2026",
  },
  {
    id: "market-drivers",
    label: "What Drove Market Performance?",
  },
  {
    id: "market-lessons",
    label: "Key Lessons From 2026",
  },
  {
    id: "outlook-2027",
    label: "What Markets Are Watching in 2027",
  },
  {
    id: "methodology",
    label: "Performance Data Methodology",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   MAIN PERFORMANCE DATA

   Values are YTD price changes, not total returns.
========================================================= */

type MarketAsset = {
  id: string;
  name: string;
  symbol: string;
  category: string;
  change: number;
  approximate?: boolean;
  latest: string;
  basis: string;
  source: string;
};

const MARKET_DATA: MarketAsset[] = [
  {
    id: "brent",
    name: "Brent Crude Oil",
    symbol: "Brent",
    category: "Energy",
    change: 43,
    approximate: true,
    latest: "$87.03",
    basis: "Futures settlement",
    source: "reuters-oil",
  },
  {
    id: "wti",
    name: "WTI Crude Oil",
    symbol: "WTI",
    category: "Energy",
    change: 33,
    approximate: true,
    latest: "$76.36",
    basis: "Futures settlement",
    source: "reuters-oil",
  },
  {
    id: "stoxx",
    name: "STOXX Europe 600",
    symbol: "STOXX 600",
    category: "Equities",
    change: 12,
    approximate: true,
    latest: "—",
    basis: "Equity index",
    source: "reuters-markets",
  },
  {
    id: "dxy",
    name: "US Dollar Index",
    symbol: "DXY",
    category: "Currencies",
    change: 9,
    approximate: true,
    latest: "106.92",
    basis: "Intraday observation",
    source: "reuters-fx",
  },
  {
    id: "sp500",
    name: "S&P 500",
    symbol: "SPX",
    category: "Equities",
    change: 7.1,
    latest: "7,331.44",
    basis: "Price index close",
    source: "ap",
  },
  {
    id: "world-stocks",
    name: "Global Equities",
    symbol: "MSCI ACWI",
    category: "Equities",
    change: 7,
    approximate: true,
    latest: "—",
    basis: "Global equity index",
    source: "reuters-markets",
  },
  {
    id: "russell",
    name: "Russell 2000",
    symbol: "RUT",
    category: "Equities",
    change: 6.6,
    latest: "2,645.17",
    basis: "Price index close",
    source: "ap",
  },
  {
    id: "nasdaq",
    name: "Nasdaq Composite",
    symbol: "NASDAQ Composite",
    category: "Equities",
    change: 6.4,
    latest: "24,729.82",
    basis: "Price index close",
    source: "ap",
  },
  {
    id: "dow",
    name: "Dow Jones Industrial Average",
    symbol: "DJIA",
    category: "Equities",
    change: 4,
    latest: "49,962.51",
    basis: "Price index close",
    source: "ap",
  },
  {
    id: "eurusd",
    name: "Euro Against US Dollar",
    symbol: "EUR/USD",
    category: "Currencies",
    change: -9.5,
    approximate: true,
    latest: "1.0604",
    basis: "Intraday observation",
    source: "reuters-fx",
  },
  {
    id: "china",
    name: "CSI 300",
    symbol: "CSI 300",
    category: "Equities",
    change: -17,
    approximate: true,
    latest: "—",
    basis: "Equity index",
    source: "reuters-markets",
  },
  {
    id: "gold",
    name: "Gold",
    symbol: "XAU/USD",
    category: "Metals",
    change: -18,
    approximate: true,
    latest: "$3,580",
    basis: "Approximate market price",
    source: "reuters-markets",
  },
  {
    id: "silver",
    name: "Silver",
    symbol: "XAG/USD",
    category: "Metals",
    change: -40,
    approximate: true,
    latest: "—",
    basis: "Approximate price change",
    source: "reuters-markets",
  },
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC/USD",
    category: "Cryptocurrencies",
    change: -44.5,
    latest: "$48,576",
    basis: "Coinbase spot observation",
    source: "bitcoin",
  },
];

/* =========================================================
   US STOCK INDICES
========================================================= */

const US_INDICES = [
  {
    name: "S&P 500",
    symbol: "SPX",
    previousClose: 6845.5,
    latestClose: 7331.44,
  },
  {
    name: "Dow Jones Industrial Average",
    symbol: "DJIA",
    previousClose: 48063.29,
    latestClose: 49962.51,
  },
  {
    name: "Nasdaq Composite",
    symbol: "NASDAQ Composite",
    previousClose: 23241.99,
    latestClose: 24729.82,
  },
  {
    name: "Russell 2000",
    symbol: "RUT",
    previousClose: 2481.9,
    latestClose: 2645.17,
  },
];

/* =========================================================
   GCC MARKET DATA

   Separate observation date: December 4, 2026.
========================================================= */

const GCC_MARKETS = [
  {
    country: "Oman",
    symbol: "MSX",
    change: 24.4,
    drawdown: -15.7,
  },
  {
    country: "Dubai",
    symbol: "DFM",
    change: 11.8,
    drawdown: -21.9,
  },
  {
    country: "Abu Dhabi",
    symbol: "ADX",
    change: 1.4,
    drawdown: -12.7,
  },
  {
    country: "Saudi Arabia",
    symbol: "TASI",
    change: -2.8,
    drawdown: -18.6,
  },
  {
    country: "Kuwait",
    symbol: "All Share",
    change: -3.8,
    drawdown: -7.5,
  },
  {
    country: "Qatar",
    symbol: "DSM",
    change: -4.2,
    drawdown: -25.3,
  },
  {
    country: "Bahrain",
    symbol: "BSE",
    change: -13.2,
    drawdown: -13.6,
  },
];

/* =========================================================
   CENTRAL BANK DATA
========================================================= */

const CENTRAL_BANKS = [
  {
    name: "US Federal Reserve",
    shortName: "Fed",
    before: "3.50% – 3.75%",
    after: "4.00% – 4.25%",
    change: 50,
    type: "Federal funds target range",
  },
  {
    name: "European Central Bank",
    shortName: "ECB",
    before: "2.00%",
    after: "2.75%",
    change: 75,
    type: "Deposit facility rate",
  },
];

/* =========================================================
   HELPERS
========================================================= */

function formatNumber(
  value: number,
  decimals = 2
) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function calculateReturn(
  previous: number,
  current: number
) {
  return (
    ((current - previous) / previous) * 100
  );
}

function formatChange(value: number) {
  return `${value > 0 ? "+" : ""}${Number(
    value.toFixed(2)
  )}%`;
}

function getMarketAsset(id: string) {
  return MARKET_DATA.find(
    (item) => item.id === id
  );
}

/* =========================================================
   REUSABLE COMPONENTS
========================================================= */

function ArticleLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-semibold !text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function SourceLink({
  children,
}: {
  id: string;
  children?: ReactNode;
}) {
  return <>{children ?? null}</>;
}

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div
      dir="ltr"
      className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] font-bold leading-7 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
          {footnote}
        </div>
      )}
    </div>
  );
}

function DataTable({
  headers,
  rows,
  minWidth,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div
      dir="ltr"
      className="overflow-x-auto rounded-xl border border-slate-200 bg-white"
    >
      <table
        className="!m-0 w-full border-collapse"
        style={
          minWidth
            ? { minWidth }
            : undefined
        }
      >
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header, index) => (
              <th
                key={index}
                scope="col"
                className={`px-2.5 py-3.5 !text-[12px] font-bold leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
                  index === 0
                    ? "!text-left"
                    : "!text-center"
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
              className="border-t border-slate-200 even:bg-slate-50"
            >
              {row.map((cell, index) => (
                <td
                  key={index}
                  className={`px-2.5 py-3.5 align-middle !text-[12px] leading-6 !text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    index === 0
                      ? "!text-left font-semibold"
                      : "!text-center"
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
  );
}

function ChangeValue({
  value,
  approximate = false,
}: {
  value: number;
  approximate?: boolean;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap font-bold tabular-nums ${
        value > 0
          ? "text-emerald-700"
          : value < 0
            ? "text-red-600"
            : "text-slate-600"
      }`}
    >
      {approximate ? "≈ " : ""}
      {formatChange(value)}
    </span>
  );
}

function MarketName({
  name,
  symbol,
}: {
  name: string;
  symbol: string;
}) {
  return (
    <div>
      <div className="font-bold text-[#102747]">
        {name}
      </div>

      <div className="mt-0.5 text-left text-[10px] font-semibold text-slate-500 sm:text-xs">
        {symbol}
      </div>
    </div>
  );
}

/* =========================================================
   REPORT DATE
========================================================= */

function ReportStatus() {
  return (
    <div className="my-5 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-3.5 sm:p-5">
      <Clock3
        size={21}
        className="mt-0.5 shrink-0 text-blue-700"
      />

      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-bold text-blue-900 sm:text-[15px]">
          Report Reference Period
        </div>

        <p className="!mb-0 !mt-1 text-[12px] leading-7 text-slate-700 sm:text-[14px]">
          This report examines financial market performance
          during 2026 using available data through {REPORT.dataDate},
          with GCC equity market figures through {REPORT.gulfDataDate}.
          Performance figures reflect price changes according to
          the observation dates, sources and methodologies specified
          for each asset, and do not necessarily represent
          the final trading session of the calendar year.
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   KEY PERFORMANCE CARDS
========================================================= */

function MarketSummaryCards() {
  const cards = [
    {
      asset: getMarketAsset("brent"),
      icon: <Droplets size={23} />,
    },
    {
      asset: getMarketAsset("dxy"),
      icon: <DollarSign size={23} />,
    },
    {
      asset: getMarketAsset("sp500"),
      icon: <BarChart3 size={23} />,
    },
    {
      asset: getMarketAsset("gold"),
      icon: <Layers3 size={23} />,
    },
    {
      asset: getMarketAsset("silver"),
      icon: <Activity size={23} />,
    },
    {
      asset: getMarketAsset("bitcoin"),
      icon: <Bitcoin size={23} />,
    },
  ];

  return (
    <Panel
      title="2026 Financial Markets at a Glance"
      icon={<Activity size={22} />}
      footnote={`Year-to-date price changes based on available market data through ${REPORT.dataDate}.`}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3 lg:gap-3">
        {cards.map(({ asset, icon }) => {
          if (!asset) return null;

          return (
            <div
              key={asset.id}
              className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  {icon}
                </div>

                {asset.change > 0 ? (
                  <TrendingUp
                    size={19}
                    className="shrink-0 text-emerald-600"
                  />
                ) : (
                  <TrendingDown
                    size={19}
                    className="shrink-0 text-red-600"
                  />
                )}
              </div>

              <div className="mt-3 text-[13px] font-semibold text-[#102747] sm:text-[16px]">
                {asset.name}
              </div>

              <div className="mt-2 text-xl sm:text-3xl">
                <ChangeValue
                  value={asset.change}
                  approximate={asset.approximate}
                />
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
                2026 YTD Performance
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   PERFORMANCE RANKING CHART
========================================================= */

function MarketPerformanceChart() {
  const data = [...MARKET_DATA].sort(
    (a, b) => b.change - a.change
  );

  const maxValue = Math.max(
    50,
    ...data.map((item) =>
      Math.abs(item.change)
    )
  );

  return (
    <Panel
      title="2026 Asset Class Performance Ranking"
      icon={<BarChart3 size={22} />}
      footnote="Selected price changes across major financial markets. The comparison excludes total investment returns and uses different observation times for some market benchmarks."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-center gap-4 border-b border-slate-100 pb-3 text-[11px] font-semibold text-slate-600 sm:text-xs">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-emerald-600" />
            Positive Performance
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-red-500" />
            Negative Performance
          </span>
        </div>

        <div className="space-y-3.5">
          {data.map((item) => {
            const positive = item.change >= 0;

            const width =
              (Math.abs(item.change) / maxValue) *
              50;

            return (
              <div key={item.id}>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <div className="text-[12px] font-semibold text-[#102747] sm:text-[14px]">
                    {item.name}
                  </div>

                  <div className="text-[12px] sm:text-[14px]">
                    <ChangeValue
                      value={item.change}
                      approximate={item.approximate}
                    />
                  </div>
                </div>

                <div
                  dir="ltr"
                  className="relative h-5 overflow-hidden rounded-md bg-slate-100 sm:h-6"
                >
                  <div className="absolute inset-y-0 left-1/2 z-10 w-px bg-slate-400" />

                  <div
                    className={`absolute inset-y-0 rounded-sm ${
                      positive
                        ? "bg-emerald-600"
                        : "bg-red-500"
                    }`}
                    style={
                      positive
                        ? {
                            left: "50%",
                            width: `${width}%`,
                          }
                        : {
                            right: "50%",
                            width: `${width}%`,
                          }
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div
          dir="ltr"
          className="mt-4 grid grid-cols-3 text-[10px] font-semibold tabular-nums text-slate-500 sm:text-xs"
        >
          <div className="text-left">
            -{maxValue}%
          </div>

          <div className="text-center">
            0%
          </div>

          <div className="text-right">
            +{maxValue}%
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   WINNERS AND LOSERS
========================================================= */

function WinnersLosers() {
  const winners = MARKET_DATA
    .filter((item) => item.change > 0)
    .sort((a, b) => b.change - a.change)
    .slice(0, 3);

  const losers = MARKET_DATA
    .filter((item) => item.change < 0)
    .sort((a, b) => a.change - b.change)
    .slice(0, 3);

  return (
    <div className="my-6 grid gap-3 md:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50/60">
        <div className="flex items-center gap-2 bg-emerald-700 px-4 py-3.5 text-white">
          <TrendingUp
            size={22}
            className="shrink-0"
          />

          <h3 className="!m-0 !text-[15px] font-bold !text-white sm:!text-[17px]">
            Top Performing Assets
          </h3>
        </div>

        <div className="space-y-2.5 p-3 sm:p-4">
          {winners.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-white p-3.5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 font-bold text-emerald-700">
                {index + 1}
              </div>

              <div className="min-w-0 flex-1">
                <MarketName
                  name={item.name}
                  symbol={item.symbol}
                />
              </div>

              <div className="text-base sm:text-lg">
                <ChangeValue
                  value={item.change}
                  approximate={item.approximate}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-red-200 bg-red-50/60">
        <div className="flex items-center gap-2 bg-red-700 px-4 py-3.5 text-white">
          <TrendingDown
            size={22}
            className="shrink-0"
          />

          <h3 className="!m-0 !text-[15px] font-bold !text-white sm:!text-[17px]">
            Worst Performing Assets
          </h3>
        </div>

        <div className="space-y-2.5 p-3 sm:p-4">
          {losers.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-red-100 bg-white p-3.5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 font-bold text-red-700">
                {index + 1}
              </div>

              <div className="min-w-0 flex-1">
                <MarketName
                  name={item.name}
                  symbol={item.symbol}
                />
              </div>

              <div className="text-base sm:text-lg">
                <ChangeValue
                  value={item.change}
                  approximate={item.approximate}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FULL PERFORMANCE TABLE
========================================================= */

function FullPerformanceTable() {
  const data = [...MARKET_DATA].sort(
    (a, b) => b.change - a.change
  );

  return (
    <Panel
      title="Global Financial Market Performance in 2026"
      icon={<Scale size={22} />}
      footnote="A dash indicates that a comparable price observation has not been included. The ≈ symbol identifies approximate changes."
    >
      <DataTable
        minWidth={500}
        headers={[
          "Asset or Index",
          "Market",
          "Latest Price",
          "2026 Performance",
        ]}
        rows={data.map((item) => [
          <MarketName
            name={item.name}
            symbol={item.symbol}
          />,

          item.category,

          <span className="tabular-nums">
            {item.latest}
          </span>,

          <ChangeValue
            value={item.change}
            approximate={item.approximate}
          />,

        ])}
      />
    </Panel>
  );
}

/* =========================================================
   US INDICES TABLE
========================================================= */

function USIndicesTable() {
  return (
    <Panel
      title="US Stock Market Performance: 2025 Close vs. December 30, 2026"
      icon={<BarChart3 size={22} />}
      footnote={
        <>
          End-2025 index levels are derived
          by subtracting the reported annual
          point change from the December 30,
          2026 close published by{" "}
          <SourceLink id="ap">
            Associated Press
          </SourceLink>.
          Performance represents price returns
          and excludes dividends.
        </>
      }
    >
      <DataTable
        minWidth={520}
        headers={[
          "Index",
          "2025 Close",
          "Dec. 30, 2026",
          "Price Return",
        ]}
        rows={US_INDICES.map((item) => [
          <MarketName
            name={item.name}
            symbol={item.symbol}
          />,

          <span className="tabular-nums">
            {formatNumber(item.previousClose)}
          </span>,

          <span className="tabular-nums">
            {formatNumber(item.latestClose)}
          </span>,

          <ChangeValue
            value={calculateReturn(
              item.previousClose,
              item.latestClose
            )}
          />,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   GCC MARKET TABLE
========================================================= */

function GCCPerformanceTable() {
  return (
    <Panel
      title="GCC Stock Market Performance in 2026"
      icon={<Globe2 size={22} />}
      footnote={
        <>
          Source:{" "}
          <SourceLink id="gcc">
            Coast Investment & Development
          </SourceLink>.
          Data through {REPORT.gulfDataDate}.
          Local-currency price-index returns
          excluding dividends. These figures represent performance through the stated reference date rather than full calendar-year returns.
        </>
      }
    >
      <DataTable
        headers={[
          "Market",
          "Index",
          "YTD Return",
          "Max. Drawdown",
        ]}
        rows={GCC_MARKETS.map((item) => [
          item.country,

          <span className="font-semibold text-[#176ac8]">
            {item.symbol}
          </span>,

          <ChangeValue
            value={item.change}
          />,

          <ChangeValue
            value={item.drawdown}
          />,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   FED INTEREST RATE TIMELINE
========================================================= */

function FederalReserveRates() {
  const steps = [
    {
      date: "Start of 2026",
      rate: "3.50% – 3.75%",
      change: "Starting Target Range",
    },
    {
      date: "September 17, 2026",
      rate: "3.75% – 4.00%",
      change: "25 bps Rate Increase",
    },
    {
      date: "December 10, 2026",
      rate: "4.00% – 4.25%",
      change: "25 bps Rate Increase",
    },
  ];

  return (
    <Panel
      title="Federal Reserve Interest Rate Changes in 2026"
      icon={<Landmark size={22} />}
      footnote={
        <>
          Effective dates according to the
          official Federal Reserve historical
          interest rate record.{" "}
          <SourceLink id="fed" />
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-3">
        {steps.map((item, index) => (
          <div
            key={item.date}
            className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5"
          >
            <div className="text-[12px] font-semibold text-slate-500 sm:text-[13px]">
              {item.date}
            </div>

            <div className="my-3 whitespace-nowrap text-lg font-bold text-[#102747] sm:text-xl">
              {item.rate}
            </div>

            <div
              className={`rounded-lg px-2.5 py-2 text-[11px] font-semibold leading-6 sm:text-xs ${
                index === 0
                  ? "bg-slate-100 text-slate-600"
                  : "bg-amber-50 text-amber-800"
              }`}
            >
              {item.change}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">
        <div className="text-3xl font-bold text-[#176ac8]">
          +50 bps
        </div>

        <div className="mt-1 text-[12px] font-semibold text-[#102747] sm:text-[14px]">
          Total Increase During 2026
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   CENTRAL BANKS COMPARISON
========================================================= */

function CentralBanksTable() {
  return (
    <Panel
      title="US and Euro Area Interest Rate Comparison"
      icon={<Landmark size={22} />}
      footnote="The Federal Reserve target range and ECB deposit facility rate are different monetary policy instruments."
    >
      <DataTable
        minWidth={470}
        headers={[
          "Central Bank",
          "Start of 2026",
          "December 2026",
          "Net Change",
        ]}
        rows={CENTRAL_BANKS.map((item) => [
          <div>
            <div>{item.name}</div>

            <div className="mt-1 text-[10px] font-normal text-slate-500 sm:text-xs">
              {item.type}
            </div>
          </div>,

          <span className="inline-block whitespace-nowrap">
            {item.before}
          </span>,

          <span className="inline-block whitespace-nowrap">
            {item.after}
          </span>,

          <span className="font-bold text-amber-700">
            +{item.change} bps
          </span>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   ANNUAL TIMELINE
========================================================= */

function AnnualTimeline() {
  const events = [
    {
      quarter: "First Quarter",

      period: "January – March",

      title: "Energy Disruptions and Metals Rally",

      text:
        "Gold reached record levels early in the year amid rising uncertainty. Subsequent energy supply disruptions increased concerns over crude oil availability and the inflation outlook.",

      icon: <Droplets size={23} />,
    },
    {
      quarter: "Second Quarter",

      period: "April – June",

      title: "Energy Shock and Diverging Equity Markets",

      text:
        "High energy costs remained a major concern while parts of Asian equity markets benefited from semiconductor demand and investment in artificial intelligence infrastructure.",

      icon: <BarChart3 size={23} />,
    },
    {
      quarter: "Third Quarter",

      period: "July – September",

      title: "Monetary Tightening Returns",

      text:
        "The Federal Reserve raised its target interest rate range by 25 basis points in September, drawing renewed attention to inflation, financing conditions and asset valuations.",

      icon: <Landmark size={23} />,
    },
    {
      quarter: "Fourth Quarter",

      period: "October – December",

      title: "Technology, Metals and Crypto Volatility",

      text:
        "Technology and digital asset markets experienced significant volatility, precious metals remained below their earlier peaks, and both the Federal Reserve and ECB raised rates in December.",

      icon: <Activity size={23} />,
    },
  ];

  return (
    <Panel
      title="2026 Financial Markets Timeline"
      icon={<CalendarDays size={22} />}
      footnote="Quarterly summary of major economic themes. It is not an exhaustive chronology of every market event."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {events.map((item) => (
          <div
            key={item.quarter}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[#e1b95c]">
                {item.icon}
              </div>

              <div>
                <div className="text-[15px] font-bold text-[#102747]">
                  {item.quarter}
                </div>

                <div className="text-xs text-slate-500">
                  {item.period}
                </div>
              </div>
            </div>

            <h4 className="!mb-2 !mt-4 !text-[14px] font-bold !text-[#176ac8] sm:!text-base">
              {item.title}
            </h4>

            <p className="!m-0 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET DRIVERS
========================================================= */

function MarketDrivers() {
  const items = [
    {
      icon: <Droplets size={23} />,
      title: "Energy Supply Disruptions",
      description:
        "Production and transportation risks supported crude oil prices and renewed concerns about inflation.",
    },
    {
      icon: <Landmark size={23} />,
      title: "Monetary Tightening",
      description:
        "Higher interest rates and bond yields affected financing costs and asset valuations.",
    },
    {
      icon: <DollarSign size={23} />,
      title: "US Dollar Strength",
      description:
        "Dollar appreciation increased currency-related pressure across several commodities and international markets.",
    },
    {
      icon: <BarChart3 size={23} />,
      title: "Artificial Intelligence",
      description:
        "AI investment supported selected industries while raising concerns about capital expenditure and market valuations.",
    },
    {
      icon: <Globe2 size={23} />,
      title: "Geopolitical Uncertainty",
      description:
        "International developments influenced energy markets, investor expectations and capital flows.",
    },
    {
      icon: <Activity size={23} />,
      title: "Repricing of Market Risk",
      description:
        "Some assets suffered substantial drawdowns despite other markets retaining positive year-to-date returns.",
    },
  ];

  return (
    <Panel
      title="Six Major Financial Market Drivers in 2026"
      icon={<Target size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                {item.icon}
              </div>

              <div className="text-[13px] font-bold text-[#102747] sm:text-[15px]">
                {item.title}
              </div>
            </div>

            <p className="!mb-0 !mt-3 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      href: LINKS.goldForecast,
      title: "Gold Price Forecast 2027",
      description:
        "Explore the main economic factors shaping the gold price outlook.",
    },
    {
      href: LINKS.dowForecast,
      title: "Dow Jones Forecast 2027",
      description:
        "Review the major drivers of the US equity market and Dow Jones.",
    },
    {
      href: LINKS.eurusdForecast,
      title: "EUR/USD Forecast 2027",
      description:
        "Examine monetary policy and the economic outlook for both currencies.",
    },
    {
      href: LINKS.oilDollar,
      title: "The Relationship Between Oil Prices and the US Dollar",
      description:
        "Understand the changing correlation between energy and currency markets.",
    },
    {
      href: LINKS.naturalGas,
      title: "Factors Affecting Natural Gas Prices",
      description:
        "Explore supply, consumption and regional energy market dynamics.",
    },
    {
      href: LINKS.vix,
      title: "The VIX Index and Stock Markets",
      description:
        "Understand market volatility and changing investor expectations.",
    },
  ];

  return (
    <Panel
      title="Further Market Analysis and 2027 Outlooks"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {articles.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-bold leading-6 text-[#102747] group-hover:text-[#176ac8] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-xs">
                {item.description}
              </div>
            </div>

            <ArrowRight
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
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
      title="Selected Data Sources and References"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2">
        {SOURCES.filter((source) => source.id === "reuters-markets" || source.title.includes("S&P Dow Jones Indices")).map((source) => (
          <a
            key={source.id}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline transition hover:border-blue-300 sm:text-[14px]"
          >
            <span>{source.title}</span>

            <ExternalLink
              size={16}
              className="shrink-0"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FAQ
========================================================= */

const FAQS = [
  {
    question:
      "What were the best-performing financial assets in 2026?",

    answer:
      "Among the major assets covered in this review, crude oil ranked among the strongest performers. Brent gained approximately 43% and WTI gained approximately 33% according to December 30, 2026 futures settlements, before the final trading session.",
  },
  {
    question:
      "How much did gold fall in 2026?",

    answer:
      "Gold declined approximately 18% year to date based on market observations available on December 30, after reaching record prices earlier in 2026. The final annual return may differ depending on the closing time and price benchmark used.",
  },
  {
    question:
      "Did the US dollar strengthen in 2026?",

    answer:
      "Yes. The US Dollar Index gained approximately 9% through December 30, supported by changing Federal Reserve policy expectations, higher Treasury yields and demand for dollar liquidity during periods of uncertainty.",
  },
  {
    question:
      "How did the US stock market perform in 2026?",

    answer:
      "As of the December 30 close, the S&P 500 had gained approximately 7.1%, the Nasdaq Composite 6.4% and the Dow Jones Industrial Average 4%. These figures represent price-index performance and exclude dividends.",
  },
  {
    question:
      "What was the Federal Reserve interest rate at the end of 2026?",

    answer:
      "The Federal Reserve increased its federal funds target range to 4.00%–4.25% in December 2026, compared with 3.50%–3.75% at the beginning of the year. The cumulative increase was 50 basis points.",
  },
  {
    question:
      "Did gold and oil rise together in 2026?",

    answer:
      "Both commodities experienced strong gains during certain periods, but their year-to-date performance diverged considerably. Oil retained substantial gains near year-end, while gold declined amid higher interest rates, dollar strength and changing investment flows.",
  },
  {
    question:
      "How did Bitcoin perform in 2026?",

    answer:
      "Bitcoin had declined approximately 44.5% for the year based on a December 30 morning spot observation, when it was trading near $48,576. This was not its final calendar-year closing price.",
  },
  {
    question:
      "What is the difference between annual return and maximum drawdown?",

    answer:
      "Annual return measures the change in an asset's value between the starting and ending dates. Maximum drawdown measures the largest decline from a peak to a subsequent trough during the observation period. Positive annual returns can coexist with substantial drawdowns.",
  },
  {
    question:
      "What are the main financial market themes for 2027?",

    answer:
      "Key themes include US and European monetary policy, inflation, global oil supply, economic growth, artificial intelligence valuations, government bond yields and developments affecting geopolitical and financial market risk.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",

  "@type": "FAQPage",

  mainEntity: FAQS.map((item) => ({
    "@type": "Question",

    name: item.question,

    acceptedAnswer: {
      "@type": "Answer",

      text: item.answer,
    },
  })),
};

/* =========================================================
   MAIN ARTICLE
========================================================= */

export default function GlobalMarkets2026EnglishPage() {
  return (
    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE.heroAlt}
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={
        <>
          <ArticleStructuredData
            config={ARTICLE_SEO}
          />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                FAQ_SCHEMA
              ).replace(/</g, "\\u003c"),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            <Strong>
              Global financial markets in 2026
            </Strong>{" "}
            experienced sharply contrasting
            performances as energy supply
            disruptions, renewed monetary
            tightening and technology sector
            volatility reshaped the investment
            landscape.
          </Paragraph>

          <Paragraph>
            Crude oil and the US dollar
            emerged among the major winners
            approaching year-end, while
            precious metals and cryptocurrencies
            suffered substantial losses.
            Global equities remained positive,
            although performance varied
            considerably across countries,
            sectors and individual markets.
          </Paragraph>

          <Paragraph>
            One of the defining characteristics
            of 2026 was the breakdown of
            several familiar market relationships.
            Oil and the US dollar strengthened
            together during important periods,
            while elevated global uncertainty
            did not prevent gold from falling
            sharply from its earlier highs.
          </Paragraph>

          <Paragraph>
            In this annual market review,
            Broker Alarab compares the
            major asset classes, examines
            the economic forces behind their
            performance and identifies the
            important issues financial markets
            are monitoring heading into 2027.
          </Paragraph>

          <ReportStatus />

          <MarketSummaryCards />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="market-overview"
        eyebrow="Annual Financial Markets Review"
        title="Global Financial Market Performance in 2026: Key Numbers"
      >
        <Paragraph>
          Global asset prices in 2026
          reflected a changing combination
          of inflation pressures, energy
          market uncertainty, monetary policy
          expectations and corporate investment
          trends.
        </Paragraph>

        <Paragraph>
          Based on observations available
          through December 30, global equities
          had gained approximately 7%,
          while the US Dollar Index had
          strengthened by around 9%.
        </Paragraph>

        <Paragraph>
          Energy markets recorded substantially
          larger gains, contrasting with
          double-digit declines in gold,
          silver and Bitcoin.
        </Paragraph>

        <FullPerformanceTable />

        <Paragraph>
          These figures represent selected
          benchmark price changes rather
          than the realised returns of
          individual investment portfolios.
          Actual outcomes can differ because
          of dividends, currency conversion,
          investment costs and observation
          times.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="winners-losers"
        eyebrow="Cross-Asset Comparison"
        title="The Best and Worst Performing Assets of 2026"
      >
        <Paragraph>
          Crude oil was among the strongest
          performers in the selected group
          of assets covered by this report.
          Supply uncertainty supported
          petroleum benchmarks despite
          several substantial price corrections
          during the year.
        </Paragraph>

        <Paragraph>
          At the opposite end of the
          comparison, Bitcoin and silver
          recorded substantial year-to-date
          losses, while gold surrendered
          a significant portion of its
          earlier gains.
        </Paragraph>

        <WinnersLosers />

        <MarketPerformanceChart />

        <Note
          title="The Highest Return Does Not Necessarily Mean the Lowest Risk"
          tone="blue"
        >
          The ranking covers a selected
          group of major market benchmarks,
          not every available financial
          investment. An asset may deliver
          a strong annual price return while
          experiencing considerable volatility
          or substantial drawdowns along
          the way.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="precious-metals"
        eyebrow="Precious Metals Markets"
        title="Gold and Silver Performance in 2026: From Record Highs to Major Losses"
      >
        <Paragraph>
          Gold experienced one of the
          most striking reversals among
          major financial assets in 2026.
          Prices climbed above $5,500
          per ounce early in the year
          before retreating significantly
          over subsequent months.
        </Paragraph>

        <Paragraph>
          Approaching the end of December,
          gold was trading near $3,580
          per ounce according to Reuters'
          annual market review, representing
          an approximate year-to-date
          decline of 18%.
        </Paragraph>

        <Panel
          title="Precious Metals Price Performance in 2026"
          icon={<Layers3 size={22} />}
          footnote={
            <>
              Approximate changes according to
              the December 30{" "}
              <SourceLink id="reuters-markets">
                Reuters market review
              </SourceLink>.
            </>
          }
        >
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                name: "Gold",
                symbol: "XAU/USD",
                value: -18,
                style: "border-amber-200 bg-amber-50",
              },
              {
                name: "Silver",
                symbol: "XAG/USD",
                value: -40,
                style: "border-slate-200 bg-white",
              },
            ].map((item) => (
              <div
                key={item.name}
                className={`rounded-xl border p-4 text-center sm:p-6 ${item.style}`}
              >
                <div className="text-[15px] font-bold text-[#102747] sm:text-lg">
                  {item.name}
                </div>

                <div className="mt-1 text-xs text-slate-500">
                  {item.symbol}
                </div>

                <div className="mt-4 text-2xl sm:text-4xl">
                  <ChangeValue
                    value={item.value}
                    approximate
                  />
                </div>

                <div className="mt-2 text-[11px] text-slate-500 sm:text-xs">
                  Year-to-Date Price Change
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <SubHeading>
          Why Did Gold Fall Despite Geopolitical Uncertainty?
        </SubHeading>

        <Paragraph>
          Gold prices respond to more
          than geopolitical risk.
          Interest rates, inflation expectations,
          exchange rates and investment
          flows also play important roles
          in the precious metals market.
        </Paragraph>

        <Paragraph>
          Rising yields on interest-bearing
          assets increased the opportunity
          cost associated with holding gold,
          which does not generate regular
          income.
        </Paragraph>

        <Paragraph>
          Dollar appreciation and changes
          in investor positioning also
          contributed to the challenging
          environment for precious metals
          after their strong early-year rallies.
        </Paragraph>

        <SubHeading>
          Why Did Silver Underperform Gold?
        </SubHeading>

        <Paragraph>
          Silver has a dual role as
          both a precious metal and
          an industrial commodity.
          Its price can therefore respond
          to manufacturing demand as well
          as investment sentiment and
          monetary conditions.
        </Paragraph>

        <Paragraph>
          Differences in market size,
          liquidity and speculative positioning
          can result in larger percentage
          movements than those experienced
          by gold.
        </Paragraph>

        <Paragraph>
          These differences can also be
          examined through the{" "}
          <ArticleLink href={LINKS.goldSilver}>
            gold-to-silver ratio
          </ArticleLink>,
          which measures the relative
          pricing of the two metals.
        </Paragraph>

        <Paragraph>
          Our dedicated{" "}
          <ArticleLink href={LINKS.goldForecast}>
            gold price forecast for 2027
          </ArticleLink>{" "}
          examines the economic variables
          that could shape the next phase
          of the gold market.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="energy-markets"
        eyebrow="Global Energy Markets"
        title="Crude Oil and Natural Gas Market Performance in 2026"
      >
        <Paragraph>
          Crude oil emerged as one of
          the strongest major commodities
          in 2026 as supply disruptions
          and concerns about international
          energy security increased the
          value of petroleum benchmarks.
        </Paragraph>

        <Paragraph>
          Prices nevertheless experienced
          substantial volatility. Improving
          export flows, rising inventories
          and changing expectations for
          global supply contributed to
          periods of declining prices
          following earlier rallies.
        </Paragraph>

        <Panel
          title="Brent and WTI Crude Oil Performance in 2026"
          icon={<Droplets size={22} />}
          footnote={
            <>
              Futures settlement prices on
              December 30, 2026, according to{" "}
              <SourceLink id="reuters-oil">
                Reuters
              </SourceLink>.
            </>
          }
        >
          <div className="grid grid-cols-2 gap-3">
            {["brent", "wti"].map((id) => {
              const item = getMarketAsset(id);

              if (!item) return null;

              return (
                <div
                  key={id}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6"
                >
                  <div className="text-[14px] font-bold text-[#102747] sm:text-lg">
                    {item.name}
                  </div>

                  <div className="mt-1 text-xs text-slate-500">
                    {item.symbol}
                  </div>

                  <div className="mt-4 text-2xl font-bold text-[#102747] sm:text-4xl">
                    {item.latest}
                  </div>

                  <div className="mt-2 text-lg sm:text-2xl">
                    <ChangeValue
                      value={item.change}
                      approximate
                    />
                  </div>

                  <div className="mt-2 text-[11px] text-slate-500 sm:text-xs">
                    Year-to-Date Performance
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>

        <SubHeading>
          How US Oil Inventories Influenced the Market Near Year-End
        </SubHeading>

        <Paragraph>
          A notable example of oil market
          sensitivity occurred on December 30,
          when crude prices fell following
          an unexpected increase of five
          million barrels in US commercial
          crude oil inventories.
        </Paragraph>

        <Paragraph>
          The reaction demonstrated that
          energy prices remained responsive
          to physical supply and demand
          fundamentals, even amid broader
          geopolitical uncertainty.
        </Paragraph>

        <Paragraph>
          Our guide to{" "}
          <ArticleLink href={LINKS.oilInventories}>
            how US crude oil inventories affect oil prices
          </ArticleLink>{" "}
          explains how petroleum storage
          data, market expectations and
          refinery activity influence oil
          price movements.
        </Paragraph>

        <SubHeading>
          Natural Gas and Regional Energy Markets
        </SubHeading>

        <Paragraph>
          Natural gas followed a different
          set of market dynamics because
          regional infrastructure, storage
          capacity and seasonal consumption
          play particularly important roles
          in gas pricing.
        </Paragraph>

        <Paragraph>
          On December 29, the expiring
          January US natural gas futures
          contract traded near $2.94 per
          million British thermal units,
          as expectations of milder weather
          weighed on heating demand.
        </Paragraph>

        <Paragraph>
          This represents a specific futures
          contract observation rather than
          a comparable calendar-year natural
          gas return.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.naturalGas}>
            factors affecting natural gas prices
          </ArticleLink>{" "}
          explain why energy commodities
          can experience substantially
          different market conditions despite
          their shared exposure to economic
          activity.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="currency-markets"
        eyebrow="Foreign Exchange Markets"
        title="US Dollar and Major Currency Performance in 2026"
      >
        <Paragraph>
          The US dollar regained considerable
          strength during 2026 as expectations
          for monetary tightening and higher
          Treasury yields supported demand
          for dollar-denominated financial
          assets.
        </Paragraph>

        <Paragraph>
          The US Dollar Index approached
          107 near the end of December,
          recording a year-to-date gain
          of approximately 9%.
        </Paragraph>

        <Panel
          title="Selected Currency Market Performance in 2026"
          icon={<DollarSign size={22} />}
          footnote="Approximate changes through December 30. Individual currencies are measured against the US dollar, while DXY measures a weighted currency basket."
        >
          <DataTable
            headers={[
              "Currency or Index",
              "Benchmark",
              "2026 Performance",
            ]}
            rows={[
              [
                "US Dollar Index",
                "Currency Basket",
                <ChangeValue
                  value={9}
                  approximate
                />,
              ],
              [
                "Euro",
                "Against USD",
                <ChangeValue
                  value={-9.5}
                  approximate
                />,
              ],
              [
                "Swedish Krona",
                "Against USD",
                <ChangeValue
                  value={-13}
                  approximate
                />,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Why Oil and the Dollar Strengthened Together
        </SubHeading>

        <Paragraph>
          The simultaneous appreciation
          of oil and the dollar highlighted
          an important feature of financial
          market correlations.
        </Paragraph>

        <Paragraph>
          Although the two assets have
          often displayed an inverse
          relationship, their price movements
          can be driven by separate economic
          forces.
        </Paragraph>

        <Paragraph>
          Supply disruptions can raise
          crude oil prices while tighter
          monetary policy strengthens
          the dollar. This combination
          was particularly relevant to
          international energy-importing
          economies in 2026.
        </Paragraph>

        <Paragraph>
          Our analysis of the{" "}
          <ArticleLink href={LINKS.oilDollar}>
            relationship between oil prices and the US dollar
          </ArticleLink>{" "}
          explores the economic mechanisms
          behind this changing correlation.
        </Paragraph>

        <Paragraph>
          Further analysis of monetary policy
          differences and the outlook for
          the European currency is available
          in our{" "}
          <ArticleLink href={LINKS.eurusdForecast}>
            EUR/USD forecast for 2027
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="us-stock-markets"
        eyebrow="Wall Street"
        title="US Stock Market Performance in 2026: S&P 500, Dow Jones and Nasdaq"
      >
        <Paragraph>
          Major US stock market indices
          retained positive year-to-date
          returns heading into the final
          trading session of 2026, despite
          volatility in technology stocks
          and renewed concerns over monetary
          tightening.
        </Paragraph>

        <USIndicesTable />

        <SubHeading>
          S&P 500 Performance in 2026
        </SubHeading>

        <Paragraph>
          The S&P 500 closed at
          7,331.44 on December 30,
          representing an approximate
          price increase of 7.1%
          compared with its end-2025 level.
        </Paragraph>

        <Paragraph>
          As a market-capitalisation-weighted
          index, its performance reflects
          the combined development of large
          US companies, with greater influence
          from businesses with the largest
          market values.
        </Paragraph>

        <SubHeading>
          Dow Jones Industrial Average Performance
        </SubHeading>

        <Paragraph>
          The Dow Jones Industrial Average
          reached 49,962.51 at the December
          30 close, retaining a year-to-date
          gain of approximately 4%.
        </Paragraph>

        <Paragraph>
          Its price-weighted structure
          differs significantly from the
          S&P 500, meaning that the
          nominal prices of its constituent
          stocks influence their contribution
          to index movements.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <ArticleLink href={LINKS.dowForecast}>
            Dow Jones forecast for 2027
          </ArticleLink>{" "}
          reviews the main economic and
          corporate earnings variables
          relevant to the index.
        </Paragraph>

        <SubHeading>
          Nasdaq Composite and Technology Stocks
        </SubHeading>

        <Paragraph>
          The Nasdaq Composite retained
          gains of around 6.4% through
          December 30, despite significant
          volatility across parts of the
          technology sector during the
          closing months of the year.
        </Paragraph>

        <Note
          title="The Nasdaq Composite Is Not the Nasdaq 100"
          tone="blue"
        >
          The performance figures in this
          section refer to the Nasdaq
          Composite. The Nasdaq 100 is
          a separate index commonly
          associated with products labelled
          US100 or NAS100 on trading
          platforms.
        </Note>

        <SubHeading>
          Did All Technology Stocks Benefit From Artificial Intelligence?
        </SubHeading>

        <Paragraph>
          Artificial intelligence investment
          remained an important driver of
          corporate activity, particularly
          across semiconductors, data centres
          and related infrastructure.
        </Paragraph>

        <Paragraph>
          However, the effects varied
          across companies. Investors
          increasingly examined the scale
          of capital expenditure, potential
          monetisation and the sustainability
          of elevated corporate valuations.
        </Paragraph>

        <Paragraph>
          Consequently, strong investment
          themes could coexist with declining
          share prices in individual
          companies or subsectors.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="international-stock-markets"
        eyebrow="International Equity Markets"
        title="European and Asian Stock Market Performance in 2026"
      >
        <Paragraph>
          Equity market performance in
          2026 varied significantly across
          geographic regions.
          Different industrial structures,
          monetary conditions, export exposures
          and domestic growth expectations
          contributed to diverging outcomes.
        </Paragraph>

        <Panel
          title="Selected International Stock Index Performance"
          icon={<Globe2 size={22} />}
          footnote={
            <>
              Approximate figures through
              December 30 based on the{" "}
              <SourceLink id="reuters-markets">
                Reuters annual market review
              </SourceLink>.
            </>
          }
        >
          <DataTable
            headers={[
              "Index",
              "Market",
              "Price Performance",
            ]}
            rows={[
              [
                "STOXX Europe 600",
                "Europe",
                <ChangeValue
                  value={12}
                  approximate
                />,
              ],
              [
                "MSCI ACWI",
                "Global Equities",
                <ChangeValue
                  value={7}
                  approximate
                />,
              ],
              [
                "CSI 300",
                "China",
                <ChangeValue
                  value={-17}
                  approximate
                />,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          European Equity Markets
        </SubHeading>

        <Paragraph>
          The STOXX Europe 600 recorded
          approximate gains of 12%, supported
          in part by energy and financial
          sector performance.
        </Paragraph>

        <Paragraph>
          Its relative strength highlighted
          how different stock market
          compositions can produce contrasting
          outcomes under similar international
          financial conditions.
        </Paragraph>

        <Paragraph>
          While higher interest rates can
          increase financing costs for some
          companies, their effect on financial
          institutions depends on factors
          such as lending margins, deposit
          costs and credit conditions.
        </Paragraph>

        <SubHeading>
          Japanese and South Korean Equities
        </SubHeading>

        <Paragraph>
          Japan was among the strongest
          major equity markets, while South
          Korea experienced a substantial
          rally during the first half of
          the year before surrendering a
          significant portion of those gains.
        </Paragraph>

        <Paragraph>
          Exposure to semiconductor demand,
          artificial intelligence investment
          and the broader technology supply
          chain was particularly important
          in selected Asian markets.
        </Paragraph>

        <SubHeading>
          Chinese Equity Markets
        </SubHeading>

        <Paragraph>
          The CSI 300 index recorded an
          approximate decline of 17% during
          the period covered by this review,
          contrasting with gains in several
          other major international equity
          benchmarks.
        </Paragraph>

        <Paragraph>
          The divergence illustrates why
          Asian equities should not be
          treated as a single homogeneous
          market. Domestic economic conditions,
          sector exposure and international
          capital flows can produce materially
          different performance across the
          region.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="gcc-stock-markets"
        eyebrow="Middle Eastern Equity Markets"
        title="GCC Stock Market Performance in 2026"
      >
        <Paragraph>
          Gulf Cooperation Council equity
          markets faced a combination of
          energy price movements, international
          monetary policy changes and
          regional uncertainty during 2026.
        </Paragraph>

        <Paragraph>
          Performance varied across the
          region according to domestic
          economic conditions and the
          composition of individual
          stock market indices.
        </Paragraph>

        <GCCPerformanceTable />

        <SubHeading>
          What Drawdown Data Reveals About GCC Markets
        </SubHeading>

        <Paragraph>
          One important feature of the
          regional data is the difference
          between year-to-date performance
          and the largest decline experienced
          during the observation period.
        </Paragraph>

        <Paragraph>
          Dubai, for example, recorded
          a positive price return of
          11.8% through December 4,
          despite experiencing a maximum
          drawdown of 21.9% during
          the same period.
        </Paragraph>

        <Paragraph>
          This demonstrates that positive
          performance at the end of a
          period does not necessarily
          indicate a smooth investment
          journey or limited exposure
          to market risk.
        </Paragraph>

        <Note
          title="GCC Figures Are Based on an Earlier Observation Date"
          tone="amber"
        >
          The regional comparison uses
          data published through December
          4, 2026. It should not be
          interpreted as the final annual
          ranking of GCC stock markets.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="crypto-markets"
        eyebrow="Digital Asset Markets"
        title="Bitcoin, Ethereum and Cryptocurrency Performance in 2026"
      >
        <Paragraph>
          Digital assets experienced
          a particularly challenging year,
          with Bitcoin recording substantial
          losses compared with its starting
          price in 2026.
        </Paragraph>

        <Paragraph>
          Tighter financial conditions,
          changing investor positioning,
          liquidity concerns and renewed
          scrutiny of digital asset
          infrastructure contributed to
          volatility across cryptocurrency
          markets.
        </Paragraph>

        <Panel
          title="Bitcoin Performance in 2026: Key Price Levels"
          icon={<Bitcoin size={22} />}
          footnote={
            <>
              Coinbase spot price observations
              reported by{" "}
              <SourceLink id="bitcoin">
                Bitcoin Magazine
              </SourceLink>{" "}
              on the morning of December 30.
              These are not final calendar-year
              closing figures.
            </>
          }
        >
          <DataTable
            headers={[
              "Metric",
              "USD Value",
            ]}
            rows={[
              [
                "Opening Price of 2026",
                <span>$87,497.95</span>,
              ],
              [
                "Highest Observed Price",
                <span className="font-bold text-emerald-700">
                  $97,963.62
                </span>,
              ],
              [
                "Lowest Observed Price",
                <span className="font-bold text-red-600">
                  $40,787.96
                </span>,
              ],
              [
                "December 30 Observation",
                <span className="font-bold text-[#102747]">
                  $48,576.34
                </span>,
              ],
              [
                "2026 YTD Price Return",
                <ChangeValue
                  value={-44.5}
                />,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Ethereum was trading near
          $1,600 approaching the end
          of December according to
          observations published by
          CoinGecko.
        </Paragraph>

        <Paragraph>
          A calendar-year percentage
          return has not been included
          for Ethereum because a matching
          opening and ending benchmark
          has not been established in
          this comparison.
        </Paragraph>

        <SubHeading>
          Why Cryptocurrency Returns Require Different Closing Conventions
        </SubHeading>

        <Paragraph>
          Cryptocurrency markets operate
          continuously, including weekends
          and public holidays.
          This differs from traditional
          equity and futures markets,
          which typically follow specified
          trading sessions and settlement
          schedules.
        </Paragraph>

        <Paragraph>
          Calculating comparable annual
          cryptocurrency performance therefore
          requires a consistent exchange
          or pricing benchmark, observation
          time and time zone for both
          endpoints.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="central-banks"
        eyebrow="Global Monetary Policy"
        title="Central Bank Interest Rate Decisions in 2026"
      >
        <Paragraph>
          One of the most consequential
          developments for financial markets
          in 2026 was the return of
          monetary tightening as inflation
          pressures and higher energy costs
          influenced central bank decisions.
        </Paragraph>

        <SubHeading>
          Federal Reserve Interest Rates
        </SubHeading>

        <Paragraph>
          The Federal Reserve entered
          2026 with a federal funds target
          range of 3.50%–3.75%.
        </Paragraph>

        <Paragraph>
          According to its official
          historical policy record, the
          central bank increased the
          target range twice during 2026,
          with each move representing
          a 25-basis-point rate increase.
        </Paragraph>

        <FederalReserveRates />

        <Paragraph>
          The cumulative increase of
          50 basis points brought the
          federal funds target range to
          4.00%–4.25% by December,
          affecting expectations for borrowing
          costs, bond yields and financial
          asset valuations.
        </Paragraph>

        <SubHeading>
          European Central Bank Monetary Policy
        </SubHeading>

        <Paragraph>
          The European Central Bank
          increased its three key interest
          rates by 25 basis points at
          its December 17 policy meeting.
        </Paragraph>

        <Paragraph>
          The deposit facility rate
          consequently increased to 2.75%,
          effective December 23, 2026.
          Persistently higher energy prices
          were an important factor in
          its assessment of the inflation
          outlook.
        </Paragraph>

        <CentralBanksTable />

        <Paragraph>
          Eurosystem staff projections
          published in December estimated
          euro area economic growth at
          1.1% for 2026, alongside average
          headline inflation of 3.1%.
        </Paragraph>

        <Paragraph>
          These figures are official
          projections rather than final
          full-year economic statistics
          and remain subject to subsequent
          data revisions.
        </Paragraph>

        <Paragraph>
          Upcoming monetary policy decisions,
          inflation releases and other
          macroeconomic events can be
          followed through the Broker Alarab{" "}
          <ArticleLink href={LINKS.calendar}>
            economic calendar
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="bond-markets"
        eyebrow="Fixed Income Markets"
        title="US Treasury Yields and Bond Market Performance in 2026"
      >
        <Paragraph>
          Long-term US Treasury yields
          increased during 2026 as bond
          markets adjusted to changing
          inflation expectations, monetary
          policy and government financing
          requirements.
        </Paragraph>

        <Paragraph>
          According to the Reuters
          year-end market review, the
          benchmark 10-year US Treasury
          yield had increased by approximately
          95 basis points, approaching
          5% in late December.
        </Paragraph>

        <Panel
          title="US 10-Year Treasury Yield in 2026"
          icon={<Landmark size={22} />}
          footnote="Approximate figures based on the December 30, 2026 market review."
        >
          <div className="grid grid-cols-3 gap-2.5">
            {[
              {
                title: "Starting Yield",
                value: "≈ 4.05%",
                color: "text-[#102747]",
              },
              {
                title: "Latest Yield",
                value: "≈ 5.00%",
                color: "text-[#176ac8]",
              },
              {
                title: "Change",
                value: "+95",
                color: "text-amber-700",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
              >
                <div className="text-[11px] font-semibold text-slate-500 sm:text-[13px]">
                  {item.title}
                </div>

                <div
                  className={`mt-3 whitespace-nowrap text-lg font-bold sm:text-2xl ${item.color}`}
                >
                  {item.value}
                </div>

                {item.title === "Change" && (
                  <div className="mt-1 text-[10px] text-slate-500">
                    Basis Points
                  </div>
                )}
              </div>
            ))}
          </div>
        </Panel>

        <SubHeading>
          Why Rising Bond Yields Can Mean Falling Bond Prices
        </SubHeading>

        <Paragraph>
          Bond prices and market yields
          generally have an inverse
          relationship for conventional
          fixed-rate bonds.
        </Paragraph>

        <Paragraph>
          When newly issued bonds offer
          higher yields, previously issued
          bonds with lower fixed coupons
          may need to trade at lower prices
          to remain competitive within
          the market.
        </Paragraph>

        <Paragraph>
          Bond investment performance
          depends on both coupon income
          and price changes. Interest rate
          sensitivity also varies according
          to a bond's maturity, duration
          and cash-flow characteristics.
        </Paragraph>

        <Note
          title="Treasury Yields Are Not Price Returns"
          tone="blue"
        >
          The change in the 10-year
          Treasury yield is not directly
          comparable with the percentage
          price performance of oil,
          stocks, gold or Bitcoin.
          For this reason, it is presented
          separately from the asset
          performance ranking.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="annual-timeline"
        eyebrow="2026 Year in Review"
        title="The Major Economic and Financial Market Events of 2026"
      >
        <Paragraph>
          Market performance in 2026 was
          shaped by an evolving sequence
          of economic developments rather
          than a single persistent driver.
        </Paragraph>

        <Paragraph>
          Each quarter presented a different
          combination of energy market
          conditions, investor expectations,
          monetary policy developments and
          equity sector performance.
        </Paragraph>

        <AnnualTimeline />

        <Paragraph>
          One of the year's most important
          transitions was the shift from
          concern over energy supply and
          rising commodity prices towards
          their broader implications for
          inflation, financing conditions
          and financial market valuations.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="market-drivers"
        eyebrow="Macroeconomic Market Analysis"
        title="What Drove the Divergence in Financial Market Performance in 2026?"
      >
        <Paragraph>
          The substantial differences
          between asset class performance
          demonstrated the importance of
          understanding individual economic
          transmission mechanisms.
        </Paragraph>

        <MarketDrivers />

        <SubHeading>
          First Divergence: Oil and the Dollar Both Strengthened
        </SubHeading>

        <Paragraph>
          Crude oil benefited from supply
          disruptions while the dollar
          received support from changing
          monetary policy expectations.
        </Paragraph>

        <Paragraph>
          These distinct underlying drivers
          allowed both markets to rise
          despite the inverse correlation
          that has frequently characterised
          their historical relationship.
        </Paragraph>

        <SubHeading>
          Second Divergence: Gold Fell Despite Global Uncertainty
        </SubHeading>

        <Paragraph>
          Although geopolitical risk remained
          elevated, gold was also affected
          by higher interest rates, dollar
          appreciation and changes in
          investor positioning.
        </Paragraph>

        <Paragraph>
          Its performance demonstrated
          that an asset's perceived defensive
          characteristics cannot be assessed
          independently of broader financial
          conditions.
        </Paragraph>

        <SubHeading>
          Third Divergence: Equity Indices Rose While Some Technology Stocks Fell
        </SubHeading>

        <Paragraph>
          Stock market indices aggregate
          the performance of individual
          companies through different
          weighting methodologies.
        </Paragraph>

        <Paragraph>
          Positive performance at index
          level can therefore coexist with
          losses across individual stocks,
          industries or market segments.
        </Paragraph>

        <Paragraph>
          These differences highlight the
          role of{" "}
          <ArticleLink href={LINKS.fundamentalAnalysis}>
            fundamental analysis
          </ArticleLink>{" "}
          in understanding financial markets
          beyond headline index movements.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="market-lessons"
        eyebrow="Lessons From the Financial Markets"
        title="Five Important Lessons From Global Markets in 2026"
      >
        <SubHeading>
          1. Historical Asset Correlations Can Change
        </SubHeading>

        <Paragraph>
          Historical relationships between
          commodities, currencies, equities
          and bonds are not permanent.
          Their direction and strength may
          change when underlying economic
          conditions evolve.
        </Paragraph>

        <SubHeading>
          2. Annual Performance Does Not Capture the Entire Risk Experience
        </SubHeading>

        <Paragraph>
          An asset can record a positive
          annual price return while experiencing
          substantial peak-to-trough declines.
          Examining drawdowns and volatility
          provides additional context beyond
          year-end performance.
        </Paragraph>

        <SubHeading>
          3. Defensive Assets Can Experience Large Losses
        </SubHeading>

        <Paragraph>
          Safe-haven characteristics
          describe how an asset may behave
          under particular conditions.
          They do not provide a guarantee
          of positive performance during
          every period of uncertainty.
        </Paragraph>

        <SubHeading>
          4. Index Returns Can Conceal Sector-Level Divergence
        </SubHeading>

        <Paragraph>
          A rising stock market index
          does not imply that every
          constituent or sector has gained.
          Weighting methodologies and market
          concentration influence aggregate
          performance.
        </Paragraph>

        <SubHeading>
          5. Market Forecasts Remain Conditional
        </SubHeading>

        <Paragraph>
          Economic forecasts depend on
          assumptions about future inflation,
          growth, monetary policy and supply
          conditions.
        </Paragraph>

        <Paragraph>
          Unexpected events can invalidate
          those assumptions and substantially
          alter the outlook for individual
          financial markets.
        </Paragraph>

        <Paragraph>
          This reinforces the importance
          of understanding market volatility,
          portfolio exposure and{" "}
          <ArticleLink href={LINKS.riskManagement}>
            risk and money management
          </ArticleLink>,
          regardless of the prevailing
          economic forecast.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="outlook-2027"
        eyebrow="Looking Ahead"
        title="Financial Markets Outlook: What Investors Are Watching in 2027"
      >
        <Paragraph>
          Global markets enter 2027
          facing several unresolved
          macroeconomic questions.
          Their development may influence
          financial conditions and the
          relative performance of major
          asset classes throughout the
          coming year.
        </Paragraph>

        <Panel
          title="Key Economic and Financial Market Themes for 2027"
          icon={<Target size={22} />}
        >
          <DataTable
            headers={[
              "Market Theme",
              "Key Developments to Monitor",
            ]}
            rows={[
              [
                "Monetary Policy",
                "The Federal Reserve and ECB interest rate paths and future financing conditions.",
              ],
              [
                "Global Inflation",
                "Whether energy-related price pressures persist or gradually moderate.",
              ],
              [
                "Crude Oil",
                "Global supply, commercial inventories, consumption and producer decisions.",
              ],
              [
                "Gold and Precious Metals",
                "Real interest rates, US dollar strength and investment demand.",
              ],
              [
                "Technology and Equities",
                "Corporate earnings, AI capital expenditure and valuation sustainability.",
              ],
              [
                "Government Bond Markets",
                "Long-term Treasury yields, financing requirements and inflation expectations.",
              ],
              [
                "Digital Assets",
                "Liquidity, regulatory developments and confidence in cryptocurrency infrastructure.",
              ],
              [
                "Geopolitical Developments",
                "Potential implications for international trade, energy security and economic growth.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          These themes describe the main
          economic variables relevant to
          future market analysis rather
          than guaranteed directional
          forecasts for financial assets.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="methodology"
        eyebrow="Data Quality and Methodology"
        title="How Financial Market Performance Was Calculated for This Review"
      >
        <Paragraph>
          The market data presented in
          this report is based on the
          sources identified throughout
          the article.
        </Paragraph>

        <Paragraph>
          The comparison distinguishes
          between benchmark price changes,
          investment total returns, bond
          yields and specific futures
          contract observations.
        </Paragraph>

        <Panel
          title="Price Return Calculation Formula"
          icon={<Percent size={22} />}
        >
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
            <div className="text-[13px] font-bold leading-8 text-[#102747] sm:text-lg">
              Price Return (%) =
            </div>

            <div className="mx-auto my-4 flex max-w-2xl items-center justify-center gap-2.5 text-[13px] font-bold sm:text-lg">
              <div className="flex flex-col text-[#102747]">
                <div className="border-b-2 border-[#102747] px-2 pb-2">
                  Ending Price − Starting Price
                </div>

                <div className="pt-2">
                  Starting Price
                </div>
              </div>

              <div className="shrink-0">
                × 100
              </div>
            </div>
          </div>
        </Panel>

        <SubHeading>
          Understanding the Different Performance Measurements
        </SubHeading>

        <Panel
          title="Market Performance Definitions"
          icon={<Scale size={22} />}
        >
          <DataTable
            headers={[
              "Performance Metric",
              "Definition",
            ]}
            rows={[
              [
                "Price Return",
                "The percentage change in an asset price or index level between two observations.",
              ],
              [
                "Total Return",
                "Investment performance including relevant dividends or income alongside price changes.",
              ],
              [
                "Maximum Drawdown",
                "The largest decline from a peak to a subsequent trough during a defined period.",
              ],
              [
                "Bond Yield",
                "A market-based measure of bond income relative to its price, rather than the bond's price return.",
              ],
              [
                "Futures Prices",
                "Prices associated with specific delivery contracts and potentially affected by contract rolls.",
              ],
              [
                "Approximate Changes",
                "Rounded figures based on available market observations and publishing times.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Financial markets do not share
          identical closing times or settlement
          conventions. Data providers may
          also publish revised values
          following their initial market
          updates.
        </Paragraph>

        <Paragraph>
          Furthermore, local-currency
          investment returns can differ
          from the quoted benchmark return
          if changes in exchange rates
          alter the value of the underlying
          financial asset.
        </Paragraph>

        <Note
          title="Comparison Limitations"
          tone="blue"
        >
          The asset ranking is not
          a risk-adjusted return comparison.
          It does not incorporate every
          applicable investment cost,
          income distribution, tax obligation
          or currency conversion effect.
          Figures observed before the
          final trading session should not
          be treated as completed annual
          market closing data.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Global Market Questions"
        title="Frequently Asked Questions About Financial Markets in 2026"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <SourcesPanel />

        <Panel
          title="Final Takeaways From Global Financial Markets in 2026"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-[13px] leading-8 text-slate-700 sm:p-6 sm:text-[15px]">
            <p className="!m-0">
              Global financial markets
              experienced substantial divergence
              during 2026, as energy supply
              conditions, monetary tightening
              and technology-related investment
              trends influenced different
              asset classes.
            </p>

            <p className="!m-0">
              Crude oil and the US dollar
              were among the strongest
              major assets covered in this
              review, while precious metals
              and cryptocurrencies recorded
              notable year-to-date declines
              approaching the final session.
            </p>

            <p className="!m-0">
              Equity indices in the United
              States and Europe retained
              gains despite considerable
              differences between regional
              markets, sectors and individual
              companies.
            </p>

            <p className="!m-0">
              As markets move into 2027,
              inflation, interest rates,
              global growth, energy supply
              and corporate profitability
              remain central variables in
              understanding the evolving
              financial market landscape.
            </p>
          </div>
        </Panel>

        <Note
          title="Data and Investment Risk Disclosure"
          tone="amber"
        >
          Broker Alarab provides this
          report for educational and
          informational purposes. It
          does not constitute a personalised
          recommendation to buy or sell
          financial assets.

          Market figures reflect the
          available information through
          the observation dates specified
          in this report and may subsequently
          be updated or revised.

          Past performance does not
          guarantee future results.
          Trading forex, commodities, CFDs
          and other leveraged financial
          instruments involves significant
          risk and may result in the loss
          of invested capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}