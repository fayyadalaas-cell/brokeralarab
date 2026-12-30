import type { ReactNode } from "react";
import Link from "next/link";

import {
  Calculator,
  Hash,
  Scale,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Coins,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  Layers3,
  Target,
  Monitor,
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

const SLUG = "what-is-pip-in-forex";

const CATEGORY = "Trading Education";

const CATEGORY_HREF = "/en/learn-trading";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "What Is a Pip in Forex and How Do You Calculate Its Value?",

  seoTitle: "What Is a Pip in Forex? How to Calculate Pip Value",

  shortTitle: "Pips in Forex Trading",

  description:
    "Learn what a pip means in forex, how to calculate pip value by currency pair and lot size, and how pips affect trading profits, losses, spreads and position sizing, with practical examples.",

  subcategory: CATEGORY,

  articleType: "Forex Trading Education Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-30",

  modified: "2026-12-30",

  heroAlt:
    "Forex pip value calculation showing currency price movements, decimal places, position sizes and financial trading charts",

  heroCaption:
    "A pip measures currency price movements, while its monetary value depends on position size, the currency pair and account currency.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/en/learn-trading",

  pipCalculator: "/en/tools/pip-calculator",

  lotCalculator: "/en/tools/lot-size-calculator",

  riskCalculator: "/en/tools/risk-calculator",

  profitCalculator: "/en/tools/profit-calculator",

  riskManagement:
    "/en/articles/forex-risk-money-management",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  spread:
    "/en/articles/fixed-vs-variable-spread",

  slippage:
    "/en/articles/forex-slippage",

  balanceMargin:
    "/en/articles/forex-balance-vs-free-margin",

  centAccounts:
    "/en/articles/forex-cent-accounts",

  goldProfit:
    "/en/articles/gold-trading-profit-loss-calculation",

  goldSpread:
    "/en/articles/gold-spread-trading-costs",

  technicalAnalysis:
    "/en/articles/what-is-technical-analysis",

  platforms:
    "/en/articles/mt5-vs-ctrader",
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
    "Forex Pips",
    "Pip Value",
    "Pipette",
    "Forex Trading",
    "Lot Size",
    "Position Sizing",
    "Forex Calculations",
    "Trading Risk Management",
    "Gold Trading",
  ],

  keywords: [
    "what is a pip in forex",
    "what are pips in forex trading",
    "how to calculate pip value",
    "forex pip calculation",
    "pip value formula",
    "how much is one pip worth",
    "pip value by lot size",
    "difference between pip and point",
    "pip vs pipette",
    "how to count pips in forex",
    "how much is 100 pips",
    "how much is a pip worth in dollars",
    "EUR USD pip value",
    "USD JPY pip value",
    "gold pip calculation",
    "XAUUSD pip value",
    "forex pip calculator",
    "forex lot size and pip value",
    "pip value and leverage",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Pip",
    },
    {
      "@type": "Thing",
      name: "Pip Value",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Forex Lot Size",
    },
    {
      "@type": "Thing",
      name: "Position Sizing",
    },
    {
      "@type": "Thing",
      name: "Trading Risk Management",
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
    id: "what-is-pip",
    label: "What Is a Pip in Forex?",
  },
  {
    id: "reading-pips",
    label: "How to Read Pips in Currency Quotes",
  },
  {
    id: "pip-vs-point",
    label: "Pip vs Pipette vs Point vs Tick",
  },
  {
    id: "calculate-pips",
    label: "How to Calculate Pips",
  },
  {
    id: "pip-value",
    label: "How to Calculate Pip Value",
  },
  {
    id: "pip-value-by-lot",
    label: "Pip Value by Forex Lot Size",
  },
  {
    id: "currency-pair-examples",
    label: "Pip Value Calculation Examples",
  },
  {
    id: "gold-pips",
    label: "How to Calculate Pips in Gold",
  },
  {
    id: "spread-and-leverage",
    label: "Pips, Spreads and Leverage",
  },
  {
    id: "profit-loss",
    label: "Calculating Forex Profit and Loss",
  },
  {
    id: "risk-management",
    label: "Pip Value and Risk Management",
  },
  {
    id: "common-mistakes",
    label: "Common Pip Calculation Mistakes",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   FAQ
========================================================= */

const FAQS = [
  {
    question: "How much is one pip worth in forex?",
    answer:
      "For EUR/USD in a USD-denominated account, one pip is worth $10 for a standard lot of 100,000 units, $1 for a mini lot of 10,000 units and $0.10 for a micro lot of 1,000 units. Other currency pairs may require a currency conversion.",
  },
  {
    question: "How much is 100 pips worth in dollars?",
    answer:
      "A movement of 100 pips in EUR/USD is worth $1,000 for a standard lot, $100 for a mini lot and $10 for a micro lot. These figures assume a USD account and exclude additional trading costs.",
  },
  {
    question: "How many points are in one pip?",
    answer:
      "On a typical five-decimal forex quote, one standard pip equals 10 platform points. The same relationship normally applies to three-decimal JPY quotes. On four-decimal quotes, one platform point may equal one full pip.",
  },
  {
    question: "Is pip value the same for every forex pair?",
    answer:
      "No. Pip value depends on position size, pip size, quote currency and account currency. For pairs that require currency conversion, the value expressed in the account currency can also fluctuate with exchange rates.",
  },
  {
    question: "Does leverage change pip value?",
    answer:
      "Leverage does not directly change pip value when position size remains constant. However, higher leverage may enable larger positions, indirectly increasing the monetary effect of each pip and the potential trading loss.",
  },
  {
    question: "How do you calculate pips in XAUUSD?",
    answer:
      "Gold pip conventions vary between brokers and trading platforms. Divide the price movement by the relevant price increment, and calculate its monetary impact using the actual contract size, trade volume and account currency.",
  },
  {
    question: "How much is a pip worth on a 0.01 lot?",
    answer:
      "For EUR/USD, a 0.01 standard lot represents 1,000 units of the base currency. Each pip is therefore worth $0.10 in a USD account, assuming standard contract specifications.",
  },
  {
    question: "How do I check pip and tick values on MT4 or MT5?",
    answer:
      "Open Market Watch, right-click the instrument and select Specification. Review the contract size, displayed decimal places, tick size and tick value where available. Contract specifications may vary between brokers.",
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
   REUSABLE COMPONENTS
========================================================= */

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

function Num({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap tabular-nums ${className}`}
    >
      {children}
    </span>
  );
}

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
    <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3.5 sm:px-5 sm:py-4">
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
            {headers.map((header, index) => (
              <th
                key={header}
                scope="col"
                className={`break-words px-2.5 py-3.5 !text-[12px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
                  index === 0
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
              className="border-t border-slate-200 even:bg-slate-50/80"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`break-words px-2.5 py-3.5 align-middle !text-[12px] leading-6 text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    columnIndex === 0
                      ? "!text-left font-bold"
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

function Formula({
  title,
  expression,
  example,
}: {
  title: string;
  expression: string;
  example?: string;
}) {
  return (
    <div className="my-5 rounded-xl border border-[#dce5ed] bg-[#edf4fb] p-4 text-center sm:p-6">
      <div className="text-[12px] font-bold text-[#176ac8] sm:text-sm">
        {title}
      </div>

      <div className="mt-3 text-[15px] font-black leading-8 text-[#102747] sm:text-xl">
        {expression}
      </div>

      {example && (
        <div className="mt-4 rounded-lg border border-[#dce5ed] bg-white px-3 py-3">
          <div
            dir="ltr"
            className="break-words text-[15px] font-black leading-7 text-emerald-700 tabular-nums sm:text-xl"
          >
            {example}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   PIP DECIMAL VISUAL
========================================================= */

function DecimalCard({
  pair,
  prefix,
  pipDigit,
  fractionalDigit,
  pipSize,
  example,
}: {
  pair: string;
  prefix: string;
  pipDigit: string;
  fractionalDigit: string;
  pipSize: string;
  example: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="text-center">
        <span className="rounded-md bg-[#eaf2fb] px-3 py-1.5 text-sm font-black text-[#176ac8]">
          {pair}
        </span>
      </div>

      <div
        dir="ltr"
        className="mt-7 flex items-baseline justify-center gap-[2px] whitespace-nowrap text-[30px] font-black tracking-tight text-[#102747] tabular-nums sm:text-[46px]"
      >
        <span>{prefix}</span>

        <span className="rounded-md bg-emerald-50 px-1.5 text-emerald-700">
          {pipDigit}
        </span>

        <span className="rounded-md bg-amber-50 px-1.5 text-amber-600">
          {fractionalDigit}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-emerald-50 px-2 py-3 text-center">
          <div className="text-xs font-bold text-emerald-700">
            Standard Pip
          </div>

          <div className="mt-1 text-base font-black text-emerald-800">
            <Num>{pipSize}</Num>
          </div>
        </div>

        <div className="rounded-lg bg-amber-50 px-2 py-3 text-center">
          <div className="text-xs font-bold text-amber-700">
            Pipette
          </div>

          <div className="mt-1 text-sm font-black text-amber-800">
            1/10 Pip
          </div>
        </div>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-4 text-center">
        <div
          dir="ltr"
          className="text-sm font-bold text-[#102747] sm:text-base"
        >
          {example}
        </div>

        <div className="mt-1 text-xs text-slate-500">
          A one-pip price movement
        </div>
      </div>
    </div>
  );
}

function PipDecimalVisual() {
  return (
    <Panel
      title="Identifying Pips in Forex Price Quotes"
      icon={<Hash size={22} />}
      footnote="The green digit identifies the standard pip position. The gold digit represents a fractional pip, or pipette."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <DecimalCard
          pair="EUR/USD"
          prefix="1.084"
          pipDigit="5"
          fractionalDigit="7"
          pipSize="0.0001"
          example="1.08457 → 1.08467"
        />

        <DecimalCard
          pair="USD/JPY"
          prefix="150.2"
          pipDigit="5"
          fractionalDigit="4"
          pipSize="0.01"
          example="150.254 → 150.264"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-600 sm:text-sm">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-emerald-600" />
          Standard Pip
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-amber-500" />
          Fractional Pip
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      label: "Pip Size for Most Currency Pairs",
      value: "0.0001",
      color: "text-[#176ac8]",
    },
    {
      label: "Pip Size for JPY Pairs",
      value: "0.01",
      color: "text-[#176ac8]",
    },
    {
      label: "Pipettes in One Pip",
      value: "10",
      color: "text-amber-600",
    },
    {
      label: "EUR/USD Pip Value per Standard Lot",
      value: "$10",
      color: "text-emerald-700",
    },
  ];

  return (
    <Panel
      title="Forex Pips at a Glance"
      icon={<CheckCircle2 size={22} />}
      footnote="The monetary example assumes EUR/USD, a USD-denominated account and a standard contract size of 100,000 currency units."
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex min-h-[108px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-2 py-4 text-center"
          >
            <div
              dir="ltr"
              className={`text-2xl font-black tabular-nums sm:text-[30px] ${item.color}`}
            >
              {item.value}
            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-[13px]">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE MOVEMENT EXAMPLES
========================================================= */

function MovementExamples() {
  return (
    <Panel
      title="Examples of Forex Price Movements in Pips"
      icon={<TrendingUp size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 font-black text-emerald-700">
            <TrendingUp size={20} />
            Rising Price
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-slate-50 p-3 text-center">
              <div className="text-xs text-slate-500">
                Initial Price
              </div>

              <div className="mt-2 font-black text-[#102747]">
                <Num>1.0850</Num>
              </div>
            </div>

            <div className="rounded-lg bg-emerald-50 p-3 text-center">
              <div className="text-xs text-emerald-700">
                Final Price
              </div>

              <div className="mt-2 font-black text-emerald-700">
                <Num>1.0900</Num>
              </div>
            </div>
          </div>

          <div className="mt-4 h-2 rounded-full bg-emerald-100">
            <div className="h-full w-[85%] rounded-full bg-emerald-600" />
          </div>

          <div className="mt-4 text-center text-2xl font-black text-emerald-700">
            +50 Pips
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 font-black text-red-600">
            <TrendingDown size={20} />
            Falling Price
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-slate-50 p-3 text-center">
              <div className="text-xs text-slate-500">
                Initial Price
              </div>

              <div className="mt-2 font-black text-[#102747]">
                <Num>1.0850</Num>
              </div>
            </div>

            <div className="rounded-lg bg-red-50 p-3 text-center">
              <div className="text-xs text-red-600">
                Final Price
              </div>

              <div className="mt-2 font-black text-red-600">
                <Num>1.0800</Num>
              </div>
            </div>
          </div>

          <div className="mt-4 h-2 rounded-full bg-red-100">
            <div className="h-full w-[85%] rounded-full bg-red-500" />
          </div>

          <div className="mt-4 text-center text-2xl font-black text-red-600">
            -50 Pips
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   PIP VALUE BY LOT SIZE
========================================================= */

const LOT_VALUES = [
  { lot: "0.01", units: "1,000", value: "$0.10" },
  { lot: "0.05", units: "5,000", value: "$0.50" },
  { lot: "0.10", units: "10,000", value: "$1.00" },
  { lot: "0.20", units: "20,000", value: "$2.00" },
  { lot: "0.50", units: "50,000", value: "$5.00" },
  { lot: "1.00", units: "100,000", value: "$10.00" },
  { lot: "2.00", units: "200,000", value: "$20.00" },
];

function PipValueTable() {
  return (
    <Panel
      title="EUR/USD Pip Value by Lot Size"
      icon={<DollarSign size={22} />}
      footnote="Values assume a USD-denominated account and a standard forex lot containing 100,000 units of the base currency."
    >
      <DataTable
        headers={[
          "Lot Size",
          "Currency Units",
          "Pip Value",
        ]}
        rows={LOT_VALUES.map((item) => [
          <Num key="lot">{item.lot}</Num>,

          <Num key="units">{item.units}</Num>,

          <Num
            key="value"
            className="font-black text-emerald-700"
          >
            {item.value}
          </Num>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   CURRENCY PAIR COMPARISON
========================================================= */

const PAIR_VALUES = [
  {
    pair: "EUR/USD",
    pip: "0.0001",
    quote: "10 USD",
    usd: "$10.00",
  },
  {
    pair: "GBP/USD",
    pip: "0.0001",
    quote: "10 USD",
    usd: "$10.00",
  },
  {
    pair: "USD/JPY",
    pip: "0.01",
    quote: "1,000 JPY",
    usd: "$6.67",
  },
  {
    pair: "USD/CAD",
    pip: "0.0001",
    quote: "10 CAD",
    usd: "$7.41",
  },
  {
    pair: "EUR/GBP",
    pip: "0.0001",
    quote: "10 GBP",
    usd: "$12.50",
  },
];

function CurrencyPairTable() {
  return (
    <Panel
      title="Pip Value Comparison Across Forex Pairs"
      icon={<Scale size={22} />}
      footnote="Illustrative exchange rates: USD/JPY = 150.00, USD/CAD = 1.3500 and GBP/USD = 1.2500. These are hypothetical rates, not live market prices. All examples use one standard lot and a USD account."
    >
      <DataTable
        headers={[
          "Currency Pair",
          "Pip Size",
          "Quote Currency",
          "Value in USD",
        ]}
        rows={PAIR_VALUES.map((item) => [
          <Num key="pair">{item.pair}</Num>,

          <Num key="pip">{item.pip}</Num>,

          <Num key="quote">{item.quote}</Num>,

          <Num
            key="usd"
            className="font-black text-[#176ac8]"
          >
            {item.usd}
          </Num>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   TRADING CALCULATOR LINKS
========================================================= */

function TradingTools() {
  const tools = [
    {
      title: "Pip Value Calculator",
      description:
        "Calculate the monetary value of a pip for different currency pairs and position sizes.",
      href: LINKS.pipCalculator,
      icon: <Calculator size={23} />,
    },
    {
      title: "Lot Size Calculator",
      description:
        "Calculate position size based on price distance and a specified risk amount.",
      href: LINKS.lotCalculator,
      icon: <Layers3 size={23} />,
    },
    {
      title: "Profit and Loss Calculator",
      description:
        "Estimate the monetary impact of potential market price movements.",
      href: LINKS.profitCalculator,
      icon: <DollarSign size={23} />,
    },
  ];

  return (
    <Panel
      title="Broker Alarab Trading Calculators"
      icon={<Calculator size={22} />}
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#176ac8] hover:shadow-sm lg:flex-col lg:items-start"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
              {tool.icon}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-sm font-black text-[#102747] sm:text-base">
                {tool.title}
              </div>

              <div className="mt-1 text-xs leading-6 text-slate-500">
                {tool.description}
              </div>
            </div>

            <div className="shrink-0 text-[#176ac8]">
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </div>
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD TRADING EXAMPLE
========================================================= */

function GoldExample() {
  const stats = [
    {
      label: "Contract Size per Lot",
      value: "100 oz",
    },
    {
      label: "Trade Volume",
      value: "0.10 Lot",
    },
    {
      label: "Total Position",
      value: "10 oz",
    },
    {
      label: "Price Movement",
      value: "$2.00",
    },
  ];

  return (
    <Panel
      title="Practical Gold Price Movement Calculation"
      icon={<Coins size={22} />}
      footnote="This example assumes a linear gold contract containing 100 troy ounces per standard lot and a USD account. Trading costs are excluded."
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="text-lg font-black text-[#102747] sm:text-2xl">
              {item.value}
            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-xs">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <div className="text-xs text-slate-500">
            Buy Price
          </div>

          <div className="mt-2 text-xl font-black text-[#102747] sm:text-2xl">
            2600.00
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
          <div className="text-xs font-bold text-emerald-700">
            Closing Price
          </div>

          <div className="mt-2 text-xl font-black text-emerald-700 sm:text-2xl">
            2602.00
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center sm:p-6">
        <div className="text-sm font-bold text-emerald-700">
          Hypothetical Gross Profit
        </div>

        <div className="mt-2 text-2xl font-black text-emerald-700 sm:text-3xl">
          $2 × 10 = $20
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   PROFIT AND LOSS EXAMPLE
========================================================= */

const PROFIT_VALUES = [
  {
    lot: "0.01",
    pip: "$0.10",
    profit: "+$10",
    loss: "-$10",
  },
  {
    lot: "0.10",
    pip: "$1.00",
    profit: "+$100",
    loss: "-$100",
  },
  {
    lot: "0.50",
    pip: "$5.00",
    profit: "+$500",
    loss: "-$500",
  },
  {
    lot: "1.00",
    pip: "$10.00",
    profit: "+$1,000",
    loss: "-$1,000",
  },
];

function ProfitLossExample() {
  return (
    <Panel
      title="Monetary Impact of a 100-Pip Movement"
      icon={<DollarSign size={22} />}
      footnote="Calculations assume EUR/USD and a USD-denominated account. Profits and losses represent movements in favour of or against the position, before additional trading costs."
    >
      <DataTable
        headers={[
          "Lot Size",
          "Pip Value",
          "100-Pip Profit",
          "100-Pip Loss",
        ]}
        rows={PROFIT_VALUES.map((item) => [
          <Num key="lot">{item.lot}</Num>,

          <Num key="pip">{item.pip}</Num>,

          <Num
            key="profit"
            className="font-black text-emerald-700"
          >
            {item.profit}
          </Num>,

          <Num
            key="loss"
            className="font-black text-red-600"
          >
            {item.loss}
          </Num>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   RISK MANAGEMENT EXAMPLE
========================================================= */

function RiskExample() {
  const items = [
    {
      label: "Hypothetical Account Balance",
      value: "$5,000",
    },
    {
      label: "Illustrative Risk Percentage",
      value: "1%",
    },
    {
      label: "Defined Risk Amount",
      value: "$50",
    },
    {
      label: "Stop-Loss Distance",
      value: "25 Pips",
    },
  ];

  return (
    <Panel
      title="Position Sizing Using Pip Value"
      icon={<ShieldCheck size={22} />}
      footnote="Educational example using EUR/USD and a USD account. The assumed risk percentage is illustrative, not a recommendation. Actual losses may exceed the calculated amount."
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-4"
          >
            <div className="text-lg font-black text-[#102747] sm:text-2xl">
              {item.value}
            </div>

            <div className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-xs">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-[#dce5ed] bg-[#eaf2fb] p-4 text-center">
          <div className="text-sm font-bold text-[#176ac8]">
            Required Pip Value
          </div>

          <div className="mt-3 text-xl font-black text-[#102747] sm:text-2xl">
            $50 ÷ 25 = $2
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
          <div className="text-sm font-bold text-emerald-700">
            Theoretical Position Size
          </div>

          <div className="mt-3 text-xl font-black text-emerald-700 sm:text-2xl">
            $2 ÷ $10 = 0.20 Lot
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMON MISTAKES
========================================================= */

function CommonMistakes() {
  const mistakes = [
    {
      title: "Confusing Pips with Platform Points",
      description:
        "Treating every movement in the final displayed decimal place as a full pip instead of a fractional pip.",
    },
    {
      title: "Assuming Every Pip Is Worth $10",
      description:
        "Applying the standard EUR/USD example to every currency pair and ignoring the quote currency.",
    },
    {
      title: "Ignoring Account Currency",
      description:
        "Using a pip value expressed in the quote currency without converting it into the trading account currency.",
    },
    {
      title: "Applying Forex Rules to Gold and Indices",
      description:
        "Assuming that metals, indices and other CFDs use the same pip and contract specifications as currencies.",
    },
    {
      title: "Confusing Leverage with Pip Value",
      description:
        "Assuming that a change in leverage automatically changes the value of a pip without changing position size.",
    },
    {
      title: "Ignoring Execution and Trading Costs",
      description:
        "Overlooking actual execution prices, commissions, overnight financing and slippage when calculating results.",
    },
  ];

  return (
    <Panel
      title="Common Errors When Calculating Forex Pips"
      icon={<AlertTriangle size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {mistakes.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
              <AlertTriangle size={19} />
            </div>

            <div className="min-w-0">
              <div className="text-sm font-black leading-6 text-[#102747] sm:text-base">
                {item.title}
              </div>

              <div className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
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
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title: "Forex Risk and Money Management",
      description:
        "Understand position sizing, risk exposure and capital management.",
      href: LINKS.riskManagement,
    },
    {
      title: "The Risks of High Leverage in Trading",
      description:
        "Learn how leverage affects margin requirements and market exposure.",
      href: LINKS.leverage,
    },
    {
      title: "Fixed vs Variable Spreads",
      description:
        "Understand forex pricing and the different types of trading spreads.",
      href: LINKS.spread,
    },
    {
      title: "How to Calculate Gold Trading Profit and Loss",
      description:
        "Learn how contract sizes and price movements affect gold trading results.",
      href: LINKS.goldProfit,
    },
  ];

  return (
    <Panel
      title="Related Trading Education Guides"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {articles.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#176ac8]"
          >
            <div className="min-w-0 flex-1">
              <div className="text-sm font-black leading-6 text-[#102747] group-hover:text-[#176ac8]">
                {item.title}
              </div>

              <div className="mt-1 text-xs leading-6 text-slate-500">
                {item.description}
              </div>
            </div>

            <ArrowRight
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default function PipInForexEnglishPage() {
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
          <ArticleStructuredData config={ARTICLE_SEO} />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(FAQ_SCHEMA).replace(
                /</g,
                "\\u003c"
              ),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            A <Strong>pip in forex</Strong> is a
            standard unit used to measure changes
            in currency exchange rates. For most
            currency pairs, one pip represents
            a price movement of <Num>0.0001</Num>.
            For pairs quoted in Japanese yen,
            one pip normally represents{" "}
            <Num>0.01</Num>.
          </Paragraph>

          <Paragraph>
            For example, if EUR/USD rises from
            1.0850 to 1.0900, the currency pair
            has moved 50 pips. Whether that move
            represents $5, $50 or $500 depends
            on the size of the trading position
            and its pip value.
          </Paragraph>

          <Paragraph>
            Understanding pips is essential for
            interpreting forex quotes, measuring
            spreads, estimating trade outcomes and
            calculating risk exposure. This guide
            explains how to count pips and
            calculate their monetary value, with
            practical examples covering major
            currency pairs, JPY pairs and gold.
          </Paragraph>
        </>
      }
    >
      <QuickSummary />

      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-pip"
        eyebrow="Forex Trading Fundamentals"
        title="What Is a Pip in Forex Trading?"
      >
        <Paragraph>
          A pip, commonly expanded as Percentage
          in Point, is the conventional unit for
          describing price changes in the foreign
          exchange market. It provides a consistent
          way to communicate relatively small
          movements in exchange rates.
        </Paragraph>

        <Paragraph>
          Rather than describing an increase in
          EUR/USD as a movement of 0.0030,
          forex traders would typically express
          that movement as 30 pips. The same
          terminology is widely used when
          discussing spreads, stop-loss distances
          and price targets.
        </Paragraph>

        <Paragraph>
          It is important to distinguish{" "}
          <Strong>pip size</Strong>, which measures
          the price increment, from{" "}
          <Strong>pip value</Strong>, which measures
          the financial impact of that increment
          on a particular position.
        </Paragraph>

        <Note
          title="A Pip Is Not a Fixed Dollar Amount"
          tone="blue"
        >
          Two traders can experience the same
          50-pip market movement but record
          different monetary outcomes because
          their position sizes differ. Pips
          describe price movement, while pip
          value converts that movement into
          money.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="reading-pips"
        eyebrow="Understanding Currency Quotes"
        title="How to Read Pips in Forex Prices"
      >
        <Paragraph>
          Most forex pairs use the fourth decimal
          place to identify a standard pip. This
          applies to pairs such as EUR/USD,
          GBP/USD and AUD/USD. Pairs quoted in
          Japanese yen generally use the second
          decimal place instead.
        </Paragraph>

        <Paragraph>
          Many modern trading platforms display
          fractional pricing, using five decimals
          for most currency pairs and three
          decimals for JPY pairs. The additional
          digit allows smaller price changes to
          be displayed.
        </Paragraph>

        <PipDecimalVisual />

        <Paragraph>
          In the EUR/USD quote 1.08457, the
          digit 5 occupies the standard pip
          position. The final digit 7 represents
          seven-tenths of a pip.
        </Paragraph>

        <Paragraph>
          In the USD/JPY quote 150.254, the
          standard pip position is the second
          decimal place, while the final digit
          represents a fractional pip.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="pip-vs-point"
        eyebrow="Price Measurement Terminology"
        title="What Is the Difference Between a Pip, Pipette, Point and Tick?"
      >
        <Paragraph>
          These terms are closely related, but
          they are not always interchangeable.
          Their meanings become particularly
          important when reading platform
          specifications or entering trading
          parameters measured in points.
        </Paragraph>

        <Panel
          title="Pip vs Pipette vs Point vs Tick"
          icon={<Scale size={22} />}
        >
          <DataTable
            headers={[
              "Term",
              "Definition",
              "EUR/USD Example",
            ]}
            rows={[
              [
                "Pip",
                "Standard forex price increment",
                <Num key="value">0.0001</Num>,
              ],
              [
                "Pipette",
                "One-tenth of a standard pip",
                <Num key="value">0.00001</Num>,
              ],
              [
                "Point",
                "Platform-defined price unit",
                <Num key="value">0.00001</Num>,
              ],
              [
                "Tick Size",
                "Minimum permitted price increment",
                "Instrument-specific",
              ],
              [
                "Tick Value",
                "Monetary value of a tick movement",
                "Contract-dependent",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          On a typical five-decimal EUR/USD
          quote in MetaTrader, 10 platform
          points equal one standard pip. On
          four-decimal pricing, one point may
          instead equal one pip.
        </Paragraph>

        <Formula
          title="Fractional Forex Pricing"
          expression="One Standard Pip = Ten Fractional Pips"
          example="1 Pip = 10 Pipettes"
        />

        <Paragraph>
          The distinction between point size
          and tick size also matters for
          non-forex instruments. The smallest
          permitted trading increment can differ
          from the smallest displayed decimal
          unit, depending on the contract.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="calculate-pips"
        eyebrow="Forex Price Calculations"
        title="How to Calculate Pips in Forex"
      >
        <Paragraph>
          To calculate the number of pips
          between two exchange rates, determine
          the price difference and divide it
          by the standard pip size of the
          relevant currency pair.
        </Paragraph>

        <Formula
          title="Forex Pip Calculation Formula"
          expression="Number of Pips = Absolute Price Difference ÷ Pip Size"
        />

        <MovementExamples />

        <SubHeading>
          Example 1: Calculating Pips in EUR/USD
        </SubHeading>

        <Paragraph>
          Suppose EUR/USD rises from 1.0850
          to 1.0900. The price difference is
          0.0050. Dividing this difference by
          the standard EUR/USD pip size of
          0.0001 gives a movement of 50 pips.
        </Paragraph>

        <Formula
          title="EUR/USD Price Movement"
          expression="Price Difference ÷ Pip Size"
          example="0.0050 ÷ 0.0001 = 50 Pips"
        />

        <SubHeading>
          Example 2: Calculating Pips in USD/JPY
        </SubHeading>

        <Paragraph>
          If USD/JPY moves from 150.20 to
          150.80, the price difference is
          0.60 yen. Since a standard pip for
          this pair is 0.01, the movement
          equals 60 pips.
        </Paragraph>

        <Formula
          title="USD/JPY Price Movement"
          expression="Price Difference ÷ Pip Size"
          example="0.60 ÷ 0.01 = 60 Pips"
        />

        <Paragraph>
          Counting pips measures the magnitude
          of a market movement. Determining
          whether it represents a profit or
          loss requires taking the trade
          direction into account. A rising
          market benefits a long position
          and works against a short position,
          before trading costs.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="pip-value"
        eyebrow="Forex Pip Value Formula"
        title="How to Calculate Pip Value in Forex"
      >
        <Paragraph>
          Pip value is the monetary impact
          of a one-pip movement on a trading
          position. Its calculation begins
          with the position size in units
          of the base currency and the pip
          size of the currency pair.
        </Paragraph>

        <Formula
          title="Pip Value in the Quote Currency"
          expression="Pip Value = Position Size in Units × Pip Size"
          example="100,000 × 0.0001 = 10 USD"
        />

        <Paragraph>
          A standard EUR/USD lot typically
          contains 100,000 euros. Multiplying
          100,000 by 0.0001 produces a pip
          value of 10 US dollars, because
          USD is the quote currency.
        </Paragraph>

        <Paragraph>
          If the trading account is denominated
          in the quote currency, no further
          conversion is needed. Otherwise,
          the result must be converted into
          the account currency using the
          appropriate exchange rate.
        </Paragraph>

        <Formula
          title="Converting Pip Value into Account Currency"
          expression="Account-Currency Pip Value = Quote-Currency Pip Value × Conversion Rate"
        />

        <Paragraph>
          Here, the conversion rate expresses
          how many units of the account
          currency correspond to one unit of
          the quote currency.
        </Paragraph>

        <Note
          title="When Does Pip Value Change?"
          tone="blue"
        >
          For EUR/USD in a USD account, pip
          value remains constant when position
          size and contract specifications stay
          unchanged. For pairs requiring an
          exchange-rate conversion, pip value
          in the account currency may fluctuate
          as exchange rates change.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="pip-value-by-lot"
        eyebrow="Forex Position Sizes"
        title="Forex Pip Value by Lot Size"
      >
        <Paragraph>
          Forex position size is commonly
          expressed in lots. A standard lot
          generally represents 100,000 units
          of the base currency, a mini lot
          represents 10,000 units, and a
          micro lot represents 1,000 units.
        </Paragraph>

        <Paragraph>
          Pip value increases proportionally
          with position size when other
          variables remain unchanged. Doubling
          the trade size therefore doubles
          the monetary impact of each pip.
        </Paragraph>

        <PipValueTable />

        <Paragraph>
          These conventions apply to standard
          forex contracts. Some account types,
          including certain{" "}
          <ArticleLink href={LINKS.centAccounts}>
            forex cent accounts
          </ArticleLink>
          , may use different contract sizes
          or display monetary values in cents.
          Checking the actual contract
          specifications is therefore essential.
        </Paragraph>

        <TradingTools />
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="currency-pair-examples"
        eyebrow="Practical Forex Calculations"
        title="Pip Value Calculation Examples for Different Currency Pairs"
      >
        <SubHeading>
          When USD Is the Quote Currency
        </SubHeading>

        <Paragraph>
          Pairs such as EUR/USD, GBP/USD
          and AUD/USD are quoted in US dollars.
          With a USD trading account, the
          pip value calculation is straightforward:
          a standard lot is typically worth
          $10 per pip, and a mini lot is
          worth $1 per pip.
        </Paragraph>

        <SubHeading>
          When USD Is the Base Currency
        </SubHeading>

        <Paragraph>
          For USD/CAD, a standard lot produces
          a pip value of 10 Canadian dollars.
          To express that value in US dollars,
          divide the amount by the USD/CAD
          exchange rate.
        </Paragraph>

        <Formula
          title="Assuming USD/CAD Trades at 1.3500"
          expression="USD Pip Value = CAD Pip Value ÷ USD/CAD"
          example="10 CAD ÷ 1.3500 ≈ $7.41"
        />

        <SubHeading>
          How to Calculate Pip Value for JPY Pairs
        </SubHeading>

        <Paragraph>
          The standard pip size for USD/JPY
          is 0.01. A position of 100,000
          US dollars therefore creates a
          pip value of 1,000 Japanese yen.
          At a hypothetical exchange rate
          of 150 yen per US dollar, the
          monetary value is approximately
          $6.67 per pip.
        </Paragraph>

        <Formula
          title="USD/JPY Pip Value Calculation"
          expression="JPY Pip Value ÷ USD/JPY Exchange Rate"
          example="1,000 JPY ÷ 150 ≈ $6.67"
        />

        <SubHeading>
          Calculating Pip Value for Cross-Currency Pairs
        </SubHeading>

        <Paragraph>
          Currency crosses do not contain the
          US dollar. For EUR/GBP, a standard
          lot produces a pip value of £10
          because pounds are the quote currency.
          In a USD-denominated account, that
          amount can be converted using GBP/USD.
        </Paragraph>

        <Formula
          title="Assuming GBP/USD Trades at 1.2500"
          expression="GBP Pip Value × GBP/USD Exchange Rate"
          example="10 GBP × 1.2500 = $12.50"
        />

        <CurrencyPairTable />

        <SubHeading>
          What If the Trading Account Uses Another Currency?
        </SubHeading>

        <Paragraph>
          A USD-denominated pip value must
          also be converted when the trading
          account uses euros, Malaysian
          ringgit, Singapore dollars or another
          currency. For example, a $10 pip
          value corresponds to approximately
          €9.09 when EUR/USD is 1.1000.
        </Paragraph>

        <Paragraph>
          The platform may use different
          conversion rates for profitable
          and losing positions, depending
          on available bid and ask prices.
          This can create small differences
          between manual estimates and
          displayed results.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="gold-pips"
        eyebrow="Gold and Metal Contracts"
        title="How to Calculate Pips in Gold (XAUUSD)"
      >
        <Paragraph>
          Gold CFDs operate under different
          contract specifications from standard
          forex pairs. Position size is usually
          based on a quantity of troy ounces,
          and brokers may use different pricing
          increments and pip conventions.
        </Paragraph>

        <Paragraph>
          Some traders describe a $0.01 gold
          price movement as a pip, while
          others use $0.10 as their reference.
          Therefore, a statement such as
          "gold moved 100 pips" is incomplete
          unless the underlying convention
          is specified.
        </Paragraph>

        <Paragraph>
          For a typical linear gold CFD,
          the most direct calculation is
          based on the change in price
          per ounce and the total quantity
          represented by the trade.
        </Paragraph>

        <Formula
          title="Gross Profit for a Long Gold Position"
          expression="Profit = Price Difference × Contract Size × Number of Lots"
          example="2.00 × 100 × 0.10 = $20"
        />

        <GoldExample />

        <Paragraph>
          In this example, a $2 price
          increase represents 200 increments
          of $0.01 or 20 increments of
          $0.10. The monetary result remains
          $20 because the actual price
          movement and trade quantity have
          not changed.
        </Paragraph>

        <Paragraph>
          For more detailed examples, see
          our guide to{" "}
          <ArticleLink href={LINKS.goldProfit}>
            calculating gold trading profit and loss
          </ArticleLink>{" "}
          and our explanation of{" "}
          <ArticleLink href={LINKS.goldSpread}>
            gold spreads and trading costs
          </ArticleLink>
          .
        </Paragraph>

        <Note
          title="Gold Pip Conventions Are Not Universal"
          tone="amber"
        >
          Always identify the actual contract
          size, tick size and tick value of
          a gold trading instrument. Applying
          a standard forex pip formula without
          checking these specifications may
          produce inaccurate results.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="spread-and-leverage"
        eyebrow="Trading Costs and Margin"
        title="How Pips Relate to Forex Spreads and Leverage"
      >
        <SubHeading>
          Measuring the Forex Spread in Pips
        </SubHeading>

        <Paragraph>
          The forex spread is the difference
          between the bid and ask prices.
          Dividing that difference by the
          pip size expresses the spread
          in standard pips.
        </Paragraph>

        <Panel
          title="EUR/USD Spread Calculation Example"
          icon={<Scale size={22} />}
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center sm:p-6">
              <div className="text-xs font-bold text-red-600 sm:text-sm">
                Bid Price
              </div>

              <div className="mt-2 text-xl font-black text-red-600 sm:text-3xl">
                1.08500
              </div>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center sm:p-6">
              <div className="text-xs font-bold text-emerald-700 sm:text-sm">
                Ask Price
              </div>

              <div className="mt-2 text-xl font-black text-emerald-700 sm:text-3xl">
                1.08515
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center">
            <div className="text-sm text-slate-600">
              Price Difference
            </div>

            <div className="mt-2 text-xl font-black text-[#102747] sm:text-2xl">
              0.00015 = 1.5 Pips
            </div>

            <div className="mt-3 text-sm font-bold text-[#176ac8]">
              Spread Cost per Standard Lot: $15
            </div>
          </div>
        </Panel>

        <Paragraph>
          A spread of 1.5 pips on a standard
          EUR/USD lot corresponds to $15
          at unchanged market quotes. A
          0.10-lot position would have an
          equivalent spread cost of $1.50.
          Commissions and other fees may
          apply separately.
        </Paragraph>

        <Paragraph>
          Our guide to{" "}
          <ArticleLink href={LINKS.spread}>
            fixed and variable forex spreads
          </ArticleLink>{" "}
          explains how pricing structures
          influence trading costs.
        </Paragraph>

        <SubHeading>
          Does Leverage Affect Pip Value?
        </SubHeading>

        <Paragraph>
          Leverage does not automatically
          increase pip value. A 0.10-lot
          EUR/USD position is worth $1
          per pip in a USD account whether
          the applicable leverage is 1:30,
          1:100 or 1:500.
        </Paragraph>

        <Paragraph>
          What changes is the margin required
          to maintain the position. Higher
          leverage may permit a larger
          position, which indirectly increases
          pip value and exposure to price
          movements.
        </Paragraph>

        <Paragraph>
          This distinction is central to
          understanding{" "}
          <ArticleLink href={LINKS.leverage}>
            high-leverage trading risks
          </ArticleLink>{" "}
          and the relationship between{" "}
          <ArticleLink href={LINKS.balanceMargin}>
            account balance, equity and free margin
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="profit-loss"
        eyebrow="Forex Trading Results"
        title="How to Calculate Forex Profit and Loss Using Pips"
      >
        <Paragraph>
          Once the signed number of pips
          and pip value are known, multiplying
          them gives the estimated gross
          monetary outcome. The sign must
          reflect whether the movement favours
          the position or moves against it.
        </Paragraph>

        <Formula
          title="Gross Forex Profit or Loss"
          expression="Gross P&L = Signed Pips × Pip Value"
          example="50 × $2 = $100"
        />

        <Paragraph>
          Suppose a trader opens a long
          EUR/USD position of 0.20 lots.
          If the execution price at exit
          is 50 pips above the execution
          price at entry, the gross profit
          is $100, assuming a USD account
          and standard contract specifications.
        </Paragraph>

        <SubHeading>
          How Much Is 100 Pips Worth?
        </SubHeading>

        <ProfitLossExample />

        <Paragraph>
          A 100-pip movement has no single
          monetary value. Its impact depends
          on the position size and the
          instrument being traded. Comparing
          results only in pips can therefore
          hide substantial differences in
          financial exposure.
        </Paragraph>

        <Paragraph>
          For currency pairs requiring
          conversion into the account
          currency, the final monetary
          outcome also depends on the
          applicable conversion rate.
          A pip value calculated before
          opening a position may not
          exactly match its value when
          the position is closed.
        </Paragraph>

        <Note
          title="Gross Profit vs Net Profit"
          tone="blue"
        >
          When calculations use actual entry
          and exit execution prices, the
          spread is generally already reflected
          in the price difference. It should
          not be deducted a second time.
          Additional commissions and financing
          charges must be considered when
          determining net results.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="risk-management"
        eyebrow="Position Sizing and Risk"
        title="Why Pip Value Matters for Forex Risk Management"
      >
        <Paragraph>
          Pip value connects a price-based
          stop-loss distance with the monetary
          amount exposed to that movement.
          For this reason, it is an
          important input in position-sizing
          calculations.
        </Paragraph>

        <Formula
          title="Theoretical Monetary Risk"
          expression="Risk Amount = Stop-Loss Distance in Pips × Pip Value"
          example="25 Pips × $2 = $50"
        />

        <RiskExample />

        <Paragraph>
          The example illustrates the relationship
          between position size and stop-loss
          distance. If the stop-loss distance
          doubles while the defined monetary
          risk remains unchanged, the required
          pip value falls by half.
        </Paragraph>

        <Paragraph>
          Position-sizing calculations can be
          explored using our{" "}
          <ArticleLink href={LINKS.riskCalculator}>
            forex risk calculator
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.lotCalculator}>
            lot size calculator
          </ArticleLink>
          . For a more detailed explanation,
          read our guide to{" "}
          <ArticleLink href={LINKS.riskManagement}>
            forex risk and money management
          </ArticleLink>
          .
        </Paragraph>

        <Note
          title="Calculated Risk Is Not a Guaranteed Maximum Loss"
          tone="amber"
        >
          Stop-loss orders may be executed
          at prices different from their
          specified levels during market
          gaps, insufficient liquidity or
          volatile conditions.{" "}
          <ArticleLink href={LINKS.slippage}>
            Forex slippage
          </ArticleLink>{" "}
          and additional trading costs can
          cause actual losses to exceed
          the theoretical calculation.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Trading Calculation Accuracy"
        title="Common Mistakes When Calculating Forex Pips"
      >
        <Paragraph>
          Many pip calculation errors arise
          from confusing price increments,
          assuming identical contract sizes
          or overlooking currency conversion.
          Even a small error in pip value
          can significantly distort the
          estimated financial exposure of
          a trading position.
        </Paragraph>

        <CommonMistakes />

        <SubHeading>
          How to Check Pip and Tick Specifications in MetaTrader
        </SubHeading>

        <Panel
          title="Checking Instrument Specifications on MT4 and MT5"
          icon={<Monitor size={22} />}
        >
          <div className="space-y-3">
            {[
              "Open the Market Watch window in the trading platform.",
              "Right-click the relevant currency pair or financial instrument.",
              "Select Specification to view the instrument details.",
              "Check the displayed decimal places and contract size.",
              "Review tick size and tick value where available.",
            ].map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-sm font-black text-[#176ac8]">
                  {index + 1}
                </span>

                <span className="text-sm leading-7 text-slate-700">
                  {step}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          The available specification fields
          depend on the platform, broker
          and financial instrument. Checking
          the actual symbol properties provides
          a more reliable basis for calculations
          than assuming all forex and CFD
          contracts follow the same conventions.
        </Paragraph>

        <div className="my-5 rounded-xl border border-[#dce5ed] bg-[#f4f7fa] p-4 sm:p-5">
          <div className="flex items-center gap-2 font-black text-[#102747]">
            <BookOpen
              size={19}
              className="text-[#176ac8]"
            />

            Technical Reference
          </div>

          <a
            href="https://www.mql5.com/en/docs/constants/environment_state/marketinfoconstants"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-[#176ac8] hover:border-[#176ac8]"
          >
            <span>
              MetaQuotes — Financial Instrument
              Symbol Properties
            </span>

            <ArrowRight
              size={17}
              className="shrink-0"
            />
          </a>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Frequently Asked Questions About Forex Pips"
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

        <Panel
          title="Forex Pips: Key Takeaways"
          icon={<Target size={22} />}
        >
          <div className="space-y-4 text-[13px] leading-8 text-slate-700 sm:text-[15px]">
            <p className="!m-0">
              A pip is the standard unit for
              measuring foreign exchange price
              movements. It generally equals
              0.0001 for most currency pairs
              and 0.01 for pairs quoted in
              Japanese yen.
            </p>

            <p className="!m-0">
              Pip value is different from
              pip size. It converts a price
              increment into a monetary amount
              using position size, contract
              specifications and the relevant
              currency conversion.
            </p>

            <p className="!m-0">
              Understanding pip value helps
              explain how spreads, market
              movements and position sizes
              influence potential profits,
              losses and trading risk.
            </p>

            <p className="!m-0">
              For gold, indices and other
              CFD instruments, calculations
              should be based on actual symbol
              specifications rather than assuming
              a universal pip convention.
            </p>

            <p className="!m-0">
              Visit the Broker Alarab{" "}
              <ArticleLink href={LINKS.pipCalculator}>
                forex pip value calculator
              </ArticleLink>{" "}
              or explore our{" "}
              <ArticleLink href={LINKS.learnTrading}>
                trading education resources
              </ArticleLink>{" "}
              for further explanations of
              forex market fundamentals.
            </p>
          </div>
        </Panel>

        <Note
          title="Trading Risk Disclosure"
          tone="amber"
        >
          All price levels, exchange rates
          and trade calculations in this
          article are hypothetical and provided
          for educational purposes. They do
          not represent actual trading results
          or personalised investment recommendations.

          Contract specifications and trading
          costs vary by broker, account type
          and regulatory entity.

          Forex, CFDs and other leveraged
          financial instruments involve
          significant risk and may result
          in the loss of part or all of
          the capital invested. In some
          circumstances, losses may exceed
          the initial deposit, depending on
          applicable account protections.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}