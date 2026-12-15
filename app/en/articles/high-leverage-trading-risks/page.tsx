import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  AlertTriangle,
  ArrowRight,
  ArrowDown,
  BarChart3,
  Calculator,
  CheckCircle2,
  CircleDollarSign,
  ExternalLink,
  Gauge,
  Layers3,
  ShieldCheck,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
  Wallet,
  Clock3,
  Info,
  Scale,
  Target,
  Coins,
  Star,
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

export const revalidate = 3600;

const SLUG = "high-leverage-trading-risks";

const HERO_IMAGE =
  "/articles/high-leverage-trading-risks.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF = "/en/learn-trading";

const ARTICLE = {
  title:
    "Risks of High Leverage in Forex Trading",

  seoTitle:
    "Risks of High Leverage in Forex",

  shortTitle:
    "High Leverage Risks",

  titleMain:
    "Risks of High Leverage",

  titleHighlight:
    "in Forex Trading",

  description:
    "Understand the risks of high leverage in forex and gold trading, how leverage amplifies losses, causes margin calls and account liquidation, and how to manage effective leverage and position size.",

  subcategory: CATEGORY,

  articleType:
    "Trading Risk Management Guide",

  breadcrumb:
    "High Leverage Risks",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-15",

  modified:
    "2026-12-15",

  heroAlt:
    "High leverage risks in forex and gold trading, margin requirements, amplified losses and trading account liquidation",

  heroCaption:
    "High leverage increases potential market exposure, but oversized positions can lead to rapid financial losses and forced liquidation.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  licenses: "/en/licenses",

  leverage:
    "/en/learn-trading/leverage",

  marginCall:
    "/en/learn-trading/margin-call",

  leverageCalculator:
    "/en/tools/leverage-calculator",

  marginCalculator:
    "/en/tools/margin-calculator",

  riskCalculator:
    "/en/tools/risk-calculator",

  startingCapital:
    "/en/articles/how-much-money-to-start-forex-trading",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  marketHours:
    "/en/tools/market-hours",
};

/* =========================================================
   SELECTED BROKERS
========================================================= */

const SELECTED_BROKERS = [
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
  {
    name: "Ultima Markets",

    aliases: [
      "ultima",
      "ultima-markets",
      "ultimamarkets",
    ],
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type BrokerData = {
  id: number;
  name: string | null;
  name_en: string | null;
  slug: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = BrokerData & {
  displayName: string;
};

/* =========================================================
   DATA HELPERS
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
  if (
    !broker.slug ||
    !broker.real_account_url?.trim()
  ) {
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

function formatUSD(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(value);
}

/* =========================================================
   FETCH SELECTED BROKERS
========================================================= */

async function getSelectedBrokers():
  Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const result = await supabase
      .from("brokers")
      .select(`
        id,
        name,
        name_en,
        slug,
        logo,
        rating,
        real_account_url
      `);

    if (result.error) {
      console.error(
        "High leverage article EN: brokers query failed",
        result.error.message
      );

      return [];
    }

    const brokers =
      (result.data || []) as BrokerData[];

    return SELECTED_BROKERS.map((item) => {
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

      if (!broker) {
        return null;
      }

      return {
        ...broker,
        displayName: item.name,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "High leverage article EN: broker data error",
      error
    );

    return [];
  }
}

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
    "Forex Leverage",
    "High Leverage Risks",
    "Forex Risk Management",
    "Leveraged Trading",
    "Gold Trading",
    "Margin Call",
    "Stop Out",
    "Position Sizing",
  ],

  keywords: [
    "risks of high leverage in forex trading",
    "high leverage risks",
    "forex leverage risks",
    "why high leverage is dangerous",
    "risks of leveraged trading",
    "forex trading leverage explained",
    "does high leverage increase losses",
    "1:500 leverage risk",
    "1:1000 leverage risk",
    "1:100 vs 1:500 leverage",
    "best leverage for forex beginners",
    "forex leverage for small accounts",
    "effective leverage vs account leverage",
    "how to calculate effective leverage",
    "can leverage wipe out your trading account",
    "can you lose more than your deposit in forex",
    "forex margin call and stop out",
    "gold trading leverage risks",
    "forex position size calculation",
    "how to manage forex leverage",
    "negative balance protection",
    "forex account liquidation",
    "leverage and margin requirements",
    "how to reduce leveraged trading risk",
    "forex capital protection",
    "high leverage forex trading risks",
    "CFD leverage risks",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Financial Leverage",
    },
    {
      "@type": "Thing",
      name: "Forex Risk Management",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Trading",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "Margin Trading",
    },
    {
      "@type": "Thing",
      name: "Position Sizing",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS — 10 SECTIONS
========================================================= */

const contents = [
  {
    id: "high-leverage-risks",

    label: "Why Is High Leverage Risky?",
  },
  {
    id: "actual-vs-available-leverage",

    label: "Account Leverage vs Effective Leverage",
  },
  {
    id: "profit-loss-impact",

    label: "How Leverage Amplifies Profits and Losses",
  },
  {
    id: "leverage-comparison",

    label: "Comparing 1:10, 1:100 and 1:500 Leverage",
  },
  {
    id: "account-liquidation",

    label: "How Leverage Can Wipe Out an Account",
  },
  {
    id: "margin-call-stop-out",

    label: "Margin Calls and Stop Out Levels",
  },
  {
    id: "gold-forex-news",

    label: "Leverage Risks in Forex, Gold and News Trading",
  },
  {
    id: "risk-management",

    label: "How to Reduce Leverage Risks",
  },
  {
    id: "broker-leverage-conditions",

    label: "Comparing Forex Broker Leverage Conditions",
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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function PanelHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 bg-[#102747] px-3.5 py-3 text-white sm:px-4 sm:py-3.5">
      {children}

      <span className="text-[13px] font-black leading-6 sm:text-[16px]">
        {title}
      </span>
    </div>
  );
}

function WarningBox({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4">
      <div className="flex items-start gap-2 text-[13px] font-black text-amber-900 sm:text-[14px]">
        <AlertTriangle
          size={21}
          className="mt-0.5 shrink-0"
        />

        {title}
      </div>

      <div className="mt-2 text-[12px] leading-7 text-amber-900 sm:text-[13px]">
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN RISK CARDS
========================================================= */

function MainRiskCards() {
  const items = [
    {
      icon: TrendingDown,

      title: "Amplified Losses",

      text:
        "Larger positions relative to account equity increase the impact of adverse market movements.",

      color: "text-[#c34b45]",

      background: "bg-red-50",
    },
    {
      icon: Gauge,

      title: "Declining Margin Level",

      text:
        "Unrealized losses may reduce the margin level and eventually trigger forced liquidation.",

      color: "text-amber-700",

      background: "bg-amber-50",
    },
    {
      icon: Wallet,

      title: "Rapid Capital Depletion",

      text:
        "Even a relatively small price movement can consume a substantial portion of account equity.",

      color: "text-[#c34b45]",

      background: "bg-red-50",
    },
    {
      icon: Clock3,

      title: "Reduced Volatility Tolerance",

      text:
        "Oversized positions leave the account with less capacity to withstand temporary price fluctuations.",

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div className={`mb-2 flex h-9 w-9 items-center justify-center rounded-lg sm:h-11 sm:w-11 ${item.background} ${item.color}`}>
              <Icon size={23} />
            </div>

            <div className="break-words text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]">
              {item.title}
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {item.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   AVAILABLE VS EFFECTIVE LEVERAGE
========================================================= */

function EffectiveLeverageExample() {
  const cards = [
    {
      title: "Available Account Leverage",

      value: "1:500",

      text:
        "The maximum leverage permitted under the hypothetical account conditions.",

      icon: Layers3,

      color: "#176ac8",
    },
    {
      title: "Effective Leverage Used",

      value: "1:10",

      text:
        "A $10,000 position supported by $1,000 in trading account equity.",

      icon: Gauge,

      color: "#14876b",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="Available Leverage Is Not the Same as Effective Leverage">
        <Scale
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-3 sm:p-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4"
            >
              <Icon
                size={26}
                className="mx-auto mb-2"
                style={{ color: card.color }}
              />

              <div className="text-[11px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {card.title}
              </div>

              <div
                className="mt-2 text-[26px] font-black leading-none sm:text-[38px]"
                style={{ color: card.color }}
              >
                {card.value}
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {card.text}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#edf4fb] p-3 text-center sm:mx-4 sm:mb-4 sm:p-4">
        <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
          Effective Leverage Formula
        </div>

        <div className="mt-2 text-[12px] font-bold leading-7 text-[#176ac8] sm:text-[15px]">
          Notional Position Value ÷ Account Equity
        </div>

        <div className="mt-2 text-[19px] font-black text-[#102747] sm:text-[24px]">
          $10,000 ÷ $1,000 = 10x
        </div>
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
        This example assumes one position and does not
        include other open trades or changes in account
        equity caused by unrealized profits and losses.
      </div>
    </div>
  );
}

/* =========================================================
   LEVERAGE LOSS CHART
========================================================= */

const LOSS_SCENARIOS = [
  {
    leverage: 5,
    exposure: 5000,
    loss: 50,
    percent: 5,
  },
  {
    leverage: 10,
    exposure: 10000,
    loss: 100,
    percent: 10,
  },
  {
    leverage: 20,
    exposure: 20000,
    loss: 200,
    percent: 20,
  },
  {
    leverage: 50,
    exposure: 50000,
    loss: 500,
    percent: 50,
  },
  {
    leverage: 100,
    exposure: 100000,
    loss: 1000,
    percent: 100,
  },
];

function getRiskColor(percent: number) {
  if (percent <= 5) {
    return "#c5a04a";
  }

  if (percent <= 10) {
    return "#dc9c35";
  }

  if (percent <= 20) {
    return "#df8739";
  }

  if (percent <= 50) {
    return "#dd6250";
  }

  return "#b73535";
}

function LeverageLossChart() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="How Effective Leverage Amplifies Account Losses">
        <BarChart3
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200 bg-[#f3f7fb]">
        <div className="p-3 text-center sm:p-4">
          <div className="text-[11px] font-bold text-slate-500 sm:text-[12px]">
            Initial Account Equity
          </div>

          <div className="mt-1 text-[23px] font-black text-[#102747] sm:text-[29px]">
            $1,000
          </div>
        </div>

        <div className="p-3 text-center sm:p-4">
          <div className="text-[11px] font-bold text-slate-500 sm:text-[12px]">
            Adverse Price Movement
          </div>

          <div className="mt-1 text-[23px] font-black text-[#c34b45] sm:text-[29px]">
            1%
          </div>
        </div>
      </div>

      <div className="space-y-4 p-3 sm:space-y-5 sm:p-5">
        {LOSS_SCENARIOS.map((row) => (
          <div
            key={row.leverage}
            className="min-w-0"
          >
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  1:{row.leverage}
                </span>

                <span className="text-[10px] text-slate-500 sm:text-[12px]">
                  {formatUSD(row.exposure)}
                </span>
              </div>

              <span className="shrink-0 text-[12px] font-black text-[#c34b45] sm:text-[14px]">
                -{formatUSD(row.loss)} ({row.percent}%)
              </span>
            </div>

            <div className="h-5 overflow-hidden rounded-md bg-[#edf1f5] sm:h-7">
              <div
                className="h-full rounded-md"
                style={{
                  width: `${row.percent}%`,
                  backgroundColor: getRiskColor(
                    row.percent
                  ),
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-3 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
        Theoretical losses based on a 1% adverse market
        movement, excluding trading costs and changes in
        margin requirements. Forced liquidation may occur
        before the illustrated losses are reached.
      </div>
    </div>
  );
}

/* =========================================================
   RESPONSIVE COMPARISON TABLE
========================================================= */

type TableColumn = {
  key: string;
  label: string;
  numeric?: boolean;
};

type TableRow = Record<string, string>;

function ResponsiveTable({
  title,
  columns,
  rows,
  footnote,
}: {
  title: string;
  columns: TableColumn[];
  rows: TableRow[];
  footnote?: string;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title={title}>
        <BarChart3
          size={21}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      {/* Desktop and Tablet */}

      <div className="hidden md:block">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-center">
          <thead>
            <tr className="bg-[#edf3f9]">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className="border-b border-[#dce6ef] px-2 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={index}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    dir="ltr"
                    className={`border-r border-slate-100 px-2 py-3.5 text-center text-[13px] leading-6 ${
                      column.key === "loss"
                        ? "font-black text-[#c34b45]"
                        : column.key === "leverage"
                          ? "font-black text-[#176ac8]"
                          : "font-bold text-[#102747]"
                    }`}
                  >
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row, index) => (
          <div
            key={index}
            className={`p-2.5 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f8fafc]"
            }`}
          >
            <div className="mb-2 flex items-center justify-between rounded-md bg-[#edf3f9] px-3 py-2">
              <span className="text-[11px] font-bold text-slate-600">
                {columns[0].label}
              </span>

              <span className="text-[14px] font-black text-[#176ac8]">
                {row[columns[0].key]}
              </span>
            </div>

            <div
              className={`grid gap-2 ${
                columns.length === 4
                  ? "grid-cols-3"
                  : columns.length === 3
                    ? "grid-cols-2"
                    : "grid-cols-1"
              }`}
            >
              {columns.slice(1).map((column) => (
                <div
                  key={column.key}
                  className="min-w-0 rounded-lg border border-slate-200 bg-white px-1.5 py-2 text-center"
                >
                  <div className="text-[10px] leading-5 text-slate-500">
                    {column.label}
                  </div>

                  <div
                    className={`mt-1 break-words text-[12px] font-black leading-6 ${
                      column.key === "loss"
                        ? "text-[#c34b45]"
                        : "text-[#102747]"
                    }`}
                  >
                    {row[column.key]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {footnote && (
        <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   FIXED POSITION SIZE COMPARISON
========================================================= */

function FixedPositionTable() {
  const levels = [
    10,
    20,
    50,
    100,
    500,
    1000,
  ];

  return (
    <ResponsiveTable
      title="Comparing Leverage with a Fixed Position Size"
      columns={[
        {
          key: "leverage",
          label: "Leverage",
          numeric: true,
        },
        {
          key: "position",
          label: "Position Value",
          numeric: true,
        },
        {
          key: "margin",
          label: "Required Margin",
          numeric: true,
        },
        {
          key: "loss",
          label: "Loss at 1%",
          numeric: true,
        },
      ]}
      rows={levels.map((level) => ({
        leverage: `1:${level}`,

        position: "$10,000",

        margin: formatUSD(10000 / level),

        loss: "-$100",
      }))}
      footnote="Hypothetical $1,000 account with a $10,000 position. Changing available leverage changes the required margin, but not the theoretical profit or loss for an unchanged position size and price movement. Some positions may be impractical to open when no free margin remains."
    />
  );
}

/* =========================================================
   FULL LEVERAGE EXPOSURE COMPARISON
========================================================= */

function HighExposureTable() {
  const levels = [
    {
      leverage: "1:10",
      exposure: "$10,000",
      loss: "-$100",
      percent: "10%",
    },
    {
      leverage: "1:50",
      exposure: "$50,000",
      loss: "-$500",
      percent: "50%",
    },
    {
      leverage: "1:100",
      exposure: "$100,000",
      loss: "-$1,000",
      percent: "100%",
    },
    {
      leverage: "1:500",
      exposure: "$500,000",
      loss: "-$5,000",
      percent: "500%",
    },
  ];

  return (
    <ResponsiveTable
      title="Theoretical Losses When Using Maximum Leverage"
      columns={[
        {
          key: "leverage",
          label: "Effective Leverage",
          numeric: true,
        },
        {
          key: "exposure",
          label: "Market Exposure",
          numeric: true,
        },
        {
          key: "loss",
          label: "Loss at 1%",
          numeric: true,
        },
        {
          key: "percent",
          label: "% of Capital",
          numeric: true,
        },
      ]}
      rows={levels}
      footnote="Hypothetical $1,000 trading account. Figures illustrate theoretical exposure before applying forced liquidation, negative balance protection or other account restrictions. They do not represent losses that an account can necessarily sustain while positions remain open."
    />
  );
}

/* =========================================================
   LOSS RECOVERY CHART
========================================================= */

const RECOVERY_LEVELS = [
  {
    loss: 10,
    gain: 11.11,
  },
  {
    loss: 20,
    gain: 25,
  },
  {
    loss: 30,
    gain: 42.86,
  },
  {
    loss: 50,
    gain: 100,
  },
  {
    loss: 75,
    gain: 300,
  },
  {
    loss: 90,
    gain: 900,
  },
];

function LossRecoveryChart() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="How Much Profit Is Needed to Recover Trading Losses?">
        <TrendingUp
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200 bg-[#f3f7fb]">
        <div className="p-3 text-center">
          <div className="text-[11px] text-slate-500">
            Capital Loss
          </div>

          <div className="mt-1 text-[28px] font-black text-[#c34b45] sm:text-[36px]">
            50%
          </div>
        </div>

        <div className="p-3 text-center">
          <div className="text-[11px] text-slate-500">
            Gain Needed to Recover
          </div>

          <div className="mt-1 text-[28px] font-black text-[#176ac8] sm:text-[36px]">
            100%
          </div>
        </div>
      </div>

      <div className="space-y-4 p-3 sm:p-5">
        {RECOVERY_LEVELS.map((row) => (
          <div key={row.loss}>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-[12px] font-black text-[#c34b45] sm:text-[13px]">
                {row.loss}% Loss
              </span>

              <span className="text-[12px] font-black text-[#176ac8] sm:text-[13px]">
                {row.gain}% Gain
              </span>
            </div>

            <div className="h-4 overflow-hidden rounded-md bg-[#edf1f5] sm:h-5">
              <div
                className="h-full rounded-md bg-[#176ac8]"
                style={{
                  width: `${row.gain / 9}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
        Required returns are calculated against the
        remaining capital after a loss, rather than
        the original account value. Figures exclude
        trading costs and additional deposits.
      </div>
    </div>
  );
}

/* =========================================================
   MARGIN LEVEL EXAMPLE
========================================================= */

function MarginLevelExample() {
  const stages = [
    {
      label: "When the Position Is Opened",

      equity: "$1,000",

      margin: "$500",

      level: "200%",

      status: "Initial Account Conditions",

      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",

      bar: "#14876b",

      width: "100%",
    },
    {
      label: "After a $500 Loss",

      equity: "$500",

      margin: "$500",

      level: "100%",

      status: "Declining Margin Level",

      color: "text-amber-700",

      background:
        "border-amber-200 bg-amber-50",

      bar: "#d6a23c",

      width: "50%",
    },
    {
      label: "After a $750 Loss",

      equity: "$250",

      margin: "$500",

      level: "50%",

      status: "Hypothetical Stop Out Threshold",

      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",

      bar: "#c34b45",

      width: "25%",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="How Trading Losses Reduce Your Margin Level">
        <Gauge
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-3 divide-x divide-slate-200 border-b border-slate-200 bg-[#f3f7fb]">
        {[
          {
            label: "Account Equity",
            value: "$1,000",
          },
          {
            label: "Position Value",
            value: "$50,000",
          },
          {
            label: "Account Leverage",
            value: "1:100",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="min-w-0 p-2.5 text-center sm:p-4"
          >
            <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <div className="mt-1 text-[14px] font-black text-[#102747] sm:text-[23px]">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 sm:p-4">
        {stages.map((stage, index) => (
          <div key={stage.label}>
            <div className={`rounded-xl border p-3 sm:p-4 ${stage.background}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                    {stage.label}
                  </div>

                  <div className={`mt-1 text-[10px] font-bold leading-5 sm:text-[12px] ${stage.color}`}>
                    {stage.status}
                  </div>
                </div>

                <div
                  className={`shrink-0 text-[25px] font-black sm:text-[34px] ${stage.color}`}
                >
                  {stage.level}
                </div>
              </div>

              <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/80 sm:h-4">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: stage.width,
                    backgroundColor: stage.bar,
                  }}
                />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/80 px-2 py-2 text-center">
                  <div className="text-[10px] text-slate-500 sm:text-[11px]">
                    Account Equity
                  </div>

                  <div className="mt-1 text-[15px] font-black text-[#102747] sm:text-[19px]">
                    {stage.equity}
                  </div>
                </div>

                <div className="rounded-lg bg-white/80 px-2 py-2 text-center">
                  <div className="text-[10px] text-slate-500 sm:text-[11px]">
                    Used Margin
                  </div>

                  <div className="mt-1 text-[15px] font-black text-[#102747] sm:text-[19px]">
                    {stage.margin}
                  </div>
                </div>
              </div>
            </div>

            {index !== stages.length - 1 && (
              <div className="flex justify-center py-1.5">
                <ArrowDown
                  size={20}
                  className="text-slate-400"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#edf3f9] p-3 text-center sm:mx-4 sm:mb-4">
        <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
          Margin Level Formula
        </div>

        <div className="mt-1 text-[12px] font-bold leading-7 text-[#176ac8] sm:text-[14px]">
          Account Equity ÷ Used Margin × 100
        </div>
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-3 text-[11px] leading-6 text-slate-600">
        This example assumes fixed used margin of $500
        and a hypothetical stop out threshold of 50%.
        Actual margin calculations and liquidation
        thresholds vary by broker, account and instrument.
      </div>
    </div>
  );
}

/* =========================================================
   GOLD AND FOREX RISK EXAMPLES
========================================================= */

function MarketRiskExamples() {
  const markets = [
    {
      name: "Gold Trading",

      symbol: "XAU/USD",

      icon: Coins,

      iconColor: "text-amber-700",

      iconBackground: "bg-amber-100",

      size: "0.10 Lot",

      movement: "$10",

      loss: "-$100",

      description:
        "Assuming a standard lot represents 100 troy ounces, a 0.10-lot position represents 10 ounces. A $10 adverse movement in the gold price results in a $100 loss before trading costs.",
    },
    {
      name: "Euro vs US Dollar",

      symbol: "EUR/USD",

      icon: CircleDollarSign,

      iconColor: "text-[#176ac8]",

      iconBackground: "bg-blue-100",

      size: "0.10 Lot",

      movement: "50 Pips",

      loss: "-$50",

      description:
        "With a standard forex contract size, a 0.10-lot EUR/USD position has a pip value of $1 in a USD-denominated account. A 50-pip adverse movement results in a $50 loss before trading costs.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 md:grid-cols-2">
      {markets.map((market) => {
        const Icon = market.icon;

        return (
          <div
            key={market.symbol}
            className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#dce6ef] bg-white"
          >
            <div className="flex items-center gap-3 bg-[#102747] px-3 py-3 text-white sm:p-4">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${market.iconBackground} ${market.iconColor}`}>
                <Icon size={25} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-black sm:text-[15px]">
                  {market.name}
                </div>

                <div className="mt-0.5 text-left text-[11px] text-slate-300">
                  {market.symbol}
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-3 sm:p-4">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-[#f3f7fb] p-2.5 text-center">
                  <div className="text-[10px] font-bold text-slate-500 sm:text-[11px]">
                    Position Size
                  </div>

                  <div className="mt-1 text-[15px] font-black text-[#102747] sm:text-[17px]">
                    {market.size}
                  </div>
                </div>

                <div className="rounded-lg bg-[#f3f7fb] p-2.5 text-center">
                  <div className="text-[10px] font-bold text-slate-500 sm:text-[11px]">
                    Price Movement
                  </div>

                  <div className="mt-1 text-[15px] font-black text-[#102747] sm:text-[17px]">
                    {market.movement}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
                {market.description}
              </div>

              <div className="mt-auto pt-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-red-100 bg-red-50 p-3">
                  <span className="text-[12px] font-bold text-red-800">
                    Potential Loss
                  </span>

                  <span className="text-[23px] font-black text-[#c34b45] sm:text-[28px]">
                    {market.loss}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   RISK MANAGEMENT CHECKLIST
========================================================= */

function RiskManagementChecklist() {
  const items = [
    {
      title: "Define Risk Before Opening a Trade",

      text:
        "Determine the amount you can afford to lose rather than focusing only on potential profits.",
    },
    {
      title: "Calculate Position Size",

      text:
        "Connect the lot size to account equity, stop-loss distance and pip value.",
    },
    {
      title: "Monitor Effective Leverage",

      text:
        "Measure total market exposure relative to current account equity.",
    },
    {
      title: "Maintain Sufficient Free Margin",

      text:
        "Avoid using all available margin to open or maintain trading positions.",
    },
    {
      title: "Understand Stop-Loss Limitations",

      text:
        "Plan exits in advance while accounting for potential slippage and price gaps.",
    },
    {
      title: "Consider Correlated Positions",

      text:
        "Multiple positions linked to the same currency or asset may increase combined exposure.",
    },
    {
      title: "Avoid Increasing Risk After Losses",

      text:
        "Increasing position sizes to recover previous losses can accelerate capital depletion.",
    },
    {
      title: "Review Broker Margin Conditions",

      text:
        "Check stop out levels, variable margin requirements and negative balance protection.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="8 Ways to Reduce Leverage Risk">
        <ShieldCheck
          size={23}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2 sm:p-4">
        {items.map((item, index) => (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-2.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0 text-[#14876b]"
            />

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {index + 1}. {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {item.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   STATIC POSITION SIZE EXAMPLE
========================================================= */

function PositionSizeExample() {
  const data = [
    {
      label: "Account Equity",

      value: "$1,000",
    },
    {
      label: "Hypothetical Risk",

      value: "1%",
    },
    {
      label: "Planned Loss",

      value: "$10",
    },
    {
      label: "Stop-Loss Distance",

      value: "50 Pips",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="Practical Forex Position Size Example">
        <Target
          size={22}
          className="shrink-0 text-[#b8d8ff]"
        />
      </PanelHeader>

      <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4 sm:p-4">
        {data.map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center"
          >
            <div className="text-[10px] font-bold leading-6 text-slate-500 sm:text-[11px]">
              {item.label}
            </div>

            <div className="mt-1 text-[18px] font-black text-[#102747] sm:text-[22px]">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center sm:mx-4 sm:mb-4">
        <div className="text-[12px] font-bold text-[#14876b] sm:text-[14px]">
          Calculated Position Size
        </div>

        <div className="mt-2 text-[33px] font-black leading-none text-[#14876b] sm:text-[43px]">
          0.02 Lot
        </div>

        <div className="mt-3 text-[11px] leading-6 text-slate-700 sm:text-[12px]">
          Assumes EUR/USD trading in a USD-denominated
          account, with a pip value of $10 per standard lot.
        </div>

        <div className="mt-2 text-[13px] font-bold text-[#102747] sm:text-[15px]">
          $10 ÷ (50 × $10) = 0.02 Lot
        </div>
      </div>

      <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600">
        The 1% risk assumption is an educational example,
        not an individual recommendation. Actual losses
        may differ because of commissions, spreads,
        slippage and stop-loss execution limitations.
      </div>
    </div>
  );
}

/* =========================================================
   TRADING TOOLS CTA
========================================================= */

function RiskToolsCTA() {
  const tools = [
    {
      name: "Forex Leverage Calculator",

      description:
        "Calculate effective leverage and market exposure.",

      href: LINKS.leverageCalculator,

      icon: Gauge,
    },
    {
      name: "Forex Margin Calculator",

      description:
        "Estimate the margin required to open a position.",

      href: LINKS.marginCalculator,

      icon: Calculator,
    },
    {
      name: "Forex Risk Calculator",

      description:
        "Calculate position size and planned trading risk.",

      href: LINKS.riskCalculator,

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-[#102747] p-3 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#b8d8ff] sm:h-12 sm:w-12">
          <Calculator size={27} />
        </span>

        <div className="min-w-0">
          <div className="text-[15px] font-black leading-7 !text-white sm:text-[20px]">
            Calculate Your Risk Before Trading
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[12px]">
            Use Broker Alarab's free trading calculators
            to estimate leverage, margin and position size.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex min-w-0 items-center gap-3 rounded-xl bg-white p-3 !no-underline transition hover:bg-blue-50 md:flex-col md:items-start"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[#176ac8]">
                <Icon size={23} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                  {tool.name}
                </span>

                <span className="mt-0.5 block text-[11px] leading-5 text-slate-600">
                  {tool.description}
                </span>
              </span>

              <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#176ac8] md:mt-auto">
                <span className="hidden md:inline">
                  Use Calculator
                </span>

                <ArrowRight size={16} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   BROKER LOGO
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="flex h-[65px] w-full min-w-0 items-center justify-center overflow-hidden rounded-lg bg-white px-1 sm:h-[82px] sm:px-3">
      {broker.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={broker.logo}
          alt={`${broker.displayName} logo`}
          loading="lazy"
          decoding="async"
          className="block h-full w-full max-w-[190px] object-contain"
        />
      ) : (
        <span className="text-center text-[16px] font-black text-[#102747]">
          {broker.displayName}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   FEATURED BROKERS
========================================================= */

function FeaturedBrokerCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return null;
  }

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-start gap-3 bg-[#102747] px-3.5 py-3.5 text-white sm:p-5">
        <Layers3
          size={25}
          className="mt-0.5 shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0">
          <div className="text-[15px] font-black leading-7 !text-white sm:text-[19px]">
            Compare Forex Broker Leverage Conditions
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
            Explore trading accounts, margin requirements
            and regulation across selected forex brokers.
          </div>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 gap-2.5 bg-[#f3f7fb] p-3 md:gap-3 md:p-4 ${
          brokers.length === 3
            ? "md:grid-cols-3"
            : brokers.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-1"
        }`}
      >
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3"
          >
            {/* Mobile: Logo and rating side by side */}

            <div className="flex min-w-0 items-center gap-3 md:flex-col md:gap-2">
              <div className="w-[46%] min-w-0 shrink-0 md:w-full">
                <BrokerLogo broker={broker} />
              </div>

              <div className="min-w-0 flex-1 text-center md:w-full">
                <div className="text-[15px] font-black leading-6 text-[#102747] sm:text-[16px]">
                  {broker.displayName}
                </div>

                <div className="mt-1 text-[11px] leading-5 text-slate-500">
                  Broker Alarab Rating
                </div>

                <div className="mt-1 flex items-center justify-center gap-1.5">
                  <Star
                    size={18}
                    className="shrink-0 fill-[#e5aa37] text-[#e5aa37]"
                  />

                  <span className="text-[23px] font-black leading-none text-[#102747] sm:text-[27px]">
                    {formatRating(broker.rating)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-3">
              <div className="grid grid-cols-2 gap-2 md:grid-cols-1 xl:grid-cols-2">
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="!flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#cbdcec] px-2 py-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[12px]"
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
                    className="!flex min-h-[40px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 py-2 text-center text-[11px] font-black leading-5 !text-white !no-underline transition hover:bg-[#10735b] sm:text-[12px]"
                  >
                    Open Account

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-[40px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
                    Link Unavailable
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-white p-3 sm:p-4">
        <Link
          href={LINKS.compare}
          className="flex min-h-[43px] w-full items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 py-2 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9] sm:text-[13px]"
        >
          <Scale
            size={18}
            className="shrink-0"
          />

          Compare Forex Brokers

          <ArrowRight
            size={16}
            className="shrink-0"
          />
        </Link>

        <div className="mt-3 flex items-start gap-2">
          <Info
            size={15}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            Commercial disclosure: Selected broker listings
            may include affiliate links. Their placement
            does not constitute a recommendation to use
            high leverage. Trading conditions vary by legal
            entity, country of residence and account type.
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   BROKER CONDITIONS CHECKLIST
========================================================= */

function BrokerConditionsChecklist() {
  const items = [
    {
      title: "Maximum Available Leverage",

      text:
        "Check the leverage available for your account type and selected financial instrument.",
    },
    {
      title: "Stop Out Threshold",

      text:
        "Review the margin level at which the broker begins closing open positions.",
    },
    {
      title: "Variable Margin Requirements",

      text:
        "Check whether margin requirements change around economic releases or market closures.",
    },
    {
      title: "Negative Balance Protection",

      text:
        "Review eligibility, applicable account terms and the responsible legal entity.",
    },
  ];

  return (
    <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
        >
          <CheckCircle2
            size={20}
            className="mb-2 text-[#176ac8]"
          />

          <div className="break-words text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
            {item.title}
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
            {item.text}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "Does high leverage increase forex trading losses?",

    answer:
      "High available leverage does not automatically increase the loss on an unchanged position. However, it enables larger positions relative to account equity. Increasing effective market exposure increases potential losses when prices move against a trade.",
  },
  {
    question:
      "What are the risks of 1:500 leverage?",

    answer:
      "Leverage of 1:500 theoretically permits exposure of up to 500 times the required margin, subject to account conditions. Using such exposure can make an account extremely sensitive to small market movements and increase the likelihood of forced liquidation.",
  },
  {
    question:
      "Which is better, 1:100 or 1:500 leverage?",

    answer:
      "Neither ratio is universally suitable. Leverage of 1:500 requires less margin than 1:100 for the same position, but it also allows substantially larger exposure. Actual trading risk depends on position size, account equity, market volatility and applicable account conditions.",
  },
  {
    question:
      "What is the best forex leverage for beginners?",

    answer:
      "There is no universally safe or optimal leverage ratio. Limiting effective leverage and position size reduces market exposure. Beginners should understand margin requirements, potential losses and stop out conditions, and practise using a demo account before risking real money.",
  },
  {
    question:
      "Can high leverage wipe out a forex trading account?",

    answer:
      "Yes. Oversized leveraged positions can generate losses that consume most or all of an account's equity. Brokers may begin closing positions at a specified stop out threshold before equity reaches zero.",
  },
  {
    question:
      "Can you lose more than your initial deposit with leverage?",

    answer:
      "Losses can exceed the initial deposit under certain account conditions, especially during sharp market movements or price gaps. Liability for a negative balance depends on the financial product, contracting legal entity, applicable regulations and negative balance protection.",
  },
  {
    question:
      "Is high leverage especially risky when trading gold?",

    answer:
      "Gold price movements can produce substantial losses when contract sizes are large relative to account equity. Risk depends on position size, contract specifications, volatility and stop-loss distance, rather than the advertised leverage ratio alone.",
  },
  {
    question:
      "How can I calculate forex leverage risk before trading?",

    answer:
      "Calculate effective leverage by dividing the notional position value by account equity. Estimate potential losses using position size and an adverse price movement or planned stop-loss distance. Consider trading costs, margin requirements and execution limitations when assessing the overall risk.",
  },
];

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

export default async function HighLeverageRisksPage() {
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
            High leverage allows forex traders to control
            positions worth considerably more than their
            available capital. Although this increases
            potential market exposure, it can also lead
            to rapid financial losses, margin calls and
            forced liquidation.
          </Paragraph>

          <Paragraph>
            The ability to open a large trading position
            does not mean that an account has sufficient
            capital to withstand the associated risk.
            A relatively small adverse price movement
            can have a substantial impact on an
            excessively leveraged account.
          </Paragraph>

          <Paragraph>
            In this guide, Broker Alarab explains the{" "}
            <Strong>
              risks of high leverage in forex trading
            </Strong>
            , the difference between available and
            effective leverage, how losses affect margin
            levels, and practical ways to assess trading
            risk before opening forex or gold positions.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="high-leverage-risks"
        eyebrow="Understanding Trading Risk"
        title="Why Is High Leverage Dangerous in Forex Trading?"
      >
        <Paragraph>
          High leverage becomes dangerous when it enables
          traders to open positions that are excessively
          large relative to their account equity.
          The resulting financial exposure can make
          relatively small price movements produce
          substantial changes in account value.
        </Paragraph>

        <Paragraph>
          For example, assume a trader has $1,000 in
          account equity and opens a position worth
          $20,000. A 1% adverse price movement would
          produce a theoretical loss of $200, equivalent
          to 20% of the initial equity before costs.
        </Paragraph>

        <MainRiskCards />

        <Paragraph>
          Leverage does not provide additional cash
          that can be withdrawn from a trading account.
          Instead, it allows the trader to control a
          larger position by committing a specified
          amount of margin, subject to the financial
          instrument and broker's conditions.
        </Paragraph>

        <Paragraph>
          If you are unfamiliar with this mechanism,
          read our introductory guide on{" "}
          <InternalLink href={LINKS.leverage}>
            what leverage means in forex trading
          </InternalLink>{" "}
          before examining its relationship with margin,
          position size and potential losses.
        </Paragraph>

        <Note title="Position Size Is a Primary Driver of Trading Risk">
          Increasing available account leverage does not
          automatically multiply the loss on an unchanged
          position. Risk increases when the trader uses
          that additional capacity to increase market
          exposure relative to account equity.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="actual-vs-available-leverage"
        eyebrow="Understanding Effective Leverage"
        title="What Is the Difference Between Available and Effective Leverage?"
      >
        <Paragraph>
          A common misconception is that a trader with
          a 1:500 leveraged account automatically
          trades at 500 times their capital.
          In practice, available leverage and effective
          leverage describe different aspects of
          leveraged trading.
        </Paragraph>

        <EffectiveLeverageExample />

        <SubHeading>
          What Is Available Account Leverage?
        </SubHeading>

        <Paragraph>
          Available leverage refers to the leverage
          permitted by the broker for an account or
          financial instrument. It determines how much
          margin may be required to open a position.
          The applicable ratio can vary according to
          instrument, position size, account conditions
          and market circumstances.
        </Paragraph>

        <SubHeading>
          What Is Effective Leverage?
        </SubHeading>

        <Paragraph>
          Effective leverage measures the relationship
          between actual market exposure and current
          account equity.
          If a trader holds positions with a combined
          notional value of $30,000 against equity of
          $1,000, the simplified gross effective leverage
          is 30 times account equity.
        </Paragraph>

        <Paragraph>
          Effective leverage can also increase without
          opening another trade. If unrealized losses
          reduce account equity while market exposure
          remains relatively unchanged, the ratio of
          exposure to remaining equity increases.
        </Paragraph>

        <Paragraph>
          Traders can use the{" "}
          <InternalLink href={LINKS.leverageCalculator}>
            forex leverage calculator
          </InternalLink>{" "}
          to estimate effective leverage, notional
          exposure and required margin before opening
          a new position.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="profit-loss-impact"
        eyebrow="Leverage Calculation Examples"
        title="How Does Leverage Amplify Profits and Losses?"
      >
        <Paragraph>
          The financial outcome of a leveraged forex or
          CFD position depends on the size of the trade
          and the movement of the underlying asset.
          Greater exposure relative to account equity
          increases the percentage impact of market
          movements on the account.
        </Paragraph>

        <Paragraph>
          Consider a position with a notional value of
          $10,000. A favorable 1% price movement produces
          a theoretical profit of $100.
          An adverse 1% movement produces a theoretical
          loss of $100, excluding trading costs.
        </Paragraph>

        <LeverageLossChart />

        <SubHeading>
          Why Is High Leverage Risky for Small Forex Accounts?
        </SubHeading>

        <Paragraph>
          Traders with limited starting capital may
          attempt to generate larger returns by opening
          substantial positions using low margin
          requirements.
          However, reduced margin requirements do not
          increase the account's ability to absorb losses.
        </Paragraph>

        <Paragraph>
          A $100 loss represents only 1% of a $10,000
          account, but it represents 50% of a $200
          account.
          The same position can therefore create
          significantly different levels of risk
          depending on the trader's available equity.
        </Paragraph>

        <Paragraph>
          It is important to distinguish between
          having enough money to open a position and
          having sufficient capital to withstand its risk.
          Our guide on{" "}
          <InternalLink href={LINKS.startingCapital}>
            how much money you need to start forex trading
          </InternalLink>{" "}
          explores this relationship in greater detail.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="leverage-comparison"
        eyebrow="Forex Leverage Comparison"
        title="Comparing the Risks of 1:10, 1:100 and 1:500 Leverage"
      >
        <Paragraph>
          Understanding the differences between leverage
          ratios requires examining two separate
          scenarios. The first keeps position size
          unchanged, while the second increases market
          exposure by using more of the available leverage.
        </Paragraph>

        <SubHeading>
          Scenario 1: Keeping Position Size Unchanged
        </SubHeading>

        <Paragraph>
          Assume a trading account with $1,000 in
          equity and a $10,000 position.
          The following comparison changes only the
          available leverage and calculates the required
          margin and theoretical loss from a 1% adverse
          market movement.
        </Paragraph>

        <FixedPositionTable />

        <Paragraph>
          Increasing account leverage from 1:100 to
          1:500 reduces the simplified required margin
          from $100 to $20.
          However, the theoretical loss remains $100
          because the position size and adverse price
          movement have not changed.
        </Paragraph>

        <SubHeading>
          Scenario 2: Increasing Exposure with Maximum Leverage
        </SubHeading>

        <Paragraph>
          The results change substantially when the
          trader uses the additional leverage to open
          larger positions.
          Market exposure increases, and relatively
          small price movements can consume a
          significant portion of account equity.
        </Paragraph>

        <HighExposureTable />

        <WarningBox title="1:500 Leverage Does Not Increase Your Ability to Absorb Losses">
          With theoretical exposure of $500,000 and
          account equity of $1,000, an adverse price
          movement of just 0.2% would mathematically
          equal the entire account equity before costs.
          Forced liquidation may occur sooner, while
          price gaps can prevent execution at the
          expected closing price.
        </WarningBox>

        <Paragraph>
          No leverage ratio is universally safe.
          A trader with a highly leveraged account
          may maintain relatively small positions,
          while a trader with lower available leverage
          can still create excessive risk by committing
          too much of their equity.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="account-liquidation"
        eyebrow="Trading Capital Losses"
        title="How Can High Leverage Wipe Out a Forex Trading Account?"
      >
        <Paragraph>
          Losing most or all of a trading account does
          not necessarily require a major market crash.
          When position sizes are excessive relative
          to account equity, a single adverse movement
          or a series of losses can substantially
          deplete trading capital.
        </Paragraph>

        <Paragraph>
          Problems may become more severe when traders
          increase position sizes after losses or add
          additional exposure in an attempt to recover
          money quickly.
          These actions can accelerate the decline in
          equity and increase liquidation risk.
        </Paragraph>

        <LossRecoveryChart />

        <Paragraph>
          If a trader loses 50% of a $1,000 account,
          only $500 remains.
          Returning to the original account value
          requires a further $500 in profits, equivalent
          to a 100% return on the remaining capital.
          This calculation excludes trading costs.
        </Paragraph>

        <SubHeading>
          Can You Lose More Than Your Initial Deposit?
        </SubHeading>

        <Paragraph>
          Losses may exceed available account equity
          under certain conditions, particularly
          during sharp market movements and price
          gaps that prevent positions from being
          closed at expected prices.
        </Paragraph>

        <Paragraph>
          Some trading accounts provide negative
          balance protection, subject to specific
          conditions. However, this protection is not
          universally available across every financial
          product, brokerage entity or jurisdiction.
        </Paragraph>

        <Paragraph>
          Negative balance protection should not be
          confused with protection against losing your
          deposited funds.
          Review the applicable client agreement and
          use our{" "}
          <InternalLink href={LINKS.licenses}>
            forex broker regulatory licence directory
          </InternalLink>{" "}
          to identify the legal entity responsible
          for your trading account.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="margin-call-stop-out"
        eyebrow="Margin Trading and Liquidation"
        title="How Does High Leverage Affect Margin Calls and Stop Out Levels?"
      >
        <Paragraph>
          Margin is the amount of account funds required
          to support an open trading position.
          As unrealized losses accumulate, account
          equity declines, which can reduce the margin
          level toward thresholds established by the
          broker.
        </Paragraph>

        <Paragraph>
          A margin call may act as a warning or
          indicate that an account has reached a
          specified margin threshold.
          Stop out refers to the level at which
          the broker may begin closing positions
          automatically under the applicable account
          conditions.
        </Paragraph>

        <MarginLevelExample />

        <Paragraph>
          In the example above, a $50,000 position
          with available leverage of 1:100 requires
          $500 in margin.
          After a theoretical loss of $750, account
          equity falls to $250, producing a margin
          level of 50%, assuming used margin remains
          unchanged.
        </Paragraph>

        <Paragraph>
          If the hypothetical account has a 50%
          stop out threshold, forced liquidation may
          begin at this stage rather than waiting
          until account equity reaches zero.
        </Paragraph>

        <Note title="A Margin Call Does Not Guarantee Additional Time">
          Market prices can change quickly enough
          to trigger forced liquidation before a
          trader has a practical opportunity to
          deposit funds or modify positions.
          Notification and liquidation procedures
          vary by broker and account.
        </Note>

        <Paragraph>
          Read our detailed explanation of{" "}
          <InternalLink href={LINKS.marginCall}>
            margin calls and stop out levels
          </InternalLink>{" "}
          or use the{" "}
          <InternalLink href={LINKS.marginCalculator}>
            forex margin calculator
          </InternalLink>{" "}
          to estimate the margin requirements of
          a prospective trade.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="gold-forex-news"
        eyebrow="Forex and Gold Trading Risk"
        title="High Leverage Risks in Gold, Forex and News Trading"
      >
        <Paragraph>
          The impact of leveraged trading varies
          according to the underlying asset, contract
          specifications, position size and market
          volatility.
          Comparing lot sizes alone is not sufficient
          to establish whether a forex, gold or index
          position carries greater financial risk.
        </Paragraph>

        <MarketRiskExamples />

        <SubHeading>
          Risks of High Leverage During Economic News
        </SubHeading>

        <Paragraph>
          Market prices may move rapidly following
          inflation reports, US employment data,
          central bank announcements and interest rate
          decisions.
          These conditions may also involve wider spreads,
          reduced liquidity and increased slippage.
        </Paragraph>

        <Paragraph>
          Excessively leveraged accounts are particularly
          sensitive to these conditions because even
          brief price fluctuations may generate
          substantial losses.
          A conventional stop-loss order may execute
          at a different price from the level originally
          selected by the trader.
        </Paragraph>

        <SubHeading>
          Leverage Risks Before Market Closures
        </SubHeading>

        <Paragraph>
          Price gaps may occur when financial markets
          reopen following weekends, holidays or other
          trading interruptions.
          Unexpected economic or geopolitical events
          during these periods may significantly affect
          open leveraged positions.
        </Paragraph>

        <Paragraph>
          International traders in the United Kingdom,
          Australia, Indonesia, Malaysia, Thailand,
          Singapore and other markets should also
          consider local trading hours and the timing
          of global economic announcements.
          A major market event may occur outside
          normal local business hours.
        </Paragraph>

        <Paragraph>
          Some brokers may adjust margin requirements
          around major announcements or market closures.
          Review the applicable account conditions
          and use our{" "}
          <InternalLink href={LINKS.marketHours}>
            global market trading hours tool
          </InternalLink>{" "}
          to check the relevant trading sessions
          in your local timezone.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="risk-management"
        eyebrow="Forex Risk Management"
        title="How to Choose Appropriate Leverage and Reduce Trading Risk"
      >
        <Paragraph>
          Selecting an appropriate level of leverage
          is not simply a matter of finding a particular
          ratio.
          Traders must consider account equity, the
          financial instrument, market conditions,
          position size and their capacity to absorb
          financial losses.
        </Paragraph>

        <Paragraph>
          A position-sizing calculation starts with
          the amount of capital that may be lost in
          a trade and the planned exit distance,
          rather than the maximum position that can
          be opened using available margin.
        </Paragraph>

        <PositionSizeExample />

        <Paragraph>
          In this hypothetical example, the planned
          loss is $10 from an account with $1,000
          in equity.
          Using a 50-pip stop-loss distance on EUR/USD,
          the calculated position size is 0.02 lots
          before spreads, commissions and execution
          differences.
        </Paragraph>

        <RiskManagementChecklist />

        <SubHeading>
          Does Lower Leverage Prevent Forex Losses?
        </SubHeading>

        <Paragraph>
          Lower available leverage cannot eliminate
          trading losses.
          However, it may restrict the ability to
          open exceptionally large positions relative
          to available capital.
          Traders remain exposed to market movements,
          execution costs and other financial risks.
        </Paragraph>

        <Paragraph>
          Opening several small positions does not
          necessarily reduce overall account risk.
          Combined exposure may still be substantial,
          particularly when different positions are
          affected by the same currency, financial
          instrument or economic factor.
        </Paragraph>

        <RiskToolsCTA />

        <WarningBox title="Do Not Rely Solely on Stop-Loss Orders">
          Conventional stop-loss orders do not guarantee
          execution at the selected price.
          Price gaps and slippage can increase realized
          losses beyond the planned amount.
          Consider overall market exposure and avoid
          trading with money you cannot afford to lose.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="broker-leverage-conditions"
        eyebrow="Forex Broker Trading Conditions"
        title="What Should You Check When Comparing Forex Broker Leverage?"
      >
        <Paragraph>
          Forex broker leverage and margin conditions
          may differ substantially between companies.
          They can also vary within the same brokerage
          group according to the financial instrument,
          account type, country of residence and
          contracting legal entity.
        </Paragraph>

        <Paragraph>
          Traders in the United Kingdom, Australia
          and South Africa may encounter different
          account conditions from traders in
          Indonesia, Malaysia, Vietnam, Thailand,
          the Philippines, Singapore, Kenya, Nigeria
          or Ghana, depending on the entity providing
          the financial service.
        </Paragraph>

        <Paragraph>
          Maximum advertised leverage should therefore
          not be the sole criterion for comparing
          forex brokers.
          Margin rules, stop out thresholds, financial
          regulation, execution conditions and client
          protection arrangements should also be
          examined.
        </Paragraph>

        <BrokerConditionsChecklist />

        <FeaturedBrokerCards brokers={brokers} />

        <Paragraph>
          The broker profiles above provide a starting
          point for examining account features and
          trading conditions.
          Always confirm the current terms available
          to your specific account rather than relying
          on a general leverage figure advertised by
          an international brokerage group.
        </Paragraph>

        <Paragraph>
          Broker Alarab also provides a{" "}
          <InternalLink href={LINKS.compareAccounts}>
            forex trading account comparison tool
          </InternalLink>{" "}
          and a comprehensive guide on{" "}
          <InternalLink href={LINKS.chooseBroker}>
            how to choose the best forex broker
          </InternalLink>
          .
        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
          <PanelHeader title="Broker Alarab's Conclusion">
            <ShieldCheck
              size={23}
              className="shrink-0 text-[#b8d8ff]"
            />
          </PanelHeader>

          <div className="p-3.5 sm:p-5">
            <div className="text-[13px] font-black leading-7 text-[#102747] sm:text-[16px]">
              Leverage is a margin mechanism,
              not a guarantee of trading profits.
            </div>

            <div className="mt-2 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
              A primary source of leveraged trading risk
              is the relationship between actual market
              exposure and current account equity.
              The greater the effective exposure,
              the more sensitive an account becomes
              to adverse price movements.
            </div>

            <div className="mt-3 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
              Understanding effective leverage, margin
              requirements, contract sizes and
              liquidation thresholds can help traders
              evaluate risk more realistically instead
              of focusing exclusively on the maximum
              positions permitted by their accounts.
            </div>

            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <div className="flex items-start gap-2">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-[#14876b]"
                />

                <div className="text-[12px] font-bold leading-7 text-emerald-900 sm:text-[13px]">
                  Understanding potential losses and
                  preserving trading capital matter
                  more than finding the highest
                  available leverage.
                </div>
              </div>
            </div>
          </div>
        </div>
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="High Leverage FAQ"
        title="Frequently Asked Questions About Forex Leverage Risks"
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

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <ShieldAlert
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px] sm:leading-7">
            <strong>Risk Warning: </strong>

            Trading forex and contracts for difference
            using leverage involves significant financial
            risk and may result in the loss of some or
            all invested capital. Depending on the
            product and applicable protections, losses
            may exceed the initial deposit.
            All calculations presented in this article
            are hypothetical educational examples and
            do not constitute investment advice or
            guarantee future trading results.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */