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
   SILVER PRICE FORECAST 2027
========================================================= */

const SLUG = "silver-price-forecast-2027";

const CATEGORY = "مقالات الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE =
  "/articles/silver-price-forecast-2027.webp";

const ARTICLE = {
  title:
    "توقعات أسعار الفضة 2027 – تحليل وتوقعات البنوك",

  seoTitle:
    "توقعات أسعار الفضة 2027 – تحليل وتوقعات البنوك",

  shortTitle:
    "توقعات أسعار الفضة 2027",

  description:
    "تعرف على توقعات أسعار الفضة لعام 2027 وفق أحدث تقديرات البنوك العالمية، وتحليل العرض والطلب الصناعي وعلاقة الفضة بالذهب، وتوقعات أسعار الغرام والكيلو في الدول العربية.",

  subcategory: CATEGORY,

  author: "فريق أبحاث بروكر العرب",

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
      "J.P. Morgan Global Research – Silver Price Forecast for 2026 and 2027",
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
      "The Silver Institute – Interim Silver Market Review, November 12, 2026",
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
    "توقعات أسعار الفضة لعام 2027 وتحليل توقعات البنوك العالمية ومستقبل سعر أونصة الفضة XAGUSD",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "الفضة",
    "توقعات الفضة 2027",
    "أسعار الفضة",
    "المعادن الثمينة",
    "XAGUSD",
    "البنوك العالمية",
    "الاقتصاد العالمي",
  ],

  keywords: [
    "توقعات أسعار الفضة 2027",
    "توقعات الفضة 2027",
    "توقعات البنوك العالمية للفضة",
    "مستقبل أسعار الفضة",
    "هل سترتفع أسعار الفضة",
    "هل تصل الفضة إلى 100 دولار",
    "توقعات سعر أونصة الفضة",
    "توقعات سعر كيلو الفضة 2027",
    "توقعات أسعار الفضة في السعودية",
    "توقعات الفضة في الكويت",
    "توقعات الفضة في الإمارات",
    "توقعات سعر غرام الفضة",
    "الاستثمار في الفضة",
    "الذهب أم الفضة",
    "نسبة الذهب إلى الفضة",
    "Silver Price Forecast 2027",
    "XAGUSD Forecast 2027",
    "Silver Price Prediction 2027",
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
    label: "ملخص توقعات أسعار الفضة 2027",
  },
  {
    id: "silver-performance-2026",
    label: "ماذا حدث لأسعار الفضة خلال 2026؟",
  },
  {
    id: "bank-forecasts",
    label: "توقعات البنوك العالمية لأسعار الفضة",
  },
  {
    id: "bank-analysis",
    label: "تحليل توقعات البنوك العالمية",
  },
  {
    id: "forecast-revisions",
    label: "كيف تغيرت توقعات البنوك؟",
  },
  {
    id: "silver-supply-demand",
    label: "العرض والطلب العالمي على الفضة",
  },
  {
    id: "industrial-demand",
    label: "الطاقة الشمسية والذكاء الاصطناعي",
  },
  {
    id: "interest-rates-dollar",
    label: "تأثير الفائدة الأمريكية والدولار",
  },
  {
    id: "gold-silver-ratio",
    label: "العلاقة بين أسعار الذهب والفضة",
  },
  {
    id: "silver-scenarios",
    label: "سيناريوهات أسعار الفضة خلال 2027",
  },
  {
    id: "silver-100-dollars",
    label: "هل تصل الفضة إلى 100 دولار مجدداً؟",
  },
  {
    id: "arab-silver-prices",
    label: "توقعات أسعار الفضة في الدول العربية 2027",
  },
  {
    id: "gold-vs-silver",
    label: "الذهب أم الفضة في 2027؟",
  },
  {
    id: "silver-brokers",
    label: "شركات تداول الفضة وأدوات التداول",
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
  goldForecast:
    "/articles/gold-price-forecast-2027",

  inflationGold:
    "/articles/us-inflation-impact-on-gold",

  fedGold:
    "/articles/gold-reaction-fed-decisions",

  goldCrashes:
    "/articles/gold-price-crashes-history",

  goldTrading:
    "/articles/gold-trading-for-beginners",

  bestGoldTime:
    "/articles/best-time-to-trade-gold",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  lowestSpreads:
    "/lowest-spread-brokers",

  brokers:
    "/brokers",

  licenses:
    "/licenses#license-search",

  tools:
    "/tools",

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
  Historical reference, not a live market price.
  WSJ reported silver at $43.99 on November 27, 2026.
*/

const REFERENCE_PRICE = 43.99;

const JANUARY_HIGH = 121.65;

const NOVEMBER_4_PRICE = 52;

const bankForecasts: BankForecast[] = [
  {
    name: "Commerzbank",
    country: "ألمانيا",
    target: 80,
    period: "نهاية 2027",
    date: "28 يوليو 2026",
    type: "year-end",
    source: sources[3].url,
    color: "#176ac8",
  },
  {
    name: "UBS",
    country: "سويسرا",
    target: 65,
    period: "نهاية 2027",
    date: "18 نوفمبر 2026",
    type: "year-end",
    source: sources[2].url,
    color: "#647b91",
  },
  {
    name: "Bank of America",
    country: "الولايات المتحدة",
    target: 70,
    period: "متوسط 2027",
    date: "16 نوفمبر 2026",
    type: "annual-average",
    source: sources[0].url,
    color: "#176ac8",
  },
  {
    name: "HSBC",
    country: "بريطانيا",
    target: 68,
    period: "متوسط 2027",
    date: "14 مايو 2026",
    type: "annual-average",
    source: sources[4].url,
    color: "#4c85bd",
  },
  {
    name: "J.P. Morgan",
    country: "الولايات المتحدة",
    target: 63,
    period: "متوسط 2027",
    date: "أغسطس 2026",
    type: "annual-average",
    source: sources[5].url,
    color: "#7c97b0",
  },
  {
    name: "Bank of America",
    country: "الولايات المتحدة",
    target: 75,
    period: "متوسط الربعين الثاني والثالث 2027",
    date: "16 نوفمبر 2026",
    type: "quarterly-average",
    source: sources[0].url,
    color: "#8098af",
  },
  {
    name: "Reuters",
    country: "استطلاع محللين",
    target: 66.75,
    period: "تقدير متوسط 2027",
    date: "27 أكتوبر 2026",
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
        className="mr-1 text-[10px]"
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
            dir="rtl"
            style={{
              minWidth,
            }}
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
      label: "أعلى هدف لنهاية 2027",
      value: formatUSD(highestYearEndForecast, 0),
      description: "Commerzbank",
      color: "#176ac8",
    },
    {
      label: "أدنى هدف لنهاية 2027",
      value: formatUSD(lowestYearEndForecast, 0),
      description: "UBS",
      color: "#475569",
    },
    {
      label: "متوسط أهداف نهاية العام",
      value: formatUSD(averageYearEndForecast),
      description: "عينة من بنكين",
      color: "#102747",
    },
    {
      label: "متوسط التوقعات السنوية",
      value: formatUSD(averageAnnualForecast),
      description: "عينة من ثلاثة بنوك",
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
            dir="ltr"
            style={{
              color: figure.color,
            }}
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
      date: "26 يناير",
      value: JANUARY_HIGH,
      label: "القمة القياسية",
      color: "#176ac8",
    },
    {
      date: "4 نوفمبر",
      value: NOVEMBER_4_PRICE,
      label: "سعر الفضة",
      color: "#8098af",
    },
    {
      date: "27 نوفمبر",
      value: REFERENCE_PRICE,
      label: "السعر المرجعي",
      color: "#b45309",
    },
  ];

  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-l from-[#102747] to-[#314a65] px-4 py-5 text-white sm:px-6">

        <div className="text-[11px] font-black text-slate-300">
          أداء الفضة خلال 2026
        </div>

        <h3 className="mt-2 text-[18px] font-black leading-8 sm:text-[23px]">
          من القمة القياسية إلى التصحيح الحاد
        </h3>

      </div>

      <div className="p-4 sm:p-6">

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-blue-100 bg-[#f1f6fc] p-3 text-center sm:p-5">

            <div className="text-[11px] font-bold text-slate-500">
              القمة القياسية
            </div>

            <div
              dir="ltr"
              className="mt-3 text-[27px] font-black text-[#176ac8] sm:text-[36px]"
            >
              {formatUSD(JANUARY_HIGH)}
            </div>

            <div className="mt-2 text-[10px] text-slate-500">
              26 يناير 2026
            </div>

          </div>

          <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3 text-center sm:p-5">

            <div className="text-[11px] font-bold text-slate-500">
              السعر المرجعي
            </div>

            <div
              dir="ltr"
              className="mt-3 text-[27px] font-black text-[#102747] sm:text-[36px]"
            >
              {formatUSD(REFERENCE_PRICE)}
            </div>

            <div className="mt-2 text-[10px] text-slate-500">
              27 نوفمبر 2026
            </div>

          </div>

        </div>

        <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4 text-center">

          <div className="text-[11px] font-bold text-red-700">
            نسبة التراجع بين السعرين
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[32px] font-black tabular-nums text-red-700"
          >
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

                  <span className="mr-2 text-[10px] font-medium text-slate-500">
                    {point.label}
                  </span>

                </div>

                <span
                  dir="ltr"
                  className="text-[14px] font-black text-[#102747]"
                >
                  {formatUSD(point.value)}
                </span>

              </div>

              <div
                dir="ltr"
                className="h-8 overflow-hidden rounded-lg bg-[#edf2f7]"
              >

                <div
                  className="h-full rounded-lg"
                  style={{
                    width:
                      `${(point.value / 130) * 100}%`,
                    backgroundColor:
                      point.color,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

        <p className="mt-5 text-[11px] leading-7 text-slate-500">

          يعرض الرسم ثلاث نقاط سعرية تاريخية
          مختارة وليس السجل اليومي الكامل
          لتحركات الفضة. السعر المرجعي ليس
          سعراً لحظياً أو سعر إغلاق سنوي.

          {" "}

          المصادر:

          {" "}

          <SourceLink href={sources[7].url}>
            معهد الفضة
          </SourceLink>

          {" "}و{" "}

          <SourceLink href={sources[8].url}>
            Wall Street Journal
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
        "البنك أو المؤسسة",
        "سعر الأونصة",
        "الفترة المستهدفة",
        "تاريخ التوقع",
        "المصدر",
      ]}
      rows={bankForecasts.map((bank) => [
        <div key="name">
          <span dir="ltr">
            {bank.name}
          </span>

          <div className="mt-1 text-[10px] font-medium text-slate-500">
            {bank.country}
          </div>
        </div>,

        <span
          key="price"
          dir="ltr"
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
          المصدر
        </SourceLink>,
      ])}
      caption="جميع الأسعار بالدولار الأمريكي لكل أونصة تروي. لا تمثل المتوسطات السنوية أو الفصلية أهدافاً سعرية لنهاية العام. استطلاع Reuters مستقل عن توقعات البنوك."
    />
  );
}

/* =========================================================
   FORECAST COMPARISON CHART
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

              <span
                dir="ltr"
                className="text-[11px] font-black text-[#102747] sm:text-[13px]"
              >
                {bank.name}
              </span>

              <span
                dir="ltr"
                className="text-[14px] font-black tabular-nums text-[#102747]"
              >
                {formatUSD(bank.target, 0)}
              </span>

            </div>

            <div
              dir="ltr"
              className="h-8 overflow-hidden rounded-md bg-[#edf2f7]"
            >

              <div
                className="h-full rounded-md"
                style={{
                  width:
                    `${(bank.target / 100) * 100}%`,
                  backgroundColor:
                    bank.color,
                }}
              />

            </div>

          </div>

        ))}

      </div>

      <div className="mt-auto rounded-xl border border-[#dce6ef] bg-[#f1f5f9] p-4 text-center">

        <span className="text-[11px] font-bold text-slate-500">
          المتوسط الحسابي للعينة
        </span>

        <div
          dir="ltr"
          className="mt-2 text-[28px] font-black text-[#102747]"
        >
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
          title="توقعات متوسط أسعار 2027"
          description="ثلاثة بنوك – متوسط سعر الأونصة خلال العام"
          forecasts={annualForecasts}
          average={averageAnnualForecast}
        />

        <ForecastChart
          title="توقعات نهاية عام 2027"
          description="بنكان – أهداف سعرية لنهاية العام"
          forecasts={yearEndForecasts}
          average={averageYearEndForecast}
        />

      </div>

      <div className="mt-3 flex flex-col items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 text-center sm:flex-row sm:text-right">

        <div>

          <h4 className="text-[13px] font-black text-[#102747]">
            استطلاع Reuters لتوقعات المحللين
          </h4>

          <p className="mt-1 text-[11px] leading-6 text-slate-500">
            تقدير منشور لمتوسط أسعار الفضة خلال 2027
          </p>

        </div>

        <span
          dir="ltr"
          className="text-[28px] font-black text-[#176ac8]"
        >
          {formatUSD(reutersForecast)}
        </span>

      </div>

      <p className="mt-3 text-center text-[11px] leading-7 text-slate-500">

        تم استبعاد استطلاع Reuters والتوقعات
        الفصلية من حساب متوسطات البنوك
        لتجنب خلط الفترات الزمنية وتكرار
        توقعات المؤسسة نفسها.

      </p>

    </div>
  );
}

/* =========================================================
   POTENTIAL PRICE CHANGE
========================================================= */

function ForecastChangeTable() {
  return (
    <DataTable
      minWidth={560}
      headers={[
        "البنك",
        "السعر المرجعي",
        "هدف نهاية 2027",
        "التغير النظري",
      ]}
      rows={yearEndForecasts.map((bank) => {
        const change =
          calculateChange(bank.target);

        return [
          <span key="name" dir="ltr">
            {bank.name}
          </span>,

          <span key="reference" dir="ltr">
            {formatUSD(REFERENCE_PRICE)}
          </span>,

          <span
            key="target"
            dir="ltr"
            className="font-black text-[#176ac8]"
          >
            {formatUSD(bank.target)}
          </span>,

          <span
            key="change"
            dir="ltr"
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
      caption="التغيرات النظرية محسوبة انطلاقاً من السعر المرجعي التاريخي البالغ 43.99 دولاراً في 27 نوفمبر 2026. لا تشمل تكاليف التداول ولا تمثل عوائد مضمونة."
    />
  );
}

/* =========================================================
   INDIVIDUAL BANK ANALYSIS
========================================================= */

const bankAnalysis = [
  {
    name: "Bank of America",

    country: "الولايات المتحدة",

    target: "$70 / $75",

    period: "متوسط العام / متوسط الربعين الثاني والثالث",

    date: "16 نوفمبر 2026",

    description:
      "يربط البنك فرص تعافي الفضة بتحسن الظروف النقدية والاستثمارية واحتمال عودة العجز في سوق المعدن خلال 2027. ويعكس توقعه الفصلي احتمال ارتفاع الأسعار في منتصف العام مقارنة بمتوسط العام بأكمله.",

    source: sources[0].url,
  },
  {
    name: "Commerzbank",

    country: "ألمانيا",

    target: "$80",

    period: "نهاية 2027",

    date: "28 يوليو 2026",

    description:
      "خفض البنك تقديراته خلال يوليو بعد تراجع الفضة، لكنه احتفظ برؤية تفترض تعافياً على المدى الأطول. ويظل استمرار نقص المعروض وتحسن أداء المعادن الثمينة من العناصر المهمة في تقييم هذا الهدف.",

    source: sources[3].url,
  },
  {
    name: "UBS",

    country: "سويسرا",

    target: "$65",

    period: "نهاية 2027",

    date: "18 نوفمبر 2026",

    description:
      "يشير التقدير المنقول عن البنك خلال نوفمبر إلى إمكانية تعافي الفضة دون العودة بالضرورة إلى قمتها القياسية. ويأتي ضمن رؤية أوسع لمستقبل المعادن الثمينة وأسعار الذهب.",

    source: sources[2].url,
  },
  {
    name: "HSBC",

    country: "بريطانيا",

    target: "$68",

    period: "متوسط 2027",

    date: "14 مايو 2026",

    description:
      "يتبنى البنك رؤية تأخذ في الاعتبار احتمال تقلص عجز المعروض واستجابة بعض القطاعات الصناعية لارتفاع الأسعار عبر تقليل استهلاك الفضة أو استبدالها بمواد أخرى. ويجب مراعاة أن هذا التوقع صدر قبل تقلبات نوفمبر.",

    source: sources[4].url,
  },
  {
    name: "J.P. Morgan",

    country: "الولايات المتحدة",

    target: "$63",

    period: "متوسط 2027",

    date: "أغسطس 2026",

    description:
      "تشير أبحاث البنك إلى أهمية الظروف النقدية وتكاليف الاحتفاظ بالمعادن، إلى جانب حساسية الفضة المرتفعة للتغيرات في العرض والطلب والسيولة مقارنة بالذهب.",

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

              <h3
                dir="ltr"
                className="!m-0 text-right text-[14px] font-black leading-6 text-[#102747] sm:text-[21px]"
              >
                {bank.name}
              </h3>

              <div className="mt-1 text-[10px] font-bold leading-5 text-slate-500">
                {bank.country} | {bank.date}
              </div>

            </div>

            <div className="flex min-h-[85px] min-w-0 flex-col items-center justify-center rounded-lg border border-blue-100 bg-white px-2 py-3 text-center sm:min-h-0 sm:px-4">

              <div
                dir="ltr"
                className="whitespace-nowrap text-[19px] font-black text-[#176ac8] sm:text-[23px]"
              >
                {bank.target}
              </div>

              <div className="mt-1 text-[10px] font-bold leading-5 text-slate-500">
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
                الاطلاع على مصدر التوقع
              </SourceLink>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   HSBC FORECAST REVISION
========================================================= */

function ForecastRevisionChart() {
  const revisions = [
    {
      label: "التوقع السابق",
      date: "يناير 2026",
      value: 57,
      color: "#a5b5c5",
    },
    {
      label: "التوقع المعدل",
      date: "مايو 2026",
      value: 68,
      color: "#176ac8",
    },
  ];

  return (
    <div className="!my-7 rounded-[17px] border border-[#dce6ef] bg-white p-4 sm:p-6">

      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>

          <h3 className="text-[18px] font-black text-[#102747]">
            تغير توقعات HSBC لعام 2027
          </h3>

          <p className="mt-2 text-[11px] text-slate-500">
            متوسط سعر الأونصة السنوي
          </p>

        </div>

        <div
          dir="ltr"
          className="rounded-lg bg-blue-50 px-3 py-2 text-[20px] font-black text-[#176ac8]"
        >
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

                <span className="mr-2 text-[11px] text-slate-500">
                  {item.date}
                </span>

              </div>

              <span
                dir="ltr"
                className="text-[15px] font-black"
              >
                {formatUSD(item.value, 0)}
              </span>

            </div>

            <div
              dir="ltr"
              className="h-9 overflow-hidden rounded-lg bg-[#edf2f7]"
            >

              <div
                className="h-full rounded-lg"
                style={{
                  width:
                    `${(item.value / 100) * 100}%`,
                  backgroundColor:
                    item.color,
                }}
              />

            </div>

          </div>

        ))}

      </div>

      <p className="mt-5 text-[11px] leading-7 text-slate-500">

        المقارنة تخص توقعات متوسط السعر السنوي
        لعام 2027 الصادرة عن البنك في فترتين
        مختلفتين. ولا تمثل هذه النسبة تغيراً
        فعلياً في سعر الفضة بالسوق.

      </p>

    </div>
  );
}

/* =========================================================
   GLOBAL SILVER SUPPLY AND DEMAND
========================================================= */

const silverMarketData = [
  {
    year: "2021",
    deficit: 84,
  },
  {
    year: "2022",
    deficit: 254,
  },
  {
    year: "2023",
    deficit: 195,
  },
  {
    year: "2024",
    deficit: 124,
  },
  {
    year: "2025",
    deficit: 54,
  },
  {
    year: "2026E",
    deficit: 35,
  },
];

function SilverSupplyDemand() {
  const figures = [
    {
      label: "إجمالي المعروض",
      value: "1,045",
      unit: "مليون أونصة",
      color: "#647b91",
    },
    {
      label: "إجمالي الطلب",
      value: "1,081",
      unit: "مليون أونصة",
      color: "#176ac8",
    },
    {
      label: "الطلب الصناعي",
      value: "640",
      unit: "مليون أونصة",
      color: "#102747",
    },
    {
      label: "العجز المتوقع",
      value: "35",
      unit: "مليون أونصة",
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
              dir="ltr"
              style={{
                color: figure.color,
              }}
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
          العجز السنوي في سوق الفضة العالمي
        </h3>

        <p className="mt-2 text-[11px] leading-6 text-slate-500">
          مليون أونصة تروي – 2021 إلى 2026
        </p>

        <div
          dir="ltr"
          className="mt-8 flex h-[210px] items-end gap-2 border-b border-slate-300 px-1 sm:h-[260px] sm:gap-5"
        >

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
                  height:
                    `${(item.deficit / 280) * 85}%`,
                }}
              />

            </div>

          ))}

        </div>

        <div
          dir="ltr"
          className="mt-3 flex gap-2 px-1 sm:gap-5"
        >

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
              العجز التراكمي التقريبي 2021–2026
            </span>

            <span
              dir="ltr"
              className="text-[25px] font-black text-[#176ac8]"
            >
              746M oz
            </span>

          </div>

        </div>

        <p className="mt-4 text-[11px] leading-7 text-slate-500">

          المصدر: معهد الفضة وMetals Focus،
          مراجعة نوفمبر 2026. بيانات عام 2026
          تقديرية. قد تختلف المجاميع بسبب
          التقريب في البيانات المنشورة.

          {" "}

          <SourceLink href={sources[7].url}>
            التقرير الأصلي
          </SourceLink>

        </p>

      </div>

    </div>
  );
}

/* =========================================================
   SUPPLY AND DEMAND COMPARISON TABLE
========================================================= */

function SupplyDemandTable() {
  const rows = [
    ["إنتاج المناجم", "839", "834"],
    ["إعادة التدوير", "198", "210"],
    ["إجمالي المعروض", "1,078", "1,045"],
    ["الطلب الصناعي", "657", "640"],
    ["المجوهرات", "189", "148"],
    ["السبائك والعملات", "219", "215"],
    ["إجمالي الطلب", "1,132", "1,081"],
    ["عجز السوق", "54", "35"],
  ];

  return (
    <DataTable
      minWidth={340}
      headers={[
        "المؤشر",
        "2025",
        "2026 تقديري",
      ]}
      rows={rows.map((row) => [
        row[0],
        <span key="2025" dir="ltr">
          {row[1]}
        </span>,
        <span
          key="2026"
          dir="ltr"
          className="font-black text-[#176ac8]"
        >
          {row[2]}
        </span>,
      ])}
      caption="جميع الكميات بملايين أونصات تروي. يعرض الجدول مؤشرات مختارة من بيانات معهد الفضة وMetals Focus وليس جميع بنود العرض والطلب."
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

  return (
    <div className="!my-7 rounded-[17px] border border-[#dce6ef] bg-white p-4 sm:p-6">

      <h3 className="text-[18px] font-black leading-8 text-[#102747]">
        توزيع الطلب الصناعي المتوقع في 2026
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
              strokeDasharray={
                `${(otherShare / 100) * 289.0265} 289.0265`
              }
            />

            <circle
              cx="60"
              cy="60"
              r="46"
              fill="none"
              stroke="#94a9bd"
              strokeWidth="17"
              strokeDasharray={
                `${(solarShare / 100) * 289.0265} 289.0265`
              }
              strokeDashoffset={
                -(otherShare / 100) * 289.0265
              }
            />

          </svg>

          <div className="relative text-center">

            <div
              dir="ltr"
              className="text-[34px] font-black text-[#102747]"
            >
              640
            </div>

            <div className="text-[10px] font-bold text-slate-500">
              مليون أونصة
            </div>

          </div>

        </div>

        <div className="w-full flex-1 space-y-3">

          <div className="rounded-xl border border-blue-100 bg-[#f1f6fc] p-3">

            <div className="flex items-center justify-between gap-2">

              <span className="flex items-center gap-2 text-[12px] font-black text-[#102747]">

                <span className="h-3 w-3 rounded-sm bg-[#176ac8]" />

                الصناعات الأخرى

              </span>

              <span
                dir="ltr"
                className="text-[19px] font-black text-[#176ac8]"
              >
                {formatNumber(otherShare, 1)}%
              </span>

            </div>

            <p className="mt-2 text-[11px] leading-6 text-slate-500">
              نحو 492 مليون أونصة
            </p>

          </div>

          <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3">

            <div className="flex items-center justify-between gap-2">

              <span className="flex items-center gap-2 text-[12px] font-black text-[#102747]">

                <span className="h-3 w-3 rounded-sm bg-[#94a9bd]" />

                الخلايا الشمسية

              </span>

              <span
                dir="ltr"
                className="text-[19px] font-black text-[#647b91]"
              >
                {formatNumber(solarShare, 1)}%
              </span>

            </div>

            <p className="mt-2 text-[11px] leading-6 text-slate-500">
              نحو 148 مليون أونصة
            </p>

          </div>

        </div>

      </div>

      <p className="text-[11px] leading-7 text-slate-500">

        تقديرات مبنية على بيانات معهد الفضة
        الصادرة في نوفمبر 2026. تم اشتقاق
        استهلاك قطاع الطاقة الشمسية من
        الفرق بين إجمالي الطلب الصناعي
        والطلب الصناعي خارج القطاع الشمسي.

      </p>

    </div>
  );
}

/* =========================================================
   INDUSTRIAL APPLICATIONS
========================================================= */

const industrialApplications = [
  {
    number: "01",
    title: "الطاقة الشمسية",
    description:
      "تستخدم الفضة في الخلايا الكهروضوئية، إلا أن ارتفاع تكلفتها يشجع المصنّعين على خفض كميات المعدن المستخدمة وتطوير بدائل تقنية.",
    icon: "solar",
  },
  {
    number: "02",
    title: "السيارات الكهربائية",
    description:
      "تدخل الفضة في بعض الأنظمة الكهربائية والإلكترونية ومكونات الشحن، ما يجعل نمو البنية التحتية الكهربائية أحد محركات الطلب المحتملة.",
    icon: "car",
  },
  {
    number: "03",
    title: "الذكاء الاصطناعي",
    description:
      "يدعم توسع مراكز البيانات والأنظمة الإلكترونية الطلب على المواد عالية التوصيل، لكن مساهمته المباشرة في استهلاك الفضة تظل محدودة نسبياً.",
    icon: "chip",
  },
  {
    number: "04",
    title: "الإلكترونيات والاتصالات",
    description:
      "تستفيد العديد من المكونات الكهربائية من خصائص الفضة في التوصيل، ما يربط جزءاً من الطلب العالمي بدورة التصنيع والتطور التكنولوجي.",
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
    factor: "الفائدة الأمريكية",
    bullish: "انخفاض العوائد الحقيقية",
    bearish: "استمرار التشديد النقدي",
  },
  {
    factor: "الدولار الأمريكي",
    bullish: "ضعف الدولار",
    bearish: "ارتفاع الدولار",
  },
  {
    factor: "النمو الصناعي",
    bullish: "تعافي التصنيع العالمي",
    bearish: "الركود وتراجع الإنتاج",
  },
  {
    factor: "الطاقة الشمسية",
    bullish: "زيادة الاستهلاك الإجمالي",
    bearish: "تقليل استخدام الفضة والاستبدال",
  },
  {
    factor: "المعروض العالمي",
    bullish: "استمرار نقص المعروض",
    bearish: "ارتفاع الإنتاج وإعادة التدوير",
  },
  {
    factor: "الصناديق الاستثمارية",
    bullish: "عودة التدفقات إلى الفضة",
    bearish: "عمليات بيع واسعة",
  },
  {
    factor: "أسعار الذهب",
    bullish: "تعافي المعادن الثمينة",
    bearish: "تصحيح الذهب واتساع نسبة الذهب للفضة",
  },
];

function EconomicFactorsTable() {
  return (
    <DataTable
      minWidth={520}
      headers={[
        "العامل",
        "يدعم ارتفاع الفضة",
        "يضغط على الفضة",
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
      caption="العوامل السابقة توضح العلاقات الاقتصادية المحتملة، وقد تتغير آثارها بحسب الظروف السائدة في السوق."
    />
  );
}

/* =========================================================
   GOLD SILVER RATIO
========================================================= */

function GoldSilverRatioFormula() {
  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-[#f1f5f9]">

      <div className="border-b border-[#dce6ef] bg-gradient-to-l from-[#102747] to-[#3b5268] p-5 text-center text-white">

        <h3 className="text-[18px] font-black sm:text-[23px]">
          نسبة الذهب إلى الفضة
        </h3>

        <p
          dir="ltr"
          className="mt-2 text-[12px] font-bold text-slate-300"
        >
          Gold / Silver Ratio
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
              سعر أونصة الذهب
            </div>

            <div
              dir="ltr"
              className="mt-3 text-[27px] font-black text-[#967020] sm:text-[34px]"
            >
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
              سعر أونصة الفضة النظري
            </div>

            <div
              dir="ltr"
              className="mt-3 text-[27px] font-black text-[#475569] sm:text-[34px]"
            >
              $64.29
            </div>

          </div>

        </div>

        <div className="mt-4 rounded-xl border border-blue-100 bg-white p-4 text-center">

          <div
            dir="ltr"
            className="text-[20px] font-black tabular-nums text-[#102747] sm:text-[27px]"
          >
            $4,500 ÷ 70 = $64.29
          </div>

          <p className="mt-3 text-[11px] leading-6 text-slate-500">
            مثال افتراضي عند نسبة ذهب إلى فضة تبلغ 70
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
        "سعر الذهب",
        ...ratios.map(
          (ratio) => `نسبة ${ratio}`
        ),
      ]}
      rows={goldPrices.map((goldPrice) => [
        <span
          key="gold"
          dir="ltr"
          className="font-black text-[#967020]"
        >
          {formatUSD(goldPrice, 0)}
        </span>,

        ...ratios.map((ratio) => (

          <span
            key={ratio}
            dir="ltr"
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
      caption="جميع القيم افتراضية لأغراض التحليل، ومشتقة من قسمة سعر أونصة الذهب على نسبة الذهب إلى الفضة. لا تمثل توقعات مستقلة أو أهدافاً صادرة عن البنوك."
    />
  );
}

/* =========================================================
   GOLD AND SILVER RESEARCH CTA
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
          alt="توقعات أسعار الذهب 2027"
          loading="lazy"
          className="!m-0 !h-full !w-full object-cover"
        />

      </div>

      <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">

        <div className="text-[11px] font-black text-[#176ac8]">
          تقرير مرتبط من أبحاث بروكر العرب
        </div>

        <h3 className="mt-2 text-[17px] font-black leading-8 text-[#102747] group-hover:text-[#176ac8] sm:text-[20px]">
          توقعات أسعار الذهب 2027: أبرز توقعات البنوك العالمية
        </h3>

        <p className="mt-2 text-[12px] leading-7 text-slate-500">
          تعرف على توقعات الذهب والعوامل الاقتصادية
          التي قد تؤثر بصورة مباشرة أو غير مباشرة
          في مستقبل أسعار الفضة.
        </p>

        <span className="mt-3 text-[12px] font-black text-[#176ac8]">
          اقرأ التقرير الكامل ←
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
    name: "السيناريو الصعودي",
    range: "$80 – $100",
    description:
      "سيناريو تحليلي يفترض اجتماع عدة عوامل داعمة للفضة خلال 2027.",
    factors: [
      "انخفاض العوائد الحقيقية الأمريكية.",
      "تعافي الطلب الاستثماري والصناعي.",
      "عودة التدفقات إلى صناديق الفضة.",
      "ضيق المعروض وارتفاع أسعار الذهب.",
    ],
    color: "#15803d",
    background: "#f3faf5",
    border: "#cde8d5",
  },
  {
    name: "السيناريو الأساسي",
    range: "$60 – $80",
    description:
      "نطاق تحليلي مسترشد بمعظم التقديرات المصرفية التي يتناولها التقرير.",
    factors: [
      "تعافٍ تدريجي في أسعار المعادن.",
      "استمرار الطلب الصناعي بوتيرة متفاوتة.",
      "تغير تدريجي في السياسة النقدية.",
      "استمرار التقلبات خلال العام.",
    ],
    color: "#176ac8",
    background: "#f2f7fd",
    border: "#cfdef0",
  },
  {
    name: "السيناريو الهبوطي",
    range: "$35 – $50",
    description:
      "افتراض تحليلي لاختبار أثر استمرار الضغوط الاقتصادية والمالية.",
    factors: [
      "استمرار ارتفاع الفائدة والدولار.",
      "ضعف النمو الصناعي العالمي.",
      "تزايد استبدال الفضة بمواد أخرى.",
      "خروج الأموال من صناديق المعادن.",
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
                style={{
                  color: scenario.color,
                }}
              >
                {scenario.name}
              </h3>

              <div
                dir="ltr"
                className="my-5 rounded-xl bg-white/80 p-3 text-center text-[25px] font-black tabular-nums"
                style={{
                  color: scenario.color,
                }}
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
                        backgroundColor:
                          scenario.color,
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

        السيناريوهات من إعداد فريق أبحاث
        بروكر العرب لأغراض تحليلية، وليست
        أهدافاً مصرفية أو نتائج نموذج احتمالي
        إحصائي. ولا تستبعد مستويات سعرية
        خارج النطاقات المذكورة.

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
        "سعر أونصة الفضة",
        "التغير من السعر المرجعي",
      ]}
      rows={targets.map((target) => [
        <span
          key="target"
          dir="ltr"
          className="text-[15px] font-black text-[#102747]"
        >
          {formatUSD(target)}
        </span>,

        <span
          key="change"
          dir="ltr"
          className="font-black text-[#176ac8]"
        >
          +{formatNumber(
            calculateChange(target),
            1
          )}%
        </span>,
      ])}
      caption="تمثل القيم مستويات حسابية للمقارنة انطلاقاً من 43.99 دولاراً للأونصة، وليست أهدافاً فنية أو توصيات تداول."
    />
  );
}

/* =========================================================
   ARAB SILVER MARKETS
========================================================= */

/*
  Illustrative nominal rates for currencies
  with relatively stable US dollar arrangements.

  No fixed 2027 forecasts are made for currencies
  with variable exchange rates.
*/

const localMarkets = [
  {
    country: "السعودية",
    flag: "🇸🇦",
    currency: "ريال سعودي",
    code: "SAR",
    rate: 3.75,
  },
  {
    country: "الإمارات",
    flag: "🇦🇪",
    currency: "درهم إماراتي",
    code: "AED",
    rate: 3.6725,
  },
  {
    country: "قطر",
    flag: "🇶🇦",
    currency: "ريال قطري",
    code: "QAR",
    rate: 3.64,
  },
  {
    country: "البحرين",
    flag: "🇧🇭",
    currency: "دينار بحريني",
    code: "BHD",
    rate: 0.376,
  },
  {
    country: "عُمان",
    flag: "🇴🇲",
    currency: "ريال عماني",
    code: "OMR",
    rate: 0.3845,
  },
  {
    country: "الأردن",
    flag: "🇯🇴",
    currency: "دينار أردني",
    code: "JOD",
    rate: 0.709,
  },
];

const LOCAL_REFERENCE_PRICE = 70;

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
        "سعر الأونصة",
        "غرام فضة 999",
        "غرام فضة 925",
        "كيلو فضة 999",
      ]}
      rows={targets.map((target) => [
        <span
          key="ounce"
          dir="ltr"
          className="font-black text-[#176ac8]"
        >
          {formatUSD(target, 0)}
        </span>,

        <span key="999" dir="ltr">
          {formatUSD(
            calculateSilverGram(
              target,
              0.999
            )
          )}
        </span>,

        <span key="925" dir="ltr">
          {formatUSD(
            calculateSilverGram(
              target,
              0.925
            )
          )}
        </span>,

        <span
          key="kilo"
          dir="ltr"
          className="font-black text-[#102747]"
        >
          {formatUSD(
            calculateSilverKilo(
              target,
              0.999
            )
          )}
        </span>,
      ])}
      caption="القيم بالدولار الأمريكي وتعبر عن القيمة النظرية لمحتوى الفضة وفق درجة النقاء، دون المصنعية والضرائب وهوامش التجار."
    />
  );
}

function ArabSilverPricesTable() {
  return (
    <DataTable
      minWidth={590}
      headers={[
        "الدولة",
        "العملة",
        "غرام 999",
        "غرام 925",
        "كيلو 999",
      ]}
      rows={localMarkets.map((market) => [
        <span key="country" className="whitespace-nowrap">

          <span className="ml-2">
            {market.flag}
          </span>

          {market.country}

        </span>,

        market.currency,

        <span
          key="999"
          dir="ltr"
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

        <span key="925" dir="ltr">
          {formatNumber(
            calculateSilverGram(
              LOCAL_REFERENCE_PRICE,
              0.925,
              market.rate
            )
          )}
        </span>,

        <span
          key="kilo"
          dir="ltr"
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
      caption="الأسعار محسوبة عند سيناريو افتراضي قدره 70 دولاراً للأونصة، باستخدام أسعار صرف اسمية تقريبية وليست أسعار صرف متوقعة لعام 2027. لا تشمل المصنعية والضرائب."
    />
  );
}

function GulfSilverCountryCards() {
  const countries = [
    localMarkets[0],
    localMarkets[1],
  ];

  return (
    <div className="!my-7 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {countries.map((market) => (

        <div
          key={market.code}
          className="overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#f1f5f9] p-4">

            <img
              src={`https://flagcdn.com/${market.code === "SAR" ? "sa" : "ae"}.svg`}
              alt={`علم ${market.country}`}
              loading="lazy"
              className="!m-0 !h-8 !w-12 shrink-0 rounded-sm object-cover"
            />

            <h3 className="text-[15px] font-black text-[#102747]">
              توقعات الفضة في {market.country} 2027
            </h3>

          </div>

          <div className="space-y-2.5 p-3 sm:space-y-3 sm:p-4">

            {[60, 70, 80].map((target) => (

              <div
                key={target}
                className="grid grid-cols-2 items-stretch gap-0 rounded-lg border border-slate-100 bg-[#f8fafc] p-3 sm:flex sm:items-center sm:justify-between sm:gap-3"
              >

                {/* GLOBAL SILVER PRICE */}

                <div className="flex min-w-0 flex-col items-center justify-center border-l border-[#dce6ef] pl-2 text-center sm:block sm:border-0 sm:pl-0 sm:text-right">

                  <div
                    dir="ltr"
                    className="text-[23px] font-black leading-8 tabular-nums text-[#102747] sm:text-[12px]"
                  >
                    {formatUSD(target, 0)}
                  </div>

                  <div className="mt-1 text-[11px] font-medium leading-5 text-slate-600 sm:text-[10px] sm:font-normal sm:text-slate-500">
                    سعر الأونصة العالمي
                  </div>

                </div>

                {/* LOCAL SILVER PRICE */}

                <div className="flex min-w-0 flex-col items-center justify-center pr-2 text-center sm:block sm:pr-0 sm:text-left">

                  <div
                    dir="ltr"
                    className="text-[23px] font-black leading-8 tabular-nums text-[#176ac8] sm:text-[17px]"
                  >
                    {formatNumber(
                      calculateSilverKilo(
                        target,
                        0.999,
                        market.rate
                      ),
                      0
                    )}
                  </div>

                  <div className="mt-1 text-[11px] font-medium leading-5 text-slate-600 sm:text-[10px] sm:font-normal sm:text-slate-500">
                    {market.currency} / كيلو 999
                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      ))}

    </div>
  );
}

function SilverPriceFormula() {
  return (
    <div className="!my-7 rounded-[16px] border border-[#dce6ef] bg-[#f1f5f9] p-4 text-center sm:p-6">

      <h3 className="text-[17px] font-black text-[#102747] sm:text-[21px]">
        كيف تحسب سعر غرام الفضة في بلدك؟
      </h3>

      <div className="my-4 rounded-xl border border-slate-200 bg-white p-4 text-[15px] font-black leading-9 text-[#102747] sm:text-[18px]">

        سعر الأونصة ÷ 31.1034768
        × نسبة النقاء × سعر صرف الدولار

      </div>

      <p className="text-[12px] leading-7 text-slate-500">

        استخدم نسبة 0.999 للفضة عيار 999،
        ونسبة 0.925 للفضة عيار 925.
        ولحساب قيمة الكيلو اضرب سعر
        الغرام في 1,000.

      </p>

    </div>
  );
}

/* =========================================================
   GOLD VS SILVER
========================================================= */

function GoldSilverComparisonTable() {
  const rows = [
    [
      "طبيعة الطلب",
      "استثماري واحتياطيات ومجوهرات",
      "صناعي واستثماري ومجوهرات",
    ],
    [
      "التقلبات السعرية",
      "أقل نسبياً في ظروف عديدة",
      "أعلى نسبياً",
    ],
    [
      "الارتباط بالنمو الصناعي",
      "أقل مباشرة",
      "أكثر مباشرة",
    ],
    [
      "مشتريات البنوك المركزية",
      "عامل مهم في الطلب",
      "ليست محركاً مماثلاً",
    ],
    [
      "تكلفة شراء الأونصة",
      "مرتفعة نسبياً",
      "منخفضة نسبياً",
    ],
    [
      "حجم التخزين لقيمة مالية متساوية",
      "أقل",
      "أكبر",
    ],
    [
      "المخاطر",
      "تقلبات نقدية واستثمارية",
      "تقلبات نقدية وصناعية واستثمارية",
    ],
  ];

  return (
    <DataTable
      minWidth={480}
      headers={[
        "وجه المقارنة",
        "الذهب XAUUSD",
        "الفضة XAGUSD",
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
      caption="مقارنة عامة لخصائص المعدنين وليست توصية بتفضيل أحدهما. قد تتغير درجة التقلب والارتباط مع تطورات الأسواق."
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
    "راجع مواصفات تداول المعادن وحسابات التداول والسبريد والرافعة المالية.",

  xs:
    "تعرف على أدوات المعادن المتاحة وأنواع الحسابات وشروط التداول لدى XS.",

  icmarkets:
    "قارن حسابات التداول وتكاليف التنفيذ ومواصفات عقود المعادن.",

  oneroyal:
    "اطلع على مواصفات تداول الذهب والفضة والحسابات والتراخيص المالية.",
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
        "Silver forecast article brokers:",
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
      "Silver article broker request failed:",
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
   BROKER COMMERCIAL PLACEMENT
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

      <div className="bg-gradient-to-l from-[#102747] to-[#3a526a] px-4 py-4 text-white sm:px-6 sm:py-5">

        <span className="text-[11px] font-black text-slate-300">
          دليل شركات تداول المعادن
        </span>

        <h3 className="mt-2 text-[17px] font-black leading-8 sm:text-[25px] sm:leading-9">
          شركات تداول الفضة XAGUSD
        </h3>

        <p className="mt-2 text-[11px] leading-6 text-slate-200 sm:text-[13px] sm:leading-7">
          قارن الحسابات والتراخيص وتكاليف تداول الفضة قبل اختيار الوسيط المناسب.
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
            href={`/brokers/${broker.slug}`}
            className="flex h-[78px] min-w-0 flex-1 items-center justify-center overflow-hidden"
          >

            {broker.logo ? (

              <div className="relative flex h-[78px] w-full items-center justify-center">

                <img
                  src={broker.logo}
                  alt={`شعار شركة ${name}`}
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

              <span
                dir="ltr"
                className="text-[19px] font-black text-[#102747]"
              >
                {name}
              </span>

            )}

          </Link>

          {/* RATING */}

          <div className="flex h-[57px] w-[76px] shrink-0 flex-col items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc]">

            <div
              dir="ltr"
              className="flex items-center justify-center gap-1"
            >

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
              من 5
            </span>

          </div>

        </div>

        {/* ACTION BUTTONS */}

        <div className="mt-1.5 grid grid-cols-2 gap-2">

          {accountUrl && (

            <a
              href={accountUrl}
              target="_blank"
              rel="noopener noreferrer sponsored nofollow"
              className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black text-white transition hover:bg-[#1058a9]"
            >
              فتح حساب
            </a>

          )}

          <Link
            href={`/brokers/${broker.slug}`}
            className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black text-[#176ac8] ${
              !accountUrl ? "col-span-2" : ""
            }`}
          >
            تقييم الشركة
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
                href={`/brokers/${broker.slug}`}
                className="flex h-[90px] w-full items-center justify-center overflow-hidden sm:h-[115px] lg:h-[130px]"
              >

                {broker.logo ? (

                  <img
                    src={broker.logo}
                    alt={`شعار شركة ${name}`}
                    loading="lazy"
                    className="!m-0 !block !h-full !w-full !max-w-none !rounded-none object-contain"
                    style={{
                      transform: "scale(1.65)",
                    }}
                  />

                ) : (

                  <span
                    dir="ltr"
                    className="text-center text-[20px] font-black text-[#102747]"
                  >
                    {name}
                  </span>

                )}

              </Link>

              {/* BROKER NAME */}

              <div
                dir="ltr"
                className="mt-1 text-center text-[14px] font-black text-[#102747] sm:text-[17px]"
              >
                {name}
              </div>

              {/* RATING */}

              <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-[#edf4fc] px-2 py-3">

                <span className="text-[19px] text-amber-500 sm:text-[22px]">
                  ★
                </span>

                <span
                  dir="ltr"
                  className="text-[23px] font-black leading-none tabular-nums text-[#176ac8] sm:text-[29px]"
                >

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

                <span
                  dir="ltr"
                  className="rounded-md border border-slate-200 bg-[#f1f5f9] px-2 py-1 text-[10px] font-black text-[#475569]"
                >
                  XAGUSD
                </span>

                <span className="rounded-md border border-blue-100 bg-blue-50 px-2 py-1 text-[10px] font-bold text-[#176ac8]">
                  المعادن
                </span>

              </div>

              {/* DESCRIPTION */}

              <p className="my-4 flex-1 text-center text-[11px] leading-6 text-slate-600 sm:text-[12px] sm:leading-7">
                {brokerDescriptions[broker.slug]}
              </p>

              {/* BUTTONS */}

              <div className="mt-auto grid grid-cols-1 gap-2">

                {accountUrl && (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[42px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black text-white transition hover:bg-[#1058a9]"
                  >
                    فتح حساب
                  </a>

                )}

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex min-h-[40px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[11px] font-black text-[#176ac8] transition hover:bg-blue-50"
                >
                  تقييم الشركة
                </Link>

              </div>

            </div>

          );
        })}

      </div>

      {/* DISCLOSURE */}

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        الشركات المعروضة جزء من دليل بروكر العرب،
        ولا تمثل ترتيباً لأفضل شركات تداول الفضة.
        قد يحصل الموقع على عمولات من بعض روابط
        الإحالة. تحقق من توفر الأداة المالية
        والتراخيص لدى الكيان القانوني الذي يقدم
        الخدمة في بلدك. تداول عقود الفروقات
        ينطوي على مخاطر مرتفعة.

      </div>

    </aside>
  );
}

/* =========================================================
   SECOND COMMERCIAL PLACEMENT
========================================================= */

function SilverTradingCTA() {
  return (
    <aside className="!my-7 rounded-[17px] border border-[#dce6ef] bg-[#f1f6fc] p-4 sm:p-6">

      <span className="text-[11px] font-black text-[#176ac8]">
        مقارنات بروكر العرب
      </span>

      <h3 className="mt-2 text-[18px] font-black leading-9 text-[#102747] sm:text-[23px]">
        قارن تكاليف تداول الفضة قبل اختيار الوسيط
      </h3>

      <p className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

        تختلف تكاليف تداول المعادن بحسب
        السبريد والعمولات ورسوم التبييت
        ونوع الحساب وحجم العقد. استخدم
        صفحات المقارنة لدراسة شروط
        الوسطاء قبل اتخاذ قرارك.

      </p>

      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">

        <Link
          href={LINKS.compare}
          className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#176ac8] px-3 text-center text-[12px] font-black text-white hover:bg-[#1058a9]"
        >
          مقارنة شركات التداول ←
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-3 text-center text-[12px] font-black text-[#176ac8] hover:bg-blue-50"
        >
          مقارنة حسابات التداول ←
        </Link>

        <Link
          href={LINKS.lowestSpreads}
          className="flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-center text-[12px] font-black text-[#102747] hover:border-[#176ac8]"
        >
          أقل شركات التداول سبريد
        </Link>

        <Link
          href={LINKS.licenses}
          className="flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-center text-[12px] font-black text-[#102747] hover:border-[#176ac8]"
        >
          التحقق من تراخيص الشركات
        </Link>

      </div>

    </aside>
  );
}

/* =========================================================
   TRADING TOOLS
========================================================= */

function SilverTradingTools() {
  const tools = [
    {
      title: "حاسبة أرباح التداول",
      description:
        "احسب الأرباح والخسائر المحتملة وفق سعر الدخول والخروج وحجم الصفقة.",
      href: LINKS.profitCalculator,
      icon: "$",
    },
    {
      title: "حاسبة حجم العقد",
      description:
        "حدد حجم المركز المالي وفق رأس المال والمسافة إلى وقف الخسارة.",
      href: LINKS.lotSizeCalculator,
      icon: "LOT",
    },
    {
      title: "حاسبة المخاطر",
      description:
        "تعرف على حجم الخسارة المحتملة قبل تنفيذ الصفقة.",
      href: LINKS.riskCalculator,
      icon: "%",
    },
    {
      title: "حاسبة الهامش",
      description:
        "احسب الهامش المطلوب لفتح مركز مالي وفق الرافعة المستخدمة.",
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

            <span
              dir="ltr"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[15px] font-black text-[#176ac8]"
            >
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
                استخدم الحاسبة ←
              </span>

            </div>

          </Link>

        ))}

      </div>

      <p className="mt-3 text-center text-[11px] leading-6 text-slate-500">

        تأكد من أن الحاسبة تدعم الأداة
        المالية المستخدمة ومن إدخال
        حجم العقد الصحيح وفق مواصفات
        الوسيط.

      </p>

      <Link
        href={LINKS.tools}
        className="mt-4 flex min-h-[42px] items-center justify-center rounded-lg border border-blue-200 bg-[#f1f6fc] px-4 text-center text-[12px] font-black text-[#176ac8] hover:bg-blue-100"
      >
        عرض جميع أدوات التداول ←
      </Link>

    </div>
  );
}

/* =========================================================
   RELATED RESEARCH
========================================================= */

function RelatedSilverResearch() {
  const articles = [
    {
      title:
        "كيف تؤثر بيانات التضخم الأمريكية على الذهب؟",

      description:
        "تعرف على العلاقة بين التضخم والعوائد الحقيقية وتحركات المعادن الثمينة.",

      href: LINKS.inflationGold,

      image:
        "/articles/us-inflation-impact-on-gold.webp",
    },
    {
      title:
        "كيف يتفاعل الذهب مع قرارات الفيدرالي الأمريكي؟",

      description:
        "تحليل دور السياسة النقدية في حركة المعادن المسعرة بالدولار.",

      href: LINKS.fedGold,

      image:
        "/articles/gold-reaction-fed-decisions.webp",
    },
    {
      title:
        "أكبر انهيارات أسعار الذهب عبر التاريخ",

      description:
        "تعرف على أسباب التصحيحات الحادة والدروس المستفادة من تحركات المعادن.",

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
              أبحاث الأسواق والمعادن
            </span>

            <h3 className="mt-2 text-[14px] font-black leading-7 text-[#102747] group-hover:text-[#176ac8]">
              {article.title}
            </h3>

            <p className="mt-3 flex-1 text-[11px] leading-7 text-slate-500">
              {article.description}
            </p>

            <span className="mt-4 text-[11px] font-black text-[#176ac8]">
              اقرأ التقرير ←
            </span>

          </div>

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
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-l from-[#102747] to-[#344d66] p-5 text-white sm:p-6">

        <div className="text-[11px] font-bold text-slate-300">
          Broker Alarab Research
        </div>

        <h3 className="mt-2 text-[20px] font-black leading-9 sm:text-[25px]">
          النظرة البحثية للفضة خلال 2027
        </h3>

      </div>

      <div className="p-4 sm:p-6">

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="rounded-xl border border-blue-100 bg-[#f1f6fc] p-4 text-center">

            <div className="text-[11px] font-bold text-slate-500">
              متوسط توقعات البنوك السنوية
            </div>

            <div
              dir="ltr"
              className="mt-3 text-[30px] font-black text-[#176ac8]"
            >
              {formatUSD(averageAnnualForecast)}
            </div>

            <div className="mt-2 text-[10px] text-slate-500">
              ثلاثة بنوك
            </div>

          </div>

          <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-4 text-center">

            <div className="text-[11px] font-bold text-slate-500">
              نطاق أهداف نهاية العام
            </div>

            <div
              dir="ltr"
              className="mt-3 text-[30px] font-black text-[#102747]"
            >
              $65–$80
            </div>

            <div className="mt-2 text-[10px] text-slate-500">
              UBS وCommerzbank
            </div>

          </div>

        </div>

        <div className="mt-4 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4">

          <h4 className="text-[14px] font-black text-[#102747]">
            أهم المؤشرات التي تستحق المتابعة
          </h4>

          <ul className="mt-4 space-y-3">

            {[
              "اتجاه أسعار الفائدة والعوائد الحقيقية الأمريكية.",
              "تغير حجم العجز العالمي في معروض الفضة.",
              "الطلب الصناعي، وخصوصاً خارج الطاقة الشمسية.",
              "عودة أو استمرار خروج الاستثمارات من صناديق الفضة.",
              "اتجاه الذهب وتغير نسبة الذهب إلى الفضة.",
            ].map((item, index) => (

              <li
                key={item}
                className="flex items-start gap-3 text-[12px] leading-7 text-slate-600"
              >

                <span
                  dir="ltr"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[11px] font-black text-[#176ac8]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {item}

              </li>

            ))}

          </ul>

        </div>

        <p className="mt-5 text-[12px] leading-8 text-slate-600 sm:text-[13px]">

          تشير التقديرات المتاحة إلى إمكانية
          تعافي الفضة من مستويات نوفمبر 2026،
          لكن التباين بين التوقعات وارتفاع
          حساسية المعدن للظروف الاقتصادية
          يجعلان متابعة البيانات الفعلية
          أكثر أهمية من الاعتماد على هدف
          سعري منفرد.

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
      "ما توقعات أسعار الفضة لعام 2027؟",

    answer:
      "تتراوح توقعات متوسط السعر السنوي بين 63 و70 دولاراً للأونصة ضمن عينة البنوك التي يغطيها التقرير، بينما تتراوح أهداف نهاية العام بين 65 و80 دولاراً لدى UBS وCommerzbank. وقد تتغير هذه التقديرات مع تطورات الأسواق.",
  },
  {
    question:
      "هل سترتفع أسعار الفضة في عام 2027؟",

    answer:
      "تشير عدة توقعات مصرفية إلى إمكانية ارتفاع الفضة مقارنة بالمستويات السعرية المسجلة في أواخر نوفمبر 2026. لكن تحقق هذا التعافي يعتمد على أسعار الفائدة والدولار والطلب الصناعي والاستثماري والمعروض العالمي.",
  },
  {
    question:
      "هل يمكن أن تصل الفضة إلى 100 دولار للأونصة؟",

    answer:
      "سبق أن تجاوزت الفضة مستوى 100 دولار خلال يناير 2026. وقد يصبح هذا المستوى ممكناً مجدداً في ظروف صعودية قوية، لكنه لا يمثل الهدف الأساسي في توقعات البنوك التي يتناولها هذا التقرير.",
  },
  {
    question:
      "كم يتوقع أن يبلغ سعر كيلو الفضة في 2027؟",

    answer:
      "إذا بلغ سعر الأونصة 70 دولاراً، فإن القيمة النظرية لكيلو الفضة بدرجة نقاء 999 تبلغ نحو 2,248 دولاراً أمريكياً، قبل المصنعية والضرائب وهوامش البيع.",
  },
  {
    question:
      "ما الفرق بين الفضة عيار 999 والفضة عيار 925؟",

    answer:
      "تحتوي الفضة عيار 999 على نحو 99.9% من الفضة النقية، بينما تحتوي الفضة عيار 925 على 92.5% من الفضة. وتستخدم الأخيرة بصورة واسعة في صناعة المجوهرات نظراً لخصائصها العملية.",
  },
  {
    question:
      "هل نقص المعروض يؤدي دائماً إلى ارتفاع الفضة؟",

    answer:
      "لا. يمكن تعويض العجز من المخزونات المتاحة فوق سطح الأرض، كما قد تتأثر الأسعار بعمليات بيع الصناديق الاستثمارية وقوة الدولار وتغير أسعار الفائدة، حتى عندما يسجل السوق عجزاً في المعروض.",
  },
  {
    question:
      "كيف تؤثر أسعار الذهب على الفضة؟",

    answer:
      "يشترك المعدنان في عدد من العوامل النقدية والاستثمارية، لكن الفضة أكثر ارتباطاً بالطلب الصناعي. ويمكن استخدام نسبة الذهب إلى الفضة لدراسة العلاقة السعرية بينهما دون افتراض أنها ثابتة.",
  },
  {
    question:
      "أيهما أفضل للاستثمار في 2027، الذهب أم الفضة؟",

    answer:
      "يعتمد الاختيار على أهداف المستثمر وقدرته على تحمل المخاطر. تتميز الفضة عادة بتقلبات أكبر وتأثر أقوى بالدورة الصناعية، بينما يرتبط الذهب بصورة أكبر بالطلب الاستثماري والاحتياطيات الرسمية.",
  },
  {
    question:
      "ما الفرق بين شراء الفضة وتداول XAGUSD؟",

    answer:
      "شراء الفضة المادية يعني امتلاك المعدن، بينما يتيح تداول XAGUSD عبر عقود الفروقات المضاربة على تغير سعره دون امتلاكه فعلياً. وقد تتضمن عقود الفروقات رافعة مالية ورسوم تداول ومخاطر إضافية.",
  },
  {
    question:
      "كيف يمكن متابعة توقعات الفضة خلال 2027؟",

    answer:
      "يمكن متابعة تحديثات البنوك العالمية وتقارير معهد الفضة وبيانات التضخم والفائدة الأمريكية، ومراقبة التغيرات في الطلب الصناعي وتدفقات صناديق الاستثمار ونسبة الذهب إلى الفضة.",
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

          <span
            dir="ltr"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf3fa] text-[11px] font-black text-[#176ac8]"
          >
            {index + 1}
          </span>

          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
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

export default async function SilverPriceForecast2027Page() {
  const brokers =
    await getArticleBrokers();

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
        ARTICLE_SEO.imageAlt ||
        ARTICLE.title
      }

      heroImageCaption="توقعات أسعار الفضة 2027 وتحليل آفاق المعدن الأبيض وفق تقديرات البنوك العالمية – بروكر العرب"

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={

        <>

          <Paragraph>

            شهدت أسعار الفضة خلال عام 2026
            واحدة من أكثر الفترات تقلباً،
            بعدما تجاوز المعدن الأبيض
            مستوى 120 دولاراً للأونصة
            قبل أن يتراجع بصورة حادة
            خلال الأشهر التالية.

          </Paragraph>

          <Paragraph>

            ومع اقتراب عام 2027، تتجه
            الأنظار إلى مستقبل أسعار الفضة
            وإمكانية تعافيها، خصوصاً في ظل
            استمرار العجز العالمي في المعروض
            وتغير توقعات أسعار الفائدة
            الأمريكية وتطور الطلب الصناعي.

          </Paragraph>

          <Paragraph>

            يستعرض فريق أبحاث بروكر العرب

            {" "}

            <Strong>
              توقعات أسعار الفضة لعام 2027
            </Strong>

            {" "}

            وفق تقديرات عدد من البنوك العالمية،
            مع تحليل العوامل الاقتصادية
            والصناعية المؤثرة في المعدن،
            وعلاقته بأسعار الذهب، والسيناريوهات
            المحتملة لسعر الأونصة والغرام
            والكيلو في عدد من الدول العربية.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          01. FORECAST SUMMARY
      ====================================================== */}

      <ArticleSection
        id="forecast-summary"
        eyebrow="ملخص التقرير"
        title="ملخص توقعات أسعار الفضة 2027"
      >

        <Paragraph>

          تشير التوقعات المصرفية المتاحة
          حتى 30 نوفمبر 2026 إلى إمكانية
          تعافي الفضة خلال العام المقبل،
          مع اختلاف واضح بين المؤسسات
          المالية في تقدير قوة هذا التعافي
          وتوقيته.

        </Paragraph>

        <Paragraph>

          وتتراوح أهداف نهاية عام 2027
          لدى البنكين اللذين يغطيهما هذا
          التقرير بين

          {" "}

          <Strong>
            {formatUSD(
              lowestYearEndForecast,
              0
            )}
          </Strong>

          {" "}و{" "}

          <Strong>
            {formatUSD(
              highestYearEndForecast,
              0
            )}
          </Strong>

          {" "}

          للأونصة، بينما يبلغ المتوسط
          الحسابي لتوقعات السعر السنوي
          لدى ثلاثة بنوك

          {" "}

          <Strong>
            {formatUSD(
              averageAnnualForecast
            )}
          </Strong>

          {" "}

          للأونصة.

        </Paragraph>

        <ForecastSummaryCards />

        <Paragraph>

          كما يشير استطلاع Reuters المنشور
          في أكتوبر 2026 إلى تقدير يبلغ

          {" "}

          <Strong>
            66.75 دولاراً
          </Strong>

          {" "}

          لمتوسط سعر الفضة خلال 2027.

          وتعكس هذه التقديرات احتمال
          تعافي المعدن مقارنة بأسعار
          أواخر نوفمبر، لكنها لا تعني
          بالضرورة عودته إلى القمم القياسية
          المسجلة في بداية 2026.

        </Paragraph>

        <Note title="كيفية قراءة توقعات التقرير">

          تختلف توقعات متوسط السعر السنوي
          عن أهداف نهاية العام. ولهذا
          نفصل بين النوعين ولا ندمجهما
          في متوسط حسابي واحد.

          كما أن المتوسطات المعروضة تمثل
          عينات محدودة وليست إجماعاً لجميع
          البنوك العالمية.

        </Note>

      </ArticleSection>

      {/* =====================================================
          02. SILVER PERFORMANCE 2026
      ====================================================== */}

      <ArticleSection
        id="silver-performance-2026"
        eyebrow="أداء الأسواق"
        title="ماذا حدث لأسعار الفضة خلال عام 2026؟"
      >

        <Paragraph>

          سجلت الفضة قمة قياسية بلغت
          121.65 دولاراً للأونصة في
          26 يناير 2026 وفق بيانات معهد
          الفضة، قبل أن تتعرض لموجة
          تراجع واسعة بالتزامن مع تغير
          الظروف النقدية والاستثمارية.

        </Paragraph>

        <SilverPerformanceChart />

        <Paragraph>

          وتوضح حدة هذا التصحيح طبيعة
          الفضة باعتبارها معدناً يجمع بين
          الخصائص الاستثمارية والاستخدامات
          الصناعية، ما يجعلها أكثر حساسية
          في بعض الفترات لتغير السيولة
          والطلب مقارنة بالذهب.

        </Paragraph>

        <SubHeading>
          لماذا تراجعت الفضة بهذه الحدة؟
        </SubHeading>

        <ArticleList
          items={[
            "تغير توقعات السياسة النقدية الأمريكية وارتفاع عوائد السندات.",
            "قوة الدولار وتراجع جاذبية الأصول التي لا توزع عوائد دورية.",
            "عمليات بيع من بعض المستثمرين والصناديق المتداولة.",
            "تباطؤ استهلاك الفضة في بعض الصناعات نتيجة ارتفاع تكلفتها.",
            "انحسار جانب من الضغوط التي شهدتها السوق الفعلية في بداية العام.",
          ]}
        />

        <Paragraph>

          وكما أوضحنا في تقرير

          {" "}

          <InternalLink href={LINKS.goldCrashes}>
            أكبر انهيارات أسعار الذهب عبر التاريخ
          </InternalLink>،

          {" "}

          فإن المعادن الثمينة قد تتعرض
          لتصحيحات كبيرة حتى عندما تظل
          بعض العوامل الأساسية داعمة لها
          على المدى الطويل.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          03. GLOBAL BANK FORECASTS
      ====================================================== */}

      <ArticleSection
        id="bank-forecasts"
        eyebrow="توقعات المؤسسات المالية"
        title="توقعات البنوك العالمية لأسعار الفضة 2027"
      >

        <Paragraph>

          يوضح الجدول التالي أبرز توقعات
          البنوك والمؤسسات المالية التي
          أمكن جمعها من التقارير البحثية
          والتغطيات المالية المنشورة
          خلال عام 2026.

        </Paragraph>

        <BankForecastTable />

        <BankForecastCharts />

        <Paragraph>

          يتضح من المقارنة أن Bank of America
          يقدم أعلى تقدير لمتوسط العام
          ضمن عينة البنوك الثلاثة،
          بينما يضع Commerzbank أعلى
          هدف لنهاية 2027 ضمن العينة
          الخاصة بأهداف نهاية العام.

        </Paragraph>

        <SubHeading>
          كم قد ترتفع الفضة وفق أهداف نهاية العام؟
        </SubHeading>

        <Paragraph>

          بالاستناد إلى السعر المرجعي
          التاريخي البالغ 43.99 دولاراً
          للأونصة في 27 نوفمبر 2026،
          يمكن حساب الفارق النظري بين
          هذا السعر والأهداف المصرفية.

        </Paragraph>

        <ForecastChangeTable />

        <Paragraph>

          تعبر هذه الفروق عن تغير محتمل
          في سعر المعدن نفسه، وليست
          تقديراً لعوائد حساب التداول،
          خصوصاً عند استخدام الرافعة
          المالية أو احتساب تكاليف التنفيذ.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          04. BANK ANALYSIS
      ====================================================== */}

      <ArticleSection
        id="bank-analysis"
        eyebrow="تحليل التوقعات"
        title="كيف تنظر البنوك العالمية إلى مستقبل الفضة؟"
      >

        <Paragraph>

          تعتمد البنوك على افتراضات مختلفة
          بشأن النمو الاقتصادي والسياسة
          النقدية والعرض والطلب العالمي،
          ولذلك لا ينبغي تفسير اختلاف
          الأرقام باعتباره تناقضاً مباشراً.

          فقد يعكس أحد التوقعات متوسط
          السعر خلال العام، بينما يستهدف
          توقع آخر نهاية الفترة نفسها.

        </Paragraph>

        <BankAnalysisCards />

        <Paragraph>

          وتبقى تواريخ صدور التوقعات عنصراً
          أساسياً في المقارنة، خصوصاً
          أن الأسواق شهدت تحركات واسعة
          بعد صدور بعض تقديرات مايو
          ويوليو 2026.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          05. FORECAST REVISIONS
      ====================================================== */}

      <ArticleSection
        id="forecast-revisions"
        eyebrow="تغير التقديرات"
        title="كيف تغيرت توقعات البنوك لأسعار الفضة؟"
      >

        <Paragraph>

          لا تعتبر توقعات البنوك أهدافاً
          ثابتة طوال العام، إذ تخضع
          للمراجعة كلما تغيرت البيانات
          الاقتصادية أو تقديرات الإنتاج
          والاستهلاك والسيولة.

        </Paragraph>

        <Paragraph>

          ومن الأمثلة على ذلك رفع HSBC
          توقعه لمتوسط أسعار الفضة خلال
          2027 من 57 دولاراً في يناير
          إلى 68 دولاراً في مايو 2026.

        </Paragraph>

        <ForecastRevisionChart />

        <Paragraph>

          وفي سبتمبر 2026، أشارت تقديرات
          منشورة عن UBS إلى إمكانية وصول
          الفضة إلى 80 دولاراً بحلول
          سبتمبر 2027، بينما نقلت
          Newsquawk في 18 نوفمبر هدفاً
          يبلغ 65 دولاراً لنهاية 2027.

        </Paragraph>

        <Note title="اختلاف الفترات المستهدفة">

          لا نتعامل مع هدفي UBS البالغين
          80 و65 دولاراً بوصفهما مراجعة
          حسابية مباشرة للفترة نفسها،
          لأن التوقع الأول يستهدف سبتمبر
          2027، والثاني نهاية العام.

        </Note>

      </ArticleSection>

      {/* =====================================================
          06. GLOBAL SUPPLY AND DEMAND
      ====================================================== */}

      <ArticleSection
        id="silver-supply-demand"
        eyebrow="أساسيات سوق الفضة"
        title="العرض والطلب العالمي على الفضة"
      >

        <Paragraph>

          يمثل التوازن بين الإنتاج والاستهلاك
          أحد أهم عناصر تحليل مستقبل الفضة،
          نظراً لاستخدامها الواسع في الأنشطة
          الصناعية إلى جانب الاستثمار
          والمجوهرات والسبائك.

        </Paragraph>

        <Paragraph>

          ووفق مراجعة معهد الفضة المنشورة
          في نوفمبر 2026، يتجه السوق
          نحو تسجيل العام السادس على
          التوالي من العجز، بفارق متوقع
          يبلغ نحو 35 مليون أونصة بين
          العرض والطلب.

        </Paragraph>

        <SilverSupplyDemand />

        <SubHeading>
          هل يتحسن توازن سوق الفضة؟
        </SubHeading>

        <SupplyDemandTable />

        <Paragraph>

          رغم استمرار العجز، فإن تقلصه
          مقارنة بالسنوات السابقة يشير
          إلى ضرورة مراقبة حجم المخزونات
          وإعادة التدوير وتغير الطلب.

          ولا يكفي وجود عجز سنوي وحده
          للاستنتاج بأن الأسعار ستواصل
          الارتفاع بصورة مستمرة.

        </Paragraph>

        <Paragraph>

          فمن الممكن أن يؤدي بيع الفضة
          المحتفظ بها في الصناديق أو
          المخزونات إلى توفير كميات
          إضافية للسوق وتخفيف الضغوط
          على الأسعار.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          07. INDUSTRIAL DEMAND
      ====================================================== */}

      <ArticleSection
        id="industrial-demand"
        eyebrow="الطلب الصناعي والتكنولوجيا"
        title="تأثير الطاقة الشمسية والذكاء الاصطناعي على أسعار الفضة"
      >

        <Paragraph>

          تختلف الفضة عن الذهب في أن
          جزءاً كبيراً من استهلاكها
          يرتبط بالتصنيع والتكنولوجيا،
          وهو ما يجعل مستقبل القطاعات
          الصناعية عنصراً مهماً في
          توقعاتها لعام 2027.

        </Paragraph>

        <IndustrialDemandChart />

        <IndustrialApplicationCards />

        <Paragraph>

          وتشير تقديرات معهد الفضة إلى
          نمو الطلب الصناعي خارج قطاع
          الخلايا الشمسية بنحو 4.5%
          خلال 2026، رغم انخفاض الطلب
          الصناعي الإجمالي مقارنة بعام 2025.

        </Paragraph>

        <SubHeading>
          هل الطاقة الشمسية عامل صعود دائم؟
        </SubHeading>

        <Paragraph>

          لا يعني توسع الطاقة الشمسية
          بالضرورة ارتفاع استهلاك الفضة
          بالنسبة نفسها. فالمصانع قد
          تطور تقنيات تستخدم كميات أقل
          من المعدن، أو تعتمد مواد
          بديلة عندما تصبح الفضة مرتفعة
          التكلفة.

        </Paragraph>

        <Paragraph>

          وبالمثل، يمكن أن يدعم توسع
          الذكاء الاصطناعي ومراكز البيانات
          الاستهلاك الصناعي، لكنه ليس
          عاملاً كافياً وحده لضمان
          ارتفاع الأسعار.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          08. INTEREST RATES AND US DOLLAR
      ====================================================== */}

      <ArticleSection
        id="interest-rates-dollar"
        eyebrow="الاقتصاد والسياسة النقدية"
        title="كيف تؤثر أسعار الفائدة والدولار على الفضة في 2027؟"
      >

        <Paragraph>

          لا توزع الفضة المادية فوائد
          دورية، ولذلك تتأثر جاذبيتها
          بالتغيرات في العوائد التي
          يمكن الحصول عليها من السندات
          والأصول المالية الأخرى.

        </Paragraph>

        <Paragraph>

          وقد يساعد انخفاض العوائد
          الحقيقية الأمريكية وضعف
          الدولار على تحسين الطلب
          الاستثماري على المعادن
          الثمينة، بينما قد تؤدي
          الظروف النقدية المتشددة
          إلى نتائج معاكسة.

        </Paragraph>

        <EconomicFactorsTable />

        <Paragraph>

          ولأن الذهب والفضة يشتركان
          في عدد من المحركات النقدية،
          يمكن الرجوع إلى تحليلنا حول

          {" "}

          <InternalLink href={LINKS.fedGold}>
            تأثير قرارات الفيدرالي الأمريكي على الذهب
          </InternalLink>

          {" "}

          لفهم العلاقة بين أسعار الفائدة
          والعوائد الحقيقية وأداء المعادن
          الثمينة بصورة أوسع.

        </Paragraph>

        <Paragraph>

          كما يساعد تحليل

          {" "}

          <InternalLink href={LINKS.inflationGold}>
            تأثير بيانات التضخم الأمريكية على الذهب
          </InternalLink>

          {" "}

          على فهم كيفية تغير توقعات
          المستثمرين للسياسة النقدية
          بعد صدور البيانات الاقتصادية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          09. GOLD SILVER RATIO
      ====================================================== */}

      <ArticleSection
        id="gold-silver-ratio"
        eyebrow="تحليل القيمة النسبية"
        title="العلاقة بين أسعار الذهب والفضة خلال 2027"
      >

        <Paragraph>

          تعتبر نسبة الذهب إلى الفضة،
          أو Gold/Silver Ratio، من
          المؤشرات المستخدمة لمقارنة
          القيمة النسبية للمعدنين.

          وتعبر عن عدد أونصات الفضة
          التي تعادل قيمة أونصة واحدة
          من الذهب.

        </Paragraph>

        <GoldSilverRatioFormula />

        <Paragraph>

          وفي حال ارتفاع النسبة، يكون
          الذهب أغلى نسبياً مقارنة
          بالفضة. أما انخفاضها فقد
          يعكس تحسناً نسبياً في أداء
          الفضة، دون أن يعني ذلك
          بالضرورة ارتفاع سعرها بالدولار.

        </Paragraph>

        <SubHeading>
          كم قد يبلغ سعر الفضة وفق سيناريوهات الذهب؟
        </SubHeading>

        <GoldSilverMatrix />

        <Paragraph>

          يوضح الجدول كيف يمكن لتغير
          أسعار الذهب والنسبة بين
          المعدنين أن يؤدي إلى نتائج
          مختلفة لأسعار الفضة.

          فعند سعر ذهب يبلغ 5,000 دولار
          ونسبة قدرها 60، تصبح القيمة
          النظرية لأونصة الفضة نحو
          83.33 دولاراً.

        </Paragraph>

        <GoldForecastCTA />

      </ArticleSection>

      {/* =====================================================
          10. PRICE SCENARIOS
      ====================================================== */}

      <ArticleSection
        id="silver-scenarios"
        eyebrow="السيناريوهات السعرية"
        title="سيناريوهات أسعار الفضة المحتملة خلال 2027"
      >

        <Paragraph>

          بدلاً من الاعتماد على سعر
          مستهدف واحد، يمكن دراسة
          مستقبل الفضة من خلال مجموعة
          من السيناريوهات المشروطة
          بتطورات الاقتصاد العالمي
          والعرض والطلب.

        </Paragraph>

        <SilverScenarioCards />

        <Paragraph>

          ويظل السيناريو الأساسي
          مرتبطاً بافتراض تعافٍ تدريجي
          مقارنة بمستويات أواخر 2026،
          بينما يتطلب الوصول إلى
          السيناريو الصعودي اجتماع
          عدة عوامل داعمة في الوقت نفسه.

        </Paragraph>

        <Paragraph>

          وهذه النطاقات ليست حدوداً
          قصوى لتحركات الفضة، إذ قد
          تظهر ظروف غير متوقعة تؤدي
          إلى تسجيل مستويات خارجها.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          11. SILVER ABOVE 100 DOLLARS
      ====================================================== */}

      <ArticleSection
        id="silver-100-dollars"
        eyebrow="المستويات السعرية"
        title="هل يمكن أن تصل الفضة إلى 100 دولار مجدداً في 2027؟"
      >

        <Paragraph>

          بعد تجاوز الفضة مستوى
          120 دولاراً في يناير 2026،
          أصبح مستوى 100 دولار من
          المستويات التي تحظى باهتمام
          المستثمرين عند دراسة فرص
          التعافي خلال العام المقبل.

        </Paragraph>

        <Paragraph>

          إلا أن الوصول إلى هذا السعر
          انطلاقاً من المستويات المسجلة
          في أواخر نوفمبر يتطلب ارتفاعاً
          كبيراً، يتجاوز معظم أهداف
          البنوك الواردة في هذا التقرير.

        </Paragraph>

        <SilverMilestones />

        <Paragraph>

          ومن الظروف التي قد تدعم
          الوصول إلى مستويات مرتفعة
          عودة التدفقات الاستثمارية
          بقوة، وتزايد نقص السيولة
          في السوق الفعلية، وتحسن
          الطلب الصناعي، إلى جانب
          تراجع العوائد الأمريكية.

        </Paragraph>

        <Note title="هل 100 دولار هو التوقع الأساسي؟">

          لا يمثل مستوى 100 دولار
          التوقع الأساسي للبنوك
          المدرجة في التقرير لعام 2027،
          وإنما مستوى افتراضي مرتفع
          يمكن دراسته ضمن السيناريوهات
          الصعودية.

        </Note>

      </ArticleSection>

      {/* =====================================================
          12. SILVER PRICES IN ARAB COUNTRIES
      ====================================================== */}

      <ArticleSection
        id="arab-silver-prices"
        eyebrow="أسواق الفضة العربية"
        title="توقعات أسعار غرام وكيلو الفضة في الدول العربية 2027"
      >

        <Paragraph>

          يهتم المستثمرون في الدول
          العربية بأسعار الفضة المادية
          من خلال متابعة سعر الغرام
          والكيلو، سواء لأغراض الادخار
          أو شراء السبائك والمجوهرات.

        </Paragraph>

        <Paragraph>

          ويمكن اشتقاق القيمة النظرية
          للفضة المحلية من السعر العالمي
          للأونصة، مع مراعاة درجة نقاء
          المعدن وسعر صرف الدولار مقابل
          العملة المحلية.

        </Paragraph>

        <SubHeading>
         توقعات سعر الفضة عيار 999 و925 في 2027
        </SubHeading>

        <SilverPurityTable />

        <SubHeading>
  توقعات أسعار الفضة بالعملات العربية في 2027
</SubHeading>

<Paragraph>
  يوضح الجدول التالي الأسعار التقديرية لغرام وكيلو
  الفضة في عدد من الدول العربية خلال عام 2027،
  بافتراض وصول سعر الأونصة عالمياً إلى
  {" "}
  <Strong>70 دولاراً</Strong>.
  {" "}
  وتمثل هذه الأسعار قيمة المعدن الخام قبل إضافة
  المصنعية والضرائب وهوامش البيع، وليست أسعار
  الفضة الحالية.
</Paragraph>

<ArabSilverPricesTable />

        <SubHeading>
         توقعات سعر كيلو الفضة في السعودية والإمارات 2027
        </SubHeading>

        <GulfSilverCountryCards />

        <SubHeading>
         توقعات أسعار الفضة في الكويت ومصر 2027
        </SubHeading>

        <Paragraph>

          يتأثر سعر الفضة بالدينار الكويتي
          والجنيه المصري بسعر صرف الدولار
          مقابل العملة المحلية، إلى جانب
          سعر المعدن في الأسواق العالمية.

        </Paragraph>

        <Paragraph>

          ولذلك لم نفترض سعراً ثابتاً
          للصرف خلال 2027 لهاتين العملتين.

          ويمكن حساب قيمة الفضة وفق
          سعر الصرف المتاح عند إجراء
          الحساب باستخدام المعادلة التالية.

        </Paragraph>

        <SilverPriceFormula />

        <Paragraph>

          وتبقى الأسعار المحسوبة تقديرات
          لقيمة المعدن الخام، وقد تختلف
          عن السعر النهائي الذي يقدمه
          التجار نتيجة المصنعية والضرائب
          وتكاليف التصنيع والتوزيع.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          13. GOLD VS SILVER
      ====================================================== */}

      <ArticleSection
        id="gold-vs-silver"
        eyebrow="مقارنة المعادن الثمينة"
        title="الذهب أم الفضة: أيهما أكثر جاذبية في 2027؟"
      >

        <Paragraph>

          يشترك الذهب والفضة في بعض
          الخصائص الاستثمارية، لكنهما
          يختلفان في طبيعة الطلب
          والاستخدامات الصناعية ودرجة
          التقلبات السعرية.

          ولهذا قد تختلف جاذبية كل معدن
          وفق أهداف المستثمر والظروف
          الاقتصادية السائدة.

        </Paragraph>

        <GoldSilverComparisonTable />

        <Paragraph>

          قد تستفيد الفضة بصورة أكبر
          في حال تعافي التصنيع وتزايد
          الطلب على المعادن، لكنها
          قد تتعرض أيضاً لضغوط أكبر
          عند حدوث تباطؤ اقتصادي
          أو تراجع الاستهلاك الصناعي.

        </Paragraph>

        <Paragraph>

          أما الذهب فيتمتع بمصدر إضافي
          للطلب من الاحتياطيات الرسمية
          والبنوك المركزية، وهو عامل
          لا يتمتع بالأهمية نفسها
          في سوق الفضة.

        </Paragraph>

        <Paragraph>

          ولمقارنة الآفاق السعرية للمعدنين
          يمكن الاطلاع على تقريرنا حول

          {" "}

          <InternalLink href={LINKS.goldForecast}>
            توقعات أسعار الذهب لعام 2027
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          14. SILVER TRADING BROKERS
      ====================================================== */}

      <ArticleSection
        id="silver-brokers"
        eyebrow="تداول الفضة XAGUSD"
        title="شركات تداول الفضة وأهم أدوات إدارة المخاطر"
      >

        <Paragraph>

          يمكن الحصول على تعرض مالي
          لأسعار الفضة بطرق مختلفة،
          منها شراء السبائك المادية
          أو الاستثمار في الصناديق
          المرتبطة بالمعدن أو التداول
          باستخدام الأدوات المالية
          المشتقة.

        </Paragraph>

        <Paragraph>

          ويتيح تداول XAGUSD عبر
          عقود الفروقات المضاربة على
          تحركات الفضة مقابل الدولار
          دون امتلاك المعدن فعلياً،
          لكنه يتضمن مخاطر إضافية
          مرتبطة بالرافعة المالية
          وتكاليف التداول.

        </Paragraph>

        <SilverBrokerShowcase
          brokers={brokers}
        />

        <SubHeading>
          ما الذي يجب مقارنته عند تداول الفضة؟
        </SubHeading>

        <ArticleList
          items={[
            "حجم عقد الفضة وعدد الأونصات التي يمثلها اللوت.",
            "السبريد الفعلي خلال ظروف السوق المختلفة.",
            "العمولات ورسوم الاحتفاظ بالصفقات لليوم التالي.",
            "الرافعة المالية ومتطلبات الهامش.",
            "جودة التنفيذ والانزلاق السعري.",
            "تراخيص الكيان القانوني المسؤول عن الحساب.",
          ]}
        />

        <Paragraph>

          وقد تختلف تكلفة الصفقة بين
          الحسابات ذات السبريد التقليدي
          والحسابات التي تعتمد على
          السبريد الخام والعمولة.

          ويمكن فهم هذه الاختلافات
          بصورة أفضل من خلال دليل

          {" "}

          <InternalLink href={LINKS.standardRaw}>
            الفرق بين حساب Standard وحساب Raw Spread
          </InternalLink>.

        </Paragraph>

        <SilverTradingCTA />

        <SubHeading>
          أدوات تساعدك على حساب مخاطر الصفقة
        </SubHeading>

        <Paragraph>

          نظراً للتقلبات المرتفعة التي
          قد تشهدها الفضة، فإن تحديد
          حجم المركز وتقدير الخسارة
          المحتملة قبل تنفيذ الصفقة
          يعد من أهم عناصر إدارة
          المخاطر.

        </Paragraph>

        <SilverTradingTools />

        <Paragraph>

          ويستحسن أيضاً مراجعة

          {" "}

          <InternalLink href={LINKS.marketHours}>
            ساعات عمل الأسواق المالية
          </InternalLink>

          {" "}

          لمعرفة فترات التداول والسيولة،
          مع الانتباه إلى أن ساعات
          تداول عقود الفضة قد تختلف
          من وسيط إلى آخر.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          15. EDITORIAL OUTLOOK
      ====================================================== */}

      <ArticleSection
        id="editorial-outlook"
        eyebrow="رؤية بروكر العرب"
        title="خلاصة توقعات أسعار الفضة لعام 2027"
      >

        <Paragraph>

          تشير التوقعات التي استعرضها
          التقرير إلى أن عدداً من
          البنوك العالمية يتوقع تعافياً
          في أسعار الفضة خلال 2027،
          مقارنة بالمستويات المسجلة
          في أواخر نوفمبر 2026.

        </Paragraph>

        <Paragraph>

          ويظل استمرار الطلب الصناعي
          والعجز في سوق الفضة من
          العوامل التي قد تدعم الأسعار،
          لكن أثرها قد يتغير بحسب
          حركة الدولار والفائدة
          وتطور المخزونات والاستثمارات.

        </Paragraph>

        <EditorialOutlook />

        <Paragraph>

          وبالنسبة لفريق أبحاث بروكر
          العرب، فإن متابعة تغير
          التوقعات المصرفية والبيانات
          الاقتصادية خلال العام ستكون
          أكثر فائدة من التمسك بهدف
          سعري واحد، خصوصاً بعد التقلبات
          الكبيرة التي شهدها المعدن
          خلال 2026.

        </Paragraph>

        <SubHeading>
          تقارير أخرى حول المعادن والأسواق
        </SubHeading>

        <RelatedSilverResearch />

      </ArticleSection>

      {/* =====================================================
          16. FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="أسئلة شائعة حول توقعات أسعار الفضة 2027"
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
          17. SOURCES AND METHODOLOGY
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المصادر والشفافية"
        title="المصادر ومنهجية إعداد التقرير"
      >

        <Paragraph>

          أعد فريق أبحاث بروكر العرب
          هذا التقرير بالاعتماد على
          توقعات البنوك العالمية
          والتغطيات المالية وبيانات
          العرض والطلب المنشورة حتى
          30 نوفمبر 2026.

        </Paragraph>

        <SubHeading>
          منهجية إعداد التوقعات والمقارنات
        </SubHeading>

        <ArticleList
          items={[
            "فصل أهداف نهاية العام عن متوسطات الأسعار السنوية والفصلية.",
            "عدم إدراج توقعات البنك نفسه أكثر من مرة في المتوسط الحسابي للفترة ذاتها.",
            "إظهار تاريخ صدور كل توقع ومصدره لتوضيح مدى حداثته.",
            "استخدام سعر مرجعي تاريخي محدد عند حساب نسب التغير.",
            "الاعتماد على تقارير معهد الفضة وMetals Focus في تحليل العرض والطلب.",
            "حساب قيمة الغرام والكيلو وفق وزن أونصة تروي ودرجة النقاء.",
            "فصل السيناريوهات التحليلية لبروكر العرب عن توقعات المؤسسات المالية.",
          ]}
        />

        <Paragraph>

          تعتمد بعض التوقعات المصرفية
          على تغطيات مالية تنقل نتائج
          الأبحاث التي قد لا تكون
          متاحة للجمهور بالكامل.

          وقد تخضع هذه التقديرات
          للمراجعة عند صدور تقارير
          أحدث من المؤسسات المعنية.

        </Paragraph>

        <SilverResearchSources />

        <div className="!mt-7 rounded-[14px] border border-amber-100 bg-amber-50/60 p-4 sm:p-5">

          <h3 className="text-[14px] font-black text-[#102747]">
            إخلاء المسؤولية
          </h3>

          <p className="mt-3 text-[12px] leading-8 text-slate-600 sm:text-[13px]">

            يقدم هذا التقرير لأغراض
            تعليمية وبحثية ومعلوماتية،
            ولا يمثل توصية بشراء
            الفضة أو بيعها أو فتح
            مراكز تداول مالية.

            وتظل جميع التوقعات والسيناريوهات
            عرضة للتغير وفق الظروف
            الاقتصادية والسياسية والمالية.

            وقد يؤدي تداول عقود الفروقات
            باستخدام الرافعة المالية
            إلى خسائر كبيرة. ينبغي
            تقييم المخاطر ومدى ملاءمة
            المنتجات المالية للوضع
            الشخصي قبل اتخاذ أي قرار
            استثماري.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */