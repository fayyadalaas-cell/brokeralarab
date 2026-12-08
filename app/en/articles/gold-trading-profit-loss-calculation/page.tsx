
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Calculator,
  Coins,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  ArrowLeftRight,
  CheckCircle2,
  BarChart3,
  Scale,
  ShieldCheck,
  Monitor,
  ExternalLink,
  Info,
  Layers3,
  BookOpen,
  Wallet,
  Clock3,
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

import GoldProfitCalculator from "./GoldProfitCalculator";

/* =========================================================
   BROKER ALARAB
   ENGLISH ARTICLE — GOLD PROFIT AND LOSS CALCULATION
========================================================= */

export const revalidate = 3600;

const SLUG = "gold-trading-profit-loss-calculation";

const HERO_IMAGE =
  "/articles/gold-trading-profit-loss-calculation.webp";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF = "/en/learn-trading";

const ARTICLE = {
  title:
    "How to Calculate Gold Trading Profit and Loss",

  seoTitle:
    "Gold Profit Calculator: How to Calculate XAUUSD Profit and Loss",

  titleMain:
    "How to Calculate",

  titleHighlight:
    "Gold Trading Profit and Loss",

  description:
    "Use our free gold profit and loss calculator to calculate XAUUSD trading results, gold lot sizes, pip values, contract sizes and stop-loss risk. Learn how leverage, spreads and commissions affect gold trading.",

  subcategory:
    "Markets & Economy",

  articleType:
    "Trading Calculation Guide",

  breadcrumb:
    "Gold Trading Profit and Loss",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-07",

  modified:
    "2026-12-07",

  heroAlt:
    "Gold trading profit and loss calculator for XAUUSD showing gold lot size, contract size and price movement calculations in US dollars",

  heroCaption:
    "A practical guide to calculating XAUUSD profit and loss, gold lot values and potential trading risk.",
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

  learnTrading: "/en/learn-trading",

  licenses: "/en/licenses",

  marketHours: "/en/tools/market-hours",

  goldBeginners:
    "/en/articles/gold-trading-for-beginners",

  bestGoldTime:
    "/en/articles/best-time-to-trade-gold",

  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  goldDollar:
    "/en/articles/gold-us-dollar-relationship",

  goldInflation:
    "/en/articles/us-inflation-impact-on-gold",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  mt4Mt5:
    "/en/articles/mt4-vs-mt5",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  verifyLicense:
    "/en/articles/how-to-verify-forex-broker-license",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "MetaTrader 5 – Market Watch and Symbol Specifications",

    url:
      "https://www.metatrader5.com/en/terminal/help/trading/market_watch",
  },
  {
    title:
      "MetaTrader 5 – Trading Operations and Deal Execution",

    url:
      "https://www.metatrader5.com/en/terminal/help/trading/performing_deals",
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
    "Gold Trading",
    "XAUUSD",
    "Gold Profit Calculator",
    "Gold Lot Size",
    "Gold Pip Value",
    "Risk Management",
    "Trading Leverage",
    "Contract Size",
  ],

  keywords: [
    "gold profit calculator",
    "XAUUSD profit calculator",
    "gold trading profit calculator",
    "gold profit and loss calculator",
    "how to calculate gold trading profit",
    "how to calculate XAUUSD profit",
    "gold lot size calculator",
    "XAUUSD lot size calculation",
    "gold pip value calculator",
    "XAUUSD pip value",
    "gold contract size",
    "gold profit per lot",
    "0.01 lot gold profit",
    "0.1 lot gold profit",
    "1 lot gold value",
    "100 pips in gold",
    "gold CFD profit calculator",
    "gold trading risk calculator",
    "XAUUSD stop loss calculator",
    "gold margin calculation",
    "gold trading leverage",
    "MT4 gold profit calculation",
    "MT5 gold profit calculation",
    "gold trading commission",
    "gold trading costs",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Gold Trading",
    },
    {
      "@type": "Thing",
      name: "XAUUSD",
    },
    {
      "@type": "Thing",
      name: "Trading Contract Size",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
    },
    {
      "@type": "Thing",
      name: "Financial Leverage",
    },
    {
      "@type": "Thing",
      name: "MetaTrader 5",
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
    id: "gold-profit-calculator",
    label: "Gold Profit and Loss Calculator",
  },
  {
    id: "gold-profit-formula",
    label: "Gold Profit and Loss Formula",
  },
  {
    id: "gold-contract-size",
    label: "What Is Gold Contract Size?",
  },
  {
    id: "gold-contract-metatrader",
    label: "How to Find Contract Size in MT4 and MT5",
  },
  {
    id: "gold-lot-value",
    label: "Gold Lot Size and Profit Value Table",
  },
  {
    id: "gold-trade-examples",
    label: "Gold Trading Profit and Loss Examples",
  },
  {
    id: "gold-pip-value",
    label: "How to Calculate Gold Pip Value",
  },
  {
    id: "gold-leverage",
    label: "How Leverage Affects Gold Trading",
  },
  {
    id: "gold-net-profit",
    label: "Net Profit After Trading Costs",
  },
  {
    id: "gold-stop-loss",
    label: "How to Calculate Stop-Loss Risk",
  },
  {
    id: "gold-trading-brokers",
    label: "Brokers Offering Gold Trading",
  },
  {
    id: "common-mistakes",
    label: "Common Gold Calculation Mistakes",
  },
  {
    id: "related-guides",
    label: "Related Gold Trading Guides",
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
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: ["xs", "xs-com", "xs.com"],
  },
  {
    name: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
  {
    name: "Vantage",
    aliases: [
      "vantage",
      "vantage-markets",
      "vantagemarkets",
    ],
  },
  {
    name: "OneRoyal",
    aliases: [
      "oneroyal",
      "one-royal",
      "one-royal-markets",
    ],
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

function normalizeBrokerName(value: string | null) {
  return (value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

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
      .eq("is_full_review", true)
      .eq("publication_status", "published");

    if (error) {
      console.error(
        "[Gold Profit Article EN] Brokers:",
        error.message
      );

      return [];
    }

    return (data ?? []) as BrokerData[];
  } catch (error) {
    console.error(
      "[Gold Profit Article EN] Request failed:",
      error
    );

    return [];
  }
}

/* =========================================================
   SHARED FORMATTING
========================================================= */

function usd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(value);
}

/* =========================================================
   GOLD PROFIT FORMULAS
========================================================= */

function GoldProfitFormulas() {
  const formulas = [
    {
      title: "Buy Trade Profit Formula",

      direction: "BUY",

      formula:
        "(Exit Price − Entry Price) × Lots × Contract Size",

      example:
        "(4220 − 4200) × 0.10 × 100",

      result: "+$200",

      description:
        "A buy trade generates a gross profit when the exit price is higher than the entry price.",

      color: "#14876b",

      icon: TrendingUp,

      background: "bg-emerald-50",

      border: "border-emerald-200",
    },
    {
      title: "Sell Trade Profit Formula",

      direction: "SELL",

      formula:
        "(Entry Price − Exit Price) × Lots × Contract Size",

      example:
        "(4200 − 4190) × 0.50 × 100",

      result: "+$500",

      description:
        "A sell trade generates a gross profit when the exit price is lower than the entry price.",

      color: "#c34b45",

      icon: TrendingDown,

      background: "bg-red-50",

      border: "border-red-200",
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
    >
      {formulas.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.direction}
            className={`flex flex-col overflow-hidden rounded-[15px] border bg-white ${item.border}`}
          >
            <div
              className="flex items-center justify-between gap-2 px-4 py-3"
              style={{
                backgroundColor: item.color,
              }}
            >
              <span className="flex items-center gap-2 text-[12px] font-black text-white sm:text-[14px]">
                <Icon
                  size={21}
                  className="shrink-0"
                />

                {item.title}
              </span>

              <span className="rounded-md bg-white/20 px-2 py-1 text-[11px] font-black text-white">
                {item.direction}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div
                className={`rounded-lg p-3 text-center text-[12px] font-black leading-7 text-[#102747] sm:text-[14px] ${item.background}`}
              >
                {item.formula}
              </div>

              <div className="mt-4 rounded-lg bg-slate-100 p-3 text-center text-[14px] font-bold text-[#102747] sm:text-[16px]">
                {item.example}
              </div>

              <div className="mt-3 text-center text-[32px] font-black text-[#14876b]">
                {item.result}
              </div>

              <p className="!mb-0 mt-auto pt-3 text-[11px] leading-7 text-slate-500 sm:text-[12px]">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   GOLD CONTRACT SIZE CARDS
========================================================= */

function ContractSizeCards() {
  const items = [
    {
      lot: "0.01",

      ounces: "1",

      label: "0.01 Standard Lot",

      value: 1,
    },
    {
      lot: "0.10",

      ounces: "10",

      label: "0.10 Standard Lot",

      value: 10,
    },
    {
      lot: "0.50",

      ounces: "50",

      label: "Half Standard Lot",

      value: 50,
    },
    {
      lot: "1.00",

      ounces: "100",

      label: "One Standard Lot",

      value: 100,
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-[#f5f8fc]"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Coins
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[15px] font-black leading-7 !text-white sm:text-[20px]">
          How Many Ounces Does Your Gold Trade Represent?
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.lot}
            className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3 text-center"
          >
            <Coins
              size={26}
              className="text-[#b58a34]"
            />

            <div className="mt-2 text-[21px] font-black text-[#102747]">
              {item.lot}
            </div>

            <div className="text-[10px] font-bold text-slate-500">
              Lot
            </div>

            <div className="my-3 h-px w-full bg-slate-100" />

            <div className="text-[28px] font-black text-[#176ac8]">
              {item.ounces}
            </div>

            <div className="text-[11px] font-bold text-slate-600">
              Troy Ounces
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#c7a04d]"
                style={{
                  width: `${item.value}%`,
                }}
              />
            </div>

            <div className="mt-2 text-[10px] leading-6 text-slate-500">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 px-3 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        This illustration assumes a contract size
        of 100 troy ounces per standard lot.
      </div>
    </div>
  );
}

/* =========================================================
   CONTRACT SIZE COMPARISON
========================================================= */

function ContractSizeComparison() {
  const items = [
    {
      contract: 100,
      result: 1000,
    },
    {
      contract: 10,
      result: 100,
    },
    {
      contract: 1,
      result: 10,
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >
      <div className="border-b border-[#dce6ef] bg-[#f5f8fc] p-4">
        <h3 className="!m-0 text-[15px] font-black text-[#102747] sm:text-[19px]">
          How Contract Size Changes Gold Trading Profit
        </h3>

        <div className="mt-2 text-[11px] leading-6 text-slate-500">
          Example: A 1-lot position with a favourable
          $10 movement in the price of gold.
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        {items.map((item) => (
          <div key={item.contract}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[12px] font-bold text-[#102747] sm:text-[13px]">
                Contract Size: {item.contract} oz
              </span>

              <span className="text-[20px] font-black text-[#14876b]">
                +{usd(item.result)}
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-md bg-slate-100">
              <div
                className="h-full rounded-md bg-[#176ac8]"
                style={{
                  width: `${item.result / 10}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-3 text-center text-[10px] leading-6 text-slate-500">
        Contract sizes are hypothetical examples
        illustrating the calculation and do not
        represent universal broker specifications.
      </div>
    </div>
  );
}

/* =========================================================
   HOW TO FIND GOLD CONTRACT SIZE
========================================================= */

function ContractSpecificationGuide() {
  const steps = [
    {
      title: "Open Market Watch",

      description:
        "In the MetaTrader desktop application, select View and then Market Watch if the window is not already visible.",
    },
    {
      title: "Find Your Gold Trading Symbol",

      description:
        "Locate XAUUSD or the equivalent gold symbol used by your broker. Some account types use symbols with different suffixes.",
    },
    {
      title: "Open Symbol Specifications",

      description:
        "Right-click the gold symbol in Market Watch and select Specification from the context menu.",
    },
    {
      title: "Locate Contract Size",

      description:
        "Check the number of ounces represented by one lot and enter the appropriate contract size into the gold profit calculator.",
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Monitor
          size={25}
          className="shrink-0 text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[20px]">
          How to Check Gold Contract Size in MetaTrader
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {steps.map((step, index) => (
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
   ILLUSTRATIVE METATRADER SPECIFICATION
========================================================= */

function SpecificationExample() {
  const rows = [
    {
      label: "Symbol",
      value: "XAUUSD",
      highlighted: false,
    },
    {
      label: "Description",
      value: "Gold vs US Dollar",
      highlighted: false,
    },
    {
      label: "Contract Size",
      value: "100",
      highlighted: true,
    },
    {
      label: "Tick Size",
      value: "0.01",
      highlighted: false,
    },
    {
      label: "Profit Currency",
      value: "USD",
      highlighted: false,
    },
    {
      label: "Minimum Volume",
      value: "0.01",
      highlighted: false,
    },
    {
      label: "Volume Step",
      value: "0.01",
      highlighted: false,
    },
  ];

  return (
    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[14px] border border-slate-300 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between border-b border-slate-300 bg-[#edf1f5] px-4 py-3">
        <span className="text-[13px] font-bold text-[#102747]">
          XAUUSD — Specification
        </span>

        <span className="text-[14px] text-slate-500">
          ×
        </span>
      </div>

      <div className="p-3 sm:p-4">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`grid grid-cols-2 items-center gap-2 border-b px-3 py-3 text-[11px] sm:text-[13px] ${
              row.highlighted
                ? "rounded-md border-[#dab45d] bg-[#fff4d7] font-black text-[#805d15]"
                : "border-slate-100 text-slate-600"
            }`}
          >
            <span>{row.label}</span>

            <span className="text-right font-bold">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
        <Info
          size={18}
          className="mt-1 shrink-0 text-[#b58a34]"
        />

        <span className="text-[12px] font-bold leading-7 text-[#805d15]">
          Contract Size is the value you should
          verify before calculating gold trading
          profit or loss.
        </span>
      </div>

      <figcaption className="border-t border-slate-200 p-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        Illustrative example of gold symbol
        specifications. This is not an actual
        trading account screenshot or verified
        specifications for a particular broker.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   GOLD LOT VALUE TABLE
========================================================= */

const GOLD_LOTS = [
  0.01,
  0.02,
  0.05,
  0.10,
  0.20,
  0.50,
  1.00,
  2.00,
  5.00,
];

function GoldLotTable() {
  return (
    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <BarChart3
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[15px] font-black leading-7 !text-white sm:text-[20px]">
          Gold Lot Size and Price Movement Value
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[10px] sm:text-[13px]">
          <thead>
            <tr className="bg-[#edf4fc] text-[#102747]">
              <th
                scope="col"
                className="px-1 py-3 !text-center"
              >
                Lot Size
              </th>

              <th
                scope="col"
                className="px-1 py-3 !text-center"
              >
                Ounces
              </th>

              <th
                scope="col"
                className="px-1 py-3 !text-center"
              >
                $1 Move
              </th>

              <th
                scope="col"
                className="px-1 py-3 !text-center"
              >
                $10 Move
              </th>

              <th
                scope="col"
                className="px-1 py-3 !text-center"
              >
                $50 Move
              </th>
            </tr>
          </thead>

          <tbody>
            {GOLD_LOTS.map((lot) => {
              const ounces = lot * 100;

              return (
                <tr
                  key={lot}
                  className={`border-t border-slate-100 ${
                    lot === 1
                      ? "bg-[#fff7e3]"
                      : "odd:bg-white even:bg-[#f5f8fc]"
                  }`}
                >
                  <td className="px-1 py-3 !text-center font-black text-[#102747]">
                    {lot.toFixed(2)}
                  </td>

                  <td className="px-1 py-3 !text-center text-slate-600">
                    {ounces}
                  </td>

                  <td className="px-1 py-3 !text-center font-bold text-[#176ac8]">
                    {usd(ounces)}
                  </td>

                  <td className="px-1 py-3 !text-center font-bold text-[#176ac8]">
                    {usd(ounces * 10)}
                  </td>

                  <td className="px-1 py-3 !text-center font-bold text-[#176ac8]">
                    {usd(ounces * 50)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] px-3 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        Values represent the magnitude of potential
        profit or loss before trading costs,
        assuming 100 troy ounces per standard lot.
        The actual result depends on trade direction.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   GOLD LOT VALUE CHART
========================================================= */

function GoldLotChart() {
  const items = [
    { lot: "0.01", value: 10 },
    { lot: "0.05", value: 50 },
    { lot: "0.10", value: 100 },
    { lot: "0.20", value: 200 },
    { lot: "0.50", value: 500 },
    { lot: "1.00", value: 1000 },
    { lot: "2.00", value: 2000 },
  ];

  return (
    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="border-b border-slate-200 bg-[#f5f8fc] p-4">
        <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[20px]">
          Gold Profit or Loss from a $10 Price Movement
        </h3>

        <div className="mt-2 text-[11px] leading-6 text-slate-500">
          The relationship between position size and
          the monetary impact of a gold price movement.
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        {items.map((item) => (
          <div
            key={item.lot}
            className="flex items-center gap-3"
          >
            <span className="w-[58px] shrink-0 text-[11px] font-black text-slate-600">
              {item.lot} Lot
            </span>

            <div className="h-5 min-w-0 flex-1 overflow-hidden rounded-md bg-slate-100 sm:h-6">
              <div
                className={`h-full rounded-md ${
                  item.lot === "1.00"
                    ? "bg-[#c7a04d]"
                    : "bg-[#176ac8]"
                }`}
                style={{
                  width: `${(item.value / 2000) * 100}%`,
                }}
              />
            </div>

            <span className="w-[58px] shrink-0 text-right text-[12px] font-black text-[#102747] sm:w-[70px] sm:text-[15px]">
              {usd(item.value)}
            </span>
          </div>
        ))}
      </div>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] p-3 text-center text-[10px] leading-6 text-slate-500">
        Hypothetical $10 gold price movement using
        a standard 100-ounce contract, excluding
        trading costs.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   GOLD TRADE EXAMPLES
========================================================= */

const tradeExamples = [
  {
    title: "Profitable Buy Trade",

    side: "BUY",

    entry: 4200,

    exit: 4220,

    lot: 0.10,
  },
  {
    title: "Losing Buy Trade",

    side: "BUY",

    entry: 4200,

    exit: 4185,

    lot: 0.10,
  },
  {
    title: "Profitable Sell Trade",

    side: "SELL",

    entry: 4200,

    exit: 4190,

    lot: 0.50,
  },
  {
    title: "Losing Sell Trade",

    side: "SELL",

    entry: 4200,

    exit: 4210,

    lot: 0.50,
  },
];

function GoldTradeExamples() {
  return (
    <div
      dir="ltr"
      className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-4"
    >
      {tradeExamples.map((trade) => {
        const result =
          (
            trade.side === "BUY"
              ? trade.exit - trade.entry
              : trade.entry - trade.exit
          ) *
          trade.lot *
          100;

        const profit = result >= 0;

        return (
          <div
            key={trade.title}
            className={`overflow-hidden rounded-[14px] border bg-white ${
              profit
                ? "border-emerald-200"
                : "border-red-200"
            }`}
          >
            <div
              className={`px-3 py-3 text-center ${
                profit
                  ? "bg-emerald-50"
                  : "bg-red-50"
              }`}
            >
              <div
                className={`text-[12px] font-black sm:text-[15px] ${
                  profit
                    ? "text-[#14876b]"
                    : "text-[#c34b45]"
                }`}
              >
                {trade.title}
              </div>

              <div className="mt-1 text-[10px] font-bold text-slate-500 sm:text-[11px]">
                XAUUSD · {trade.side}
              </div>
            </div>

            <div className="space-y-3 p-3 sm:p-4">
              {[
                {
                  label: "Entry Price",
                  value: usd(trade.entry),
                },
                {
                  label: "Exit Price",
                  value: usd(trade.exit),
                },
                {
                  label: "Position Size",
                  value: `${trade.lot.toFixed(2)} Lot`,
                },
                {
                  label: "Contract Size",
                  value: "100 oz",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-1"
                >
                  <span className="text-[10px] text-slate-500 sm:text-[12px]">
                    {row.label}
                  </span>

                  <span className="shrink-0 text-[11px] font-black text-[#102747] sm:text-[13px]">
                    {row.value}
                  </span>
                </div>
              ))}

              <div className="border-t border-slate-100 pt-3 text-center">
                <div className="text-[10px] font-bold text-slate-500">
                  {profit
                    ? "Gross Profit"
                    : "Gross Loss"}
                </div>

                <div
                  className={`mt-1 text-[25px] font-black sm:text-[34px] ${
                    profit
                      ? "text-[#14876b]"
                      : "text-[#c34b45]"
                  }`}
                >
                  {profit ? "+" : "−"}
                  {usd(Math.abs(result))}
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
   GOLD PIP AND POINT VALUE
========================================================= */

function GoldPointTable() {
  const movements = [
    {
      movement: "0.01",
      value: 0.01,
    },
    {
      movement: "0.10",
      value: 0.10,
    },
    {
      movement: "1.00",
      value: 1,
    },
    {
      movement: "10.00",
      value: 10,
    },
  ];

  return (
    <figure
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Calculator
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[15px] font-black !text-white sm:text-[20px]">
          XAUUSD Price Movement and Monetary Value
        </h3>
      </div>

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[10px] sm:text-[13px]">
        <thead>
          <tr className="bg-[#edf4fc] text-[#102747]">
            <th
              scope="col"
              className="px-1 py-3 !text-center"
            >
              Price Move
            </th>

            <th
              scope="col"
              className="px-1 py-3 !text-center"
            >
              0.01 Lot
            </th>

            <th
              scope="col"
              className="px-1 py-3 !text-center"
            >
              0.10 Lot
            </th>

            <th
              scope="col"
              className="px-1 py-3 !text-center"
            >
              1.00 Lot
            </th>
          </tr>
        </thead>

        <tbody>
          {movements.map((row) => (
            <tr
              key={row.movement}
              className="border-t border-slate-100 odd:bg-white even:bg-[#f5f8fc]"
            >
              <td className="px-1 py-3 !text-center font-black text-[#102747]">
                ${row.movement}
              </td>

              {[1, 10, 100].map((ounces) => (
                <td
                  key={ounces}
                  className="px-1 py-3 !text-center font-bold text-[#176ac8]"
                >
                  {usd(row.value * ounces)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <figcaption className="border-t border-slate-200 p-3 text-center text-[10px] leading-6 text-slate-500">
        Calculations assume a standard contract
        size of 100 ounces per lot and exclude
        trading costs.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   GOLD LEVERAGE AND MARGIN
========================================================= */

function GoldLeverageComparison() {
  const rows = [
    {
      label: "Position Size",
      first: "0.10 Lot",
      second: "0.10 Lot",
    },
    {
      label: "Contract Size",
      first: "100 oz",
      second: "100 oz",
    },
    {
      label: "Gold Entry Price",
      first: "$4,200",
      second: "$4,200",
    },
    {
      label: "Notional Position Value",
      first: "$42,000",
      second: "$42,000",
    },
    {
      label: "Theoretical Required Margin",
      first: "$420",
      second: "$84",
    },
    {
      label: "$10 Favourable Price Move",
      first: "+$100",
      second: "+$100",
    },
    {
      label: "$10 Adverse Price Move",
      first: "−$100",
      second: "−$100",
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Scale
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[15px] font-black !text-white sm:text-[20px]">
          Gold Trading Leverage Comparison
        </h3>
      </div>

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[10px] sm:text-[13px]">
        <thead>
          <tr className="bg-[#edf4fc] text-[#102747]">
            <th
              scope="col"
              className="w-[44%] px-2 py-3 !text-left"
            >
              Trading Details
            </th>

            <th
              scope="col"
              className="px-1 py-3 !text-center"
            >
              1:100
            </th>

            <th
              scope="col"
              className="px-1 py-3 !text-center"
            >
              1:500
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr
              key={row.label}
              className={`border-t border-slate-100 ${
                row.label === "Theoretical Required Margin"
                  ? "bg-[#fff4d7]"
                  : "odd:bg-white even:bg-[#f5f8fc]"
              }`}
            >
              <td className="px-2 py-3 !text-left font-bold text-[#102747]">
                {row.label}
              </td>

              {[row.first, row.second].map((value, index) => (
                <td
                  key={index}
                  className={`px-1 py-3 !text-center font-black ${
                    value.startsWith("+")
                      ? "text-[#14876b]"
                      : value.startsWith("−")
                        ? "text-[#c34b45]"
                        : "text-[#176ac8]"
                  }`}
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border-t border-slate-200 bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        The example assumes margin is calculated
        by dividing the notional position value
        by the effective leverage applicable to
        gold. Brokers may apply fixed or dynamic
        margin requirements or different
        instrument-specific rules.
      </div>
    </div>
  );
}

/* =========================================================
   NET GOLD PROFIT BREAKDOWN
========================================================= */

function NetProfitBreakdown() {
  const costs = [
    {
      label: "Spread Cost",
      value: 3,
    },
    {
      label: "Round-Turn Commission",
      value: 0.70,
    },
    {
      label: "Overnight Financing",
      value: 2,
    },
  ];

  const gross = 150;

  const totalCosts = costs.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const net = gross - totalCosts;

  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Wallet
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[15px] font-black !text-white sm:text-[20px]">
          Gold Trading Net Profit Calculation
        </h3>
      </div>

      <div className="divide-y divide-slate-100 px-4">
        <div className="flex items-center justify-between gap-2 py-4">
          <span className="text-[13px] font-bold text-[#102747]">
            Theoretical Gross Profit
          </span>

          <span className="text-[21px] font-black text-[#14876b]">
            +$150.00
          </span>
        </div>

        {costs.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-2 py-4"
          >
            <span className="text-[12px] text-slate-600 sm:text-[13px]">
              {item.label}
            </span>

            <span className="text-[16px] font-black text-[#c34b45]">
              −${item.value.toFixed(2)}
            </span>
          </div>
        ))}

        <div className="flex items-center justify-between gap-2 py-4">
          <span className="text-[12px] font-bold text-slate-500">
            Total Trading Costs
          </span>

          <span className="text-[17px] font-black text-[#c34b45]">
            −${totalCosts.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-emerald-100 bg-emerald-50 p-4 sm:p-5">
        <div>
          <div className="text-[13px] font-black text-[#14876b] sm:text-[16px]">
            Final Net Profit
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            After hypothetical trading costs
          </div>
        </div>

        <div className="text-[28px] font-black text-[#14876b] sm:text-[35px]">
          ${net.toFixed(2)}
        </div>
      </div>

      <div className="p-3 text-[10px] leading-6 text-slate-500">
        These hypothetical costs do not represent
        a specific broker. The example assumes
        the theoretical gross profit was calculated
        using reference prices that did not
        already incorporate the spread.
      </div>
    </div>
  );
}

/* =========================================================
   GOLD STOP LOSS RISK EXAMPLE
========================================================= */

function GoldRiskExample() {
  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <ShieldCheck
          size={26}
          className="shrink-0 text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[20px]">
          Gold Stop-Loss Risk Calculation Example
        </h3>
      </div>

      <div className="grid grid-cols-2 divide-x divide-slate-100">
        {[
          {
            label: "Account Balance",
            value: "$5,000",
          },
          {
            label: "Trade Direction",
            value: "BUY",
          },
          {
            label: "Entry Price",
            value: "$4,200",
          },
          {
            label: "Stop Loss Price",
            value: "$4,190",
          },
          {
            label: "Position Size",
            value: "0.10 Lot",
          },
          {
            label: "Stop Loss Distance",
            value: "$10",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="border-b border-slate-100 p-4 text-center"
          >
            <div className="text-[11px] font-bold text-slate-500">
              {item.label}
            </div>

            <div className="mt-2 text-[18px] font-black text-[#102747] sm:text-[22px]">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 divide-x divide-red-100 border-t border-red-100 bg-red-50">
        <div className="p-4 text-center">
          <div className="text-[11px] font-bold text-slate-600">
            Estimated Loss
          </div>

          <div className="mt-2 text-[30px] font-black text-[#c34b45]">
            −$100
          </div>
        </div>

        <div className="p-4 text-center">
          <div className="text-[11px] font-bold text-slate-600">
            Percentage of Account Balance
          </div>

          <div className="mt-2 text-[30px] font-black text-[#c34b45]">
            2%
          </div>
        </div>
      </div>

      <div className="p-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        Educational example assuming a 100-ounce
        contract, excluding fees and slippage.
        The illustrated risk percentage is not
        a recommended risk level.
      </div>
    </div>
  );
}

/* =========================================================
   COMPACT BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: BrokerData[];
}) {
  const orderedBrokers = SELECTED_BROKERS
    .map((selected) => {
      const broker = brokers.find((item) => {
        const slug = normalizeBrokerName(item.slug);
        const name = normalizeBrokerName(item.name_en);

        return (
          Boolean(item.slug) &&
          (
            selected.aliases.some(
              (alias) =>
                normalizeBrokerName(alias) === slug
            ) ||
            name === normalizeBrokerName(selected.name)
          )
        );
      });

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
      className="!my-6 !w-full overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
    >
      {/* BROKERS TABLE */}

      <table className="!m-0 !w-full !min-w-0 !table-fixed !border-collapse">

        <thead>
          <tr className="!bg-[#102747]">

            <th
              scope="col"
              className="!w-[40%] !border-0 !px-2 !py-3 !text-center !text-[12px] !font-bold !text-white md:!w-1/4 md:!text-[15px]"
            >
              Forex Broker
            </th>

            <th
              scope="col"
              className="!w-[25%] !border-0 !px-2 !py-3 !text-center !text-[12px] !font-bold !text-white md:!w-1/4 md:!text-[15px]"
            >
              Rating
            </th>

            <th
              scope="col"
              className="!hidden !w-1/4 !border-0 !px-2 !py-3 !text-center !text-[15px] !font-bold !text-white md:!table-cell"
            >
              Gold Trading
            </th>

            <th
              scope="col"
              className="!w-[35%] !border-0 !px-2 !py-3 !text-center !text-[12px] !font-bold !text-white md:!w-1/4 md:!text-[15px]"
            >
              Details
            </th>

          </tr>
        </thead>

        <tbody>
          {orderedBrokers.map((broker, index) => {
            const reviewUrl =
              `/en/brokers/${broker.slug}`;

            const rating =
              broker.rating !== null &&
              Number.isFinite(Number(broker.rating))
                ? Number(broker.rating).toFixed(2)
                : "—";

            return (
              <tr
                key={broker.id}
                className={`border-b border-[#dce6ef] transition hover:!bg-blue-50 ${
                  index % 2 === 0
                    ? "!bg-white"
                    : "!bg-[#f5f8fc]"
                }`}
              >

                {/* BROKER LOGO */}

                <td className="!border-0 !px-2 !py-2 !text-center !align-middle">
                  <Link
                    href={reviewUrl}
                    aria-label={`${broker.displayName} broker review`}
                    className="!flex !w-full items-center justify-center !no-underline"
                  >
                    {broker.logo ? (
                      <img
                        src={broker.logo}
                        alt={`${broker.displayName} logo`}
                        loading="lazy"
                        className="!m-0 !h-[55px] !w-[140px] !max-w-full !max-h-none !rounded-none !object-contain md:!h-[75px] md:!w-[220px]"
                      />
                    ) : (
                      <span
                        dir="ltr"
                        className="!text-[15px] !font-black !text-[#102747]"
                      >
                        {broker.displayName}
                      </span>
                    )}
                  </Link>
                </td>

                {/* BROKER RATING */}

                <td className="!border-0 !px-2 !py-2 !text-center !align-middle">
                  <div
                    dir="ltr"
                    className="!inline-flex items-center justify-center gap-1.5"
                  >
                    <span className="!text-[19px] !font-black !text-[#176ac8] md:!text-[25px]">
                      {rating}
                    </span>

                    <span className="!text-[15px] !text-amber-500 md:!text-[18px]">
                      ★
                    </span>
                  </div>
                </td>

                {/* GOLD TRADING */}

                <td className="!hidden !border-0 !px-2 !py-2 !text-center !align-middle md:!table-cell">
                  <div
                    dir="ltr"
                    className="!inline-flex items-center justify-center gap-2 !text-[14px] !font-bold !text-[#14876b]"
                  >
                    <CheckCircle2
                      size={21}
                      className="shrink-0"
                    />

                    XAUUSD
                  </div>
                </td>

                {/* BROKER REVIEW BUTTON */}

                <td className="!border-0 !px-2 !py-2 !text-center !align-middle">
                  <Link
                    href={reviewUrl}
                    className="!mx-auto !inline-flex !min-h-[36px] !w-[160px] !max-w-full items-center justify-center gap-2 rounded-lg !bg-[#176ac8] px-2 !text-[11px] !font-bold !text-white !no-underline transition hover:!bg-[#1058a9] md:!min-h-[40px] md:!text-[14px]"
                  >
                    <span className="!hidden sm:!inline">
                      Broker Review
                    </span>

                    <span className="sm:!hidden">
                      Review
                    </span>

                    <ArrowRight
                      size={15}
                      className="shrink-0"
                    />
                  </Link>
                </td>

              </tr>
            );
          })}
        </tbody>

      </table>

      {/* COMPARISON LINKS */}

      <div className="grid grid-cols-2 gap-3 bg-[#edf4fc] p-3">

        <Link
          href={LINKS.compareAccounts}
          className="!flex !min-h-[40px] items-center justify-center gap-2 rounded-lg border border-blue-200 !bg-white px-2 !text-center !text-[11px] !font-bold !text-[#176ac8] !no-underline hover:!bg-blue-50 md:!text-[13px]"
        >
          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          Compare Trading Accounts
        </Link>

        <Link
          href={LINKS.lowestSpread}
          className="!flex !min-h-[40px] items-center justify-center gap-2 rounded-lg border border-blue-200 !bg-white px-2 !text-center !text-[11px] !font-bold !text-[#176ac8] !no-underline hover:!bg-blue-50 md:!text-[13px]"
        >
          Lowest Spread Brokers

          <ArrowRight
            size={16}
            className="shrink-0"
          />
        </Link>

      </div>

      {/* DISCLAIMER */}

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-2.5 !text-[11px] leading-6 !text-slate-500">
        Brokers are presented in no particular ranking
        order. Gold trading specifications and trading
        costs may vary depending on the account type,
        regulatory entity and country of residence.
        Broker Alarab may receive compensation through
        certain commercial referral links.
      </div>

    </aside>
  );
}

/* =========================================================
   COMMON GOLD CALCULATION MISTAKES
========================================================= */

function CommonMistakes() {
  const mistakes = [
    {
      title: "Confusing Lot Size with Contract Size",

      description:
        "Entering 0.10 as the number of ounces rather than the number of lots produces an incorrect result when the standard contract contains 100 ounces.",
    },
    {
      title: "Assuming Leverage Directly Increases Profit",

      description:
        "At the same position size, leverage does not change the monetary value of a price movement. It affects the margin required to maintain the position.",
    },
    {
      title: "Ignoring Cent and Micro Account Specifications",

      description:
        "Cent and Micro accounts may use different contract sizes, lot units or account currency denominations.",
    },
    {
      title: "Deducting the Spread Twice",

      description:
        "When actual execution prices are used, the spread may already be reflected in the calculated trade result.",
    },
    {
      title: "Confusing Points, Pips and Dollar Movements",

      description:
        "Check tick size, price precision and contract specifications instead of assuming that every broker uses the same pip convention.",
    },
    {
      title: "Treating Stop-Loss Calculations as Guaranteed",

      description:
        "Market gaps and slippage may cause an order to execute at a different price from the specified stop-loss level.",
    },
  ];

  return (
    <div
      dir="ltr"
      className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Info
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[20px]">
          Six Gold Trading Calculation Mistakes to Avoid
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {mistakes.map((item, index) => (
          <div
            key={item.title}
            className="flex items-start gap-3 p-4 odd:bg-white even:bg-[#f5f8fc]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-[12px] font-black text-[#805d15]">
              {index + 1}
            </span>

            <div>
              <h3 className="!m-0 text-[13px] font-black leading-7 text-[#102747] sm:text-[15px]">
                {item.title}
              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   RELATED GOLD TRADING GUIDES
========================================================= */

function RelatedGoldGuides() {
  const items = [
    {
      title: "Gold Trading for Beginners",

      description:
        "Learn the fundamentals of gold trading and its associated risks.",

      href: LINKS.goldBeginners,

      icon: BookOpen,
    },
    {
      title: "Best Time to Trade Gold",

      description:
        "Explore gold market activity across global trading sessions.",

      href: LINKS.bestGoldTime,

      icon: Clock3,
    },
    {
      title: "Gold Price Forecast 2027",

      description:
        "Explore gold price outlooks from major financial institutions.",

      href: LINKS.goldForecast,

      icon: TrendingUp,
    },
    {
      title: "Gold and US Dollar Relationship",

      description:
        "Understand how the US dollar can influence gold prices.",

      href: LINKS.goldDollar,

      icon: Coins,
    },
    {
      title: "Standard vs Raw Spread Accounts",

      description:
        "Compare trading account pricing, spreads and commissions.",

      href: LINKS.standardRaw,

      icon: Layers3,
    },
    {
      title: "MT4 vs MT5",

      description:
        "Compare MetaTrader platforms and their trading tools.",

      href: LINKS.mt4Mt5,

      icon: Monitor,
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
            className="group flex min-w-0 items-center gap-3 rounded-[13px] border border-[#dce6ef] bg-[#f7faff] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">
              <Icon size={22} />
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {item.title}
              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">
                {item.description}
              </p>
            </div>

            <ArrowRight
              size={16}
              className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
            />
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "How do you calculate profit from gold trading?",

    answer:
      "For a buy trade, subtract the entry price from the exit price and multiply the difference by the number of lots and the contract size in ounces. For a sell trade, reverse the subtraction. Deduct trading costs not already included in execution prices to calculate net profit or loss.",
  },
  {
    question:
      "How much is 0.01 lot in gold trading?",

    answer:
      "Assuming a standard gold contract of 100 troy ounces, 0.01 lot represents one ounce of gold. A $1 movement in the price of gold therefore produces a $1 change in the trade result before costs.",
  },
  {
    question:
      "How much is 0.10 lot in XAUUSD?",

    answer:
      "With a contract size of 100 ounces per lot, 0.10 lot represents 10 ounces. A $1 gold price movement results in a $10 profit or loss, while a $10 movement changes the trade result by $100 before trading costs.",
  },
  {
    question:
      "How much profit do I make if gold rises by $10?",

    answer:
      "The result depends on trade direction and position size. For a buy trade using a 100-ounce standard contract, a $10 rise produces $10 of gross profit at 0.01 lot, $100 at 0.10 lot and $1,000 at 1.00 lot. A sell trade would incur equivalent gross losses.",
  },
  {
    question:
      "How much are 100 points in gold trading?",

    answer:
      "If one point represents a $0.01 price movement, 100 points equal a $1 movement in the gold price. With a standard 100-ounce contract, this corresponds to $100 per full lot before trading costs. Point and pip conventions can differ between brokers.",
  },
  {
    question:
      "How many ounces are in one standard lot of gold?",

    answer:
      "A common standard gold contract represents 100 troy ounces per lot. However, contract specifications may vary between brokers and accounts. Check the Contract Size field in your trading platform before calculating position exposure.",
  },
  {
    question:
      "How do I find gold contract size in MT5?",

    answer:
      "Open Market Watch in MetaTrader 5, right-click XAUUSD or your broker's gold symbol, select Specification and locate Contract Size. Use the displayed contract value when calculating profit or loss.",
  },
  {
    question:
      "Is gold profit calculated differently on Standard and Raw Spread accounts?",

    answer:
      "The gross profit formula is the same when contract sizes, lot units and execution prices are identical. However, net trading results may differ due to spreads, commissions, financing adjustments and other account-specific costs.",
  },
  {
    question:
      "Does higher leverage increase gold trading profits?",

    answer:
      "Higher leverage does not directly change profit or loss when position size remains the same. It may reduce required margin and allow larger positions, increasing exposure to both potential gains and losses.",
  },
  {
    question:
      "How do I calculate gold trading risk at a stop loss?",

    answer:
      "For an initial stop loss on the loss-making side of the entry price, multiply the distance between entry and stop loss by the lot size and contract size. Add relevant trading costs and divide the estimated loss by your account balance to calculate the risk percentage. Actual execution may differ due to slippage or price gaps.",
  },
  {
    question:
      "Is the XAUUSD profit calculation different between MT4 and MT5?",

    answer:
      "For linear gold contracts with identical specifications, the basic profit and loss formula does not change simply because the trading platform is different. Results depend on contract size, trading volume, execution prices, profit currency and costs.",
  },
  {
    question:
      "Can I use a gold profit calculator with a Cent account?",

    answer:
      "Yes, provided that the entered contract size and lot units correspond to the broker's Cent account specifications. This calculator reports results in US dollars, not cents. Check the broker's volume conventions and account currency before interpreting the result.",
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

export default async function GoldProfitLossPageEN() {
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
            Understanding{" "}
            <Strong>
              how to calculate gold trading profit and loss
            </Strong>{" "}
            is essential when trading gold against
            the US dollar (XAUUSD). A $10 movement
            in the price of gold does not necessarily
            mean a $10 profit or loss. The financial
            result depends on your position size,
            contract size and trade direction.
          </Paragraph>

          <Paragraph>
            Assuming a standard gold contract of
            100 troy ounces per lot, a position
            of 0.10 lot represents 10 ounces.
            Every $1 movement in the price of
            gold therefore changes the gross
            trade result by $10.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide includes a
            free interactive XAUUSD profit calculator,
            gold lot size tables, practical examples
            and a stop-loss risk calculator. It also
            explains how leverage, spreads,
            commissions and contract specifications
            affect your trading calculations.
          </Paragraph>
        </>
      }
    >
      {/* =================================================
          SECTION 1 — INTERACTIVE CALCULATOR
      ================================================= */}

      <ArticleSection
        id="gold-profit-calculator"
        eyebrow="Interactive Trading Tool"
        title="Gold Profit and Loss Calculator (XAUUSD)"
      >
        <Paragraph>
          Use the calculator below to estimate the
          potential profit or loss of a gold trade.
          Select your trade direction, enter the
          opening and closing prices, specify your
          lot size and confirm the contract size
          applicable to your trading account.
        </Paragraph>

        <GoldProfitCalculator />

        <Note title="Is This Calculator Only for Standard Accounts?">
          No. The calculation depends on contract
          size and lot units, not the account name.
          It can be used with Standard, Pro,
          Raw Spread and other accounts when
          the entered values match the actual
          contract specifications. Cent and Micro
          accounts may require different contract
          size or volume inputs.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 2 — PROFIT AND LOSS FORMULAS
      ================================================= */}

      <ArticleSection
        id="gold-profit-formula"
        eyebrow="Trading Calculations"
        title="How to Calculate Gold Trading Profit and Loss"
      >
        <Paragraph>
          For linear gold contracts quoted in US
          dollars, the basic profit and loss formula
          uses three variables: the difference
          between entry and exit prices, position
          size in lots, and the contract size
          represented by each lot.
        </Paragraph>

        <Paragraph>
          Trade direction determines whether a
          particular price movement results in a
          profit or a loss.
        </Paragraph>

        <GoldProfitFormulas />

        <Paragraph>
          A positive result represents gross profit,
          while a negative result represents gross
          loss. To determine net profit or loss,
          deduct applicable commissions and other
          trading costs that are not already
          reflected in the execution prices.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 3 — GOLD CONTRACT SIZE
      ================================================= */}

      <ArticleSection
        id="gold-contract-size"
        eyebrow="Gold Contract Specifications"
        title="What Is Gold Contract Size and How Does It Differ from Lot Size?"
      >
        <Paragraph>
          Contract size defines the quantity of the
          underlying financial instrument represented
          by one trading lot. For XAUUSD, a common
          standard contract size is 100 troy ounces
          of gold per lot.
        </Paragraph>

        <Paragraph>
          Lot size, by contrast, refers to the
          number of lots selected when opening
          a trade. Your total gold exposure in
          ounces is calculated by multiplying
          lot size by contract size.
        </Paragraph>

        <ContractSizeCards />

        <SubHeading>
          Do All Forex Brokers Use the Same Gold Contract Size?
        </SubHeading>

        <Paragraph>
          Not necessarily. Gold contract
          specifications may vary depending on
          the broker, trading symbol and account
          type. Cent accounts, Micro accounts and
          specialised trading instruments can use
          different contract or volume conventions.
        </Paragraph>

        <ContractSizeComparison />

        <Note title="Standard Account vs Standard Contract Size">
          A Standard trading account is not the
          same concept as a standard gold contract.
          Standard, Raw Spread and Pro accounts
          may share the same contract size while
          applying different pricing structures.
          Always refer to your broker's symbol
          specifications.
        </Note>

        <Paragraph>
          For more information about different
          account pricing models, read our guide
          to{" "}
          <Link
            href={LINKS.standardRaw}
            className="font-bold text-[#176ac8] hover:underline"
          >
            Standard vs Raw Spread accounts
          </Link>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 4 — CONTRACT SIZE IN METATRADER
      ================================================= */}

      <ArticleSection
        id="gold-contract-metatrader"
        eyebrow="MetaTrader Trading Platforms"
        title="How to Find Gold Contract Size in MT4 and MT5"
      >
        <Paragraph>
          You can verify your broker's gold contract
          specifications directly in MetaTrader
          instead of relying on assumptions about
          your account type. The symbol specification
          window provides essential trading information
          for the selected financial instrument.
        </Paragraph>

        <ContractSpecificationGuide />

        <SpecificationExample />

        <Paragraph>
          In addition to Contract Size, check Tick
          Size, which represents the minimum price
          increment, and Tick Value, which provides
          information about the monetary value of
          a tick. Minimum volume, volume step and
          profit currency are also important.
        </Paragraph>

        <Paragraph>
          If you are comparing trading platforms,
          our{" "}
          <Link
            href={LINKS.mt4Mt5}
            className="font-bold text-[#176ac8] hover:underline"
          >
            MT4 vs MT5 comparison
          </Link>{" "}
          explains the differences in charting,
          order management and automated trading
          capabilities.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 5 — GOLD LOT VALUE
      ================================================= */}

      <ArticleSection
        id="gold-lot-value"
        eyebrow="Gold Position Sizing"
        title="Gold Lot Size and Profit Calculation Table"
      >
        <Paragraph>
          The table below shows the monetary impact
          of $1, $10 and $50 movements in the
          price of gold across different position
          sizes. All calculations assume a standard
          contract of 100 troy ounces per lot and
          exclude trading costs.
        </Paragraph>

        <GoldLotTable />

        <GoldLotChart />

        <SubHeading>
          How Much Is 0.01 Lot in Gold Trading?
        </SubHeading>

        <Paragraph>
          With a 100-ounce contract, 0.01 lot
          represents one troy ounce of gold.
          Each $1 price movement therefore changes
          the gross position result by $1.
          A $10 price movement produces a $10
          gross profit or loss, depending on
          trade direction.
        </Paragraph>

        <SubHeading>
          How Much Is 0.10 Lot in XAUUSD?
        </SubHeading>

        <Paragraph>
          A 0.10-lot position represents 10 ounces
          of gold under standard contract
          specifications. A $1 movement changes
          the trade result by $10, while a
          $10 movement produces a $100 change
          before trading costs.
        </Paragraph>

        <SubHeading>
          How Much Is One Full Lot of Gold?
        </SubHeading>

        <Paragraph>
          One standard lot represents 100 ounces
          under the assumed contract specification.
          A $1 change in the gold price therefore
          produces a $100 change in gross profit
          or loss. A $10 price movement produces
          a $1,000 change.
        </Paragraph>

        <Paragraph>
          These figures describe position exposure,
          not the amount of margin required to
          open the trade.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 6 — TRADE EXAMPLES
      ================================================= */}

      <ArticleSection
        id="gold-trade-examples"
        eyebrow="Practical XAUUSD Examples"
        title="Gold Trading Profit and Loss Calculation Examples"
      >
        <Paragraph>
          The following hypothetical gold trades
          illustrate how the same calculation
          applies to long and short positions
          in both profitable and losing scenarios.
        </Paragraph>

        <GoldTradeExamples />

        <Paragraph>
          The examples demonstrate that position
          size determines the monetary sensitivity
          of a trade to market movements, while
          trade direction determines whether a
          rise or fall in gold prices is favourable
          or adverse to the position.
        </Paragraph>

        <Paragraph>
          To understand when gold trading activity
          may increase across global markets,
          see our guide to the{" "}
          <Link
            href={LINKS.bestGoldTime}
            className="font-bold text-[#176ac8] hover:underline"
          >
            best times to trade gold
          </Link>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 7 — GOLD PIP VALUE
      ================================================= */}

      <ArticleSection
        id="gold-pip-value"
        eyebrow="XAUUSD Pip and Point Values"
        title="How to Calculate Pip Value in Gold Trading"
      >
        <Paragraph>
          Pip and point terminology in gold trading
          is not always consistent across brokers
          and trading communities. Some traders
          refer to a $0.01 movement as one point,
          while pip conventions may use a
          different price increment.
        </Paragraph>

        <Paragraph>
          The clearest approach to calculating
          XAUUSD profit and loss is to use the
          actual difference in gold prices together
          with the contract size and position
          volume.
        </Paragraph>

        <GoldPointTable />

        <SubHeading>
          How Much Are 100 Points Worth in Gold?
        </SubHeading>

        <Paragraph>
          If your broker defines one point as a
          $0.01 price movement, 100 points represent
          a $1 change in the price of gold.
          With a contract size of 100 ounces,
          this equals $100 per full lot or $10
          for a 0.10-lot position before costs.
        </Paragraph>

        <SubHeading>
          How to Calculate the Value of One Gold Tick
        </SubHeading>

        <Paragraph>
          For a linear gold contract quoted in
          US dollars, multiply the tick size
          by the number of lots and the contract
          size. For example, a tick size of $0.01
          and a full lot representing 100 ounces
          produce a tick value of $1.
        </Paragraph>

        <Note title="Always Verify Your Broker's Pip Convention">
          Point size, tick size and price precision
          may differ across financial instruments
          and brokers. Check Digits, Tick Size
          and Tick Value in the gold symbol
          specifications instead of assuming
          a universal pip value.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 8 — LEVERAGE AND MARGIN
      ================================================= */}

      <ArticleSection
        id="gold-leverage"
        eyebrow="Gold Margin and Leverage"
        title="Does Leverage Affect Gold Trading Profit and Loss?"
      >
        <Paragraph>
          A common misconception is that higher
          leverage automatically increases profits
          on the same gold position. In reality,
          profit and loss remain unchanged when
          the position size, contract specifications
          and price movement remain identical.
        </Paragraph>

        <Paragraph>
          Leverage primarily affects the margin
          required to open or maintain a position.
          It may allow greater market exposure
          relative to the available account balance,
          which can increase potential losses.
        </Paragraph>

        <GoldLeverageComparison />

        <SubHeading>
          How to Calculate Gold Trading Margin
        </SubHeading>

        <Paragraph>
          Where the broker applies a simple
          leverage-based margin calculation,
          the theoretical margin equals the
          notional position value divided by
          the effective leverage ratio applicable
          to gold.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-blue-200 bg-[#edf4fc] p-4 text-center sm:p-5">
          <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
            Theoretical Gold Margin Formula
          </div>

          <div className="mt-3 text-[13px] font-bold leading-8 text-[#176ac8] sm:text-[16px]">
            (Gold Price × Lots × Contract Size) ÷ Leverage
          </div>
        </div>

        <Paragraph>
          For example, a 0.10-lot gold position
          with a 100-ounce contract and an
          illustrative entry price of $4,200
          has a notional value of $42,000.
          At effective leverage of 1:100, the
          theoretical margin is $420.
        </Paragraph>

        <Note title="Required Margin Is Not the Maximum Possible Loss">
          A lower margin requirement does not
          mean a lower financial risk. Losses
          may exceed the margin allocated to
          a position. Adverse price movements
          may also cause positions to be closed
          automatically due to insufficient margin.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 9 — NET PROFIT AFTER TRADING COSTS
      ================================================= */}

      <ArticleSection
        id="gold-net-profit"
        eyebrow="Gold Trading Costs"
        title="How to Calculate Net Gold Trading Profit After Spreads and Commissions"
      >
        <Paragraph>
          Price movements alone do not always
          reflect the final financial result
          of a gold trade. Spreads, trading
          commissions, overnight financing
          and other fees can reduce gross profit
          or increase gross losses.
        </Paragraph>

        <SubHeading>
          Gold Trading Spread
        </SubHeading>

        <Paragraph>
          The spread is the difference between
          the bid and ask prices. When you
          calculate profit using actual trade
          execution prices, the impact of the
          spread is generally already reflected
          in the price difference.
        </Paragraph>

        <Paragraph>
          Avoid subtracting the spread again
          unless the original calculation used
          reference prices that did not include
          this cost.
        </Paragraph>

        <SubHeading>
          Trading Commissions
        </SubHeading>

        <Paragraph>
          Some forex and CFD accounts charge
          a separate commission when a position
          is opened, closed or both. Check whether
          the quoted commission applies per
          side or to the complete round-turn
          transaction.
        </Paragraph>

        <SubHeading>
          Overnight Financing and Swap Charges
        </SubHeading>

        <Paragraph>
          Holding gold CFD positions through
          the broker's rollover time may result
          in financing charges or credits.
          These adjustments depend on the
          instrument, trade direction and
          account conditions.
        </Paragraph>

        <NetProfitBreakdown />

        <Paragraph>
          To compare pricing structures across
          trading providers, explore our{" "}
          <Link
            href={LINKS.compareAccounts}
            className="font-bold text-[#176ac8] hover:underline"
          >
            trading account comparison tool
          </Link>{" "}
          and directory of{" "}
          <Link
            href={LINKS.lowestSpread}
            className="font-bold text-[#176ac8] hover:underline"
          >
            low spread forex brokers
          </Link>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 10 — STOP LOSS RISK
      ================================================= */}

      <ArticleSection
        id="gold-stop-loss"
        eyebrow="Gold Trading Risk Management"
        title="How to Calculate Gold Trading Loss at a Stop Loss"
      >
        <Paragraph>
          The gold profit and loss formula can
          also estimate the potential loss of
          a planned trade. Instead of entering
          a target exit price, use an initial
          stop-loss price on the loss-making
          side of your entry.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-blue-200 bg-[#edf4fc] p-4 text-center sm:p-5">
          <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
            Estimated Loss Before Trading Costs
          </div>

          <div className="mt-3 text-[13px] font-bold leading-8 text-[#176ac8] sm:text-[17px]">
            Stop Loss Distance × Lots × Contract Size
          </div>
        </div>

        <GoldRiskExample />

        <Paragraph>
          In this example, the distance between
          the entry price and stop loss is $10.
          A 0.10-lot position represents 10 ounces
          of gold, producing an estimated loss
          of $100 before trading costs.
        </Paragraph>

        <Paragraph>
          Relative to a hypothetical account
          balance of $5,000, the estimated loss
          represents 2% of the account balance.
          This is an illustration of the calculation,
          not a recommendation to risk a specific
          percentage.
        </Paragraph>

        <SubHeading>
          Gold Trading Risk Percentage Formula
        </SubHeading>

        <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4 text-center sm:p-5">
          <div className="text-[13px] font-black leading-8 text-[#102747] sm:text-[16px]">
            (Estimated Loss Including Costs ÷ Account Balance) × 100
          </div>
        </div>

        <Paragraph>
          Return to the{" "}
          <Link
            href="#gold-profit-calculator"
            className="font-bold text-[#176ac8] hover:underline"
          >
            XAUUSD profit and risk calculator
          </Link>{" "}
          and select Risk Calculator to estimate
          the loss and percentage of your account
          balance using your own trade details.
        </Paragraph>

        <Note title="Stop-Loss Orders Do Not Guarantee an Exact Exit Price">
          Price gaps, market volatility and
          slippage can cause orders to execute
          at prices different from their specified
          stop-loss levels. Treat the calculated
          result as an estimate, not a guaranteed
          maximum loss.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 11 — GOLD TRADING BROKERS
      ================================================= */}

      <ArticleSection
        id="gold-trading-brokers"
        eyebrow="Gold Trading Brokers and Accounts"
        title="Forex Brokers Offering XAUUSD Gold Trading"
      >
        <Paragraph>
          Many international forex brokers
          provide access to gold through contracts
          for difference. However, gold trading
          conditions can vary significantly
          between providers, legal entities and
          account types.
        </Paragraph>

        <Paragraph>
          When reviewing gold trading accounts,
          examine contract size, minimum trade
          volume, spreads, commissions, margin
          requirements, execution conditions and
          regulatory status.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <Paragraph>
          Gold availability alone is not sufficient
          to determine whether a broker is suitable.
          Review the applicable legal entity and
          trading conditions before opening an
          account.
        </Paragraph>

        <Paragraph>
          Our guide on{" "}
          <Link
            href={LINKS.verifyLicense}
            className="font-bold text-[#176ac8] hover:underline"
          >
            how to verify a forex broker's licence
          </Link>{" "}
          explains the verification process, while
          our{" "}
          <Link
            href={LINKS.licenses}
            className="font-bold text-[#176ac8] hover:underline"
          >
            financial regulators and licences directory
          </Link>{" "}
          provides additional information about
          regulatory authorities.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 12 — COMMON MISTAKES
      ================================================= */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Gold Trading Calculations"
        title="Common Mistakes When Calculating Gold Profit and Loss"
      >
        <Paragraph>
          Incorrect contract sizes, misunderstood
          lot units and overlooked trading costs
          can produce misleading profit or risk
          estimates. The following mistakes
          are particularly relevant when using
          an XAUUSD trading calculator.
        </Paragraph>

        <CommonMistakes />

        <div className="!my-6 rounded-[16px] border border-blue-200 bg-[#edf4fc] p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <Calculator
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <h3 className="!m-0 text-[17px] font-black text-[#102747]">
              Final Summary: Calculating Gold Trading Profit
            </h3>
          </div>

          <div className="mt-3">
            <Paragraph>
              Calculating gold trading profit
              begins with the difference between
              entry and exit prices, trade direction,
              lot size and contract size. Applicable
              commissions, financing and other
              costs must then be considered to
              estimate the final net result.
            </Paragraph>

            <Paragraph>
              Always verify your broker's contract
              specifications and remember that
              leverage and margin are not direct
              measures of potential trading
              losses. A larger position increases
              exposure to both favourable and
              adverse price movements.
            </Paragraph>
          </div>

          <Link
            href="#gold-profit-calculator"
            className="mt-3 flex min-h-[43px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-[13px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
          >
            <Calculator
              size={18}
              className="shrink-0"
            />

            Calculate Your Gold Trade Result

            <ArrowRight
              size={16}
              className="shrink-0"
            />
          </Link>
        </div>
      </ArticleSection>

      {/* =================================================
          SECTION 13 — RELATED GUIDES
      ================================================= */}

      <ArticleSection
        id="related-guides"
        eyebrow="Learn More About Gold Trading"
        title="Related Gold Trading Guides and Market Analysis"
      >
        <Paragraph>
          Successful trading calculations require
          an understanding of contract exposure
          and financial risk. Gold traders should
          also understand the economic factors
          that can influence price movements,
          including interest rates, inflation
          and changes in the US dollar.
        </Paragraph>

        <RelatedGoldGuides />

        <Paragraph>
          You can also explore the{" "}
          <Link
            href={LINKS.goldInflation}
            className="font-bold text-[#176ac8] hover:underline"
          >
            impact of US inflation data on gold prices
          </Link>{" "}
          and monitor global trading sessions
          using our{" "}
          <Link
            href={LINKS.marketHours}
            className="font-bold text-[#176ac8] hover:underline"
          >
            forex market hours tool
          </Link>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 14 — FREQUENTLY ASKED QUESTIONS
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Gold Trading Profit and Loss Calculator FAQ"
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
          SECTION 15 — SOURCES
      ================================================= */}

      <ArticleSection
        id="sources"
        eyebrow="Official References"
        title="Sources"
      >
        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4">
          <div className="flex items-start gap-2.5">
            <Info
              size={18}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">
              This article and calculator are
              provided for educational and
              informational purposes. All example
              prices are hypothetical and do
              not represent live market quotations
              or trading recommendations. Trading
              gold through leveraged CFDs involves
              significant financial risk. Actual
              results may differ from estimated
              calculations due to execution conditions,
              trading costs and market volatility.
            </p>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* ================= END ARTICLE ================= */
