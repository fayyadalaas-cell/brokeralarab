import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  Wallet,
  Calculator,
  CalendarDays,
  Clock3,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  Monitor,
  ExternalLink,
  Scale,
  Star,
  Info,
  Layers3,
  Moon,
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
   FOREX SWAP FEES AND CALCULATION
   ENGLISH ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "forex-swap-fees-calculation";

const HERO_IMAGE =
  "/articles/forex-swap-fees-calculation.webp";

const CATEGORY = "Trading Guides";

const CATEGORY_HREF =
  "/en/articles/category/trading-guides";

const ARTICLE = {
  title:
    "Forex Swap Fees: How to Calculate Overnight Costs",

  seoTitle:
    "Forex Swap Fees and How to Calculate Them",

  shortTitle:
    "Forex Swap Fees",

  titleMain:
    "Forex Swap Fees",

  titleHighlight:
    "How to Calculate Overnight Costs",

  description:
    "Learn how forex swap fees work, how to calculate overnight financing costs, understand triple swaps and compare trading accounts to reduce long-term trading expenses.",

  subcategory: CATEGORY,

  articleType:
    "Educational Trading Guide",

  breadcrumb:
    "Forex Swap Fees",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-15",

  modified:
    "2026-12-15",

  heroAlt:
    "Forex swap fees and overnight financing costs for open currency trading positions",

  heroCaption:
    "Forex swap fees are an important component of trading costs when positions remain open beyond a broker's daily rollover time.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/en/brokers",

  compare: "/en/compare",

  compareAccounts: "/en/compare-accounts",

  bestBrokers: "/en/best-brokers",

  lowestSpread: "/en/lowest-spread-brokers",

  licenses: "/en/licenses",

  interestRates: "/en/interest-rates",

  learnTrading: "/en/learn-trading",

  chooseBroker:
    "/en/articles/how-to-choose-forex-broker",

  leverageRisk:
    "/en/articles/high-leverage-trading-risks",

  startingCapital:
    "/en/articles/how-much-money-to-start-forex-trading",
};

/* =========================================================
   SELECTED COMMERCIAL BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "Exness",

    aliases: ["exness"],

    description:
      "Explore account types, instrument specifications and applicable overnight financing conditions.",
  },
  {
    name: "XS",

    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],

    description:
      "Review available trading accounts, contract specifications and financing costs.",
  },
  {
    name: "Ultima Markets",

    aliases: [
      "ultima",
      "ultimamarkets",
      "ultima-markets",
    ],

    description:
      "Compare account structures, trading commissions and overnight holding conditions.",
  },
  {
    name: "Equiti",

    aliases: [
      "equiti",
      "equitigroup",
      "equiti-group",
    ],

    description:
      "Explore trading account conditions, instrument specifications and applicable financing charges.",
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
  description: string;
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

function formatMoney(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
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
        "Forex swap article EN: broker query failed",
        result.error.message
      );

      return [];
    }

    const brokers =
      (result.data || []) as BrokerData[];

    return SELECTED_BROKERS.flatMap((item) => {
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
        return [];
      }

      return [
        {
          ...broker,

          displayName: item.name,

          description: item.description,
        },
      ];
    });
  } catch (error) {
    console.error(
      "Forex swap article EN: broker data error",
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
    "Forex Swap Fees",
    "Overnight Financing",
    "Forex Trading Costs",
    "Triple Swap",
    "MetaTrader",
    "Forex Trading",
  ],

  keywords: [
    "forex swap fees",
    "how to calculate forex swap fees",
    "what is swap in forex",
    "forex overnight fees",
    "forex overnight financing costs",
    "forex rollover fees",
    "forex swap calculation formula",
    "forex swap rates explained",
    "positive and negative swap",
    "swap long and swap short",
    "Wednesday triple swap",
    "why is forex swap charged on Wednesday",
    "when are forex swap fees charged",
    "MT4 swap fees",
    "MT5 swap fees",
    "how to check swap rates on MetaTrader",
    "how to reduce forex swap fees",
    "low swap forex brokers",
    "compare forex trading costs",
    "forex holding costs",
    "forex financing charges",
    "pip vs point swap calculation",
    "EURUSD overnight fees",
    "forex swap per lot",
    "forex swing trading costs",
    "forex trading account comparison",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
      "@type": "Thing",
      name: "Forex Swap Fees",
    },
    {
      "@type": "Thing",
      name: "Overnight Financing",
    },
    {
      "@type": "Thing",
      name: "Forex Rollover",
    },
    {
      "@type": "Thing",
      name: "MetaTrader Trading Platforms",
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
   TABLE OF CONTENTS — 10 SECTIONS
========================================================= */

const contents = [
  {
    id: "what-is-forex-swap",
    label: "What Are Forex Swap Fees?",
  },
  {
    id: "why-swap-is-charged",
    label: "Why Do Forex Brokers Charge Swap Fees?",
  },
  {
    id: "positive-negative-swap",
    label: "Positive and Negative Swap",
  },
  {
    id: "swap-time-triple-swap",
    label: "Rollover Time and Triple Swap",
  },
  {
    id: "how-to-calculate-swap",
    label: "How to Calculate Forex Swap Fees",
  },
  {
    id: "swap-impact-on-profits",
    label: "How Swap Fees Affect Trading Profits",
  },
  {
    id: "swap-mt4-mt5",
    label: "How to Check Swap Rates on MT4 and MT5",
  },
  {
    id: "reduce-overnight-costs",
    label: "How to Reduce Overnight Financing Costs",
  },
  {
    id: "compare-forex-brokers",
    label: "Compare Forex Brokers and Trading Costs",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   SHARED DESIGN COMPONENTS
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

function Panel({
  title,
  subtitle,
  icon,
  footer,
  children,
}: {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-start gap-3 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="mt-0.5 shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
            {title}
          </div>

          {subtitle && (
            <div className="mt-1 text-[11px] leading-5 !text-slate-300 sm:text-[12px] sm:leading-6">
              {subtitle}
            </div>
          )}
        </div>
      </div>

      {children}

      {footer && (
        <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
          {footer}
        </div>
      )}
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
    <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
      <div className="flex items-start gap-2 text-[13px] font-black text-amber-900 sm:text-[15px]">
        <AlertTriangle
          size={21}
          className="mt-0.5 shrink-0"
        />

        <span>{title}</span>
      </div>

      <div className="mt-2 text-[12px] leading-7 text-amber-900 sm:text-[13px]">
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   RESPONSIVE COMPARISON TABLE
========================================================= */

type ComparisonRow = {
  label: string;
  values: ReactNode[];
};

function ComparisonTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ComparisonRow[];
}) {
  return (
    <>
      {/* Desktop and tablets */}

      <div className="hidden overflow-x-auto md:block">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="border-b border-[#dce6ef] px-2 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.label}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <td className="break-words px-2 py-3.5 text-center text-[12px] font-black leading-6 text-[#102747]">
                  {row.label}
                </td>

                {row.values.map((value, i) => (
                  <td
                    key={i}
                    className="break-words px-2 py-3.5 text-center text-[12px] leading-6 text-slate-700"
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="space-y-2.5 bg-[#f3f7fb] p-3 md:hidden">
        {rows.map((row) => (
          <div
            key={row.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3"
          >
            <div className="mb-2 text-[13px] font-black leading-6 text-[#102747]">
              {row.label}
            </div>

            <div className="divide-y divide-slate-100">
              {row.values.map((value, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-2 py-2"
                >
                  <div className="break-words text-[11px] font-bold leading-6 text-slate-500">
                    {headers[i + 1]}
                  </div>

                  <div className="min-w-0 break-words text-right text-[12px] font-bold leading-6 text-[#102747]">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* =========================================================
   SWAP TIMELINE
========================================================= */

function SwapTimeline() {
  const steps = [
    {
      icon: TrendingUp,

      title: "Open a Position",

      text:
        "Buy or sell a currency pair during a trading session.",
    },
    {
      icon: Moon,

      title: "Daily Rollover",

      text:
        "The position remains open beyond the broker's rollover time.",
    },
    {
      icon: Wallet,

      title: "Swap Applied",

      text:
        "A financing credit or charge is applied under the account conditions.",
    },
  ];

  return (
    <Panel
      title="When Are Forex Swap Fees Applied?"
      subtitle="How overnight financing works on open positions"
      icon={<Clock3 size={24} />}
      footer={
        <>
          Swap is generally triggered by the
          broker's scheduled rollover rather
          than by holding a position for a
          full 24 hours.
        </>
      }
    >
      <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-3 sm:gap-3 sm:p-4">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:flex-col sm:items-center sm:p-4 sm:text-center"
            >
              <div className="flex shrink-0 flex-col items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#102747] text-[11px] font-black !text-white sm:h-8 sm:w-8">
                  {index + 1}
                </span>

                <Icon
                  size={29}
                  className="text-[#176ac8]"
                />
              </div>

              <div className="min-w-0">
                <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[14px]">
                  {step.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                  {step.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   POSITIVE AND NEGATIVE SWAP
========================================================= */

function SwapTypesComparison() {
  const types = [
    {
      title: "Positive Swap",

      value: "+$4.50",

      icon: TrendingUp,

      description:
        "A financing credit added to the trading account.",

      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",
    },
    {
      title: "Negative Swap",

      value: "−$8.20",

      icon: TrendingDown,

      description:
        "A financing charge deducted from the trading account.",

      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",
    },
  ];

  return (
    <Panel
      title="Positive vs Negative Forex Swap"
      icon={<ArrowLeftRight size={24} />}
      footer={
        <>
          Hypothetical values for illustration.
          Both long and short swap rates can
          be negative, depending on the broker
          and market conditions.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {types.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`flex min-w-0 flex-col items-center rounded-xl border p-3 text-center sm:p-5 ${item.background}`}
            >
              <Icon
                size={31}
                className={item.color}
              />

              <div className="mt-2 flex min-h-[48px] items-center justify-center text-[12px] font-black leading-6 text-[#102747] sm:min-h-0 sm:text-[16px]">
                {item.title}
              </div>

              <div className={`mt-2 text-[24px] font-black leading-none sm:text-[36px] ${item.color}`}>
                {item.value}
              </div>

              <div className="mt-auto pt-3 text-[11px] leading-6 text-slate-700 sm:text-[13px]">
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
   SWAP LONG AND SWAP SHORT
========================================================= */

function SwapDirectionTable() {
  const rates = [
    {
      pair: "EUR/USD",
      long: -0.65,
      short: 0.20,
    },
    {
      pair: "GBP/USD",
      long: -0.42,
      short: -0.18,
    },
    {
      pair: "USD/JPY",
      long: 0.45,
      short: -0.90,
    },
  ];

  function Rate({
    value,
  }: {
    value: number;
  }) {
    return (
      <span
        className={`font-black ${
          value < 0
            ? "text-[#c34b45]"
            : "text-[#14876b]"
        }`}
      >
        {value > 0 ? "+" : ""}
        {value.toFixed(2)} Pip
      </span>
    );
  }

  return (
    <Panel
      title="Swap Long vs Swap Short"
      subtitle="Illustrative swap rates expressed in pips"
      icon={<Scale size={24} />}
      footer={
        <>
          These figures are hypothetical and
          do not represent current financing
          rates or the conditions of a
          particular broker.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "Currency Pair",
          "Swap Long",
          "Swap Short",
        ]}
        rows={rates.map((rate) => ({
          label: rate.pair,

          values: [
            <Rate
              key="long"
              value={rate.long}
            />,

            <Rate
              key="short"
              value={rate.short}
            />,
          ],
        }))}
      />
    </Panel>
  );
}

/* =========================================================
   SWAP CHARGING SCHEDULE
========================================================= */

const SWAP_WEEK = [
  {
    name: "Monday",
    short: "Mon",
    multiplier: 1,
  },
  {
    name: "Tuesday",
    short: "Tue",
    multiplier: 1,
  },
  {
    name: "Wednesday",
    short: "Wed",
    multiplier: 3,
  },
  {
    name: "Thursday",
    short: "Thu",
    multiplier: 1,
  },
  {
    name: "Friday",
    short: "Fri",
    multiplier: 1,
  },
  {
    name: "Saturday",
    short: "Sat",
    multiplier: 0,
  },
  {
    name: "Sunday",
    short: "Sun",
    multiplier: 0,
  },
];

const DAILY_SWAP_COST = 6.5;

const WEEKLY_MULTIPLIER =
  SWAP_WEEK.reduce(
    (total, day) =>
      total + day.multiplier,
    0
  );

/* =========================================================
   TRIPLE SWAP CHART
========================================================= */

function TripleSwapChart() {
  return (
    <Panel
      title="Weekly Forex Swap Schedule"
      subtitle="Example of a currency pair with triple swap on Wednesday"
      icon={<CalendarDays size={25} />}
      footer={
        <>
          Actual rollover schedules vary by
          broker, instrument, settlement
          convention and public holidays.
          This schedule does not apply to
          every financial instrument.
        </>
      }
    >
      <div className="p-3 sm:p-5">
        <div className="grid grid-cols-7 items-end gap-1 sm:gap-3">
          {SWAP_WEEK.map((day) => (
            <div
              key={day.name}
              className="min-w-0 text-center"
            >
              <div
                className={`mb-1.5 text-[13px] font-black sm:text-[18px] ${
                  day.multiplier === 3
                    ? "text-amber-700"
                    : day.multiplier === 0
                      ? "text-slate-400"
                      : "text-[#176ac8]"
                }`}
              >
                {day.multiplier}×
              </div>

              <div className="relative flex h-[100px] items-end justify-center overflow-hidden rounded-md bg-[#edf3f9] sm:h-[145px]">
                <div
                  className={`w-full rounded-t-md ${
                    day.multiplier === 3
                      ? "bg-[#d9a23b]"
                      : day.multiplier === 0
                        ? "bg-slate-300"
                        : "bg-[#176ac8]"
                  }`}
                  style={{
                    height: `${
                      day.multiplier === 0
                        ? 0
                        : day.multiplier / 3 * 100
                    }%`,
                  }}
                />
              </div>

              <div className="mt-2 whitespace-nowrap text-[10px] font-bold leading-5 text-[#102747] sm:text-[12px]">
                {day.short}
              </div>

              <div className="mt-1 whitespace-nowrap text-[9px] font-black text-slate-600 sm:text-[12px]">
                {formatMoney(
                  day.multiplier *
                    DAILY_SWAP_COST
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 items-stretch gap-2.5 border-t border-slate-200 pt-4 sm:gap-4">
          <div className="flex min-w-0 flex-col items-center justify-center rounded-xl bg-[#edf3f9] p-3 text-center sm:p-4">
            <div className="text-[11px] font-bold leading-5 text-slate-600 sm:text-[13px]">
              Total Rollover Units
            </div>

            <div className="mt-2 text-[25px] font-black text-[#176ac8] sm:text-[34px]">
              {WEEKLY_MULTIPLIER}×
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-3 text-center sm:p-4">
            <div className="text-[11px] font-bold leading-5 text-slate-600 sm:text-[13px]">
              Total Weekly Cost
            </div>

            <div className="mt-2 text-[25px] font-black text-[#c34b45] sm:text-[34px]">
              {formatMoney(
                WEEKLY_MULTIPLIER *
                  DAILY_SWAP_COST
              )}
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   INTERNATIONAL ROLLOVER TIMES
========================================================= */

function InternationalRolloverTimes() {
  return (
    <Panel
      title="Forex Rollover Times Around the World"
      subtitle="Example based on a broker using 5:00 PM New York time"
      icon={<Clock3 size={24} />}
      footer={
        <>
          These are illustrative time conversions,
          not a universal broker schedule.
          UK and US daylight-saving transition
          dates do not always coincide, which
          can temporarily change the London time.
          Always verify your broker's actual
          rollover schedule.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "Location",
          "US Standard Time",
          "US Daylight Time",
        ]}
        rows={[
          {
            label: "New York (ET)",
            values: ["5:00 PM", "5:00 PM"],
          },
          {
            label: "Los Angeles (PT)",
            values: ["2:00 PM", "2:00 PM"],
          },
          {
            label: "UTC",
            values: ["10:00 PM", "9:00 PM"],
          },
          {
            label: "London",
            values: ["10:00 PM (GMT)", "10:00 PM (BST)*"],
          },
          {
            label: "Jakarta / Bangkok",
            values: [
              "5:00 AM next day",
              "4:00 AM next day",
            ],
          },
          {
            label: "Kuala Lumpur / Singapore / Manila",
            values: [
              "6:00 AM next day",
              "5:00 AM next day",
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   SWAP CALCULATION FORMULA
========================================================= */

function SwapFormula() {
  const items = [
    {
      title: "Position Size",

      value: "1 Lot",

      text: "100,000 units",
    },
    {
      title: "Pip Value",

      value: "$10",

      text: "Per pip",
    },
    {
      title: "Swap Rate",

      value: "−0.65",

      text: "Pip per rollover unit",
    },
  ];

  return (
    <Panel
      title="Forex Swap Calculation Formula"
      subtitle="When the swap rate is quoted in pips"
      icon={<Calculator size={25} />}
      footer={
        <>
          This example assumes a USD-denominated
          account, a EUR/USD position and a
          standard contract size of 100,000
          currency units per lot.
          All swap rates are hypothetical.
        </>
      }
    >
      <div className="grid grid-cols-3 items-stretch gap-2 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-2.5 text-center sm:p-4"
          >
            <div className="flex min-h-[40px] items-center justify-center text-[10px] font-black leading-5 text-slate-600 sm:min-h-0 sm:text-[13px]">
              {item.title}
            </div>

            <div className="mt-2 text-[19px] font-black text-[#102747] sm:text-[30px]">
              {item.value}
            </div>

            <div className="mt-auto pt-2 text-[10px] leading-5 text-slate-500 sm:text-[12px]">
              {item.text}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#102747] p-3.5 text-center sm:mx-4 sm:mb-4 sm:p-5">
        <div className="text-[12px] font-bold leading-7 !text-white sm:text-[15px]">
          Swap = Swap Rate × Position Pip Value
          × Rollover Units
        </div>

        <div className="mt-2 text-[21px] font-black tracking-wide text-[#e8bd64] sm:text-[32px]">
          −0.65 × $10 × 1
        </div>

        <div className="mt-2 text-[32px] font-black !text-white sm:text-[44px]">
          −$6.50
        </div>
      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 px-3 pb-3 sm:gap-3 sm:px-4 sm:pb-4">
        {[
          {
            title: "Standard Rollover",
            formula: "−0.65 × 10 × 1",
            result: "−$6.50",
          },
          {
            title: "Triple Rollover",
            formula: "−0.65 × 10 × 3",
            result: "−$19.50",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 flex-col items-center rounded-xl border border-red-200 bg-red-50 p-3 text-center sm:p-4"
          >
            <div className="flex min-h-[48px] items-center justify-center text-[11px] font-black leading-6 text-[#102747] sm:min-h-0 sm:text-[14px]">
              {item.title}
            </div>

            <div className="mt-2 text-[11px] font-bold text-slate-600 sm:text-[13px]">
              {item.formula}
            </div>

            <div className="mt-auto pt-2 text-[24px] font-black text-[#c34b45] sm:text-[34px]">
              {item.result}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PIP VS POINT
========================================================= */

function PipPointComparison() {
  return (
    <Panel
      title="Pips vs Points in Forex Swap Calculations"
      subtitle="Example of EUR/USD quoted to five decimal places"
      icon={<Layers3 size={24} />}
      footer={
        <>
          In this example, one pip equals
          ten points. Quote precision and
          point size can differ between
          instruments and brokers.
        </>
      }
    >
      <div className="mx-3 mt-3 rounded-xl bg-[#102747] p-4 text-center sm:mx-4 sm:mt-4 sm:p-6">
        <div className="font-mono text-[35px] font-black tracking-wide !text-white sm:text-[48px]">
          1.08
          <span className="text-[#e8bd64]">
            5
          </span>

          <span className="text-[#e8bd64]">
            2
          </span>

          <span className="text-[#64b5f6]">
            6
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[12px] font-bold sm:gap-4 sm:text-[14px]">
          <span className="text-[#e8bd64]">
            Pip: 0.0001
          </span>

          <span className="text-[#64b5f6]">
            Point: 0.00001
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        <div className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4">
          <div className="flex min-h-[48px] items-center justify-center text-[12px] font-black leading-6 text-[#102747] sm:min-h-0 sm:text-[14px]">
            Calculation in Pips
          </div>

          <div className="mt-3 text-[17px] font-black text-[#176ac8] sm:text-[24px]">
            −0.65 × $10
          </div>

          <div className="mt-auto pt-3 text-[25px] font-black text-[#c34b45] sm:text-[35px]">
            −$6.50
          </div>
        </div>

        <div className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4">
          <div className="flex min-h-[48px] items-center justify-center text-[12px] font-black leading-6 text-[#102747] sm:min-h-0 sm:text-[14px]">
            Calculation in Points
          </div>

          <div className="mt-3 text-[17px] font-black text-[#176ac8] sm:text-[24px]">
            −6.5 × $1
          </div>

          <div className="mt-auto pt-3 text-[25px] font-black text-[#c34b45] sm:text-[35px]">
            −$6.50
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   SWAP BY POSITION SIZE
========================================================= */

function SwapPositionSizeTable() {
  const sizes = [
    {
      label: "0.01 Lot",
      lots: 0.01,
    },
    {
      label: "0.10 Lot",
      lots: 0.1,
    },
    {
      label: "0.50 Lot",
      lots: 0.5,
    },
    {
      label: "1.00 Lot",
      lots: 1,
    },
    {
      label: "2.00 Lot",
      lots: 2,
    },
  ];

  return (
    <Panel
      title="Forex Swap Costs by Position Size"
      subtitle="EUR/USD with a hypothetical swap rate of −0.65 pip"
      icon={<Calculator size={24} />}
      footer={
        <>
          The example assumes a constant swap
          rate and pip value. Actual costs
          may differ due to rounding,
          currency conversion and changes
          in financing rates.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "Position Size",
          "Standard Swap",
          "Triple Swap",
          "7 Rollover Units",
        ]}
        rows={sizes.map((size) => ({
          label: size.label,

          values: [
            <span
              key="one"
              className="font-black text-[#c34b45]"
            >
              {formatMoney(
                size.lots *
                  DAILY_SWAP_COST
              )}
            </span>,

            <span
              key="three"
              className="font-black text-[#c34b45]"
            >
              {formatMoney(
                size.lots *
                  DAILY_SWAP_COST *
                  3
              )}
            </span>,

            <span
              key="seven"
              className="font-black text-[#c34b45]"
            >
              {formatMoney(
                size.lots *
                  DAILY_SWAP_COST *
                  7
              )}
            </span>,
          ],
        }))}
      />
    </Panel>
  );
}

/* =========================================================
   ACCUMULATED SWAP COST
========================================================= */

function SwapAccumulationChart() {
  const periods = [
    {
      label: "1 Rollover Unit",
      days: 1,
    },
    {
      label: "7 Rollover Units",
      days: 7,
    },
    {
      label: "14 Rollover Units",
      days: 14,
    },
    {
      label: "30 Rollover Units",
      days: 30,
    },
    {
      label: "90 Rollover Units",
      days: 90,
    },
  ];

  const maxCost =
    periods[periods.length - 1].days *
    DAILY_SWAP_COST;

  return (
    <Panel
      title="How Overnight Financing Costs Accumulate"
      subtitle="One standard lot with a hypothetical cost of $6.50 per rollover unit"
      icon={<BarChart3 size={25} />}
      footer={
        <>
          The example assumes a constant
          financing rate. Rollover units
          do not necessarily equal trading
          days because some sessions may
          carry multiple financing charges.
        </>
      }
    >
      <div className="space-y-4 p-3.5 sm:space-y-5 sm:p-5">
        {periods.map((period) => {
          const cost =
            period.days *
            DAILY_SWAP_COST;

          return (
            <div key={period.days}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold text-[#102747] sm:text-[14px]">
                  {period.label}
                </span>

                <span className="shrink-0 text-[15px] font-black text-[#c34b45] sm:text-[18px]">
                  {formatMoney(cost)}
                </span>
              </div>

              <div className="h-3.5 overflow-hidden rounded-md bg-[#edf3f9] sm:h-5">
                <div
                  className="h-full min-w-[3px] rounded-md bg-gradient-to-r from-[#b83e3e] to-[#e88176]"
                  style={{
                    width: `${
                      cost / maxCost * 100
                    }%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   NET PROFIT EXAMPLE
========================================================= */

function NetProfitComparison() {
  const grossProfit = 200;

  const spread = 10;

  const commission = 7;

  const swap = 91;

  const totalCost =
    spread +
    commission +
    swap;

  const netProfit =
    grossProfit -
    totalCost;

  const netPercent =
    netProfit /
    grossProfit *
    100;

  const costPercent =
    totalCost /
    grossProfit *
    100;

  const rows = [
    {
      title: "Gross Profit Before Costs",

      value: grossProfit,

      color: "text-[#14876b]",
    },
    {
      title: "Spread Cost",

      value: -spread,

      color: "text-[#c34b45]",
    },
    {
      title: "Round-Trip Commission",

      value: -commission,

      color: "text-[#c34b45]",
    },
    {
      title: "14 Rollover Units",

      value: -swap,

      color: "text-[#c34b45]",
    },
  ];

  return (
    <Panel
      title="Gross Trading Profit vs Net Profit"
      subtitle="Hypothetical position with 14 rollover units"
      icon={<Wallet size={25} />}
      footer={
        <>
          Gross profit in this example is
          calculated before spread costs.
          If profit is already calculated
          from actual execution prices,
          the spread should not be
          deducted a second time.
        </>
      }
    >
      <div className="p-3.5 sm:p-5">
        <div className="divide-y divide-slate-200">
          {rows.map((row) => (
            <div
              key={row.title}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[14px]">
                {row.title}
              </div>

              <div className={`shrink-0 text-[17px] font-black sm:text-[21px] ${row.color}`}>
                {formatMoney(row.value)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 items-stretch gap-2.5 sm:gap-3">
          <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-3.5 text-center sm:p-5">
            <div className="text-[11px] font-black leading-6 text-slate-600 sm:text-[14px]">
              Total Trading Costs
            </div>

            <div className="mt-2 text-[25px] font-black text-[#c34b45] sm:text-[38px]">
              {formatMoney(totalCost)}
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-center sm:p-5">
            <div className="text-[11px] font-black leading-6 text-slate-600 sm:text-[14px]">
              Net Trading Profit
            </div>

            <div className="mt-2 text-[25px] font-black text-[#14876b] sm:text-[38px]">
              {formatMoney(netProfit)}
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-bold text-slate-600 sm:text-[13px]">
            <span>Remaining Profit</span>

            <span>
              {netPercent.toFixed(0)}%
            </span>
          </div>

          <div className="flex h-5 overflow-hidden rounded-lg bg-[#edf3f9] sm:h-6">
            <div
              className="bg-[#14876b]"
              style={{
                width: `${netPercent}%`,
              }}
            />

            <div
              className="bg-[#c34b45]"
              style={{
                width: `${costPercent}%`,
              }}
            />
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
            <span className="text-[#14876b]">
              Net Profit: {netPercent.toFixed(0)}%
            </span>

            <span className="text-[#c34b45]">
              Costs: {costPercent.toFixed(0)}%
            </span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   METATRADER SWAP SPECIFICATION
========================================================= */

function MetaTraderSwapExample() {
  const specifications = [
    {
      label: "Symbol",
      value: "EURUSD",
      color: "text-[#102747]",
    },
    {
      label: "Contract Size",
      value: "100,000",
      color: "text-[#102747]",
    },
    {
      label: "Digits",
      value: "5",
      color: "text-[#102747]",
    },
    {
      label: "Swap Type",
      value: "Points",
      color: "text-[#176ac8]",
    },
    {
      label: "Swap Long",
      value: "−6.50",
      color: "text-[#c34b45]",
    },
    {
      label: "Swap Short",
      value: "+2.00",
      color: "text-[#14876b]",
    },
    {
      label: "3-Days Swap",
      value: "Wednesday",
      color: "text-amber-700",
    },
  ];

  return (
    <Panel
      title="How Forex Swap Rates Appear in MetaTrader"
      subtitle="Illustration of an instrument specification window"
      icon={<Monitor size={24} />}
      footer={
        <>
          This is an educational illustration,
          not an actual platform screenshot
          or a broker's current swap schedule.
          Available fields may vary by platform
          version and instrument.
        </>
      }
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-6">
        <div
          dir="ltr"
          className="mx-auto w-full max-w-[760px] overflow-hidden rounded-xl border border-[#cbd5e1] bg-white shadow-sm"
        >
          {/* Window Header */}

          <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#e6edf5] px-3.5 py-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-2">
              <Monitor
                size={17}
                className="shrink-0 text-[#176ac8]"
              />

              <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                EURUSD — Specification
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#c34b45]" />
            </div>
          </div>

          {/* Specification Rows */}

          {specifications.map((item, index) => (
            <div
              key={item.label}
              className={`grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-center gap-3 border-b border-slate-100 px-3.5 py-3 sm:px-5 sm:py-4 ${
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f8fafc]"
              }`}
            >
              <div className="min-w-0 break-words text-left text-[12px] font-bold leading-6 text-[#102747] sm:text-[14px]">
                {item.label}
              </div>

              <div
                className={`min-w-0 break-words text-right text-[13px] font-black leading-6 tabular-nums sm:text-[16px] ${item.color}`}
              >
                {item.value}
              </div>
            </div>
          ))}

          {/* Window Footer */}

          <div className="flex items-center justify-end bg-[#edf3f9] px-3.5 py-3 sm:px-4">
            <span className="inline-flex min-h-[32px] min-w-[75px] items-center justify-center rounded-md border border-[#b8c9dd] bg-white px-5 text-[11px] font-bold text-[#102747] sm:text-[12px]">
              OK
            </span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   METATRADER STEPS
========================================================= */

function MetaTraderSteps() {
  const steps = [
    {
      title: "Open Market Watch",

      description:
        "Navigate to the Market Watch window in your desktop MT4 or MT5 platform.",
    },
    {
      title: "Select a Currency Pair",

      description:
        "Right-click the currency pair you want to examine.",
    },
    {
      title: "Open Contract Specifications",

      description:
        "Select Specification to view the instrument's trading conditions.",
    },
    {
      title: "Check Swap Rates and Calculation Mode",

      description:
        "Review Swap Long, Swap Short, the swap calculation type and the triple-swap schedule where available.",
    },
  ];

  return (
    <Panel
      title="How to Check Forex Swap Fees Before Opening a Trade"
      icon={<Monitor size={24} />}
    >
      <div className="space-y-2.5 p-3 sm:p-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[14px] font-black !text-white sm:h-10 sm:w-10">
              {index + 1}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {step.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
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
   COST REDUCTION CHECKLIST
========================================================= */

function SwapCostChecklist() {
  const items = [
    {
      icon: Calculator,
      title: "Estimate Holding Costs",
      description:
        "Calculate the expected financing cost before opening a position.",
    },
    {
      icon: CalendarDays,
      title: "Check Triple Swap Days",
      description:
        "Review rollover multipliers and holiday-related schedule adjustments.",
    },
    {
      icon: Scale,
      title: "Compare Long and Short Rates",
      description:
        "Financing costs can differ substantially across brokers and trading directions.",
    },
    {
      icon: Clock3,
      title: "Consider the Holding Period",
      description:
        "Evaluate whether expected trade duration makes financing costs significant.",
    },
    {
      icon: Wallet,
      title: "Compare Total Trading Costs",
      description:
        "Assess spread, commissions, financing and currency conversion costs together.",
    },
    {
      icon: Layers3,
      title: "Review Position Size",
      description:
        "Larger positions generally incur higher financing costs under the same conditions.",
    },
  ];

  return (
    <Panel
      title="6 Ways to Manage Forex Overnight Financing Costs"
      icon={<CheckCircle2 size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon
                    size={21}
                    className="sm:h-6 sm:w-6"
                  />
                </div>

                <div className="min-w-0 flex-1 break-words text-[11px] font-black leading-5 text-[#102747] sm:text-[14px] sm:leading-6">
                  {item.title}
                </div>
              </div>

              <div className="mt-2.5 text-[11px] leading-6 text-slate-600 sm:mt-3 sm:text-[13px] sm:leading-7">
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
   HOLDING PERIOD COST COMPARISON
========================================================= */

function HoldingPeriodCostComparison() {
  const periods = [
    {
      name: "Short Holding Period",

      units: 1,

      description:
        "One standard rollover charge.",
    },
    {
      name: "Medium Holding Period",

      units: 7,

      description:
        "Seven financing units, including any applicable multipliers.",
    },
    {
      name: "Extended Holding Period",

      units: 30,

      description:
        "Thirty financing units with an unchanged position size.",
    },
  ];

  return (
    <Panel
      title="How Trade Duration Changes Financing Costs"
      subtitle="Illustrative comparison using a $6.50 financing charge per unit"
      icon={<Clock3 size={25} />}
      footer={
        <>
          Holding periods are expressed as
          financing units rather than exact
          trading days. The figures exclude
          spreads, commissions and market
          profits or losses.
        </>
      }
    >
      <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-3 sm:gap-3 sm:p-4">
        {periods.map((period) => (
          <div
            key={period.units}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4"
          >
            <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-center sm:text-[14px]">
              {period.name}
            </div>

            <div className="mt-3 text-[30px] font-black text-[#c34b45] sm:text-center sm:text-[36px]">
              {formatMoney(
                period.units *
                  DAILY_SWAP_COST
              )}
            </div>

            <div className="mt-auto pt-2 text-[11px] leading-6 text-slate-600 sm:text-center sm:text-[12px]">
              {period.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING ACCOUNT COST COMPARISON
========================================================= */

function TradingAccountCostComparison() {
  const accountA = {
    initialCost: 8,
    dailyCost: 7,
  };

  const accountB = {
    initialCost: 14,
    dailyCost: 2,
  };

  const periods = [
    {
      label: "No Rollover",
      units: 0,
    },
    {
      label: "1 Rollover Unit",
      units: 1,
    },
    {
      label: "2 Rollover Units",
      units: 2,
    },
    {
      label: "7 Rollover Units",
      units: 7,
    },
    {
      label: "30 Rollover Units",
      units: 30,
    },
  ];

  return (
    <Panel
      title="Which Trading Account Costs Less Over Time?"
      subtitle="Hypothetical comparison of two accounts using the same position size"
      icon={<Scale size={24} />}
      footer={
        <>
          Account A has lower initial trading
          costs but higher financing charges.
          Account B has higher initial costs
          but lower financing charges.
          Neither example represents a
          specific broker or account.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "Cost Component",
          "Account A",
          "Account B",
        ]}
        rows={[
          {
            label: "Spread and Commission",
            values: [
              formatMoney(accountA.initialCost),
              formatMoney(accountB.initialCost),
            ],
          },
          {
            label: "Cost per Rollover Unit",
            values: [
              formatMoney(accountA.dailyCost),
              formatMoney(accountB.dailyCost),
            ],
          },
          ...periods.map((period) => {
            const totalA =
              accountA.initialCost +
              accountA.dailyCost * period.units;

            const totalB =
              accountB.initialCost +
              accountB.dailyCost * period.units;

            return {
              label: period.label,

              values: [
                <span
                  key="a"
                  className={`font-black ${
                    totalA < totalB
                      ? "text-[#14876b]"
                      : "text-[#102747]"
                  }`}
                >
                  {formatMoney(totalA)}
                </span>,

                <span
                  key="b"
                  className={`font-black ${
                    totalB < totalA
                      ? "text-[#14876b]"
                      : "text-[#102747]"
                  }`}
                >
                  {formatMoney(totalB)}
                </span>,
              ],
            };
          }),
        ]}
      />

      <div className="m-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-[12px] font-bold leading-7 text-emerald-900 sm:m-4">
        Key finding: Account A is less
        expensive for short holding periods,
        while Account B becomes less
        expensive from the second rollover
        unit under these assumptions.
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMERCIAL BROKER LOGOS
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="flex h-[85px] w-full min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-1 sm:h-[100px] sm:px-2">
      {broker.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={broker.logo}
          alt={`${broker.displayName} logo`}
          loading="lazy"
          decoding="async"
          className="block h-full w-full max-w-[235px] object-contain"
        />
      ) : (
        <span className="text-center text-[19px] font-black text-[#102747]">
          {broker.displayName}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   FIRST COMMERCIAL PLACEMENT
   SELECTED FOREX BROKERS
========================================================= */

function FeaturedForexBrokers({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return null;
  }

  return (
    <Panel
      title="Compare Forex Brokers and Account Conditions"
      subtitle="Selected brokers from the Broker Alarab review directory"
      icon={<ShieldCheck size={26} />}
    >
      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f3f7fb] p-3 md:grid-cols-2 md:p-4">
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="w-[51%] min-w-0 shrink-0">
                <BrokerLogo
                  broker={broker}
                />
              </div>

              <div className="min-w-0 flex-1 text-center">
                <div className="break-words text-[15px] font-black leading-6 text-[#102747] sm:text-[17px]">
                  {broker.displayName}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                  Broker Alarab Rating
                </div>

                <div className="mt-2 flex items-center justify-center gap-1.5">
                  <Star
                    size={20}
                    className="shrink-0 fill-[#e5aa37] text-[#e5aa37]"
                  />

                  <span className="text-[27px] font-black leading-none text-[#102747] sm:text-[30px]">
                    {formatRating(
                      broker.rating
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-2 flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-2 text-center text-[11px] font-black leading-5 text-[#176ac8] sm:text-[12px]">
              <CheckCircle2
                size={16}
                className="shrink-0"
              />

              Explore Trading Conditions
            </div>

            <div className="mt-3 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {broker.description}
            </div>

            <div className="mt-auto pt-3">
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="!flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#cbdcec] px-2 py-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[12px]"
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
                    className="!flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 py-2 text-center text-[11px] font-black leading-5 !text-white !no-underline transition hover:bg-[#10735b] sm:text-[12px]"
                  >
                    Open Account

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-[44px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
                    Link Unavailable
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-3 sm:p-4">
        <div className="flex items-start gap-2">
          <Info
            size={16}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            Commercial disclosure: Broker Alarab
            may receive compensation through
            affiliate links. These are selected
            commercial placements, not a ranking
            of brokers by overnight financing costs.
            Ratings are overall broker ratings.
            Trading conditions, product availability
            and regulatory protections vary by
            country, legal entity and account type.
            Verify current financing rates directly
            with the broker before trading.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   SECOND COMMERCIAL PLACEMENT
   ACCOUNT COMPARISON CTA
========================================================= */

function CompareAccountsCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-16 sm:w-16">
            <Scale
              size={30}
              className="text-[#e8bd64] sm:h-10 sm:w-10"
            />
          </div>

          <div className="min-w-0">
            <div className="text-[16px] font-black leading-7 !text-white sm:text-[21px] sm:leading-9">
              Compare Forex Trading Accounts
              Before Opening an Account
            </div>

            <div className="mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
              Explore account types, spreads,
              commissions, minimum deposits
              and trading conditions across
              brokers listed on Broker Alarab.
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2">
          <Link
            href={LINKS.compareAccounts}
            className="!flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-lg bg-[#e8bd64] px-3 py-3 text-center text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f1ce83] sm:text-[13px]"
          >
            <Scale
              size={18}
              className="shrink-0"
            />

            Compare Trading Accounts

            <ArrowRight
              size={16}
              className="shrink-0"
            />
          </Link>

          <Link
            href={LINKS.lowestSpread}
            className="!flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-3 py-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-white/20 sm:text-[13px]"
          >
            <BarChart3
              size={18}
              className="shrink-0"
            />

            Lowest Spread Forex Brokers

            <ArrowRight
              size={16}
              className="shrink-0"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title:
        "How to Choose the Best Forex Broker",

      href: LINKS.chooseBroker,

      icon: ShieldCheck,
    },
    {
      title:
        "Risks of High Leverage in Forex Trading",

      href: LINKS.leverageRisk,

      icon: AlertTriangle,
    },
    {
      title:
        "How Much Money Do You Need to Start Forex Trading?",

      href: LINKS.startingCapital,

      icon: Wallet,
    },
    {
      title:
        "Central Bank Interest Rates",

      href: LINKS.interestRates,

      icon: Landmark,
    },
  ];

  return (
    <Panel
      title="Related Trading Guides and Market Tools"
      icon={<Layers3 size={24} />}
    >
      <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {articles.map((article) => {
          const Icon = article.icon;

          return (
            <Link
              key={article.href}
              href={article.href}
              className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:bg-blue-50"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={21} />
              </span>

              <span className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {article.title}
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
   TECHNICAL REFERENCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name:
        "MetaTrader 5 — Market Watch and Symbol Specifications",

      description:
        "Technical documentation covering instrument specifications and swap calculation settings.",

      url:
        "https://www.metatrader5.com/en/terminal/help/trading/market_watch",
    },
    {
      name:
        "Exness — Understanding Swap",

      description:
        "An explanation of swap calculations, rollover schedules and financing charges under the broker's trading conditions.",

      url:
        "https://get.exness.help/hc/en-us/articles/360014709151-About-swap",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info
          size={19}
          className="text-[#176ac8]"
        />

        Technical References
      </div>

      <div className="space-y-3">
        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-start gap-2 !no-underline"
          >
            <ExternalLink
              size={15}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-6 text-[#176ac8]">
                {source.name}
              </div>

              <div className="text-[11px] leading-6 text-slate-600">
                {source.description}
              </div>
            </div>
          </a>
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
      "What are swap fees in forex trading?",

    answer:
      "Forex swap fees are overnight financing adjustments that may be credited to or deducted from a trading account when a position remains open beyond the broker's scheduled rollover time. Their value depends on the currency pair, trade direction, position size and broker conditions.",
  },
  {
    question:
      "How do you calculate forex swap fees?",

    answer:
      "When the swap rate is expressed in pips, multiply the swap rate by the pip value of the position and the applicable number of rollover units. If the rate is expressed in points, cash per lot or an annual percentage, use the calculation method specified by the broker.",
  },
  {
    question:
      "Why is triple swap usually charged on Wednesday?",

    answer:
      "Many forex currency pairs follow a T+2 settlement convention. Rolling a position forward on Wednesday can move its settlement date from Friday to Monday, resulting in three financing units to account for the weekend. The exact day and multiplier can vary by instrument, broker and public holiday schedule.",
  },
  {
    question:
      "Are swap fees charged on positions closed on the same day?",

    answer:
      "Conventional overnight swap fees generally do not apply when a position is closed before the broker's daily rollover time. The relevant cutoff is the broker's rollover schedule rather than midnight in the trader's local time zone.",
  },
  {
    question:
      "Can forex swap fees be positive?",

    answer:
      "Yes. A positive swap rate can result in a financing credit rather than a charge. However, both long and short rates may be negative because of market financing conditions and broker pricing. Positive swap does not guarantee a profitable trade.",
  },
  {
    question:
      "How can traders reduce forex overnight financing costs?",

    answer:
      "Traders can estimate financing costs before opening a position, compare swap rates across brokers, consider their expected holding period, check rollover multipliers and manage position size. Total trading costs should also include spreads, commissions and currency conversion charges.",
  },
  {
    question:
      "Where can I find swap rates on MT4 and MT5?",

    answer:
      "On desktop MetaTrader, open Market Watch, right-click the relevant currency pair and select Specification. Review Swap Long, Swap Short, the calculation type and any available rollover multipliers. The broker's official trading conditions should be consulted to confirm the applicable charges.",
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
        __html: JSON.stringify(
          schema
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function ForexSwapFeesPage() {
  const brokers =
    await getSelectedBrokers();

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
            Forex trading costs extend beyond
            spreads and commissions. Traders
            who hold currency positions beyond
            their broker's daily rollover time
            may also incur overnight financing
            charges, commonly known as swap fees.
          </Paragraph>

          <Paragraph>
            Although these charges may appear
            relatively small for a single
            rollover, they can accumulate
            significantly over several weeks
            or months, particularly when
            trading larger positions.
          </Paragraph>

          <Paragraph>
            In this Broker Alarab guide,
            we explain{" "}
            <Strong>
              what forex swap fees are and
              how to calculate overnight
              financing costs
            </Strong>
            , including positive and negative
            swaps, triple rollover charges,
            MetaTrader contract specifications
            and practical ways to compare
            and manage long-term trading costs.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="what-is-forex-swap"
        eyebrow="Forex Trading Costs"
        title="What Are Forex Swap Fees?"
      >
        <Paragraph>
          A forex swap fee is a financing
          adjustment applied when a currency
          position remains open beyond the
          broker's scheduled daily rollover.
          Depending on the applicable swap
          rate, the adjustment can represent
          either a charge or a credit.
        </Paragraph>

        <Paragraph>
          Swap fees are also referred to as
          rollover fees, overnight financing
          costs or overnight holding charges.
          Their calculation can differ across
          forex, commodity, index and equity
          CFD instruments.
        </Paragraph>

        <SwapTimeline />

        <SubHeading>
          Do You Need to Hold a Trade for 24 Hours?
        </SubHeading>

        <Paragraph>
          No. A position opened shortly
          before the daily rollover cutoff
          may incur a financing charge if
          it remains open beyond that time.
          A position held for several hours
          and closed before the cutoff may
          incur no conventional overnight swap.
        </Paragraph>

        <Note title="Swap Fees Are Separate From Spreads and Commissions">
          The spread represents the difference
          between bid and ask prices. A commission
          is a separate execution charge where
          applicable. Swap fees relate to the
          financing of open positions across
          scheduled rollover periods.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="why-swap-is-charged"
        eyebrow="Overnight Financing"
        title="Why Do Forex Brokers Charge Swap Fees?"
      >
        <Paragraph>
          Forex trading involves exposure
          to one currency relative to another.
          Maintaining that exposure beyond
          the daily rollover can create
          financing costs associated with
          the two currencies and prevailing
          money market conditions.
        </Paragraph>

        <Paragraph>
          Swap rates can be influenced
          by interest rate differentials,
          wholesale funding costs, market
          liquidity and the broker's pricing
          structure.
        </Paragraph>

        <div className="!my-5 grid grid-cols-2 items-stretch gap-2.5 sm:gap-3">
          {[
            {
              icon: Landmark,

              title: "Interest Rate Differentials",

              text:
                "Differences in funding costs and yields between currencies.",
            },
            {
              icon: Wallet,

              title: "Position Size",

              text:
                "Larger positions generally create larger financing adjustments.",
            },
            {
              icon: ArrowLeftRight,

              title: "Trade Direction",

              text:
                "Long and short positions may have different swap rates.",
            },
            {
              icon: Scale,

              title: "Broker Pricing",

              text:
                "Financing charges and pricing adjustments can vary between brokers.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
              >
                <Icon
                  size={25}
                  className="mb-2 text-[#176ac8]"
                />

                <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                  {item.text}
                </div>
              </div>
            );
          })}
        </div>

        <Paragraph>
          Decisions by major central banks,
          including the Federal Reserve,
          European Central Bank, Bank of
          England and Reserve Bank of
          Australia, can influence currency
          funding conditions over time.
        </Paragraph>

        <Paragraph>
          You can monitor these developments
          through Broker Alarab's{" "}
          <InternalLink href={LINKS.interestRates}>
            central bank interest rate tracker
          </InternalLink>
          . However, the actual swap charged
          by a broker cannot be determined
          simply by subtracting two official
          central bank policy rates.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="positive-negative-swap"
        eyebrow="Forex Swap Rates"
        title="Positive and Negative Swap: Understanding Long and Short Positions"
      >
        <Paragraph>
          Overnight financing does not always
          result in a deduction. A positive
          swap rate may generate a credit,
          while a negative swap rate produces
          a financing charge.
        </Paragraph>

        <SwapTypesComparison />

        <SubHeading>
          What Are Swap Long and Swap Short?
        </SubHeading>

        <Paragraph>
          Swap Long refers to the financing
          rate applied to buy positions.
          Swap Short refers to the rate
          applied to sell positions.
          Both rates are normally specified
          separately for each trading instrument.
        </Paragraph>

        <SwapDirectionTable />

        <Paragraph>
          For example, a EUR/USD buy position
          may have a negative financing rate,
          while a sell position has a positive
          rate. Another broker may apply
          negative rates in both directions.
          These differences reflect the
          applicable funding and pricing
          arrangements.
        </Paragraph>

        <WarningBox title="Positive Swap Does Not Guarantee Trading Profits">
          A financing credit can be considerably
          smaller than losses caused by adverse
          currency price movements. Swap rates
          may also change while a position
          remains open.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="swap-time-triple-swap"
        eyebrow="Daily Rollover Schedule"
        title="When Are Forex Swap Fees Charged and What Is Triple Swap?"
      >
        <Paragraph>
          Many forex brokers calculate daily
          rollover around 5:00 PM New York
          time, corresponding to 21:00 UTC
          during US daylight-saving time
          and 22:00 UTC during US standard
          time.
        </Paragraph>

        <Paragraph>
          The exact cutoff varies across
          brokers, trading servers and
          instruments. International traders
          should confirm the schedule rather
          than assuming that financing charges
          occur at local midnight.
        </Paragraph>

        <InternationalRolloverTimes />

        <SubHeading>
          Why Is Triple Swap Commonly Charged on Wednesday?
        </SubHeading>

        <Paragraph>
          Many currency pairs follow a T+2
          settlement convention. When a
          qualifying position is rolled
          forward on Wednesday, its settlement
          date can move from Friday to Monday.
          The resulting three financing units
          account for the weekend.
        </Paragraph>

        <TripleSwapChart />

        <Paragraph>
          If the normal financing charge is
          $6.50, a triple rollover would
          cost $19.50 at an unchanged rate.
          Triple swap therefore deserves
          particular attention when estimating
          the cost of holding positions across
          the middle of the trading week.
        </Paragraph>

        <Note title="Triple Swap Is Not Always Applied on Wednesday">
          Certain currency pairs and other
          financial instruments use different
          settlement or financing schedules.
          Public holidays can also change
          rollover multipliers. Consult the
          relevant instrument specifications.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="how-to-calculate-swap"
        eyebrow="Practical Forex Calculations"
        title="How to Calculate Forex Swap Fees"
      >
        <Paragraph>
          The correct calculation depends
          on how the broker expresses its
          swap rate. Common calculation
          modes include pips, points, monetary
          amounts per lot and annualised
          financing percentages.
        </Paragraph>

        <SubHeading>
          Example 1: Calculating Swap in Pips
        </SubHeading>

        <Paragraph>
          Assume a standard one-lot EUR/USD
          position in a USD-denominated
          trading account. The pip value
          is $10, and the hypothetical
          financing rate is −0.65 pip
          per rollover unit.
        </Paragraph>

        <SwapFormula />

        <Paragraph>
          The normal financing charge is
          therefore $6.50. If a triple
          rollover applies, the charge
          becomes $19.50, assuming the
          financing rate remains unchanged.
        </Paragraph>

        <SubHeading>
          Example 2: Calculating Swap in Points
        </SubHeading>

        <Paragraph>
          MetaTrader instruments may display
          financing rates in points rather
          than pips. For EUR/USD quoted to
          five decimal places, one point
          equals 0.00001, while one pip
          equals 0.0001.
        </Paragraph>

        <PipPointComparison />

        <Paragraph>
          A swap rate of −6.5 points
          therefore corresponds to −0.65
          pip under these contract
          specifications. Both calculations
          produce a financing adjustment
          of −$6.50 for the example position.
        </Paragraph>

        <WarningBox title="Avoid the 10× Swap Calculation Error">
          Multiplying a swap rate expressed
          in points by the value of a pip
          can produce an incorrect result.
          Always confirm the calculation
          unit before estimating your
          overnight financing costs.
        </WarningBox>

        <SubHeading>
          Example 3: Swap Fees for Different Lot Sizes
        </SubHeading>

        <Paragraph>
          When swap rates and contract
          specifications remain constant,
          the total financing adjustment
          generally changes in proportion
          to the position size.
        </Paragraph>

        <SwapPositionSizeTable />

        <SubHeading>
          What If the Account Uses a Different Currency?
        </SubHeading>

        <Paragraph>
          A EUR/JPY position, for example,
          has a pip value initially expressed
          in Japanese yen. If the trading
          account is denominated in US dollars,
          the financing amount must be
          converted according to the broker's
          applicable exchange rate.
        </Paragraph>

        <Paragraph>
          For calculation modes based on
          an annual financing percentage
          or a cash amount per lot, use
          the broker's specified calculation
          basis rather than automatically
          applying the pip-based formula.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="swap-impact-on-profits"
        eyebrow="Total Trading Expenses"
        title="How Overnight Swap Fees Affect Long-Term Trading Profits"
      >
        <Paragraph>
          Overnight financing costs become
          especially relevant for swing
          traders and traders who maintain
          positions for several weeks or
          months. A small daily charge can
          eventually represent a significant
          portion of a trade's gross profit.
        </Paragraph>

        <SwapAccumulationChart />

        <Paragraph>
          In this example, financing costs
          increase from $6.50 for one
          rollover unit to $195 for
          thirty rollover units, assuming
          the rate and position size
          remain unchanged.
        </Paragraph>

        <SubHeading>
          Can a Profitable Trade Become Unprofitable Because of Swap?
        </SubHeading>

        <Paragraph>
          Yes. A position may benefit from
          favourable market price movements
          while generating insufficient gross
          profit to cover financing charges,
          spreads and commissions.
        </Paragraph>

        <NetProfitComparison />

        <Paragraph>
          The example demonstrates how
          an initial gross profit of $200
          can decline to $92 after trading
          expenses. Financing charges alone
          account for $91 of the total cost.
        </Paragraph>

        <Paragraph>
          Position exposure also matters.
          Larger leveraged positions can
          create greater absolute financing
          costs as well as greater market
          risk. Read our guide to the{" "}
          <InternalLink href={LINKS.leverageRisk}>
            risks of high leverage in forex trading
          </InternalLink>{" "}
          for a more detailed explanation.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="swap-mt4-mt5"
        eyebrow="MetaTrader Platforms"
        title="How to Check Forex Swap Rates on MT4 and MT5"
      >
        <Paragraph>
          Traders can usually review swap
          rates before opening a position
          by examining the contract
          specifications available in
          MetaTrader.
        </Paragraph>

        <MetaTraderSteps />

        <MetaTraderSwapExample />

        <SubHeading>
          Where Can You Find Swap Charges Already Applied?
        </SubHeading>

        <Paragraph>
          Depending on the platform and
          broker, accumulated financing
          adjustments may appear in the
          Swap field of an open position
          or within trading account history.
        </Paragraph>

        <Paragraph>
          Mobile MetaTrader users can
          also check instrument details
          through the quotes list and
          specification options, where
          supported by their application
          version.
        </Paragraph>

        <Note title="Swap Rates Can Change While a Position Is Open">
          Financing costs are not necessarily
          fixed at the time of entry.
          Review instrument specifications
          periodically, particularly when
          holding positions through changes
          in monetary policy or market
          liquidity conditions.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="reduce-overnight-costs"
        eyebrow="Managing Trading Expenses"
        title="How to Reduce Overnight Financing Costs in Forex Trading"
      >
        <Paragraph>
          Managing forex trading expenses
          requires more than finding an
          account with a competitive spread.
          The expected holding period,
          position size and financing schedule
          can materially change the total
          cost of a trade.
        </Paragraph>

        <SwapCostChecklist />

        <SubHeading>
          Match the Cost Structure to Your Trading Style
        </SubHeading>

        <Paragraph>
          Intraday traders who normally close
          positions before rollover may be
          more affected by spreads and
          execution costs. Swing traders
          and longer-term traders may find
          overnight financing a more
          significant component of their
          total expenses.
        </Paragraph>

        <HoldingPeriodCostComparison />

        <SubHeading>
          Compare Financing Rates Before Opening a Position
        </SubHeading>

        <Paragraph>
          Two brokers offering the same
          currency pair may publish different
          long and short swap rates.
          Compare the rates using equivalent
          contract sizes, account currencies,
          calculation units and rollover
          schedules.
        </Paragraph>

        <Paragraph>
          Traders in international markets,
          including the United Kingdom,
          Australia, Indonesia, Malaysia,
          Thailand, Singapore and the
          Philippines, should also verify
          whether published financing
          conditions apply to the broker's
          legal entity serving their country.
        </Paragraph>

        <Note title="Avoid Evaluating Trades Solely on Financing Costs">
          Closing and reopening positions
          simply to avoid rollover may
          introduce additional spreads,
          commissions, slippage and market
          exposure risks. Compare the total
          financial effect rather than
          focusing on one charge in isolation.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="compare-forex-brokers"
        eyebrow="Forex Broker Comparison"
        title="Comparing Forex Brokers and Total Trading Costs"
      >
        <Paragraph>
          The broker or account with the
          lowest advertised spread is not
          necessarily the least expensive
          choice for every trading strategy.
          Financing costs can change the
          comparison substantially when
          positions remain open across
          multiple rollover periods.
        </Paragraph>

        <TradingAccountCostComparison />

        <Paragraph>
          In the hypothetical comparison,
          Account A is less expensive for
          a position closed before rollover.
          Account B becomes less expensive
          from the second rollover unit
          because its ongoing financing
          cost is lower.
        </Paragraph>

        <SubHeading>
          Explore Forex Brokers and Their Trading Conditions
        </SubHeading>

        <Paragraph>
          The following selected brokers
          are available in the Broker Alarab
          review directory. Their profiles
          provide information about account
          structures, regulation and trading
          conditions that can support a
          more comprehensive broker comparison.
        </Paragraph>

        <FeaturedForexBrokers
          brokers={brokers}
        />

        <Paragraph>
          Actual financing rates should
          be checked directly through the
          relevant broker or trading platform.
          Account availability and conditions
          can differ across the United
          Kingdom, Australia, South Africa,
          Kenya, Nigeria, Ghana and Southeast
          Asian markets.
        </Paragraph>

        <CompareAccountsCTA />

        <SubHeading>
          Broker Alarab's Conclusion
        </SubHeading>

        <Paragraph>
          Forex swap fees are an important
          component of total trading costs,
          particularly when holding positions
          for extended periods. Understanding
          swap calculation units, rollover
          multipliers and position exposure
          can help traders make more accurate
          cost estimates.
        </Paragraph>

        <Paragraph>
          A comprehensive broker comparison
          should consider financing charges
          alongside spreads, commissions,
          execution quality and applicable{" "}
          <InternalLink href={LINKS.licenses}>
            broker regulation
          </InternalLink>
          . Low financing costs alone do
          not establish that a particular
          broker or trading account is
          suitable for every trader.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Frequently Asked Questions About Forex Swap Fees"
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

        <ArticleReferences />

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <AlertTriangle
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px] sm:leading-7">
            <strong>
              Risk Disclaimer:
            </strong>{" "}

            All numerical examples in this
            guide are hypothetical and are
            provided for educational purposes.
            They do not represent current
            financing rates offered by the
            featured brokers. Actual trading
            costs vary by instrument, broker,
            legal entity and account type.
            Leveraged forex and CFD trading
            involves significant financial
            risk and may result in the loss
            of some or all invested capital.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */