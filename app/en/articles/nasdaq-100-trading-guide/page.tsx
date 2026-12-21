import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  BarChart3,
  ChartCandlestick,
  Monitor,
  Clock3,
  Calculator,
  CircleDollarSign,
  Wallet,
  Landmark,
  Layers3,
  AlertTriangle,
  CheckCircle2,
  Info,
  ExternalLink,
  Cpu,
  Percent,
  CalendarDays,
  ClipboardCheck,
  Coins,
  Activity,
  Globe2,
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
   NASDAQ 100 TRADING GUIDE
   ENGLISH ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "nasdaq-100-trading-guide";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/trading-guides";

const HERO_IMAGE =
  "/articles/nasdaq-100-trading-guide.webp";

const ARTICLE = {
  title:
    "How to Trade Nasdaq 100 – Methods and Costs",

  seoTitle:
    "How to Trade Nasdaq 100: Symbols, Fees and Lot Sizes",

  shortTitle:
    "Trading the Nasdaq 100",

  description:
    "Learn how to trade the Nasdaq 100, including NAS100, US100 and USTEC broker symbols, trading hours, lot sizes, point values, spreads, margin and trading costs.",

  subcategory: CATEGORY,

  author: "Broker Alarab Research Team",

  published: "2026-12-20",

  modified: "2026-12-20",

  heroAlt:
    "Nasdaq-100 index trading, NAS100, US100 and USTEC symbols, trading platforms and index CFD costs",

  heroCaption:
    "The Nasdaq-100 is a major global equity benchmark available through various trading instruments, each with its own contract specifications and costs.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  usMarketHours:
    "/en/articles/us-stock-market-hours",

  newYorkSession:
    "/en/articles/new-york-forex-session",

  marketHours:
    "/en/tools/market-hours",

  spread:
    "/en/learn-trading/spread",

  spreadTypes:
    "/en/articles/fixed-vs-variable-spread",

  swapFees:
    "/en/articles/forex-swap-fees-calculation",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  balanceMargin:
    "/en/articles/forex-balance-vs-free-margin",

  usdForecast:
    "/en/articles/us-dollar-forecast-2027",

  economicCalendar:
    "/en/tools/economic-calendar",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  compare:
    "/en/compare",

  licenses:
    "/en/licenses",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const RESEARCH = {
  nasdaq: {
    title: "Nasdaq – Nasdaq-100 Index",
    url:
      "https://indexes.nasdaq.com/Index/Overview/NDX",
  },

  composite: {
    title: "Nasdaq – Composite vs Nasdaq-100",
    url:
      "https://www.nasdaq.com/newsroom/nasdaq-composite-vs-nasdaq-100-what-investors-should-know",
  },

  tradingHours: {
    title: "Nasdaq – Official Trading Hours",
    url:
      "https://www.nasdaq.com/market-activity/stock-market-holiday-schedule",
  },

  futures: {
    title: "CME Group – E-mini Nasdaq-100",
    url:
      "https://www.cmegroup.com/markets/equities/nasdaq/e-mini-nasdaq-100",
  },

  microFutures: {
    title: "CME Group – Micro E-mini Nasdaq-100",
    url:
      "https://www.cmegroup.com/markets/equities/nasdaq/micro-e-mini-nasdaq-100/specs",
  },

  etf: {
    title: "Invesco – QQQ ETF",
    url:
      "https://www.invesco.com/qqq-etf/en/about.html",
  },

  metatrader: {
    title: "MetaTrader 5 – Symbol Specifications",
    url:
      "https://www.metatrader5.com/en/terminal/help/trading/market_watch",
  },

  exness: {
    title: "Exness – Indices Specifications",
    url:
      "https://get.exness.help/hc/en-us/articles/17854383867548-Indices",
  },

  xs: {
    title: "XS – Indices Contract Specifications",
    url:
      "https://www.xs.com/en/markets/indices/",
  },

  equiti: {
    title: "Equiti – Index CFDs",
    url:
      "https://www.equiti.com/jo-en/products/indices/",
  },

  ultima: {
    title: "Ultima Markets – Indices",
    url:
      "https://www.ultimamarkets.com/indices/",
  },

  tickmill: {
    title: "Tickmill – USTEC",
    url:
      "https://www.tickmill.com/eu/instruments/ustec/",
  },

  icmarkets: {
    title: "IC Markets – Indices Specifications",
    url:
      "https://cdn.icmarkets.com/uploads/FSA/Indices-Product-Specification-Sheet-FSA.pdf",
  },

  pepperstone: {
    title: "Pepperstone – Trading Hours and Symbols",
    url:
      "https://pepperstone.com/en-gb/about-us/trading-hours",
  },
};

const sources = Object.values(RESEARCH);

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

  tags: [
    "Nasdaq",
    "Nasdaq 100",
    "Index Trading",
    "Index CFDs",
    "NAS100",
    "US100",
    "USTEC",
    "US Stock Market",
  ],

  keywords: [
    "how to trade Nasdaq 100",
    "Nasdaq 100 trading",
    "NAS100 trading guide",
    "US100 trading",
    "USTEC trading",
    "Nasdaq 100 forex symbol",
    "Nasdaq symbol MT4",
    "Nasdaq symbol MT5",
    "Nasdaq symbol Exness",
    "Exness USTEC contract size",
    "USTEC vs USTEC_x100",
    "NAS100 vs US100",
    "NAS100 vs USTEC",
    "Nasdaq 100 lot size",
    "NAS100 point value",
    "NAS100 profit calculation",
    "Nasdaq 100 trading costs",
    "Nasdaq 100 trading hours",
    "Nasdaq trading hours UK",
    "Nasdaq trading hours Australia",
    "Nasdaq trading hours Malaysia",
    "Nasdaq trading hours Indonesia",
    "Nasdaq trading hours South Africa",
    "forex brokers offering Nasdaq 100",
    "Nasdaq 100 CFD trading",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Nasdaq-100 Index",
      url:
        "https://indexes.nasdaq.com/Index/Overview/NDX",
    },
    {
      "@type": "Thing",
      name: "Nasdaq Composite Index",
    },
    {
      "@type": "Thing",
      name: "Index CFDs",
    },
    {
      "@type": "Thing",
      name: "Equity Index Futures",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
    {
      "@type": "Thing",
      name: "USTEC",
    },
    {
      "@type": "Thing",
      name: "NAS100",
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
    id: "what-is-nasdaq",
    label: "What Is the Nasdaq-100 Index?",
  },
  {
    id: "nasdaq-index-differences",
    label: "Nasdaq-100 vs Nasdaq Composite",
  },
  {
    id: "nasdaq-trading-symbols",
    label: "Nasdaq Symbols on Trading Platforms",
  },
  {
    id: "nasdaq-trading-methods",
    label: "Ways to Trade the Nasdaq 100",
  },
  {
    id: "how-to-trade-nasdaq",
    label: "How to Trade Nasdaq on MT4 and MT5",
  },
  {
    id: "nasdaq-trading-hours",
    label: "Nasdaq 100 Trading Hours",
  },
  {
    id: "nasdaq-point-value",
    label: "Nasdaq Point Value and Lot Size",
  },
  {
    id: "nasdaq-trading-costs",
    label: "Nasdaq Trading Costs and Fees",
  },
  {
    id: "nasdaq-price-factors",
    label: "What Moves the Nasdaq 100?",
  },
  {
    id: "nasdaq-trading-brokers",
    label: "Brokers Offering Nasdaq Trading",
  },
  {
    id: "nasdaq-trading-risks",
    label: "Risks of Nasdaq Trading",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   SHARED COMPONENTS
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
      className="font-bold !text-[#176ac8] underline decoration-blue-200 underline-offset-4 transition hover:!text-[#1058a9]"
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
      className="inline-flex items-center justify-center gap-1 text-[10px] font-bold !text-[#176ac8] !no-underline transition hover:underline sm:text-[12px]"
    >

      {children}

      <ExternalLink
        size={12}
        className="shrink-0"
      />

    </a>
  );
}

function Panel({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white sm:!my-7">

      <div className="flex items-center gap-2.5 bg-[#102747] px-3 py-3 sm:px-5 sm:py-4">

        {icon && (
          <span className="shrink-0 text-[#dfb65a]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">
          {title}
        </h3>

      </div>

      <div className="bg-[#f5f8fc] p-2.5 sm:p-4">
        {children}
      </div>

    </div>
  );
}

function CountryFlag({
  country,
  name,
}: {
  country: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/w80/${country}.png`}
      alt={`${name} flag`}
      loading="lazy"
      width={36}
      height={25}
      className="!m-0 !h-[19px] !w-[28px] shrink-0 rounded-[3px] border border-slate-200 object-cover sm:!h-[25px] sm:!w-[36px]"
    />
  );
}

/* =========================================================
   NASDAQ QUICK OVERVIEW
========================================================= */

function NasdaqOverview() {
  const items = [
    {
      title: "Benchmark Symbol",
      value: "NDX",
      description: "Official Nasdaq-100 index symbol.",
      icon: <BarChart3 size={23} />,
    },
    {
      title: "Companies",
      value: "100",
      description: "Leading non-financial companies.",
      icon: <Landmark size={23} />,
    },
    {
      title: "Currency",
      value: "USD",
      description: "United States dollar.",
      icon: <CircleDollarSign size={23} />,
    },
    {
      title: "Common Trading Method",
      value: "CFDs",
      description: "Contracts linked to index performance.",
      icon: <ChartCandlestick size={23} />,
    },
  ];

  return (
    <Panel
      title="Nasdaq-100 Index at a Glance"
      icon={<Activity size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {items.map((item) => (

          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-11 sm:w-11">
                {item.icon}
              </div>

              <div className="text-[10px] font-bold leading-5 text-slate-600 sm:text-[13px]">
                {item.title}
              </div>

            </div>

            <div
              dir="ltr"
              className="mt-2 text-center text-[22px] font-black text-[#176ac8] sm:text-[30px]"
            >
              {item.value}
            </div>

            <div className="mt-1 text-center text-[10px] leading-5 text-slate-500 sm:text-[12px]">
              {item.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   NASDAQ COMPANY EXAMPLES
========================================================= */

const nasdaqCompanies = [
  {
    name: "NVIDIA",
    symbol: "NVDA",
    sector: "Semiconductors",
    color: "#76b900",
  },
  {
    name: "Apple",
    symbol: "AAPL",
    sector: "Devices and Services",
    color: "#111827",
  },
  {
    name: "Microsoft",
    symbol: "MSFT",
    sector: "Software and Cloud",
    color: "#0078d4",
  },
  {
    name: "Amazon",
    symbol: "AMZN",
    sector: "Retail and Cloud",
    color: "#d97706",
  },
  {
    name: "Alphabet",
    symbol: "GOOGL",
    sector: "Search and Advertising",
    color: "#4285f4",
  },
  {
    name: "Meta",
    symbol: "META",
    sector: "Digital Services",
    color: "#0866ff",
  },
];

function NasdaqCompanies() {
  return (
    <Panel
      title="Examples of Major Nasdaq-100 Companies"
      icon={<Cpu size={22} />}
    >

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:grid-cols-6">

        {nasdaqCompanies.map((company) => (

          <div
            key={company.symbol}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2 text-center sm:p-4"
          >

            <div
              dir="ltr"
              className="flex min-h-[35px] items-center justify-center text-[13px] font-black sm:min-h-[42px] sm:text-[18px]"
              style={{
                color: company.color,
              }}
            >
              {company.name}
            </div>

            <div
              dir="ltr"
              className="mt-1 rounded-md bg-[#f0f5fa] px-1 py-1.5 text-[10px] font-black text-[#102747] sm:text-[13px]"
            >
              {company.symbol}
            </div>

            <div className="mt-2 text-[9px] leading-4 text-slate-500 sm:text-[11px] sm:leading-5">
              {company.sector}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        <span>

          Selected examples, not a ranking of the
          index's largest constituents or current
          index weights.

        </span>

        <SourceLink href={RESEARCH.nasdaq.url}>
          Official Index
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   NASDAQ INDEX COMPARISON
========================================================= */

function NasdaqIndexComparison() {
  return (
    <Panel
      title="Nasdaq-100 vs Nasdaq Composite"
      icon={<ArrowLeftRight size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3 sm:p-5">

          <div className="flex items-center gap-2">

            <BarChart3
              size={21}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="text-[13px] font-black text-[#176ac8] sm:text-[20px]">
              Nasdaq-100
            </div>

          </div>

          <div
            dir="ltr"
            className="mt-3 rounded-lg bg-white py-2 text-center text-[22px] font-black text-[#102747] sm:text-[30px]"
          >
            NDX
          </div>

          <div className="mt-3 text-center text-[12px] font-black text-[#102747] sm:text-[16px]">
            100 Non-Financial Companies
          </div>

          <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">

            Tracks leading non-financial
            companies listed on Nasdaq.

            This is the benchmark underlying
            many NAS100 and US100 trading
            instruments.

          </div>

        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">

          <div className="flex items-center gap-2">

            <Layers3
              size={21}
              className="shrink-0 text-slate-600"
            />

            <div className="text-[13px] font-black leading-5 text-[#102747] sm:text-[20px]">
              Nasdaq Composite
            </div>

          </div>

          <div
            dir="ltr"
            className="mt-3 rounded-lg bg-[#f0f5fa] py-2 text-center text-[22px] font-black text-[#102747] sm:text-[30px]"
          >
            COMP
          </div>

          <div className="mt-3 text-center text-[12px] font-black text-[#102747] sm:text-[16px]">
            Thousands of Securities
          </div>

          <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">

            A broader index covering eligible
            Nasdaq-listed securities across
            different industries and company
            sizes.

          </div>

        </div>

      </div>

      <div className="mt-3 flex justify-end">

        <SourceLink href={RESEARCH.composite.url}>
          Official Nasdaq Comparison
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   BROKER DATA
========================================================= */

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

const brokerSymbols = [
  {
    slug: "exness",
    name: "Exness",
    symbol: "USTEC",
    source: RESEARCH.exness.url,
  },
  {
    slug: "xs",
    name: "XS",
    symbol: "US100",
    source: RESEARCH.xs.url,
  },
  {
    slug: "equiti",
    name: "Equiti",
    symbol: "UT100 Roll",
    source: RESEARCH.equiti.url,
  },
  {
    slug: "ultima-markets",
    name: "Ultima Markets",
    symbol: "NAS100",
    source: RESEARCH.ultima.url,
  },
  {
    slug: "tickmill",
    name: "Tickmill",
    symbol: "USTEC",
    source: RESEARCH.tickmill.url,
  },
  {
    slug: "icmarkets",
    name: "IC Markets",
    symbol: "USTEC",
    source: RESEARCH.icmarkets.url,
  },
  {
    slug: "pepperstone",
    name: "Pepperstone",
    symbol: "NAS100",
    source: RESEARCH.pepperstone.url,
  },
];

const BROKER_SLUGS =
  brokerSymbols.map((item) => item.slug);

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
        "Nasdaq trading brokers EN:",
        error.message
      );

      return [];
    }

    return (data ?? []) as ArticleBroker[];

  } catch (error) {
    console.error(
      "Nasdaq broker request failed:",
      error
    );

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

function getFeaturedBrokers(
  brokers: ArticleBroker[]
) {
  const featured: ArticleBroker[] = [];

  const findBroker = (slug: string) =>
    brokers.find(
      (broker) => broker.slug === slug
    );

  for (const slug of ["exness", "equiti"]) {

    const broker = findBroker(slug);

    if (broker) {
      featured.push(broker);
    }
  }

  const ultima = findBroker("ultima-markets");
  const xs = findBroker("xs");

  if (
    ultima &&
    getSafeAccountUrl(ultima.real_account_url)
  ) {
    featured.push(ultima);

  } else if (xs) {
    featured.push(xs);

  } else if (ultima) {
    featured.push(ultima);
  }

  return featured;
}

/* =========================================================
   BROKER SYMBOL TABLE
========================================================= */

function BrokerSymbolsTable({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  return (
    <Panel
      title="Nasdaq 100 Symbols by Forex Broker"
      icon={<Monitor size={22} />}
    >

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <table
          dir="ltr"
          className="!m-0 w-full table-fixed border-collapse"
        >

          <thead>

            <tr className="bg-[#e8f1fa] text-[#102747]">

              <th className="w-[40%] px-2 py-3 text-left text-[10px] font-black sm:px-5 sm:text-[13px]">
                Forex Broker
              </th>

              <th className="w-[32%] px-1 py-3 text-center text-[10px] font-black sm:px-4 sm:text-[13px]">
                Nasdaq Symbol
              </th>

              <th className="w-[28%] px-1 py-3 text-center text-[10px] font-black sm:px-4 sm:text-[13px]">
                Specifications
              </th>

            </tr>

          </thead>

          <tbody>

            {brokerSymbols.map((item, index) => {

              const broker =
                brokers.find(
                  (entry) =>
                    entry.slug === item.slug
                );

              return (

                <tr
                  key={item.slug}
                  className={`border-t border-slate-100 ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f7f9fc]"
                  }`}
                >

                  <td className="px-2 py-2 sm:px-5 sm:py-2.5">

                    <Link
                      href={`/en/brokers/${item.slug}`}
                      className="flex min-w-0 items-center gap-2 !no-underline sm:gap-4"
                      aria-label={`${item.name} broker review`}
                    >

                      {broker?.logo && (

                        <div className="flex h-[34px] w-[79px] shrink-0 items-center justify-center overflow-hidden sm:h-[43px] sm:w-[115px]">

                          <img
                            src={broker.logo}
                            alt={`${item.name} logo`}
                            loading="lazy"
                            className="!m-0 !h-full !w-full !max-w-full !rounded-none object-contain"
                            style={{
  transform:
    broker.slug === "exness"
      ? "scale(0.95)"
      : ["ultimamarkets", "ultima-markets"].includes(broker.slug)
        ? "scale(0.8)"
        : "scale(1.15)",
  transformOrigin: "center",
}}
                          />

                        </div>

                      )}

                      <span
                        dir="ltr"
                        className={`text-[10px] font-black leading-5 text-[#102747] sm:text-[13px] ${
                          broker?.logo
                            ? "hidden sm:block"
                            : ""
                        }`}
                      >
                        {item.name}
                      </span>

                    </Link>

                  </td>

                  <td className="px-1 py-2 text-center sm:px-4">

                    <span
                      dir="ltr"
                      className="inline-flex min-w-[65px] items-center justify-center rounded-md border border-blue-100 bg-[#edf4fc] px-1.5 py-1.5 text-[11px] font-black text-[#176ac8] sm:min-w-[110px] sm:px-3 sm:text-[15px]"
                    >
                      {item.symbol}
                    </span>

                  </td>

                  <td className="px-1 py-2 text-center sm:px-4">

                    <SourceLink href={item.source}>
                      Official
                    </SourceLink>

                  </td>

                </tr>

              );
            })}

          </tbody>

        </table>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        Symbols are based on available official
        broker documentation reviewed for this article.
        Instrument names, suffixes, contract types
        and availability may differ by platform,
        account and regulatory entity.

        Check the current specifications in
        your trading platform.

      </div>

    </Panel>
  );
}

/* =========================================================
   NASDAQ TRADING METHODS
========================================================= */

const tradingMethods = [
  {
    title: "Contracts for Difference",

    symbol: "CFDs",

    description:
      "Trade exposure to index price movements without owning the underlying constituent shares.",

    cost:
      "Spreads, commissions and potential financing costs.",

    icon: <ChartCandlestick size={24} />,

    color:
      "border-blue-200 bg-blue-50 text-[#176ac8]",
  },
  {
    title: "Futures Contracts",

    symbol: "Futures",

    description:
      "Standardised exchange-traded contracts with defined point values and expiry dates.",

    cost:
      "Commissions, exchange fees and bid-ask spreads.",

    icon: <CalendarDays size={24} />,

    color:
      "border-amber-200 bg-amber-50 text-amber-700",
  },
  {
    title: "Exchange-Traded Funds",

    symbol: "ETFs",

    description:
      "Exchange-listed funds designed to track the index through an investment brokerage account.",

    cost:
      "Fund expenses and applicable execution costs.",

    icon: <Layers3 size={24} />,

    color:
      "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
];

function TradingMethods() {
  return (
    <Panel
      title="Main Ways to Gain Nasdaq-100 Exposure"
      icon={<Layers3 size={22} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {tradingMethods.map((method) => (

          <div
            key={method.symbol}
            className={`flex flex-col rounded-xl border p-3 sm:p-4 ${method.color}`}
          >

            <div className="flex items-center gap-2.5">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">
                {method.icon}
              </div>

              <div>

                <div className="text-[13px] font-black sm:text-[16px]">
                  {method.title}
                </div>

                <div
                  dir="ltr"
                  className="text-[10px] font-bold sm:text-[12px]"
                >
                  {method.symbol}
                </div>

              </div>

            </div>

            <div className="mt-2 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {method.description}
            </div>

            <div className="mt-3 rounded-lg bg-white p-2 text-[10px] font-bold leading-5 text-slate-700 sm:text-[11px]">
              {method.cost}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

function FuturesComparison() {
  const items = [
    {
      title: "E-mini Nasdaq-100",
      symbol: "NQ",
      pointValue: "$20",
      tickValue: "$5.00",
      source: RESEARCH.futures.url,
    },
    {
      title: "Micro E-mini Nasdaq-100",
      symbol: "MNQ",
      pointValue: "$2",
      tickValue: "$0.50",
      source: RESEARCH.microFutures.url,
    },
  ];

  return (
    <Panel
      title="Nasdaq-100 Futures Contract Specifications"
      icon={<Landmark size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        {items.map((item) => (

          <div
            key={item.symbol}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-5"
          >

            <div
              dir="ltr"
              className="flex min-h-[34px] items-center justify-center text-[10px] font-black text-[#102747] sm:text-[15px]"
            >
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-2 rounded-lg bg-blue-50 p-2 text-[23px] font-black text-[#176ac8] sm:text-[30px]"
            >
              {item.symbol}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5">

              <div className="rounded-lg bg-[#f5f8fc] p-1.5 sm:p-3">

                <div className="text-[9px] text-slate-500 sm:text-[11px]">
                  Point Value
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[17px] font-black text-[#102747] sm:text-[24px]"
                >
                  {item.pointValue}
                </div>

              </div>

              <div className="rounded-lg bg-[#f5f8fc] p-1.5 sm:p-3">

                <div className="text-[9px] text-slate-500 sm:text-[11px]">
                  0.25-Point Tick
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[17px] font-black text-[#102747] sm:text-[24px]"
                >
                  {item.tickValue}
                </div>

              </div>

            </div>

            <div className="mt-3">

              <SourceLink href={item.source}>
                CME Specifications
              </SourceLink>

            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        These values relate to standardised
        exchange-traded CME futures, not
        necessarily to lot sizes used by
        index CFD brokers.

      </div>

    </Panel>
  );
}

/* =========================================================
   METATRADER TRADING STEPS
========================================================= */

function MetaTraderSteps() {
  const steps = [
    {
      title: "View Instruments",

      english: "Market Watch",

      description:
        "Open the Market Watch window in the trading platform.",
    },
    {
      title: "Find the Symbol",

      english: "Symbols",

      description:
        "Search for NAS100, USTEC or the broker's equivalent symbol.",
    },
    {
      title: "Review Contract Details",

      english: "Specification",

      description:
        "Check contract size, margin, volume limits and holding charges.",
    },
    {
      title: "View Order Window",

      english: "New Order",

      description:
        "Review current bid and ask prices and order volume before execution.",
    },
  ];

  return (
    <Panel
      title="Finding the Nasdaq-100 on MetaTrader"
      icon={<Monitor size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {steps.map((step, index) => (

          <div
            key={step.english}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[12px] font-black text-white sm:h-9 sm:w-9">
                {index + 1}
              </span>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {step.title}
              </div>

            </div>

            <div
              dir="ltr"
              className="mt-2 rounded-md bg-[#edf4fc] px-1.5 py-1.5 text-center text-[10px] font-black text-[#176ac8] sm:text-[12px]"
            >
              {step.english}
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {step.description}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 flex justify-end">

        <SourceLink href={RESEARCH.metatrader.url}>
          Official Platform Guide
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   BUY AND SELL EXAMPLES
========================================================= */

function TradeDirectionCards() {
  return (
    <Panel
      title="How Nasdaq Buy and Sell Positions Work"
      icon={<ArrowLeftRight size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 sm:p-4">

          <div className="flex items-center gap-2">

            <TrendingUp
              size={25}
              className="shrink-0 text-emerald-700"
            />

            <div>

              <div className="text-[14px] font-black text-emerald-800 sm:text-[18px]">
                Buy Position
              </div>

              <div className="text-[10px] font-bold text-emerald-700 sm:text-[12px]">
                Long Position
              </div>

            </div>

          </div>

          <div className="mt-3 space-y-2 text-[10px] leading-5 text-slate-700 sm:text-[12px]">

            <div className="rounded-lg bg-white p-2">
              Rising prices may generate a profit.
            </div>

            <div className="rounded-lg bg-white p-2">
              Falling prices may generate a loss.
            </div>

          </div>

        </div>

        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 sm:p-4">

          <div className="flex items-center gap-2">

            <TrendingDown
              size={25}
              className="shrink-0 text-rose-700"
            />

            <div>

              <div className="text-[14px] font-black text-rose-800 sm:text-[18px]">
                Sell Position
              </div>

              <div className="text-[10px] font-bold text-rose-700 sm:text-[12px]">
                Short Position
              </div>

            </div>

          </div>

          <div className="mt-3 space-y-2 text-[10px] leading-5 text-slate-700 sm:text-[12px]">

            <div className="rounded-lg bg-white p-2">
              Falling prices may generate a profit.
            </div>

            <div className="rounded-lg bg-white p-2">
              Rising prices may generate a loss.
            </div>

          </div>

        </div>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        Results are shown before trading costs
        and depend on execution prices, spreads
        and applicable commissions.

      </div>

    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL NASDAQ TRADING HOURS
========================================================= */

const countryHours = [
  {
    name: "United Kingdom",
    country: "gb",
    summer: ["14:30", "21:00"],
    winter: ["14:30", "21:00"],
  },
  {
    name: "Australia (Sydney)",
    country: "au",
    summer: ["23:30", "06:00*"],
    winter: ["01:30*", "08:00*"],
  },
  {
    name: "Indonesia (Jakarta)",
    country: "id",
    summer: ["20:30", "03:00*"],
    winter: ["21:30", "04:00*"],
  },
  {
    name: "Malaysia",
    country: "my",
    summer: ["21:30", "04:00*"],
    winter: ["22:30", "05:00*"],
  },
  {
    name: "Thailand",
    country: "th",
    summer: ["20:30", "03:00*"],
    winter: ["21:30", "04:00*"],
  },
  {
    name: "Vietnam",
    country: "vn",
    summer: ["20:30", "03:00*"],
    winter: ["21:30", "04:00*"],
  },
  {
    name: "Philippines",
    country: "ph",
    summer: ["21:30", "04:00*"],
    winter: ["22:30", "05:00*"],
  },
  {
    name: "Singapore",
    country: "sg",
    summer: ["21:30", "04:00*"],
    winter: ["22:30", "05:00*"],
  },
  {
    name: "South Africa",
    country: "za",
    summer: ["15:30", "22:00"],
    winter: ["16:30", "23:00"],
  },
  {
    name: "Kenya",
    country: "ke",
    summer: ["16:30", "23:00"],
    winter: ["17:30", "00:00*"],
  },
  {
    name: "Nigeria",
    country: "ng",
    summer: ["14:30", "21:00"],
    winter: ["15:30", "22:00"],
  },
  {
    name: "Ghana",
    country: "gh",
    summer: ["13:30", "20:00"],
    winter: ["14:30", "21:00"],
  },
];

function TimeRange({
  times,
  season,
}: {
  times: string[];
  season: "summer" | "winter";
}) {
  const color =
    season === "summer"
      ? "bg-amber-50 text-amber-800"
      : "bg-blue-50 text-[#176ac8]";

  return (
    <div
      dir="ltr"
      className={`flex items-center justify-center rounded-md px-1 py-1.5 sm:px-3 sm:py-2 ${color}`}
    >

      <div className="min-w-0 flex-1 text-center">

        <div className="text-[8px] font-medium opacity-75 sm:text-[11px]">
          Opens
        </div>

        <bdi
          dir="ltr"
          className="text-[10px] font-black tabular-nums sm:text-[15px]"
        >
          {times[0]}
        </bdi>

      </div>

      <div className="h-6 w-px shrink-0 bg-current opacity-15" />

      <div className="min-w-0 flex-1 text-center">

        <div className="text-[8px] font-medium opacity-75 sm:text-[11px]">
          Closes
        </div>

        <bdi
          dir="ltr"
          className="text-[10px] font-black tabular-nums sm:text-[15px]"
        >
          {times[1]}
        </bdi>

      </div>

    </div>
  );
}

function NasdaqHours() {
  return (
    <Panel
      title="Nasdaq Regular Trading Hours by Country"
      icon={<Clock3 size={22} />}
    >

      <div className="mb-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4">

        <div className="flex items-center justify-between gap-3">

          <div className="flex items-center gap-2">

            <CountryFlag
              country="us"
              name="United States"
            />

            <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
              New York Time
            </div>

          </div>

          <span className="text-[10px] text-slate-500 sm:text-[12px]">
            Regular Session
          </span>

        </div>

        <div
          dir="ltr"
          className="mt-3 grid grid-cols-2 gap-2 sm:gap-3"
        >

          <div className="rounded-lg bg-emerald-50 p-2.5 text-center text-emerald-700">

            <div className="text-[11px] font-bold">
              Opens
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[23px] font-black tabular-nums sm:text-[30px]"
            >
              09:30
            </div>

          </div>

          <div className="rounded-lg bg-blue-50 p-2.5 text-center text-[#176ac8]">

            <div className="text-[11px] font-bold">
              Closes
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[23px] font-black tabular-nums sm:text-[30px]"
            >
              16:00
            </div>

          </div>

        </div>

      </div>

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <table
          dir="ltr"
          className="!m-0 w-full table-fixed border-collapse"
        >

          <thead>

            <tr className="bg-[#e8f1fa] text-[#102747]">

              <th className="w-[30%] px-2 py-3 text-left text-[10px] font-black sm:px-5 sm:text-[13px]">
                Country
              </th>

              <th className="w-[35%] px-1 py-3 text-center text-[10px] font-black text-amber-800 sm:px-4 sm:text-[13px]">
                New York Summer
              </th>

              <th className="w-[35%] px-1 py-3 text-center text-[10px] font-black text-[#176ac8] sm:px-4 sm:text-[13px]">
                New York Winter
              </th>

            </tr>

          </thead>

          <tbody>

            {countryHours.map((item, index) => (

              <tr
                key={item.country}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f7f9fc]"
                }`}
              >

                <td className="px-1.5 py-2 sm:px-5 sm:py-3">

                  <div className="flex items-center gap-1 sm:gap-2">

                    <CountryFlag
                      country={item.country}
                      name={item.name}
                    />

                    <span className="min-w-0 text-[9px] font-black leading-4 text-[#102747] sm:text-[13px] sm:leading-5">
                      {item.name}
                    </span>

                  </div>

                </td>

                <td className="px-1 py-2 sm:px-3">

                  <TimeRange
                    times={item.summer}
                    season="summer"
                  />

                </td>

                <td className="px-1 py-2 sm:px-3">

                  <TimeRange
                    times={item.winter}
                    season="winter"
                  />

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">

        <span className="text-[10px] leading-5 text-slate-500 sm:text-[11px]">

          (*) The displayed time occurs on the
          next local calendar day relative to the
          New York trading date.

          Seasonal examples are based on January 19
          and July 19, 2027. Temporary differences
          may occur when countries change their
          clocks on different dates.

          Australia refers to Sydney and Indonesia
          refers to Jakarta.

          Extended trading sessions and exchange
          holidays are excluded.

        </span>

        <SourceLink href={RESEARCH.tradingHours.url}>
          Official Nasdaq Hours
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   POSITION POINT VALUE
========================================================= */

function PointValueFormula() {
  return (
    <Panel
      title="How to Calculate the Value of a Nasdaq Point"
      icon={<Calculator size={22} />}
    >

      <div className="rounded-xl border border-blue-100 bg-white p-3 sm:p-5">

        <div className="text-center text-[11px] font-bold text-slate-500 sm:text-[13px]">

          For a linear USD-denominated
          index CFD with a fixed contract multiplier.

        </div>

        <div
          dir="ltr"
          className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >

          <span className="rounded-lg bg-[#176ac8] px-3 py-2 text-[12px] font-black text-white sm:text-[17px]">
            Point Value
          </span>

          <span className="text-[18px] font-black text-slate-500">
            =
          </span>

          <span className="rounded-lg bg-blue-50 px-3 py-2 text-[12px] font-black text-[#102747] sm:text-[17px]">
            Lot Size
          </span>

          <span className="text-[18px] font-black text-slate-500">
            ×
          </span>

          <span className="rounded-lg bg-blue-50 px-3 py-2 text-[12px] font-black text-[#102747] sm:text-[17px]">
            Contract Multiplier
          </span>

        </div>

      </div>

      <div className="mt-3 rounded-lg border border-[#dce6ef] bg-white p-3">

        <div className="text-center text-[11px] font-black text-[#102747] sm:text-[13px]">
          Gross Profit or Loss Before Fees
        </div>

        <div
          dir="ltr"
          className="mt-2 text-center text-[12px] font-black leading-7 text-[#176ac8] sm:text-[17px]"
        >
          Index Point Movement × Point Value
        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   PROFIT AND LOSS EXAMPLE
========================================================= */

function NasdaqProfitExample() {
  const lots = [
    {
      lot: "0.10",
      pointValue: "$0.10",
      profit: "$10",
      loss: "-$10",
    },
    {
      lot: "0.50",
      pointValue: "$0.50",
      profit: "$50",
      loss: "-$50",
    },
    {
      lot: "1.00",
      pointValue: "$1.00",
      profit: "$100",
      loss: "-$100",
    },
  ];

  return (
    <Panel
      title="Nasdaq Profit and Loss Calculation Example"
      icon={<Calculator size={22} />}
    >

      <div
        dir="ltr"
        className="mb-3 grid grid-cols-3 gap-2 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
      >

        <div className="text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            Entry Price
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[17px] font-black tabular-nums text-[#102747] sm:text-[25px]"
          >
            25,000
          </div>

        </div>

        <div className="border-x border-slate-100 text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            Closing Price
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[17px] font-black tabular-nums text-emerald-700 sm:text-[25px]"
          >
            25,100
          </div>

        </div>

        <div className="text-center">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            Point Movement
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[17px] font-black tabular-nums text-[#176ac8] sm:text-[25px]"
          >
            +100
          </div>

        </div>

      </div>

      <div
        dir="ltr"
        className="grid grid-cols-3 gap-1.5 sm:gap-3"
      >

        {lots.map((item) => (

          <div
            key={item.lot}
            className="rounded-xl border border-[#dce6ef] bg-white p-2 text-center sm:p-4"
          >

            <div
              dir="ltr"
              className="rounded-md bg-[#edf4fc] py-2 text-[14px] font-black text-[#176ac8] sm:text-[20px]"
            >
              {item.lot} Lot
            </div>

            <div className="mt-2 text-[9px] text-slate-500 sm:text-[12px]">
              Point Value
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[13px] font-black text-[#102747] sm:text-[19px]"
            >
              {item.pointValue}
            </div>

            <div className="mt-2 rounded-lg bg-emerald-50 p-2 text-emerald-700 sm:p-3">

              <div className="text-[9px] font-bold sm:text-[11px]">
                Buy Profit
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[20px] font-black sm:text-[28px]"
              >
                {item.profit}
              </div>

            </div>

            <div className="mt-1.5 rounded-lg bg-rose-50 p-2 text-rose-700 sm:p-3">

              <div className="text-[9px] font-bold sm:text-[11px]">
                Sell Loss
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[17px] font-black sm:text-[23px]"
              >
                {item.loss}
              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        Hypothetical example assuming a USD-denominated
        index CFD with a point value of $1 per standard
        lot. All results exclude trading costs.

        Actual point values depend on the broker's
        contract specifications.

      </div>

    </Panel>
  );
}

/* =========================================================
   EXNESS CONTRACT COMPARISON
========================================================= */

function ExnessContractComparison() {
  const contracts = [
    {
      symbol: "USTEC",
      subtitle: "Standard Contract",
      contractSize: "1",
      minVolume: "0.05",
      pointValue: "$0.10",
      movementValue: "$10",
      color:
        "border-blue-200 bg-blue-50/80 text-[#176ac8]",
    },
    {
      symbol: "USTEC_x100",
      subtitle: "Amplified Contract",
      contractSize: "100",
      minVolume: "0.01",
      pointValue: "$10",
      movementValue: "$1,000",
      color:
        "border-amber-200 bg-amber-50/80 text-amber-800",
    },
  ];

  return (
    <Panel
      title="Exness USTEC vs USTEC_x100 Contract Specifications"
      icon={<AlertTriangle size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        {contracts.map((item) => (

          <div
            key={item.symbol}
            className={`rounded-xl border p-2.5 sm:p-5 ${item.color}`}
          >

            <div className="text-center text-[11px] font-bold sm:text-[13px]">
              {item.subtitle}
            </div>

            <div
              dir="ltr"
              className="mt-2 rounded-lg bg-white p-2 text-center text-[15px] font-black sm:text-[23px]"
            >
              {item.symbol}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5 sm:gap-2">

              <div className="rounded-lg bg-white p-2 text-center">

                <div className="text-[9px] text-slate-500 sm:text-[12px]">
                  Contract Size
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[19px] font-black sm:text-[28px]"
                >
                  {item.contractSize}
                </div>

              </div>

              <div className="rounded-lg bg-white p-2 text-center">

                <div className="text-[9px] text-slate-500 sm:text-[12px]">
                  Min. Lots
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[19px] font-black sm:text-[28px]"
                >
                  {item.minVolume}
                </div>

              </div>

            </div>

            <div className="mt-2 rounded-lg bg-white p-2 text-center sm:p-3">

              <div className="text-[10px] font-bold sm:text-[12px]">
                Point Value at 0.10 Lot
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[19px] font-black sm:text-[25px]"
              >
                {item.pointValue}
              </div>

            </div>

            <div className="mt-2 rounded-lg bg-white p-2 text-center sm:p-3">

              <div className="text-[10px] font-bold sm:text-[12px]">
                Value of 100-Point Move
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[23px] font-black sm:text-[32px]"
              >
                {item.movementValue}
              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 sm:p-3">

        <AlertTriangle
          size={18}
          className="mt-0.5 shrink-0 text-amber-700"
        />

        <div className="text-[11px] font-bold leading-6 text-amber-800 sm:text-[12px]">

          At the same lot size, the amplified
          contract creates 100 times the market
          exposure of the standard contract.

          Both potential gains and losses are
          magnified before trading costs.
          This difference results from the
          contract multiplier, not from a
          different underlying index movement.

        </div>

      </div>

      <div className="mt-3 flex justify-end">

        <SourceLink href={RESEARCH.exness.url}>
          Official Contract Specifications
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   MARGIN EXAMPLE
========================================================= */

function MarginExample() {
  const items = [
    {
      title: "Index Price",
      value: "25,000",
      color: "text-[#102747]",
    },
    {
      title: "Position Size",
      value: "0.10 Lot",
      color: "text-[#102747]",
    },
    {
      title: "Notional Value",
      value: "$2,500",
      color: "text-[#176ac8]",
    },
    {
      title: "Required Margin",
      value: "$125",
      color: "text-amber-700",
    },
  ];

  return (
    <Panel
      title="Hypothetical Nasdaq Margin Calculation"
      icon={<Wallet size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {items.map((item) => (

          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
          >

            <div className="text-[10px] text-slate-500 sm:text-[13px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[20px] font-black tabular-nums sm:text-[26px] ${item.color}`}
            >
              {item.value}
            </div>

          </div>

        ))}

      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-white p-3 text-center">

        <div className="text-[11px] font-bold text-slate-500 sm:text-[12px]">

          Assuming a contract multiplier of 1
          and a 5% margin requirement.

        </div>

        <div
          dir="ltr"
          className="mt-2 text-[15px] font-black text-[#176ac8] sm:text-[21px]"
        >
          $2,500 × 5% = $125
        </div>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        Margin is an amount required to support
        an open position, not the maximum
        potential loss.

        Actual margin requirements may vary
        by broker, instrument, market conditions
        and regulatory entity.

      </div>

    </Panel>
  );
}

/* =========================================================
   TRADING COSTS
========================================================= */

function TradingCostCards() {
  const items = [
    {
      title: "Spreads",

      description:
        "The difference between bid and ask prices, which may widen during volatility.",

      icon: <ArrowLeftRight size={22} />,
    },
    {
      title: "Trading Commissions",

      description:
        "Potential execution charges applied per side or under another pricing model.",

      icon: <CircleDollarSign size={22} />,
    },
    {
      title: "Overnight Financing",

      description:
        "Potential funding costs for cash index CFDs held beyond the daily rollover.",

      icon: <Clock3 size={22} />,
    },
    {
      title: "Dividend Adjustments",

      description:
        "Potential cash adjustments reflecting dividends from index constituent companies.",

      icon: <Coins size={22} />,
    },
  ];

  return (
    <Panel
      title="Key Nasdaq Trading Costs and Adjustments"
      icon={<CircleDollarSign size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {items.map((item) => (

          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-10 sm:w-10">

                {item.icon}

              </span>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>

            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {item.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

function SpreadExample() {
  return (
    <Panel
      title="Nasdaq Spread Calculation Example"
      icon={<Calculator size={22} />}
    >

      <div
        dir="ltr"
        className="grid grid-cols-3 gap-1.5 sm:gap-3"
      >

        <div className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-4">

          <div className="text-[10px] font-black text-slate-600 sm:text-[13px]">
            Sell Price
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[16px] font-black tabular-nums text-rose-700 sm:text-[26px]"
          >
            25,000.0
          </div>

          <div className="text-[10px] text-slate-500">
            BID
          </div>

        </div>

        <div className="rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:p-4">

          <div className="text-[10px] font-black text-slate-600 sm:text-[13px]">
            Buy Price
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[16px] font-black tabular-nums text-emerald-700 sm:text-[26px]"
          >
            25,001.5
          </div>

          <div className="text-[10px] text-slate-500">
            ASK
          </div>

        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-2.5 text-center sm:p-4">

          <div className="text-[10px] font-black text-[#176ac8] sm:text-[13px]">
            Spread
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[17px] font-black text-[#176ac8] sm:text-[27px]"
          >
            1.5
          </div>

          <div className="text-[10px] text-[#176ac8]">
            Index Points
          </div>

        </div>

      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-white p-3 text-center">

        <div className="text-[11px] text-slate-500 sm:text-[12px]">
          Assuming a point value of $1
        </div>

        <div
          dir="ltr"
          className="mt-1 text-[16px] font-black text-[#176ac8] sm:text-[23px]"
        >
          1.5 × $1 = $1.50
        </div>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

        Prices are hypothetical.

        Some trading platforms express spreads in
        smaller pricing increments rather than full
        index points.

        Check the instrument's tick size, point
        definition and contract specifications.

      </div>

    </Panel>
  );
}

/* =========================================================
   MARKET DRIVERS
========================================================= */

const marketDrivers = [
  {
    title: "Federal Reserve Decisions",

    icon: <Landmark size={23} />,

    description:
      "Interest rate expectations influence financing costs and growth-stock valuations.",
  },
  {
    title: "Corporate Earnings",

    icon: <BarChart3 size={23} />,

    description:
      "Results and earnings guidance from major companies can influence index movements.",
  },
  {
    title: "US Inflation",

    icon: <Percent size={23} />,

    description:
      "Inflation surprises can alter monetary policy expectations and equity valuations.",
  },
  {
    title: "Treasury Yields",

    icon: <Activity size={23} />,

    description:
      "Changes in bond yields can affect equity valuations and future earnings assessments.",
  },
  {
    title: "Artificial Intelligence",

    icon: <Cpu size={23} />,

    description:
      "Spending on semiconductors and digital infrastructure affects technology-sector expectations.",
  },
  {
    title: "Employment and Growth",

    icon: <CalendarDays size={23} />,

    description:
      "US economic releases influence expectations for corporate demand, earnings and interest rates.",
  },
];

function MarketDrivers() {
  return (
    <Panel
      title="Major Factors Driving Nasdaq-100 Prices"
      icon={<TrendingUp size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3">

        {marketDrivers.map((item) => (

          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2.5">

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-11 sm:w-11">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {item.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

function EconomicCalendarCTA() {
  return (
    <div className="!my-5 flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-5">

      <div className="flex items-start gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">

          <CalendarDays size={25} />

        </div>

        <div>

          <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
            Follow Important US Economic Releases
          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px]">

            Track interest rate decisions, inflation,
            employment and other data affecting
            global financial markets.

          </div>

        </div>

      </div>

      <Link
        href={LINKS.economicCalendar}
        className="flex min-h-[43px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 py-2.5 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
      >

        Economic Calendar

        <ArrowRight size={17} />

      </Link>

    </div>
  );
}

/* =========================================================
   FEATURED BROKERS
========================================================= */

const brokerDescriptions: Record<string, string> = {
  exness:
    "Offers Nasdaq trading through USTEC and the amplified USTEC_x100 contract, subject to account and instrument specifications.",

  equiti:
    "Provides exposure to the US technology index through rolling index CFDs, subject to entity and account conditions.",

  "ultima-markets":
    "Offers Nasdaq trading under the NAS100 symbol alongside a range of global equity index instruments.",

  xs:
    "Provides Nasdaq exposure through the US100 symbol as part of its global index CFD offering.",
};

function NasdaqBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-r from-[#102747] to-[#284666] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <ChartCandlestick
            size={25}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">
            Forex Brokers Offering Nasdaq Trading
          </h3>

        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">

          Compare Nasdaq contract specifications,
          spreads and trading conditions across
          international forex brokers.

        </p>

      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeAccountUrl(
              broker.real_account_url
            );

          const instrument =
            brokerSymbols.find(
              (item) =>
                item.slug === broker.slug
            );

          return (

            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-2.5 shadow-sm sm:p-4"
            >

              <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex h-[65px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[105px] sm:w-full sm:flex-none lg:h-[120px]"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`${name} broker logo`}
                      loading="lazy"
                      className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
                      style={{
  transform:
    broker.slug === "exness"
      ? "scale(0.95)"
      : ["ultimamarkets", "ultima-markets"].includes(broker.slug)
        ? "scale(0.8)"
        : "scale(1.4)",
  transformOrigin: "center",
}}
                    />

                  ) : (

                    <span
                      dir="ltr"
                      className="text-center text-[19px] font-black text-[#102747]"
                    >
                      {name}
                    </span>

                  )}

                </Link>

                <div className="flex h-[46px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[55px] sm:w-full">

                  <span className="text-[17px] text-amber-500">
                    ★
                  </span>

                  <span
                    dir="ltr"
                    className="text-[19px] font-black text-[#176ac8] sm:text-[24px]"
                  >

                    {broker.rating !== null
                      ? Number(
                          broker.rating
                        ).toFixed(2)
                      : "—"}

                  </span>

                  <span
                    dir="ltr"
                    className="text-[10px] text-slate-500"
                  >
                    / 5
                  </span>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-3 hidden text-center text-[16px] font-black text-[#102747] sm:block"
              >
                {name}
              </div>

              {instrument && (

                <div className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#f5f8fc] px-2 py-2">

                  <span className="text-[10px] font-bold text-slate-500 sm:text-[11px]">
                    Nasdaq Symbol
                  </span>

                  <bdi
                    dir="ltr"
                    className="text-[12px] font-black text-[#176ac8] sm:text-[15px]"
                  >
                    {instrument.symbol}
                  </bdi>

                </div>

              )}

              <p className="!my-3 hidden flex-1 text-center text-[11px] leading-6 text-slate-600 sm:block sm:text-[12px]">

                {brokerDescriptions[broker.slug]}

              </p>

              <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-auto sm:grid-cols-1">

                {accountUrl && (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                  >
                    Open Account
                  </a>

                )}

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 ${
                    !accountUrl
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
                >
                  Broker Review
                </Link>

              </div>

            </div>

          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">

        The brokers displayed are selected from
        the Broker Alarab directory and do not
        represent a ranking of the best Nasdaq
        trading brokers.

        Broker Alarab may receive compensation
        through referral links.

        Contract specifications, fees, availability
        and regulatory protections vary by
        country and contracting entity.

      </div>

    </aside>
  );
}

/* =========================================================
   BROKER CHECKLIST
========================================================= */

function BrokerChecklist() {
  const items = [
    "Verify the broker's licence and contracting entity.",
    "Identify the Nasdaq symbol and underlying contract type.",
    "Review the point value and contract multiplier.",
    "Check spreads across different trading sessions.",
    "Review commissions and overnight financing charges.",
    "Understand margin requirements and position size limits.",
  ];

  return (
    <Panel
      title="Nasdaq Broker Comparison Checklist"
      icon={<ClipboardCheck size={22} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

        {items.map((item) => (

          <div
            key={item}
            className="flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white px-3 py-2.5 sm:py-3"
          >

            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0 text-[#176ac8]"
            />

            <span className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[13px]">
              {item}
            </span>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   TRADING RISK CARDS
========================================================= */

function TradingRiskCards() {
  const risks = [
    {
      title: "Price Volatility",

      description:
        "The index may experience sharp movements around economic releases and corporate earnings.",

      icon: <Activity size={22} />,
    },
    {
      title: "Leverage Risk",

      description:
        "Larger market exposure increases the financial impact of index price movements.",

      icon: <TrendingUp size={22} />,
    },
    {
      title: "Widening Spreads",

      description:
        "Execution costs may increase during market volatility or periods of lower liquidity.",

      icon: <ArrowLeftRight size={22} />,
    },
    {
      title: "Gaps and Slippage",

      description:
        "Execution prices may differ from requested prices during rapid market movements.",

      icon: <AlertTriangle size={22} />,
    },
  ];

  return (
    <Panel
      title="Key Risks of Trading the Nasdaq-100"
      icon={<AlertTriangle size={22} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">

        {risks.map((risk) => (

          <div
            key={risk.title}
            className="rounded-xl border border-amber-200 bg-amber-50/60 p-2.5 sm:p-4"
          >

            <div className="flex items-center gap-2">

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700 sm:h-10 sm:w-10">
                {risk.icon}
              </span>

              <div className="text-[11px] font-black leading-5 text-amber-800 sm:text-[14px]">
                {risk.title}
              </div>

            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {risk.description}
            </div>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What is the Nasdaq symbol on forex trading platforms?",

    answer:
      "Common broker symbols include NAS100, US100 and USTEC, while NDX is the official Nasdaq-100 benchmark symbol. Instrument names and contract specifications may vary between brokers, platforms and accounts.",
  },
  {
    question:
      "What is the Nasdaq symbol on Exness?",

    answer:
      "Exness uses USTEC for its standard Nasdaq-100 contract and also offers USTEC_x100 with a contract multiplier 100 times larger. Availability depends on the trading account and platform.",
  },
  {
    question:
      "Are NAS100 and US100 the same index?",

    answer:
      "Both symbols generally refer to instruments linked to the Nasdaq-100. However, pricing methods, contract sizes, point values, trading hours and fees may differ between brokers and instrument types.",
  },
  {
    question:
      "How much is one point worth on NAS100?",

    answer:
      "The value depends on position size and the contract multiplier. If one standard lot has a value of $1 per index point, a 0.10-lot position has a point value of $0.10. Contracts with different multipliers can have substantially different point values.",
  },
  {
    question:
      "What time does Nasdaq open in Malaysia and Indonesia?",

    answer:
      "During US daylight saving time, the regular Nasdaq stock market session opens at 21:30 in Malaysia and 20:30 in Jakarta. During US standard time, it opens at 22:30 in Malaysia and 21:30 in Jakarta. Index CFD trading hours may differ.",
  },
  {
    question:
      "Can I trade Nasdaq 100 on MetaTrader 4 and MetaTrader 5?",

    answer:
      "Many forex brokers offer Nasdaq-100 index CFDs through MT4 and MT5. Availability, symbol names and contract specifications depend on the broker and account type.",
  },
  {
    question:
      "How much money is required to trade NAS100?",

    answer:
      "Minimum position sizes and margin requirements vary by broker, contract specifications and leverage limits. A lower margin requirement does not necessarily mean lower risk or sufficient capital to withstand adverse price movements.",
  },
  {
    question:
      "What is the difference between trading Nasdaq 100 and individual technology stocks?",

    answer:
      "Nasdaq-100 instruments provide exposure to a group of companies within the index, while individual stocks are linked to one company's performance. Trading an index CFD does not provide ownership of the shares underlying the index.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function NasdaqTradingGuideENPage() {

  const brokers = await getArticleBrokers();

  const featuredBrokers =
    getFeaturedBrokers(brokers);

  return (
    <ArticleLayout

      language="en"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="Index Trading Guide"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={ARTICLE.heroAlt}

      heroImageCaption={ARTICLE.heroCaption}

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={
        <>

          <Paragraph>

            The Nasdaq-100 is one of the most
            widely followed equity benchmarks
            in global financial markets.

            Its performance reflects a group
            of major companies operating in
            technology, artificial intelligence,
            digital services and several
            other industries.

          </Paragraph>

          <Paragraph>

            International forex and CFD brokers
            provide Nasdaq-linked trading
            instruments under symbols such as{" "}

            <Strong>
              NAS100, US100 and USTEC
            </Strong>

            .

            Although these instruments commonly
            track the same benchmark, their
            lot sizes, contract multipliers,
            spreads and trading fees can
            differ significantly.

          </Paragraph>

          <Paragraph>

            This Broker Alarab guide explains
            how to trade the Nasdaq 100,
            identify the correct broker symbol,
            understand international trading
            hours, calculate position exposure
            and evaluate the costs and risks
            associated with index CFD trading.

          </Paragraph>

        </>
      }

    >

      {/* ===================================================
          01. WHAT IS NASDAQ 100?
      ==================================================== */}

      <ArticleSection
        id="what-is-nasdaq"
        eyebrow="Global Equity Indices"
        title="What Is the Nasdaq-100 Index?"
      >

        <Paragraph>

          The{" "}

          <Strong>Nasdaq-100 Index</Strong>

          {" "}is a major equity benchmark
          representing 100 of the largest
          non-financial companies listed
          on the Nasdaq Stock Market.

          Its official benchmark symbol is NDX.

          The index uses a modified market
          capitalisation weighting methodology,
          meaning that individual companies
          contribute differently to its movements
          according to their assigned weights.

        </Paragraph>

        <NasdaqOverview />

        <Paragraph>

          Although the Nasdaq-100 is strongly
          associated with technology companies,
          its constituents also operate across
          industries such as healthcare,
          communications, consumer services
          and electronic commerce.

        </Paragraph>

        <NasdaqCompanies />

        <Paragraph>

          Financial results from heavily
          weighted companies may influence
          the index more strongly than
          results from smaller constituents.

          Market participants therefore
          monitor corporate earnings,
          company guidance and broader
          economic conditions alongside
          traditional technical analysis.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          02. NASDAQ INDEX DIFFERENCES
      ==================================================== */}

      <ArticleSection
        id="nasdaq-index-differences"
        eyebrow="Understanding Nasdaq Indices"
        title="Nasdaq-100 vs Nasdaq Composite"
      >

        <Paragraph>

          The name Nasdaq can refer to
          the stock exchange itself or
          one of the equity indices
          associated with that exchange.

          Two frequently confused benchmarks
          are the Nasdaq-100 and the
          Nasdaq Composite.

        </Paragraph>

        <NasdaqIndexComparison />

        <Paragraph>

          When a forex broker lists an
          instrument as NAS100, US100
          or USTEC, it generally refers
          to a contract linked to the
          Nasdaq-100 rather than the
          broader Nasdaq Composite.

          The precise reference benchmark
          should be confirmed using the
          product specifications.

        </Paragraph>

        <SubHeading>
          Nasdaq-100 vs S&P 500
        </SubHeading>

        <Paragraph>

          The Nasdaq-100 focuses on leading
          non-financial Nasdaq-listed companies,
          while the S&P 500 represents a
          broader selection of large US
          companies across multiple industries.

          Consequently, the two benchmarks
          may respond differently to technology
          earnings, monetary policy changes
          and wider economic developments.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          03. NASDAQ TRADING SYMBOLS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-symbols"
        eyebrow="Trading Platform Symbols"
        title="What Is the Nasdaq Symbol on Forex Platforms?"
      >

        <Paragraph>

          There is no universal trading
          symbol for the Nasdaq-100 across
          all forex and CFD brokers.

          Brokers use different product names
          and symbols, even when their
          instruments reference the same
          underlying benchmark.

        </Paragraph>

        <BrokerSymbolsTable brokers={brokers} />

        <SubHeading>
          What is the difference between NAS100, US100 and USTEC?
        </SubHeading>

        <Paragraph>

          NAS100, US100 and USTEC commonly
          identify instruments linked to
          the Nasdaq-100.

          However, the actual products
          may differ in pricing methodology,
          contract multiplier, trading hours,
          spreads, financing costs and
          minimum order volumes.

          A single broker may also offer
          multiple Nasdaq instruments,
          including cash CFDs, futures-based
          CFDs and contracts with different
          multipliers.

        </Paragraph>

        <Note title="A matching symbol does not guarantee identical contract specifications">

          Two brokers may use the same
          Nasdaq symbol while assigning
          different contract sizes or
          trading conditions.

          Position sizes therefore cannot
          automatically be transferred
          between accounts or brokers
          without checking the relevant
          specifications.

        </Note>

      </ArticleSection>

      {/* ===================================================
          04. NASDAQ TRADING METHODS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-methods"
        eyebrow="Trading Instruments"
        title="Ways to Trade the Nasdaq 100"
      >

        <Paragraph>

          The Nasdaq-100 is an index rather
          than an individual security that
          can be purchased directly.

          Market participants gain exposure
          to its performance through
          instruments such as contracts
          for difference, exchange-traded
          futures and exchange-traded funds.

        </Paragraph>

        <TradingMethods />

        <SubHeading>
          Trading Nasdaq-100 CFDs
        </SubHeading>

        <Paragraph>

          Forex and CFD brokers provide
          contracts that allow exposure
          to Nasdaq index price movements
          without ownership of the
          underlying constituent shares.

          These instruments may involve
          leverage and can include
          trading spreads, commissions
          and overnight financing charges.

          Retail CFD leverage and availability
          vary by jurisdiction and the
          contracting regulatory entity.

        </Paragraph>

        <SubHeading>
          Trading Nasdaq-100 futures
        </SubHeading>

        <Paragraph>

          CME Group offers standardised
          exchange-traded futures contracts
          linked to the Nasdaq-100.

          The E-mini Nasdaq-100 contract
          uses the symbol NQ, while the
          Micro E-mini contract uses MNQ.

          Their contract multipliers and
          resulting point values differ.

        </Paragraph>

        <FuturesComparison />

        <SubHeading>
          Nasdaq-100 ETFs
        </SubHeading>

        <Paragraph>

          Exchange-traded funds designed
          to track the Nasdaq-100 include
          Invesco QQQ and QQQM.

          Purchasing shares of an ETF
          differs from opening a leveraged
          index CFD in terms of ownership,
          investment structure, financing,
          fees and risk exposure.

        </Paragraph>

        <Paragraph>

          The remainder of this guide
          focuses primarily on Nasdaq-100
          CFDs offered by international
          forex brokers.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          05. HOW TO TRADE NASDAQ
      ==================================================== */}

      <ArticleSection
        id="how-to-trade-nasdaq"
        eyebrow="Trading Platforms"
        title="How to Trade Nasdaq on MT4 and MT5"
      >

        <Paragraph>

          Nasdaq-linked instruments are
          generally listed under the
          indices or index CFD category
          within supported trading platforms.

          Depending on the broker, the
          instrument may not appear
          automatically in Market Watch
          when an account is first connected.

          Available instruments can be
          searched through the platform's
          symbol selection menu.

        </Paragraph>

        <MetaTraderSteps />

        <Paragraph>

          The symbol specification window
          provides important information,
          including contract size, minimum
          trading volume, price increments,
          margin settings, financing terms
          and trading sessions.

          The exact interface may differ
          between MetaTrader 4, MetaTrader 5
          and broker-specific platforms.

        </Paragraph>

        <TradeDirectionCards />

        <Paragraph>

          Buy and sell positions respond
          differently to changes in the
          underlying instrument's price.

          The resulting profit or loss
          depends on the entry and exit
          prices, position size, contract
          specifications and applicable
          trading costs.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. NASDAQ TRADING HOURS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-hours"
        eyebrow="Global Market Hours"
        title="Nasdaq 100 Trading Hours by Country"
      >

        <Paragraph>

          The regular Nasdaq stock market
          session runs from 9:30 AM to
          4:00 PM New York time.

          For traders in Asia, Europe,
          Australia and Africa, the
          equivalent local trading hours
          depend on their time zone and
          applicable daylight saving arrangements.

        </Paragraph>

        <NasdaqHours />

        <SubHeading>
          Can Nasdaq be traded outside regular market hours?
        </SubHeading>

        <Paragraph>

          The regular US equity session
          is only one part of the
          exchange's available trading schedule.

          Nasdaq's official schedule also
          describes a global trading session
          that, combined with its regular
          session, provides up to 23 hours
          of trading per day during the
          trading week.

          Access to extended sessions may
          differ depending on the broker,
          security and account arrangements.

        </Paragraph>

        <Paragraph>

          Nasdaq-linked CFDs can follow
          different schedules established
          by their providers.

          Trading availability may depend
          on the underlying pricing source,
          contract type, maintenance breaks
          and holiday conditions.

        </Paragraph>

        <Note title="Index CFD hours are not necessarily Nasdaq exchange hours">

          The ability to open or close a
          NAS100 or USTEC position depends
          on the broker's instrument-specific
          trading sessions.

          Check these conditions separately
          from the regular stock market
          opening and closing times.

        </Note>

        <Paragraph>

          For a broader overview of market
          schedules, see our guide to{" "}

          <InternalLink href={LINKS.usMarketHours}>
            US stock market trading hours
          </InternalLink>

          {" "}or use the{" "}

          <InternalLink href={LINKS.marketHours}>
            global market hours tool
          </InternalLink>

          {" "}to explore international
          trading sessions.

        </Paragraph>

        <Paragraph>

          The{" "}

          <InternalLink href={LINKS.newYorkSession}>
            New York forex session
          </InternalLink>

          {" "}also provides useful context
          for US economic releases and
          international market liquidity,
          although forex session hours
          and stock exchange hours
          are not identical.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          07. NASDAQ POINT VALUE AND LOT SIZE
      ==================================================== */}

      <ArticleSection
        id="nasdaq-point-value"
        eyebrow="Profit and Loss Calculations"
        title="How to Calculate Nasdaq Point Value and Lot Size"
      >

        <Paragraph>

          The financial result of a
          Nasdaq CFD position depends
          on both the number of index
          points moved and the monetary
          value of each point.

          The point value is determined
          by the position size, contract
          multiplier and settlement currency.

        </Paragraph>

        <PointValueFormula />

        <SubHeading>
          How much is 0.10 lot on NAS100?
        </SubHeading>

        <Paragraph>

          Consider a hypothetical index
          CFD where one standard lot has
          a value of $1 per index point.

          If the instrument increases
          by 100 points, the financial
          result will depend on the
          lot size and trade direction.

        </Paragraph>

        <NasdaqProfitExample />

        <SubHeading>
          Exness USTEC vs USTEC_x100
        </SubHeading>

        <Paragraph>

          Exness's published instrument
          specifications identify a standard
          Nasdaq-100 contract under the
          symbol USTEC with a contract
          size of 1.

          The broker also lists an amplified
          contract, USTEC_x100, with a
          contract size of 100.

          This demonstrates why traders
          should distinguish contract
          size from lot size, even when
          comparing instruments referencing
          the same index.

        </Paragraph>

        <ExnessContractComparison />

        <SubHeading>
          How much margin is required to trade Nasdaq?
        </SubHeading>

        <Paragraph>

          For a linear index CFD using
          notional-value-based margin
          calculations, position exposure
          can be calculated by multiplying
          the index price, lot size and
          contract multiplier.

          Required margin is then determined
          using the applicable margin rate,
          subject to the broker's actual
          calculation model.

        </Paragraph>

        <MarginExample />

        <Paragraph>

          Understanding required margin
          is particularly important when
          trading leveraged equity indices.

          See our guide explaining the{" "}

          <InternalLink href={LINKS.balanceMargin}>
            difference between account balance and free margin
          </InternalLink>

          {" "}for a more detailed explanation
          of how open positions affect
          account equity and available margin.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          08. NASDAQ TRADING COSTS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-costs"
        eyebrow="Trading Fees"
        title="Nasdaq Trading Costs and Fees Explained"
      >

        <Paragraph>

          Nasdaq CFD trading costs vary
          by broker, account type and
          instrument structure.

          Relevant expenses and financial
          adjustments may include spreads,
          execution commissions, overnight
          financing and dividend adjustments.

          The total cost of maintaining
          a position is therefore more
          informative than its advertised
          minimum spread alone.

        </Paragraph>

        <TradingCostCards />

        <SubHeading>
          How to calculate the Nasdaq spread
        </SubHeading>

        <Paragraph>

          The spread is the difference
          between the instrument's bid
          and ask prices.

          Its monetary cost depends on
          the price difference expressed
          in index points and the
          position's corresponding point value.

        </Paragraph>

        <SpreadExample />

        <Paragraph>

          Spreads may change according to
          market liquidity, economic releases,
          corporate earnings announcements
          and trading-session conditions.

          Our guides on{" "}

          <InternalLink href={LINKS.spread}>
            forex spreads
          </InternalLink>

          {" "}and{" "}

          <InternalLink href={LINKS.spreadTypes}>
            fixed versus variable spreads
          </InternalLink>

          {" "}explain how different spread
          pricing models affect trading costs.

        </Paragraph>

        <SubHeading>
          Nasdaq overnight financing charges
        </SubHeading>

        <Paragraph>

          Cash index CFDs may generate
          overnight financing adjustments
          when positions remain open
          beyond the broker's daily
          rollover time.

          Futures-based CFDs can use
          different pricing arrangements,
          with financing factors potentially
          reflected in the underlying
          forward price and separate
          expiry or rollover conditions.

        </Paragraph>

        <Paragraph>

          For an explanation of overnight
          trading costs, see our guide to{" "}

          <InternalLink href={LINKS.swapFees}>
            forex swap fees and their calculation
          </InternalLink>

          .

          Index CFD financing calculations
          may differ from those used for
          currency pairs.

        </Paragraph>

        <SubHeading>
          Nasdaq CFD dividend adjustments
        </SubHeading>

        <Paragraph>

          Some cash index CFD contracts
          include financial adjustments
          reflecting dividends distributed
          by companies within the
          underlying index.

          Depending on the contract terms,
          a long position may receive
          an adjustment while a short
          position may incur a deduction.

          These adjustments do not mean
          that the CFD trader owns the
          underlying company shares.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          09. MARKET DRIVERS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-price-factors"
        eyebrow="Financial Market Analysis"
        title="What Moves the Nasdaq-100 Index?"
      >

        <Paragraph>

          Nasdaq-100 performance reflects
          a combination of economic trends,
          corporate earnings, investor
          expectations and financial market
          conditions.

          Given the index's exposure to
          large technology and growth
          companies, changes in expectations
          for future profitability can
          have a substantial influence
          on its price movements.

        </Paragraph>

        <MarketDrivers />

        <SubHeading>
          How US interest rates affect the Nasdaq
        </SubHeading>

        <Paragraph>

          Higher interest rates can
          increase financing costs and
          the discount rates used to
          value future corporate earnings.

          These factors may place pressure
          on growth-stock valuations.

          Conversely, expectations of lower
          rates may support some growth
          companies, although the actual
          market reaction depends on why
          rates are changing and how
          earnings expectations respond.

        </Paragraph>

        <SubHeading>
          The relationship between Nasdaq and the US dollar
        </SubHeading>

        <Paragraph>

          US dollar movements can affect
          companies with substantial
          international revenues.

          They may also reflect changes
          in interest rate expectations,
          global capital flows and
          economic growth.

          However, Nasdaq and the US
          dollar do not have a fixed
          inverse relationship.

          For broader economic context,
          see our{" "}

          <InternalLink href={LINKS.usdForecast}>
            US dollar forecast for 2027
          </InternalLink>

          .

        </Paragraph>

        <EconomicCalendarCTA />

      </ArticleSection>

      {/* ===================================================
          10. NASDAQ TRADING BROKERS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-brokers"
        eyebrow="Index CFD Brokers"
        title="Forex Brokers Offering Nasdaq-100 Trading"
      >

        <Paragraph>

          Many international forex brokers
          offer index CFDs linked to
          the Nasdaq-100 through MetaTrader
          and proprietary trading platforms.

          Their trading conditions can
          differ in several areas, including
          contract multiplier, spreads,
          minimum order size, leverage,
          trading hours and execution policies.

          Product availability also varies
          according to local regulations
          and the broker's contracting entity.

        </Paragraph>

        <NasdaqBrokerShowcase
          brokers={featuredBrokers}
        />

        <SubHeading>
          How to compare Nasdaq trading brokers
        </SubHeading>

        <Paragraph>

          A broker offering a smaller
          advertised spread does not
          automatically have a lower
          overall trading cost.

          A meaningful comparison includes
          contract specifications, effective
          point values, execution commissions,
          overnight holding costs and
          margin requirements.

        </Paragraph>

        <BrokerChecklist />

        <Paragraph>

          Broker Alarab provides a{" "}

          <InternalLink href={LINKS.compare}>
            forex broker comparison tool
          </InternalLink>

          {" "}for exploring differences
          in account types, regulation,
          trading costs and platforms.

          You can also read our guide to{" "}

          <InternalLink href={LINKS.chooseBroker}>
            choosing a forex broker
          </InternalLink>

          {" "}for further information about
          evaluating brokerage services.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          11. NASDAQ TRADING RISKS
      ==================================================== */}

      <ArticleSection
        id="nasdaq-trading-risks"
        eyebrow="Trading Risk Management"
        title="What Are the Risks of Trading Nasdaq 100?"
      >

        <Paragraph>

          Although the Nasdaq-100 represents
          a group of companies rather
          than an individual stock, its
          price can still experience
          substantial short-term fluctuations.

          Leveraged index CFDs may amplify
          the financial impact of these
          movements on a trading account.

        </Paragraph>

        <TradingRiskCards />

        <Paragraph>

          Unexpected US interest rate
          decisions, inflation readings
          and earnings releases from
          major technology companies
          may lead to rapid changes
          in index prices.

          These conditions can also
          affect available liquidity,
          execution prices and margin
          requirements.

        </Paragraph>

        <Paragraph>

          Contract multipliers represent
          another important consideration.

          Trading the same nominal lot
          size on two different Nasdaq
          contracts does not necessarily
          produce the same market exposure
          or potential financial result.

        </Paragraph>

        <Note title="Required margin is not the maximum potential loss">

          The notional value of a leveraged
          index CFD may be substantially
          greater than the margin reserved
          for opening the position.

          Stop-loss orders may also be
          executed at different prices
          during gaps or rapid market movements.

          For further information, see our
          guide to{" "}

          <InternalLink href={LINKS.leverage}>
            high-leverage trading risks
          </InternalLink>

          .

        </Note>

      </ArticleSection>

      {/* ===================================================
          12. FREQUENTLY ASKED QUESTIONS
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Nasdaq 100 Trading FAQs"
      >

        <div className="!my-5 rounded-[15px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

          {FAQs.map((faq) => (

            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>

          ))}

        </div>

        <div className="!mt-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4">

          <div className="flex items-center gap-2">

            <Globe2
              size={19}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              Primary Reference Sources
            </div>

          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">

            <div className="rounded-lg border border-[#dce6ef] bg-white p-2.5 text-center">

              <SourceLink href={RESEARCH.nasdaq.url}>
                Official Nasdaq-100 Index
              </SourceLink>

            </div>

            <div className="rounded-lg border border-[#dce6ef] bg-white p-2.5 text-center">

              <SourceLink href={RESEARCH.tradingHours.url}>
                Nasdaq Trading Hours
              </SourceLink>

            </div>

            <div className="rounded-lg border border-[#dce6ef] bg-white p-2.5 text-center">

              <SourceLink href={RESEARCH.futures.url}>
                CME Futures Specifications
              </SourceLink>

            </div>

          </div>

        </div>

        <div className="!mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3 sm:p-4">

          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[14px]">
              Trading Risk Disclosure
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              Broker Alarab provides educational
              information and broker comparisons,
              not personalised investment advice.

              All calculations in this article
              are hypothetical examples.

              Actual contract specifications,
              pricing, account availability and
              fees may vary according to the
              broker, regulatory entity and
              market conditions.

              Leveraged index CFD trading
              involves substantial risk and
              may result in the loss of
              invested capital.

            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}