import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  BarChart3,
  ChartNoAxesCombined,
  ChartCandlestick,
  Calculator,
  Activity,
  Clock3,
  Layers3,
  ShieldCheck,
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Star,
  Monitor,
  Scale,
  Wallet,
  BookOpen,
  Info,
  Zap,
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
   ARTICLE CONFIGURATION
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "forex-slippage";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/forex-trading-guides-by-country";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Forex Slippage: What It Is and How It Works",

  seoTitle: "What Is Slippage in Forex Trading?",

  shortTitle: "Forex Slippage",

  description:
    "Learn what slippage in forex trading means, why it occurs, how to calculate its cost, and how order execution, liquidity and market volatility affect your trading results.",

  subcategory: CATEGORY,

  articleType: "Trading Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-23",

  modified: "2026-12-23",

  heroAlt:
    "Forex slippage explained through the difference between the requested trading price and the actual execution price",

  heroCaption:
    "Forex slippage occurs when an order is executed at a different price from the expected price due to market conditions, liquidity and execution mechanisms.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  bestBrokers: "/en/best-brokers",

  compareBrokers: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  licenses: "/en/licenses",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  ecnStp:
    "/en/articles/ecn-vs-stp-forex-brokers",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  fixedVariableSpread:
    "/en/articles/fixed-vs-variable-spread",

  goldSpread:
    "/en/articles/gold-spread-trading-costs",

  goldProfitLoss:
    "/en/articles/gold-trading-profit-loss-calculation",

  platforms:
    "/en/articles/mt5-vs-ctrader",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  spread:
    "/en/learn-trading/spread",

  economicCalendar:
    "/en/tools/economic-calendar",

  marketHours:
    "/en/tools/market-hours",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const SOURCES = [
  {
    title: "MetaTrader 5 – General Principles of Trading Operations",
    url: "https://www.metatrader5.com/en/terminal/help/trading/general_concept",
  },
  {
    title: "MetaTrader 5 – Performing Trading Operations",
    url: "https://www.metatrader5.com/en/terminal/help/trading/performing_deals",
  },
  {
    title: "Pepperstone – Order Execution Policy (SCB Entity)",
    url: "https://files.pepperstone.com/legal/SCB/SCB_Order_Execution_Policy_ROW.pdf",
  },
  {
    title: "FxPro – Trading and Execution FAQs",
    url: "https://www.fxpro.com/help-section/faq",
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

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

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
    "Forex Slippage",
    "Order Execution",
    "Forex Trading",
    "Trading Costs",
    "Market Execution",
    "Positive Slippage",
    "Negative Slippage",
    "Forex Liquidity",
    "Stop Loss",
    "Forex Brokers",
  ],

  keywords: [
    "what is slippage in forex",
    "forex slippage explained",
    "how does slippage work in forex",
    "positive and negative slippage",
    "how to calculate forex slippage",
    "slippage in forex trading",
    "forex slippage example",
    "forex brokers execution quality",
    "difference between spread and slippage",
    "stop loss slippage",
    "slippage vs requotes",
    "how to reduce slippage in forex",
    "gold trading slippage",
    "ECN broker slippage",
    "market execution vs instant execution",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Slippage in Financial Markets",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Order Execution",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
    {
      "@type": "Thing",
      name: "Market Liquidity",
    },
  ],

  sources: SOURCES,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-slippage",
    label: "What Is Slippage in Forex Trading?",
  },
  {
    id: "slippage-types",
    label: "Positive, Negative and Zero Slippage",
  },
  {
    id: "slippage-causes",
    label: "Why Does Forex Slippage Occur?",
  },
  {
    id: "slippage-calculation",
    label: "How to Calculate Slippage Costs",
  },
  {
    id: "forex-brokers-execution",
    label: "Forex Brokers and Execution Quality",
  },
  {
    id: "order-types",
    label: "Slippage and Trading Order Types",
  },
  {
    id: "stop-loss-slippage",
    label: "Stop Loss Slippage and Price Gaps",
  },
  {
    id: "spread-slippage-requote",
    label: "Spread, Slippage and Requotes",
  },
  {
    id: "reduce-slippage",
    label: "How to Reduce and Measure Slippage",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   BROKER SELECTION
========================================================= */

const BROKER_SLUGS = [
  "icmarkets",
  "pepperstone",
  "fxpro",
];

type BrokerRow = {
  id: string | number;
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = BrokerRow & {
  displayName: string;
};

async function getBrokers(): Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "id,slug,name,name_en,logo,rating,real_account_url"
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[Forex Slippage EN]",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as BrokerRow[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find(
        (item) => item.slug === slug
      );

      if (!broker) {
        return [];
      }

      return [
        {
          ...broker,
          displayName:
            broker.name_en ||
            broker.name ||
            broker.slug,
        },
      ];
    });
  } catch (error) {
    console.error(
      "[Forex Slippage EN]",
      error
    );

    return [];
  }
}

/* =========================================================
   BROKER HELPERS
========================================================= */

function getSafeExternalUrl(
  value: string | null | undefined
) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    return url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function getLogoScaleClass(
  slug: string | null | undefined
) {
  const normalized = (slug ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  if (normalized === "exness") {
    return "scale-110 sm:scale-125 lg:scale-[1.35]";
  }

  if (normalized === "ultimamarkets") {
    return "scale-90 sm:scale-100";
  }

  return "scale-[1.65] sm:scale-[1.75] lg:scale-[1.8]";
}

/* =========================================================
   SHARED UI COMPONENTS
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
      className="font-bold text-[#176ac8] underline decoration-[#176ac8]/25 underline-offset-4 transition hover:text-[#102747]"
    >
      {children}
    </Link>
  );
}

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        {icon && (
          <span className="flex shrink-0 items-center justify-center text-[#e8bd64]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-base lg:text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-slate-200 bg-white/70 px-3.5 py-3 text-[11px] leading-5 text-slate-500 sm:px-5 sm:text-xs sm:leading-6">
          {footnote}
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  description,
  color = "blue",
}: {
  label: string;
  value: string;
  description: string;
  color?: "blue" | "green" | "red" | "gold";
}) {
  const colors = {
    blue: "text-[#176ac8]",
    green: "text-emerald-700",
    red: "text-red-600",
    gold: "text-[#98731c]",
  };

  return (
    <div className="flex min-w-0 flex-col justify-center rounded-xl border border-slate-200 bg-white px-2.5 py-4 text-center sm:px-4 sm:py-6">
      <div className="text-[11px] font-bold leading-5 text-slate-500 sm:text-xs">
        {label}
      </div>

      <div
        className={`mt-2 break-words text-lg font-black tabular-nums sm:text-2xl lg:text-3xl ${colors[color]}`}
      >
        {value}
      </div>

      <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
        {description}
      </div>
    </div>
  );
}

function NumberValue({
  children,
  color = "navy",
}: {
  children: ReactNode;
  color?: "navy" | "green" | "red" | "blue";
}) {
  const colors = {
    navy: "text-[#102747]",
    green: "text-emerald-700",
    red: "text-red-600",
    blue: "text-[#176ac8]",
  };

  return (
    <bdi
      className={`font-black tabular-nums ${colors[color]}`}
    >
      {children}
    </bdi>
  );
}

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="break-words px-2 py-3 text-[10px] font-black leading-5 text-[#102747] sm:px-4 sm:text-[13px]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className="border-t border-slate-200 even:bg-slate-50/70"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="break-words px-2 py-3 align-middle text-[11px] leading-5 text-slate-700 sm:px-4 sm:py-4 sm:text-[13px] sm:leading-6"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FormulaBox({
  label,
  formula,
  example,
}: {
  label: string;
  formula: string;
  example?: string;
}) {
  return (
    <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-5">
      <div className="text-xs font-bold text-[#176ac8] sm:text-sm">
        {label}
      </div>

      <div className="mt-3 break-words text-[13px] font-black leading-7 text-[#102747] sm:text-lg">
        {formula}
      </div>

      {example && (
        <div className="mt-3 text-xs font-bold leading-6 text-slate-600 sm:text-sm">
          {example}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   SLIPPAGE SUMMARY
========================================================= */

function SlippageSummary() {
  return (
    <Panel
      title="Forex Slippage at a Glance"
      icon={<Activity size={21} />}
      footnote="Illustrative EUR/USD buy order of one standard lot, assuming a USD-denominated account and a pip value of $10."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="Expected Buy Price"
          value="1.08500"
          description="Quoted ask price"
        />

        <StatCard
          label="Execution Price"
          value="1.08520"
          description="Actual order fill"
          color="gold"
        />

        <StatCard
          label="Negative Slippage"
          value="2 Pips"
          description="Difference in price"
          color="red"
        />

        <StatCard
          label="Execution Impact"
          value="$20"
          description="Additional cost"
          color="red"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   EXECUTION PROCESS
========================================================= */

function ExecutionProcess() {
  const items = [
    {
      icon: Monitor,
      title: "Quoted Price",
      value: "1.08500",
      description: "The price displayed on the trading platform.",
    },
    {
      icon: Zap,
      title: "Order Submitted",
      value: "BUY",
      description: "The trader sends a market order.",
    },
    {
      icon: Activity,
      title: "Price Changes",
      value: "+2 Pips",
      description: "Available liquidity or market prices change.",
    },
    {
      icon: CheckCircle2,
      title: "Order Executed",
      value: "1.08520",
      description: "The order is filled at the available price.",
    },
  ];

  return (
    <Panel
      title="How Slippage Happens During Order Execution"
      icon={<ArrowLeftRight size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="relative flex min-w-0 flex-col items-center rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
                <Icon size={21} />
              </span>

              <div className="mt-3 text-[11px] font-black leading-5 text-[#102747] sm:text-sm">
                {item.title}
              </div>

              <div
                className={`mt-2 text-lg font-black tabular-nums sm:text-xl ${
                  index === 3
                    ? "text-red-600"
                    : "text-[#176ac8]"
                }`}
              >
                {item.value}
              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs sm:leading-6">
                {item.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   TYPES OF SLIPPAGE
========================================================= */

function SlippageTypesPanel() {
  const types = [
    {
      title: "Positive Slippage",
      icon: TrendingUp,
      price: "1.08480",
      pips: "2 Pips Better",
      impact: "+$20",
      description:
        "The purchase is executed at a lower price than expected.",
      iconClass: "bg-emerald-100 text-emerald-700",
      colorClass: "text-emerald-700",
      impactClass: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Zero Slippage",
      icon: CheckCircle2,
      price: "1.08500",
      pips: "0 Pips",
      impact: "$0",
      description:
        "The order is executed at the expected price.",
      iconClass: "bg-blue-100 text-[#176ac8]",
      colorClass: "text-[#176ac8]",
      impactClass: "bg-blue-50 text-[#176ac8]",
    },
    {
      title: "Negative Slippage",
      icon: TrendingDown,
      price: "1.08520",
      pips: "2 Pips Worse",
      impact: "-$20",
      description:
        "The purchase is executed at a higher price than expected.",
      iconClass: "bg-red-100 text-red-600",
      colorClass: "text-red-600",
      impactClass: "bg-red-50 text-red-600",
    },
  ];

  return (
    <Panel
      title="Positive, Zero and Negative Slippage"
      icon={<Scale size={21} />}
      footnote="All examples use a EUR/USD buy order at an expected price of 1.08500. The dollar impact is relative to the expected execution price, not the total profit or loss of the trade."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        {types.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.iconClass}`}
                >
                  <Icon size={21} />
                </span>

                <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                  {item.title}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                <div className="rounded-lg bg-slate-50 p-3">
                  <div className="text-[10px] text-slate-500 sm:text-xs">
                    Fill Price
                  </div>

                  <div className="mt-1 text-sm font-black text-[#102747] sm:text-base">
                    {item.price}
                  </div>
                </div>

                <div
                  className={`rounded-lg p-3 ${item.impactClass}`}
                >
                  <div className="text-[10px] font-bold sm:text-xs">
                    Execution Impact
                  </div>

                  <div className="mt-1 text-lg font-black">
                    {item.impact}
                  </div>
                </div>
              </div>

              <div
                className={`mt-3 text-center text-sm font-black ${item.colorClass}`}
              >
                {item.pips}
              </div>

              <div className="mt-2 text-center text-xs leading-6 text-slate-600">
                {item.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function BuySellComparison() {
  return (
    <Panel
      title="Slippage in Buy and Sell Orders"
      icon={<ArrowLeftRight size={21} />}
      footnote="The expected order price is 1.08500 in each illustrative example. Buy orders use the relevant ask price, while sell orders use the relevant bid price."
    >
      <DataTable
        headers={[
          "Order",
          "Positive",
          "Negative",
        ]}
        rows={[
          [
            <NumberValue key="buy">
              BUY
            </NumberValue>,
            <NumberValue key="buy-positive" color="green">
              1.08480
            </NumberValue>,
            <NumberValue key="buy-negative" color="red">
              1.08520
            </NumberValue>,
          ],
          [
            <NumberValue key="sell">
              SELL
            </NumberValue>,
            <NumberValue key="sell-positive" color="green">
              1.08520
            </NumberValue>,
            <NumberValue key="sell-negative" color="red">
              1.08480
            </NumberValue>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   CAUSES OF SLIPPAGE
========================================================= */

function SlippageCausesPanel() {
  const causes = [
    {
      icon: CalendarDays,
      title: "Economic News",
      description:
        "Interest rate decisions, inflation reports and employment data can trigger sudden price movements.",
    },
    {
      icon: Layers3,
      title: "Reduced Liquidity",
      description:
        "Fewer available orders at the expected price can result in execution at another price level.",
    },
    {
      icon: Activity,
      title: "Market Volatility",
      description:
        "Rapidly changing prices increase the possibility of a difference between the quote and the fill.",
    },
    {
      icon: Clock3,
      title: "Execution Latency",
      description:
        "Network connections, order transmission and server processing can affect execution timing.",
    },
    {
      icon: BarChart3,
      title: "Large Order Sizes",
      description:
        "A large order may require execution across multiple available liquidity levels.",
    },
    {
      icon: ChartCandlestick,
      title: "Price Gaps",
      description:
        "Markets may move between price levels without trading at every intermediate price.",
    },
  ];

  return (
    <Panel
      title="Six Main Causes of Forex Slippage"
      icon={<AlertTriangle size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 sm:gap-3">
        {causes.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
                  <Icon size={20} />
                </span>

                <div className="text-[13px] font-black leading-5 text-[#102747] sm:text-sm">
                  {item.title}
                </div>
              </div>

              <div className="mt-3 text-xs leading-6 text-slate-600">
                {item.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   LIQUIDITY AND ORDER SIZE
========================================================= */

function LiquidityExample() {
  return (
    <Panel
      title="Order Execution Across Multiple Price Levels"
      icon={<Layers3 size={21} />}
      footnote="Hypothetical example of a three-lot EUR/USD purchase. These liquidity levels are illustrative and do not represent the entire global forex market."
    >
      <DataTable
        headers={[
          "Price Level",
          "Available Volume",
          "Filled Volume",
        ]}
        rows={[
          [
            <NumberValue key="price1">
              1.08500
            </NumberValue>,
            "1 Lot",
            "1 Lot",
          ],
          [
            <NumberValue key="price2">
              1.08510
            </NumberValue>,
            "1 Lot",
            "1 Lot",
          ],
          [
            <NumberValue key="price3">
              1.08520
            </NumberValue>,
            "1 Lot",
            "1 Lot",
          ],
        ]}
      />

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        <StatCard
          label="Average Fill Price"
          value="1.08510"
          description="Volume-weighted execution"
        />

        <StatCard
          label="Average Slippage"
          value="1 Pip"
          description="Relative to 1.08500"
          color="red"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   SLIPPAGE COST TABLE
========================================================= */

function SlippageCostTable() {
  const volumes = [
    {
      lot: "0.01",
      pipValue: "$0.10",
      one: "$0.10",
      three: "$0.30",
      five: "$0.50",
    },
    {
      lot: "0.10",
      pipValue: "$1",
      one: "$1",
      three: "$3",
      five: "$5",
    },
    {
      lot: "0.50",
      pipValue: "$5",
      one: "$5",
      three: "$15",
      five: "$25",
    },
    {
      lot: "1.00",
      pipValue: "$10",
      one: "$10",
      three: "$30",
      five: "$50",
    },
    {
      lot: "2.00",
      pipValue: "$20",
      one: "$20",
      three: "$60",
      five: "$100",
    },
  ];

  return (
    <Panel
      title="Slippage Costs by EUR/USD Trade Size"
      icon={<Calculator size={21} />}
      footnote="Illustrative negative slippage costs for a USD-denominated account, assuming a standard forex contract size of 100,000 units. Spread, commissions and other trading costs are excluded."
    >
      <DataTable
        headers={[
          "Lots",
          "Pip Value",
          "1 Pip",
          "3 Pips",
          "5 Pips",
        ]}
        rows={volumes.map((item) => [
          <NumberValue key="lot">
            {item.lot}
          </NumberValue>,
          item.pipValue,
          item.one,
          <NumberValue key="three" color="red">
            {item.three}
          </NumberValue>,
          <NumberValue key="five" color="red">
            {item.five}
          </NumberValue>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   GOLD SLIPPAGE EXAMPLE
========================================================= */

function GoldSlippageExample() {
  return (
    <Panel
      title="Slippage Example When Trading Gold (XAUUSD)"
      icon={<Wallet size={21} />}
      footnote="Hypothetical gold prices and a contract size of 100 troy ounces per standard lot. Actual contract specifications may vary by broker and account."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="Expected Price"
          value="$4,200.00"
          description="Gold buy order"
        />

        <StatCard
          label="Execution Price"
          value="$4,200.50"
          description="Actual purchase price"
          color="gold"
        />

        <StatCard
          label="Price Difference"
          value="$0.50"
          description="Per troy ounce"
          color="red"
        />

        <StatCard
          label="Slippage Cost"
          value="$50"
          description="One 100-ounce lot"
          color="red"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER CARDS
========================================================= */

function BrokerCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  return (
    <Panel
      title="Forex Brokers to Compare for Order Execution"
      icon={<ShieldCheck size={21} />}
      footnote="These brokers are examples for comparing execution conditions and are not ranked by measured slippage performance. Trading conditions may vary by account, legal entity and country of residence. Broker Alarab may receive compensation through referral links."
    >
      <div
        className={`grid gap-1.5 sm:gap-3 ${
          brokers.length === 1
            ? "grid-cols-1"
            : brokers.length === 2
              ? "grid-cols-2"
              : "grid-cols-3"
        }`}
      >
        {brokers.map((broker) => {
          const accountUrl = getSafeExternalUrl(
            broker.real_account_url
          );

          const rating =
            broker.rating === null ||
            String(broker.rating).trim() === ""
              ? null
              : Number(broker.rating);

          return (
            <div
              key={broker.id}
              className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm sm:p-4"
            >
              <div className="flex h-[78px] items-center justify-center overflow-hidden sm:h-[115px] lg:h-[125px]">
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`${broker.displayName} logo`}
                    loading="lazy"
                    className={`!m-0 !block !h-[72%] !w-[76%] !max-w-full !rounded-none object-contain sm:!h-[78%] sm:!w-[80%] ${getLogoScaleClass(
                      broker.slug
                    )}`}
                  />
                ) : (
                  <div className="break-words px-1 text-center text-xs font-black text-[#102747] sm:text-lg">
                    {broker.displayName}
                  </div>
                )}
              </div>

              {rating !== null &&
                Number.isFinite(rating) && (
                  <div className="flex items-center justify-center gap-1 rounded-md bg-emerald-50 px-1 py-2 sm:gap-1.5 sm:rounded-lg sm:py-3">
                    <Star
                      size={14}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <span className="text-[13px] font-black text-emerald-700 sm:text-lg">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-slate-500 sm:text-xs">
                      / 5
                    </span>
                  </div>
                )}

              <div className="mt-3 hidden text-center text-sm font-black text-[#102747] sm:block">
                {broker.displayName}
              </div>

              <div className="mt-2 hidden rounded-lg bg-[#f5f8fb] px-3 py-3 text-center text-xs leading-6 text-slate-600 sm:block">
                Compare trading accounts, execution
                conditions, spreads, commissions and
                available trading platforms.
              </div>

              <div className="mt-auto space-y-1.5 pt-2 sm:space-y-2 sm:pt-4">
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex min-h-[38px] items-center justify-center gap-1 rounded-md border border-[#176ac8]/30 bg-[#edf4fc] px-1 text-center text-[10px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[44px] sm:gap-2 sm:rounded-lg sm:px-3 sm:text-xs"
                >
                  Review

                  <ArrowRight
                    size={14}
                    className="hidden sm:block"
                  />
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[38px] items-center justify-center gap-1 rounded-md bg-[#176ac8] px-1 text-center text-[10px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[44px] sm:gap-2 sm:rounded-lg sm:px-3 sm:text-xs"
                  >
                    Open Account

                    <ExternalLink
                      size={13}
                      className="hidden sm:block"
                    />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER COMPARISON CTA
========================================================= */

function CompareAccountsCTA() {
  return (
    <div className="my-6 flex flex-col gap-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-12 sm:w-12">
          <SlippageComparisonIcon />
        </div>

        <div className="min-w-0">
          <div className="text-[13px] font-black text-[#102747] sm:text-base">
            Compare Forex Trading Accounts
          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs sm:leading-6">
            Explore execution models, account types,
            spreads, commissions and trading platforms.
          </div>
        </div>
      </div>

      <Link
        href={LINKS.compareAccounts}
        className="flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-xs font-black !text-white !no-underline transition hover:bg-[#1058a9]"
      >
        Compare Accounts

        <ArrowRight size={16} />
      </Link>
    </div>
  );
}

function SlippageComparisonIcon() {
  return <BarChart3 size={25} />;
}

/* =========================================================
   ORDER TYPES
========================================================= */

function OrderTypesPanel() {
  const orders = [
    {
      title: "Market Order",
      icon: Zap,
      description:
        "Seeks immediate execution at an available market price. Positive or negative slippage may occur.",
      status: "Slippage Possible",
      statusClass: "bg-amber-50 text-amber-700",
    },
    {
      title: "Buy Limit",
      icon: TrendingDown,
      description:
        "A buy order at the specified limit price or lower, subject to available liquidity and execution rules.",
      status: "Price Limit",
      statusClass: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Sell Limit",
      icon: TrendingUp,
      description:
        "A sell order at the specified limit price or higher. Execution is not guaranteed.",
      status: "Price Limit",
      statusClass: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Buy Stop",
      icon: TrendingUp,
      description:
        "Generally becomes a market order when triggered and may execute above the requested stop level.",
      status: "Slippage Possible",
      statusClass: "bg-amber-50 text-amber-700",
    },
    {
      title: "Sell Stop",
      icon: TrendingDown,
      description:
        "Generally becomes a market order when triggered and may execute below the requested stop level.",
      status: "Slippage Possible",
      statusClass: "bg-amber-50 text-amber-700",
    },
    {
      title: "Stop Loss",
      icon: ShieldCheck,
      description:
        "Attempts to close a position when a stop level is reached. The final price may differ from that level.",
      status: "Slippage Possible",
      statusClass: "bg-red-50 text-red-600",
    },
    {
      title: "Stop Limit",
      icon: Layers3,
      description:
        "Activates a limit order when the stop level is reached. Price protection may come at the cost of non-execution.",
      status: "Fill Not Guaranteed",
      statusClass: "bg-blue-50 text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="How Different Order Types Affect Slippage"
      icon={<ChartCandlestick size={21} />}
      footnote="Order availability, trigger conditions and execution rules depend on the trading platform, instrument and broker. Ordinary limit orders may remain unfilled or partially filled."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 sm:gap-3">
        {orders.map((order) => {
          const Icon = order.icon;

          return (
            <div
              key={order.title}
              className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
                  <Icon size={20} />
                </span>

                <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                  {order.title}
                </div>
              </div>

              <div className="mt-3 flex-1 text-xs leading-6 text-slate-600">
                {order.description}
              </div>

              <div
                className={`mt-3 rounded-lg px-2 py-2 text-center text-[11px] font-bold ${order.statusClass}`}
              >
                {order.status}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   STOP LOSS GAP CHART
========================================================= */

function StopLossGapChart() {
  return (
    <Panel
      title="How a Price Gap Can Affect Stop Loss Execution"
      icon={<ChartNoAxesCombined size={21} />}
      footnote="Illustrative price movement, not historical market data. A long EUR/USD position has a stop loss at 1.08000 but is closed at 1.07900 after a downward price gap."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-4">
        <svg
          viewBox="0 0 640 290"
          role="img"
          aria-label="Illustrative EUR/USD downward price gap causing execution below a stop loss level"
          className="h-auto w-full"
        >
          <rect
            x="0"
            y="0"
            width="640"
            height="290"
            rx="12"
            fill="#ffffff"
          />

          {[42, 82, 116, 168, 218, 252].map((y) => (
            <line
              key={y}
              x1="58"
              y1={y}
              x2="570"
              y2={y}
              stroke="#e5eaf0"
              strokeWidth="1"
            />
          ))}

          <line
            x1="58"
            y1="25"
            x2="58"
            y2="252"
            stroke="#cbd5e1"
          />

          <line
            x1="58"
            y1="252"
            x2="570"
            y2="252"
            stroke="#cbd5e1"
          />

          <line
            x1="58"
            y1="116"
            x2="570"
            y2="116"
            stroke="#c59b3c"
            strokeWidth="2"
            strokeDasharray="7 5"
          />

          <line
            x1="58"
            y1="218"
            x2="570"
            y2="218"
            stroke="#dc5353"
            strokeWidth="2"
            strokeDasharray="7 5"
          />

          <polyline
            points="58,52 85,65 115,43 147,73 178,58 208,87 246,96"
            fill="none"
            stroke="#176ac8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <line
            x1="246"
            y1="96"
            x2="320"
            y2="218"
            stroke="#dc5353"
            strokeWidth="3"
            strokeDasharray="7 5"
          />

          <polyline
            points="320,218 355,230 390,208 425,237 460,215 500,222 548,201"
            fill="none"
            stroke="#176ac8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx="320"
            cy="218"
            r="6"
            fill="#dc5353"
            stroke="#ffffff"
            strokeWidth="2"
          />

          <rect
            x="365"
            y="84"
            width="192"
            height="27"
            rx="6"
            fill="#fff7df"
          />

          <text
            x="461"
            y="102"
            fill="#98731c"
            fontSize="13"
            fontWeight="bold"
            textAnchor="middle"
          >
            Stop Loss: 1.08000
          </text>

          <rect
            x="365"
            y="181"
            width="192"
            height="27"
            rx="6"
            fill="#fef2f2"
          />

          <text
            x="461"
            y="199"
            fill="#b94c4c"
            fontSize="13"
            fontWeight="bold"
            textAnchor="middle"
          >
            Actual Fill: 1.07900
          </text>

          <text
            x="270"
            y="164"
            fill="#b94c4c"
            fontSize="12"
            fontWeight="bold"
            textAnchor="end"
          >
            Price Gap
          </text>

          <text
            x="320"
            y="278"
            fill="#64748b"
            fontSize="11"
            textAnchor="middle"
          >
            Illustrative Price Movement
          </text>
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-[10px] text-slate-600 sm:gap-5 sm:text-xs">
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-5 rounded-full bg-[#176ac8]" />
            Market Price
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-1 w-5 rounded-full bg-[#c59b3c]" />
            Stop Loss
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-1 w-5 rounded-full bg-[#dc5353]" />
            Actual Execution
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        <StatCard
          label="Negative Slippage"
          value="10 Pips"
          description="Below the specified stop loss"
          color="red"
        />

        <StatCard
          label="Additional Loss"
          value="$100"
          description="One standard EUR/USD lot"
          color="red"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   SPREAD VS SLIPPAGE VS REQUOTE
========================================================= */

function ExecutionTermsTable() {
  return (
    <Panel
      title="Spread, Slippage, Requotes and Execution Latency"
      icon={<ArrowLeftRight size={21} />}
    >
      <DataTable
        headers={[
          "Trading Term",
          "What It Means",
          "Possible Effect",
        ]}
        rows={[
          [
            <NumberValue key="spread">
              Spread
            </NumberValue>,
            "Difference between bid and ask prices.",
            "Trading cost at entry and exit.",
          ],
          [
            <NumberValue key="slippage">
              Slippage
            </NumberValue>,
            "Difference between the expected and actual fill price.",
            "May improve or worsen execution.",
          ],
          [
            <NumberValue key="requote">
              Requote
            </NumberValue>,
            "A revised price offered instead of the requested price.",
            "May require acceptance of a new price.",
          ],
          [
            <NumberValue key="latency">
              Latency
            </NumberValue>,
            "Delay in transmitting or processing an order.",
            "May expose an order to price changes.",
          ],
          [
            <NumberValue key="gap">
              Price Gap
            </NumberValue>,
            "A move between prices without continuous trading between them.",
            "May result in substantial slippage.",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   EXECUTION MODE COMPARISON
========================================================= */

function ExecutionModesPanel() {
  return (
    <Panel
      title="Market Execution vs Instant Execution"
      icon={<Monitor size={21} />}
      footnote="The available execution modes depend on the broker, account, trading instrument and platform configuration."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
              <Zap size={22} />
            </span>

            <div className="text-sm font-black text-[#102747] sm:text-base">
              Market Execution
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {[
              "Seeks a fill at an available market price.",
              "Positive or negative slippage may occur.",
              "Execution may depend on available liquidity.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 text-xs leading-6 text-slate-600"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-[#176ac8]"
                />

                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
              <TargetIcon />
            </span>

            <div className="text-sm font-black text-[#102747] sm:text-base">
              Instant Execution
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {[
              "Attempts execution at the requested price.",
              "A requote or rejection may occur when prices change.",
              "Price deviation settings may apply in supported configurations.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 text-xs leading-6 text-slate-600"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-[#176ac8]"
                />

                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function TargetIcon() {
  return <Activity size={22} />;
}

/* =========================================================
   EXECUTION QUALITY CHECKLIST
========================================================= */

function ExecutionChecklist() {
  const items = [
    {
      icon: CalendarDays,
      title: "Monitor Economic Releases",
      description:
        "Understand the potential execution risks surrounding major economic data and central bank announcements.",
      href: LINKS.economicCalendar,
      linkText: "Economic Calendar",
    },
    {
      icon: Clock3,
      title: "Understand Trading Sessions",
      description:
        "Consider how liquidity and market activity change throughout the trading day.",
      href: LINKS.marketHours,
      linkText: "Forex Market Hours",
    },
    {
      icon: Layers3,
      title: "Consider Order Size",
      description:
        "Larger trades may require execution across several price levels when available liquidity is limited.",
    },
    {
      icon: Monitor,
      title: "Review Connectivity",
      description:
        "A stable connection can reduce avoidable delays, but it cannot prevent slippage caused by market conditions.",
    },
    {
      icon: ShieldCheck,
      title: "Review Execution Policies",
      description:
        "Check how the broker handles order fills, price gaps, partial fills and execution complaints.",
      href: LINKS.chooseBroker,
      linkText: "Choosing a Forex Broker",
    },
    {
      icon: BarChart3,
      title: "Record Execution Results",
      description:
        "Compare expected and actual execution prices across a sufficiently representative sample of orders.",
    },
  ];

  return (
    <Panel
      title="Practical Ways to Manage Slippage"
      icon={<CheckCircle2 size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Icon size={20} />
                </span>

                <div className="text-[13px] font-black leading-5 text-[#102747] sm:text-sm">
                  {item.title}
                </div>
              </div>

              <div className="mt-3 flex-1 text-xs leading-6 text-slate-600">
                {item.description}
              </div>

              {item.href && (
                <Link
                  href={item.href}
                  className="mt-3 flex items-center gap-2 text-[11px] font-bold text-[#176ac8] !no-underline hover:underline sm:text-xs"
                >
                  {item.linkText}

                  <ArrowRight size={14} />
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   SLIPPAGE STATISTICS
========================================================= */

function SlippageStatistics() {
  return (
    <Panel
      title="Example: Evaluating 100 Executed Orders"
      icon={<BarChart3 size={21} />}
      footnote="Hypothetical statistics for educational purposes. These figures are not broker performance data or an industry benchmark."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="flex h-11 w-full overflow-hidden rounded-lg sm:h-14">
          <div className="flex w-[20%] items-center justify-center bg-[#14876b] text-xs font-black text-white sm:text-base">
            20%
          </div>

          <div className="flex w-[60%] items-center justify-center bg-[#176ac8] text-xs font-black text-white sm:text-base">
            60%
          </div>

          <div className="flex w-[20%] items-center justify-center bg-[#b94c4c] text-xs font-black text-white sm:text-base">
            20%
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-emerald-50 p-2 text-center sm:p-4">
            <div className="text-lg font-black text-emerald-700 sm:text-2xl">
              20
            </div>

            <div className="mt-1 text-[10px] font-bold leading-5 text-emerald-700 sm:text-xs">
              Positive
            </div>
          </div>

          <div className="rounded-lg bg-blue-50 p-2 text-center sm:p-4">
            <div className="text-lg font-black text-[#176ac8] sm:text-2xl">
              60
            </div>

            <div className="mt-1 text-[10px] font-bold leading-5 text-[#176ac8] sm:text-xs">
              Zero Slippage
            </div>
          </div>

          <div className="rounded-lg bg-red-50 p-2 text-center sm:p-4">
            <div className="text-lg font-black text-red-600 sm:text-2xl">
              20
            </div>

            <div className="mt-1 text-[10px] font-bold leading-5 text-red-600 sm:text-xs">
              Negative
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const items = [
    {
      title: "ECN vs STP Forex Brokers",
      href: LINKS.ecnStp,
      icon: Layers3,
    },
    {
      title: "Fixed vs Variable Spread",
      href: LINKS.fixedVariableSpread,
      icon: ArrowLeftRight,
    },
    {
      title: "Gold Spread and Trading Costs",
      href: LINKS.goldSpread,
      icon: Calculator,
    },
    {
      title: "MT5 vs cTrader",
      href: LINKS.platforms,
      icon: Monitor,
    },
    {
      title: "Choosing a Forex Broker",
      href: LINKS.chooseBroker,
      icon: ShieldCheck,
    },
    {
      title: "High Leverage Trading Risks",
      href: LINKS.leverage,
      icon: AlertTriangle,
    },
  ];

  return (
    <Panel
      title="Related Trading Guides"
      icon={<BookOpen size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-200 hover:bg-blue-50/40 sm:flex-row sm:gap-3 sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[#176ac8]">
                <Icon size={19} />
              </span>

              <span className="min-w-0 flex-1 text-center text-[11px] font-black leading-5 text-[#102747] sm:text-left sm:text-[13px]">
                {item.title}
              </span>

              <ArrowRight
                size={16}
                className="shrink-0 text-[#176ac8]"
              />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   REFERENCES
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="Sources and Further Reading"
      icon={<BookOpen size={20} />}
      footnote="Broker-specific order execution policies may differ between regulated legal entities and account types."
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-3 text-xs font-bold leading-6 !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:px-4 sm:text-sm"
          >
            <span className="min-w-0">
              {source.title}
            </span>

            <ExternalLink
              size={16}
              className="shrink-0"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE
========================================================= */

export default async function ForexSlippagePage() {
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
            <Strong>
              Slippage in forex trading
            </Strong>{" "}
            is the difference between the price
            at which a trader expects an order to
            execute and the price at which it is
            actually filled.
          </Paragraph>

          <Paragraph>
            Although slippage is often associated
            with additional trading costs, it is
            not always negative. An order can
            also be executed at a more favorable
            price than originally expected.
          </Paragraph>

          <Paragraph>
            Understanding slippage is particularly
            important for traders using short-term
            strategies, automated trading systems
            or stop loss orders during periods of
            significant market volatility.
          </Paragraph>

          <Paragraph>
            In this guide, Broker Alarab explains
            how forex slippage works, why it
            occurs, how to calculate its financial
            impact and how to assess order
            execution quality when comparing
            forex brokers.
          </Paragraph>

          <SlippageSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-slippage"
        eyebrow="Forex Trading Basics"
        title="What Is Slippage in Forex Trading?"
      >
        <Paragraph>
          Forex prices change continuously as
          market participants submit orders and
          liquidity becomes available at different
          price levels.
        </Paragraph>

        <Paragraph>
          When a trader sends an order through
          a trading platform, the displayed
          market price may change before the
          order is successfully executed.
        </Paragraph>

        <Paragraph>
          If the final execution price differs
          from the expected price, the difference
          is known as{" "}
          <Strong>slippage</Strong>.
        </Paragraph>

        <SubHeading>
          A simple forex slippage example
        </SubHeading>

        <Paragraph>
          Suppose a trader wants to buy EUR/USD
          at 1.08500. Before the order is filled,
          the available ask price increases to
          1.08520.
        </Paragraph>

        <Paragraph>
          The trade is therefore opened at
          1.08520 instead of 1.08500, resulting
          in two pips of negative slippage.
        </Paragraph>

        <ExecutionProcess />

        <Paragraph>
          For a standard EUR/USD lot of 100,000
          units in a USD-denominated account,
          each pip is worth $10. In this
          example, the execution difference
          represents an additional cost of $20.
        </Paragraph>

        <Note
          title="Does slippage always mean poor execution?"
          tone="blue"
        >
          No. Slippage can arise naturally from
          changes in market prices, liquidity
          and order execution conditions. A
          single instance of slippage does not
          establish that a broker has acted
          improperly.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="slippage-types"
        eyebrow="Understanding Execution Prices"
        title="Positive, Negative and Zero Slippage"
      >
        <Paragraph>
          Slippage generally falls into three
          categories, depending on whether the
          final execution price is better,
          worse or equal to the expected price.
        </Paragraph>

        <SlippageTypesPanel />

        <SubHeading>
          Positive slippage
        </SubHeading>

        <Paragraph>
          Positive slippage occurs when a trader
          receives a more favorable execution
          price. For a purchase, this means
          buying at a lower price. For a sale,
          it means selling at a higher price.
        </Paragraph>

        <SubHeading>
          Negative slippage
        </SubHeading>

        <Paragraph>
          Negative slippage occurs when a trade
          is executed at a less favorable price
          than expected. This can increase entry
          costs, reduce potential profits or
          increase realized losses.
        </Paragraph>

        <SubHeading>
          Zero slippage
        </SubHeading>

        <Paragraph>
          Zero slippage means that the actual
          execution price matches the expected
          price, although commissions and spread
          costs may still apply.
        </Paragraph>

        <BuySellComparison />

        <Paragraph>
          The direction of an order is important
          when evaluating the financial effect
          of slippage. A higher execution price
          is generally unfavorable for a buyer
          but favorable for a seller.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="slippage-causes"
        eyebrow="Market Liquidity and Volatility"
        title="Why Does Forex Slippage Occur?"
      >
        <Paragraph>
          Slippage can occur even when a broker
          uses an advanced trading infrastructure.
          Its frequency and magnitude depend on
          a combination of market and execution
          factors.
        </Paragraph>

        <SlippageCausesPanel />

        <SubHeading>
          Slippage during major economic news
        </SubHeading>

        <Paragraph>
          Central bank interest rate decisions,
          US Non-Farm Payrolls, inflation data
          and other economic announcements can
          cause rapid changes in market prices.
        </Paragraph>

        <Paragraph>
          During these periods, available
          liquidity can change considerably,
          resulting in wider spreads, larger
          execution differences or rejected
          orders depending on the execution model.
        </Paragraph>

        <Paragraph>
          Traders can monitor scheduled events
          using the{" "}
          <InternalLink href={LINKS.economicCalendar}>
            economic calendar
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          How order size affects slippage
        </SubHeading>

        <Paragraph>
          The best displayed market price does
          not necessarily have enough available
          volume to execute every order in full.
        </Paragraph>

        <Paragraph>
          If an order exceeds the available
          liquidity at a single price level,
          it may be filled across several price
          levels, depending on the execution
          arrangements.
        </Paragraph>

        <LiquidityExample />

        <Paragraph>
          In this example, the trader purchases
          three lots at different prices. The
          average execution price is 1.08510,
          representing one pip of negative
          slippage relative to the initial
          expected price.
        </Paragraph>

        <Note
          title="Forex liquidity is fragmented"
          tone="blue"
        >
          The retail forex market does not have
          a single centralized global order book.
          The liquidity displayed by a broker or
          trading platform reflects its available
          pricing and execution arrangements,
          rather than every order in the global
          currency market.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="slippage-calculation"
        eyebrow="Trading Costs and Position Size"
        title="How to Calculate Forex Slippage Costs"
      >
        <Paragraph>
          To calculate the financial impact of
          forex slippage, traders need to identify
          the expected price, the actual execution
          price, the relevant pip size and the
          value of each pip for their position.
        </Paragraph>

        <FormulaBox
          label="Slippage in Pips"
          formula="|Execution Price − Expected Price| ÷ Pip Size"
          example="|1.08520 − 1.08500| ÷ 0.0001 = 2 Pips"
        />

        <FormulaBox
          label="Monetary Value of Slippage"
          formula="Slippage in Pips × Pip Value"
          example="2 Pips × $10 = $20"
        />

        <Paragraph>
          The absolute price difference measures
          the magnitude of slippage. Whether it
          is a cost or a benefit depends on the
          direction of the order and whether
          execution was favorable.
        </Paragraph>

        <SlippageCostTable />

        <Paragraph>
          As the table illustrates, the same
          amount of slippage can have a
          considerably different financial effect
          depending on position size.
        </Paragraph>

        <SubHeading>
          How to calculate slippage when trading gold
        </SubHeading>

        <Paragraph>
          Slippage is not limited to currency
          pairs. It can also occur when trading
          gold, silver, stock indices, oil and
          other financial instruments.
        </Paragraph>

        <Paragraph>
          For gold, it is often clearer to
          calculate the actual price difference
          per ounce and multiply it by the
          position size in ounces.
        </Paragraph>

        <GoldSlippageExample />

        <FormulaBox
          label="Gold Slippage Cost"
          formula="$0.50 × 100 Ounces = $50"
        />

        <Paragraph>
          In addition to slippage, gold traders
          should consider the spread, commission,
          overnight financing and other account
          conditions. Read our guide to{" "}
          <InternalLink href={LINKS.goldSpread}>
            gold spreads and XAUUSD trading costs
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="forex-brokers-execution"
        eyebrow="Forex Brokers and Trading Accounts"
        title="Forex Brokers and Order Execution Quality"
      >
        <Paragraph>
          Forex brokers may differ in their
          order execution models, liquidity
          arrangements, trading infrastructure
          and account conditions.
        </Paragraph>

        <Paragraph>
          However, it would be misleading to
          identify a broker as having the lowest
          slippage without reliable and comparable
          execution data collected under similar
          market conditions.
        </Paragraph>

        <Paragraph>
          IC Markets, Pepperstone and FxPro are
          examples of brokers whose trading
          accounts, platforms and execution
          policies traders can examine before
          choosing a provider.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <CompareAccountsCTA />

        <SubHeading>
          Do ECN and STP brokers eliminate slippage?
        </SubHeading>

        <Paragraph>
          No execution model can guarantee the
          complete absence of slippage across
          all market conditions.
        </Paragraph>

        <Paragraph>
          Brokers offering ECN-style or STP
          execution may still experience
          differences between requested and
          executed prices, particularly during
          volatility, price gaps and limited
          liquidity.
        </Paragraph>

        <Paragraph>
          Traders should understand the actual
          execution arrangements rather than
          relying exclusively on labels such
          as ECN, STP or Raw Spread.
        </Paragraph>

        <Paragraph>
          For more information, see our guide to
          the{" "}
          <InternalLink href={LINKS.ecnStp}>
            difference between ECN and STP forex
            brokers
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          What should traders evaluate?
        </SubHeading>

        <Panel
          title="Important Broker Execution Criteria"
          icon={<ShieldCheck size={21} />}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
            {[
              "Order execution policy",
              "Positive and negative price adjustments",
              "Published execution statistics, where available",
              "Order rejections and partial fills",
              "Spreads and trading commissions",
              "Regulatory oversight and complaint procedures",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
              >
                <CheckCircle2
                  size={19}
                  className="shrink-0 text-emerald-700"
                />

                <span className="text-xs font-bold leading-6 text-[#102747] sm:text-sm">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          Execution quality should be assessed
          together with{" "}
          <InternalLink href={LINKS.licenses}>
            broker regulation
          </InternalLink>
          , client protections, withdrawal
          conditions and the overall cost of
          trading.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="order-types"
        eyebrow="Trading Orders and Price Protection"
        title="How Different Trading Orders Affect Slippage"
      >
        <Paragraph>
          The type of trading order used can
          affect how an order responds to
          changing market prices.
        </Paragraph>

        <Paragraph>
          Some orders prioritize immediate
          execution, while others prioritize
          execution only at an acceptable price.
          These objectives are not always
          compatible during volatile market
          conditions.
        </Paragraph>

        <OrderTypesPanel />

        <SubHeading>
          Market orders versus limit orders
        </SubHeading>

        <Paragraph>
          A market order generally seeks execution
          at an available market price. This
          makes it possible to receive an
          execution price different from the
          quoted price.
        </Paragraph>

        <Paragraph>
          A limit order generally restricts
          execution to the specified price or
          a better price, but it may remain
          unfilled if suitable liquidity is
          unavailable.
        </Paragraph>

        <Note
          title="Price protection does not guarantee execution"
          tone="amber"
        >
          Limit and stop-limit orders can provide
          greater control over acceptable execution
          prices, but they may remain unfilled
          during rapid market movements or price
          gaps. This can be particularly important
          when an order is intended to manage risk.
        </Note>

        <Paragraph>
          Trading platforms may also differ in
          their supported order types and
          execution settings. You can explore
          these differences in our{" "}
          <InternalLink href={LINKS.platforms}>
            MT5 vs cTrader comparison
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="stop-loss-slippage"
        eyebrow="Stop Loss Orders and Risk Management"
        title="Can Slippage Affect Stop Loss Execution?"
      >
        <Paragraph>
          Yes. A standard stop loss order is
          intended to trigger the process of
          closing a position when the relevant
          stop price is reached.
        </Paragraph>

        <Paragraph>
          However, the stop loss price is not
          necessarily a guaranteed execution
          price.
        </Paragraph>

        <Paragraph>
          During rapid market movements or
          price gaps, the next available
          execution price may be significantly
          different from the stop level.
        </Paragraph>

        <StopLossGapChart />

        <Paragraph>
          In the example above, a trader places
          a stop loss at 1.08000, but the position
          closes at 1.07900 after a downward
          price gap.
        </Paragraph>

        <Paragraph>
          For one standard EUR/USD lot, the
          ten-pip difference represents an
          additional $100 loss compared with
          execution at the specified stop loss.
        </Paragraph>

        <SubHeading>
          Guaranteed stop loss orders
        </SubHeading>

        <Paragraph>
          Some brokers offer guaranteed stop
          loss orders for eligible instruments
          and accounts.
        </Paragraph>

        <Paragraph>
          These orders differ from ordinary
          stop losses because the applicable
          guarantee may protect the specified
          closing price, subject to the terms
          and conditions of the service.
        </Paragraph>

        <Paragraph>
          Guaranteed stop loss orders may involve
          additional fees, minimum distance
          requirements or other restrictions.
          Availability should be confirmed with
          the relevant broker.
        </Paragraph>

        <Note
          title="Slippage and leveraged trading risk"
          tone="amber"
        >
          Negative slippage can increase losses
          beyond the amount anticipated when
          setting a standard stop loss. Larger
          position sizes and higher leverage can
          further increase the financial impact.
          Learn more about{" "}
          <InternalLink href={LINKS.leverage}>
            the risks of high-leverage trading
          </InternalLink>
          .
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="spread-slippage-requote"
        eyebrow="Understanding Trading Costs"
        title="What Is the Difference Between Spread, Slippage and Requotes?"
      >
        <Paragraph>
          Spread, slippage and requotes are
          related to trading prices and order
          execution, but they describe different
          concepts.
        </Paragraph>

        <Paragraph>
          Understanding these differences helps
          traders identify the sources of trading
          costs and evaluate their execution
          results more accurately.
        </Paragraph>

        <ExecutionTermsTable />

        <SubHeading>
          Spread versus slippage
        </SubHeading>

        <Paragraph>
          The spread is the difference between
          the current bid and ask prices, while
          slippage is the difference between an
          expected execution price and the
          actual fill price.
        </Paragraph>

        <Paragraph>
          A trading account with tight spreads
          can still experience slippage. For
          this reason, the advertised spread
          alone does not represent the complete
          cost of executing a trade.
        </Paragraph>

        <Paragraph>
          Learn more in our comparison of{" "}
          <InternalLink
            href={LINKS.fixedVariableSpread}
          >
            fixed and variable spreads
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Market execution versus instant execution
        </SubHeading>

        <ExecutionModesPanel />

        <Paragraph>
          Depending on the execution mode, a
          broker may fill an order at an
          available price, provide a revised
          quote or reject the requested order.
        </Paragraph>

        <Paragraph>
          Some platforms also provide price
          deviation settings under supported
          execution configurations. These
          settings should not be interpreted
          as universal protection against
          slippage.
        </Paragraph>

        <Note
          title="Slippage is not a fixed trading fee"
          tone="blue"
        >
          Unlike a published commission, slippage
          is an execution outcome that may vary
          between orders. It can be positive,
          negative or zero, depending on market
          conditions and execution arrangements.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="reduce-slippage"
        eyebrow="Practical Trading Considerations"
        title="How to Reduce and Measure Slippage in Forex"
      >
        <Paragraph>
          Although slippage cannot be completely
          eliminated, traders can better
          understand and manage their exposure
          to execution differences.
        </Paragraph>

        <ExecutionChecklist />

        <SubHeading>
          How to measure broker execution quality
        </SubHeading>

        <Paragraph>
          Rather than drawing conclusions from
          a single order, traders can record
          execution results over a representative
          sample of transactions.
        </Paragraph>

        <Paragraph>
          Useful information includes the
          requested price, actual fill price,
          order type, order size, market session
          and whether a major economic release
          occurred around execution.
        </Paragraph>

        <SlippageStatistics />

        <Paragraph>
          In this hypothetical sample of 100
          executed orders, 20 received positive
          slippage, 60 were executed at the
          expected price and 20 received
          negative slippage.
        </Paragraph>

        <Paragraph>
          However, the percentage of positive
          and negative fills does not tell the
          complete story. Traders should also
          examine the average size and monetary
          impact of each execution difference.
        </Paragraph>

        <Paragraph>
          Order rejection rates, requotes,
          partial fills and execution times
          should be evaluated separately.
          Meaningful comparisons also require
          reasonably similar instruments,
          order volumes and market conditions.
        </Paragraph>

        <SubHeading>
          When should slippage be investigated?
        </SubHeading>

        <Paragraph>
          Repeated, unexplained or unusually
          large negative slippage may justify
          further investigation, especially
          when it occurs under relatively
          stable market conditions.
        </Paragraph>

        <Paragraph>
          Traders can request execution records
          from their broker, review the applicable
          order execution policy and use the
          relevant complaint procedures when
          necessary.
        </Paragraph>

        <Note
          title="Slippage alone is not evidence of manipulation"
          tone="blue"
        >
          Execution differences can occur under
          legitimate market conditions.
          Determining whether an execution was
          improper requires supporting records,
          relevant market information and an
          assessment of the applicable execution
          obligations.
        </Note>

        <SubHeading>
          Final thoughts
        </SubHeading>

        <Paragraph>
          Slippage is an important aspect of
          forex order execution that can affect
          both trading costs and risk management.
          Its impact depends on market liquidity,
          volatility, order size, trading
          conditions and the execution model.
        </Paragraph>

        <Paragraph>
          When comparing forex brokers, traders
          should consider the overall quality of
          execution rather than focusing solely
          on advertised spreads or execution
          speed.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Forex Slippage: Frequently Asked Questions"
      >
        <FAQItem question="What does slippage mean in forex trading?">
          Slippage is the difference between the
          expected execution price of an order
          and the price at which that order is
          actually filled. It can be positive,
          negative or zero.
        </FAQItem>

        <FAQItem question="Does forex slippage mean that a broker is manipulating prices?">
          Not necessarily. Slippage can occur
          naturally because of market volatility,
          liquidity changes, order size or
          execution delays. Repeated unusual
          patterns may warrant further
          investigation, but slippage alone
          does not prove manipulation.
        </FAQItem>

        <FAQItem question="Can ECN forex brokers experience slippage?">
          Yes. ECN-style execution does not
          eliminate slippage. Orders may still
          be executed at different prices when
          available liquidity changes or market
          prices move rapidly.
        </FAQItem>

        <FAQItem question="Can slippage be positive?">
          Yes. Positive slippage occurs when a
          buy order is executed at a lower
          price than expected or a sell order
          is executed at a higher price than
          expected.
        </FAQItem>

        <FAQItem question="Can a stop loss be affected by slippage?">
          Yes. A standard stop loss may be
          executed at a different price from
          its specified level, particularly
          during market gaps or high volatility.
          Guaranteed stop losses operate under
          separate broker-specific conditions.
        </FAQItem>

        <FAQItem question="Why is slippage important for forex scalpers?">
          Scalping strategies typically seek
          relatively small price movements.
          Even modest differences in execution
          prices can therefore have a material
          effect on trading costs and strategy
          performance.
        </FAQItem>

        <FAQItem question="Can slippage be completely avoided in forex trading?">
          No. Market-related slippage cannot
          be completely prevented under all
          trading conditions. Certain order
          types may restrict acceptable
          execution prices, but this can
          introduce a risk of non-execution
          or partial execution.
        </FAQItem>

        <FAQItem question="What is the difference between slippage and a requote?">
          Slippage occurs when an order is
          filled at a different price from
          the expected price. A requote occurs
          when a revised price is offered
          instead of executing at the requested
          price, potentially requiring the
          trader to accept the new quote.
        </FAQItem>

        <FAQItem question="Can slippage occur on a forex demo account?">
          A demo account may simulate slippage
          or changing execution prices, but
          its execution environment may differ
          from live trading. Demo results do
          not necessarily reflect the actual
          liquidity or execution conditions
          of a live account.
        </FAQItem>

        <FAQItem question="Does slippage occur when trading gold XAUUSD?">
          Yes. Gold trading may experience
          slippage during rapid price movements,
          economic announcements and periods
          of reduced liquidity. Its financial
          impact depends on the price difference
          and the position size.
        </FAQItem>

        <FAQItem question="Which forex broker has the lowest slippage?">
          There is no universally applicable
          answer. A meaningful comparison
          requires reliable execution statistics
          collected across similar instruments,
          order sizes, account types and market
          conditions. Traders should also review
          regulation and overall trading costs.
        </FAQItem>

        <SourcesPanel />

        <Note
          title="Risk Warning"
          tone="amber"
        >
          Forex and CFD trading involves a high
          risk of financial loss, particularly
          when leverage is used. All prices,
          calculations and execution statistics
          in this article are hypothetical
          examples for educational purposes and
          do not represent guaranteed trading
          conditions or investment advice.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}