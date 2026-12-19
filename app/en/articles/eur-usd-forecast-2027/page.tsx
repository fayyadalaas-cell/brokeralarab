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
   MARKETS & ECONOMY
   EUR/USD FORECAST 2027
========================================================= */

const SLUG = "eur-usd-forecast-2027";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE =
  "/articles/eur-usd-forecast-2027.webp";

const ARTICLE = {
  title: "EUR/USD Forecast 2027 – Global Bank Predictions",

  seoTitle: "EUR/USD Forecast 2027",

  shortTitle: "EUR/USD Forecast 2027",

  description:
    "Explore the EUR/USD forecast for 2027, global bank predictions, quarterly euro-dollar targets, Fed and ECB policy, technical levels and currency scenarios.",

  subcategory: CATEGORY,

  author: "Broker Alarab Research Team",

  published: "2026-12-18",

  modified: "2026-12-18",
};

/* =========================================================
   RESEARCH SOURCES
========================================================= */

const RESEARCH = {
  ing: {
    title: "ING – Foreign Exchange Forecasts, December 15, 2026",
    url: "https://think.ing.com/forecasts/",
  },

  ingAnalysis: {
    title: "ING – Updated FX Forecasts, December 15, 2026",
    url: "https://think.ing.com/articles/weve-updated-our-fx-forecasts/",
  },

  mufg: {
    title: "MUFG – Monthly Foreign Exchange Outlook, December 2026",
    url: "https://www.mufgresearch.com/fx/monthly-foreign-exchange-outlook-december-2026/",
  },

  deutsche: {
    title: "Deutsche Bank – Perspectives Annual Outlook 2027",
    url: "https://www.deutsche-bank.it/files/documents/2026-CIO/PERSPECTIVES-Annual-Outlook-2027.pdf",
  },

  td: {
    title: "TD Economics – Quarterly Economic Forecast, December 2026",
    url: "https://economics.td.com/domains/economics.td.com/documents/reports/qef/2026-dec/QEF_December2026_US.pdf",
  },

  barclays: {
    title: "Reuters – Barclays EUR/USD Forecast, December 2, 2026",
    url: "https://www.reuters.com/business/finance/king-dollar-big-tech-is-friend-foe-2026-12-02/",
  },

  bnp: {
    title: "BNP Paribas – Currencies Focus, December 2026",
    url: "https://wealthmanagement.bnpparibas.com/en/insights/market-strategy/currencies-focus-december-2026.html",
  },

  ecbRates: {
    title: "ECB – Historical EUR/USD Reference Exchange Rates",
    url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html",
  },

  ecbCrossRates: {
    title: "ECB – Euro Foreign Exchange Reference Rates",
    url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html",
  },

  ecbPolicy: {
    title: "ECB – Monetary Policy Decisions, December 17, 2026",
    url: "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html",
  },

  fedPolicy: {
    title: "Federal Reserve – FOMC Statement, December 9, 2026",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
  },

  fedProjections: {
    title: "Federal Reserve – Economic Projections, December 2026",
    url: "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm",
  },
};

const sources = Object.values(RESEARCH);

const displayedSources = [
  RESEARCH.ing,
  RESEARCH.mufg,
  RESEARCH.ecbRates,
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
    "EUR/USD forecast 2027 showing euro dollar exchange rate predictions, global bank forecasts and Federal Reserve and ECB monetary policy",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "EUR/USD",
    "Euro",
    "US Dollar",
    "Forex Forecast",
    "Currency Forecast 2027",
    "Federal Reserve",
    "European Central Bank",
    "Global Banks",
  ],

  keywords: [
    "EUR/USD forecast 2027",
    "EURUSD forecast 2027",
    "euro dollar forecast 2027",
    "euro dollar prediction 2027",
    "EUR/USD price prediction 2027",
    "euro forecast 2027",
    "euro to dollar forecast",
    "EUR/USD long term forecast",
    "EUR/USD bank forecasts",
    "EUR/USD quarterly forecast 2027",
    "will the euro rise in 2027",
    "will the euro reach 1.20",
    "euro dollar parity forecast",
    "EUR/USD technical analysis 2027",
    "EUR GBP forecast 2027",
    "EUR AUD forecast 2027",
    "EUR IDR forecast 2027",
    "EUR MYR forecast 2027",
    "EUR THB forecast 2027",
    "EUR SGD forecast 2027",
    "ECB interest rate outlook 2027",
    "Fed interest rate forecast 2027",
  ],

  about: [
    {
      "@type": "Thing",
      name: "EUR/USD",
    },
    {
      "@type": "Thing",
      name: "Euro",
    },
    {
      "@type": "Thing",
      name: "United States Dollar",
    },
    {
      "@type": "Thing",
      name: "Currency Exchange Rates",
    },
    {
      "@type": "Organization",
      name: "Federal Reserve",
      url: "https://www.federalreserve.gov/",
    },
    {
      "@type": "Organization",
      name: "European Central Bank",
      url: "https://www.ecb.europa.eu/",
    },
    {
      "@type": "Organization",
      name: "ING",
      url: "https://think.ing.com/",
    },
    {
      "@type": "Organization",
      name: "MUFG",
      url: "https://www.mufgresearch.com/",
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
    label: "EUR/USD Forecast 2027 Summary",
  },
  {
    id: "eur-usd-performance-2026",
    label: "EUR/USD Performance in 2026",
  },
  {
    id: "bank-forecasts",
    label: "Global Bank Predictions",
  },
  {
    id: "quarterly-forecasts",
    label: "Quarterly EUR/USD Forecasts",
  },
  {
    id: "fed-vs-ecb",
    label: "Federal Reserve vs ECB",
  },
  {
    id: "economic-factors",
    label: "Key EUR/USD Price Drivers",
  },
  {
    id: "technical-analysis",
    label: "EUR/USD Technical Analysis",
  },
  {
    id: "eur-usd-scenarios",
    label: "EUR/USD Price Scenarios",
  },
  {
    id: "euro-120",
    label: "Will EUR/USD Reach 1.20?",
  },
  {
    id: "euro-dollar-parity",
    label: "Could EUR/USD Return to Parity?",
  },
  {
    id: "international-currency-forecasts",
    label: "Euro Outlook Against Global Currencies",
  },
  {
    id: "eur-usd-brokers",
    label: "EUR/USD Forex Brokers",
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
    label: "Sources and Methodology",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  dollarForecast:
    "/en/articles/us-dollar-forecast-2027",

  interestRateForecast:
    "/en/articles/us-interest-rate-forecast-2027",

  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  oilForecast:
    "/en/articles/oil-price-forecast-2027",

  strongestCurrencies:
    "/en/articles/strongest-currencies-in-the-world",

  londonSession:
    "/en/articles/london-forex-session",

  newYorkSession:
    "/en/articles/new-york-forex-session",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  swap:
    "/en/articles/forex-swap-fees-calculation",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  interestRates:
    "/en/interest-rates",

  compare:
    "/en/compare",

  compareAccounts:
    "/en/compare-accounts",

  lowestSpreads:
    "/en/lowest-spread-brokers",

  brokers:
    "/en/brokers",

  bestBrokers:
    "/en/best-brokers",

  licenses:
    "/en/licenses",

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
   REFERENCE MARKET DATA
========================================================= */

const REFERENCE_PRICE = 1.0704;

const YEAR_HIGH = 1.1974;

const REFERENCE_DATE = "December 18, 2026";

const HIGH_DATE = "January 28, 2026";

/* =========================================================
   BANK FORECAST DATA
========================================================= */

type BankForecast = {
  name: string;
  country: string;
  flag: string;
  target: number;
  date: string;
  period: string;
  source: string;
  sourceType: string;
  color: string;
  analysis: string;
};

const bankForecasts: BankForecast[] = [
  {
    name: "ING",
    country: "Netherlands",
    flag: "nl",
    target: 1.16,
    date: "December 15, 2026",
    period: "End-2027",
    source: RESEARCH.ing.url,
    sourceType: "Bank report",
    color: "#176ac8",
    analysis:
      "ING expects near-term downside risks for the euro before a more sustained recovery begins in the second quarter, assuming the Federal Reserve completes its tightening cycle.",
  },
  {
    name: "MUFG",
    country: "Japan",
    flag: "jp",
    target: 1.15,
    date: "December 1, 2026",
    period: "End-2027",
    source: RESEARCH.mufg.url,
    sourceType: "Bank report",
    color: "#09836f",
    analysis:
      "MUFG projects a gradual recovery in EUR/USD alongside a weakening US dollar index over the course of 2027.",
  },
  {
    name: "Deutsche Bank",
    country: "Germany",
    flag: "de",
    target: 1.12,
    date: "December 2026",
    period: "End-2027",
    source: RESEARCH.deutsche.url,
    sourceType: "Bank report",
    color: "#64748b",
    analysis:
      "Deutsche Bank's annual investment outlook anticipates modest dollar depreciation rather than a sharp or continuous decline.",
  },
  {
    name: "TD Economics",
    country: "Canada",
    flag: "ca",
    target: 1.12,
    date: "December 2026",
    period: "End-2027",
    source: RESEARCH.td.url,
    sourceType: "Bank report",
    color: "#b58a3d",
    analysis:
      "TD Economics forecasts a measured appreciation of the euro, rising from 1.09 in the first quarter to 1.12 by year-end.",
  },
  {
    name: "Barclays",
    country: "United Kingdom",
    flag: "gb",
    target: 1.07,
    date: "December 2, 2026",
    period: "End-2027",
    source: RESEARCH.barclays.url,
    sourceType: "Via Reuters",
    color: "#a94f50",
    analysis:
      "Barclays provides the most conservative year-end estimate in our sample, reflecting the possibility of persistent US dollar strength.",
  },
];

const bnpForecast = {
  name: "BNP Paribas",
  country: "France",
  flag: "fr",
  shortTerm: 1.07,
  longTerm: 1.17,
  date: "December 2026",
  source: RESEARCH.bnp.url,
};

const averageForecast =
  bankForecasts.reduce(
    (sum, bank) => sum + bank.target,
    0
  ) / bankForecasts.length;

const sortedTargets = bankForecasts
  .map((bank) => bank.target)
  .sort((a, b) => a - b);

const medianForecast =
  sortedTargets[
    Math.floor(sortedTargets.length / 2)
  ];

const lowestTarget =
  Math.min(...sortedTargets);

const highestTarget =
  Math.max(...sortedTargets);

/* =========================================================
   QUARTERLY FORECASTS
========================================================= */

const quarterlyForecasts = [
  {
    name: "ING",
    flag: "nl",
    color: "#176ac8",
    values: [1.09, 1.12, 1.14, 1.16],
    source: RESEARCH.ing.url,
  },
  {
    name: "MUFG",
    flag: "jp",
    color: "#09836f",
    values: [1.08, 1.10, 1.12, 1.15],
    source: RESEARCH.mufg.url,
  },
  {
    name: "TD Economics",
    flag: "ca",
    color: "#b58a3d",
    values: [1.09, 1.10, 1.11, 1.12],
    source: RESEARCH.td.url,
  },
];

const quarterlyConsensus = [
  1.11, 1.12, 1.13, 1.15,
];

const historicalPrices = [
  { label: "Jan 28", price: 1.1974 },
  { label: "Sep 1", price: 1.1590 },
  { label: "Oct 1", price: 1.1298 },
  { label: "Nov 2", price: 1.1216 },
  { label: "Dec 18", price: 1.0704 },
];

/* =========================================================
   INTERNATIONAL CURRENCY REFERENCE DATA

   ECB rates dated December 18, 2026.
   Each rate represents local currency units per euro.
========================================================= */

const internationalCurrencies = [
  {
    country: "United States",
    flag: "us",
    code: "USD",
    pair: "EUR/USD",
    reference: 1.0704,
    decimals: 4,
  },
  {
    country: "United Kingdom",
    flag: "gb",
    code: "GBP",
    pair: "EUR/GBP",
    reference: 0.83648,
    decimals: 4,
  },
  {
    country: "Australia",
    flag: "au",
    code: "AUD",
    pair: "EUR/AUD",
    reference: 1.6548,
    decimals: 4,
  },
  {
    country: "Indonesia",
    flag: "id",
    code: "IDR",
    pair: "EUR/IDR",
    reference: 19717.36,
    decimals: 0,
  },
  {
    country: "Malaysia",
    flag: "my",
    code: "MYR",
    pair: "EUR/MYR",
    reference: 4.4807,
    decimals: 3,
  },
  {
    country: "Thailand",
    flag: "th",
    code: "THB",
    pair: "EUR/THB",
    reference: 36.608,
    decimals: 2,
  },
  {
    country: "Philippines",
    flag: "ph",
    code: "PHP",
    pair: "EUR/PHP",
    reference: 68.660,
    decimals: 2,
  },
  {
    country: "Singapore",
    flag: "sg",
    code: "SGD",
    pair: "EUR/SGD",
    reference: 1.3933,
    decimals: 4,
  },
  {
    country: "South Africa",
    flag: "za",
    code: "ZAR",
    pair: "EUR/ZAR",
    reference: 18.9676,
    decimals: 3,
  },
];

const coveredMarkets = [
  {
    name: "United Kingdom",
    flag: "gb",
    currency: "GBP",
    slug: "united-kingdom",
  },
  {
    name: "Australia",
    flag: "au",
    currency: "AUD",
    slug: "australia",
  },
  {
    name: "Indonesia",
    flag: "id",
    currency: "IDR",
    slug: "indonesia",
  },
  {
    name: "Malaysia",
    flag: "my",
    currency: "MYR",
    slug: "malaysia",
  },
  {
    name: "Thailand",
    flag: "th",
    currency: "THB",
    slug: "thailand",
  },
  {
    name: "Vietnam",
    flag: "vn",
    currency: "VND",
    slug: "vietnam",
  },
  {
    name: "Philippines",
    flag: "ph",
    currency: "PHP",
    slug: "philippines",
  },
  {
    name: "Singapore",
    flag: "sg",
    currency: "SGD",
    slug: "singapore",
  },
  {
    name: "South Africa",
    flag: "za",
    currency: "ZAR",
    slug: "south-africa",
  },
  {
    name: "Kenya",
    flag: "ke",
    currency: "KES",
    slug: "kenya",
  },
  {
    name: "Nigeria",
    flag: "ng",
    currency: "NGN",
    slug: "nigeria",
  },
  {
    name: "Ghana",
    flag: "gh",
    currency: "GHS",
    slug: "ghana",
  },
];

/* =========================================================
   FORMATTING HELPERS
========================================================= */

function formatRate(
  value: number,
  decimals = 4
) {
  return value.toFixed(decimals);
}

function calculateChange(
  target: number,
  reference = REFERENCE_PRICE
) {
  return ((target - reference) / reference) * 100;
}

function formatChange(value: number) {
  return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
}

function formatLocal(
  value: number,
  decimals: number
) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function calculateCrossRate(
  target: number,
  currentEuroRate: number
) {
  const impliedUsdRate =
    currentEuroRate / REFERENCE_PRICE;

  return target * impliedUsdRate;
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
      className="font-bold !text-[#176ac8] transition hover:underline"
    >
      {children}
    </Link>
  );
}

function SourceLink({
  href,
  children = "Source",
}: {
  href: string;
  children?: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold !text-[#176ac8] hover:underline"
    >
      {children}
      <span aria-hidden="true" className="ml-1 text-[10px]">
        ↗
      </span>
    </a>
  );
}

function Flag({
  code,
  country,
}: {
  code: string;
  country: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={`${country} flag`}
      loading="lazy"
      className="!m-0 !h-[22px] !w-[32px] shrink-0 rounded-[3px] object-cover shadow-sm sm:!h-[26px] sm:!w-[38px]"
    />
  );
}

/* =========================================================
   REUSABLE VISUAL COMPONENTS
========================================================= */

function Panel({
  title,
  children,
  caption,
}: {
  title: string;
  children: ReactNode;
  caption?: ReactNode;
}) {
  return (
    <div className="!my-6 min-w-0 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white sm:!my-8">

      <div className="bg-[#102747] px-3 py-3 sm:px-5 sm:py-4">
        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-[17px] sm:leading-7">
          {title}
        </h3>
      </div>

      <div className="min-w-0 bg-[#f8fafc] p-3 sm:p-5">
        {children}
      </div>

      {caption && (
        <div className="border-t border-[#dce6ef] bg-white px-3 py-2.5 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
          {caption}
        </div>
      )}

    </div>
  );
}

function DataTable({
  headers,
  rows,
  caption,
  minWidth = 480,
}: {
  headers: string[];
  rows: ReactNode[][];
  caption?: ReactNode;
  minWidth?: number;
}) {
  return (
    <figure className="!my-6 w-full min-w-0 sm:!my-8">

      <div className="overflow-hidden rounded-[14px] border border-[#dce6ef] bg-white">

        <div className="w-full overflow-x-auto overscroll-x-contain">

          <table
            dir="ltr"
            className="!m-0 w-full border-collapse !text-center"
            style={{ minWidth }}
          >

            <thead className="bg-[#102747]">

              <tr>
                {headers.map((header, index) => (
                  <th
                    key={index}
                    scope="col"
                    className="px-2 py-3 !text-center text-[11px] font-black leading-5 !text-white sm:px-4 sm:py-4 sm:text-[13px]"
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
                  className="border-b border-[#e3eaf1] last:border-b-0 odd:bg-white even:bg-[#f5f8fb]"
                >

                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={`px-2 py-3 !text-center align-middle text-[11px] leading-5 sm:px-4 sm:py-4 sm:text-[13px] sm:leading-7 ${
                        cellIndex === 0
                          ? "font-black text-[#102747]"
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
          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-2.5 text-center text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
            {caption}
          </figcaption>
        )}

      </div>

    </figure>
  );
}

function MetricCard({
  label,
  value,
  description,
  color = "#102747",
}: {
  label: string;
  value: string;
  description?: string;
  color?: string;
}) {
  return (
    <div className="flex min-w-0 flex-col justify-center rounded-[12px] border border-[#dce6ef] bg-white p-3 text-center sm:p-5">

      <span className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
        {label}
      </span>

      <span
        style={{ color }}
        className="mt-2 text-[22px] font-black leading-none tabular-nums sm:text-[29px] lg:text-[34px]"
      >
        {value}
      </span>

      {description && (
        <span className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-[11px]">
          {description}
        </span>
      )}

    </div>
  );
}

/* =========================================================
   FORECAST SUMMARY
========================================================= */

function ForecastSummary() {
  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-[#102747]">

      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-6">

        <div className="min-w-0">

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[21px]">
            EUR/USD Outlook at a Glance
          </h3>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            Global bank forecasts for 2027
          </div>

        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Flag code="eu" country="European Union" />
          <Flag code="us" country="United States" />
        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 p-3 sm:gap-3 sm:p-5 lg:grid-cols-4">

        <MetricCard
          label="Reference Rate"
          value={formatRate(REFERENCE_PRICE)}
          description="December 18, 2026"
          color="#176ac8"
        />

        <MetricCard
          label="Average Bank Target"
          value={formatRate(averageForecast)}
          description="Five year-end forecasts"
          color="#09836f"
        />

        <MetricCard
          label="Highest Sample Target"
          value={formatRate(highestTarget)}
          description="ING"
          color="#09836f"
        />

        <MetricCard
          label="Lowest Sample Target"
          value={formatRate(lowestTarget)}
          description="Barclays"
          color="#a94f50"
        />

      </div>

      <div className="border-t border-white/10 px-4 py-3 text-[10px] leading-6 text-slate-300 sm:px-6 sm:text-[12px]">
        The average reflects a selected sample of five institutions,
        not a universal market consensus or guaranteed outcome.
      </div>

    </div>
  );
}

/* =========================================================
   HISTORICAL PERFORMANCE
========================================================= */

function HistoricalPerformance() {
  const decline =
    calculateChange(REFERENCE_PRICE, YEAR_HIGH);

  return (
    <>

      <div className="!my-6 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">

        <MetricCard
          label="2026 Reference High"
          value={formatRate(YEAR_HIGH)}
          description={HIGH_DATE}
          color="#09836f"
        />

        <MetricCard
          label="Latest Reference Rate"
          value={formatRate(REFERENCE_PRICE)}
          description={REFERENCE_DATE}
          color="#176ac8"
        />

        <div className="col-span-2 sm:col-span-1">
          <MetricCard
            label="Decline from 2026 High"
            value={formatChange(decline)}
            description="Through December 18"
            color="#b33f46"
          />
        </div>

      </div>

      <Panel
        title="Selected EUR/USD Reference Rates During 2026"
        caption={
          <>
            Selected historical observations, not a complete daily price series.{" "}
            <SourceLink href={RESEARCH.ecbRates.url}>
              European Central Bank
            </SourceLink>
          </>
        }
      >

        <div className="space-y-3">

          {historicalPrices.map((item, index) => (

            <div key={item.label}>

              <div className="mb-1.5 flex items-center justify-between gap-3">

                <span className="text-[11px] font-bold text-slate-600 sm:text-[13px]">
                  {item.label}
                </span>

                <span className="text-[13px] font-black tabular-nums text-[#102747] sm:text-[16px]">
                  {formatRate(item.price)}
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-[#e4ebf3] sm:h-4">

                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(item.price / 1.22) * 100}%`,
                    backgroundColor:
                      index === 0
                        ? "#09836f"
                        : index === historicalPrices.length - 1
                          ? "#b33f46"
                          : "#176ac8",
                  }}
                />

              </div>

            </div>

          ))}

        </div>

      </Panel>

    </>
  );
}

/* =========================================================
   GLOBAL BANK FORECASTS
========================================================= */

function BankForecastTable() {
  return (
    <DataTable
      minWidth={440}
      headers={[
        "Bank",
        "End-2027",
        "Potential Change",
        "Source",
      ]}
      rows={bankForecasts.map((bank) => {

        const change =
          calculateChange(bank.target);

        return [

          <div key="bank" className="flex items-center gap-2 text-left">

            <Flag code={bank.flag} country={bank.country} />

            <div className="min-w-0">

              <div className="font-black text-[#102747]">
                {bank.name}
              </div>

              <div className="hidden text-[10px] font-normal text-slate-500 sm:block">
                {bank.date}
              </div>

            </div>

          </div>,

          <span key="target" className="whitespace-nowrap text-[15px] font-black text-[#176ac8] sm:text-[19px]">
            {formatRate(bank.target)}
          </span>,

          <span
            key="change"
            className={`whitespace-nowrap font-black ${
              change >= 0
                ? "text-emerald-700"
                : "text-red-600"
            }`}
          >
            {formatChange(change)}
          </span>,

          <SourceLink key="source" href={bank.source}>
            {bank.sourceType}
          </SourceLink>,

        ];
      })}
      caption={`Potential changes are calculated against the ECB reference rate of ${formatRate(REFERENCE_PRICE)} on ${REFERENCE_DATE}. All five targets refer to the end of 2027.`}
    />
  );
}

function BankForecastChart() {
  return (
    <Panel
      title="Global Bank EUR/USD Targets for End-2027"
      caption="Published price targets, not probabilities. The horizontal scale begins at 1.00."
    >

      <div className="space-y-3 sm:space-y-5">

        {bankForecasts.map((bank) => (

          <div
            key={bank.name}
            className="grid grid-cols-[100px_minmax(0,1fr)_56px] items-center gap-2 sm:grid-cols-[175px_minmax(0,1fr)_85px] sm:gap-4"
          >

            <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">

              <Flag code={bank.flag} country={bank.country} />

              <span className="text-[10px] font-black leading-4 text-[#102747] sm:text-[13px]">
                {bank.name}
              </span>

            </div>

            <div className="relative h-6 overflow-hidden rounded-md bg-[#e8eef5] sm:h-8">

              <div
                className="absolute inset-y-0 z-10 border-l-2 border-dashed border-[#102747]"
                style={{
                  left: `${((REFERENCE_PRICE - 1) / 0.20) * 100}%`,
                }}
              />

              <div
                className="h-full rounded-md"
                style={{
                  width: `${((bank.target - 1) / 0.20) * 100}%`,
                  backgroundColor: bank.color,
                }}
              />

            </div>

            <span className="text-center text-[13px] font-black tabular-nums text-[#102747] sm:text-[17px]">
              {formatRate(bank.target)}
            </span>

          </div>

        ))}

      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 border-t border-slate-200 pt-3 text-[10px] text-slate-500 sm:text-[12px]">

        <span className="flex items-center gap-2">
          <span className="w-5 border-t-2 border-dashed border-[#102747]" />
          Reference rate
          <b>{formatRate(REFERENCE_PRICE)}</b>
        </span>

      </div>

    </Panel>
  );
}

function BankAnalysisCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">

      {bankForecasts.map((bank) => (

        <div
          key={bank.name}
          className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-3 sm:p-4"
          style={{ borderTop: `3px solid ${bank.color}` }}
        >

          <div className="flex items-center justify-between gap-2">

            <div className="flex min-w-0 items-center gap-2">

              <Flag code={bank.flag} country={bank.country} />

              <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                {bank.name}
              </span>

            </div>

            <span
              style={{ color: bank.color }}
              className="shrink-0 text-[19px] font-black sm:text-[24px]"
            >
              {formatRate(bank.target, 2)}
            </span>

          </div>

          <p className="!my-2 flex-1 text-[12px] leading-6 text-slate-600 sm:!my-3 sm:text-[13px] sm:leading-7">
            {bank.analysis}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[10px] text-slate-500 sm:text-[11px]">

            <span>{bank.date}</span>

            <SourceLink href={bank.source}>
              Report
            </SourceLink>

          </div>

        </div>

      ))}

      <div className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] border-t-[3px] border-t-[#09836f] bg-white p-3 sm:p-4">

        <div className="flex items-center justify-between gap-2">

          <div className="flex min-w-0 items-center gap-2">

            <Flag code="fr" country="France" />

            <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              BNP Paribas
            </span>

          </div>

          <span className="text-[19px] font-black text-[#09836f] sm:text-[24px]">
            {formatRate(bnpForecast.longTerm, 2)}
          </span>

        </div>

        <p className="!my-2 flex-1 text-[12px] leading-6 text-slate-600 sm:!my-3 sm:text-[13px] sm:leading-7">
          BNP Paribas forecasts EUR/USD at{" "}
          {formatRate(bnpForecast.shortTerm, 2)} over three months
          and {formatRate(bnpForecast.longTerm, 2)} over twelve months.
          Its rolling 12-month forecast is excluded from our fixed
          year-end average.
        </p>

        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[10px] text-slate-500 sm:text-[11px]">

          <span>{bnpForecast.date}</span>

          <SourceLink href={bnpForecast.source}>
            Report
          </SourceLink>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   QUARTERLY FORECASTS
========================================================= */

function QuarterlyForecastTable() {
  return (
    <DataTable
      minWidth={390}
      headers={["Bank", "Q1", "Q2", "Q3", "Q4"]}
      rows={[
        ...quarterlyForecasts.map((bank) => [

          <div key="bank" className="flex items-center gap-2 text-left">

            <Flag code={bank.flag} country={bank.name} />

            <span className="text-[10px] font-black sm:text-[13px]">
              {bank.name}
            </span>

          </div>,

          ...bank.values.map((value, index) => (
            <span
              key={index}
              className={`font-black tabular-nums ${
                index === 3
                  ? "text-[#09836f]"
                  : "text-[#102747]"
              }`}
            >
              {formatRate(value, 2)}
            </span>
          )),

        ]),

        [
          <span key="consensus">
            Bloomberg Consensus
          </span>,

          ...quarterlyConsensus.map((value, index) => (
            <span
              key={index}
              className="font-black text-[#176ac8]"
            >
              {formatRate(value, 2)}
            </span>
          )),
        ],
      ]}
      caption={
        <>
          End-of-quarter forecasts. Bloomberg consensus estimates
          are reproduced as reported in the{" "}
          <SourceLink href={RESEARCH.mufg.url}>
            December 2026 MUFG outlook
          </SourceLink>.
          Consensus data is excluded from the five-bank average.
        </>
      }
    />
  );
}

function QuarterlyForecastChart() {
  const width = 600;
  const height = 290;
  const left = 55;
  const right = 570;
  const top = 24;
  const bottom = 240;
  const min = 1.06;
  const max = 1.18;

  const x = (index: number) =>
    left + (index * (right - left)) / 3;

  const y = (value: number) =>
    bottom -
    ((value - min) / (max - min)) *
      (bottom - top);

  const ticks = [
    1.06, 1.08, 1.10, 1.12,
    1.14, 1.16, 1.18,
  ];

  return (
    <Panel
      title="Projected Quarterly EUR/USD Path in 2027"
      caption="Lines represent published end-of-quarter estimates rather than actual or daily predicted prices."
    >

      <div dir="ltr" className="rounded-xl border border-slate-200 bg-white p-1 sm:p-4">

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Quarterly EUR/USD forecasts from ING, MUFG and TD Economics for 2027"
          className="block h-auto w-full"
        >

          {ticks.map((tick) => (

            <g key={tick}>

              <line
                x1={left}
                x2={right}
                y1={y(tick)}
                y2={y(tick)}
                stroke="#dce6ef"
                strokeDasharray="4 4"
              />

              <text
                x={left - 10}
                y={y(tick) + 5}
                textAnchor="end"
                fontSize="15"
                fill="#64748b"
              >
                {tick.toFixed(2)}
              </text>

            </g>

          ))}

          {["Q1", "Q2", "Q3", "Q4"].map((quarter, index) => (

            <g key={quarter}>

              <line
                x1={x(index)}
                x2={x(index)}
                y1={top}
                y2={bottom}
                stroke="#edf2f7"
              />

              <text
                x={x(index)}
                y={274}
                textAnchor="middle"
                fontSize="17"
                fontWeight="700"
                fill="#102747"
              >
                {quarter}
              </text>

            </g>

          ))}

          <line
            x1={left}
            x2={right}
            y1={y(REFERENCE_PRICE)}
            y2={y(REFERENCE_PRICE)}
            stroke="#94a3b8"
            strokeWidth="2"
            strokeDasharray="5 5"
          />

          {quarterlyForecasts.map((bank) => (

            <g key={bank.name}>

              <polyline
                points={bank.values
                  .map((value, index) => `${x(index)},${y(value)}`)
                  .join(" ")}
                fill="none"
                stroke={bank.color}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {bank.values.map((value, index) => (

                <circle
                  key={index}
                  cx={x(index)}
                  cy={y(value)}
                  r="5"
                  fill={bank.color}
                  stroke="white"
                  strokeWidth="2"
                />

              ))}

            </g>

          ))}

        </svg>

      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2">

        {quarterlyForecasts.map((bank) => (

          <div
            key={bank.name}
            className="flex items-center gap-2 text-[10px] font-black text-[#102747] sm:text-[12px]"
          >

            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: bank.color }}
            />

            {bank.name}

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   FEDERAL RESERVE VS ECB
========================================================= */

function CentralBankComparison() {
  return (
    <Panel
      title="Federal Reserve vs European Central Bank"
      caption="December 2026 monetary policy decisions. The new ECB deposit rate takes effect on December 23, 2026."
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-4">

        {[
          {
            name: "Federal Reserve",
            flag: "us",
            country: "United States",
            subtitle: "United States",
            label: "Target Rate Range",
            rate: "4.00–4.25%",
            date: "Dec 9, 2026",
            color: "#176ac8",
            background: "#eef4fb",
            source: RESEARCH.fedPolicy.url,
          },
          {
            name: "European Central Bank",
            flag: "eu",
            country: "European Union",
            subtitle: "Euro Area",
            label: "New Deposit Rate",
            rate: "2.75%",
            date: "Dec 17, 2026",
            color: "#09836f",
            background: "#eaf8f3",
            source: RESEARCH.ecbPolicy.url,
          },
        ].map((bank) => (

          <div
            key={bank.name}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div
              className="flex items-center gap-2 border-b border-[#dce6ef] p-3 sm:p-4"
              style={{ backgroundColor: bank.background }}
            >

              <Flag code={bank.flag} country={bank.country} />

              <div className="min-w-0 font-black text-[#102747]">

                <div className="text-[10px] leading-4 sm:text-[15px] sm:leading-6">
                  {bank.name}
                </div>

                <div className="text-[9px] font-medium text-slate-500 sm:text-[11px]">
                  {bank.subtitle}
                </div>

              </div>

            </div>

            <div className="p-3 text-center sm:p-5">

              <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                {bank.label}
              </div>

              <div
                style={{ color: bank.color }}
                className="mt-2 whitespace-nowrap text-[20px] font-black sm:text-[31px]"
              >
                {bank.rate}
              </div>

              <div className="mt-2 text-[10px] text-slate-500 sm:text-[12px]">
                +25 basis points
              </div>

              <div className="mt-3 rounded-lg bg-[#f1f5f9] p-2 text-[10px] font-bold text-slate-600 sm:p-3 sm:text-[12px]">
                {bank.date}
              </div>

              <div className="mt-3 text-[10px] sm:text-[12px]">
                <SourceLink href={bank.source}>
                  Official Decision
                </SourceLink>
              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5">

        <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
          Rate Differential After the ECB Decision Takes Effect
        </div>

        <div className="mt-2 text-[27px] font-black text-[#102747] sm:text-[37px]">
          1.50 pp
        </div>

        <div className="mt-1 text-[10px] leading-6 text-slate-500 sm:text-[12px]">
          Calculated using the upper limit of the Fed target range
          and the ECB deposit facility rate.
        </div>

      </div>

      <Link
        href={LINKS.interestRates}
        className="mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-[#176ac8] px-3 py-2 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9] sm:text-[14px]"
      >
        View Global Central Bank Interest Rates
      </Link>

    </Panel>
  );
}

/* =========================================================
   ECONOMIC PRICE DRIVERS
========================================================= */

const economicFactors = [
  {
    name: "Interest Rate Differentials",
    positive: "A narrowing US yield advantage.",
    negative: "Persistently higher US yields.",
  },
  {
    name: "Inflation",
    positive: "Cooling US inflation and softer Fed expectations.",
    negative: "Persistent US inflation supporting tighter policy.",
  },
  {
    name: "Economic Growth",
    positive: "Improving relative eurozone growth.",
    negative: "European weakness and US outperformance.",
  },
  {
    name: "Energy Prices",
    positive: "Lower European energy import costs.",
    negative: "Higher energy costs and weaker European growth.",
  },
  {
    name: "Geopolitical Risk",
    positive: "Improving European confidence.",
    negative: "Rising political and trade uncertainty.",
  },
  {
    name: "Capital Flows",
    positive: "Stronger demand for European assets.",
    negative: "Continued investment flows into US assets.",
  },
];

function EconomicFactorsTable() {
  return (
    <DataTable
      minWidth={400}
      headers={[
        "Market Driver",
        "Supports EUR/USD",
        "Pressures EUR/USD",
      ]}
      rows={economicFactors.map((item) => [
        item.name,

        <span key="positive" className="text-emerald-700">
          {item.positive}
        </span>,

        <span key="negative" className="text-red-700">
          {item.negative}
        </span>,
      ])}
      caption="These relationships are conditional and may change depending on market expectations and broader financial conditions."
    />
  );
}

/* =========================================================
   TECHNICAL PRICE LEVELS
========================================================= */

const technicalLevels = [
  {
    price: "1.1900–1.2000",
    label: "2026 High and Psychological Zone",
    description:
      "Includes the January 2026 reference high and the psychological 1.20 level.",
    color: "#09836f",
  },
  {
    price: "1.1500–1.1600",
    label: "Upper Bank Target Zone",
    description:
      "Corresponds with the year-end projections from MUFG and ING.",
    color: "#176ac8",
  },
  {
    price: "1.1200–1.1300",
    label: "Historical Reference Zone",
    description:
      "Near selected reference prices recorded during October and November 2026.",
    color: "#176ac8",
  },
  {
    price: "1.0900–1.1000",
    label: "Initial Recovery Zone",
    description:
      "Previous reference prices and potential areas of interest during early 2027.",
    color: "#b58a3d",
  },
  {
    price: "1.0700",
    label: "Recent Reference Area",
    description:
      "Close to the reference exchange rate recorded in December 2026.",
    color: "#a94f50",
  },
  {
    price: "1.0500–1.0000",
    label: "Psychological Downside Levels",
    description:
      "Hypothetical areas of interest in a sustained bearish scenario, not confirmed price targets.",
    color: "#b33f46",
  },
];

function TechnicalLevels() {
  return (
    <Panel
      title="Key EUR/USD Technical Reference Levels for 2027"
      caption="Based on historical reference prices, bank forecasts and psychological levels. These are not live technical confirmations or trading signals."
    >

      <div className="space-y-2">

        {technicalLevels.map((level) => (

          <div
            key={level.price}
            className="flex items-start gap-3 rounded-lg border border-[#dce6ef] bg-white p-3 sm:items-center sm:gap-5 sm:p-4"
          >

            <div
              className="w-[112px] shrink-0 rounded-lg px-1.5 py-3 text-center text-[12px] font-black sm:w-[185px] sm:text-[20px]"
              style={{
                color: level.color,
                backgroundColor: `${level.color}12`,
              }}
            >
              {level.price}
            </div>

            <div className="min-w-0">

              <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                {level.label}
              </div>

              <p className="!my-1 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {level.description}
              </p>

            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   EUR/USD PRICE SCENARIOS
========================================================= */

const scenarios = [
  {
    title: "Bullish Scenario",
    range: "1.16–1.20",
    color: "#09836f",
    background: "#edf9f4",
    factors: [
      "A narrowing US yield advantage.",
      "Stronger European growth.",
      "Lower energy costs and political risks.",
    ],
    description:
      "A combination of these conditions could support a stronger euro recovery towards the highs recorded during 2026.",
  },
  {
    title: "Base Scenario",
    range: "1.10–1.16",
    color: "#176ac8",
    background: "#edf4fc",
    factors: [
      "A gradual and uneven euro recovery.",
      "Moderate changes in policy differentials.",
      "Relatively stable global growth.",
    ],
    description:
      "This illustrative range encompasses most of the selected year-end bank forecasts.",
  },
  {
    title: "Bearish Scenario",
    range: "1.00–1.10",
    color: "#b33f46",
    background: "#fdf1f0",
    factors: [
      "Persistent US dollar strength.",
      "Higher European energy costs.",
      "Growing economic and political risks.",
    ],
    description:
      "A deteriorating macroeconomic environment could keep the euro under pressure and bring lower psychological levels into focus.",
  },
];

function ScenarioCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 md:grid-cols-3">

      {scenarios.map((scenario) => (

        <div
          key={scenario.title}
          className="flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
        >

          <div
            className="p-3 text-center sm:p-5"
            style={{ backgroundColor: scenario.background }}
          >

            <div
              className="text-[13px] font-black sm:text-[15px]"
              style={{ color: scenario.color }}
            >
              {scenario.title}
            </div>

            <div
              className="mt-2 text-[27px] font-black tabular-nums sm:text-[33px]"
              style={{ color: scenario.color }}
            >
              {scenario.range}
            </div>

          </div>

          <div className="flex flex-1 flex-col p-3 sm:p-4">

            <ul className="!m-0 space-y-2 !p-0">

              {scenario.factors.map((factor) => (

                <li
                  key={factor}
                  className="!list-none flex items-start gap-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]"
                >

                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: scenario.color }}
                  />

                  {factor}

                </li>

              ))}

            </ul>

            <p className="!mb-0 !mt-3 border-t border-slate-100 pt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {scenario.description}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
}

function PriceMilestone({
  target,
  title,
  color,
  children,
}: {
  target: number;
  title: string;
  color: string;
  children: ReactNode;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">

      <div className="grid grid-cols-2 gap-3 bg-[#102747] p-3 sm:p-5">

        <div className="rounded-lg bg-white/10 p-3 text-center">

          <div className="text-[10px] font-bold text-slate-200 sm:text-[12px]">
            {title}
          </div>

          <div className="mt-2 text-[29px] font-black !text-white sm:text-[40px]">
            {formatRate(target, 2)}
          </div>

        </div>

        <div className="rounded-lg bg-white p-3 text-center">

          <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
            Change from Reference
          </div>

          <div
            style={{ color }}
            className="mt-2 text-[29px] font-black sm:text-[40px]"
          >
            {formatChange(calculateChange(target))}
          </div>

        </div>

      </div>

      <div className="p-3 text-[12px] leading-7 text-slate-600 sm:p-5 sm:text-[14px]">
        {children}
      </div>

    </div>
  );
}

/* =========================================================
   INTERNATIONAL CURRENCY SCENARIOS
========================================================= */

function InternationalCurrencyTable() {
  return (
    <DataTable
      minWidth={440}
      headers={[
        "Currency",
        "Dec 18 Reference",
        "EUR/USD 1.12",
        "EUR/USD 1.16",
      ]}
      rows={internationalCurrencies.map((market) => [

        <div key="country" className="flex items-center gap-2 text-left">

          <Flag code={market.flag} country={market.country} />

          <div>

            <div className="text-[11px] font-black sm:text-[13px]">
              {market.pair}
            </div>

            <div className="text-[10px] font-medium text-slate-500">
              {market.country}
            </div>

          </div>

        </div>,

        <span key="reference" className="whitespace-nowrap font-bold tabular-nums">
          {formatLocal(market.reference, market.decimals)}
        </span>,

        <span key="scenario1" className="whitespace-nowrap font-black tabular-nums text-[#176ac8]">
          {formatLocal(
            calculateCrossRate(1.12, market.reference),
            market.decimals
          )}
        </span>,

        <span key="scenario2" className="whitespace-nowrap font-black tabular-nums text-[#09836f]">
          {formatLocal(
            calculateCrossRate(1.16, market.reference),
            market.decimals
          )}
        </span>,

      ])}
      caption={
        <>
          Reference rates from the{" "}
          <SourceLink href={RESEARCH.ecbCrossRates.url}>
            ECB
          </SourceLink>{" "}
          on December 18, 2026. Scenario values assume that
          each non-euro currency remains unchanged against the US dollar.
          These are illustrative cross-rate calculations,
          not independent currency forecasts.
        </>
      }
    />
  );
}

function InternationalMarketsGrid() {
  return (
    <div className="!my-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">

      {coveredMarkets.map((market) => (

        <Link
          key={market.slug}
          href={`/en/best-brokers/${market.slug}`}
          className="flex min-w-0 items-center gap-2 rounded-xl border border-[#dce6ef] bg-white p-2.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:gap-3 sm:p-4"
        >

          <Flag code={market.flag} country={market.name} />

          <div className="min-w-0 flex-1">

            <div className="text-[11px] font-black leading-5 !text-[#102747] sm:text-[13px]">
              {market.name}
            </div>

            <div className="text-[10px] !text-slate-500 sm:text-[11px]">
              {market.currency}
            </div>

          </div>

          <span className="hidden text-[13px] font-black !text-[#176ac8] sm:block">
            →
          </span>

        </Link>

      ))}

    </div>
  );
}

/* =========================================================
   FOREX BROKERS — SUPABASE
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "xs",
  "icmarkets",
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
    "Explore forex account types, EUR/USD contract specifications, trading costs and execution conditions.",
  xs:
    "Review forex trading accounts, currency pair specifications and available leverage conditions.",
  icmarkets:
    "Compare raw spread and standard forex accounts, commissions and execution-related trading costs.",
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug, name, name_en, logo, rating, real_account_url")
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error("EUR/USD article brokers:", error.message);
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

  } catch (error) {
    console.error("EUR/USD broker request failed:", error);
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

/* =========================================================
   BROKER COMMERCIAL PLACEMENT
========================================================= */

function ForexBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {

  if (!brokers.length) return null;

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-r from-[#102747] to-[#284666] p-4 sm:p-6">

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[24px]">
          Forex Brokers for EUR/USD Trading
        </h3>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
          Compare forex accounts, commissions, spreads and execution conditions.
        </p>

      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeAccountUrl(broker.real_account_url);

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
                        transform: "scale(1.55)",
                      }}
                    />

                  ) : (

                    <span className="text-[21px] font-black text-[#102747]">
                      {name}
                    </span>

                  )}

                </Link>

                <div className="flex h-[52px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[58px] sm:w-full">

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
                    !accountUrl ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  Read Review
                </Link>

              </div>

            </div>

          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">
        Featured brokers are selected from our review directory and do
        not constitute an independent best-broker ranking.
        Broker Alarab may receive compensation through referral links.
        Availability, authorization and account conditions vary by
        jurisdiction and contracting legal entity.
        Leveraged CFD trading involves significant financial risk.
      </div>

    </aside>
  );
}

function TradingComparisonCTA() {
  return (
    <aside className="!my-6 rounded-[15px] border border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-6">

      <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[21px]">
        Compare EUR/USD Trading Costs
      </h3>

      <p className="!my-3 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
        Actual trading costs include spreads, commissions, overnight
        financing and execution-related charges.
      </p>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[42px] items-center justify-center rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline"
        >
          Compare Trading Accounts
        </Link>

        <Link
          href={LINKS.lowestSpreads}
          className="flex min-h-[42px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline"
        >
          Lowest Spread Forex Brokers
        </Link>

      </div>

    </aside>
  );
}

/* =========================================================
   TRADING AND RISK TOOLS
========================================================= */

const tradingTools = [
  {
    title: "Profit Calculator",
    description: "Estimate potential trading profit or loss.",
    href: LINKS.profitCalculator,
  },
  {
    title: "Lot Size Calculator",
    description: "Calculate position size.",
    href: LINKS.lotSizeCalculator,
  },
  {
    title: "Risk Calculator",
    description: "Estimate trading exposure.",
    href: LINKS.riskCalculator,
  },
  {
    title: "Margin Calculator",
    description: "Calculate position margin requirements.",
    href: LINKS.marginCalculator,
  },
];

function TradingToolsGrid() {
  return (
    <div className="!my-6 grid grid-cols-2 gap-2 lg:grid-cols-4">

      {tradingTools.map((tool) => (

        <Link
          key={tool.href}
          href={tool.href}
          className="flex flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
        >

          <span className="text-[12px] font-black !text-[#102747] sm:text-[14px]">
            {tool.title}
          </span>

          <span className="mt-2 hidden text-[11px] leading-6 !text-slate-600 sm:block">
            {tool.description}
          </span>

          <span className="mt-2 text-[10px] font-bold !text-[#176ac8] sm:mt-3 sm:text-[12px]">
            Use Calculator →
          </span>

        </Link>

      ))}

    </div>
  );
}

/* =========================================================
   RELATED MARKET RESEARCH
========================================================= */

const relatedResearch = [
  {
    title: "US Dollar Forecast 2027",
    description: "The outlook for the US dollar against global currencies.",
    href: LINKS.dollarForecast,
    color: "#176ac8",
  },
  {
    title: "US Interest Rate Forecast 2027",
    description: "Federal Reserve monetary policy expectations.",
    href: LINKS.interestRateForecast,
    color: "#09836f",
  },
  {
    title: "Gold Price Forecast 2027",
    description: "Global bank forecasts and precious metal scenarios.",
    href: LINKS.goldForecast,
    color: "#b58a3d",
  },
  {
    title: "Oil Price Forecast 2027",
    description: "Global energy market projections and economic drivers.",
    href: LINKS.oilForecast,
    color: "#475569",
  },
];

function RelatedResearch() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

      {relatedResearch.map((item) => (

        <Link
          key={item.href}
          href={item.href}
          className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
        >

          <span
            className="h-9 w-1.5 shrink-0 rounded-full sm:h-12"
            style={{ backgroundColor: item.color }}
          />

          <div className="min-w-0 flex-1">

            <div className="text-[12px] font-black !text-[#102747] sm:text-[14px]">
              {item.title}
            </div>

            <div className="mt-1 hidden text-[11px] leading-6 !text-slate-500 sm:block">
              {item.description}
            </div>

          </div>

          <span className="shrink-0 font-black !text-[#176ac8]">
            →
          </span>

        </Link>

      ))}

    </div>
  );
}

/* =========================================================
   EDITORIAL OUTLOOK
========================================================= */

function EditorialOutlook() {
  return (
    <Panel
      title="Broker Alarab Research Outlook for 2027"
      caption="Independent research interpretation of published forecasts, not an investment recommendation or guaranteed price prediction."
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">

        <MetricCard
          label="Average Bank Target"
          value={formatRate(averageForecast)}
          color="#176ac8"
        />

        <MetricCard
          label="Median Bank Target"
          value={formatRate(medianForecast)}
          color="#102747"
        />

        <MetricCard
          label="Base Scenario"
          value="1.10–1.16"
          color="#09836f"
        />

        <MetricCard
          label="Change to Average Target"
          value={formatChange(calculateChange(averageForecast))}
          color="#09836f"
        />

      </div>

      <div className="mt-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-5">

        <h4 className="!m-0 text-[14px] font-black text-[#102747]">
          Key Variables to Monitor During 2027
        </h4>

        <ul className="!mb-0 !mt-3 space-y-2">

          {[
            "The timing of any changes in the Federal Reserve tightening cycle.",
            "European economic resilience and energy import costs.",
            "Changes in US and eurozone government bond yield differentials.",
            "International investment flows into US and European assets.",
            "Revisions to global bank growth, inflation and exchange rate forecasts.",
          ].map((item) => (

            <li
              key={item}
              className="text-[12px] leading-7 text-slate-600 sm:text-[13px]"
            >
              {item}
            </li>

          ))}

        </ul>

      </div>

    </Panel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question: "What is the EUR/USD forecast for 2027?",
    answer:
      "The five selected global banks forecast EUR/USD between 1.07 and 1.16 by the end of 2027, with an arithmetic average of 1.1240. Actual exchange rates may differ substantially from these estimates.",
  },
  {
    question: "Will the euro rise against the dollar in 2027?",
    answer:
      "Four of the five selected year-end bank forecasts imply a higher EUR/USD rate than the December 18, 2026 reference rate. A recovery remains dependent on inflation, interest rate differentials, relative economic growth and global risk sentiment.",
  },
  {
    question: "What are global investment banks predicting for EUR/USD?",
    answer:
      "ING forecasts 1.16, MUFG targets 1.15, Deutsche Bank and TD Economics project 1.12, and Barclays forecasts 1.07 by the end of 2027, according to published research and Reuters reporting.",
  },
  {
    question: "Could EUR/USD reach 1.20 in 2027?",
    answer:
      "A move to 1.20 is possible under a sufficiently strong bullish scenario, particularly because the ECB reference rate approached this level in January 2026. However, 1.20 exceeds all five fixed year-end bank targets included in this report.",
  },
  {
    question: "Could the euro fall to parity with the US dollar?",
    answer:
      "Parity at EUR/USD 1.00 remains a possible downside scenario, but it is not the central year-end forecast of any of the five selected banks. Severe European economic weakness or persistent dollar strength could increase downside risks.",
  },
  {
    question: "What is the euro to pound outlook for 2027?",
    answer:
      "EUR/GBP depends on both eurozone and UK monetary policy. If EUR/USD reaches 1.16 while GBP/USD remains unchanged from its December 18 implied reference rate, EUR/GBP would be approximately 0.9065. This is a conditional calculation rather than a dedicated EUR/GBP forecast.",
  },
  {
    question: "How could EUR/USD affect the Malaysian ringgit and Indonesian rupiah?",
    answer:
      "A stronger euro against the US dollar may increase its value against MYR or IDR if these currencies remain stable against USD. However, local monetary policy, capital flows and changes in USD/MYR or USD/IDR can significantly alter the result.",
  },
  {
    question: "How do Fed and ECB interest rates affect EUR/USD?",
    answer:
      "A wider US interest rate advantage can support the dollar, while narrowing yield differentials may support the euro. The result also depends on whether policy decisions differ from expectations already reflected in market prices.",
  },
  {
    question: "When is EUR/USD trading most active?",
    answer:
      "EUR/USD frequently experiences its highest trading activity during the London session and the London-New York overlap. Major economic announcements can also produce substantial short-term price volatility.",
  },
  {
    question: "Can global bank exchange rate forecasts be wrong?",
    answer:
      "Yes. Bank forecasts depend on assumptions that may change as economic data, central bank policy and geopolitical conditions evolve. Published exchange rate targets may be revised and should not be treated as guaranteed outcomes.",
  },
];

/* =========================================================
   RESEARCH SOURCES
========================================================= */

function ResearchSources() {
  return (
    <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">

      {displayedSources.map((source, index) => (

        <div
          key={source.url}
          className="flex items-center gap-3 border-b border-[#e3eaf1] p-3 last:border-b-0 sm:p-4"
        >

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf3fa] text-[10px] font-black text-[#176ac8] sm:h-8 sm:w-8 sm:text-[12px]">
            {index + 1}
          </span>

          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 break-words text-left text-[11px] font-bold leading-6 !text-[#176ac8] hover:underline sm:text-[13px]"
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

export default async function EurUsdForecast2027Page() {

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

      articleType="Currency Market Research"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }

      heroImageCaption="EUR/USD forecast 2027, global bank currency predictions and the outlook for the euro against the US dollar — Broker Alarab"

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={

        <>

          <Paragraph>

            Will the euro strengthen against the US dollar in 2027?
            Following a challenging year for the European currency,
            foreign exchange markets are entering the new year with
            diverging expectations for monetary policy, inflation
            and relative economic growth.

          </Paragraph>

          <Paragraph>

            EUR/USD approached 1.20 in January 2026 before declining
            towards 1.07 in December. This substantial reversal has
            raised questions about the sustainability of US dollar
            strength and the potential for a euro recovery.

          </Paragraph>

          <Paragraph>

            Our

            {" "}

            <Strong>
              EUR/USD forecast for 2027
            </Strong>

            {" "}

            examines the latest published global bank predictions,
            quarterly exchange rate targets, Federal Reserve and
            European Central Bank policy, technical reference
            levels and potential currency market scenarios.

          </Paragraph>

        </>

      }

    >

      {/* ===================================================
          01. FORECAST SUMMARY
      ==================================================== */}

      <ArticleSection
        id="forecast-summary"
        eyebrow="Research Summary"
        title="EUR/USD Forecast 2027: Key Predictions"
      >

        <Paragraph>

          Recent December 2026 forecasts indicate that several
          international banks expect the euro to recover
          against the US dollar during 2027, although the strength
          and timing of that recovery remain uncertain.

        </Paragraph>

        <ForecastSummary />

        <Paragraph>

          Published year-end targets from five selected global
          banks range from 1.0700 to 1.1600, with an arithmetic
          average of

          {" "}

          <Strong>{formatRate(averageForecast)}</Strong>.

          Relative to the ECB reference exchange rate on
          December 18, 2026, this average implies a potential
          appreciation of

          {" "}

          <Strong>
            {formatChange(calculateChange(averageForecast))}
          </Strong>.

          However, the average is not a probability-weighted
          market forecast or a guaranteed exchange rate target.

        </Paragraph>

        <Note title="Understanding Currency Forecasts">

          Bank exchange rate forecasts represent conditional
          estimates based on economic assumptions.
          They are not guaranteed outcomes or instructions
          to buy or sell currencies.

        </Note>

      </ArticleSection>

      {/* ===================================================
          02. HISTORICAL PERFORMANCE
      ==================================================== */}

      <ArticleSection
        id="eur-usd-performance-2026"
        eyebrow="Historical Market Performance"
        title="What Happened to EUR/USD in 2026?"
      >

        <Paragraph>

          EUR/USD experienced significant changes during 2026.
          After recording an ECB reference rate of 1.1974
          on January 28, the exchange rate declined to 1.0704
          on December 18, reflecting renewed US dollar strength
          and challenges facing the European economy.

        </Paragraph>

        <HistoricalPerformance />

        <SubHeading>
          Why Did the Euro Weaken Against the Dollar?
        </SubHeading>

        <ArticleList
          items={[
            "Expectations of further US monetary policy tightening.",
            "The relative attractiveness of US financial asset yields.",
            "Persistent European energy and inflation pressures.",
            "Economic and political uncertainties in the eurozone.",
            "International capital flows supporting US assets.",
          ]}
        />

        <Paragraph>

          These developments contributed to stronger demand
          for the US dollar during parts of 2026.
          For a wider assessment of the currency's outlook,
          see our separate

          {" "}

          <InternalLink href={LINKS.dollarForecast}>
            US dollar forecast for 2027
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          03. GLOBAL BANK PREDICTIONS
      ==================================================== */}

      <ArticleSection
        id="bank-forecasts"
        eyebrow="Institutional Currency Research"
        title="EUR/USD Forecast 2027: Global Bank Predictions"
      >

        <Paragraph>

          International banks have published different
          expectations for the euro-dollar exchange rate in 2027.
          Some anticipate a gradual reversal of US dollar
          strength, while others expect a more modest recovery
          or continued dollar resilience.

        </Paragraph>

        <BankForecastTable />

        <BankForecastChart />

        <SubHeading>
          Why Do Global Bank Forecasts Differ?
        </SubHeading>

        <BankAnalysisCards />

        <Paragraph>

          The difference between ING's 1.16 forecast and
          Barclays' 1.07 target illustrates how sensitive
          EUR/USD estimates are to assumptions about interest
          rates, inflation, growth and international capital flows.

          A higher target should not automatically be interpreted
          as a more likely outcome.

        </Paragraph>

        <Note title="BNP Paribas: A Separate 12-Month Forecast">

          BNP Paribas projects EUR/USD at 1.17 over a rolling
          twelve-month horizon from its December 2026 report.
          We present this estimate separately to maintain
          consistency in our fixed end-2027 comparison.

        </Note>

      </ArticleSection>

      {/* ===================================================
          04. QUARTERLY FORECASTS
      ==================================================== */}

      <ArticleSection
        id="quarterly-forecasts"
        eyebrow="Quarterly Currency Outlook"
        title="EUR/USD Quarterly Forecasts for 2027"
      >

        <Paragraph>

          Published quarterly forecasts suggest that the euro's
          potential recovery may develop gradually rather than
          immediately at the beginning of the year.

          Several banks anticipate continued near-term
          challenges before stronger exchange rate levels
          emerge later in 2027.

        </Paragraph>

        <QuarterlyForecastTable />

        <QuarterlyForecastChart />

        <SubHeading>
          EUR/USD Outlook for the First Half of 2027
        </SubHeading>

        <Paragraph>

          First-quarter targets among the three institutions
          range from 1.08 to 1.09. The near-term currency
          outlook remains sensitive to US inflation, Federal
          Reserve policy and the persistence of relatively
          attractive US yields.

          Changes in expectations for the end of the US
          tightening cycle could materially affect the pair.

        </Paragraph>

        <SubHeading>
          EUR/USD Outlook for the Second Half of 2027
        </SubHeading>

        <Paragraph>

          The published projections point to a more pronounced
          euro recovery later in the year, with ING targeting
          1.16, MUFG forecasting 1.15 and TD Economics
          projecting 1.12 by the end of 2027.

          These targets describe anticipated quarterly endpoints,
          not a continuous or guaranteed upward price path.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          05. FED VS ECB
      ==================================================== */}

      <ArticleSection
        id="fed-vs-ecb"
        eyebrow="Central Bank Policy"
        title="Federal Reserve vs ECB: EUR/USD Interest Rate Outlook"
      >

        <Paragraph>

          Relative monetary policy remains a central component
          of the EUR/USD outlook for 2027.

          Changes in expected US and eurozone interest rates
          influence government bond yields, borrowing conditions,
          investment flows and the relative attractiveness
          of the two currencies.

        </Paragraph>

        <CentralBankComparison />

        <SubHeading>
          Federal Reserve Outlook for 2027
        </SubHeading>

        <Paragraph>

          On December 9, 2026, the Federal Reserve increased
          its federal funds target range to 4.00%–4.25%.

          The December economic projections showed a median
          projected appropriate federal funds rate of 4.6%
          at the end of 2027, compared with 4.1% in the
          September projections.

          These figures represent projected policy levels
          rather than confirmed future rate decisions.

          {" "}

          <SourceLink href={RESEARCH.fedProjections.url}>
            Federal Reserve Economic Projections
          </SourceLink>.

        </Paragraph>

        <SubHeading>
          European Central Bank Outlook for 2027
        </SubHeading>

        <Paragraph>

          On December 17, 2026, the ECB announced a
          25-basis-point increase in its deposit facility
          rate to 2.75%, effective December 23.

          The latest Eurosystem staff projections also
          anticipate average headline inflation of 3.1%
          in 2027, reflecting persistent inflation pressures
          associated with energy costs.

          Future ECB decisions will continue to depend on
          incoming economic data.

        </Paragraph>

        <Paragraph>

          A narrowing US yield advantage could support
          EUR/USD, particularly if the Federal Reserve
          becomes less restrictive relative to the ECB.

          Nevertheless, currency markets frequently react
          to differences between actual decisions and
          expectations already incorporated into prices.

          See our detailed

          {" "}

          <InternalLink href={LINKS.interestRateForecast}>
            US interest rate forecast for 2027
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. KEY ECONOMIC DRIVERS
      ==================================================== */}

      <ArticleSection
        id="economic-factors"
        eyebrow="Macroeconomic Drivers"
        title="What Will Drive EUR/USD in 2027?"
      >

        <Paragraph>

          Interest rate differentials are only one part
          of the euro-dollar outlook.

          Relative economic performance, energy markets,
          inflation, geopolitical developments and investment
          flows can all change the balance of demand
          between the two currencies.

        </Paragraph>

        <EconomicFactorsTable />

        <SubHeading>
          European Energy Prices and the Euro
        </SubHeading>

        <Paragraph>

          Higher imported energy costs can create challenges
          for European manufacturing, household purchasing
          power and economic growth.

          Conversely, easing energy costs could improve
          the eurozone's economic outlook. The exchange
          rate response would also depend on inflation
          and the resulting ECB policy expectations.

        </Paragraph>

        <Paragraph>

          Our

          {" "}

          <InternalLink href={LINKS.oilForecast}>
            oil price forecast for 2027
          </InternalLink>

          {" "}

          examines some of the global energy market
          developments that may influence this outlook.

        </Paragraph>

        <SubHeading>
          US Growth, Technology Investment and Capital Flows
        </SubHeading>

        <Paragraph>

          Strong demand for US financial assets can
          contribute to dollar strength, particularly
          when US growth and relative yields outperform
          competing economies.

          However, changes in technology investment,
          equity valuations or economic growth expectations
          could alter international capital flows
          and the relative demand for the dollar.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          07. TECHNICAL ANALYSIS
      ==================================================== */}

      <ArticleSection
        id="technical-analysis"
        eyebrow="Long-Term Price Analysis"
        title="EUR/USD Technical Analysis and Key Levels for 2027"
      >

        <Paragraph>

          Historical exchange rate levels provide a useful
          framework for examining potential areas of
          market interest during 2027.

          Following the decline from the January 2026 high,
          previous reference prices and psychological
          price levels may become important if market
          conditions change.

        </Paragraph>

        <TechnicalLevels />

        <Paragraph>

          The 1.07 area provides an initial historical
          reference near the end of 2026.

          Higher levels around 1.09, 1.12 and 1.15
          can help contextualize the potential scale
          of a recovery, while the 1.20 area represents
          a previous annual high zone and psychological
          milestone.

          Confirmation of technical support or resistance
          requires current price action and updated market data.

        </Paragraph>

        <Note title="Technical Levels Are Not Trading Signals">

          The levels shown here combine historical price
          observations, institutional forecast targets
          and psychological milestones.

          Their significance may change throughout 2027
          and should not be interpreted as confirmed
          entry or exit signals.

        </Note>

      </ArticleSection>

      {/* ===================================================
          08. PRICE SCENARIOS
      ==================================================== */}

      <ArticleSection
        id="eur-usd-scenarios"
        eyebrow="Currency Market Scenarios"
        title="EUR/USD Price Prediction 2027: Three Possible Scenarios"
      >

        <Paragraph>

          Rather than relying on one fixed exchange rate
          prediction, we examine three illustrative
          scenarios for EUR/USD based on alternative
          economic and monetary policy conditions.

        </Paragraph>

        <ScenarioCards />

        <Paragraph>

          The base scenario reflects a gradual recovery
          consistent with most selected bank targets.

          The bullish and bearish scenarios explore
          potentially stronger or weaker outcomes
          if economic conditions diverge from published
          expectations.

          These ranges are analytical illustrations prepared
          by Broker Alarab, not bank-issued forecast intervals
          or estimates of statistical probability.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          09. EUR/USD AT 1.20
      ==================================================== */}

      <ArticleSection
        id="euro-120"
        eyebrow="Upside Price Potential"
        title="Will EUR/USD Reach 1.20 in 2027?"
      >

        <Paragraph>

          The euro approached 1.20 during January 2026,
          when the ECB recorded a reference rate of 1.1974.

          A return to this area remains conceivable under
          a strong euro recovery scenario, particularly
          if the dollar's relative yield advantage narrows
          and European economic conditions improve.

        </Paragraph>

        <PriceMilestone
          target={1.20}
          title="EUR/USD Target"
          color="#09836f"
        >

          A move to 1.20 would represent an appreciation of

          {" "}

          <Strong>
            {formatChange(calculateChange(1.20))}
          </Strong>

          {" "}

          from our December 18 reference rate.

          This level exceeds all five fixed year-end
          bank targets included in the report.

        </PriceMilestone>

        <ArticleList
          items={[
            "A substantial reduction in US dollar strength.",
            "Improving eurozone growth relative to expectations.",
            "Lower European energy costs and geopolitical uncertainty.",
            "Stronger relative investment demand for European assets.",
          ]}
        />

      </ArticleSection>

      {/* ===================================================
          10. EUR/USD PARITY
      ==================================================== */}

      <ArticleSection
        id="euro-dollar-parity"
        eyebrow="Downside Risks"
        title="Could the Euro Return to Dollar Parity in 2027?"
      >

        <Paragraph>

          EUR/USD parity occurs when one euro is worth
          exactly one US dollar.

          Although parity is not the central forecast
          of the five selected institutions, it remains
          economically possible under sufficiently
          adverse conditions for the euro.

        </Paragraph>

        <PriceMilestone
          target={1.00}
          title="EUR/USD Parity"
          color="#b33f46"
        >

          A decline to parity would represent a change of

          {" "}

          <Strong>
            {formatChange(calculateChange(1.00))}
          </Strong>

          {" "}

          relative to the December 18, 2026 reference rate.

          This is a hypothetical downside scenario,
          not a published central year-end target
          from any of the five selected banks.

        </PriceMilestone>

        <Paragraph>

          Severe eurozone economic weakness, renewed
          energy disruptions, widening US yield advantages
          or deteriorating European investor confidence
          could increase the risk of renewed euro depreciation.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          11. INTERNATIONAL CURRENCY OUTLOOK
      ==================================================== */}

      <ArticleSection
        id="international-currency-forecasts"
        eyebrow="International Currency Markets"
        title="Euro Outlook Against Global Currencies in 2027"
      >

        <Paragraph>

          Changes in EUR/USD can affect the value of
          the euro against other international currencies,
          including the British pound, Australian dollar,
          Indonesian rupiah, Malaysian ringgit and Thai baht.

          However, each cross-currency exchange rate
          has its own drivers and cannot be forecast
          using EUR/USD alone.

        </Paragraph>

        <InternationalCurrencyTable />

        <SubHeading>
          EUR/GBP and EUR/AUD Outlook
        </SubHeading>

        <Paragraph>

          EUR/GBP will depend on the relative monetary
          policy outlook for the ECB and the Bank of England,
          as well as European and British economic performance.

          EUR/AUD will also be influenced by Reserve Bank
          of Australia policy, commodity market conditions
          and developments in Asian economic demand.

        </Paragraph>

        <SubHeading>
          Euro Outlook in Southeast Asia
        </SubHeading>

        <Paragraph>

          For businesses and market participants in Indonesia,
          Malaysia, Thailand, Vietnam, the Philippines
          and Singapore, euro exchange rates may be
          influenced by local interest rates, regional
          economic growth, dollar funding conditions
          and international capital flows.

          A stronger EUR/USD rate does not automatically
          imply a stronger euro against every Asian currency.

        </Paragraph>

        <SubHeading>
          Euro Outlook in African Currency Markets
        </SubHeading>

        <Paragraph>

          Exchange rates involving the South African rand,
          Kenyan shilling, Nigerian naira and Ghanaian cedi
          are affected by country-specific factors,
          including monetary policy, inflation, external
          financing conditions and access to foreign currency.

          Local currency movements may amplify or offset
          the impact of the euro's movement against USD.

        </Paragraph>

        <SubHeading>
          How Are the Cross-Currency Scenarios Calculated?
        </SubHeading>

        <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#102747] p-4 text-center sm:p-6">

          <div className="text-[17px] font-black leading-8 !text-white sm:text-[28px]">
            EUR/Local = EUR/USD × USD/Local
          </div>

          <div className="mt-2 text-[11px] text-slate-300 sm:text-[12px]">
            Conditional cross-rate calculation assuming an unchanged USD/local currency rate.
          </div>

        </div>

        <Paragraph>

          The scenario calculations hold the non-euro
          exchange rate against the US dollar constant.
          They therefore illustrate only the hypothetical
          impact of a change in EUR/USD.

          They are not independent forecasts of
          EUR/GBP, EUR/AUD or emerging-market currency pairs.

        </Paragraph>

        <SubHeading>
          Forex Broker Guides by Country
        </SubHeading>

        <InternationalMarketsGrid />

        <Paragraph>

          Forex and CFD trading conditions differ across these
          jurisdictions.

          Broker licensing, investor protection,
          permitted products and available funding methods
          should be assessed according to the specific
          market and contracting legal entity.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          12. EUR/USD FOREX BROKERS
      ==================================================== */}

      <ArticleSection
        id="eur-usd-brokers"
        eyebrow="Forex Trading"
        title="Forex Brokers Offering EUR/USD Trading"
      >

        <Paragraph>

          EUR/USD is one of the principal currency pairs
          in the international foreign exchange market.

          Depending on the jurisdiction and provider,
          exposure to its price movements may be available
          through different financial products,
          including leveraged forex and CFD accounts.

        </Paragraph>

        <ForexBrokerShowcase brokers={brokers} />

        <SubHeading>
          How Much Does EUR/USD Trading Cost?
        </SubHeading>

        <ArticleList
          items={[
            "The actual bid-ask spread under prevailing market conditions.",
            "Commissions charged by raw spread account providers.",
            "Overnight financing or swap charges.",
            "Margin requirements and available leverage.",
            "Slippage and execution costs during volatile market conditions.",
          ]}
        />

        <Paragraph>

          Pricing arrangements can differ substantially
          between standard spread-based accounts
          and commission-based raw spread accounts.

          Our guide to

          {" "}

          <InternalLink href={LINKS.standardRaw}>
            Standard vs Raw Spread trading accounts
          </InternalLink>

          {" "}

          explains these differences.

          Long-term positions may also incur

          {" "}

          <InternalLink href={LINKS.swap}>
            forex swap fees
          </InternalLink>

          {" "}

          depending on account and contractual conditions.

        </Paragraph>

        <TradingComparisonCTA />

        <Note title="International Broker Availability">

          Broker authorization and product availability
          vary by country. The featured companies may not
          accept clients in every jurisdiction.

          In particular, readers in the United States
          should not assume that international retail
          CFD offerings or offshore forex accounts
          are available to US residents.

          Regulatory authorization should be verified
          before using any financial service.

        </Note>

        <SubHeading>
          When Is EUR/USD Most Active?
        </SubHeading>

        <Paragraph>

          EUR/USD frequently experiences heightened
          trading activity during the

          {" "}

          <InternalLink href={LINKS.londonSession}>
            London forex session
          </InternalLink>

          {" "}

          and its overlap with the

          {" "}

          <InternalLink href={LINKS.newYorkSession}>
            New York forex session
          </InternalLink>.

          Volatility can also rise significantly around
          central bank announcements, inflation releases
          and US employment reports.

          International traders can use our

          {" "}

          <InternalLink href={LINKS.marketHours}>
            global market hours tool
          </InternalLink>

          {" "}

          to view trading sessions in their local time.

        </Paragraph>

        <SubHeading>
          Forex Calculators and Risk Management Tools
        </SubHeading>

        <TradingToolsGrid />

        <Paragraph>

          A long-term currency forecast should not be
          confused with the financial risk of an individual
          leveraged position.

          Our guides to

          {" "}

          <InternalLink href={LINKS.leverage}>
            high leverage trading risks
          </InternalLink>

          {" "}

          and

          {" "}

          <InternalLink href={LINKS.verifyLicense}>
            forex broker licence verification
          </InternalLink>

          {" "}

          provide further information about trading risk
          and regulatory due diligence.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          13. EDITORIAL OUTLOOK
      ==================================================== */}

      <ArticleSection
        id="editorial-outlook"
        eyebrow="Broker Alarab Research"
        title="Our EUR/USD Outlook for 2027"
      >

        <Paragraph>

          The selected institutional forecasts suggest
          that a gradual euro recovery remains a plausible
          scenario for 2027, following the substantial
          decline recorded from the January 2026 high.

          Nevertheless, the divergence between bank targets
          highlights persistent uncertainty surrounding
          central bank policy and relative economic growth.

        </Paragraph>

        <EditorialOutlook />

        <Paragraph>

          The evolution of US and European yield differentials
          remains a particularly important variable for
          understanding the direction of EUR/USD.

          Eurozone growth, US capital flows, energy prices
          and changes in inflation expectations could also
          alter the currency pair's outlook during the year.

        </Paragraph>

        <Paragraph>

          Updated bank forecasts and economic releases
          will provide important context as 2027 progresses.

          Published year-end exchange rate targets may
          be revised considerably if the underlying
          economic assumptions change.

        </Paragraph>

        <SubHeading>
          Related Financial Market Forecasts for 2027
        </SubHeading>

        <RelatedResearch />

      </ArticleSection>

      {/* ===================================================
          14. FREQUENTLY ASKED QUESTIONS
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="EUR/USD Forecast 2027 FAQs"
      >

        <div className="!my-6 rounded-[15px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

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

      {/* ===================================================
          15. RESEARCH SOURCES AND METHODOLOGY
      ==================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="Research Transparency"
        title="Sources and Forecast Methodology"
      >

        <Paragraph>

          This report was prepared by the Broker Alarab
          Research Team using available institutional
          forecasts, central bank publications and reference
          exchange rate data through December 18, 2026.

        </Paragraph>

        <SubHeading>
          Research and Calculation Methodology
        </SubHeading>

        <ArticleList
          items={[
            "Fixed year-end forecasts are distinguished from rolling 12-month targets.",
            "Forecasts are attributed to their respective banks or identified secondary reporting sources.",
            "The average and median are calculated using five selected independent end-2027 targets.",
            "Potential price changes use the ECB reference exchange rate dated December 18, 2026.",
            "Quarterly targets represent projected end-of-period values.",
            "Editorial scenarios are presented separately from published institutional forecasts.",
            "International cross-rate illustrations assume unchanged USD/local currency exchange rates.",
            "Reference exchange rates are not live executable trading prices.",
          ]}
        />

        <ResearchSources />

        <div className="!mt-6 rounded-[14px] border border-amber-200 bg-amber-50/60 p-4 sm:p-5">

          <h3 className="!m-0 text-[14px] font-black text-[#102747]">
            Risk Disclaimer
          </h3>

          <p className="!mb-0 !mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px] sm:leading-8">

            This report is provided for research, educational
            and informational purposes only. It does not
            constitute personalized investment advice,
            a trading recommendation or an instruction
            to purchase or sell financial instruments.

            Currency forecasts are based on assumptions
            that may change substantially over time.

            Leveraged forex and CFD trading involves
            significant financial risk and may result
            in substantial losses. Product eligibility,
            regulation and client protection arrangements
            vary between jurisdictions.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}