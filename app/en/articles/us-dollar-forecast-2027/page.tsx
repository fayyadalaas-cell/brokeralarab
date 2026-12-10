
import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  ArrowRight,
  ExternalLink,
  DollarSign,
  Landmark,
  CalendarDays,
  Globe2,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldCheck,
  Coins,
  Droplets,
  Building2,
  BookOpen,
  Target,
  Activity,
  Percent,
  BriefcaseBusiness,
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
   BROKER ALARAB
   ENGLISH ARTICLE — US DOLLAR FORECAST 2027
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "us-dollar-forecast-2027";

const HERO_IMAGE =
  "/articles/us-dollar-forecast-2027.webp";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "US Dollar Forecast 2027",

  seoTitle:
    "US Dollar Forecast 2027: DXY Outlook",

  titleMain:
    "US Dollar Forecast",

  titleHighlight:
    "2027",

  description:
    "Explore the 2027 US dollar forecast, quarterly DXY projections, Fed interest rate expectations and USD outlook against major and Southeast Asian currencies.",

  subcategory:
    "Markets & Economy",

  articleType:
    "Currency Forecast and Economic Analysis",

  breadcrumb:
    "US Dollar Forecast 2027",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-10",

  modified:
    "2026-12-10",

  heroAlt:
    "US dollar forecast 2027 featuring the DXY dollar index, Federal Reserve interest rates and global currency markets",

  heroCaption:
    "The US dollar outlook for 2027 depends on Federal Reserve policy, relative interest rates, economic growth and international capital flows.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers:
    "/en/brokers",

  compare:
    "/en/compare",

  compareAccounts:
    "/en/compare-accounts",

  bestBrokers:
    "/en/best-brokers",

  licenses:
    "/en/licenses",

  marketHours:
    "/en/tools/market-hours",

  economicCalendar:
    "/en/tools/economic-calendar",

  fed:
    "/en/interest-rates/fed",

  interestRates:
    "/en/interest-rates",

  opec:
    "/en/articles/how-opec-decisions-affect-oil-prices",

  usMarketHours:
    "/en/articles/us-stock-market-hours",
};

/* =========================================================
   DIRECT RESEARCH AND OFFICIAL SOURCES
========================================================= */

const RESEARCH = {
  mufg:
    "https://www.mufgresearch.com/fx/monthly-foreign-exchange-outlook-december-2026/",

  mufgAsia:
    "https://mufgresearch.com/fx/asia-fx-weekly-4-december-2026/",

  ing:
    "https://think.ing.com/articles/fx-outlook-2027-seven-key-calls/",

  ingAsia:
    "https://think.ing.com/articles/asia-fx-outlook-2027-rotation-underway-but-tech-currencies-should-lead/",

  fedDecision:
    "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",

  fedProjections:
    "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm",

  fedSeptember:
    "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20260916.htm",

  ice:
    "https://www.ice.com/products/194/US-Dollar-Index-Futures",

  bls:
    "https://www.bls.gov/",

  bea:
    "https://www.bea.gov/",

  treasury:
    "https://home.treasury.gov/resource-center/data-chart-center/interest-rates",

  bnm:
    "https://www.bnm.gov.my/",

  bankIndonesia:
    "https://www.bi.go.id/en/",

  bankThailand:
    "https://www.bot.or.th/en/home.html",

  mas:
    "https://www.mas.gov.sg/",
};

const sources = [
  {
    title:
      "MUFG Research — Monthly Foreign Exchange Outlook, December 2026",

    url: RESEARCH.mufg,
  },
  {
    title:
      "Federal Reserve — FOMC Statement, 9 December 2026",

    url: RESEARCH.fedDecision,
  },
  {
    title:
      "Federal Reserve — Summary of Economic Projections, December 2026",

    url: RESEARCH.fedProjections,
  },
  {
    title:
      "Federal Reserve — September 2026 Economic Projections",

    url: RESEARCH.fedSeptember,
  },
  {
    title:
      "ING Research — FX Outlook 2027",

    url: RESEARCH.ing,
  },
  {
    title:
      "ING Research — Asia FX Outlook 2027",

    url: RESEARCH.ingAsia,
  },
  {
    title:
      "MUFG Research — Asia FX Weekly, 4 December 2026",

    url: RESEARCH.mufgAsia,
  },
  {
    title:
      "ICE — US Dollar Index",

    url: RESEARCH.ice,
  },
  {
    title:
      "US Bureau of Labor Statistics",

    url: RESEARCH.bls,
  },
  {
    title:
      "US Bureau of Economic Analysis",

    url: RESEARCH.bea,
  },
  {
    title:
      "US Treasury — Interest Rate Statistics",

    url: RESEARCH.treasury,
  },
  {
    title:
      "Bank Negara Malaysia",

    url: RESEARCH.bnm,
  },
  {
    title:
      "Bank Indonesia",

    url: RESEARCH.bankIndonesia,
  },
  {
    title:
      "Bank of Thailand",

    url: RESEARCH.bankThailand,
  },
  {
    title:
      "Monetary Authority of Singapore",

    url: RESEARCH.mas,
  },
];

/* =========================================================
   RESEARCH SNAPSHOT
   ALL NUMERICAL FORECASTS ARE DATED
========================================================= */

const FORECAST_SNAPSHOT = {
  editorialDate:
    "10 December 2026",

  bankForecastDate:
    "1 December 2026",

  referenceDate:
    "30 November 2026",

  fedMeetingDate:
    "9 December 2026",

  fedTargetRange:
    "4.00–4.25%",

  fedLastChange:
    "+25 bps",

  fed2027Median:
    "4.6%",

  dxyReference:
    104.57,

  dxyYearEndForecast:
    98.98,
};

/* =========================================================
   MUFG DXY QUARTERLY FORECAST
========================================================= */

const DXY_FORECAST = [
  {
    label: "Nov 2026",
    shortLabel: "Nov 26",
    value: 104.57,
    actual: true,
  },
  {
    label: "Q1 2027",
    shortLabel: "Q1",
    value: 104.62,
    actual: false,
  },
  {
    label: "Q2 2027",
    shortLabel: "Q2",
    value: 102.92,
    actual: false,
  },
  {
    label: "Q3 2027",
    shortLabel: "Q3",
    value: 101.27,
    actual: false,
  },
  {
    label: "Q4 2027",
    shortLabel: "Q4",
    value: 98.98,
    actual: false,
  },
];

const DXY_FORECAST_CHANGE =
  (
    (
      FORECAST_SNAPSHOT.dxyYearEndForecast -
      FORECAST_SNAPSHOT.dxyReference
    ) /
    FORECAST_SNAPSHOT.dxyReference
  ) * 100;

/* =========================================================
   FED PROJECTIONS — SEPTEMBER VS DECEMBER
========================================================= */

const FED_PROJECTIONS = [
  {
    label: "Real GDP Growth",
    september: "2.4%",
    december: "2.5%",
    change: "+0.1 pp",
  },
  {
    label: "Unemployment Rate",
    september: "4.1%",
    december: "4.2%",
    change: "+0.1 pp",
  },
  {
    label: "PCE Inflation",
    september: "2.3%",
    december: "2.4%",
    change: "+0.1 pp",
  },
  {
    label: "Core PCE Inflation",
    september: "2.5%",
    december: "2.7%",
    change: "+0.2 pp",
  },
  {
    label: "Federal Funds Rate",
    september: "4.1%",
    december: "4.6%",
    change: "+0.5 pp",
  },
];

/* =========================================================
   G10 CURRENCY FORECASTS — MUFG
========================================================= */

const MAJOR_FX_FORECASTS = [
  {
    pair: "EUR/USD",
    base: "eu",
    quote: "us",
    name: "Euro / US Dollar",
    reference: "1.0867",
    q1: "1.0800",
    q2: "1.1000",
    q3: "1.1200",
    q4: "1.1500",
    dollarDirection: "Weaker USD",
  },
  {
    pair: "GBP/USD",
    base: "gb",
    quote: "us",
    name: "British Pound / US Dollar",
    reference: "1.3025",
    q1: "1.3170",
    q2: "1.3250",
    q3: "1.3330",
    q4: "1.3530",
    dollarDirection: "Weaker USD",
  },
  {
    pair: "USD/JPY",
    base: "us",
    quote: "jp",
    name: "US Dollar / Japanese Yen",
    reference: "159.66",
    q1: "158.00",
    q2: "156.00",
    q3: "154.00",
    q4: "152.00",
    dollarDirection: "Weaker USD",
  },
  {
    pair: "AUD/USD",
    base: "au",
    quote: "us",
    name: "Australian Dollar / US Dollar",
    reference: "0.6608",
    q1: "0.6600",
    q2: "0.6700",
    q3: "0.6900",
    q4: "0.7000",
    dollarDirection: "Weaker USD",
  },
  {
    pair: "USD/CHF",
    base: "us",
    quote: "ch",
    name: "US Dollar / Swiss Franc",
    reference: "0.8423",
    q1: "0.8520",
    q2: "0.8320",
    q3: "0.8130",
    q4: "0.7830",
    dollarDirection: "Weaker USD",
  },
  {
    pair: "NZD/USD",
    base: "nz",
    quote: "us",
    name: "New Zealand Dollar / US Dollar",
    reference: "0.5424",
    q1: "0.5600",
    q2: "0.5700",
    q3: "0.5800",
    q4: "0.5900",
    dollarDirection: "Weaker USD",
  },
];

/* =========================================================
   SOUTHEAST ASIAN FX FORECASTS — MUFG
========================================================= */

const ASIA_FX_FORECASTS = [
  {
    country: "Malaysia",
    code: "my",
    currency: "Malaysian Ringgit",
    pair: "USD/MYR",
    reference: "4.1255",
    q1: "4.1000",
    q2: "4.0500",
    q3: "4.0000",
    q4: "3.9500",
    direction: "Stronger MYR",
    strongerLocal: true,
  },
  {
    country: "Indonesia",
    code: "id",
    currency: "Indonesian Rupiah",
    pair: "USD/IDR",
    reference: "18,393",
    q1: "18,500",
    q2: "18,700",
    q3: "18,600",
    q4: "18,600",
    direction: "Weaker IDR",
    strongerLocal: false,
  },
  {
    country: "Thailand",
    code: "th",
    currency: "Thai Baht",
    pair: "USD/THB",
    reference: "33.927",
    q1: "34.400",
    q2: "34.000",
    q3: "33.800",
    q4: "33.500",
    direction: "Stronger THB",
    strongerLocal: true,
  },
  {
    country: "Singapore",
    code: "sg",
    currency: "Singapore Dollar",
    pair: "USD/SGD",
    reference: "1.2914",
    q1: "1.2800",
    q2: "1.2700",
    q3: "1.2600",
    q4: "1.2600",
    direction: "Stronger SGD",
    strongerLocal: true,
  },
];

/* =========================================================
   BROKER GROUPS
   SIX DIFFERENT BROKERS — NO DUPLICATES
========================================================= */

const BROKER_GROUP_ONE = [
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: ["xs", "xs-com", "xscom"],
  },
  {
    name: "OneRoyal",
    aliases: ["oneroyal", "one-royal", "royal"],
  },
];

const BROKER_GROUP_TWO = [
  {
    name: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
  {
    name: "Capital.com",
    aliases: [
      "capital",
      "capital-com",
      "capital.com",
      "capitalcom",
    ],
  },
  {
    name: "Ultima Markets",
    aliases: [
      "ultima-markets",
      "ultimamarkets",
      "ultima",
    ],
  },
];

/* =========================================================
   TYPES
========================================================= */

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type BrokerSelection = {
  name: string;
  aliases: string[];
};

type PreparedBroker = Broker & {
  displayName: string;
};

/* =========================================================
   BROKER HELPERS
========================================================= */

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function formatRating(
  value: number | string | null
) {
  if (
    value === null ||
    String(value).trim() === "" ||
    !Number.isFinite(Number(value))
  ) {
    return "—";
  }

  return Number(value).toFixed(2);
}

function hasValidReferral(
  broker: PreparedBroker
) {
  if (!broker.real_account_url) {
    return false;
  }

  try {
    const url = new URL(
      broker.real_account_url
    );

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

function selectBrokerGroup(
  brokers: Broker[],
  group: BrokerSelection[]
): PreparedBroker[] {
  return group
    .map((item) => {

      const broker = brokers.find((broker) => {

        const slug =
          normalizeName(broker.slug);

        const nameEn =
          normalizeName(broker.name_en);

        const name =
          normalizeName(broker.name);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            nameEn === normalizeName(item.name) ||
            name === normalizeName(item.name)
          )
        );

      });

      if (!broker) return null;

      return {
        ...broker,
        displayName: item.name,
      };

    })
    .filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
}

/* =========================================================
   FETCH BROKERS — ONE DATABASE REQUEST
========================================================= */

async function getBrokerGroups(): Promise<{
  firstGroup: PreparedBroker[];
  secondGroup: PreparedBroker[];
}> {

  try {

    const supabase =
      await createClient();

    const { data, error } =
      await supabase
        .from("brokers")
        .select(`
          slug,
          name,
          name_en,
          logo,
          rating,
          real_account_url
        `)
        .eq("publication_status", "published")
        .eq("is_full_review", true);

    if (error) {

      console.error(
        "[USD Forecast 2027 EN] Broker query:",
        error.message
      );

      return {
        firstGroup: [],
        secondGroup: [],
      };

    }

    const brokers =
      (data ?? []) as Broker[];

    const firstGroup =
      selectBrokerGroup(
        brokers,
        BROKER_GROUP_ONE
      );

    const usedSlugs =
      new Set(
        firstGroup.map(
          (broker) => broker.slug
        )
      );

    const secondGroup =
      selectBrokerGroup(
        brokers,
        BROKER_GROUP_TWO
      ).filter(
        (broker) =>
          !usedSlugs.has(broker.slug)
      );

    return {
      firstGroup,
      secondGroup,
    };

  } catch (error) {

    console.error(
      "[USD Forecast 2027 EN] Request:",
      error
    );

    return {
      firstGroup: [],
      secondGroup: [],
    };

  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What is the US dollar forecast for 2027?",

    answer:
      "MUFG's December 2026 outlook projects the US Dollar Index at 98.98 by the end of 2027, compared with 104.57 on 30 November 2026. However, the Federal Reserve's subsequent December projections indicate a tighter monetary policy path, creating a significant upside risk to earlier dollar forecasts.",
  },
  {
    question:
      "Will the US dollar get stronger or weaker in 2027?",

    answer:
      "Several pre-December-FOMC institutional forecasts anticipate a weaker dollar over the course of 2027. A stronger dollar remains possible if US inflation persists, interest rates rise more than expected or international capital flows favour US assets.",
  },
  {
    question:
      "What is the DXY forecast for the end of 2027?",

    answer:
      "MUFG's December 2026 forecast places DXY at 98.98 at the end of 2027. This is an institutional projection rather than a guaranteed price target, and it was published before the Federal Reserve's 9 December policy announcement.",
  },
  {
    question:
      "What is the Federal Reserve interest rate forecast for 2027?",

    answer:
      "The Federal Reserve's December 2026 Summary of Economic Projections shows a median federal funds rate projection of 4.6% at the end of 2027, compared with 4.1% in its September projections. These are individual policymakers' conditional assessments, not a binding commitment.",
  },
  {
    question:
      "What is the USD to MYR forecast for 2027?",

    answer:
      "MUFG's December 2026 outlook projects USD/MYR at 4.10 in the first quarter and 3.95 at the end of 2027. A lower USD/MYR rate represents a stronger Malaysian ringgit against the US dollar.",
  },
  {
    question:
      "What is the USD to IDR forecast for 2027?",

    answer:
      "MUFG's December 2026 projections place USD/IDR at 18,500 in Q1, 18,700 in Q2 and 18,600 at the end of 2027. This illustrates why a broadly weaker US dollar does not necessarily strengthen every Asian currency.",
  },
  {
    question:
      "What is the USD to THB forecast for 2027?",

    answer:
      "MUFG's December 2026 outlook projects USD/THB at 34.40 in Q1 and 33.50 by the end of 2027. The actual outcome will depend on US and Thai monetary policy, tourism revenues, external demand and financial market conditions.",
  },
  {
    question:
      "What is the USD to SGD forecast for 2027?",

    answer:
      "MUFG's December 2026 forecast projects USD/SGD at 1.28 in Q1 and 1.26 at the end of 2027. Singapore's exchange-rate-based monetary policy and global trade conditions are additional factors influencing the currency.",
  },
  {
    question:
      "Does a weaker US dollar always make gold rise?",

    answer:
      "No. A weaker dollar can support gold prices, particularly when accompanied by falling real yields. However, gold also responds to central bank purchases, investment demand, geopolitical risk and changing financial conditions.",
  },
  {
    question:
      "Which economic indicators should traders monitor in 2027?",

    answer:
      "Key indicators include US CPI and PCE inflation, employment and wage data, GDP growth, Treasury yields, Federal Reserve decisions and changes in monetary policy across other major economies.",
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
    "US Dollar Forecast",
    "DXY Outlook",
    "Forex Forecast 2027",
    "Federal Reserve",
    "US Interest Rates",
    "Currency Forecasts",
    "Southeast Asian Currencies",
  ],

  keywords: [
    "US dollar forecast 2027",
    "USD forecast 2027",
    "dollar outlook 2027",
    "DXY forecast 2027",
    "US dollar index forecast 2027",
    "will the US dollar weaken in 2027",
    "will the dollar rise in 2027",
    "US dollar prediction 2027",
    "US dollar exchange rate forecast",
    "Federal Reserve interest rate forecast 2027",
    "Fed rate outlook 2027",
    "US inflation forecast 2027",
    "EUR USD forecast 2027",
    "GBP USD forecast 2027",
    "USD JPY forecast 2027",
    "AUD USD forecast 2027",
    "USD CHF forecast 2027",
    "USD MYR forecast 2027",
    "USD to MYR prediction 2027",
    "US dollar to Malaysian ringgit forecast",
    "USD IDR forecast 2027",
    "US dollar to Indonesian rupiah forecast",
    "USD THB forecast 2027",
    "US dollar to Thai baht forecast",
    "USD SGD forecast 2027",
    "US dollar to Singapore dollar forecast",
    "Asian currency outlook 2027",
    "Southeast Asia forex forecast",
    "gold and US dollar outlook",
    "currency market outlook 2027",
  ],

  about: [
    {
      "@type": "Thing",
      name: "United States Dollar",
    },
    {
      "@type": "Thing",
      name: "US Dollar Index",
    },
    {
      "@type": "Organization",
      name: "Federal Reserve",
      url: "https://www.federalreserve.gov/",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Forecasts",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Southeast Asian Currencies",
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
    id: "usd-outlook",
    label: "US Dollar Forecast 2027: Key Takeaways",
  },
  {
    id: "economic-position",
    label: "Where the US Dollar Stands Entering 2027",
  },
  {
    id: "bank-forecasts",
    label: "Major Bank Dollar Forecasts",
  },
  {
    id: "dxy-forecast",
    label: "Quarterly DXY Forecast for 2027",
  },
  {
    id: "forex-brokers",
    label: "USD and Forex Trading Brokers",
  },
  {
    id: "fed-outlook",
    label: "Federal Reserve Interest Rate Outlook",
  },
  {
    id: "major-currencies",
    label: "USD Forecast Against Major Currencies",
  },
  {
    id: "asia-currencies",
    label: "USD Outlook in Southeast Asia",
  },
  {
    id: "usd-scenarios",
    label: "Bullish, Neutral and Bearish Scenarios",
  },
  {
    id: "dxy-composition",
    label: "Understanding the US Dollar Index",
  },
  {
    id: "usd-drivers",
    label: "Key Drivers of the Dollar in 2027",
  },
  {
    id: "gold-oil-stocks",
    label: "Impact on Gold, Oil and US Stocks",
  },
  {
    id: "economic-tools",
    label: "Tracking Dollar Market Developments",
  },
  {
    id: "compare-brokers",
    label: "Compare Forex Trading Brokers",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "conclusion",
    label: "2027 Dollar Outlook: Conclusion",
  },
  {
    id: "sources",
    label: "Sources and Research References",
  },
];

/* =========================================================
   INTERNAL LINK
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
      className="font-bold !text-[#176ac8] !no-underline transition hover:!underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   EXTERNAL SOURCE LINK
========================================================= */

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
      className="!inline-flex items-center gap-1.5 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >

      {children}

      <ExternalLink
        size={13}
        className="shrink-0"
      />

    </a>
  );
}

/* =========================================================
   COUNTRY FLAG
========================================================= */

function CountryFlag({
  code,
  name,
}: {
  code: string;
  name: string;
}) {

  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={`${name} flag`}
      width={32}
      height={22}
      loading="lazy"
      className="!m-0 !inline-block !h-[18px] !w-[26px] !max-w-none shrink-0 !rounded-[3px] object-contain sm:!h-[23px] sm:!w-[34px]"
    />
  );
}

/* =========================================================
   NUMERIC VALUE
========================================================= */

function Value({
  children,
}: {
  children: ReactNode;
}) {

  return (
    <bdi
      dir="ltr"
      className="whitespace-nowrap font-black tabular-nums text-[#176ac8]"
    >
      {children}
    </bdi>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  widths,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  widths?: string[];
  caption?: ReactNode;
}) {

  return (
    <figure
      dir="ltr"
      className="!my-6 w-full min-w-0"
    >

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        {/* DESKTOP AND TABLET */}

        <div className="hidden sm:block">

          <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse !text-center">

            <thead>

              <tr className="bg-[#102747]">

                {headers.map((header, index) => (

                  <th
                    key={index}
                    scope="col"
                    style={{
                      width: widths?.[index],
                    }}
                    className="!border-0 break-words px-2 py-3.5 !text-center text-[12px] font-black !leading-5 !text-white lg:px-3 lg:text-[14px]"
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
                  className="border-b border-[#dce6ef] last:border-b-0 odd:bg-white even:bg-[#f5f8fc]"
                >

                  {row.map((cell, cellIndex) => (

                    <td
                      key={cellIndex}
                      className={`!border-0 break-words px-2 py-3.5 !text-center align-middle text-[12px] !leading-6 lg:px-3 lg:text-[13px] ${
                        cellIndex === 0
                          ? "font-black text-[#102747]"
                          : "text-slate-600"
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

        {/* MOBILE CARDS */}

        <div className="divide-y divide-[#dce6ef] sm:hidden">

          <div className="bg-[#102747] px-3 py-3 text-center text-[13px] font-black !text-white">
            {headers[0]}
          </div>

          {rows.map((row, rowIndex) => (

            <div
              key={rowIndex}
              className={`p-3.5 ${
                rowIndex % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <div className="mb-3 text-[13px] font-black !leading-6 text-[#102747]">
                {row[0]}
              </div>

              <div
                className={`grid gap-2 ${
                  row.length >= 3
                    ? "grid-cols-2"
                    : "grid-cols-1"
                }`}
              >

                {row.slice(1).map((cell, index) => (

                  <div
                    key={index}
                    className={`min-w-0 rounded-lg border border-[#dce6ef] bg-white p-2.5 ${
                      row.length % 2 === 0 &&
                      index === row.length - 2
                        ? "col-span-2"
                        : ""
                    }`}
                  >

                    <div className="mb-1 text-[10px] font-bold !leading-5 text-slate-500">
                      {headers[index + 1]}
                    </div>

                    <div className="break-words text-[12px] !leading-6 text-[#102747]">
                      {cell}
                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

        {caption && (

          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            {caption}
          </figcaption>

        )}

      </div>

    </figure>
  );
}

/* =========================================================
   RESEARCH SOURCE FOOTER
========================================================= */

function ResearchFooter({
  children,
}: {
  children: ReactNode;
}) {

  return (
    <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 text-center text-[10px] !leading-6 text-slate-500 sm:text-[11px]">
      {children}
    </div>
  );
}

/* =========================================================
   USD OUTLOOK SUMMARY
========================================================= */

function USDOutlookSummary() {

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-gradient-to-r from-[#102747] to-[#24486c] px-4 py-5 sm:px-6">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">

          <DollarSign
            size={30}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[17px] font-black !leading-6 !text-white sm:text-[24px] sm:!leading-8">
            US Dollar Outlook 2027
          </div>

          <div className="mt-1 text-[10px] leading-6 text-slate-300 sm:text-[12px]">
            Research snapshot — 10 December 2026
          </div>

        </div>

      </div>

      <div className="border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <div className="text-[11px] font-bold text-[#176ac8] sm:text-[13px]">
          Editorial Outlook
        </div>

        <div className="mt-2 text-[18px] font-black !leading-7 text-[#102747] sm:text-[24px] sm:!leading-9">
          Dollar weakness remains possible, but Fed policy creates upside risks
        </div>

        <p className="!mb-0 !mt-2 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
          Earlier bank forecasts anticipate
          a softer dollar by late 2027.
          The Federal Reserve's December
          projections, however, imply a
          higher interest rate path than
          some currency strategists expected.
        </p>

      </div>

      <div className="grid grid-cols-2 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        {[
          {
            label: "DXY Reference Level",
            value: "104.57",
            note: "30 November 2026",
            icon: BarChart3,
          },
          {
            label: "2027 Year-End DXY Forecast",
            value: "98.98",
            note: "MUFG — December outlook",
            icon: Target,
          },
          {
            label: "Fed Target Rate",
            value: "4.00–4.25%",
            note: "Decision: 9 December 2026",
            icon: Landmark,
          },
          {
            label: "2027 Fed Rate Projection",
            value: "4.6%",
            note: "December SEP median",
            icon: Percent,
          },
        ].map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5"
            >

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </div>

              <div className="mt-3 flex min-h-[40px] items-center justify-center text-[11px] font-bold !leading-5 text-slate-500 sm:text-[13px]">
                {item.label}
              </div>

              <div className="mt-2 whitespace-nowrap text-[20px] font-black !leading-tight tabular-nums text-[#176ac8] sm:text-[30px]">
                {item.value}
              </div>

              <div className="mt-2 flex min-h-[36px] items-center justify-center text-[9px] !leading-5 text-slate-500 sm:text-[11px]">
                {item.note}
              </div>

            </div>
          );
        })}

      </div>

      <ResearchFooter>

        Sources:{" "}

        <SourceLink href={RESEARCH.mufg}>
          MUFG Research
        </SourceLink>

        {" · "}

        <SourceLink href={RESEARCH.fedProjections}>
          Federal Reserve
        </SourceLink>

        . Reference prices and forecasts
        are dated research figures, not
        live market quotes.

      </ResearchFooter>

    </aside>
  );
}

/* =========================================================
   ECONOMIC POSITION
========================================================= */

function EconomicPositionCards() {

  const items = [
    {
      title: "US Monetary Policy",
      subtitle: "Federal Reserve",
      description:
        "The December rate increase strengthens the importance of inflation and future tightening expectations.",
      icon: Landmark,
      href: LINKS.fed,
    },
    {
      title: "Inflation",
      subtitle: "CPI / Core PCE",
      description:
        "Persistent inflation could keep expected US borrowing costs higher for longer.",
      icon: Percent,
      href: undefined,
    },
    {
      title: "Employment",
      subtitle: "NFP / Unemployment",
      description:
        "Employment growth, wages and unemployment remain important inputs into monetary policy.",
      icon: BriefcaseBusiness,
      href: undefined,
    },
    {
      title: "Treasury Yields",
      subtitle: "US Bond Market",
      description:
        "Changes in relative bond yields may influence international investment flows and dollar demand.",
      icon: BarChart3,
      href: undefined,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-2 items-stretch gap-3">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-5"
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">

              <Icon size={23} />

            </div>

            <div className="mt-3 flex min-h-[40px] items-center text-[12px] font-black !leading-5 text-[#102747] sm:min-h-0 sm:text-[16px] sm:!leading-7">
              {item.title}
            </div>

            <div className="mt-1 text-[10px] font-semibold !leading-5 text-[#176ac8] sm:text-[12px]">
              {item.subtitle}
            </div>

            <div className="mt-2 flex-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px] sm:!leading-7">
              {item.description}
            </div>

            {item.href && (

              <Link
                href={item.href}
                className="mt-3 !flex min-h-[36px] items-center justify-center gap-1 rounded-lg bg-[#edf4fc] px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-100 sm:text-[12px]"
              >

                View Details

                <ArrowRight size={14} />

              </Link>

            )}

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   INSTITUTIONAL FORECAST COMPARISON
========================================================= */

function InstitutionalOutlookTable() {

  return (
    <DataTable
      headers={[
        "Institution",
        "2027 Outlook",
        "Research Context",
      ]}
      widths={[
        "24%",
        "38%",
        "38%",
      ]}
      rows={[
        [
          <strong key="mufg">
            MUFG Research
          </strong>,

          "Gradual dollar depreciation later in 2027, with DXY projected below 100 by year-end.",

          <div key="mufg-source">

            <div className="mb-1 text-[11px] text-slate-500">
              1 December 2026
            </div>

            <SourceLink href={RESEARCH.mufg}>
              FX Outlook
            </SourceLink>

          </div>,
        ],
        [
          <strong key="ing">
            ING Research
          </strong>,

          "Potential dollar weakness as expected interest rate advantages narrow, although the downside may be limited.",

          <div key="ing-source">

            <div className="mb-1 text-[11px] text-slate-500">
              November 2026
            </div>

            <SourceLink href={RESEARCH.ing}>
              2027 FX Outlook
            </SourceLink>

          </div>,
        ],
        [
          <strong key="fed">
            Federal Reserve
          </strong>,

          "Higher projected policy rates at the end of 2027. The Fed does not publish a DXY exchange-rate target.",

          <div key="fed-source">

            <div className="mb-1 text-[11px] text-slate-500">
              9 December 2026
            </div>

            <SourceLink href={RESEARCH.fedProjections}>
              Economic Projections
            </SourceLink>

          </div>,
        ],
      ]}
      caption="The institutional FX outlooks were published before the December FOMC decision. The Federal Reserve projections concern economic conditions and monetary policy, not a direct dollar exchange-rate forecast."
    />
  );
}

/* =========================================================
   RESPONSIVE DXY FORECAST CHART
   SVG — NO EXTERNAL CHART LIBRARY
========================================================= */

function DXYForecastChart() {

  const width = 640;
  const height = 280;

  const left = 44;
  const right = 28;
  const top = 35;
  const bottom = 45;

  const min = 98;
  const max = 106;

  const chartWidth =
    width - left - right;

  const chartHeight =
    height - top - bottom;

  const x = (index: number) =>
    left +
    (
      index /
      (DXY_FORECAST.length - 1)
    ) * chartWidth;

  const y = (value: number) =>
    top +
    (
      (max - value) /
      (max - min)
    ) * chartHeight;

  const path =
    DXY_FORECAST.map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${x(index)} ${y(point.value)}`
    ).join(" ");

  const ticks = [
    98,
    100,
    102,
    104,
    106,
  ];

  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <BarChart3
          size={28}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[21px]">
            DXY Forecast 2027
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            MUFG Research — December 2026
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        <div className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5">

          <div className="flex min-h-[36px] items-center justify-center text-[11px] font-bold !leading-5 text-slate-500 sm:text-[13px]">
            End-2027 Forecast
          </div>

          <div className="mt-2 text-[34px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[44px]">
            98.98
          </div>

          <div className="mt-2 text-[10px] font-bold text-slate-500 sm:text-[12px]">
            DXY index points
          </div>

        </div>

        <div className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5">

          <div className="flex min-h-[36px] items-center justify-center text-[11px] font-bold !leading-5 text-slate-500 sm:text-[13px]">
            Implied Dollar Index Change
          </div>

          <div className="mt-2 text-[29px] font-black !leading-none tabular-nums text-[#b94c4c] sm:text-[44px]">
            {DXY_FORECAST_CHANGE.toFixed(2)}%
          </div>

          <div className="mt-2 text-[10px] font-bold text-slate-500 sm:text-[12px]">
            From 30 November 2026
          </div>

        </div>

      </div>

      {/* SVG CHART */}

      <div className="px-2 py-4 sm:px-5 sm:py-6">

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="MUFG DXY forecast: 104.57 in November 2026, 104.62 in Q1, 102.92 in Q2, 101.27 in Q3 and 98.98 in Q4 2027"
          className="block h-auto w-full"
        >

          <rect
            x={left}
            y={top}
            width={chartWidth}
            height={chartHeight}
            fill="#f8fafc"
            rx="5"
          />

          {ticks.map((tick) => (

            <g key={tick}>

              <line
                x1={left}
                y1={y(tick)}
                x2={width - right}
                y2={y(tick)}
                stroke="#dce6ef"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              <text
                x={left - 10}
                y={y(tick) + 4}
                fill="#64748b"
                fontSize="13"
                textAnchor="end"
              >
                {tick}
              </text>

            </g>

          ))}

          <path
            d={path}
            fill="none"
            stroke="#176ac8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="8 5"
          />

          {DXY_FORECAST.map((point, index) => (

            <g key={point.label}>

              <circle
                cx={x(index)}
                cy={y(point.value)}
                r="6"
                fill={
                  point.actual
                    ? "#102747"
                    : "#ffffff"
                }
                stroke="#176ac8"
                strokeWidth="3"
              />

              <text
                x={x(index)}
                y={y(point.value) - 15}
                textAnchor="middle"
                fontSize="15"
                fontWeight="700"
                fill="#102747"
              >
                {point.value.toFixed(2)}
              </text>

              <text
                x={x(index)}
                y={height - 18}
                textAnchor="middle"
                fontSize="13"
                fill="#64748b"
              >
                {point.shortLabel}
              </text>

            </g>

          ))}

        </svg>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-2 text-[10px] font-medium text-slate-500 sm:text-[12px]">

          <div className="flex items-center gap-2">

            <span className="h-3 w-3 rounded-full bg-[#102747]" />

            Historical Reference

          </div>

          <div className="flex items-center gap-2">

            <span className="h-3 w-3 rounded-full border-2 border-[#176ac8] bg-white" />

            Forecast

          </div>

        </div>

      </div>

      {/* QUARTERLY VALUES */}

      <div className="grid grid-cols-2 gap-3 border-t border-[#dce6ef] bg-[#f5f8fc] p-3 sm:grid-cols-4 sm:p-4">

        {DXY_FORECAST.slice(1).map((point) => (

          <div
            key={point.label}
            className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
          >

            <div className="text-[11px] font-bold text-slate-500 sm:text-[12px]">
              {point.label}
            </div>

            <div className="mt-1 text-[22px] font-black tabular-nums text-[#176ac8] sm:text-[25px]">
              {point.value.toFixed(2)}
            </div>

          </div>

        ))}

      </div>

      <ResearchFooter>

        Source:{" "}

        <SourceLink href={RESEARCH.mufg}>
          MUFG December 2026 FX Outlook
        </SourceLink>

        . Forecasts are quarter-end estimates
        published before the 9 December FOMC
        decision. The vertical axis is
        truncated to highlight forecast changes.

      </ResearchFooter>

    </figure>
  );
}

/* =========================================================
   FED PROJECTION TABLE
========================================================= */

function FedProjectionTable() {

  return (
    <DataTable
      headers={[
        "2027 Economic Indicator",
        "September SEP",
        "December SEP",
        "Revision",
      ]}
      widths={[
        "37%",
        "21%",
        "21%",
        "21%",
      ]}
      rows={FED_PROJECTIONS.map((item) => [

        item.label,

        <Value key={`${item.label}-sep`}>
          {item.september}
        </Value>,

        <Value key={`${item.label}-dec`}>
          {item.december}
        </Value>,

        <span
          key={`${item.label}-change`}
          className="whitespace-nowrap font-black text-[#176ac8]"
        >
          {item.change}
        </span>,

      ])}
      caption={

        <>

          Source:{" "}

          <SourceLink href={RESEARCH.fedProjections}>
            Federal Reserve, 9 December 2026
          </SourceLink>

          . Median projections. GDP and inflation
          refer to Q4-over-Q4 changes, unemployment
          to the Q4 average, and the policy rate to
          the projected year-end midpoint or target
          level. pp = percentage points.

        </>

      }
    />
  );
}

/* =========================================================
   FED RATE OUTLOOK COMPARISON
========================================================= */

function FedRateComparison() {

  const items = [
    {
      label: "September SEP",
      date: "16 September 2026",
      value: 4.1,
      color: "#719ed1",
    },
    {
      label: "December SEP",
      date: "9 December 2026",
      value: 4.6,
      color: "#176ac8",
    },
  ];

  return (
    <figure className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] px-4 py-4 text-center">

        <div className="text-[15px] font-black !text-white sm:text-[20px]">
          Fed Interest Rate Outlook for 2027
        </div>

        <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
          Revision to the median year-end projection
        </div>

      </div>

      <div className="space-y-5 p-4 sm:p-6">

        {items.map((item) => (

          <div key={item.label}>

            <div className="mb-2 flex items-center justify-between gap-2">

              <div className="min-w-0">

                <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                  {item.label}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                  {item.date}
                </div>

              </div>

              <div className="shrink-0 text-[23px] font-black tabular-nums text-[#176ac8] sm:text-[30px]">
                {item.value.toFixed(1)}%
              </div>

            </div>

            <div className="h-5 overflow-hidden rounded-md bg-slate-100 sm:h-7">

              <div
                style={{
                  width: `${item.value / 6 * 100}%`,
                  backgroundColor: item.color,
                }}
                className="h-full rounded-md"
              />

            </div>

          </div>

        ))}

        <div className="rounded-lg border border-blue-100 bg-[#edf4fc] p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">
            Upward Revision
          </div>

          <div className="mt-1 text-[25px] font-black text-[#176ac8]">
            +50 bps
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            Based on published rounded median figures
          </div>

        </div>

      </div>

      <ResearchFooter>

        Source:{" "}

        <SourceLink href={RESEARCH.fedProjections}>
          December 2026 Summary of Economic Projections
        </SourceLink>

        . These are policymaker projections,
        not announced future rate decisions.

      </ResearchFooter>

    </figure>
  );
}

/* =========================================================
   MAJOR FX FORECAST TABLE
========================================================= */

function MajorFXForecastTable() {

  return (
    <DataTable
      headers={[
        "Currency Pair",
        "Nov 2026",
        "Q1 2027",
        "Q2 2027",
        "Q3 2027",
        "Q4 2027",
      ]}
      widths={[
        "25%",
        "15%",
        "15%",
        "15%",
        "15%",
        "15%",
      ]}
      rows={MAJOR_FX_FORECASTS.map((item) => [

        <div
          key={item.pair}
          className="flex flex-col items-start gap-2"
        >

          <div className="flex items-center gap-1">

            <CountryFlag
              code={item.base}
              name={item.pair.split("/")[0]}
            />

            <CountryFlag
              code={item.quote}
              name={item.pair.split("/")[1]}
            />

          </div>

          <div className="text-[13px] font-black text-[#102747] sm:text-[14px]">
            {item.pair}
          </div>

        </div>,

        <span
          key={`${item.pair}-reference`}
          className="whitespace-nowrap font-bold tabular-nums text-slate-600"
        >
          {item.reference}
        </span>,

        <Value key={`${item.pair}-q1`}>
          {item.q1}
        </Value>,

        <Value key={`${item.pair}-q2`}>
          {item.q2}
        </Value>,

        <Value key={`${item.pair}-q3`}>
          {item.q3}
        </Value>,

        <Value key={`${item.pair}-q4`}>
          {item.q4}
        </Value>,

      ])}
      caption={

        <>

          Source:{" "}

          <SourceLink href={RESEARCH.mufg}>
            MUFG Research, December 2026
          </SourceLink>

          . November figures are historical
          references from 30 November.
          All 2027 figures are forecasts.

        </>

      }
    />
  );
}

/* =========================================================
   ASIAN FX FORECAST CARDS
========================================================= */

function AsiaFXForecastCards() {

  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Globe2
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[21px]">
            US Dollar Forecast in Southeast Asia
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            December 2026 institutional forecast
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-5">

        {ASIA_FX_FORECASTS.map((item) => (

          <div
            key={item.pair}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-3.5">

              <CountryFlag
                code={item.code}
                name={item.country}
              />

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                  {item.country}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
                  {item.currency}
                </div>

              </div>

              <div className="shrink-0 text-[13px] font-black text-[#176ac8] sm:text-[16px]">
                {item.pair}
              </div>

            </div>

            <div className="p-3.5">

              <div className="grid grid-cols-2 gap-2">

                <div className="rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3 text-center">

                  <div className="flex min-h-[36px] items-center justify-center text-[10px] font-bold !leading-5 text-slate-500">
                    November Reference
                  </div>

                  <div className="mt-1 text-[21px] font-black !leading-tight tabular-nums text-[#102747] sm:text-[25px]">
                    {item.reference}
                  </div>

                </div>

                <div className="rounded-lg border border-blue-100 bg-[#edf4fc] p-3 text-center">

                  <div className="flex min-h-[36px] items-center justify-center text-[10px] font-bold !leading-5 text-slate-500">
                    End-2027 Forecast
                  </div>

                  <div className="mt-1 text-[21px] font-black !leading-tight tabular-nums text-[#176ac8] sm:text-[25px]">
                    {item.q4}
                  </div>

                </div>

              </div>

              <div className={`mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-lg p-2 text-center text-[12px] font-black ${
                item.strongerLocal
                  ? "bg-emerald-50 text-[#14876b]"
                  : "bg-amber-50 text-amber-700"
              }`}>

                {item.strongerLocal ? (

                  <TrendingUp
                    size={18}
                    className="shrink-0"
                  />

                ) : (

                  <TrendingDown
                    size={18}
                    className="shrink-0"
                  />

                )}

                {item.direction}

              </div>

              <div className="mt-2 text-center text-[9px] !leading-5 text-slate-500">
                Implied local currency direction
                versus USD from the reference date
              </div>

            </div>

          </div>

        ))}

      </div>

      <ResearchFooter>

        Source:{" "}

        <SourceLink href={RESEARCH.mufg}>
          MUFG December 2026 FX Outlook
        </SourceLink>

        . A falling USD/local currency rate
        indicates appreciation of the local
        currency against the dollar.

      </ResearchFooter>

    </figure>
  );
}

/* =========================================================
   ASIAN QUARTERLY FX FORECAST TABLE
========================================================= */

function AsiaQuarterlyForecastTable() {

  return (
    <DataTable
      headers={[
        "Currency Pair",
        "Q1 2027",
        "Q2 2027",
        "Q3 2027",
        "Q4 2027",
      ]}
      widths={[
        "28%",
        "18%",
        "18%",
        "18%",
        "18%",
      ]}
      rows={ASIA_FX_FORECASTS.map((item) => [

        <div
          key={item.pair}
          className="flex items-center gap-2"
        >

          <CountryFlag
            code={item.code}
            name={item.country}
          />

          <span className="text-[12px] font-black text-[#102747]">
            {item.pair}
          </span>

        </div>,

        <Value key={`${item.pair}-q1`}>
          {item.q1}
        </Value>,

        <Value key={`${item.pair}-q2`}>
          {item.q2}
        </Value>,

        <Value key={`${item.pair}-q3`}>
          {item.q3}
        </Value>,

        <Value key={`${item.pair}-q4`}>
          {item.q4}
        </Value>,

      ])}
      caption="MUFG December 2026 quarter-end forecasts. All values are local currency units per US dollar and were published before the December Federal Reserve meeting."
    />
  );
}

/* =========================================================
   REGIONAL MONETARY POLICY DRIVERS
========================================================= */

function RegionalMonetaryPolicy() {

  const items = [
    {
      country: "United States",
      code: "us",
      bank: "Federal Reserve",
      currency: "USD",
      driver:
        "Inflation, employment, Treasury yields and the projected federal funds rate.",
      href:
        "https://www.federalreserve.gov/",
    },
    {
      country: "Malaysia",
      code: "my",
      bank: "Bank Negara Malaysia",
      currency: "MYR",
      driver:
        "Domestic interest rates, export demand, investment flows and economic growth.",
      href: RESEARCH.bnm,
    },
    {
      country: "Indonesia",
      code: "id",
      bank: "Bank Indonesia",
      currency: "IDR",
      driver:
        "Capital flows, exchange-rate stability, policy rates and external financing conditions.",
      href: RESEARCH.bankIndonesia,
    },
    {
      country: "Thailand",
      code: "th",
      bank: "Bank of Thailand",
      currency: "THB",
      driver:
        "Tourism revenues, domestic growth, monetary policy and trade conditions.",
      href: RESEARCH.bankThailand,
    },
    {
      country: "Singapore",
      code: "sg",
      bank: "Monetary Authority of Singapore",
      currency: "SGD",
      driver:
        "Exchange-rate policy, inflation, global trade and external economic conditions.",
      href: RESEARCH.mas,
    },
  ];

  return (
    <DataTable
      headers={[
        "Country",
        "Monetary Authority",
        "Key Currency Drivers",
      ]}
      widths={[
        "25%",
        "30%",
        "45%",
      ]}
      rows={items.map((item) => [

        <div
          key={item.country}
          className="flex items-center gap-2"
        >

          <CountryFlag
            code={item.code}
            name={item.country}
          />

          <div className="min-w-0 text-left">

            <div className="text-[12px] font-black text-[#102747]">
              {item.country}
            </div>

            <div className="mt-1 text-[10px] text-slate-500">
              {item.currency}
            </div>

          </div>

        </div>,

        <SourceLink
          key={`${item.country}-bank`}
          href={item.href}
        >
          {item.bank}
        </SourceLink>,

        item.driver,

      ])}
      caption="Singapore primarily implements monetary policy through its exchange-rate framework, rather than targeting a conventional domestic policy interest rate."
    />
  );
}

/* =========================================================
   COMPACT BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
  variant = "forex",
}: {
  brokers: PreparedBroker[];
  variant?: "forex" | "compare";
}) {

  if (!brokers.length) {
    return null;
  }

  return (
    <aside
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <ArrowLeftRight
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px] sm:!leading-8">

            {variant === "forex"
              ? "USD and Forex Trading Brokers"
              : "Compare Forex Trading Brokers"}

          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            Broker reviews, trading accounts and market access
          </div>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "sm:grid-cols-2"
              : ""
        }`}
      >

        {brokers.map((broker) => (

          <div
            key={broker.slug}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            {/* LOGO AND RATING */}

            <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/en/brokers/${broker.slug}`}
                aria-label={`${broker.displayName} broker review`}
                className="!flex h-[75px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline lg:!h-[100px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (

                  <img
                    src={broker.logo}
                    alt={`${broker.displayName} logo`}
                    loading="lazy"
                    className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !max-h-none !rounded-none object-contain sm:!h-[75px] sm:!w-[190px] lg:!h-[90px] lg:!w-[220px]"
                  />

                ) : (

                  <span className="text-center text-[16px] font-black text-[#102747]">
                    {broker.displayName}
                  </span>

                )}

              </Link>

              <div className="flex min-h-[65px] w-[87px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                <div className="flex items-center justify-center gap-1 text-[24px] font-black !leading-none text-[#176ac8]">

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !== "—" && (

                    <span className="text-[16px] text-amber-500">
                      ★
                    </span>

                  )}

                </div>

                <div className="mt-2 text-[9px] font-bold !leading-4 text-slate-500 sm:text-[11px]">
                  Broker Alarab Rating
                </div>

              </div>

            </div>

            {/* COMPANY NAME — DESKTOP AND TABLET ONLY */}

            <Link
              href={`/en/brokers/${broker.slug}`}
              className="mt-3 hidden text-center text-[15px] font-black !text-[#102747] !no-underline transition hover:!text-[#176ac8] sm:block"
            >
              {broker.displayName}
            </Link>

            {/* REVIEW CRITERIA */}

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                "Available Currency Pairs",
                "Trading Account Conditions",
                variant === "forex"
                  ? "Licences and Regulation"
                  : "Spreads and Trading Costs",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-start gap-2 text-[11px] font-medium !leading-5 text-slate-600 sm:text-[12px]"
                >

                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-[#176ac8]"
                  />

                  <span className="min-w-0">
                    {feature}
                  </span>

                </div>

              ))}

            </div>

            {/* BROKER ACTIONS */}

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">

              <Link
                href={`/en/brokers/${broker.slug}`}
                className="!flex min-h-[43px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !leading-5 !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
              >

                Broker Review

                <ArrowRight
                  size={14}
                  className="shrink-0"
                />

              </Link>

              {hasValidReferral(broker) ? (

                <a
                  href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`Open an account with ${broker.displayName}`}
                  className="!flex min-h-[43px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !leading-5 !text-white !no-underline hover:bg-[#10735b] sm:text-[12px]"
                >

                  Open Account

                  <ExternalLink
                    size={14}
                    className="shrink-0"
                  />

                </a>

              ) : (

                <span className="flex min-h-[43px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500">
                  Link Unavailable
                </span>

              )}

            </div>

          </div>

        ))}

      </div>

      {/* COMPARISON LINKS */}

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="!flex min-h-[45px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !leading-5 !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          Compare Brokers

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[45px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !leading-5 !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          Compare Accounts

          <ArrowRight
            size={15}
            className="shrink-0"
          />

        </Link>

      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>
          Brokers are presented without
          a specific ranking order.
          Product availability and account
          eligibility vary by jurisdiction.
          Verify local regulatory requirements
          before opening an account. Broker
          Alarab may receive compensation
          through certain referral links.
          Leveraged CFD trading involves
          substantial financial risk.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   FED POLICY AND DOLLAR RELATIONSHIP
========================================================= */

function FedDollarRelationship() {

  const scenarios = [
    {
      title: "Hawkish Federal Reserve",

      steps: [
        "Higher expected US policy rates",
        "Potentially wider relative yield advantages",
        "Greater potential demand for USD assets",
      ],

      result:
        "Potential Support for USD",

      color: "#14876b",

      icon: TrendingUp,
    },
    {
      title: "Dovish Federal Reserve",

      steps: [
        "Lower expected US policy rates",
        "Potentially narrower relative yield advantages",
        "Reduced potential demand for USD assets",
      ],

      result:
        "Potential Pressure on USD",

      color: "#b94c4c",

      icon: TrendingDown,
    },
  ];

  return (
    <figure className="!my-7 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] px-4 py-4 text-center">

        <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">
          How Fed Policy Influences the US Dollar
        </div>

      </div>

      <div className="grid grid-cols-2 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        {scenarios.map((scenario) => {

          const Icon = scenario.icon;

          return (
            <div
              key={scenario.title}
              className="flex min-w-0 flex-col"
            >

              <div className="flex h-[80px] shrink-0 items-center justify-center rounded-lg bg-[#173553] px-2 py-3 text-center sm:h-[75px]">

                <div className="text-[12px] font-black !leading-5 !text-white sm:text-[16px] sm:!leading-6">
                  {scenario.title}
                </div>

              </div>

              {scenario.steps.map((step) => (

                <div key={step}>

                  <div className="flex h-8 items-center justify-center text-[22px] font-bold text-slate-400">
                    ↓
                  </div>

                  <div className="flex h-[105px] items-center justify-center rounded-lg border border-[#dce6ef] bg-white p-2 text-center text-[11px] font-bold !leading-5 text-[#102747] sm:h-[85px] sm:p-3 sm:text-[14px] sm:!leading-6">
                    {step}
                  </div>

                </div>

              ))}

              <div className="flex h-8 items-center justify-center text-[22px] font-bold text-slate-400">
                ↓
              </div>

              <div
                style={{
                  backgroundColor: scenario.color,
                }}
                className="flex h-[105px] shrink-0 flex-col items-center justify-center gap-2 rounded-lg px-2 py-3 text-center sm:h-[95px]"
              >

                <Icon
                  size={28}
                  className="shrink-0 text-white"
                />

                <div className="text-[12px] font-black !leading-5 !text-white sm:text-[16px]">
                  {scenario.result}
                </div>

              </div>

            </div>
          );
        })}

      </div>

      <ResearchFooter>

        Simplified monetary policy framework.
        Actual exchange-rate reactions depend
        on market expectations, relative foreign
        interest rates, inflation and capital flows.

      </ResearchFooter>

    </figure>
  );
}

/* =========================================================
   CONDITIONAL USD SCENARIOS
========================================================= */

const USD_SCENARIOS = [
  {
    title: "Bullish USD",

    subtitle: "Stronger Dollar Scenario",

    icon: TrendingUp,

    color: "#14876b",

    background: "bg-emerald-50",

    conditions: [
      "Inflation remains above expectations.",
      "The Fed tightens more than markets anticipate.",
      "US growth outperforms major economies.",
      "Relative Treasury yields rise.",
    ],

    outcome:
      "Potential dollar appreciation against competing currencies.",
  },
  {
    title: "Neutral USD",

    subtitle: "Range-Bound Scenario",

    icon: ArrowLeftRight,

    color: "#64748b",

    background: "bg-slate-100",

    conditions: [
      "Fed decisions broadly match expectations.",
      "Interest rate differentials remain stable.",
      "Inflation slows gradually.",
      "Capital flows remain relatively balanced.",
    ],

    outcome:
      "Volatile trading without a sustained directional trend.",
  },
  {
    title: "Bearish USD",

    subtitle: "Weaker Dollar Scenario",

    icon: TrendingDown,

    color: "#b94c4c",

    background: "bg-red-50",

    conditions: [
      "Inflation falls faster than anticipated.",
      "Expected US policy rates decline.",
      "Foreign economies perform more strongly.",
      "US relative yield advantages narrow.",
    ],

    outcome:
      "Potential dollar depreciation over the course of 2027.",
  },
];

function USDScenarioCards() {

  return (
    <div className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Activity
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[21px]">
            Three US Dollar Scenarios for 2027
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            Conditional editorial analysis
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-4 lg:grid-cols-3">

        {USD_SCENARIOS.map((scenario) => {

          const Icon = scenario.icon;

          return (
            <div
              key={scenario.title}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div
                style={{
                  backgroundColor: scenario.color,
                }}
                className="flex min-h-[85px] items-center gap-3 px-4 py-4"
              >

                <Icon
                  size={27}
                  className="shrink-0 text-white"
                />

                <div className="min-w-0">

                  <div className="text-[15px] font-black !text-white">
                    {scenario.title}
                  </div>

                  <div className="mt-1 text-[10px] font-medium !leading-5 !text-white opacity-90">
                    {scenario.subtitle}
                  </div>

                </div>

              </div>

              <div className="flex flex-1 flex-col p-4">

                <div className="flex-1 space-y-3">

                  {scenario.conditions.map((condition) => (

                    <div
                      key={condition}
                      className="flex items-start gap-2 text-[12px] leading-6 text-slate-600"
                    >

                      <CheckCircle2
                        size={16}
                        style={{
                          color: scenario.color,
                        }}
                        className="mt-1 shrink-0"
                      />

                      <span className="min-w-0">
                        {condition}
                      </span>

                    </div>

                  ))}

                </div>

                <div
                  className={`mt-4 flex min-h-[110px] flex-col items-center justify-center rounded-lg px-3 py-3 text-center ${scenario.background}`}
                >

                  <div className="text-[10px] font-bold text-slate-500">
                    Potential Outcome
                  </div>

                  <div
                    style={{
                      color: scenario.color,
                    }}
                    className="mt-1 text-[12px] font-black !leading-6 sm:text-[13px]"
                  >
                    {scenario.outcome}
                  </div>

                </div>

              </div>

            </div>
          );
        })}

      </div>

      <ResearchFooter>

        These are illustrative economic
        scenarios, not statistically assigned
        probabilities or trading recommendations.

      </ResearchFooter>

    </div>
  );
}

/* =========================================================
   DXY COMPONENTS
========================================================= */

const DXY_COMPONENTS = [
  {
    currency: "Euro",
    symbol: "EUR",
    flag: "eu",
    weight: 57.6,
    color: "#176ac8",
  },
  {
    currency: "Japanese Yen",
    symbol: "JPY",
    flag: "jp",
    weight: 13.6,
    color: "#14876b",
  },
  {
    currency: "British Pound",
    symbol: "GBP",
    flag: "gb",
    weight: 11.9,
    color: "#d4a54e",
  },
  {
    currency: "Canadian Dollar",
    symbol: "CAD",
    flag: "ca",
    weight: 9.1,
    color: "#b94c4c",
  },
  {
    currency: "Swedish Krona",
    symbol: "SEK",
    flag: "se",
    weight: 4.2,
    color: "#719ed1",
  },
  {
    currency: "Swiss Franc",
    symbol: "CHF",
    flag: "ch",
    weight: 3.6,
    color: "#64748b",
  },
];

function DXYComposition() {

  let offset = 0;

  const gradient =
    DXY_COMPONENTS.map((item) => {

      const start = offset;

      offset += item.weight;

      return `${item.color} ${start}% ${offset}%`;

    }).join(", ");

  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Globe2
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[21px]">
            US Dollar Index Composition
          </div>

          <div className="mt-1 text-[11px] text-slate-300 sm:text-[13px]">
            DXY Currency Basket
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-center gap-6 p-4 sm:p-6 lg:grid-cols-[38%_62%] lg:gap-0">

        <div className="flex items-center justify-center">

          <div
            role="img"
            aria-label="DXY currency basket: EUR 57.6 percent, JPY 13.6 percent, GBP 11.9 percent, CAD 9.1 percent, SEK 4.2 percent, CHF 3.6 percent."
            style={{
              background: `conic-gradient(${gradient})`,
            }}
            className="relative flex h-[210px] w-[210px] items-center justify-center rounded-full sm:h-[245px] sm:w-[245px]"
          >

            <div className="flex h-[142px] w-[142px] flex-col items-center justify-center rounded-full bg-white shadow-inner sm:h-[168px] sm:w-[168px]">

              <DollarSign
                size={30}
                className="text-[#176ac8]"
              />

              <div className="mt-1 text-[34px] font-black !leading-none text-[#102747]">
                DXY
              </div>

              <div className="mt-2 text-[12px] font-bold text-slate-500">
                6 Currencies
              </div>

            </div>

          </div>

        </div>

        <div className="space-y-3 lg:pl-6 lg:pr-2">

          {DXY_COMPONENTS.map((item) => (

            <div
              key={item.symbol}
              className="rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3"
            >

              <div className="flex items-center justify-between gap-2">

                <div className="flex min-w-0 items-center gap-2">

                  <CountryFlag
                    code={item.flag}
                    name={item.currency}
                  />

                  <div className="min-w-0">

                    <div className="text-[12px] font-black !leading-5 text-[#102747] sm:text-[14px]">
                      {item.currency}
                    </div>

                    <div className="mt-0.5 text-[10px] font-bold text-slate-500">
                      {item.symbol}
                    </div>

                  </div>

                </div>

                <div className="shrink-0 text-[18px] font-black tabular-nums text-[#102747] sm:text-[21px]">
                  {item.weight}%
                </div>

              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">

                <div
                  style={{
                    width: `${item.weight}%`,
                    backgroundColor: item.color,
                  }}
                  className="h-full rounded-full"
                />

              </div>

            </div>

          ))}

        </div>

      </div>

      <div className="flex items-start gap-3 border-t border-[#dce6ef] bg-[#f5f8fc] p-4">

        <Info
          size={20}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">

          The euro represents 57.6% of
          the index weighting. Consequently,
          movements in EUR/USD can have
          a substantial influence on DXY.

        </div>

      </div>

      <ResearchFooter>

        Source:{" "}

        <SourceLink href={RESEARCH.ice}>
          ICE US Dollar Index
        </SourceLink>

        . Index weights do not represent
        global currency reserve shares or
        the composition of US international trade.

      </ResearchFooter>

    </figure>
  );
}

/* =========================================================
   KEY DOLLAR DRIVERS
========================================================= */

const DOLLAR_DRIVERS = [
  {
    title: "Interest Rate Differentials",

    description:
      "Relative expected returns between US and foreign currency assets can influence international capital flows.",

    icon: Landmark,
  },
  {
    title: "US Inflation",

    description:
      "Inflation surprises can change expectations for monetary policy, nominal yields and real returns.",

    icon: Percent,
  },
  {
    title: "Employment and Wages",

    description:
      "Labour market conditions affect the balance between inflation risks and economic growth concerns.",

    icon: BriefcaseBusiness,
  },
  {
    title: "US Treasury Yields",

    description:
      "Changes in bond yields relative to overseas markets may alter demand for dollar-denominated assets.",

    icon: BarChart3,
  },
  {
    title: "Relative Economic Growth",

    description:
      "Stronger US growth may support dollar demand, particularly when competing economies underperform.",

    icon: TrendingUp,
  },
  {
    title: "Trade and Fiscal Policy",

    description:
      "Tariffs, government borrowing and fiscal uncertainty can influence inflation, confidence and currency flows.",

    icon: Scale,
  },
  {
    title: "Global Risk Sentiment",

    description:
      "Risk aversion can support dollar liquidity demand, although US-specific shocks may produce different outcomes.",

    icon: Globe2,
  },
  {
    title: "Foreign Central Banks",

    description:
      "Changes in overseas monetary policy can strengthen or weaken the dollar even when US rates remain unchanged.",

    icon: Building2,
  },
];

function DollarDriverCards() {

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {DOLLAR_DRIVERS.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

              <Icon size={23} />

            </div>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !leading-6 text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   GOLD / OIL / US STOCKS
========================================================= */

function CrossAssetImpact() {

  const items = [
    {
      title: "Gold",

      symbol: "XAU/USD",

      icon: Coins,

      iconStyle:
        "bg-amber-50 text-amber-600",

      stronger:
        "A stronger dollar and rising real yields may create pressure on gold prices.",

      weaker:
        "Dollar weakness and falling real yields may support demand for gold.",

      note:
        "Central bank purchases, geopolitical risks and investor demand can change the relationship.",

      href: undefined,

      linkTitle: undefined,
    },
    {
      title: "Crude Oil",

      symbol: "Brent / WTI",

      icon: Droplets,

      iconStyle:
        "bg-slate-100 text-slate-700",

      stronger:
        "A stronger dollar can increase oil costs for buyers using other currencies.",

      weaker:
        "A weaker dollar can improve purchasing power for non-US importers.",

      note:
        "Oil production, inventories, geopolitical events and global demand remain independent drivers.",

      href: LINKS.opec,

      linkTitle:
        "How OPEC Decisions Affect Oil Prices",
    },
    {
      title: "US Equities",

      symbol: "S&P 500 / Nasdaq",

      icon: BarChart3,

      iconStyle:
        "bg-[#edf4fc] text-[#176ac8]",

      stronger:
        "A stronger dollar may reduce the translated value of overseas corporate earnings.",

      weaker:
        "A weaker dollar may support the dollar value of some foreign revenues.",

      note:
        "Interest rates, economic growth, profit margins and valuations also influence equity performance.",

      href: LINKS.usMarketHours,

      linkTitle:
        "US Stock Market Opening and Closing Hours",
    },
  ];

  return (
    <div className="!my-6 space-y-3">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#f5f8fc] px-4 py-4">

              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconStyle}`}
              >

                <Icon size={26} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[15px] font-black text-[#102747] sm:text-[18px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] font-bold text-slate-500">
                  {item.symbol}
                </div>

              </div>

            </div>

            <div className="grid grid-cols-2 items-stretch gap-3 p-3 sm:p-4">

              <div className="flex min-w-0 flex-col rounded-lg border border-blue-100 bg-[#edf4fc] p-3">

                <div className="flex min-h-[40px] items-center gap-1.5 text-[11px] font-black !leading-5 text-[#176ac8] sm:min-h-[28px] sm:text-[14px]">

                  <TrendingUp
                    size={18}
                    className="shrink-0"
                  />

                  Stronger USD

                </div>

                <div className="mt-2 flex-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px] sm:!leading-7">
                  {item.stronger}
                </div>

              </div>

              <div className="flex min-w-0 flex-col rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3">

                <div className="flex min-h-[40px] items-center gap-1.5 text-[11px] font-black !leading-5 text-slate-600 sm:min-h-[28px] sm:text-[14px]">

                  <TrendingDown
                    size={18}
                    className="shrink-0"
                  />

                  Weaker USD

                </div>

                <div className="mt-2 flex-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px] sm:!leading-7">
                  {item.weaker}
                </div>

              </div>

            </div>

            <div className="px-4 pb-4 text-[11px] leading-7 text-slate-500 sm:text-[12px]">
              {item.note}
            </div>

            {item.href && (

              <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3">

                <Link
                  href={item.href}
                  className="!flex items-center justify-between gap-3 text-[12px] font-black !leading-6 !text-[#176ac8] !no-underline hover:!underline sm:text-[14px]"
                >

                  {item.linkTitle}

                  <ArrowRight
                    size={17}
                    className="shrink-0"
                  />

                </Link>

              </div>

            )}

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   ECONOMIC RELEASE MONITOR
========================================================= */

function EconomicReleaseTable() {

  return (
    <DataTable
      headers={[
        "Economic Release",
        "What to Monitor",
      ]}
      widths={[
        "38%",
        "62%",
      ]}
      rows={[
        [
          "FOMC Decisions",
          "Unexpected changes in policy rates, guidance and the economic projections.",
        ],
        [
          "Consumer Price Index — CPI",
          "Inflation relative to consensus forecasts and previous readings.",
        ],
        [
          "Core PCE Inflation",
          "The persistence of inflation excluding food and energy prices.",
        ],
        [
          "Non-Farm Payrolls — NFP",
          "Employment growth, wage pressures and previous data revisions.",
        ],
        [
          "Unemployment Rate",
          "Evidence of strengthening or weakening labour market conditions.",
        ],
        [
          "Gross Domestic Product",
          "US economic growth compared with expectations and competing economies.",
        ],
        [
          "Purchasing Managers' Index",
          "Changes in business activity across manufacturing and services.",
        ],
      ]}
      caption="The market reaction often depends on the difference between actual results and prior expectations, rather than the published number alone."
    />
  );
}

/* =========================================================
   ECONOMIC SURPRISE EXAMPLE
========================================================= */

function InflationSurpriseExample() {

  const examples = [
    {
      name: "Above Expectations",

      forecast: "2.8%",

      actual: "3.1%",

      explanation:
        "Markets may price in tighter monetary policy if inflation appears more persistent.",

      result:
        "Potential USD Support",

      color: "#14876b",

      background: "bg-emerald-50",

      icon: TrendingUp,
    },
    {
      name: "Below Expectations",

      forecast: "2.8%",

      actual: "2.5%",

      explanation:
        "Markets may reduce expected policy rates if inflation appears to be slowing.",

      result:
        "Potential USD Pressure",

      color: "#b94c4c",

      background: "bg-red-50",

      icon: TrendingDown,
    },
  ];

  return (
    <figure className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] px-4 py-4 text-center">

        <div className="text-[14px] font-black !leading-6 !text-white sm:text-[19px]">
          How Inflation Surprises Affect the Dollar
        </div>

        <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
          Hypothetical educational example
        </div>

      </div>

      <div className="grid grid-cols-2 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        {examples.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >

              <div className="flex min-h-[45px] items-center justify-center text-center text-[12px] font-black !leading-5 text-[#102747] sm:min-h-0 sm:text-[16px]">
                {item.name}
              </div>

              <div className="mt-2 rounded-lg bg-[#f5f8fc] p-2.5 text-center">

                <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  Forecast
                </div>

                <div className="mt-1 text-[23px] font-black !leading-none text-[#102747] sm:text-[30px]">
                  {item.forecast}
                </div>

              </div>

              <div className="mt-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-center">

                <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  Illustrative Result
                </div>

                <div
                  style={{
                    color: item.color,
                  }}
                  className="mt-1 text-[25px] font-black !leading-none sm:text-[34px]"
                >
                  {item.actual}
                </div>

              </div>

              <div className="mt-3 flex-1 text-center text-[11px] !leading-6 text-slate-600 sm:text-[13px] sm:!leading-7">
                {item.explanation}
              </div>

              <div
                className={`mt-3 flex h-[95px] shrink-0 flex-col items-center justify-center gap-2 rounded-lg p-2 text-center ${item.background}`}
              >

                <Icon
                  size={24}
                  style={{
                    color: item.color,
                  }}
                  className="shrink-0"
                />

                <div
                  style={{
                    color: item.color,
                  }}
                  className="text-[12px] font-black !leading-5 sm:text-[14px]"
                >
                  {item.result}
                </div>

              </div>

            </div>
          );
        })}

      </div>

      <ResearchFooter>

        All numerical figures in this example
        are hypothetical. They are not actual
        US inflation readings or institutional
        forecasts for 2027.

      </ResearchFooter>

    </figure>
  );
}

/* =========================================================
   ECONOMIC TOOLS SHOWCASE
========================================================= */

function EconomicToolsShowcase() {

  const items = [
    {
      title: "Economic Calendar",

      subtitle: "Global Economic Events",

      description:
        "Follow scheduled US and international economic releases, forecasts, previous readings and reported results.",

      features: [
        "US Inflation and Employment Data",
        "Actual and Forecast Readings",
        "Selected Market Impact Analysis",
      ],

      href: LINKS.economicCalendar,

      button: "View Economic Calendar",

      icon: CalendarDays,
    },
    {
      title: "US Interest Rates",

      subtitle: "Federal Reserve",

      description:
        "Track Federal Reserve policy decisions, upcoming meetings and historical interest rate changes.",

      features: [
        "Current Federal Reserve Rate",
        "Upcoming FOMC Meetings",
        "Historical Policy Decisions",
      ],

      href: LINKS.fed,

      button: "View US Interest Rates",

      icon: Landmark,
    },
    {
      title: "Global Interest Rates",

      subtitle: "Central Bank Comparison",

      description:
        "Explore major central bank interest rates and compare monetary policy across global economies.",

      features: [
        "Major Central Banks",
        "International Rate Comparison",
        "Monetary Policy Meetings",
      ],

      href: LINKS.interestRates,

      button: "Compare Interest Rates",

      icon: Globe2,
    },
  ];

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="relative overflow-hidden bg-gradient-to-r from-[#102747] to-[#24486c] px-4 py-5 sm:px-6">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border-[28px] border-white/5"
        />

        <div className="relative flex items-center gap-3">

          <BarChart3
            size={32}
            className="shrink-0 text-[#e8bd64]"
          />

          <div className="min-w-0 flex-1">

            <div className="text-[16px] font-black !leading-6 !text-white sm:text-[22px] sm:!leading-8">
              Track the Drivers of the US Dollar
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
              Economic research tools from Broker Alarab
            </div>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:p-5 lg:grid-cols-3">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.href}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={24} />

                </div>

                <div className="min-w-0 flex-1">

                  <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[16px]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[10px] font-medium leading-5 text-slate-500">
                    {item.subtitle}
                  </div>

                </div>

              </div>

              <p className="!mb-0 !mt-4 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>

              <div className="mt-4 flex-1 space-y-3">

                {item.features.map((feature) => (

                  <div
                    key={feature}
                    className="flex items-start gap-2 text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]"
                  >

                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-[#14876b]"
                    />

                    <span className="min-w-0">
                      {feature}
                    </span>

                  </div>

                ))}

              </div>

              <Link
                href={item.href}
                className="mt-5 !flex min-h-[45px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !leading-5 !text-white !no-underline transition hover:bg-[#1058a9]"
              >

                {item.button}

                <ArrowRight
                  size={16}
                  className="shrink-0"
                />

              </Link>

            </div>
          );
        })}

      </div>

      <ResearchFooter>

        Economic event information and
        historical market impact analysis
        depend on available event and price data.

      </ResearchFooter>

    </aside>
  );
}

/* =========================================================
   RELATED ARTICLE CARD
========================================================= */

function RelatedArticle({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {

  return (
    <Link
      href={href}
      className="!my-5 !flex min-w-0 items-center gap-3 rounded-xl border border-blue-100 bg-[#f5f8fc] p-4 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
    >

      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#e5effb] text-[#176ac8] sm:h-14 sm:w-14">

        <BookOpen size={24} />

      </span>

      <div className="min-w-0 flex-1">

        <div className="text-[10px] font-bold text-[#176ac8]">
          Related Reading
        </div>

        <div className="mt-1 text-[13px] font-black !leading-6 !text-[#102747] sm:text-[16px]">
          {title}
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
          {description}
        </div>

      </div>

      <ArrowRight
        size={18}
        className="shrink-0 text-[#176ac8]"
      />

    </Link>
  );
}

/* =========================================================
   SOURCES
========================================================= */

function ArticleSources() {

  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-[#f8fafc]">

      {sources.map((source, index) => (

        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group !flex items-center gap-3 px-3 py-3.5 !no-underline transition hover:bg-blue-50 sm:px-4 ${
            index !== sources.length - 1
              ? "border-b border-[#dce6ef]"
              : ""
          }`}
        >

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#e7effb] text-[11px] font-black text-[#176ac8]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 !text-[#176ac8] group-hover:underline sm:text-[13px]">
            {source.title}
          </span>

          <ExternalLink
            size={15}
            className="shrink-0 text-slate-400"
          />

        </a>

      ))}

    </div>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {

  const schema = {
    "@context": "https://schema.org",

    "@type": "FAQPage",

    mainEntity: FAQs.map((faq) => ({

      "@type": "Question",

      name: faq.question,

      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },

    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function USDollarForecast2027Page() {

  const {
    firstGroup,
    secondGroup,
  } = await getBrokerGroups();

  return (
    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.titleMain}
      titleHighlight={ARTICLE.titleHighlight}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.breadcrumb}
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

          <FAQStructuredData />

        </>
      }
      introduction={
        <>

          <Paragraph>
            <Strong>
              Will the US dollar strengthen
              or weaken in 2027?
            </Strong>{" "}
            Currency strategists enter
            the new year with differing
            expectations for the dollar,
            inflation and Federal Reserve
            monetary policy.
          </Paragraph>

          <Paragraph>
            MUFG's December 2026 outlook
            projects the US Dollar Index
            below 100 by the end of 2027.
            However, the Federal Reserve's
            subsequent December economic
            projections indicate a higher
            policy rate path, raising the
            possibility of renewed dollar
            strength.
          </Paragraph>

          <Paragraph>
            This analysis examines quarterly
            DXY projections, major currency
            forecasts, the latest Federal
            Reserve outlook and the implications
            for traders and businesses in
            Malaysia, Indonesia, Thailand,
            Singapore and other international
            markets.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
          USD OUTLOOK SUMMARY
      ===================================================== */}

      <ArticleSection
        id="usd-outlook"
        eyebrow="2027 Currency Market Outlook"
        title="US Dollar Forecast 2027: Key Takeaways"
      >

        <USDOutlookSummary />

        <Paragraph>
          A weaker dollar during the
          second half of 2027 remains
          a credible institutional
          forecast, particularly if
          expected US interest rate
          advantages narrow.
        </Paragraph>

        <Paragraph>
          Nevertheless, the December
          Federal Reserve projections
          introduce an important risk
          to this outlook. Persistent
          inflation and additional
          monetary tightening could
          support the dollar for longer
          than earlier currency forecasts
          anticipated.
        </Paragraph>

        <Paragraph>
          The central question for
          2027 is therefore not simply
          whether the Federal Reserve
          raises or lowers rates, but
          whether its future policy
          differs from expectations
          and from monetary policy in
          competing economies.
        </Paragraph>

        <Note title="Forecasts and Historical Prices Are Different">
          This article uses clearly dated
          institutional forecasts and
          official economic projections.
          Future exchange-rate estimates
          are not live prices, guaranteed
          targets or investment recommendations.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
          ECONOMIC POSITION
      ===================================================== */}

      <ArticleSection
        id="economic-position"
        eyebrow="United States Economic Conditions"
        title="Where Does the US Dollar Stand Entering 2027?"
      >

        <Paragraph>
          On 9 December 2026, the Federal
          Reserve increased its target
          federal funds rate by 25 basis
          points to a range of 4.00%–4.25%.
          The decision reflected continued
          concerns about inflation.
        </Paragraph>

        <Paragraph>
          This provides an important
          starting point for evaluating
          dollar expectations, because
          interest rates influence
          international investment returns
          and borrowing conditions.
        </Paragraph>

        <EconomicPositionCards />

        <Paragraph>
          Investors also need to assess
          whether US economic performance
          can sustain relatively high
          interest rates without causing
          a significant deterioration
          in growth or financial conditions.
        </Paragraph>

        <Paragraph>
          Source:{" "}

          <SourceLink href={RESEARCH.fedDecision}>
            Federal Reserve statement,
            9 December 2026
          </SourceLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          INSTITUTIONAL FORECASTS
      ===================================================== */}

      <ArticleSection
        id="bank-forecasts"
        eyebrow="Institutional Currency Research"
        title="What Are Major Banks Forecasting for the US Dollar in 2027?"
      >

        <Paragraph>
          Institutional currency forecasts
          depend on different assumptions
          about economic growth, inflation,
          interest rates and international
          capital flows.
        </Paragraph>

        <InstitutionalOutlookTable />

        <SubHeading>
          Why the December Federal Reserve
          Meeting Matters for Earlier Forecasts
        </SubHeading>

        <Paragraph>
          MUFG and ING published their
          referenced currency outlooks
          before the December Federal
          Reserve meeting.
        </Paragraph>

        <Paragraph>
          Their expectations should
          therefore be considered
          alongside the subsequently
          published Federal Reserve
          projections, rather than
          treated as confirmed
          post-meeting forecasts.
        </Paragraph>

        <Paragraph>
          This distinction is particularly
          important when forecasts rely
          on an expected peak in US
          interest rates or a gradual
          narrowing of international
          yield differentials.
        </Paragraph>

        <Note title="The Federal Reserve Does Not Forecast DXY">
          The Federal Reserve's economic
          projections describe policymakers'
          assessments of economic conditions
          and appropriate monetary policy.
          They do not represent an official
          prediction of the dollar index
          or individual currency pairs.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          QUARTERLY DXY FORECAST
      ===================================================== */}

      <ArticleSection
        id="dxy-forecast"
        eyebrow="US Dollar Index Projections"
        title="DXY Forecast 2027: Quarterly Dollar Index Outlook"
      >

        <Paragraph>
          MUFG's December currency
          research presents a relatively
          stable dollar index during
          the first quarter, followed
          by gradual depreciation
          towards the end of 2027.
        </Paragraph>

        <DXYForecastChart />

        <Paragraph>
          The projected year-end
          DXY level of 98.98 represents
          an implied decline of approximately
          5.35% from the historical
          reference level of 104.57
          recorded on 30 November 2026.
        </Paragraph>

        <Paragraph>
          This percentage is a comparison
          between a dated historical
          reference and a future institutional
          estimate. It is not an expected
          investment return or a measured
          market performance figure.
        </Paragraph>

        <SubHeading>
          What Could Invalidate a Weaker-Dollar Forecast?
        </SubHeading>

        <Paragraph>
          A more aggressive Federal Reserve,
          persistent inflation or stronger
          relative demand for US assets
          could cause DXY to remain above
          the levels anticipated in the
          December bank forecast.
        </Paragraph>

        <Paragraph>
          Conversely, falling US yield
          expectations and improving
          foreign economic conditions
          could reinforce the projected
          weakening trend.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
          FIRST BROKER GROUP
      ===================================================== */}

      <ArticleSection
        id="forex-brokers"
        eyebrow="International Forex Trading Platforms"
        title="US Dollar and Forex Trading Brokers"
      >

        <Paragraph>
          Currency traders can obtain
          exposure to dollar movements
          through various financial
          instruments, including major
          currency pairs and leveraged
          foreign exchange derivatives.
        </Paragraph>

        <BrokerShowcase
          brokers={firstGroup}
          variant="forex"
        />

        <Paragraph>
          Traders in Malaysia, Indonesia,
          Thailand, Singapore and other
          international markets should
          verify local eligibility,
          financial regulations and
          the legal entity responsible
          for their trading account.
        </Paragraph>

        <Paragraph>
          Explore our{" "}

          <InternalLink href={LINKS.brokers}>
            forex broker reviews
          </InternalLink>

          {" "}for information about
          trading accounts, platforms,
          regulatory authorisations
          and available instruments.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          FEDERAL RESERVE OUTLOOK
      ===================================================== */}

      <ArticleSection
        id="fed-outlook"
        eyebrow="US Monetary Policy"
        title="Federal Reserve Interest Rate Forecast for 2027"
      >

        <Paragraph>
          The Federal Reserve's December
          2026 Summary of Economic
          Projections provides a materially
          higher median policy rate
          estimate for the end of 2027
          than its September projections.
        </Paragraph>

        <FedProjectionTable />

        <FedRateComparison />

        <Paragraph>
          The upward revision from
          4.1% to 4.6% suggests that
          policymakers consider a
          tighter monetary policy
          path appropriate under their
          updated economic assumptions.
        </Paragraph>

        <Paragraph>
          This creates a meaningful
          contrast with institutional
          forecasts that anticipate
          dollar weakness as the
          US interest rate advantage
          declines.
        </Paragraph>

        <FedDollarRelationship />

        <SubHeading>
          Does Higher US Interest Always Mean a Stronger Dollar?
        </SubHeading>

        <Paragraph>
          No. Exchange rates reflect
          relative monetary conditions
          and expectations about the
          future, rather than the
          current US interest rate
          in isolation.
        </Paragraph>

        <Paragraph>
          If a rate increase is already
          anticipated, the dollar may
          respond more strongly to
          changes in guidance or future
          inflation expectations than
          to the announced decision.
        </Paragraph>

        <Paragraph>
          Follow our{" "}

          <InternalLink href={LINKS.fed}>
            Federal Reserve interest rate page
          </InternalLink>

          {" "}for subsequent policy
          decisions and meeting dates.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          MAJOR FX FORECASTS
      ===================================================== */}

      <ArticleSection
        id="major-currencies"
        eyebrow="Major Currency Pair Outlook"
        title="US Dollar Forecast Against Major Currencies in 2027"
      >

        <Paragraph>
          Dollar movements can vary
          considerably between currency
          pairs because exchange rates
          reflect economic developments
          in two currency areas.
        </Paragraph>

        <MajorFXForecastTable />

        <SubHeading>
          EUR/USD Forecast 2027
        </SubHeading>

        <Paragraph>
          MUFG projects EUR/USD at
          1.1500 by the fourth quarter
          of 2027. Such an increase
          would represent euro
          appreciation against the
          US dollar compared with
          the November reference.
        </Paragraph>

        <Paragraph>
          The outlook will depend
          heavily on relative growth
          and monetary policy in
          the United States and
          the euro area.
        </Paragraph>

        <SubHeading>
          GBP/USD and USD/JPY Outlook
        </SubHeading>

        <Paragraph>
          MUFG's forecasts imply
          appreciation of sterling
          and the Japanese yen
          against the dollar by
          late 2027.
        </Paragraph>

        <Paragraph>
          Important factors include
          Bank of England policy,
          Japanese monetary normalisation
          and the relationship between
          US and foreign bond yields.
        </Paragraph>

        <Note title="How to Interpret Currency Pair Forecasts">
          Rising EUR/USD, GBP/USD and
          AUD/USD values indicate a
          weakening dollar against
          those currencies. Rising
          USD/JPY or USD/CHF values
          indicate a strengthening
          dollar against the quote
          currency.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
          SOUTHEAST ASIAN CURRENCIES
      ===================================================== */}

      <ArticleSection
        id="asia-currencies"
        eyebrow="Southeast Asia Currency Market Outlook"
        title="US Dollar Forecast 2027 for Malaysia, Indonesia, Thailand and Singapore"
      >

        <Paragraph>
          A decline in the dollar index
          does not automatically imply
          appreciation across every
          Southeast Asian currency.
        </Paragraph>

        <Paragraph>
          Local monetary policy,
          international investment
          flows, export performance
          and domestic economic
          conditions can produce
          different outcomes for
          the ringgit, rupiah, baht
          and Singapore dollar.
        </Paragraph>

        <AsiaFXForecastCards />

        <AsiaQuarterlyForecastTable />

        <SubHeading>
          USD to MYR Forecast 2027
        </SubHeading>

        <Paragraph>
          MUFG's December outlook
          projects USD/MYR declining
          from its November reference
          of 4.1255 to 3.9500 by the
          end of 2027.
        </Paragraph>

        <Paragraph>
          This would represent an
          appreciation of the Malaysian
          ringgit against the dollar.
          Malaysia's export performance,
          investment flows and Bank
          Negara Malaysia's policy
          decisions remain important
          factors to monitor.
        </Paragraph>

        <Paragraph>
          A lower USD/MYR exchange
          rate would mean fewer ringgit
          are required to purchase
          one US dollar, potentially
          reducing local currency
          costs for some dollar-priced
          imports.
        </Paragraph>

        <SubHeading>
          USD to IDR Forecast 2027
        </SubHeading>

        <Paragraph>
          Indonesia presents a
          different outlook. MUFG
          projects USD/IDR at 18,600
          at the end of 2027, compared
          with its November reference
          of 18,393.
        </Paragraph>

        <Paragraph>
          The forecast therefore
          implies a modest weakening
          of the rupiah against the
          dollar, even though the
          same research projects
          broader DXY weakness.
        </Paragraph>

        <Paragraph>
          Domestic financial conditions,
          foreign investment flows,
          external financing and Bank
          Indonesia's exchange-rate
          policies are important
          considerations.
        </Paragraph>

        <SubHeading>
          USD to THB Forecast 2027
        </SubHeading>

        <Paragraph>
          Thailand's currency outlook
          depends partly on tourism
          revenues, international
          trade, domestic economic
          growth and monetary policy.
        </Paragraph>

        <Paragraph>
          MUFG projects USD/THB at
          33.500 by the end of 2027,
          suggesting a stronger baht
          relative to its November
          reference.
        </Paragraph>

        <SubHeading>
          USD to SGD Forecast 2027
        </SubHeading>

        <Paragraph>
          The Singapore dollar is
          influenced by global trade
          conditions, inflation and
          the Monetary Authority of
          Singapore's exchange-rate
          policy framework.
        </Paragraph>

        <Paragraph>
          MUFG's December outlook
          places USD/SGD at 1.2600
          at the end of 2027.
          Unlike the Federal Reserve,
          Singapore's monetary authority
          primarily manages monetary
          conditions through the
          exchange rate.
        </Paragraph>

        <RegionalMonetaryPolicy />

        <Note title="Asian Currency Forecasts Require Local Analysis">
          USD/MYR, USD/IDR, USD/THB
          and USD/SGD are not components
          of the DXY index. A forecast
          for DXY alone is therefore
          insufficient to determine
          their future exchange rates.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 9
          USD SCENARIOS
      ===================================================== */}

      <ArticleSection
        id="usd-scenarios"
        eyebrow="Conditional Currency Market Scenarios"
        title="Will the Dollar Rise or Fall in 2027? Three Possible Scenarios"
      >

        <Paragraph>
          Forecast uncertainty is
          particularly important when
          central bank guidance and
          earlier institutional expectations
          point towards different
          interest rate paths.
        </Paragraph>

        <USDScenarioCards />

        <Paragraph>
          These scenarios provide
          a framework for interpreting
          incoming economic data
          rather than assigning a
          fixed probability to future
          dollar movements.
        </Paragraph>

        <Paragraph>
          A sequence of stronger-than-expected
          inflation readings could
          increase the relevance of
          the bullish-dollar scenario,
          while weaker inflation and
          falling relative yields could
          strengthen the bearish case.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          DXY COMPOSITION
      ===================================================== */}

      <ArticleSection
        id="dxy-composition"
        eyebrow="Understanding the Dollar Index"
        title="What Does the US Dollar Index Actually Measure?"
      >

        <Paragraph>
          DXY measures the value of
          the US dollar against a
          fixed basket of six major
          international currencies.
        </Paragraph>

        <DXYComposition />

        <Paragraph>
          Its substantial euro
          weighting means that a
          move in EUR/USD can have
          a greater influence on
          DXY than movements in
          several smaller components.
        </Paragraph>

        <Paragraph>
          The index is useful as a
          broad market reference,
          but it is not a comprehensive
          measure of the dollar against
          every currency or trading
          partner.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 11
          DOLLAR DRIVERS
      ===================================================== */}

      <ArticleSection
        id="usd-drivers"
        eyebrow="Macroeconomic Currency Drivers"
        title="What Will Drive the US Dollar in 2027?"
      >

        <DollarDriverCards />

        <SubHeading>
          Why Relative Interest Rates Matter
        </SubHeading>

        <Paragraph>
          The dollar may appreciate
          even if the Federal Reserve
          keeps rates unchanged,
          provided competing central
          banks move towards looser
          monetary policy.
        </Paragraph>

        <Paragraph>
          Similarly, the dollar could
          weaken while US interest
          rates remain relatively high
          if foreign yields become
          more attractive or international
          investment demand shifts.
        </Paragraph>

        <Paragraph>
          Traders can monitor these
          developments using our{" "}

          <InternalLink href={LINKS.interestRates}>
            global interest rate comparison
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 12
          CROSS-ASSET IMPACT
      ===================================================== */}

      <ArticleSection
        id="gold-oil-stocks"
        eyebrow="Dollar and Global Asset Markets"
        title="How Could the Dollar Outlook Affect Gold, Oil and US Stocks?"
      >

        <Paragraph>
          Dollar movements can influence
          commodity prices, international
          purchasing power and the
          reported earnings of multinational
          corporations.
        </Paragraph>

        <CrossAssetImpact />

        <Note title="Cross-Asset Relationships Are Not Fixed">
          The dollar and gold can rise
          together during some periods
          of financial uncertainty.
          Oil may also appreciate despite
          a stronger dollar if global
          supply becomes constrained.
          Currency direction alone is
          not sufficient to forecast
          other asset prices.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 13
          ECONOMIC TOOLS
      ===================================================== */}

      <ArticleSection
        id="economic-tools"
        eyebrow="Tracking the Economic Outlook"
        title="How to Track US Dollar Forecasts Throughout 2027"
      >

        <Paragraph>
          Exchange-rate forecasts can
          change substantially following
          economic releases, central
          bank meetings and shifts in
          market expectations.
        </Paragraph>

        <EconomicReleaseTable />

        <InflationSurpriseExample />

        <Paragraph>
          Monitoring the difference
          between reported economic
          results and consensus expectations
          can help explain why the
          dollar sometimes moves in
          an unexpected direction.
        </Paragraph>

        <EconomicToolsShowcase />

        <Paragraph>
          The most useful forecast
          review points include major
          inflation releases, Federal
          Reserve meetings and new
          institutional research publications.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 14
          SECOND BROKER GROUP
      ===================================================== */}

      <ArticleSection
        id="compare-brokers"
        eyebrow="Forex Broker and Account Comparisons"
        title="Compare Forex Brokers for US Dollar Trading"
      >

        <Paragraph>
          Trading conditions for
          dollar-related currency
          pairs vary across brokers,
          account types and regulatory
          jurisdictions.
        </Paragraph>

        <BrokerShowcase
          brokers={secondGroup}
          variant="compare"
        />

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {[
            {
              title: "Regulatory Authorisation",

              description:
                "Verify the financial entity responsible for the account and applicable local restrictions.",

              icon: ShieldCheck,
            },
            {
              title: "Trading Costs",

              description:
                "Review bid-ask spreads, commissions and overnight financing charges.",

              icon: DollarSign,
            },
            {
              title: "Currency Availability",

              description:
                "Confirm whether the required currency pair is supported under the relevant account and jurisdiction.",

              icon: ArrowLeftRight,
            },
            {
              title: "Leverage and Margin",

              description:
                "Understand margin requirements and the financial exposure created by leveraged positions.",

              icon: Scale,
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-4"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={22} />

                </div>

                <div className="min-w-0 flex-1">

                  <div className="text-[13px] font-black !leading-6 text-[#102747] sm:text-[15px]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[12px] leading-7 text-slate-600">
                    {item.description}
                  </div>

                </div>

              </div>
            );
          })}

        </div>

        <Paragraph>
          Use our{" "}

          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.licenses}>
            broker licence verification
          </InternalLink>

          {" "}resources to examine
          account conditions and
          regulatory information.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 15
          FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About the US Dollar Forecast 2027"
      >

        <div className="space-y-3">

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
          SECTION 16
          CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Broker Alarab Editorial Summary"
        title="US Dollar Outlook 2027: What Matters Most?"
      >

        <Paragraph>
          Institutional forecasts
          published in late 2026
          suggest that a weaker dollar
          remains possible during 2027.
          However, the Federal Reserve's
          December projections highlight
          the risk that US monetary
          policy remains tighter than
          previously anticipated.
        </Paragraph>

        <Paragraph>
          The outlook is also unlikely
          to be uniform across currency
          markets. Malaysian ringgit,
          Indonesian rupiah, Thai baht
          and Singapore dollar forecasts
          illustrate how domestic
          economic conditions can
          produce different outcomes
          against the US dollar.
        </Paragraph>

        <Paragraph>
          The direction of the dollar
          throughout 2027 will ultimately
          depend on inflation, relative
          interest rates, growth,
          capital flows and the evolution
          of market expectations.
        </Paragraph>

        <Paragraph>
          Regularly reviewing updated
          forecasts and official economic
          data is more informative
          than relying on a single
          annual exchange-rate prediction.
        </Paragraph>

        <RelatedArticle
          href={LINKS.opec}
          title="How Do OPEC Decisions Affect Oil Prices?"
          description="Explore the relationship between oil production, global demand, US inventories and the dollar."
        />

        <RelatedArticle
          href={LINKS.usMarketHours}
          title="US Stock Market Opening and Closing Hours"
          description="Find regular and extended US equity trading hours across international time zones."
        />

        <div className="!my-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={21}
            className="mt-1 shrink-0 text-amber-600"
          />

          <div className="text-[12px] leading-7 text-amber-900 sm:text-[13px]">

            <strong>
              Forecast and Risk Disclaimer:
            </strong>{" "}

            This article is provided for
            informational and educational
            purposes. Institutional forecasts
            and editorial scenarios may
            change and do not guarantee
            future exchange rates. This
            information does not constitute
            an investment recommendation.
            Leveraged forex and CFD trading
            involves substantial financial
            risk, including the potential
            loss of trading capital.

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 17
          RESEARCH SOURCES
      ===================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="Official Data and Institutional Research"
        title="Sources for the US Dollar Forecast 2027"
      >

        <Paragraph>
          The following resources
          include institutional foreign
          exchange research, Federal
          Reserve economic projections,
          official economic statistics
          and information from monetary
          authorities in Southeast Asia.
        </Paragraph>

        <Paragraph>
          Forecast dates are identified
          throughout the article to
          distinguish projections
          published before the December
          Federal Reserve meeting
          from subsequent official
          monetary policy information.
        </Paragraph>

        <ArticleSources />

      </ArticleSection>

    </ArticleLayout>
  );
}
