import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  Activity,
  LockKeyhole,
  BarChart3,
  Calculator,
  CalendarDays,
  Clock3,
  Wallet,
  AlertTriangle,
  CheckCircle2,
  Info,
  Layers3,
} from "lucide-react";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Strong,
  ArticleList,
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
   TRADING GUIDES
   FIXED VS VARIABLE SPREAD
   ENGLISH ARTICLE
========================================================= */

const SLUG = "fixed-vs-variable-spread";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/trading-guides";

const HERO_IMAGE =
  "/articles/fixed-vs-variable-spread.webp";

const ARTICLE = {
  title:
    "Fixed vs. Variable Spreads in Forex Trading",

  seoTitle:
    "Fixed vs Variable Spreads in Forex Explained",

  shortTitle:
    "Fixed vs Variable Spreads",

  description:
    "Compare fixed and variable forex spreads, their advantages, trading costs and behaviour during economic news, with practical EUR/USD examples and broker comparisons.",

  subcategory: CATEGORY,

  author: "Broker Alarab Editorial Team",

  published: "2026-12-19",

  modified: "2026-12-19",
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

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "Comparison of fixed and variable forex spreads, market liquidity, economic news and trading costs",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "Forex Spreads",
    "Fixed Spread",
    "Variable Spread",
    "Floating Spread",
    "Forex Trading",
    "Trading Costs",
    "Forex Trading Accounts",
  ],

  keywords: [
    "fixed vs variable spread",
    "fixed vs floating spread forex",
    "fixed spread vs variable spread forex",
    "what is a fixed spread",
    "what is a variable spread",
    "fixed spread advantages and disadvantages",
    "variable spread advantages and disadvantages",
    "which forex spread is better",
    "forex spread comparison",
    "forex trading costs",
    "spread widening during news",
    "floating spread forex brokers",
    "low spread forex brokers",
    "EURUSD spread calculation",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Fixed Spread",
    },
    {
      "@type": "Thing",
      name: "Variable Spread",
    },
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "fixed-spread",
    label: "What Is a Fixed Spread?",
  },
  {
    id: "variable-spread",
    label: "What Is a Variable Spread?",
  },
  {
    id: "spread-comparison",
    label: "Fixed vs Variable Spread Comparison",
  },
  {
    id: "spread-cost-example",
    label: "Practical Spread Cost Example",
  },
  {
    id: "spread-market-conditions",
    label: "How Market Conditions Affect Spreads",
  },
  {
    id: "which-spread-is-better",
    label: "Which Spread Is Cheaper?",
  },
  {
    id: "spread-brokers",
    label: "Forex Brokers and Spread Comparison",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  spreadGuide:
    "/en/learn-trading/spread",

  standardRaw:
    "/en/articles/standard-vs-raw-spread",

  executionModels:
    "/en/articles/ecn-vs-stp-forex-brokers",

  lowestSpread:
    "/en/lowest-spread-brokers",

  economicCalendar:
    "/en/tools/economic-calendar",

  marketHours:
    "/en/tools/market-hours",

  swapFees:
    "/en/articles/forex-swap-fees-calculation",

  compare: "/en/compare",
};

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
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white sm:!my-6">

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

/* =========================================================
   FIXED VS VARIABLE SPREAD SUMMARY
========================================================= */

const spreadTypes = [
  {
    title: "Fixed Spread",
    subtitle: "Defined Pricing",
    icon: LockKeyhole,
    description:
      "A predetermined bid-ask difference during the periods and conditions specified by the broker.",
    points: [
      "More predictable spread costs",
      "May not benefit from tighter market spreads",
    ],
    style:
      "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
  },
  {
    title: "Variable Spread",
    subtitle: "Floating Pricing",
    icon: Activity,
    description:
      "A bid-ask difference that changes with liquidity, volatility and market pricing.",
    points: [
      "May narrow during high liquidity",
      "Can widen during economic news",
    ],
    style:
      "border-emerald-100 bg-emerald-50 text-emerald-700",
  },
];

function SpreadTypesSummary() {
  return (
    <Panel
      title="Fixed vs Variable Spreads at a Glance"
      icon={<ArrowLeftRight size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        {spreadTypes.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`min-w-0 rounded-xl border p-2.5 sm:p-5 ${item.style}`}
            >

              <div className="flex items-center gap-2 sm:gap-3">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">

                  <Icon size={22} />

                </div>

                <div className="min-w-0">

                  <div className="text-[12px] font-black leading-5 sm:text-[20px] sm:leading-7">
                    {item.title}
                  </div>

                  <div className="text-[9px] font-bold opacity-80 sm:text-[12px]">
                    {item.subtitle}
                  </div>

                </div>

              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:mt-3 sm:text-[13px] sm:leading-7">

                {item.description}

              </div>

              <div className="mt-2 space-y-1.5 border-t border-current/10 pt-2 sm:mt-4 sm:pt-3">

                {item.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-1.5 text-[10px] font-bold leading-5 sm:text-[12px] sm:leading-6"
                  >

                    <CheckCircle2
                      size={14}
                      className="mt-0.5 shrink-0"
                    />

                    {point}

                  </div>
                ))}

              </div>

            </div>
          );
        })}

      </div>

    </Panel>
  );
}

/* =========================================================
   SPREAD COMPARISON TABLE
========================================================= */

const spreadComparison = [
  {
    title: "Pricing",
    fixed: "Predetermined",
    variable: "Market-dependent",
  },
  {
    title: "Cost Predictability",
    fixed: "Higher",
    variable: "Lower",
  },
  {
    title: "High Liquidity",
    fixed: "Remains at defined level",
    variable: "May narrow",
  },
  {
    title: "Economic News",
    fixed: "Exceptions may apply",
    variable: "May widen",
  },
  {
    title: "Commissions",
    fixed: "Account-dependent",
    variable: "Account-dependent",
  },
  {
    title: "Order Execution",
    fixed: "Broker execution policy",
    variable: "Broker execution policy",
  },
  {
    title: "Overall Cost",
    fixed: "Not always cheaper",
    variable: "Market-dependent",
  },
];

function SpreadComparisonTable() {
  return (
    <Panel
      title="Fixed vs Variable Spread Comparison"
      icon={<Layers3 size={21} />}
    >

      {/* Mobile */}

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:hidden">

        <div className="grid grid-cols-[0.95fr_1fr_1fr] items-center bg-[#e8f0f8] text-[11px] font-black text-[#102747]">

          <div className="p-2">
            Factor
          </div>

          <div className="p-2 text-center text-[#176ac8]">
            Fixed
          </div>

          <div className="p-2 text-center text-emerald-700">
            Variable
          </div>

        </div>

        {spreadComparison.map((row, index) => (
          <div
            key={row.title}
            className={`grid grid-cols-[0.95fr_1fr_1fr] items-center border-t border-[#e5edf5] ${
              index % 2
                ? "bg-[#f8fafc]"
                : "bg-white"
            }`}
          >

            <div className="min-w-0 break-words p-2 text-[10px] font-black leading-5 text-[#102747]">

              {row.title}

            </div>

            <div className="min-w-0 break-words p-2 text-center text-[10px] font-bold leading-5 text-slate-600">

              {row.fixed}

            </div>

            <div className="min-w-0 break-words p-2 text-center text-[10px] font-bold leading-5 text-slate-600">

              {row.variable}

            </div>

          </div>
        ))}

      </div>

      {/* Tablet & Desktop */}

      <div className="hidden overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:block">

        <table className="!m-0 w-full table-fixed border-collapse text-left">

          <thead>

            <tr className="bg-[#e8f0f8]">

              <th className="w-[30%] p-3 text-[13px] font-black text-[#102747] lg:text-[14px]">
                Comparison Factor
              </th>

              <th className="w-[35%] p-3 !text-center text-[13px] font-black text-[#176ac8] lg:text-[14px]">
                Fixed Spread
              </th>

              <th className="w-[35%] p-3 !text-center text-[13px] font-black text-emerald-700 lg:text-[14px]">
                Variable Spread
              </th>

            </tr>

          </thead>

          <tbody>

            {spreadComparison.map((row, index) => (
              <tr
                key={row.title}
                className={`border-t border-[#e5edf5] ${
                  index % 2
                    ? "bg-[#f8fafc]"
                    : "bg-white"
                }`}
              >

                <td className="p-3 text-[12px] font-black text-[#102747] lg:text-[13px]">

                  {row.title}

                </td>

                <td className="p-3 !text-center text-[12px] leading-6 text-slate-600 lg:text-[13px]">

                  {row.fixed}

                </td>

                <td className="p-3 !text-center text-[12px] leading-6 text-slate-600 lg:text-[13px]">

                  {row.variable}

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[12px]">

        Spread conditions, commissions and execution
        policies may vary by broker, account type,
        financial instrument and regulated entity.

      </div>

    </Panel>
  );
}

/* =========================================================
   SPREAD COST EXAMPLES
========================================================= */

const EXAMPLE_FIXED_SPREAD = 2;

const EXAMPLE_PIP_VALUE = 10;

const costExamples = [
  {
    title: "High Liquidity",
    variable: 0.6,
  },
  {
    title: "Normal Conditions",
    variable: 1.2,
  },
  {
    title: "High Volatility",
    variable: 4.5,
  },
];

function SpreadCostExample() {
  const fixedCost =
    EXAMPLE_FIXED_SPREAD * EXAMPLE_PIP_VALUE;

  return (
    <Panel
      title="EUR/USD Spread Cost Example"
      icon={<Calculator size={21} />}
    >

      <div className="mb-3 grid grid-cols-3 gap-2 sm:gap-3">

        <div className="rounded-lg border border-[#dce6ef] bg-white p-2 text-center sm:p-4">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            Currency Pair
          </div>

          <div className="mt-1 text-[15px] font-black text-[#102747] sm:text-[24px]">
            EUR/USD
          </div>

        </div>

        <div className="rounded-lg border border-[#dce6ef] bg-white p-2 text-center sm:p-4">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            Trade Size
          </div>

          <div className="mt-1 text-[15px] font-black text-[#176ac8] sm:text-[24px]">
            1 Lot
          </div>

        </div>

        <div className="rounded-lg border border-[#dce6ef] bg-white p-2 text-center sm:p-4">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            Pip Value
          </div>

          <div className="mt-1 text-[15px] font-black text-emerald-700 sm:text-[24px]">
            $10
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {costExamples.map((item) => {
          const variableCost =
            item.variable * EXAMPLE_PIP_VALUE;

          const cheaper =
            variableCost < fixedCost
              ? "Variable"
              : "Fixed";

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >

              <div className="mb-2 text-[12px] font-black text-[#102747] sm:text-[15px]">

                {item.title}

              </div>

              <div className="grid grid-cols-2 gap-2">

                <div className="rounded-lg border border-blue-100 bg-[#edf5ff] p-2 text-center sm:p-3">

                  <div className="text-[10px] font-bold text-[#176ac8] sm:text-[12px]">
                    Fixed
                  </div>

                  <div className="mt-1 text-[21px] font-black text-[#176ac8] sm:text-[28px]">
                    ${fixedCost}
                  </div>

                  <div className="text-[10px] text-slate-500 sm:text-[11px]">
                    2.0 Pips
                  </div>

                </div>

                <div
                  className={`rounded-lg border p-2 text-center sm:p-3 ${
                    variableCost < fixedCost
                      ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                      : "border-red-100 bg-red-50 text-red-700"
                  }`}
                >

                  <div className="text-[10px] font-bold sm:text-[12px]">
                    Variable
                  </div>

                  <div className="mt-1 text-[21px] font-black sm:text-[28px]">
                    ${variableCost}
                  </div>

                  <div className="text-[10px] text-slate-500 sm:text-[11px]">
                    {item.variable.toFixed(1)} Pips
                  </div>

                </div>

              </div>

              <div className="mt-2 rounded-md bg-slate-50 py-1.5 text-center text-[11px] font-bold text-slate-700 sm:text-[12px]">

                Lower Cost: {cheaper}

              </div>

            </div>
          );
        })}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-[10px] leading-5 text-slate-500 sm:text-[12px] sm:leading-6">

        <Info
          size={16}
          className="mt-0.5 shrink-0 text-[#176ac8]"
        />

        Hypothetical examples assume a USD-denominated
        account, a standard lot of 100,000 units,
        no commissions or slippage, and no exceptions
        to fixed spread pricing. Figures illustrate
        spread costs rather than guaranteed total
        transaction costs.

      </div>

    </Panel>
  );
}

/* =========================================================
   MARKET CONDITIONS
========================================================= */

const marketConditions = [
  {
    title: "High Liquidity",
    icon: BarChart3,
    description:
      "Variable spreads may narrow when bid and ask prices are closer together.",
    style:
      "border-emerald-100 bg-emerald-50 text-emerald-700",
  },
  {
    title: "Economic News",
    icon: CalendarDays,
    description:
      "Unexpected economic data may cause spreads to widen.",
    style:
      "border-amber-200 bg-amber-50 text-amber-800",
  },
  {
    title: "Daily Rollover",
    icon: Clock3,
    description:
      "Available liquidity may decline around the daily trading rollover.",
    style:
      "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
  },
  {
    title: "Market Opens",
    icon: Activity,
    description:
      "Price gaps and increased volatility may affect available spreads.",
    style:
      "border-red-100 bg-red-50 text-red-700",
  },
];

function MarketConditionCards() {
  return (
    <Panel
      title="When Do Forex Spreads Change?"
      icon={<Activity size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 sm:gap-3">

        {marketConditions.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`rounded-xl border p-2.5 sm:p-4 ${item.style}`}
            >

              <div className="flex items-center gap-2">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white sm:h-10 sm:w-10">

                  <Icon size={20} />

                </div>

                <div className="text-[12px] font-black leading-5 sm:text-[14px]">

                  {item.title}

                </div>

              </div>

              <p className="!mb-0 !mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">

                {item.description}

              </p>

            </div>
          );
        })}

      </div>

    </Panel>
  );
}

/* =========================================================
   TRADING COST COMPARISON CTA
========================================================= */

function LowestSpreadCTA() {
  return (
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#24486f] bg-gradient-to-r from-[#102747] to-[#20486f] p-3.5 sm:p-6">

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-5">

        <div className="flex min-w-0 items-center gap-3 sm:gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#dfb65a] sm:h-16 sm:w-16">

            <BarChart3 size={28} />

          </div>

          <div className="min-w-0">

            <h3 className="!m-0 text-[15px] font-black leading-6 !text-white sm:text-[21px]">

              Compare Low Spread Forex Brokers

            </h3>

            <p className="!mb-0 !mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">

              Explore average spreads, commissions
              and forex account types.

            </p>

          </div>

        </div>

        <Link
          href={LINKS.lowestSpread}
          className="flex min-h-[43px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#dfb65a] px-5 py-2 text-[12px] font-black !text-[#102747] !no-underline hover:bg-amber-300 sm:text-[13px]"
        >

          Compare Spreads

          <ArrowRight size={16} />

        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   BROKER COMMERCIAL PLACEMENTS
========================================================= */

const BROKER_SLUGS = [
  "xm",
  "equiti",
  "tickmill",
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

const brokerDescriptions: Record<string, string> = {
  xm:
    "Explore XM trading accounts, forex spreads, commissions and currency pair trading conditions.",

  equiti:
    "Compare Equiti account types, trading costs, spreads and commissions across available accounts.",

  tickmill:
    "Explore Tickmill trading accounts, forex spreads, commission structures and instrument specifications.",
};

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
        "Spread article EN brokers:",
        error.message
      );

      return [];
    }

    const brokers =
      (data ?? []) as ArticleBroker[];

    return BROKER_SLUGS
      .map((slug) =>
        brokers.find(
          (broker) => broker.slug === slug
        )
      )
      .filter(
        (broker): broker is ArticleBroker =>
          broker !== undefined
      );
  } catch (error) {
    console.error(
      "Spread article EN broker request failed:",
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

function SpreadBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-r from-[#102747] to-[#284666] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <Wallet
            size={25}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">

            Forex Brokers and Trading Costs

          </h3>

        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">

          Explore forex account types, spreads,
          commissions and trading conditions.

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

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-2.5 shadow-sm sm:p-4"
            >

              <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col">

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex h-[70px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[110px] sm:w-full sm:flex-none lg:h-[125px]"
                >

                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`${name} broker logo`}
                      loading="lazy"
                      className="!m-0 !block !h-[70px] !w-[155px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
                      style={{
                        transform:
                          broker.slug === "exness"
                            ? "scale(0.95)"
                            : "scale(1.4)",
                      }}
                    />
                  ) : (
                    <span className="text-center text-[19px] font-black text-[#102747]">

                      {name}

                    </span>
                  )}

                </Link>

                <div className="flex h-[49px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[55px] sm:w-full">

                  <span className="text-[17px] text-amber-500">
                    ★
                  </span>

                  <span className="text-[19px] font-black text-[#176ac8] sm:text-[24px]">

                    {broker.rating !== null
                      ? Number(broker.rating).toFixed(2)
                      : "—"}

                  </span>

                  <span className="text-[10px] text-slate-500">
                    / 5
                  </span>

                </div>

              </div>

              <div className="mt-3 hidden text-center text-[16px] font-black text-[#102747] sm:block">

                {name}

              </div>

              <p className="!my-3 hidden flex-1 text-center text-[11px] leading-6 text-slate-600 sm:block sm:text-[12px]">

                {brokerDescriptions[broker.slug]}

              </p>

              <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-auto sm:grid-cols-1">

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
                  >

                    Open Account

                  </a>
                )}

                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 ${
                    !accountUrl
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
                >

                  Read Review

                </Link>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">

        Displayed brokers are part of the Broker Alarab
        directory and are not presented as a ranking.
        Inclusion does not imply that a broker offers
        fixed spread accounts. Broker Alarab may earn
        commissions from referral links. Trading
        conditions and service availability may vary
        by jurisdiction, account type and regulated entity.

      </div>

    </aside>
  );
}

/* =========================================================
   TOTAL TRADING COST
========================================================= */

function TradingCostFactors() {
  const factors = [
    {
      title: "Spread",
      description: "Difference between bid and ask prices",
      icon: ArrowLeftRight,
    },
    {
      title: "Commission",
      description: "Transaction charges, if applicable",
      icon: Wallet,
    },
    {
      title: "Swap Fees",
      description: "Overnight financing charges or credits",
      icon: Clock3,
    },
    {
      title: "Slippage",
      description: "Difference in the execution price",
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="Components of Total Trading Costs"
      icon={<Calculator size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

        {factors.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >

              <div className="flex items-center gap-2">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#176ac8] sm:h-10 sm:w-10">

                  <Icon size={19} />

                </div>

                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">

                  {item.title}

                </div>

              </div>

              <div className="mt-1.5 text-[10px] leading-5 text-slate-500 sm:mt-2 sm:text-[12px] sm:leading-6">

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
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "What is the difference between fixed and variable forex spreads?",

    answer:
      "A fixed spread remains at a predetermined level during the specified periods and conditions. A variable spread fluctuates according to market liquidity, volatility and pricing conditions. Neither pricing model is necessarily cheaper in every market environment.",
  },
  {
    question:
      "Are fixed or variable spreads cheaper?",

    answer:
      "Variable spreads may be cheaper during periods of high liquidity, while fixed spreads can provide more predictable spread costs. The actual cost depends on average spreads, commissions, execution conditions and the applicable account terms.",
  },
  {
    question:
      "Can fixed spreads change during economic news?",

    answer:
      "Some fixed spread pricing arrangements include exceptions during extraordinary market conditions or specify different fixed levels for defined trading periods. The applicable broker terms determine when fixed pricing applies.",
  },
  {
    question:
      "Is a variable spread the same as a raw spread?",

    answer:
      "No. A variable spread describes how the bid-ask difference changes with market conditions. A raw spread typically refers to a pricing structure with lower quoted spreads and potentially separate commissions. Standard accounts can also have variable spreads.",
  },
  {
    question:
      "Do fixed spreads prevent slippage?",

    answer:
      "No. A fixed bid-ask difference does not guarantee the exact execution price. Slippage may occur when market prices or liquidity change between order submission and execution.",
  },
  {
    question:
      "Why do forex spreads widen during news releases?",

    answer:
      "Economic announcements can increase volatility and reduce available liquidity. This may cause bid and ask prices to move further apart, resulting in wider variable spreads.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function FixedVsVariableSpreadENPage() {
  const brokers = await getArticleBrokers();

  return (
    <ArticleLayout

      language="en"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="Forex Trading Costs Guide"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }

      heroImageCaption="Fixed and variable spread pricing, market liquidity and forex trading costs – Broker Alarab"

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={
        <>
          <Paragraph>

            When comparing forex trading accounts,
            traders often encounter two pricing models:
            fixed spreads and variable spreads,
            also known as floating spreads.

            The difference extends beyond the quoted
            trading cost and includes how that cost
            responds to changing market conditions.

          </Paragraph>

          <Paragraph>

            Our introductory guide to{" "}

            <InternalLink href={LINKS.spreadGuide}>
              what a spread is in forex trading
            </InternalLink>

            {" "}explains the basic concept and calculation.

            This guide focuses specifically on the
            practical differences between fixed and
            variable spreads, their costs and their
            behaviour across different market conditions.

          </Paragraph>

        </>
      }

    >

      {/* ===================================================
          01. FIXED SPREAD
      ==================================================== */}

      <ArticleSection
        id="fixed-spread"
        eyebrow="Forex Spread Types"
        title="What Is a Fixed Spread in Forex?"
      >

        <Paragraph>

          A{" "}

          <Strong>fixed spread</Strong>

          {" "}is a predetermined difference between
          an instrument&apos;s bid and ask prices
          during the periods and conditions
          specified by the broker.

          For example, if a forex account offers
          a fixed EUR/USD spread of two pips,
          that spread remains at the specified
          level while the applicable fixed pricing
          conditions remain in effect.

        </Paragraph>

        <SpreadTypesSummary />

        <Paragraph>

          The main advantage of fixed spreads
          is their greater cost predictability.
          However, fixed spreads may be higher
          than variable spreads during periods
          of strong market liquidity.

          Some pricing arrangements also include
          exceptions or different fixed levels
          for specified trading periods.

        </Paragraph>

        <Note title="A fixed spread does not guarantee a fixed execution price">

          Currency prices can change between order
          submission and execution even when the
          bid-ask difference remains fixed.

          Fixed spread pricing therefore does not
          eliminate the possibility of slippage.

        </Note>

      </ArticleSection>

      {/* ===================================================
          02. VARIABLE SPREAD
      ==================================================== */}

      <ArticleSection
        id="variable-spread"
        eyebrow="Floating Pricing"
        title="What Is a Variable Spread in Forex?"
      >

        <Paragraph>

          A{" "}

          <Strong>variable spread</Strong>

          {" "}is a bid-ask difference that fluctuates
          with market liquidity, price volatility,
          available quotes and the account&apos;s
          pricing structure.

          It may narrow to a fraction of a pip
          during some trading periods and widen
          substantially during economic announcements
          or periods of lower liquidity.

        </Paragraph>

        <Paragraph>

          An advertised spread starting from
          zero pips does not mean that the same
          spread will be available at all times.

          Minimum spreads, historical average spreads
          and executable spreads are different
          measures of trading costs.

        </Paragraph>

        <Paragraph>

          Variable pricing is also not exclusive
          to Raw Spread accounts.

          Standard accounts may use floating spreads
          without separate transaction commissions.
          Learn more in our comparison of{" "}

          <InternalLink href={LINKS.standardRaw}>
            Standard vs Raw Spread accounts
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          03. SPREAD COMPARISON
      ==================================================== */}

      <ArticleSection
        id="spread-comparison"
        eyebrow="Direct Comparison"
        title="Fixed vs. Variable Spreads: Key Differences"
      >

        <Paragraph>

          The main difference between fixed and
          floating spreads is how predictable
          the bid-ask cost is and how pricing
          responds to changing liquidity and volatility.

          The following comparison highlights the
          practical differences between the two
          forex pricing models.

        </Paragraph>

        <SpreadComparisonTable />

        <Paragraph>

          Spread type alone does not establish
          a broker&apos;s underlying execution model.

          Pricing structures and execution policies
          can differ between accounts offered by
          the same provider.

          See our guide to{" "}

          <InternalLink href={LINKS.executionModels}>
            ECN vs STP forex brokers
          </InternalLink>

          {" "}for a more detailed comparison
          of forex execution models.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          04. PRACTICAL COST EXAMPLE
      ==================================================== */}

      <ArticleSection
        id="spread-cost-example"
        eyebrow="Trading Cost Calculation"
        title="Fixed vs Variable Spread Cost Example"
      >

        <Paragraph>

          Consider two hypothetical forex accounts:
          one with a fixed EUR/USD spread of
          two pips and another with a variable spread.

          When trading one standard lot of EUR/USD
          in a USD-denominated account,
          the value of one pip is $10.

        </Paragraph>

        <SpreadCostExample />

        <Paragraph>

          The examples illustrate how variable spreads
          can be cheaper during periods of tighter
          pricing but more expensive when market
          spreads widen.

          The fixed spread cost remains $20 in this
          example while the two-pip pricing condition
          continues to apply.

        </Paragraph>

        <SubHeading>
          Is the Spread the Only Forex Trading Cost?
        </SubHeading>

        <Paragraph>

          No. Total transaction costs may also
          include commissions, overnight financing
          and the impact of price slippage.

          A lower quoted spread does not necessarily
          translate into a lower overall trading cost.

        </Paragraph>

        <TradingCostFactors />

        <Paragraph>

          For additional information about holding
          positions overnight, see our guide to{" "}

          <InternalLink href={LINKS.swapFees}>
            forex swap fees and their calculation
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          05. MARKET CONDITIONS
      ==================================================== */}

      <ArticleSection
        id="spread-market-conditions"
        eyebrow="Market Liquidity and Volatility"
        title="How Do Economic News and Liquidity Affect Forex Spreads?"
      >

        <Paragraph>

          Forex spreads respond to changes in
          available liquidity and market conditions.

          Major announcements, including US inflation,
          Nonfarm Payrolls and central bank interest
          rate decisions, may contribute to wider
          spreads when results differ significantly
          from market expectations.

        </Paragraph>

        <MarketConditionCards />

        <Paragraph>

          Scheduled economic announcements can be
          monitored through our{" "}

          <InternalLink href={LINKS.economicCalendar}>
            economic calendar
          </InternalLink>

          , while the{" "}

          <InternalLink href={LINKS.marketHours}>
            forex market hours tool
          </InternalLink>

          {" "}provides information about global
          trading sessions and overlaps.

        </Paragraph>

        <Paragraph>

          These timing differences are relevant across
          Asian, European, Australian and African
          markets, where local trading hours may
          overlap differently with the major global
          forex sessions.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. WHICH SPREAD IS BETTER?
      ==================================================== */}

      <ArticleSection
        id="which-spread-is-better"
        eyebrow="Evaluating Trading Costs"
        title="Which Is Cheaper: Fixed or Variable Spreads?"
      >

        <Paragraph>

          Neither spread type is consistently
          cheaper across all trading accounts
          and market environments.

          Fixed spreads provide a more predictable
          bid-ask cost within their applicable
          conditions, while variable spreads
          can be narrower during periods
          of strong market liquidity.

        </Paragraph>

        <SubHeading>
          Key Factors in a Forex Spread Comparison
        </SubHeading>

        <ArticleList
          items={[
            "Historical average spreads rather than advertised minimum spreads.",
            "Typical spreads during relevant trading hours.",
            "Additional trading commissions.",
            "Exceptions to fixed spread pricing during volatile markets.",
            "Order execution policies and potential slippage.",
          ]}
        />

        <Paragraph>

          Evaluating the costs of multiple transactions
          across different market conditions provides
          a clearer perspective than comparing
          advertised minimum spreads alone.

          An account with narrower quoted spreads
          may have higher overall costs after
          commissions or changes in market pricing
          are taken into consideration.

        </Paragraph>

        <LowestSpreadCTA />

      </ArticleSection>

      {/* ===================================================
          07. FOREX BROKERS
      ==================================================== */}

      <ArticleSection
        id="spread-brokers"
        eyebrow="Forex Broker Comparison"
        title="Compare Forex Broker Spreads and Trading Accounts"
      >

        <Paragraph>

          Forex spreads and trading costs vary
          between brokers and individual accounts.

          Through Broker Alarab, traders can
          explore account structures, trading costs,
          instrument specifications and regulatory
          information for different forex providers.

        </Paragraph>

        <SpreadBrokerShowcase brokers={brokers} />

        <Paragraph>

          Account availability, pricing conditions
          and regulatory protections may differ
          across countries and legal entities,
          including markets in the United Kingdom,
          Australia, Southeast Asia and Africa.

        </Paragraph>

        <div className="!my-5 flex items-center justify-between gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:p-4">

          <div className="flex min-w-0 items-center gap-2.5">

            <ArrowLeftRight
              size={23}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0">

              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[15px]">

                Compare Forex Brokers

              </div>

              <div className="hidden text-[11px] leading-6 text-slate-500 sm:block">

                Regulation, fees and trading accounts.

              </div>

            </div>

          </div>

          <Link
            href={LINKS.compare}
            className="flex min-h-[39px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-3 py-2 text-[11px] font-black !text-white !no-underline hover:bg-[#1058a9] sm:px-5 sm:text-[13px]"
          >

            Compare Brokers

            <ArrowRight size={15} />

          </Link>

        </div>

        <Note title="Broker Alarab Perspective">

          Spread type alone is not a sufficient
          measure of the overall cost of a forex
          trading account.

          Actual trading costs depend on quoted
          spreads, commissions, execution quality
          and the conditions applicable to the
          relevant financial instrument.

        </Note>

      </ArticleSection>

      {/* ===================================================
          08. FAQ
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Fixed vs Variable Forex Spread FAQs"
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

        <div className="!mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3 sm:p-4">

          <AlertTriangle
            size={20}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[14px]">

              Risk Disclaimer

            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              Broker Alarab provides educational
              information and broker comparisons.
              All calculation examples are hypothetical
              and do not represent executable quotes
              or personalised investment recommendations.

              Leveraged forex and CFD trading involves
              significant financial risk and may result
              in the loss of invested capital.

            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}