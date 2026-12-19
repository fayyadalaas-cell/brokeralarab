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
   EUR/USD FORECAST 2027
========================================================= */

const SLUG = "eur-usd-forecast-2027";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE =
  "/articles/eur-usd-forecast-2027.webp";

const ARTICLE = {
  title:
    "توقعات اليورو مقابل الدولار 2027 – توقعات البنوك العالمية",

  seoTitle:
    "توقعات اليورو مقابل الدولار 2027",

  shortTitle:
    "توقعات اليورو مقابل الدولار 2027",

  description:
    "اكتشف توقعات اليورو مقابل الدولار 2027 وفق أحدث تقديرات البنوك العالمية، وتحليل أسعار الفائدة والدعم والمقاومة وتوقعات EUR/USD لكل ربع من العام.",

  subcategory: CATEGORY,

  author: "فريق أبحاث بروكر العرب",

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
    title: "European Central Bank – EUR/USD Reference Exchange Rates",
    url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html",
  },

  ecbPolicy: {
    title: "European Central Bank – Monetary Policy Decisions, December 17, 2026",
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

  sama: {
    title: "Saudi Central Bank – Official Exchange Rates",
    url: "https://www.sama.gov.sa/en-us/currency/finexc/pages/currency.aspx",
  },

  cbuae: {
    title: "Central Bank of the UAE – Exchange Rates",
    url: "https://centralbank.ae/en/forex-eibor/exchange-rates/",
  },

  qcb: {
    title: "Qatar Central Bank – Monetary Policy and Exchange Rate",
    url: "https://www.qcb.gov.qa/en/Pages/MonetaryPolicyTools.aspx",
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
  language: "ar",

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
    "توقعات اليورو مقابل الدولار الأمريكي EUR/USD لعام 2027 وتحليل تقديرات البنوك العالمية والسياسة النقدية",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "اليورو",
    "الدولار الأمريكي",
    "EUR/USD",
    "توقعات العملات 2027",
    "الفيدرالي الأمريكي",
    "البنك المركزي الأوروبي",
    "الفوركس",
  ],

  keywords: [
    "توقعات اليورو مقابل الدولار 2027",
    "توقعات اليورو 2027",
    "توقعات اليورو دولار",
    "تحليل اليورو دولار 2027",
    "مستقبل اليورو مقابل الدولار",
    "توقعات البنوك العالمية لليورو",
    "هل سيرتفع اليورو في 2027",
    "هل سينخفض اليورو مقابل الدولار",
    "توقعات سعر اليورو مقابل الريال السعودي",
    "توقعات سعر اليورو في الإمارات",
    "توقعات سعر اليورو في قطر",
    "هل يصل اليورو إلى 1.20 دولار",
    "تعادل اليورو والدولار",
    "EUR/USD Forecast 2027",
    "EURUSD Prediction 2027",
    "Euro Dollar Forecast 2027",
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
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Organization",
      name: "European Central Bank",
      url: "https://www.ecb.europa.eu/",
    },
    {
      "@type": "Organization",
      name: "Federal Reserve",
      url: "https://www.federalreserve.gov/",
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
    label: "ملخص توقعات اليورو مقابل الدولار 2027",
  },
  {
    id: "eur-usd-performance-2026",
    label: "أداء اليورو مقابل الدولار خلال 2026",
  },
  {
    id: "bank-forecasts",
    label: "توقعات البنوك العالمية لليورو",
  },
  {
    id: "quarterly-forecasts",
    label: "التوقعات لكل ربع من 2027",
  },
  {
    id: "fed-vs-ecb",
    label: "الفيدرالي الأمريكي مقابل المركزي الأوروبي",
  },
  {
    id: "economic-factors",
    label: "العوامل المؤثرة في اليورو والدولار",
  },
  {
    id: "technical-analysis",
    label: "التحليل الفني لليورو مقابل الدولار",
  },
  {
    id: "eur-usd-scenarios",
    label: "السيناريوهات المحتملة خلال 2027",
  },
  {
    id: "euro-120",
    label: "هل يصل اليورو إلى 1.20 دولار؟",
  },
  {
    id: "euro-dollar-parity",
    label: "هل يعود اليورو إلى التعادل مع الدولار؟",
  },
  {
    id: "arab-currency-forecasts",
    label: "توقعات اليورو مقابل العملات العربية",
  },
  {
    id: "eur-usd-brokers",
    label: "شركات تداول اليورو مقابل الدولار",
  },
  {
    id: "editorial-outlook",
    label: "رؤية فريق أبحاث بروكر العرب",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "sources",
    label: "المصادر ومنهجية إعداد التقرير",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  dollarForecast:
    "/articles/us-dollar-forecast-2027",

  interestRateForecast:
    "/articles/us-interest-rate-forecast-2027",

  goldForecast:
    "/articles/gold-price-forecast-2027",

  oilForecast:
    "/articles/oil-price-forecast-2027",

  strongestCurrencies:
    "/articles/strongest-currencies-in-the-world",

  londonSession:
    "/articles/london-forex-session",

  newYorkSession:
    "/articles/new-york-forex-session",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  leverage:
    "/articles/high-leverage-trading-risks",

  swap:
    "/articles/forex-swap-fees-calculation",

  interestRates:
    "/interest-rates",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  lowestSpreads:
    "/lowest-spread-brokers",

  brokers:
    "/brokers",

  licenses:
    "/licenses",

  profitCalculator:
    "/tools/profit-calculator",

  lotSizeCalculator:
    "/tools/lot-size-calculator",

  riskCalculator:
    "/tools/risk-calculator",

  marginCalculator:
    "/tools/margin-calculator",

  marketHours:
    "/tools/market-hours",

  saudiArabia:
    "/best-brokers/saudi-arabia",

  uae:
    "/best-brokers/uae",

  qatar:
    "/best-brokers/qatar",
};

/* =========================================================
   REFERENCE MARKET DATA

   ECB reference rates observed through December 18, 2026.
   These are fixed research values, not live trading prices.
========================================================= */

const REFERENCE_PRICE = 1.0704;

const YEAR_HIGH = 1.1974;

const REFERENCE_DATE = "18 ديسمبر 2026";

const HIGH_DATE = "28 يناير 2026";

/* =========================================================
   BANK FORECASTS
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
    country: "هولندا",
    flag: "nl",
    target: 1.16,
    date: "15 ديسمبر 2026",
    period: "نهاية 2027",
    source: RESEARCH.ing.url,
    sourceType: "تقرير البنك",
    color: "#176ac8",
    analysis:
      "يتوقع ING استمرار بعض الضغوط على اليورو خلال الأشهر الأولى، قبل ظهور مسار تعافٍ أوضح بدءاً من الربع الثاني، إذا تراجعت قوة الدولار وانتهت دورة التشديد النقدي الأمريكية.",
  },
  {
    name: "MUFG",
    country: "اليابان",
    flag: "jp",
    target: 1.15,
    date: "1 ديسمبر 2026",
    period: "نهاية 2027",
    source: RESEARCH.mufg.url,
    sourceType: "تقرير البنك",
    color: "#09836f",
    analysis:
      "يتوقع البنك الياباني تعافياً تدريجياً لليورو خلال العام، مع تراجع مؤشر الدولار من مستويات نهاية 2026 وفق توقعاته الفصلية.",
  },
  {
    name: "Deutsche Bank",
    country: "ألمانيا",
    flag: "de",
    target: 1.12,
    date: "ديسمبر 2026",
    period: "نهاية 2027",
    source: RESEARCH.deutsche.url,
    sourceType: "تقرير البنك",
    color: "#64748b",
    analysis:
      "تشير توقعات التقرير السنوي لإدارة الاستثمار في البنك إلى انخفاض محدود للدولار مقابل اليورو، دون افتراض تراجع حاد أو مستمر للعملة الأمريكية.",
  },
  {
    name: "TD Economics",
    country: "كندا",
    flag: "ca",
    target: 1.12,
    date: "ديسمبر 2026",
    period: "نهاية 2027",
    source: RESEARCH.td.url,
    sourceType: "تقرير البنك",
    color: "#b58a3d",
    analysis:
      "ترجح التوقعات الاقتصادية الفصلية ارتفاعاً تدريجياً ومحدوداً لليورو، من 1.09 في الربع الأول إلى 1.12 في الربع الأخير.",
  },
  {
    name: "Barclays",
    country: "بريطانيا",
    flag: "gb",
    target: 1.07,
    date: "2 ديسمبر 2026",
    period: "نهاية 2027",
    source: RESEARCH.barclays.url,
    sourceType: "نقلاً عن رويترز",
    color: "#a94f50",
    analysis:
      "يمثل توقع Barclays النظرة الأكثر تحفظاً ضمن البنوك الأساسية في التقرير. ونقلت رويترز عنه هدفاً عند 1.07 بنهاية العام، ما يشير إلى احتمال استمرار قوة الدولار نسبياً.",
  },
];

const bnpForecast = {
  name: "BNP Paribas",
  country: "فرنسا",
  flag: "fr",
  shortTerm: 1.07,
  longTerm: 1.17,
  date: "ديسمبر 2026",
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
  1.11,
  1.12,
  1.13,
  1.15,
];

/* =========================================================
   HISTORICAL REFERENCE POINTS
========================================================= */

const historicalPrices = [
  {
    label: "28 يناير",
    price: 1.1974,
  },
  {
    label: "1 سبتمبر",
    price: 1.1590,
  },
  {
    label: "1 أكتوبر",
    price: 1.1298,
  },
  {
    label: "2 نوفمبر",
    price: 1.1216,
  },
  {
    label: "18 ديسمبر",
    price: 1.0704,
  },
];

/* =========================================================
   ARAB CURRENCY DATA
========================================================= */

const localMarkets = [
  {
    country: "السعودية",
    flag: "sa",
    currency: "ريال سعودي",
    code: "SAR",
    rate: 3.75,
    href: LINKS.saudiArabia,
    source: RESEARCH.sama.url,
  },
  {
    country: "الإمارات",
    flag: "ae",
    currency: "درهم إماراتي",
    code: "AED",
    rate: 3.6725,
    href: LINKS.uae,
    source: RESEARCH.cbuae.url,
  },
  {
    country: "قطر",
    flag: "qa",
    currency: "ريال قطري",
    code: "QAR",
    rate: 3.64,
    href: LINKS.qatar,
    source: RESEARCH.qcb.url,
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
  return (
    ((target - reference) / reference) * 100
  );
}

function formatChange(value: number) {
  return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
}

function calculateLocalRate(
  eurUsd: number,
  localUsdRate: number
) {
  return eurUsd * localUsdRate;
}

/* =========================================================
   INTERNAL AND EXTERNAL LINKS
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
  children = "المصدر",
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
      <span
        aria-hidden="true"
        className="mr-1 text-[10px]"
      >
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
      alt={`علم ${country}`}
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
            dir="rtl"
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
          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-2.5 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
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
        dir="ltr"
        style={{ color }}
        className="mt-2 text-[22px] font-black leading-none tabular-nums sm:text-[31px] lg:text-[36px]"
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
            نظرة سريعة على اليورو دولار
          </h3>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            توقعات البنوك العالمية لعام 2027
          </div>

        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Flag code="eu" country="الاتحاد الأوروبي" />
          <Flag code="us" country="الولايات المتحدة" />
        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 p-3 sm:gap-3 sm:p-5 lg:grid-cols-4">

        <MetricCard
          label="السعر المرجعي"
          value={formatRate(REFERENCE_PRICE)}
          description={REFERENCE_DATE}
          color="#176ac8"
        />

        <MetricCard
          label="متوسط أهداف البنوك"
          value={formatRate(averageForecast)}
          description="خمسة أهداف لنهاية 2027"
          color="#09836f"
        />

        <MetricCard
          label="أعلى هدف في العينة"
          value={formatRate(highestTarget)}
          description="ING"
          color="#09836f"
        />

        <MetricCard
          label="أدنى هدف في العينة"
          value={formatRate(lowestTarget)}
          description="Barclays"
          color="#a94f50"
        />

      </div>

      <div className="border-t border-white/10 px-4 py-3 text-[10px] leading-6 text-slate-300 sm:px-6 sm:text-[12px]">
        متوسط الأهداف يمثل عينة محددة من خمسة بنوك،
        وليس سعراً مستهدفاً متفقاً عليه أو ضماناً للأداء المستقبلي.
      </div>

    </div>
  );
}

/* =========================================================
   2026 HISTORICAL PERFORMANCE
========================================================= */

function HistoricalPerformance() {
  const decline =
    calculateChange(
      REFERENCE_PRICE,
      YEAR_HIGH
    );

  return (
    <>

      <div className="!my-6 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">

        <MetricCard
          label="أعلى سعر مرجعي"
          value={formatRate(YEAR_HIGH)}
          description={HIGH_DATE}
          color="#09836f"
        />

        <MetricCard
          label="السعر المرجعي الأخير"
          value={formatRate(REFERENCE_PRICE)}
          description={REFERENCE_DATE}
          color="#176ac8"
        />

        <div className="col-span-2 sm:col-span-1">

          <MetricCard
            label="التغير من قمة 2026"
            value={formatChange(decline)}
            description="حتى 18 ديسمبر"
            color="#b33f46"
          />

        </div>

      </div>

      <Panel
        title="محطات رئيسية لسعر اليورو مقابل الدولار خلال 2026"
        caption={
          <>
            نقاط مرجعية مختارة وليست سلسلة أسعار يومية كاملة.{" "}
            <SourceLink href={RESEARCH.ecbRates.url}>
              البنك المركزي الأوروبي
            </SourceLink>
          </>
        }
      >

        <div className="space-y-3">

          {historicalPrices.map((item, index) => {

            const width =
              (item.price / 1.22) * 100;

            return (
              <div key={item.label}>

                                <div className="mb-1.5 flex items-center justify-between gap-3">

                  <span className="text-[11px] font-bold text-slate-600 sm:text-[13px]">
                    {item.label}
                  </span>

                  <span dir="ltr" className="text-[13px] font-black tabular-nums text-[#102747] sm:text-[16px]">
                    {formatRate(item.price)}
                  </span>

                </div>

                <div className="h-3 overflow-hidden rounded-full bg-[#e4ebf3] sm:h-4">

                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${width}%`,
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
            );
          })}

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
        "البنك",
        "نهاية 2027",
        "التغير المحتمل",
        "المصدر",
      ]}
      rows={bankForecasts.map((bank) => {

        const change = calculateChange(bank.target);

        return [
          <div key="bank" className="flex items-center gap-2 text-right">

            <Flag code={bank.flag} country={bank.country} />

            <div className="min-w-0">

              <div dir="ltr" className="text-right font-black text-[#102747]">
                {bank.name}
              </div>

              <div className="hidden text-[10px] font-normal text-slate-500 sm:block">
                {bank.date}
              </div>

            </div>

          </div>,

          <span key="target" dir="ltr" className="whitespace-nowrap text-[15px] font-black text-[#176ac8] sm:text-[19px]">
            {formatRate(bank.target)}
          </span>,

          <span
            key="change"
            dir="ltr"
            className={`whitespace-nowrap font-black ${
              change >= 0 ? "text-emerald-700" : "text-red-600"
            }`}
          >
            {formatChange(change)}
          </span>,

          <SourceLink key="source" href={bank.source}>
            {bank.sourceType}
          </SourceLink>,
        ];
      })}
      caption={`نسب التغير محسوبة مقارنة بالسعر المرجعي ${formatRate(REFERENCE_PRICE)} بتاريخ ${REFERENCE_DATE}. جميع الأهداف الواردة في الجدول تخص نهاية 2027.`}
    />
  );
}

function BankForecastChart() {
  return (
    <Panel
      title="مقارنة توقعات البنوك العالمية لنهاية 2027"
      caption="المقارنة بين الأهداف السعرية المنشورة، وليست بين احتمالات تحقق كل هدف. يبدأ المحور من 1.00 لتوضيح الاختلافات بين التوقعات."
    >

      <div className="space-y-3 sm:space-y-5">

        {bankForecasts.map((bank) => (

          <div
            key={bank.name}
            className="grid grid-cols-[100px_minmax(0,1fr)_56px] items-center gap-2 sm:grid-cols-[175px_minmax(0,1fr)_85px] sm:gap-4"
          >

            <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">

              <Flag code={bank.flag} country={bank.country} />

              <span dir="ltr" className="text-[10px] font-black leading-4 text-[#102747] sm:text-[13px]">
                {bank.name}
              </span>

            </div>

            <div dir="ltr" className="relative h-6 overflow-hidden rounded-md bg-[#e8eef5] sm:h-8">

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

            <span dir="ltr" className="text-center text-[13px] font-black tabular-nums text-[#102747] sm:text-[17px]">
              {formatRate(bank.target)}
            </span>

          </div>

        ))}

      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 border-t border-slate-200 pt-3 text-[10px] text-slate-500 sm:text-[12px]">

        <span className="flex items-center gap-2">
          <span className="w-5 border-t-2 border-dashed border-[#102747]" />
          السعر المرجعي
          <b dir="ltr">{formatRate(REFERENCE_PRICE)}</b>
        </span>

      </div>

    </Panel>
  );
}

function BankAnalysisCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">

      {bankForecasts.map((bank, index) => (

        <div
          key={bank.name}
          className={`flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-3 sm:p-4 ${
            index >= 3 ? "lg:col-span-1" : ""
          }`}
          style={{ borderTop: `3px solid ${bank.color}` }}
        >

          <div className="flex items-center justify-between gap-2">

            <div className="flex min-w-0 items-center gap-2">

              <Flag code={bank.flag} country={bank.country} />

              <span dir="ltr" className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                {bank.name}
              </span>

            </div>

            <span dir="ltr" style={{ color: bank.color }} className="shrink-0 text-[19px] font-black sm:text-[24px]">
              {formatRate(bank.target, 2)}
            </span>

          </div>

          <p className="!my-2 flex-1 text-[12px] leading-6 text-slate-600 sm:!my-3 sm:text-[13px] sm:leading-7">
            {bank.analysis}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[10px] text-slate-500 sm:text-[11px]">

            <span>{bank.date}</span>

            <SourceLink href={bank.source}>
              التقرير
            </SourceLink>

          </div>

        </div>

      ))}

      <div className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] border-t-[3px] border-t-[#09836f] bg-white p-3 sm:p-4">

        <div className="flex items-center justify-between gap-2">

          <div className="flex min-w-0 items-center gap-2">

            <Flag code={bnpForecast.flag} country={bnpForecast.country} />

            <span dir="ltr" className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              {bnpForecast.name}
            </span>

          </div>

          <span dir="ltr" className="text-[19px] font-black text-[#09836f] sm:text-[24px]">
            {formatRate(bnpForecast.longTerm, 2)}
          </span>

        </div>

        <p className="!my-2 flex-1 text-[12px] leading-6 text-slate-600 sm:!my-3 sm:text-[13px] sm:leading-7">
          يتوقع البنك مستوى {formatRate(bnpForecast.shortTerm, 2)} خلال ثلاثة أشهر،
          ومستوى {formatRate(bnpForecast.longTerm, 2)} خلال اثني عشر شهراً.
          لا يدخل هذا الهدف في متوسط أهداف نهاية العام لاختلاف الفترة الزمنية.
        </p>

        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[10px] text-slate-500 sm:text-[11px]">
          <span>{bnpForecast.date}</span>

          <SourceLink href={bnpForecast.source}>
            التقرير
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
      headers={[
        "البنك",
        "Q1",
        "Q2",
        "Q3",
        "Q4",
      ]}
      rows={[
        ...quarterlyForecasts.map((bank) => [

          <div key="bank" className="flex items-center gap-2">

            <Flag code={bank.flag} country={bank.name} />

            <span dir="ltr" className="text-[10px] font-black sm:text-[13px]">
              {bank.name}
            </span>

          </div>,

          ...bank.values.map((value, index) => (
            <span
              key={index}
              dir="ltr"
              className={`font-black tabular-nums ${
                index === 3 ? "text-[#09836f]" : "text-[#102747]"
              }`}
            >
              {formatRate(value, 2)}
            </span>
          )),

        ]),

        [
          <span key="consensus">
            إجماع بلومبرغ
          </span>,

          ...quarterlyConsensus.map((value, index) => (
            <span
              key={index}
              dir="ltr"
              className="font-black text-[#176ac8]"
            >
              {formatRate(value, 2)}
            </span>
          )),
        ],
      ]}
      caption={
        <>
          توقعات نهاية كل ربع سنوي. بيانات إجماع بلومبرغ كما وردت في
          {" "}
          <SourceLink href={RESEARCH.mufg.url}>
            تقرير MUFG لشهر ديسمبر 2026
          </SourceLink>.
          ولا تدخل بيانات الإجماع في متوسط البنوك الخمسة.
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
      title="المسار الفصلي المتوقع لليورو خلال 2027"
      caption="الخطوط تمثل تقديرات البنوك لنهاية الأرباع السنوية، وليست أسعاراً فعلية أو توقعات يومية."
    >

      <div dir="ltr" className="rounded-xl border border-slate-200 bg-white p-1 sm:p-4">

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="مقارنة المسار الفصلي لتوقعات ING وMUFG وTD Economics لليورو مقابل الدولار خلال 2027"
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

            <span dir="ltr">{bank.name}</span>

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
      title="مقارنة السياسة النقدية الأمريكية والأوروبية"
      caption="وفق القرارات الصادرة في ديسمبر 2026. يبدأ تطبيق فائدة الإيداع الأوروبية الجديدة في 23 ديسمبر 2026."
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-4">

        <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

          <div className="flex items-center gap-2 border-b border-[#dce6ef] bg-[#eef4fb] p-3 sm:p-4">

            <Flag code="us" country="الولايات المتحدة" />

            <div className="font-black text-[#102747]">

              <div className="text-[11px] sm:text-[16px]">
                الفيدرالي الأمريكي
              </div>

              <div dir="ltr" className="text-right text-[9px] font-medium text-slate-500 sm:text-[11px]">
                Federal Reserve
              </div>

            </div>

          </div>

          <div className="p-3 text-center sm:p-5">

            <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
              نطاق الفائدة
            </div>

            <div dir="ltr" className="mt-2 whitespace-nowrap text-[20px] font-black text-[#176ac8] sm:text-[30px]">
              4.00–4.25%
            </div>

            <div className="mt-2 text-[10px] text-slate-500 sm:text-[12px]">
              رفع 25 نقطة أساس
            </div>

            <div className="mt-3 rounded-lg bg-[#f1f5f9] p-2 text-[10px] font-bold text-slate-600 sm:p-3 sm:text-[12px]">
              9 ديسمبر 2026
            </div>

            <div className="mt-3 text-[10px] sm:text-[12px]">
              <SourceLink href={RESEARCH.fedPolicy.url}>
                القرار الرسمي
              </SourceLink>
            </div>

          </div>

        </div>

        <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

          <div className="flex items-center gap-2 border-b border-[#dce6ef] bg-[#eaf8f3] p-3 sm:p-4">

            <Flag code="eu" country="الاتحاد الأوروبي" />

            <div className="font-black text-[#102747]">

              <div className="text-[11px] sm:text-[16px]">
                المركزي الأوروبي
              </div>

              <div dir="ltr" className="text-right text-[9px] font-medium text-slate-500 sm:text-[11px]">
                ECB
              </div>

            </div>

          </div>

          <div className="p-3 text-center sm:p-5">

            <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
              فائدة الإيداع الجديدة
            </div>

            <div dir="ltr" className="mt-2 text-[24px] font-black text-[#09836f] sm:text-[36px]">
              2.75%
            </div>

            <div className="mt-2 text-[10px] text-slate-500 sm:text-[12px]">
              رفع 25 نقطة أساس
            </div>

            <div className="mt-3 rounded-lg bg-[#f1f5f9] p-2 text-[10px] font-bold text-slate-600 sm:p-3 sm:text-[12px]">
              17 ديسمبر 2026
            </div>

            <div className="mt-3 text-[10px] sm:text-[12px]">
              <SourceLink href={RESEARCH.ecbPolicy.url}>
                القرار الرسمي
              </SourceLink>
            </div>

          </div>

        </div>

      </div>

      <div className="mt-3 rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5">

        <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
          فرق الفائدة بعد دخول القرار الأوروبي حيز التنفيذ
        </div>

        <div dir="ltr" className="mt-2 text-[27px] font-black text-[#102747] sm:text-[37px]">
          1.50%
        </div>

        <div className="mt-1 text-[10px] leading-6 text-slate-500 sm:text-[12px]">
          باستخدام الحد الأعلى لنطاق الفائدة الأمريكية وفائدة الإيداع الأوروبية.
        </div>

      </div>

      <Link
        href={LINKS.interestRates}
        className="mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-[#176ac8] px-3 py-2 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9] sm:text-[14px]"
      >
        متابعة أسعار الفائدة للبنوك المركزية
      </Link>

    </Panel>
  );
}

/* =========================================================
   ECONOMIC FACTORS
========================================================= */

const economicFactors = [
  {
    name: "فروق أسعار الفائدة",
    positive: "تقلص ميزة العوائد الأمريكية مقابل الأوروبية.",
    negative: "استمرار ارتفاع العوائد الأمريكية نسبياً.",
  },
  {
    name: "التضخم",
    positive: "تراجع التضخم الأمريكي وتغير توقعات الفيدرالي.",
    negative: "تضخم أمريكي مرتفع يدعم استمرار التشديد.",
  },
  {
    name: "النمو الاقتصادي",
    positive: "تحسن نسبي في اقتصاد منطقة اليورو.",
    negative: "تباطؤ أوروبا وتفوق الاقتصاد الأمريكي.",
  },
  {
    name: "أسعار الطاقة",
    positive: "انخفاض تكاليف استيراد الطاقة في أوروبا.",
    negative: "ارتفاع أسعار الغاز والنفط والإضرار بالنمو.",
  },
  {
    name: "السياسة العالمية",
    positive: "انخفاض المخاطر وتحسن الثقة الأوروبية.",
    negative: "تصاعد التوترات السياسية والتجارية.",
  },
  {
    name: "تدفقات رؤوس الأموال",
    positive: "زيادة الطلب النسبي على الأصول الأوروبية.",
    negative: "استمرار تدفق الاستثمارات نحو الأصول الأمريكية.",
  },
];

function EconomicFactorsTable() {
  return (
    <DataTable
      minWidth={400}
      headers={[
        "العامل",
        "يدعم اليورو",
        "يضغط على اليورو",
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
      caption="العلاقات الاقتصادية مشروطة بتوقعات السوق، ولا تؤدي البيانات نفسها بالضرورة إلى الاستجابة السعرية ذاتها في كل مرة."
    />
  );
}

/* =========================================================
   TECHNICAL REFERENCE LEVELS
========================================================= */

const technicalLevels = [
  {
    price: "1.1900 – 1.2000",
    label: "منطقة القمة السنوية",
    description: "تضم أعلى سعر مرجعي مسجل في يناير 2026 والمستوى النفسي 1.20.",
    color: "#09836f",
  },
  {
    price: "1.1500 – 1.1600",
    label: "منطقة الأهداف العليا",
    description: "تتوافق مع أهداف MUFG وING لنهاية 2027.",
    color: "#176ac8",
  },
  {
    price: "1.1200 – 1.1300",
    label: "منطقة سعرية تاريخية",
    description: "قريبة من أسعار مرجعية شهدها الزوج في أكتوبر ونوفمبر 2026.",
    color: "#176ac8",
  },
  {
    price: "1.0900 – 1.1000",
    label: "منطقة تعافٍ أولية",
    description: "مستويات تداول مرجعية سابقة ومستويات متابعة في بداية 2027.",
    color: "#b58a3d",
  },
  {
    price: "1.0700",
    label: "منطقة السعر المرجعي",
    description: "قريبة من آخر المستويات المرجعية المسجلة في ديسمبر 2026.",
    color: "#a94f50",
  },
  {
    price: "1.0500 – 1.0000",
    label: "مستويات نفسية هبوطية",
    description: "مناطق افتراضية للمراقبة في حال استمرار الضعف، وليست أهدافاً مؤكدة.",
    color: "#b33f46",
  },
];

function TechnicalLevels() {
  return (
    <Panel
      title="أهم المستويات السعرية لليورو دولار خلال 2027"
      caption="المستويات مستمدة من نقاط سعرية تاريخية وأهداف البنوك ومستويات نفسية. لا تمثل إشارات تداول أو دعماً ومقاومة مثبتين بصورة لحظية."
    >

      <div className="space-y-2">

        {technicalLevels.map((level) => (

          <div
            key={level.price}
            className="flex items-start gap-3 rounded-lg border border-[#dce6ef] bg-white p-3 sm:items-center sm:gap-5 sm:p-4"
          >

            <div
              dir="ltr"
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
   PRICE SCENARIOS
========================================================= */

const scenarios = [
  {
    title: "السيناريو الصعودي",
    range: "1.16 – 1.20",
    color: "#09836f",
    background: "#edf9f4",
    factors: [
      "تراجع نسبي في العوائد الأمريكية.",
      "تحسن الاقتصاد الأوروبي.",
      "انخفاض تكاليف الطاقة والمخاطر السياسية.",
    ],
    description:
      "قد يسمح اجتماع هذه العوامل بتعافٍ أقوى لليورو واقترابه من القمة المسجلة خلال 2026.",
  },
  {
    title: "السيناريو الأساسي",
    range: "1.10 – 1.16",
    color: "#176ac8",
    background: "#edf4fc",
    factors: [
      "تعافٍ تدريجي وغير منتظم.",
      "تغير محدود في فروق الفائدة.",
      "استقرار نسبي في النمو العالمي.",
    ],
    description:
      "يتضمن نطاقاً قريباً من غالبية أهداف البنوك التي يتناولها التقرير.",
  },
  {
    title: "السيناريو الهبوطي",
    range: "1.00 – 1.10",
    color: "#b33f46",
    background: "#fdf1f0",
    factors: [
      "استمرار قوة الدولار الأمريكي.",
      "ارتفاع تكاليف الطاقة الأوروبية.",
      "تصاعد المخاطر الاقتصادية والسياسية.",
    ],
    description:
      "قد يستمر الضغط على اليورو، مع احتمال اختبار مستويات نفسية منخفضة إذا تفاقمت الظروف.",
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
              dir="ltr"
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

          <div dir="ltr" className="mt-2 text-[29px] font-black !text-white sm:text-[40px]">
            {formatRate(target, 2)}
          </div>

        </div>

        <div className="rounded-lg bg-white p-3 text-center">

          <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
            التغير من السعر المرجعي
          </div>

          <div
            dir="ltr"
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
   EUR/USD AND ARAB CURRENCIES
========================================================= */

const localScenarios = [1.07, 1.12, 1.16, 1.20];

function ArabCurrencyForecastTable() {
  return (
    <DataTable
      minWidth={390}
      headers={[
        "العملة",
        ...localScenarios.map((value) => `${value.toFixed(2)}$`),
      ]}
      rows={localMarkets.map((market) => [

        <div key="country" className="flex items-center gap-2 text-right">

          <Flag code={market.flag} country={market.country} />

          <div>

            <div className="text-[11px] font-black sm:text-[13px]">
              {market.country}
            </div>

            <div dir="ltr" className="text-right text-[10px] text-slate-500">
              {market.code}
            </div>

          </div>

        </div>,

        ...localScenarios.map((value) => (

          <span
            key={value}
            dir="ltr"
            className="whitespace-nowrap font-black tabular-nums text-[#176ac8]"
          >
            {calculateLocalRate(value, market.rate).toFixed(3)}
          </span>

        )),

      ])}
      caption="القيم توضح عدد وحدات العملة المحلية مقابل يورو واحد، بافتراض استمرار أسعار الربط بالدولار. تستبعد عمولات التحويل وهوامش البنوك."
    />
  );
}

function ArabCurrencyCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 md:grid-cols-3">

      {localMarkets.map((market) => (

        <div
          key={market.code}
          className="overflow-hidden rounded-[13px] border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center gap-2 border-b border-[#dce6ef] bg-[#102747] p-3">

            <Flag code={market.flag} country={market.country} />

            <div className="text-[12px] font-black !text-white sm:text-[14px]">
              اليورو في {market.country}
            </div>

          </div>

          <div className="p-3">

            <div className="grid grid-cols-2 gap-2">

              {[1.12, 1.16].map((value) => (

                <div key={value} className="rounded-lg bg-[#f1f6fc] p-2 text-center">

                  <div dir="ltr" className="text-[10px] font-semibold text-slate-500">
                    EUR/USD {value.toFixed(2)}
                  </div>

                  <div dir="ltr" className="mt-2 text-[22px] font-black text-[#176ac8] sm:text-[26px]">
                    {calculateLocalRate(value, market.rate).toFixed(3)}
                  </div>

                  <div className="mt-1 text-[10px] text-slate-500">
                    {market.currency}
                  </div>

                </div>

              ))}

            </div>

            <div className="mt-3 text-center text-[10px] text-slate-500 sm:text-[11px]">

              سعر الصرف مقابل الدولار:
              {" "}
              <span dir="ltr" className="font-black text-[#102747]">
                {market.rate}
              </span>

              {" · "}

              <SourceLink href={market.source}>
                المصدر الرسمي
              </SourceLink>

            </div>

            <Link
              href={market.href}
              className="mt-3 flex min-h-[38px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
            >
              شركات التداول في {market.country}
            </Link>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   BROKER COMMERCIAL PLACEMENTS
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
    "اطلع على حسابات الفوركس ومواصفات EUR/USD وتكاليف التداول وسياسات التنفيذ.",
  xs:
    "تعرف على حسابات التداول ومواصفات أزواج العملات والرافعة المالية.",
  icmarkets:
    "قارن حسابات السبريد الخام والحسابات التقليدية وعمولات تداول العملات.",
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
      .map((slug) => brokers.find((broker) => broker.slug === slug))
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

function ForexBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {

  if (!brokers.length) return null;

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-l from-[#102747] to-[#284666] p-4 sm:p-6">

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[24px]">
          شركات تداول اليورو مقابل الدولار
        </h3>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
          قارن حسابات الفوركس والعمولات والسبريد لدى شركات التداول.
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
                  href={`/brokers/${broker.slug}`}
                  className="flex h-[70px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[110px] sm:w-full sm:flex-none lg:h-[125px]"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`شعار شركة ${name}`}
                      loading="lazy"
                      className="!m-0 !block !h-[70px] !w-[155px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
                      style={{
                        transform: "scale(1.55)",
                      }}
                    />

                  ) : (

                    <span dir="ltr" className="text-[21px] font-black text-[#102747]">
                      {name}
                    </span>

                  )}

                </Link>

                <div className="flex h-[52px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[58px] sm:w-full">

                  <span className="text-[17px] text-amber-500">
                    ★
                  </span>

                  <span dir="ltr" className="text-[19px] font-black text-[#176ac8] sm:text-[24px]">

                    {broker.rating !== null
                      ? Number(broker.rating).toFixed(2)
                      : "—"}

                  </span>

                  <span className="text-[10px] text-slate-500">
                    / 5
                  </span>

                </div>

              </div>

              <div dir="ltr" className="mt-3 hidden text-center text-[16px] font-black text-[#102747] sm:block">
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
                    فتح حساب
                  </a>

                )}

                <Link
                  href={`/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 ${
                    !accountUrl ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  تقييم الشركة
                </Link>

              </div>

            </div>

          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">
        الشركات المعروضة جزء من دليل بروكر العرب وليست ترتيباً لأفضل شركات
        التداول. قد يحصل الموقع على عمولة من بعض روابط الإحالة.
        تحقق من تراخيص الكيان القانوني وشروط التداول في بلدك.
        ينطوي تداول عقود الفروقات على مخاطر مرتفعة.
      </div>

    </aside>
  );
}

function TradingComparisonCTA() {
  return (
    <aside className="!my-6 rounded-[15px] border border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-6">

      <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[21px]">
        قارن تكاليف تداول اليورو دولار
      </h3>

      <p className="!my-3 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
        لا تعتمد تكلفة التداول على السبريد وحده، بل تشمل العمولات
        ورسوم التبييت وظروف التنفيذ.
      </p>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[42px] items-center justify-center rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline"
        >
          مقارنة حسابات التداول
        </Link>

        <Link
          href={LINKS.lowestSpreads}
          className="flex min-h-[42px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline"
        >
          شركات التداول الأقل سبريد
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
    title: "حاسبة الأرباح والخسائر",
    description: "تقدير نتيجة الصفقة وفق حركة السعر.",
    href: LINKS.profitCalculator,
  },
  {
    title: "حاسبة حجم اللوت",
    description: "حساب حجم المركز وفق المخاطر.",
    href: LINKS.lotSizeCalculator,
  },
  {
    title: "حاسبة المخاطر",
    description: "قياس المخاطر المالية للصفقة.",
    href: LINKS.riskCalculator,
  },
  {
    title: "حاسبة الهامش",
    description: "حساب متطلبات الهامش للتداول.",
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
            استخدام الأداة ←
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
    title: "توقعات الدولار الأمريكي 2027",
    description: "مستقبل العملة الأمريكية مقابل العملات الرئيسية.",
    href: LINKS.dollarForecast,
    color: "#176ac8",
  },
  {
    title: "توقعات أسعار الفائدة الأمريكية 2027",
    description: "آفاق السياسة النقدية للفيدرالي الأمريكي.",
    href: LINKS.interestRateForecast,
    color: "#09836f",
  },
  {
    title: "توقعات أسعار الذهب 2027",
    description: "توقعات البنوك العالمية للمعدن الأصفر.",
    href: LINKS.goldForecast,
    color: "#b58a3d",
  },
  {
    title: "توقعات أسعار النفط 2027",
    description: "العوامل الاقتصادية المؤثرة في أسواق الطاقة.",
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
            ←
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
      title="رؤية فريق أبحاث بروكر العرب لعام 2027"
      caption="هذه قراءة تحليلية مستقلة للتوقعات المتاحة، وليست توقعاً مضموناً أو توصية بفتح صفقات."
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 sm:gap-3">

        <MetricCard
          label="متوسط أهداف البنوك"
          value={formatRate(averageForecast)}
          color="#176ac8"
        />

        <MetricCard
          label="وسيط التوقعات"
          value={formatRate(medianForecast)}
          color="#102747"
        />

        <MetricCard
          label="نطاق السيناريو الأساسي"
          value="1.10–1.16"
          color="#09836f"
        />

        <MetricCard
          label="التغير عند متوسط الأهداف"
          value={formatChange(calculateChange(averageForecast))}
          color="#09836f"
        />

      </div>

      <div className="mt-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-5">

        <h4 className="!m-0 text-[14px] font-black text-[#102747]">
          أهم العناصر التي ستحدد اتجاه اليورو
        </h4>

        <ul className="!mb-0 !mt-3 space-y-2">

          {[
            "موعد انتهاء دورة رفع أسعار الفائدة الأمريكية.",
            "قدرة الاقتصاد الأوروبي على تجاوز ضغوط الطاقة.",
            "تغير فروق عوائد السندات الأمريكية والأوروبية.",
            "استمرار تدفقات رؤوس الأموال إلى الولايات المتحدة أو تغير اتجاهها.",
            "مراجعات البنوك العالمية لتوقعات النمو والتضخم والعملات.",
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
    question: "ما توقعات اليورو مقابل الدولار لعام 2027؟",
    answer:
      "تتراوح أهداف نهاية 2027 لدى البنوك الخمسة التي يتناولها التقرير بين 1.07 و1.16 دولار لليورو، بمتوسط حسابي يبلغ 1.1240. وقد تختلف النتائج الفعلية عن هذه التقديرات.",
  },
  {
    question: "هل سيرتفع اليورو مقابل الدولار في 2027؟",
    answer:
      "تشير أربعة من توقعات البنوك الخمسة إلى ارتفاع اليورو مقارنة بالسعر المرجعي المسجل في 18 ديسمبر 2026. لكن ذلك يعتمد على تطورات الفائدة والتضخم والنمو الاقتصادي والمخاطر العالمية.",
  },
  {
    question: "ما توقعات البنوك العالمية لليورو دولار؟",
    answer:
      "يتوقع ING وصول الزوج إلى 1.16 بنهاية 2027، وMUFG إلى 1.15، بينما يستهدف Deutsche Bank وTD Economics مستوى 1.12، ويشير توقع Barclays المنقول عن رويترز إلى 1.07.",
  },
  {
    question: "هل يمكن أن يصل اليورو إلى 1.20 دولار في 2027؟",
    answer:
      "يمكن اختبار هذا المستوى في سيناريو صعودي قوي، خصوصاً أن اليورو سجل سعراً مرجعياً عند 1.1974 في يناير 2026. لكنه أعلى من جميع أهداف نهاية 2027 للبنوك الخمسة الواردة في التقرير.",
  },
  {
    question: "هل يمكن أن يتساوى اليورو والدولار مجدداً؟",
    answer:
      "التعادل عند مستوى 1.00 ممكن من الناحية الاقتصادية والسوقية، لكنه ليس التوقع الأساسي لأي من البنوك الخمسة في التقرير. وقد يصبح أكثر احتمالاً إذا تعرض الاقتصاد الأوروبي لضغوط شديدة واستمر الدولار قوياً.",
  },
  {
    question: "كم يتوقع أن يبلغ سعر اليورو مقابل الريال السعودي في 2027؟",
    answer:
      "عند وصول EUR/USD إلى 1.12، تبلغ القيمة النظرية لليورو حوالي 4.20 ريال سعودي، وعند 1.16 تبلغ حوالي 4.35 ريال، بافتراض استمرار سعر الربط عند 3.75 ريال لكل دولار وقبل تكاليف التحويل.",
  },
  {
    question: "كم يتوقع أن يبلغ سعر اليورو مقابل الدرهم الإماراتي؟",
    answer:
      "عند وصول اليورو إلى 1.12 دولار، يعادل نظرياً نحو 4.113 درهم إماراتي، وعند 1.16 دولار يعادل نحو 4.260 درهم، بافتراض استمرار سعر الصرف عند 3.6725 درهم مقابل الدولار.",
  },
  {
    question: "كيف تؤثر أسعار الفائدة الأمريكية على اليورو دولار؟",
    answer:
      "قد تدعم الفائدة الأمريكية المرتفعة الدولار إذا زادت ميزته النسبية أمام اليورو، بينما قد يساعد تقلص فروق الفائدة على تعافي العملة الأوروبية. ويتوقف حجم التأثير على توقعات الأسواق المسبقة والظروف الاقتصادية.",
  },
  {
    question: "متى يكون تداول اليورو دولار أكثر نشاطاً؟",
    answer:
      "غالباً ما يرتفع نشاط الزوج خلال جلسة لندن وفترة تداخلها مع جلسة نيويورك. وقد يزداد التقلب عند صدور بيانات التضخم والوظائف وقرارات أسعار الفائدة.",
  },
  {
    question: "هل توقعات البنوك لليورو دولار مضمونة؟",
    answer:
      "لا. تمثل توقعات البنوك تقديرات مبنية على افتراضات اقتصادية قابلة للتغير. وقد تتم مراجعتها بصورة كبيرة عند تغير السياسات النقدية أو البيانات الاقتصادية أو ظروف الأسواق.",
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

          <span
            dir="ltr"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf3fa] text-[10px] font-black text-[#176ac8] sm:h-8 sm:w-8 sm:text-[12px]"
          >
            {index + 1}
          </span>

          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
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

      language="ar"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="تقرير بحثي"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }

      heroImageCaption="توقعات اليورو مقابل الدولار لعام 2027 وتحليل توقعات البنوك العالمية والسياسة النقدية – بروكر العرب"

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={

        <>

          <Paragraph>

            يدخل اليورو عام 2027 بعد فترة من الضغوط الواضحة
            أمام الدولار الأمريكي، في ظل ارتفاع العوائد الأمريكية
            وتغير توقعات أسعار الفائدة واستمرار التحديات الاقتصادية
            التي تواجه منطقة اليورو.

          </Paragraph>

          <Paragraph>

            وبعد اقتراب العملة الأوروبية من مستوى 1.20 دولار
            خلال يناير 2026، عاد زوج اليورو مقابل الدولار
            إلى مستويات قريبة من 1.07 خلال ديسمبر،
            ما يطرح تساؤلات حول إمكانية تعافيه خلال العام المقبل.

          </Paragraph>

          <Paragraph>

            يستعرض فريق أبحاث بروكر العرب

            {" "}

            <Strong>
              توقعات اليورو مقابل الدولار 2027
            </Strong>

            {" "}

            وفق أحدث تقديرات البنوك العالمية، مع تحليل
            توقعات الأسعار الفصلية وفروق الفائدة الأمريكية
            والأوروبية والمستويات السعرية المهمة والسيناريوهات
            المحتملة لاتجاه زوج EUR/USD.

          </Paragraph>

        </>

      }

    >

      {/* ===================================================
          01. FORECAST SUMMARY
      ==================================================== */}

      <ArticleSection
        id="forecast-summary"
        eyebrow="ملخص التقرير"
        title="ملخص توقعات اليورو مقابل الدولار 2027"
      >

        <Paragraph>

          تشير توقعات عدد من البنوك العالمية الصادرة خلال
          ديسمبر 2026 إلى إمكانية تعافي اليورو بصورة تدريجية
          خلال 2027، رغم استمرار المخاطر المرتبطة بقوة
          الدولار الأمريكي والسياسة النقدية العالمية.

        </Paragraph>

        <ForecastSummary />

        <Paragraph>

          تتراوح أهداف البنوك الخمسة الأساسية في التقرير
          بين 1.0700 و1.1600 لنهاية عام 2027،
          بينما يبلغ المتوسط الحسابي لهذه الأهداف
          {" "}
          <Strong>{formatRate(averageForecast)}</Strong>.

          ويشير هذا المتوسط إلى إمكانية ارتفاع الزوج بنحو
          {" "}
          <Strong>
            {formatChange(calculateChange(averageForecast))}
          </Strong>

          {" "}
          مقارنة بالسعر المرجعي المتاح بتاريخ 18 ديسمبر 2026،
          دون أن يعني ذلك أن الارتفاع سيحدث بصورة متواصلة خلال العام.

        </Paragraph>

        <Note title="كيف نقرأ توقعات البنوك العالمية؟">

          أهداف البنوك تمثل تقديرات مشروطة بالظروف الاقتصادية
          المتوقعة. وهي ليست أسعاراً مضمونة أو توصيات بالشراء
          والبيع. كما أن متوسط عينة البنوك لا يمثل إجماع
          جميع المؤسسات المالية العالمية.

        </Note>

      </ArticleSection>

      {/* ===================================================
          02. HISTORICAL PERFORMANCE
      ==================================================== */}

      <ArticleSection
        id="eur-usd-performance-2026"
        eyebrow="أداء الأسواق"
        title="ماذا حدث لليورو مقابل الدولار خلال عام 2026؟"
      >

        <Paragraph>

          شهد زوج EUR/USD تحولات واضحة خلال 2026.
          فبعد تسجيل سعر مرجعي عند 1.1974 في 28 يناير،
          تراجع اليورو تدريجياً ليصل إلى 1.0704
          في 18 ديسمبر، وفق البيانات المرجعية
          للبنك المركزي الأوروبي.

        </Paragraph>

        <HistoricalPerformance />

        <SubHeading>
          لماذا تعرض اليورو للضغوط خلال 2026؟
        </SubHeading>

        <ArticleList
          items={[
            "تغير توقعات أسعار الفائدة الأمريكية نحو مزيد من التشديد النقدي.",
            "استمرار جاذبية العوائد على الأصول المالية الأمريكية.",
            "ارتفاع تكاليف الطاقة والضغوط التضخمية في منطقة اليورو.",
            "المخاطر السياسية والاقتصادية المرتبطة بأوروبا.",
            "تدفقات رؤوس الأموال نحو الأصول والأسواق الأمريكية.",
          ]}
        />

        <Paragraph>

          وقد ساهمت هذه العوامل مجتمعة في تعزيز قوة الدولار
          أمام اليورو خلال أجزاء مهمة من العام.
          وللحصول على صورة أشمل حول مستقبل العملة الأمريكية،
          يمكن مراجعة تقرير

          {" "}

          <InternalLink href={LINKS.dollarForecast}>
            توقعات الدولار الأمريكي 2027
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          03. GLOBAL BANK FORECASTS
      ==================================================== */}

      <ArticleSection
        id="bank-forecasts"
        eyebrow="توقعات المؤسسات المالية"
        title="توقعات البنوك العالمية لليورو مقابل الدولار 2027"
      >

        <Paragraph>

          تختلف تقديرات البنوك العالمية بشأن قوة التعافي
          المحتمل لليورو خلال العام المقبل.
          فبينما تتوقع بعض المؤسسات تراجعاً تدريجياً للدولار،
          يرى عدد آخر أن العملة الأمريكية قد تحتفظ بجزء مهم
          من قوتها خلال 2027.

        </Paragraph>

        <BankForecastTable />

        <BankForecastChart />

        <SubHeading>
          كيف تفسر البنوك العالمية توقعاتها لليورو؟
        </SubHeading>

        <BankAnalysisCards />

        <Paragraph>

          يبرز الاختلاف بين توقع ING عند 1.16
          وتوقع Barclays عند 1.07 مدى حساسية الزوج
          لتغير الافتراضات المتعلقة بأسعار الفائدة
          والنمو الاقتصادي وتدفقات الاستثمار.

          ولا ينبغي النظر إلى الهدف الأكثر ارتفاعاً
          باعتباره الأكثر احتمالاً، إذ تعتمد كل مؤسسة
          على منهجية وافتراضات اقتصادية مختلفة.

        </Paragraph>

        <Note title="لماذا فصلنا توقع BNP Paribas؟">

          يستهدف البنك مستوى 1.17 خلال اثني عشر شهراً
          من صدور تقرير ديسمبر 2026. ورغم تقارب هذه الفترة
          مع نهاية 2027، فإننا نعرض التوقع بصورة مستقلة
          حفاظاً على اتساق المقارنة بين أهداف نهاية العام.

        </Note>

      </ArticleSection>

      {/* ===================================================
          04. QUARTERLY FORECASTS
      ==================================================== */}

      <ArticleSection
        id="quarterly-forecasts"
        eyebrow="التوقعات الفصلية"
        title="توقعات اليورو مقابل الدولار لكل ربع من عام 2027"
      >

        <Paragraph>

          لا تتوقع البنوك بالضرورة أن يبدأ تعافي اليورو
          بقوة مع بداية العام. وتشير التوقعات الفصلية
          إلى احتمال استمرار بعض الضغوط أولاً،
          قبل تحسن تدريجي في النصف الثاني من 2027.

        </Paragraph>

        <QuarterlyForecastTable />

        <QuarterlyForecastChart />

        <SubHeading>
          توقعات النصف الأول من عام 2027
        </SubHeading>

        <Paragraph>

          تتراوح أهداف نهاية الربع الأول لدى البنوك الثلاثة
          بين 1.08 و1.09. ويرتبط المسار المتوقع
          خلال الأشهر الأولى بقدرة الدولار على الاحتفاظ
          بميزة العوائد الأمريكية واستمرار السياسة
          النقدية المتشددة.

        </Paragraph>

        <SubHeading>
          توقعات النصف الثاني من عام 2027
        </SubHeading>

        <Paragraph>

          تتسع توقعات تعافي اليورو تدريجياً في النصف
          الثاني من العام، إذ يرفع ING هدفه إلى 1.16
          وMUFG إلى 1.15 وTD Economics إلى 1.12
          بنهاية 2027.

          لكن هذه التقديرات لا تعني غياب التقلبات
          أو حدوث ارتفاع منتظم بين كل ربع وآخر.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          05. FED VS ECB
      ==================================================== */}

      <ArticleSection
        id="fed-vs-ecb"
        eyebrow="السياسة النقدية"
        title="الفيدرالي الأمريكي مقابل المركزي الأوروبي في 2027"
      >

        <Paragraph>

          يمثل الفرق بين العوائد الأمريكية والأوروبية
          أحد أهم المحركات الاقتصادية لزوج اليورو دولار.
          وقد ساهمت التغيرات في توقعات السياسة النقدية
          خلال 2026 في زيادة حساسية الزوج لقرارات
          البنكين المركزيين.

        </Paragraph>

        <CentralBankComparison />

        <SubHeading>
          توقعات السياسة النقدية الأمريكية
        </SubHeading>

        <Paragraph>

          رفع الاحتياطي الفيدرالي سعر الفائدة في اجتماعه
          المنعقد في 9 ديسمبر 2026 إلى نطاق
          4.00%–4.25%.

          كما تشير التوقعات الاقتصادية لأعضاء اللجنة
          إلى وسيط عند 4.6% لسعر الفائدة المناسب
          بنهاية 2027، مقارنة بتقدير 4.1%
          في توقعات سبتمبر السابقة.

          وهذه تقديرات لمتوسط نطاق السياسة النقدية
          المتوقع وليست قرارات مؤكدة بشأن اجتماعات العام المقبل.

          {" "}

          <SourceLink href={RESEARCH.fedProjections.url}>
            توقعات الفيدرالي الرسمية
          </SourceLink>.

        </Paragraph>

        <SubHeading>
          توقعات السياسة النقدية الأوروبية
        </SubHeading>

        <Paragraph>

          أعلن البنك المركزي الأوروبي في 17 ديسمبر 2026
          رفع فائدة الإيداع إلى 2.75%، على أن يبدأ
          تطبيق القرار في 23 ديسمبر.

          كما رفع تقديراته للتضخم، متوقعاً متوسطاً
          سنوياً يبلغ 3.1% خلال 2027.
          وقد تؤدي تطورات أسعار الطاقة والنمو والأجور
          إلى تغير مسار السياسة النقدية الأوروبية.

        </Paragraph>

        <Paragraph>

          وقد يدعم تقلص فروق الفائدة اليورو،
          لكن تأثير القرارات يتوقف على مدى اختلافها
          عن التوقعات التي استوعبتها الأسواق مسبقاً.

          ويمكن متابعة تحليل أكثر تفصيلاً في تقرير

          {" "}

          <InternalLink href={LINKS.interestRateForecast}>
            توقعات أسعار الفائدة الأمريكية 2027
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. ECONOMIC FACTORS
      ==================================================== */}

      <ArticleSection
        id="economic-factors"
        eyebrow="العوامل الاقتصادية"
        title="أهم العوامل المؤثرة في اليورو مقابل الدولار خلال 2027"
      >

        <Paragraph>

          لا يعتمد مستقبل اليورو على قرارات الفائدة وحدها.
          فأسعار الطاقة وفروق النمو وتغير مستويات التضخم
          وتدفقات الاستثمار العالمية تؤثر جميعها في الطلب
          النسبي على العملتين.

        </Paragraph>

        <EconomicFactorsTable />

        <SubHeading>
          تأثير أسعار الطاقة على الاقتصاد الأوروبي
        </SubHeading>

        <Paragraph>

          تعتمد الاقتصادات الأوروبية بدرجات مختلفة على
          استيراد الطاقة، وقد يؤدي ارتفاع أسعار النفط والغاز
          إلى زيادة تكاليف الإنتاج والواردات والضغوط
          على القوة الشرائية والنمو الاقتصادي.

          وفي المقابل، يمكن لانخفاض تكاليف الطاقة
          أن يساعد على تحسين الظروف الاقتصادية،
          لكن تأثيره النهائي على اليورو يعتمد أيضاً
          على استجابة البنك المركزي الأوروبي.

        </Paragraph>

        <Paragraph>

          ولهذا تعد متابعة

          {" "}

          <InternalLink href={LINKS.oilForecast}>
            توقعات أسعار النفط 2027
          </InternalLink>

          {" "}

          جزءاً مهماً من فهم العوامل الاقتصادية الخارجية
          التي قد تؤثر في العملة الأوروبية.

        </Paragraph>

        <SubHeading>
          تأثير النمو والاستثمار في الولايات المتحدة
        </SubHeading>

        <Paragraph>

          قد يؤدي استمرار تفوق الاقتصاد الأمريكي
          وجاذبية أسواق الأسهم والسندات الأمريكية
          إلى دعم الدولار من خلال تدفقات رؤوس الأموال.

          لكن حدوث تباطؤ ملحوظ في النمو الأمريكي
          أو تغير توقعات المستثمرين بشأن العوائد
          قد يؤدي إلى تغير هذه التدفقات خلال العام.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          07. TECHNICAL ANALYSIS
      ==================================================== */}

      <ArticleSection
        id="technical-analysis"
        eyebrow="التحليل السعري"
        title="التحليل الفني لليورو مقابل الدولار 2027"
      >

        <Paragraph>

          يوفر تحليل المستويات السعرية التاريخية إطاراً
          لفهم المناطق التي يمكن أن تحظى باهتمام الأسواق
          خلال 2027، خصوصاً بعد تراجع اليورو بصورة
          ملحوظة من القمة السنوية لعام 2026.

        </Paragraph>

        <TechnicalLevels />

        <Paragraph>

          تعد المنطقة القريبة من 1.07 نقطة مرجعية مهمة
          مع دخول العام الجديد، بينما تمثل مستويات
          1.09 و1.12 و1.15 مناطق لمتابعة
          تطور التعافي المحتمل.

          ومع ذلك، فإن تأكيد الدعم والمقاومة يعتمد
          على سلوك السعر الفعلي والإغلاقات والتقلبات
          خلال الفترة المعنية.

        </Paragraph>

        <Note title="المستويات السعرية ليست إشارات شراء وبيع">

          لا يمثل تجاوز مستوى معين أو الهبوط دونه
          تأكيداً لاتجاه السوق على المدى الطويل.
          وقد تتغير أهمية المستويات المذكورة مع حركة
          الأسواق وصدور البيانات الجديدة خلال 2027.

        </Note>

      </ArticleSection>

      {/* ===================================================
          08. PRICE SCENARIOS
      ==================================================== */}

      <ArticleSection
        id="eur-usd-scenarios"
        eyebrow="السيناريوهات السعرية"
        title="سيناريوهات اليورو مقابل الدولار المحتملة خلال 2027"
      >

        <Paragraph>

          نظراً لاختلاف توقعات المؤسسات المالية،
          يمكن دراسة ثلاثة سيناريوهات تحليلية
          لمسار الزوج خلال العام، بدلاً من الاعتماد
          على هدف سعري منفرد.

        </Paragraph>

        <ScenarioCards />

        <Paragraph>

          يظل السيناريو الأساسي مرتبطاً بتعافٍ تدريجي
          لليورو، مع بقاء احتمال استمرار قوة الدولار
          أو تسارع التعافي الأوروبي قائماً.

          والنطاقات المذكورة أعلاه من إعداد فريق أبحاث
          بروكر العرب لأغراض تحليلية، ولا تمثل نطاقات
          احتمالية منشورة من البنوك أو توقعات مضمونة.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          09. EUR/USD AT 1.20
      ==================================================== */}

      <ArticleSection
        id="euro-120"
        eyebrow="المستويات السعرية"
        title="هل يمكن أن يصل اليورو إلى 1.20 دولار خلال 2027؟"
      >

        <Paragraph>

          اقترب اليورو بالفعل من مستوى 1.20 خلال
          يناير 2026، عندما سجل سعراً مرجعياً قدره
          1.1974 مقابل الدولار الأمريكي.

          ولذلك فإن العودة إلى هذا المستوى ليست مستحيلة،
          لكنها تتطلب تغيرات اقتصادية وسوقية تدعم
          تعافياً أقوى مقارنة بأغلب التوقعات الحالية.

        </Paragraph>

        <PriceMilestone
          target={1.20}
          title="مستوى 1.20 دولار"
          color="#09836f"
        >

          يتطلب الوصول إلى مستوى 1.20 ارتفاعاً بنحو

          {" "}

          <Strong>
            {formatChange(calculateChange(1.20))}
          </Strong>

          {" "}

          مقارنة بالسعر المرجعي المسجل في 18 ديسمبر 2026.

          وهو مستوى أعلى من جميع أهداف نهاية 2027
          للبنوك الخمسة الأساسية التي استعرضها التقرير.

        </PriceMilestone>

        <ArticleList
          items={[
            "تراجع قوة الدولار والعوائد الأمريكية بصورة ملحوظة.",
            "تحسن أداء اقتصاد منطقة اليورو مقارنة بالتوقعات.",
            "تخفف ضغوط أسعار الطاقة والمخاطر الجيوسياسية.",
            "زيادة جاذبية الأصول الأوروبية وتدفقات الاستثمار.",
          ]}
        />

      </ArticleSection>

      {/* ===================================================
          10. EURO DOLLAR PARITY
      ==================================================== */}

      <ArticleSection
        id="euro-dollar-parity"
        eyebrow="مخاطر الهبوط"
        title="هل يعود اليورو إلى التعادل مع الدولار في 2027؟"
      >

        <Paragraph>

          يعني التعادل بين اليورو والدولار وصول
          زوج EUR/USD إلى مستوى 1.00،
          بحيث يعادل اليورو الواحد دولاراً أمريكياً واحداً.

          وقد شهدت أسواق العملات هذا المستوى
          في فترات سابقة، ولذلك يظل احتمال العودة
          إليه قائماً من الناحية الاقتصادية.

        </Paragraph>

        <PriceMilestone
          target={1.00}
          title="التعادل مع الدولار"
          color="#b33f46"
        >

          يعادل الوصول إلى مستوى التعادل انخفاضاً بنحو

          {" "}

          <Strong>
            {formatChange(calculateChange(1.00))}
          </Strong>

          {" "}

          مقارنة بالسعر المرجعي المستخدم في التقرير.

          ولا يمثل هذا المستوى هدف نهاية العام
          لأي من البنوك الخمسة التي تناولنا توقعاتها،
          وإنما سيناريو هبوطياً افتراضياً.

        </PriceMilestone>

        <Paragraph>

          قد يرتفع احتمال هذا السيناريو إذا تعرضت
          منطقة اليورو لصدمات اقتصادية إضافية،
          بالتزامن مع استمرار قوة الدولار الأمريكي
          واتساع فروق العوائد لمصلحته.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          11. EURO VS ARAB CURRENCIES
      ==================================================== */}

      <ArticleSection
        id="arab-currency-forecasts"
        eyebrow="أسواق العملات العربية"
        title="توقعات اليورو مقابل العملات العربية خلال 2027"
      >

        <Paragraph>

          ترتبط بعض العملات العربية بالدولار الأمريكي
          وفق أنظمة سعر صرف ثابتة أو ترتيبات ربط نقدي.

          ولهذا فإن تغير سعر اليورو أمام الدولار
          ينعكس بصورة حسابية على قيمته مقابل
          عدد من هذه العملات، بافتراض استمرار
          ترتيبات أسعار الصرف الحالية.

        </Paragraph>

        <ArabCurrencyForecastTable />

        <ArabCurrencyCards />

        <SubHeading>
          كيف نحسب سعر اليورو مقابل الريال السعودي؟
        </SubHeading>

        <Paragraph>

          إذا ارتفع اليورو إلى 1.16 دولار،
          واستمر سعر صرف الدولار عند 3.75 ريال سعودي،
          فإن القيمة النظرية لليورو الواحد تصبح:

        </Paragraph>

        <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#102747] p-4 text-center sm:p-6">

          <div dir="ltr" className="text-[21px] font-black !text-white sm:text-[31px]">
            1.16 × 3.75 = 4.35 SAR
          </div>

          <div className="mt-2 text-[11px] text-slate-300 sm:text-[12px]">
            القيمة النظرية لليورو قبل رسوم التحويل
          </div>

        </div>

        <Paragraph>

          وقد تختلف الأسعار المقدمة فعلياً من البنوك
          ومؤسسات الصرافة بسبب فروق الأسعار
          والعمولات وتوقيت التحويل.

          كما لا يمكن تطبيق المنهج نفسه بافتراض
          سعر ربط ثابت على جميع العملات العربية،
          خصوصاً العملات ذات أنظمة الصرف المختلفة.

          ويمكن معرفة المزيد عن العملات العالمية
          وأنظمة الصرف من خلال تقرير

          {" "}

          <InternalLink href={LINKS.strongestCurrencies}>
            أقوى العملات في العالم لعام 2027
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          12. EUR/USD TRADING BROKERS
      ==================================================== */}

      <ArticleSection
        id="eur-usd-brokers"
        eyebrow="تداول العملات"
        title="شركات تداول اليورو مقابل الدولار EUR/USD"
      >

        <Paragraph>

          يمثل اليورو مقابل الدولار أحد أبرز أزواج العملات
          الرئيسية في سوق الفوركس.
          وتوفر شركات تداول العملات إمكانية المضاربة
          على تحركاته من خلال أدوات مالية مختلفة،
          من بينها عقود الفروقات.

        </Paragraph>

        <ForexBrokerShowcase brokers={brokers} />

        <SubHeading>
          أهم تكاليف تداول اليورو دولار
        </SubHeading>

        <ArticleList
          items={[
            "السبريد الفعلي بين سعر البيع وسعر الشراء.",
            "عمولات تنفيذ الصفقات في الحسابات ذات السبريد الخام.",
            "رسوم التبييت عند الاحتفاظ بالمراكز مفتوحة.",
            "متطلبات الهامش والرافعة المالية.",
            "الانزلاق السعري أثناء صدور الأخبار الاقتصادية.",
          ]}
        />

        <Paragraph>

          وتختلف تكاليف التداول بين الحسابات
          التقليدية والحسابات ذات السبريد الخام.

          ويمكن الاطلاع على دليل

          {" "}

          <InternalLink href={LINKS.standardRaw}>
            الفرق بين حساب Standard وحساب Raw Spread
          </InternalLink>

          {" "}

          لفهم كيفية احتساب تكاليف التداول،
          بالإضافة إلى دليل

          {" "}

          <InternalLink href={LINKS.swap}>
            رسوم تبييت صفقات الفوركس
          </InternalLink>.

        </Paragraph>

        <TradingComparisonCTA />

        <SubHeading>
          أفضل فترات نشاط اليورو مقابل الدولار
        </SubHeading>

        <Paragraph>

          يرتفع نشاط اليورو دولار عادة خلال

          {" "}

          <InternalLink href={LINKS.londonSession}>
            جلسة لندن للفوركس
          </InternalLink>

          {" "}

          وفترة تداخلها مع

          {" "}

          <InternalLink href={LINKS.newYorkSession}>
            جلسة نيويورك
          </InternalLink>.

          وقد تزداد التقلبات أيضاً عند صدور
          القرارات النقدية وبيانات التضخم والوظائف الأمريكية.

          ويمكن الاطلاع على

          {" "}

          <InternalLink href={LINKS.marketHours}>
            ساعات عمل الأسواق المالية
          </InternalLink>

          {" "}

          وفق التوقيت المحلي.

        </Paragraph>

        <SubHeading>
          أدوات حساب تكاليف ومخاطر التداول
        </SubHeading>

        <TradingToolsGrid />

        <Paragraph>

          من المهم التمييز بين توقع اتجاه العملة على
          مدى عام كامل وإدارة مخاطر صفقة قصيرة الأجل.

          فالرافعة المالية قد تؤدي إلى تضخيم الخسائر
          حتى عندما يكون الاتجاه العام للسوق قريباً
          من توقعات المتداول.

          ويمكن الاطلاع على دليلنا حول

          {" "}

          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          13. EDITORIAL OUTLOOK
      ==================================================== */}

      <ArticleSection
        id="editorial-outlook"
        eyebrow="رؤية بروكر العرب"
        title="خلاصة توقعات اليورو مقابل الدولار لعام 2027"
      >

        <Paragraph>

          تشير غالبية توقعات البنوك التي يتناولها التقرير
          إلى إمكانية تعافي العملة الأوروبية خلال 2027،
          مقارنة بالمستويات المرجعية المنخفضة
          المسجلة في ديسمبر 2026.

          لكن الاختلاف الواضح بين الأهداف المصرفية
          يعكس استمرار حالة عدم اليقين المتعلقة
          بالسياسة النقدية والنمو الاقتصادي العالمي.

        </Paragraph>

        <EditorialOutlook />

        <Paragraph>

          وبالنسبة لفريق أبحاث بروكر العرب،
          فإن العامل الأكثر أهمية خلال العام
          سيكون تطور فروق العوائد الأمريكية والأوروبية،
          إلى جانب قدرة الاقتصاد الأوروبي على تجاوز
          ضغوط الطاقة واستعادة الزخم الاقتصادي.

        </Paragraph>

        <Paragraph>

          وتظل جميع التوقعات قابلة للمراجعة،
          خصوصاً إذا تغيرت تقديرات التضخم والنمو
          أو ظهرت صدمات جديدة في الأسواق العالمية.

        </Paragraph>

        <SubHeading>
          تقارير اقتصادية وتوقعات أخرى لعام 2027
        </SubHeading>

        <RelatedResearch />

      </ArticleSection>

      {/* ===================================================
          14. FAQ
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول توقعات اليورو مقابل الدولار 2027"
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
          15. SOURCES AND METHODOLOGY
      ==================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المصادر والشفافية"
        title="المصادر ومنهجية إعداد التقرير"
      >

        <Paragraph>

          أعد فريق أبحاث بروكر العرب هذا التقرير
          بالاعتماد على أحدث البيانات والتوقعات
          المتاحة حتى 18 ديسمبر 2026،
          بما يشمل تقارير المؤسسات المصرفية
          والقرارات الرسمية للبنوك المركزية
          وأسعار الصرف المرجعية.

        </Paragraph>

        <SubHeading>
          منهجية إعداد المقارنات السعرية
        </SubHeading>

        <ArticleList
          items={[
            "فصل أهداف نهاية العام عن التوقعات ذات الفترات الزمنية المختلفة.",
            "الاعتماد على أحدث التوقعات المتاحة للبنوك المدرجة في التقرير.",
            "حساب المتوسط والوسيط باستخدام خمسة أهداف مستقلة لنهاية 2027.",
            "استخدام سعر مرجعي محدد بتاريخ 18 ديسمبر 2026 لحساب نسب التغير.",
            "عرض التوقعات المنقولة عن وكالات الأخبار مع الإشارة إلى طبيعة المصدر.",
            "فصل السيناريوهات التحليلية لبروكر العرب عن الأهداف المنشورة للبنوك.",
            "حساب أسعار العملات العربية بافتراض استمرار ترتيبات سعر الصرف الحالية.",
          ]}
        />

        <ResearchSources />

        <div className="!mt-6 rounded-[14px] border border-amber-200 bg-amber-50/60 p-4 sm:p-5">

          <h3 className="!m-0 text-[14px] font-black text-[#102747]">
            إخلاء المسؤولية
          </h3>

          <p className="!mb-0 !mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px] sm:leading-8">

            يقدم هذا التقرير لأغراض بحثية وتعليمية ومعلوماتية،
            ولا يمثل توصية بشراء اليورو أو الدولار أو بيعهما،
            أو فتح أي مركز تداول مالي.

            وتعتمد التوقعات على افتراضات اقتصادية
            قابلة للتغير، وقد تختلف الأسعار الفعلية بصورة
            كبيرة عن الأهداف المذكورة.

            كما ينطوي تداول عقود الفروقات بالرافعة المالية
            على مخاطر مرتفعة وقد يؤدي إلى خسائر مالية كبيرة.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}