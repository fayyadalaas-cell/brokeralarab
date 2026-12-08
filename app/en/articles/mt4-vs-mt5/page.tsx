
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Monitor,
  BarChart3,
  TrendingUp,
  ArrowRight,
  ArrowLeftRight,
  CheckCircle2,
  XCircle,
  Layers3,
  Clock3,
  Code2,
  Globe2,
  Coins,
  GraduationCap,
  Zap,
  ShieldCheck,
  ExternalLink,
  Info,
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
   ENGLISH ARTICLE — MT4 VS MT5
========================================================= */

export const revalidate = 3600;

const SLUG = "mt4-vs-mt5";

const HERO_IMAGE = "/articles/mt4-vs-mt5.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/learn-trading";

const ARTICLE = {
  title:
    "MT4 vs MT5 – Which Trading Platform Is Better?",

  seoTitle:
    "MT4 vs MT5: Key Differences and Which Platform Is Better",

  titleMain:
    "MT4 vs MT5",

  titleHighlight:
    "– Which Trading Platform Is Better?",

  description:
    "Compare MetaTrader 4 and MetaTrader 5 in terms of features, indicators, order types, automated trading and execution. Discover which platform is better for forex, gold, scalping and beginners.",

  subcategory:
    "Trading Guides",

  articleType:
    "Trading Platform Comparison",

  breadcrumb:
    "MT4 vs MT5",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-07",

  modified:
    "2026-12-07",

  heroAlt:
    "MetaTrader 4 versus MetaTrader 5 trading platform comparison for forex, gold, technical analysis and automated trading",

  heroCaption:
    "A practical comparison of MetaTrader 4 and MetaTrader 5, including their key features, advantages and limitations.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  lowestSpread: "/en/lowest-spread-brokers",

  bestBrokers: "/en/best-brokers",

  goldBrokers: "/en/best-brokers/gold",

  learnTrading: "/en/learn-trading",

  licenses: "/en/licenses",

  marketHours: "/en/tools/market-hours",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  goldBeginners:
    "/en/articles/gold-trading-for-beginners",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",
};

/* =========================================================
   OFFICIAL SOURCES — TWO REFERENCES ONLY
========================================================= */

const sources = [
  {
    title:
      "MetaQuotes – Official MetaTrader 4 and MetaTrader 5 Comparison",

    url:
      "https://www.metatrader5.com/en/trading-platform/comparison-mt5-mt4",
  },
  {
    title:
      "MetaTrader 5 – Strategy Testing Documentation",

    url:
      "https://www.metatrader5.com/en/terminal/help/algotrading/testing",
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
    "MT4 vs MT5",
    "MetaTrader 4",
    "MetaTrader 5",
    "Forex Trading Platforms",
    "Automated Trading",
    "Technical Analysis",
    "Forex Trading",
    "Gold Trading",
  ],

  keywords: [
    "MT4 vs MT5",
    "MetaTrader 4 vs MetaTrader 5",
    "difference between MT4 and MT5",
    "MT4 or MT5 which is better",
    "MT4 vs MT5 for beginners",
    "MT4 vs MT5 for forex trading",
    "MT4 vs MT5 for gold trading",
    "MT4 vs MT5 for scalping",
    "MT4 vs MT5 pros and cons",
    "MetaTrader 4 features",
    "MetaTrader 5 features",
    "best MetaTrader platform",
    "MT4 vs MT5 automated trading",
    "MQL4 vs MQL5",
    "MT4 vs MT5 strategy tester",
    "MT4 vs MT5 execution speed",
    "MT4 vs MT5 spread",
    "forex brokers with MT4 and MT5",
    "switch from MT4 to MT5",
    "MT4 vs MT5 account differences",
    "can MT4 indicators work on MT5",
    "is MetaTrader 5 better than MetaTrader 4",
  ],

  about: [
    {
      "@type": "Thing",
      name: "MetaTrader 4",
    },
    {
      "@type": "Thing",
      name: "MetaTrader 5",
    },
    {
      "@type": "Thing",
      name: "Trading Platforms",
    },
    {
      "@type": "Thing",
      name: "Algorithmic Trading",
    },
    {
      "@type": "Organization",
      name: "MetaQuotes",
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
    id: "mt4-mt5-comparison",
    label: "MT4 vs MT5 Comparison Table",
  },
  {
    id: "what-is-mt4",
    label: "What Is MetaTrader 4?",
  },
  {
    id: "what-is-mt5",
    label: "What Is MetaTrader 5?",
  },
  {
    id: "technical-analysis",
    label: "Technical Analysis Tools",
  },
  {
    id: "trading-orders",
    label: "Order Types and Trade Execution",
  },
  {
    id: "automated-trading",
    label: "Automated Trading and Expert Advisors",
  },
  {
    id: "gold-forex-scalping",
    label: "MT4 vs MT5 for Gold, Forex and Scalping",
  },
  {
    id: "supported-brokers",
    label: "Forex Brokers Offering MT4 and MT5",
  },
  {
    id: "choose-platform",
    label: "Which Trading Platform Should You Choose?",
  },
  {
    id: "switch-to-mt5",
    label: "How to Switch from MT4 to MT5",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
  {
    id: "sources",
    label: "Sources",
  },
];

/* =========================================================
   SELECTED BROKERS
   EDITORIAL SELECTION — NO RANKING
========================================================= */

const SELECTED_BROKERS = [
  {
    slug: "exness",
    name: "Exness",
  },
  {
    slug: "equiti",
    name: "Equiti",
  },
  {
    slug: "xs",
    name: "XS",
  },
  {
    slug: "ic-markets",
    name: "IC Markets",
  },
  {
    slug: "pepperstone",
    name: "Pepperstone",
  },
];

type BrokerData = {
  id: number;

  slug: string | null;

  name: string | null;

  name_en: string | null;

  logo: string | null;

  rating: number | null;

  is_full_review: boolean | null;

  publication_status: string | null;
};

async function getSelectedBrokers(): Promise<BrokerData[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(`
        id,
        slug,
        name,
        name_en,
        logo,
        rating,
        is_full_review,
        publication_status
      `)
      .in(
        "slug",
        SELECTED_BROKERS.map((broker) => broker.slug)
      )
      .eq("is_full_review", true)
      .eq("publication_status", "published");

    if (error) {
      console.error(
        "[MT4 vs MT5 English Article] Brokers:",
        error.message
      );

      return [];
    }

    return (data ?? []) as BrokerData[];
  } catch (error) {
    console.error(
      "[MT4 vs MT5 English Article] Request failed:",
      error
    );

    return [];
  }
}

/* =========================================================
   PLATFORM MARK
========================================================= */

function PlatformMark({
  version,
  large = false,
}: {
  version: 4 | 5;
  large?: boolean;
}) {
  return (
    <div
      dir="ltr"
      className={`inline-flex items-center justify-center font-black tracking-tight ${
        large
          ? "text-[42px] sm:text-[58px]"
          : "text-[17px] sm:text-[21px]"
      } ${
        version === 4
          ? "text-[#176ac8]"
          : "text-[#14876b]"
      }`}
    >
      MT

      <span
        className={
          version === 4
            ? "text-[#102747]"
            : "text-[#14876b]"
        }
      >
        {version}
      </span>
    </div>
  );
}

/* =========================================================
   QUICK PLATFORM COMPARISON
========================================================= */

function QuickComparison() {
  const platforms = [
    {
      version: 4 as const,

      name: "MetaTrader 4",

      subtitle: "Simplicity and Traditional Forex Trading",

      timeframes: 9,

      indicators: 30,

      orders: 4,

      color: "#176ac8",

      features: [
        "Familiar trading interface",
        "Support for existing MQL4 Expert Advisors",
        "Essential technical analysis tools",
      ],
    },
    {
      version: 5 as const,

      name: "MetaTrader 5",

      subtitle: "Advanced Analysis and Multi-Asset Trading",

      timeframes: 21,

      indicators: 38,

      orders: 6,

      color: "#14876b",

      features: [
        "More timeframes and order types",
        "Integrated economic calendar",
        "Advanced strategy testing",
      ],
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-[#f5f8fc]"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">
        <ArrowLeftRight
          size={27}
          className="shrink-0 text-[#91c7ff]"
        />

        <div>
          <h3 className="!m-0 text-[17px] font-black leading-7 !text-white sm:text-[23px]">
            MT4 vs MT5 at a Glance
          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">
            The key differences between MetaTrader
            platforms in one quick comparison
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-2.5 sm:gap-4 sm:p-5">
        {platforms.map((platform) => (
          <div
            key={platform.version}
            className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-slate-200 bg-white"
          >
            <div
              className="h-1.5"
              style={{
                backgroundColor: platform.color,
              }}
            />

            <div className="p-3 text-center sm:p-5">
              <PlatformMark
                version={platform.version}
                large
              />

              <div className="mt-1 text-[12px] font-black text-[#102747] sm:text-[17px]">
                {platform.name}
              </div>

              <div className="mt-2 flex min-h-[44px] items-center justify-center text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
                {platform.subtitle}
              </div>
            </div>

            <div className="space-y-4 border-t border-slate-100 px-3 py-4 sm:px-5">
              {[
                {
                  label: "Timeframes",
                  value: platform.timeframes,
                  max: 21,
                },
                {
                  label: "Indicators",
                  value: platform.indicators,
                  max: 38,
                },
                {
                  label: "Pending Orders",
                  value: platform.orders,
                  max: 6,
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between gap-1">
                    <span className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                      {item.label}
                    </span>

                    <span
                      className="text-[20px] font-black sm:text-[25px]"
                      style={{
                        color: platform.color,
                      }}
                    >
                      {item.value}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${
                          (item.value / item.max) * 100
                        }%`,
                        backgroundColor: platform.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto space-y-2.5 border-t border-slate-100 p-3 sm:p-5">
              {platform.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-1.5 sm:gap-2"
                >
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0"
                    style={{
                      color: platform.color,
                    }}
                  />

                  <span className="text-[10px] font-medium leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        Comparison based on standard desktop platform
        specifications published by MetaQuotes.
      </div>
    </div>
  );
}

/* =========================================================
   FULL COMPARISON TABLE
========================================================= */

const comparisonRows = [
  {
    feature: "Release Year",
    mt4: "2005",
    mt5: "2010",
  },
  {
    feature: "Timeframes",
    mt4: "9",
    mt5: "21",
  },
  {
    feature: "Built-in Technical Indicators",
    mt4: "30",
    mt5: "38",
  },
  {
    feature: "Graphical Objects",
    mt4: "31",
    mt5: "44",
  },
  {
    feature: "Pending Order Types",
    mt4: "4",
    mt5: "6",
  },
  {
    feature: "Built-in Economic Calendar",
    mt4: false,
    mt5: true,
  },
  {
    feature: "Depth of Market (DOM)",
    mt4: "Limited functionality",
    mt5: "Advanced support",
  },
  {
    feature: "Programming Language",
    mt4: "MQL4",
    mt5: "MQL5",
  },
  {
    feature: "Automated Trading",
    mt4: true,
    mt5: true,
  },
  {
    feature: "Strategy Tester",
    mt4: "Single-threaded",
    mt5: "Multi-threaded and multi-currency",
  },
  {
    feature: "Hedging Account System",
    mt4: true,
    mt5: true,
  },
  {
    feature: "Netting Account System",
    mt4: false,
    mt5: true,
  },
  {
    feature: "Forex and Gold Trading",
    mt4: true,
    mt5: true,
  },
  {
    feature: "Supported Markets",
    mt4: "Primarily forex and CFDs",
    mt5: "Multi-asset trading",
  },
  {
    feature: "Mobile Applications",
    mt4: true,
    mt5: true,
  },
  {
    feature: "Demo Accounts",
    mt4: true,
    mt5: true,
  },
  {
    feature: "Platform Access Cost",
    mt4: "Generally free",
    mt5: "Generally free",
  },
];

function ComparisonValue({
  value,
  version,
}: {
  value: string | boolean;
  version: 4 | 5;
}) {
  if (typeof value === "boolean") {
    return (
      <span className="inline-flex items-center justify-center">
        {value ? (
          <CheckCircle2
            size={19}
            className="text-[#14876b]"
            aria-label="Available"
          />
        ) : (
          <XCircle
            size={19}
            className="text-slate-400"
            aria-label="Not available"
          />
        )}
      </span>
    );
  }

  return (
    <span
      className={`font-bold ${
        version === 4
          ? "text-[#176ac8]"
          : "text-[#14876b]"
      }`}
    >
      {value}
    </span>
  );
}

function PlatformComparisonTable() {
  return (
    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <BarChart3
          size={25}
          className="shrink-0 text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[15px] font-black leading-7 !text-white sm:text-[21px]">
          MetaTrader 4 vs MetaTrader 5 Comparison
        </h3>
      </div>

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[10px] sm:text-[13px]">
        <thead>
          <tr className="border-b border-slate-200 bg-[#edf4fc]">
            <th
              scope="col"
              className="w-[40%] px-2 py-3 !text-left font-black text-[#102747]"
            >
              Feature
            </th>

            <th
              scope="col"
              className="w-[30%] border-l border-blue-100 px-1 py-3 !text-center"
            >
              <PlatformMark version={4} />
            </th>

            <th
              scope="col"
              className="w-[30%] border-l border-blue-100 px-1 py-3 !text-center"
            >
              <PlatformMark version={5} />
            </th>
          </tr>
        </thead>

        <tbody>
          {comparisonRows.map((row) => (
            <tr
              key={row.feature}
              className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fc]"
            >
              <td className="break-words px-2 py-3.5 !text-left font-bold leading-6 text-[#102747] sm:px-4">
                {row.feature}
              </td>

              <td className="break-words border-l border-slate-100 px-1.5 py-3.5 !text-center align-middle leading-6 sm:px-3">
                <ComparisonValue
                  value={row.mt4}
                  version={4}
                />
              </td>

              <td className="break-words border-l border-slate-100 px-1.5 py-3.5 !text-center align-middle leading-6 sm:px-3">
                <ComparisonValue
                  value={row.mt5}
                  version={5}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        Available instruments, account systems, execution
        settings and platform features may vary depending
        on the broker, regulatory entity and platform version.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   PLATFORM PROS AND CONS
========================================================= */

function PlatformProsCons({
  version,
  pros,
  cons,
}: {
  version: 4 | 5;
  pros: string[];
  cons: string[];
}) {
  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#f5f8fc] p-4">
        <PlatformMark version={version} />

        <h3 className="!m-0 text-[14px] font-black text-[#102747] sm:text-[17px]">
          MetaTrader {version} Pros and Cons
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2">
        <div className="border-b border-slate-100 p-4 sm:border-b-0 sm:border-r">
          <div className="mb-4 flex items-center gap-2 text-[13px] font-black text-[#14876b]">
            <CheckCircle2 size={21} />
            Advantages
          </div>

          <div className="space-y-3">
            {pros.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-[#14876b]"
                />

                <span className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4">
          <div className="mb-4 flex items-center gap-2 text-[13px] font-black text-[#b45349]">
            <XCircle size={21} />
            Limitations
          </div>

          <div className="space-y-3">
            {cons.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2"
              >
                <XCircle
                  size={16}
                  className="mt-1 shrink-0 text-[#b45349]"
                />

                <span className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   TECHNICAL ANALYSIS COMPARISON
========================================================= */

const analysisFeatures = [
  {
    title: "Chart Timeframes",

    mt4: 9,

    mt5: 21,

    icon: Clock3,
  },
  {
    title: "Built-in Technical Indicators",

    mt4: 30,

    mt5: 38,

    icon: TrendingUp,
  },
  {
    title: "Graphical Objects",

    mt4: 31,

    mt5: 44,

    icon: BarChart3,
  },
  {
    title: "Pending Order Types",

    mt4: 4,

    mt5: 6,

    icon: Layers3,
  },
];

function TechnicalAnalysisChart() {
  return (
    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >
      <div className="border-b border-[#dce6ef] bg-[#f5f8fc] p-4 sm:p-5">
        <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">
          MT4 vs MT5 Trading Tools by the Numbers
        </h3>

        <div className="mt-3 flex justify-center gap-5">
          <span className="flex items-center gap-2 text-[12px] font-black text-[#176ac8]">
            <span className="h-3 w-3 rounded-sm bg-[#176ac8]" />
            MT4
          </span>

          <span className="flex items-center gap-2 text-[12px] font-black text-[#14876b]">
            <span className="h-3 w-3 rounded-sm bg-[#14876b]" />
            MT5
          </span>
        </div>
      </div>

      <div className="divide-y divide-slate-100 px-4 sm:px-6">
        {analysisFeatures.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="py-5"
            >
              <div className="mb-4 flex items-center gap-2">
                <Icon
                  size={19}
                  className="text-[#176ac8]"
                />

                <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {feature.title}
                </span>
              </div>

              {[
                {
                  label: "MT4",
                  value: feature.mt4,
                  color: "#176ac8",
                },
                {
                  label: "MT5",
                  value: feature.mt5,
                  color: "#14876b",
                },
              ].map((platform) => (
                <div
                  key={platform.label}
                  className="mb-3 flex items-center gap-3 last:mb-0"
                >
                  <span className="w-9 shrink-0 text-[11px] font-black text-slate-500">
                    {platform.label}
                  </span>

                  <div className="h-4 flex-1 overflow-hidden rounded-md bg-slate-100 sm:h-5">
                    <div
                      className="h-full rounded-md"
                      style={{
                        width: `${
                          (platform.value / feature.mt5) *
                          100
                        }%`,
                        backgroundColor: platform.color,
                      }}
                    />
                  </div>

                  <span
                    className="w-8 shrink-0 text-center text-[15px] font-black sm:text-[18px]"
                    style={{
                      color: platform.color,
                    }}
                  >
                    {platform.value}
                  </span>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <figcaption className="border-t border-slate-200 px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        Standard built-in platform tools based on official
        MetaQuotes specifications, excluding third-party
        indicators and extensions.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   PENDING ORDER TYPES
========================================================= */

const pendingOrders = [
  {
    name: "Buy Limit",

    description:
      "Places a buy limit order below the current market price.",

    mt4: true,
  },
  {
    name: "Sell Limit",

    description:
      "Places a sell limit order above the current market price.",

    mt4: true,
  },
  {
    name: "Buy Stop",

    description:
      "Triggers a buy order when the price reaches a higher level.",

    mt4: true,
  },
  {
    name: "Sell Stop",

    description:
      "Triggers a sell order when the price reaches a lower level.",

    mt4: true,
  },
  {
    name: "Buy Stop Limit",

    description:
      "Places a buy limit order once a specified stop price is reached.",

    mt4: false,
  },
  {
    name: "Sell Stop Limit",

    description:
      "Places a sell limit order once a specified stop price is reached.",

    mt4: false,
  },
];

function PendingOrdersTable() {
  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Layers3
          size={24}
          className="shrink-0 text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[15px] font-black !text-white sm:text-[19px]">
          Supported Pending Order Types
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {pendingOrders.map((order) => (
          <div
            key={order.name}
            className="flex items-center gap-3 p-3 odd:bg-white even:bg-[#f5f8fc] sm:p-4"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {order.name}
              </div>

              <div className="mt-1 text-[10px] leading-6 text-slate-500 sm:text-[12px]">
                {order.description}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span
                className={`rounded-md px-2 py-1 text-[10px] font-black ${
                  order.mt4
                    ? "bg-blue-50 text-[#176ac8]"
                    : "bg-slate-100 text-slate-400 line-through"
                }`}
              >
                MT4
              </span>

              <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-black text-[#14876b]">
                MT5
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   HEDGING VS NETTING
========================================================= */

function PositionSystems() {
  return (
    <div
      dir="ltr"
      className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
    >
      <div className="overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">
        <div className="border-b border-blue-100 bg-[#edf4fc] p-4">
          <div className="text-center text-[21px] font-black text-[#176ac8]">
            Hedging
          </div>

          <div className="mt-1 text-center text-[11px] font-bold text-slate-500">
            Separate Positions
          </div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-center">
              <div className="text-[11px] font-bold text-emerald-700">
                BUY
              </div>

              <div className="mt-1 text-[21px] font-black text-emerald-700">
                1 Lot
              </div>
            </div>

            <div className="rounded-lg border border-red-100 bg-red-50 p-3 text-center">
              <div className="text-[11px] font-bold text-red-700">
                SELL
              </div>

              <div className="mt-1 text-[21px] font-black text-red-700">
                0.4 Lot
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-slate-100 p-3 text-center text-[12px] font-black text-[#102747]">
            Two separate positions on the same instrument
          </div>

          <div className="mt-3 text-center text-[11px] font-bold text-[#176ac8]">
            Supported by MT4 and MT5
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">
        <div className="border-b border-emerald-100 bg-emerald-50 p-4">
          <div className="text-center text-[21px] font-black text-[#14876b]">
            Netting
          </div>

          <div className="mt-1 text-center text-[11px] font-bold text-slate-500">
            Combined Net Position
          </div>
        </div>

        <div className="p-4">
          <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-center">
            <div className="text-[11px] font-bold text-emerald-700">
              NET BUY POSITION
            </div>

            <div className="mt-1 text-[21px] font-black text-emerald-700">
              0.6 Lot
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-slate-100 p-3 text-center text-[12px] font-black text-[#102747]">
            One combined net buy position
          </div>

          <div className="mt-3 text-center text-[11px] font-bold text-[#14876b]">
            Supported by MT5 on eligible accounts
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   AUTOMATED TRADING
========================================================= */

function AutomatedTradingComparison() {
  const platforms = [
    {
      version: 4 as const,

      language: "MQL4",

      color: "#176ac8",

      features: [
        "Supports custom indicators and Expert Advisors.",
        "Compatible with existing MQL4 trading systems.",
        "Single-threaded historical strategy testing.",
      ],
    },
    {
      version: 5 as const,

      language: "MQL5",

      color: "#14876b",

      features: [
        "Supports advanced MQL5 Expert Advisors.",
        "Multi-threaded and multi-currency backtesting.",
        "Advanced strategy optimisation capabilities.",
      ],
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
    >
      {platforms.map((platform) => (
        <div
          key={platform.version}
          className="flex flex-col overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
        >
          <div className="flex items-center justify-between border-b border-slate-100 bg-[#f5f8fc] p-4">
            <Code2
              size={27}
              style={{
                color: platform.color,
              }}
            />

            <PlatformMark
              version={platform.version}
            />
          </div>

          <div className="p-4">
            <div className="mb-4 rounded-lg bg-[#102747] p-4 text-center font-mono text-[26px] font-black text-white">
              {platform.language}
            </div>

            <div className="space-y-3">
              {platform.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0"
                    style={{
                      color: platform.color,
                    }}
                  />

                  <span className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   BROKER SHOWCASE
   DYNAMIC LOGOS AND RATINGS FROM SUPABASE
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: BrokerData[];
}) {
  const orderedBrokers = SELECTED_BROKERS
    .map((selected) => {
      const broker = brokers.find(
        (item) => item.slug === selected.slug
      );

      if (!broker) return null;

      return {
        ...broker,
        displayName: broker.name_en || selected.name,
      };
    })
    .filter(
      (broker): broker is NonNullable<typeof broker> =>
        broker !== null
    );

  if (!orderedBrokers.length) return null;

  return (
    <aside
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      {/* HEADER */}
      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">
        <Monitor
          size={25}
          className="shrink-0 text-[#91c7ff]"
        />

        <div>
          <h3 className="!m-0 text-[16px] font-black leading-7 !text-white sm:text-[21px]">
            Forex Brokers Offering MT4 and MT5
          </h3>

          <p className="!m-0 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">
            Compare trading platforms and broker ratings
          </p>
        </div>
      </div>

      {/* DESKTOP & IPAD HEADER */}
      <div className="hidden grid-cols-[minmax(0,1.5fr)_0.7fr_0.5fr_0.5fr_1fr] items-center gap-3 border-b border-blue-100 bg-[#edf4fc] px-4 py-3 text-center text-[12px] font-black text-[#102747] md:grid">
        <div className="text-left">Forex Broker</div>
        <div>Rating</div>
        <div>MT4</div>
        <div>MT5</div>
        <div>Details</div>
      </div>

      {/* BROKER ROWS */}
      <div className="divide-y divide-slate-200">
        {orderedBrokers.map((broker) => {
          const reviewUrl = `/en/brokers/${broker.slug}`;

          const rating =
            broker.rating !== null &&
            Number.isFinite(Number(broker.rating))
              ? Number(broker.rating).toFixed(2)
              : "—";

          return (
            <div
              key={broker.id}
              className="group grid grid-cols-[minmax(0,1fr)_85px] items-center gap-x-3 gap-y-3 px-3 py-3 transition odd:bg-white even:bg-[#f7faff] hover:bg-blue-50/50 md:grid-cols-[minmax(0,1.5fr)_0.7fr_0.5fr_0.5fr_1fr] md:px-4"
            >
              {/* LOGO AND NAME */}
              <Link
                href={reviewUrl}
                className="flex min-w-0 items-center gap-2 !no-underline lg:gap-4"
              >
                <div className="flex h-[52px] w-[95px] shrink-0 items-center justify-center md:w-[105px] lg:w-[135px]">
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`${broker.displayName} broker logo`}
                      loading="lazy"
                      className="!m-0 !h-[48px] !w-full !max-w-full !rounded-none object-contain md:!h-[52px]"
                    />
                  ) : (
                    <span className="text-[13px] font-black text-[#102747]">
                      {broker.displayName}
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="break-words text-[12px] font-black leading-6 text-[#102747] lg:text-[15px]">
                    {broker.displayName}
                  </div>

                  <div className="text-[10px] leading-5 text-slate-500">
                    Forex & CFD Broker
                  </div>
                </div>
              </Link>

              {/* RATING */}
              <div className="text-center">
                <div className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-[#edf4fc] px-3 py-2 text-[18px] font-black leading-none text-[#176ac8] lg:text-[22px]">
                  {rating}

                  <span className="text-[14px] text-amber-500">
                    ★
                  </span>
                </div>

                <div className="mt-1 text-[9px] font-medium text-slate-500 md:hidden">
                  Broker Rating
                </div>
              </div>

              {/* MT4 DESKTOP */}
              <div className="hidden justify-center md:flex">
                <CheckCircle2
                  size={23}
                  className="text-[#14876b]"
                  aria-label="MT4 available"
                />
              </div>

              {/* MT5 DESKTOP */}
              <div className="hidden justify-center md:flex">
                <CheckCircle2
                  size={23}
                  className="text-[#14876b]"
                  aria-label="MT5 available"
                />
              </div>

              {/* REVIEW BUTTON DESKTOP */}
              <Link
                href={reviewUrl}
                className="hidden min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9] md:flex lg:text-[13px]"
              >
                Broker Review
                <ArrowRight size={15} />
              </Link>

              {/* MOBILE PLATFORMS */}
              <div className="flex flex-wrap items-center justify-start gap-2 md:hidden">
                <span className="inline-flex items-center gap-1 rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-[11px] font-black text-[#176ac8]">
                  <CheckCircle2 size={13} />
                  MT4
                </span>

                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-100 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-black text-[#14876b]">
                  <CheckCircle2 size={13} />
                  MT5
                </span>
              </div>

              {/* MOBILE REVIEW BUTTON */}
              <Link
                href={reviewUrl}
                className="flex min-h-[34px] items-center justify-center gap-1 rounded-lg bg-[#176ac8] px-1.5 text-[10px] font-black !text-white !no-underline md:hidden"
              >
                Review
                <ArrowRight size={12} />
              </Link>
            </div>
          );
        })}
      </div>

      {/* COMPARISON LINKS */}
      <div className="grid grid-cols-2 gap-2 border-t border-[#dce6ef] bg-[#f5f8fc] p-3">
        <Link
          href={LINKS.compare}
          className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
        >
          <ArrowLeftRight size={15} />
          Compare Forex Brokers
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
        >
          Compare Trading Accounts
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* DISCLAIMER */}
      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        Brokers are presented in no particular ranking
        order. Platform availability may vary by country
        of residence, account type and regulatory entity.
        Broker Alarab may receive compensation through
        certain commercial referral links.
      </div>
    </aside>
  );
}

/* =========================================================
   PLATFORM SELECTION TABLE
========================================================= */

const platformChoices = [
  {
    user: "Beginner Traders",

    platform: "MT4 or MT5",

    description:
      "Both offer essential trading functions. Choose according to usability and learning requirements.",
  },
  {
    user: "Traditional Forex Traders",

    platform: "MT4 or MT5",

    description:
      "Both platforms support the core tools required for currency trading.",
  },
  {
    user: "Gold Traders",

    platform: "MT4 or MT5",

    description:
      "Gold spreads, contract specifications and execution conditions matter more than platform branding.",
  },
  {
    user: "Scalpers",

    platform: "MT4 or MT5",

    description:
      "Suitability depends largely on trading costs, latency, liquidity and broker execution.",
  },
  {
    user: "Advanced Technical Analysts",

    platform: "MT5",

    description:
      "Offers more built-in indicators, chart timeframes and graphical tools.",
  },
  {
    user: "Algorithmic Strategy Developers",

    platform: "MT5",

    description:
      "Provides advanced multi-threaded and multi-currency strategy testing.",
  },
  {
    user: "Existing MQL4 EA Users",

    platform: "MT4",

    description:
      "Maintains compatibility with existing MT4 Expert Advisors and custom indicators.",
  },
  {
    user: "Multi-Asset Traders",

    platform: "MT5",

    description:
      "Its platform architecture supports a broader range of markets and asset classes.",
  },
];

function PlatformChoiceTable() {
  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <GraduationCap
          size={27}
          className="shrink-0 text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[21px]">
          Which Platform Suits Your Trading Style?
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {platformChoices.map((item) => (
          <div
            key={item.user}
            className="flex items-center justify-between gap-3 p-3 odd:bg-white even:bg-[#f5f8fc] sm:p-4"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {item.user}
              </div>

              <div className="mt-1 text-[10px] leading-6 text-slate-500 sm:text-[12px]">
                {item.description}
              </div>
            </div>

            <span
              className={`shrink-0 rounded-lg px-2.5 py-2 text-[11px] font-black sm:px-4 sm:text-[13px] ${
                item.platform === "MT5"
                  ? "bg-emerald-50 text-[#14876b]"
                  : "bg-blue-50 text-[#176ac8]"
              }`}
            >
              {item.platform}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   RELATED TRADING GUIDES
========================================================= */

function RelatedGuides() {
  const items = [
    {
      title: "How to Choose a Forex Broker",

      description:
        "Understand the key factors when selecting a trading provider.",

      href: LINKS.chooseBroker,

      icon: ShieldCheck,
    },
    {
      title: "Standard vs Raw Spread Accounts",

      description:
        "Compare account structures, spreads and trading commissions.",

      href: LINKS.standardRaw,

      icon: ArrowLeftRight,
    },
    {
      title: "Gold Trading for Beginners",

      description:
        "Explore the fundamentals and risks of trading gold.",

      href: LINKS.goldBeginners,

      icon: Coins,
    },
    {
      title: "Lowest Spread Forex Brokers",

      description:
        "Compare available spread data and trading costs.",

      href: LINKS.lowestSpread,

      icon: BarChart3,
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2"
    >
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 items-center gap-3 rounded-[14px] border border-[#dce6ef] bg-[#f7faff] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">
              <Icon size={22} />
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                {item.title}
              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                {item.description}
              </p>
            </div>

            <ArrowRight
              size={17}
              className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
            />
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   MIGRATION CHECKLIST
========================================================= */

const migrationSteps = [
  {
    title: "Check Whether Your Broker Offers MT5",

    description:
      "Confirm platform availability, account types and access to your preferred financial instruments.",
  },
  {
    title: "Open a Compatible MT5 Account",

    description:
      "You will generally need a separate MT5 trading account with the appropriate login credentials and server details.",
  },
  {
    title: "Review Your Indicators and Expert Advisors",

    description:
      "Check whether your existing indicators and automated trading systems have compatible MQL5 versions.",
  },
  {
    title: "Test Your Strategy on a Demo Account",

    description:
      "Familiarise yourself with order execution, position management, platform settings and risk controls.",
  },
  {
    title: "Review Existing Positions and Account Funds",

    description:
      "Open positions do not normally transfer automatically between MT4 and MT5. Confirm your broker's procedures before transferring funds or changing existing positions.",
  },
];

function MigrationSteps() {
  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <ArrowLeftRight
          size={25}
          className="shrink-0 text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[20px]">
          Five Steps to Switch from MT4 to MT5
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {migrationSteps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 p-4 odd:bg-white even:bg-[#f5f8fc]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[13px] font-black text-white">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div>
              <h3 className="!m-0 text-[13px] font-black leading-7 text-[#102747] sm:text-[15px]">
                {step.title}
              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">
                {step.description}
              </p>
            </div>
          </div>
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
    question:
      "What is the main difference between MT4 and MT5?",

    answer:
      "MetaTrader 4 was designed primarily for forex trading, while MetaTrader 5 is a multi-asset platform with 21 timeframes, 38 built-in technical indicators, six pending order types, an integrated economic calendar and more advanced automated trading and strategy testing capabilities.",
  },
  {
    question:
      "Is MT5 better than MT4?",

    answer:
      "MT5 offers more built-in tools and more advanced strategy testing than MT4. However, MT4 remains suitable for traders who prefer its interface or depend on existing MQL4 indicators and Expert Advisors. The better platform depends on individual requirements and broker conditions.",
  },
  {
    question:
      "Which is better for beginners, MT4 or MT5?",

    answer:
      "Both platforms can be used by beginners. MT4 may feel simpler to traders who only require basic forex tools, while MT5 offers additional capabilities that may become useful as their experience grows. Demo accounts allow beginners to explore both platforms without risking real funds.",
  },
  {
    question:
      "Is MT4 or MT5 better for gold trading?",

    answer:
      "Both MT4 and MT5 can support gold trading if the broker provides the instrument. Gold spreads, commissions, contract sizes, execution conditions and available analytical tools are more important than the platform name alone.",
  },
  {
    question:
      "Is MT5 faster than MT4?",

    answer:
      "MT5 has more advanced processing and strategy testing capabilities. However, actual trade execution speed also depends on the broker's servers, liquidity providers, network connection and market conditions. MT5 does not guarantee faster execution for every trade.",
  },
  {
    question:
      "Can I use my MT4 account on MT5?",

    answer:
      "Generally, no. MT4 and MT5 accounts use different platform infrastructure and server systems. Traders normally need to open a separate MT5 account with their broker to access the newer platform.",
  },
  {
    question:
      "Do MT4 Expert Advisors and indicators work on MT5?",

    answer:
      "Compiled MT4 programs in EX4 format do not run directly on MT5. Expert Advisors and custom indicators developed for MQL4 generally require modification, conversion or redevelopment before they can operate in the MQL5 environment.",
  },
  {
    question:
      "Are MetaTrader 4 and MetaTrader 5 free to use?",

    answer:
      "Forex brokers generally provide MT4 and MT5 access without a direct platform subscription fee. However, trading costs may include spreads, commissions and overnight financing charges. Optional indicators, Expert Advisors, hosting and other services may also involve additional fees.",
  },
  {
    question:
      "Does MT5 have lower spreads than MT4?",

    answer:
      "Not necessarily. Spreads are determined primarily by the broker, account type, financial instrument, liquidity and market conditions. Different trading accounts may have different pricing regardless of whether they use MT4 or MT5.",
  },
];

/* =========================================================
   ARTICLE SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 space-y-2.5">
      {sources.map((source, index) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[12px] font-black text-[#176ac8]">
            {index + 1}
          </span>

          <span className="min-w-0 flex-1 text-[12px] font-bold leading-7 text-[#102747] sm:text-[13px]">
            {source.title}
          </span>

          <ExternalLink
            size={16}
            className="shrink-0 text-[#176ac8]"
          />
        </a>
      ))}
    </div>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function MT4vsMT5PageEN() {
  const brokers = await getSelectedBrokers();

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
        <ArticleStructuredData config={ARTICLE_SEO} />
      }
      introduction={
        <>
          <Paragraph>
            Choosing between{" "}
            <Strong>MetaTrader 4 (MT4)</Strong> and{" "}
            <Strong>MetaTrader 5 (MT5)</Strong> is one
            of the most common decisions forex traders
            face when opening a trading account. Although
            both platforms share a similar appearance,
            they differ significantly in their analytical
            tools, order types and automated trading
            capabilities.
          </Paragraph>

          <Paragraph>
            The main difference between MT4 and MT5 is
            that MetaTrader 5 provides more advanced
            charting tools, additional order types and
            a more powerful strategy tester, while
            MetaTrader 4 remains a practical option
            for traditional forex trading and existing
            MQL4 trading systems.
          </Paragraph>

          <Paragraph>
            But is MT5 always the better choice? This
            Broker Alarab comparison examines both
            platforms from a practical trading
            perspective, including forex, gold, scalping
            and automated strategies.
          </Paragraph>

          <QuickComparison />
        </>
      }
    >
      {/* =================================================
          SECTION 1 — FULL COMPARISON
      ================================================= */}

      <ArticleSection
        id="mt4-mt5-comparison"
        eyebrow="Trading Platform Comparison"
        title="MT4 vs MT5: Side-by-Side Comparison Table"
      >
        <Paragraph>
          MetaTrader 4 and MetaTrader 5 are both
          developed by MetaQuotes, but they were designed
          with different technical architectures and
          trading requirements. The table below
          summarises their most important differences.
        </Paragraph>

        <PlatformComparisonTable />

        <Note title="Is MetaTrader 5 Always Better?">
          MT5 offers more built-in features than MT4,
          but more features do not automatically make
          it the better platform for every trader.
          Compatibility with existing trading tools
          and strategies can be more important than
          access to additional functionality.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 2 — METATRADER 4
      ================================================= */}

      <ArticleSection
        id="what-is-mt4"
        eyebrow="MetaTrader 4"
        title="What Is MetaTrader 4 (MT4)?"
      >
        <Paragraph>
          MetaTrader 4 is an electronic trading platform
          introduced by MetaQuotes in 2005. Originally
          designed for foreign exchange trading, MT4
          became widely available through forex and
          CFD brokers around the world.
        </Paragraph>

        <Paragraph>
          The platform combines price charts, technical
          indicators, essential order management tools
          and support for automated trading programs
          known as Expert Advisors, or EAs.
        </Paragraph>

        <PlatformProsCons
          version={4}
          pros={[
            "A familiar and relatively straightforward trading interface.",
            "An established ecosystem of custom indicators and Expert Advisors.",
            "Suitable for forex and gold trading where supported by the broker.",
            "Supports manual trading, automated strategies and demo accounts.",
          ]}
          cons={[
            "Fewer built-in indicators and chart timeframes than MT5.",
            "No equivalent integrated economic calendar.",
            "More limited strategy testing capabilities.",
            "Cannot directly run programs developed for MQL5.",
          ]}
        />

        <Paragraph>
          MT4 remains particularly relevant to traders
          who already use MQL4 indicators, automated
          systems or established technical analysis
          workflows.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 3 — METATRADER 5
      ================================================= */}

      <ArticleSection
        id="what-is-mt5"
        eyebrow="MetaTrader 5"
        title="What Is MetaTrader 5 (MT5)?"
      >
        <Paragraph>
          MetaTrader 5 was introduced in 2010 as a
          multi-asset trading platform. Its architecture
          supports a wider range of financial markets,
          including forex, exchange-traded securities,
          futures and CFDs, depending on the broker
          and applicable market access.
        </Paragraph>

        <Paragraph>
          MT5 offers 21 chart timeframes, additional
          pending order types, an integrated economic
          calendar and more advanced tools for developing,
          testing and optimising automated strategies.
        </Paragraph>

        <PlatformProsCons
          version={5}
          pros={[
            "21 timeframes and 38 built-in technical indicators.",
            "Six types of pending trading orders.",
            "Integrated economic calendar and advanced market depth functionality.",
            "Multi-threaded and multi-currency strategy testing.",
            "Support for both hedging and netting account systems.",
          ]}
          cons={[
            "Additional functionality may require a longer learning period.",
            "Existing MT4 Expert Advisors are not directly compatible.",
            "Migrating an established strategy may require redevelopment.",
            "Available instruments and features depend on the broker.",
          ]}
        />
      </ArticleSection>

      {/* =================================================
          SECTION 4 — TECHNICAL ANALYSIS
      ================================================= */}

      <ArticleSection
        id="technical-analysis"
        eyebrow="Technical Analysis"
        title="MT4 vs MT5: Technical Indicators and Charting Tools"
      >
        <Paragraph>
          The difference between MetaTrader 4 and
          MetaTrader 5 becomes particularly noticeable
          when comparing their built-in technical
          analysis capabilities.
        </Paragraph>

        <TechnicalAnalysisChart />

        <SubHeading>
          Chart Timeframes and Technical Indicators
        </SubHeading>

        <Paragraph>
          MT4 provides nine standard chart timeframes,
          while MT5 expands this selection to 21.
          Additional periods include two-minute,
          three-minute, six-minute, two-hour and
          three-hour charts, offering greater flexibility
          when examining price movements across
          different market conditions.
        </Paragraph>

        <SubHeading>
          Integrated Economic Calendar
        </SubHeading>

        <Paragraph>
          MT5 includes an economic calendar that allows
          traders to monitor macroeconomic releases
          and scheduled events. MT4 does not provide
          an equivalent built-in calendar, although
          traders can use external calendars and
          compatible third-party tools.
        </Paragraph>

        <Paragraph>
          Traders can also monitor global trading
          sessions using the Broker Alarab{" "}
          <Link
            href={LINKS.marketHours}
            className="font-bold text-[#176ac8] hover:underline"
          >
            forex market hours tool
          </Link>
          , which displays the opening and closing
          times of major financial markets.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 5 — ORDERS AND EXECUTION
      ================================================= */}

      <ArticleSection
        id="trading-orders"
        eyebrow="Trading Orders and Execution"
        title="MT4 vs MT5: Order Types, Execution and Position Management"
      >
        <Paragraph>
          Both MetaTrader platforms support market
          orders, stop-loss orders and take-profit
          orders. However, MT5 provides two additional
          pending order types, allowing more flexible
          entry conditions for certain trading strategies.
        </Paragraph>

        <PendingOrdersTable />

        <SubHeading>
          Hedging vs Netting
        </SubHeading>

        <Paragraph>
          Under a hedging system, traders can hold
          separate positions on the same financial
          instrument. A netting system combines
          transactions on the same instrument into
          one net position.
        </Paragraph>

        <Paragraph>
          MT5 supports both accounting systems, while
          MT4 generally uses separate positions.
          Availability depends on account settings,
          broker configuration and applicable
          regulatory restrictions.
        </Paragraph>

        <PositionSystems />

        <Note title="Does MT5 Execute Trades Faster Than MT4?">
          Although MT5 has a more advanced technical
          architecture, actual order execution speed
          depends on factors such as broker servers,
          liquidity, execution policies, network latency
          and market conditions. Choosing MT5 does not
          automatically guarantee faster execution
          or lower slippage.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 6 — AUTOMATED TRADING
      ================================================= */}

      <ArticleSection
        id="automated-trading"
        eyebrow="Algorithmic Trading"
        title="MT4 vs MT5 for Automated Trading and Expert Advisors"
      >
        <Paragraph>
          Both platforms allow traders to use automated
          trading systems, custom indicators and Expert
          Advisors. However, they rely on different
          programming environments: MQL4 for MetaTrader
          4 and MQL5 for MetaTrader 5.
        </Paragraph>

        <AutomatedTradingComparison />

        <SubHeading>
          MT4 vs MT5 Strategy Tester
        </SubHeading>

        <Paragraph>
          One of the most significant advantages of
          MT5 is its more advanced strategy tester.
          It supports multi-threaded processing and
          multi-currency testing, allowing developers
          to evaluate automated strategies using
          historical market data.
        </Paragraph>

        <Paragraph>
          MT5 can also use multiple processing resources
          during strategy optimisation, making it
          particularly useful when evaluating a large
          number of parameter combinations.
        </Paragraph>

        <Note title="Expert Advisor Compatibility">
          Compiled MT4 Expert Advisors in EX4 format
          cannot run directly on MT5. Existing automated
          strategies may require modification or
          redevelopment for MQL5. Historical backtesting
          results do not guarantee future trading
          performance.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 7 — GOLD, FOREX AND SCALPING
      ================================================= */}

      <ArticleSection
        id="gold-forex-scalping"
        eyebrow="Trading Style Comparison"
        title="MT4 vs MT5 for Gold, Forex and Scalping"
      >
        <Paragraph>
          The most suitable trading platform depends
          largely on the instruments you trade and
          the tools your strategy requires. There is
          no universal advantage that applies to every
          trading style.
        </Paragraph>

        <div className="!my-6 space-y-3">
          {[
            {
              title: "Gold Trading (XAU/USD)",

              icon: Coins,

              description:
                "Both platforms can support gold trading where available through the broker. Compare gold spreads, commissions, contract sizes and execution conditions. MT5 may provide additional flexibility for traders who use advanced technical analysis.",

              href: LINKS.goldBrokers,

              button: "Explore Gold Trading Brokers",
            },
            {
              title: "Forex Trading",

              icon: Globe2,

              description:
                "MT4 and MT5 both provide essential tools for analysing currency pairs, placing orders and managing positions. Traditional forex traders may find MT4 sufficient, while MT5 offers additional tools for more complex strategies.",

              href: LINKS.brokers,

              button: "Explore Forex Brokers",
            },
            {
              title: "Scalping and Short-Term Trading",

              icon: Zap,

              description:
                "Neither platform guarantees lower trading costs or better scalping results. Execution latency, spreads, commissions, slippage and the broker's trading policies can have a greater impact on short-term trading performance.",

              href: LINKS.lowestSpread,

              button: "Compare Low Spread Brokers",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-[15px] border border-[#dce6ef] bg-[#f7faff] p-4 sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">
                    <Icon size={25} />
                  </span>

                  <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">
                    {item.title}
                  </h3>
                </div>

                <p className="!mb-0 mt-3 text-[12px] leading-8 text-slate-600 sm:text-[13px]">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-3 inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-2 text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
                >
                  {item.button}

                  <ArrowRight size={15} />
                </Link>
              </div>
            );
          })}
        </div>

        <Paragraph>
          Before selecting a platform, it is also
          worth understanding the difference between{" "}
          <Link
            href={LINKS.standardRaw}
            className="font-bold text-[#176ac8] hover:underline"
          >
            Standard and Raw Spread accounts
          </Link>
          . The account pricing structure can affect
          trading costs more directly than the choice
          between MetaTrader 4 and MetaTrader 5.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 8 — SELECTED BROKERS
      ================================================= */}

      <ArticleSection
        id="supported-brokers"
        eyebrow="Forex Brokers and Trading Platforms"
        title="Which Forex Brokers Offer Both MT4 and MT5?"
      >
        <Paragraph>
          Many international forex brokers offer both
          MetaTrader platforms, allowing traders to
          select their preferred trading environment
          without necessarily changing providers.
        </Paragraph>

        <Paragraph>
          Exness, Equiti, XS, IC Markets and Pepperstone
          are selected examples of brokers offering
          MetaTrader platforms. Availability of MT4
          and MT5 may differ depending on the broker's
          legal entity, account type and country of
          residence.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <Paragraph>
          Platform availability alone does not determine
          the quality or suitability of a forex broker.
          Traders should also examine regulatory status,
          trading fees, withdrawal policies and execution
          conditions.
        </Paragraph>

        <Paragraph>
          Our guide on{" "}
          <Link
            href={LINKS.verifyLicense}
            className="font-bold text-[#176ac8] hover:underline"
          >
            how to verify a forex broker's licence
          </Link>{" "}
          explains how to check the legal entity and
          relevant financial regulator before opening
          a trading account.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 9 — CHOOSE YOUR PLATFORM
      ================================================= */}

      <ArticleSection
        id="choose-platform"
        eyebrow="Platform Selection Guide"
        title="MT4 or MT5: Which Trading Platform Should You Choose?"
      >
        <Paragraph>
          For traders starting without existing indicators
          or Expert Advisors, MT5 offers more flexibility
          for learning advanced analytical tools and
          exploring different financial markets.
        </Paragraph>

        <Paragraph>
          However, traders who already have a working
          MT4 strategy may have little reason to migrate
          solely because a newer platform is available.
          Compatibility, trading requirements and account
          conditions should guide the decision.
        </Paragraph>

        <PlatformChoiceTable />

        <SubHeading>
          Is MT4 or MT5 Better for Beginners?
        </SubHeading>

        <Paragraph>
          Both platforms provide the core functions
          beginners need to learn order placement,
          technical analysis and position management.
          MT4 may appear less complicated, while MT5
          offers additional tools that can be explored
          as experience develops.
        </Paragraph>

        <Paragraph>
          Using demo accounts on both platforms can
          help beginners understand their differences
          without exposing real funds to trading risk.
        </Paragraph>

        <RelatedGuides />
      </ArticleSection>

      {/* =================================================
          SECTION 10 — PLATFORM MIGRATION
      ================================================= */}

      <ArticleSection
        id="switch-to-mt5"
        eyebrow="Switching Trading Platforms"
        title="Can You Switch from MT4 to MT5?"
      >
        <Paragraph>
          Switching from MetaTrader 4 to MetaTrader 5
          is possible when your broker supports both
          platforms. However, MT5 is not simply a
          software update for MT4.
        </Paragraph>

        <Paragraph>
          You will generally need a compatible MT5
          trading account and may need to reconfigure
          indicators, chart templates, Expert Advisors
          and trading preferences.
        </Paragraph>

        <MigrationSteps />

        <div className="!my-6 overflow-hidden rounded-[16px] border border-blue-200 bg-[#edf4fc] p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <Monitor
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <h3 className="!m-0 text-[17px] font-black text-[#102747]">
              Final Verdict: MT4 vs MT5
            </h3>
          </div>

          <div className="mt-3">
            <Paragraph>
              MetaTrader 5 has a clear advantage in
              built-in technical analysis tools, pending
              order flexibility, multi-asset architecture
              and automated strategy testing.
            </Paragraph>

            <Paragraph>
              MetaTrader 4 remains a practical platform
              for traders who prefer its traditional
              interface or rely on existing MQL4
              indicators and automated trading systems.
            </Paragraph>

            <Paragraph>
              Ultimately, neither platform guarantees
              better trading results. The most suitable
              choice depends on your trading strategy,
              required tools, broker conditions and
              approach to risk management.
            </Paragraph>
          </div>
        </div>
      </ArticleSection>

      {/* =================================================
          SECTION 11 — FAQ
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Common Questions About MT4 vs MT5"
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

      {/* =================================================
          SECTION 12 — SOURCES
      ================================================= */}

      <ArticleSection
        id="sources"
        eyebrow="Official References"
        title="Sources"
      >
        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 sm:p-4">
          <div className="flex items-start gap-2.5">
            <Info
              size={18}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">
              This article is provided for educational
              and informational purposes. Platform
              features, financial instruments and
              account conditions may vary depending
              on the broker and regulatory entity.
              Trading forex and CFDs involves
              significant financial risk, particularly
              when using leverage.
            </p>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* ================= END ARTICLE ================= */
