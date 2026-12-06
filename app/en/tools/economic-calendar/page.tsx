import type { Metadata } from "next";
import Link from "next/link";

import EconomicCalendarTool from "../../../components/EconomicCalendarTool";
import CentralBankRates from "../../../components/CentralBankRates";

import {
  getEconomicCalendarEvents,
} from "../../../tools/economic-calendar/economic-calendar-data";

/* =========================================================
   BROKER ALARAB — ECONOMIC CALENDAR
   ENGLISH PAGE
========================================================= */

export const revalidate = 300;

const SITE_URL = "https://brokeralarab.com";

const PAGE_URL = `${SITE_URL}/en/tools/economic-calendar`;

const AR_PAGE_URL = `${SITE_URL}/tools/economic-calendar`;

const PAGE_TITLE = "Economic Calendar Today – Forex News";

const PAGE_DESCRIPTION =
  "Follow today's economic calendar, forex news, central bank decisions and key economic releases. View actual results, forecasts and previous readings in your local time.";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
  title: PAGE_TITLE,

  description: PAGE_DESCRIPTION,

  alternates: {
    canonical: PAGE_URL,

    languages: {
      en: PAGE_URL,
      ar: AR_PAGE_URL,
      "x-default": PAGE_URL,
    },
  },

  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Broker Alarab",
    locale: "en_US",
    alternateLocale: ["ar_AR"],
    type: "website",
  },

  twitter: {
    card: "summary",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const faqItems = [
  {
    question: "What is an economic calendar?",

    answer:
      "An economic calendar is a schedule of upcoming economic data releases, financial events and central bank announcements that may influence forex, gold, stocks, commodities and other global financial markets.",
  },

  {
    question: "What are the most important economic events today?",

    answer:
      "The most important economic events vary from day to day. Use the impact filter in the Broker Alarab economic calendar to identify high-impact releases and track upcoming economic announcements in your local time zone.",
  },

  {
    question:
      "Which economic news events affect the forex market the most?",

    answer:
      "Major forex market events include central bank interest rate decisions, US Non-Farm Payrolls (NFP), Consumer Price Index (CPI), unemployment reports, Gross Domestic Product (GDP), retail sales and Purchasing Managers' Index (PMI) releases.",
  },

  {
    question: "Which economic news events affect gold prices?",

    answer:
      "Gold prices are particularly sensitive to Federal Reserve decisions, US inflation reports, employment data and Treasury yields. Economic releases that differ significantly from market expectations may contribute to increased volatility in gold prices.",
  },

  {
    question: "How do I read an economic calendar?",

    answer:
      "Start by checking the scheduled release time, affected currency and impact level. Compare the actual result with the forecast and previous reading. Economic indicator explanations can also help you understand the potential implications of each release.",
  },

  {
    question:
      "What do actual, forecast and previous mean in an economic calendar?",

    answer:
      "Actual is the published result of an economic indicator. Forecast represents market expectations before the release, while previous refers to the reading from the preceding reporting period. Previous figures may be revised, and forecasts may change before publication.",
  },

  {
    question: "What do the colors in the economic calendar mean?",

    answer:
      "Red indicates high-impact events, orange indicates medium-impact events and yellow indicates low-impact events. Numerical colors highlight comparisons between actual results and forecasts, or forecasts and previous readings. They do not necessarily indicate whether a market will rise or fall.",
  },

  {
    question: "Can I view the economic calendar in my local time zone?",

    answer:
      "Yes. The calendar automatically detects your device's time zone. You can also manually select a supported time zone, including New York, London, Toronto, Sydney, Tokyo, Dubai and Riyadh.",
  },

  {
    question: "Is the economic calendar updated automatically?",

    answer:
      "The calendar periodically checks for updated economic releases, forecasts and previous readings without requiring a page refresh. Actual results are displayed when available from the data provider. Some releases may be delayed or revised.",
  },

  {
    question: "Can I view next week's economic calendar?",

    answer:
      "Yes. You can switch between last week, this week and next week to view scheduled economic events, subject to data availability. On supported screen sizes, you can also select an individual day.",
  },

  {
    question:
      "Do economic releases always affect currencies in the same way?",

    answer:
      "No. Market reactions depend on expectations, monetary policy, liquidity, broader economic conditions and other information released at the same time. An economic indicator cannot guarantee a specific price direction.",
  },
];

/* =========================================================
   ECONOMIC INDICATORS
========================================================= */

const indicators = [
  {
    name: "Interest Rate Decisions",

    code: "Interest Rates",

    text:
      "Central bank interest rate decisions and monetary policy expectations influence bond yields, capital flows and currency exchange rates. Federal Reserve meetings are particularly important for US dollar and gold traders.",
  },

  {
    name: "US Non-Farm Payrolls",

    code: "NFP",

    text:
      "The Non-Farm Payrolls report measures changes in employment across non-agricultural sectors of the US economy. It helps traders assess labor market strength and expectations for Federal Reserve policy.",
  },

  {
    name: "Consumer Price Index",

    code: "CPI",

    text:
      "The Consumer Price Index measures changes in the prices of goods and services purchased by households. It is a major inflation indicator that can influence interest rate expectations and currency movements.",
  },

  {
    name: "Personal Consumption Expenditures Price Index",

    code: "PCE",

    text:
      "The PCE Price Index is a key inflation measure monitored by the Federal Reserve. Its readings can influence monetary policy expectations, the US dollar and gold prices.",
  },

  {
    name: "Unemployment Rate",

    code: "Employment",

    text:
      "The unemployment rate measures the percentage of unemployed people within the labor force under the applicable statistical definition. It helps assess labor market conditions and broader economic activity.",
  },

  {
    name: "Gross Domestic Product",

    code: "GDP",

    text:
      "Gross Domestic Product measures the value of final goods and services produced within an economy over a specified period. Traders use GDP releases to assess economic growth and potential slowdown risks.",
  },

  {
    name: "Purchasing Managers' Index",

    code: "PMI",

    text:
      "PMI surveys provide insights into business activity across manufacturing and services. A reading above 50 generally indicates expansion, while a reading below 50 indicates contraction.",
  },

  {
    name: "Retail Sales",

    code: "Retail Sales",

    text:
      "Retail sales data helps measure consumer spending and domestic demand. Changes in retail activity can influence expectations for economic growth and monetary policy.",
  },

  {
    name: "US Crude Oil Inventories",

    code: "Oil Inventories",

    text:
      "Crude oil inventory data helps traders assess supply and demand conditions in energy markets. Inventory changes may influence oil prices and currencies associated with major energy-exporting economies.",
  },
];

/* =========================================================
   CALENDAR READING GUIDE
========================================================= */

const readingGuide = [
  {
    title: "Release Time",

    text:
      "The scheduled publication time of economic data, displayed in your selected time zone.",
  },

  {
    title: "Country and Currency",

    text:
      "The country or economic region releasing the data and its associated currency.",
  },

  {
    title: "Impact Level",

    text:
      "The potential importance of an economic event, classified as high, medium or low.",
  },

  {
    title: "Actual Result",

    text:
      "The published economic indicator value, displayed when available from the data provider.",
  },

  {
    title: "Forecast",

    text:
      "Market expectations for an upcoming economic release, which can be compared with the actual result.",
  },

  {
    title: "Previous Reading",

    text:
      "The published value from the previous reporting period, which may be revised later.",
  },
];

/* =========================================================
   RELATED ARTICLES
========================================================= */

const relatedArticles = [
  {
    title: "How US Inflation Affects Gold Prices",

    description:
      "Understand the relationship between inflation, interest rates, the US dollar and gold.",

    href: "/en/articles/us-inflation-impact-on-gold",
  },

  {
    title: "How Gold Reacts to Federal Reserve Decisions",

    description:
      "Explore how US monetary policy and interest rate decisions can influence gold markets.",

    href: "/en/articles/gold-reaction-fed-decisions",
  },

  {
    title: "Best Time to Trade Gold",

    description:
      "Learn about global trading sessions and periods of higher liquidity in the gold market.",

    href: "/en/articles/best-time-to-trade-gold",
  },

  {
    title: "How to Trade Gold for Beginners",

    description:
      "A practical introduction to gold trading, position sizing and risk management.",

    href: "/en/articles/gold-trading-for-beginners",
  },
];

/* =========================================================
   RELATED TOOLS
========================================================= */

const relatedTools = [
  {
    title: "Forex Market Hours",

    description:
      "Check global forex trading sessions and market opening and closing times.",

    href: "/en/tools/market-hours",
  },

  {
    title: "Risk Calculator",

    description:
      "Calculate potential financial exposure before opening a trading position.",

    href: "/en/tools/risk-calculator",
  },

  {
    title: "Position Size Calculator",

    description:
      "Calculate your trading position size based on account balance and risk tolerance.",

    href: "/en/tools/lot-size-calculator",
  },

  {
    title: "Pip Calculator",

    description:
      "Calculate the monetary value of a pip across different forex currency pairs.",

    href: "/en/tools/pip-calculator",
  },
];

/* =========================================================
   PAGE NAVIGATION
========================================================= */

const navigationItems = [
  {
    href: "#economic-calendar",
    label: "Economic Calendar",
  },

  {
    href: "#central-bank-rates",
    label: "Global Interest Rates",
  },

  {
    href: "#economic-indicators",
    label: "Key Economic Indicators",
  },

  {
    href: "#calendar-guide",
    label: "How to Read the Calendar",
  },

  {
    href: "#faq",
    label: "FAQs",
  },
];

/* =========================================================
   EDUCATIONAL CONTENT
========================================================= */

const calendarIntroduction = [
  "An economic calendar is a financial market tool that displays scheduled economic data releases, central bank decisions and financial events that may influence forex, gold, oil, stocks and other global financial markets.",

  "Forex traders use economic calendars to monitor inflation, economic growth, employment conditions and monetary policy. These releases help explain the fundamental factors behind market movements, alongside technical analysis, which focuses on price charts and market levels.",

  "The Broker Alarab economic calendar allows you to follow today's economic news, this week's releases and upcoming events for next week. Actual results, forecasts and previous readings are displayed when available, with filters for country, currency and market impact.",

  "The value of an economic calendar extends beyond knowing when an announcement will be released. Comparing actual results with market expectations helps traders understand how new information may influence interest rate expectations and the broader economic outlook.",
];

const calendarBenefits = [
  "Identify scheduled economic releases before publication.",
  "Recognize periods of potentially higher market volatility.",
  "Follow central bank interest rate decisions and monetary policy.",
  "Compare actual results with market forecasts.",
  "Identify events relevant to the currencies and assets you follow.",
  "Prepare your risk management plan before major announcements.",
];

const inflationExplanation = [
  "This result may lead traders to reassess expectations for US interest rate cuts, potentially influencing the US dollar, Treasury yields and gold prices.",

  "However, stronger-than-expected inflation does not necessarily mean that the dollar will rise or gold will fall. Market reactions also depend on accompanying economic data, existing market expectations and broader financial conditions.",
];

const valueDefinitions = [
  {
    title: "Actual",

    code: "Actual Result",

    color: "text-emerald-700",

    background: "bg-emerald-50",

    description:
      "The economic indicator result published by the issuing authority after the scheduled release.",
  },

  {
    title: "Forecast",

    code: "Market Consensus",

    color: "text-[#174b88]",

    background: "bg-blue-50",

    description:
      "The market estimate for an upcoming economic release. Forecasts may change as the scheduled announcement approaches.",
  },

  {
    title: "Previous",

    code: "Previous Reading",

    color: "text-slate-700",

    background: "bg-slate-100",

    description:
      "The published result from the previous reporting period, which may be revised when new economic data is released.",
  },
];

const missingDataExplanation =
  "Some calendar fields may be empty because a result has not yet been published, a forecast is unavailable from the data provider, or an event does not have a numerical result, such as certain central bank speeches.";

/* =========================================================
   ECONOMIC EVENT IMPORTANCE
========================================================= */

const importanceLevels = [
  {
    title: "High-Impact Events",

    label: "High potential impact",

    level: 3,

    accent: "bg-rose-500",

    background: "bg-[#fff1f3]",

    textColor: "text-rose-700",

    description:
      "Major central bank interest rate decisions, US employment reports and key inflation releases. These events may contribute to significant market volatility, particularly when actual results differ from market expectations.",
  },

  {
    title: "Medium-Impact Events",

    label: "Medium potential impact",

    level: 2,

    accent: "bg-orange-400",

    background: "bg-[#fff7ed]",

    textColor: "text-orange-700",

    description:
      "Manufacturing and services indicators, retail sales and selected labor market releases. Their importance may increase depending on economic conditions and central bank policy priorities.",
  },

  {
    title: "Low-Impact Events",

    label: "Low potential impact",

    level: 1,

    accent: "bg-amber-400",

    background: "bg-[#fffbeb]",

    textColor: "text-amber-700",

    description:
      "Secondary economic indicators and events that generally have a limited immediate market impact under normal conditions. Their influence may increase when unexpected economic developments occur.",
  },
];

/* =========================================================
   ECONOMIC NEWS AND MARKET IMPACT
========================================================= */

const marketImpactItems = [
  {
    number: "01",

    title: "How Economic News Affects Gold",

    paragraphs: [
      "Gold traders closely monitor US inflation reports, Federal Reserve decisions and employment data because of their potential influence on the US dollar, Treasury yields and interest rate expectations.",

      "Higher expected real interest rates may increase the opportunity cost of holding gold, while expectations of lower interest rates may support demand. However, geopolitical risks, liquidity and safe-haven demand can change this relationship.",
    ],
  },

  {
    number: "02",

    title: "How Economic News Affects Forex",

    paragraphs: [
      "Currency exchange rates are influenced by differences in interest rate expectations, economic growth and inflation between countries. Strong economic data may support a currency if it encourages expectations of tighter monetary policy.",

      "When following a currency pair, it is important to monitor economic news affecting both currencies. For example, EUR/USD may react to developments in both the United States and the euro area.",
    ],
  },

  {
    number: "03",

    title: "How Economic News Affects Oil",

    paragraphs: [
      "US crude oil inventory reports, industrial activity indicators and economic growth data help traders assess supply and demand expectations in global energy markets.",

      "A larger-than-expected decline in oil inventories may support oil prices under certain conditions. However, production decisions, geopolitical developments and global demand expectations remain important factors.",
    ],
  },

  {
    number: "04",

    title: "How Economic News Affects Stocks and Indices",

    paragraphs: [
      "Equity markets are influenced by economic growth expectations, corporate earnings and financing costs. Interest rate decisions and inflation reports can affect company valuations and stock market performance.",

      "Strong economic data may support earnings expectations but can also put pressure on some stocks if it increases expectations of higher interest rates. Market reactions therefore depend on the broader economic context.",
    ],
  },
];

/* =========================================================
   TRADING STEPS
========================================================= */

const tradingSteps = [
  {
    title: "Before an Economic Release",

    text:
      "Review scheduled events affecting the assets you follow, check available forecasts and previous readings, and determine an acceptable level of financial risk in advance.",
  },

  {
    title: "During an Economic Release",

    text:
      "Be aware of potentially wider spreads, increased volatility and slippage. Trading orders may be executed at prices that differ from the levels available before the announcement.",
  },

  {
    title: "After an Economic Release",

    text:
      "Compare the actual result with the forecast, review revisions to previous readings and consider related economic indicators. Avoid interpreting the broader market direction using a single numerical result.",
  },
];

/* =========================================================
   TIME ZONE AND DATA METHODOLOGY
========================================================= */

const timezoneParagraphs = [
  "Economic releases take place at different times around the world. The Broker Alarab economic calendar displays scheduled announcements in your device's local time zone, with the option to manually select another supported time zone.",

  "You can follow economic news in New York, London, Sydney, Tokyo, Singapore, Dubai, Riyadh and other supported time zones without manually converting release times from Coordinated Universal Time (UTC).",

  "The displayed weekly date range is calculated automatically according to the selected time zone. You can switch between last week, this week and next week to follow available release schedules, forecasts and published results.",
];

const methodologyParagraphs = [
  "Economic data is updated periodically according to information available from the data provider. Forecasts may differ between sources, while actual results may be delayed or revised after publication.",

  "Events are classified according to their potential market impact, and scheduled release times are displayed in the user's selected time zone. An unavailable numerical reading does not mean that the value of the indicator is zero.",
];

const riskDisclaimer =
  "The economic calendar is provided for informational and educational purposes only and does not constitute a recommendation to buy or sell any financial instrument. Economic data should be verified with official sources, and the risks of trading should be understood before making investment decisions.";

/* =========================================================
   STRUCTURED DATA
========================================================= */

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "WebPage",

      "@id": `${PAGE_URL}#webpage`,

      url: PAGE_URL,

      name: PAGE_TITLE,

      description: PAGE_DESCRIPTION,

      inLanguage: "en",

      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },

      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },

      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },

      mainEntity: {
        "@id": `${PAGE_URL}#economic-calendar`,
      },

      about: [
        {
          "@type": "Thing",
          name: "Economic Calendar",
        },

        {
          "@type": "Thing",
          name: "Forex Economic Calendar",
        },

        {
          "@type": "Thing",
          name: "Economic Indicators",
        },

        {
          "@type": "Thing",
          name: "Foreign Exchange Market",
        },

        {
          "@type": "Thing",
          name: "Monetary Policy",
        },
      ],
    },

    {
      "@type": "WebApplication",

      "@id": `${PAGE_URL}#economic-calendar`,

      name: "Broker Alarab Economic Calendar",

      alternateName: "Forex Economic Calendar",

      url: PAGE_URL,

      description: PAGE_DESCRIPTION,

      applicationCategory: "FinanceApplication",

      operatingSystem: "Any",

      browserRequirements: "Requires a modern web browser",

      isAccessibleForFree: true,

      inLanguage: "en",

      provider: {
        "@id": `${SITE_URL}/#organization`,
      },

      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },

      featureList: [
        "Daily and weekly economic calendar",
        "Actual economic release results when available",
        "Economic forecasts and previous readings",
        "Automatic periodic data updates",
        "Local time zone support",
        "Country and currency filters",
        "Economic event impact filters",
        "Previous and upcoming weekly economic events",
        "Highlighting the next upcoming economic event",
        "Economic indicator explanations",
        "Responsive mobile economic calendar",
      ],
    },

    {
      "@type": "BreadcrumbList",

      "@id": `${PAGE_URL}#breadcrumb`,

      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Broker Alarab",
          item: `${SITE_URL}/en`,
        },

        {
          "@type": "ListItem",
          position: 2,
          name: "Trading Tools",
          item: `${SITE_URL}/en/tools`,
        },

        {
          "@type": "ListItem",
          position: 3,
          name: "Economic Calendar",
          item: PAGE_URL,
        },
      ],
    },

    {
      "@type": "FAQPage",

      "@id": `${PAGE_URL}#faq`,

      inLanguage: "en",

      mainEntity: faqItems.map((item) => ({
        "@type": "Question",

        name: item.question,

        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

/* =========================================================
   SHARED STYLE CLASSES
========================================================= */

const containerClass =
  "mx-auto w-full max-w-[1520px] px-1.5 sm:px-5 lg:px-7 xl:px-8";

const educationalSectionClass =
  "border-t border-slate-200 px-3 py-4 md:px-7 md:py-8 lg:px-9";

const educationalHeadingClass =
  "border-s-[3px] border-[#2875cc] ps-2.5 text-[18px] font-black leading-[1.65] text-[#102747] md:border-s-4 md:ps-3 md:text-[28px] md:leading-[1.5]";

const educationalParagraphClass =
  "mt-3 text-[14px] leading-[1.9] text-slate-700 md:mt-4 md:text-[16px] md:leading-[2]";

const navyGradient =
  "bg-[linear-gradient(115deg,#071a30_0%,#0b2d50_55%,#104579_100%)]";

/* =========================================================
   ICONS
========================================================= */

function ChevronIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function BookIcon({
  className = "h-6 w-6",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 7v14" />
      <path d="M3 5c3-1 6-1 9 2 3-3 6-3 9-2v14c-3-1-6-1-9 2-3-3-6-3-9-2Z" />
    </svg>
  );
}

function WarningIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3 2 20h20L12 3Z" />
      <path d="M12 9v5M12 17h.01" />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-[#174b88]"
    >
      <ellipse cx="12" cy="5" rx="8" ry="3" />

      <path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />

      <path d="M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 text-[#2059a4]"
    >
      <path d="M13 5h6v6M19 5l-9 9" />

      <path d="M19 13v6H5V5h6" />
    </svg>
  );
}

function ToolIcon({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      {index === 0 ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      ) : index === 1 ? (
        <>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      ) : (
        <>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M8 7h8M8 11h1M12 11h1M16 11h1M8 15h1M12 15h1M16 15h1M8 18h8" />
        </>
      )}
    </svg>
  );
}

function ExpandIcon() {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-blue-100 bg-[#edf4fc] text-[#174b88] transition group-open:rotate-180">

      <ChevronIcon className="h-3.5 w-3.5" />

    </span>
  );
}

/* =========================================================
   REUSABLE MOBILE EXPANDABLE CONTENT
========================================================= */

function MobileExpandable({
  openLabel,
  closeLabel,
  paragraphs,
}: {
  openLabel: string;
  closeLabel: string;
  paragraphs: string[];
}) {
  return (
    <details className="group overflow-hidden rounded-lg border border-blue-200 bg-[#edf4fc] md:hidden">

      <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-[12px] font-extrabold leading-6 text-[#174b88] [&::-webkit-details-marker]:hidden">

        <span className="group-open:hidden">
          {openLabel}
        </span>

        <span className="hidden group-open:inline">
          {closeLabel}
        </span>

        <ChevronIcon className="h-4 w-4 shrink-0 transition group-open:rotate-180" />

      </summary>

      <div className="space-y-2.5 border-t border-blue-100 bg-white px-3 py-3 text-[13px] leading-[1.9] text-slate-700">

        {paragraphs.map((paragraph) => (
          <p key={paragraph}>
            {paragraph}
          </p>
        ))}

      </div>

    </details>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default async function EconomicCalendarPageEN() {

  const events = await getEconomicCalendarEvents();

  return (

    <main
      dir="ltr"
      lang="en"
      className="min-h-screen bg-[#f4f7fb] text-[#0f172a]"
    >

      {/* STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            structuredData
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* ===================================================
          01 — COMPACT NAVY HERO
      =================================================== */}

      <section className="relative isolate overflow-hidden border-b border-[#174373] bg-[#071a31]">

        {/* BACKGROUND */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >

          <div className="absolute inset-0 bg-[linear-gradient(245deg,#061326_0%,#092746_55%,#0c4279_100%)]" />

          <div className="absolute -right-32 -top-52 h-[460px] w-[460px] rounded-full bg-blue-500/20 blur-[120px]" />

          <div className="absolute -bottom-72 left-[12%] h-[440px] w-[440px] rounded-full bg-cyan-400/10 blur-[120px]" />

          <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(147,197,253,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(147,197,253,0.55)_1px,transparent_1px)] [background-size:56px_56px]" />

        </div>

        <div className="relative mx-auto w-full max-w-[1520px] px-4 py-4 sm:px-5 sm:py-5 lg:px-7 lg:py-6 xl:px-8">

          {/* BREADCRUMB */}

          <nav
            aria-label="Breadcrumb"
            className="hidden flex-wrap items-center gap-2 text-[10px] font-bold text-blue-200/75 sm:flex sm:text-[11px]"
          >

            <Link
              href="/en"
              className="transition hover:text-white"
            >
              Home
            </Link>

            <span className="text-blue-300/40">
              /
            </span>

            <Link
              href="/en/tools"
              className="transition hover:text-white"
            >
              Trading Tools
            </Link>

            <span className="text-blue-300/40">
              /
            </span>

            <span
              aria-current="page"
              className="text-white"
            >
              Economic Calendar
            </span>

          </nav>

          {/* HERO CONTENT */}

          <div className="mt-0 text-left sm:mt-3">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-[9px] font-extrabold text-blue-100 backdrop-blur-sm sm:text-[10px]">

              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

              Global Economic Calendar

            </div>

            {/* MAIN HEADING */}

            <h1 className="mt-2 text-[28px] font-black leading-[1.35] tracking-[-0.025em] text-white min-[380px]:text-[31px] sm:text-[38px] lg:text-[48px] xl:text-[52px]">

              Economic Calendar

              <span className="text-[#59c0ff]">
                {" "}Today
              </span>

            </h1>

            {/* MOBILE DESCRIPTION */}

            <p className="mt-2 max-w-[600px] text-[12px] font-medium leading-6 text-slate-200 sm:hidden">

              Track key forex and gold market events,
              release times, actual results and forecasts
              in your local time zone.

            </p>

            {/* DESKTOP DESCRIPTION */}

            <p className="mt-2 hidden max-w-[1180px] text-[14px] font-medium leading-7 text-slate-200 sm:block lg:text-[15px] lg:leading-8">

              Follow today's economic calendar and the latest
              forex and gold market events, including economic
              release times, actual results, market forecasts
              and previous readings in your local time zone.

            </p>

            {/* CALENDAR INFORMATION */}

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] font-bold text-blue-100/90 sm:gap-x-4 sm:text-[11px]">

              <span className="inline-flex items-center gap-1.5">

                <span className="relative flex h-2 w-2 shrink-0">

                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50 motion-reduce:animate-none" />

                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />

                </span>

                Regular Data Updates

              </span>

              <span className="h-3 w-px bg-white/20" />

              <span className="inline-flex items-center gap-1.5">

                <span className="text-cyan-300">
                  ✓
                </span>

                Local Time Zone

              </span>

              <span className="hidden h-3 w-px bg-white/20 sm:block" />

              <span className="hidden items-center gap-1.5 sm:inline-flex">

                <span className="text-cyan-300">
                  ✓
                </span>

                Daily & Weekly Events

              </span>

              <span className="hidden h-3 w-px bg-white/20 lg:block" />

              <span className="hidden items-center gap-1.5 lg:inline-flex">

                <span className="text-cyan-300">
                  ✓
                </span>

                Broker Alarab

              </span>

            </div>

          </div>

        </div>

      </section>

      {/* ===================================================
          PAGE NAVIGATION — DESKTOP & TABLET
      =================================================== */}

      <section className="hidden border-b border-slate-200 bg-white sm:block">

        <div className={`${containerClass} py-2`}>

          <nav
            aria-label="Economic calendar sections"
            className="flex flex-wrap items-center gap-2"
          >

            {navigationItems.map((item) => (

              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-[10px] font-extrabold text-slate-700 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600 lg:text-[11px]"
              >

                {item.label}

              </a>

            ))}

          </nav>

        </div>

      </section>

      {/* ===================================================
          02 — ECONOMIC CALENDAR
      =================================================== */}

      <section
        id="economic-calendar"
        className={`${containerClass} scroll-mt-24 py-2.5 sm:py-4 lg:py-5`}
      >

        <div className="min-w-0 rounded-[16px] shadow-[0_10px_35px_rgba(15,23,42,0.055)] sm:rounded-[20px]">

          <EconomicCalendarTool
            language="en"
            events={events}
          />

        </div>

      </section>

      {/* ===================================================
          GLOBAL CENTRAL BANK INTEREST RATES
      =================================================== */}

      <div className={`${containerClass} hidden pb-4 lg:block`}>

        <CentralBankRates language="en" />

      </div>

      {/* ===================================================
          03 — ECONOMIC CALENDAR EDUCATIONAL GUIDE
      =================================================== */}

      <section
        id="economic-calendar-education"
        className={`${containerClass} pb-5 sm:pb-7`}
      >

        <div className="overflow-hidden rounded-[18px] border border-[#d6e0ed] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.045)] sm:rounded-[22px]">

          {/* GUIDE HEADER — MOBILE */}

          <header className={`flex items-center gap-3 ${navyGradient} px-3.5 py-3.5 md:hidden`}>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#8bceff]">

              <BookIcon />

            </div>

            <div className="min-w-0 flex-1">

              <h2 className="text-[19px] font-black leading-7 text-white">

                Economic Calendar Guide

              </h2>

              <p className="mt-0.5 text-[12px] font-bold leading-5 text-[#69c4ff]">

                Understanding Forex News

              </p>

            </div>

          </header>

          {/* GUIDE HEADER — DESKTOP & TABLET */}

          <header className={`relative isolate hidden overflow-hidden ${navyGradient} px-7 py-6 md:block`}>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(147,197,253,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(147,197,253,0.6)_1px,transparent_1px)] [background-size:42px_42px]"
            />

            <div className="relative">

              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold text-blue-100">

                Broker Alarab Guide

              </span>

              <h2 className="mt-2 text-[30px] font-black leading-[1.5] text-white lg:text-[34px]">

                Economic Calendar

                <span className="text-[#69c4ff]">

                  {" "}and News Trading Guide

                </span>

              </h2>

              <p className="mt-2 text-[14px] font-medium leading-7 text-blue-100">

                Learn how to read economic data and understand
                its potential impact on forex, gold and
                global financial markets.

              </p>

            </div>

          </header>

          {/* ===============================================
              ABOUT THE ECONOMIC CALENDAR
          =============================================== */}

          <article className="px-3 py-4 md:px-7 md:py-8 lg:px-9">

            <h2 className={educationalHeadingClass}>

              What Is a Forex Economic Calendar?

            </h2>

            {/* INTRODUCTION WITH MOBILE EXPANSION */}

            <div className="mt-3 md:mt-4">

              <input
                type="checkbox"
                id="expand-economic-calendar-intro-en"
                aria-label="Show full economic calendar introduction"
                className="peer sr-only md:hidden"
              />

              <div className="line-clamp-4 space-y-2.5 text-[14px] leading-[1.9] text-slate-700 peer-checked:line-clamp-none md:line-clamp-none md:space-y-3 md:text-[16px] md:leading-[2.1]">

                {calendarIntroduction.map((paragraph) => (

                  <p key={paragraph}>

                    {paragraph}

                  </p>

                ))}

              </div>

              {/* SHOW MORE — MOBILE */}

              <label
                htmlFor="expand-economic-calendar-intro-en"
                className="mt-3 flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-blue-200 bg-[#edf4fc] px-3 py-2 text-[12px] font-black text-[#174b88] transition hover:bg-blue-100 peer-checked:hidden peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 md:hidden"
              >

                Read More

                <ChevronIcon />

              </label>

              {/* SHOW LESS — MOBILE */}

              <label
                htmlFor="expand-economic-calendar-intro-en"
                className="mt-3 hidden min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-blue-200 bg-[#edf4fc] px-3 py-2 text-[12px] font-black text-[#174b88] transition hover:bg-blue-100 peer-checked:flex peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 md:!hidden"
              >

                Read Less

                <ChevronIcon className="h-4 w-4 rotate-180" />

              </label>

            </div>

            {/* BENEFITS */}

            <div className="mt-4 border-t border-slate-200 pt-3 md:mt-6 md:pt-5">

              <h3 className="text-[16px] font-black leading-7 text-[#102747] md:text-[22px]">

                How Can Traders Benefit from an Economic Calendar?

              </h3>

              <ul className="mt-2.5 grid gap-x-8 gap-y-2 md:mt-3 md:grid-cols-2 md:gap-y-3">

                {calendarBenefits.map((item) => (

                  <li
                    key={item}
                    className="flex items-start gap-2 text-[12px] font-medium leading-6 text-slate-700 md:gap-2.5 md:text-[14px] md:leading-7"
                  >

                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-black text-[#2059a4] md:mt-1 md:h-5 md:w-5 md:text-[12px]"
                    >

                      ✓

                    </span>

                    {item}

                  </li>

                ))}

              </ul>

            </div>

          </article>

          {/* ===============================================
              MAJOR ECONOMIC INDICATORS
          =============================================== */}

          <section
            id="economic-indicators"
            className={`scroll-mt-24 ${educationalSectionClass}`}
          >

            <h2 className={educationalHeadingClass}>

              Key Economic News Affecting Forex and Gold

            </h2>

            <p className={educationalParagraphClass}>

              The importance of economic data varies depending
              on the currency, financial asset and prevailing
              market conditions. Interest rate decisions,
              inflation reports, employment figures and
              economic growth indicators are among the most
              closely monitored releases in global markets.

            </p>

            {/* MOBILE ECONOMIC INDICATORS */}

            <div className="mt-3 overflow-hidden rounded-xl border border-[#d6e0ed] md:hidden">

              <div className="flex items-center justify-between gap-2 bg-[linear-gradient(90deg,#071c34_0%,#0d426f_100%)] px-3 py-2.5 text-white">

                <span className="text-[14px] font-black">

                  Economic Indicators

                </span>

                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-blue-100">

                  {indicators.length} Indicators

                </span>

              </div>

              <div className="divide-y divide-[#dce4ee]">

                {indicators.map((item, index) => (

                  <details
                    key={item.code}
                    className={`group ${
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-[#f5f8fc]"
                    }`}
                  >

                    <summary className="flex min-h-[48px] cursor-pointer list-none items-center gap-2 px-2.5 py-2.5 [&::-webkit-details-marker]:hidden">

                      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-1">

                        <h3 className="min-w-0 text-[13px] font-extrabold leading-6 text-[#102747]">

                          {item.name}

                        </h3>

                        <span className="inline-flex max-w-full items-center rounded bg-[#eaf2fc] px-1.5 py-0.5 text-[10px] font-extrabold leading-4 text-[#2059a4]">

                          {item.code}

                        </span>

                      </div>

                      <ExpandIcon />

                    </summary>

                    <div className="border-t border-blue-100/70 bg-[#f8fbff] px-3 py-3">

                      <p className="text-[13px] leading-[1.9] text-slate-700">

                        {item.text}

                      </p>

                    </div>

                  </details>

                ))}

              </div>

            </div>

            {/* DESKTOP & TABLET INDICATORS TABLE */}

            <div className="mt-5 hidden overflow-hidden rounded-xl border border-[#d6e0ed] md:block">

              <div className="overflow-x-auto">

                <table className="w-full min-w-[620px] border-collapse text-start">

                  <thead className="bg-[linear-gradient(90deg,#071c34_0%,#0b3157_55%,#0d426f_100%)] text-white">

                    <tr>

                      <th
                        scope="col"
                        className="w-[25%] px-4 py-3.5 text-start text-[14px] font-black"
                      >

                        Economic Indicator

                      </th>

                      <th
                        scope="col"
                        className="w-[17%] border-s border-white/10 px-3 py-3.5 text-center text-[14px] font-black"
                      >

                        Name / Abbreviation

                      </th>

                      <th
                        scope="col"
                        className="border-s border-white/10 px-4 py-3.5 text-start text-[14px] font-black"
                      >

                        Importance and Potential Market Impact

                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {indicators.map((item, index) => (

                      <tr
                        key={item.code}
                        className={`border-b border-[#dce4ee] last:border-b-0 ${
                          index % 2 === 0
                            ? "bg-white"
                            : "bg-[#f5f8fc]"
                        }`}
                      >

                        <th
                          scope="row"
                          className="px-4 py-4 text-start text-[15px] font-extrabold leading-7 text-[#102747]"
                        >

                          {item.name}

                        </th>

                        <td className="border-s border-slate-200/70 px-3 py-4 text-center">

                          <span className="inline-flex rounded-md bg-blue-50 px-2 py-1.5 text-[12px] font-extrabold text-[#2059a4]">

                            {item.code}

                          </span>

                        </td>

                        <td className="border-s border-slate-200/70 px-4 py-4 text-[14px] leading-7 text-slate-700">

                          {item.text}

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </div>

            {/* IMPORTANT INFORMATION */}

            <div className="mt-5 border-s-4 border-blue-300 bg-[#f0f5fc] px-3 py-3 text-[13px] leading-7 text-slate-700 md:px-4 md:py-4 md:text-[14px] md:leading-8">

              <strong className="font-black text-[#174b88]">

                Important:

              </strong>

              {" "}

              The importance of an economic indicator is not
              constant. When central banks prioritize inflation,
              markets may become more sensitive to price data.
              During an economic slowdown, employment and growth
              indicators may receive greater attention.

            </div>

          </section>

          {/* ===============================================
              HOW TO READ THE ECONOMIC CALENDAR
          =============================================== */}

          <section
            id="calendar-guide"
            className={`scroll-mt-24 bg-[#fbfcfe] ${educationalSectionClass}`}
          >

            <h2 className={educationalHeadingClass}>

              How to Read an Economic Calendar

            </h2>

            <p className={educationalParagraphClass}>

              Understanding the economic calendar fields helps
              traders interpret scheduled announcements,
              identify affected currencies and compare actual
              results with market forecasts and previous
              readings.

            </p>

            {/* MOBILE READING GUIDE */}

            <div className="mt-3 grid grid-cols-2 items-stretch gap-2 md:hidden">

              {readingGuide.map((item, index) => (

                <div
                  key={item.title}
                  className="min-w-0 rounded-lg border border-[#dce4ee] bg-white p-2.5"
                >

                  <div className="flex min-h-[28px] min-w-0 items-center gap-1.5">

                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-blue-100 bg-[#edf4fc] text-[10px] font-black tabular-nums text-[#174b88]">

                      {String(index + 1).padStart(2, "0")}

                    </span>

                    <h3 className="min-w-0 text-[12px] font-black leading-5 text-[#102747]">

                      {item.title}

                    </h3>

                  </div>

                  <p className="mt-2 text-[12px] leading-[1.85] text-slate-600">

                    {item.text}

                  </p>

                </div>

              ))}

            </div>

            {/* DESKTOP & TABLET READING GUIDE */}

            <div className="mt-5 hidden divide-y divide-slate-200 md:block">

              {readingGuide.map((item, index) => (

                <div
                  key={item.title}
                  className="flex min-w-0 items-start gap-4 py-4"
                >

                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] text-[15px] font-black tabular-nums text-[#174b88]">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-[18px] font-black leading-7 text-[#102747]">

                      {item.title}

                    </h3>

                    <p className="mt-1 text-[15px] leading-7 text-slate-600">

                      {item.text}

                    </p>

                  </div>

                </div>

              ))}

            </div>

            {/* ===============================================
                PRACTICAL EXAMPLE
            =============================================== */}

            <div className="mt-4 overflow-hidden rounded-xl border border-blue-200 bg-white md:mt-6">

              <div className="border-b border-blue-200 bg-[#eaf2fc] px-3 py-3 md:px-5 md:py-3.5">

                <h3 className="text-[14px] font-black leading-6 text-[#102747] md:text-[19px]">

                  Practical Example: Reading US Inflation Data

                </h3>

                <p className="mt-0.5 text-[11px] font-medium text-slate-500 md:mt-1 md:text-[12px]">

                  Hypothetical example for educational purposes

                </p>

              </div>

              <div className="p-3 md:p-5">

                {/* EXAMPLE NUMBERS */}

                <div className="grid grid-cols-3 divide-x divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-[#f8fafc] md:rounded-xl">

                  {[
                    {
                      label: "Actual",
                      value: "3.0%",
                      color: "text-emerald-600",
                    },

                    {
                      label: "Forecast",
                      value: "2.8%",
                      color: "text-[#174b88]",
                    },

                    {
                      label: "Previous",
                      value: "2.6%",
                      color: "text-slate-700",
                    },
                  ].map((item) => (

                    <div
                      key={item.label}
                      className="px-1.5 py-3 text-center md:px-2 md:py-6"
                    >

                      <div className="text-[11px] font-bold text-slate-500 md:text-[14px]">

                        {item.label}

                      </div>

                      <div className={`mt-1 text-[22px] font-black tabular-nums md:mt-2 md:text-[36px] ${item.color}`}>

                        {item.value}

                      </div>

                    </div>

                  ))}

                </div>

                {/* MAIN EXPLANATION */}

                <div className="mt-3 space-y-2.5 text-[13px] leading-[1.9] text-slate-700 md:mt-5 md:space-y-3 md:text-[15px] md:leading-[2]">

                  <p>

                    In this example, markets expected US inflation
                    to increase from 2.6% to 2.8%. However, the actual
                    reading was 3.0%, exceeding market expectations
                    by 0.2 percentage points.

                  </p>

                  {/* MOBILE EXPANDABLE EXPLANATION */}

                  <MobileExpandable
                    openLabel="View Potential Market Impact"
                    closeLabel="Hide Market Impact"
                    paragraphs={inflationExplanation}
                  />

                  {/* DESKTOP & TABLET EXPLANATION */}

                  {inflationExplanation.map((paragraph) => (

                    <p
                      key={paragraph}
                      className="hidden md:block"
                    >

                      {paragraph}

                    </p>

                  ))}

                </div>

              </div>

            </div>

            {/* ===============================================
                FORECAST AND ACTUAL EXPLANATION
            =============================================== */}

            <h3 className="mt-5 text-[16px] font-black leading-7 text-[#102747] md:mt-7 md:text-[22px]">

              What Do Actual, Forecast and Previous Mean?

            </h3>

            {/* MOBILE VALUE EXPLANATION */}

            <div className="mt-3 overflow-hidden rounded-xl border border-[#dce4ee] md:hidden">

              {valueDefinitions.map((item, index) => (

                <div
                  key={item.code}
                  className={`px-3 py-3 ${
                    index > 0
                      ? "border-t border-[#dce4ee]"
                      : ""
                  } ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f8fafc]"
                  }`}
                >

                  <div className="flex items-center justify-between gap-2">

                    <h4 className="text-[14px] font-black text-[#102747]">

                      {item.title}

                    </h4>

                    <span className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold ${item.color} ${item.background}`}>

                      {item.code}

                    </span>

                  </div>

                  <p className="mt-1.5 text-[13px] leading-[1.85] text-slate-600">

                    {item.description}

                  </p>

                </div>

              ))}

              {/* MISSING DATA EXPLANATION */}

              <div className="border-t border-blue-100 bg-[#edf4fc] px-3 py-3">

                <details className="group">

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-[12px] font-extrabold leading-6 text-[#174b88] [&::-webkit-details-marker]:hidden">

                    Why Are Some Calendar Fields Empty?

                    <ChevronIcon className="h-4 w-4 shrink-0 transition group-open:rotate-180" />

                  </summary>

                  <p className="mt-2 text-[13px] leading-[1.9] text-slate-700">

                    {missingDataExplanation}

                  </p>

                </details>

              </div>

            </div>

            {/* DESKTOP & TABLET VALUE EXPLANATION */}

            <div className="mt-3 hidden space-y-3 text-[15px] leading-[2] text-slate-700 md:block">

              {valueDefinitions.map((item) => (

                <p key={item.code}>

                  <strong className="text-[#102747]">

                    {item.title}:

                  </strong>

                  {" "}

                  {item.description}

                </p>

              ))}

              <p>

                {missingDataExplanation}

              </p>

            </div>

          </section>

          {/* ===============================================
              ECONOMIC EVENT IMPORTANCE
          =============================================== */}

          <section className={educationalSectionClass}>

            <h2 className={educationalHeadingClass}>

              Economic Calendar Impact Levels

            </h2>

            <p className={educationalParagraphClass}>

              Economic events are classified according to their
              potential influence on financial markets. The
              economic calendar uses three main impact levels
              to help traders identify releases that may have
              greater relevance to the assets they follow.

            </p>

            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 md:mt-5">

              {importanceLevels.map((item, index) => (

                <div
                  key={item.title}
                  className={`relative flex flex-col gap-2 px-3 py-3 md:flex-row md:items-center md:gap-6 md:px-5 md:py-5 ${
                    index > 0
                      ? "border-t border-slate-200"
                      : ""
                  } ${item.background}`}
                >

                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 start-0 w-[3px] md:w-1 ${item.accent}`}
                  />

                  {/* IMPORTANCE TITLE */}

                  <div className="flex min-w-0 shrink-0 items-center gap-2 md:block md:w-[200px]">

                    <div
                      aria-hidden="true"
                      className="flex shrink-0 items-end gap-[3px]"
                    >

                      {[1, 2, 3].map((bar) => (

                        <span
                          key={bar}
                          className={`w-[5px] rounded-sm ${
                            bar <= item.level
                              ? item.accent
                              : "bg-slate-200"
                          }`}
                          style={{
                            height: `${6 + bar * 5}px`,
                          }}
                        />

                      ))}

                    </div>

                    <h3 className={`text-[15px] font-black leading-6 md:mt-2 md:text-[17px] ${item.textColor} md:text-[#102747]`}>

                      {item.title}

                    </h3>

                    <span className={`mt-1 hidden text-[11px] font-bold md:inline-block ${item.textColor}`}>

                      {item.label}

                    </span>

                  </div>

                  {/* IMPORTANCE DESCRIPTION */}

                  <p className="text-[13px] leading-[1.85] text-slate-700 md:text-[15px] md:leading-8">

                    {item.description}

                  </p>

                </div>

              ))}

            </div>

            <p className="mt-4 text-[13px] leading-7 text-slate-500 md:text-[14px]">

              Impact levels represent the potential importance
              of an event. They do not guarantee the magnitude
              or direction of any market price movement.

            </p>

          </section>

          {/* ===============================================
              ECONOMIC NEWS AND FINANCIAL MARKETS
          =============================================== */}

          <section
            id="economic-news-impact"
            className={`scroll-mt-24 bg-[#fbfcfe] ${educationalSectionClass}`}
          >

            <h2 className={educationalHeadingClass}>

              How Does Economic News Affect Financial Markets?

            </h2>

            <p className={educationalParagraphClass}>

              Financial assets do not always respond to
              economic releases in the same way. Market reactions
              depend on the type of indicator, the economy
              involved, existing market expectations and
              liquidity conditions.

            </p>

            <div className="mt-3 overflow-hidden rounded-xl border border-[#dce4ee] md:mt-5 md:rounded-none md:border-0 md:divide-y md:divide-slate-200">

              {marketImpactItems.map((item, index) => (

                <div key={item.number}>

                  {/* MOBILE EXPANDABLE SECTION */}

                  <details className={`group md:hidden ${
                    index > 0
                      ? "border-t border-[#dce4ee]"
                      : ""
                  } ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f5f8fc]"
                  }`}>

                    <summary className="flex min-h-[52px] cursor-pointer list-none items-center gap-2 px-3 py-3 [&::-webkit-details-marker]:hidden">

                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#eaf2fc] text-[11px] font-black text-[#174b88]">

                        {item.number}

                      </span>

                      <h3 className="min-w-0 flex-1 text-[13px] font-black leading-6 text-[#102747]">

                        {item.title}

                      </h3>

                      <ExpandIcon />

                    </summary>

                    <div className="space-y-2.5 border-t border-blue-100 bg-[#f8fbff] px-3 py-3 text-[13px] leading-[1.9] text-slate-700">

                      {item.paragraphs.map((paragraph) => (

                        <p key={paragraph}>

                          {paragraph}

                        </p>

                      ))}

                    </div>

                  </details>

                  {/* DESKTOP & TABLET */}

                  <article className="hidden py-5 md:block">

                    <div className="flex items-center gap-3">

                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[13px] font-black text-[#174b88]">

                        {item.number}

                      </span>

                      <h3 className="text-[21px] font-black leading-8 text-[#102747]">

                        {item.title}

                      </h3>

                    </div>

                    <div className="mt-3 space-y-2.5 ps-12 text-[15px] leading-[2] text-slate-700">

                      {item.paragraphs.map((paragraph) => (

                        <p key={paragraph}>

                          {paragraph}

                        </p>

                      ))}

                    </div>

                  </article>

                </div>

              ))}

            </div>

          </section>

          {/* ===============================================
              TRADING NEWS AND RISK MANAGEMENT
          =============================================== */}

          <section className={educationalSectionClass}>

            <h2 className={educationalHeadingClass}>

              How to Use the Economic Calendar Before Trading

            </h2>

            <p className={educationalParagraphClass}>

              An economic calendar can be used as part of a
              market monitoring and risk management plan,
              whether you rely on fundamental analysis,
              technical analysis or a combination of both.

            </p>

            {/* TRADING STEPS */}

            <div className="mt-3 divide-y divide-slate-200 md:mt-5">

              {tradingSteps.map((item, index) => (

                <div
                  key={item.title}
                  className="flex min-w-0 items-start gap-2.5 py-3 md:gap-4 md:py-4"
                >

                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#174b88] text-[11px] font-black text-white md:mt-0 md:h-8 md:w-8 md:text-[13px]">

                    {index + 1}

                  </span>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-[15px] font-black leading-6 text-[#102747] md:text-[19px] md:leading-normal">

                      {item.title}

                    </h3>

                    <p className="mt-1 text-[13px] leading-[1.85] text-slate-700 md:mt-2 md:text-[15px] md:leading-8">

                      {item.text}

                    </p>

                  </div>

                </div>

              ))}

            </div>

            {/* RISK NOTICE */}

            <div className="mt-4 rounded-xl border border-amber-200 bg-[#fffbeb] p-3 md:mt-6 md:p-5">

              <div className="flex items-center gap-2">

                <WarningIcon className="h-5 w-5 shrink-0 text-amber-600 md:h-6 md:w-6" />

                <h3 className="text-[15px] font-black leading-6 text-[#854d0e] md:text-[21px] md:leading-normal">

                  Risks of Trading During Economic News Releases

                </h3>

              </div>

              <p className="mt-2 text-[13px] leading-[1.85] text-amber-900 md:mt-3 md:text-[15px] md:leading-8">

                Major economic announcements may cause rapid
                price movements, wider spreads, reduced liquidity
                and slippage. Financial leverage can magnify
                the impact of these movements on trading capital.
                Stop-loss orders may not be executed at the
                requested price during volatile market conditions.

              </p>

              <Link
                href="/en/tools/risk-calculator"
                className="mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#174b88] px-3 py-2.5 text-[13px] font-extrabold text-white transition hover:bg-[#2059a4] md:mt-4 md:inline-flex md:w-auto md:px-4"
              >

                Risk Calculator

                <span aria-hidden="true">

                  →

                </span>

              </Link>

            </div>

          </section>

          {/* ===============================================
              TIMEZONE AND AUTOMATIC UPDATES
          =============================================== */}

          <section className={educationalSectionClass}>

            <h2 className={educationalHeadingClass}>

              Economic Calendar in Your Local Time Zone

            </h2>

            <div className="mt-3 space-y-2.5 text-[14px] leading-[1.9] text-slate-700 md:mt-4 md:space-y-3 md:text-[16px] md:leading-[2]">

              <p>

                {timezoneParagraphs[0]}

              </p>

              {/* MOBILE EXPANDABLE TIMEZONE GUIDE */}

              <MobileExpandable
                openLabel="Read More About Local Time Zones"
                closeLabel="Read Less"
                paragraphs={timezoneParagraphs.slice(1)}
              />

              {/* DESKTOP & TABLET */}

              {timezoneParagraphs.slice(1).map((paragraph) => (

                <p
                  key={paragraph}
                  className="hidden md:block"
                >

                  {paragraph}

                </p>

              ))}

            </div>

            {/* MOBILE RELATED LINK */}

            <Link
              href="/en/tools/market-hours"
              className="mt-3 flex min-h-11 items-center justify-between gap-2 rounded-lg border border-blue-100 bg-[#f0f6fd] px-3 py-2.5 text-[13px] font-extrabold text-[#2059a4] md:hidden"
            >

              <span>

                Forex Market Hours and Trading Sessions

              </span>

              <span
                aria-hidden="true"
                className="shrink-0"
              >

                →

              </span>

            </Link>

            {/* DESKTOP & TABLET RELATED LINK */}

            <Link
              href="/en/tools/market-hours"
              className="mt-4 hidden items-center gap-2 text-[14px] font-extrabold text-[#2059a4] hover:underline md:inline-flex"
            >

              Explore Forex Market Hours and Global Trading Sessions

              <span aria-hidden="true">

                →

              </span>

            </Link>

          </section>

        </div>

      </section>

      {/* ===================================================
          04 — RELATED ARTICLES AND TRADING TOOLS
      =================================================== */}

      <section className={`${containerClass} pb-4 md:pb-7`}>

        <div className="overflow-hidden rounded-[18px] border border-[#d6e0ed] bg-white shadow-sm md:rounded-[22px]">

          {/* MOBILE SECTION HEADER */}

          <div className="flex items-center gap-2.5 bg-[linear-gradient(115deg,#071a30_0%,#104579_100%)] px-3.5 py-3.5 md:hidden">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#8bceff]">

              <BookIcon className="h-5 w-5" />

            </div>

            <h2 className="text-[18px] font-black leading-7 text-white">

              Keep Learning with Broker Alarab

            </h2>

          </div>

          {/* DESKTOP & TABLET SECTION HEADER */}

          <div className="hidden border-b border-slate-200 bg-[#edf4fc] px-6 py-5 md:block">

            <h2 className="text-[26px] font-black text-[#102747]">

              Keep Learning with Broker Alarab

            </h2>

            <p className="mt-1 text-[14px] leading-7 text-slate-600">

              Explore articles and trading tools to better understand
              economic news, financial markets and risk management.

            </p>

          </div>

          <div className="grid divide-y divide-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">

            {/* =============================================
                RELATED ARTICLES
            ============================================= */}

            <div className="px-3 py-4 md:px-6 md:py-5">

              <h3 className="flex items-center gap-2 text-[16px] font-black leading-7 text-[#102747] md:text-[20px]">

                <span className="h-5 w-[3px] shrink-0 rounded-full bg-[#2875cc] md:w-1" />

                Economic News and Market Insights

              </h3>

              <div className="mt-2 divide-y divide-slate-200 md:mt-3">

                {relatedArticles.map((item) => (

                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex min-h-[48px] items-center justify-between gap-2 py-2.5 md:gap-3 md:py-4"
                  >

                    <div className="min-w-0 flex-1">

                      <h4 className="text-[13px] font-extrabold leading-6 text-[#102747] transition group-hover:text-[#2059a4] md:text-[15px] md:leading-7">

                        {item.title}

                      </h4>

                      <p className="sr-only md:not-sr-only md:mt-1 md:text-[13px] md:leading-6 md:text-slate-500">

                        {item.description}

                      </p>

                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#2059a4] transition group-hover:bg-blue-100 md:h-8 md:w-8 md:rounded-lg"
                    >

                      →

                    </span>

                  </Link>

                ))}

              </div>

            </div>

            {/* =============================================
                RELATED TOOLS
            ============================================= */}

            <div className="px-3 py-4 md:px-6 md:py-5">

              <h3 className="flex items-center gap-2 text-[16px] font-black leading-7 text-[#102747] md:text-[20px]">

                <span className="h-5 w-[3px] shrink-0 rounded-full bg-[#2875cc] md:w-1" />

                Free Trading Tools

              </h3>

              {/* MOBILE TOOLS GRID */}

              <div className="mt-3 grid grid-cols-2 gap-2 md:hidden">

                {relatedTools.map((item, index) => (

                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex min-h-[52px] min-w-0 items-center gap-2 rounded-lg border border-blue-100 bg-[#f0f6fd] px-2.5 py-2.5 transition hover:bg-blue-100"
                  >

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[#174b88]">

                      <ToolIcon index={index} />

                    </span>

                    <div className="min-w-0 flex-1">

                      <h4 className="text-[12px] font-extrabold leading-5 text-[#174b88]">

                        {item.title}

                      </h4>

                      <span className="sr-only">

                        {item.description}

                      </span>

                    </div>

                  </Link>

                ))}

              </div>

              {/* DESKTOP & TABLET TOOLS */}

              <div className="mt-3 hidden divide-y divide-slate-200 md:block">

                {relatedTools.map((item) => (

                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between gap-3 py-4"
                  >

                    <div className="min-w-0">

                      <h4 className="text-[15px] font-extrabold leading-7 text-[#102747] transition group-hover:text-[#2059a4]">

                        {item.title}

                      </h4>

                      <p className="mt-1 text-[13px] leading-6 text-slate-500">

                        {item.description}

                      </p>

                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2059a4] transition group-hover:bg-blue-100"
                    >

                      →

                    </span>

                  </Link>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ===================================================
          05 — FREQUENTLY ASKED QUESTIONS
      =================================================== */}

      <section
        id="faq"
        className={`${containerClass} scroll-mt-24 pb-5 sm:pb-7`}
      >

        <div className="overflow-hidden rounded-[18px] border border-[#d6e0ed] bg-white shadow-sm sm:rounded-[22px]">

          {/* MOBILE FAQ HEADER */}

          <div className={`flex items-center gap-2.5 ${navyGradient} px-3.5 py-3.5 md:hidden`}>

            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-[21px] font-black text-[#8bceff]"
            >

              ?

            </span>

            <h2 className="text-[18px] font-black leading-7 text-white">

              Frequently Asked Questions

            </h2>

          </div>

          {/* DESKTOP & TABLET FAQ HEADER */}

          <div className={`hidden ${navyGradient} px-7 py-6 md:block`}>

            <div className="flex items-center gap-3">

              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[23px] font-black text-[#8bceff]"
              >

                ?

              </span>

              <div>

                <h2 className="text-[28px] font-black leading-[1.5] text-white">

                  Economic Calendar FAQs

                </h2>

                <p className="mt-1 text-[13px] leading-6 text-blue-100">

                  Answers to common questions about economic
                  releases and financial market events.

                </p>

              </div>

            </div>

          </div>

          {/* FAQ ITEMS */}

          <div className="divide-y divide-slate-200 px-3 md:px-7">

            {faqItems.map((item) => (

              <details
                key={item.question}
                className="group"
              >

                <summary className="flex min-h-[46px] cursor-pointer list-none items-center justify-between gap-2.5 py-3 text-[14px] font-extrabold leading-[1.8] text-[#102747] transition hover:text-[#2059a4] md:gap-4 md:py-5 md:text-[16px] md:leading-7 [&::-webkit-details-marker]:hidden">

                  <span className="min-w-0 flex-1">

                    {item.question}

                  </span>

                  {/* MOBILE EXPAND ICON */}

                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#edf4fc] text-[#174b88] transition group-open:rotate-180 md:hidden">

                    <ChevronIcon className="h-3.5 w-3.5" />

                  </span>

                  {/* DESKTOP & TABLET EXPAND ICON */}

                  <span
                    aria-hidden="true"
                    className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-lg font-bold text-[#2059a4] transition group-open:rotate-45 group-open:bg-[#174b88] group-open:text-white md:flex"
                  >

                    +

                  </span>

                </summary>

                <div className="pb-3 text-[13px] leading-[1.9] text-slate-700 md:pb-5 md:pe-3 md:text-[15px] md:leading-[2]">

                  <p className="rounded-lg bg-[#f5f8fc] px-3 py-2.5 md:rounded-none md:bg-transparent md:p-0">

                    {item.answer}

                  </p>

                </div>

              </details>

            ))}

          </div>

        </div>

      </section>

      {/* ===================================================
          06 — DATA SOURCES AND METHODOLOGY
      =================================================== */}

      <section className={`${containerClass} pb-6 sm:pb-9`}>

        {/* ===============================================
            MOBILE DATA SOURCES
        =============================================== */}

        <div className="overflow-hidden rounded-[18px] border border-[#d6e0ed] bg-white md:hidden">

          {/* MOBILE HEADER */}

          <div className="flex items-center gap-2.5 border-b border-blue-100 bg-[#edf4fc] px-3.5 py-3">

            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#e0ebf9] text-[18px] font-black text-[#174b88]"
            >

              i

            </span>

            <h2 className="min-w-0 text-[18px] font-black leading-7 text-[#102747]">

              Data Sources and Methodology

            </h2>

          </div>

          {/* MOBILE CONTENT */}

          <div className="p-3.5">

            <p className="text-[13px] leading-[1.9] text-slate-700">

              The Broker Alarab economic calendar uses
              economic data supplied by its data provider,
              with economic indicator explanations and
              editorial content prepared by Broker Alarab.

            </p>

            {/* DATA PROVIDER */}

            <a
              href="https://www.financecalendar.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex min-h-11 flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-100 bg-[#f5f8fc] px-3 py-2.5 transition hover:bg-blue-50"
            >

              <div className="flex min-w-0 items-center gap-1.5">

                <DatabaseIcon />

                <span className="text-[12px] font-bold text-slate-600">

                  Data Provider

                </span>

              </div>

              <div className="flex shrink-0 items-center gap-1.5">

                <span className="text-[12px] font-black text-[#174b88]">

                  Finance Calendar

                </span>

                <ExternalLinkIcon />

              </div>

            </a>

            {/* EXPANDABLE METHODOLOGY */}

            <div className="mt-3">

              <MobileExpandable
                openLabel="View Data Methodology"
                closeLabel="Hide Data Methodology"
                paragraphs={methodologyParagraphs}
              />

            </div>

            {/* MOBILE RISK DISCLAIMER */}

            <div className="mt-4 border-t border-slate-200 pt-3">

              <div className="flex items-center gap-1.5">

                <WarningIcon className="h-4 w-4 shrink-0 text-amber-600" />

                <h3 className="text-[14px] font-black text-[#854d0e]">

                  Risk Disclaimer

                </h3>

              </div>

              <p className="mt-2 text-[12px] leading-[1.9] text-slate-600">

                {riskDisclaimer}

              </p>

            </div>

          </div>

        </div>

        {/* ===============================================
            DESKTOP & TABLET DATA SOURCES
        =============================================== */}

        <div className="hidden rounded-[22px] border border-[#d6e0ed] bg-white p-6 md:block">

          <div className="flex items-start gap-3">

            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] text-[18px] font-black text-[#174b88]"
            >

              i

            </span>

            <div className="min-w-0 flex-1">

              <h2 className="text-[22px] font-black leading-8 text-[#102747]">

                Economic Calendar Data Sources and Methodology

              </h2>

              <div className="mt-3 space-y-3 text-[14px] leading-[2] text-slate-600">

                <p>

                  The Broker Alarab economic calendar uses
                  economic data provided by

                  {" "}

                  <a
                    href="https://www.financecalendar.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-extrabold text-[#2059a4] hover:underline"
                  >

                    Finance Calendar

                  </a>

                  , with economic indicator explanations and
                  editorial content prepared by Broker Alarab.

                </p>

                {methodologyParagraphs.map((paragraph) => (

                  <p key={paragraph}>

                    {paragraph}

                  </p>

                ))}

              </div>

            </div>

          </div>

          <div className="mt-5 border-t border-slate-200 pt-4">

            <p className="text-[13px] leading-7 text-slate-500">

              <strong className="font-extrabold text-slate-700">

                Risk Disclaimer:

              </strong>

              {" "}

              {riskDisclaimer}

            </p>

          </div>

        </div>

      </section>

      {/* ===================================================
          MOBILE EDUCATIONAL CONTENT STYLES
      =================================================== */}

      <style>{`

        @media (max-width: 767px) {

          #economic-calendar-education {
            min-width: 0;
            max-width: 100%;
          }

          /* SECTION SPACING */

          #economic-calendar-education > div > article,
          #economic-calendar-education > div > section {
            padding: 16px 12px;
          }

          /* MAIN SECTION HEADINGS */

          #economic-calendar-education > div > article > h2,
          #economic-calendar-education > div > section > h2 {
            font-size: 18px;
            line-height: 1.65;
            padding-inline-start: 9px;
            border-inline-start-width: 3px;
          }

          /* INTRODUCTORY PARAGRAPHS */

          #economic-calendar-education > div > section > p {
            margin-top: 10px;
            font-size: 14px;
            line-height: 1.9;
          }

          /* SUBHEADINGS */

          #economic-calendar-education > div > section > h3 {
            font-size: 16px;
            line-height: 1.7;
          }

          /* TEXT WRAPPING */

          #economic-calendar-education p {
            overflow-wrap: anywhere;
          }

          /* MARKET IMPACT */

          #economic-news-impact article {
            padding-top: 12px;
            padding-bottom: 12px;
          }

          #economic-news-impact article h3 {
            font-size: 15px;
            line-height: 1.7;
          }

          #economic-news-impact article p {
            font-size: 13px;
            line-height: 1.9;
          }

          #economic-news-impact article > div:last-child {
            margin-top: 8px;
          }

          /* FAQ SECTION */

          #faq h2 {
            font-size: 18px;
            line-height: 1.6;
          }

          #faq summary {
            font-size: 14px;
            line-height: 1.8;
            padding-top: 12px;
            padding-bottom: 12px;
          }

          #faq details > div {
            font-size: 13px;
            line-height: 1.9;
            padding-bottom: 12px;
          }

        }

      `}</style>

    </main>

  );

}