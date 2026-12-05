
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

const PAGE_URL =
  `${SITE_URL}/en/tools/economic-calendar`;

const AR_PAGE_URL =
  `${SITE_URL}/tools/economic-calendar`;

const PAGE_TITLE =
  "Economic Calendar Today – Forex News";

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

    question:
      "What is an economic calendar?",

    answer:
      "An economic calendar is a schedule of upcoming economic data releases, financial events and central bank announcements that may influence forex, gold, stocks, commodities and other global financial markets.",

  },

  {

    question:
      "What are the most important economic events today?",

    answer:
      "The most important economic events vary from day to day. Use the impact filter in the Broker Alarab economic calendar to identify high-impact releases and follow the countdown to the next major scheduled announcement.",

  },

  {

    question:
      "Which economic news events affect the forex market the most?",

    answer:
      "Major forex market events include central bank interest rate decisions, US Non-Farm Payrolls (NFP), Consumer Price Index (CPI), unemployment reports, Gross Domestic Product (GDP), retail sales and Purchasing Managers' Index (PMI) releases.",

  },

  {

    question:
      "Which economic news events affect gold prices?",

    answer:
      "Gold prices are particularly sensitive to Federal Reserve decisions, US inflation reports, employment data and Treasury yields. Economic releases that differ significantly from market expectations may contribute to increased volatility in gold prices.",

  },

  {

    question:
      "How do I read an economic calendar?",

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

    question:
      "What do the colors in the economic calendar mean?",

    answer:
      "Red indicates high-impact events, orange indicates medium-impact events and yellow indicates low-impact events. Numerical colors highlight comparisons between actual results and forecasts, or forecasts and previous readings. They do not necessarily indicate whether a market will rise or fall.",

  },

  {

    question:
      "Can I view the economic calendar in my local time zone?",

    answer:
      "Yes. The calendar automatically detects your device's time zone. You can also manually select a supported time zone, including New York, London, Toronto, Sydney, Tokyo, Dubai and Riyadh.",

  },

  {

    question:
      "Is the economic calendar updated automatically?",

    answer:
      "The calendar periodically checks for updated economic releases, forecasts and previous readings without requiring a page refresh. Actual results are displayed when available from the data provider. Some releases may be delayed or revised.",

  },

  {

    question:
      "Can I view next week's economic calendar?",

    answer:
      "Yes. You can switch between last week, this week and next week, or select an individual day to view its scheduled economic events, subject to data availability.",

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

    href:
      "/en/articles/us-inflation-impact-on-gold",

  },

  {

    title: "How Gold Reacts to Federal Reserve Decisions",

    description:
      "Explore how US monetary policy and interest rate decisions can influence gold markets.",

    href:
      "/en/articles/gold-reaction-fed-decisions",

  },

  {

    title: "Best Time to Trade Gold",

    description:
      "Learn about global trading sessions and periods of higher liquidity in the gold market.",

    href:
      "/en/articles/best-time-to-trade-gold",

  },

  {

    title: "How to Trade Gold for Beginners",

    description:
      "A practical introduction to gold trading, position sizing and risk management.",

    href:
      "/en/articles/gold-trading-for-beginners",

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
   IMPORTANCE LEVELS
========================================================= */

const importanceLevels = [

  {

    title: "High-Impact Events",

    color: "border-red-100 bg-red-50/60",

    dot: "bg-red-500",

    text:
      "Major interest rate decisions, inflation releases and US employment reports that may contribute to significant market volatility.",

  },

  {

    title: "Medium-Impact Events",

    color: "border-orange-100 bg-orange-50/60",

    dot: "bg-orange-400",

    text:
      "Selected economic activity indicators, labor market releases and central bank speeches that may influence market expectations.",

  },

  {

    title: "Low-Impact Events",

    color: "border-amber-100 bg-amber-50/60",

    dot: "bg-amber-400",

    text:
      "Secondary economic indicators and statistical releases that generally have a more limited immediate market impact under normal conditions.",

  },

];


/* =========================================================
   TRADING RISKS
========================================================= */

const tradingRisks = [

  {

    title: "Wider Spreads",

    text:
      "Bid-ask spreads may increase during periods of heightened volatility or reduced liquidity.",

  },

  {

    title: "Slippage",

    text:
      "Trading orders may be executed at prices different from the requested levels.",

  },

  {

    title: "Sudden Price Movements",

    text:
      "Unexpected economic releases can cause rapid changes in market prices.",

  },

  {

    title: "Financial Leverage",

    text:
      "Leverage can magnify the financial impact of price movements on your trading capital.",

  },

];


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

      name:
        "Broker Alarab Economic Calendar",

      alternateName:
        "Forex Economic Calendar",

      url: PAGE_URL,

      description: PAGE_DESCRIPTION,

      applicationCategory:
        "FinanceApplication",

      operatingSystem: "Any",

      browserRequirements:
        "Requires a modern web browser",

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

        "Countdown to the next high-impact event",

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

const panelClass =
  "min-w-0 overflow-hidden rounded-[16px] border border-slate-200 bg-white sm:rounded-[20px]";

const headingClass =
  "text-[19px] font-black leading-[1.5] text-[#102747] sm:text-[25px]";

const paragraphClass =
  "text-[13px] font-medium leading-[1.95] text-slate-600 sm:text-[14px]";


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
          01 — COMPACT PAGE HEADER
      =================================================== */}

      <section className="border-b border-slate-200 bg-white">

        <div className={`${containerClass} py-3 sm:py-4`}>

          {/* BREADCRUMB */}

          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold text-slate-500 sm:text-[11px]"
          >

            <Link
              href="/en"
              className="hover:text-brand-600"
            >

              Home

            </Link>

            <span className="text-slate-300">

              /

            </span>

            <Link
              href="/en/tools"
              className="hover:text-brand-600"
            >

              Trading Tools

            </Link>

            <span className="text-slate-300">

              /

            </span>

            <span
              aria-current="page"
              className="text-slate-700"
            >

              Economic Calendar

            </span>

          </nav>


          {/* MAIN HEADING */}

          <h1 className="text-[30px] font-black leading-[1.3] tracking-tight text-[#091b32] sm:text-[33px] lg:text-[52px] lg:leading-[1.2]">

            Economic Calendar

            <span className="text-brand-600">

              {" "}Today

            </span>

          </h1>


          {/* SHORT INTRODUCTION */}

          <p className="mt-2.5 max-w-[1100px] text-[13px] font-medium leading-[1.9] text-slate-600 sm:mt-1.5 sm:text-[13px] sm:leading-7 lg:mt-4 lg:text-[16px] lg:leading-8">

            Track the latest economic events affecting forex and
            gold markets, including release times, actual results,
            market forecasts and previous readings in your local
            time zone.

          </p>


          {/* QUICK NAVIGATION — DESKTOP */}

          <nav
            aria-label="Economic calendar sections"
            className="mt-3 hidden flex-wrap items-center gap-4 border-t border-slate-100 pt-2 text-[11px] font-bold text-brand-600 sm:flex"
          >

            <a
              href="#economic-calendar"
              className="hover:underline"
            >

              Economic Calendar

            </a>

            <a
              href="#central-bank-rates"
              className="hover:underline"
            >

              Global Interest Rates

            </a>

            <a
              href="#economic-indicators"
              className="hover:underline"
            >

              Key Economic Indicators

            </a>

            <a
              href="#calendar-guide"
              className="hover:underline"
            >

              How to Read the Calendar

            </a>

            <a
              href="#faq"
              className="hover:underline"
            >

              FAQs

            </a>

          </nav>

        </div>

      </section>


      {/* ===================================================
          02 — ECONOMIC CALENDAR
      =================================================== */}

      <section
        id="economic-calendar"
        className={`${containerClass} scroll-mt-24 py-2.5 sm:py-4`}
      >

        <EconomicCalendarTool
          language="en"
          events={events}
        />

      </section>


      {/* ===================================================
          GLOBAL CENTRAL BANK INTEREST RATES
      =================================================== */}

      <div className={`${containerClass} pb-4`}>

        <CentralBankRates language="en" />

      </div>


      {/* ===================================================
          03 — ABOUT THE ECONOMIC CALENDAR
      =================================================== */}

      <section className={`${containerClass} pb-4`}>

        <div className={`${panelClass} p-4 sm:p-6`}>

          <h2 className={headingClass}>

            What Is a Forex Economic Calendar?

          </h2>

          <p className={`mt-3 ${paragraphClass}`}>

            A forex economic calendar is a financial market tool
            that helps traders track scheduled economic data
            releases, central bank meetings and monetary policy
            announcements around the world. These events may
            influence currency exchange rates, gold, stocks,
            oil and other financial assets.

          </p>

          <p className={`mt-3 ${paragraphClass}`}>

            The Broker Alarab economic calendar allows you to
            follow daily and weekly economic news, compare actual
            results with market forecasts and previous readings
            when available, and identify important events using
            impact classifications and economic indicator
            explanations.

          </p>

          <p className={`mt-3 ${paragraphClass}`}>

            Both fundamental and technical traders use economic
            calendars to identify periods of potential market
            volatility, changing liquidity and wider trading
            spreads, particularly around major economic releases.

          </p>

        </div>

      </section>


      {/* ===================================================
          04 — ECONOMIC INDICATORS
      =================================================== */}

      <section
        id="economic-indicators"
        className={`${containerClass} scroll-mt-24 pb-4`}
      >

        <div className={panelClass}>

          <div className="border-b border-slate-100 bg-[#f8fafc] p-4 sm:p-6">

            <h2 className={headingClass}>

              Key Economic News Affecting Forex and Gold

            </h2>

            <p className={`mt-2 ${paragraphClass}`}>

              Explore the major economic indicators monitored
              by traders to assess economic conditions, interest
              rate expectations and future monetary policy.

            </p>

          </div>

          <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:gap-3 sm:p-5 xl:grid-cols-3">

            {indicators.map((item) => (

              <article
                key={item.code}
                className="min-w-0 rounded-xl border border-slate-200 bg-[#fbfdff] p-3 sm:p-4"
              >

                {/* INDICATOR CODE AND TITLE */}

                <div className="flex min-w-0 items-center gap-2.5">

                  <span className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-blue-50 px-2 py-1.5 text-[10px] font-black leading-4 text-brand-600">

                    {item.code}

                  </span>

                  <h3 className="min-w-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px] sm:leading-7">

                    {item.name}

                  </h3>

                </div>


                {/* INDICATOR DESCRIPTION */}

                <p className="mt-2 text-[12px] font-medium leading-7 text-slate-600">

                  {item.text}

                </p>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================
          05 — HOW TO READ THE CALENDAR
      =================================================== */}

      <section
        id="calendar-guide"
        className={`${containerClass} scroll-mt-24 pb-4`}
      >

        <div className={panelClass}>

          <div className="border-b border-slate-100 bg-[#f8fafc] p-4 sm:p-6">

            <h2 className={headingClass}>

              How to Read an Economic Calendar

            </h2>

            <p className={`mt-2 ${paragraphClass}`}>

              Understanding the different economic calendar
              fields helps you track market releases and compare
              published results with market expectations.

            </p>

          </div>

          <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-3 sm:p-5 lg:grid-cols-3">

            {readingGuide.map((item, index) => (

              <article
                key={item.title}
                className="min-w-0 rounded-xl border border-slate-200 bg-[#fbfdff] p-3 sm:p-4"
              >

                <div className="flex min-w-0 items-center gap-2.5">

                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[12px] font-black text-brand-600">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <h3 className="min-w-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

                    {item.title}

                  </h3>

                </div>

                <p className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                  {item.text}

                </p>

              </article>

            ))}

          </div>


          {/* PRACTICAL EXAMPLE */}

          <div className="mx-3 mb-3 rounded-xl border border-blue-100 bg-[#f1f6fd] p-4 sm:mx-5 sm:mb-5">

            <h3 className="text-[14px] font-black text-[#102747]">

              Example: Reading an Economic Data Release

            </h3>

            <p className="mt-2 text-[12px] leading-7 text-slate-600">

              Suppose the market forecast for US inflation is
              2.8%, the previous reading is 2.6%, and the actual
              result is released at 3.0%. In this example,
              inflation has exceeded market expectations.

              This may influence interest rate expectations,
              although the direction of the US dollar and gold
              also depends on broader market conditions and
              other information released at the same time.

            </p>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">

              <div className="min-w-0 rounded-lg border border-blue-100 bg-white p-3">

                <div className="text-[10px] font-bold text-slate-500">

                  Actual

                </div>

                <div className="mt-1 text-[20px] font-black tabular-nums text-emerald-600">

                  3.0%

                </div>

              </div>

              <div className="min-w-0 rounded-lg border border-blue-100 bg-white p-3">

                <div className="text-[10px] font-bold text-slate-500">

                  Forecast

                </div>

                <div className="mt-1 text-[20px] font-black tabular-nums text-[#102747]">

                  2.8%

                </div>

              </div>

              <div className="min-w-0 rounded-lg border border-blue-100 bg-white p-3">

                <div className="text-[10px] font-bold text-slate-500">

                  Previous

                </div>

                <div className="mt-1 text-[20px] font-black tabular-nums text-[#102747]">

                  2.6%

                </div>

              </div>

            </div>

            <p className="mt-2 text-[10px] text-slate-500">

              Hypothetical educational example, not current
              economic data.

            </p>

          </div>

        </div>

      </section>


      {/* ===================================================
          06 — IMPORTANCE LEVELS
      =================================================== */}

      <section className={`${containerClass} pb-4`}>

        <div className={`${panelClass} p-4 sm:p-6`}>

          <h2 className={headingClass}>

            Economic Calendar Impact Levels

          </h2>

          <p className={`mt-2 ${paragraphClass}`}>

            Economic events are classified according to their
            potential market impact, helping traders identify
            releases relevant to the currencies and financial
            assets they follow.

          </p>

          <div className="mt-4 grid gap-2.5 md:grid-cols-3">

            {importanceLevels.map((item) => (

              <article
                key={item.title}
                className={`rounded-xl border p-4 ${item.color}`}
              >

                <h3 className="flex items-center gap-2 text-[13px] font-black text-[#102747]">

                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`}
                  />

                  {item.title}

                </h3>

                <p className="mt-2 text-[12px] leading-7 text-slate-600">

                  {item.text}

                </p>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================
          07 — TRADING RISKS
      =================================================== */}

      <section className={`${containerClass} pb-4`}>

        <div className={`${panelClass} p-4 sm:p-6`}>

          <h2 className={headingClass}>

            Risks of Trading During Economic News Releases

          </h2>

          <p className={`mt-3 ${paragraphClass}`}>

            Financial market volatility may increase around major
            economic announcements, especially when actual
            results differ significantly from expectations.
            Understanding these risks is important before
            making trading or investment decisions.

          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">

            {tradingRisks.map((item) => (

              <article
                key={item.title}
                className="min-w-0 rounded-xl border border-slate-100 bg-[#f8fafc] p-3 sm:p-4"
              >

                <h3 className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">

                  {item.title}

                </h3>

                <p className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                  {item.text}

                </p>

              </article>

            ))}

          </div>

          <Link
            href="/en/tools/risk-calculator"
            className="mt-4 inline-flex rounded-lg bg-brand-600 px-4 py-2.5 text-[12px] font-black text-white transition hover:opacity-90"
          >

            Risk Calculator

          </Link>

        </div>

      </section>


      {/* ===================================================
          08 — RELATED ARTICLES
      =================================================== */}

      <section className={`${containerClass} pb-4`}>

        <div className={panelClass}>

          <div className="border-b border-slate-100 p-4 sm:p-5">

            <h2 className={headingClass}>

              Economic News and Market Insights

            </h2>

          </div>

          <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">

            {relatedArticles.map((item) => (

              <Link
                key={item.href}
                href={item.href}
                className="group flex min-w-0 flex-col rounded-xl border border-slate-200 bg-[#fbfdff] p-4 transition hover:border-brand-300 hover:bg-blue-50/30"
              >

                <h3 className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-brand-600">

                  {item.title}

                </h3>

                <p className="mb-3 mt-2 flex-1 text-[12px] leading-6 text-slate-500">

                  {item.description}

                </p>

                <span className="border-t border-slate-100 pt-2 text-[11px] font-black text-brand-600">

                  Read More →

                </span>

              </Link>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================
          09 — RELATED TOOLS
      =================================================== */}

      <section className={`${containerClass} pb-4`}>

        <div className={panelClass}>

          <div className="border-b border-slate-100 p-4 sm:p-5">

            <h2 className={headingClass}>

              More Trading Tools

            </h2>

          </div>

          <div className="grid grid-cols-2 gap-2.5 p-3 sm:p-5 xl:grid-cols-4">

            {relatedTools.map((item) => (

              <Link
                key={item.href}
                href={item.href}
                className="group min-w-0 rounded-xl border border-slate-200 bg-[#fbfdff] p-3 transition hover:border-brand-300 sm:p-4"
              >

                <h3 className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-brand-600">

                  {item.title}

                </h3>

                <p className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

                  {item.description}

                </p>

                <span className="mt-3 block text-[11px] font-black text-brand-600">

                  Use Tool →

                </span>

              </Link>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================
          10 — FAQ
      =================================================== */}

      <section
        id="faq"
        className={`${containerClass} scroll-mt-24 pb-4`}
      >

        <div className={panelClass}>

          <div className="border-b border-slate-100 bg-[#f8fafc] p-4 sm:p-5">

            <h2 className={headingClass}>

              Economic Calendar FAQs

            </h2>

          </div>

          <div className="space-y-2 p-3 sm:p-5">

            {faqItems.map((item) => (

              <details
                key={item.question}
                className="group rounded-xl border border-slate-200 bg-white"
              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-3 text-[13px] font-black leading-6 text-[#102747] sm:p-4 [&::-webkit-details-marker]:hidden">

                  {item.question}

                  <span
                    aria-hidden="true"
                    className="shrink-0 text-lg text-brand-600 transition group-open:rotate-45"
                  >

                    +

                  </span>

                </summary>

                <p className="border-t border-slate-100 px-3 py-3 text-[12px] leading-7 text-slate-600 sm:px-4 sm:text-[13px]">

                  {item.answer}

                </p>

              </details>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================
          11 — SOURCES AND METHODOLOGY
      =================================================== */}

      <section className={`${containerClass} pb-5 sm:pb-8`}>

        <div className={`${panelClass} p-4 sm:p-5`}>

          <h2 className="text-[17px] font-black leading-7 text-[#102747] sm:text-[22px]">

            Economic Calendar Data Sources and Methodology

          </h2>

          <p className="mt-2 text-[12px] font-medium leading-7 text-slate-600 sm:text-[13px]">

            The Broker Alarab economic calendar uses economic
            data provided by

            {" "}

            <a
              href="https://www.financecalendar.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand-600 hover:underline"
            >

              Finance Calendar

            </a>

            , with economic indicator explanations and editorial
            content prepared by Broker Alarab. Data is updated
            periodically, and some results may be delayed or
            subject to revision.

          </p>

          <div className="mt-3 border-t border-slate-200 pt-3">

            <p className="text-[11px] leading-6 text-slate-500 sm:text-[12px]">

              The economic calendar is provided for informational
              and educational purposes only and does not
              constitute a recommendation to buy or sell any
              financial instrument. Economic data should be
              verified with official sources before making
              trading decisions.

            </p>

          </div>

        </div>

      </section>

    </main>

  );

}
