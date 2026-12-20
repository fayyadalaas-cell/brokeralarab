import type { Metadata } from "next";
import Link from "next/link";
import MarketHoursToolEN from "../../../../app/components/MarketHoursToolEN";

/* =========================================================
   BROKER ALARAB
   GLOBAL FOREX & STOCK MARKET HOURS — ENGLISH
========================================================= */

const SITE_URL = "https://brokeralarab.com";

const PAGE_URL = `${SITE_URL}/en/tools/market-hours`;

const PAGE_TITLE =
  "Forex Market Hours & Global Trading Sessions";

const PAGE_DESCRIPTION =
  "Check forex market opening and closing times, global trading sessions and stock exchange hours in your local time zone, with countdowns and daylight saving adjustments.";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
  title: PAGE_TITLE,

  description: PAGE_DESCRIPTION,

  keywords: [
    "forex market hours",
    "forex trading hours",
    "when does the forex market open",
    "when does the forex market close",
    "forex market open now",
    "forex market opening time",
    "forex trading sessions",
    "forex market hours today",
    "forex session overlap",
    "London forex session",
    "New York forex session",
    "Tokyo forex session",
    "Sydney forex session",
    "London New York overlap",
    "global market hours",
    "stock market hours",
    "NYSE trading hours",
    "Nasdaq trading hours",
    "London Stock Exchange hours",
    "Tokyo Stock Exchange hours",
    "Australian Securities Exchange hours",
    "forex market hours UK",
    "forex market hours Australia",
    "forex market hours Canada",
    "forex market hours Singapore",
    "forex market hours Malaysia",
    "forex market hours South Africa",
    "trading hours in my time zone",
    "daylight saving forex trading hours",
  ],

  alternates: {
    canonical: PAGE_URL,

    languages: {
      ar: `${SITE_URL}/tools/market-hours`,
      en: PAGE_URL,
      "x-default": PAGE_URL,
    },
  },

  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Broker Alarab",
    locale: "en_US",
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
   FOREX SESSION DATA
========================================================= */

const forexSessions = [
  {
    id: "sydney",
    flag: "au",
    name: "Sydney Session",
    english: "Pacific Trading Session",
    region: "Oceania",
    open: "08:00",
    close: "17:00",
    timezone: "Sydney local time",
    color: "#0891b2",

    pairs: ["AUD/USD", "NZD/USD", "AUD/JPY"],

    description:
      "The Sydney session represents the beginning of daily forex activity in the Pacific region. It is influenced by Australian and New Zealand economic releases and developments across Asian markets.",

    characteristics:
      "Liquidity may be relatively limited during parts of the session compared with periods when European and North American markets overlap.",
  },

  {
    id: "tokyo",
    flag: "jp",
    name: "Tokyo Session",
    english: "Asian Trading Session",
    region: "Asia",
    open: "09:00",
    close: "18:00",
    timezone: "Tokyo local time",
    color: "#d97706",

    pairs: ["USD/JPY", "EUR/JPY", "AUD/JPY"],

    description:
      "The Tokyo session is a major period of Asian forex activity, influenced by Japanese economic data, Bank of Japan policy and developments across regional financial markets.",

    characteristics:
      "Trading activity varies according to economic events and available liquidity. Japanese yen currency pairs may be particularly sensitive to domestic developments.",
  },

  {
    id: "london",
    flag: "gb",
    name: "London Session",
    english: "European Trading Session",
    region: "Europe",
    open: "08:00",
    close: "17:00",
    timezone: "London local time",
    color: "#2563eb",

    pairs: ["EUR/USD", "GBP/USD", "EUR/GBP"],

    description:
      "London is one of the world's leading foreign exchange centres. Trading activity increases as European financial institutions and international market participants enter the market.",

    characteristics:
      "Liquidity in major currency pairs may increase, particularly during the overlap between London and New York trading sessions.",
  },

  {
    id: "new-york",
    flag: "us",
    name: "New York Session",
    english: "North American Trading Session",
    region: "North America",
    open: "08:00",
    close: "17:00",
    timezone: "New York local time",
    color: "#6366f1",

    pairs: ["EUR/USD", "USD/CAD", "GBP/USD"],

    description:
      "The New York session is influenced by US economic releases, Federal Reserve policy decisions, Treasury yields and movements in the US dollar.",

    characteristics:
      "Market volatility may increase around major inflation reports, employment releases and monetary policy announcements.",
  },
];

/* =========================================================
   STOCK EXCHANGE REGULAR HOURS
========================================================= */

const stockExchanges = [
  {
    flag: "us",
    name: "US Stock Market",
    english: "NYSE / Nasdaq",
    timezone: "New York",
    open: "09:30",
    close: "16:00",
    note: "Regular equity trading session",
    source: "https://www.nyse.com/markets/hours-calendars",

    articleHref: "/en/articles/us-stock-market-hours",
    articleLabel: "US Stock Market Guide",
  },
  {
    flag: "gb",
    name: "London Stock Exchange",
    english: "LSE",
    timezone: "London",
    open: "08:00",
    close: "16:30",
    note: "Regular trading hours",
    source: "https://www.londonstockexchange.com/",

    articleHref: "/en/articles/london-stock-exchange-hours",
    articleLabel: "London Stock Exchange Guide",
  },
  {
    flag: "jp",
    name: "Tokyo Stock Exchange",
    english: "Japan Exchange Group — JPX",
    timezone: "Tokyo",
    open: "09:00",
    close: "15:30",
    note: "Lunch break: 11:30–12:30",
    source:
      "https://www.jpx.co.jp/english/equities/trading/domestic/01.html",

    articleHref: null,
    articleLabel: null,
  },
  {
    flag: "au",
    name: "Australian Stock Market",
    english: "Australian Securities Exchange — ASX",
    timezone: "Sydney",
    open: "10:00",
    close: "16:00",
    note: "Approximate continuous trading hours",
    source: "https://www.asx.com.au/",

    articleHref: null,
    articleLabel: null,
  },
];

/* =========================================================
   RELATED ARTICLES
========================================================= */

const relatedArticles = [
  {
    title: "Forex Market Opening and Closing Times",

    description:
      "Discover global forex trading hours, weekly market openings, closures and the major trading session overlaps.",

    href: "/en/articles/forex-market-hours",

    label: "Markets & Economy",

    icon: "clock",
  },
  {
    title: "Gold and Forex Holiday Trading Hours 2026",

    description:
      "Explore Christmas and New Year trading schedules, market closures and exceptional changes to forex and gold trading hours.",

    href: "/en/articles/gold-forex-holiday-trading-hours-2026",

    label: "Markets & Economy",

    icon: "clock",
  },
  {
    title: "Best Time to Trade Gold",

    description:
      "Explore gold market activity across major global trading sessions and periods of increased liquidity and volatility.",

    href: "/en/articles/best-time-to-trade-gold",

    label: "Markets & Economy",

    icon: "chart",
  },
  {
    title: "Fixed vs Variable Spreads",

    description:
      "Understand how market liquidity, trading sessions and different spread structures affect forex trading costs.",

    href: "/en/articles/fixed-vs-variable-spread",

    label: "Trading Guides",

    icon: "book",
  },
];

/* =========================================================
   RELATED TRADING TOOLS
========================================================= */

const relatedTools = [
  {
    title: "Risk Management Calculator",

    description:
      "Calculate your potential financial exposure and position risk before opening a trade.",

    href: "/en/tools/risk-calculator",

    icon: "shield",
  },

  {
    title: "Margin Calculator",

    description:
      "Calculate the required margin based on your trade size and selected leverage.",

    href: "/en/tools/margin-calculator",

    icon: "calculator",
  },

  {
    title: "Pip Value Calculator",

    description:
      "Calculate the financial value of price movements based on currency pair and position size.",

    href: "/en/tools/pip-calculator",

    icon: "chart",
  },

  {
    title: "Price Action Trading Strategy",

    description:
      "Learn how to interpret market trends, price structure, support and resistance levels.",

    href: "/en/strategies/price-action",

    icon: "chart",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const faqItems = [
  {
    question: "When does the forex market open?",

    answer:
      "The conventional weekly forex trading schedule begins on Sunday at 5:00 PM New York time. Depending on your local time zone, this may correspond to Sunday evening or Monday morning. Exact opening times may vary by broker, instrument and public holiday.",
  },

  {
    question: "When does the forex market close on Friday?",

    answer:
      "The forex market generally closes for the weekend at 5:00 PM New York time on Friday. In some international time zones, the weekly close occurs during the early hours of Saturday. Broker-specific trading schedules may differ.",
  },

  {
    question: "Is the forex market open right now?",

    answer:
      "The interactive market hours tool above calculates whether the forex market is open or closed according to the conventional weekly trading schedule. It also displays active sessions and countdowns. This is a schedule-based calculation rather than a direct market status feed.",
  },

  {
    question: "Is the forex market open 24 hours a day?",

    answer:
      "Forex trading generally operates nearly 24 hours a day, five days a week, as trading activity moves between international financial centres. Some brokers and instruments may have short daily maintenance or rollover breaks.",
  },

  {
    question: "Is the forex market open on weekends?",

    answer:
      "Conventional retail forex trading is generally unavailable during most of the weekend. The standard weekly session resumes on Sunday evening in New York, which may already be Monday in Asia or Australia.",
  },

  {
    question: "What time does forex open in the United Kingdom?",

    answer:
      "The conventional Sunday opening at 5:00 PM New York time usually corresponds to 10:00 PM in London when the US and UK are both following their respective summer or winter time schedules. During different daylight saving transition weeks, the local time may shift.",
  },

  {
    question: "What time does the forex market open in Australia?",

    answer:
      "The reference weekly opening generally occurs on Monday morning in Australia. The exact time depends on the city and daylight saving rules. Select Sydney or Perth in the time zone menu to calculate the relevant local opening time.",
  },

  {
    question: "What time does forex open in Canada?",

    answer:
      "The conventional weekly forex opening occurs at 5:00 PM Sunday in Toronto and generally at 2:00 PM Sunday in Vancouver. Canada has several time zones, so traders should use the time zone of their own city.",
  },

  {
    question: "What time does forex open in Singapore and Malaysia?",

    answer:
      "Based on the reference weekly opening at 5:00 PM New York time, the forex market normally opens at 5:00 AM Monday during US daylight saving time and 6:00 AM Monday during US standard time in Singapore and Malaysia.",
  },

  {
    question: "What are the four main forex trading sessions?",

    answer:
      "The four commonly referenced forex sessions are Sydney, Tokyo, London and New York. These represent conventional periods of financial market activity rather than official opening and closing times of centralised currency exchanges.",
  },

  {
    question: "What is the best time to trade forex?",

    answer:
      "There is no universally best trading time. The London–New York overlap can offer relatively high liquidity, but volatility, trading costs and execution risks may also change. The appropriate trading period depends on the instrument, strategy and market conditions.",
  },

  {
    question: "When do London and New York forex sessions overlap?",

    answer:
      "The conventional London and New York forex sessions typically overlap for around four hours on normal trading days. The duration and local timing may change when the UK and United States adjust their clocks on different dates.",
  },

  {
    question: "Do forex trading hours change with daylight saving time?",

    answer:
      "Yes. The United States, United Kingdom and parts of Australia observe daylight saving time on different schedules, while countries such as Japan and Singapore do not. This tool uses actual calendar dates and IANA time zones to calculate the relevant local times.",
  },

  {
    question: "What time does the US stock market open?",

    answer:
      "Regular trading on the New York Stock Exchange and Nasdaq normally runs from 9:30 AM to 4:00 PM New York time on trading days. Public holidays, early closures and exceptional circumstances may change the schedule.",
  },

  {
    question: "Are New York forex session hours the same as NYSE hours?",

    answer:
      "No. The New York forex session refers to a broader period of activity in the decentralised foreign exchange market. NYSE and Nasdaq have defined regular equity trading hours, which should be treated as a separate schedule.",
  },

  {
    question: "Are gold trading hours the same as forex market hours?",

    answer:
      "Gold trading hours depend on the specific instrument and broker. Gold CFDs, futures and other products may have daily trading breaks or different weekly opening and closing times. Always check the relevant contract specifications.",
  },

  {
    question: "Does the market hours tool use my local time automatically?",

    answer:
      "Yes. The tool automatically reads the time zone configured in your browser or device. You can also manually select another country or city without changing your device settings or providing precise location access.",
  },

  {
    question: "Does the tool include exchange holidays?",

    answer:
      "The current version calculates standard weekly trading schedules and regular exchange hours. Public holidays, early closures and exceptional market interruptions are not currently included. Always confirm exceptional trading dates with the relevant exchange or broker.",
  },
];

/* =========================================================
   OFFICIAL REFERENCE SOURCES
========================================================= */

const sources = [
  {
    name: "OANDA",

    description:
      "Broker-specific forex trading schedules and weekly opening and closing times.",

    url: "https://www.oanda.com/",
  },

  {
    name: "New York Stock Exchange — NYSE",

    description:
      "Official market hours, exchange holidays and early closing schedules.",

    url: "https://www.nyse.com/markets/hours-calendars",
  },

  {
    name: "Nasdaq",

    description:
      "Official information about US equity markets and trading schedules.",

    url: "https://www.nasdaq.com/",
  },

  {
    name: "London Stock Exchange",

    description:
      "Official London Stock Exchange information and trading schedules.",

    url: "https://www.londonstockexchange.com/",
  },

  {
    name: "Japan Exchange Group — JPX",

    description:
      "Official Tokyo Stock Exchange morning and afternoon trading hours.",

    url: "https://www.jpx.co.jp/english/equities/trading/domestic/01.html",
  },

  {
    name: "Australian Securities Exchange — ASX",

    description:
      "Official information about Australian equity trading phases.",

    url: "https://www.asx.com.au/",
  },

  {
    name: "IANA Time Zone Database",

    description:
      "Technical reference for international time zones and daylight saving rules.",

    url: "https://www.iana.org/time-zones",
  },
];

/* =========================================================
   REUSABLE STYLE CLASSES
========================================================= */

const containerClass =
  "mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8 xl:px-10";

const panelClass =
  "min-w-0 overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_14px_42px_rgba(15,23,42,0.045)]";

const headingClass =
  "text-[22px] font-black leading-[1.35] text-[#102747] sm:text-[28px] lg:text-[32px]";

const paragraphClass =
  "text-[13px] font-medium leading-[2] text-slate-600 sm:text-[14px]";

/* =========================================================
   COUNTRY FLAG — SVG IMAGE
========================================================= */

function CountryFlag({
  flag,
  className = "",
}: {
  flag: string;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[5px] border border-slate-200 bg-white shadow-sm ${className}`}
    >
      <img
        src={`https://flagcdn.com/${flag}.svg`}
        alt=""
        aria-hidden="true"
        width={48}
        height={32}
        className="h-full w-full object-cover"
        draggable={false}
      />
    </span>
  );
}

/* =========================================================
   REUSABLE ICONS
========================================================= */

function SmallIcon({
  name,
  className = "",
}: {
  name: string;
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
      className={`h-5 w-5 ${className}`}
    >

      {name === "clock" ? (

        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>

      ) : name === "globe" ? (

        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
        </>

      ) : name === "shield" ? (

        <>
          <path d="m12 3 8 3v6c0 4-3.5 7-8 9-4.5-2-8-5-8-9V6z" />
          <path d="m9 12 2 2 4-4" />
        </>

      ) : name === "book" ? (

        <>
          <path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1z" />
          <path d="M12 6v14" />
        </>

      ) : name === "calculator" ? (

        <>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 3h2m4 0h2" />
        </>

      ) : name === "arrow" ? (

        <>
          <path d="M5 12h14m-7-7 7 7-7 7" />
        </>

      ) : name === "layers" ? (

        <>
          <path d="m12 3 9 5-9 5-9-5z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </>

      ) : (

        <>
          <path d="M4 4v16h16" />
          <path d="m7 14 4-4 3 3 6-7" />
        </>

      )}

    </svg>
  );
}

/* =========================================================
   SHARED SECTION HEADER
========================================================= */

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-slate-100 bg-[linear-gradient(135deg,#f8fbff_0%,#ffffff_100%)] px-4 py-5 sm:px-6 sm:py-6">

      {eyebrow && (

        <span className="mb-2 inline-flex items-center gap-2 text-[11px] font-black text-brand-600">

          <span className="h-4 w-[3px] rounded-full bg-brand-500" />

          {eyebrow}

        </span>

      )}

      <h2 className={headingClass}>

        {title}

      </h2>

      {description && (

        <p className="mt-2 max-w-[1000px] text-[12px] font-medium leading-7 text-slate-500 sm:text-[14px]">

          {description}

        </p>

      )}

    </div>
  );
}

/* =========================================================
   RELATED LINK CARD
========================================================= */

function ResourceCard({
  title,
  description,
  href,
  icon,
  label,
  action = "View Details",
}: {
  title: string;
  description: string;
  href: string;
  icon: string;
  label?: string;
  action?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-w-0 flex-col rounded-[17px] border border-slate-200 bg-[#fbfdff] p-4 transition duration-300 hover:border-brand-300 hover:bg-brand-50/30 hover:shadow-[0_8px_24px_rgba(30,91,184,0.07)] sm:p-5"
    >

      <div className="flex items-center justify-between gap-2">

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-600">

          <SmallIcon name={icon} />

        </span>

        {label && (

          <span className="rounded-md bg-[#edf4fc] px-2 py-1 text-[9px] font-black text-brand-600">

            {label}

          </span>

        )}

      </div>

      <h3 className="mt-3 text-[14px] font-black leading-7 text-[#102747] transition group-hover:text-brand-600 sm:text-[16px]">

        {title}

      </h3>

      <p className="mb-4 mt-2 flex-1 text-[11px] font-medium leading-6 text-slate-500 sm:text-[12px] sm:leading-7">

        {description}

      </p>

      <span className="flex items-center gap-2 border-t border-slate-100 pt-3 text-[11px] font-black text-brand-600">

        {action}

        <SmallIcon
          name="arrow"
          className="!h-4 !w-4 transition-transform group-hover:translate-x-1"
        />

      </span>

    </Link>
  );
}

/* =========================================================
   STRUCTURED DATA
========================================================= */

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Broker Alarab",
      alternateName: "بروكر العرب",
      inLanguage: ["ar", "en"],

      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },

    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Broker Alarab",
      alternateName: "بروكر العرب",
      url: SITE_URL,
    },

    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      headline: PAGE_TITLE,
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
        "@id": `${PAGE_URL}#market-hours-tool`,
      },

      hasPart: [
        {
          "@id": `${PAGE_URL}#faq`,
        },
      ],

      about: [
        {
          "@type": "Thing",
          name: "Forex Market Hours",
        },
        {
          "@type": "Thing",
          name: "Forex Trading Sessions",
        },
        {
          "@type": "Thing",
          name: "Global Stock Exchanges",
        },
        {
          "@type": "Thing",
          name: "NYSE",
        },
        {
          "@type": "Thing",
          name: "Nasdaq",
        },
        {
          "@type": "Thing",
          name: "London Stock Exchange",
        },
        {
          "@type": "Thing",
          name: "Tokyo Stock Exchange",
        },
        {
          "@type": "Thing",
          name: "Australian Securities Exchange",
        },
      ],
    },

    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#market-hours-tool`,
      name: "Forex and Global Market Hours Tool",
      alternateName: "Broker Alarab Market Hours Tool",
      url: PAGE_URL,
      description: PAGE_DESCRIPTION,

      applicationCategory: "FinanceApplication",
      applicationSubCategory: "Forex Market Hours Tool",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      inLanguage: "en",

      provider: {
        "@id": `${SITE_URL}/#organization`,
      },

      mainEntityOfPage: {
        "@id": `${PAGE_URL}#webpage`,
      },

      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },

      featureList: [
        "Schedule-based forex market status",
        "Four major forex trading sessions",
        "Global stock exchange trading hours",
        "Automatic local time zone detection",
        "Manual country and time zone selection",
        "Opening and closing countdowns",
        "Forex session overlap calculations",
        "Automatic daylight saving adjustments",
        "Daily market hours timeline",
        "International forex trading hours by country",
      ],

      audience: {
        "@type": "Audience",

        audienceType:
          "Forex traders, stock traders, investors and financial market participants",
      },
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
          name: "Market Hours",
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
   MAIN PAGE
========================================================= */

export default function MarketHoursPage() {
  return (
    <main
      dir="ltr"
      className="min-h-screen bg-[#f4f7fb] text-[#0f172a]"
    >

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            structuredData
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* =====================================================
          01 — COMPACT PREMIUM HERO
      ====================================================== */}

      <section className="relative overflow-hidden border-b border-slate-200 bg-[linear-gradient(135deg,#edf4ff_0%,#f9fbff_60%,#e9f2ff_100%)]">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(30,91,184,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(30,91,184,0.055)_1px,transparent_1px)] [background-size:45px_45px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-36 h-[340px] w-[340px] rounded-full bg-brand-200/40 blur-[90px]"
        />

        <div className={`${containerClass} relative py-4 sm:py-6 lg:py-7`}>

          {/* BREADCRUMB */}

          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-2 text-[10px] font-bold text-slate-500 sm:mb-5 sm:text-[11px]"
          >

            <Link
              href="/en"
              className="transition hover:text-brand-600"
            >

              Home

            </Link>

            <span className="text-slate-300">/</span>

            <Link
              href="/en/tools"
              className="transition hover:text-brand-600"
            >

              Trading Tools

            </Link>

            <span className="text-slate-300">/</span>

            <span
              aria-current="page"
              className="text-slate-700"
            >

              Market Hours

            </span>

          </nav>

          {/* HERO CONTENT */}

          <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-10">

            <div className="min-w-0">

              <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-[10px] font-black text-brand-600 shadow-sm">

                <SmallIcon
                  name="clock"
                  className="!h-3.5 !w-3.5"
                />

                Global Market Hours Centre

              </div>

              <h1 className="mt-3 text-[28px] font-black leading-[1.25] tracking-[-0.025em] text-[#07111f] sm:text-[38px] lg:text-[40px] xl:text-[46px]">

                Forex Market Hours

                <span className="block text-brand-600">

                  & Global Trading Sessions

                </span>

              </h1>

              <p className="mt-3 max-w-[970px] text-[12px] font-medium leading-7 text-slate-600 sm:text-[14px] lg:text-[15px] lg:leading-8">

                Track forex market opening and closing
                times, major stock exchanges and the
                Sydney, Tokyo, London and New York
                trading sessions. View all schedules
                automatically in your local time zone
                or select another country.

              </p>

              {/* DESKTOP FEATURES */}

              <div className="mt-4 hidden flex-wrap gap-2 lg:flex">

                {[
                  {
                    title: "Automatic Local Time",
                    icon: "globe",
                  },
                  {
                    title: "Real-Time Countdowns",
                    icon: "clock",
                  },
                  {
                    title: "DST Adjustments",
                    icon: "layers",
                  },
                  {
                    title: "Global Trading Sessions",
                    icon: "chart",
                  },
                ].map((item) => (

                  <span
                    key={item.title}
                    className="inline-flex items-center gap-2 rounded-lg border border-white bg-white/90 px-3 py-2 text-[10px] font-bold text-slate-600 shadow-sm"
                  >

                    <SmallIcon
                      name={item.icon}
                      className="!h-3.5 !w-3.5 text-brand-600"
                    />

                    {item.title}

                  </span>

                ))}

              </div>

            </div>

            {/* COMPACT DESKTOP INFORMATION PANEL */}

            <div className="hidden grid-cols-2 gap-2 rounded-[20px] border border-brand-100 bg-white/80 p-3 shadow-[0_10px_30px_rgba(30,91,184,0.07)] lg:grid">

              {[
                {
                  value: "24/5",
                  label: "Forex Market",
                },
                {
                  value: "04",
                  label: "Forex Sessions",
                },
                {
                  value: "04",
                  label: "Stock Exchanges",
                },
                {
                  value: "16",
                  label: "Global Markets",
                },
              ].map((item) => (

                <div
                  key={item.label}
                  className="rounded-[13px] border border-slate-200/80 bg-[#f7faff] px-2 py-3 text-center"
                >

                  <div className="text-[26px] font-black leading-none tabular-nums text-brand-600 xl:text-[30px]">

                    {item.value}

                  </div>

                  <div className="mt-2 text-[10px] font-bold leading-5 text-slate-600">

                    {item.label}

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          02 — INTERACTIVE MARKET HOURS TOOL
      ====================================================== */}

      <section
        id="market-hours-tool"
        className={`${containerClass} scroll-mt-24 py-4 sm:py-6`}
      >

        <MarketHoursToolEN />

      </section>

      {/* =====================================================
          03 — QUICK FOREX ANSWER
      ====================================================== */}

      <section className={`${containerClass} pb-4 sm:pb-6`}>

        <div className={panelClass}>

          <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">

            {/* EXPLANATION */}

            <div className="p-5 sm:p-7 lg:p-8">

              <span className="inline-flex items-center gap-2 text-[11px] font-black text-brand-600">

                <span className="h-4 w-[3px] rounded-full bg-brand-500" />

                Weekly Forex Trading Hours

              </span>

              <h2 className={`mt-2 ${headingClass}`}>

                When Does the Forex Market Open and Close?

              </h2>

              <p className={`mt-3 ${paragraphClass}`}>

                The foreign exchange market operates
                nearly 24 hours a day, five days a week.
                The conventional trading week begins
                on Sunday evening in New York and
                continues across international financial
                centres until Friday evening.

              </p>

              <p className={`mt-3 ${paragraphClass}`}>

                Local opening and closing times vary
                according to your location and seasonal
                clock changes. The interactive tool
                automatically converts these schedules
                to your selected time zone.

              </p>

              <a
                href="#market-hours-tool"
                className="mt-4 inline-flex items-center gap-2 text-[12px] font-black text-brand-600 hover:underline"
              >

                Check Forex Market Status

                <SmallIcon
                  name="arrow"
                  className="!h-4 !w-4"
                />

              </a>

            </div>

            {/* WEEKLY REFERENCE HOURS */}

            <div className="border-t border-brand-100 bg-[#f2f7fd] p-4 sm:p-6 lg:border-l lg:border-t-0">

              <div className="mb-3 text-[11px] font-black text-slate-500">

                Reference Schedule — New York Time

              </div>

              <div className="grid grid-cols-2 gap-3">

                <div className="rounded-[17px] border border-emerald-200 bg-white p-3 text-center sm:p-5">

                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-black text-emerald-700">

                    <span className="h-2 w-2 rounded-full bg-emerald-500" />

                    Market Opens

                  </div>

                  <div className="mt-3 text-[27px] font-black tabular-nums text-emerald-700 sm:text-[34px]">

                    17:00

                  </div>

                  <div className="mt-2 text-[12px] font-black text-[#102747]">

                    Sunday

                  </div>

                </div>

                <div className="rounded-[17px] border border-slate-200 bg-white p-3 text-center sm:p-5">

                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-black text-slate-600">

                    <span className="h-2 w-2 rounded-full bg-slate-400" />

                    Market Closes

                  </div>

                  <div className="mt-3 text-[27px] font-black tabular-nums text-brand-600 sm:text-[34px]">

                    17:00

                  </div>

                  <div className="mt-2 text-[12px] font-black text-[#102747]">

                    Friday

                  </div>

                </div>

              </div>

              <div className="mt-3 rounded-xl border border-blue-100 bg-white/80 px-3 py-3 text-[11px] font-medium leading-6 text-slate-500">

                These are conventional reference hours.
                Actual execution times may differ by
                broker, financial instrument, public
                holiday or scheduled trading interruption.

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          04 — FOREX TRADING SESSIONS
      ====================================================== */}

      {/* =====================================================
    04 — FOREX TRADING SESSIONS
====================================================== */}

<section
  id="forex-sessions"
  className={`${containerClass} scroll-mt-24 py-4 sm:py-6`}
>

  <div className={panelClass}>

    <SectionHeader
      eyebrow="Foreign Exchange Market"
      title="The Four Major Forex Trading Sessions"
      description="Explore the opening and closing times, major currency pairs and market characteristics of the four global forex trading sessions."
    />

    <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">

      {forexSessions.map((session) => (

        <Link
          key={session.id}
          href={`/en/articles/${session.id}-forex-session`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read the ${session.name} forex guide — opens in a new tab`}
          className="group relative flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-[#fbfdff] p-3.5 !no-underline transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600 sm:p-5"
        >

          {/* Session Accent */}

          <div
            className="absolute inset-x-0 top-0 h-[4px]"
            style={{
              backgroundColor: session.color,
            }}
          />

          {/* Session Header */}

          <div className="flex min-h-[54px] min-w-0 items-center gap-3 sm:min-h-[64px]">

            <div className="flex h-[43px] w-[58px] shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm sm:h-[54px] sm:w-[76px]">

              <CountryFlag
                flag={session.flag}
                className="h-[27px] w-[41px] sm:h-[34px] sm:w-[51px]"
              />

            </div>

            <div className="min-w-0 flex-1">

              <h3 className="!m-0 text-[16px] font-black leading-6 text-[#102747] transition group-hover:text-brand-600 sm:text-[18px]">

                {session.name}

              </h3>

              <div className="mt-1 text-[10px] font-bold leading-4 text-slate-500">

                {session.english} · {session.region}

              </div>

            </div>

          </div>

          {/* Opening & Closing Hours */}

          <div className="mt-3 rounded-[13px] border border-slate-200 bg-white p-3 text-center sm:mt-4">

            <div
              dir="ltr"
              className="grid grid-cols-2 items-center"
              style={{
                color: session.color,
              }}
            >

              {/* Opening */}

              <div className="min-w-0">

                <div className="text-[10px] font-medium opacity-80 sm:text-[11px]">

                  Opens

                </div>

                <bdi
                  dir="ltr"
                  className="mt-1 block text-[21px] font-black leading-tight tabular-nums sm:text-[24px]"
                >

                  {session.open}

                </bdi>

              </div>

              {/* Closing */}

              <div className="min-w-0 border-l border-slate-200">

                <div className="text-[10px] font-medium opacity-80 sm:text-[11px]">

                  Closes

                </div>

                <bdi
                  dir="ltr"
                  className="mt-1 block text-[21px] font-black leading-tight tabular-nums sm:text-[24px]"
                >

                  {session.close}

                </bdi>

              </div>

            </div>

            <div className="mt-2 text-[10px] font-bold text-slate-500">

              {session.timezone}

            </div>

          </div>

          {/* Session Description */}

          <p className="mb-0 mt-3 text-[11px] font-medium leading-6 text-slate-600 sm:mt-4 sm:text-[12px] sm:leading-7">

            {session.description}

          </p>

          <p className="mb-3 mt-2 hidden flex-1 text-[11px] leading-7 text-slate-500 sm:block">

            {session.characteristics}

          </p>

          {/* Currency Pairs */}

          <div className="mt-3 border-t border-slate-200 pt-3 sm:mt-auto">

            <div className="mb-2 text-[10px] font-bold text-slate-500">

              Associated Currency Pairs

            </div>

            <div
              dir="ltr"
              className="flex flex-wrap gap-1.5"
            >

              {session.pairs.map((pair) => (
                <span
                  key={pair}
                  className="rounded-md border border-blue-100 bg-[#edf4fc] px-2 py-1 text-[10px] font-black text-brand-600"
                >

                  {pair}

                </span>
              ))}

            </div>

          </div>

          {/* Article Link */}

          <div
            className="mt-3 flex min-h-[40px] items-center justify-between gap-2 rounded-lg border bg-white px-3 py-2 text-[11px] font-black transition group-hover:bg-slate-50 sm:text-[12px]"
            style={{
              color: session.color,
              borderColor: `${session.color}35`,
            }}
          >

            <span>

              Read {session.name} Guide

            </span>

            <span
              aria-hidden="true"
              className="shrink-0 text-[17px] leading-none"
            >

              ↗

            </span>

          </div>

        </Link>

      ))}

    </div>

    <div className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-[11px] font-medium leading-6 text-slate-500 sm:px-6">

      Forex sessions represent conventional periods
      of market activity, not formal exchange opening
      and closing hours. Associated currency pairs
      are examples, not recommendations or indications
      of potential profitability.

    </div>

  </div>

</section>

      {/* =====================================================
          05 — SESSION OVERLAPS & MARKET LIQUIDITY
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">

          {/* SESSION OVERLAP */}

          <article className={`${panelClass} p-5 sm:p-7`}>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-brand-50 text-brand-600">

              <SmallIcon name="layers" />

            </div>

            <h2 className={`mt-4 ${headingClass}`}>

              What Are Forex Session Overlaps?

            </h2>

            <p className={`mt-3 ${paragraphClass}`}>

              A forex session overlap occurs when
              two major regional trading sessions
              are active at the same time. These
              periods can bring together financial
              institutions and market participants
              from different regions.

            </p>

            <div className="mt-5 rounded-[17px] border border-blue-100 bg-[#f3f7fd] p-4">

              <div className="flex flex-wrap items-center justify-center gap-3">

                <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-3 py-2">

                  <CountryFlag
                    flag="gb"
                    className="h-[24px] w-[36px]"
                  />

                  <span className="text-[13px] font-black text-[#102747]">

                    London

                  </span>

                </div>

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-[15px] font-black text-brand-600">

                  +

                </span>

                <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-3 py-2">

                  <CountryFlag
                    flag="us"
                    className="h-[24px] w-[36px]"
                  />

                  <span className="text-[13px] font-black text-[#102747]">

                    New York

                  </span>

                </div>

              </div>

              <div className="mt-4 space-y-2.5">

                <div className="relative h-6 rounded-lg bg-white">

                  <div className="absolute left-0 top-0 flex h-full w-[70%] items-center justify-center rounded-lg bg-[#2563eb] text-[10px] font-black text-white">

                    London Session

                  </div>

                </div>

                <div className="relative h-6 rounded-lg bg-white">

                  <div className="absolute right-0 top-0 flex h-full w-[65%] items-center justify-center rounded-lg bg-[#6366f1] text-[10px] font-black text-white">

                    New York Session

                  </div>

                </div>

              </div>

              <div className="mt-3 text-center text-[11px] font-black text-brand-600">

                Session Overlap — Illustrative Diagram

              </div>

            </div>

            <p className={`mt-4 ${paragraphClass}`}>

              The London–New York overlap is an
              important period of forex activity
              because European and North American
              financial centres are active together.
              The market hours tool displays the
              calculated overlap for the current day
              in your selected time zone.

            </p>

          </article>

          {/* LIQUIDITY FACTORS */}

          <article className={`${panelClass} p-5 sm:p-7`}>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-brand-50 text-brand-600">

              <SmallIcon name="chart" />

            </div>

            <h2 className="mt-4 text-[23px] font-black leading-[1.35] text-[#102747] sm:text-[28px]">

              Why Do Trading Hours Matter?

            </h2>

            <div className="mt-5 space-y-3">

              {[
                {
                  title: "Market Liquidity",

                  text:
                    "Liquidity may increase as more financial institutions participate during overlapping sessions.",
                },

                {
                  title: "Price Volatility",

                  text:
                    "Price movements can accelerate during active sessions and major economic releases.",
                },

                {
                  title: "Spreads and Trading Costs",

                  text:
                    "Bid-ask spreads vary with liquidity, volatility, financial instruments and broker conditions.",
                },

                {
                  title: "Execution and Slippage",

                  text:
                    "Execution prices may differ from expected prices during volatile market conditions.",
                },

                {
                  title: "Weekend Price Gaps",

                  text:
                    "Prices may reopen at different levels following the weekend or an extended market closure.",
                },
              ].map((item, index) => (

                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-[13px] border border-slate-100 bg-[#f8fafc] p-3"
                >

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fd] text-[11px] font-black text-brand-600">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <div className="min-w-0">

                    <h3 className="text-[13px] font-black text-[#102747]">

                      {item.title}

                    </h3>

                    <p className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                      {item.text}

                    </p>

                  </div>

                </div>

              ))}

            </div>

          </article>

        </div>

      </section>

      {/* =====================================================
          06 — GLOBAL STOCK EXCHANGE HOURS
      ====================================================== */}

      {/* =====================================================
    06 — GLOBAL STOCK EXCHANGE HOURS
====================================================== */}

<section
  id="stock-exchanges"
  className={`${containerClass} scroll-mt-24 py-4 sm:py-6`}
>

  <div className={panelClass}>

    <SectionHeader
      eyebrow="Global Equity Markets"
      title="Global Stock Exchange Trading Hours"
      description="Official stock exchange trading hours differ from conventional forex sessions. The following schedules show regular trading hours in each exchange's local time zone."
    />

    <div className="grid grid-cols-2 gap-2 p-3 sm:gap-3 sm:p-5 xl:grid-cols-4">

      {stockExchanges.map((market) => (

        <article
          key={market.name}
          className="flex min-w-0 flex-col rounded-[16px] border border-slate-200 bg-[#fbfdff] p-2.5 sm:p-5"
        >

          {/* Exchange Header */}

          <div className="flex min-h-[70px] min-w-0 items-center gap-1.5 sm:min-h-[76px] sm:gap-3">

            <div className="flex h-[32px] w-[43px] shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm sm:h-[48px] sm:w-[65px]">

              <CountryFlag
                flag={market.flag}
                className="h-[20px] w-[30px] sm:h-[29px] sm:w-[44px]"
              />

            </div>

            <div className="min-w-0 flex-1">

              <h3 className="!m-0 text-[11px] font-black leading-4 text-[#102747] sm:text-[17px] sm:leading-6">

                {market.name}

              </h3>

              <p className="!mb-0 !mt-1 text-[9px] font-semibold leading-[1.5] text-slate-500 sm:text-[11px] sm:leading-5">

                {market.english}

              </p>

            </div>

          </div>

          {/* Opening & Closing Hours */}

          <div
            dir="ltr"
            className="mt-3 grid grid-cols-2 gap-1.5 sm:mt-4 sm:gap-2"
          >

            {/* Opening */}

            <div className="rounded-lg border border-emerald-100 bg-emerald-50/70 px-1 py-2 text-center sm:p-3">

              <div className="text-[9px] font-bold text-emerald-700 sm:text-[11px]">

                Opens

              </div>

              <div
                dir="ltr"
                className="mt-1 whitespace-nowrap text-[15px] font-black tabular-nums text-emerald-700 sm:text-[22px]"
              >

                {market.open}

              </div>

            </div>

            {/* Closing */}

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-1 py-2 text-center sm:p-3">

              <div className="text-[9px] font-bold text-slate-600 sm:text-[11px]">

                Closes

              </div>

              <div
                dir="ltr"
                className="mt-1 whitespace-nowrap text-[15px] font-black tabular-nums text-brand-600 sm:text-[22px]"
              >

                {market.close}

              </div>

            </div>

          </div>

          {/* Market Time Zone */}

          <div className="mt-2.5 text-center text-[10px] font-bold text-slate-500 sm:mt-3">

            {market.timezone} Local Time

          </div>

          {/* Market Note */}

          <p className="mb-3 mt-1.5 flex-1 text-center text-[10px] leading-5 text-slate-500 sm:mt-2 sm:text-[11px]">

            {market.note}

          </p>

          {/* Exchange Article & Official Source */}

          <div className="mt-auto flex flex-col gap-2 border-t border-slate-200 pt-2.5 sm:pt-3">

            {market.articleHref && market.articleLabel && (

              <Link
                href={market.articleHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-[#edf5ff] px-1.5 py-2 text-center text-[10px] font-black text-brand-600 !no-underline transition hover:border-blue-300 hover:bg-blue-100 sm:min-h-[40px] sm:px-3 sm:text-[12px]"
              >

                {market.articleLabel}

                <span
                  aria-hidden="true"
                  className="shrink-0 text-[13px]"
                >

                  ↗

                </span>

              </Link>

            )}

            <a
              href={market.source}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-[10px] font-bold text-slate-500 transition hover:text-brand-600 hover:underline sm:text-[11px]"
            >

              Official Source ↗

            </a>

          </div>

        </article>

      ))}

    </div>

    {/* Exchange Hours Notice */}

    <div className="border-t border-amber-100 bg-amber-50/70 px-4 py-3 text-[11px] font-medium leading-6 text-amber-900 sm:px-6">

      These schedules exclude pre-market and
      after-hours trading, auctions, public
      holidays and exceptional early closures.

    </div>

  </div>

</section>

      {/* =====================================================
          07 — FOREX VS STOCKS VS GOLD
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <SectionHeader
            eyebrow="Understanding Financial Markets"
            title="Forex vs Stock Market vs Gold Trading Hours"
            description="Financial instruments do not necessarily follow the same trading schedule, even when offered through the same trading platform."
          />

          <div className="grid gap-3 p-3 sm:p-5 lg:grid-cols-3">

            {[
              {
                name: "Forex Market",
                english: "Foreign Exchange",
                hours: "Approximately 24/5",
                icon: "globe",

                text:
                  "A decentralised global market where currency trading activity moves across international financial centres, with weekly opening and closing times and possible broker-specific interruptions.",

                href: "#market-hours-tool",
                action: "View Forex Market Hours",
              },

              {
                name: "Stock Markets",
                english: "Global Stock Exchanges",
                hours: "Defined Trading Sessions",
                icon: "chart",

                text:
                  "Stock exchanges operate according to official local schedules that vary by market and can change during public holidays, early closures and different trading phases.",

                href: "#stock-exchanges",
                action: "View Stock Exchange Hours",
              },

              {
                name: "Gold Market",
                english: "Gold / XAUUSD",
                hours: "Instrument-Specific Hours",
                icon: "clock",

                text:
                  "Gold trading schedules vary across futures, CFDs and other financial products, often including daily trading interruptions or different weekly opening and closing times.",

                href: "/en/articles/best-time-to-trade-gold",
                action: "Best Time to Trade Gold",
              },
            ].map((item) => (

              <article
                key={item.name}
                className="flex min-w-0 flex-col rounded-[17px] border border-slate-200 bg-[#fbfdff] p-4 sm:p-5"
              >

                <div className="flex items-center gap-3">

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-brand-50 text-brand-600">

                    <SmallIcon name={item.icon} />

                  </span>

                  <div>

                    <h3 className="text-[17px] font-black text-[#102747]">

                      {item.name}

                    </h3>

                    <p className="mt-0.5 text-[10px] font-bold text-slate-500">

                      {item.english}

                    </p>

                  </div>

                </div>

                <div className="mt-4 rounded-xl bg-[#edf4fc] px-3 py-3 text-center text-[15px] font-black text-brand-600">

                  {item.hours}

                </div>

                <p className="mb-4 mt-3 flex-1 text-[12px] leading-7 text-slate-600">

                  {item.text}

                </p>

                <Link
                  href={item.href}
                  className="flex items-center justify-between gap-2 border-t border-slate-200 pt-3 text-[11px] font-black text-brand-600 hover:underline"
                >

                  {item.action}

                  <SmallIcon
                    name="arrow"
                    className="!h-4 !w-4"
                  />

                </Link>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          08 — US STOCK MARKET HOURS
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <div className="grid lg:grid-cols-[minmax(0,1fr)_350px]">

            <article className="p-5 sm:p-7 lg:p-8">

              <span className="inline-flex items-center gap-2 text-[11px] font-black text-brand-600">

                <CountryFlag
                  flag="us"
                  className="h-[20px] w-[30px]"
                />

                United States Equity Markets

              </span>

              <h2 className={`mt-3 ${headingClass}`}>

                What Time Does the US Stock Market Open in My Time Zone?

              </h2>

              <p className={`mt-4 ${paragraphClass}`}>

                Regular trading on the New York Stock
                Exchange and Nasdaq normally begins
                at 9:30 AM and ends at 4:00 PM
                New York time on scheduled trading days.

              </p>

              <p className={`mt-3 ${paragraphClass}`}>

                For international traders, local
                opening and closing times depend
                on the selected time zone. These
                times may change when the United
                States and other countries enter
                or leave daylight saving time on
                different dates.

              </p>

              <p className={`mt-3 ${paragraphClass}`}>

                Select the Global Stock Exchanges
                tab above and choose your country
                or city to view the next scheduled
                opening or closing time in your
                local time zone.

              </p>

              <a
                href="#market-hours-tool"
                className="mt-5 inline-flex min-h-[43px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 text-[12px] font-black text-white transition hover:bg-brand-700"
              >

                Check US Stock Market Hours

                <SmallIcon
                  name="arrow"
                  className="!h-4 !w-4"
                />

              </a>

            </article>

            {/* INTERNATIONAL EXAMPLES */}

            <aside className="border-t border-blue-100 bg-[#f1f6fd] p-4 sm:p-6 lg:border-l lg:border-t-0">

              <div className="text-[12px] font-black text-[#102747]">

                US Market Hours in London

              </div>

              <p className="mt-1 text-[11px] leading-6 text-slate-500">

                Regular US equity trading hours
                converted to United Kingdom time.

              </p>

              <div className="mt-4 space-y-3">

                <div className="rounded-[15px] border border-slate-200 bg-white p-4">

                  <div className="flex items-center gap-2 text-[11px] font-black text-brand-600">

                    <CountryFlag
                      flag="gb"
                      className="h-[19px] w-[29px]"
                    />

                    Normal UK / US Clock Alignment

                  </div>

                  <div className="mt-3 text-center text-[24px] font-black tabular-nums text-[#102747]">

                    14:30 – 21:00

                  </div>

                </div>

                <div className="rounded-[15px] border border-slate-200 bg-white p-4">

                  <div className="flex items-center gap-2 text-[11px] font-black text-brand-600">

                    <SmallIcon
                      name="clock"
                      className="!h-4 !w-4"
                    />

                    DST Transition Weeks

                  </div>

                  <div className="mt-3 text-center text-[24px] font-black tabular-nums text-[#102747]">

                    13:30 – 20:00

                  </div>

                </div>

              </div>

              <p className="mt-3 text-[10px] leading-6 text-slate-500">

                Transition-week examples reflect
                periods when the US observes daylight
                saving time while the UK remains on
                standard time. Holiday schedules and
                early closures are excluded.

              </p>

            </aside>

          </div>

        </div>

      </section>

      {/* =====================================================
          09 — DAYLIGHT SAVING TIME
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <SectionHeader
            eyebrow="International Time Zones"
            title="How Does Daylight Saving Time Affect Trading Hours?"
            description="A market's local trading schedule may remain unchanged while its opening and closing times shift for traders in other time zones."
          />

          <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">

            {[
              {
                flag: "us",
                name: "United States",
                summer: "UTC−4",
                winter: "UTC−5",

                text:
                  "New York observes daylight saving and standard time according to the US calendar.",
              },

              {
                flag: "gb",
                name: "United Kingdom",
                summer: "UTC+1",
                winter: "UTC+0",

                text:
                  "The UK changes its clocks on different dates from the United States.",
              },

              {
                flag: "jp",
                name: "Japan",
                summer: "UTC+9",
                winter: "UTC+9",

                text:
                  "Japan does not currently observe daylight saving time.",
              },

              {
                flag: "au",
                name: "Australia — Sydney",
                summer: "UTC+11",
                winter: "UTC+10",

                text:
                  "Sydney observes daylight saving time during the Southern Hemisphere summer.",
              },
            ].map((item) => (

              <article
                key={item.name}
                className="rounded-[15px] border border-slate-200 bg-[#fbfdff] p-4"
              >

                <div className="flex items-center gap-2">

                  <CountryFlag
                    flag={item.flag}
                    className="h-[23px] w-[35px]"
                  />

                  <h3 className="text-[13px] font-black text-[#102747]">

                    {item.name}

                  </h3>

                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">

                  <div className="rounded-lg bg-amber-50 p-3 text-center">

                    <div className="text-[10px] font-bold text-amber-700">

                      Summer

                    </div>

                    <div className="mt-1.5 text-[15px] font-black text-amber-800">

                      {item.summer}

                    </div>

                  </div>

                  <div className="rounded-lg bg-blue-50 p-3 text-center">

                    <div className="text-[10px] font-bold text-blue-700">

                      Winter

                    </div>

                    <div className="mt-1.5 text-[15px] font-black text-brand-600">

                      {item.winter}

                    </div>

                  </div>

                </div>

                <p className="mt-3 text-[11px] leading-6 text-slate-500">

                  {item.text}

                </p>

              </article>

            ))}

          </div>

          <div className="border-t border-blue-100 bg-[#f3f7fd] px-4 py-4 sm:px-6">

            <p className="text-[12px] font-medium leading-7 text-slate-600">

              The Broker Alarab market hours tool
              uses recognised IANA time zone identifiers,
              including{" "}

              <bdi className="font-bold text-brand-600">

                America/New_York

              </bdi>

              {" "}and{" "}

              <bdi className="font-bold text-brand-600">

                Europe/London

              </bdi>

              , instead of fixed year-round hour
              differences. Trading schedules are
              calculated using the relevant calendar
              date and available time zone rules.

            </p>

          </div>

        </div>

      </section>

      {/* =====================================================
          10 — BROKER COMPARISON LINKS
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className="relative overflow-hidden rounded-[24px] border border-brand-100 bg-[linear-gradient(135deg,#eef5ff_0%,#ffffff_100%)] shadow-[0_12px_35px_rgba(30,91,184,0.05)]">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-100/70 blur-[75px]"
          />

          <div className="relative grid items-center gap-5 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:p-8">

            <div>

              <span className="inline-flex items-center gap-2 text-[11px] font-black text-brand-600">

                <SmallIcon
                  name="shield"
                  className="!h-4 !w-4"
                />

                Forex Broker Comparisons

              </span>

              <h2 className={`mt-3 ${headingClass}`}>

                Compare Forex Brokers and Trading Conditions

              </h2>

              <p className={`mt-3 ${paragraphClass}`}>

                Trading hours, spreads, execution
                conditions and daily maintenance
                periods may vary between forex brokers.

                Review available financial instruments,
                regulatory permissions, account
                specifications and trading costs
                before selecting a provider.

              </p>

            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              {[
                {
                  title: "Forex Broker Reviews",
                  href: "/en/brokers",
                  icon: "chart",
                },

                {
                  title: "Compare Forex Brokers",
                  href: "/en/compare",
                  icon: "layers",
                },

                {
                  title: "Lowest Spread Forex Brokers",
                  href: "/en/lowest-spread-brokers",
                  icon: "calculator",
                },

                {
                  title: "Verify Broker Licences",
                  href: "/en/licenses#license-search",
                  icon: "shield",
                },
              ].map((item) => (

                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-h-[65px] min-w-0 items-center justify-between gap-3 rounded-[13px] border border-blue-100 bg-white p-3 text-[12px] font-black text-[#102747] shadow-sm transition hover:border-brand-300 hover:text-brand-600"
                >

                  <span className="flex min-w-0 items-center gap-2">

                    <SmallIcon
                      name={item.icon}
                      className="shrink-0 text-brand-600"
                    />

                    {item.title}

                  </span>

                  <SmallIcon
                    name="arrow"
                    className="!h-4 !w-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1"
                  />

                </Link>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          11 — RELATED ARTICLES
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#f8fbff] px-4 py-5 sm:px-6 sm:py-6">

            <div>

              <span className="text-[11px] font-black text-brand-600">

                Broker Alarab Research & Guides

              </span>

              <h2 className={`mt-2 ${headingClass}`}>

                Explore Related Market Research and Trading Guides

              </h2>

              <p className="mt-2 text-[12px] leading-6 text-slate-500">

                Understand the relationship between
                trading sessions, economic events,
                market liquidity and price movements.

              </p>

            </div>

            <Link
              href="/en/articles"
              className="inline-flex items-center gap-2 text-[12px] font-black text-brand-600 hover:underline"
            >

              View All Articles

              <SmallIcon
                name="arrow"
                className="!h-4 !w-4"
              />

            </Link>

          </div>

          <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">

            {relatedArticles.map((article) => (

              <ResourceCard
                key={article.href}
                title={article.title}
                description={article.description}
                href={article.href}
                icon={article.icon}
                label={article.label}
                action="Read Article"
              />

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          12 — RELATED TRADING TOOLS
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#f8fbff] px-4 py-5 sm:px-6">

            <div>

              <span className="text-[11px] font-black text-brand-600">

                Trading Resources

              </span>

              <h2 className={`mt-2 ${headingClass}`}>

                Trading Tools to Manage Your Positions

              </h2>

            </div>

            <Link
              href="/en/tools"
              className="inline-flex items-center gap-2 text-[12px] font-black text-brand-600 hover:underline"
            >

              Explore All Trading Tools

              <SmallIcon
                name="arrow"
                className="!h-4 !w-4"
              />

            </Link>

          </div>

          <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">

            {relatedTools.map((tool) => (

              <ResourceCard
                key={tool.href}
                title={tool.title}
                description={tool.description}
                href={tool.href}
                icon={tool.icon}
                action="View Details"
              />

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          13 — FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <section
        id="faq"
        className={`${containerClass} scroll-mt-24 py-4 sm:py-6`}
      >

        <div className={panelClass}>

          <SectionHeader
            eyebrow="Frequently Asked Questions"
            title="Forex Market Hours and Global Trading Sessions FAQ"
            description="Answers to common questions about forex opening and closing times, international trading sessions, local time zones and daylight saving adjustments."
          />

          <div className="grid items-start gap-3 p-3 sm:p-5 lg:grid-cols-2">

            {faqItems.map((item) => (

              <details
                key={item.question}
                className="group min-w-0 overflow-hidden rounded-[14px] border border-slate-200 bg-[#fbfdff] transition hover:border-blue-200"
              >

                <summary className="flex min-h-[65px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[13px] font-black leading-6 text-[#102747] [&::-webkit-details-marker]:hidden sm:text-[14px]">

                  <span>

                    {item.question}

                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-[18px] font-bold text-brand-600 transition-transform group-open:rotate-45">

                    +

                  </span>

                </summary>

                <div className="border-t border-slate-100 bg-white px-4 py-4 text-[12px] font-medium leading-[2] text-slate-600 sm:text-[13px]">

                  {item.answer}

                </div>

              </details>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          14 — METHODOLOGY & OFFICIAL SOURCES
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <SectionHeader
            eyebrow="Accuracy & Transparency"
            title="Market Hours Calculation Methodology and Sources"
            description="Understand how trading schedules, local time conversions and market countdowns are calculated, together with the official reference sources."
          />

          <div className="grid items-stretch gap-4 p-4 sm:p-5 lg:grid-cols-2 lg:p-6">

            {/* ===============================================
                METHODOLOGY — LEFT COLUMN
            ================================================ */}

            <div className="flex min-w-0 flex-col">

              <div className="mb-3 flex items-center gap-2">

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-brand-600">

                  <SmallIcon
                    name="clock"
                    className="!h-4 !w-4"
                  />

                </span>

                <h3 className="text-[16px] font-black text-[#102747]">

                  How Does the Market Hours Tool Work?

                </h3>

              </div>

              <div className="flex flex-1 flex-col gap-2">

                {[
                  {
                    title: "Automatic Time Zone Detection",

                    text:
                      "The tool detects your browser's time zone automatically and supports manual country selection.",
                  },

                  {
                    title: "Trading Schedule Conversion",

                    text:
                      "Each market schedule is converted using the relevant calendar date and time zone.",
                  },

                  {
                    title: "Market Status Calculation",

                    text:
                      "The current time is compared with conventional weekly and daily trading schedules.",
                  },

                  {
                    title: "Opening and Closing Countdowns",

                    text:
                      "Countdowns show the remaining time until the next scheduled opening or closing event.",
                  },

                  {
                    title: "Daylight Saving Adjustments",

                    text:
                      "Seasonal clock changes are handled using the time zone data available in your browser.",
                  },
                ].map((item, index) => (

                  <div
                    key={item.title}
                    className="flex min-w-0 flex-1 items-center gap-3 rounded-[12px] border border-slate-100 bg-[#f5f8fc] px-3 py-2.5"
                  >

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-100 bg-white text-[11px] font-black text-brand-600">

                      {String(index + 1).padStart(2, "0")}

                    </span>

                    <div className="min-w-0 flex-1">

                      <h4 className="text-[12px] font-black leading-6 text-[#102747]">

                        {item.title}

                      </h4>

                      <p className="text-[11px] font-medium leading-6 text-slate-500">

                        {item.text}

                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* ===============================================
                OFFICIAL SOURCES — RIGHT COLUMN
            ================================================ */}

            <div className="flex min-w-0 flex-col">

              <div className="mb-3 flex items-center gap-2">

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-brand-600">

                  <SmallIcon
                    name="book"
                    className="!h-4 !w-4"
                  />

                </span>

                <h3 className="text-[16px] font-black text-[#102747]">

                  Official Sources and References

                </h3>

              </div>

              <div className="flex flex-1 flex-col gap-1.5">

                {sources.map((source) => (

                  <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-w-0 flex-1 items-center justify-between gap-3 rounded-[10px] border border-slate-200 bg-white px-3 py-1.5 transition hover:border-brand-300 hover:bg-[#f8fbff]"
                  >

                    <div className="min-w-0 flex-1">

                      <div className="break-words text-left text-[11px] font-black leading-5 text-brand-600">

                        {source.name}

                      </div>

                      <p className="text-[10px] leading-5 text-slate-500">

                        {source.description}

                      </p>

                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[13px] font-bold text-brand-600 transition group-hover:bg-blue-100"
                    >

                      ↗

                    </span>

                  </a>

                ))}

              </div>

            </div>

          </div>

          {/* TOOL LIMITATIONS */}

          <div className="border-t border-amber-100 bg-amber-50/60 px-4 py-4 sm:px-6">

            <h3 className="text-[12px] font-black text-amber-900">

              Tool Limitations and Schedule Accuracy

            </h3>

            <p className="mt-2 text-[11px] font-medium leading-6 text-amber-900/80 sm:text-[12px]">

              This tool calculates market status from
              regular trading schedules and is not
              connected directly to brokers or
              stock exchanges. Public holiday calendars,
              exceptional closures, early closing sessions
              and unexpected trading interruptions
              are not currently included.

              Actual trading hours may vary by
              broker and financial instrument.
              Always confirm the relevant official
              trading schedule before opening a position.

            </p>

          </div>

        </div>

      </section>

      {/* =====================================================
          15 — BOTTOM NAVIGATION
      ====================================================== */}

      <section className={`${containerClass} pb-8 pt-4 sm:pb-12`}>

        <div className="flex flex-col gap-4 rounded-[20px] border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">

          <div>

            <div className="text-[15px] font-black text-[#102747]">

              Broker Alarab

            </div>

            <p className="mt-1 text-[11px] leading-6 text-slate-500">

              Independent broker reviews, trading tools,
              educational guides and financial market research.

            </p>

          </div>

          <div className="flex flex-wrap gap-2">

            <Link
              href="/en/learn-trading"
              className="flex min-h-[42px] flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-[12px] font-black text-[#102747] transition hover:bg-slate-50"
            >

              Learn Trading

            </Link>

            <a
              href="#market-hours-tool"
              className="flex min-h-[42px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-600 px-4 text-[12px] font-black text-white transition hover:bg-brand-700"
            >

              Back to Market Hours

              <SmallIcon
                name="clock"
                className="!h-4 !w-4"
              />

            </a>

          </div>

        </div>

      </section>

    </main>
  );
}