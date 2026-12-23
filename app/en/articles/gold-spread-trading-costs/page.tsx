import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Calculator,
  CircleDollarSign,
  Wallet,
  Clock3,
  Activity,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  Star,
  CheckCircle2,
  Scale,
  Monitor,
  CalendarDays,
  Layers3,
  BookOpen,
  ChartNoAxesCombined,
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

const SLUG = "gold-spread-trading-costs";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/forex-trading-guides-by-country";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Gold Spread (XAUUSD) and Trading Costs",

  seoTitle: "XAUUSD Spread and Gold Trading Costs",

  shortTitle: "Gold Spread and Trading Costs",

  description:
    "Learn how to calculate XAUUSD spreads, gold trading commissions, overnight fees and total trading costs. Compare Standard and Raw Spread accounts with practical gold trading examples.",

  subcategory: CATEGORY,

  articleType: "Gold Trading Cost Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-23",

  modified: "2026-12-23",

  heroAlt:
    "Gold XAUUSD spread calculation showing bid and ask prices, trading commissions and gold trading costs",

  heroCaption:
    "The total cost of trading gold depends on the spread, contract size, commissions, overnight financing and execution quality.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldBrokers:
    "/en/best-brokers/gold",

  compare:
    "/en/compare",

  compareAccounts:
    "/en/compare-accounts",

  licenses:
    "/en/licenses",

  goldBeginners:
    "/en/articles/gold-trading-for-beginners",

  goldProfit:
    "/en/articles/gold-trading-profit-loss-calculation",

  goldForecast:
    "/en/articles/gold-price-forecast-2027",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  fixedVariable:
    "/en/articles/fixed-vs-variable-spread",

  swap:
    "/en/articles/forex-swap-fees-calculation",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  calendar:
    "/en/tools/economic-calendar",

  marketHours:
    "/en/tools/market-hours",

  profitCalculator:
    "/en/tools/profit-calculator",

  spread:
    "/en/learn-trading/spread",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "MetaTrader 5 – Trading Symbol Specifications",

    url:
      "https://www.metatrader5.com/en/terminal/help/trading/market_watch",
  },

  {
    title:
      "Exness – Commodities and Gold Contract Specifications",

    url:
      "https://get.exness.help/hc/en-us/articles/17854173039388-Commodities",
  },

  {
    title:
      "IC Markets – Commodity Specification Sheet",

    url:
      "https://cdn.icmarkets.com/uploads/Commodity-Specification-Sheet.pdf",
  },

  {
    title:
      "PU Prime – How Spreads Affect Trading Costs",

    url:
      "https://helpcenter.puprime.com/hc/en-001/articles/18341400458383-How-does-the-spread-affect-my-trading-costs",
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
    "Gold Spread",
    "XAUUSD",
    "Gold Trading",
    "Gold Trading Costs",
    "Trading Commissions",
    "Gold Swap Fees",
    "Raw Spread",
    "Standard Account",
    "Gold Pip Value",
  ],

  keywords: [
    "gold spread",
    "XAUUSD spread",
    "gold trading costs",
    "how to calculate gold spread",
    "XAUUSD spread calculation",
    "gold spread in pips",
    "gold pip value",
    "gold trading commission",
    "average gold spread",
    "lowest gold spread",
    "gold spread MT4",
    "gold spread MT5",
    "XAUUSD trading fees",
    "gold overnight fees",
    "gold spread Standard vs Raw",
    "gold spread per lot",
    "gold trading brokers",
    "gold spread comparison",
    "how much does it cost to trade gold",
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
      name: "Bid Ask Spread",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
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
    id: "what-is-gold-spread",
    label: "What Is the XAUUSD Spread?",
  },
  {
    id: "gold-points-and-pips",
    label: "Gold Points and Pips",
  },
  {
    id: "gold-spread-calculation",
    label: "How to Calculate Gold Spread Costs",
  },
  {
    id: "standard-vs-raw",
    label: "Standard vs Raw Spread Accounts",
  },
  {
    id: "gold-brokers-comparison",
    label: "Compare Gold Trading Brokers",
  },
  {
    id: "gold-trading-costs",
    label: "All Gold Trading Costs",
  },
  {
    id: "spread-volatility",
    label: "When Do Gold Spreads Widen?",
  },
  {
    id: "metatrader-gold-spread",
    label: "Checking Gold Spreads in MT4 and MT5",
  },
  {
    id: "compare-gold-costs",
    label: "How to Compare Gold Trading Costs",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   DYNAMIC BROKER DATA
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "icmarkets",
  "equiti",
];

type GoldBroker = {
  id: number | string;

  slug: string;

  name: string | null;

  name_en: string | null;

  logo: string | null;

  rating: number | string | null;

  real_account_url: string | null;
};

async function getGoldBrokers(): Promise<
  GoldBroker[]
> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        `
        id,
        slug,
        name,
        name_en,
        logo,
        rating,
        real_account_url
        `
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error || !data) {
      return [];
    }

    const brokers = data as GoldBroker[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find(
        (item) => item.slug === slug
      );

      return broker ? [broker] : [];
    });
  } catch (error) {
    console.error(
      "Unable to load gold brokers:",
      error
    );

    return [];
  }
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

function NumberValue({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block tabular-nums ${className}`}
    >
      {children}
    </bdi>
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
    <div className="my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-[#f5f8fc] sm:my-7 sm:rounded-2xl">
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
        <div className="border-t border-[#dce6ef] bg-white/70 px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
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
    green: "text-[#14876b]",
    red: "text-[#b94c4c]",
    gold: "text-[#a7812d]",
  };

  return (
    <div className="flex min-w-0 flex-col justify-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5">
      <div className="text-[11px] font-black leading-5 text-slate-600 sm:text-xs">
        {label}
      </div>

      <div
        dir="ltr"
        className={`mt-2 text-xl font-black tabular-nums sm:text-2xl lg:text-[30px] ${colors[color]}`}
      >
        {value}
      </div>

      <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
        {description}
      </div>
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
    <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="bg-[#eaf2fc]">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="break-words px-2 py-3 text-[11px] font-black leading-5 text-[#102747] sm:px-4 sm:text-[13px]"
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
              className="border-t border-[#dce6ef] even:bg-slate-50/70"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="break-words px-2 py-3 text-[11px] leading-6 text-slate-700 sm:px-4 sm:py-4 sm:text-[13px]"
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
  result,
}: {
  label: string;
  formula: string;
  result?: string;
}) {
  return (
    <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">
      <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-sm">
        {label}
      </div>

      <div
        dir="ltr"
        className="mt-3 break-words text-[15px] font-black tabular-nums leading-8 text-[#176ac8] sm:text-[19px]"
      >
        {formula}
      </div>

      {result && (
        <div
          dir="ltr"
          className="mt-3 text-2xl font-black tabular-nums text-[#14876b] sm:text-3xl"
        >
          {result}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   GOLD SPREAD SUMMARY
========================================================= */

function GoldSpreadSummary() {
  return (
    <Panel
      title="Gold Spread at a Glance"
      icon={<BarChart3 size={22} />}
      footnote="Illustrative example assuming a standard gold contract of 100 troy ounces and a pip size of $0.01."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <StatCard
          label="Gold Symbol"
          value="XAUUSD"
          description="Gold against the US dollar"
          color="gold"
        />

        <StatCard
          label="Price Difference"
          value="$0.30"
          description="Per troy ounce"
        />

        <StatCard
          label="Spread in Pips"
          value="30"
          description="With a pip size of 0.01"
        />

        <StatCard
          label="Spread Cost per Lot"
          value="$30"
          description="Before additional fees"
          color="red"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   BID AND ASK VISUAL
========================================================= */

function BidAskPanel() {
  return (
    <Panel
      title="Understanding Gold Bid and Ask Prices"
      icon={<ArrowLeftRight size={22} />}
      footnote="Hypothetical prices for educational purposes. These are not live gold prices."
    >
      <div className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <div className="text-sm font-black text-[#102747] sm:text-lg">
              XAUUSD
            </div>

            <div className="mt-1 text-[11px] text-slate-500 sm:text-xs">
              Gold against the US Dollar
            </div>
          </div>

          <div className="rounded-lg bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-700">
            Gold
          </div>
        </div>

        <div
          dir="ltr"
          className="grid grid-cols-2 gap-2 sm:gap-4"
        >
          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center sm:p-6">
            <div className="text-[11px] font-black text-red-600 sm:text-sm">
              SELL / BID
            </div>

            <div className="mt-3 text-xl font-black tabular-nums text-red-700 sm:text-3xl">
              4,200.00
            </div>

            <div className="mt-2 text-[11px] text-red-600">
              Selling Price
            </div>
          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center sm:p-6">
            <div className="text-[11px] font-black text-[#14876b] sm:text-sm">
              BUY / ASK
            </div>

            <div className="mt-3 text-xl font-black tabular-nums text-[#14876b] sm:text-3xl">
              4,200.30
            </div>

            <div className="mt-2 text-[11px] text-[#14876b]">
              Buying Price
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-center gap-3 rounded-xl bg-[#edf4fc] p-4">
          <ArrowLeftRight
            size={22}
            className="shrink-0 text-[#176ac8]"
          />

          <span className="text-[12px] font-black text-[#102747] sm:text-base">
            Spread
          </span>

          <NumberValue className="text-xl font-black text-[#176ac8] sm:text-2xl">
            $0.30
          </NumberValue>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   POINTS VS PIPS
========================================================= */

function GoldPointsPanel() {
  return (
    <Panel
      title="Gold Spread: Points vs Pips"
      icon={<Calculator size={22} />}
      footnote="The examples assume a pip size of $0.01. Pip conventions and tradable price increments may differ between instruments and brokers."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] font-black text-[#176ac8]">
              2
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                Two Decimal Places
              </div>

              <div className="mt-1 text-[11px] text-slate-500">
                Digits = 2
              </div>
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg bg-slate-50 p-4 text-center text-xl font-black tabular-nums text-[#102747] sm:text-2xl"
          >
            4200.00
          </div>

          <div className="mt-4 space-y-2.5 text-[12px] sm:text-sm">
            <div className="flex justify-between gap-2">
              <span>Point Size</span>
              <NumberValue className="font-bold">
                0.01
              </NumberValue>
            </div>

            <div className="flex justify-between gap-2">
              <span>Price Difference</span>
              <NumberValue className="font-bold">
                $0.30
              </NumberValue>
            </div>

            <div className="flex justify-between gap-2 border-t border-slate-100 pt-3">
              <span>Spread in Points</span>
              <NumberValue className="font-black text-[#176ac8]">
                30 Points
              </NumberValue>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 font-black text-amber-700">
              3
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                Three Decimal Places
              </div>

              <div className="mt-1 text-[11px] text-slate-500">
                Digits = 3
              </div>
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg bg-slate-50 p-4 text-center text-xl font-black tabular-nums text-[#102747] sm:text-2xl"
          >
            4200.000
          </div>

          <div className="mt-4 space-y-2.5 text-[12px] sm:text-sm">
            <div className="flex justify-between gap-2">
              <span>Point Size</span>
              <NumberValue className="font-bold">
                0.001
              </NumberValue>
            </div>

            <div className="flex justify-between gap-2">
              <span>Price Difference</span>
              <NumberValue className="font-bold">
                $0.30
              </NumberValue>
            </div>

            <div className="flex justify-between gap-2 border-t border-slate-100 pt-3">
              <span>Spread in Points</span>
              <NumberValue className="font-black text-[#176ac8]">
                300 Points
              </NumberValue>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-emerald-100 bg-emerald-50 p-3 sm:p-4">
        <CheckCircle2
          size={19}
          className="mt-0.5 shrink-0 text-[#14876b]"
        />

        <div className="text-[12px] leading-6 text-slate-700 sm:text-[13px]">
          Both examples represent the same
          price difference of $0.30 per ounce.
          The monetary spread cost is identical
          when the contract and position sizes
          are equal.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   POSITION SIZE AND SPREAD COST
========================================================= */

function GoldLotCostTable() {
  const volumes = [
    0.01,
    0.05,
    0.1,
    0.5,
    1,
    2,
  ];

  return (
    <Panel
      title="Gold Spread Cost by Lot Size"
      icon={<Layers3 size={22} />}
      footnote="Assumes a contract size of 100 troy ounces and a hypothetical spread of $0.30 per ounce, excluding commissions and other charges."
    >
      <DataTable
        headers={[
          "Lot Size",
          "Gold Ounces",
          "Spread Cost",
        ]}
        rows={volumes.map((lot) => [
          <NumberValue
            key="lot"
            className="font-bold text-[#102747]"
          >
            {lot.toFixed(2)}
          </NumberValue>,

          <NumberValue key="ounces">
            {(lot * 100).toFixed(0)}
          </NumberValue>,

          <NumberValue
            key="cost"
            className="font-black text-[#b94c4c]"
          >
            ${(lot * 100 * 0.3).toFixed(2)}
          </NumberValue>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   SPREAD COST MATRIX
========================================================= */

function SpreadCostMatrix() {
  const spreads = [
    0.1,
    0.2,
    0.3,
    0.5,
    1,
  ];

  return (
    <Panel
      title="Gold Trading Cost at Different Spread Levels"
      icon={<BarChart3 size={22} />}
      footnote="Hypothetical spread values, not live quotations or observed market averages. Assumed contract size: 100 ounces."
    >
      <DataTable
        headers={[
          "Price Spread",
          "0.10 Lot",
          "1.00 Lot",
        ]}
        rows={spreads.map((spread) => [
          <NumberValue
            key="spread"
            className="font-black text-[#176ac8]"
          >
            ${spread.toFixed(2)}
          </NumberValue>,

          <NumberValue key="small">
            ${(spread * 10).toFixed(2)}
          </NumberValue>,

          <NumberValue
            key="standard"
            className="font-black text-[#b94c4c]"
          >
            ${(spread * 100).toFixed(2)}
          </NumberValue>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   STANDARD VS RAW ACCOUNTS
========================================================= */

const ACCOUNT_EXAMPLES = [
  {
    name: "Standard",

    label: "Standard Account",

    spread: 0.3,

    spreadCost: 30,

    commission: 0,

    total: 30,

    color: "text-[#176ac8]",

    background: "bg-[#edf4fc]",

    barColor: "bg-[#176ac8]",
  },

  {
    name: "Raw Spread",

    label: "Raw Spread Account",

    spread: 0.12,

    spreadCost: 12,

    commission: 7,

    total: 19,

    color: "text-[#14876b]",

    background: "bg-emerald-50",

    barColor: "bg-[#14876b]",
  },
];

function AccountCostComparison() {
  return (
    <Panel
      title="Gold Trading Cost: Standard vs Raw Spread"
      icon={<Scale size={22} />}
      footnote="Illustrative comparison for one standard lot. The $7 Raw Spread commission includes both opening and closing the position. Financing and slippage are excluded."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        {ACCOUNT_EXAMPLES.map((account) => (
          <div
            key={account.name}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >
            <div
              className={`p-3 text-center sm:p-5 ${account.background}`}
            >
              <div
                className={`text-[15px] font-black sm:text-xl ${account.color}`}
              >
                {account.name}
              </div>

              <div className="mt-1 text-[10px] text-slate-600 sm:text-xs">
                {account.label}
              </div>
            </div>

            <div className="space-y-3 p-2.5 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[11px] text-slate-600 sm:text-xs">
                  Spread
                </span>

                <NumberValue className="text-[13px] font-black text-[#102747] sm:text-base">
                  ${account.spread.toFixed(2)}
                </NumberValue>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[11px] text-slate-600 sm:text-xs">
                  Spread Cost
                </span>

                <NumberValue className="text-[13px] font-black text-[#102747] sm:text-base">
                  ${account.spreadCost.toFixed(2)}
                </NumberValue>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[11px] text-slate-600 sm:text-xs">
                  Commission
                </span>

                <NumberValue className="text-[13px] font-black text-[#102747] sm:text-base">
                  ${account.commission.toFixed(2)}
                </NumberValue>
              </div>

              <div
                className={`rounded-lg p-3 text-center sm:p-5 ${account.background}`}
              >
                <div className="text-[11px] font-bold text-slate-600 sm:text-xs">
                  Total Trading Cost
                </div>

                <NumberValue
                  className={`mt-2 text-2xl font-black sm:text-3xl ${account.color}`}
                >
                  ${account.total.toFixed(2)}
                </NumberValue>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 space-y-4 rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-6">
        {ACCOUNT_EXAMPLES.map((account) => (
          <div key={account.name}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-black text-[#102747] sm:text-sm">
                {account.name}
              </span>

              <NumberValue className="text-sm font-black text-[#102747]">
                ${account.total}
              </NumberValue>
            </div>

            <div className="flex h-6 overflow-hidden rounded-md bg-slate-100 sm:h-8">
              <div
                className={`h-full ${account.barColor}`}
                style={{
                  width: `${(account.spreadCost / 35) * 100}%`,
                }}
              />

              {account.commission > 0 && (
                <div
                  className="h-full bg-[#e8bd64]"
                  style={{
                    width: `${(account.commission / 35) * 100}%`,
                  }}
                />
              )}
            </div>
          </div>
        ))}

        <div className="flex flex-wrap justify-center gap-4 border-t border-slate-100 pt-4 text-[11px] text-slate-600">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#176ac8]" />
            Standard Spread
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#14876b]" />
            Raw Spread
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#e8bd64]" />
            Commission
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-emerald-100 bg-emerald-50 p-3 sm:p-4">
        <div className="text-[12px] font-black leading-6 text-[#14876b] sm:text-sm">
          Cost Difference in This Example
        </div>

        <NumberValue className="text-xl font-black text-[#14876b] sm:text-2xl">
          $11.00
        </NumberValue>
      </div>
    </Panel>
  );
}

/* =========================================================
   ACCOUNT BREAK-EVEN SPREAD
========================================================= */

function AccountBreakEvenPanel() {
  return (
    <Panel
      title="When Do Both Accounts Have the Same Cost?"
      icon={<Calculator size={22} />}
      footnote="Assumes no separate gold commission on the Standard account and a $7 round-turn commission on the Raw Spread account."
    >
      <FormulaBox
        label="Required Spread Difference = Commission ÷ Contract Size"
        formula="$7 ÷ 100"
        result="$0.07"
      />

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <StatCard
          label="Standard Spread"
          value="$0.30"
          description="$30 spread cost per lot"
        />

        <StatCard
          label="Raw Spread"
          value="$0.23"
          description="$23 spread + $7 commission"
          color="gold"
        />
      </div>

      <div className="mt-3 rounded-lg bg-white p-3 text-center text-[12px] font-bold leading-6 text-[#102747] sm:p-4 sm:text-sm">
        Both accounts have a total cost of{" "}
        <NumberValue className="text-[#176ac8]">
          $30
        </NumberValue>{" "}
        per lot before additional fees.
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER LOGO SIZING
========================================================= */

function getLogoScaleClass(
  slug: string | null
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

function getSafeExternalUrl(
  value: string | null
) {
  if (!value) {
    return null;
  }

  try {
    const parsed = new URL(value);

    return parsed.protocol === "https:"
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
}

/* =========================================================
   GOLD BROKER CARDS
========================================================= */

function GoldBrokerCards({
  brokers,
}: {
  brokers: GoldBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  const hasGoldPartner = brokers.some(
    (broker) => broker.slug === "pu-prime"
  );

  return (
    <Panel
      title="Gold Trading Brokers and Account Costs"
      icon={<ShieldCheck size={23} />}
      footnote={
        <>
          These brokers are examples of
          providers offering gold trading,
          not a ranking by the lowest spread.
          Costs and instrument availability may
          differ by account, legal entity and
          country. Broker Alarab may receive
          compensation through referral links.

          

          {" "}CFDs involve a high risk of loss.
        </>
      }
    >
      <div
        className={`grid gap-2 sm:gap-3 ${
          brokers.length === 1
            ? "grid-cols-1"
            : brokers.length === 2
              ? "grid-cols-2"
              : "grid-cols-3"
        }`}
      >
        {brokers.map((broker) => {
          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeExternalUrl(
              broker.real_account_url
            );

          const rating =
            broker.rating === null ||
            broker.rating === ""
              ? null
              : Number(broker.rating);

          return (
            <div
              key={broker.id}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-1.5 shadow-sm sm:p-4"
            >
              <div className="flex h-[78px] items-center justify-center overflow-hidden sm:h-[115px] lg:h-[125px]">
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`${name} logo`}
                    loading="lazy"
                    className={`!m-0 !block !h-[72%] !w-[76%] !max-w-full !rounded-none object-contain sm:!h-[78%] sm:!w-[80%] ${getLogoScaleClass(
                      broker.slug
                    )}`}
                  />
                ) : (
                  <span className="break-words px-1 text-center text-[12px] font-black text-[#102747] sm:text-xl">
                    {name}
                  </span>
                )}
              </div>

              {rating !== null &&
                Number.isFinite(rating) && (
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 rounded-lg border border-emerald-100 bg-[#edf7ec] px-1 py-2 sm:py-3"
                  >
                    <Star
                      size={14}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <span className="text-[13px] font-black text-[#14876b] sm:text-xl">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-slate-500 sm:text-xs">
                      / 5
                    </span>
                  </div>
                )}

              <div className="mt-3 hidden text-center text-[14px] font-black text-[#102747] sm:block">
                {name}
              </div>

              <div className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-amber-50 px-1 py-2 text-[10px] font-black text-amber-700 sm:gap-2 sm:text-xs">
                <CheckCircle2
                  size={14}
                  className="shrink-0"
                />

                XAUUSD
              </div>

              <div className="mt-2 hidden flex-1 rounded-lg bg-[#f5f8fc] p-3 text-center text-[12px] leading-6 text-slate-600 sm:block">
                Explore gold trading accounts,
                spreads, commissions and trading
                conditions available at this broker.
              </div>

              <div className="mt-auto space-y-1.5 pt-2 sm:space-y-2 sm:pt-4">
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-[#176ac8] bg-white px-1 text-center text-[10px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[43px] sm:px-3 sm:text-[13px]"
                >
                  Broker Review

                  <ArrowRight
                    size={14}
                    className="hidden shrink-0 sm:block"
                  />
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[38px] items-center justify-center gap-1 rounded-lg bg-[#176ac8] px-1 text-center text-[10px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:px-3 sm:text-[13px]"
                  >
                    Open Account

                    <ExternalLink
                      size={13}
                      className="hidden shrink-0 sm:block"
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
   BROKER COMPARISON LINKS
========================================================= */

function GoldComparisonCTA() {
  return (
    <div className="my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
      <Link
        href={LINKS.goldBrokers}
        className="flex min-w-0 items-center gap-3 rounded-xl border border-amber-200 bg-[#fffaf0] p-3 !no-underline transition hover:border-amber-400 sm:p-4"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#a7812d] sm:h-12 sm:w-12">
          <ShieldCheck size={22} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-black text-[#102747] sm:text-sm">
            Best Gold Trading Brokers
          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
            Compare brokers and regulation
          </div>
        </div>

        <ArrowRight
          size={16}
          className="shrink-0 text-[#a7812d]"
        />
      </Link>

      <Link
        href={LINKS.compareAccounts}
        className="flex min-w-0 items-center gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 !no-underline transition hover:border-blue-300 sm:p-4"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">
          <Scale size={22} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-black text-[#102747] sm:text-sm">
            Compare Trading Accounts
          </div>

          <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
            Compare account features and costs
          </div>
        </div>

        <ArrowRight
          size={16}
          className="shrink-0 text-[#176ac8]"
        />
      </Link>
    </div>
  );
}

/* =========================================================
   GOLD TRADING COSTS
========================================================= */

const TRADING_COSTS = [
  {
    title: "Spread",

    description:
      "The difference between the quoted gold bid and ask prices.",

    icon: ArrowLeftRight,
  },

  {
    title: "Commission",

    description:
      "Separate charges that may apply to opening and closing a position.",

    icon: CircleDollarSign,
  },

  {
    title: "Overnight Financing",

    description:
      "A charge or credit associated with holding a position overnight.",

    icon: Clock3,
  },

  {
    title: "Slippage",

    description:
      "The difference between the requested and actual execution price.",

    icon: Activity,
  },

  {
    title: "Currency Conversion",

    description:
      "Potential costs when the account currency differs from the US dollar.",

    icon: Wallet,
  },

  {
    title: "Additional Charges",

    description:
      "Account-specific administrative or other applicable fees.",

    icon: Calculator,
  },
];

function TradingCostsPanel() {
  return (
    <Panel
      title="Components of Total Gold Trading Costs"
      icon={<Wallet size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
        {TRADING_COSTS.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={20} />
                </span>

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {item.title}
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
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
   TOTAL TRADING COST EXAMPLE
========================================================= */

function TotalCostExample() {
  const items = [
    {
      title: "Spread Cost",

      value: "$18.00",

      description:
        "Hypothetical price spread of $0.18",

      color: "bg-[#176ac8]",
    },

    {
      title: "Round-Turn Commission",

      value: "$7.00",

      description:
        "Full commission for opening and closing",

      color: "bg-[#e8bd64]",
    },

    {
      title: "Overnight Financing",

      value: "$4.00",

      description:
        "Hypothetical charge for holding the position",

      color: "bg-[#14876b]",
    },

    {
      title: "Negative Slippage",

      value: "$3.00",

      description:
        "Assumed additional execution cost",

      color: "bg-[#b94c4c]",
    },
  ];

  return (
    <Panel
      title="Example of Total Gold Trading Costs"
      icon={<Calculator size={22} />}
      footnote="Educational example for one lot representing 100 ounces. This is not a broker's actual quotation or fee schedule."
    >
      <div className="space-y-2.5">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3 rounded-lg border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <span
              className={`h-9 w-1 shrink-0 rounded-full ${item.color}`}
            />

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
                {item.description}
              </div>
            </div>

            <NumberValue className="shrink-0 text-[15px] font-black text-[#102747] sm:text-lg">
              {item.value}
            </NumberValue>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[#102747] p-4 sm:p-5">
        <div>
          <div className="text-[13px] font-black text-white sm:text-base">
            Total Trading Cost
          </div>

          <div className="mt-1 text-[11px] text-white/70 sm:text-xs">
            Before underlying gold price movements
          </div>
        </div>

        <NumberValue className="text-2xl font-black text-[#e8bd64] sm:text-3xl">
          $32.00
        </NumberValue>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD BREAK-EVEN EXAMPLE
========================================================= */

function GoldBreakEvenExample() {
  return (
    <Panel
      title="Calculating the Break-Even Price of a Gold Trade"
      icon={<TrendingUp size={22} />}
      footnote="Illustrative one-lot buy position representing 100 ounces with a $7 round-turn commission. Financing, slippage and other fees are excluded."
    >
      <DataTable
        headers={[
          "Description",
          "Value",
        ]}
        rows={[
          [
            "Gold Ask Price at Entry",
            <NumberValue key="ask">
              $4,200.30
            </NumberValue>,
          ],

          [
            "Gold Bid Price at Entry",
            <NumberValue key="bid">
              $4,200.00
            </NumberValue>,
          ],

          [
            "Round-Turn Commission",
            <NumberValue
              key="commission"
              className="font-bold text-[#b94c4c]"
            >
              $7.00
            </NumberValue>,
          ],

          [
            "Break-Even Bid Price",
            <NumberValue
              key="break-even"
              className="font-black text-[#14876b]"
            >
              $4,200.37
            </NumberValue>,
          ],
        ]}
      />

      <FormulaBox
        label="Break-Even Bid = Opening Ask + Commission ÷ Ounces"
        formula="4200.30 + (7 ÷ 100)"
        result="$4,200.37"
      />
    </Panel>
  );
}

/* =========================================================
   SPREAD VOLATILITY
========================================================= */

function SpreadVolatilityChart() {
  const examples = [
    {
      title: "Strong Liquidity",

      spread: 0.15,

      color: "bg-[#14876b]",
    },

    {
      title: "Ordinary Market Conditions",

      spread: 0.3,

      color: "bg-[#176ac8]",
    },

    {
      title: "Elevated Volatility",

      spread: 0.7,

      color: "bg-[#d4a64b]",
    },

    {
      title: "Weak Liquidity",

      spread: 1.2,

      color: "bg-[#b94c4c]",
    },
  ];

  return (
    <Panel
      title="How Changing Gold Spreads Affect Trading Costs"
      icon={<Activity size={22} />}
      footnote="Hypothetical visualization, not measured broker spreads or observed averages during specific market sessions or economic events."
    >
      <div className="space-y-5 rounded-xl border border-[#dce6ef] bg-white p-4 sm:p-6">
        {examples.map((item) => (
          <div key={item.title}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[12px] font-black text-[#102747] sm:text-sm">
                {item.title}
              </span>

              <NumberValue className="text-[13px] font-black text-[#102747] sm:text-base">
                ${item.spread.toFixed(2)}
              </NumberValue>
            </div>

            <div className="h-6 overflow-hidden rounded-lg bg-slate-100 sm:h-7">
              <div
                className={`h-full rounded-lg ${item.color}`}
                style={{
                  width: `${(item.spread / 1.5) * 100}%`,
                }}
              />
            </div>

            <div className="mt-1.5 text-[10px] text-slate-500 sm:text-xs">
              Illustrative spread cost per lot:{" "}
              <NumberValue>
                ${(item.spread * 100).toFixed(2)}
              </NumberValue>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD SPREAD DRIVERS
========================================================= */

const SPREAD_DRIVERS = [
  {
    title: "Economic News",

    description:
      "Spreads may widen during inflation reports, employment data and monetary policy announcements.",

    icon: CalendarDays,
  },

  {
    title: "Reduced Liquidity",

    description:
      "Fewer available market quotations may increase the difference between bid and ask prices.",

    icon: TrendingDown,
  },

  {
    title: "Market Volatility",

    description:
      "Rapid gold price movements can affect spreads and execution costs.",

    icon: Activity,
  },

  {
    title: "Market Open and Close",

    description:
      "Liquidity conditions may change around session transitions and trading breaks.",

    icon: Clock3,
  },

  {
    title: "Account Structure",

    description:
      "Spread markups and commissions can differ between account types.",

    icon: Layers3,
  },

  {
    title: "Liquidity and Execution",

    description:
      "Pricing and order execution conditions may differ between brokers and legal entities.",

    icon: ChartNoAxesCombined,
  },
];

function SpreadDriversPanel() {
  return (
    <Panel
      title="Major Factors Affecting XAUUSD Spreads"
      icon={<Activity size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
        {SPREAD_DRIVERS.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                  <Icon size={20} />
                </div>

                <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                  {item.title}
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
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
   METATRADER SPECIFICATIONS
========================================================= */

function MetaTraderSpreadPanel() {
  const steps = [
    {
      title: "Open Market Watch",

      description:
        "Locate XAUUSD or the relevant gold symbol in the platform's quotation list.",
    },

    {
      title: "Display the Spread Column",

      description:
        "Right-click the quotation list and enable the Spread column if it is hidden.",
    },

    {
      title: "Open Symbol Specification",

      description:
        "Right-click the gold instrument and select Specification.",
    },

    {
      title: "Review Contract and Price Information",

      description:
        "Check Contract Size, Digits, Tick Size and Tick Value.",
    },

    {
      title: "Calculate the Full Trading Cost",

      description:
        "Convert the quoted price difference into a monetary cost and include applicable additional fees.",
    },
  ];

  return (
    <Panel
      title="How to Check Gold Spreads on MetaTrader"
      icon={<Monitor size={22} />}
      footnote="Menu names and navigation may differ depending on the platform version, device and application."
    >
      <div className="space-y-2.5">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-sm font-black text-[#176ac8] sm:h-10 sm:w-10">
              {index + 1}
            </span>

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-sm">
                {step.title}
              </div>

              <div className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {step.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   COST COMPARISON CHECKLIST
========================================================= */

function CostComparisonChecklist() {
  const items = [
    "Compare the same gold instrument",

    "Verify the contract size in ounces",

    "Convert spreads into monetary costs",

    "Include opening and closing commissions",

    "Review long and short financing rates",

    "Compare average rather than minimum spreads",

    "Assess slippage and execution quality",

    "Verify the broker's regulatory entity",
  ];

  return (
    <Panel
      title="Gold Trading Cost Comparison Checklist"
      icon={<ShieldCheck size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2.5 rounded-lg border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <CheckCircle2
              size={19}
              className="shrink-0 text-[#14876b]"
            />

            <span className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[13px]">
              {item}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

const RELATED_ITEMS = [
  {
    title: "How to Trade Gold for Beginners",

    href: LINKS.goldBeginners,

    icon: BookOpen,
  },

  {
    title: "Gold Trading Profit and Loss Calculation",

    href: LINKS.goldProfit,

    icon: Calculator,
  },

  {
    title: "Standard vs Raw Spread Accounts",

    href: LINKS.standardRaw,

    icon: Scale,
  },

  {
    title: "Forex Swap and Overnight Fees",

    href: LINKS.swap,

    icon: Clock3,
  },

  {
    title: "Gold Price Forecast 2027",

    href: LINKS.goldForecast,

    icon: TrendingUp,
  },

  {
    title: "Risks of High-Leverage Trading",

    href: LINKS.leverage,

    icon: ShieldCheck,
  },
];

function RelatedArticles() {
  return (
    <Panel
      title="Related Gold Trading Guides"
      icon={<BookOpen size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {RELATED_ITEMS.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                <Icon size={20} />
              </div>

              <span className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {item.title}
              </span>

              <ArrowRight
                size={15}
                className="shrink-0 text-[#176ac8] transition group-hover:translate-x-1"
              />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   SOURCES
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="Sources and References"
      icon={<BookOpen size={21} />}
      footnote="These references are used to verify contract specifications, pricing conventions and trading platform information. All comparative cost calculations in this article are hypothetical examples."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={18} />
            </div>

            <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 text-[#102747] sm:text-xs">
              {source.title}
            </span>

            <ExternalLink
              size={14}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function GoldSpreadTradingCostsPage() {
  const brokers = await getGoldBrokers();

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
            The{" "}
            <Strong>
              gold spread (XAUUSD spread)
            </Strong>{" "}
            is one of the main costs associated
            with trading gold through online
            brokers. Its monetary value can
            vary significantly depending on
            the broker, account structure,
            contract size and market conditions.
          </Paragraph>

          <Paragraph>
            However, comparing gold brokers
            by their advertised spreads alone
            can be misleading. An account
            offering narrower spreads may
            charge additional commissions,
            resulting in a higher overall
            trading cost.
          </Paragraph>

          <Paragraph>
            Differences in pricing precision
            can also make gold spreads appear
            inconsistent between MetaTrader
            accounts. A spread of 30 points
            at one broker may represent the
            same price difference as 300
            points at another.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide explains
            how to calculate gold spreads in
            monetary terms, understand XAUUSD
            points and pips, compare Standard
            and Raw Spread accounts, and
            assess the complete cost of
            trading gold.
          </Paragraph>

          <GoldSpreadSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
========================================================= */}

      <ArticleSection
        id="what-is-gold-spread"
        eyebrow="Gold Trading Costs"
        title="What Is the Gold Spread (XAUUSD Spread)?"
      >
        <Paragraph>
          The gold spread is the difference
          between the quoted selling price,
          known as the <Strong>Bid</Strong>,
          and the quoted buying price,
          known as the <Strong>Ask</Strong>.
        </Paragraph>

        <Paragraph>
          When gold is displayed on a trading
          platform, brokers generally quote
          separate bid and ask prices rather
          than a single price at which both
          buying and selling can occur.
        </Paragraph>

        <BidAskPanel />

        <Paragraph>
          In the example above, the gold ask
          price is $4,200.30, while the bid
          price is $4,200.00. The difference
          is $0.30 per troy ounce.
        </Paragraph>

        <FormulaBox
          label="Gold Spread = Ask Price − Bid Price"
          formula="4200.30 − 4200.00"
          result="$0.30"
        />

        <SubHeading>
          Why does a gold trade start with a loss?
        </SubHeading>

        <Paragraph>
          When a buy position is opened at
          the ask price, its immediate
          closing value is generally based
          on the bid price.
        </Paragraph>

        <Paragraph>
          Because the bid price is lower
          than the ask price, the position
          may initially display an unrealized
          loss even if the underlying market
          midpoint has not changed.
        </Paragraph>

        <Paragraph>
          The reverse applies to sell
          positions, which are normally
          opened at the bid price and
          closed at the ask price.
        </Paragraph>

        <Paragraph>
          For a broader explanation of
          bid and ask pricing across
          financial markets, see our{" "}
          <InternalLink href={LINKS.spread}>
            guide to spreads in trading
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
========================================================= */}

      <ArticleSection
        id="gold-points-and-pips"
        eyebrow="Gold Pricing Conventions"
        title="What Is the Difference Between Points and Pips in Gold?"
      >
        <Paragraph>
          Understanding the difference
          between points and pips is
          particularly important when
          comparing XAUUSD spreads across
          brokers and trading platforms.
        </Paragraph>

        <Paragraph>
          In MetaTrader, a point generally
          refers to the unit of the final
          decimal place displayed in a
          symbol's price quotation.
        </Paragraph>

        <Paragraph>
          The pip convention used by a broker
          may differ from the platform's
          point size. Many gold trading
          instruments use a pip size of
          $0.01, while their prices may
          be displayed with two or three
          decimal places.
        </Paragraph>

        <GoldPointsPanel />

        <Paragraph>
          Consequently, a displayed spread
          of 300 points does not necessarily
          indicate that the broker is ten
          times more expensive than another
          broker displaying 30 points.
          Both quotations may represent
          exactly the same price difference.
        </Paragraph>

        <SubHeading>
          How much is one pip worth in XAUUSD?
        </SubHeading>

        <Paragraph>
          Assuming a standard gold contract
          represents 100 troy ounces and
          one pip equals a price movement
          of $0.01, the monetary value
          of one pip for a one-lot position
          is $1.
        </Paragraph>

        <FormulaBox
          label="Gold Pip Value for One Standard Lot"
          formula="100 × 0.01"
          result="$1.00"
        />

        <Note
          title="Always verify contract specifications"
          tone="blue"
        >
          Point sizes, pip conventions and
          contract sizes may vary. Converting
          the quoted spread into a monetary
          price difference is generally more
          reliable than comparing the number
          of displayed points alone.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
========================================================= */}

      <ArticleSection
        id="gold-spread-calculation"
        eyebrow="Practical Gold Calculations"
        title="How to Calculate the XAUUSD Spread Cost in Dollars"
      >
        <Paragraph>
          Calculating the monetary cost of
          the gold spread requires knowing
          the difference between the bid
          and ask prices and the number
          of ounces represented by the
          trading position.
        </Paragraph>

        <Paragraph>
          Many standard XAUUSD contracts
          represent 100 troy ounces per
          lot. When this specification
          applies, the spread cost can be
          estimated by multiplying the
          price difference by the contract
          size and number of lots.
        </Paragraph>

        <FormulaBox
          label="Spread Cost = Price Spread × Contract Size × Lots"
          formula="0.30 × 100 × 1"
          result="$30.00"
        />

        <GoldLotCostTable />

        <SubHeading>
          Gold spread calculation for 0.10 lot
        </SubHeading>

        <Paragraph>
          If a standard gold contract
          represents 100 ounces, a position
          of 0.10 lot represents 10 ounces.
          With a quoted spread of $0.30
          per ounce, the estimated
          monetary spread cost is $3.
        </Paragraph>

        <FormulaBox
          label="Spread Cost for a 0.10-Lot Position"
          formula="0.30 × 100 × 0.10"
          result="$3.00"
        />

        <SpreadCostMatrix />

        <Paragraph>
          These examples demonstrate that
          wider spreads and larger position
          sizes directly increase the
          estimated monetary spread cost.
        </Paragraph>

        <Paragraph>
          The examples represent the cost
          of one complete spread, assuming
          unchanged market midpoint and
          spread conditions between opening
          and closing the position.
        </Paragraph>

        <SubHeading>
          Is the gold spread charged twice?
        </SubHeading>

        <Paragraph>
          It is generally incorrect to
          automatically double the full
          quoted spread simply because a
          position is opened and closed.
        </Paragraph>

        <Paragraph>
          If the market midpoint and spread
          remain unchanged, the difference
          between the opening and closing
          execution prices represents one
          full spread.
        </Paragraph>

        <Paragraph>
          When spreads differ between entry
          and exit, the spread-related cost
          relative to the market midpoint
          can be represented by half of
          the entry spread plus half of
          the exit spread, assuming execution
          at the quoted prices.
        </Paragraph>

        <Paragraph>
          For additional calculations
          involving position size and gold
          price movements, read our guide
          to{" "}
          <InternalLink href={LINKS.goldProfit}>
            calculating gold trading profit and loss
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
========================================================= */}

      <ArticleSection
        id="standard-vs-raw"
        eyebrow="Trading Account Comparison"
        title="Standard vs Raw Spread: Which Account Has Lower Gold Trading Costs?"
      >
        <Paragraph>
          Online trading brokers frequently
          offer different pricing structures
          through Standard and Raw Spread
          account types.
        </Paragraph>

        <Paragraph>
          Standard accounts commonly
          incorporate broker pricing costs
          into the quoted spread. Raw Spread
          accounts may offer narrower
          spreads while charging a separate
          transaction commission.
        </Paragraph>

        <Paragraph>
          A narrower XAUUSD spread does not
          automatically result in a lower
          total trading cost. Any applicable
          round-turn commission must also
          be included.
        </Paragraph>

        <AccountCostComparison />

        <Paragraph>
          In this hypothetical comparison,
          the Standard account has a spread
          cost of $30 per lot, while the
          Raw Spread account has a complete
          spread and commission cost of $19.
        </Paragraph>

        <Paragraph>
          The outcome could be different
          if the Raw Spread account quoted
          a wider spread or applied a
          higher commission to gold than
          to major currency pairs.
        </Paragraph>

        <SubHeading>
          How much narrower must a raw spread be?
        </SubHeading>

        <Paragraph>
          If a Raw Spread account charges
          a total commission of $7 per lot,
          and the contract size is 100
          ounces, its gold spread must be
          at least $0.07 per ounce narrower
          to offset the commission, assuming
          equivalent other trading costs.
        </Paragraph>

        <AccountBreakEvenPanel />

        <Paragraph>
          This approach allows traders
          to compare two pricing models
          using the same position size
          and monetary unit rather than
          relying on advertised minimum
          spreads alone.
        </Paragraph>

        <Paragraph>
          For a more extensive account
          comparison, explore our guide to{" "}
          <InternalLink href={LINKS.standardRaw}>
            Standard vs Raw Spread accounts
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
          COMMERCIAL BROKER PLACEMENT
========================================================= */}

      <ArticleSection
        id="gold-brokers-comparison"
        eyebrow="Gold Broker Comparison"
        title="How to Compare XAUUSD Spreads Across Gold Trading Brokers"
      >
        <Paragraph>
          Gold trading costs can differ
          considerably between online
          brokers and even between
          individual accounts offered
          by the same company.
        </Paragraph>

        <Paragraph>
          A meaningful comparison should
          consider typical XAUUSD spreads,
          complete transaction commissions,
          contract size, financing charges
          and execution conditions.
        </Paragraph>

        <Paragraph>
          The following brokers are examples
          of providers offering access to
          gold trading instruments. Their
          review ratings and account links
          are retrieved from the Broker
          Alarab database.
        </Paragraph>

        <GoldBrokerCards brokers={brokers} />

        <GoldComparisonCTA />

        <SubHeading>
          Does a higher broker rating mean lower gold spreads?
        </SubHeading>

        <Paragraph>
          A broker's overall rating reflects
          multiple evaluation criteria and
          should not be interpreted as
          a direct measure of the lowest
          XAUUSD trading costs.
        </Paragraph>

        <Paragraph>
          A highly rated broker may offer
          strong regulation, trading
          platforms and customer services
          while applying different
          gold pricing structures across
          its accounts.
        </Paragraph>

        <Paragraph>
          Traders should also verify the
          applicable regulatory entity
          and account protections, which
          can be reviewed through our{" "}
          <InternalLink href={LINKS.licenses}>
            financial regulation directory
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
========================================================= */}

      <ArticleSection
        id="gold-trading-costs"
        eyebrow="Total Transaction Costs"
        title="What Other Fees Are Involved in Trading Gold?"
      >
        <Paragraph>
          The XAUUSD spread represents only
          one component of overall gold
          trading costs. Depending on the
          account and instrument, a position
          may also incur commissions,
          overnight financing charges and
          other execution-related costs.
        </Paragraph>

        <TradingCostsPanel />

        <SubHeading>
          Gold trading commissions
        </SubHeading>

        <Paragraph>
          Trading commissions may be
          calculated per lot, per transaction
          side or as the complete round-turn
          cost of opening and closing a
          trading position.
        </Paragraph>

        <Paragraph>
          For example, a commission of $3.50
          per side would result in a total
          commission of $7 for opening
          and closing a one-lot position.
        </Paragraph>

        <SubHeading>
          Gold overnight financing fees
        </SubHeading>

        <Paragraph>
          Holding a gold CFD position beyond
          the broker's daily rollover time
          may result in an overnight
          financing charge or credit.
        </Paragraph>

        <Paragraph>
          These amounts can differ between
          long and short positions and
          may be affected by the broker's
          financing schedule and instrument
          specifications.
        </Paragraph>

        <Paragraph>
          Traders should check the current
          Swap Long and Swap Short values,
          including any multiple-day
          financing adjustments that apply
          to their instrument.
        </Paragraph>

        <Paragraph>
          Read our guide to{" "}
          <InternalLink href={LINKS.swap}>
            overnight trading fees and swap calculations
          </InternalLink>{" "}
          for a more detailed explanation.
        </Paragraph>

        <SubHeading>
          Slippage when trading gold
        </SubHeading>

        <Paragraph>
          Slippage occurs when an order
          is executed at a price different
          from the requested or expected
          price.
        </Paragraph>

        <Paragraph>
          Gold can experience rapid price
          movements, particularly around
          important economic announcements.
          As a result, actual execution
          may be better or worse than the
          price observed before submitting
          the order.
        </Paragraph>

        <TotalCostExample />

        <Paragraph>
          When reviewing realized trading
          results, it is important not to
          deduct spread or slippage costs
          again if the profit and loss
          calculation already uses actual
          opening and closing execution
          prices.
        </Paragraph>

        <Paragraph>
          Separate commissions and financing
          charges should be included
          according to how they are
          recorded in the account statement.
        </Paragraph>

        <GoldBreakEvenExample />
      </ArticleSection>

      {/* =====================================================
          SECTION 7
========================================================= */}

      <ArticleSection
        id="spread-volatility"
        eyebrow="Gold Market Liquidity"
        title="When Do XAUUSD Spreads Widen or Narrow?"
      >
        <Paragraph>
          Gold spreads can change throughout
          the trading day as market liquidity,
          price volatility and broker pricing
          conditions evolve.
        </Paragraph>

        <Paragraph>
          Floating spreads are particularly
          sensitive to rapid changes in the
          availability of executable market
          prices.
        </Paragraph>

        <SpreadDriversPanel />

        <SubHeading>
          Gold spreads during economic news
        </SubHeading>

        <Paragraph>
          Gold market activity can increase
          around major US economic releases,
          including inflation data,
          Non-Farm Payrolls and Federal
          Reserve interest rate decisions.
        </Paragraph>

        <Paragraph>
          During these periods, rapid
          market repricing may lead to
          wider spreads and greater
          uncertainty surrounding execution
          prices.
        </Paragraph>

        <Paragraph>
          Upcoming economic announcements
          can be monitored using our{" "}
          <InternalLink href={LINKS.calendar}>
            economic calendar
          </InternalLink>
          .
        </Paragraph>

        <SpreadVolatilityChart />

        <SubHeading>
          Are gold spreads lower during the New York session?
        </SubHeading>

        <Paragraph>
          Gold may benefit from stronger
          market liquidity when the London
          and New York trading sessions
          overlap.
        </Paragraph>

        <Paragraph>
          However, active trading hours
          do not guarantee narrower spreads,
          particularly when significant
          economic announcements occur
          during those sessions.
        </Paragraph>

        <Paragraph>
          Gold trading hours and daily
          breaks may also differ between
          individual broker instruments.
          Use the{" "}
          <InternalLink href={LINKS.marketHours}>
            market hours tool
          </InternalLink>{" "}
          to follow major global trading
          sessions.
        </Paragraph>

        <Note
          title="A narrow spread does not guarantee execution quality"
          tone="blue"
        >
          A broker may display a very
          narrow spread at a particular
          moment, while actual execution
          prices depend on market conditions
          and the order execution model.
          Spread and slippage should be
          assessed together.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
========================================================= */}

      <ArticleSection
        id="metatrader-gold-spread"
        eyebrow="Trading Platforms"
        title="How to Check XAUUSD Spreads in MetaTrader 4 and MetaTrader 5"
      >
        <Paragraph>
          Gold spreads can be checked
          directly using the bid and ask
          quotations displayed on the
          trading platform.
        </Paragraph>

        <Paragraph>
          MetaTrader also provides symbol
          specifications and spread
          information that help traders
          understand the pricing structure
          of individual instruments.
        </Paragraph>

        <MetaTraderSpreadPanel />

        <SubHeading>
          Important XAUUSD contract specifications
        </SubHeading>

        <Panel
          title="Gold Trading Symbol Specifications"
          icon={<Monitor size={21} />}
        >
          <DataTable
            headers={[
              "Specification",
              "Description",
            ]}
            rows={[
              [
                <NumberValue
                  key="contract"
                  className="font-black text-[#176ac8]"
                >
                  Contract Size
                </NumberValue>,
                "Number of ounces represented by one lot.",
              ],

              [
                <NumberValue
                  key="digits"
                  className="font-black text-[#176ac8]"
                >
                  Digits
                </NumberValue>,
                "Number of decimal places shown in the quotation.",
              ],

              [
                <NumberValue
                  key="spread"
                  className="font-black text-[#176ac8]"
                >
                  Spread
                </NumberValue>,
                "Difference between bid and ask prices.",
              ],

              [
                <NumberValue
                  key="tick"
                  className="font-black text-[#176ac8]"
                >
                  Tick Size
                </NumberValue>,
                "Minimum price increment specified for the instrument.",
              ],

              [
                <NumberValue
                  key="tick-value"
                  className="font-black text-[#176ac8]"
                >
                  Tick Value
                </NumberValue>,
                "Monetary value of the specified price increment.",
              ],

              [
                <NumberValue
                  key="swap"
                  className="font-black text-[#176ac8]"
                >
                  Swap
                </NumberValue>,
                "Applicable overnight financing specifications.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Traders should also verify that
          they are reviewing the correct
          gold instrument. Some brokers
          use different symbols or suffixes
          to distinguish account types,
          contract specifications or
          trading environments.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
========================================================= */}

      <ArticleSection
        id="compare-gold-costs"
        eyebrow="Comparing Trading Accounts"
        title="How to Find and Compare Lower Gold Trading Costs"
      >
        <Paragraph>
          There is no universal XAUUSD
          spread that represents the
          lowest total trading cost for
          every trader.
        </Paragraph>

        <Paragraph>
          Overall expenses depend on
          position size, trading frequency,
          account structure, holding
          duration and actual execution
          conditions.
        </Paragraph>

        <CostComparisonChecklist />

        <SubHeading>
          Minimum spread vs average spread
        </SubHeading>

        <Paragraph>
          An advertised minimum spread
          represents the lowest quoted
          spread that may be available
          under particular conditions.
          It does not necessarily reflect
          the spread experienced during
          ordinary trading activity.
        </Paragraph>

        <Paragraph>
          Average spreads can provide
          more useful information when
          the measurement period, account
          type, instrument and market
          conditions are clearly specified.
        </Paragraph>

        <SubHeading>
          How spread costs affect gold scalping
        </SubHeading>

        <Paragraph>
          Traders who execute numerous
          short-duration positions may
          experience substantial cumulative
          transaction costs even when
          the spread difference between
          individual trades appears small.
        </Paragraph>

        <Paragraph>
          For example, a difference of
          just $2 in the total cost of
          otherwise identical positions
          would result in a cumulative
          cost difference of $100 over
          50 such positions.
        </Paragraph>

        <FormulaBox
          label="Cumulative Difference in Trading Costs"
          formula="$2 × 50"
          result="$100"
        />

        <Paragraph>
          This calculation illustrates
          the cumulative effect of
          transaction costs and is not
          a recommendation to increase
          trading frequency.
        </Paragraph>

        <SubHeading>
          Short-term trading vs longer holding periods
        </SubHeading>

        <Paragraph>
          Spreads and commissions may
          account for a larger share
          of transaction costs when
          positions are opened and
          closed frequently.
        </Paragraph>

        <Paragraph>
          Overnight financing can become
          more significant when leveraged
          gold positions remain open for
          several days or longer.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison tool
          </InternalLink>{" "}
          allows users to explore available
          account structures and broker
          trading conditions.
        </Paragraph>

        <Note
          title="Higher leverage does not reduce spread costs"
          tone="blue"
        >
          Increasing leverage does not
          reduce the monetary spread cost
          when the position size, contract
          size and quoted spread remain
          unchanged. Leverage can affect
          margin requirements and may
          increase the potential for
          substantial losses when exposure
          is increased.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
========================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Gold Spread and Trading Costs – Frequently Asked Questions"
      >
        <FAQItem question="What is the XAUUSD spread?">
          The XAUUSD spread is the
          difference between the quoted
          buying price and selling price
          of gold against the US dollar.
          Its monetary cost depends on
          the contract size and trading
          volume.
        </FAQItem>

        <FAQItem question="What is a normal spread for gold?">
          There is no universal normal
          gold spread. Quoted spreads
          vary by broker, account structure,
          pricing precision, market
          liquidity and trading conditions.
          Compare actual quotations and
          relevant account spread averages.
        </FAQItem>

        <FAQItem question="How much are 30 points in XAUUSD?">
          If the platform's point size is
          $0.01, a spread of 30 points
          represents a difference of
          $0.30 per ounce. For a standard
          lot representing 100 ounces,
          the estimated spread cost is $30.
        </FAQItem>

        <FAQItem question="Why do some brokers display a gold spread of 300 points?">
          Some brokers display gold prices
          with three decimal places.
          When one point equals $0.001,
          a spread of 300 points represents
          a price difference of $0.30
          per ounce.
        </FAQItem>

        <FAQItem question="How much does a 0.01-lot gold spread cost?">
          If one standard lot represents
          100 ounces and the spread is
          $0.30 per ounce, a 0.01-lot
          position represents one ounce
          and has an estimated spread
          cost of $0.30 before additional
          charges.
        </FAQItem>

        <FAQItem question="Are Raw Spread accounts cheaper for trading gold?">
          Raw Spread accounts may be
          less expensive when their
          narrower spreads sufficiently
          offset the applicable commissions.
          The result depends on total
          transaction costs and actual
          execution conditions.
        </FAQItem>

        <FAQItem question="Can I trade gold with zero spread?">
          Some accounts may offer spreads
          starting from zero during
          particular market conditions.
          However, zero-spread availability
          may be limited, and separate
          commissions or other charges
          may still apply.
        </FAQItem>

        <FAQItem question="When are gold spreads highest?">
          Gold spreads may widen during
          periods of reduced liquidity,
          elevated volatility, major
          economic news and certain
          market opening or closing
          periods.
        </FAQItem>

        <FAQItem question="Are gold commissions charged per trade or per side?">
          Commission structures differ
          between brokers and accounts.
          Some brokers quote commissions
          per transaction side, while
          others specify the complete
          round-turn cost of opening
          and closing a position.
        </FAQItem>

        <FAQItem question="Does leverage affect gold spread costs?">
          Leverage does not directly
          change the spread cost of an
          identical position. However,
          leverage may allow larger
          market exposure, which can
          increase both monetary
          trading costs and the risk
          of substantial losses.
        </FAQItem>

        <FAQItem question="Which brokers offer the lowest gold trading costs?">
          No broker can be identified
          as the lowest-cost provider
          for every trading situation.
          Compare average gold spreads,
          commissions, financing fees,
          contract specifications and
          execution conditions. Explore
          our{" "}
          <InternalLink href={LINKS.goldBrokers}>
            gold trading broker comparison
          </InternalLink>{" "}
          for further account and broker
          information.
        </FAQItem>

        <div className="my-7 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:p-6">
          <div className="flex items-center gap-2.5">
            <Calculator
              size={23}
              className="shrink-0 text-[#176ac8]"
            />

            <h3 className="!m-0 text-[14px] font-black text-[#102747] sm:text-lg">
              Final Thoughts on Gold Trading Costs
            </h3>
          </div>

          <p className="!mb-0 !mt-3 text-[13px] leading-7 text-slate-700 sm:text-[14px] sm:leading-8">
            The true cost of trading gold
            extends beyond the advertised
            XAUUSD spread. A meaningful
            comparison requires understanding
            contract sizes, quotation precision,
            round-turn commissions, overnight
            financing and execution conditions.
            Converting spreads into monetary
            costs for identical positions
            provides a clearer basis for
            comparing different brokers and
            trading accounts.
          </p>
        </div>

        <div className="my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div>
            <div className="text-[13px] font-black text-amber-900">
              Gold Trading Risk Disclaimer
            </div>

            <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-xs">
              Trading gold through leveraged
              CFDs involves a high risk of
              loss. Lower spreads and
              commissions do not guarantee
              profitable trading or protect
              investors against adverse
              market movements. All
              calculations in this article
              are illustrative and provided
              for educational purposes.
            </p>
          </div>
        </div>

        <RelatedArticles />

        <SourcesPanel />
      </ArticleSection>
    </ArticleLayout>
  );
}