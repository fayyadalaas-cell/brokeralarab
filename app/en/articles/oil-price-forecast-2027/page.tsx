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
  Droplets,
  Building2,
  BookOpen,
  Target,
  Activity,
  Scale,
  Fuel,
  Factory,
  Ship,
  Database,
  ChartLine,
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
   ENGLISH ARTICLE — OIL PRICE FORECAST 2027
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "oil-price-forecast-2027";

const HERO_IMAGE =
  "/articles/oil-price-forecast-2027.webp";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "Oil Price Forecast 2027: Brent and WTI",

  seoTitle:
    "Oil Price Forecast 2027: Brent & WTI",

  shortTitle:
    "Oil Price Forecast 2027",

  titleMain:
    "Oil Price Forecast 2027:",

  titleHighlight:
    "Brent and WTI",

  description:
    "Explore the 2027 oil price forecast for Brent and WTI crude, quarterly price projections, major bank forecasts, OPEC+ policy, global supply and demand, and energy market risks.",

  subcategory:
    "Markets & Economy",

  articleType:
    "Commodity Forecast and Economic Analysis",

  breadcrumb:
    "Oil Price Forecast 2027",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-11",

  modified:
    "2026-12-11",

  heroAlt:
    "Oil price forecast 2027 featuring Brent crude oil, West Texas Intermediate, global oil production and energy markets",

  heroCaption:
    "The 2027 crude oil outlook depends on global supply recovery, inventory rebuilding, energy demand, OPEC+ production policy and geopolitical developments.",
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

  economicCalendar:
    "/en/tools/economic-calendar",

  marketHours:
    "/en/tools/market-hours",

  interestRates:
    "/en/interest-rates",

  fed:
    "/en/interest-rates/fed",

  opec:
    "/en/articles/how-opec-decisions-affect-oil-prices",

  dollarForecast:
    "/en/articles/us-dollar-forecast-2027",

  articles:
    "/en/articles",
};

/* =========================================================
   OFFICIAL RESEARCH AND DATA SOURCES
========================================================= */

const RESEARCH = {
  eia:
    "https://www.eia.gov/outlooks/steo/archives/dec26.pdf",

  iea:
    "https://www.iea.org/reports/oil-market-report-december-2026",

  ieaNovember:
    "https://www.iea.org/reports/oil-market-report-november-2026",

  opec:
    "https://opec.org/pr-detail/628-29-november-2026.html",

  goldman:
    "https://www.goldmansachs.com/insights/articles/oil-is-estimated-to-ease-in-2027-as-suppliers-adapt-to-hormuz-disruption",

  goldmanWTI:
    "https://ca.investing.com/news/commodities-news/goldman-hikes-oil-prices-forecast-on-high-supply-disruption-risks-4920742",

  morgan:
    "https://bloomberg.com/news/articles/2026-12-09/morgan-stanley-cuts-brent-crude-forecast-as-2027-surplus-looms",

  morganQuarterly:
    "https://finance.yahoo.com/energy/articles/morgan-stanley-cuts-brent-crude-025415919.html",

  reuters:
    "https://www.reuters.com/business/energy/oil-edges-lower-us-crude-fuel-inventories-rise-2026-12-09/",

  reutersIEA:
    "https://www.reuters.com/business/energy/world-oil-market-see-smaller-surplus-2027-iea-says-2026-12-11/",
};

const sources = [
  {
    title:
      "U.S. Energy Information Administration – Short-Term Energy Outlook, December 2026, Table 2",
    url: RESEARCH.eia,
  },
  {
    title:
      "International Energy Agency – Oil Market Report, December 11, 2026",
    url: RESEARCH.iea,
  },
  {
    title:
      "International Energy Agency – Oil Market Report, November 2026",
    url: RESEARCH.ieaNovember,
  },
  {
    title:
      "Goldman Sachs Research – 2027 Oil Price Outlook, November 2026",
    url: RESEARCH.goldman,
  },
  {
    title:
      "Investing.com – Goldman Sachs Brent and WTI Forecasts, November 2, 2026",
    url: RESEARCH.goldmanWTI,
  },
  {
    title:
      "Bloomberg – Morgan Stanley Revises Brent Crude Forecast, December 2026",
    url: RESEARCH.morgan,
  },
  {
    title:
      "Bloomberg via Yahoo Finance – Morgan Stanley Quarterly Brent Forecasts for 2027",
    url: RESEARCH.morganQuarterly,
  },
  {
    title:
      "OPEC – 42nd OPEC and Non-OPEC Ministerial Meeting, November 29, 2026",
    url: RESEARCH.opec,
  },
  {
    title:
      "Reuters – Oil Prices and US Petroleum Inventories, December 9, 2026",
    url: RESEARCH.reuters,
  },
  {
    title:
      "Reuters – IEA Revises Global Oil Surplus Forecast, December 11, 2026",
    url: RESEARCH.reutersIEA,
  },
];

/* =========================================================
   VERIFIED OIL PRICE DATA
   EIA — DECEMBER 2026 — TABLE 2
========================================================= */

const ANNUAL_PRICES = [
  {
    year: "2025",
    brent: 69.04,
    wti: 65.4,
    type: "Historical average",
  },
  {
    year: "2026",
    brent: 96.44,
    wti: 87,
    type: "Estimated annual average",
  },
  {
    year: "2027",
    brent: 85,
    wti: 78.85,
    type: "Forecast annual average",
  },
];

const QUARTERLY_PRICES = [
  {
    quarter: "Q1",
    label: "First Quarter",
    period: "January – March",
    brent: 91.95,
    wti: 85.32,
    morgan: 95,
  },
  {
    quarter: "Q2",
    label: "Second Quarter",
    period: "April – June",
    brent: 88.66,
    wti: 82.66,
    morgan: 88,
  },
  {
    quarter: "Q3",
    label: "Third Quarter",
    period: "July – September",
    brent: 83.03,
    wti: 77.03,
    morgan: 82,
  },
  {
    quarter: "Q4",
    label: "Fourth Quarter",
    period: "October – December",
    brent: 76.94,
    wti: 70.94,
    morgan: 75,
  },
];

const BRENT_ANNUAL_CHANGE =
  ((85 - 96.44) / 96.44) * 100;

const WTI_ANNUAL_CHANGE =
  ((78.85 - 87) / 87) * 100;

const BRENT_QUARTERLY_CHANGE =
  ((76.94 - 91.95) / 91.95) * 100;

const WTI_QUARTERLY_CHANGE =
  ((70.94 - 85.32) / 85.32) * 100;

/* =========================================================
   IEA — DECEMBER 2026 OIL MARKET REPORT
   MILLION BARRELS PER DAY
========================================================= */

const GLOBAL_BALANCE = {
  supply: 106.9,

  demand: 104.4,

  supplyGrowth: 5.6,

  demandGrowth: 2.2,

  surplus: 2.5,

  previousSurplus: 3.8,
};

const SURPLUS_REVISION =
  (
    (
      GLOBAL_BALANCE.previousSurplus -
      GLOBAL_BALANCE.surplus
    ) /
    GLOBAL_BALANCE.previousSurplus
  ) * 100;

/* =========================================================
   BROKER GROUPS
========================================================= */

const BROKER_GROUP_ONE = [
  {
    name: "Capital.com",
    aliases: [
      "capital",
      "capital-com",
      "capitalcom",
      "capital.com",
    ],
  },
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],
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
    name: "Pepperstone",
    aliases: [
      "pepperstone",
    ],
  },
  {
    name: "OneRoyal",
    aliases: [
      "oneroyal",
      "one-royal",
      "royal",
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
      const broker = brokers.find(
        (broker) => {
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
              nameEn ===
                normalizeName(item.name) ||
              name ===
                normalizeName(item.name)
            )
          );
        }
      );

      if (!broker) {
        return null;
      }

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
   SINGLE SUPABASE REQUEST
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
        "[Oil Forecast 2027 EN] Broker query:",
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

    const usedSlugs = new Set(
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
      "[Oil Forecast 2027 EN] Request:",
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
      "What is the oil price forecast for 2027?",

    answer:
      "According to the December 2026 Short-Term Energy Outlook from the U.S. Energy Information Administration, Brent crude oil is forecast to average $85 per barrel in 2027, while West Texas Intermediate is expected to average $78.85. These projections depend on recovering global oil supplies, inventory rebuilding and changing demand conditions.",
  },
  {
    question:
      "Will oil prices go up or down in 2027?",

    answer:
      "The December 2026 EIA outlook and forecasts from Goldman Sachs and Morgan Stanley indicate a potential gradual decline in crude oil prices during 2027. However, renewed supply disruptions, stronger-than-expected demand or additional OPEC+ production cuts could cause prices to rise above these baseline projections.",
  },
  {
    question:
      "What is the Brent crude oil forecast for the end of 2027?",

    answer:
      "The EIA forecasts Brent crude oil to average $76.94 per barrel during the fourth quarter of 2027. Goldman Sachs also projects Brent near $78 by early December 2027. A quarterly average is not the same as a specific year-end closing price.",
  },
  {
    question:
      "What is the WTI crude oil price forecast for 2027?",

    answer:
      "The EIA projects West Texas Intermediate crude oil to average $78.85 per barrel in 2027, with quarterly averages declining from $85.32 in the first quarter to $70.94 in the fourth quarter.",
  },
  {
    question:
      "Could crude oil reach $100 per barrel in 2027?",

    answer:
      "Crude oil could exceed $100 per barrel if significant supply disruptions, geopolitical developments or unexpected inventory declines occur. However, a sustained annual average above $100 is not the baseline scenario in the EIA's December 2026 outlook.",
  },
  {
    question:
      "Why is Brent crude more expensive than WTI?",

    answer:
      "Brent and WTI are different crude oil benchmarks with different delivery locations, transportation requirements and exposure to regional supply conditions. Brent frequently trades at a premium to WTI, although this relationship can change. The EIA forecasts a difference of $6.15 between their 2027 annual average prices.",
  },
  {
    question:
      "How will OPEC+ affect oil prices in 2027?",

    answer:
      "OPEC+ production policy can influence the global supply-demand balance. Effective production cuts may support prices, while additional output could increase inventories and place downward pressure on crude oil. The impact depends on actual production, compliance, demand and existing market expectations.",
  },
  {
    question:
      "How could lower oil prices affect Asian economies in 2027?",

    answer:
      "Lower crude oil prices may reduce import costs for major energy-importing economies such as China, India and Thailand. The effects on Malaysia, Indonesia and Singapore are more complex because their economies also include oil production, refining, petrochemicals or energy trading activities. Exchange rates and domestic fuel policies remain important.",
  },
  {
    question:
      "How do US interest rates and the dollar affect crude oil prices?",

    answer:
      "A stronger US dollar can increase the local-currency cost of oil for international buyers. Higher interest rates may also affect economic activity and energy demand. Nevertheless, oil prices can move independently of the dollar when supply disruptions or geopolitical risks dominate the market.",
  },
  {
    question:
      "Where can I follow oil inventory data and oil price forecasts?",

    answer:
      "The EIA's weekly petroleum inventory releases, monthly Short-Term Energy Outlook, IEA Oil Market Report and OPEC publications are important sources. An economic calendar can also help track available inventory releases, interest rate decisions, inflation data and economic indicators affecting energy markets.",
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
    "Oil Price Forecast",
    "Crude Oil",
    "Brent Crude",
    "WTI Crude",
    "OPEC+",
    "Energy Markets",
    "Commodity Trading",
    "Global Oil Demand",
    "2027 Market Outlook",
  ],

  keywords: [
    "oil price forecast 2027",
    "crude oil price forecast 2027",
    "Brent crude oil forecast 2027",
    "WTI oil price forecast 2027",
    "oil price prediction 2027",
    "oil price outlook 2027",
    "Brent oil price prediction",
    "WTI crude oil outlook",
    "2027 oil market forecast",
    "will oil prices rise in 2027",
    "will oil prices fall in 2027",
    "oil price per barrel forecast",
    "EIA oil price forecast",
    "Goldman Sachs oil forecast 2027",
    "Morgan Stanley oil forecast",
    "OPEC oil production forecast",
    "global oil demand 2027",
    "global oil supply 2027",
    "Brent WTI spread",
    "US crude oil inventories",
    "crude oil trading",
    "energy market outlook 2027",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Crude Oil",
    },
    {
      "@type": "Thing",
      name: "Brent Crude Oil",
    },
    {
      "@type": "Thing",
      name: "West Texas Intermediate",
    },
    {
      "@type": "Organization",
      name: "U.S. Energy Information Administration",
      url: "https://www.eia.gov/",
    },
    {
      "@type": "Organization",
      name: "International Energy Agency",
      url: "https://www.iea.org/",
    },
    {
      "@type": "Organization",
      name: "OPEC",
      url: "https://www.opec.org/",
    },
    {
      "@type": "Thing",
      name: "Global Oil Supply and Demand",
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
    id: "oil-outlook",
    label: "Oil Price Forecast 2027: Key Takeaways",
  },
  {
    id: "oil-market-2026",
    label: "Oil Market Conditions Entering 2027",
  },
  {
    id: "institutional-forecasts",
    label: "Oil Forecasts from Major Banks",
  },
  {
    id: "quarterly-forecast",
    label: "Quarterly Brent and WTI Forecasts",
  },
  {
    id: "oil-brokers",
    label: "Crude Oil Trading Brokers",
  },
  {
    id: "supply-demand",
    label: "Global Oil Supply, Demand and Inventories",
  },
  {
    id: "brent-vs-wti",
    label: "Brent vs WTI Crude Oil",
  },
  {
    id: "opec-outlook",
    label: "OPEC+ Production Outlook",
  },
  {
    id: "oil-scenarios",
    label: "Bullish, Base and Bearish Scenarios",
  },
  {
    id: "oil-price-drivers",
    label: "Key Drivers of Oil Prices",
  },
  {
    id: "global-economies",
    label: "Impact on US and Asian Economies",
  },
  {
    id: "oil-market-monitor",
    label: "Tracking Oil Market Data and Brokers",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "conclusion",
    label: "Conclusion",
  },
  {
    id: "sources",
    label: "Sources and References",
  },
];

/* =========================================================
   SHARED LOCAL UI HELPERS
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

function ExternalSource({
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
      className="inline-flex items-center gap-1 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink
        size={12}
        className="shrink-0"
      />
    </a>
  );
}

function SourceCaption({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mt-3 flex items-start gap-2 text-[10px] !leading-5 text-slate-500 sm:text-[12px]">

      <Info
        size={15}
        className="mt-0.5 shrink-0 text-[#176ac8]"
      />

      <div className="min-w-0 flex-1">
        {children}
      </div>

    </div>
  );
}

function Value({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap font-black tabular-nums ${className}`}
    >
      {children}
    </span>
  );
}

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
   SECTION 1 — OIL OUTLOOK SUMMARY
========================================================= */

function OilOutlookSummary() {
  const cards = [
    {
      title: "Brent Crude",

      subtitle:
        "2027 forecast average",

      value: "$85.00",

      change:
        `${BRENT_ANNUAL_CHANGE.toFixed(2)}%`,

      previous: "$96.44",

      icon: Droplets,

      color: "#176ac8",
    },
    {
      title: "WTI Crude",

      subtitle:
        "2027 forecast average",

      value: "$78.85",

      change:
        `${WTI_ANNUAL_CHANGE.toFixed(2)}%`,

      previous: "$87.00",

      icon: Fuel,

      color: "#14876b",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[18px] border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Target
          size={29}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0">

          <div className="text-[17px] font-black !leading-7 !text-white sm:text-[21px]">
            2027 Crude Oil Price Forecast
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            U.S. Energy Information Administration
            — December 2026
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-4 sm:p-4">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-5"
            >

              <div className="flex items-center gap-2 sm:gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] sm:h-12 sm:w-12">

                  <Icon
                    size={23}
                    style={{
                      color: card.color,
                    }}
                  />

                </div>

                <div className="min-w-0">

                  <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[17px]">
                    {card.title}
                  </div>

                  <div className="mt-1 text-[9px] leading-4 text-slate-500 sm:text-[11px]">
                    {card.subtitle}
                  </div>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-5 text-center text-[29px] font-black !leading-none tabular-nums sm:text-[43px]"
                style={{
                  color: card.color,
                }}
              >
                {card.value}
              </div>

              <div className="mt-2 text-center text-[10px] text-slate-500 sm:text-[12px]">
                US dollars per barrel
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 rounded-lg bg-red-50 px-2 py-2.5 text-[#b94c4c]">

                <TrendingDown
                  size={17}
                  className="shrink-0"
                />

                <Value className="text-[13px] sm:text-[17px]">
                  {card.change}
                </Value>

                <span className="text-[9px] sm:text-[11px]">
                  vs. 2026
                </span>

              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-1 border-t border-[#dce6ef] pt-3 text-[10px] text-slate-500 sm:text-[12px]">

                <span>
                  2026 estimate
                </span>

                <Value className="text-[#102747]">
                  {card.previous}
                </Value>

              </div>

            </div>
          );
        })}

      </div>

      <div className="grid grid-cols-1 gap-2 border-t border-[#dce6ef] bg-white p-3 sm:grid-cols-3 sm:p-4">

        {[
          {
            label: "Baseline Direction",
            value: "Gradual decline",
            icon: TrendingDown,
          },
          {
            label: "Primary Driver",
            value: "Supply recovery",
            icon: Factory,
          },
          {
            label: "Key Upside Risk",
            value: "Supply disruptions",
            icon: AlertTriangle,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-lg bg-[#f5f8fc] px-3 py-3"
            >

              <Icon
                size={22}
                className="shrink-0 text-[#176ac8]"
              />

              <div className="min-w-0">

                <div className="text-[10px] text-slate-500">
                  {item.label}
                </div>

                <div className="mt-1 text-[12px] font-black text-[#102747] sm:text-[13px]">
                  {item.value}
                </div>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3 sm:px-4">

        <SourceCaption>
          Source:{" "}

          <ExternalSource href={RESEARCH.eia}>
            EIA Short-Term Energy Outlook
          </ExternalSource>

          {" "}— December 8, 2026, Table 2.
          Percentage changes are calculated
          using annual average prices.
        </SourceCaption>

      </div>

    </div>
  );
}

/* =========================================================
   SECTION 2 — ANNUAL OIL PRICE TABLE
========================================================= */

function AnnualPriceTable() {
  return (
    <div className="!my-6">

      <div className="overflow-hidden rounded-xl border border-[#dce6ef]">

        <div className="flex items-center gap-3 bg-[#102747] px-4 py-3.5">

          <BarChart3
            size={24}
            className="shrink-0 text-[#e8bd64]"
          />

          <div>

            <div className="text-[14px] font-black !text-white sm:text-[18px]">
              Annual Oil Prices: 2025–2027
            </div>

            <div className="mt-1 text-[10px] text-slate-300 sm:text-[11px]">
              US dollars per barrel
            </div>

          </div>

        </div>

        <div className="hidden sm:block">

          <table className="!m-0 w-full border-collapse text-center">

            <thead className="bg-[#edf4fc]">

              <tr className="text-[12px] text-[#102747]">

                <th className="px-3 py-3">
                  Year
                </th>

                <th className="px-3 py-3">
                  Brent
                </th>

                <th className="px-3 py-3">
                  WTI
                </th>

                <th className="px-3 py-3">
                  Data Type
                </th>

              </tr>

            </thead>

            <tbody>

              {ANNUAL_PRICES.map((item) => (
                <tr
                  key={item.year}
                  className={`border-t border-[#dce6ef] ${
                    item.year === "2027"
                      ? "bg-[#edf4fc]"
                      : "bg-white"
                  }`}
                >

                  <td className="px-3 py-4 text-[14px] font-black text-[#102747]">
                    {item.year}
                  </td>

                  <td className="px-3 py-4">

                    <Value className="text-[16px] text-[#176ac8]">
                      ${item.brent.toFixed(2)}
                    </Value>

                  </td>

                  <td className="px-3 py-4">

                    <Value className="text-[16px] text-[#14876b]">
                      ${item.wti.toFixed(2)}
                    </Value>

                  </td>

                  <td className="px-3 py-4 text-[12px] text-slate-600">
                    {item.type}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

        <div className="grid gap-2 bg-[#f5f8fc] p-3 sm:hidden">

          {ANNUAL_PRICES.map((item) => (
            <div
              key={item.year}
              className="rounded-lg border border-[#dce6ef] bg-white p-3"
            >

              <div className="flex items-center justify-between gap-2 border-b border-[#dce6ef] pb-2">

                <span className="font-black text-[#102747]">
                  {item.year}
                </span>

                <span className="text-right text-[10px] text-slate-500">
                  {item.type}
                </span>

              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-center">

                <div>

                  <div className="text-[11px] text-slate-500">
                    Brent Crude
                  </div>

                  <Value className="mt-1 text-[20px] text-[#176ac8]">
                    ${item.brent.toFixed(2)}
                  </Value>

                </div>

                <div>

                  <div className="text-[11px] text-slate-500">
                    WTI Crude
                  </div>

                  <Value className="mt-1 text-[20px] text-[#14876b]">
                    ${item.wti.toFixed(2)}
                  </Value>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

      <SourceCaption>
        Source:{" "}

        <ExternalSource href={RESEARCH.eia}>
          EIA December 2026 STEO
        </ExternalSource>

        . The 2025 figures are historical
        averages, 2026 includes estimated
        data, and all 2027 figures are
        forecasts.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   MARKET SNAPSHOT — DECEMBER 9, 2026
========================================================= */

function MarketSnapshot() {
  return (
    <div className="!my-6 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:p-5">

      <div className="mb-4 flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102747]">

          <Activity
            size={24}
            className="text-[#e8bd64]"
          />

        </div>

        <div>

          <div className="text-[15px] font-black text-[#102747] sm:text-[18px]">
            Oil Market Snapshot
          </div>

          <div className="mt-1 text-[11px] text-slate-500">
            Futures settlement — December 9, 2026
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3">

        {[
          {
            name: "Brent",
            title: "Brent Crude Futures",
            price: "$89.70",
            change: "-1.16%",
          },
          {
            name: "WTI",
            title: "US Crude Futures",
            price: "$82.01",
            change: "-0.34%",
          },
        ].map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
          >

            <div className="text-[11px] font-bold text-slate-400">
              {item.name}
            </div>

            <div className="mt-1 text-[12px] font-bold text-[#102747] sm:text-[14px]">
              {item.title}
            </div>

            <Value className="mt-3 text-[26px] text-[#102747] sm:text-[34px]">
              {item.price}
            </Value>

            <div className="mt-2 flex items-center justify-center gap-2 text-[#b94c4c]">

              <TrendingDown size={16} />

              <Value className="text-[13px]">
                {item.change}
              </Value>

            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">

        {[
          {
            label: "Crude Inventories",
            value: "+2.4",
          },
          {
            label: "Gasoline Inventories",
            value: "+4.4",
          },
          {
            label: "Distillate Inventories",
            value: "+5.9",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-2 rounded-lg border border-[#dce6ef] bg-white p-3 sm:flex-col sm:items-center"
          >

            <span className="text-[11px] font-bold text-slate-600">
              {item.label}
            </span>

            <div className="text-right sm:text-center">

              <Value className="text-[19px] text-[#176ac8]">
                {item.value}
              </Value>

              <div className="text-[9px] text-slate-500">
                Million barrels
              </div>

            </div>

          </div>
        ))}

      </div>

      <SourceCaption>
        Source:{" "}

        <ExternalSource href={RESEARCH.reuters}>
          Reuters, December 9, 2026
        </ExternalSource>

        . Inventory figures refer to the
        week ending December 4. Futures
        prices are historical settlements,
        not live quotes or spot prices.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   SECTION 3 — INSTITUTIONAL FORECASTS
========================================================= */

function InstitutionalForecasts() {
  return (
    <div className="!my-6 space-y-3">

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <div className="flex items-center gap-3 bg-[#edf4fc] px-4 py-4">

          <Landmark
            size={28}
            className="shrink-0 text-[#176ac8]"
          />

          <div>

            <div className="text-[15px] font-black text-[#102747] sm:text-[18px]">
              U.S. Energy Information Administration
            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
              EIA — December 2026
            </div>

          </div>

        </div>

        <div className="grid grid-cols-2 divide-x divide-[#dce6ef] px-3 py-5 text-center">

          <div>

            <div className="text-[11px] text-slate-500">
              2027 Brent Average
            </div>

            <Value className="mt-2 text-[28px] text-[#176ac8] sm:text-[36px]">
              $85.00
            </Value>

          </div>

          <div>

            <div className="text-[11px] text-slate-500">
              2027 WTI Average
            </div>

            <Value className="mt-2 text-[28px] text-[#14876b] sm:text-[36px]">
              $78.85
            </Value>

          </div>

        </div>

        <div className="border-t border-[#dce6ef] px-4 py-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
          The baseline scenario anticipates
          improving oil flows and a gradual
          rebuilding of global inventories
          during 2027.

          <div className="mt-2">

            <ExternalSource href={RESEARCH.eia}>
              Read the official EIA report
            </ExternalSource>

          </div>

        </div>

      </div>

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

          <Building2
            size={28}
            className="shrink-0 text-[#e8bd64]"
          />

          <div>

            <div className="text-[17px] font-black !text-white sm:text-[21px]">
              Goldman Sachs
            </div>

            <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
              November 2026 Forecast
            </div>

          </div>

        </div>

        <div className="grid grid-cols-2 divide-x divide-[#dce6ef] px-3 py-5 text-center">

          <div>

            <div className="text-[11px] text-slate-500">
              2027 Brent Average
            </div>

            <Value className="mt-2 text-[28px] text-[#176ac8] sm:text-[36px]">
              $88
            </Value>

          </div>

          <div>

            <div className="text-[11px] text-slate-500">
              2027 WTI Average
            </div>

            <Value className="mt-2 text-[28px] text-[#14876b] sm:text-[36px]">
              $78
            </Value>

          </div>

        </div>

        <div className="mx-3 mb-3 flex items-center justify-between gap-3 rounded-lg bg-[#f5f8fc] px-3 py-3">

          <span className="text-[11px] font-bold text-[#102747] sm:text-[13px]">
            Brent by early December 2027
          </span>

          <Value className="text-[23px] text-[#176ac8]">
            $78
          </Value>

        </div>

        <div className="border-t border-[#dce6ef] px-4 py-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

          Goldman Sachs anticipates easing
          crude oil prices as suppliers
          adapt to disruptions and the
          global market moves toward
          a surplus. Additional damage
          to energy infrastructure or
          prolonged supply losses could
          alter this outlook.

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">

            <ExternalSource href={RESEARCH.goldman}>
              Goldman Sachs Research
            </ExternalSource>

            <ExternalSource href={RESEARCH.goldmanWTI}>
              Brent and WTI forecast coverage
            </ExternalSource>

          </div>

        </div>

      </div>

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

          <ChartLine
            size={28}
            className="shrink-0 text-[#e8bd64]"
          />

          <div>

            <div className="text-[17px] font-black !text-white sm:text-[21px]">
              Morgan Stanley
            </div>

            <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
              December 8–9, 2026 Forecast Update
            </div>

          </div>

        </div>

        <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:grid-cols-4">

          {QUARTERLY_PRICES.map((item) => (
            <div
              key={item.quarter}
              className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
            >

              <div className="text-[10px] font-bold text-slate-500">
                {item.quarter} 2027
              </div>

              <Value className="mt-2 text-[26px] text-[#176ac8]">
                ${item.morgan}
              </Value>

              <div className="mt-1 text-[10px] text-slate-500">
                Brent Crude
              </div>

            </div>
          ))}

        </div>

        <div className="border-t border-[#dce6ef] px-4 py-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

          Morgan Stanley reduced its
          first-quarter dated Brent
          projection from $100 to $95,
          with prices expected to ease
          toward $75 during the fourth
          quarter of 2027.

          <div className="mt-2">

            <ExternalSource href={RESEARCH.morganQuarterly}>
              Read the Bloomberg forecast coverage
            </ExternalSource>

          </div>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   CHART 1 — QUARTERLY BRENT AND WTI FORECAST
========================================================= */

function QuarterlyForecastChart() {
  const width = 640;
  const height = 330;

  const plot = {
    left: 58,
    right: 610,
    top: 28,
    bottom: 278,
  };

  const minimum = 60;
  const maximum = 100;

  const x = (index: number) =>
    plot.left +
    (
      (plot.right - plot.left) /
      (QUARTERLY_PRICES.length - 1)
    ) * index;

  const y = (value: number) =>
    plot.bottom -
    (
      (value - minimum) /
      (maximum - minimum)
    ) *
    (plot.bottom - plot.top);

  const brentPoints =
    QUARTERLY_PRICES.map(
      (item, index) =>
        `${x(index)},${y(item.brent)}`
    ).join(" ");

  const wtiPoints =
    QUARTERLY_PRICES.map(
      (item, index) =>
        `${x(index)},${y(item.wti)}`
    ).join(" ");

  const ticks = [60, 70, 80, 90, 100];

  return (
    <div className="!my-6 rounded-[17px] border border-[#dce6ef] bg-white p-3 sm:p-5">

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">

          <ChartLine
            size={25}
            className="text-[#176ac8]"
          />

        </div>

        <div>

          <div className="text-[15px] font-black text-[#102747] sm:text-[19px]">
            Quarterly Oil Price Forecast 2027
          </div>

          <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
            Projected average prices in USD per barrel
          </div>

        </div>

      </div>

      <div className="my-4 flex flex-wrap items-center justify-center gap-4 text-[11px] font-bold sm:text-[13px]">

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-6 rounded-full bg-[#176ac8]" />

          <span>
            Brent Crude
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-6 rounded-full bg-[#14876b]" />

          <span>
            WTI Crude
          </span>

        </div>

      </div>

      <div
        dir="ltr"
        className="w-full overflow-hidden"
      >

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Quarterly Brent and WTI crude oil price projections for 2027"
          className="block h-auto w-full"
        >

          <defs>

            <linearGradient
              id="oilBrentGradient2027En"
              x1="0%"
              x2="0%"
              y1="0%"
              y2="100%"
            >

              <stop
                offset="0%"
                stopColor="#176ac8"
                stopOpacity="0.12"
              />

              <stop
                offset="100%"
                stopColor="#176ac8"
                stopOpacity="0"
              />

            </linearGradient>

          </defs>

          {ticks.map((tick) => (
            <g key={tick}>

              <line
                x1={plot.left}
                y1={y(tick)}
                x2={plot.right}
                y2={y(tick)}
                stroke="#dce6ef"
                strokeDasharray="5 5"
              />

              <text
                x={plot.left - 10}
                y={y(tick) + 5}
                textAnchor="end"
                fontSize="15"
                fill="#64748b"
              >
                ${tick}
              </text>

            </g>
          ))}

          {QUARTERLY_PRICES.map(
            (item, index) => (
              <g key={item.quarter}>

                <line
                  x1={x(index)}
                  y1={plot.top}
                  x2={x(index)}
                  y2={plot.bottom}
                  stroke="#edf2f7"
                />

                <text
                  x={x(index)}
                  y={plot.bottom + 30}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#102747"
                >
                  {item.quarter}
                </text>

              </g>
            )
          )}

          <polygon
            points={`
              ${plot.left},${plot.bottom}
              ${brentPoints}
              ${plot.right},${plot.bottom}
            `}
            fill="url(#oilBrentGradient2027En)"
          />

          <polyline
            points={brentPoints}
            fill="none"
            stroke="#176ac8"
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <polyline
            points={wtiPoints}
            fill="none"
            stroke="#14876b"
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {QUARTERLY_PRICES.map(
            (item, index) => {
              const anchor =
                index === 0
                  ? "start"
                  : index === 3
                    ? "end"
                    : "middle";

              return (
                <g key={item.quarter}>

                  <circle
                    cx={x(index)}
                    cy={y(item.brent)}
                    r="5.5"
                    fill="#176ac8"
                    stroke="white"
                    strokeWidth="2"
                  />

                  <text
                    x={x(index)}
                    y={y(item.brent) - 14}
                    textAnchor={anchor}
                    fontSize="15"
                    fontWeight="800"
                    fill="#176ac8"
                  >
                    ${item.brent.toFixed(2)}
                  </text>

                  <circle
                    cx={x(index)}
                    cy={y(item.wti)}
                    r="5.5"
                    fill="#14876b"
                    stroke="white"
                    strokeWidth="2"
                  />

                  <text
                    x={x(index)}
                    y={y(item.wti) + 23}
                    textAnchor={anchor}
                    fontSize="15"
                    fontWeight="800"
                    fill="#14876b"
                  >
                    ${item.wti.toFixed(2)}
                  </text>

                </g>
              );
            }
          )}

          <line
            x1={plot.left}
            y1={plot.bottom}
            x2={plot.right}
            y2={plot.bottom}
            stroke="#94a3b8"
          />

        </svg>

      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">

        <div className="rounded-lg bg-[#edf4fc] p-3 text-center">

          <div className="text-[10px] font-bold text-slate-600 sm:text-[12px]">
            Brent Change: Q1 to Q4
          </div>

          <Value className="mt-2 text-[23px] text-[#176ac8] sm:text-[28px]">
            {BRENT_QUARTERLY_CHANGE.toFixed(2)}%
          </Value>

        </div>

        <div className="rounded-lg bg-[#edf8f4] p-3 text-center">

          <div className="text-[10px] font-bold text-slate-600 sm:text-[12px]">
            WTI Change: Q1 to Q4
          </div>

          <Value className="mt-2 text-[23px] text-[#14876b] sm:text-[28px]">
            {WTI_QUARTERLY_CHANGE.toFixed(2)}%
          </Value>

        </div>

      </div>

      <SourceCaption>
        Source:{" "}

        <ExternalSource href={RESEARCH.eia}>
          EIA — December 2026
        </ExternalSource>

        . Values represent forecast
        quarterly averages, not closing
        prices. The vertical axis begins
        at $60 to illustrate differences
        between projected prices.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   QUARTERLY FORECAST TABLE
========================================================= */

function QuarterlyForecastTable() {
  return (
    <div className="!my-5">

      <div className="overflow-hidden rounded-xl border border-[#dce6ef]">

        <div className="hidden sm:block">

          <table className="!m-0 w-full border-collapse text-center">

            <thead className="bg-[#102747] text-white">

              <tr>

                <th className="px-3 py-4 text-[12px] !text-white">
                  Period
                </th>

                <th className="px-3 py-4 text-[12px] !text-white">
                  Brent — EIA
                </th>

                <th className="px-3 py-4 text-[12px] !text-white">
                  WTI — EIA
                </th>

                <th className="px-3 py-4 text-[12px] !text-white">
                  Brent — Morgan Stanley
                </th>

              </tr>

            </thead>

            <tbody>

              {QUARTERLY_PRICES.map(
                (item, index) => (
                  <tr
                    key={item.quarter}
                    className={`border-b border-[#dce6ef] ${
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-[#f5f8fc]"
                    }`}
                  >

                    <td className="px-3 py-4">

                      <div className="text-[13px] font-black text-[#102747]">
                        {item.label}
                      </div>

                      <div className="mt-1 text-[10px] text-slate-500">
                        {item.period}
                      </div>

                    </td>

                    <td className="px-3 py-4">

                      <Value className="text-[16px] text-[#176ac8]">
                        ${item.brent.toFixed(2)}
                      </Value>

                    </td>

                    <td className="px-3 py-4">

                      <Value className="text-[16px] text-[#14876b]">
                        ${item.wti.toFixed(2)}
                      </Value>

                    </td>

                    <td className="px-3 py-4">

                      <Value className="text-[16px] text-[#102747]">
                        ${item.morgan}
                      </Value>

                    </td>

                  </tr>
                )
              )}

              <tr className="bg-[#edf4fc]">

                <td className="px-3 py-4 text-[13px] font-black text-[#102747]">
                  Annual Average
                </td>

                <td className="px-3 py-4">

                  <Value className="text-[18px] text-[#176ac8]">
                    $85.00
                  </Value>

                </td>

                <td className="px-3 py-4">

                  <Value className="text-[18px] text-[#14876b]">
                    $78.85
                  </Value>

                </td>

                <td className="px-3 py-4 text-[12px] text-slate-500">
                  —
                </td>

              </tr>

            </tbody>

          </table>

        </div>

        <div className="space-y-3 bg-[#f5f8fc] p-3 sm:hidden">

          {QUARTERLY_PRICES.map((item) => (
            <div
              key={item.quarter}
              className="overflow-hidden rounded-lg border border-[#dce6ef] bg-white"
            >

              <div className="flex items-center justify-between gap-2 bg-[#edf4fc] px-3 py-2.5">

                <span className="text-[12px] font-black text-[#102747]">
                  {item.quarter} 2027
                </span>

                <span className="text-[10px] text-slate-500">
                  {item.period}
                </span>

              </div>

              <div className="grid grid-cols-2 gap-2 p-3 text-center">

                <div>

                  <div className="text-[10px] text-slate-500">
                    Brent — EIA
                  </div>

                  <Value className="mt-1 text-[23px] text-[#176ac8]">
                    ${item.brent.toFixed(2)}
                  </Value>

                </div>

                <div>

                  <div className="text-[10px] text-slate-500">
                    WTI — EIA
                  </div>

                  <Value className="mt-1 text-[23px] text-[#14876b]">
                    ${item.wti.toFixed(2)}
                  </Value>

                </div>

              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#dce6ef] px-3 py-2.5">

                <span className="text-[11px] font-bold text-slate-600">
                  Brent — Morgan Stanley
                </span>

                <Value className="text-[17px] text-[#102747]">
                  ${item.morgan}
                </Value>

              </div>

            </div>
          ))}

          <div className="rounded-lg border border-blue-200 bg-[#edf4fc] p-3">

            <div className="mb-2 text-center text-[12px] font-black text-[#102747]">
              2027 Forecast Annual Average
            </div>

            <div className="grid grid-cols-2 text-center">

              <div>

                <div className="text-[10px] text-slate-500">
                  Brent
                </div>

                <Value className="text-[22px] text-[#176ac8]">
                  $85.00
                </Value>

              </div>

              <div>

                <div className="text-[10px] text-slate-500">
                  WTI
                </div>

                <Value className="text-[22px] text-[#14876b]">
                  $78.85
                </Value>

              </div>

            </div>

          </div>

        </div>

      </div>

      <SourceCaption>
        Sources:{" "}

        <ExternalSource href={RESEARCH.eia}>
          EIA
        </ExternalSource>

        {" "}and{" "}

        <ExternalSource href={RESEARCH.morganQuarterly}>
          Morgan Stanley via Bloomberg
        </ExternalSource>

        . Benchmark definitions may differ.
        A revised annual Morgan Stanley
        average has not been included
        without separate documentation.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
  variant = "oil",
}: {
  brokers: PreparedBroker[];
  variant?: "oil" | "compare";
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

        <Droplets
          size={29}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[20px]">

            {variant === "oil"
              ? "Crude Oil and Energy Trading Brokers"
              : "Compare Crude Oil Trading Brokers"}

          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            Explore Brent and WTI trading
            instruments and account conditions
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

            <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/en/brokers/${broker.slug}`}
                aria-label={`Read ${broker.displayName} review`}
                className="!flex h-[70px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline lg:!h-[100px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`${broker.displayName} logo`}
                    loading="lazy"
                    className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !max-h-none !rounded-none object-contain max-sm:scale-[1.55] sm:!h-[75px] sm:!w-[190px] lg:!h-[90px] lg:!w-[220px]"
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

                  {formatRating(broker.rating) !==
                    "—" && (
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

            <Link
              href={`/en/brokers/${broker.slug}`}
              className="mt-3 hidden text-center text-[15px] font-black !text-[#102747] !no-underline transition hover:!text-[#176ac8] sm:block"
            >
              {broker.displayName}
            </Link>

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                "Explore oil and energy instruments",
                "Review CFD contract specifications",
                variant === "oil"
                  ? "Check regulatory information"
                  : "Compare spreads and trading costs",
              ].map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2 text-[11px] font-medium !leading-5 text-slate-600 sm:text-[12px]"
                >

                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-[#176ac8]"
                  />

                  {feature}

                </div>
              ))}

            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">

              <Link
                href={`/en/brokers/${broker.slug}`}
                className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
              >

                Read Review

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
                  className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline hover:bg-[#10735b] sm:text-[12px]"
                >

                  Open Account

                  <ExternalLink
                    size={14}
                    className="shrink-0"
                  />

                </a>
              ) : (
                <span className="flex min-h-[42px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500">
                  Link Unavailable
                </span>
              )}

            </div>

          </div>
        ))}

      </div>

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          Compare Brokers

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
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
          Brokers are displayed without
          preferential ranking. Broker Alarab
          may receive compensation through
          certain referral links. Product
          availability, trading conditions
          and regulatory protections vary
          by jurisdiction and legal entity.
          These broker listings are not
          directed at US residents. Retail
          CFDs are generally unavailable
          to US residents through domestic
          regulated retail markets.
          Leveraged CFD trading involves
          a high risk of financial loss.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   CHART 2 — GLOBAL SUPPLY AND DEMAND GROWTH
========================================================= */

function GlobalSupplyDemandChart() {
  const bars = [
    {
      label: "Global Supply Growth",
      value: GLOBAL_BALANCE.supplyGrowth,
      color: "#176ac8",
      description:
        "Projected annual increase in oil supply",
    },
    {
      label: "Global Demand Growth",
      value: GLOBAL_BALANCE.demandGrowth,
      color: "#14876b",
      description:
        "Projected annual increase in oil consumption",
    },
  ];

  const chartMaximum = 6;

  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <Globe2
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            Global Oil Supply and Demand Growth
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            2027 projections compared with 2026
          </div>

        </div>

      </div>

      <div className="space-y-6 p-4 sm:p-6">

        {bars.map((item) => (
          <div key={item.label}>

            <div className="flex items-center justify-between gap-3">

              <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                {item.label}
              </span>

              <Value className="text-[23px] text-[#102747] sm:text-[30px]">
                +{item.value.toFixed(1)}
              </Value>

            </div>

            <div className="mt-2 h-8 overflow-hidden rounded-lg bg-[#edf2f7] sm:h-11">

              <div
                className="flex h-full items-center justify-end rounded-lg px-2.5"
                style={{
                  width:
                    `${(item.value / chartMaximum) * 100}%`,
                  backgroundColor:
                    item.color,
                }}
              >

                <span className="text-[12px] font-black !text-white sm:text-[15px]">
                  +{item.value.toFixed(1)}
                </span>

              </div>

            </div>

            <div className="mt-2 text-[10px] text-slate-500 sm:text-[12px]">
              {item.description}
            </div>

          </div>
        ))}

        <div className="flex justify-between border-t border-[#dce6ef] pt-2 text-[10px] text-slate-500">

          {[0, 1, 2, 3, 4, 5, 6].map(
            (tick) => (
              <span key={tick}>
                {tick}
              </span>
            )
          )}

        </div>

        <div className="text-center text-[11px] text-slate-500">
          Million barrels per day
        </div>

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-3 text-center">

            <Factory
              size={24}
              className="mx-auto text-[#176ac8]"
            />

            <div className="mt-2 text-[11px] font-bold text-[#102747]">
              Total Global Supply
            </div>

            <Value className="mt-2 text-[29px] text-[#176ac8] sm:text-[38px]">
              {GLOBAL_BALANCE.supply.toFixed(1)}
            </Value>

            <div className="mt-1 text-[10px] text-slate-500">
              Million barrels/day
            </div>

          </div>

          <div className="rounded-xl border border-emerald-100 bg-[#edf8f4] p-3 text-center">

            <Fuel
              size={24}
              className="mx-auto text-[#14876b]"
            />

            <div className="mt-2 text-[11px] font-bold text-[#102747]">
              Total Global Demand
            </div>

            <Value className="mt-2 text-[29px] text-[#14876b] sm:text-[38px]">
              {GLOBAL_BALANCE.demand.toFixed(1)}
            </Value>

            <div className="mt-1 text-[10px] text-slate-500">
              Million barrels/day
            </div>

          </div>

        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4">

          <div className="flex items-center gap-3">

            <Scale
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <div>

              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                Projected Supply Surplus
              </div>

              <div className="mt-1 text-[10px] text-slate-500">
                Total supply minus total demand
              </div>

            </div>

          </div>

          <div className="text-right">

            <Value className="text-[27px] text-[#176ac8] sm:text-[35px]">
              +{GLOBAL_BALANCE.surplus.toFixed(1)}
            </Value>

            <div className="text-[10px] text-slate-500">
              Million barrels/day
            </div>

          </div>

        </div>

        <SourceCaption>
          Source:{" "}

          <ExternalSource href={RESEARCH.iea}>
            IEA Oil Market Report — December 11, 2026
          </ExternalSource>

          . Total demand is implied by
          the rounded supply and surplus
          figures. The projected surplus
          represents the difference between
          total supply and demand, not
          the difference between their
          annual growth rates.
        </SourceCaption>

      </div>

    </div>
  );
}

/* =========================================================
   IEA SURPLUS FORECAST REVISION
========================================================= */

function SurplusRevision() {
  return (
    <div className="!my-6 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:p-5">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

          <TrendingDown
            size={25}
            className="text-[#176ac8]"
          />

        </div>

        <div>

          <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
            The Oil Surplus Forecast Has Changed
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            International Energy Agency forecast revision
          </div>

        </div>

      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">

        <div className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center">

          <div className="text-[10px] font-bold text-slate-500">
            November 2026
          </div>

          <Value className="mt-2 text-[29px] text-[#102747] sm:text-[38px]">
            3.8
          </Value>

          <div className="text-[9px] text-slate-500">
            Million barrels/day
          </div>

        </div>

        <ArrowRight
          size={23}
          className="text-[#176ac8]"
        />

        <div className="rounded-lg border border-blue-200 bg-[#edf4fc] p-3 text-center">

          <div className="text-[10px] font-bold text-slate-500">
            December 2026
          </div>

          <Value className="mt-2 text-[29px] text-[#102747] sm:text-[38px]">
            2.5
          </Value>

          <div className="text-[9px] text-slate-500">
            Million barrels/day
          </div>

        </div>

      </div>

      <div className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-3 text-[#176ac8]">

        <TrendingDown size={21} />

        <Value className="text-[23px]">
          {SURPLUS_REVISION.toFixed(1)}%
        </Value>

        <span className="text-[11px] font-bold sm:text-[13px]">
          Reduction in projected surplus
        </span>

      </div>

      <SourceCaption>
        Source:{" "}

        <ExternalSource href={RESEARCH.reutersIEA}>
          Reuters — December 11, 2026
        </ExternalSource>

        , reporting IEA estimates.
        Percentage calculated from the
        two published surplus projections.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   SECTION 7 — BRENT VS WTI COMPARISON
========================================================= */

const OIL_COMPARISON = [
  {
    label: "Full Name",
    brent: "Brent Crude Oil",
    wti: "West Texas Intermediate",
  },
  {
    label: "Reference Market",
    brent: "International crude oil markets",
    wti: "US crude oil market",
  },
  {
    label: "Reference Origin",
    brent: "North Sea",
    wti: "United States",
  },
  {
    label: "Main Futures Exchange",
    brent: "ICE Futures Europe",
    wti: "NYMEX / CME Group",
  },
  {
    label: "Physical Characteristics",
    brent: "Light sweet crude oil",
    wti: "Light sweet crude oil",
  },
  {
    label: "Common Broker Symbols",
    brent: "UKOIL / XBRUSD",
    wti: "USOIL / XTIUSD",
  },
  {
    label: "Key Regional Drivers",
    brent: "Seaborne supply and international flows",
    wti: "US production, inventories and logistics",
  },
  {
    label: "2027 Forecast Average",
    brent: "$85.00",
    wti: "$78.85",
  },
];

function BrentWTIComparison() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="grid grid-cols-2">

        <div className="bg-[#176ac8] p-4 text-center">

          <Droplets
            size={29}
            className="mx-auto text-white"
          />

          <div className="mt-2 text-[16px] font-black !text-white sm:text-[20px]">
            Brent Crude
          </div>

          <div className="mt-1 text-[11px] text-blue-100">
            International Benchmark
          </div>

        </div>

        <div className="bg-[#14876b] p-4 text-center">

          <Fuel
            size={29}
            className="mx-auto text-white"
          />

          <div className="mt-2 text-[16px] font-black !text-white sm:text-[20px]">
            WTI Crude
          </div>

          <div className="mt-1 text-[11px] text-emerald-100">
            US Benchmark
          </div>

        </div>

      </div>

      {OIL_COMPARISON.map((item, index) => (
        <div
          key={item.label}
          className={`border-t border-[#dce6ef] ${
            index % 2 === 0
              ? "bg-white"
              : "bg-[#f5f8fc]"
          }`}
        >

          <div className="px-3 pb-1 pt-3 text-center text-[10px] font-black text-slate-500 sm:text-[12px]">
            {item.label}
          </div>

          <div className="grid grid-cols-2 divide-x divide-[#dce6ef] pb-3">

            <div className="min-w-0 break-words px-3 py-2 text-center text-[11px] font-bold leading-6 text-[#176ac8] sm:text-[14px]">
              {item.brent}
            </div>

            <div className="min-w-0 break-words px-3 py-2 text-center text-[11px] font-bold leading-6 text-[#14876b] sm:text-[14px]">
              {item.wti}
            </div>

          </div>

        </div>
      ))}

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3">

        <SourceCaption>
          Price forecasts are based on
          the December 2026 EIA outlook.
          Trading symbols and contract
          specifications vary by broker,
          platform and underlying reference
          instrument.
        </SourceCaption>

      </div>

    </div>
  );
}

/* =========================================================
   CHART 3 — BRENT WTI SPREAD
========================================================= */

function BrentWTISpreadChart() {
  const values =
    QUARTERLY_PRICES.map((item) => ({
      quarter: item.quarter,
      label: item.label,
      spread:
        Number(
          (item.brent - item.wti).toFixed(2)
        ),
    }));

  const width = 640;
  const height = 290;

  const plot = {
    left: 50,
    right: 610,
    top: 25,
    bottom: 235,
  };

  const maximum = 8;

  const step =
    (plot.right - plot.left) /
    values.length;

  const barWidth = 72;

  const y = (value: number) =>
    plot.bottom -
    (value / maximum) *
    (plot.bottom - plot.top);

  const annualSpread =
    (85 - 78.85).toFixed(2);

  return (
    <div className="!my-6 rounded-[17px] border border-[#dce6ef] bg-white p-3 sm:p-5">

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">

          <ArrowLeftRight
            size={24}
            className="text-[#176ac8]"
          />

        </div>

        <div>

          <div className="text-[15px] font-black text-[#102747] sm:text-[19px]">
            Brent–WTI Price Spread Forecast
          </div>

          <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
            2027 quarterly price differences
          </div>

        </div>

      </div>

      <div
        dir="ltr"
        className="mt-4 w-full"
      >

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Forecast price difference between Brent crude and WTI crude during 2027"
          className="block h-auto w-full"
        >

          {[0, 2, 4, 6, 8].map(
            (tick) => (
              <g key={tick}>

                <line
                  x1={plot.left}
                  y1={y(tick)}
                  x2={plot.right}
                  y2={y(tick)}
                  stroke="#dce6ef"
                  strokeDasharray="5 5"
                />

                <text
                  x={plot.left - 10}
                  y={y(tick) + 5}
                  textAnchor="end"
                  fontSize="15"
                  fill="#64748b"
                >
                  ${tick}
                </text>

              </g>
            )
          )}

          {values.map((item, index) => {
            const center =
              plot.left +
              step * index +
              step / 2;

            return (
              <g key={item.quarter}>

                <rect
                  x={center - barWidth / 2}
                  y={y(item.spread)}
                  width={barWidth}
                  height={
                    plot.bottom -
                    y(item.spread)
                  }
                  rx="7"
                  fill={
                    index === 0
                      ? "#102747"
                      : "#176ac8"
                  }
                />

                <text
                  x={center}
                  y={y(item.spread) - 12}
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="800"
                  fill="#102747"
                >
                  ${item.spread.toFixed(2)}
                </text>

                <text
                  x={center}
                  y={plot.bottom + 27}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#102747"
                >
                  {item.quarter}
                </text>

              </g>
            );
          })}

        </svg>

      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl bg-[#edf4fc] p-4">

        <div>

          <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
            Annual Average Price Difference
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            Brent minus WTI
          </div>

        </div>

        <div className="text-right">

          <Value className="text-[29px] text-[#176ac8] sm:text-[36px]">
            ${annualSpread}
          </Value>

          <div className="text-[10px] text-slate-500">
            Per barrel
          </div>

        </div>

      </div>

      <SourceCaption>
        Broker Alarab calculations based on{" "}

        <ExternalSource href={RESEARCH.eia}>
          EIA December 2026 forecasts
        </ExternalSource>

        . This represents a difference
        between two crude oil benchmarks,
        not the bid-ask spread charged
        by a trading broker.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   SECTION 8 — OPEC+ OUTLOOK
========================================================= */

function OpecOutlookCards() {
  const items = [
    {
      icon: CalendarDays,

      title:
        "November 29, 2026",

      subtitle:
        "42nd Ministerial Meeting",

      description:
        "Participating countries reaffirmed continued cooperation and monitoring of global oil market developments.",
    },
    {
      icon: Factory,

      title:
        "Sustainable Production Capacity",

      subtitle:
        "2027 Production Reference Levels",

      description:
        "Sustainable production capacity assessments provide a reference for future production baselines, subject to further consultations.",
    },
    {
      icon: Activity,

      title:
        "Every Two Months",

      subtitle:
        "Joint Ministerial Monitoring Committee",

      description:
        "The committee monitors production and market conditions, with additional meetings possible when required.",
    },
    {
      icon: CalendarDays,

      title:
        "June 6, 2027",

      subtitle:
        "43rd Ministerial Meeting",

      description:
        "The announced date for the next ministerial meeting, with policy decisions potentially made earlier if market conditions require.",
    },
  ];

  return (
    <div className="!my-6">

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#102747]">

                  <Icon
                    size={23}
                    className="text-[#e8bd64]"
                  />

                </div>

                <div className="min-w-0">

                  <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                    {item.subtitle}
                  </div>

                </div>

              </div>

              <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>
          );
        })}

      </div>

      <SourceCaption>
        Source:{" "}

        <ExternalSource href={RESEARCH.opec}>
          Official OPEC+ statement — November 29, 2026
        </ExternalSource>

        .
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   OPEC DECISION IMPACT
========================================================= */

function OpecDecisionImpact() {
  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="bg-[#102747] px-4 py-3 text-[14px] font-black !text-white sm:text-[17px]">
        How OPEC+ Decisions Can Influence Oil Prices
      </div>

      {[
        {
          action: "Effective production cuts",
          impact: "Reduced market supply",
          result: "Potential price support",
          color: "#14876b",
          icon: TrendingUp,
        },
        {
          action: "Effective production increases",
          impact: "Higher market supply",
          result: "Potential downside pressure",
          color: "#b94c4c",
          icon: TrendingDown,
        },
        {
          action: "Unchanged production levels",
          impact: "Existing balance maintained",
          result: "Depends on market expectations",
          color: "#176ac8",
          icon: Activity,
        },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.action}
            className="grid grid-cols-1 gap-2 border-t border-[#dce6ef] bg-white p-4 sm:grid-cols-3 sm:items-center"
          >

            <div className="text-[13px] font-black text-[#102747]">
              {item.action}
            </div>

            <div className="text-[12px] text-slate-600">
              {item.impact}
            </div>

            <div
              className="flex items-center gap-2 text-[12px] font-bold"
              style={{
                color: item.color,
              }}
            >

              <Icon
                size={19}
                className="shrink-0"
              />

              {item.result}

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   SECTION 9 — EDITORIAL SCENARIOS
========================================================= */

const OIL_SCENARIOS = [
  {
    id: "bullish",

    title: "Bullish Scenario",

    subtitle: "Persistent supply risks",

    range: "$95–$115+",

    color: "#14876b",

    background: "#edf8f4",

    border: "#c9e6da",

    icon: TrendingUp,

    conditions: [
      "Renewed disruptions to oil production or shipping.",
      "Larger-than-expected inventory declines.",
      "Additional effective OPEC+ production cuts.",
      "Stronger global energy demand.",
    ],

    description:
      "A renewed supply-risk premium could push Brent crude substantially above baseline institutional forecasts.",
  },
  {
    id: "base",

    title: "Base Scenario",

    subtitle: "Gradual supply recovery",

    range: "$75–$95",

    color: "#176ac8",

    background: "#edf4fc",

    border: "#cbdff3",

    icon: Target,

    conditions: [
      "Gradual recovery in international oil flows.",
      "Higher production without a collapse in demand.",
      "Rebuilding depleted petroleum inventories.",
      "A moderate geopolitical risk premium.",
    ],

    description:
      "This scenario broadly reflects the gradual price normalization projected by major institutions for 2027.",
  },
  {
    id: "bearish",

    title: "Bearish Scenario",

    subtitle: "Oversupply and weak demand",

    range: "$60–$75",

    color: "#b94c4c",

    background: "#fdf2f2",

    border: "#eed1d1",

    icon: TrendingDown,

    conditions: [
      "Faster-than-expected supply recovery.",
      "Substantial increases in global inventories.",
      "Weak economic growth and oil consumption.",
      "Limited producer response to oversupply.",
    ],

    description:
      "Crude oil could face deeper downside pressure if improving production coincides with weaker demand and a declining risk premium.",
  },
];

function OilScenarioCards() {
  return (
    <div className="!my-6">

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">

        {OIL_SCENARIOS.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-white"
              style={{
                borderColor: item.border,
              }}
            >

              <div
                className="p-4"
                style={{
                  backgroundColor:
                    item.background,
                }}
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                    <Icon
                      size={24}
                      style={{
                        color: item.color,
                      }}
                    />

                  </div>

                  <div className="min-w-0">

                    <div
                      className="text-[14px] font-black sm:text-[16px]"
                      style={{
                        color: item.color,
                      }}
                    >
                      {item.title}
                    </div>

                    <div className="mt-1 text-[10px] text-slate-500">
                      {item.subtitle}
                    </div>

                  </div>

                </div>

                <div className="mt-5 text-center text-[31px] font-black tabular-nums sm:text-[36px]"
                  style={{
                    color: item.color,
                  }}
                >
                  {item.range}
                </div>

                <div className="mt-1 text-center text-[10px] text-slate-500">
                  Illustrative Brent price range
                </div>

              </div>

              <div className="flex-1 p-4">

                <div className="text-[12px] font-black text-[#102747]">
                  Potential Conditions
                </div>

                <div className="mt-3 space-y-3">

                  {item.conditions.map(
                    (condition) => (
                      <div
                        key={condition}
                        className="flex items-start gap-2"
                      >

                        <CheckCircle2
                          size={16}
                          className="mt-1 shrink-0"
                          style={{
                            color: item.color,
                          }}
                        />

                        <span className="text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                          {condition}
                        </span>

                      </div>
                    )
                  )}

                </div>

              </div>

              <div
                className="border-t p-4 text-[11px] leading-6 text-slate-600 sm:text-[12px]"
                style={{
                  borderColor:
                    item.border,

                  backgroundColor:
                    item.background,
                }}
              >
                {item.description}
              </div>

            </div>
          );
        })}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">

        <AlertTriangle
          size={19}
          className="mt-1 shrink-0 text-amber-700"
        />

        <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px]">

          <strong>
            Scenario methodology:
          </strong>

          {" "}These price ranges are
          illustrative editorial assumptions
          used to explain different possible
          market conditions. They are not
          institutional forecasts, statistical
          confidence intervals, investment
          targets or guaranteed trading ranges.
          Actual prices may move outside
          these ranges.

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   SECTION 10 — OIL PRICE DRIVERS
========================================================= */

const OIL_DRIVERS = [
  {
    icon: Factory,

    title: "Global Oil Production",

    subtitle:
      "OPEC+ and non-OPEC supply",

    description:
      "Higher effective production can increase inventories and pressure prices, while production losses may support prices when demand remains resilient.",

    priority: "Primary Driver",
  },
  {
    icon: Ship,

    title: "Geopolitical and Shipping Risks",

    subtitle:
      "International energy trade",

    description:
      "Disruptions to shipping routes or energy infrastructure can increase freight, insurance and supply-risk premiums before physical shortages become visible.",

    priority: "Primary Driver",
  },
  {
    icon: Database,

    title: "Petroleum Inventories",

    subtitle:
      "Commercial and strategic stocks",

    description:
      "Changes in oil inventories provide information about market balances, although imports, exports, refinery operations and domestic production also influence weekly figures.",

    priority: "Primary Driver",
  },
  {
    icon: Globe2,

    title: "Global Economic Growth",

    subtitle:
      "United States, China and India",

    description:
      "Industrial activity, transportation, aviation and international trade affect petroleum consumption. Slower economic growth may weaken oil demand.",

    priority: "Demand Driver",
  },
  {
    icon: DollarSign,

    title: "US Dollar Strength",

    subtitle:
      "International purchasing power",

    description:
      "A stronger dollar can increase oil import costs in other currencies. Its impact may be outweighed by changes in physical supply and geopolitical conditions.",

    priority: "Financial Driver",
  },
  {
    icon: Landmark,

    title: "Global Interest Rates",

    subtitle:
      "Monetary policy and economic activity",

    description:
      "Higher financing costs can affect business investment and consumer spending, while monetary easing may support economic activity and energy consumption.",

    priority: "Indirect Driver",
  },
  {
    icon: Fuel,

    title: "Refined Petroleum Demand",

    subtitle:
      "Gasoline, diesel and jet fuel",

    description:
      "Refinery demand and seasonal fuel consumption affect crude oil purchases. Refined product shortages can coexist with a relatively well-supplied crude market.",

    priority: "Demand Driver",
  },
  {
    icon: Activity,

    title: "Energy Transition",

    subtitle:
      "Efficiency and electric vehicles",

    description:
      "Improving energy efficiency, electric vehicle adoption and changing industrial consumption influence longer-term oil demand growth.",

    priority: "Structural Driver",
  },
];

function OilDriverCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {OIL_DRIVERS.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#dce6ef] bg-white">

                <Icon
                  size={24}
                  className="text-[#176ac8]"
                />

              </div>

              <div className="min-w-0">

                <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[10px] leading-5 text-slate-500">
                  {item.subtitle}
                </div>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

            <div className="mt-3 border-t border-[#dce6ef] pt-3">

              <span className="inline-flex rounded-md bg-[#edf4fc] px-2.5 py-1 text-[10px] font-bold text-[#176ac8]">
                {item.priority}
              </span>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   SECTION 11 — GLOBAL AND ASIAN ECONOMIES
========================================================= */

const GLOBAL_ECONOMIES = [
  {
    code: "us",

    country: "United States",

    role:
      "Major oil producer and consumer",

    impact:
      "Lower crude oil prices can reduce fuel and transportation costs for consumers and businesses, while potentially weakening upstream energy revenues and incentives for new drilling investment.",

    focus:
      "US shale production, petroleum inventories, gasoline prices and energy sector earnings",
  },
  {
    code: "cn",

    country: "China",

    role:
      "Major crude oil importer and refining market",

    impact:
      "Lower oil prices may reduce import expenditure and support refining activity, although the overall effect depends on industrial growth, refinery utilization and domestic fuel demand.",

    focus:
      "Crude imports, refinery throughput, industrial production and strategic inventories",
  },
  {
    code: "in",

    country: "India",

    role:
      "Major oil-importing economy",

    impact:
      "Lower crude oil prices may ease import costs, improve external balances and reduce some inflationary pressures. Exchange-rate movements and domestic fuel taxation influence the final impact.",

    focus:
      "Oil import costs, USD/INR, consumer inflation and fuel demand",
  },
  {
    code: "my",

    country: "Malaysia",

    role:
      "Oil and gas producer with a diversified economy",

    impact:
      "Lower oil prices can reduce petroleum-related revenues while benefiting some energy-consuming industries. Natural gas exports, refining conditions and the ringgit remain important variables.",

    focus:
      "Energy exports, petroleum-related revenues, refining margins and USD/MYR",
  },
  {
    code: "id",

    country: "Indonesia",

    role:
      "Oil producer and net oil importer",

    impact:
      "Lower international oil prices may reduce fuel import costs and fiscal pressure associated with domestic fuel subsidies. Upstream oil revenues and exchange-rate movements can offset some benefits.",

    focus:
      "Fuel subsidies, domestic production, inflation and USD/IDR",
  },
  {
    code: "th",

    country: "Thailand",

    role:
      "Energy-importing and manufacturing economy",

    impact:
      "Lower oil prices may benefit transportation, manufacturing and tourism-related businesses by reducing some operating costs. Exchange rates and domestic energy pricing affect the extent of these benefits.",

    focus:
      "Energy imports, tourism costs, manufacturing and USD/THB",
  },
  {
    code: "sg",

    country: "Singapore",

    role:
      "International refining and energy trading hub",

    impact:
      "The impact of crude prices depends heavily on refining margins, shipping activity, petrochemical demand and trading conditions rather than the direction of crude oil prices alone.",

    focus:
      "Refining margins, marine fuel demand, energy trading and regional supply flows",
  },
];

function GlobalEconomiesTable() {
  return (
    <div className="!my-6">

      <div className="hidden overflow-hidden rounded-xl border border-[#dce6ef] sm:block">

        <table className="!m-0 w-full border-collapse text-left">

          <thead className="bg-[#102747]">

            <tr>

              <th className="w-[22%] px-3 py-4 text-[12px] !text-white">
                Country
              </th>

              <th className="w-[26%] px-3 py-4 text-[12px] !text-white">
                Energy Market Role
              </th>

              <th className="px-3 py-4 text-[12px] !text-white">
                Potential Economic Impact
              </th>

            </tr>

          </thead>

          <tbody>

            {GLOBAL_ECONOMIES.map(
              (item, index) => (
                <tr
                  key={item.code}
                  className={`border-t border-[#dce6ef] ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f5f8fc]"
                  }`}
                >

                  <td className="px-3 py-4 align-top">

                    <div className="flex items-center gap-2">

                      <CountryFlag
                        code={item.code}
                        name={item.country}
                      />

                      <span className="text-[12px] font-black text-[#102747]">
                        {item.country}
                      </span>

                    </div>

                  </td>

                  <td className="px-3 py-4 align-top text-[12px] font-bold leading-6 text-[#176ac8]">
                    {item.role}
                  </td>

                  <td className="px-3 py-4 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                    {item.impact}
                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

      <div className="space-y-3 sm:hidden">

        {GLOBAL_ECONOMIES.map((item) => (
          <div
            key={item.code}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center gap-3 bg-[#edf4fc] px-3 py-3">

              <CountryFlag
                code={item.code}
                name={item.country}
              />

              <div>

                <div className="text-[14px] font-black text-[#102747]">
                  {item.country}
                </div>

                <div className="mt-1 text-[10px] text-[#176ac8]">
                  {item.role}
                </div>

              </div>

            </div>

            <div className="p-3 text-[12px] leading-7 text-slate-600">
              {item.impact}
            </div>

            <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3">

              <div className="text-[10px] font-black text-[#102747]">
                Key Indicators to Monitor
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500">
                {item.focus}
              </div>

            </div>

          </div>
        ))}

      </div>

      <SourceCaption>
        Editorial analysis of potential
        economic transmission channels.
        This table does not represent
        country-specific GDP, inflation,
        government revenue or exchange-rate
        forecasts.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   SECTION 12 — ECONOMIC INDICATORS
========================================================= */

const OIL_EVENTS = [
  {
    name: "US Crude Oil Inventories",

    english:
      "EIA Weekly Petroleum Status Report",

    frequency: "Weekly",

    impact:
      "Measures changes in US commercial petroleum inventories.",
  },
  {
    name: "Short-Term Energy Outlook",

    english:
      "EIA STEO",

    frequency: "Monthly",

    impact:
      "Updates oil price, production and consumption forecasts.",
  },
  {
    name: "Oil Market Report",

    english:
      "IEA Oil Market Report",

    frequency: "Monthly",

    impact:
      "Assesses international supply, demand and inventory conditions.",
  },
  {
    name: "Monthly Oil Market Report",

    english:
      "OPEC MOMR",

    frequency: "Monthly",

    impact:
      "Provides OPEC's oil demand, production and market outlook.",
  },
  {
    name: "OPEC+ Meetings",

    english:
      "Ministerial and Monitoring Meetings",

    frequency: "Official schedule",

    impact:
      "Provides updates on global production policy.",
  },
  {
    name: "US Interest Rate Decisions",

    english:
      "Federal Reserve / FOMC",

    frequency: "FOMC schedule",

    impact:
      "Influences the dollar, financial conditions and demand expectations.",
  },
  {
    name: "Gross Domestic Product",

    english:
      "GDP Releases",

    frequency: "Country-specific",

    impact:
      "Provides information on economic growth and activity.",
  },
  {
    name: "Purchasing Managers' Index",

    english:
      "Manufacturing and Services PMI",

    frequency: "Monthly",

    impact:
      "Measures changes in industrial and business activity.",
  },
];

function OilEventTable() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <CalendarDays
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[18px]">
            Key Economic Events for Oil Markets
          </div>

          <div className="mt-1 text-[10px] text-slate-300">
            Reports and indicators to monitor in 2027
          </div>

        </div>

      </div>

      {OIL_EVENTS.map((event, index) => (
        <div
          key={event.english}
          className={`grid grid-cols-1 gap-2 border-t border-[#dce6ef] px-4 py-3.5 sm:grid-cols-[1.3fr_0.65fr_1fr] sm:items-center ${
            index % 2 === 0
              ? "bg-white"
              : "bg-[#f5f8fc]"
          }`}
        >

          <div className="min-w-0">

            <div className="text-[12px] font-black text-[#102747] sm:text-[13px]">
              {event.name}
            </div>

            <div className="mt-1 break-words text-[10px] leading-5 text-slate-500">
              {event.english}
            </div>

          </div>

          <div>

            <span className="inline-flex rounded-md bg-[#edf4fc] px-2 py-1 text-[10px] font-bold text-[#176ac8]">
              {event.frequency}
            </span>

          </div>

          <div className="text-[11px] leading-6 text-slate-600 sm:text-[12px]">
            {event.impact}
          </div>

        </div>
      ))}

    </div>
  );
}

/* =========================================================
   ECONOMIC TOOLS SHOWCASE
========================================================= */

function EconomicToolsShowcase() {
  const tools = [
    {
      title: "Economic Calendar",

      subtitle:
        "Economic releases and market events",

      description:
        "Track available economic releases, compare actual results with forecasts and previous readings, and explore market reactions to selected major events.",

      href: LINKS.economicCalendar,

      button: "View Economic Calendar",

      icon: CalendarDays,
    },
    {
      title: "Global Interest Rates",

      subtitle:
        "Central bank monetary policy",

      description:
        "Monitor central bank interest rates and historical decisions to understand the relationship between monetary policy, currencies and energy demand.",

      href: LINKS.interestRates,

      button: "Explore Interest Rates",

      icon: Landmark,
    },
    {
      title: "Market Trading Hours",

      subtitle:
        "International market sessions",

      description:
        "Explore major trading sessions in your local time zone and check instrument-specific trading hours with your broker.",

      href: LINKS.marketHours,

      button: "View Market Hours",

      icon: Activity,
    },
    {
      title: "Broker License Verification",

      subtitle:
        "Financial regulatory information",

      description:
        "Explore financial regulators and learn how to verify trading broker licenses and the legal entities providing investment services.",

      href: LINKS.licenses,

      button: "Explore Broker Licenses",

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {tools.map((tool) => {
        const Icon = tool.icon;

        return (
          <div
            key={tool.href}
            className="flex flex-col rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102747]">

                <Icon
                  size={24}
                  className="text-[#e8bd64]"
                />

              </div>

              <div className="min-w-0">

                <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                  {tool.title}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                  {tool.subtitle}
                </div>

              </div>

            </div>

            <div className="my-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {tool.description}
            </div>

            <Link
              href={tool.href}
              className="!flex min-h-[43px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50"
            >

              {tool.button}

              <ArrowRight
                size={15}
                className="shrink-0"
              />

            </Link>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title:
        "How OPEC Decisions Affect Oil Prices",

      description:
        "Understand how production decisions, OPEC+ policy and global supply conditions influence crude oil markets.",

      href: LINKS.opec,

      icon: Droplets,
    },
    {
      title:
        "US Dollar Forecast 2027",

      description:
        "Explore the US dollar outlook, Federal Reserve policy and the implications for international currency and commodity markets.",

      href: LINKS.dollarForecast,

      icon: DollarSign,
    },
  ];

  return (
    <div className="!my-5 space-y-3">

      {articles.map((article) => {
        const Icon = article.icon;

        return (
          <Link
            key={article.href}
            href={article.href}
            className="group !flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 !no-underline transition hover:border-blue-300 hover:bg-[#edf4fc] sm:p-4"
          >

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">

              <Icon
                size={25}
                className="text-[#176ac8]"
              />

            </div>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !leading-6 !text-[#102747] group-hover:!text-[#176ac8] sm:text-[15px]">
                {article.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                {article.description}
              </div>

            </div>

            <ArrowRight
              size={19}
              className="shrink-0 text-[#176ac8]"
            />

          </Link>
        );
      })}

    </div>
  );
}

/* =========================================================
   CONCLUSION SUMMARY
========================================================= */

function ConclusionSummary() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <CheckCircle2
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="text-[15px] font-black !text-white sm:text-[19px]">
          Key Oil Market Figures for 2027
        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:grid-cols-4">

        {[
          {
            label: "Brent Average",
            value: "$85",
            source: "EIA",
          },
          {
            label: "WTI Average",
            value: "$78.85",
            source: "EIA",
          },
          {
            label: "Q4 Brent",
            value: "$76.94",
            source: "EIA",
          },
          {
            label: "Oil Supply Surplus",
            value: "2.5M",
            source: "IEA — barrels/day",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
          >

            <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[11px]">
              {item.label}
            </div>

            <Value className="mt-2 text-[25px] text-[#176ac8] sm:text-[28px]">
              {item.value}
            </Value>

            <div className="mt-2 text-[9px] text-slate-500">
              {item.source}
            </div>

          </div>
        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-white p-4 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
        These figures are based on
        December 2026 projections and
        remain subject to revisions
        as oil supply, demand and
        inventory conditions change.
      </div>

    </div>
  );
}

/* =========================================================
   SOURCES AND REFERENCES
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
        __html:
          JSON.stringify(schema).replace(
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

export default async function OilPriceForecast2027Page() {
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
              What is the oil price forecast
              for 2027?
            </Strong>{" "}
            The U.S. Energy Information
            Administration projects Brent
            crude oil to average $85 per
            barrel in 2027, while West
            Texas Intermediate is forecast
            to average $78.85. Both
            benchmarks are expected to
            experience gradually lower
            quarterly average prices
            as the year progresses.
          </Paragraph>

          <Paragraph>
            Global oil markets are entering
            2027 following significant
            supply disruptions and elevated
            energy prices during 2026.
            Major forecasting institutions
            anticipate improving production
            and recovering international
            supply flows, although geopolitical
            uncertainty remains a substantial
            risk to the outlook.
          </Paragraph>

          <Paragraph>
            This comprehensive oil market
            outlook examines quarterly
            Brent and WTI forecasts,
            projections from Goldman Sachs
            and Morgan Stanley, global
            oil supply and demand, OPEC+
            production policy and the
            potential consequences for the
            United States and major Asian
            economies.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
          OIL PRICE OUTLOOK SUMMARY
      ===================================================== */}

      <ArticleSection
        id="oil-outlook"
        eyebrow="2027 Energy Market Outlook"
        title="Oil Price Forecast 2027: Key Takeaways"
      >

        <OilOutlookSummary />

        <Paragraph>
          The December 2026 EIA outlook
          implies an approximately 11.86%
          reduction in Brent's annual
          average price during 2027,
          compared with a projected
          9.37% decline in WTI crude.
          The forecast reflects a market
          in which additional supply
          gradually reduces the pressure
          created by earlier production
          and transportation disruptions.
        </Paragraph>

        <Paragraph>
          Goldman Sachs and Morgan Stanley
          also anticipate a broad easing
          in crude oil prices during 2027.
          However, their individual
          projections differ because
          of assumptions concerning the
          timing of supply recovery,
          inventory accumulation and
          geopolitical developments.
        </Paragraph>

        <Paragraph>
          For energy-market participants,
          the central question is not
          simply whether crude oil will
          be cheaper in 2027, but how
          quickly physical supply conditions
          improve relative to market
          expectations.
        </Paragraph>

        <Note title="Forecasts Are Not Live Market Prices">

          This analysis reflects research
          available through December 11,
          2026. Annual and quarterly
          price projections represent
          forecast averages for specified
          periods. They are not guaranteed
          future prices, live quotations
          or investment recommendations.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
          OIL MARKET POSITION
      ===================================================== */}

      <ArticleSection
        id="oil-market-2026"
        eyebrow="Global Crude Oil Market Conditions"
        title="Where Do Oil Prices Stand Entering 2027?"
      >

        <Paragraph>
          Crude oil markets experienced
          substantial volatility throughout
          2026 as production disruptions,
          international shipping risks and
          geopolitical developments affected
          the availability of energy supplies.
          The resulting annual price averages
          were significantly higher than
          those recorded in 2025.
        </Paragraph>

        <AnnualPriceTable />

        <Paragraph>
          Comparing annual averages provides
          a broader perspective than
          comparing individual trading
          sessions. Oil prices may decline
          on an annual-average basis
          while still experiencing strong
          rallies during periods of
          renewed uncertainty or temporary
          supply shortages.
        </Paragraph>

        <SubHeading>
          Recent US Oil Prices and Inventory Developments
        </SubHeading>

        <MarketSnapshot />

        <Paragraph>
          US petroleum inventory data
          released on December 9 showed
          an increase in crude stocks
          alongside rising gasoline and
          distillate inventories. These
          developments contributed to
          downward pressure on crude
          futures, according to Reuters
          market coverage.
        </Paragraph>

        <Paragraph>
          Weekly inventory figures are
          particularly relevant to WTI
          because they provide information
          about domestic production,
          imports, exports, refinery
          operations and the availability
          of crude oil within the US
          market.
        </Paragraph>

        <Paragraph>
          Nevertheless, a single weekly
          inventory build does not
          establish a long-term trend.
          Traders and analysts also
          examine seasonal demand,
          refinery utilization and
          changes in international
          petroleum flows.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          INSTITUTIONAL FORECASTS
      ===================================================== */}

      <ArticleSection
        id="institutional-forecasts"
        eyebrow="Global Bank and Energy Agency Forecasts"
        title="2027 Oil Price Predictions from Major Institutions"
      >

        <Paragraph>
          Institutional forecasts are
          an important starting point
          for assessing future crude
          oil prices. Energy agencies
          and investment banks use
          different models to estimate
          production, consumption,
          inventories, market balances
          and financial conditions.
        </Paragraph>

        <InstitutionalForecasts />

        <SubHeading>
          Why Do Oil Price Forecasts Differ?
        </SubHeading>

        <Paragraph>
          Differences between institutional
          oil forecasts frequently reflect
          assumptions about how quickly
          disrupted production returns
          to the market, whether demand
          remains resilient, and how
          much geopolitical risk remains
          embedded in oil prices.
        </Paragraph>

        <Paragraph>
          Forecasting methodology also
          matters. An annual average
          for Brent is not directly
          equivalent to a December
          price target or a forecast
          for a particular futures
          contract.
        </Paragraph>

        <Paragraph>
          A forecast of $85 for the
          annual average can therefore
          remain consistent with a
          year-end projection below
          $80, provided prices are
          expected to decline during
          the intervening months.
        </Paragraph>

        <Note title="The Common Direction of Current Forecasts">

          The institutions presented here
          generally anticipate easing
          oil prices during 2027.
          However, they do not assume
          a continuous decline or
          the complete disappearance
          of supply-related risks.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          QUARTERLY OIL PRICE FORECAST
      ===================================================== */}

      <ArticleSection
        id="quarterly-forecast"
        eyebrow="Quarterly Crude Oil Price Projections"
        title="Brent and WTI Oil Price Forecast by Quarter"
      >

        <Paragraph>
          Quarterly oil price forecasts
          provide a more detailed
          picture of the expected
          market trajectory. Instead
          of relying exclusively on
          an annual average, the
          quarterly breakdown shows
          when institutions anticipate
          supply pressures easing
          and prices potentially
          moving lower.
        </Paragraph>

        <QuarterlyForecastChart />

        <QuarterlyForecastTable />

        <SubHeading>
          First Half of 2027: Elevated Prices
        </SubHeading>

        <Paragraph>
          The EIA expects Brent crude
          oil to average $91.95 per
          barrel during the first
          quarter of 2027, before
          declining to $88.66 during
          the second quarter.
          Corresponding WTI projections
          are $85.32 and $82.66.
        </Paragraph>

        <Paragraph>
          During the first half of
          the year, crude prices may
          remain particularly sensitive
          to the pace of supply
          recovery, shipping conditions
          and evidence of inventory
          rebuilding.
        </Paragraph>

        <SubHeading>
          Second Half of 2027: Potential Market Normalization
        </SubHeading>

        <Paragraph>
          The baseline EIA forecast
          anticipates more substantial
          improvements in oil availability
          during the second half of
          the year. Brent is projected
          to average $76.94 in the
          fourth quarter, compared
          with $70.94 for WTI.
        </Paragraph>

        <Paragraph>
          This represents a projected
          decline of approximately
          {` ${Math.abs(BRENT_QUARTERLY_CHANGE).toFixed(2)}% `}
          in Brent's quarterly average
          between the first and fourth
          quarters, and approximately
          {` ${Math.abs(WTI_QUARTERLY_CHANGE).toFixed(2)}% `}
          for WTI.
        </Paragraph>

        <Paragraph>
          These figures describe forecast
          average prices across entire
          quarters. Actual trading
          prices could move significantly
          above or below the projected
          averages.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
          OIL TRADING BROKERS
      ===================================================== */}

      <ArticleSection
        id="oil-brokers"
        eyebrow="Crude Oil and Commodity Markets"
        title="Brokers Offering Exposure to Brent and WTI Crude Oil"
      >

        <Paragraph>
          International traders can
          access crude oil price
          movements through a range
          of financial instruments,
          including futures and,
          where legally available,
          contracts for difference.
          These instruments differ
          in contract size, expiration,
          financing costs and margin
          requirements.
        </Paragraph>

        <BrokerShowcase
          brokers={firstGroup}
          variant="oil"
        />

        <Paragraph>
          When researching oil trading
          brokers, it is important to
          distinguish cash-based oil
          CFDs from instruments linked
          to specific futures contracts.
          An instrument tracking a
          futures contract may behave
          differently from a published
          spot-price benchmark.
        </Paragraph>

        <Paragraph>
          Contract size also matters.
          A position described as
          one lot of oil may represent
          different quantities of
          underlying exposure across
          platforms and brokers.
          Financing charges and contract
          rollover arrangements can
          further affect the total cost
          of maintaining a position.
        </Paragraph>

        <Paragraph>
          The{" "}

          <InternalLink href={LINKS.compare}>
            broker comparison
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison
          </InternalLink>

          {" "}sections provide additional
          information for reviewing
          available services and
          account conditions.
        </Paragraph>

        <Note title="Oil CFDs Do Not Represent Physical Oil Ownership">

          Oil CFDs provide contractual
          exposure to reference price
          movements rather than physical
          ownership of crude oil.
          Leveraged products can generate
          substantial losses. Product
          availability and the ability
          to trade these instruments
          depend on local laws and
          broker authorization.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          GLOBAL SUPPLY AND DEMAND
      ===================================================== */}

      <ArticleSection
        id="supply-demand"
        eyebrow="Global Petroleum Market Balance"
        title="Global Oil Supply and Demand Forecast for 2027"
      >

        <Paragraph>
          The relationship between
          global oil production and
          consumption remains central
          to long-term crude oil
          price forecasts.
          When supply exceeds demand,
          excess oil can accumulate
          in inventories. Persistent
          deficits, by contrast, can
          reduce inventories and increase
          competition for available
          supplies.
        </Paragraph>

        <GlobalSupplyDemandChart />

        <Paragraph>
          The International Energy
          Agency's December 2026
          outlook anticipates a strong
          recovery in global oil supply
          during 2027, alongside a
          smaller increase in demand.
          These developments support
          projections of a global
          oil market surplus.
        </Paragraph>

        <SurplusRevision />

        <SubHeading>
          Why a Supply Surplus Does Not Guarantee a Price Collapse
        </SubHeading>

        <Paragraph>
          A projected surplus represents
          the difference between expected
          production and consumption
          under a specific set of
          assumptions. Its impact on
          crude oil prices depends on
          available inventories, storage
          capacity, refining requirements
          and expectations about future
          market conditions.
        </Paragraph>

        <Paragraph>
          If petroleum inventories
          have been depleted by earlier
          supply disruptions, additional
          production may initially be
          absorbed by inventory rebuilding.
          Consequently, a forecast
          surplus does not necessarily
          translate into an immediate
          or proportional decline in
          crude prices.
        </Paragraph>

        <SubHeading>
          Commercial and Strategic Oil Inventories
        </SubHeading>

        <Paragraph>
          Commercial inventories help
          refiners and energy companies
          manage fluctuations in supply
          and consumption. Strategic
          reserves serve different
          policy objectives, including
          energy security and responses
          to supply emergencies.
        </Paragraph>

        <Paragraph>
          Decisions to rebuild or release
          strategic reserves may influence
          the amount of crude oil available
          to commercial markets.
          Monitoring stock movements
          alongside actual production
          will therefore remain important
          throughout 2027.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          BRENT VS WTI
      ===================================================== */}

      <ArticleSection
        id="brent-vs-wti"
        eyebrow="International Crude Oil Benchmarks"
        title="Brent vs WTI: What Is the Difference?"
      >

        <Paragraph>
          Brent and West Texas Intermediate
          are two of the world's most
          widely followed crude oil
          benchmarks. Although both
          frequently respond to the
          same global economic and
          geopolitical developments,
          their prices can diverge
          because of differences in
          physical markets and regional
          supply conditions.
        </Paragraph>

        <BrentWTIComparison />

        <SubHeading>
          Brent–WTI Spread Forecast for 2027
        </SubHeading>

        <BrentWTISpreadChart />

        <Paragraph>
          Based on December 2026
          EIA projections, Brent is
          expected to maintain a premium
          over WTI throughout 2027.
          The projected difference
          between their annual average
          prices is $6.15 per barrel.
        </Paragraph>

        <Paragraph>
          Brent's exposure to international
          seaborne oil flows can make
          it particularly sensitive
          to disruptions affecting
          global shipping and overseas
          production.
          WTI is also influenced by
          domestic US production,
          pipeline capacity and
          regional petroleum inventories.
        </Paragraph>

        <Paragraph>
          Changes in the Brent–WTI
          spread can occur independently
          of the overall direction
          of crude oil prices. Both
          benchmarks may rise while
          their price difference
          narrows, or decline while
          their difference widens.
        </Paragraph>

        <Note title="Benchmark Spread vs Broker Trading Spread">

          The Brent–WTI spread measures
          the price difference between
          two crude oil benchmarks.
          A broker's trading spread
          is the difference between
          the bid and ask prices of
          an individual instrument.
          These are separate concepts.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
          OPEC+ POLICY
      ===================================================== */}

      <ArticleSection
        id="opec-outlook"
        eyebrow="Global Oil Production Policy"
        title="How Will OPEC+ Affect Oil Prices in 2027?"
      >

        <Paragraph>
          OPEC+ production policy is
          likely to remain an important
          variable in the 2027 oil
          market outlook. If global
          production recovers faster
          than consumption, decisions
          concerning output levels
          may become increasingly
          relevant to market stability.
        </Paragraph>

        <OpecOutlookCards />

        <Paragraph>
          The November 29, 2026
          ministerial statement maintained
          the framework for continued
          cooperation and market
          monitoring.
          It did not establish a
          definitive new production
          trajectory for every member
          throughout 2027.
        </Paragraph>

        <OpecDecisionImpact />

        <Paragraph>
          Production announcements
          influence oil markets through
          both physical supply and
          expectations. However,
          announced production quotas
          do not necessarily correspond
          to actual oil reaching
          international buyers.
        </Paragraph>

        <Paragraph>
          Market participants therefore
          monitor implementation,
          production capacity, export
          flows and compliance alongside
          official OPEC+ statements.
          The impact of a policy
          announcement also depends
          on how much of that decision
          was already anticipated
          by the market.
        </Paragraph>

        <RelatedArticles />

      </ArticleSection>

      {/* =====================================================
          SECTION 9
          OIL PRICE SCENARIOS
      ===================================================== */}

      <ArticleSection
        id="oil-scenarios"
        eyebrow="Alternative Energy Market Scenarios"
        title="Will Oil Prices Rise or Fall in 2027?"
      >

        <Paragraph>
          Current institutional forecasts
          suggest a broad decline
          in annual average oil prices
          during 2027. Nevertheless,
          alternative scenarios remain
          important because changes
          in supply recovery, geopolitical
          conditions and economic growth
          could produce substantially
          different outcomes.
        </Paragraph>

        <OilScenarioCards />

        <SubHeading>
          Could Brent Crude Return Above $100?
        </SubHeading>

        <Paragraph>
          A return above $100 per
          barrel remains possible if
          the global oil market experiences
          renewed supply losses, shipping
          disruptions or unexpectedly
          strong demand.
        </Paragraph>

        <Paragraph>
          An annual average below $100
          does not rule out individual
          trading sessions or extended
          periods above that level.
          The distinction between
          temporary price spikes and
          sustained changes in the
          market balance is particularly
          important when interpreting
          annual forecasts.
        </Paragraph>

        <SubHeading>
          What Could Push Oil Prices Lower Than Expected?
        </SubHeading>

        <Paragraph>
          Faster restoration of disrupted
          production combined with
          weaker global consumption
          could increase inventories
          beyond current projections.
          This could place additional
          pressure on crude oil prices,
          especially if major producing
          countries do not adjust
          their output in response.
        </Paragraph>

        <Paragraph>
          Conversely, production adjustments
          and stronger-than-expected
          consumption could limit the
          extent of any decline.
          The balance between these
          competing forces will determine
          whether the baseline outlook
          remains appropriate.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          KEY OIL PRICE DRIVERS
      ===================================================== */}

      <ArticleSection
        id="oil-price-drivers"
        eyebrow="Fundamental Energy Market Analysis"
        title="Eight Key Factors That Could Drive Oil Prices in 2027"
      >

        <Paragraph>
          Oil prices reflect a combination
          of physical supply conditions,
          economic activity, financial
          markets and expectations.
          Understanding how these
          drivers interact can help
          explain why actual crude
          oil prices sometimes differ
          substantially from institutional
          projections.
        </Paragraph>

        <OilDriverCards />

        <SubHeading>
          The Relationship Between Oil Prices and the US Dollar
        </SubHeading>

        <Paragraph>
          International crude oil
          transactions are predominantly
          denominated in US dollars.
          A stronger dollar can
          increase the local-currency
          cost of imported oil for
          countries whose currencies
          weaken against it.
        </Paragraph>

        <Paragraph>
          For example, even if
          dollar-denominated Brent prices
          decline, importers in India,
          Indonesia or Thailand may
          experience smaller reductions
          in local energy costs if
          their domestic currencies
          simultaneously weaken.
        </Paragraph>

        <Paragraph>
          The relationship is not
          mechanically inverse.
          Oil and the dollar can
          rise together if geopolitical
          uncertainty increases both
          supply-risk premiums and
          demand for dollar-denominated
          assets.
        </Paragraph>

        <Paragraph>
          Our{" "}

          <InternalLink href={LINKS.dollarForecast}>
            US Dollar Forecast 2027
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.fed}>
            Federal Reserve interest rate page
          </InternalLink>

          {" "}provide additional context
          for understanding monetary
          policy and currency-related
          influences on commodity markets.
        </Paragraph>

        <SubHeading>
          Why Asian Energy Demand Matters
        </SubHeading>

        <Paragraph>
          China and India are major
          participants in global oil
          consumption and international
          crude trade. Changes in
          industrial activity, transport
          demand and refinery operations
          can have significant implications
          for the global petroleum
          balance.
        </Paragraph>

        <Paragraph>
          Southeast Asian economies
          also play important roles
          through manufacturing,
          transportation, refining
          and regional energy trade.
          Economic data from these
          markets can provide useful
          information about the
          broader trajectory of
          international petroleum demand.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 11
          GLOBAL AND ASIAN ECONOMIES
      ===================================================== */}

      <ArticleSection
        id="global-economies"
        eyebrow="Oil Prices and International Economies"
        title="How the 2027 Oil Outlook Could Affect the US and Asian Economies"
      >

        <Paragraph>
          Changes in crude oil prices
          have different consequences
          for oil producers, importing
          countries, refiners and
          consumers.
          Lower prices can reduce
          transportation and manufacturing
          costs, while simultaneously
          creating financial pressure
          for upstream energy companies
          and petroleum-exporting
          economies.
        </Paragraph>

        <GlobalEconomiesTable />

        <SubHeading>
          What Lower Oil Prices Could Mean for the United States
        </SubHeading>

        <Paragraph>
          The United States is both
          a major crude oil producer
          and a major petroleum
          consumer. This means lower
          prices can create benefits
          for households and energy-consuming
          businesses while reducing
          revenues for some oil producers.
        </Paragraph>

        <Paragraph>
          The effect on US gasoline
          prices also depends on
          refinery margins, seasonal
          fuel specifications, taxes
          and distribution costs.
          A decline in crude oil
          does not necessarily produce
          an equal percentage decline
          in retail fuel prices.
        </Paragraph>

        <SubHeading>
          Implications for Malaysia, Indonesia and Thailand
        </SubHeading>

        <Paragraph>
          The effects of lower
          international oil prices
          differ considerably across
          Southeast Asia.
          Malaysia's oil and gas
          sector creates exposure
          to petroleum-related export
          revenues, whereas Indonesia's
          fuel imports and domestic
          subsidy arrangements create
          different economic channels.
        </Paragraph>

        <Paragraph>
          Thailand may benefit from
          lower energy import costs,
          particularly in manufacturing
          and transportation, while
          Singapore's refining and
          energy trading activities
          remain sensitive to refining
          margins and regional trade
          flows.
        </Paragraph>

        <Paragraph>
          For international market
          participants, these differences
          highlight the importance
          of monitoring local inflation,
          exchange rates and central
          bank decisions alongside
          global oil benchmarks.
        </Paragraph>

        <Note title="Crude Oil Forecasts Are Not Retail Fuel Price Forecasts">

          Brent and WTI projections
          refer to crude oil benchmarks.
          Retail gasoline, diesel and
          other fuel prices also depend
          on refining costs, taxes,
          exchange rates, distribution
          and government pricing policies.
          The relationship varies
          across countries.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 12
          ECONOMIC CALENDAR AND BROKER COMPARISON
      ===================================================== */}

      <ArticleSection
        id="oil-market-monitor"
        eyebrow="Energy Market Research Tools"
        title="How to Track Crude Oil Prices and Economic Events in 2027"
      >

        <Paragraph>
          Monitoring oil markets
          requires more than following
          price charts. Regular
          inventory releases, monthly
          energy reports, macroeconomic
          indicators and production
          policy announcements provide
          information about the
          underlying market balance.
        </Paragraph>

        <OilEventTable />

        <Paragraph>
          US petroleum inventory data
          is commonly released on
          Wednesdays, although public
          holidays can alter the
          schedule. The market
          reaction often depends
          on how the published
          inventory change compares
          with expectations, as well
          as developments in gasoline
          and distillate stocks.
        </Paragraph>

        <Paragraph>
          International users can
          follow available scheduled
          announcements through the{" "}

          <InternalLink href={LINKS.economicCalendar}>
            Broker Alarab Economic Calendar
          </InternalLink>

          . The calendar provides
          economic release times,
          previous readings, forecasts
          and actual results where
          available.
          Energy agency reports and
          events outside its coverage
          should be monitored directly
          through their official sources.
        </Paragraph>

        <EconomicToolsShowcase />

        <SubHeading>
          Comparing Oil Trading Conditions
        </SubHeading>

        <Paragraph>
          International oil trading
          instruments can vary substantially
          in contract specifications,
          financing arrangements,
          margin requirements and
          trading hours.
          Understanding these differences
          is important when researching
          exposure to a volatile
          commodity such as crude oil.
        </Paragraph>

        <BrokerShowcase
          brokers={secondGroup}
          variant="compare"
        />

        <Paragraph>
          Additional information is
          available through our{" "}

          <InternalLink href={LINKS.brokers}>
            forex and CFD broker reviews
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.licenses}>
            financial regulatory and licensing resources
          </InternalLink>

          . Always confirm the legal
          entity providing the service,
          its authorization in your
          country and the specific
          contract documentation.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 13
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Oil Price Forecast 2027: FAQs"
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
          SECTION 14
          CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="2027 Oil Market Outlook Summary"
        title="Conclusion: What Is the Outlook for Oil Prices in 2027?"
      >

        <ConclusionSummary />

        <Paragraph>
          The December 2026 oil
          market outlook points toward
          lower average crude oil
          prices in 2027, with
          both Brent and WTI
          projected to decline
          gradually across the four
          quarters of the year.
        </Paragraph>

        <Paragraph>
          The EIA anticipates annual
          averages of $85 for Brent
          and $78.85 for WTI.
          Goldman Sachs and Morgan
          Stanley also expect prices
          to ease, although differences
          in supply assumptions and
          forecast methodology produce
          variations in their projected
          price levels.
        </Paragraph>

        <Paragraph>
          The central risk to these
          forecasts remains the speed
          and durability of global
          supply recovery.
          Renewed disruptions, changes
          in OPEC+ production policy
          or stronger-than-expected
          demand could produce an
          outlook materially different
          from the current baseline.
        </Paragraph>

        <Paragraph>
          For oil market researchers,
          businesses and international
          traders, regularly reassessing
          forecasts against new
          production, demand and
          inventory data is more
          informative than relying
          on a single price target
          throughout 2027.
        </Paragraph>

        <Note title="Research and Forecast Methodology">

          This article combines official
          research from the EIA,
          IEA and OPEC with published
          institutional forecasts and
          financial news coverage.
          Historical prices, estimated
          annual averages, future
          projections and illustrative
          editorial scenarios are
          presented separately to avoid
          confusing different types
          of market information.

        </Note>

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={23}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-amber-900 sm:text-[15px]">
              Trading Risk Warning
            </div>

            <div className="mt-2 text-[11px] leading-7 text-amber-900 sm:text-[12px]">

              This article is provided
              for informational, educational
              and economic research purposes.
              It does not constitute
              investment advice or a
              recommendation to buy,
              sell or trade crude oil.
              Leveraged financial instruments,
              including CFDs, involve
              a high risk of financial
              loss. Regulatory protections,
              product availability and
              trading conditions differ
              across jurisdictions and
              broker entities.

            </div>

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 15
          SOURCES
      ===================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="Official Reports and Institutional Research"
        title="Sources for the 2027 Oil Price Forecast"
      >

        <Paragraph>
          The following reports and
          published research provide
          the basis for the crude
          oil forecasts, supply and
          demand estimates, inventory
          information and production
          policy analysis presented
          in this article.
          Readers can consult the
          original publications for
          additional methodology,
          assumptions and forecast
          details.
        </Paragraph>

        <ArticleSources />

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4">

          <BookOpen
            size={24}
            className="shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0">

            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              Last Research and Data Review
            </div>

            <div className="mt-1 text-[11px] text-slate-500 sm:text-[12px]">
              December 11, 2026 — Broker Alarab Editorial Team
            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}