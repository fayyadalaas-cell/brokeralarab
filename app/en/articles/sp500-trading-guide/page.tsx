import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  ArrowLeftRight,
  BarChart3,
  Calculator,
  Clock3,
  CalendarDays,
  Globe2,
  Landmark,
  Layers,
  TrendingUp,
  TrendingDown,
  Wallet,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  DollarSign,
  ChartCandlestick,
  Info,
  Sun,
  Snowflake,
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
   ENGLISH ARTICLE
   S&P 500 TRADING GUIDE
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "sp500-trading-guide";
const HERO_IMAGE = "/articles/sp500-trading-guide.webp";

const CATEGORY = "Trading Guides";
const CATEGORY_HREF = "/en/articles/category/trading-guides";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title: "How to Trade the S&P 500",

  seoTitle: "S&P 500 Trading: Symbols, Costs & Lot Sizes",

  titleMain: "How to Trade the",

  titleHighlight: "S&P 500",

  shortTitle: "Trading the S&P 500",

  description:
    "Learn how to trade the S&P 500 online, understand US500 and SPX500 broker symbols, calculate lot sizes and point values, compare trading costs, and discover market hours and index brokers.",

  author: "Broker Alarab Research Team",

  subcategory: CATEGORY,

  articleType: "Index Trading Guide",

  breadcrumb: "Trading the S&P 500",

  published: "2026-12-22",

  modified: "2026-12-22",

  heroAlt:
    "Trading the S&P 500 stock market index online through electronic trading platforms and international financial markets",

  heroCaption:
    "The S&P 500 measures the performance of major US companies and serves as a benchmark for several types of financial instruments.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  indices: "/en/best-brokers/indices",

  brokers: "/en/brokers",

  compare: "/en/compare",

  nasdaq: "/en/articles/nasdaq-100-trading-guide",

  oil: "/en/articles/how-to-trade-oil-online",

  newYork: "/en/articles/new-york-forex-session",

  marketHours: "/en/tools/market-hours",

  economicCalendar: "/en/tools/economic-calendar",

  marginCalculator: "/en/tools/margin-calculator",

  profitCalculator: "/en/tools/profit-calculator",

  highLeverage: "/en/articles/high-leverage-trading-risks",

  swapFees: "/en/articles/forex-swap-fees-calculation",

  spread: "/en/learn-trading/spread",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",

  balanceMargin:
    "/en/articles/forex-balance-vs-free-margin",

  fixedVariableSpread:
    "/en/articles/fixed-vs-variable-spread",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title: "S&P Dow Jones Indices – S&P 500 Index",
    url: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/",
  },
  {
    title: "NYSE – Official Trading Hours",
    url: "https://www.nyse.com/trade/hours-calendars",
  },
  {
    title: "CME Group – S&P 500 Futures",
    url: "https://www.cmegroup.com/markets/equities/sp/sandp-futures.html",
  },
];

const brokerSymbols = [
  {
    name: "Exness",
    symbols: ["US500", "US500_x100"],
    href: "https://get.exness.help/hc/en-us/articles/17854383867548",
  },
  {
    name: "Equiti",
    symbols: ["US500 Roll"],
    href: "https://www.equiti.com/jo-en/products/indices/",
  },
  {
    name: "XS",
    symbols: ["US500"],
    href: "https://www.xs.com/en/markets/indices/",
  },
  {
    name: "Tickmill",
    symbols: ["US500"],
    href: "https://www.tickmill.com/instruments/us500",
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
    "S&P 500",
    "Index Trading",
    "US500",
    "Stock Market Indices",
    "CFD Trading",
  ],

  keywords: [
    "how to trade the S&P 500",
    "S&P 500 trading",
    "US500 trading",
    "SPX500 trading",
    "S&P 500 CFD trading",
    "S&P 500 symbol in MT4",
    "S&P 500 symbol in MT5",
    "US500 lot size",
    "S&P 500 point value",
    "US500 contract size",
    "S&P 500 trading hours",
    "S&P 500 market opening time",
    "US500 spread",
    "S&P 500 trading fees",
    "S&P 500 margin requirements",
    "best S&P 500 brokers",
    "how to trade US indices",
    "S&P 500 vs Nasdaq 100",
  ],

  about: [
    {
      "@type": "Thing",
      name: "S&P 500 Index",
    },
    {
      "@type": "Thing",
      name: "Index Trading",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "United States Stock Market",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
  ],

  sources,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-sp500",
    label: "What Is the S&P 500?",
  },
  {
    id: "trading-methods",
    label: "Ways to Trade the S&P 500",
  },
  {
    id: "trading-symbol",
    label: "S&P 500 Trading Symbols",
  },
  {
    id: "best-brokers",
    label: "S&P 500 Trading Brokers",
  },
  {
    id: "how-to-trade",
    label: "How to Trade the S&P 500",
  },
  {
    id: "lot-size",
    label: "Lot Sizes and Point Values",
  },
  {
    id: "trading-costs",
    label: "Trading Costs and Fees",
  },
  {
    id: "trading-hours",
    label: "S&P 500 Trading Hours",
  },
  {
    id: "market-factors",
    label: "What Moves the S&P 500?",
  },
  {
    id: "index-comparison",
    label: "S&P 500 vs Nasdaq 100 vs Dow Jones",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type BrokerRow = Record<string, any>;

type IndexBroker = {
  id: number | string;
  name: string;
  slug: string | null;
  logo: string | null;
  rating: number | string | null;
  platforms: unknown;
  accountUrl: string | null;
  indexScore: number;
};

/* =========================================================
   BROKER DATA HELPERS
========================================================= */

function getBrokerName(broker: BrokerRow) {
  return (
    broker.name_en ||
    broker.name ||
    broker.title ||
    broker.broker_name ||
    broker.slug ||
    `Broker ${broker.id}`
  );
}

function getBrokerSlug(broker: BrokerRow) {
  return broker.slug || broker.broker_slug || null;
}

function getBrokerLogo(broker: BrokerRow) {
  return broker.logo || broker.logo_url || broker.image || null;
}

function getBrokerRating(broker: BrokerRow) {
  return (
    broker.rating ??
    broker.score ??
    broker.overall_rating ??
    null
  );
}

function getBrokerAccountUrl(broker: BrokerRow) {
  return (
    broker.real_account_url ||
    broker.account_url ||
    broker.website_url ||
    null
  );
}

function getMinimumDeposit(broker: BrokerRow) {
  return (
    broker.min_deposit ??
    broker.minimum_deposit ??
    broker.deposit_min ??
    null
  );
}

function getPlatforms(broker: BrokerRow) {
  return (
    broker.platforms ??
    broker.trading_platforms ??
    broker.platform ??
    null
  );
}

function getTradingAssets(broker: BrokerRow) {
  return (
    broker.trading_assets ??
    broker.assets ??
    broker.instruments ??
    null
  );
}

function getIslamicAccount(broker: BrokerRow) {
  return (
    broker.islamic_en ??
    broker.islamic_account ??
    broker.islamic ??
    broker.islamic_ar ??
    null
  );
}

function getRegulation(broker: BrokerRow) {
  return (
    broker.regulation ??
    broker.regulations ??
    broker.licenses ??
    null
  );
}

function normalizeText(value: unknown) {
  if (value === null || value === undefined) {
    return "";
  }

  if (Array.isArray(value)) {
    return value.join(" ").toLowerCase();
  }

  if (typeof value === "object") {
    return JSON.stringify(value).toLowerCase();
  }

  return String(value).toLowerCase();
}

function supportsIndices(broker: BrokerRow) {
  const assets = normalizeText(
    getTradingAssets(broker)
  );

  return (
    assets.includes("index") ||
    assets.includes("indices") ||
    assets.includes("index cfd") ||
    assets.includes("index cfds") ||
    assets.includes("indices cfd") ||
    assets.includes("indices cfds") ||
    assets.includes("مؤشر") ||
    assets.includes("مؤشرات") ||
    assets.includes("المؤشرات")
  );
}

function hasIslamicAccount(value: unknown) {
  if (typeof value === "boolean") {
    return value;
  }

  const normalized = normalizeText(value);

  if (!normalized) {
    return false;
  }

  return (
    normalized.includes("yes") ||
    normalized.includes("available") ||
    normalized.includes("swap-free") ||
    normalized.includes("swap free") ||
    normalized.includes("islamic") ||
    normalized.includes("متاح") ||
    normalized.includes("نعم") ||
    normalized.includes("إسلامي") ||
    normalized.includes("اسلامي")
  );
}

/* =========================================================
   INDEX BROKER RANKING
   ENGLISH INDEX DIRECTORY
========================================================= */

function calculateIndexScore(broker: BrokerRow) {
  let score = 0;

  const rating = Number(getBrokerRating(broker));

  if (Number.isFinite(rating)) {
    score += rating * 10;
  }

  if (getPlatforms(broker)) {
    score += 4;
  }

  if (getRegulation(broker)) {
    score += 4;
  }

  if (getMinimumDeposit(broker) !== null) {
    score += 2;
  }

  if (hasIslamicAccount(getIslamicAccount(broker))) {
    score += 2;
  }

  return score;
}

/* =========================================================
   LOAD TOP THREE INDEX BROKERS
========================================================= */

async function getIndexBrokers(): Promise<IndexBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("*")
      .eq("publication_status", "published");

    if (error) {
      console.error(
        "[S&P 500 Article EN] Brokers:",
        error.message
      );

      return [];
    }

    return ((data ?? []) as BrokerRow[])
      .filter((broker) => supportsIndices(broker))
      .map((broker) => ({
        id: broker.id,

        name: getBrokerName(broker),

        slug: getBrokerSlug(broker),

        logo: getBrokerLogo(broker),

        rating: getBrokerRating(broker),

        platforms: getPlatforms(broker),

        accountUrl: getBrokerAccountUrl(broker),

        indexScore: calculateIndexScore(broker),
      }))
      .sort((a, b) => {
        if (b.indexScore !== a.indexScore) {
          return b.indexScore - a.indexScore;
        }

        return (
          (Number(b.rating) || 0) -
          (Number(a.rating) || 0)
        );
      })
      .slice(0, 3);
  } catch (error) {
    console.error(
      "[S&P 500 Article EN] Broker loading:",
      error
    );

    return [];
  }
}

function formatRating(value: number | string | null) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "—";
  }

  const rating = Number(value);

  return Number.isFinite(rating)
    ? rating.toFixed(2)
    : "—";
}

function getPlatformNames(value: unknown) {
  const normalized = normalizeText(value);

  const platforms: string[] = [];

  if (
    normalized.includes("mt4") ||
    normalized.includes("metatrader 4")
  ) {
    platforms.push("MT4");
  }

  if (
    normalized.includes("mt5") ||
    normalized.includes("metatrader 5")
  ) {
    platforms.push("MT5");
  }

  if (normalized.includes("ctrader")) {
    platforms.push("cTrader");
  }

  if (
    normalized.includes("tradingview") ||
    normalized.includes("trading view")
  ) {
    platforms.push("TradingView");
  }

  return platforms;
}

/* =========================================================
   INTERNAL LINKS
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
      className="inline-flex items-center gap-1.5 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink size={12} className="shrink-0" />
    </a>
  );
}

/* =========================================================
   COMMON VISUAL COMPONENTS
========================================================= */

function VisualPanel({
  title,
  icon,
  children,
  footer,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div
      dir="ltr"
      className="my-6 overflow-hidden rounded-[16px] border border-[#dce5ee] bg-[#f3f7fa] sm:my-8"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e4bd68]">
          {icon}
        </div>

        <div className="min-w-0 text-[13px] font-black !leading-6 !text-white sm:text-[16px]">
          {title}
        </div>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footer && (
        <div className="border-t border-[#e1e8ef] px-3 py-2.5 text-[10px] leading-5 text-slate-500 sm:px-4 sm:text-[11px]">
          {footer}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   INDEX OVERVIEW
========================================================= */

function IndexOverview() {
  const items = [
    {
      label: "Index companies",
      value: "500",
      description: "Leading US companies",
      icon: <Landmark size={21} />,
      color: "bg-blue-50 text-[#176ac8]",
    },
    {
      label: "Market coverage",
      value: "≈80%",
      description: "Of available market cap",
      icon: <BarChart3 size={21} />,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Reference currency",
      value: "USD",
      description: "US dollar",
      icon: <DollarSign size={21} />,
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "Reference symbol",
      value: "SPX",
      description: "Common index ticker",
      icon: <ChartCandlestick size={21} />,
      color: "bg-indigo-50 text-indigo-700",
    },
  ];

  return (
    <VisualPanel
      title="S&P 500 Index at a Glance"
      icon={<BarChart3 size={22} />}
      footer="Source: S&P Dow Jones Indices and index reference data."
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-[#dce5ee] bg-white p-3 text-center sm:p-4"
          >
            <div
              className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg ${item.color}`}
            >
              {item.icon}
            </div>

            <div className="text-[21px] font-black text-[#102747] sm:text-[29px]">
              {item.value}
            </div>

            <div className="mt-1 text-[11px] font-bold text-slate-800 sm:text-[13px]">
              {item.label}
            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[11px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MARKET CAPITALIZATION WEIGHTING
========================================================= */

function WeightingExample() {
  return (
    <VisualPanel
      title="How Company Weighting Affects the Index"
      icon={<Layers size={22} />}
      footer="Hypothetical example for illustration. These are not actual constituent weights."
    >
      <div className="grid grid-cols-2 gap-3">
        {[
          {
            name: "Company A",
            weight: "6%",
            move: "+10%",
            impact: "+0.60%",
            width: "80%",
            color: "bg-[#176ac8]",
          },
          {
            name: "Company B",
            weight: "1%",
            move: "+10%",
            impact: "+0.10%",
            width: "14%",
            color: "bg-emerald-500",
          },
        ].map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-[#dce5ee] bg-white p-3 sm:p-4"
          >
            <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
              {item.name}
            </div>

            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: item.width }}
              />
            </div>

            <div className="mt-3 space-y-2 text-[11px] sm:text-[13px]">
              <div className="flex items-center justify-between gap-1">
                <span>Index weight</span>
                <b>{item.weight}</b>
              </div>

              <div className="flex items-center justify-between gap-1">
                <span>Share price rise</span>
                <b className="text-emerald-700">
                  {item.move}
                </b>
              </div>
            </div>

            <div className="mt-3 rounded-lg bg-[#eef5fc] p-2 text-center">
              <div className="text-[10px] text-slate-500">
                Contribution to index return
              </div>

              <div className="text-[19px] font-black text-[#176ac8] sm:text-[24px]">
                {item.impact}
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TRADING METHODS
========================================================= */

const tradingMethods = [
  {
    title: "Contracts for Difference",
    symbol: "CFDs",
    icon: <ArrowLeftRight size={23} />,
    description:
      "Trade price movements without owning the underlying constituent shares.",
    features: [
      "Long and short positions",
      "Margin and leveraged exposure",
      "Broker-specific contract terms",
    ],
    theme: "border-blue-100 bg-blue-50",
    color: "text-[#176ac8]",
  },
  {
    title: "Exchange-Traded Funds",
    symbol: "ETFs",
    icon: <Layers size={23} />,
    description:
      "Purchase shares in a fund designed to track the performance of the index.",
    features: [
      "Ownership of fund shares",
      "Ongoing fund expenses",
      "Potential long-term exposure",
    ],
    theme: "border-emerald-100 bg-emerald-50",
    color: "text-emerald-700",
  },
  {
    title: "Index Futures",
    symbol: "Futures",
    icon: <CalendarDays size={23} />,
    description:
      "Exchange-traded derivatives with standardized specifications and expiry dates.",
    features: [
      "Standardized contract sizes",
      "Expiry and settlement dates",
      "Futures margin requirements",
    ],
    theme: "border-amber-100 bg-amber-50",
    color: "text-amber-700",
  },
];

function TradingMethods() {
  return (
    <VisualPanel
      title="Common Ways to Access the S&P 500"
      icon={<Layers size={22} />}
    >
      <div className="grid gap-2.5 md:grid-cols-3">
        {tradingMethods.map((item) => (
          <div
            key={item.symbol}
            className={`rounded-xl border p-3 sm:p-4 ${item.theme}`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white ${item.color}`}
              >
                {item.icon}
              </div>

              <div className="min-w-0">
                <div className={`text-[14px] font-black ${item.color}`}>
                  {item.title}
                </div>

                <div className="text-[11px] font-bold text-slate-600">
                  {item.symbol}
                </div>
              </div>
            </div>

            <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {item.description}
            </div>

            <div className="mt-3 space-y-1.5">
              {item.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-1.5 text-[11px] leading-5 text-slate-700"
                >
                  <CheckCircle2
                    size={14}
                    className={`shrink-0 ${item.color}`}
                  />

                  {feature}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   PLATFORM SYMBOLS
========================================================= */

function SymbolCards() {
  const symbols = [
    {
      symbol: "S&P 500",
      label: "Official index name",
    },
    {
      symbol: "SPX",
      label: "Common reference ticker",
    },
    {
      symbol: "US500",
      label: "Widely used broker symbol",
    },
    {
      symbol: "SPX500",
      label: "Alternative trading symbol",
    },
  ];

  return (
    <div className="my-5 grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
      {symbols.map((item) => (
        <div
          key={item.symbol}
          className="rounded-xl border border-[#dce5ee] bg-[#f3f7fc] p-3 text-center sm:p-4"
        >
          <div className="text-[19px] font-black text-[#176ac8] sm:text-[23px]">
            {item.symbol}
          </div>

          <div className="mt-1 text-[10px] font-medium leading-5 text-slate-600 sm:text-[12px]">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function BrokerSymbolTable() {
  return (
    <VisualPanel
      title="S&P 500 Symbols Used by Trading Brokers"
      icon={<ChartCandlestick size={21} />}
      footer="Symbols and suffixes may differ by account, platform and legal entity. Official instrument pages were reviewed on 22 December 2026."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ee] bg-white">
        <table className="w-full table-fixed border-collapse text-[10px] sm:text-[13px]">
          <thead className="bg-[#e7eff8]">
            <tr>
              <th className="w-[29%] px-2 py-3 text-left font-black text-[#102747] sm:px-4">
                Broker
              </th>

              <th className="w-[45%] px-1 py-3 text-center font-black text-[#102747]">
                Trading Symbol
              </th>

              <th className="w-[26%] px-1 py-3 text-center font-black text-[#102747]">
                Specifications
              </th>
            </tr>
          </thead>

          <tbody>
            {brokerSymbols.map((broker, index) => (
              <tr
                key={broker.name}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f9fc]"
                }`}
              >
                <td className="px-2 py-3 font-black text-[#102747] sm:px-4">
                  {broker.name}
                </td>

                <td className="px-1 py-2.5 text-center">
                  <div className="flex flex-wrap justify-center gap-1">
                    {broker.symbols.map((symbol) => (
                      <span
                        key={symbol}
                        className="rounded-md bg-blue-50 px-1.5 py-1 text-[10px] font-black text-[#176ac8] sm:px-2 sm:text-[12px]"
                      >
                        {symbol}
                      </span>
                    ))}
                  </div>
                </td>

                <td className="px-1 py-3 text-center">
                  <SourceLink href={broker.href}>
                    Source
                  </SourceLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   BROKER LOGOS
   EXNESS AND ULTIMA SIZE CONTROL
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: IndexBroker;
}) {
  const normalized = `${broker.slug || ""} ${broker.name}`
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  const isExness = normalized.includes("exness");

  const isUltima = normalized.includes("ultima");

  const logoClass = isExness
    ? "!h-[52px] !w-[138px] sm:!h-[58px] sm:!w-[146px]"
    : isUltima
      ? "!h-[72px] !w-[85px] sm:!h-[78px] sm:!w-[100px]"
      : "!h-[76px] !w-[175px] sm:!h-[85px] sm:!w-[195px]";

  return (
    <div className="flex h-[83px] min-w-0 items-center justify-center overflow-hidden sm:h-[102px]">
      {broker.logo ? (
        <img
          src={broker.logo}
          alt={`${broker.name} logo`}
          loading="lazy"
          className={`!m-0 !block !max-h-full !max-w-full !rounded-none object-contain ${logoClass}`}
        />
      ) : (
        <span className="text-center text-[17px] font-black text-[#102747]">
          {broker.name}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   DYNAMIC BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: IndexBroker[];
}) {
  if (!brokers.length) {
    return (
      <div className="my-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <InternalLink href={LINKS.indices}>
          Explore index brokers and trading account specifications
        </InternalLink>
      </div>
    );
  }

  const gridClass =
    brokers.length === 3
      ? "md:grid-cols-3"
      : brokers.length === 2
        ? "md:grid-cols-2"
        : "md:grid-cols-1";

  return (
    <div
      dir="ltr"
      className="my-6 overflow-hidden rounded-[17px] border border-[#dce5ee] bg-[#f3f7fa] sm:my-8"
    >
      <div className="bg-gradient-to-r from-[#102747] to-[#294762] p-4 sm:p-5">
        <div className="flex items-center gap-2.5">
          <BarChart3
            size={25}
            className="shrink-0 text-[#e5bd68]"
          />

          <div className="text-[15px] font-black !text-white sm:text-[21px]">
            US Index Trading Brokers
          </div>
        </div>

        <div className="mt-2 text-[11px] leading-6 text-slate-200 sm:text-[12px]">
          Compare broker ratings, trading platforms and
          index contract conditions.
        </div>
      </div>

      <div
        className={`grid grid-cols-1 gap-2.5 p-3 sm:p-4 ${gridClass}`}
      >
        {brokers.map((broker) => {
          const platforms = getPlatformNames(
            broker.platforms
          );

          const rating = formatRating(broker.rating);

          return (
            <div
              key={broker.id}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce5ee] bg-white p-3 shadow-sm sm:p-4"
            >
              <div className="flex items-center gap-3 md:flex-col md:gap-2">
                <div className="min-w-0 flex-1 md:w-full">
                  <BrokerLogo broker={broker} />
                </div>

                <div className="flex min-h-[58px] w-[86px] shrink-0 flex-col items-center justify-center rounded-lg border border-blue-100 bg-[#eaf3fc] px-2 py-2 text-center md:w-full">
                  <div className="flex items-center justify-center gap-1 text-[21px] font-black leading-none text-[#176ac8]">
                    {rating}

                    {rating !== "—" && (
                      <span className="text-[14px] text-amber-500">
                        ★
                      </span>
                    )}
                  </div>

                  <div className="mt-1 text-[9px] text-slate-500">
                    Out of 5
                  </div>
                </div>
              </div>

              <div className="mt-2 text-center text-[13px] font-black text-[#102747] sm:text-[15px]">
                {broker.name}
              </div>

              {platforms.length > 0 && (
                <div className="mt-2 flex flex-wrap justify-center gap-1">
                  {platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md bg-[#f1f5f9] px-2 py-1 text-[10px] font-bold text-[#176ac8]"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              )}

              <div className="hidden flex-1 py-3 text-center text-[11px] leading-6 text-slate-500 md:block">
                Review index contract specifications,
                spreads, margin requirements and account
                conditions.
              </div>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-3 md:grid-cols-1">
                {broker.accountUrl && (
                  <a
                    href={broker.accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="flex min-h-[40px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[12px]"
                  >
                    Open Account
                  </a>
                )}

                {broker.slug && (
                  <Link
                    href={`/en/brokers/${broker.slug}`}
                    className="flex min-h-[40px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[12px]"
                  >
                    Broker Review
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-[#dce5ee] bg-white p-3 text-center sm:p-4">
        <Link
          href={LINKS.indices}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#edf4fc] px-4 py-2.5 text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:text-[13px]"
        >
          Compare All Index Brokers

          <ArrowRight size={15} />
        </Link>

        <div className="mt-2.5 text-[9px] leading-5 text-slate-500 sm:text-[10px]">
          Brokers are displayed using the index broker
          directory ranking. Broker Alarab may receive
          compensation from referral links. Verify S&P 500
          availability and local eligibility with the relevant
          regulated entity.
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   TRADING STEPS
========================================================= */

const tradingSteps = [
  {
    title: "Verify the Trading Broker",
    description:
      "Check regulation, the relevant legal entity and whether index trading is available in your country.",
    icon: <ShieldCheck size={22} />,
  },
  {
    title: "Check Account and Platform",
    description:
      "Confirm that your selected platform and account type include the required index instrument.",
    icon: <Layers size={22} />,
  },
  {
    title: "Find the Index Symbol",
    description:
      "Search for US500, SPX500 or the alternative symbol used by the broker.",
    icon: <ChartCandlestick size={22} />,
  },
  {
    title: "Review Contract Specifications",
    description:
      "Check contract size, point value, spread, margin and overnight financing.",
    icon: <Calculator size={22} />,
  },
  {
    title: "Calculate Position Exposure",
    description:
      "Understand the notional position value and potential losses associated with the trade size.",
    icon: <Wallet size={22} />,
  },
  {
    title: "Test Trading Orders",
    description:
      "Use a demo account to understand buy and sell orders, stop-loss orders and execution.",
    icon: <CheckCircle2 size={22} />,
  },
];

function TradingSteps() {
  return (
    <VisualPanel
      title="How S&P 500 Trading Works: Six Steps"
      icon={<CheckCircle2 size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3">
        {tradingSteps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-xl border border-[#dce5ee] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                {step.icon}
              </div>

              <div className="min-w-0 flex-1 text-[12px] font-black text-[#102747] sm:text-[14px]">
                {step.title}
              </div>

              <span className="text-[12px] font-black text-[#176ac8] sm:text-[14px]">
                {index + 1}
              </span>
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   BUY AND SELL EXAMPLES
========================================================= */

function BuySellExample() {
  return (
    <VisualPanel
      title="US500 Buy and Sell Trade Examples"
      icon={<ArrowLeftRight size={22} />}
      footer="Hypothetical examples before trading costs, assuming an index point value of $1 for the position."
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {[
          {
            title: "Long Position",
            direction: "BUY",
            entry: "6,000",
            exit: "6,050",
            result: "+$50",
            loss: "A 50-point decline would produce a $50 gross loss.",
            icon: <TrendingUp size={24} />,
            theme: "border-emerald-100 bg-emerald-50",
            color: "text-emerald-700",
          },
          {
            title: "Short Position",
            direction: "SELL",
            entry: "6,000",
            exit: "5,950",
            result: "+$50",
            loss: "A 50-point increase would produce a $50 gross loss.",
            icon: <TrendingDown size={24} />,
            theme: "border-red-100 bg-red-50",
            color: "text-red-700",
          },
        ].map((item) => (
          <div
            key={item.direction}
            className={`min-w-0 rounded-xl border p-3 sm:p-4 ${item.theme}`}
          >
            <div className={`flex items-center gap-2 ${item.color}`}>
              <div className="shrink-0">
                {item.icon}
              </div>

              <div>
                <div className="text-[12px] font-black sm:text-[15px]">
                  {item.title}
                </div>

                <div className="text-[10px] font-bold">
                  {item.direction}
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <div className="rounded-md bg-white p-2 text-center">
                <div className="text-[10px] text-slate-500">
                  Entry
                </div>

                <div className="text-[14px] font-black text-[#102747] sm:text-[20px]">
                  {item.entry}
                </div>
              </div>

              <div className="rounded-md bg-white p-2 text-center">
                <div className="text-[10px] text-slate-500">
                  Exit
                </div>

                <div className="text-[14px] font-black text-[#102747] sm:text-[20px]">
                  {item.exit}
                </div>
              </div>
            </div>

            <div className="mt-3 text-center">
              <div className="text-[10px] text-slate-500">
                Gross profit
              </div>

              <div className="text-[24px] font-black text-emerald-700 sm:text-[30px]">
                {item.result}
              </div>
            </div>

            <div className="mt-2 text-center text-[10px] leading-5 text-slate-600 sm:text-[11px]">
              {item.loss}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   LOT SIZE AND POINT VALUE
========================================================= */

const lotExamples = [
  {
    lot: "0.01",
    point: "$0.01",
    movement: "$0.50",
  },
  {
    lot: "0.10",
    point: "$0.10",
    movement: "$5",
  },
  {
    lot: "0.50",
    point: "$0.50",
    movement: "$25",
  },
  {
    lot: "1.00",
    point: "$1.00",
    movement: "$50",
  },
  {
    lot: "2.00",
    point: "$2.00",
    movement: "$100",
  },
];

function LotValueTable() {
  return (
    <VisualPanel
      title="S&P 500 Lot Sizes and Point Values"
      icon={<Calculator size={22} />}
      footer="Hypothetical calculation based on a contract multiplier of $1 per full index point per standard lot. Minimum trade sizes and contract multipliers vary between brokers."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ee] bg-white">
        <table className="w-full table-fixed border-collapse text-[11px] sm:text-[13px]">
          <thead className="bg-[#e7eff8]">
            <tr>
              <th className="px-1.5 py-3 text-center font-black text-[#102747]">
                Lot Size
              </th>

              <th className="px-1.5 py-3 text-center font-black text-[#102747]">
                Point Value
              </th>

              <th className="px-1.5 py-3 text-center font-black text-[#102747]">
                50-Point Move
              </th>
            </tr>
          </thead>

          <tbody>
            {lotExamples.map((row, index) => (
              <tr
                key={row.lot}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f9fc]"
                }`}
              >
                <td className="px-1 py-3 text-center font-bold text-[#102747]">
                  {row.lot}
                </td>

                <td className="px-1 py-3 text-center font-black text-[#176ac8]">
                  {row.point}
                </td>

                <td className="px-1 py-3 text-center font-black text-[#176ac8]">
                  {row.movement}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   CONTRACT SIZE EXAMPLE
========================================================= */

function ContractSizeExample() {
  return (
    <VisualPanel
      title="Why Two S&P 500 Contracts Can Produce Different Results"
      icon={<Calculator size={22} />}
      footer="Educational example comparing two hypothetical contracts, each using 0.10 lots and a 20-point market move."
    >
      <div className="grid grid-cols-2 gap-2.5">
        {[
          {
            title: "Contract A",
            multiplier: "1",
            pointValue: "$0.10",
            result: "$2",
          },
          {
            title: "Contract B",
            multiplier: "100",
            pointValue: "$10",
            result: "$200",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-[#dce5ee] bg-white p-3 sm:p-4"
          >
            <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
              {item.title}
            </div>

            <div className="mt-3 space-y-2 text-[11px] text-slate-600 sm:text-[13px]">
              <div className="flex justify-between gap-1">
                <span>Contract multiplier</span>
                <b>{item.multiplier}</b>
              </div>

              <div className="flex justify-between gap-1">
                <span>Point value</span>
                <b>{item.pointValue}</b>
              </div>
            </div>

            <div className="mt-3 rounded-lg bg-[#edf4fc] p-2.5 text-center">
              <div className="text-[10px] text-slate-500">
                Value of a 20-point move
              </div>

              <div className="text-[23px] font-black text-[#176ac8] sm:text-[28px]">
                {item.result}
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MARGIN EXAMPLE
========================================================= */

function MarginExample() {
  const metrics = [
    {
      title: "Index Price",
      value: "6,000",
    },
    {
      title: "Position Size",
      value: "0.50 Lot",
    },
    {
      title: "Notional Exposure",
      value: "$3,000",
    },
    {
      title: "Required Margin",
      value: "$150",
    },
  ];

  return (
    <VisualPanel
      title="US500 Margin Calculation Example"
      icon={<Wallet size={22} />}
      footer="Hypothetical example assuming a contract multiplier of 1 and a margin requirement of 5% of the position's notional value."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {metrics.map((metric, i) => (
          <div
            key={metric.title}
            className={`rounded-xl border p-3 text-center sm:p-4 ${
              i === 3
                ? "border-emerald-100 bg-emerald-50"
                : "border-[#dce5ee] bg-white"
            }`}
          >
            <div className="text-[10px] font-bold text-slate-600 sm:text-[12px]">
              {metric.title}
            </div>

            <div className={`mt-2 text-[19px] font-black sm:text-[27px] ${
              i === 3
                ? "text-emerald-700"
                : "text-[#176ac8]"
            }`}>
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-blue-100 bg-white px-3 py-3 text-center text-[14px] font-black text-[#176ac8] sm:text-[18px]">
        6,000 × 0.50 × 1 × 5% = $150
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TRADING COSTS
========================================================= */

const tradingCosts = [
  {
    title: "Spread",
    english: "Bid/Ask Difference",
    description:
      "The difference between the quoted buying and selling prices.",
    icon: <ArrowLeftRight size={20} />,
  },
  {
    title: "Commission",
    english: "Trading Fees",
    description:
      "Separate fees that may apply when opening or closing a position.",
    icon: <DollarSign size={20} />,
  },
  {
    title: "Overnight Financing",
    english: "Funding Costs",
    description:
      "Financing charges or adjustments on positions held beyond the rollover time.",
    icon: <Clock3 size={20} />,
  },
  {
    title: "Dividend Adjustments",
    english: "Cash Adjustments",
    description:
      "Potential account adjustments associated with constituent dividend distributions.",
    icon: <Wallet size={20} />,
  },
  {
    title: "Slippage",
    english: "Execution Difference",
    description:
      "A difference between the requested and executed price during changing market conditions.",
    icon: <ChartCandlestick size={20} />,
  },
  {
    title: "Currency Conversion",
    english: "Exchange Costs",
    description:
      "Potential costs when converting trading results into the account's base currency.",
    icon: <Globe2 size={20} />,
  },
];

function TradingCosts() {
  return (
    <VisualPanel
      title="Main Costs Associated with S&P 500 Trading"
      icon={<Wallet size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3">
        {tradingCosts.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ee] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="shrink-0 text-[#176ac8]">
                {item.icon}
              </div>

              <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                {item.title}
              </div>
            </div>

            <div className="mt-1 text-[9px] font-bold text-[#176ac8] sm:text-[11px]">
              {item.english}
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

function SpreadExample() {
  return (
    <VisualPanel
      title="US500 Spread Cost Calculation"
      icon={<Calculator size={22} />}
      footer="Hypothetical prices assuming a point value of $1 per standard lot."
    >
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-4">
          <div className="text-[11px] font-bold text-emerald-700">
            Buy Price – Ask
          </div>

          <div className="mt-1 text-[23px] font-black text-emerald-700 sm:text-[30px]">
            6,000.80
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-center sm:p-4">
          <div className="text-[11px] font-bold text-red-700">
            Sell Price – Bid
          </div>

          <div className="mt-1 text-[23px] font-black text-red-700 sm:text-[30px]">
            6,000.00
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-[#dce5ee] bg-white p-3 text-center">
          <div className="text-[10px] font-bold text-slate-500">
            Price Difference
          </div>

          <div className="mt-1 text-[23px] font-black text-[#176ac8]">
            0.80
          </div>

          <div className="text-[10px] text-slate-500">
            Index points
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-center">
          <div className="text-[10px] font-bold text-slate-500">
            Spread Cost per Lot
          </div>

          <div className="mt-1 text-[23px] font-black text-[#176ac8]">
            $0.80
          </div>

          <div className="text-[10px] text-slate-500">
            Before other fees
          </div>
        </div>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   DIVIDEND ADJUSTMENTS
========================================================= */

function DividendExample() {
  return (
    <VisualPanel
      title="How Dividend Adjustments Can Affect Index CFDs"
      icon={<Wallet size={21} />}
      footer="Adjustment amounts, timing and potential deductions depend on the instrument and broker's terms."
    >
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 sm:p-4">
          <div className="flex items-center gap-2 text-emerald-700">
            <ArrowUpRight size={20} />

            <div className="text-[13px] font-black">
              Long Position
            </div>
          </div>

          <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
            A cash credit may be applied to offset the
            price effect of underlying dividend distributions.
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50 p-3 sm:p-4">
          <div className="flex items-center gap-2 text-red-700">
            <ArrowDownRight size={20} />

            <div className="text-[13px] font-black">
              Short Position
            </div>
          </div>

          <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
            A cash debit may be applied in connection
            with dividend distributions by index constituents.
          </div>
        </div>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   US STOCK MARKET HOURS
========================================================= */

function USMarketHours() {
  return (
    <VisualPanel
      title="Regular US Stock Market Trading Hours"
      icon={<Clock3 size={22} />}
      footer="New York local time, Monday to Friday, excluding market holidays and scheduled early closures."
    >
      <div className="mb-3 flex items-center justify-center gap-2">
        <img
          src="https://flagcdn.com/us.svg"
          alt="United States flag"
          loading="lazy"
          className="!m-0 !h-auto !w-9 !rounded-sm object-contain shadow-sm"
        />

        <span className="text-[13px] font-black text-[#102747] sm:text-[15px]">
          United States – New York
        </span>
      </div>

      <div
        dir="ltr"
        className="grid grid-cols-2 gap-2.5"
      >
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
          <div className="text-[12px] font-bold text-emerald-700">
            Opening
          </div>

          <div className="mt-1 text-[28px] font-black text-emerald-700 sm:text-[35px]">
            09:30
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-center">
          <div className="text-[12px] font-bold text-[#176ac8]">
            Closing
          </div>

          <div className="mt-1 text-[28px] font-black text-[#176ac8] sm:text-[35px]">
            16:00
          </div>
        </div>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   INTERNATIONAL COUNTRIES
========================================================= */

const internationalCountries = [
  {
    country: "Malaysia",
    flag: "my",
    zone: "Asia/Kuala_Lumpur",
  },
  {
    country: "Indonesia",
    flag: "id",
    zone: "Asia/Jakarta",
  },
  {
    country: "Thailand",
    flag: "th",
    zone: "Asia/Bangkok",
  },
  {
    country: "Vietnam",
    flag: "vn",
    zone: "Asia/Ho_Chi_Minh",
  },
  {
    country: "Philippines",
    flag: "ph",
    zone: "Asia/Manila",
  },
  {
    country: "Singapore",
    flag: "sg",
    zone: "Asia/Singapore",
  },
  {
    country: "South Africa",
    flag: "za",
    zone: "Africa/Johannesburg",
  },
  {
    country: "Kenya",
    flag: "ke",
    zone: "Africa/Nairobi",
  },
  {
    country: "Nigeria",
    flag: "ng",
    zone: "Africa/Lagos",
  },
  {
    country: "Ghana",
    flag: "gh",
    zone: "Africa/Accra",
  },
  {
    country: "United Kingdom",
    flag: "gb",
    zone: "Europe/London",
  },
  {
    country: "Australia",
    flag: "au",
    zone: "Australia/Sydney",
  },
];

/* =========================================================
   REFERENCE DATES

   New York standard time:
   09:30 EST = 14:30 UTC
   16:00 EST = 21:00 UTC

   New York daylight saving time:
   09:30 EDT = 13:30 UTC
   16:00 EDT = 20:00 UTC
========================================================= */

const referenceHours = {
  winter: {
    open: new Date("2027-01-19T14:30:00Z"),
    close: new Date("2027-01-19T21:00:00Z"),
  },

  summer: {
    open: new Date("2027-07-20T13:30:00Z"),
    close: new Date("2027-07-20T20:00:00Z"),
  },
};

function formatLocalTime(
  date: Date,
  timeZone: string
) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

function formatLocalDay(
  date: Date,
  timeZone: string
) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function getLocalTradingHours(
  timeZone: string,
  season: "summer" | "winter"
) {
  const reference = referenceHours[season];

  const open = formatLocalTime(
    reference.open,
    timeZone
  );

  const close = formatLocalTime(
    reference.close,
    timeZone
  );

  const openNextDay =
    formatLocalDay(reference.open, timeZone) !==
    formatLocalDay(
      reference.open,
      "America/New_York"
    );

  const closeNextDay =
    formatLocalDay(reference.close, timeZone) !==
    formatLocalDay(
      reference.close,
      "America/New_York"
    );

  return {
    open: openNextDay ? `${open}*` : open,

    close: closeNextDay ? `${close}*` : close,
  };
}

/* =========================================================
   CLEAR LTR OPENING AND CLOSING TIMES
========================================================= */

function TimePair({
  open,
  close,
  season,
}: {
  open: string;
  close: string;
  season: "summer" | "winter";
}) {
  const isSummer = season === "summer";

  return (
    <div
      dir="ltr"
      className={`grid grid-cols-2 items-center rounded-md px-1 py-1.5 sm:px-2 sm:py-2 ${
        isSummer
          ? "bg-[#fff9e9] text-amber-800"
          : "bg-[#eaf2fd] text-[#176ac8]"
      }`}
    >
      <div className="min-w-0 text-center">
        <div className="text-[8px] font-medium leading-3 opacity-75 sm:text-[10px]">
          Open
        </div>

        <div
          dir="ltr"
          className="whitespace-nowrap text-[10px] font-black leading-5 min-[420px]:text-[11px] sm:text-[13px]"
        >
          {open}
        </div>
      </div>

      <div
        className={`min-w-0 border-l text-center ${
          isSummer
            ? "border-amber-200"
            : "border-blue-200"
        }`}
      >
        <div className="text-[8px] font-medium leading-3 opacity-75 sm:text-[10px]">
          Close
        </div>

        <div
          dir="ltr"
          className="whitespace-nowrap text-[10px] font-black leading-5 min-[420px]:text-[11px] sm:text-[13px]"
        >
          {close}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   INTERNATIONAL TRADING HOURS
========================================================= */

function InternationalTradingHours() {
  return (
    <VisualPanel
      title="US Stock Market Opening and Closing Times by Country"
      icon={<Globe2 size={22} />}
      footer="(*) indicates the following local calendar day relative to New York's trading date. Reference dates are 19 January and 20 July 2027. Indonesia uses Jakarta time and Australia uses Sydney time. Seasonal transition periods and changes to local time rules may affect these hours."
    >
      <div className="mb-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-lg border border-[#dce5ee] bg-white px-2 py-2 text-[10px] font-bold text-slate-600 sm:justify-start sm:text-[12px]">
        <div className="flex items-center gap-1.5">
          <Sun
            size={15}
            className="text-amber-600"
          />

          US Summer Time
        </div>

        <div className="flex items-center gap-1.5">
          <Snowflake
            size={15}
            className="text-[#176ac8]"
          />

          US Winter Time
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5 min-[390px]:grid-cols-3 sm:gap-2.5 lg:grid-cols-6">
        {internationalCountries.map((country) => {
          const summer = getLocalTradingHours(
            country.zone,
            "summer"
          );

          const winter = getLocalTradingHours(
            country.zone,
            "winter"
          );

          return (
            <div
              key={country.flag}
              className="min-w-0 rounded-xl border border-[#dce5ee] bg-white p-1.5 sm:p-2.5"
            >
              <div className="mb-2 flex min-h-[28px] items-center justify-center gap-1.5 sm:min-h-[34px] sm:gap-2">
                <img
                  src={`https://flagcdn.com/${country.flag}.svg`}
                  alt={`${country.country} flag`}
                  loading="lazy"
                  className="!m-0 !h-auto !w-[22px] shrink-0 !rounded-[2px] object-contain shadow-sm sm:!w-[31px]"
                />

                <div className="min-w-0 text-center text-[10px] font-black leading-4 text-[#102747] sm:text-[11px]">
                  {country.country}
                </div>
              </div>

              <div className="space-y-1.5">
                <TimePair
                  open={summer.open}
                  close={summer.close}
                  season="summer"
                />

                <TimePair
                  open={winter.open}
                  close={winter.close}
                  season="winter"
                />
              </div>
            </div>
          );
        })}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MARKET ACTIVITY
========================================================= */

function MarketActivity() {
  const stages = [
    {
      name: "Pre-Market",
      description:
        "Futures, corporate results and overnight economic developments can influence index-related prices.",
      icon: <Clock3 size={22} />,
      color: "text-amber-700",
      theme: "border-amber-100 bg-amber-50",
    },
    {
      name: "Market Opening",
      description:
        "Liquidity and volatility may change as regular US stock market orders enter the session.",
      icon: <ChartCandlestick size={22} />,
      color: "text-[#176ac8]",
      theme: "border-blue-100 bg-blue-50",
    },
    {
      name: "Before the Close",
      description:
        "Portfolio rebalancing and end-of-session orders can influence market activity.",
      icon: <TrendingUp size={22} />,
      color: "text-emerald-700",
      theme: "border-emerald-100 bg-emerald-50",
    },
  ];

  return (
    <VisualPanel
      title="S&P 500 Market Activity Throughout the Day"
      icon={<Clock3 size={22} />}
      footer="Higher liquidity or volatility does not guarantee better trading opportunities or lower risks."
    >
      <div className="grid gap-2.5 md:grid-cols-3">
        {stages.map((stage) => (
          <div
            key={stage.name}
            className={`rounded-xl border p-3 sm:p-4 ${stage.theme}`}
          >
            <div className={`flex items-center gap-2 ${stage.color}`}>
              <div className="shrink-0">
                {stage.icon}
              </div>

              <div className="text-[13px] font-black sm:text-[15px]">
                {stage.name}
              </div>
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {stage.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MARKET DRIVERS
========================================================= */

const marketFactors = [
  {
    title: "Federal Reserve Policy",
    description:
      "Interest rates and monetary policy expectations influence financing costs and equity valuations.",
    icon: <Landmark size={22} />,
  },
  {
    title: "Corporate Earnings",
    description:
      "Financial results and revenue expectations affect index constituents, particularly large-weight companies.",
    icon: <BarChart3 size={22} />,
  },
  {
    title: "Inflation Data",
    description:
      "Inflation readings can alter rate expectations, purchasing power and corporate profitability.",
    icon: <TrendingUp size={22} />,
  },
  {
    title: "US Labor Market",
    description:
      "Employment and unemployment figures provide insights into economic activity and consumption.",
    icon: <CalendarDays size={22} />,
  },
  {
    title: "US Treasury Yields",
    description:
      "Bond yields can influence equity discount rates and the relative attractiveness of stocks.",
    icon: <DollarSign size={22} />,
  },
  {
    title: "Market Sentiment",
    description:
      "Growth expectations, geopolitical developments and investor risk appetite can influence market valuations.",
    icon: <Globe2 size={22} />,
  },
];

function MarketFactors() {
  return (
    <VisualPanel
      title="Key Drivers of the S&P 500 Index"
      icon={<BarChart3 size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3">
        {marketFactors.map((factor) => (
          <div
            key={factor.title}
            className="rounded-xl border border-[#dce5ee] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="shrink-0 text-[#176ac8]">
                {factor.icon}
              </div>

              <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                {factor.title}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
              {factor.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   ECONOMIC SCENARIOS
========================================================= */

const economicScenarios = [
  {
    event: "Lower-than-expected inflation",
    movement: "Potential support",
    description:
      "Rate-cut expectations may increase.",
    positive: true,
  },
  {
    event: "Higher Treasury yields",
    movement: "Potential pressure",
    description:
      "Equity discount rates may rise.",
    positive: false,
  },
  {
    event: "Stronger corporate earnings",
    movement: "Potential support",
    description:
      "Profitability expectations may improve.",
    positive: true,
  },
  {
    event: "Sharp economic slowdown",
    movement: "Potential pressure",
    description:
      "Revenue and demand expectations may weaken.",
    positive: false,
  },
];

function EconomicScenarios() {
  return (
    <VisualPanel
      title="Potential S&P 500 Reactions to Economic Developments"
      icon={<TrendingUp size={22} />}
      footer="Illustrative scenarios assume other market factors remain unchanged. They are not forecasts or trading signals."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ee] bg-white">
        <table className="w-full table-fixed border-collapse text-[10px] sm:text-[13px]">
          <thead className="bg-[#e7eff8]">
            <tr>
              <th className="w-[34%] px-2 py-3 text-left font-black text-[#102747] sm:px-4">
                Event
              </th>

              <th className="w-[27%] px-1 py-3 text-center font-black text-[#102747]">
                Possible Impact
              </th>

              <th className="w-[39%] px-2 py-3 text-left font-black text-[#102747] sm:px-4">
                Explanation
              </th>
            </tr>
          </thead>

          <tbody>
            {economicScenarios.map((row, index) => (
              <tr
                key={row.event}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f9fc]"
                }`}
              >
                <td className="px-2 py-3 font-bold leading-5 text-[#102747] sm:px-4">
                  {row.event}
                </td>

                <td className="px-1 py-3 text-center">
                  <span
                    className={`inline-flex items-center justify-center gap-1 rounded-md px-1.5 py-1.5 text-[9px] font-black sm:px-2.5 sm:text-[11px] ${
                      row.positive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {row.positive ? (
                      <TrendingUp
                        size={12}
                        className="shrink-0"
                      />
                    ) : (
                      <TrendingDown
                        size={12}
                        className="shrink-0"
                      />
                    )}

                    {row.movement}
                  </span>
                </td>

                <td className="px-2 py-3 leading-5 text-slate-600 sm:px-4">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TOOL LINK
========================================================= */

function ToolLink({
  href,
  title,
  description,
  icon,
  button,
}: {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
  button: string;
}) {
  return (
    <div className="my-5 flex flex-col gap-3 rounded-xl border border-[#dce5ee] bg-[#edf4fc] p-3.5 sm:flex-row sm:items-center sm:p-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] shadow-sm">
          {icon}
        </div>

        <div className="min-w-0">
          <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
            {title}
          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px]">
            {description}
          </div>
        </div>
      </div>

      <Link
        href={href}
        className="flex min-h-[39px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 py-2.5 text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
      >
        {button}

        <ArrowRight size={15} />
      </Link>
    </div>
  );
}

/* =========================================================
   INDEX COMPARISON
========================================================= */

const indexComparison = [
  {
    name: "S&P 500",
    count: "500",
    focus: "Large US companies across multiple sectors",
    method: "Float-adjusted market capitalization weighting",
    feature: "Broad benchmark for large-cap US equities",
    theme: "border-blue-100 bg-blue-50",
    color: "text-[#176ac8]",
  },
  {
    name: "Nasdaq 100",
    count: "100",
    focus: "Non-financial companies listed on Nasdaq",
    method: "Modified market capitalization weighting",
    feature: "Relatively high exposure to technology companies",
    theme: "border-emerald-100 bg-emerald-50",
    color: "text-emerald-700",
  },
  {
    name: "Dow Jones",
    count: "30",
    focus: "A selected group of major US companies",
    method: "Share-price weighting",
    feature: "A more concentrated index composition",
    theme: "border-amber-100 bg-amber-50",
    color: "text-amber-700",
  },
];

function IndexComparison() {
  return (
    <VisualPanel
      title="Comparison of Major US Stock Market Indices"
      icon={<ArrowLeftRight size={22} />}
    >
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {indexComparison.map((index) => (
          <div
            key={index.name}
            className={`rounded-xl border p-3 sm:p-4 ${index.theme}`}
          >
            <div className="flex items-center justify-between gap-2 md:flex-col">
              <div className={`text-[16px] font-black sm:text-[20px] ${index.color}`}>
                {index.name}
              </div>

              <div className={`rounded-lg bg-white px-3 py-1.5 text-[19px] font-black sm:text-[25px] ${index.color}`}>
                {index.count}
              </div>
            </div>

            <div className="mt-3 space-y-2">
              <div className="rounded-lg bg-white/85 p-2.5">
                <div className="text-[10px] font-bold text-slate-500">
                  Composition
                </div>

                <div className="mt-1 text-[11px] font-bold leading-5 text-[#102747] sm:text-[12px]">
                  {index.focus}
                </div>
              </div>

              <div className="rounded-lg bg-white/85 p-2.5">
                <div className="text-[10px] font-bold text-slate-500">
                  Weighting Method
                </div>

                <div className="mt-1 text-[11px] font-bold leading-5 text-[#102747] sm:text-[12px]">
                  {index.method}
                </div>
              </div>
            </div>

            <div className={`mt-3 text-[11px] font-bold leading-6 ${index.color}`}>
              {index.feature}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   RELATED TRADING GUIDES
========================================================= */

function RelatedGuides() {
  const related = [
    {
      title: "How to Trade the Nasdaq 100",
      href: LINKS.nasdaq,
    },
    {
      title: "How to Trade Oil Online",
      href: LINKS.oil,
    },
    {
      title: "Risks of High-Leverage Trading",
      href: LINKS.highLeverage,
    },
    {
      title: "Fixed vs Variable Spreads",
      href: LINKS.fixedVariableSpread,
    },
  ];

  return (
    <div className="my-6 rounded-xl border border-[#dce5ee] bg-[#f6f9fc] p-3 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Layers
          size={19}
          className="text-[#176ac8]"
        />

        Related Trading Guides
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {related.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-[45px] items-center justify-between gap-2 rounded-lg border border-[#dce5ee] bg-white px-3 py-2 text-[11px] font-bold !text-[#176ac8] !no-underline transition hover:border-blue-300 sm:text-[13px]"
          >
            {item.title}

            <ArrowRight
              size={15}
              className="shrink-0"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question: "How can I trade the S&P 500?",
    answer:
      "The S&P 500 can be accessed through index CFDs offered by eligible trading brokers, exchange-traded futures, or exchange-traded funds designed to track the index. Ownership rights, costs, margin requirements and risks differ between these instruments.",
  },
  {
    question: "What is the S&P 500 symbol in MT4 and MT5?",
    answer:
      "Popular broker symbols include US500, SPX500 and US500 Roll, while SPX is a common reference ticker for the index. The instrument symbol displayed in MetaTrader depends on the broker, platform and account type.",
  },
  {
    question: "How much is one point worth when trading US500?",
    answer:
      "Point value depends on the contract multiplier and position size. If one full lot has a value of $1 per index point, a 0.10-lot position has a point value of $0.10. This is not a universal specification, so traders must review the contract offered by their broker.",
  },
  {
    question: "What time does the S&P 500 market open?",
    answer:
      "The regular US stock market session opens at 9:30 AM and closes at 4:00 PM New York time on normal trading weekdays. Index CFDs may have extended trading hours that differ from the regular cash equity session.",
  },
  {
    question: "Can I trade the S&P 500 24 hours a day?",
    answer:
      "Some brokers offer index CFDs for extended periods during the trading week. However, daily maintenance breaks, weekly closures, holidays and broker-specific schedules may interrupt trading. Continuous 24-hour availability should not be assumed.",
  },
  {
    question: "How much money do I need to trade US500?",
    answer:
      "There is no universal minimum amount. Required margin depends on the index price, contract multiplier, trade volume and applicable margin rate. A broker's minimum deposit does not necessarily represent sufficient capital to absorb potential trading losses.",
  },
  {
    question: "What is the difference between S&P 500 CFDs and ETFs?",
    answer:
      "An ETF provides ownership of shares in a fund designed to track the index. An index CFD provides contractual exposure to price changes without ownership of fund shares or the underlying companies. CFDs are also subject to broker-specific margin, financing and settlement conditions.",
  },
  {
    question: "Is the S&P 500 safer to trade than the Nasdaq 100?",
    answer:
      "The S&P 500 has broader sector exposure than the Nasdaq 100, but this does not mean that trading it is always less risky. Trading risk depends on price movements, position exposure, leverage, market conditions and contract specifications.",
  },
];

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const structuredData = {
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
        __html: JSON.stringify(
          structuredData
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="my-5 rounded-xl border border-[#dce5ee] bg-[#f6f9fc] p-3 sm:p-4">
      <div className="space-y-2.5">
        {sources.map((source) => (
          <div
            key={source.url}
            className="flex items-start gap-2 rounded-lg border border-[#e2e8f0] bg-white p-3 text-[11px] leading-6 sm:text-[12px]"
          >
            <CheckCircle2
              size={16}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <SourceLink href={source.url}>
              {source.title}
            </SourceLink>
          </div>
        ))}
      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500">
        Reference information reviewed on 22 December
        2026. Official broker instrument specifications
        are linked in the trading symbols comparison.
      </div>
    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function SP500TradingGuidePage() {
  const brokers = await getIndexBrokers();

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
          <ArticleStructuredData config={ARTICLE_SEO} />

          <FAQStructuredData />
        </>
      }
      introduction={
        <>
          <Paragraph>
            Learning{" "}
            <Strong>how to trade the S&P 500</Strong>{" "}
            involves understanding the financial instruments
            that provide exposure to one of the world's
            most widely followed stock market benchmarks.
            These include index CFDs, exchange-traded
            futures and exchange-traded funds.
          </Paragraph>

          <Paragraph>
            Many international forex and CFD brokers
            offer S&P 500 trading through MetaTrader 4,
            MetaTrader 5 and other platforms, commonly
            using symbols such as{" "}
            <Strong>US500 and SPX500</Strong>.
            However, contract sizes, point values,
            spreads, leverage and trading hours can
            vary considerably between instruments.
          </Paragraph>

          <Paragraph>
            This practical guide explains how S&P 500
            trading works, how to identify the correct
            trading symbol, calculate lot sizes and
            margin, compare trading fees and understand
            market hours across international time zones.
          </Paragraph>
        </>
      }
    >
      {/* =====================================================
          SECTION 1
          WHAT IS THE S&P 500?
      ===================================================== */}

      <ArticleSection
        id="what-is-sp500"
        title="What Is the S&P 500 Index?"
      >
        <Paragraph>
          The{" "}
          <Strong>
            S&P 500, or Standard & Poor's 500
          </Strong>
          , is a stock market index representing
          500 leading US companies. It is widely
          used to measure the performance of the
          large-cap segment of the American equity
          market.
        </Paragraph>

        <Paragraph>
          Maintained by S&P Dow Jones Indices,
          the benchmark covers approximately 80%
          of available US equity market capitalization.
          Its constituents operate across technology,
          financial services, healthcare, industrials,
          energy and consumer-related sectors.
        </Paragraph>

        <IndexOverview />

        <SubHeading>
          How Is the S&P 500 Calculated?
        </SubHeading>

        <Paragraph>
          The index uses a{" "}
          <Strong>
            float-adjusted market capitalization
            weighting methodology
          </Strong>
          . Companies are weighted according to
          their market value adjusted for shares
          available to public investors.
        </Paragraph>

        <Paragraph>
          As a result, the 500 constituent companies
          do not have equal influence on index movements.
          Companies with larger weights can contribute
          more to the overall index return than smaller
          constituents experiencing the same percentage
          price change.
        </Paragraph>

        <WeightingExample />

        <Paragraph>
          This weighting mechanism helps explain why
          earnings announcements from major companies
          can influence the wider index, even when
          market movements across other constituents
          are relatively small.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
          TRADING METHODS
      ===================================================== */}

      <ArticleSection
        id="trading-methods"
        title="What Are the Different Ways to Trade the S&P 500?"
      >
        <Paragraph>
          The S&P 500 is a calculated benchmark rather
          than an individual stock that can be purchased
          directly. Several financial instruments
          provide exposure to its performance, each
          with different ownership arrangements, costs
          and trading risks.
        </Paragraph>

        <TradingMethods />

        <SubHeading>
          Trading the S&P 500 Through CFDs
        </SubHeading>

        <Paragraph>
          Index contracts for difference allow traders
          to obtain contractual exposure to changes
          in the price of an index-related instrument.
          The gross trading result depends on the
          difference between the entry and exit prices,
          the contract multiplier and the position size.
        </Paragraph>

        <Paragraph>
          Unlike purchasing shares in an ETF, trading
          an index CFD does not provide ownership
          of fund shares or the underlying companies.
          CFDs may also involve leverage, which
          increases market exposure relative to
          the capital allocated to a position.
        </Paragraph>

        <SubHeading>
          Cash Index CFDs vs Futures-Based CFDs
        </SubHeading>

        <Paragraph>
          Some brokers offer continuously rolling
          index CFDs, often described as cash or
          rolling contracts. Others provide instruments
          based on exchange-traded futures with
          specific expiry dates or rollover arrangements.
        </Paragraph>

        <Paragraph>
          Prices can differ between cash-linked and
          futures-linked instruments because of
          financing considerations, expected dividend
          payments and the time remaining until the
          futures contract expires.
        </Paragraph>

        <Note title="Exchange-Traded Futures Are Different from CFDs">
          CME E-mini S&P 500 futures, commonly
          identified by the symbol ES, use a contract
          multiplier of $50 per index point. Micro
          E-mini S&P 500 futures, identified by MES,
          use a $5 multiplier. These specifications
          do not automatically apply to US500 CFDs
          offered by forex brokers.
        </Note>

        <Paragraph>
          Product availability also depends on the
          trader's jurisdiction, the broker's regulatory
          permissions and the type of trading account.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
          TRADING SYMBOLS
      ===================================================== */}

      <ArticleSection
        id="trading-symbol"
        title="What Is the S&P 500 Trading Symbol in MT4 and MT5?"
      >
        <Paragraph>
          The S&P 500 index is commonly referenced
          using the ticker SPX, but brokers often use
          different instrument names and symbols for
          contracts linked to the underlying benchmark.
        </Paragraph>

        <SymbolCards />

        <Paragraph>
          When searching for the S&P 500 symbol in
          MetaTrader 4 or MetaTrader 5, traders may find
          it in the Indices category under US500,
          SPX500 or an alternative symbol with an
          account-specific or contract-specific suffix.
        </Paragraph>

        <BrokerSymbolTable />

        <SubHeading>
          How to Find the S&P 500 on MetaTrader
        </SubHeading>

        <Paragraph>
          The Market Watch window in MetaTrader
          displays financial instruments available
          through the connected trading account.
          The Symbols menu can be used to locate
          the relevant index instrument and make it
          visible in the trading platform.
        </Paragraph>

        <Paragraph>
          After locating the instrument, the
          Specification menu provides information
          about contract size, trading volume limits,
          tick size, margin requirements and
          applicable trading sessions.
        </Paragraph>

        <Note title="Check the Contract Multiplier Before Comparing Symbols">
          A broker may offer multiple instruments
          referencing the same index. For example,
          Exness lists US500 and US500_x100 with
          different contract sizes. An identical lot
          size can therefore create very different
          levels of market exposure.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
          INDEX BROKERS
      ===================================================== */}

      <ArticleSection
        id="best-brokers"
        title="Brokers Offering S&P 500 and US Index Trading"
      >
        <Paragraph>
          Many international forex and CFD brokers
          include stock market indices in their
          available financial instruments, covering
          benchmarks such as the S&P 500, Nasdaq 100
          and Dow Jones Industrial Average.
        </Paragraph>

        <Paragraph>
          Comparing index brokers involves reviewing
          contract specifications, regulation,
          trading costs, platform availability,
          account conditions and the legal entity
          responsible for providing trading services
          in the client's jurisdiction.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <Paragraph>
          Our{" "}
          <InternalLink href={LINKS.indices}>
            index trading brokers comparison
          </InternalLink>{" "}
          provides a broader overview of published
          brokers, including trading platforms,
          regulation, minimum deposits and account
          features.
        </Paragraph>

        <Paragraph>
          Traders in Southeast Asia, Africa, the
          United Kingdom and Australia should verify
          the instruments and protections available
          through the particular broker entity
          serving their country. A broker offering
          index trading in one jurisdiction may
          provide different products elsewhere.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
          HOW TO TRADE THE S&P 500
      ===================================================== */}

      <ArticleSection
        id="how-to-trade"
        title="How to Trade the S&P 500 Online"
      >
        <Paragraph>
          Understanding S&P 500 trading involves more
          than identifying the direction of the index.
          Contract size, execution prices, position
          exposure, financing costs and risk controls
          can all influence the final outcome of a
          trade.
        </Paragraph>

        <TradingSteps />

        <SubHeading>
          How Do Long and Short US500 Positions Work?
        </SubHeading>

        <Paragraph>
          A long position produces a positive gross
          result when the closing execution price is
          higher than the opening execution price.
          A short position produces a positive gross
          result when the closing price is lower.
        </Paragraph>

        <Paragraph>
          Opposite price movements create losses,
          while commissions, financing and other
          applicable charges may reduce the net
          trading result.
        </Paragraph>

        <BuySellExample />

        <Paragraph>
          A demo trading account allows users to explore
          order placement, instrument specifications
          and profit-and-loss calculations without
          trading real funds.
        </Paragraph>

        <Paragraph>
          However, simulated trading results may not
          fully reflect real liquidity, slippage,
          execution delays or the financial impact
          of losses on a live account.
        </Paragraph>

        <Paragraph>
          Before assessing any broker, our guide on{" "}
          <InternalLink href={LINKS.verifyLicense}>
            how to verify a forex broker's license
          </InternalLink>{" "}
          explains how to distinguish regulated legal
          entities and check official regulatory
          registers.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
          LOT SIZE, POINT VALUE AND MARGIN
      ===================================================== */}

      <ArticleSection
        id="lot-size"
        title="How to Calculate S&P 500 Lot Size, Point Value and Margin"
      >
        <Paragraph>
          S&P 500 position sizing differs from many
          familiar forex calculations because index
          instruments can use different contract
          multipliers and price increments.
        </Paragraph>

        <Paragraph>
          For example, when an index price moves
          from 6,000 to 6,001, the movement is
          one full index point. The smallest
          permitted price increment may nevertheless
          be 0.1, 0.01 or another value specified
          by the broker.
        </Paragraph>

        <SubHeading>
          S&P 500 Point Value Formula
        </SubHeading>

        <div className="my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">
          <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
            Index Point Value
          </div>

          <div className="mt-2 text-[13px] font-black leading-7 text-[#176ac8] sm:text-[18px]">
            Contract Multiplier × Lot Size
          </div>

          <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-[11px]">
            For linear contracts where the multiplier
            expresses the quote-currency value per
            full index point per lot.
          </div>
        </div>

        <Paragraph>
          Assuming a hypothetical US500 instrument
          with a contract multiplier equivalent to
          $1 per index point for one full lot,
          the monetary value of price movements
          can be calculated as follows.
        </Paragraph>

        <LotValueTable />

        <SubHeading>
          What Is the Difference Between an Index Point and a Tick?
        </SubHeading>

        <Paragraph>
          An index point represents a movement of
          one full unit in the quoted index price.
          Tick size represents the smallest permitted
          price change for a particular financial
          instrument.
        </Paragraph>

        <Paragraph>
          For an instrument with a tick size of
          0.1 index points, ten such price increments
          represent one full index point. Platforms
          may display their own point or pip units
          based on decimal precision.
        </Paragraph>

        <Paragraph>
          This distinction is important when calculating
          position exposure, stop-loss distance and
          spread costs across different brokers.
        </Paragraph>

        <ContractSizeExample />

        <SubHeading>
          How to Calculate S&P 500 Trading Profit and Loss
        </SubHeading>

        <Paragraph>
          For a linear index CFD denominated in US
          dollars, the gross trading result can be
          calculated using the difference between
          opening and closing execution prices,
          multiplied by the contract multiplier
          and the trade volume.
        </Paragraph>

        <div className="my-5 space-y-2">
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center sm:p-4">
            <div className="text-[12px] font-black text-emerald-700">
              Long Position
            </div>

            <div className="mt-2 text-[12px] font-bold leading-7 text-emerald-800 sm:text-[16px]">
              (Exit Price − Entry Price) × Contract Multiplier × Lots
            </div>
          </div>

          <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-center sm:p-4">
            <div className="text-[12px] font-black text-red-700">
              Short Position
            </div>

            <div className="mt-2 text-[12px] font-bold leading-7 text-red-800 sm:text-[16px]">
              (Entry Price − Exit Price) × Contract Multiplier × Lots
            </div>
          </div>
        </div>

        <Paragraph>
          These equations calculate the gross outcome
          based on execution prices before commissions,
          overnight financing and other charges not
          already reflected in those prices.
          Traders using a different account currency
          may also encounter currency conversion.
        </Paragraph>

        <SubHeading>
          How to Calculate US500 Margin Requirements
        </SubHeading>

        <Paragraph>
          Required margin represents the amount of
          account funds allocated to support an open
          position. Under a simple percentage-based
          margin model, notional exposure is multiplied
          by the applicable margin rate.
        </Paragraph>

        <Paragraph>
          For a conventional linear index contract,
          notional exposure can be estimated by
          multiplying the index price by the contract
          multiplier and the position size.
        </Paragraph>

        <MarginExample />

        <Note title="Required Margin Is Not the Maximum Potential Loss">
          Margin represents collateral rather than
          the maximum amount at risk. Losses are
          determined by market movements and the
          full position exposure. Margin requirements
          may also change during economic announcements
          or periods of elevated volatility.
        </Note>

        <Paragraph>
          Our guide to{" "}
          <InternalLink href={LINKS.balanceMargin}>
            account balance and free margin
          </InternalLink>{" "}
          explains the relationship between account
          balance, equity, used margin and the funds
          remaining available for trading.
        </Paragraph>

        <ToolLink
          href={LINKS.marginCalculator}
          title="Margin Calculator"
          description="Explore the relationship between position exposure, leverage and margin requirements."
          icon={<Calculator size={24} />}
          button="Margin Calculator"
        />

        <ToolLink
          href={LINKS.profitCalculator}
          title="Profit and Loss Calculator"
          description="Explore profit and loss calculations for supported financial instruments."
          icon={<TrendingUp size={24} />}
          button="Profit Calculator"
        />
      </ArticleSection>

      {/* =====================================================
          SECTION 7
          TRADING COSTS AND FEES
      ===================================================== */}

      <ArticleSection
        id="trading-costs"
        title="S&P 500 Trading Costs: Spreads, Commissions and Financing"
      >
        <Paragraph>
          The cost of trading an S&P 500 CFD depends
          on more than the advertised spread. Total
          expenses may include commissions, overnight
          financing, currency conversion and other
          contract-specific adjustments. Execution
          slippage can also affect the final outcome.
        </Paragraph>

        <TradingCosts />

        <SubHeading>
          How Is the US500 Spread Calculated?
        </SubHeading>

        <Paragraph>
          The spread represents the difference between
          the ask price and the bid price. Its monetary
          value depends on the price difference expressed
          in full index points and the point value
          of the selected trading position.
        </Paragraph>

        <SpreadExample />

        <Paragraph>
          In this example, the difference between
          the bid and ask prices is 0.80 index points.
          A broker may display this difference using
          a different number of platform points
          because of the instrument's decimal precision.
        </Paragraph>

        <Paragraph>
          Consequently, comparing advertised spreads
          across brokers without checking contract
          multipliers can produce misleading conclusions
          about actual trading costs.
        </Paragraph>

        <Paragraph>
          Learn more about{" "}
          <InternalLink href={LINKS.spread}>
            how trading spreads work
          </InternalLink>{" "}
          and the differences between displayed price
          spreads and their monetary impact.
        </Paragraph>

        <SubHeading>
          S&P 500 Overnight Financing Fees
        </SubHeading>

        <Paragraph>
          Cash index CFD positions held beyond a
          broker's daily financing time may be subject
          to overnight funding charges or credits.
          These adjustments can differ between long
          and short positions and may change with
          underlying interest rates.
        </Paragraph>

        <Paragraph>
          Futures-linked contracts may use different
          financing arrangements because their
          pricing reflects considerations such as
          expected dividends, interest rates and
          contract expiry.
        </Paragraph>

        <Paragraph>
          For a general explanation of overnight
          charges and rollover mechanisms, see our
          guide to{" "}
          <InternalLink href={LINKS.swapFees}>
            forex swap fees and their calculation
          </InternalLink>
          . Index financing must nevertheless be
          evaluated using the specific instrument terms.
        </Paragraph>

        <SubHeading>
          How Dividend Adjustments Affect S&P 500 CFDs
        </SubHeading>

        <Paragraph>
          Dividend adjustments are an important
          distinction between cash index CFDs and
          many other financial instruments.
        </Paragraph>

        <Paragraph>
          When an index constituent begins trading
          without entitlement to a declared dividend,
          its share price may reflect that distribution.
          This can influence the price of the
          underlying equity index.
        </Paragraph>

        <Paragraph>
          Some brokers therefore apply cash adjustments
          to eligible open positions in index CFDs
          to reflect the effect of underlying
          dividend distributions.
        </Paragraph>

        <DividendExample />

        <Paragraph>
          These contractual adjustments do not
          represent ownership of the constituent
          companies or entitlement to shareholder
          rights.
        </Paragraph>

        <Paragraph>
          An example of this mechanism is explained
          in{" "}
          <SourceLink href="https://get.exness.help/hc/en-us/articles/6546089955996-How-dividends-impact-indices">
            the Exness index dividend adjustment documentation
          </SourceLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
          INTERNATIONAL TRADING HOURS
      ===================================================== */}

      <ArticleSection
        id="trading-hours"
        title="S&P 500 Trading Hours and Market Opening Times"
      >
        <Paragraph>
          The regular US stock market session opens
          at 9:30 AM and closes at 4:00 PM New York
          time on normal trading weekdays. Market
          holidays and scheduled early closures
          are exceptions to these standard hours.
        </Paragraph>

        <USMarketHours />

        <Paragraph>
          These times refer to regular US equity
          trading hours rather than a universal
          schedule for every S&P 500 CFD or
          futures instrument.
        </Paragraph>

        <Paragraph>
          Index-related derivatives may be available
          before the cash market opens and after
          it closes. Brokers can also apply daily
          maintenance breaks, weekly closures and
          instrument-specific trading schedules.
        </Paragraph>

        <InternationalTradingHours />

        <SubHeading>
          S&P 500 Trading Hours in Southeast Asia
        </SubHeading>

        <Paragraph>
          For traders in Malaysia, Singapore and
          the Philippines, the regular US cash
          session generally begins in the evening
          and ends early the following morning.
        </Paragraph>

        <Paragraph>
          In Thailand, Vietnam and western Indonesia,
          the corresponding local times are one hour
          earlier than in Malaysia and Singapore.
          Other Indonesian time zones have different
          local opening and closing times.
        </Paragraph>

        <Paragraph>
          International traders should also account
          for daylight saving time changes in the
          United States, which shift the US session
          by one hour relative to countries that
          maintain fixed local time throughout the year.
        </Paragraph>

        <SubHeading>
          S&P 500 Trading Hours in the UK and Australia
        </SubHeading>

        <Paragraph>
          In the United Kingdom, the regular US cash
          market usually opens at 14:30 London time.
          During short periods when US and UK daylight
          saving schedules do not align, the opening
          time may temporarily differ.
        </Paragraph>

        <Paragraph>
          In Sydney, Australia, the regular session
          can begin late in the evening or after
          midnight, depending on the combination
          of US and Australian daylight saving
          schedules.
        </Paragraph>

        <SubHeading>
          S&P 500 Market Activity During the Trading Day
        </SubHeading>

        <Paragraph>
          The level of trading activity can vary
          throughout a market session. Corporate
          earnings, macroeconomic releases, the US
          cash market opening and end-of-day portfolio
          adjustments may all affect liquidity and
          volatility.
        </Paragraph>

        <MarketActivity />

        <Paragraph>
          For a comparison between stock exchange
          hours and global currency trading sessions,
          explore our{" "}
          <InternalLink href={LINKS.newYork}>
            New York forex trading session guide
          </InternalLink>{" "}
          and{" "}
          <InternalLink href={LINKS.marketHours}>
            global market hours tool
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
          S&P 500 MARKET DRIVERS
      ===================================================== */}

      <ArticleSection
        id="market-factors"
        title="What Moves the S&P 500 Index?"
      >
        <Paragraph>
          The S&P 500 responds to changes in economic
          activity, corporate profitability, financial
          conditions and investor expectations.
          The relative weight of different sectors
          and individual companies also influences
          how the index reacts to particular events.
        </Paragraph>

        <MarketFactors />

        <SubHeading>
          Federal Reserve Interest Rates and Equity Valuations
        </SubHeading>

        <Paragraph>
          Federal Reserve monetary policy influences
          borrowing costs, financial conditions and
          the discount rates used to evaluate
          future corporate cash flows.
        </Paragraph>

        <Paragraph>
          Expectations of lower interest rates may
          support equity valuations under some
          circumstances. However, if rate cuts are
          associated with a substantial deterioration
          in economic growth, concerns about company
          earnings may offset that support.
        </Paragraph>

        <SubHeading>
          Corporate Earnings and Index Concentration
        </SubHeading>

        <Paragraph>
          The S&P 500 does not respond only to the
          number of companies reporting stronger
          or weaker earnings. The financial results
          of large-weight constituents can influence
          overall index performance more than the
          results of smaller companies.
        </Paragraph>

        <Paragraph>
          Consequently, an index can increase even
          when many constituent shares decline,
          provided gains among sufficiently large
          constituents outweigh those losses.
        </Paragraph>

        <EconomicScenarios />

        <ToolLink
          href={LINKS.economicCalendar}
          title="Follow US Economic Announcements"
          description="Monitor inflation releases, employment data, central bank decisions and other major market events."
          icon={<CalendarDays size={24} />}
          button="Economic Calendar"
        />

        <Note title="Trading Risks Around Economic News">
          Unexpected economic data may result in rapid
          price movements, wider spreads and execution
          slippage. Stop-loss orders may not execute
          at their requested prices during market gaps
          or periods of limited liquidity.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
          US INDEX COMPARISON
      ===================================================== */}

      <ArticleSection
        id="index-comparison"
        title="S&P 500 vs Nasdaq 100 vs Dow Jones: What Is the Difference?"
      >
        <Paragraph>
          The S&P 500, Nasdaq 100 and Dow Jones
          Industrial Average are widely followed US
          stock market indices. Although their
          performance can be related, they differ
          significantly in constituent selection,
          sector exposure and weighting methodology.
        </Paragraph>

        <IndexComparison />

        <Paragraph>
          The S&P 500 provides broad exposure to
          major US companies across multiple sectors.
          The Nasdaq 100 consists of major non-financial
          companies listed on Nasdaq and generally
          has a greater concentration in technology-related
          businesses.
        </Paragraph>

        <Paragraph>
          The Dow Jones Industrial Average contains
          30 selected US companies and is weighted
          according to share prices rather than
          float-adjusted market capitalization.
        </Paragraph>

        <Paragraph>
          As a result, a rate decision, earnings
          announcement or economic release can produce
          different percentage movements across
          these three indices.
        </Paragraph>

        <Paragraph>
          Holding positions across several US
          indices does not automatically eliminate
          market risk or provide meaningful
          diversification because their constituents
          and fundamental market drivers can overlap.
        </Paragraph>

        <Paragraph>
          For a more detailed examination of another
          major US benchmark, read our{" "}
          <InternalLink href={LINKS.nasdaq}>
            Nasdaq 100 trading guide
          </InternalLink>
          , covering NAS100 and USTEC symbols, lot
          sizes, margin and trading costs.
        </Paragraph>

        <RelatedGuides />
      </ArticleSection>

      {/* =====================================================
          SECTION 11
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="Frequently Asked Questions About S&P 500 Trading"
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

        <SubHeading>
          Official Sources and References
        </SubHeading>

        <ArticleSources />

        <div className="my-7 rounded-xl border border-[#dce5ee] bg-[#f3f7fc] p-4 sm:p-5">
          <div className="flex items-center gap-2.5">
            <Info
              size={22}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
              Key Takeaways
            </div>
          </div>

          <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[14px] sm:leading-8">
            S&P 500 trading provides exposure to
            the price movements of a major US equity
            benchmark through several financial
            instruments. Understanding contract
            multipliers, point values, spreads,
            margin requirements and local market
            hours is essential when evaluating
            trading conditions and the risks
            associated with leveraged index
            positions.
          </div>
        </div>

        <Note title="Trading Risk Disclosure">
          Broker Alarab provides educational information
          and broker comparisons rather than personalized
          investment recommendations. All prices and
          calculation examples in this article are
          hypothetical. Trading conditions, contract
          specifications, fees, margin requirements
          and product availability may differ according
          to the broker, legal entity, account type
          and applicable jurisdiction. Leveraged CFD
          trading involves substantial risk and may
          result in the loss of invested capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}