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
   FINANCIAL MARKETS & ECONOMY
   SILVER PRICE FORECAST 2027 — ENGLISH VERSION
========================================================= */

const SLUG = "silver-price-forecast-2027";

const CATEGORY = "Financial Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE =
  "/articles/silver-price-forecast-2027.webp";

const ARTICLE = {
  title:
    "Silver Price Forecast 2027 – Market Analysis and Bank Predictions",

  seoTitle:
    "Silver Price Forecast 2027 – Market Analysis and Bank Predictions",

  shortTitle:
    "Silver Price Forecast 2027",

  description:
    "Explore silver price forecasts for 2027 from major global banks, industrial demand, supply deficits, the gold-to-silver ratio, and potential silver prices per ounce, gram and kilogram.",

  subcategory: CATEGORY,

  author: "Broker Alarab Research Team",

  published: "2026-11-30",

  modified: "2026-11-30",
};

/* =========================================================
   RESEARCH SOURCES
========================================================= */

const sources = [
  {
    title:
      "Bank of America Silver Outlook – Finbold, November 16, 2026",
    url:
      "https://finbold.com/banking-giant-sets-silver-price-for-2027/",
  },
  {
    title:
      "Bank of America Silver Forecast – Investing.com, November 16, 2026",
    url:
      "https://ca.investing.com/news/commodities-news/silver-could-hit-75-an-ounce-next-year-as-macro-headwinds-ease-bofa-4960148",
  },
  {
    title:
      "UBS Silver Outlook – Newsquawk, November 18, 2026",
    url:
      "https://www.newsquawk.com/headlines/ubs-sees-gold-at-usd-5koz-and-silver-at-usd-65oz-by-end-2027",
  },
  {
    title:
      "Commerzbank Silver Forecast – FXStreet, July 28, 2026",
    url:
      "https://www.fxstreet.com/news/silver-forecast-cut-but-deficit-supports-upside-commerzbank-202607281942",
  },
  {
    title:
      "HSBC Silver Forecast – Investing.com, May 14, 2026",
    url:
      "https://ca.investing.com/news/commodities-news/hsbc-raises-silver-price-targets-for-2026-and-2027-but-sees-limited-upside-4637993",
  },
  {
    title:
      "J.P. Morgan Global Research – Silver Price Forecast",
    url:
      "https://www.jpmorgan.com/insights/global-research/commodities/silver-prices",
  },
  {
    title:
      "Reuters – Precious Metals Analyst Poll, October 27, 2026",
    url:
      "https://www.reuters.com/world/china/strong-dollar-high-yields-drag-gold-outlook-central-bank-demand-lends-support-2026-10-27/",
  },
  {
    title:
      "The Silver Institute – Interim Silver Market Review, November 2026",
    url:
      "https://rss.globenewswire.com/news-release/2026/11/13/3402349/0/en/silver-market-set-for-sixth-consecutive-annual-deficit-in-2026.html",
  },
  {
    title:
      "The Wall Street Journal – Gold and Silver Market Update, November 27, 2026",
    url:
      "https://www.wsj.com/finance/commodities-futures/gold-fortunes-tied-to-stocks-in-near-term-42ce98be",
  },
  {
    title:
      "UBS Previous Silver Forecast – Investing.com, September 2026",
    url:
      "https://www.investing.com/news/commodities-news/ubs-expects-silver-to-benefit-from-golds-supportive-backdrop-4908870",
  },
  {
    title:
      "HSBC Previous Silver Forecast – January 2026",
    url:
      "https://ca.investing.com/news/commodities-news/hsbc-raises-silver-price-forecasts-as-market-tightness-persists-4389426",
  },
  {
    title:
      "Federal Reserve – Monetary Policy",
    url:
      "https://www.federalreserve.gov/monetarypolicy.htm",
  },
  {
    title:
      "FRED – US 10-Year Real Treasury Yield",
    url:
      "https://fred.stlouisfed.org/series/DFII10",
  },
  {
    title:
      "The Silver Institute – Silver Market Research",
    url:
      "https://silverinstitute.org/",
  },
  {
    title:
      "US Geological Survey – Silver Statistics and Information",
    url:
      "https://www.usgs.gov/centers/national-minerals-information-center/silver-statistics-and-information",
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

  imageAlt:
    "Silver price forecast for 2027, international bank predictions and global silver market analysis for XAGUSD",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "Silver",
    "Silver Price Forecast 2027",
    "Precious Metals",
    "XAGUSD",
    "Silver Market Analysis",
    "Industrial Demand",
    "Global Economy",
  ],

  keywords: [
    "silver price forecast 2027",
    "silver price prediction 2027",
    "silver price outlook 2027",
    "silver forecast 2027 banks",
    "XAGUSD forecast 2027",
    "will silver prices rise in 2027",
    "will silver reach 100 dollars",
    "silver price per ounce forecast",
    "silver price per gram forecast",
    "silver price per kilogram forecast",
    "silver price forecast UK",
    "silver price forecast Australia",
    "silver price forecast United States",
    "silver price forecast Singapore",
    "silver price forecast Europe",
    "gold vs silver investment 2027",
    "gold silver ratio forecast",
    "silver supply deficit",
    "silver industrial demand",
    "silver trading outlook",
    "Bank of America silver forecast",
    "UBS silver forecast",
    "JP Morgan silver forecast",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Silver",
    },
    {
      "@type": "Thing",
      name: "Silver Price Forecast",
    },
    {
      "@type": "Thing",
      name: "Gold Silver Ratio",
    },
    {
      "@type": "Thing",
      name: "Industrial Silver Demand",
    },
    {
      "@type": "Organization",
      name: "The Silver Institute",
      url: "https://silverinstitute.org/",
    },
    {
      "@type": "Organization",
      name: "Bank of America",
      url: "https://www.bankofamerica.com/",
    },
    {
      "@type": "Organization",
      name: "J.P. Morgan",
      url: "https://www.jpmorgan.com/",
    },
    {
      "@type": "Organization",
      name: "UBS",
      url: "https://www.ubs.com/",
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
    id: "forecast-summary",
    label: "Silver Price Forecast 2027: Key Findings",
  },
  {
    id: "silver-performance-2026",
    label: "Silver Market Performance in 2026",
  },
  {
    id: "bank-forecasts",
    label: "Global Bank Silver Price Forecasts",
  },
  {
    id: "bank-analysis",
    label: "Individual Bank Forecast Analysis",
  },
  {
    id: "forecast-revisions",
    label: "How Bank Forecasts Have Changed",
  },
  {
    id: "silver-supply-demand",
    label: "Global Silver Supply and Demand",
  },
  {
    id: "industrial-demand",
    label: "Solar Energy, AI and Industrial Demand",
  },
  {
    id: "interest-rates-dollar",
    label: "Interest Rates and the US Dollar",
  },
  {
    id: "gold-silver-ratio",
    label: "The Gold-to-Silver Ratio",
  },
  {
    id: "silver-scenarios",
    label: "Silver Price Scenarios for 2027",
  },
  {
    id: "silver-100-dollars",
    label: "Could Silver Reach $100 Again?",
  },
  {
    id: "global-silver-prices",
    label: "International Silver Price Forecasts 2027",
  },
  {
    id: "gold-vs-silver",
    label: "Gold vs Silver in 2027",
  },
  {
    id: "silver-brokers",
    label: "Silver Trading Brokers and Tools",
  },
  {
    id: "editorial-outlook",
    label: "Broker Alarab Research Outlook",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "sources",
    label: "Sources and Research Methodology",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  inflationGold:
    "/en/articles/us-inflation-impact-on-gold",

  fedGold:
    "/en/articles/gold-reaction-fed-decisions",

  goldCrashes:
    "/en/articles/gold-price-crashes-history",

  goldTrading:
    "/en/articles/gold-trading-for-beginners",

  bestGoldTime:
    "/en/articles/best-time-to-trade-gold",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  compare:
    "/en/compare",

  compareAccounts:
    "/en/compare-accounts",

  lowestSpreads:
    "/en/lowest-spread-brokers",

  brokers:
    "/en/brokers",

  licenses:
    "/en/licenses#license-search",

  tools:
    "/en/tools",

  profitCalculator:
    "/en/tools/profit-calculator",

  lotSizeCalculator:
    "/en/tools/lot-size-calculator",

  riskCalculator:
    "/en/tools/risk-calculator",

  marginCalculator:
    "/en/tools/margin-calculator",

  marketHours:
    "/en/tools/market-hours",
};

/* =========================================================
   FORECAST DATA
========================================================= */

type ForecastType =
  | "annual-average"
  | "year-end"
  | "quarterly-average"
  | "survey";

type BankForecast = {
  name: string;
  country: string;
  target: number;
  period: string;
  date: string;
  type: ForecastType;
  source: string;
  color: string;
};

const TROY_OUNCE_GRAMS = 31.1034768;

/*
  Historical comparison reference.
  Not a live market quotation.
*/

const REFERENCE_PRICE = 43.99;

const JANUARY_HIGH = 121.65;

const NOVEMBER_4_PRICE = 52;

const bankForecasts: BankForecast[] = [
  {
    name: "Commerzbank",
    country: "Germany",
    target: 80,
    period: "End of 2027",
    date: "July 28, 2026",
    type: "year-end",
    source: sources[3].url,
    color: "#176ac8",
  },
  {
    name: "UBS",
    country: "Switzerland",
    target: 65,
    period: "End of 2027",
    date: "November 18, 2026",
    type: "year-end",
    source: sources[2].url,
    color: "#647b91",
  },
  {
    name: "Bank of America",
    country: "United States",
    target: 70,
    period: "2027 Annual Average",
    date: "November 16, 2026",
    type: "annual-average",
    source: sources[0].url,
    color: "#176ac8",
  },
  {
    name: "HSBC",
    country: "United Kingdom",
    target: 68,
    period: "2027 Annual Average",
    date: "May 14, 2026",
    type: "annual-average",
    source: sources[4].url,
    color: "#4c85bd",
  },
  {
    name: "J.P. Morgan",
    country: "United States",
    target: 63,
    period: "2027 Annual Average",
    date: "August 2026",
    type: "annual-average",
    source: sources[5].url,
    color: "#7c97b0",
  },
  {
    name: "Bank of America",
    country: "United States",
    target: 75,
    period: "Q2 and Q3 2027 Average",
    date: "November 16, 2026",
    type: "quarterly-average",
    source: sources[0].url,
    color: "#8098af",
  },
  {
    name: "Reuters",
    country: "Analyst Poll",
    target: 66.75,
    period: "2027 Average Estimate",
    date: "October 27, 2026",
    type: "survey",
    source: sources[6].url,
    color: "#94a3b8",
  },
];

const annualForecasts = bankForecasts.filter(
  (bank) => bank.type === "annual-average"
);

const yearEndForecasts = bankForecasts.filter(
  (bank) => bank.type === "year-end"
);

const averageAnnualForecast =
  annualForecasts.reduce(
    (sum, bank) => sum + bank.target,
    0
  ) / annualForecasts.length;

const averageYearEndForecast =
  yearEndForecasts.reduce(
    (sum, bank) => sum + bank.target,
    0
  ) / yearEndForecasts.length;

const highestYearEndForecast = Math.max(
  ...yearEndForecasts.map((bank) => bank.target)
);

const lowestYearEndForecast = Math.min(
  ...yearEndForecasts.map((bank) => bank.target)
);

const silverDrawdown =
  ((REFERENCE_PRICE - JANUARY_HIGH) /
    JANUARY_HIGH) *
  100;

const reutersForecast = 66.75;

/* =========================================================
   HELPERS
========================================================= */

function formatNumber(
  value: number,
  decimals = 2
) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

function formatUSD(
  value: number,
  decimals = 2
) {
  return `$${formatNumber(value, decimals)}`;
}

function calculateChange(
  target: number,
  reference = REFERENCE_PRICE
) {
  return (
    ((target - reference) / reference) * 100
  );
}

function calculateSilverGram(
  ouncePrice: number,
  purity = 0.999,
  exchangeRate = 1
) {
  return (
    (ouncePrice / TROY_OUNCE_GRAMS) *
    purity *
    exchangeRate
  );
}

function calculateSilverKilo(
  ouncePrice: number,
  purity = 0.999,
  exchangeRate = 1
) {
  return (
    calculateSilverGram(
      ouncePrice,
      purity,
      exchangeRate
    ) * 1000
  );
}

function calculateSilverFromGold(
  goldPrice: number,
  ratio: number
) {
  return goldPrice / ratio;
}

/* =========================================================
   LINK COMPONENTS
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
      className="font-bold text-[#176ac8] hover:underline"
    >
      {children}

      <span
        aria-hidden="true"
        className="ml-1 text-[10px]"
      >
        ↗
      </span>

    </a>
  );
}

/* =========================================================
   REUSABLE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  caption,
  minWidth = 480,
}: {
  headers: string[];
  rows: ReactNode[][];
  caption?: string;
  minWidth?: number;
}) {
  return (
    <figure className="!my-7 mx-auto w-full min-w-0">

      <div className="overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">

        <div className="overflow-x-auto">

          <table
            dir="ltr"
            style={{ minWidth }}
            className="!m-0 w-full border-collapse !text-center"
          >

            <thead className="bg-[#102747]">

              <tr>

                {headers.map((header, index) => (

                  <th
                    key={index}
                    scope="col"
                    className="px-2 py-3.5 !text-center text-[11px] font-black leading-6 text-white sm:px-4 sm:py-4 sm:text-[13px]"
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
                  className="border-b border-[#e3eaf1] last:border-b-0 odd:bg-white even:bg-[#f5f8fb] hover:bg-blue-50/50"
                >

                  {row.map((cell, cellIndex) => (

                    <td
                      key={cellIndex}
                      className={`px-2 py-3.5 !text-center align-middle text-[11px] leading-6 sm:px-4 sm:py-4 sm:text-[13px] sm:leading-7 ${
                        cellIndex === 0
                          ? "font-black text-[#102747]"
                          : "font-medium text-[#475569]"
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

          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
            {caption}
          </figcaption>

        )}

      </div>

    </figure>
  );
}

/* =========================================================
   FORECAST SUMMARY CARDS
========================================================= */

function ForecastSummaryCards() {
  const figures = [
    {
      label: "Highest Year-End Target",
      value: formatUSD(highestYearEndForecast, 0),
      description: "Commerzbank",
      color: "#176ac8",
    },
    {
      label: "Lowest Year-End Target",
      value: formatUSD(lowestYearEndForecast, 0),
      description: "UBS",
      color: "#475569",
    },
    {
      label: "Average Year-End Target",
      value: formatUSD(averageYearEndForecast),
      description: "Two-bank sample",
      color: "#102747",
    },
    {
      label: "Annual Forecast Average",
      value: formatUSD(averageAnnualForecast),
      description: "Three-bank sample",
      color: "#647b91",
    },
  ];

  return (
    <div className="!my-7 grid grid-cols-2 gap-2.5 lg:grid-cols-4">

      {figures.map((figure) => (

        <div
          key={figure.label}
          className="relative overflow-hidden rounded-[16px] border border-[#dce6ef] bg-gradient-to-b from-white to-[#f0f4f8] px-3 py-5 text-center sm:px-4 sm:py-7"
        >

          <div
            className="absolute inset-x-0 top-0 h-1"
            style={{
              backgroundColor: figure.color,
            }}
          />

          <div className="min-h-[42px] text-[11px] font-black leading-6 text-slate-500 sm:text-[13px]">
            {figure.label}
          </div>

          <div
            style={{ color: figure.color }}
            className="mt-3 text-[26px] font-black leading-none tabular-nums sm:text-[34px]"
          >
            {figure.value}
          </div>

          <div className="mt-4 text-[10px] font-bold leading-6 text-slate-500 sm:text-[12px]">
            {figure.description}
          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   SILVER PERFORMANCE DURING 2026
========================================================= */

function SilverPerformanceChart() {
  const points = [
    {
      date: "January 26",
      value: JANUARY_HIGH,
      label: "Record High",
      color: "#176ac8",
    },
    {
      date: "November 4",
      value: NOVEMBER_4_PRICE,
      label: "Silver Price",
      color: "#8098af",
    },
    {
      date: "November 27",
      value: REFERENCE_PRICE,
      label: "Reference Price",
      color: "#b45309",
    },
  ];

  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-r from-[#102747] to-[#314a65] px-4 py-5 text-white sm:px-6">

        <div className="text-[11px] font-black text-slate-300">
          Silver Market Performance in 2026
        </div>

        <h3 className="mt-2 text-[18px] font-black leading-8 sm:text-[23px]">
          From Record Highs to a Sharp Correction
        </h3>

      </div>

      <div className="p-4 sm:p-6">

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-blue-100 bg-[#f1f6fc] p-3 text-center sm:p-5">

            <div className="text-[11px] font-bold text-slate-500">
              Record High
            </div>

            <div className="mt-3 text-[27px] font-black text-[#176ac8] sm:text-[36px]">
              {formatUSD(JANUARY_HIGH)}
            </div>

            <div className="mt-2 text-[10px] text-slate-500">
              January 26, 2026
            </div>

          </div>

          <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3 text-center sm:p-5">

            <div className="text-[11px] font-bold text-slate-500">
              Reference Price
            </div>

            <div className="mt-3 text-[27px] font-black text-[#102747] sm:text-[36px]">
              {formatUSD(REFERENCE_PRICE)}
            </div>

            <div className="mt-2 text-[10px] text-slate-500">
              November 27, 2026
            </div>

          </div>

        </div>

        <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4 text-center">

          <div className="text-[11px] font-bold text-red-700">
            Price Decline Between the Two Reference Points
          </div>

          <div className="mt-2 text-[32px] font-black tabular-nums text-red-700">
            {formatNumber(silverDrawdown, 1)}%
          </div>

        </div>

        <div className="mt-7 space-y-5">

          {points.map((point) => (

            <div key={point.date}>

              <div className="mb-2 flex items-center justify-between gap-3">

                <div>

                  <span className="text-[12px] font-black text-[#102747]">
                    {point.date}
                  </span>

                  <span className="ml-2 text-[10px] font-medium text-slate-500">
                    {point.label}
                  </span>

                </div>

                <span className="text-[14px] font-black text-[#102747]">
                  {formatUSD(point.value)}
                </span>

              </div>

              <div className="h-8 overflow-hidden rounded-lg bg-[#edf2f7]">

                <div
                  className="h-full rounded-lg"
                  style={{
                    width: `${(point.value / 130) * 100}%`,
                    backgroundColor: point.color,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

        <p className="mt-5 text-[11px] leading-7 text-slate-500">

          The chart presents three selected historical
          price observations rather than a complete daily
          price series. The reference price is not a live
          quotation or a year-end closing price.

          {" "}Sources:{" "}

          <SourceLink href={sources[7].url}>
            The Silver Institute
          </SourceLink>

          {" "}and{" "}

          <SourceLink href={sources[8].url}>
            The Wall Street Journal
          </SourceLink>.

        </p>

      </div>

    </div>
  );
}

/* =========================================================
   BANK FORECAST TABLE
========================================================= */

function ForecastTypeLabel({
  type,
  period,
}: {
  type: ForecastType;
  period: string;
}) {
  const color =
    type === "year-end"
      ? "bg-blue-50 text-blue-700"
      : type === "annual-average"
        ? "bg-slate-100 text-slate-700"
        : type === "quarterly-average"
          ? "bg-indigo-50 text-indigo-700"
          : "bg-amber-50 text-amber-800";

  return (
    <span
      className={`inline-flex rounded-md px-2 py-1.5 text-[10px] font-bold leading-5 ${color}`}
    >
      {period}
    </span>
  );
}

function BankForecastTable() {
  return (
    <DataTable
      minWidth={680}
      headers={[
        "Bank / Institution",
        "Price per Ounce",
        "Forecast Period",
        "Publication Date",
        "Source",
      ]}
      rows={bankForecasts.map((bank) => [
        <div key="name">

          <span>{bank.name}</span>

          <div className="mt-1 text-[10px] font-medium text-slate-500">
            {bank.country}
          </div>

        </div>,

        <span
          key="price"
          className="whitespace-nowrap text-[16px] font-black text-[#176ac8]"
        >
          {formatUSD(bank.target)}
        </span>,

        <ForecastTypeLabel
          key="period"
          type={bank.type}
          period={bank.period}
        />,

        bank.date,

        <SourceLink
          key="source"
          href={bank.source}
        >
          Source
        </SourceLink>,
      ])}
      caption="All forecasts are expressed in US dollars per troy ounce. Annual and quarterly averages are not equivalent to year-end price targets. The Reuters analyst poll is presented separately from individual bank forecasts."
    />
  );
}

/* =========================================================
   FORECAST COMPARISON CHARTS
========================================================= */

function ForecastChart({
  title,
  description,
  forecasts,
  average,
}: {
  title: string;
  description: string;
  forecasts: BankForecast[];
  average: number;
}) {
  return (
    <div className="flex min-w-0 flex-col rounded-[17px] border border-[#dce6ef] bg-white p-4 sm:p-5">

      <h3 className="text-[16px] font-black leading-7 text-[#102747] sm:text-[19px]">
        {title}
      </h3>

      <p className="mt-2 text-[11px] leading-6 text-slate-500">
        {description}
      </p>

      <div className="my-6 flex-1 space-y-6">

        {forecasts.map((bank) => (

          <div key={`${bank.name}-${bank.type}`}>

            <div className="mb-2 flex items-center justify-between gap-2">

              <span className="text-[11px] font-black text-[#102747] sm:text-[13px]">
                {bank.name}
              </span>

              <span className="text-[14px] font-black tabular-nums text-[#102747]">
                {formatUSD(bank.target, 0)}
              </span>

            </div>

            <div className="h-8 overflow-hidden rounded-md bg-[#edf2f7]">

              <div
                className="h-full rounded-md"
                style={{
                  width: `${bank.target}%`,
                  backgroundColor: bank.color,
                }}
              />

            </div>

          </div>

        ))}

      </div>

      <div className="mt-auto rounded-xl border border-[#dce6ef] bg-[#f1f5f9] p-4 text-center">

        <span className="text-[11px] font-bold text-slate-500">
          Arithmetic Sample Average
        </span>

        <div className="mt-2 text-[28px] font-black text-[#102747]">
          {formatUSD(average)}
        </div>

      </div>

    </div>
  );
}

function BankForecastCharts() {
  return (
    <div className="!my-7">

      <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-2">

        <ForecastChart
          title="2027 Annual Average Forecasts"
          description="Three banks – average silver price throughout 2027"
          forecasts={annualForecasts}
          average={averageAnnualForecast}
        />

        <ForecastChart
          title="2027 Year-End Price Targets"
          description="Two banks – silver price targets for the end of 2027"
          forecasts={yearEndForecasts}
          average={averageYearEndForecast}
        />

      </div>

      <div className="mt-3 flex flex-col items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 text-center sm:flex-row sm:text-left">

        <div>

          <h4 className="text-[13px] font-black text-[#102747]">
            Reuters Precious Metals Analyst Poll
          </h4>

          <p className="mt-1 text-[11px] leading-6 text-slate-500">
            Published estimate for the 2027 average silver price
          </p>

        </div>

        <span className="text-[28px] font-black text-[#176ac8]">
          {formatUSD(reutersForecast)}
        </span>

      </div>

      <p className="mt-3 text-center text-[11px] leading-7 text-slate-500">

        The Reuters poll and quarterly forecasts are
        excluded from the individual bank averages to
        avoid mixing forecast periods or counting the
        same institution more than once.

      </p>

    </div>
  );
}

/* =========================================================
   POTENTIAL PRICE CHANGE TABLE
========================================================= */

function ForecastChangeTable() {
  return (
    <DataTable
      minWidth={560}
      headers={[
        "Bank",
        "Reference Price",
        "2027 Year-End Target",
        "Theoretical Change",
      ]}
      rows={yearEndForecasts.map((bank) => {
        const change =
          calculateChange(bank.target);

        return [
          bank.name,

          formatUSD(REFERENCE_PRICE),

          <span
            key="target"
            className="font-black text-[#176ac8]"
          >
            {formatUSD(bank.target)}
          </span>,

          <span
            key="change"
            className={`font-black ${
              change >= 0
                ? "text-green-700"
                : "text-red-700"
            }`}
          >
            {change >= 0 ? "+" : ""}
            {formatNumber(change, 1)}%
          </span>,
        ];
      })}
      caption="Theoretical changes are calculated using the historical reference price of $43.99 on November 27, 2026. These figures exclude trading costs and do not represent guaranteed investment returns."
    />
  );
}

/* =========================================================
   INDIVIDUAL BANK FORECAST ANALYSIS
========================================================= */

const bankAnalysis = [
  {
    name: "Bank of America",

    country: "United States",

    target: "$70 / $75",

    period: "Annual Average / Q2 and Q3 Average",

    date: "November 16, 2026",

    description:
      "Bank of America's outlook connects a potential silver recovery with improving monetary and investment conditions and the possibility of renewed supply tightness during 2027. Its quarterly estimate suggests stronger prices during the middle of the year relative to the full-year average.",

    source: sources[0].url,
  },
  {
    name: "Commerzbank",

    country: "Germany",

    target: "$80",

    period: "End of 2027",

    date: "July 28, 2026",

    description:
      "The German bank reduced its silver forecasts during July following weaker market performance but retained a longer-term recovery outlook. Persistent supply deficits and a potential improvement in precious metals sentiment remain important considerations when assessing this target.",

    source: sources[3].url,
  },
  {
    name: "UBS",

    country: "Switzerland",

    target: "$65",

    period: "End of 2027",

    date: "November 18, 2026",

    description:
      "The November estimate reported for UBS suggests a possible recovery in silver without necessarily revisiting its previous record high. The target forms part of a broader precious metals outlook that also considers the direction of gold prices.",

    source: sources[2].url,
  },
  {
    name: "HSBC",

    country: "United Kingdom",

    target: "$68",

    period: "2027 Annual Average",

    date: "May 14, 2026",

    description:
      "HSBC's outlook considers the possibility of a narrowing supply deficit and industrial responses to elevated silver prices, including reduced silver usage and substitution. The forecast predates the significant market developments recorded during November.",

    source: sources[4].url,
  },
  {
    name: "J.P. Morgan",

    country: "United States",

    target: "$63",

    period: "2027 Annual Average",

    date: "August 2026",

    description:
      "The bank's published silver research highlights the importance of monetary conditions alongside changes in industrial demand, supply availability and investment flows. Silver's sensitivity to these factors can contribute to greater price volatility relative to gold.",

    source: sources[5].url,
  },
];

function BankAnalysisCards() {
  return (
    <div className="!my-7 space-y-3">

      {bankAnalysis.map((bank) => (

        <div
          key={bank.name}
          className="overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
        >

          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-2.5 border-b border-[#e3eaf1] bg-[#f1f5f9] p-3 sm:flex sm:flex-wrap sm:justify-between sm:gap-3 sm:p-5">

            <div className="min-w-0">

              <h3 className="max-sm:!m-0 text-[14px] font-black text-[#102747] max-sm:leading-6 sm:text-[21px]">
                {bank.name}
              </h3>

              <div className="mt-1 text-[10px] font-bold text-slate-500 max-sm:leading-5">
                {bank.country} | {bank.date}
              </div>

            </div>

            <div className="flex min-h-[85px] min-w-0 flex-col items-center justify-center rounded-lg border border-blue-100 bg-white px-2 py-3 text-center sm:block sm:min-h-0 sm:px-4">

              <div className="text-[19px] font-black text-[#176ac8] max-sm:whitespace-nowrap sm:text-[23px]">
                {bank.target}
              </div>

              <div className="mt-1 text-[10px] font-bold text-slate-500 max-sm:leading-5">
                {bank.period}
              </div>

            </div>

          </div>

          <div className="p-4 sm:p-5">

            <p className="text-[13px] leading-8 text-[#475569] sm:text-[14px]">
              {bank.description}
            </p>

            <div className="mt-3 text-[11px]">

              <SourceLink href={bank.source}>
                View Forecast Source
              </SourceLink>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   FORECAST REVISION CHART
========================================================= */

function ForecastRevisionChart() {
  const revisions = [
    {
      label: "Previous Forecast",
      date: "January 2026",
      value: 57,
      color: "#a5b5c5",
    },
    {
      label: "Revised Forecast",
      date: "May 2026",
      value: 68,
      color: "#176ac8",
    },
  ];

  return (
    <div className="!my-7 rounded-[17px] border border-[#dce6ef] bg-white p-4 sm:p-6">

      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>

          <h3 className="text-[18px] font-black text-[#102747]">
            HSBC Silver Forecast Revision
          </h3>

          <p className="mt-2 text-[11px] text-slate-500">
            2027 annual average price per troy ounce
          </p>

        </div>

        <div className="rounded-lg bg-blue-50 px-3 py-2 text-[20px] font-black text-[#176ac8]">
          +{formatNumber(
            calculateChange(68, 57),
            1
          )}%
        </div>

      </div>

      <div className="mt-6 space-y-6">

        {revisions.map((item) => (

          <div key={item.label}>

            <div className="mb-2 flex items-center justify-between gap-3">

              <div>

                <span className="text-[13px] font-black text-[#102747]">
                  {item.label}
                </span>

                <span className="ml-2 text-[11px] text-slate-500">
                  {item.date}
                </span>

              </div>

              <span className="text-[15px] font-black">
                {formatUSD(item.value, 0)}
              </span>

            </div>

            <div className="h-9 overflow-hidden rounded-lg bg-[#edf2f7]">

              <div
                className="h-full rounded-lg"
                style={{
                  width: `${item.value}%`,
                  backgroundColor: item.color,
                }}
              />

            </div>

          </div>

        ))}

      </div>

      <p className="mt-5 text-[11px] leading-7 text-slate-500">

        This comparison relates to HSBC's published
        estimates for the same annual forecast period.
        The percentage represents a forecast revision,
        not an actual silver market return.

        {" "}

        <SourceLink href={sources[10].url}>
          Previous Forecast
        </SourceLink>

        {" | "}

        <SourceLink href={sources[4].url}>
          Revised Forecast
        </SourceLink>

      </p>

    </div>
  );
}

/* =========================================================
   GLOBAL SILVER SUPPLY AND DEMAND
========================================================= */

const silverMarketData = [
  { year: "2021", deficit: 84 },
  { year: "2022", deficit: 254 },
  { year: "2023", deficit: 195 },
  { year: "2024", deficit: 124 },
  { year: "2025", deficit: 54 },
  { year: "2026E", deficit: 35 },
];

const cumulativeDeficit =
  silverMarketData.reduce(
    (sum, item) => sum + item.deficit,
    0
  );

function SilverSupplyDemand() {
  const figures = [
    {
      label: "Total Supply",
      value: "1,045",
      unit: "Million Ounces",
      color: "#647b91",
    },
    {
      label: "Total Demand",
      value: "1,081",
      unit: "Million Ounces",
      color: "#176ac8",
    },
    {
      label: "Industrial Demand",
      value: "640",
      unit: "Million Ounces",
      color: "#102747",
    },
    {
      label: "Estimated Deficit",
      value: "35",
      unit: "Million Ounces",
      color: "#b45309",
    },
  ];

  return (
    <div className="!my-7">

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

        {figures.map((figure) => (

          <div
            key={figure.label}
            className="rounded-[15px] border border-[#dce6ef] bg-[#f8fafc] px-3 py-5 text-center"
          >

            <div className="text-[11px] font-bold leading-6 text-slate-500">
              {figure.label}
            </div>

            <div
              style={{ color: figure.color }}
              className="mt-3 text-[29px] font-black tabular-nums sm:text-[34px]"
            >
              {figure.value}
            </div>

            <div className="mt-2 text-[10px] font-bold text-slate-500">
              {figure.unit}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-5 rounded-[17px] border border-[#dce6ef] bg-white p-4 sm:p-6">

        <h3 className="text-[18px] font-black leading-8 text-[#102747] sm:text-[22px]">
          Annual Global Silver Market Deficit
        </h3>

        <p className="mt-2 text-[11px] leading-6 text-slate-500">
          Million troy ounces – 2021 to 2026
        </p>

        <div className="mt-8 flex h-[210px] items-end gap-2 border-b border-slate-300 px-1 sm:h-[260px] sm:gap-5">

          {silverMarketData.map((item) => (

            <div
              key={item.year}
              className="flex h-full min-w-0 flex-1 flex-col justify-end"
            >

              <div className="mb-2 text-center text-[12px] font-black text-[#102747] sm:text-[15px]">
                {item.deficit}
              </div>

              <div
                className={`mx-auto w-full max-w-[75px] rounded-t-lg ${
                  item.year === "2026E"
                    ? "border-2 border-dashed border-[#647b91] bg-[#dce6ef]"
                    : "bg-[#527ba4]"
                }`}
                style={{
                  height: `${(item.deficit / 280) * 85}%`,
                }}
              />

            </div>

          ))}

        </div>

        <div className="mt-3 flex gap-2 px-1 sm:gap-5">

          {silverMarketData.map((item) => (

            <div
              key={item.year}
              className="min-w-0 flex-1 text-center text-[10px] font-bold text-slate-500 sm:text-[12px]"
            >
              {item.year}
            </div>

          ))}

        </div>

        <div className="mt-6 rounded-xl border border-blue-100 bg-[#f0f5fb] p-4">

          <div className="flex flex-wrap items-center justify-between gap-3">

            <span className="text-[13px] font-black text-[#102747]">
              Approximate Cumulative Deficit, 2021–2026
            </span>

            <span className="text-[25px] font-black text-[#176ac8]">
              {cumulativeDeficit}M oz
            </span>

          </div>

        </div>

        <p className="mt-4 text-[11px] leading-7 text-slate-500">

          Source: The Silver Institute and Metals Focus,
          November 2026 market review. The 2026 figures
          are estimates. Totals may differ because of
          rounding in the published data.

          {" "}

          <SourceLink href={sources[7].url}>
            Original Market Review
          </SourceLink>

        </p>

      </div>

    </div>
  );
}

/* =========================================================
   SUPPLY AND DEMAND TABLE
========================================================= */

function SupplyDemandTable() {
  const rows = [
    ["Mine Production", "839", "834"],
    ["Recycling", "198", "210"],
    ["Total Supply", "1,078", "1,045"],
    ["Industrial Demand", "657", "640"],
    ["Jewellery Demand", "189", "148"],
    ["Bars and Coins", "219", "215"],
    ["Total Demand", "1,132", "1,081"],
    ["Market Deficit", "54", "35"],
  ];

  return (
    <DataTable
      minWidth={340}
      headers={[
        "Market Indicator",
        "2025",
        "2026 Estimate",
      ]}
      rows={rows.map((row) => [
        row[0],
        row[1],

        <span
          key="2026"
          className="font-black text-[#176ac8]"
        >
          {row[2]}
        </span>,
      ])}
      caption="All quantities are expressed in millions of troy ounces. The table includes selected indicators from The Silver Institute and Metals Focus, rather than every component of global supply and demand."
    />
  );
}

/* =========================================================
   INDUSTRIAL DEMAND STRUCTURE
========================================================= */

function IndustrialDemandChart() {
  const industrial = 640;

  const outsideSolar = 492;

  const solar =
    industrial - outsideSolar;

  const solarShare =
    (solar / industrial) * 100;

  const otherShare =
    (outsideSolar / industrial) * 100;

  const circumference =
    2 * Math.PI * 46;

  return (
    <div className="!my-7 rounded-[17px] border border-[#dce6ef] bg-white p-4 sm:p-6">

      <h3 className="text-[18px] font-black leading-8 text-[#102747]">
        Estimated Industrial Silver Demand in 2026
      </h3>

      <div className="my-6 flex flex-col items-center gap-6 sm:flex-row">

        <div className="relative flex h-[185px] w-[185px] shrink-0 items-center justify-center">

          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 h-full w-full -rotate-90"
            aria-hidden="true"
          >

            <circle
              cx="60"
              cy="60"
              r="46"
              fill="none"
              stroke="#e7edf3"
              strokeWidth="17"
            />

            <circle
              cx="60"
              cy="60"
              r="46"
              fill="none"
              stroke="#176ac8"
              strokeWidth="17"
              strokeDasharray={`${(otherShare / 100) * circumference} ${circumference}`}
            />

            <circle
              cx="60"
              cy="60"
              r="46"
              fill="none"
              stroke="#94a9bd"
              strokeWidth="17"
              strokeDasharray={`${(solarShare / 100) * circumference} ${circumference}`}
              strokeDashoffset={
                -(otherShare / 100) * circumference
              }
            />

          </svg>

          <div className="relative text-center">

            <div className="text-[34px] font-black text-[#102747]">
              {industrial}
            </div>

            <div className="text-[10px] font-bold text-slate-500">
              Million Ounces
            </div>

          </div>

        </div>

        <div className="w-full flex-1 space-y-3">

          <div className="rounded-xl border border-blue-100 bg-[#f1f6fc] p-3">

            <div className="flex items-center justify-between gap-2">

              <span className="flex items-center gap-2 text-[12px] font-black text-[#102747]">

                <span className="h-3 w-3 rounded-sm bg-[#176ac8]" />

                Other Industrial Uses

              </span>

              <span className="text-[19px] font-black text-[#176ac8]">
                {formatNumber(otherShare, 1)}%
              </span>

            </div>

            <p className="mt-2 text-[11px] leading-6 text-slate-500">
              Approximately {outsideSolar} million ounces
            </p>

          </div>

          <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3">

            <div className="flex items-center justify-between gap-2">

              <span className="flex items-center gap-2 text-[12px] font-black text-[#102747]">

                <span className="h-3 w-3 rounded-sm bg-[#94a9bd]" />

                Solar Photovoltaics

              </span>

              <span className="text-[19px] font-black text-[#647b91]">
                {formatNumber(solarShare, 1)}%
              </span>

            </div>

            <p className="mt-2 text-[11px] leading-6 text-slate-500">
              Approximately {solar} million ounces
            </p>

          </div>

        </div>

      </div>

      <p className="text-[11px] leading-7 text-slate-500">

        Estimates based on the industrial demand figures
        presented in The Silver Institute's November
        2026 review. Photovoltaic demand is derived from
        the difference between total industrial demand
        and industrial demand excluding photovoltaics.

      </p>

    </div>
  );
}

/* =========================================================
   INDUSTRIAL APPLICATIONS
========================================================= */

const industrialApplications = [
  {
    title: "Solar Energy",
    description:
      "Silver is used in photovoltaic cells because of its electrical conductivity. Elevated silver prices, however, encourage manufacturers to reduce silver consumption per cell and investigate alternative materials.",
    icon: "solar",
  },
  {
    title: "Electric Vehicles",
    description:
      "Silver is used in electrical and electronic components, charging infrastructure and certain automotive systems. Continued electrification could support demand, although usage varies by technology.",
    icon: "car",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Growing investment in data centres, servers and electrical infrastructure may support demand for conductive materials. Direct silver consumption from AI infrastructure remains relatively small compared with total global demand.",
    icon: "chip",
  },
  {
    title: "Electronics and Communications",
    description:
      "Silver's conductive properties make it useful in electrical contacts, electronic components and communications equipment, linking part of global demand to manufacturing activity and technological development.",
    icon: "electric",
  },
];

function IndustryIcon({
  type,
}: {
  type: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="27"
      height="27"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >

      {type === "solar" ? (

        <>
          <path d="M4 11h16l2 9H2l2-9Z" />
          <path d="M8 11l-1 9M16 11l1 9M3 15h18" />
          <circle cx="12" cy="5" r="2.5" />
          <path d="M12 1v1M7 5H5M17 5h2M8.5 1.5l1 1M15.5 1.5l-1 1" />
        </>

      ) : type === "car" ? (

        <>
          <path d="m5 11 2-6h10l2 6" />
          <rect x="3" y="11" width="18" height="7" rx="2" />
          <path d="M6 18v2M18 18v2M6 14h2M16 14h2" />
          <path d="m12 6-2 3h3l-1 2" />
        </>

      ) : type === "chip" ? (

        <>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9" y="9" width="6" height="6" rx="1" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </>

      ) : (

        <>
          <path d="m13 2-9 12h7l-1 8 10-13h-8l1-7Z" />
        </>

      )}

    </svg>
  );
}

function IndustrialApplicationCards() {
  return (
    <div className="!my-7 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {industrialApplications.map((item) => (

        <div
          key={item.title}
          className="rounded-[15px] border border-[#dce6ef] bg-gradient-to-b from-white to-[#f5f8fc] p-4 sm:p-5"
        >

          <div className="flex items-center gap-3">

            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8] shadow-sm">

              <IndustryIcon type={item.icon} />

            </span>

            <h3 className="text-[15px] font-black text-[#102747] sm:text-[17px]">
              {item.title}
            </h3>

          </div>

          <p className="mt-4 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
            {item.description}
          </p>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   ECONOMIC FACTORS
========================================================= */

const economicFactors = [
  {
    factor: "US Interest Rates",
    bullish: "Declining real yields",
    bearish: "Persistent monetary tightening",
  },
  {
    factor: "US Dollar",
    bullish: "Weaker US dollar",
    bearish: "Stronger US dollar",
  },
  {
    factor: "Industrial Growth",
    bullish: "Global manufacturing recovery",
    bearish: "Recession and weaker production",
  },
  {
    factor: "Solar Energy",
    bullish: "Higher total silver consumption",
    bearish: "Thrifting and material substitution",
  },
  {
    factor: "Global Supply",
    bullish: "Persistent supply deficits",
    bearish: "Higher output and recycling",
  },
  {
    factor: "Investment Funds",
    bullish: "Renewed silver investment inflows",
    bearish: "Significant fund outflows",
  },
  {
    factor: "Gold Prices",
    bullish: "Precious metals recovery",
    bearish: "Gold correction and widening ratio",
  },
];

function EconomicFactorsTable() {
  return (
    <DataTable
      minWidth={520}
      headers={[
        "Economic Factor",
        "Potential Bullish Impact",
        "Potential Bearish Impact",
      ]}
      rows={economicFactors.map((item) => [
        item.factor,

        <span
          key="bullish"
          className="font-medium text-green-700"
        >
          {item.bullish}
        </span>,

        <span
          key="bearish"
          className="font-medium text-[#b45309]"
        >
          {item.bearish}
        </span>,
      ])}
      caption="The table illustrates potential economic relationships. Their effects may vary depending on wider financial conditions and market positioning."
    />
  );
}

/* =========================================================
   GOLD-TO-SILVER RATIO
========================================================= */

function GoldSilverRatioFormula() {
  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-[#f1f5f9]">

      <div className="border-b border-[#dce6ef] bg-gradient-to-r from-[#102747] to-[#3b5268] p-5 text-center text-white">

        <h3 className="text-[18px] font-black sm:text-[23px]">
          The Gold-to-Silver Ratio
        </h3>

        <p className="mt-2 text-[12px] font-bold text-slate-300">
          Relative Precious Metals Valuation
        </p>

      </div>

      <div className="p-4 sm:p-6">

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-[#e9dfc6] bg-[#fffcf4] p-4 text-center">

            <div className="mx-auto mb-3 flex h-12 w-16 items-center justify-center">

              <svg
                viewBox="0 0 64 40"
                width="64"
                height="40"
                aria-hidden="true"
              >
                <path
                  d="M12 10h40l9 22H3Z"
                  fill="#b89241"
                />
                <path
                  d="M12 10h40l-7 9H19Z"
                  fill="#e8c978"
                />
                <path
                  d="M3 32h58l-9-6H12Z"
                  fill="#a17b30"
                />
              </svg>

            </div>

            <div className="text-[11px] font-bold text-[#967020]">
              Gold Price per Ounce
            </div>

            <div className="mt-3 text-[27px] font-black text-[#967020] sm:text-[34px]">
              $4,500
            </div>

          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">

            <div className="mx-auto mb-3 flex h-12 w-16 items-center justify-center">

              <svg
                viewBox="0 0 64 40"
                width="64"
                height="40"
                aria-hidden="true"
              >
                <path
                  d="M12 10h40l9 22H3Z"
                  fill="#8297aa"
                />
                <path
                  d="M12 10h40l-7 9H19Z"
                  fill="#d9e3eb"
                />
                <path
                  d="M3 32h58l-9-6H12Z"
                  fill="#647b91"
                />
              </svg>

            </div>

            <div className="text-[11px] font-bold text-slate-500">
              Theoretical Silver Price
            </div>

            <div className="mt-3 text-[27px] font-black text-[#475569] sm:text-[34px]">
              {formatUSD(
                calculateSilverFromGold(4500, 70)
              )}
            </div>

          </div>

        </div>

        <div className="mt-4 rounded-xl border border-blue-100 bg-white p-4 text-center">

          <div className="text-[20px] font-black tabular-nums text-[#102747] sm:text-[27px]">
            $4,500 ÷ 70 = $64.29
          </div>

          <p className="mt-3 text-[11px] leading-6 text-slate-500">
            Illustrative calculation using a gold-to-silver ratio of 70:1
          </p>

        </div>

      </div>

    </div>
  );
}

function GoldSilverMatrix() {
  const goldPrices = [
    4000,
    4500,
    5000,
    5500,
  ];

  const ratios = [
    50,
    60,
    70,
    80,
  ];

  return (
    <DataTable
      minWidth={430}
      headers={[
        "Gold Price",
        ...ratios.map(
          (ratio) => `${ratio}:1 Ratio`
        ),
      ]}
      rows={goldPrices.map((goldPrice) => [
        <span
          key="gold"
          className="font-black text-[#967020]"
        >
          {formatUSD(goldPrice, 0)}
        </span>,

        ...ratios.map((ratio) => (

          <span
            key={ratio}
            className="whitespace-nowrap font-black text-[#176ac8]"
          >
            {formatUSD(
              calculateSilverFromGold(
                goldPrice,
                ratio
              )
            )}
          </span>

        )),
      ])}
      caption="All figures are illustrative calculations derived from dividing the assumed gold price by the gold-to-silver ratio. They are not independent bank forecasts or guaranteed future prices."
    />
  );
}

/* =========================================================
   RELATED GOLD FORECAST CTA
========================================================= */

function GoldForecastCTA() {
  return (
    <Link
      href={LINKS.goldForecast}
      className="group !my-7 flex min-w-0 flex-col overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white transition hover:border-[#176ac8] sm:flex-row"
    >

      <div className="h-[170px] w-full shrink-0 overflow-hidden bg-[#f1f5f9] sm:h-auto sm:w-[190px]">

        <img
          src="/articles/gold-price-forecast-2027.webp"
          alt="Gold price forecast for 2027"
          loading="lazy"
          className="!m-0 !h-full !w-full object-cover"
        />

      </div>

      <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">

        <div className="text-[11px] font-black text-[#176ac8]">
          Related Broker Alarab Research
        </div>

        <h3 className="mt-2 text-[17px] font-black leading-8 text-[#102747] group-hover:text-[#176ac8] sm:text-[20px]">
          Gold Price Forecast 2027 – Global Bank Predictions
        </h3>

        <p className="mt-2 text-[12px] leading-7 text-slate-500">

          Explore global bank gold forecasts and the
          monetary and investment factors that could
          influence both precious metals during 2027.

        </p>

        <span className="mt-3 text-[12px] font-black text-[#176ac8]">
          Read the Full Research Report →
        </span>

      </div>

    </Link>
  );
}

/* =========================================================
   SILVER PRICE SCENARIOS
========================================================= */

const silverScenarios = [
  {
    name: "Bullish Scenario",

    range: "$80 – $100",

    description:
      "An illustrative recovery scenario in which several supportive factors emerge simultaneously.",

    factors: [
      "Declining US real interest rates.",
      "Stronger investment and industrial demand.",
      "Renewed inflows into silver-backed funds.",
      "Tight physical supply and stronger gold prices.",
    ],

    color: "#15803d",

    background: "#f3faf5",

    border: "#cde8d5",
  },
  {
    name: "Base Scenario",

    range: "$60 – $80",

    description:
      "An illustrative recovery range informed by the bank forecasts examined in this report.",

    factors: [
      "Gradual recovery in precious metals.",
      "Mixed but resilient industrial demand.",
      "Progressive changes in monetary policy.",
      "Continued market volatility.",
    ],

    color: "#176ac8",

    background: "#f2f7fd",

    border: "#cfdef0",
  },
  {
    name: "Bearish Scenario",

    range: "$35 – $50",

    description:
      "An illustrative downside scenario exploring persistent financial and economic headwinds.",

    factors: [
      "Elevated interest rates and a stronger dollar.",
      "Weak global industrial growth.",
      "Accelerating silver substitution.",
      "Outflows from precious metals funds.",
    ],

    color: "#b45309",

    background: "#fffbf3",

    border: "#f0dfbf",
  },
];

function SilverScenarioCards() {
  return (
    <div className="!my-7">

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">

        {silverScenarios.map((scenario) => (

          <div
            key={scenario.name}
            className="flex min-w-0 flex-col overflow-hidden rounded-[17px] border"
            style={{
              borderColor: scenario.border,
              backgroundColor: scenario.background,
            }}
          >

            <div
              className="h-1.5"
              style={{
                backgroundColor: scenario.color,
              }}
            />

            <div className="flex flex-1 flex-col p-4 sm:p-5">

              <h3
                className="text-center text-[16px] font-black"
                style={{ color: scenario.color }}
              >
                {scenario.name}
              </h3>

              <div
                className="my-5 rounded-xl bg-white/80 p-3 text-center text-[25px] font-black tabular-nums"
                style={{ color: scenario.color }}
              >
                {scenario.range}
              </div>

              <p className="text-[12px] leading-7 text-slate-600">
                {scenario.description}
              </p>

              <ul className="mt-5 space-y-3">

                {scenario.factors.map((factor) => (

                  <li
                    key={factor}
                    className="flex items-start gap-2 text-[12px] leading-7 text-slate-600"
                  >

                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: scenario.color,
                      }}
                    />

                    {factor}

                  </li>

                ))}

              </ul>

            </div>

          </div>

        ))}

      </div>

      <p className="mt-4 text-center text-[11px] leading-7 text-slate-500">

        These scenarios are illustrative analytical
        ranges prepared by the Broker Alarab research
        team. They are not bank price targets or
        statistically modelled probability intervals.
        Prices may move outside these ranges.

      </p>

    </div>
  );
}

/* =========================================================
   SILVER PRICE MILESTONES
========================================================= */

function SilverMilestones() {
  const targets = [
    50,
    60,
    70,
    80,
    100,
    JANUARY_HIGH,
  ];

  return (
    <DataTable
      minWidth={320}
      headers={[
        "Silver Price per Ounce",
        "Change from Reference Price",
      ]}
      rows={targets.map((target) => [
        <span
          key="target"
          className="text-[15px] font-black text-[#102747]"
        >
          {formatUSD(target)}
        </span>,

        <span
          key="change"
          className="font-black text-[#176ac8]"
        >
          +{formatNumber(
            calculateChange(target),
            1
          )}%
        </span>,
      ])}
      caption="These figures illustrate the mathematical change required from the $43.99 historical reference price. They are not technical trading targets or investment recommendations."
    />
  );
}

/* =========================================================
   INTERNATIONAL SILVER MARKETS

   All exchange rates below are explicitly illustrative.
   They are not presented as live quotations or 2027
   foreign exchange forecasts.
========================================================= */

const internationalMarkets = [
  {
    country: "United States",
    flag: "🇺🇸",
    flagCode: "us",
    currency: "US Dollar",
    code: "USD",
    rate: 1,
  },
  {
    country: "United Kingdom",
    flag: "🇬🇧",
    flagCode: "gb",
    currency: "British Pound",
    code: "GBP",
    rate: 0.80,
  },
  {
    country: "Euro Area",
    flag: "🇪🇺",
    flagCode: "eu",
    currency: "Euro",
    code: "EUR",
    rate: 0.90,
  },
  {
    country: "Australia",
    flag: "🇦🇺",
    flagCode: "au",
    currency: "Australian Dollar",
    code: "AUD",
    rate: 1.50,
  },
  {
    country: "Singapore",
    flag: "🇸🇬",
    flagCode: "sg",
    currency: "Singapore Dollar",
    code: "SGD",
    rate: 1.30,
  },
  {
    country: "Hong Kong",
    flag: "🇭🇰",
    flagCode: "hk",
    currency: "Hong Kong Dollar",
    code: "HKD",
    rate: 7.80,
  },
];

const LOCAL_REFERENCE_PRICE = 70;

/* =========================================================
   SILVER PURITY AND WEIGHT TABLE
========================================================= */

function SilverPurityTable() {
  const targets = [
    60,
    65,
    70,
    80,
    100,
  ];

  return (
    <DataTable
      minWidth={530}
      headers={[
        "Silver per Ounce",
        "999 Silver per Gram",
        "925 Silver per Gram",
        "999 Silver per Kilogram",
      ]}
      rows={targets.map((target) => [
        <span
          key="ounce"
          className="font-black text-[#176ac8]"
        >
          {formatUSD(target, 0)}
        </span>,

        formatUSD(
          calculateSilverGram(target, 0.999)
        ),

        formatUSD(
          calculateSilverGram(target, 0.925)
        ),

        <span
          key="kilo"
          className="font-black text-[#102747]"
        >
          {formatUSD(
            calculateSilverKilo(target, 0.999)
          )}
        </span>,
      ])}
      caption="All values are expressed in US dollars and represent theoretical silver content values at the specified purity levels. Dealer premiums, fabrication charges, taxes and delivery costs are excluded."
    />
  );
}

/* =========================================================
   INTERNATIONAL SILVER PRICE TABLE
========================================================= */

function InternationalSilverPricesTable() {
  return (
    <DataTable
      minWidth={690}
      headers={[
        "Market",
        "Currency",
        "Assumed FX Rate",
        "999 Silver / Gram",
        "925 Silver / Gram",
        "999 Silver / Kilogram",
      ]}
      rows={internationalMarkets.map((market) => [
        <span
          key="country"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >

          <img
            src={`https://flagcdn.com/${market.flagCode}.svg`}
            alt=""
            loading="lazy"
            width={24}
            height={16}
            className="!m-0 !h-4 !w-6 rounded-sm object-cover"
          />

          {market.country}

        </span>,

        market.code,

        formatNumber(market.rate, 2),

        <span
          key="999"
          className="font-black text-[#176ac8]"
        >
          {formatNumber(
            calculateSilverGram(
              LOCAL_REFERENCE_PRICE,
              0.999,
              market.rate
            )
          )}
        </span>,

        formatNumber(
          calculateSilverGram(
            LOCAL_REFERENCE_PRICE,
            0.925,
            market.rate
          )
        ),

        <span
          key="kilo"
          className="whitespace-nowrap font-black text-[#102747]"
        >
          {formatNumber(
            calculateSilverKilo(
              LOCAL_REFERENCE_PRICE,
              0.999,
              market.rate
            )
          )}
        </span>,
      ])}
      caption="All calculations assume a hypothetical silver price of $70 per troy ounce. Exchange rates are rounded illustrative assumptions, expressed as units of local currency per US dollar. They are not live exchange rates or currency forecasts for 2027."
    />
  );
}

/* =========================================================
   INTERNATIONAL MARKET CARDS
========================================================= */

function InternationalSilverMarketCards() {
  const selectedMarkets = [
    internationalMarkets[0],
    internationalMarkets[1],
    internationalMarkets[2],
    internationalMarkets[3],
    internationalMarkets[4],
    internationalMarkets[5],
  ];

  return (
    <div className="!my-7">

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        {selectedMarkets.map((market) => (

          <div
            key={market.code}
            className="overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
          >

            {/* COUNTRY HEADER */}

            <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#f1f5f9] p-4">

              <img
                src={`https://flagcdn.com/${market.flagCode}.svg`}
                alt={`${market.country} flag`}
                loading="lazy"
                width={48}
                height={32}
                className="!m-0 !h-8 !w-12 rounded-sm object-cover max-sm:shrink-0"
              />

              <div className="max-sm:min-w-0">

                <h3 className="text-[15px] font-black text-[#102747]">
                  {market.country} Silver Outlook 2027
                </h3>

                <span className="text-[10px] font-bold text-slate-500">
                  {market.code} | Illustrative conversion
                </span>

              </div>

            </div>

            {/* PRICE SCENARIOS */}

            <div className="space-y-2.5 p-3 sm:space-y-3 sm:p-4">

              {[60, 70, 80].map((target) => (

                <div
                  key={target}
                  className="grid grid-cols-2 items-stretch gap-0 rounded-lg border border-slate-100 bg-[#f8fafc] p-3 sm:flex sm:items-center sm:justify-between sm:gap-3"
                >

                  {/* GLOBAL SILVER PRICE */}

                  <div className="flex min-w-0 flex-col items-center justify-center border-r border-[#dce6ef] pr-2 text-center sm:block sm:border-0 sm:pr-0 sm:text-left">

                    <div className="text-[23px] font-black text-[#102747] max-sm:leading-8 max-sm:tabular-nums sm:text-[12px]">
                      {formatUSD(target, 0)}
                    </div>

                    <div className="mt-1 text-[11px] font-medium leading-5 text-slate-600 sm:text-[10px] sm:font-normal sm:leading-normal sm:text-slate-500">
                      Global Ounce Price
                    </div>

                  </div>

                  {/* LOCAL SILVER PRICE */}

                  <div className="flex min-w-0 flex-col items-center justify-center pl-2 text-center sm:block sm:pl-0 sm:text-right">

                    <div className="text-[23px] font-black text-[#176ac8] max-sm:leading-8 max-sm:tabular-nums sm:text-[17px]">

                      {formatNumber(
                        calculateSilverKilo(
                          target,
                          0.999,
                          market.rate
                        ),
                        0
                      )}

                    </div>

                    <div className="mt-1 text-[11px] font-medium leading-5 text-slate-600 sm:text-[10px] sm:font-normal sm:leading-normal sm:text-slate-500">
                      {market.code} / kg of 999 Silver
                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

      <p className="mt-4 text-center text-[11px] leading-7 text-slate-500">

        The country cards illustrate alternative silver
        price scenarios using the same hypothetical
        exchange rates shown in the conversion table.
        Actual local prices will depend on prevailing
        exchange rates and retail costs.

      </p>

    </div>
  );
}

/* =========================================================
   SILVER PRICE CONVERSION FORMULA
========================================================= */

function SilverPriceFormula() {
  return (
    <div className="!my-7 rounded-[16px] border border-[#dce6ef] bg-[#f1f5f9] p-4 text-center sm:p-6">

      <h3 className="text-[17px] font-black text-[#102747] sm:text-[21px]">
        How to Calculate Silver Prices in Your Currency
      </h3>

      <div className="my-4 rounded-xl border border-slate-200 bg-white p-4 text-[15px] font-black leading-9 text-[#102747] sm:text-[18px]">

        Ounce Price ÷ 31.1034768
        × Purity × Exchange Rate

      </div>

      <p className="text-[12px] leading-7 text-slate-500">

        Use 0.999 for 999 fine silver and 0.925 for
        sterling silver. Multiply the resulting gram
        value by 1,000 to calculate the theoretical
        value of one kilogram.

      </p>

      <p className="mt-3 text-[11px] leading-7 text-slate-500">

        Replace the illustrative exchange rate with the
        applicable current exchange rate when calculating
        an actual local currency value.

      </p>

    </div>
  );
}

/* =========================================================
   GOLD VS SILVER COMPARISON
========================================================= */

function GoldSilverComparisonTable() {
  const rows = [
    [
      "Primary Demand",
      "Investment, official reserves and jewellery",
      "Industrial, investment and jewellery demand",
    ],
    [
      "Price Volatility",
      "Generally lower relative volatility",
      "Generally higher relative volatility",
    ],
    [
      "Industrial Sensitivity",
      "Less directly exposed",
      "More directly exposed",
    ],
    [
      "Central Bank Demand",
      "Important source of demand",
      "Not a comparable demand driver",
    ],
    [
      "Purchase Cost per Ounce",
      "Relatively higher",
      "Relatively lower",
    ],
    [
      "Storage for Equal Monetary Value",
      "Less physical storage required",
      "More physical storage required",
    ],
    [
      "Key Risks",
      "Monetary and investment risks",
      "Monetary, industrial and investment risks",
    ],
  ];

  return (
    <DataTable
      minWidth={480}
      headers={[
        "Comparison",
        "Gold XAUUSD",
        "Silver XAGUSD",
      ]}
      rows={rows.map((row) => [
        row[0],

        <span
          key="gold"
          className="font-medium text-[#967020]"
        >
          {row[1]}
        </span>,

        <span
          key="silver"
          className="font-medium text-[#475569]"
        >
          {row[2]}
        </span>,
      ])}
      caption="A general comparison of the characteristics of both precious metals. Their volatility and correlations may change over time, and the comparison does not constitute an investment recommendation."
    />
  );
}

/* =========================================================
   FEATURED BROKERS — SUPABASE
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "xs",
  "icmarkets",
  "oneroyal",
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
    "Explore available metals instruments, trading account specifications, spreads and leverage conditions.",

  xs:
    "Review metals trading instruments, account types, financial licences and trading conditions at XS.",

  icmarkets:
    "Compare account specifications, execution costs and precious metals contract conditions.",

  oneroyal:
    "Explore gold and silver trading specifications, available accounts and regulatory information.",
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
        "Silver forecast EN article brokers:",
        error.message
      );

      return [];
    }

    const brokers =
      (data ?? []) as ArticleBroker[];

    return BROKER_SLUGS
      .map((slug) =>
        brokers.find(
          (broker) => broker.slug === slug
        )
      )
      .filter(
        (broker): broker is ArticleBroker =>
          broker !== undefined
      );

  } catch (error) {
    console.error(
      "Silver EN article broker request failed:",
      error
    );

    return [];
  }
}

function getSafeAccountUrl(
  url: string | null
) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    if (parsed.protocol !== "https:") {
      return null;
    }

    return parsed.href;

  } catch {
    return null;
  }
}

/* =========================================================
   COMMERCIAL BROKER PLACEMENT
========================================================= */

function SilverBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-8 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white">

      {/* SECTION HEADER */}

      <div className="bg-gradient-to-r from-[#102747] to-[#3a526a] px-4 py-4 text-white sm:px-6 sm:py-5">

        <span className="text-[11px] font-black text-slate-300">
          Precious Metals Broker Directory
        </span>

        <h3 className="mt-2 text-[17px] font-black leading-8 sm:text-[25px] sm:leading-9">
          Silver Trading Brokers – XAGUSD
        </h3>

        <p className="mt-2 text-[11px] leading-6 text-slate-200 sm:text-[13px] sm:leading-7">

          Compare trading accounts, financial licences
          and silver trading costs before choosing a broker.

        </p>

      </div>

      {/* ==========================================
          MOBILE BROKER CARDS
          MOBILE ONLY
      ========================================== */}

      <div className="space-y-2 bg-[#f5f8fc] p-2 sm:hidden">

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
              className="overflow-hidden rounded-[12px] border border-[#dce6ef] bg-white p-2.5 shadow-sm"
            >

              {/* LOGO AND RATING */}

              <div className="flex items-center justify-between gap-2">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex h-[78px] min-w-0 flex-1 items-center justify-center overflow-hidden"
                >

                  {broker.logo ? (

                    <div className="relative flex h-[78px] w-full items-center justify-center">

                      <img
                        src={broker.logo}
                        alt={`${name} logo`}
                        loading="lazy"
                        className="!m-0 !block !h-[74px] !w-[165px] !max-w-full !rounded-none object-contain"
                        style={{
                          transform:
                            broker.slug === "oneroyal"
                              ? "scale(1.20)"
                              : "scale(1.85)",
                        }}
                      />

                    </div>

                  ) : (

                    <span className="text-[19px] font-black text-[#102747]">
                      {name}
                    </span>

                  )}

                </Link>

                {/* BROKER RATING */}

                <div className="flex h-[57px] w-[76px] shrink-0 flex-col items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc]">

                  <div className="flex items-center justify-center gap-1">

                    <span className="text-[20px] font-black leading-none tabular-nums text-[#176ac8]">

                      {broker.rating != null
                        ? Number(broker.rating).toFixed(2)
                        : "—"}

                    </span>

                    <span className="text-[15px] text-amber-500">
                      ★
                    </span>

                  </div>

                  <span className="mt-1 text-[10px] font-medium text-slate-500">
                    Out of 5
                  </span>

                </div>

              </div>

              {/* MOBILE ACTION BUTTONS */}

              <div className="mt-1.5 grid grid-cols-2 gap-2">

                {accountUrl && (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black text-white transition hover:bg-[#1058a9]"
                  >
                    Check Availability
                  </a>

                )}

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black text-[#176ac8] transition hover:bg-blue-50 ${
                    !accountUrl ? "col-span-2" : ""
                  }`}
                >
                  Read Review
                </Link>

              </div>

            </div>

          );
        })}

      </div>

      {/* ==========================================
          DESKTOP AND TABLET BROKER CARDS
          ORIGINAL DESIGN
      ========================================== */}

      <div className="hidden grid-cols-2 items-stretch gap-2.5 bg-[#f5f8fc] p-3 sm:grid lg:grid-cols-4 lg:gap-3 lg:p-4">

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
              className="group flex min-w-0 flex-col rounded-[15px] border border-[#dce6ef] bg-white p-2.5 shadow-sm transition hover:border-blue-300 sm:p-4"
            >

              {/* BROKER LOGO */}

              <Link
                href={`/en/brokers/${broker.slug}`}
                className="flex h-[90px] w-full items-center justify-center overflow-hidden sm:h-[115px] lg:h-[130px]"
              >

                {broker.logo ? (

                  <img
                    src={broker.logo}
                    alt={`${name} logo`}
                    loading="lazy"
                    className="!m-0 !block !h-full !w-full !max-w-none !rounded-none object-contain"
                    style={{
                      transform: "scale(1.65)",
                    }}
                  />

                ) : (

                  <span className="text-center text-[20px] font-black text-[#102747]">
                    {name}
                  </span>

                )}

              </Link>

              {/* BROKER NAME */}

              <div className="mt-1 text-center text-[14px] font-black text-[#102747] sm:text-[17px]">
                {name}
              </div>

              {/* BROKER RATING */}

              <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-[#edf4fc] px-2 py-3">

                <span className="text-[19px] text-amber-500 sm:text-[22px]">
                  ★
                </span>

                <span className="text-[23px] font-black leading-none tabular-nums text-[#176ac8] sm:text-[29px]">

                  {broker.rating != null
                    ? Number(broker.rating).toFixed(2)
                    : "—"}

                </span>

                <span className="text-[10px] font-bold text-slate-500">
                  / 5
                </span>

              </div>

              {/* INSTRUMENT */}

              <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">

                <span className="rounded-md border border-slate-200 bg-[#f1f5f9] px-2 py-1 text-[10px] font-black text-[#475569]">
                  XAGUSD
                </span>

                <span className="rounded-md border border-blue-100 bg-blue-50 px-2 py-1 text-[10px] font-bold text-[#176ac8]">
                  Metals
                </span>

              </div>

              {/* DESCRIPTION */}

              <p className="my-4 flex-1 text-center text-[11px] leading-6 text-slate-600 sm:text-[12px] sm:leading-7">
                {brokerDescriptions[broker.slug]}
              </p>

              {/* DESKTOP BUTTONS */}

              <div className="mt-auto grid grid-cols-1 gap-2">

                {accountUrl && (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[42px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black text-white transition hover:bg-[#1058a9]"
                  >
                    Check Availability
                  </a>

                )}

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex min-h-[40px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[11px] font-black text-[#176ac8] transition hover:bg-blue-50"
                >
                  Read Review
                </Link>

              </div>

            </div>

          );
        })}

      </div>

      {/* DISCLOSURE */}

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        The companies displayed are included in the
        Broker Alarab broker directory. Product availability
        and regulatory permissions vary by jurisdiction.
        Broker Alarab may receive compensation through
        certain referral links. Leveraged trading involves
        substantial financial risk.

      </div>

    </aside>
  );
}

/* =========================================================
   REGIONAL TRADING CONSIDERATIONS
========================================================= */

function RegionalTradingConsiderations() {
  const regions = [
    {
      name: "United States",
      flagCode: "us",
      description:
        "Retail access to leveraged metals products is subject to US regulatory requirements. Conventional offshore retail CFD offerings should not be assumed to be available to US residents.",
    },
    {
      name: "United Kingdom",
      flagCode: "gb",
      description:
        "Check the FCA register, the broker's permissions and the applicable retail CFD restrictions before using a leveraged silver product.",
    },
    {
      name: "European Union",
      flagCode: "eu",
      description:
        "Verify the broker's authorisation, cross-border permissions and applicable retail investor protections in your country of residence.",
    },
    {
      name: "Australia",
      flagCode: "au",
      description:
        "Review ASIC authorisation and the applicable restrictions on retail CFD leverage, product distribution and investor protection.",
    },
    {
      name: "Singapore",
      flagCode: "sg",
      description:
        "Check the Monetary Authority of Singapore's financial institutions directory and the rules applicable to the specific trading product.",
    },
    {
      name: "Hong Kong",
      flagCode: "hk",
      description:
        "Verify the relevant regulatory permissions and whether the provider is authorised to offer the proposed financial product to local residents.",
    },
  ];

  return (
    <div className="!my-7 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">

      <div className="border-b border-[#dce6ef] bg-[#f1f5f9] p-4 sm:p-5">

        <h3 className="text-[17px] font-black text-[#102747]">
          Silver Trading: Regional Considerations
        </h3>

        <p className="mt-2 text-[11px] leading-6 text-slate-500">

          Product availability and investor protection
          depend on where you live.

        </p>

      </div>

      <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-4">

        {regions.map((region) => (

          <div
            key={region.flagCode}
            className="rounded-xl border border-slate-200 bg-[#f8fafc] p-4"
          >

            <div className="flex items-center gap-2">

              <img
                src={`https://flagcdn.com/${region.flagCode}.svg`}
                alt=""
                loading="lazy"
                width={30}
                height={20}
                className="!m-0 !h-5 !w-[30px] rounded-sm object-cover"
              />

              <h4 className="text-[13px] font-black text-[#102747]">
                {region.name}
              </h4>

            </div>

            <p className="mt-3 text-[11px] leading-7 text-slate-600 sm:text-[12px]">
              {region.description}
            </p>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-4">

        <Link
          href={LINKS.licenses}
          className="flex min-h-[42px] items-center justify-center rounded-lg border border-blue-200 bg-white px-4 text-center text-[12px] font-black text-[#176ac8] hover:bg-blue-50"
        >
          Explore Broker Licences and Regulatory Information →
        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   SECOND COMMERCIAL PLACEMENT
========================================================= */

function SilverTradingCTA() {
  return (
    <aside className="!my-7 rounded-[17px] border border-[#dce6ef] bg-[#f1f6fc] p-4 sm:p-6">

      <span className="text-[11px] font-black text-[#176ac8]">
        Broker Alarab Comparison Tools
      </span>

      <h3 className="mt-2 text-[18px] font-black leading-9 text-[#102747] sm:text-[23px]">
        Compare Silver Trading Costs Before Choosing a Broker
      </h3>

      <p className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

        Trading costs can vary considerably between
        brokers and account types. Compare spreads,
        commissions, overnight financing, contract
        sizes and regulatory conditions before making
        a decision.

      </p>

      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">

        <Link
          href={LINKS.compare}
          className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black text-white hover:bg-[#1058a9]"
        >
          Compare Forex Brokers →
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-3 text-center text-[12px] font-black text-[#176ac8] hover:bg-blue-50"
        >
          Compare Trading Accounts →
        </Link>

        <Link
          href={LINKS.lowestSpreads}
          className="flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-center text-[12px] font-black text-[#102747] hover:border-[#176ac8]"
        >
          Lowest Spread Forex Brokers
        </Link>

        <Link
          href={LINKS.licenses}
          className="flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-center text-[12px] font-black text-[#102747] hover:border-[#176ac8]"
        >
          Verify Broker Licences
        </Link>

      </div>

      <p className="mt-4 text-[10px] leading-6 text-slate-500">

        Forex account comparisons may use currency-pair
        spreads. Always check the separate XAGUSD
        contract specifications before comparing actual
        silver trading costs.

      </p>

    </aside>
  );
}

/* =========================================================
   TRADING TOOLS
========================================================= */

function SilverTradingTools() {
  const tools = [
    {
      title: "Profit Calculator",

      description:
        "Estimate potential trading profits and losses using entry price, exit price and position size.",

      href: LINKS.profitCalculator,

      icon: "$",
    },
    {
      title: "Lot Size Calculator",

      description:
        "Calculate position size based on account capital and your selected risk parameters.",

      href: LINKS.lotSizeCalculator,

      icon: "LOT",
    },
    {
      title: "Risk Calculator",

      description:
        "Estimate the amount of capital exposed to potential losses before entering a trade.",

      href: LINKS.riskCalculator,

      icon: "%",
    },
    {
      title: "Margin Calculator",

      description:
        "Estimate the margin required for a leveraged position using the applicable contract specifications.",

      href: LINKS.marginCalculator,

      icon: "M",
    },
  ];

  return (
    <div className="!my-7">

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        {tools.map((tool) => (

          <Link
            key={tool.href}
            href={tool.href}
            className="group flex items-start gap-3 rounded-[14px] border border-[#dce6ef] bg-[#f8fafc] p-4 transition hover:border-[#176ac8] hover:bg-white"
          >

            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[15px] font-black text-[#176ac8]">
              {tool.icon}
            </span>

            <div>

              <h4 className="text-[14px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8]">
                {tool.title}
              </h4>

              <p className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                {tool.description}
              </p>

              <span className="mt-3 inline-block text-[11px] font-black text-[#176ac8]">
                Use Calculator →
              </span>

            </div>

          </Link>

        ))}

      </div>

      <p className="mt-3 text-center text-[11px] leading-6 text-slate-500">

        Confirm that the selected calculator supports
        your instrument and that the contract size
        matches your broker's actual specifications.

      </p>

      <Link
        href={LINKS.tools}
        className="mt-4 flex min-h-[42px] items-center justify-center rounded-lg border border-blue-200 bg-[#f1f6fc] px-4 text-center text-[12px] font-black text-[#176ac8] hover:bg-blue-100"
      >
        Explore All Trading Tools →
      </Link>

    </div>
  );
}

/* =========================================================
   RELATED PRECIOUS METALS RESEARCH
========================================================= */

function RelatedSilverResearch() {
  const articles = [
    {
      title:
        "How US Inflation Affects Gold Prices",

      description:
        "Understand how inflation data and real interest rates influence investment demand for precious metals.",

      href: LINKS.inflationGold,

      image:
        "/articles/us-inflation-impact-on-gold.webp",
    },
    {
      title:
        "How Gold Reacts to Federal Reserve Decisions",

      description:
        "Explore the relationship between US monetary policy and the performance of dollar-denominated metals.",

      href: LINKS.fedGold,

      image:
        "/articles/gold-reaction-fed-decisions.webp",
    },
    {
      title:
        "The Biggest Gold Price Crashes in History",

      description:
        "Learn about major precious metals corrections and the economic conditions behind sharp market declines.",

      href: LINKS.goldCrashes,

      image:
        "/articles/gold-price-crashes-history.webp",
    },
  ];

  return (
    <div className="!my-7 grid grid-cols-1 gap-3 lg:grid-cols-3">

      {articles.map((article) => (

        <Link
          key={article.href}
          href={article.href}
          className="group flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#dce6ef] bg-white transition hover:border-[#176ac8]"
        >

          <div className="aspect-[2/1] w-full overflow-hidden bg-[#edf2f7]">

            <img
              src={article.image}
              alt={article.title}
              loading="lazy"
              className="!m-0 !h-full !w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />

          </div>

          <div className="flex flex-1 flex-col p-4">

            <span className="text-[10px] font-black text-[#176ac8]">
              Markets & Precious Metals Research
            </span>

            <h3 className="mt-2 text-[14px] font-black leading-7 text-[#102747] group-hover:text-[#176ac8]">
              {article.title}
            </h3>

            <p className="mt-3 flex-1 text-[11px] leading-7 text-slate-500">
              {article.description}
            </p>

            <span className="mt-4 text-[11px] font-black text-[#176ac8]">
              Read Research →
            </span>

          </div>

        </Link>

      ))}

    </div>
  );
}

/* =========================================================
   EDITORIAL RESEARCH OUTLOOK
========================================================= */

function EditorialOutlook() {
  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-r from-[#102747] to-[#344d66] p-5 text-white sm:p-6">

        <div className="text-[11px] font-bold text-slate-300">
          Broker Alarab Research
        </div>

        <h3 className="mt-2 text-[20px] font-black leading-9 sm:text-[25px]">
          Our Silver Market Research Outlook for 2027
        </h3>

      </div>

      <div className="p-4 sm:p-6">

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="rounded-xl border border-blue-100 bg-[#f1f6fc] p-4 text-center">

            <div className="text-[11px] font-bold text-slate-500">
              Average Annual Bank Forecast
            </div>

            <div className="mt-3 text-[30px] font-black text-[#176ac8]">
              {formatUSD(averageAnnualForecast)}
            </div>

            <div className="mt-2 text-[10px] text-slate-500">
              Three-bank sample
            </div>

          </div>

          <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-4 text-center">

            <div className="text-[11px] font-bold text-slate-500">
              Year-End Bank Target Range
            </div>

            <div className="mt-3 text-[30px] font-black text-[#102747]">
              {formatUSD(lowestYearEndForecast, 0)}
              –
              {formatUSD(highestYearEndForecast, 0)}
            </div>

            <div className="mt-2 text-[10px] text-slate-500">
              UBS and Commerzbank
            </div>

          </div>

        </div>

        <div className="mt-4 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4">

          <h4 className="text-[14px] font-black text-[#102747]">
            Key Market Indicators to Monitor in 2027
          </h4>

          <ul className="mt-4 space-y-3">

            {[
              "The direction of US interest rates and real Treasury yields.",
              "Changes in the global silver supply deficit and available inventories.",
              "Industrial silver demand, particularly outside solar photovoltaics.",
              "Investment flows into and out of silver-backed funds.",
              "Gold prices and changes in the gold-to-silver ratio.",
            ].map((item, index) => (

              <li
                key={item}
                className="flex items-start gap-3 text-[12px] leading-7 text-slate-600"
              >

                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[11px] font-black text-[#176ac8]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {item}

              </li>

            ))}

          </ul>

        </div>

        <p className="mt-5 text-[12px] leading-8 text-slate-600 sm:text-[13px]">

          Available bank forecasts suggest the potential
          for a silver recovery from late-November 2026
          reference levels. However, substantial forecast
          differences and the metal's sensitivity to
          financial and industrial conditions make ongoing
          monitoring more useful than relying on a single
          price target.

        </p>

      </div>

    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What is the silver price forecast for 2027?",

    answer:
      "The annual average silver price forecasts examined in this report range from $63 to $70 per troy ounce, while the selected year-end bank targets range from $65 to $80. These forecasts were published at different times during 2026 and may be revised as economic conditions change.",
  },
  {
    question:
      "Will silver prices rise in 2027?",

    answer:
      "Several major bank forecasts indicate potential recovery compared with late-November 2026 price levels. Whether that recovery occurs will depend on monetary policy, the US dollar, industrial consumption, investment flows and global silver supply.",
  },
  {
    question:
      "Could silver reach $100 per ounce again in 2027?",

    answer:
      "Silver previously traded above $100 during January 2026. A return to that level could occur under exceptionally supportive market conditions, but $100 is not the base target of the banks examined in this report.",
  },
  {
    question:
      "How much could one kilogram of silver be worth in 2027?",

    answer:
      "At an assumed global silver price of $70 per troy ounce, the theoretical value of one kilogram of 999 fine silver would be approximately $2,248 before taxes, dealer premiums and fabrication costs.",
  },
  {
    question:
      "What is the difference between 999 silver and 925 sterling silver?",

    answer:
      "999 fine silver contains approximately 99.9% pure silver, while 925 sterling silver contains 92.5% silver. Sterling silver is commonly used in jewellery and other products because alloying can improve durability.",
  },
  {
    question:
      "Does a silver supply deficit guarantee higher prices?",

    answer:
      "No. Supply deficits can be covered by existing inventories. Investment outflows, stronger currencies, changes in interest rates and declining industrial demand may exert downward pressure even when annual demand exceeds newly available supply.",
  },
  {
    question:
      "How does the gold-to-silver ratio affect silver forecasts?",

    answer:
      "The gold-to-silver ratio measures how many ounces of silver equal the price of one ounce of gold. It can help investors assess relative valuations and calculate hypothetical silver prices under different gold price scenarios, but the ratio is not constant.",
  },
  {
    question:
      "Is silver a better investment than gold in 2027?",

    answer:
      "Neither metal is universally superior. Silver generally has greater exposure to industrial activity and can experience larger percentage price movements, while gold benefits from substantial official reserve and investment demand. Suitability depends on the investor's objectives and risk tolerance.",
  },
  {
    question:
      "What is the difference between physical silver and XAGUSD trading?",

    answer:
      "Physical silver involves ownership of the metal. XAGUSD derivatives provide exposure to movements in the silver price against the US dollar without necessarily involving ownership. Leveraged products may involve financing costs, margin requirements and additional financial risks.",
  },
  {
    question:
      "How can investors in the UK, Europe or Australia calculate local silver prices?",

    answer:
      "Divide the international silver price per troy ounce by 31.1034768, multiply by the purity level, and then multiply by the applicable exchange rate expressed as units of local currency per US dollar. Retail prices may include taxes, premiums and other charges.",
  },
];

/* =========================================================
   RESEARCH SOURCES
========================================================= */

function SilverResearchSources() {
  return (
    <div className="!my-7 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">

      {sources.map((source, index) => (

        <div
          key={source.url}
          className="flex items-start gap-3 border-b border-[#e3eaf1] p-3 last:border-b-0 sm:p-4"
        >

          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf3fa] text-[11px] font-black text-[#176ac8]">
            {index + 1}
          </span>

          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 break-words text-left text-[12px] font-bold leading-7 text-[#176ac8] hover:underline sm:text-[13px]"
          >
            {source.title} ↗
          </a>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function SilverPriceForecast2027PageEN() {
  const brokers =
    await getArticleBrokers();

  return (

    <ArticleLayout

      language="en"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="Research Report"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt ||
        ARTICLE.title
      }

      heroImageCaption="Silver price forecasts for 2027 and global precious metals market analysis – Broker Alarab Research"

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={

        <>

          <Paragraph>

            Silver experienced exceptional price
            volatility during 2026, trading above
            $120 per troy ounce before undergoing
            a significant correction during the
            subsequent months.

          </Paragraph>

          <Paragraph>

            As 2027 approaches, investors across
            the United States, Europe, the United
            Kingdom, Australia and Asian financial
            markets are assessing whether silver
            could recover from its recent lows or
            remain under pressure from challenging
            monetary and industrial conditions.

          </Paragraph>

          <Paragraph>

            This Broker Alarab research report
            examines the latest available

            {" "}

            <Strong>
              silver price forecasts for 2027
            </Strong>

            {" "}

            from selected global banks, alongside
            supply deficits, industrial consumption,
            monetary policy and the relationship
            between gold and silver prices.

          </Paragraph>

          <Paragraph>

            The report also includes theoretical
            silver valuations per gram and kilogram
            across major international currencies,
            helping readers understand how global
            commodity prices and exchange rates
            interact.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          01. FORECAST SUMMARY
      ====================================================== */}

      <ArticleSection
        id="forecast-summary"
        eyebrow="Research Summary"
        title="Silver Price Forecast 2027: Key Findings"
      >

        <Paragraph>

          Silver forecasts available through
          November 30, 2026 indicate the potential
          for a recovery during the coming year,
          although major financial institutions
          differ in their assessments of the
          strength and timing of that recovery.

        </Paragraph>

        <Paragraph>

          The year-end 2027 targets examined
          in this report range from

          {" "}

          <Strong>
            {formatUSD(
              lowestYearEndForecast,
              0
            )}
          </Strong>

          {" "}to{" "}

          <Strong>
            {formatUSD(
              highestYearEndForecast,
              0
            )}
          </Strong>

          {" "}

          per troy ounce.

          Meanwhile, the arithmetic average
          of three annual bank forecasts is

          {" "}

          <Strong>
            {formatUSD(
              averageAnnualForecast
            )}
          </Strong>

          {" "}

          per ounce.

        </Paragraph>

        <ForecastSummaryCards />

        <Paragraph>

          A Reuters analyst poll published
          during October 2026 also indicated
          an estimated average silver price of

          {" "}

          <Strong>
            $66.75
          </Strong>

          {" "}

          for 2027.

          These forecasts suggest potential
          recovery from late-November reference
          levels, but do not necessarily imply
          a return to the record highs recorded
          earlier in 2026.

        </Paragraph>

        <Note title="Understanding the Forecasts">

          Annual average forecasts should not
          be confused with year-end price targets.
          This report separates the two forecast
          categories and does not combine them
          into a single arithmetic average.

          The calculated averages represent
          limited samples rather than a
          comprehensive global bank consensus.

        </Note>

      </ArticleSection>

      {/* =====================================================
          02. SILVER PERFORMANCE IN 2026
      ====================================================== */}

      <ArticleSection
        id="silver-performance-2026"
        eyebrow="Market Performance"
        title="What Happened to Silver Prices During 2026?"
      >

        <Paragraph>

          Silver recorded a historic high of
          $121.65 per troy ounce on January 26,
          2026, according to the Silver Institute
          figures used in this report.

          The metal subsequently experienced
          a substantial correction as monetary,
          investment and physical market
          conditions changed.

        </Paragraph>

        <SilverPerformanceChart />

        <Paragraph>

          The scale of the correction illustrates
          silver's dual role as both an investment
          metal and an industrial commodity.

          Unlike assets driven primarily by
          financial demand, silver is exposed
          to changes in manufacturing activity,
          industrial consumption, inventories
          and investment positioning.

        </Paragraph>

        <SubHeading>
          Why Did Silver Experience Such a Sharp Correction?
        </SubHeading>

        <ArticleList
          items={[
            "Changes in US monetary policy expectations and Treasury yields.",
            "Periods of dollar strength and reduced demand for non-yielding assets.",
            "Selling pressure from investment funds and market participants.",
            "Reduced silver consumption in selected industrial applications.",
            "Easing physical market pressures following earlier supply concerns.",
          ]}
        />

        <Paragraph>

          As discussed in our research on

          {" "}

          <InternalLink href={LINKS.goldCrashes}>
            the biggest gold price crashes in history
          </InternalLink>,

          {" "}

          precious metals can experience significant
          corrections even when certain long-term
          fundamental factors remain supportive.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          03. GLOBAL BANK FORECASTS
      ====================================================== */}

      <ArticleSection
        id="bank-forecasts"
        eyebrow="Global Financial Institutions"
        title="Global Bank Silver Price Forecasts for 2027"
      >

        <Paragraph>

          The following comparison includes selected
          silver price forecasts published by major
          financial institutions and reported in
          financial research and market publications
          during 2026.

        </Paragraph>

        <BankForecastTable />

        <BankForecastCharts />

        <Paragraph>

          Bank of America provides the highest annual
          average forecast among the three banks
          included in that category.

          Commerzbank provides the highest year-end
          target within the separate year-end
          forecast sample.

        </Paragraph>

        <SubHeading>
          How Much Could Silver Rise According to Bank Targets?
        </SubHeading>

        <Paragraph>

          Using the historical reference price of
          $43.99 per ounce on November 27, 2026,
          the theoretical percentage change required
          to reach the selected year-end targets
          can be calculated.

        </Paragraph>

        <ForecastChangeTable />

        <Paragraph>

          These percentages represent potential
          changes in the underlying commodity price.
          They should not be interpreted as expected
          account returns, especially when leverage,
          financing charges, commissions and other
          trading costs are involved.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          04. INDIVIDUAL BANK ANALYSIS
      ====================================================== */}

      <ArticleSection
        id="bank-analysis"
        eyebrow="Institutional Research"
        title="How Major Banks View the Silver Market in 2027"
      >

        <Paragraph>

          Financial institutions develop their
          commodity forecasts using different
          assumptions about monetary policy,
          economic growth, industrial consumption
          and physical market availability.

          Consequently, differences between
          forecasts do not always represent
          directly comparable disagreements.

        </Paragraph>

        <BankAnalysisCards />

        <Paragraph>

          Publication dates are particularly
          important because the silver market
          experienced substantial volatility
          after some of the forecasts issued
          during May and July 2026.

          Older estimates should be evaluated
          in the context of market conditions
          prevailing when they were published.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          05. FORECAST REVISIONS
      ====================================================== */}

      <ArticleSection
        id="forecast-revisions"
        eyebrow="Forecast Revisions"
        title="How Have Bank Silver Forecasts Changed?"
      >

        <Paragraph>

          Bank commodity forecasts are regularly
          revised as economic data, monetary
          policy expectations and supply-demand
          estimates change.

          An outlook published early in the year
          may differ significantly from a later
          assessment.

        </Paragraph>

        <Paragraph>

          HSBC provides one example, having
          increased its reported 2027 annual
          average silver forecast from $57
          during January to $68 in May 2026.

        </Paragraph>

        <ForecastRevisionChart />

        <Paragraph>

          In September 2026, published UBS
          estimates indicated a possible silver
          price of $80 by September 2027.

          A subsequent report published by
          Newsquawk on November 18 referenced
          a $65 target for the end of 2027.

        </Paragraph>

        <Note title="Different Forecast Periods">

          The $80 and $65 UBS targets should
          not be treated as a direct revision
          for an identical forecast horizon.
          One refers to September 2027, while
          the other refers to the end of the year.

        </Note>

      </ArticleSection>

      {/* =====================================================
          06. GLOBAL SILVER SUPPLY AND DEMAND
      ====================================================== */}

      <ArticleSection
        id="silver-supply-demand"
        eyebrow="Silver Market Fundamentals"
        title="Global Silver Supply and Demand Outlook"
      >

        <Paragraph>

          The balance between production and
          consumption remains central to the
          silver market outlook, reflecting
          the metal's industrial applications
          alongside demand for jewellery,
          investment bars and coins.

        </Paragraph>

        <Paragraph>

          According to the Silver Institute's
          November 2026 market review, the
          silver market was expected to record
          its sixth consecutive annual deficit,
          with demand exceeding available
          annual supply by approximately
          35 million troy ounces.

        </Paragraph>

        <SilverSupplyDemand />

        <SubHeading>
          Is the Global Silver Market Becoming More Balanced?
        </SubHeading>

        <SupplyDemandTable />

        <Paragraph>

          Although the estimated market deficit
          remains significant, its decline
          relative to earlier years highlights
          the importance of monitoring inventories,
          recycling and changing industrial
          consumption patterns.

        </Paragraph>

        <Paragraph>

          A persistent annual deficit does not
          guarantee higher silver prices.

          Existing inventories and metal released
          from investment funds may provide
          additional supply, potentially reducing
          the immediate price impact of a
          structural market imbalance.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          07. INDUSTRIAL DEMAND
      ====================================================== */}

      <ArticleSection
        id="industrial-demand"
        eyebrow="Industrial Demand and Technology"
        title="How Solar Energy, AI and Industrial Demand Could Affect Silver in 2027"
      >

        <Paragraph>

          Silver differs from gold because a
          substantial proportion of its global
          consumption is connected to industrial
          and technological applications.

          Developments in renewable energy,
          electrification, electronics and
          manufacturing are therefore important
          components of the 2027 outlook.

        </Paragraph>

        <IndustrialDemandChart />

        <IndustrialApplicationCards />

        <Paragraph>

          The Silver Institute's estimates
          indicate that industrial demand
          outside photovoltaics may have grown
          by approximately 4.5% during 2026,
          despite weaker overall industrial
          consumption compared with 2025.

        </Paragraph>

        <SubHeading>
          Will Solar Energy Always Support Higher Silver Prices?
        </SubHeading>

        <Paragraph>

          Growth in solar installations does not
          automatically translate into an equal
          increase in silver consumption.

          Manufacturers can respond to higher
          silver prices by reducing metal usage
          per cell or adopting alternative
          materials and production methods.

        </Paragraph>

        <Paragraph>

          Similarly, expansion in artificial
          intelligence infrastructure and data
          centres may support selected areas
          of industrial demand, but does not
          guarantee higher silver prices.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          08. MONETARY POLICY AND THE US DOLLAR
      ====================================================== */}

      <ArticleSection
        id="interest-rates-dollar"
        eyebrow="Macroeconomic Analysis"
        title="How Interest Rates and the US Dollar Could Influence Silver in 2027"
      >

        <Paragraph>

          Physical silver does not generate
          periodic interest payments, making
          its investment appeal sensitive
          to the returns available from
          competing financial assets.

          US real interest rates and Treasury
          yields therefore remain important
          considerations for precious metals
          investors.

        </Paragraph>

        <Paragraph>

          Declining real yields and a weaker
          US dollar may support investment
          demand for silver, while persistent
          monetary tightening and dollar
          strength may create headwinds.

        </Paragraph>

        <EconomicFactorsTable />

        <Paragraph>

          Investors following developments
          in US monetary policy can refer to
          our analysis of

          {" "}

          <InternalLink href={LINKS.fedGold}>
            how gold reacts to Federal Reserve decisions
          </InternalLink>,

          {" "}

          which examines several financial
          mechanisms shared by both gold
          and silver markets.

        </Paragraph>

        <Paragraph>

          Our research on

          {" "}

          <InternalLink href={LINKS.inflationGold}>
            how US inflation affects gold prices
          </InternalLink>

          {" "}

          also explains how inflation releases
          may influence interest rate expectations,
          real yields and investment sentiment
          across precious metals.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          09. GOLD-TO-SILVER RATIO
      ====================================================== */}

      <ArticleSection
        id="gold-silver-ratio"
        eyebrow="Relative Valuation Analysis"
        title="The Relationship Between Gold and Silver Prices in 2027"
      >

        <Paragraph>

          The gold-to-silver ratio is a commonly
          used indicator for comparing the relative
          valuation of the two precious metals.

          It measures how many troy ounces of
          silver are equivalent in value to
          one troy ounce of gold.

        </Paragraph>

        <GoldSilverRatioFormula />

        <Paragraph>

          A rising ratio indicates that gold
          has become more expensive relative
          to silver.

          A declining ratio indicates that
          silver has strengthened relative
          to gold, although it does not
          necessarily mean that silver has
          increased in absolute US dollar terms.

        </Paragraph>

        <SubHeading>
          What Could Silver Be Worth Under Different Gold Price Scenarios?
        </SubHeading>

        <GoldSilverMatrix />

        <Paragraph>

          The calculations illustrate how
          different combinations of gold
          prices and relative valuations can
          produce substantially different
          silver prices.

          For example, if gold trades at
          $5,000 per ounce and the ratio
          declines to 60:1, the implied
          silver price would be approximately
          $83.33 per ounce.

        </Paragraph>

        <GoldForecastCTA />

      </ArticleSection>

      {/* =====================================================
          10. SILVER PRICE SCENARIOS
      ====================================================== */}

      <ArticleSection
        id="silver-scenarios"
        eyebrow="Scenario Analysis"
        title="Bullish, Base and Bearish Silver Price Scenarios for 2027"
      >

        <Paragraph>

          Rather than relying on a single
          price prediction, investors can
          assess the possible direction of
          silver under several alternative
          economic and financial conditions.

        </Paragraph>

        <SilverScenarioCards />

        <Paragraph>

          The illustrative base scenario
          assumes a recovery from late-2026
          market levels.

          A more substantial bullish outcome
          would likely require a combination
          of supportive monetary conditions,
          renewed investment demand and
          continued physical market tightness.

        </Paragraph>

        <Paragraph>

          Conversely, persistent dollar strength,
          weaker manufacturing activity or
          changes in industrial silver consumption
          could contribute to renewed downside
          pressure.

          None of these scenario ranges represents
          a guaranteed market outcome or an
          assigned statistical probability.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          11. SILVER ABOVE $100
      ====================================================== */}

      <ArticleSection
        id="silver-100-dollars"
        eyebrow="Price Milestones"
        title="Could Silver Reach $100 per Ounce Again in 2027?"
      >

        <Paragraph>

          Following silver's move above
          $120 per troy ounce in January
          2026, the possibility of a return
          to triple-digit prices remains
          a significant subject of interest
          among precious metals investors.

        </Paragraph>

        <Paragraph>

          However, recovering to $100 from
          the late-November historical reference
          price would require a substantial
          percentage increase, exceeding
          the individual bank targets
          examined in this report.

        </Paragraph>

        <SilverMilestones />

        <Paragraph>

          Conditions that could contribute
          to such an outcome include strong
          renewed investment inflows, tighter
          physical supply, improving industrial
          demand and declining US real yields.

          Nevertheless, none of these factors
          independently guarantees a return
          to previous record highs.

        </Paragraph>

        <Note title="Is $100 the Base Forecast for 2027?">

          No. A $100 silver price is not
          the base prediction of the selected
          banks in this report.

          It is presented as a hypothetical
          upper-end scenario rather than
          a central institutional forecast.

        </Note>

      </ArticleSection>

      {/* =====================================================
          12. INTERNATIONAL SILVER PRICES
      ====================================================== */}

      <ArticleSection
        id="global-silver-prices"
        eyebrow="International Silver Markets"
        title="Silver Price Forecasts per Gram and Kilogram for 2027"
      >

        <Paragraph>

          While international silver prices
          are generally quoted in US dollars
          per troy ounce, investors often
          purchase physical silver in local
          currencies and in different weight
          denominations.

          This is particularly relevant for
          investors purchasing bullion bars,
          coins and jewellery.

        </Paragraph>

        <Paragraph>

          Local silver prices are influenced
          by the international commodity price,
          foreign exchange rates, metal purity,
          dealer premiums and applicable
          taxes or fabrication charges.

        </Paragraph>

        <SubHeading>
          Fine and Sterling Silver Price Forecasts for 2027
        </SubHeading>

        <SilverPurityTable />

        <SubHeading>
  Silver Price Forecasts in Major Currencies for 2027
</SubHeading>

<Paragraph>
  The following table illustrates potential silver
  prices per gram and kilogram in major international
  currencies during 2027, assuming a global silver
  price of
  {" "}
  <Strong>$70 per troy ounce</Strong>.
  {" "}
  These calculations use illustrative exchange rates
  and exclude retail premiums, taxes and fabrication
  costs. They do not represent current silver prices
  or guaranteed future market values.
</Paragraph>

<InternationalSilverPricesTable />

        <Paragraph>

          A rising international silver price
          does not necessarily produce an
          identical percentage increase in
          every local currency.

          Exchange rate movements can either
          amplify or offset the changes in
          the underlying dollar-denominated
          commodity price.

        </Paragraph>

        <SubHeading>
          International Silver Price Scenarios for 2027
        </SubHeading>

        <InternationalSilverMarketCards />

        <SubHeading>
          Silver Price Outlook for the UK and Europe in 2027
        </SubHeading>

        <Paragraph>

          British and European investors
          must consider movements in sterling
          and the euro against the US dollar.

          Changes in the policies of the Bank
          of England and the European Central
          Bank may therefore affect local
          silver valuations independently
          of the international silver price.

          Retail bullion prices may also include
          taxes and dealer premiums that are not
          reflected in spot market quotations.

        </Paragraph>

        <SubHeading>
          Silver Price Outlook for Australia, Singapore and Hong Kong in 2027
        </SubHeading>

        <Paragraph>

          Australian investors may experience
          different local currency returns
          depending on movements in AUD/USD.

          Singapore dollar valuations are
          similarly influenced by exchange
          rate developments, while Hong Kong's
          linked exchange rate system generally
          limits the extent of HKD/USD movements
          compared with freely floating currencies.

        </Paragraph>

        <SilverPriceFormula />

        <Paragraph>

          The international price tables and
          country scenarios in this report use
          explicitly hypothetical exchange
          rates for comparison purposes.

          They should not be interpreted as
          independent exchange rate predictions
          or guaranteed future retail silver
          prices.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          13. GOLD VS SILVER
      ====================================================== */}

      <ArticleSection
        id="gold-vs-silver"
        eyebrow="Precious Metals Comparison"
        title="Gold vs Silver: Which Metal Could Offer Greater Potential in 2027?"
      >

        <Paragraph>

          Gold and silver share several monetary
          and investment characteristics, but
          differ significantly in industrial
          exposure, demand structure and price
          volatility.

          These differences can influence
          their relative performance across
          different economic environments.

        </Paragraph>

        <GoldSilverComparisonTable />

        <Paragraph>

          Silver may benefit from improvements
          in global manufacturing activity and
          industrial consumption, while also
          remaining vulnerable to weaker
          economic growth or declining
          demand from major industries.

        </Paragraph>

        <Paragraph>

          Gold, in contrast, benefits from
          substantial demand associated with
          central bank reserves and investment
          diversification.

          Official reserve accumulation is
          not a comparable primary demand
          driver in the silver market.

        </Paragraph>

        <Paragraph>

          To compare the expected price outlook
          for both precious metals, readers
          can refer to our separate

          {" "}

          <InternalLink href={LINKS.goldForecast}>
            gold price forecast for 2027
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          14. SILVER TRADING BROKERS AND TOOLS
      ====================================================== */}

      <ArticleSection
        id="silver-brokers"
        eyebrow="Silver Trading and Risk Management"
        title="Silver Trading Brokers, Account Costs and Risk Management Tools"
      >

        <Paragraph>

          Investors can obtain exposure to
          silver through several different
          methods, including physical bullion,
          silver-backed exchange-traded products,
          futures contracts and other financial
          derivatives.

          Each method has its own ownership
          structure, cost considerations and
          financial risks.

        </Paragraph>

        <Paragraph>

          Where legally available, XAGUSD
          contracts for difference allow traders
          to speculate on movements in the
          silver price against the US dollar
          without owning the underlying metal.

          These products may introduce additional
          risks related to leverage, margin,
          overnight financing and execution costs.

        </Paragraph>

        <SilverBrokerShowcase brokers={brokers} />

        <Paragraph>

          International broker availability
          should not be assumed to be the same
          across all countries.

          In particular, a company operating
          internationally may not offer its
          services or specific leveraged products
          to residents of certain regulated
          jurisdictions.

        </Paragraph>

        <RegionalTradingConsiderations />

        <SubHeading>
          What Should You Compare Before Trading Silver?
        </SubHeading>

        <ArticleList
          items={[
            "The XAGUSD contract size and number of ounces represented by one lot.",
            "Typical and minimum spreads under different market conditions.",
            "Commissions and overnight financing charges.",
            "Applicable leverage limits and margin requirements.",
            "Execution quality, slippage and available order types.",
            "The regulatory status of the legal entity providing the account.",
          ]}
        />

        <Paragraph>

          Trading costs can differ between
          traditional spread-based accounts
          and accounts that combine raw spreads
          with separate commissions.

          Our guide comparing

          {" "}

          <InternalLink href={LINKS.standardRaw}>
            Standard and Raw Spread trading accounts
          </InternalLink>

          {" "}

          explains the underlying differences
          between these pricing structures.

        </Paragraph>

        <SilverTradingCTA />

        <SubHeading>
          Tools for Managing Silver Trading Risk
        </SubHeading>

        <Paragraph>

          Given silver's potential for significant
          price volatility, traders should assess
          their position size and potential
          exposure before entering leveraged
          transactions.

          The following calculators may assist
          with planning, provided that the
          correct instrument specifications
          are used.

        </Paragraph>

        <SilverTradingTools />

        <Paragraph>

          International traders may also find
          our

          {" "}

          <InternalLink href={LINKS.marketHours}>
            global market hours tool
          </InternalLink>

          {" "}

          useful when identifying major trading
          sessions and periods of market activity.

          Actual XAGUSD trading hours and
          execution conditions should be checked
          directly with the relevant broker
          or exchange.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          15. EDITORIAL OUTLOOK
      ====================================================== */}

      <ArticleSection
        id="editorial-outlook"
        eyebrow="Broker Alarab Research Outlook"
        title="Silver Price Outlook for 2027: Research Conclusions"
      >

        <Paragraph>

          The selected institutional forecasts
          examined in this report indicate
          potential for a recovery in silver
          prices during 2027 relative to the
          historical price levels recorded
          in late November 2026.

        </Paragraph>

        <Paragraph>

          Persistent supply deficits and
          industrial demand may support
          the longer-term outlook, but
          their influence will depend on
          monetary policy, exchange rates,
          investment flows and available
          physical inventories.

        </Paragraph>

        <EditorialOutlook />

        <Paragraph>

          From the Broker Alarab research
          team's perspective, monitoring
          forecast revisions and actual market
          developments throughout 2027 will
          be more informative than relying
          on a single fixed price prediction.

          This is particularly important given
          the scale of silver's price movements
          during 2026 and its sensitivity to
          both industrial and financial
          market conditions.

        </Paragraph>

        <SubHeading>
          Related Precious Metals Research
        </SubHeading>

        <RelatedSilverResearch />

      </ArticleSection>

      {/* =====================================================
          16. FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Frequently Asked Questions About Silver Price Forecasts for 2027"
      >

        <div className="!my-6 rounded-[16px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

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
          17. RESEARCH METHODOLOGY AND SOURCES
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="Research Sources and Transparency"
        title="Sources and Research Methodology"
      >

        <Paragraph>

          This report was prepared by the
          Broker Alarab research team using
          available institutional forecasts,
          financial market publications and
          silver supply-demand data published
          through November 30, 2026.

        </Paragraph>

        <SubHeading>
          Research and Forecast Comparison Methodology
        </SubHeading>

        <ArticleList
          items={[
            "Annual average forecasts are separated from year-end and quarterly price targets.",
            "Individual institutions are not counted more than once within the same forecast category.",
            "Forecast publication dates and source links are included to provide temporal context.",
            "Percentage changes are calculated using a specified historical reference price rather than a live quotation.",
            "Supply-demand analysis uses reported Silver Institute and Metals Focus research figures.",
            "Physical silver values are calculated using the troy ounce conversion and specified purity levels.",
            "International currency conversions use clearly labelled hypothetical exchange rates.",
            "Broker Alarab scenario ranges are distinguished from published institutional forecasts.",
          ]}
        />

        <Paragraph>

          Certain institutional forecasts are
          obtained through financial publications
          reporting on bank research that may
          not be available publicly in full.

          Forecast figures may be revised as
          institutions publish updated market
          assessments, and older estimates
          may no longer reflect their current
          positions.

        </Paragraph>

        <SilverResearchSources />

        <div className="!mt-7 rounded-[14px] border border-amber-100 bg-amber-50/60 p-4 sm:p-5">

          <h3 className="text-[14px] font-black text-[#102747]">
            Research and Risk Disclosure
          </h3>

          <p className="mt-3 text-[12px] leading-8 text-slate-600 sm:text-[13px]">

            This report is provided for educational,
            informational and research purposes only.
            It does not constitute investment advice,
            a recommendation to buy or sell silver,
            or a recommendation to enter any
            financial transaction.

            All price forecasts and hypothetical
            scenarios are subject to uncertainty
            and may change significantly as
            economic, political and financial
            conditions evolve.

            Leveraged trading products carry
            substantial financial risks and may
            result in significant losses.

            Product availability, broker permissions
            and investor protections vary across
            jurisdictions. Readers should verify
            applicable local requirements and
            assess product suitability before
            making financial decisions.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */