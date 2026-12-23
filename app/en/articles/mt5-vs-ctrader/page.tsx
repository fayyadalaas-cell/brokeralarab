import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  ExternalLink,
  Monitor,
  Smartphone,
  Globe2,
  ChartCandlestick,
  BarChart3,
  Layers,
  Bot,
  Code2,
  Cloud,
  Wallet,
  Calculator,
  Users,
  CheckCircle2,
  ShieldCheck,
  Info,
  Clock,
  Activity,
  SlidersHorizontal,
  Zap,
  FileText,
  Star,
  Scale,
  TrendingUp,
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
   ENGLISH ARTICLE — MT5 VS CTRADER
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "mt5-vs-ctrader";

const HERO_IMAGE =
  "/articles/mt5-vs-ctrader.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "MT5 vs cTrader: Key Differences",

  seoTitle:
    "MT5 vs cTrader: Which Platform Is Better?",

  description:
    "Compare MetaTrader 5 and cTrader across technical analysis, order execution, automated trading, market depth, trading costs and supported forex brokers.",

  subcategory: CATEGORY,

  articleType:
    "Trading Platform Comparison",

  breadcrumb:
    "MT5 vs cTrader",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-22",

  modified:
    "2026-12-22",

  heroAlt:
    "Comparison of MetaTrader 5 and cTrader trading platforms, technical analysis tools and financial market order execution",

  heroCaption:
    "MetaTrader 5 and cTrader differ in their user experience, automated trading environments, charting tools and position management features.",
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

  licenses:
    "/en/licenses",

  ecnStp:
    "/en/articles/ecn-vs-stp-forex-brokers",

  copyTrading:
    "/en/articles/what-is-copy-trading",

  spread:
    "/en/learn-trading/spread",

  fixedVariableSpread:
    "/en/articles/fixed-vs-variable-spread",

  swap:
    "/en/articles/forex-swap-fees-calculation",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  margin:
    "/en/articles/forex-balance-vs-free-margin",

  icmarkets:
    "/en/brokers/icmarkets",

  pepperstone:
    "/en/brokers/pepperstone",

  fxpro:
    "/en/brokers/fxpro",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "MetaTrader 5 — Official Technical Analysis Tools",

    url:
      "https://www.metatrader5.com/en/trading-platform/technical-analysis",
  },

  {
    title:
      "cTrader — Official Platform and Algorithmic Trading Documentation",

    url:
      "https://help.ctrader.com/",
  },
];

/* =========================================================
   BROKER SELECTION
========================================================= */

const BROKER_SELECTION = [
  {
    name: "IC Markets",

    aliases: [
      "icmarkets",
      "ic-markets",
      "ic-markets-global",
    ],

    description:
      "Compare Raw Spread accounts, MT5 and cTrader availability, and platform-specific trading commissions.",
  },

  {
    name: "Pepperstone",

    aliases: [
      "pepperstone",
    ],

    description:
      "Explore Standard and Razor accounts, available trading platforms and execution costs.",
  },

  {
    name: "FxPro",

    aliases: [
      "fxpro",
      "fx-pro",
    ],

    description:
      "Compare MT5 and cTrader accounts, trading conditions, fees and available financial instruments.",
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = Broker & {
  displayName: string;
  description: string;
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

/* =========================================================
   GET BROKERS FROM SUPABASE
========================================================= */

async function getBrokers(): Promise<
  PreparedBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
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
        "[MT5 vs cTrader EN]",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as Broker[];

    const selected: PreparedBroker[] = [];

    for (const item of BROKER_SELECTION) {
      const broker = brokers.find((broker) => {
        const slug = normalizeName(
          broker.slug
        );

        const name = normalizeName(
          broker.name
        );

        const nameEn = normalizeName(
          broker.name_en
        );

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            name === normalizeName(item.name) ||
            nameEn === normalizeName(item.name)
          )
        );
      });

      if (
        broker &&
        !selected.some(
          (existing) =>
            existing.slug === broker.slug
        )
      ) {
        selected.push({
          ...broker,

          displayName:
            item.name,

          description:
            item.description,
        });
      }
    }

    return selected;
  } catch (error) {
    console.error(
      "[MT5 vs cTrader EN]",
      error
    );

    return [];
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What is the difference between MT5 and cTrader?",

    answer:
      "MetaTrader 5 and cTrader both support manual trading, technical analysis and automated strategies. MT5 is known for its Expert Advisors and MQL5 ecosystem, while cTrader offers advanced market depth tools, cBots developed in C# or Python, and cloud-based execution for compatible trading robots.",
  },

  {
    question:
      "Is cTrader faster than MetaTrader 5?",

    answer:
      "Neither platform is consistently faster in every trading environment. Execution speed depends on the broker's infrastructure, server location, liquidity, internet connection, order type and prevailing market conditions.",
  },

  {
    question:
      "Is MT5 or cTrader easier for beginners?",

    answer:
      "Both platforms can be used by beginners. cTrader offers a modern interface and position management tools, while MT5 benefits from extensive educational resources and tutorials. A demo account can help users evaluate both platforms.",
  },

  {
    question:
      "Is cTrader free to use?",

    answer:
      "Downloading cTrader and using its basic trading functions generally does not involve a direct platform subscription fee. However, broker trading charges and optional services such as paid algorithms, copy trading or hosting may involve additional costs.",
  },

  {
    question:
      "Can I use my MT5 account on cTrader?",

    answer:
      "MT5 and cTrader use different account and technology systems. Traders generally need a separate cTrader trading account, even if both platforms are offered by the same broker.",
  },

  {
    question:
      "Which platform has lower spreads and commissions?",

    answer:
      "Neither platform automatically provides lower trading costs. Spreads and commissions depend on the broker, account type, financial instrument and position size. Pricing structures may differ between platforms offered by the same brokerage.",
  },

  {
    question:
      "Does cTrader support automated trading?",

    answer:
      "Yes. cTrader supports automated trading through cBots, which can be developed in C# or Python. It also provides backtesting, optimisation and cloud execution for compatible algorithms.",
  },

  {
    question:
      "Can MT5 Expert Advisors run directly on cTrader?",

    answer:
      "No. MetaTrader Expert Advisors and cTrader cBots use different development environments. An existing MT5 algorithm generally needs to be rewritten and tested before it can operate on cTrader.",
  },

  {
    question:
      "Which forex brokers offer both MT5 and cTrader?",

    answer:
      "IC Markets, Pepperstone and FxPro are examples of brokers offering both platforms. Availability may vary depending on the trader's country of residence, account type and the broker's legal entity.",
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
    "MetaTrader 5",
    "cTrader",
    "Trading Platforms",
    "Algorithmic Trading",
    "Technical Analysis",
    "Depth of Market",
  ],

  keywords: [
    "MT5 vs cTrader",
    "MetaTrader 5 vs cTrader",
    "cTrader vs MT5 for beginners",
    "MT5 vs cTrader for scalping",
    "cTrader vs MetaTrader fees",
    "MT5 vs cTrader automated trading",
    "cTrader advantages and disadvantages",
    "MetaTrader 5 advantages and disadvantages",
    "cTrader Python trading bots",
    "brokers offering MT5 and cTrader",
    "forex trading platform comparison",
  ],

  about: [
    {
      "@type": "Thing",
      name: "MetaTrader 5",
    },

    {
      "@type": "Thing",
      name: "cTrader",
    },

    {
      "@type": "Thing",
      name: "Algorithmic Trading",
    },

    {
      "@type": "Thing",
      name: "Depth of Market",
    },

    {
      "@type": "Thing",
      name: "Trading Platforms",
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
    id: "main-difference",
    label: "MT5 vs cTrader: Key Differences",
  },

  {
    id: "platform-comparison",
    label: "Platform Comparison Table",
  },

  {
    id: "technical-analysis",
    label: "Charting and Technical Analysis",
  },

  {
    id: "trading-orders",
    label: "Order Types and Position Management",
  },

  {
    id: "market-depth",
    label: "Market Depth and Execution Speed",
  },

  {
    id: "automated-trading",
    label: "Automated and Algorithmic Trading",
  },

  {
    id: "copy-trading",
    label: "Copy Trading",
  },

  {
    id: "trading-costs",
    label: "Spreads, Commissions and Trading Costs",
  },

  {
    id: "advantages-disadvantages",
    label: "Advantages and Disadvantages",
  },

  {
    id: "supported-brokers",
    label: "Brokers Offering Both Platforms",
  },

  {
    id: "faq",
    label: "Frequently Asked Questions",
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
   VISUAL PANEL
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
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce5ed] bg-[#f4f7fa]"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 text-[14px] font-black !leading-6 !text-white sm:text-[18px]">
          {title}
        </div>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footer ? (
        <div className="border-t border-[#dce5ed] bg-white px-3 py-2.5 text-[10px] leading-5 text-slate-500 sm:px-4 sm:text-[12px] sm:leading-6">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/* =========================================================
   REUSABLE COMPARISON TABLE
========================================================= */

type ComparisonRow = {
  feature: string;
  mt5: string;
  ctrader: string;
};

function PlatformTable({
  title,
  icon,
  rows,
  footer,
}: {
  title: string;
  icon: ReactNode;
  rows: ComparisonRow[];
  footer?: string;
}) {
  return (
    <VisualPanel
      title={title}
      icon={icon}
      footer={footer}
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <table className="!m-0 w-full table-fixed border-collapse">
          <thead className="bg-[#e7f0f9]">
            <tr>
              <th className="w-[34%] px-2 py-3 text-left text-[11px] font-black text-[#102747] sm:px-4 sm:text-[13px]">
                Feature
              </th>

              <th className="w-[33%] px-1.5 py-3 text-center text-[12px] font-black text-[#176ac8] sm:px-4 sm:text-[14px]">
                MT5
              </th>

              <th className="w-[33%] px-1.5 py-3 text-center text-[12px] font-black text-[#087c62] sm:px-4 sm:text-[14px]">
                cTrader
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.feature}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f8fa]"
                }`}
              >
                <td className="break-words px-2 py-2.5 text-left text-[10px] font-bold leading-5 text-[#102747] sm:px-4 sm:py-3.5 sm:text-[13px]">
                  {row.feature}
                </td>

                <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-semibold leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[13px]">
                  {row.mt5}
                </td>

                <td className="break-words px-1.5 py-2.5 text-center text-[10px] font-semibold leading-5 text-slate-700 sm:px-4 sm:py-3.5 sm:text-[13px]">
                  {row.ctrader}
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
   PLATFORM OVERVIEW
========================================================= */

function PlatformOverview() {
  const items = [
    {
      name: "MetaTrader 5",

      developer: "MetaQuotes",

      icon: <BarChart3 size={26} />,

      theme:
        "border-blue-100 bg-[#eaf2fc]",

      color:
        "text-[#176ac8]",

      features: [
        "Multi-asset trading",
        "Expert Advisors (EAs)",
        "MQL5 programming language",
        "Strategy testing and optimisation",
        "Extensive indicator and robot ecosystem",
      ],

      website:
        "https://www.metatrader5.com/",
    },

    {
      name: "cTrader",

      developer: "Spotware",

      icon: <ChartCandlestick size={26} />,

      theme:
        "border-emerald-100 bg-[#eaf8f3]",

      color:
        "text-[#087c62]",

      features: [
        "Modern trading interface",
        "Three depth of market views",
        "Automated trading with cBots",
        "C# and Python development",
        "Cloud-based robot execution",
      ],

      website:
        "https://ctrader.com/",
    },
  ];

  return (
    <VisualPanel
      title="MetaTrader 5 and cTrader at a Glance"
      icon={<ArrowLeftRight size={22} />}
      footer="Both platforms are trading software rather than brokerage companies. Available markets and account conditions depend on the broker."
    >
      <div className="grid grid-cols-2 items-stretch gap-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.name}
            className={`flex min-w-0 flex-col rounded-xl border p-2.5 sm:p-5 ${item.theme}`}
          >
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12 ${item.color}`}
              >
                {item.icon}
              </div>

              <div className="min-w-0">
                <div
                  className={`text-[12px] font-black leading-5 sm:text-[22px] sm:leading-7 ${item.color}`}
                >
                  {item.name}
                </div>

                <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  {item.developer}
                </div>
              </div>
            </div>

            <div className="my-3 flex-1 space-y-2 sm:my-4 sm:space-y-3">
              {item.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-1.5 sm:gap-2"
                >
                  <CheckCircle2
                    size={15}
                    className={`mt-0.5 shrink-0 ${item.color}`}
                  />

                  <div className="text-[10px] font-medium leading-5 text-slate-700 sm:text-[13px] sm:leading-6">
                    {feature}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={item.website}
              target="_blank"
              rel="noopener noreferrer"
              className={`!flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-white bg-white px-2 text-center text-[10px] font-black !no-underline sm:min-h-[43px] sm:text-[12px] ${item.color}`}
            >
              Official Website

              <ExternalLink
                size={13}
                className="shrink-0"
              />
            </a>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MAIN COMPARISON DATA
========================================================= */

const mainComparison: ComparisonRow[] = [
  {
    feature: "Developer",
    mt5: "MetaQuotes",
    ctrader: "Spotware",
  },

  {
    feature: "Manual Trading",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Automated Trading",
    mt5: "Expert Advisors",
    ctrader: "cBots",
  },

  {
    feature: "Programming",
    mt5: "MQL5",
    ctrader: "C# and Python",
  },

  {
    feature: "Depth of Market",
    mt5: "Market-dependent",
    ctrader: "Three DOM views",
  },

  {
    feature: "Order Types",
    mt5: "Market / Limit / Stop",
    ctrader: "Market / Limit / Stop",
  },

  {
    feature: "Stop Limit Orders",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Strategy Testing",
    mt5: "Strategy Tester",
    ctrader: "Backtesting",
  },

  {
    feature: "Copy Trading",
    mt5: "Trading Signals",
    ctrader: "cTrader Copy",
  },

  {
    feature: "Robot Execution",
    mt5: "Local / VPS",
    ctrader: "Local / Cloud",
  },

  {
    feature: "Custom Indicators",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Position Size",
    mt5: "Lots",
    ctrader: "Lots / Units",
  },

  {
    feature: "Desktop and Web",
    mt5: "Available",
    ctrader: "Available",
  },

  {
    feature: "Android and iOS",
    mt5: "Available",
    ctrader: "Available",
  },

  {
    feature: "Demo Accounts",
    mt5: "Broker-dependent",
    ctrader: "Broker-dependent",
  },
];

/* =========================================================
   TECHNICAL ANALYSIS
========================================================= */

function TechnicalAnalysisCards() {
  const items = [
    {
      title: "Timeframes",

      mt5: "21 timeframes",

      ctrader: "Time-based and alternative intervals",

      icon: <Clock size={22} />,
    },

    {
      title: "Indicators",

      mt5: "38 built-in indicators",

      ctrader: "Built-in and custom indicators",

      icon: <Activity size={22} />,
    },

    {
      title: "Drawing Tools",

      mt5: "44 analytical objects",

      ctrader: "Multiple chart drawing tools",

      icon: <TrendingUp size={22} />,
    },

    {
      title: "Chart Types",

      mt5: "Candlestick, line and bar",

      ctrader: "Candlestick, Tick, Renko and Range",

      icon: <ChartCandlestick size={22} />,
    },
  ];

  return (
    <VisualPanel
      title="Technical Analysis Tools: MT5 vs cTrader"
      icon={<ChartCandlestick size={22} />}
      footer="The MT5 figures refer to its standard technical analysis specifications. Features may differ by platform version, device and installed extensions."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-2.5 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>
            </div>

            <div className="mt-3 space-y-1.5">
              <div className="rounded-lg bg-[#eaf2fc] px-2 py-2">
                <div className="text-[10px] font-black text-[#176ac8] sm:text-[12px]">
                  MT5
                </div>

                <div className="mt-1 text-[10px] font-bold leading-5 text-slate-700 sm:text-[12px]">
                  {item.mt5}
                </div>
              </div>

              <div className="rounded-lg bg-[#eaf8f3] px-2 py-2">
                <div className="text-[10px] font-black text-[#087c62] sm:text-[12px]">
                  cTrader
                </div>

                <div className="mt-1 text-[10px] font-bold leading-5 text-slate-700 sm:text-[12px]">
                  {item.ctrader}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   TRADING ORDER TYPES
========================================================= */

const orderComparison: ComparisonRow[] = [
  {
    feature: "Market Order",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Limit Order",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Stop Order",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Stop Limit",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Stop Loss",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Take Profit",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Trailing Stop",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Partial Closure",
    mt5: "Account-dependent",
    ctrader: "Account-dependent",
  },
];

/* =========================================================
   LOTS VS UNITS
========================================================= */

function VolumeExample() {
  const values = [
    {
      lots: "0.01",
      units: "1,000",
    },
    {
      lots: "0.10",
      units: "10,000",
    },
    {
      lots: "0.50",
      units: "50,000",
    },
    {
      lots: "1.00",
      units: "100,000",
    },
    {
      lots: "2.00",
      units: "200,000",
    },
  ];

  return (
    <VisualPanel
      title="Trading Volume: Lots vs Units"
      icon={<Calculator size={22} />}
      footer="This example assumes a standard forex contract size of 100,000 units of the base currency. Contract sizes differ for gold, indices and other financial instruments."
    >
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <table className="!m-0 w-full table-fixed border-collapse">
          <thead className="bg-[#e7f0f9]">
            <tr>
              <th className="px-3 py-3 text-center text-[12px] font-black text-[#176ac8] sm:text-[15px]">
                Lots
              </th>

              <th className="px-3 py-3 text-center text-[12px] font-black text-[#087c62] sm:text-[15px]">
                Units
              </th>
            </tr>
          </thead>

          <tbody>
            {values.map((item, index) => (
              <tr
                key={item.lots}
                className={`border-t border-[#e2e8f0] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f8fa]"
                }`}
              >
                <td className="px-3 py-3 text-center text-[13px] font-black text-[#176ac8] sm:text-[16px]">
                  {item.lots}
                </td>

                <td className="px-3 py-3 text-center text-[13px] font-black text-[#087c62] sm:text-[16px]">
                  {item.units}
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
   DEPTH OF MARKET
========================================================= */

function MarketDepthCards() {
  const items = [
    {
      title: "Standard DOM",

      subtitle: "Standard Depth of Market",

      description:
        "Displays price levels and the available liquidity at each level.",

      icon: <Layers size={24} />,
    },

    {
      title: "Price DOM",

      subtitle: "Price Depth of Market",

      description:
        "Displays liquidity across price levels and allows compatible orders and positions to be managed directly.",

      icon: <BarChart3 size={24} />,
    },

    {
      title: "VWAP DOM",

      subtitle: "Volume-Weighted Average Price",

      description:
        "Shows estimated average execution prices for different order volumes based on available liquidity.",

      icon: <Activity size={24} />,
    },
  ];

  return (
    <VisualPanel
      title="Three Depth of Market Views in cTrader"
      icon={<Layers size={22} />}
      footer="Displayed market depth depends on the broker, liquidity sources and underlying market. It does not necessarily represent the entire global forex market."
    >
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce5ed] bg-white p-3.5 sm:flex-col sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf8f3] text-[#087c62] sm:h-12 sm:w-12">
              {item.icon}
            </div>

            <div className="min-w-0">
              <div className="text-[14px] font-black text-[#087c62] sm:text-[17px]">
                {item.title}
              </div>

              <div className="mt-1 text-[12px] font-black text-[#102747] sm:text-[14px]">
                {item.subtitle}
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   EXECUTION QUALITY FACTORS
========================================================= */

function ExecutionFactors() {
  const items = [
    {
      title: "Broker Servers",
      icon: <Zap size={21} />,
    },

    {
      title: "Liquidity Sources",
      icon: <Layers size={21} />,
    },

    {
      title: "Internet Connection",
      icon: <Globe2 size={21} />,
    },

    {
      title: "Market Conditions",
      icon: <Activity size={21} />,
    },
  ];

  return (
    <VisualPanel
      title="What Affects Order Execution Speed?"
      icon={<Zap size={22} />}
      footer="Using a particular trading platform does not guarantee faster execution or lower slippage."
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 items-center gap-2 rounded-xl border border-[#dce5ed] bg-white p-3 sm:flex-col sm:p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
              {item.icon}
            </div>

            <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-center sm:text-[13px]">
              {item.title}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   AUTOMATED TRADING COMPARISON
========================================================= */

const algoComparison: ComparisonRow[] = [
  {
    feature: "Trading Robots",
    mt5: "Expert Advisors",
    ctrader: "cBots",
  },

  {
    feature: "Development Environment",
    mt5: "MetaEditor",
    ctrader: "cTrader Algo",
  },

  {
    feature: "Programming Language",
    mt5: "MQL5",
    ctrader: "C# and Python",
  },

  {
    feature: "Python Integration",
    mt5: "External integration",
    ctrader: "Algorithm development",
  },

  {
    feature: "Strategy Testing",
    mt5: "Strategy Tester",
    ctrader: "Backtesting",
  },

  {
    feature: "Optimisation",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Custom Indicators",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Local Execution",
    mt5: "Supported",
    ctrader: "Supported",
  },

  {
    feature: "Remote Execution",
    mt5: "Virtual Hosting / VPS",
    ctrader: "Cloud / VPS",
  },
];

/* =========================================================
   AUTOMATED TRADING WORKFLOW
========================================================= */

function AlgoWorkflow() {
  const steps = [
    {
      number: "1",
      title: "Develop the Strategy",
      icon: <Code2 size={22} />,
    },

    {
      number: "2",
      title: "Backtest Historical Data",
      icon: <BarChart3 size={22} />,
    },

    {
      number: "3",
      title: "Optimise Parameters",
      icon: <SlidersHorizontal size={22} />,
    },

    {
      number: "4",
      title: "Deploy and Monitor",
      icon: <Bot size={22} />,
    },
  ];

  return (
    <VisualPanel
      title="Algorithmic Trading Development Process"
      icon={<Bot size={22} />}
      footer="Successful historical backtesting does not guarantee similar performance in live financial markets."
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {steps.map((step) => (
          <div
            key={step.number}
            className="relative flex min-w-0 flex-col items-center rounded-xl border border-[#dce5ed] bg-white px-2 py-4 sm:px-3 sm:py-5"
          >
            <div className="absolute left-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#102747] text-[10px] font-black text-white">
              {step.number}
            </div>

            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf2fc] text-[#176ac8]">
              {step.icon}
            </div>

            <div className="text-center text-[11px] font-black leading-6 text-[#102747] sm:text-[13px]">
              {step.title}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   COPY TRADING COMPARISON
========================================================= */

function CopyTradingComparison() {
  const items = [
    {
      title: "MetaTrader Signals",

      theme:
        "border-blue-100 bg-[#eaf2fc]",

      color:
        "text-[#176ac8]",

      features: [
        "Subscribe to trading signals",
        "Review signal provider statistics",
        "Copy trades to a subscriber account",
        "Free or paid signals",
      ],
    },

    {
      title: "cTrader Copy",

      theme:
        "border-emerald-100 bg-[#eaf8f3]",

      color:
        "text-[#087c62]",

      features: [
        "Allocate funds to specific strategies",
        "Review performance and risk statistics",
        "Equity-based position sizing",
        "Strategy-dependent fees",
      ],
    },
  ];

  return (
    <VisualPanel
      title="Copy Trading: MT5 vs cTrader"
      icon={<Users size={22} />}
      footer="Execution prices, position sizes and trading results may differ between a strategy provider and the trader copying their trades."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className={`min-w-0 rounded-xl border p-3 sm:p-5 ${item.theme}`}
          >
            <div
              className={`mb-3 text-center text-[12px] font-black sm:text-[18px] ${item.color}`}
            >
              {item.title}
            </div>

            <div className="space-y-2.5">
              {item.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-1.5 sm:gap-2"
                >
                  <CheckCircle2
                    size={15}
                    className={`mt-0.5 shrink-0 ${item.color}`}
                  />

                  <div className="text-[11px] leading-5 text-slate-700 sm:text-[13px] sm:leading-7">
                    {feature}
                  </div>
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
   TRADING COSTS EXAMPLE
========================================================= */

function TradingCostsExample() {
  const accounts = [
    {
      platform: "MT5",

      spread: "1.0 Pip",

      spreadCost: "$10.00",

      commissionPerSide: "$0.00",

      totalCommission: "$0.00",

      total: "$10.00",

      theme: "bg-[#eaf2fc]",

      color: "text-[#176ac8]",
    },

    {
      platform: "cTrader",

      spread: "0.2 Pip",

      spreadCost: "$2.00",

      commissionPerSide: "$3.50",

      totalCommission: "$7.00",

      total: "$9.00",

      theme: "bg-[#eaf8f3]",

      color: "text-[#087c62]",
    },
  ];

  return (
    <VisualPanel
      title="Hypothetical EUR/USD Trading Cost Comparison"
      icon={<Calculator size={22} />}
      footer="Educational example only. These are not actual platform or broker prices. The calculation assumes one standard lot, a pip value of $10 and excludes overnight financing and slippage."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        {[
          {
            label: "Instrument",
            value: "EUR/USD",
          },

          {
            label: "Position Size",
            value: "1.00 Lot",
          },

          {
            label: "Pip Value",
            value: "$10.00",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[#dce5ed] bg-white p-2 text-center sm:p-3"
          >
            <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <div className="mt-1 text-[12px] font-black text-[#102747] sm:text-[15px]">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {accounts.map((account) => (
          <div
            key={account.platform}
            className="min-w-0 overflow-hidden rounded-xl border border-[#dce5ed] bg-white"
          >
            <div
              className={`px-3 py-3 text-center text-[15px] font-black sm:text-[19px] ${account.theme} ${account.color}`}
            >
              {account.platform}
            </div>

            <div className="space-y-3 p-2.5 sm:p-4">
              {[
                {
                  label: "Spread",
                  value: account.spread,
                },

                {
                  label: "Spread Cost",
                  value: account.spreadCost,
                },

                {
                  label: "Commission per Side",
                  value: account.commissionPerSide,
                },

                {
                  label: "Total Commission",
                  value: account.totalCommission,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-100 pb-2"
                >
                  <div className="text-[10px] font-bold text-slate-600 sm:text-[12px]">
                    {item.label}
                  </div>

                  <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                    {item.value}
                  </div>
                </div>
              ))}

              <div
                className={`rounded-xl p-3 text-center ${account.theme}`}
              >
                <div className="text-[10px] font-black text-slate-600 sm:text-[12px]">
                  Total Trading Cost
                </div>

                <div
                  className={`mt-1 text-[24px] font-black sm:text-[32px] ${account.color}`}
                >
                  {account.total}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   ADVANTAGES AND DISADVANTAGES
========================================================= */

function PlatformProsCons() {
  const platforms = [
    {
      name: "MetaTrader 5",

      color: "text-[#176ac8]",

      theme: "bg-[#eaf2fc]",

      pros: [
        "Widely available across forex brokers",
        "Extensive indicator and Expert Advisor ecosystem",
        "Advanced strategy testing tools",
        "Multi-asset trading support",
        "Extensive tutorials and educational resources",
      ],

      cons: [
        "The interface may require time to learn",
        "Native Expert Advisor development requires MQL5",
        "Continuous remote operation may require hosting",
      ],
    },

    {
      name: "cTrader",

      color: "text-[#087c62]",

      theme: "bg-[#eaf8f3]",

      pros: [
        "Modern and customisable trading interface",
        "Advanced depth of market views",
        "C# and Python algorithm development",
        "Cloud execution for compatible robots",
        "Alternative chart types and intervals",
      ],

      cons: [
        "Less widely offered than MetaTrader platforms",
        "MT5 Expert Advisors cannot run directly",
        "Certain features vary by device and broker",
      ],
    },
  ];

  return (
    <VisualPanel
      title="MT5 and cTrader: Pros and Cons"
      icon={<Scale size={22} />}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {platforms.map((platform) => (
          <div
            key={platform.name}
            className="min-w-0 overflow-hidden rounded-xl border border-[#dce5ed] bg-white"
          >
            <div
              className={`px-4 py-3.5 text-center text-[17px] font-black sm:text-[20px] ${platform.theme} ${platform.color}`}
            >
              {platform.name}
            </div>

            <div className="p-3.5 sm:p-5">
              <div className="mb-3 flex items-center gap-2 text-[14px] font-black text-emerald-700">
                <CheckCircle2 size={19} />

                Advantages
              </div>

              <div className="space-y-2.5">
                {platform.pros.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle2
                      size={15}
                      className="mt-1 shrink-0 text-emerald-600"
                    />

                    <div className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
                      {item}
                    </div>
                  </div>
                ))}
              </div>

              <div className="my-4 border-t border-[#e2e8f0]" />

              <div className="mb-3 flex items-center gap-2 text-[14px] font-black text-amber-700">
                <Info size={19} />

                Disadvantages
              </div>

              <div className="space-y-2.5">
                {platform.cons.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2"
                  >
                    <Info
                      size={15}
                      className="mt-1 shrink-0 text-amber-600"
                    />

                    <div className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
                      {item}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   PLATFORM SELECTION BY TRADER TYPE
========================================================= */

function TraderSelection() {
  const items = [
    {
      title: "Beginner Traders",

      icon: <Users size={22} />,

      description:
        "MT5 benefits from extensive educational resources, while some beginners may prefer cTrader's modern interface.",
    },

    {
      title: "Manual Traders",

      icon: <Monitor size={22} />,

      description:
        "Both support manual trading. cTrader offers additional market depth and position management views.",
    },

    {
      title: "Scalpers",

      icon: <Zap size={22} />,

      description:
        "Spreads, execution quality, commissions and slippage are more important than the platform name alone.",
    },

    {
      title: "Algorithmic Traders",

      icon: <Bot size={22} />,

      description:
        "MT5 supports Expert Advisors, while cTrader provides cBots and cloud execution options.",
    },

    {
      title: "Strategy Developers",

      icon: <Code2 size={22} />,

      description:
        "The choice depends on programming languages, development environments and testing requirements.",
    },

    {
      title: "Mobile Traders",

      icon: <Smartphone size={22} />,

      description:
        "Both platforms offer mobile applications, although some desktop features may not be available on mobile.",
    },
  ];

  return (
    <VisualPanel
      title="Platform Selection by Trading Style"
      icon={<Users size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8] sm:h-11 sm:w-11">
                {item.icon}
              </div>

              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>
            </div>

            <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   SUPPORTED BROKERS
========================================================= */

function BrokerCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) {
    return (
      <VisualPanel
        title="Brokers Offering MT5 and cTrader"
        icon={<ShieldCheck size={22} />}
      >
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            {
              name: "IC Markets",
              href: LINKS.icmarkets,
            },

            {
              name: "Pepperstone",
              href: LINKS.pepperstone,
            },

            {
              name: "FxPro",
              href: LINKS.fxpro,
            },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#dce5ed] bg-white p-3 text-center !no-underline"
            >
              <span className="break-words text-[11px] font-black text-[#102747] sm:text-[17px]">
                {item.name}
              </span>

              <span className="mt-2 text-[10px] font-bold text-[#176ac8] sm:text-[12px]">
                Broker Review
              </span>
            </Link>
          ))}
        </div>
      </VisualPanel>
    );
  }

  return (
    <VisualPanel
      title="Brokers Offering MT5 and cTrader"
      icon={<ShieldCheck size={22} />}
      footer="Platform availability, account types and trading conditions may differ according to the trader's country of residence and the broker's legal entity."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {brokers.map((broker) => {
          const brokerHref =
            `/en/brokers/${broker.slug}`;

          const rating =
            formatRating(broker.rating);

          const hasReferral =
            hasValidReferral(broker);

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce5ed] bg-white p-3 sm:p-4"
            >
              {/* BROKER LOGO AND RATING */}

              <div className="flex items-center justify-between gap-3 sm:flex-col sm:justify-center sm:gap-1">
                <Link
                  href={brokerHref}
                  className="flex h-[72px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[90px] sm:w-full sm:flex-none"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`${broker.displayName} broker logo`}
                      loading="lazy"
                      className="!m-0 !block !h-[65px] !w-[190px] !max-w-full !rounded-none object-contain scale-[1.65] sm:scale-[1.65] lg:scale-[1.8] sm:!h-[80px] sm:!w-[210px]"
                    />
                  ) : (
                    <span className="text-[18px] font-black text-[#102747] sm:text-[21px]">
                      {broker.displayName}
                    </span>
                  )}
                </Link>

                {rating !== "—" && (
                  <div className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#edf7ec] px-3 py-2">
                    <Star
                      size={15}
                      fill="currentColor"
                      className="text-amber-500"
                    />

                    <span className="text-[15px] font-black text-emerald-700">
                      {rating}
                    </span>
                  </div>
                )}
              </div>

              {/* SUPPORTED PLATFORMS */}

              <div className="my-3 grid grid-cols-2 gap-2">
                <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#eaf2fc] px-2 py-2 text-[11px] font-black text-[#176ac8] sm:text-[12px]">
                  <CheckCircle2 size={13} />

                  MT5
                </div>

                <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#eaf8f3] px-2 py-2 text-[11px] font-black text-[#087c62] sm:text-[12px]">
                  <CheckCircle2 size={13} />

                  cTrader
                </div>
              </div>

              {/* BROKER DESCRIPTION */}

              <div className="mb-4 hidden flex-1 text-center text-[12px] leading-7 text-slate-600 sm:block">
                {broker.description}
              </div>

              {/* BROKER ACTIONS */}

              <div
                className={`mt-auto grid gap-2 ${
                  hasReferral
                    ? "grid-cols-2 sm:grid-cols-1"
                    : "grid-cols-1"
                }`}
              >
                <Link
                  href={brokerHref}
                  className="flex min-h-[39px] items-center justify-center gap-1.5 rounded-lg border border-[#cfddea] bg-[#edf4fc] px-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[44px] sm:text-[13px]"
                >
                  Broker Review

                  <ArrowRight
                    size={14}
                    className="shrink-0"
                  />
                </Link>

                {hasReferral && (
                  <a
                    href={broker.real_account_url!}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex min-h-[39px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1057a7] sm:min-h-[44px] sm:text-[13px]"
                  >
                    Open Account

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   RELATED COMPARISON LINKS
========================================================= */

function RelatedComparisonLinks() {
  const items = [
    {
      title: "Compare Forex Brokers",

      description:
        "Compare regulation, platforms and trading conditions.",

      href: LINKS.compare,

      icon: <ArrowLeftRight size={23} />,
    },

    {
      title: "Compare Trading Accounts",

      description:
        "Compare spreads, commissions and account specifications.",

      href: LINKS.compareAccounts,

      icon: <Wallet size={23} />,
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-3"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="group flex min-w-0 flex-col rounded-xl border border-[#dce5ed] bg-white p-3 !no-underline transition hover:border-[#176ac8] hover:bg-[#f5f9fd] sm:p-5"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8] sm:h-11 sm:w-11">
              {item.icon}
            </div>

            <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[15px]">
              {item.title}
            </div>
          </div>

          <div className="my-3 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
            {item.description}
          </div>

          <div className="mt-auto flex items-center gap-1.5 text-[11px] font-black text-[#176ac8] sm:text-[13px]">
            View Comparison

            <ArrowRight
              size={15}
              className="shrink-0 transition group-hover:translate-x-1"
            />
          </div>
        </Link>
      ))}
    </div>
  );
}

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function OfficialSources() {
  return (
    <VisualPanel
      title="Official Sources and References"
      icon={<FileText size={22} />}
    >
      <div className="space-y-2">
        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[#dce5ed] bg-white p-3 !no-underline transition hover:border-[#176ac8] sm:p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
              <Globe2 size={19} />
            </div>

            <span className="min-w-0 flex-1 text-[11px] font-black leading-6 text-[#176ac8] sm:text-[13px]">
              {source.title}
            </span>

            <ExternalLink
              size={15}
              className="shrink-0 text-slate-400"
            />
          </a>
        ))}
      </div>
    </VisualPanel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function MT5VsCTraderEnglishPage() {
  const brokers = await getBrokers();

  return (
    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.title}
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
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>
          <Paragraph>
            When opening a trading account with a
            forex or CFD broker, traders may be
            offered a choice between two established
            trading platforms:{" "}
            <Strong>MetaTrader 5 (MT5)</Strong>{" "}
            and <Strong>cTrader</Strong>.
            Although both support trading in
            forex, gold and other financial markets,
            they differ in their technical features,
            user interface and position management
            tools.
          </Paragraph>

          <Paragraph>
            Is cTrader faster than MT5? Does
            MetaTrader 5 offer better automated
            trading tools? And does choosing one
            platform over another affect the
            spreads and commissions traders pay?
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide compares MT5
            and cTrader across technical analysis,
            order execution, market depth,
            algorithmic trading, copy trading
            and trading costs, helping readers
            understand the practical differences
            between the two platforms.
          </Paragraph>
        </>
      }
    >
      {/* =====================================================
          SECTION 1 — MAIN DIFFERENCES
      ====================================================== */}

      <ArticleSection
        id="main-difference"
        eyebrow="Platform Overview"
        title="What Is the Difference Between MT5 and cTrader?"
      >
        <Paragraph>
          The primary difference between MT5
          and cTrader lies in their trading
          environments, interfaces and
          development ecosystems. MetaTrader 5,
          developed by MetaQuotes, provides
          extensive technical analysis tools,
          multi-asset trading capabilities
          and support for automated strategies
          through Expert Advisors.
        </Paragraph>

        <Paragraph>
          cTrader, developed by Spotware,
          focuses on a modern trading
          experience, advanced market depth
          views and position management,
          alongside an algorithmic trading
          environment based on cBots.
        </Paragraph>

        <PlatformOverview />

        <Paragraph>
          Both platforms support manual trading,
          automated strategies and access across
          desktop, web and mobile applications,
          although individual features may vary
          between devices and platform versions.
        </Paragraph>

        <Note
          title="Trading Platforms Are Not Brokers"
          tone="blue"
        >
          MT5 and cTrader are software platforms.
          The brokerage determines available
          accounts, instruments, leverage,
          execution conditions and trading costs.
          The platform provides the technical
          interface used to analyse markets and
          manage orders.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2 — PLATFORM COMPARISON
      ====================================================== */}

      <ArticleSection
        id="platform-comparison"
        eyebrow="Platform Specifications"
        title="MT5 vs cTrader: Detailed Comparison Table"
      >
        <Paragraph>
          The following table highlights the
          main similarities and differences
          between the two trading platforms,
          including supported order types,
          automated trading tools, programming
          environments and device compatibility.
        </Paragraph>

        <PlatformTable
          title="MetaTrader 5 vs cTrader"
          icon={<ArrowLeftRight size={22} />}
          rows={mainComparison}
          footer="Certain features and financial instruments depend on the platform version, operating system and brokerage conditions."
        />

        <Paragraph>
          Both platforms cover most essential
          trading functions. Their differences
          become more significant when traders
          use specialised features such as
          algorithmic trading, custom
          indicators and market depth analysis.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3 — TECHNICAL ANALYSIS
      ====================================================== */}

      <ArticleSection
        id="technical-analysis"
        eyebrow="Charting Tools"
        title="MT5 vs cTrader: Charting and Technical Analysis"
      >
        <Paragraph>
          Both platforms provide technical
          indicators, trendlines, support
          and resistance tools, and Fibonacci
          drawing objects. These features allow
          traders to analyse market movements
          using different technical approaches.
        </Paragraph>

        <TechnicalAnalysisCards />

        <SubHeading>
          Technical Analysis in MetaTrader 5
        </SubHeading>

        <Paragraph>
          MetaTrader 5 includes 38 built-in
          technical indicators, 44 analytical
          objects and 21 standard timeframes.
          Its functionality can be expanded
          through downloadable custom indicators
          or tools developed using the MQL5
          programming language.
        </Paragraph>

        <SubHeading>
          Technical Analysis in cTrader
        </SubHeading>

        <Paragraph>
          cTrader offers technical indicators,
          custom drawing tools and several
          methods of displaying price movements,
          including conventional time-based
          charts and alternative chart types
          such as Tick, Renko and Range Bars
          where supported.
        </Paragraph>

        <Paragraph>
          Unlike conventional time-based
          candlesticks, some alternative charts
          use price movements or market updates
          rather than fixed time intervals.
          This provides additional ways to
          examine volatility and market
          behaviour.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4 — TRADING ORDERS
      ====================================================== */}

      <ArticleSection
        id="trading-orders"
        eyebrow="Position Management"
        title="Trading Order Types and Position Management"
      >
        <Paragraph>
          MT5 and cTrader support common
          market and pending orders, alongside
          stop loss, take profit and position
          management functions. However, the
          interface and available order settings
          may differ between the two platforms.
        </Paragraph>

        <PlatformTable
          title="Trading Order Types Comparison"
          icon={<SlidersHorizontal size={22} />}
          rows={orderComparison}
          footer="Order availability and minimum distances may depend on the instrument, account type and broker configuration."
        />

        <SubHeading>
          Trading Volume: Lots and Units
        </SubHeading>

        <Paragraph>
          MetaTrader 5 generally displays
          position sizes in lots. cTrader
          allows trading volumes to be
          displayed in lots or units,
          depending on the platform settings
          and financial instrument.
        </Paragraph>

        <VolumeExample />

        <Paragraph>
          A position of 0.10 standard lots
          in EUR/USD represents 10,000 units
          of the base currency, assuming a
          standard contract size of 100,000
          units. The difference in volume
          notation does not automatically
          change the financial exposure or
          margin requirements of an equivalent
          trade.
        </Paragraph>

        <Note
          title="Position Size and Required Margin"
          tone="blue"
        >
          The full value of a leveraged position
          is not the same as the margin required
          to open it. Learn more in our guide
          to the{" "}
          <InternalLink href={LINKS.margin}>
            difference between balance and free margin
          </InternalLink>
          .
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5 — MARKET DEPTH
      ====================================================== */}

      <ArticleSection
        id="market-depth"
        eyebrow="Liquidity and Execution"
        title="Market Depth and Execution Speed: MT5 vs cTrader"
      >
        <Paragraph>
          <Strong>Depth of Market (DOM)</Strong>{" "}
          displays information about available
          liquidity across different price
          levels. It provides additional
          information beyond the best available
          bid and ask prices.
        </Paragraph>

        <Paragraph>
          MetaTrader 5 supports market depth
          where the relevant market data is
          available. cTrader provides three
          dedicated market depth views,
          each designed to display liquidity
          information differently.
        </Paragraph>

        <MarketDepthCards />

        <SubHeading>
          Is cTrader Faster Than MT5?
        </SubHeading>

        <Paragraph>
          It is not accurate to conclude that
          cTrader is always faster than MT5,
          or vice versa. Order execution speed
          depends on several factors that extend
          beyond the trading platform itself.
        </Paragraph>

        <ExecutionFactors />

        <Paragraph>
          Execution quality and slippage
          may differ considerably between
          brokers offering the same trading
          platform. Server locations, market
          volatility, order sizes and available
          liquidity can all influence the
          final execution price.
        </Paragraph>

        <Paragraph>
          For additional information about
          brokerage execution models, read
          our guide to the{" "}
          <InternalLink href={LINKS.ecnStp}>
            differences between ECN and STP forex brokers
          </InternalLink>
          .
        </Paragraph>

        <Note
          title="Does Market Depth Represent Global Forex Liquidity?"
          tone="blue"
        >
          Spot forex is a decentralised market.
          The liquidity displayed within a
          trading platform does not necessarily
          represent all global buy and sell
          orders. Access to market depth also
          does not independently prove that a
          broker follows a particular execution
          model.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6 — AUTOMATED TRADING
      ====================================================== */}

      <ArticleSection
        id="automated-trading"
        eyebrow="Algorithmic Trading"
        title="MT5 vs cTrader for Automated Trading and Robots"
      >
        <Paragraph>
          Automated trading is one of the
          most significant differences
          between the platforms. MetaTrader 5
          uses Expert Advisors, commonly
          referred to as EAs, while cTrader
          uses automated trading programs
          known as cBots.
        </Paragraph>

        <PlatformTable
          title="Algorithmic Trading Comparison"
          icon={<Bot size={22} />}
          rows={algoComparison}
          footer="Development, backtesting and execution features may vary by platform version, device and algorithm compatibility."
        />

        <SubHeading>
          Automated Trading on MetaTrader 5
        </SubHeading>

        <Paragraph>
          MT5 allows developers to create
          Expert Advisors and custom indicators
          using MQL5. Its Strategy Tester
          enables users to evaluate automated
          strategies against historical market
          data and optimise their parameters.
        </Paragraph>

        <Paragraph>
          MetaTrader 5 also provides a Python
          integration interface for external
          applications and analytical
          workflows. Native Expert Advisor
          development, however, primarily
          relies on MQL5.
        </Paragraph>

        <SubHeading>
          Automated Trading on cTrader
        </SubHeading>

        <Paragraph>
          cTrader Algo supports trading robot
          development using both C# and Python,
          alongside tools for backtesting,
          parameter optimisation and
          strategy development.
        </Paragraph>

        <AlgoWorkflow />

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-[#d4e6df] bg-[#edf8f3] p-4 sm:p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#087c62]">
            <Cloud size={25} />
          </div>

          <div>
            <div className="font-black text-[#087c62]">
              Cloud-Based Robot Execution
            </div>

            <div className="mt-2 text-[12px] leading-7 text-slate-700 sm:text-[14px]">
              cTrader allows compatible
              trading robots to run in a
              cloud environment without
              keeping a personal computer
              continuously connected.
              MetaTrader 5 users can also
              maintain continuous automated
              trading through compatible
              virtual hosting or VPS services.
            </div>
          </div>
        </div>

        <SubHeading>
          Can MT5 Expert Advisors Run on cTrader?
        </SubHeading>

        <Paragraph>
          Expert Advisors developed for
          MetaTrader 5 cannot operate directly
          on cTrader because the two platforms
          use different programming environments
          and application interfaces. Migrating
          an existing strategy generally
          requires rewriting and testing
          its code.
        </Paragraph>

        <Note
          title="Automated Trading Risks"
          tone="blue"
        >
          Automated trading does not guarantee
          profitability or protection against
          losses. Historical results can differ
          substantially from live performance
          because of changing liquidity,
          spreads, market volatility and
          execution conditions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7 — COPY TRADING
      ====================================================== */}

      <ArticleSection
        id="copy-trading"
        eyebrow="Social Trading"
        title="MT5 vs cTrader for Copy Trading"
      >
        <Paragraph>
          Both platforms offer services
          that allow users to follow
          other traders and automatically
          replicate their trades. However,
          the subscription structure,
          allocation process and applicable
          fees differ.
        </Paragraph>

        <CopyTradingComparison />

        <Paragraph>
          MetaTrader Signals allows traders
          to subscribe to signals provided
          by other users. cTrader Copy
          allows participants to allocate
          funds to a specific strategy,
          with copied position sizes
          calculated using the relative
          equity of the strategy provider
          and copying account.
        </Paragraph>

        <Paragraph>
          Depending on the selected strategy,
          cTrader Copy may involve performance,
          management or volume-based fees.
          MetaTrader Signals may involve
          subscription fees under the
          relevant service conditions.
        </Paragraph>

        <Paragraph>
          Our guide explaining{" "}
          <InternalLink href={LINKS.copyTrading}>
            what copy trading is and how it works
          </InternalLink>{" "}
          provides additional information
          about the mechanisms and risks
          involved in copying trading strategies.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8 — TRADING COSTS
      ====================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="Trading Fees"
        title="MT5 vs cTrader: Which Platform Has Lower Trading Costs?"
      >
        <Paragraph>
          Neither MT5 nor cTrader automatically
          provides lower trading costs.
          Spreads, commissions and overnight
          financing charges are primarily
          determined by the brokerage,
          account type and instrument.
        </Paragraph>

        <Paragraph>
          A broker may offer an MT5 account
          with spread-based pricing and
          a cTrader account with raw spreads
          and separate commissions. Some
          brokers provide similar pricing
          models across both platforms.
        </Paragraph>

        <TradingCostsExample />

        <Paragraph>
          In this hypothetical example,
          the MT5 trade costs $10, while
          the cTrader trade costs $9.
          However, this outcome results
          from the assumed account pricing,
          not an inherent cost advantage
          of the cTrader platform.
        </Paragraph>

        <SubHeading>
          Which Trading Costs Should Be Compared?
        </SubHeading>

        <div className="!my-5 space-y-2.5">
          {[
            {
              title: "Spread",

              description:
                "The difference between the bid and ask prices. Average spreads during relevant trading hours are often more informative than advertised minimum spreads.",
            },

            {
              title: "Trading Commission",

              description:
                "Charges associated with opening and closing positions, calculated according to trade size or transaction value.",
            },

            {
              title: "Overnight Financing",

              description:
                "Applicable charges or credits associated with holding positions beyond the broker's rollover time.",
            },

            {
              title: "Slippage",

              description:
                "The difference between an expected execution price and the actual execution price, which can be positive or negative.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-[#dce5ed] bg-[#f7f9fc] p-3.5 sm:p-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
                <CheckCircle2 size={19} />
              </div>

              <div>
                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          Traders can explore our guides
          on{" "}
          <InternalLink
            href={LINKS.fixedVariableSpread}
          >
            fixed vs variable spreads
          </InternalLink>{" "}
          and{" "}
          <InternalLink href={LINKS.swap}>
            forex swap fees and overnight financing
          </InternalLink>{" "}
          for a more detailed explanation
          of trading costs.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9 — ADVANTAGES AND DISADVANTAGES
      ====================================================== */}

      <ArticleSection
        id="advantages-disadvantages"
        eyebrow="Platform Selection"
        title="MT5 vs cTrader: Advantages and Disadvantages"
      >
        <Paragraph>
          Both platforms have strengths
          and limitations. The importance
          of each feature depends on the
          trader's level of experience,
          preferred trading style and
          technical requirements.
        </Paragraph>

        <PlatformProsCons />

        <SubHeading>
          Which Platform Suits Different Trading Styles?
        </SubHeading>

        <TraderSelection />

        <Paragraph>
          Traders who already rely on
          Expert Advisors and indicators
          developed in MQL5 may prefer
          to continue using MetaTrader 5.
          Those interested in advanced
          market depth tools or C# and
          Python algorithm development
          may find features in cTrader
          that better match their needs.
        </Paragraph>

        <Paragraph>
          Demo accounts provide a practical
          way to explore both interfaces,
          practise order placement and
          compare position management
          workflows before using a live
          account. Execution conditions in
          demo and live environments,
          however, may differ.
        </Paragraph>

        <Note
          title="Trading Platforms Do Not Eliminate Market Risk"
          tone="blue"
        >
          Choosing a trading platform does
          not remove the risks associated
          with leverage or financial market
          volatility. Read our guide to the{" "}
          <InternalLink href={LINKS.leverage}>
            risks of high-leverage trading
          </InternalLink>{" "}
          for further information.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10 — SUPPORTED BROKERS
      ====================================================== */}

      <ArticleSection
        id="supported-brokers"
        eyebrow="Forex Broker Platforms"
        title="Forex Brokers That Offer Both MT5 and cTrader"
      >
        <Paragraph>
          Several international forex and
          CFD brokers offer both MetaTrader 5
          and cTrader, allowing clients to
          compare the available platforms
          and account specifications within
          the same brokerage.
        </Paragraph>

        <Paragraph>
          IC Markets, Pepperstone and FxPro
          are examples of brokers offering
          both platforms. Account options,
          financial instruments and
          applicable trading conditions
          may vary according to the
          relevant legal entity and
          the trader's country of residence.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <Paragraph>
          When comparing brokers, platform
          availability is only one
          consideration. Regulatory
          oversight, client protections,
          trading fees, withdrawal
          policies and execution conditions
          also deserve attention.
        </Paragraph>

        <Paragraph>
          Broker Alarab provides dedicated
          resources for reviewing{" "}
          <InternalLink href={LINKS.licenses}>
            forex broker regulation and licences
          </InternalLink>
          , as well as comparing trading
          accounts, platforms, spreads
          and commissions.
        </Paragraph>

        <RelatedComparisonLinks />

        <Note
          title="Final Verdict: MT5 or cTrader?"
          tone="blue"
        >
          MetaTrader 5 stands out for its
          extensive Expert Advisor ecosystem,
          custom indicators and broad
          brokerage availability. cTrader
          offers a modern interface,
          advanced market depth tools
          and algorithm development using
          C# and Python. The most suitable
          platform depends on the trader's
          workflow, technical needs and
          brokerage account conditions,
          rather than the platform name alone.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11 — FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About MT5 vs cTrader"
      >
        {FAQs.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}
      </ArticleSection>

      {/* =====================================================
          OFFICIAL SOURCES
      ====================================================== */}

      <OfficialSources />

    </ArticleLayout>
  );
}