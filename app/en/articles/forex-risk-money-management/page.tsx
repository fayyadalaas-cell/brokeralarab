import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  BarChart3,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChartCandlestick,
  Clock3,
  Coins,
  Layers3,
  Scale,
  ShieldCheck,
  Star,
  Target,
  TrendingDown,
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
   ARTICLE CONFIGURATION
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "forex-risk-money-management";
const CATEGORY = "Trading Education";
const CATEGORY_HREF = "/en/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Forex Risk and Money Management",

  seoTitle: "Forex Risk and Money Management",

  shortTitle: "Forex Risk Management",

  description:
    "Learn forex risk management and money management, including position sizing, stop losses, risk-to-reward ratios, leverage, drawdown and practical trading risk calculations.",

  subcategory: CATEGORY,

  articleType: "Risk Management Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-27",

  modified: "2026-12-27",

  heroAlt:
    "Forex risk and money management illustrated through position sizing, financial leverage, account exposure and trading drawdown analysis",

  heroCaption:
    "Forex risk management focuses on controlling financial exposure and potential losses rather than eliminating every losing trade.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/en/learn-trading",
  technicalAnalysis: "/en/technical-analysis",
  strategies: "/en/strategies",

  supportResistance:
    "/en/strategies/support-and-resistance",

  riskCalculator: "/en/tools/risk-calculator",
  lotCalculator: "/en/tools/lot-size-calculator",
  pipCalculator: "/en/tools/pip-calculator",
  marginCalculator: "/en/tools/margin-calculator",
  leverageCalculator: "/en/tools/leverage-calculator",
  profitCalculator: "/en/tools/profit-calculator",
  drawdownCalculator: "/en/tools/drawdown-calculator",
  compoundCalculator: "/en/tools/compound-calculator",
  calendar: "/en/tools/economic-calendar",

  atr: "/en/articles/atr-indicator",
  macd: "/en/articles/macd-indicator",
  divergence: "/en/articles/divergence-in-trading",
  fibonacci: "/en/articles/fibonacci-trading-levels",
  gaps: "/en/articles/price-gaps-trading",
  slippage: "/en/articles/forex-slippage",
  leverage: "/en/articles/high-leverage-trading-risks",
  spread: "/en/articles/fixed-vs-variable-spread",
  swap: "/en/articles/forex-swap-fees-calculation",
  goldTrading: "/en/articles/gold-trading-for-beginners",
  goldSpread: "/en/articles/gold-spread-trading-costs",
  us30: "/en/articles/how-to-trade-us30",
  platforms: "/en/articles/mt5-vs-ctrader",
  compareAccounts: "/en/compare-accounts",

  exness: "/en/brokers/exness",
};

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
    "Forex Risk Management",
    "Forex Money Management",
    "Position Sizing",
    "Risk Per Trade",
    "Stop Loss",
    "Risk Reward Ratio",
    "Forex Leverage",
    "Trading Drawdown",
    "Trading Expectancy",
    "Capital Management",
  ],

  keywords: [
    "forex risk management",
    "forex money management",
    "risk and money management in forex",
    "how to manage risk in forex trading",
    "forex risk management strategy",
    "forex money management strategy",
    "forex risk management for beginners",
    "how to calculate forex risk",
    "forex position sizing",
    "how to calculate lot size in forex",
    "forex risk per trade",
    "1 percent rule forex",
    "2 percent rule forex",
    "risk reward ratio forex",
    "forex stop loss strategy",
    "forex leverage risk management",
    "forex drawdown calculation",
    "maximum drawdown forex",
    "forex losing streak",
    "trading expectancy formula",
    "forex risk management plan",
    "forex capital preservation",
    "forex correlation risk",
    "forex portfolio risk",
    "money management trading plan",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Risk Management",
    },
    {
      "@type": "Thing",
      name: "Money Management",
    },
    {
      "@type": "Thing",
      name: "Position Sizing",
    },
    {
      "@type": "Thing",
      name: "Stop-Loss Orders",
    },
    {
      "@type": "Thing",
      name: "Financial Leverage",
    },
    {
      "@type": "Thing",
      name: "Trading Drawdown",
    },
    {
      "@type": "Thing",
      name: "Trading Expectancy",
    },
  ],

  sources: [],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-risk-management",
    label: "What Is Forex Risk Management?",
  },
  {
    id: "risk-vs-money-management",
    label: "Risk Management vs Money Management",
  },
  {
    id: "types-of-risk",
    label: "Types of Forex Trading Risk",
  },
  {
    id: "risk-per-trade",
    label: "How to Calculate Risk Per Trade",
  },
  {
    id: "position-sizing",
    label: "Forex Position Sizing and Lot Size",
  },
  {
    id: "stop-loss",
    label: "Stop Losses and Risk Management",
  },
  {
    id: "risk-reward-ratio",
    label: "Risk-to-Reward Ratios",
  },
  {
    id: "win-rate-expectancy",
    label: "Win Rate and Trading Expectancy",
  },
  {
    id: "leverage-margin",
    label: "Leverage and Margin Risk",
  },
  {
    id: "portfolio-risk",
    label: "Portfolio Risk and Currency Correlation",
  },
  {
    id: "drawdown",
    label: "Trading Drawdown and Recovery",
  },
  {
    id: "losing-streaks",
    label: "The Impact of Losing Streaks",
  },
  {
    id: "money-management-plan",
    label: "Building a Risk Management Plan",
  },
  {
    id: "common-mistakes",
    label: "Common Money Management Mistakes",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "What is risk management in forex trading?",
    answer:
      "Forex risk management is the process of identifying, measuring and controlling potential trading losses. It includes position sizing, exposure management, execution risk, stop-loss planning and account-level risk limits.",
  },
  {
    question: "What is the difference between risk management and money management?",
    answer:
      "Risk management focuses on identifying and controlling potential losses and sources of uncertainty. Money management focuses on capital allocation, position sizing, risk budgets and the financial performance of a trading account.",
  },
  {
    question: "What is the 1% rule in forex trading?",
    answer:
      "The 1% rule refers to allocating planned risk of 1% of account value to an individual trade. For example, 1% of a $5,000 account equals $50. Actual losses can exceed the planned amount because of execution costs, slippage and market gaps.",
  },
  {
    question: "Is risking 2% per forex trade safe?",
    answer:
      "No risk percentage is universally safe or suitable. The consequences depend on account value, financial circumstances, market volatility, existing exposure, strategy characteristics and the ability to withstand losses.",
  },
  {
    question: "How do you calculate forex position size?",
    answer:
      "Position size in lots is calculated by dividing the planned monetary risk by the stop-loss distance in pips multiplied by the pip value of one standard lot. Contract specifications, account currency and trading costs must also be considered.",
  },
  {
    question: "Does higher leverage increase the loss from the same position?",
    answer:
      "Higher available leverage does not independently change the profit or loss of an unchanged position. It reduces the margin required under otherwise identical conditions and allows greater exposure, which can substantially increase potential losses.",
  },
  {
    question: "Can forex risk be managed without a stop loss?",
    answer:
      "Other exposure controls and exit methods exist, but without a defined exit level it becomes more difficult to estimate potential losses, particularly when leveraged positions are involved.",
  },
  {
    question: "Does a stop-loss order guarantee the maximum loss?",
    answer:
      "An ordinary stop-loss order does not guarantee execution at its specified price. Slippage, gaps and changes in market liquidity may result in a different execution price and a larger loss.",
  },
  {
    question: "What is the best risk-to-reward ratio in forex?",
    answer:
      "There is no universally optimal ratio. Risk and reward must be evaluated together with the probability of winning, average realized profits and losses, trading costs and the characteristics of the strategy.",
  },
  {
    question: "What is drawdown in forex trading?",
    answer:
      "Drawdown is the decline in account balance or equity from a previous peak to a subsequent lower value. It can be expressed as a monetary amount or a percentage.",
  },
  {
    question: "How much profit is required to recover a 50% trading loss?",
    answer:
      "Recovering a 50% loss requires a 100% return on the remaining capital. For example, an account that declines from $10,000 to $5,000 must double in value to recover its original balance.",
  },
  {
    question: "Should forex lot size remain the same for every trade?",
    answer:
      "A fixed lot size can result in different levels of monetary risk because stop-loss distances, pip values and instrument specifications vary. Risk-based position sizing adjusts the trade volume to these variables.",
  },
  {
    question: "What is forex market exposure?",
    answer:
      "Market exposure refers to the financial value and directional sensitivity of open positions. Leveraged trading can create exposure significantly greater than the margin deposited or reserved for the position.",
  },
  {
    question: "Does effective money management guarantee profitability?",
    answer:
      "No. Money management can help structure and control financial exposure, but it cannot guarantee profits, eliminate losses or automatically make an unprofitable trading strategy profitable.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

/* =========================================================
   FEATURED PARTNER
========================================================= */

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker(): Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug,name,name_en,logo,real_account_url"
      )
      .eq("slug", "exness")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[Risk Management English Partner]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[Risk Management English Partner]",
      error
    );

    return null;
  }
}

function getSafeExternalUrl(
  value: string | null | undefined
): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    return url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

/* =========================================================
   SHARED UI
========================================================= */

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] font-black leading-6 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-4 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
          {footnote}
        </div>
      )}
    </div>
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
    <div
      dir="ltr"
      className="overflow-x-auto rounded-xl border border-slate-200 bg-white"
    >
      <table className="!m-0 w-full border-collapse">
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header, columnIndex) => (
              <th
                key={header}
                scope="col"
                className={`break-words px-2.5 py-3.5 !text-[12px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
                  columnIndex === 0
                    ? "!text-left"
                    : "!text-center"
                }`}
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
              className="border-t border-slate-200 even:bg-slate-50/70"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`break-words px-2.5 py-3.5 align-middle !text-[12px] leading-6 text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    columnIndex === 0
                      ? "!text-left font-semibold"
                      : "!text-center"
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
  );
}

function ArticleLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function Numeric({
  children,
  tone = "navy",
}: {
  children: ReactNode;
  tone?: "navy" | "green" | "red" | "blue";
}) {
  const colors = {
    navy: "text-[#102747]",
    green: "text-emerald-700",
    red: "text-red-600",
    blue: "text-[#176ac8]",
  };

  return (
    <span
      dir="ltr"
      className={`font-bold tabular-nums ${colors[tone]}`}
    >
      {children}
    </span>
  );
}

function FormulaBox({
  title,
  formula,
  result,
}: {
  title: string;
  formula: ReactNode;
  result?: ReactNode;
}) {
  return (
    <div className="my-5 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-5">
      <div className="text-[13px] font-bold text-[#176ac8] sm:text-[15px]">
        {title}
      </div>

      <div
        dir="ltr"
        className="mt-3 break-words text-sm font-black leading-8 text-[#102747] sm:text-lg"
      >
        {formula}
      </div>

      {result && (
        <div
          dir="ltr"
          className="mt-3 rounded-lg bg-white p-3 text-lg font-black tabular-nums text-[#176ac8] sm:text-2xl"
        >
          {result}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      title: "Risk Per Trade",
      value: "Planned Potential Loss",
      icon: ShieldCheck,
    },
    {
      title: "Trade Volume",
      value: "Position Sizing",
      icon: Calculator,
    },
    {
      title: "Financial Exposure",
      value: "Market Exposure",
      icon: Layers3,
    },
    {
      title: "Account Decline",
      value: "Drawdown",
      icon: TrendingDown,
    },
  ];

  return (
    <Panel
      title="The Foundations of Forex Risk Management"
      icon={<ShieldCheck size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-[#edf4fc]">
                <Icon
                  size={24}
                  className="text-[#176ac8]"
                />
              </div>

              <div className="mt-3 text-[12px] font-bold text-slate-500 sm:text-sm">
                {item.title}
              </div>

              <div className="mt-2 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                {item.value}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   TYPES OF RISK
========================================================= */

function RiskTypes() {
  const risks = [
    {
      title: "Market Risk",
      description:
        "Potential losses caused by adverse movements in currency prices or other financial instruments.",
      icon: ChartCandlestick,
    },
    {
      title: "Leverage Risk",
      description:
        "The amplification of financial exposure and potential losses relative to the capital available in an account.",
      icon: TrendingUp,
    },
    {
      title: "Liquidity Risk",
      description:
        "Difficulty executing orders at expected prices when available liquidity deteriorates or spreads widen.",
      icon: Activity,
    },
    {
      title: "Execution Risk",
      description:
        "Slippage, delayed execution, requotes, rejected orders and differences between requested and executed prices.",
      icon: Clock3,
    },
    {
      title: "Correlation Risk",
      description:
        "Concentrated exposure created by positions influenced by the same currency or underlying economic factors.",
      icon: Layers3,
    },
    {
      title: "Counterparty Risk",
      description:
        "Risks associated with the broker or financial institution responsible for providing and administering trading services.",
      icon: ShieldCheck,
    },
    {
      title: "Operational Risk",
      description:
        "Platform interruptions, connection failures, technical errors and incorrect order entry.",
      icon: Target,
    },
    {
      title: "Behavioral Risk",
      description:
        "Undisciplined decisions driven by fear, greed, overconfidence or attempts to recover previous losses.",
      icon: AlertTriangle,
    },
  ];

  return (
    <Panel
      title="Eight Major Types of Forex Trading Risk"
      icon={<AlertTriangle size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {risks.map((risk) => {
          const Icon = risk.icon;

          return (
            <div
              key={risk.title}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">
                  <Icon
                    size={21}
                    className="text-[#176ac8]"
                  />
                </span>

                <div className="text-[14px] font-black text-[#102747] sm:text-[15px]">
                  {risk.title}
                </div>
              </div>

              <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-sm">
                {risk.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RISK PER TRADE TABLE
========================================================= */

function RiskPercentageTable() {
  const balances = [
    500,
    1000,
    2000,
    5000,
    10000,
    25000,
  ];

  return (
    <Panel
      title="Risk Per Trade by Account Size"
      icon={<Calculator size={22} />}
      footnote="These percentages are mathematical illustrations, not universally suitable risk allocations."
    >
      <DataTable
        headers={[
          "Account Value",
          "0.5%",
          "1%",
          "2%",
          "5%",
        ]}
        rows={balances.map((balance) => [
          <Numeric key="balance">
            ${balance.toLocaleString("en-US")}
          </Numeric>,

          <Numeric key="half">
            ${balance * 0.005}
          </Numeric>,

          <Numeric key="one" tone="blue">
            ${balance * 0.01}
          </Numeric>,

          <Numeric key="two">
            ${balance * 0.02}
          </Numeric>,

          <Numeric key="five" tone="red">
            ${balance * 0.05}
          </Numeric>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   POSITION SIZE EXAMPLES
========================================================= */

function PositionSizeExample({
  title,
  symbol,
  rows,
  result,
  explanation,
}: {
  title: string;
  symbol: string;
  rows: ReactNode[][];
  result: string;
  explanation: string;
}) {
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#f4f7fa] px-4 py-3.5 sm:px-5">
        <div className="text-[14px] font-black text-[#102747] sm:text-base">
          {title}
        </div>

        <span className="rounded-md bg-white px-2 py-1 text-xs font-black text-[#176ac8]">
          {symbol}
        </span>
      </div>

      <div className="p-3 sm:p-4">
        <DataTable
          headers={[
            "Variable",
            "Value",
          ]}
          rows={rows}
        />

        <div className="mt-3 rounded-lg bg-[#edf4fc] p-4 text-center">
          <div className="text-xs font-bold text-slate-500">
            Theoretical Position Size
          </div>

          <div className="mt-1 text-xl font-black text-[#176ac8] sm:text-2xl">
            {result}
          </div>
        </div>

        <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-sm">
          {explanation}
        </div>
      </div>
    </div>
  );
}

function LotSizeComparison() {
  return (
    <Panel
      title="How Stop-Loss Distance Affects Position Size"
      icon={<Scale size={22} />}
      footnote="Assumes $50 of planned risk, a USD-denominated account and a $10 pip value per standard EUR/USD lot. Trading costs are excluded."
    >
      <DataTable
        headers={[
          "Stop Loss",
          "Planned Risk",
          "Theoretical Lots",
        ]}
        rows={[
          [
            "20 Pips",
            "$50",
            <Numeric key="a" tone="blue">
              0.25
            </Numeric>,
          ],
          [
            "25 Pips",
            "$50",
            <Numeric key="b" tone="blue">
              0.20
            </Numeric>,
          ],
          [
            "50 Pips",
            "$50",
            <Numeric key="c" tone="blue">
              0.10
            </Numeric>,
          ],
          [
            "100 Pips",
            "$50",
            <Numeric key="d" tone="blue">
              0.05
            </Numeric>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   RISK-REWARD VISUAL
========================================================= */

function RiskRewardVisual() {
  return (
    <Panel
      title="A 2:1 Reward-to-Risk Trading Example"
      icon={<Scale size={22} />}
      footnote="Hypothetical EUR/USD long-position illustration. Trading costs and potential execution differences are excluded."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <svg
          viewBox="0 0 600 320"
          role="img"
          aria-label="Hypothetical EURUSD trade showing a 50 pip target and a 25 pip stop loss"
          className="block h-auto w-full"
          style={{ direction: "ltr" }}
          textAnchor="start"
        >
          <rect
            x="20"
            y="30"
            width="560"
            height="260"
            rx="10"
            fill="#f4f7fa"
          />

          {[65, 105, 145, 185, 225, 265].map(
            (y) => (
              <line
                key={y}
                x1="25"
                x2="575"
                y1={y}
                y2={y}
                stroke="#dce5ed"
                strokeDasharray="4 4"
              />
            )
          )}

          <rect
            x="235"
            y="65"
            width="325"
            height="120"
            fill="#d1fae5"
            opacity=".9"
          />

          <rect
            x="235"
            y="185"
            width="325"
            height="60"
            fill="#fee2e2"
            opacity=".9"
          />

          <line
            x1="235"
            x2="560"
            y1="65"
            y2="65"
            stroke="#159b70"
            strokeWidth="2"
          />

          <line
            x1="235"
            x2="560"
            y1="185"
            y2="185"
            stroke="#176ac8"
            strokeWidth="2"
          />

          <line
            x1="235"
            x2="560"
            y1="245"
            y2="245"
            stroke="#dc4444"
            strokeWidth="2"
          />

          <polyline
            points="35,220 75,208 105,235 140,192 170,211 200,182 235,185 270,160 305,174 345,130 380,145 425,100 460,119 510,65"
            stroke="#176ac8"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx="235"
            cy="185"
            r="5"
            fill="#176ac8"
          />

          <text
            x="250"
            y="54"
            fontSize="14"
            fontWeight="700"
            fill="#15803d"
          >
            TAKE PROFIT 1.0850
          </text>

          <text
            x="250"
            y="177"
            fontSize="14"
            fontWeight="700"
            fill="#176ac8"
          >
            ENTRY 1.0800
          </text>

          <text
            x="250"
            y="266"
            fontSize="14"
            fontWeight="700"
            fill="#dc2626"
          >
            STOP LOSS 1.0775
          </text>

          <text
            x="440"
            y="122"
            fontSize="17"
            fontWeight="800"
            fill="#15803d"
          >
            +50 PIPS
          </text>

          <text
            x="440"
            y="220"
            fontSize="17"
            fontWeight="800"
            fill="#b91c1c"
          >
            -25 PIPS
          </text>
        </svg>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-emerald-50 p-3 text-center">
            <div className="text-xs font-bold text-emerald-800">
              Potential Reward
            </div>

            <div className="mt-2 text-xl font-black text-emerald-700">
              50 Pips
            </div>
          </div>

          <div className="rounded-xl bg-red-50 p-3 text-center">
            <div className="text-xs font-bold text-red-800">
              Planned Risk
            </div>

            <div className="mt-2 text-xl font-black text-red-600">
              25 Pips
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING EXPECTANCY
========================================================= */

function ExpectancyTable() {
  return (
    <Panel
      title="Win Rate, Average Reward and Trading Expectancy"
      icon={<BarChart3 size={22} />}
      footnote="All scenarios assume an average loss of 1R. Expected outcomes are theoretical and exclude trading costs."
    >
      <DataTable
        headers={[
          "Win Rate",
          "Average Win",
          "Expectancy Per Trade",
        ]}
        rows={[
          [
            "30%",
            "2R",
            <Numeric key="a" tone="red">
              -0.10R
            </Numeric>,
          ],
          [
            "40%",
            "2R",
            <Numeric key="b" tone="green">
              +0.20R
            </Numeric>,
          ],
          [
            "50%",
            "1R",
            <Numeric key="c">0.00R</Numeric>,
          ],
          [
            "50%",
            "1.5R",
            <Numeric key="d" tone="green">
              +0.25R
            </Numeric>,
          ],
          [
            "60%",
            "0.5R",
            <Numeric key="e" tone="red">
              -0.10R
            </Numeric>,
          ],
          [
            "70%",
            "0.3R",
            <Numeric key="f" tone="red">
              -0.09R
            </Numeric>,
          ],
        ]}
      />
    </Panel>
  );
}

function ExampleTradeResults() {
  return (
    <Panel
      title="How a Strategy With a 40% Win Rate Can Have Positive Expectancy"
      icon={<TrendingUp size={22} />}
      footnote="Hypothetical example assuming consistent monetary risk, an average win of 2R and an average loss of 1R. Costs are excluded."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {[
          {
            label: "Total Trades",
            value: "100",
            color: "text-[#102747]",
          },
          {
            label: "Winning Trades",
            value: "40",
            color: "text-emerald-700",
          },
          {
            label: "Losing Trades",
            value: "60",
            color: "text-red-600",
          },
          {
            label: "Win Rate",
            value: "40%",
            color: "text-[#176ac8]",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              className={`text-xl font-black sm:text-2xl ${item.color}`}
            >
              {item.value}
            </div>

            <div className="mt-2 text-[11px] font-medium text-slate-500 sm:text-xs">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div
        dir="ltr"
        className="mt-4 flex h-8 overflow-hidden rounded-lg"
      >
        <div className="flex w-[40%] items-center justify-center bg-emerald-600 text-xs font-bold text-white">
          40%
        </div>

        <div className="flex w-[60%] items-center justify-center bg-red-500 text-xs font-bold text-white">
          60%
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <div className="rounded-lg bg-emerald-50 p-4 text-center">
          <div className="text-xs font-bold text-slate-600">
            Gross Winning Trades
          </div>

          <div className="mt-2 text-xl font-black text-emerald-700">
            +80R
          </div>
        </div>

        <div className="rounded-lg bg-red-50 p-4 text-center">
          <div className="text-xs font-bold text-slate-600">
            Gross Losing Trades
          </div>

          <div className="mt-2 text-xl font-black text-red-600">
            -60R
          </div>
        </div>

        <div className="rounded-lg border border-blue-100 bg-[#edf4fc] p-4 text-center">
          <div className="text-xs font-bold text-slate-600">
            Theoretical Net Result
          </div>

          <div className="mt-2 text-xl font-black text-[#176ac8]">
            +20R
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FEATURED PARTNER CARD
========================================================= */

function FeaturedPartnerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl =
    getSafeExternalUrl(broker.real_account_url);

  const displayName =
    broker.name_en || broker.name || "Exness";

  return (
    <aside
      dir="ltr"
      aria-label="Broker Alarab featured partner promotion"
      className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-r from-[#174572] via-[#102747] to-[#0b1d31] shadow-md sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-r from-[#e1b95c] via-[#f6d979] to-[#9d792c]" />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#e1b95c]/30 bg-white/5">
            <Star
              size={14}
              className="fill-[#e1b95c] text-[#e1b95c]"
            />
          </span>

          <span className="text-[12px] font-black text-[#f1d78a] sm:text-[15px]">
            Meet Our Featured Partner
          </span>
        </div>

        <span className="rounded-full border border-white/15 bg-white/5 px-2 py-1 text-[9px] text-slate-300 sm:text-[10px]">
          Promotional Placement
        </span>
      </div>

      <div className="grid grid-cols-2 items-center gap-3 p-3.5 sm:grid-cols-[130px_minmax(0,1fr)_170px] sm:gap-4 sm:p-5 lg:grid-cols-[145px_minmax(0,1fr)_200px]">
        <Link
          href={LINKS.exness}
          className="flex h-[78px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-3 !no-underline sm:h-[90px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${displayName} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-[65px] !w-[115px] !max-w-full !rounded-none object-contain sm:!w-[130px]"
            />
          ) : (
            <span className="font-black text-[#102747]">
              {displayName}
            </span>
          )}
        </Link>

        <div className="hidden min-w-0 sm:block">
          <div className="text-[18px] font-black text-white lg:text-[23px]">
            {displayName}
          </div>

          <div className="mt-1 text-[12px] leading-6 text-blue-100 lg:text-[14px]">
            Explore trading accounts, supported
            platforms, margin requirements and
            available trading conditions.
          </div>

          <div className="mt-2 hidden flex-wrap gap-2 lg:flex">
            {[
              "MT4",
              "MT5",
              "Multiple Account Types",
            ].map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#ffd84a] to-[#ffbd00] px-2 py-2.5 !text-[12px] font-black !text-[#102747] !no-underline transition hover:brightness-105 sm:!text-[13px]"
            >
              Open Account

              <ArrowRight size={14} />
            </a>
          )}

          <Link
            href={LINKS.exness}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-2 py-2.5 !text-[12px] font-bold !text-white !no-underline transition hover:bg-white/10 sm:!text-[13px]"
          >
            Broker Review

            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-3.5 py-2.5 text-center text-[9px] leading-5 text-slate-300 sm:px-5 sm:text-[10px]">
        Broker Alarab may receive compensation
        through referral links. Promotional
        placements are independent of editorial
        content. Trading conditions vary by
        account and legal entity. Leveraged
        trading involves the risk of capital loss.
      </div>
    </aside>
  );
}

/* =========================================================
   LEVERAGE COMPARISON
========================================================= */

function LeverageComparison() {
  return (
    <Panel
      title="How Leverage Affects Margin With an Unchanged Position"
      icon={<Layers3 size={22} />}
      footnote="Assumes a USD-denominated account, 0.10 lots of EUR/USD at 1.0800, a 40-pip stop distance and a standard 100,000-unit contract. Trading costs are excluded."
    >
      <DataTable
        headers={[
          "Leverage",
          "Position Value",
          "Margin",
          "Planned Risk",
        ]}
        rows={[
          [
            "1:50",
            "$10,800",
            "$216",
            "$40",
          ],
          [
            "1:100",
            "$10,800",
            "$108",
            "$40",
          ],
          [
            "1:200",
            "$10,800",
            "$54",
            "$40",
          ],
          [
            "1:400",
            "$10,800",
            "$27",
            "$40",
          ],
        ]}
      />

      <div className="mt-3 rounded-lg border border-blue-100 bg-[#edf4fc] p-4 text-[13px] leading-7 text-[#102747] sm:text-sm">
        Required margin changes with the
        leverage ratio. Planned price-based
        risk remains unchanged in this
        example because position size and
        stop-loss distance remain identical.
      </div>
    </Panel>
  );
}

/* =========================================================
   PORTFOLIO RISK
========================================================= */

function PortfolioRiskVisual() {
  return (
    <Panel
      title="Combined Risk Across USD-Related Positions"
      icon={<Layers3 size={22} />}
      footnote="Assumes a $10,000 account and a planned risk of $100 per position."
    >
      <div className="grid grid-cols-3 gap-2">
        {[
          "EURUSD",
          "GBPUSD",
          "AUDUSD",
        ].map((symbol) => (
          <div
            key={symbol}
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-5"
          >
            <div className="text-[12px] font-black text-[#102747] sm:text-base">
              {symbol}
            </div>

            <div className="mt-2 rounded-lg bg-emerald-50 py-1.5 text-[11px] font-bold text-emerald-700 sm:text-xs">
              Long
            </div>

            <div className="mt-2 text-lg font-black text-red-600 sm:text-2xl">
              1%
            </div>

            <div className="mt-1 text-xs font-bold text-slate-500">
              $100
            </div>
          </div>
        ))}
      </div>

      <div className="my-4 text-center text-2xl font-bold text-slate-400">
        ↓
      </div>

      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center sm:p-5">
        <div className="text-sm font-black text-red-800">
          Combined Planned Risk
        </div>

        <div className="mt-2 text-2xl font-black text-red-600 sm:text-3xl">
          $300 / 3%
        </div>

        <div className="mt-2 text-[12px] leading-6 text-red-800">
          All three positions may be affected
          by the same US dollar movement.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   DRAWDOWN VISUAL
========================================================= */

function DrawdownVisual() {
  return (
    <Panel
      title="Measuring Drawdown From an Account Peak"
      icon={<TrendingDown size={22} />}
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <svg
          viewBox="0 0 600 280"
          role="img"
          aria-label="An illustrative decline in trading equity from twelve thousand dollars to nine thousand dollars"
          className="block h-auto w-full"
          style={{ direction: "ltr" }}
          textAnchor="start"
        >
          <rect
            x="20"
            y="20"
            width="560"
            height="230"
            rx="8"
            fill="#f4f7fa"
          />

          {[55, 95, 135, 175, 215].map((y) => (
            <line
              key={y}
              x1="25"
              x2="575"
              y1={y}
              y2={y}
              stroke="#dce5ed"
              strokeDasharray="4 4"
            />
          ))}

          <path
            d="M 190 55 L 240 85 L 290 70 L 335 120 L 380 105 L 425 180 L 465 205 L 465 55 Z"
            fill="#fee2e2"
            opacity=".9"
          />

          <polyline
            points="35,175 75,155 110,165 150,100 190,55 240,85 290,70 335,120 380,105 425,180 465,205 505,170 565,145"
            stroke="#176ac8"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <line
            x1="190"
            y1="55"
            x2="465"
            y2="55"
            stroke="#dc4444"
            strokeDasharray="6 4"
          />

          <line
            x1="465"
            y1="55"
            x2="465"
            y2="205"
            stroke="#dc4444"
            strokeWidth="2"
            strokeDasharray="6 4"
          />

          <circle
            cx="190"
            cy="55"
            r="5"
            fill="#159b70"
          />

          <circle
            cx="465"
            cy="205"
            r="5"
            fill="#dc4444"
          />

          <text
            x="110"
            y="42"
            fontSize="15"
            fontWeight="700"
            fill="#15803d"
          >
            PEAK $12,000
          </text>

          <text
            x="380"
            y="228"
            fontSize="15"
            fontWeight="700"
            fill="#dc2626"
          >
            TROUGH $9,000
          </text>

          <text
            x="305"
            y="153"
            fontSize="20"
            fontWeight="800"
            fill="#dc2626"
          >
            -25%
          </text>
        </svg>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            {
              label: "Account Peak",
              value: "$12,000",
              color: "text-emerald-700",
            },
            {
              label: "Account Trough",
              value: "$9,000",
              color: "text-[#102747]",
            },
            {
              label: "Drawdown",
              value: "25%",
              color: "text-red-600",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg bg-[#f4f7fa] p-3 text-center"
            >
              <div className="text-[11px] font-medium text-slate-500 sm:text-sm">
                {item.label}
              </div>

              <div
                className={`mt-2 text-[14px] font-black sm:text-xl ${item.color}`}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   DRAWDOWN RECOVERY TABLE
========================================================= */

function RecoveryTable() {
  const losses = [
    5,
    10,
    20,
    25,
    30,
    40,
    50,
    60,
    80,
    90,
  ];

  return (
    <Panel
      title="How Much Return Is Needed to Recover Trading Losses?"
      icon={<TrendingDown size={22} />}
      footnote="Assumes an original account value of $10,000 without subsequent deposits or withdrawals."
    >
      <DataTable
        headers={[
          "Capital Loss",
          "Remaining Capital",
          "Required Recovery",
        ]}
        rows={losses.map((loss) => {
          const remaining =
            10000 * (1 - loss / 100);

          const recovery =
            (loss / (100 - loss)) * 100;

          return [
            <Numeric key="loss" tone="red">
              {loss}%
            </Numeric>,

            <Numeric key="balance">
              ${Math.round(remaining).toLocaleString("en-US")}
            </Numeric>,

            <Numeric key="recovery" tone="green">
              {Number(recovery.toFixed(2))}%
            </Numeric>,
          ];
        })}
      />
    </Panel>
  );
}

/* =========================================================
   LOSING STREAK CHART
========================================================= */

function LosingStreakChart() {
  const initialBalance = 10000;

  const series = [
    {
      risk: 1,
      color: "#159b70",
    },
    {
      risk: 2,
      color: "#176ac8",
    },
    {
      risk: 5,
      color: "#dc4444",
    },
  ];

  const balanceAfter = (
    risk: number,
    count: number
  ) =>
    initialBalance *
    Math.pow(1 - risk / 100, count);

  const getX = (count: number) =>
    82 + count * 47;

  const getY = (balance: number) =>
    35 + ((10000 - balance) / 4500) * 225;

  return (
    <Panel
      title="The Impact of 10 Consecutive Losing Trades"
      icon={<BarChart3 size={22} />}
      footnote="Mathematical simulation of a $10,000 account using a percentage of the remaining balance after each loss. Trading costs are excluded."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-5">
        <div className="mb-3 flex flex-wrap justify-center gap-3 sm:gap-5">
          {series.map((item) => (
            <div
              key={item.risk}
              className="flex items-center gap-1.5"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <span className="text-[11px] font-bold text-slate-600 sm:text-sm">
                {item.risk}% Risk
              </span>
            </div>
          ))}
        </div>

        <svg
          viewBox="0 0 600 300"
          role="img"
          aria-label="Account balance after ten consecutive losses at risk percentages of one, two and five percent"
          className="block h-auto w-full"
          style={{ direction: "ltr" }}
          textAnchor="start"
        >
          {[6000, 7000, 8000, 9000, 10000].map(
            (balance) => (
              <g key={balance}>
                <line
                  x1="82"
                  x2="552"
                  y1={getY(balance)}
                  y2={getY(balance)}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                />

                <text
                  x="8"
                  y={getY(balance) + 4}
                  fontSize="12"
                  fill="#64748b"
                  fontWeight="600"
                >
                  ${balance.toLocaleString("en-US")}
                </text>
              </g>
            )
          )}

          {Array.from(
            { length: 11 },
            (_, index) => index
          ).map((count) => (
            <text
              key={count}
              x={getX(count)}
              y="284"
              fontSize="12"
              fill="#64748b"
              textAnchor="middle"
            >
              {count}
            </text>
          ))}

          {series.map((item) => (
            <g key={item.risk}>
              <polyline
                points={Array.from(
                  { length: 11 },
                  (_, count) =>
                    `${getX(count)},${getY(
                      balanceAfter(
                        item.risk,
                        count
                      )
                    )}`
                ).join(" ")}
                fill="none"
                stroke={item.color}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {Array.from(
                { length: 11 },
                (_, count) => (
                  <circle
                    key={count}
                    cx={getX(count)}
                    cy={getY(
                      balanceAfter(
                        item.risk,
                        count
                      )
                    )}
                    r="3"
                                        fill={item.color}
                  />
                )
              )}
            </g>
          ))}
        </svg>

        <div className="mt-2 text-center text-[11px] font-medium text-slate-500 sm:text-xs">
          Number of Consecutive Losing Trades
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
        {series.map((item) => {
          const balance = balanceAfter(
            item.risk,
            10
          );

          const drawdown =
            (1 - balance / initialBalance) *
            100;

          return (
            <div
              key={item.risk}
              className="rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-4"
            >
              <div className="text-[11px] font-bold text-slate-500 sm:text-sm">
                {item.risk}% Risk
              </div>

              <div
                style={{
                  color: item.color,
                }}
                className="mt-2 text-[14px] font-black sm:text-xl"
              >
                ${Math.round(balance).toLocaleString("en-US")}
              </div>

              <div className="mt-2 text-[11px] font-bold text-red-600 sm:text-sm">
                -{drawdown.toFixed(2)}%
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RISK MANAGEMENT PLAN
========================================================= */

function TradingPlanChecklist() {
  const items = [
    {
      title: "Trading Capital",
      description:
        "Define the funds allocated to trading separately from essential living expenses and financial obligations.",
    },
    {
      title: "Risk Per Trade",
      description:
        "Establish the monetary amount or percentage used for position-size calculations.",
    },
    {
      title: "Combined Open Risk",
      description:
        "Define how total planned exposure across simultaneous positions will be measured.",
    },
    {
      title: "Daily and Weekly Loss Limits",
      description:
        "Specify the circumstances that trigger a pause in opening new positions and a review of performance.",
    },
    {
      title: "Entry and Exit Rules",
      description:
        "Define analytical conditions, invalidation criteria and the methodology for closing positions.",
    },
    {
      title: "Economic News Risk",
      description:
        "Establish rules for periods of unusual volatility, major announcements and potential market gaps.",
    },
    {
      title: "Trading Journal",
      description:
        "Record position size, planned risk, realized results, execution costs and trading decisions.",
    },
    {
      title: "Performance Review",
      description:
        "Evaluate drawdown, average winners and losers, trading expectancy and adherence to defined rules.",
    },
  ];

  return (
    <Panel
      title="Forex Risk Management Plan Checklist"
      icon={<ShieldCheck size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <CheckCircle2
              size={21}
              className="mt-0.5 shrink-0 text-emerald-600"
            />

            <div>
              <div className="text-[14px] font-black text-[#102747]">
                {item.title}
              </div>

              <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-sm">
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RISK MANAGEMENT TOOLS
========================================================= */

function RiskManagementTools() {
  const items = [
    {
      title: "Risk Calculator",
      href: LINKS.riskCalculator,
      icon: ShieldCheck,
    },
    {
      title: "Lot Size Calculator",
      href: LINKS.lotCalculator,
      icon: Calculator,
    },
    {
      title: "Pip Value Calculator",
      href: LINKS.pipCalculator,
      icon: Coins,
    },
    {
      title: "Margin Calculator",
      href: LINKS.marginCalculator,
      icon: Layers3,
    },
    {
      title: "Leverage Calculator",
      href: LINKS.leverageCalculator,
      icon: TrendingUp,
    },
    {
      title: "Drawdown Calculator",
      href: LINKS.drawdownCalculator,
      icon: TrendingDown,
    },
    {
      title: "Profit Calculator",
      href: LINKS.profitCalculator,
      icon: BarChart3,
    },
    {
      title: "Compound Calculator",
      href: LINKS.compoundCalculator,
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="Forex Risk Management Calculators"
      icon={<Calculator size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">
                <Icon
                  size={19}
                  className="text-[#176ac8]"
                />
              </span>

              <span className="min-w-0 flex-1 text-[13px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8] sm:text-[14px]">
                {item.title}
              </span>

              <ArrowRight
                size={15}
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
   COMMON MONEY MANAGEMENT MISTAKES
========================================================= */

function CommonMistakes() {
  const items = [
    {
      title: "Choosing Arbitrary Lot Sizes",
      description:
        "Selecting trade volume without accounting for account value, stop-loss distance and pip value creates inconsistent monetary risk.",
    },
    {
      title: "Increasing Position Size After Losses",
      description:
        "Attempts to recover previous losses by increasing exposure can accelerate financial losses.",
    },
    {
      title: "Using Maximum Available Leverage",
      description:
        "The maximum position permitted by a broker may substantially exceed the account's ability to withstand adverse price movements.",
    },
    {
      title: "Moving Stop Losses Further Away",
      description:
        "Increasing the stop-loss distance without reducing position size can increase planned risk beyond its original amount.",
    },
    {
      title: "Ignoring Currency Correlation",
      description:
        "Several trades involving the same currency may concentrate risk rather than provide meaningful diversification.",
    },
    {
      title: "Confusing Margin With Maximum Loss",
      description:
        "Reserved margin is not equivalent to maximum potential loss or the amount of market exposure.",
    },
    {
      title: "Revenge Trading",
      description:
        "Opening new positions to recover losses without following established analytical and risk-management rules.",
    },
    {
      title: "Ignoring Trading Costs",
      description:
        "Spreads, commissions, financing charges and slippage can materially affect realized trading performance.",
    },
    {
      title: "Focusing Exclusively on Win Rate",
      description:
        "A high percentage of profitable trades does not guarantee positive expectancy when average losses exceed average profits.",
    },
    {
      title: "Trading With Essential Living Funds",
      description:
        "Exposing funds needed for essential expenses or debt repayments to leveraged trading can increase the financial consequences of losses.",
    },
  ];

  return (
    <div className="my-5 space-y-2.5">
      {items.map((item, index) => (
        <div
          key={item.title}
          className="flex items-start gap-3 rounded-xl border border-red-100 bg-white p-3.5 sm:p-4"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[13px] font-black text-red-600">
            {index + 1}
          </span>

          <div>
            <div className="text-[14px] font-black leading-6 text-[#102747] sm:text-[15px]">
              {item.title}
            </div>

            <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-sm">
              {item.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   RELATED EDUCATIONAL ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title: "Risks of High Trading Leverage",
      description:
        "Understand how leverage affects exposure and potential losses.",
      href: LINKS.leverage,
    },
    {
      title: "Average True Range (ATR)",
      description:
        "Learn how market volatility and average price ranges are measured.",
      href: LINKS.atr,
    },
    {
      title: "Forex Slippage Explained",
      description:
        "Understand why actual execution prices can differ from requested prices.",
      href: LINKS.slippage,
    },
    {
      title: "Price Gaps in Trading",
      description:
        "Explore market gaps and their potential effects on trade execution.",
      href: LINKS.gaps,
    },
    {
      title: "Fixed vs Variable Spreads",
      description:
        "Understand the impact of bid-ask spreads on trading costs.",
      href: LINKS.spread,
    },
    {
      title: "Forex Swap and Overnight Fees",
      description:
        "Learn about the costs associated with holding positions overnight.",
      href: LINKS.swap,
    },
  ];

  return (
    <Panel
      title="Related Forex Trading Education Guides"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
        {articles.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">
              <BookOpen
                size={19}
                className="text-[#176ac8]"
              />
            </span>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-xs">
                {item.description}
              </div>
            </div>

            <ArrowRight
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE
========================================================= */

export default async function ForexRiskManagementEnglishPage() {
  const broker = await getFeaturedBroker();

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
        <>
          <ArticleStructuredData
            config={ARTICLE_SEO}
          />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                FAQ_SCHEMA
              ).replace(/</g, "\\u003c"),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            <Strong>
              Forex risk management
            </Strong>{" "}
            is the process of identifying,
            measuring and controlling potential
            losses when trading currencies.
            Money management applies these
            principles to capital allocation,
            position sizing and the overall
            financial exposure of a trading
            account.
          </Paragraph>

          <Paragraph>
            Trading outcomes depend on more
            than market direction or entry
            accuracy. Position size, leverage,
            stop-loss distance, execution costs
            and the ability to withstand
            consecutive losses can significantly
            influence account performance.
          </Paragraph>

          <Paragraph>
            Two traders using the same trading
            strategy and entering the market
            at identical prices may experience
            very different financial results
            because they manage their capital
            and exposure differently.
          </Paragraph>

          <Paragraph>
            This guide explains forex risk
            management strategies, position
            sizing formulas, risk-per-trade
            calculations, reward-to-risk ratios,
            trading expectancy, account drawdown
            and how these concepts can be
            incorporated into a structured
            money management plan.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-risk-management"
        eyebrow="Forex Trading Fundamentals"
        title="What Is Risk Management in Forex Trading?"
      >
        <Paragraph>
          Risk management in forex trading
          involves establishing how much
          financial exposure an account has,
          where potential losses may arise,
          and how those losses and exposures
          are measured and controlled.
        </Paragraph>

        <Paragraph>
          Its purpose is not to guarantee
          that every trading decision will
          be correct. Financial markets are
          uncertain, and even strategies
          with favorable historical results
          can experience extended periods
          of negative performance.
        </Paragraph>

        <Paragraph>
          A structured risk management
          framework provides a consistent
          method for comparing potential
          losses with the capital available
          in a trading account.
        </Paragraph>

        <SubHeading>
          Why Is Risk Management Important in Forex?
        </SubHeading>

        <Paragraph>
          Many retail forex products are
          traded using margin and leverage.
          This allows a market participant
          to control a financial position
          whose notional value exceeds the
          funds reserved as margin.
        </Paragraph>

        <Paragraph>
          Consequently, a relatively small
          movement in an exchange rate can
          produce a substantial financial
          gain or loss relative to account
          equity when the position is large.
        </Paragraph>

        <Paragraph>
          Risk management examines this
          relationship between price movement,
          trade volume and capital rather
          than focusing exclusively on the
          likelihood that a market forecast
          will be correct.
        </Paragraph>

        <Note
          title="Risk Management Does Not Eliminate Losses"
          tone="blue"
        >
          No risk management technique
          guarantees profitability or
          preservation of capital. Its
          purpose is to structure and
          monitor potential losses and
          exposure under uncertain market
          conditions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="risk-vs-money-management"
        eyebrow="Forex Capital Management"
        title="Risk Management vs Money Management in Forex"
      >
        <Paragraph>
          Risk management and money
          management are closely related
          concepts. They are frequently
          used interchangeably in trading
          education, although they can
          describe different aspects of
          the same financial decision process.
        </Paragraph>

        <div className="my-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-blue-200 bg-[#edf4fc] p-4 sm:p-5">
            <div className="flex items-center gap-2.5">
              <ShieldCheck
                size={25}
                className="text-[#176ac8]"
              />

              <div className="font-black text-[#102747]">
                Risk Management
              </div>
            </div>

            <div className="mt-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
              Identifying and assessing
              potential losses arising from
              price movements, leverage,
              volatility, execution and
              concentrated exposure.
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
            <div className="flex items-center gap-2.5">
              <Coins
                size={25}
                className="text-amber-700"
              />

              <div className="font-black text-[#102747]">
                Money Management
              </div>
            </div>

            <div className="mt-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
              Allocating trading capital,
              defining risk budgets,
              determining position sizes
              and monitoring account-level
              financial performance.
            </div>
          </div>
        </div>

        <Paragraph>
          For example, identifying a price
          level at which a trading scenario
          becomes invalid is primarily
          an assessment of market risk.
          Calculating position size using
          that level and a defined risk
          budget is an application of
          money management.
        </Paragraph>

        <Paragraph>
          Both are needed to connect
          trading analysis with the
          financial consequences of
          opening and maintaining a
          market position.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="types-of-risk"
        eyebrow="Market and Execution Risks"
        title="The Main Types of Risk in Forex Trading"
      >
        <Paragraph>
          Forex trading risk extends beyond
          the possibility of predicting
          the wrong market direction.
          Liquidity, execution, broker
          arrangements, leverage and trader
          behavior can also affect realized
          financial outcomes.
        </Paragraph>

        <RiskTypes />

        <SubHeading>
          Economic News and Market Volatility Risk
        </SubHeading>

        <Paragraph>
          Interest rate decisions, inflation
          announcements, employment reports
          and central bank statements may
          change currency valuations rapidly.
        </Paragraph>

        <Paragraph>
          Market liquidity and bid-ask
          spreads can also change during
          periods of uncertainty, increasing
          the difference between expected
          and actual trading costs.
        </Paragraph>

        <Paragraph>
          The Broker Alarab{" "}
          <ArticleLink href={LINKS.calendar}>
            economic calendar
          </ArticleLink>{" "}
          provides scheduled event information,
          while tools such as the{" "}
          <ArticleLink href={LINKS.atr}>
            Average True Range indicator
          </ArticleLink>{" "}
          help describe the magnitude
          of historical price movements.
        </Paragraph>

        <SubHeading>
          Spread, Slippage and Execution Risk
        </SubHeading>

        <Paragraph>
          Actual trading losses may include
          more than the financial effect of
          adverse price movement. Commissions,
          bid-ask spreads, overnight financing
          and slippage all influence the
          realized outcome.
        </Paragraph>

        <Paragraph>
          Learn more about{" "}
          <ArticleLink href={LINKS.spread}>
            fixed and variable spreads
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.slippage}>
            forex slippage
          </ArticleLink>{" "}
          to understand how market execution
          can affect risk calculations.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="risk-per-trade"
        eyebrow="Risk Allocation"
        title="How to Calculate Risk Per Trade in Forex"
      >
        <Paragraph>
          Risk per trade is the monetary
          amount allocated to the planned
          loss of an individual position.
          It is often expressed as a
          percentage of trading account
          balance or equity.
        </Paragraph>

        <Paragraph>
          For example, a hypothetical
          $5,000 account with a 1% risk
          allocation has a planned monetary
          risk of $50 for the relevant trade.
        </Paragraph>

        <FormulaBox
          title="Forex Risk Per Trade Formula"
          formula="Risk Amount = Account Value × Risk Percentage"
          result="$5,000 × 1% = $50"
        />

        <Paragraph>
          The $50 risk amount does not
          represent the notional value
          of the position or necessarily
          the margin reserved to open it.
          These are separate financial
          measurements.
        </Paragraph>

        <RiskPercentageTable />

        <SubHeading>
          What Is the 1% Rule in Forex Trading?
        </SubHeading>

        <Paragraph>
          The 1% rule describes a percentage-based
          risk allocation equal to 1% of
          account value for an individual
          trade.
        </Paragraph>

        <Paragraph>
          The 2% rule uses the same
          calculation method with twice
          the percentage. Neither rule
          establishes that a particular
          level of risk is suitable for
          every trader.
        </Paragraph>

        <Paragraph>
          Account size, personal financial
          circumstances, volatility, existing
          positions and strategy characteristics
          all affect the consequences of a
          selected risk percentage.
        </Paragraph>

        <SubHeading>
          Should Forex Risk Be Calculated Using Balance or Equity?
        </SubHeading>

        <Paragraph>
          Account balance reflects deposits,
          withdrawals and realized trading
          results. Equity also incorporates
          the unrealized profits and losses
          of open positions.
        </Paragraph>

        <Paragraph>
          If a trading account has a balance
          of $5,000 and unrealized losses
          of $500, its current equity is
          approximately $4,500, assuming
          no other account adjustments.
        </Paragraph>

        <DataTable
          headers={[
            "Calculation Basis",
            "Account Value",
            "1% Planned Risk",
          ]}
          rows={[
            [
              "Balance",
              "$5,000",
              "$50",
            ],
            [
              "Equity",
              "$4,500",
              "$45",
            ],
          ]}
        />

        <Paragraph>
          The difference becomes particularly
          relevant when multiple positions
          remain open. An allocation based
          on balance can represent a larger
          percentage of current equity than
          originally intended.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.riskCalculator}>
            forex risk calculator
          </ArticleLink>{" "}
          provides estimated risk and
          position-size calculations using
          the selected account and trade
          assumptions.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="position-sizing"
        eyebrow="Position Size and Trade Volume"
        title="How to Calculate Forex Position Size and Lot Size"
      >
        <Paragraph>
          <Strong>
            Position sizing
          </Strong>{" "}
          determines the number of currency
          units or lots associated with
          a specific planned monetary
          risk.
        </Paragraph>

        <Paragraph>
          A position-size calculation
          typically depends on account
          value, risk allocation, stop-loss
          distance, pip value and the
          contract specifications of the
          traded instrument.
        </Paragraph>

        <FormulaBox
          title="Forex Lot Size Formula"
          formula={
            <>
              Lot Size = Risk Amount ÷
              (Stop Loss in Pips × Pip Value per Lot)
            </>
          }
        />

        <SubHeading>
          Example 1: EUR/USD Position Sizing
        </SubHeading>

        <PositionSizeExample
          title="Euro / US Dollar"
          symbol="EURUSD"
          rows={[
            ["Account Value", "$5,000"],
            ["Risk Allocation", "1%"],
            ["Planned Monetary Risk", "$50"],
            ["Stop-Loss Distance", "50 Pips"],
            ["Pip Value Per Standard Lot", "$10"],
          ]}
          result="0.10 Lots"
          explanation="Dividing $50 by 50 pips multiplied by $10 produces a theoretical position size of 0.10 lots. A 50-pip price movement against that position would correspond to approximately $50 before trading costs."
        />

        <SubHeading>
          Example 2: USD/JPY Position Sizing
        </SubHeading>

        <Paragraph>
          When the account currency differs
          from the quote currency, pip
          value may need to be converted
          using the relevant exchange rate.
        </Paragraph>

        <PositionSizeExample
          title="US Dollar / Japanese Yen"
          symbol="USDJPY"
          rows={[
            ["Account Value", "$5,000"],
            ["Risk Allocation", "1%"],
            ["Planned Monetary Risk", "$50"],
            ["Assumed Exchange Rate", "150.00"],
            ["Stop-Loss Distance", "30 Pips"],
            ["Pip Value Per Standard Lot", "$6.67 approx."],
          ]}
          result="Approx. 0.25 Lots"
          explanation="With a 100,000-unit standard contract, one pip equals 1,000 Japanese yen, or approximately $6.67 at an exchange rate of 150. The actual pip value in dollars changes with the conversion rate."
        />

        <SubHeading>
          Example 3: Gold Position Sizing
        </SubHeading>

        <Paragraph>
          Gold CFDs commonly use a different
          contract specification from
          standard forex pairs, so position
          sizing must account for the
          number of ounces represented
          by one lot.
        </Paragraph>

        <PositionSizeExample
          title="Gold / US Dollar"
          symbol="XAUUSD"
          rows={[
            ["Account Value", "$5,000"],
            ["Risk Allocation", "1%"],
            ["Planned Monetary Risk", "$50"],
            ["Assumed Contract Size", "100 oz per lot"],
            ["Stop-Loss Distance", "$5 per oz"],
            ["Price-Based Risk Per Lot", "$500"],
          ]}
          result="0.10 Lots"
          explanation="With an assumed contract size of 100 ounces per lot, a $5-per-ounce adverse movement represents $500 per standard lot. A 0.10-lot position therefore represents $50 of planned price-based risk."
        />

        <Paragraph>
          Gold and index CFD specifications
          can vary between brokers.
          The{" "}
          <ArticleLink href={LINKS.goldTrading}>
            gold trading guide
          </ArticleLink>{" "}
          provides additional context on
          gold market exposure and contract
          characteristics.
        </Paragraph>

        <LotSizeComparison />

        <SubHeading>
          Why Fixed Lot Sizes Can Create Inconsistent Risk
        </SubHeading>

        <Paragraph>
          Using the same trade volume
          across different stop-loss
          distances does not maintain
          constant monetary risk.
          A wider stop with an unchanged
          lot size increases the potential
          price-based loss.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.lotCalculator}>
            forex lot size calculator
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.pipCalculator}>
            pip value calculator
          </ArticleLink>{" "}
          help estimate these relationships
          for different financial instruments.
        </Paragraph>

        <Note
          title="Minimum Trade Volume and Lot-Step Restrictions"
          tone="amber"
        >
          A theoretical position size
          may be smaller than a broker's
          minimum permitted trade volume.
          Rounding a position upward can
          increase risk beyond the original
          budget. Minimum volume restrictions
          do not establish that a trade
          is financially suitable.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="stop-loss"
        eyebrow="Managing Potential Trading Losses"
        title="How Stop Losses Work in Forex Risk Management"
      >
        <Paragraph>
          A stop-loss order is associated
          with a defined price level
          and is intended to close a
          position when the relevant
          activation and execution
          conditions are satisfied.
        </Paragraph>

        <Paragraph>
          A planned exit level allows the
          distance between entry and
          invalidation to be incorporated
          into position-size and monetary
          risk calculations.
        </Paragraph>

        <SubHeading>
          Common Forex Stop-Loss Methods
        </SubHeading>

        <Panel
          title="Comparing Stop-Loss Approaches"
          icon={<Target size={22} />}
        >
          <DataTable
            headers={[
              "Stop-Loss Method",
              "Calculation Basis",
              "Considerations",
            ]}
            rows={[
              [
                "Fixed Stop",
                "Specified pip distance",
                "May not reflect market volatility",
              ],
              [
                "Technical Stop",
                "Price structure",
                "Depends on the analytical setup",
              ],
              [
                "Volatility Stop",
                "ATR or volatility measures",
                "Distance changes with conditions",
              ],
              [
                "Trailing Stop",
                "Favorable price movement",
                "May be activated by retracements",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Technical stop-loss methods may
          use market structure or{" "}
          <ArticleLink href={LINKS.supportResistance}>
            support and resistance
          </ArticleLink>
          . Volatility-based methods
          may use a multiple of average
          price range to define a distance.
        </Paragraph>

        <Paragraph>
          For a constant risk amount,
          stop-loss distance and position
          size have an inverse relationship.
          A larger price distance corresponds
          to a smaller theoretical position,
          assuming the same pip value.
        </Paragraph>

        <SubHeading>
          Can Forex Losses Exceed a Stop-Loss Level?
        </SubHeading>

        <Paragraph>
          An ordinary stop-loss order
          does not guarantee execution
          at the specified trigger price.
          During periods of low liquidity
          or rapid market movement, actual
          execution may occur at a different
          price.
        </Paragraph>

        <Paragraph>
          Weekend opening gaps and other{" "}
          <ArticleLink href={LINKS.gaps}>
            price gaps in trading
          </ArticleLink>{" "}
          can cause positions to exceed
          their original planned monetary
          loss.
        </Paragraph>

        <Note
          title="Planned Risk vs Realized Risk"
          tone="blue"
        >
          Position-sizing calculations
          estimate price-based risk under
          specified conditions. Actual
          losses may differ because of
          slippage, gaps, commissions,
          financing costs and execution
          characteristics.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="risk-reward-ratio"
        eyebrow="Measuring Potential Reward"
        title="Understanding the Forex Risk-to-Reward Ratio"
      >
        <Paragraph>
          The risk-reward relationship
          compares the potential financial
          return of a trade with its planned
          loss.
        </Paragraph>

        <Paragraph>
          A hypothetical trade with a
          50-pip target and a 25-pip
          stop distance has a reward-to-risk
          ratio of 2:1 before transaction
          costs.
        </Paragraph>

        <FormulaBox
          title="Reward-to-Risk Ratio Formula"
          formula="Reward-to-Risk = Potential Reward ÷ Planned Risk"
          result="50 ÷ 25 = 2 : 1"
        />

        <RiskRewardVisual />

        <SubHeading>
          Common Forex Risk-Reward Ratios
        </SubHeading>

        <DataTable
          headers={[
            "Planned Risk",
            "Potential Reward",
            "Reward-to-Risk",
          ]}
          rows={[
            ["$50", "$25", "0.5 : 1"],
            ["$50", "$50", "1 : 1"],
            ["$50", "$75", "1.5 : 1"],
            ["$50", "$100", "2 : 1"],
            ["$50", "$150", "3 : 1"],
          ]}
        />

        <Paragraph>
          A larger potential reward does
          not automatically make a trading
          setup more favorable. A more
          distant target may have a lower
          probability of being reached.
        </Paragraph>

        <Paragraph>
          A meaningful evaluation therefore
          considers actual average wins,
          average losses, the frequency
          of each outcome and transaction
          costs.
        </Paragraph>

        <Note
          title="Risk-to-Reward vs Reward-to-Risk"
          tone="blue"
        >
          This article expresses ratios
          as reward relative to risk.
          A potential reward of twice
          the risk is written as 2:1.
          The equivalent risk-to-reward
          representation is 1:2.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FEATURED PARTNER
      ===================================================== */}

      <FeaturedPartnerCard broker={broker} />

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="win-rate-expectancy"
        eyebrow="Trading Performance Statistics"
        title="Forex Win Rate and Trading Expectancy"
      >
        <Paragraph>
          A common mistake in evaluating
          forex strategies is to focus
          exclusively on the percentage
          of winning trades.
        </Paragraph>

        <Paragraph>
          A strategy can have a winning
          percentage below 50% and still
          demonstrate positive theoretical
          expectancy if average winning
          trades are sufficiently larger
          than average losing trades.
        </Paragraph>

        <Paragraph>
          Conversely, a strategy with a
          high win rate may produce
          negative results if occasional
          losses exceed the cumulative
          gains from winning trades.
        </Paragraph>

        <SubHeading>
          What Is Trading Expectancy?
        </SubHeading>

        <Paragraph>
          Trading expectancy estimates
          the average mathematical outcome
          per trade based on the probability
          of wins and losses and their
          respective average financial
          values.
        </Paragraph>

        <FormulaBox
          title="Trading Expectancy Formula"
          formula={
            <>
              Expectancy = (Win Rate × Average Win)
              − (Loss Rate × Average Loss)
            </>
          }
          result="(0.40 × 2R) − (0.60 × 1R) = +0.20R"
        />

        <Paragraph>
          The symbol R represents an
          initial unit of planned risk.
          If that unit equals $50,
          a result of 2R equals $100
          before trading costs.
        </Paragraph>

        <ExampleTradeResults />

        <ExpectancyTable />

        <SubHeading>
          How to Calculate the Break-Even Win Rate
        </SubHeading>

        <Paragraph>
          Under simplified assumptions
          of stable average wins and
          losses and no trading costs,
          the break-even win rate can
          be calculated from the
          reward-to-risk ratio.
        </Paragraph>

        <FormulaBox
          title="Break-Even Win Rate"
          formula="Break-Even Win Rate = 1 ÷ (1 + Reward-to-Risk)"
          result="1 ÷ (1 + 2) = 33.33%"
        />

        <DataTable
          headers={[
            "Reward-to-Risk Ratio",
            "Break-Even Win Rate",
          ]}
          rows={[
            ["0.5 : 1", "66.67%"],
            ["1 : 1", "50.00%"],
            ["1.5 : 1", "40.00%"],
            ["2 : 1", "33.33%"],
            ["3 : 1", "25.00%"],
            ["4 : 1", "20.00%"],
          ]}
        />

        <Paragraph>
          Real-world trading costs reduce
          net profitability and therefore
          affect break-even requirements.
          Historical expectancy is also
          an estimate rather than a
          guarantee that future trades
          will follow the same statistical
          distribution.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="leverage-margin"
        eyebrow="Leverage and Capital Exposure"
        title="How to Manage Leverage and Margin Risk in Forex"
      >
        <Paragraph>
          Financial leverage allows forex
          traders to control positions
          with a notional value larger
          than the margin required
          to open them.
        </Paragraph>

        <Paragraph>
          The leverage ratio determines
          the required margin under
          simplified fixed-rate conditions.
          It does not independently
          determine the pip value of
          an unchanged trading position.
        </Paragraph>

        <FormulaBox
          title="Required Margin Formula"
          formula="Required Margin = Position Notional Value ÷ Leverage"
          result="$10,800 ÷ 100 = $108"
        />

        <LeverageComparison />

        <SubHeading>
          Available Leverage vs Effective Leverage
        </SubHeading>

        <Paragraph>
          Available leverage refers to
          the leverage permitted under
          the applicable broker, account
          and instrument conditions.
        </Paragraph>

        <Paragraph>
          Effective leverage compares
          actual financial exposure with
          the equity available in the
          trading account.
        </Paragraph>

        <FormulaBox
          title="Effective Leverage Formula"
          formula="Effective Leverage = Total Notional Exposure ÷ Equity"
          result="$50,000 ÷ $5,000 = 10x"
        />

        <Paragraph>
          In this example, $50,000 of
          gross notional exposure relative
          to $5,000 of equity produces
          an exposure-to-equity ratio
          of ten.
        </Paragraph>

        <Paragraph>
          The ratio alone does not fully
          describe potential losses,
          especially when an account
          contains positions with different
          market sensitivities and
          directional relationships.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.marginCalculator}>
            forex margin calculator
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.leverageCalculator}>
            leverage calculator
          </ArticleLink>{" "}
          help examine these relationships.
        </Paragraph>

        <Paragraph>
          For a detailed explanation of
          amplified exposure, see our
          guide to{" "}
          <ArticleLink href={LINKS.leverage}>
            high leverage trading risks
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          Margin Call and Stop-Out Risk
        </SubHeading>

        <Paragraph>
          As unrealized losses reduce
          account equity, margin level
          may decline toward the
          thresholds specified by the
          broker for margin warnings
          or compulsory position closure.
        </Paragraph>

        <Paragraph>
          Margin call and stop-out
          thresholds depend on account
          conditions, the broker's
          procedures and the legal
          entity providing the service.
        </Paragraph>

        <Paragraph>
          Compulsory liquidation does
          not necessarily occur at a
          predictable price, particularly
          when market liquidity is limited.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="portfolio-risk"
        eyebrow="Account-Level Risk Management"
        title="Forex Portfolio Risk and Currency Correlation"
      >
        <Paragraph>
          Managing risk at the individual
          trade level is only one part
          of forex money management.
          An account may contain several
          positions simultaneously, each
          contributing to its total
          financial exposure.
        </Paragraph>

        <Paragraph>
          For example, five positions
          with individually planned risk
          of 1% each may represent
          a combined planned loss of 5%
          if the calculations use the
          same account reference value.
        </Paragraph>

        <SubHeading>
          What Is Currency Correlation Risk?
        </SubHeading>

        <Paragraph>
          Currency correlation describes
          the degree and direction of
          the statistical relationship
          between price movements over
          a selected historical period.
        </Paragraph>

        <PortfolioRiskVisual />

        <Paragraph>
          Long positions in EUR/USD,
          GBP/USD and AUD/USD each
          involve exposure against the
          US dollar. A broad strengthening
          of the dollar may therefore
          affect all three positions
          adversely at the same time.
        </Paragraph>

        <Paragraph>
          Currency correlations are not
          permanent. Their magnitude
          and direction can change with
          economic developments and
          the timeframe being examined.
        </Paragraph>

        <SubHeading>
          Position Diversification vs Risk Diversification
        </SubHeading>

        <Paragraph>
          Increasing the number of
          instruments in a portfolio
          does not automatically reduce
          risk. Multiple positions may
          depend on the same economic
          conditions, currency movements
          or underlying risk factors.
        </Paragraph>

        <Paragraph>
          Forex pairs, commodities and
          stock indices also have different
          contract specifications and
          volatility characteristics.
          The{" "}
          <ArticleLink href={LINKS.us30}>
            US30 trading guide
          </ArticleLink>{" "}
          explains some of the exposure
          considerations associated with
          index products.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="drawdown"
        eyebrow="Capital Preservation and Recovery"
        title="What Is Drawdown in Forex Trading?"
      >
        <Paragraph>
          Trading drawdown measures the
          decline in account balance
          or equity from a previous peak
          to a subsequent lower value.
          It is frequently used to examine
          historical risk and the depth
          of negative performance periods.
        </Paragraph>

        <Paragraph>
          Unlike the loss from an
          individual trade, drawdown
          considers the decline in the
          account's financial value
          relative to an earlier peak.
        </Paragraph>

        <FormulaBox
          title="Forex Drawdown Calculation Formula"
          formula="Drawdown % = (Peak − Trough) ÷ Peak × 100"
          result="($12,000 − $9,000) ÷ $12,000 × 100 = 25%"
        />

        <DrawdownVisual />

        <SubHeading>
          Drawdown vs Maximum Drawdown
        </SubHeading>

        <Paragraph>
          A drawdown describes a particular
          decline from a peak. Maximum
          drawdown measures the largest
          observed decline from a peak
          to a subsequent trough within
          the selected analysis period.
        </Paragraph>

        <Paragraph>
          Balance drawdown is calculated
          from realized account results,
          whereas equity drawdown also
          reflects unrealized gains
          and losses.
        </Paragraph>

        <Paragraph>
          Deposits, withdrawals and the
          frequency of observations can
          also influence how drawdown
          statistics are interpreted.
        </Paragraph>

        <SubHeading>
          How Much Profit Is Needed to Recover a Trading Loss?
        </SubHeading>

        <Paragraph>
          Loss percentages and recovery
          percentages are not symmetrical.
          After a decline, subsequent
          profits are calculated from the
          smaller remaining capital rather
          than the original account value.
        </Paragraph>

        <RecoveryTable />

        <FormulaBox
          title="Required Return to Recover a Loss"
          formula="Recovery % = Loss % ÷ (100 − Loss %) × 100"
          result="50 ÷ 50 × 100 = 100%"
        />

        <Paragraph>
          This mathematical relationship
          explains why large account
          drawdowns require disproportionately
          large returns to recover.
        </Paragraph>

        <Paragraph>
          The Broker Alarab{" "}
          <ArticleLink href={LINKS.drawdownCalculator}>
            drawdown calculator
          </ArticleLink>{" "}
          allows traders to examine
          different hypothetical loss
          and recovery scenarios.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="losing-streaks"
        eyebrow="Consecutive Losses and Compounding"
        title="How Losing Streaks Affect Forex Trading Accounts"
      >
        <Paragraph>
          Consecutive losing trades can
          occur even when a strategy
          has previously demonstrated
          positive results. Market
          conditions change, and profitable
          and unprofitable outcomes
          are not necessarily distributed
          evenly over time.
        </Paragraph>

        <Paragraph>
          The financial impact of a
          losing streak depends heavily
          on how much risk is allocated
          to each position and whether
          that allocation changes as
          account value declines.
        </Paragraph>

        <LosingStreakChart />

        <SubHeading>
          Fixed Monetary Risk vs Percentage-Based Risk
        </SubHeading>

        <Paragraph>
          Fixed monetary risk uses a
          constant cash amount when
          calculating the next position.
          Percentage-based risk recalculates
          the planned monetary amount
          using the selected account value.
        </Paragraph>

        <Paragraph>
          After a series of losses, a
          fixed monetary allocation
          may represent an increasing
          portion of the remaining capital.
          A fixed percentage of a declining
          balance generally produces
          smaller planned monetary risk
          amounts.
        </Paragraph>

        <DataTable
          headers={[
            "Risk Method",
            "Balance After 10 Losses",
            "Drawdown",
          ]}
          rows={[
            [
              "Fixed $100",
              "$9,000.00",
              "10.00%",
            ],
            [
              "1% of remaining balance",
              "$9,043.82",
              "9.56%",
            ],
            [
              "2% of remaining balance",
              "$8,170.73",
              "18.29%",
            ],
            [
              "5% of remaining balance",
              "$5,987.37",
              "40.13%",
            ],
          ]}
        />

        <Paragraph>
          These figures assume a starting
          balance of $10,000 and ten
          consecutive losses equal to
          the full planned risk amount,
          without additional costs or
          cash flows.
        </Paragraph>

        <SubHeading>
          Can a High-Win-Rate Strategy Have a Long Losing Streak?
        </SubHeading>

        <Paragraph>
          Yes. A win rate describes
          the proportion of profitable
          outcomes, not the sequence
          in which those outcomes occur.
        </Paragraph>

        <Paragraph>
          The probability of a losing
          streak depends on the number
          of trades, outcome probabilities,
          statistical dependence and
          changing market conditions.
        </Paragraph>

        <Paragraph>
          Historical losing streaks therefore
          cannot establish a maximum
          number of consecutive losses
          that will occur in the future.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="money-management-plan"
        eyebrow="Structured Trading Rules"
        title="How to Build a Forex Risk and Money Management Plan"
      >
        <Paragraph>
          A written forex risk management
          plan converts financial concepts
          into a consistent process for
          assessing and monitoring exposure.
        </Paragraph>

        <Paragraph>
          It can include definitions of
          individual trade risk, open
          exposure, daily and weekly
          loss limits, position-size
          methodology and the circumstances
          that trigger a review of trading
          activity.
        </Paragraph>

        <TradingPlanChecklist />

        <SubHeading>
          Example of a Forex Money Management Plan
        </SubHeading>

        <Panel
          title="Illustrative Account Risk Management Plan"
          icon={<ShieldCheck size={22} />}
          footnote="This hypothetical framework demonstrates how risk rules can be documented. It does not establish suitable or universally safe risk limits."
        >
          <DataTable
            headers={[
              "Risk Parameter",
              "Illustrative Limit",
              "Initial Amount",
            ]}
            rows={[
              [
                "Allocated Trading Capital",
                "100%",
                "$10,000",
              ],
              [
                "Risk Per Trade",
                "0.5%",
                "$50",
              ],
              [
                "Combined Open Risk",
                "1.5%",
                "$150",
              ],
              [
                "Daily Loss Limit",
                "1%",
                "$100",
              ],
              [
                "Weekly Loss Limit",
                "3%",
                "$300",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          In this example, the account
          value at the beginning of
          the relevant reference period
          is used to calculate the
          specified cash limits.
        </Paragraph>

        <Paragraph>
          Daily and weekly loss limits
          are decision rules rather
          than guaranteed maximum losses.
          Existing exposure, slippage
          and rapid market movements
          may cause actual losses to
          exceed those limits.
        </Paragraph>

        <SubHeading>
          Using a Forex Trading Journal
        </SubHeading>

        <Paragraph>
          A trading journal provides
          information needed to compare
          planned risk with actual
          financial results.
        </Paragraph>

        <DataTable
          headers={[
            "Journal Entry",
            "Purpose",
          ]}
          rows={[
            [
              "Instrument and Position Size",
              "Measure financial exposure",
            ],
            [
              "Entry and Invalidation Level",
              "Determine planned risk",
            ],
            [
              "Realized Profit or Loss",
              "Evaluate actual outcomes",
            ],
            [
              "Spreads and Commissions",
              "Measure execution costs",
            ],
            [
              "Result in R-Multiples",
              "Compare trading outcomes",
            ],
            [
              "Rule Adherence",
              "Review decision-making behavior",
            ],
          ]}
        />

        <Paragraph>
          Risk management does not
          substitute for evaluating the
          underlying trading strategy.
          A negative-expectancy strategy
          does not automatically become
          profitable merely because
          position sizes are smaller.
        </Paragraph>

        <Paragraph>
          Browse our{" "}
          <ArticleLink href={LINKS.strategies}>
            forex trading strategies
          </ArticleLink>{" "}
          and educational guides to the{" "}
          <ArticleLink href={LINKS.macd}>
            MACD indicator
          </ArticleLink>
          ,{" "}
          <ArticleLink href={LINKS.divergence}>
            divergence trading
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.fibonacci}>
            Fibonacci trading levels
          </ArticleLink>{" "}
          for additional technical analysis
          context.
        </Paragraph>

        <RiskManagementTools />
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Trading Discipline and Capital Risk"
        title="Common Forex Risk and Money Management Mistakes"
      >
        <Paragraph>
          Substantial trading losses
          can result not only from
          inaccurate market analysis
          but also from differences
          between the intended risk
          of a position and its actual
          financial exposure.
        </Paragraph>

        <CommonMistakes />

        <SubHeading>
          Why Martingale Money Management Can Be Dangerous
        </SubHeading>

        <Paragraph>
          A traditional Martingale
          approach increases the amount
          at risk following losing
          outcomes, commonly by doubling
          the previous allocation.
        </Paragraph>

        <Paragraph>
          Its primary financial weakness
          is the exponential growth
          in required exposure during
          consecutive losses.
        </Paragraph>

        <Panel
          title="Risk Escalation Under a Martingale Approach"
          icon={<AlertTriangle size={22} />}
          footnote="Mathematical illustration starting with $10 of risk and doubling it after each loss. Trading costs, margin requirements and execution constraints are excluded."
        >
          <DataTable
            headers={[
              "Consecutive Losses",
              "Cumulative Loss",
              "Next Trade Risk",
            ]}
            rows={[
              ["1", "$10", "$20"],
              ["2", "$30", "$40"],
              ["3", "$70", "$80"],
              ["4", "$150", "$160"],
              ["5", "$310", "$320"],
              ["6", "$630", "$640"],
              [
                "7",
                <Numeric key="loss" tone="red">
                  $1,270
                </Numeric>,
                <Numeric key="next" tone="red">
                  $1,280
                </Numeric>,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          This illustration demonstrates
          how cumulative losses and
          required risk can grow rapidly
          over a relatively small
          sequence of negative outcomes.
        </Paragraph>

        <Paragraph>
          Available capital or margin
          may be exhausted before a
          profitable trade occurs.
          Even a subsequent profitable
          outcome may fail to offset
          losses once transaction costs
          or execution differences are
          considered.
        </Paragraph>

        <SubHeading>
          Ignoring Trading Account Specifications
        </SubHeading>

        <Paragraph>
          Contract sizes, minimum trade
          volumes, spreads, commissions,
          leverage and margin requirements
          can vary between brokers and
          account types.
        </Paragraph>

        <Paragraph>
          A theoretical risk calculation
          must therefore be interpreted
          in the context of the actual
          financial instrument and
          trading conditions.
        </Paragraph>

        <Paragraph>
          Use our{" "}
          <ArticleLink href={LINKS.compareAccounts}>
            trading account comparison
          </ArticleLink>{" "}
          to examine differences in
          account structures and supported
          trading conditions.
        </Paragraph>

        <Note
          title="Money Management Cannot Guarantee Profitability"
          tone="amber"
        >
          An unprofitable trading
          strategy can continue losing
          capital even when individual
          positions involve relatively
          small planned risk. Actual
          losses may also exceed
          planned amounts because of
          market and execution conditions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Forex Risk and Money Management FAQs"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <RelatedArticles />

        <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:rounded-2xl">
          <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3.5 sm:px-5 sm:py-4">
            <CheckCircle2
              size={22}
              className="shrink-0 text-[#e1b95c]"
            />

            <h3 className="!m-0 !text-[14px] font-black !text-white sm:!text-[17px]">
              Final Thoughts on Forex Risk Management
            </h3>
          </div>

          <div className="space-y-4 p-4 text-[13px] leading-8 text-slate-700 sm:p-5 sm:text-[15px]">
            <p className="!m-0">
              Forex risk and money management
              provide a framework for measuring
              potential losses, determining
              position size and understanding
              the total financial exposure
              of a trading account.
            </p>

            <p className="!m-0">
              Planned monetary risk is
              different from required
              margin and position notional
              value. The interaction
              between price movement,
              trade volume and execution
              conditions determines the
              realized financial result.
            </p>

            <p className="!m-0">
              Reward-to-risk ratios,
              trading expectancy and
              drawdown analysis provide
              additional ways to evaluate
              trading performance beyond
              individual winners and losers.
            </p>

            <p className="!m-0">
              Risk management remains
              an ongoing process rather
              than a guarantee of profitable
              trading. No position-sizing
              method or risk allocation
              can eliminate the possibility
              of capital loss.
            </p>
          </div>
        </div>

        <Note
          title="Trading Risk Disclaimer"
          tone="amber"
        >
          Broker Alarab provides general
          educational and informational
          content about financial markets,
          forex trading and risk management.
          This material does not constitute
          personalized investment advice
          or a guarantee of financial results.

          All prices, percentages, charts,
          calculations and trading scenarios
          in this article are hypothetical
          and are provided for educational
          purposes.

          Forex, CFDs and other leveraged
          financial instruments involve
          significant risk and may result
          in the loss of part or all of
          the capital invested. In certain
          circumstances, losses may exceed
          the initial deposit, depending
          on the applicable account
          protections and legal entity.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}