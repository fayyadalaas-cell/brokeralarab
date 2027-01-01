import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Star } from "lucide-react";

import {
  ArrowRight,
  Activity,
  Landmark,
  TrendingUp,
  TrendingDown,
  Scale,
  Clock3,
  CalendarDays,
  BarChart3,
  Globe2,
  BookOpen,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Target,
  ShieldCheck,
  Layers3,
  MessageSquare,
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

const SLUG = "ecb-decisions-impact-on-euro";

const CATEGORY = "Markets & Economy";

const CATEGORY_HREF =
  "/en/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "How ECB Interest Rate Decisions Affect the Euro",

  shortTitle: "ECB Decisions and the Euro",

  seoTitle: "How ECB Interest Rate Decisions Affect the Euro",

  description:
    "Discover how European Central Bank interest rate decisions affect the euro, EUR/USD and other currency pairs. Understand monetary policy, market expectations, ECB press conferences and historical market reactions.",

  subcategory: CATEGORY,

  articleType: "Economic Analysis",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-31",

  modified: "2026-12-31",

  heroAlt:
    "European Central Bank monetary policy and interest rate decisions influencing the euro and EUR/USD exchange rate",

  heroCaption:
    "ECB monetary policy influences the euro through interest rate expectations, relative asset returns and international capital flows.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  eurusd: "/en/articles/how-to-trade-eurusd",

  euroForecast: "/en/articles/eur-usd-forecast-2027",

  dollarForecast: "/en/articles/us-dollar-forecast-2027",

  dxy: "/en/articles/us-dollar-index-dxy",

  economicCalendar: "/en/tools/economic-calendar",

  interestRates: "/en/interest-rates",

  fundamental: "/en/articles/what-is-fundamental-analysis",

  technical: "/en/articles/what-is-technical-analysis",

  risk: "/en/articles/forex-risk-money-management",

  slippage: "/en/articles/forex-slippage",

  spreadTypes: "/en/articles/fixed-vs-variable-spread",

  priceGaps: "/en/articles/price-gaps-trading",

  swap: "/en/articles/forex-swap-fees-calculation",

  leverage: "/en/articles/high-leverage-trading-risks",

  london: "/en/articles/london-forex-session",

  newYork: "/en/articles/new-york-forex-session",

  marketHours: "/en/tools/market-hours",

  technicalSnapshot: "/en/technical-analysis",

  riskCalculator: "/en/tools/risk-calculator",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "European Central Bank – Official Key Interest Rates and Historical Data",

    url:
      "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html",
  },
  {
    title:
      "Reuters – Financial Market Reaction to the June 2024 ECB Rate Cut",

    url:
      "https://www.reuters.com/markets/global-markets-wrapup-1-2024-06-06/",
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
    "European Central Bank",
    "ECB",
    "Euro",
    "Interest Rates",
    "Monetary Policy",
    "EUR/USD",
    "Forex Market",
    "Eurozone Economy",
  ],

  keywords: [
    "how ECB interest rate decisions affect the euro",
    "ECB interest rate decision impact on EUR/USD",
    "ECB monetary policy and euro",
    "ECB rate hike impact on euro",
    "ECB rate cut impact on euro",
    "how interest rates affect the euro",
    "European Central Bank forex impact",
    "ECB monetary policy decisions",
    "ECB press conference forex",
    "ECB vs Fed interest rates",
    "euro interest rates",
    "ECB rate decision market expectations",
    "why does the euro rise after a rate cut",
  ],

  about: [
    {
  "@type": "Organization",
  name: "European Central Bank",
},
    {
      "@type": "Thing",
      name: "Euro",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Interest Rates",
    },
    {
      "@type": "Thing",
      name: "EUR/USD",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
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
    id: "what-is-ecb",
    label: "What Is the European Central Bank?",
  },
  {
    id: "ecb-interest-rates",
    label: "The Three Key ECB Interest Rates",
  },
  {
    id: "impact-on-euro",
    label: "How ECB Decisions Affect the Euro",
  },
  {
    id: "rate-scenarios",
    label: "Rate Hikes, Cuts and Holds",
  },
  {
    id: "market-expectations",
    label: "Market Expectations and Rate Surprises",
  },
  {
    id: "hawkish-dovish",
    label: "Hawkish vs. Dovish Policy",
  },
  {
    id: "ecb-vs-fed",
    label: "ECB vs. Federal Reserve",
  },
  {
    id: "economic-indicators",
    label: "Economic Indicators to Watch",
  },
  {
    id: "press-conference",
    label: "Why ECB Press Conferences Matter",
  },
  {
    id: "qe-qt",
    label: "Quantitative Easing and Tightening",
  },
  {
    id: "currency-pairs",
    label: "Impact on Euro Currency Pairs",
  },
  {
    id: "historical-examples",
    label: "Historical ECB Decision Examples",
  },
  {
    id: "ecb-meetings",
    label: "How to Follow ECB Meetings",
  },
  {
    id: "common-mistakes",
    label: "Common Trading and Analysis Mistakes",
  },
  {
    id: "conclusion",
    label: "Key Takeaways",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   SHARED ARTICLE COMPONENTS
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
      className="font-semibold !text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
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
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap font-bold tabular-nums ${colors[color]}`}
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
    <div className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <div className="text-sm font-bold leading-6 text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-xs leading-6 text-slate-600 sm:px-5 sm:text-[13px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="hidden overflow-x-auto md:block">
        <table
          dir="ltr"
          className="!m-0 w-full border-collapse text-[14px] leading-7 lg:text-[15px]"
        >
          <thead>
            <tr className="bg-[#e8eef6]">
              {headers.map((header, index) => (
                <th
                  key={index}
                  scope="col"
                  className={`border-b border-slate-200 px-4 py-4 font-bold text-[#102747] ${
                    index === 0
                      ? "text-left"
                      : "text-center"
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
                className={
                  rowIndex % 2 === 0
                    ? "bg-white"
                    : "bg-slate-50"
                }
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`border-b border-slate-200 px-4 py-4 align-middle ${
                      cellIndex === 0
                        ? "text-left font-semibold text-[#102747]"
                        : "text-center text-slate-700"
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

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`p-3.5 ${
              rowIndex % 2 === 0
                ? "bg-white"
                : "bg-slate-50"
            }`}
          >
            <div className="mb-2.5 text-sm font-bold text-[#102747]">
              {row[0]}
            </div>

            <div className="grid gap-2">
              {row.slice(1).map((cell, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-3"
                >
                  <span className="w-[38%] shrink-0 text-[12px] font-semibold leading-6 text-slate-500">
                    {headers[index + 1]}
                  </span>

                  <div className="min-w-0 flex-1 text-right text-[13px] leading-6 text-slate-700">
                    {cell}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BulletList({
  items,
}: {
  items: ReactNode[];
}) {
  return (
    <ul className="!my-4 !list-none space-y-3 !p-0">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-2.5 text-sm leading-7 text-slate-700 sm:text-[15px]"
        >
          <CheckCircle2
            size={17}
            className="mt-1.5 shrink-0 text-[#176ac8]"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* =========================================================
   ECB QUICK OVERVIEW
========================================================= */

function ECBOverview() {
  const cards = [
    {
      label: "Inflation Target",
      value: "2%",
      description: "Medium-term price stability",
      icon: Target,
    },
    {
      label: "Policy Rates",
      value: "3",
      description: "Key ECB interest rates",
      icon: Landmark,
    },
    {
      label: "Policy Meetings",
      value: "6 Weeks",
      description: "Usual meeting interval",
      icon: CalendarDays,
    },
    {
      label: "Key Currency Pair",
      value: "EUR/USD",
      description: "Euro against the US dollar",
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="The European Central Bank at a Glance"
      icon={<Landmark size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {cards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-4 text-center sm:p-5"
            >
              <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-11 sm:w-11">
                <Icon size={21} />
              </div>

              <div className="text-[11px] font-semibold leading-5 text-slate-500 sm:text-[13px]">
                {item.label}
              </div>

              <div className="my-2 text-lg font-bold text-[#102747] sm:text-2xl">
                {item.value}
              </div>

              <div className="text-[11px] leading-5 text-slate-600 sm:text-[13px]">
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
   THREE ECB POLICY RATES
========================================================= */

function ECBRates() {
  const rates = [
    {
      title: "Deposit Facility Rate",

      description:
        "The interest rate banks receive on overnight deposits held with the Eurosystem.",

      importance:
        "The main rate used to steer the monetary policy stance and short-term money market rates.",

      color: "border-blue-200 bg-blue-50",

      icon: Landmark,
    },
    {
      title: "Main Refinancing Operations Rate",

      description:
        "The interest rate applied to regular refinancing operations through which banks obtain central bank funding against eligible collateral.",

      importance:
        "Influences bank funding conditions and access to central bank liquidity.",

      color: "border-slate-200 bg-white",

      icon: Scale,
    },
    {
      title: "Marginal Lending Facility Rate",

      description:
        "The interest rate banks pay when borrowing overnight funds from the Eurosystem.",

      importance:
        "Generally forms the upper boundary of the overnight interest rate corridor.",

      color: "border-slate-200 bg-white",

      icon: Activity,
    },
  ];

  return (
    <Panel
      title="The Three Key ECB Interest Rates Explained"
      icon={<Landmark size={22} />}
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {rates.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`rounded-xl border p-4 sm:p-5 ${item.color}`}
            >
              
              <div className="flex items-center gap-3">
                <Icon
                  size={23}
                  className="shrink-0 text-[#176ac8]"
                />

                <div className="min-w-0 flex-1 text-[15px] font-bold leading-6 text-[#102747] sm:text-base sm:leading-7">
                  {item.title}
                </div>
              </div>

              <p className="!my-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
                {item.description}
              </p>

              <div className="rounded-lg border border-slate-200 bg-white p-3 text-[12px] leading-6 text-[#102747] sm:text-[13px]">
                {item.importance}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   MONETARY POLICY TRANSMISSION
========================================================= */

function TransmissionFlow() {
  const steps = [
    {
      title: "ECB Decision",
      description: "Policy rates and guidance",
    },
    {
      title: "Market Expectations",
      description: "Repricing future interest rates",
    },
    {
      title: "Asset Yields",
      description: "Changes in relative returns",
    },
    {
      title: "Capital Flows",
      description: "Changes in currency demand",
    },
    {
      title: "Euro Exchange Rate",
      description: "FX market reaction",
    },
  ];

  return (
    <Panel
      title="How ECB Monetary Policy Reaches the Forex Market"
      icon={<Activity size={22} />}
      footnote="A simplified transmission mechanism. These channels interact, and the direction of the euro depends on broader economic and financial conditions."
    >
      <div className="grid gap-2 lg:grid-cols-5">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className={`rounded-xl border p-4 text-center ${
              index === steps.length - 1
                ? "border-blue-200 bg-[#edf5fd]"
                : "border-slate-200 bg-white"
            }`}
          >
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#102747] text-xs font-bold text-white">
              {index + 1}
            </div>

            <div className="text-[13px] font-bold leading-6 text-[#102747] sm:text-sm">
              {step.title}
            </div>

            <div className="mt-1 text-[12px] leading-6 text-slate-600">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RATE DECISION SCENARIOS
========================================================= */

function RateScenarios() {
  return (
    <Panel
      title="ECB Interest Rate Decisions and Potential Euro Reactions"
      icon={<Scale size={22} />}
      footnote="Illustrative market scenarios, not guaranteed price reactions. Other economic developments and existing market positioning may alter the outcome."
    >
      <DataTable
        headers={[
          "ECB Decision",
          "Market Expectations",
          "Potential Euro Reaction",
        ]}
        rows={[
          [
            "Rate Hike",
            "Larger than expected",
            <span className="font-bold text-emerald-700">
              Potential Euro Strength
            </span>,
          ],
          [
            "Rate Hike",
            "Fully expected",
            "Limited or mixed reaction",
          ],
          [
            "Rate Hike",
            "Smaller than expected",
            <span className="font-bold text-red-600">
              Potential Euro Weakness
            </span>,
          ],
          [
            "Rate Cut",
            "Larger than expected",
            <span className="font-bold text-red-600">
              Potential Euro Weakness
            </span>,
          ],
          [
            "Rate Cut",
            "Smaller than expected",
            <span className="font-bold text-emerald-700">
              Potential Euro Strength
            </span>,
          ],
          [
            "Rate Hold",
            "Hawkish guidance",
            <span className="font-bold text-emerald-700">
              Potential Euro Support
            </span>,
          ],
          [
            "Rate Hold",
            "Dovish guidance",
            <span className="font-bold text-red-600">
              Potential Euro Pressure
            </span>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   EXPECTATIONS VS ACTUAL DECISIONS
========================================================= */

function SurpriseExamples() {
  const cards = [
    {
      title: "A Smaller-Than-Expected Rate Hike",

      expected: "+50 bp",

      actual: "+25 bp",

      surprise: "-25 bp",

      result:
        "The euro may fall despite a rate hike because the decision is less restrictive than markets anticipated.",

      positive: false,
    },
    {
      title: "A Smaller-Than-Expected Rate Cut",

      expected: "-50 bp",

      actual: "-25 bp",

      surprise: "+25 bp",

      result:
        "The euro may rise despite a rate cut because the decision provides less monetary easing than markets anticipated.",

      positive: true,
    },
  ];

  return (
    <Panel
      title="Why the Euro May Move Against the Direction of an ECB Rate Decision"
      icon={<BarChart3 size={22} />}
      footnote="Hypothetical examples for educational purposes. A change of 25 basis points equals 0.25 percentage points."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {cards.map((item) => (
          <div
            key={item.title}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3.5">
              {item.positive ? (
                <TrendingUp
                  size={20}
                  className="shrink-0 text-emerald-600"
                />
              ) : (
                <TrendingDown
                  size={20}
                  className="shrink-0 text-red-600"
                />
              )}

              <div className="text-sm font-bold text-[#102747]">
                {item.title}
              </div>
            </div>

            <div className="p-3.5 sm:p-5">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-slate-100 p-3 text-center">
                  <div className="text-[12px] text-slate-500">
                    Market Expectation
                  </div>

                  <div className="mt-2 text-lg sm:text-xl">
                    <NumberValue>
                      {item.expected}
                    </NumberValue>
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50 p-3 text-center">
                  <div className="text-[12px] text-slate-500">
                    Actual Decision
                  </div>

                  <div className="mt-2 text-lg sm:text-xl">
                    <NumberValue color="blue">
                      {item.actual}
                    </NumberValue>
                  </div>
                </div>
              </div>

              <div
                className={`mt-3 rounded-lg p-3 text-center ${
                  item.positive
                    ? "bg-emerald-50"
                    : "bg-red-50"
                }`}
              >
                <div className="text-xs font-semibold text-slate-600">
                  Policy Surprise
                </div>

                <div className="mt-1 text-xl">
                  <NumberValue
                    color={item.positive ? "green" : "red"}
                  >
                    {item.surprise}
                  </NumberValue>
                </div>
              </div>

              <p className="!mb-0 !mt-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
                {item.result}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ILLUSTRATIVE MARKET REACTION CHART
========================================================= */

function ReactionChart() {
  return (
    <Panel
      title="How an ECB Press Conference Can Reverse the Initial Market Reaction"
      icon={<Activity size={22} />}
      footnote="Hypothetical illustration of changing market expectations. This chart does not represent historical prices or actual trading data."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-3 text-sm font-bold text-[#102747] sm:text-base">
          Illustrative EUR/USD Price Movement
        </div>

        <svg
          viewBox="0 0 640 265"
          className="block h-auto w-full"
          direction="ltr"
          role="img"
          aria-label="Illustrative EUR/USD price rise following an ECB decision and subsequent decline during the press conference"
        >
          <rect
            x="1"
            y="1"
            width="638"
            height="263"
            rx="12"
            fill="#f4f7fa"
          />

          {[35, 80, 125, 170, 215].map((y) => (
            <line
              key={y}
              x1="25"
              y1={y}
              x2="615"
              y2={y}
              stroke="#dce5ed"
              strokeWidth="1"
            />
          ))}

          {[210, 405].map((x) => (
            <line
              key={x}
              x1={x}
              y1="20"
              x2={x}
              y2="238"
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeDasharray="6 5"
            />
          ))}

          <line
            x1="25"
            y1="155"
            x2="615"
            y2="155"
            stroke="#b1c1d0"
            strokeDasharray="4 5"
          />

          <polyline
            points="30,165 60,151 90,160 120,147 150,154 180,145 210,135 225,78 250,48 275,70 300,41 330,58 360,49 390,70 405,82 430,134 455,166 480,150 510,200 535,189 565,215 610,202"
            fill="none"
            stroke="#176ac8"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx="225"
            cy="78"
            r="7"
            fill="#059669"
            stroke="white"
            strokeWidth="3"
          />

          <circle
            cx="455"
            cy="166"
            r="7"
            fill="#dc2626"
            stroke="white"
            strokeWidth="3"
          />
        </svg>

        <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-3">
          <div className="rounded-lg bg-slate-100 p-2.5 text-center sm:p-3.5">
            <div className="text-[12px] font-bold text-slate-700 sm:text-sm">
              Before the Meeting
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs">
              Market anticipation
            </div>
          </div>

          <div className="rounded-lg bg-emerald-50 p-2.5 text-center sm:p-3.5">
            <div className="text-[12px] font-bold text-emerald-700 sm:text-sm">
              Rate Decision
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs">
              Initial rally
            </div>
          </div>

          <div className="rounded-lg bg-red-50 p-2.5 text-center sm:p-3.5">
            <div className="text-[12px] font-bold text-red-700 sm:text-sm">
              Press Conference
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs">
              Expectations reverse
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HAWKISH VS DOVISH POLICY
========================================================= */

function PolicyComparison() {
  return (
    <Panel
      title="Hawkish vs. Dovish ECB Monetary Policy"
      icon={<Scale size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 text-emerald-700">
            <TrendingUp size={22} />

            <div className="font-bold">
              Hawkish Monetary Policy
            </div>
          </div>

          <BulletList
            items={[
              "Greater emphasis on controlling inflation.",
              "Potentially higher interest rates for longer.",
              "Reduced monetary stimulus.",
              "Potentially stronger European asset yields.",
            ]}
          />

          <div className="rounded-lg bg-emerald-50 p-3 text-center text-sm font-bold text-emerald-700">
            Potential Support for the Euro
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 text-red-600">
            <TrendingDown size={22} />

            <div className="font-bold">
              Dovish Monetary Policy
            </div>
          </div>

          <BulletList
            items={[
              "Greater attention to weak economic growth.",
              "Potential interest rate reductions.",
              "Possible expansion of monetary stimulus.",
              "Potentially lower European asset yields.",
            ]}
          />

          <div className="rounded-lg bg-red-50 p-3 text-center text-sm font-bold text-red-700">
            Potential Pressure on the Euro
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   INTEREST RATE DIFFERENTIAL
========================================================= */

function RateDifferential() {
  const scenarios = [
    {
      label: "Before the Policy Change",

      european: 3,

      american: 4.5,

      difference: "-1.50%",
    },
    {
      label: "Following US Rate Cuts",

      european: 3,

      american: 3.5,

      difference: "-0.50%",
    },
  ];

  return (
    <Panel
      title="How a Narrowing ECB–Fed Interest Rate Differential Can Support the Euro"
      icon={<BarChart3 size={22} />}
      footnote="Hypothetical interest rates for educational purposes. These figures do not represent current policy rates or an exchange rate forecast."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {scenarios.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="mb-5 text-center text-sm font-bold text-[#102747] sm:text-base">
              {item.label}
            </div>

            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600 sm:text-sm">
                    Eurozone Interest Rate
                  </span>

                  <NumberValue color="blue">
                    {item.european.toFixed(2)}%
                  </NumberValue>
                </div>

                <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#176ac8]"
                    style={{
                      width: `${(item.european / 5) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600 sm:text-sm">
                    US Interest Rate
                  </span>

                  <NumberValue>
                    {item.american.toFixed(2)}%
                  </NumberValue>
                </div>

                <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#102747]"
                    style={{
                      width: `${(item.american / 5) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-3 text-center">
              <div className="text-xs text-slate-600">
                Eurozone Rate Minus US Rate
              </div>

              <div className="mt-2 text-xl">
                <NumberValue color="blue">
                  {item.difference}
                </NumberValue>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC INDICATORS
========================================================= */

function EconomicIndicators() {
  return (
    <Panel
      title="Economic Indicators That Influence ECB Interest Rate Decisions"
      icon={<BarChart3 size={22} />}
    >
      <DataTable
        headers={[
          "Economic Indicator",
          "What It Measures",
          "Relevance to ECB Policy",
        ]}
        rows={[
          [
            "Harmonised Inflation (HICP)",
            "Changes in consumer prices",
            "Progress toward price stability",
          ],
          [
            "Core Inflation",
            "Underlying price pressures",
            "Persistence of inflation",
          ],
          [
            "Wage Growth",
            "Changes in employee compensation",
            "Domestic cost and services inflation pressures",
          ],
          [
            "Gross Domestic Product (GDP)",
            "Economic growth or contraction",
            "Strength of economic activity",
          ],
          [
            "Purchasing Managers' Index (PMI)",
            "Manufacturing and services activity",
            "Early signals of economic momentum",
          ],
          [
            "Unemployment Rate",
            "Labour market conditions",
            "Household demand and income outlook",
          ],
          [
            "Inflation Expectations",
            "Expected future inflation",
            "Medium-term price stability risks",
          ],
          [
            "Bank Lending Data",
            "Credit growth and financing conditions",
            "Monetary policy transmission",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   ECB ANNOUNCEMENT TIMELINE
========================================================= */

function AnnouncementTimeline() {
  const items = [
    {
      title: "Before the Meeting",

      time: "Market Expectations",

      detail:
        "Markets assess economic data and price in anticipated policy decisions.",

      icon: CalendarDays,
    },
    {
      title: "Policy Decision",

      time: "14:15",

      detail:
        "The ECB publishes interest rate and monetary policy decisions.",

      icon: Landmark,
    },
    {
      title: "Press Conference",

      time: "14:45",

      detail:
        "The ECB president explains the decision and answers questions.",

      icon: MessageSquare,
    },
    {
      title: "After the Meeting",

      time: "Market Repricing",

      detail:
        "Investors reassess the future interest rate path.",

      icon: Activity,
    },
  ];

  return (
    <Panel
      title="ECB Monetary Policy Announcement Timeline"
      icon={<Clock3 size={22} />}
      footnote="Times are shown in local Frankfurt time under the regular announcement schedule. Always confirm individual meeting times and daylight saving adjustments."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
            >
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#176ac8]">
                <Icon size={21} />
              </div>

              <div className="text-[13px] font-bold text-[#102747] sm:text-base">
                {item.title}
              </div>

              <div
                dir="ltr"
                className="my-2.5 text-[14px] font-bold text-[#176ac8] sm:text-lg"
              >
                {item.time}
              </div>

              <div className="text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {item.detail}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   QE AND QT COMPARISON
========================================================= */

function BalanceSheetComparison() {
  const bars = {
    qe: [30, 45, 65, 90],

    qt: [90, 65, 45, 30],
  };

  return (
    <Panel
      title="Quantitative Easing vs. Quantitative Tightening"
      icon={<Layers3 size={22} />}
      footnote="Illustrative balance sheet changes. Currency effects depend on market expectations, economic conditions and other central banks' policies."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="text-base font-bold text-[#102747]">
            Quantitative Easing (QE)
          </div>

          <div className="mt-3 rounded-xl bg-blue-50 p-4 text-center">
            <div className="text-xs font-semibold text-slate-600">
              Central Bank Balance Sheet
            </div>

            <div className="mt-4 flex justify-center gap-2">
              {bars.qe.map((height, index) => (
                <div
                  key={index}
                  className="flex h-24 w-10 items-end"
                >
                  <div
                    className="w-full rounded-t-md bg-[#176ac8]"
                    style={{ height }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 text-sm font-bold text-[#176ac8]">
              Balance Sheet Expansion
            </div>
          </div>

          <BulletList
            items={[
              "Purchases of eligible financial assets.",
              "Expansion of central bank reserves.",
              "Potentially lower long-term bond yields.",
              "Possible downward pressure on the currency.",
            ]}
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="text-base font-bold text-[#102747]">
            Quantitative Tightening (QT)
          </div>

          <div className="mt-3 rounded-xl bg-slate-100 p-4 text-center">
            <div className="text-xs font-semibold text-slate-600">
              Central Bank Balance Sheet
            </div>

            <div className="mt-4 flex justify-center gap-2">
              {bars.qt.map((height, index) => (
                <div
                  key={index}
                  className="flex h-24 w-10 items-end"
                >
                  <div
                    className="w-full rounded-t-md bg-[#102747]"
                    style={{ height }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 text-sm font-bold text-[#102747]">
              Balance Sheet Reduction
            </div>
          </div>

          <BulletList
            items={[
              "Gradual reduction of asset holdings.",
              "Potential decline in banking system reserves.",
              "Potential upward pressure on bond yields.",
              "Possible currency support, depending on conditions.",
            ]}
          />
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   EURO CURRENCY PAIRS
========================================================= */

function EuroPairs() {
  const pairs = [
    {
      pair: "EUR/USD",

      title: "Euro / US Dollar",

      central: "Federal Reserve",

      description:
        "Sensitive to differences between European and US interest rate expectations.",
    },
    {
      pair: "EUR/GBP",

      title: "Euro / British Pound",

      central: "Bank of England",

      description:
        "Influenced by the relative monetary policy outlook in the eurozone and the United Kingdom.",
    },
    {
      pair: "EUR/JPY",

      title: "Euro / Japanese Yen",

      central: "Bank of Japan",

      description:
        "Affected by yield differentials, global risk sentiment and changes in funding positions.",
    },
    {
      pair: "EUR/CHF",

      title: "Euro / Swiss Franc",

      central: "Swiss National Bank",

      description:
        "Responds to monetary policy differences and demand for defensive currency exposure.",
    },
  ];

  return (
    <Panel
      title="Euro Currency Pairs Affected by ECB Decisions"
      icon={<Globe2 size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {pairs.map((item) => (
          <div
            key={item.pair}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#102747] sm:text-base">
                {item.title}
              </div>

              <span className="rounded-md bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-[#176ac8]">
                {item.pair}
              </span>
            </div>

            <div className="mt-3 text-xs font-semibold text-slate-500">
              Other Central Bank
            </div>

            <div className="mt-1 text-sm font-bold text-[#102747]">
              {item.central}
            </div>

            <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL ECB DECISIONS
========================================================= */

function HistoricalDecisions() {
  const decisions = [
    {
      date: "July 2022",

      change: "+50 bp",

      previous: "-0.50%",

      after: "0.00%",

      positive: true,

      description:
        "The ECB raised its key interest rates by 50 basis points, bringing the deposit facility rate out of negative territory.",
    },
    {
      date: "September 2023",

      change: "+25 bp",

      previous: "3.75%",

      after: "4.00%",

      positive: true,

      description:
        "The deposit facility rate reached 4% following a series of interest rate increases aimed at addressing persistent inflation.",
    },
    {
      date: "June 2024",

      change: "-25 bp",

      previous: "4.00%",

      after: "3.75%",

      positive: false,

      description:
        "The ECB began reducing the degree of monetary restriction after a period of stable rates, without committing to a predetermined rate-cut path.",
    },
  ];

  return (
    <Panel
      title="Major Turning Points in ECB Monetary Policy"
      icon={<CalendarDays size={22} />}
      footnote="Figures represent the deposit facility rate before and after the relevant decision took effect. They do not measure changes in the euro exchange rate."
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {decisions.map((item) => (
          <div
            key={item.date}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#102747]">
                {item.date}
              </div>

              <div
                className={`rounded-lg px-2.5 py-1.5 text-xs ${
                  item.positive
                    ? "bg-emerald-50"
                    : "bg-red-50"
                }`}
              >
                <NumberValue
                  color={item.positive ? "green" : "red"}
                >
                  {item.change}
                </NumberValue>
              </div>
            </div>

            <div className="my-4 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-slate-100 p-3 text-center">
                <div className="text-xs text-slate-500">
                  Previous Rate
                </div>

                <div className="mt-1.5 text-lg">
                  <NumberValue>
                    {item.previous}
                  </NumberValue>
                </div>
              </div>

              <div className="rounded-lg bg-blue-50 p-3 text-center">
                <div className="text-xs text-slate-500">
                  New Rate
                </div>

                <div className="mt-1.5 text-lg">
                  <NumberValue color="blue">
                    {item.after}
                  </NumberValue>
                </div>
              </div>
            </div>

            <p className="!mb-0 !mt-0 text-[13px] leading-7 text-slate-700 sm:text-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   JUNE 2024 CASE STUDY
========================================================= */

function June2024CaseStudy() {
  return (
    <Panel
      title="Case Study: Why the Euro Rose After the June 2024 ECB Rate Cut"
      icon={<Activity size={22} />}
      footnote="The decision was announced on June 6, 2024. The exchange rate is an approximate level reported during that day's market coverage, not a daily closing price or an isolated event return."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          {
            label: "Previous Deposit Rate",
            value: "4.00%",
          },
          {
            label: "New Deposit Rate",
            value: "3.75%",
          },
          {
            label: "Rate Reduction",
            value: "-25 bp",
          },
          {
            label: "Reported EUR/USD Level",
            value: "≈ 1.0890",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
          >
            <div className="text-[12px] leading-6 text-slate-500 sm:text-sm">
              {item.label}
            </div>

            <div className="mt-2 text-lg sm:text-2xl">
              <NumberValue color="blue">
                {item.value}
              </NumberValue>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
        <div className="flex items-center gap-2 font-bold text-emerald-700">
          <TrendingUp size={21} />

          Why Did the Euro Strengthen?
        </div>

        <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-sm">
          The reduction was widely anticipated.
          However, the ECB remained cautious
          about the timing of subsequent cuts.
          Persistent wage pressures and the
          inflation outlook prompted investors
          to reassess how quickly European
          monetary policy might become less
          restrictive.
        </p>
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC CALENDAR CALL TO ACTION
========================================================= */

function CalendarCTA() {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#102747] sm:rounded-2xl">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e1b95c]">
            <CalendarDays size={23} />
          </div>

          <div>
            <div className="text-base font-bold leading-7 text-white sm:text-xl">
              Follow Global Interest Rate Decisions
            </div>

            <p className="!mb-0 !mt-1 text-[12px] leading-6 !text-slate-200 sm:text-sm">
              Track ECB and Federal Reserve
              meetings, economic forecasts,
              previous readings and actual
              results using the Broker Alarab
              economic calendar.
            </p>
          </div>
        </div>

        <Link
          href={LINKS.economicCalendar}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e9c467] px-5 py-3 text-sm font-bold !text-[#102747] !no-underline transition hover:bg-[#f5d47f]"
        >
          Economic Calendar

          <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   ECB MEETING CHECKLIST
========================================================= */

function MeetingChecklist() {
  const items = [
    {
      title: "Before the Decision",

      list: [
        "Review current policy rates and consensus expectations.",
        "Assess inflation, wage growth and economic activity.",
        "Monitor the US dollar and relative bond yields.",
      ],
    },
    {
      title: "During the Announcement",

      list: [
        "Compare the actual decision with market expectations.",
        "Read the complete monetary policy statement.",
        "Consider changes in spreads and execution conditions.",
      ],
    },
    {
      title: "After the Conference",

      list: [
        "Assess changes in the expected interest rate path.",
        "Distinguish the initial reaction from subsequent price action.",
        "Consider other economic releases and currency drivers.",
      ],
    },
  ];

  return (
    <Panel
      title="ECB Interest Rate Meeting Checklist"
      icon={<CheckCircle2 size={22} />}
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="border-b border-slate-100 pb-3 text-sm font-bold text-[#102747] sm:text-base">
              {item.title}
            </div>

            <BulletList items={item.list} />
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED RESOURCES
========================================================= */

function RelatedResources() {
  const resources = [
    {
      title: "How to Trade EUR/USD",
      href: LINKS.eurusd,
    },
    {
      title: "EUR/USD Forecast 2027",
      href: LINKS.euroForecast,
    },
    {
      title: "US Dollar Forecast 2027",
      href: LINKS.dollarForecast,
    },
    {
      title: "US Dollar Index (DXY) Explained",
      href: LINKS.dxy,
    },
    {
      title: "Global Central Bank Interest Rates",
      href: LINKS.interestRates,
    },
    {
      title: "Economic Calendar",
      href: LINKS.economicCalendar,
    },
    {
      title: "What Is Fundamental Analysis?",
      href: LINKS.fundamental,
    },
    {
      title: "Forex Risk and Money Management",
      href: LINKS.risk,
    },
  ];

  return (
    <Panel
      title="Related Forex Guides, Market Analysis and Trading Tools"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {resources.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-[13px] font-semibold leading-6 !text-[#102747] !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:text-sm"
          >
            {item.title}

            <ArrowRight
              size={16}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SOURCES PANEL
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="Sources and References"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-[13px] font-semibold leading-6 !text-[#176ac8] !no-underline hover:border-blue-300 sm:text-sm"
          >
            {source.title}

            <ExternalLink
              size={15}
              className="shrink-0"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question:
      "How do ECB interest rate decisions affect the euro?",

    answer:
      "ECB decisions influence the euro through interest rate expectations, relative asset yields, economic growth prospects and international capital flows. A more restrictive policy stance than anticipated may support the euro, while unexpectedly accommodative policy may weaken it.",
  },
  {
    question:
      "Does the euro always rise when the ECB raises interest rates?",

    answer:
      "No. The reaction depends on how the decision compares with market expectations, the outlook for future interest rates, other central banks' policies and broader economic conditions.",
  },
  {
    question:
      "Why can the euro rise after an ECB interest rate cut?",

    answer:
      "The euro may strengthen if the rate cut is smaller than expected or if the ECB signals that future reductions could be slower than markets had anticipated. Investors respond to changes in the expected policy path, not only the current interest rate.",
  },
  {
    question:
      "Which ECB interest rate is most important for forex markets?",

    answer:
      "The deposit facility rate is the main operational rate used to steer the ECB's monetary policy stance. The ECB also sets the main refinancing operations rate and the marginal lending facility rate.",
  },
  {
    question:
      "How often does the ECB announce interest rate decisions?",

    answer:
      "The ECB Governing Council normally holds monetary policy meetings every six weeks, resulting in approximately eight scheduled policy meetings per year. Additional meetings may take place when necessary.",
  },
  {
    question:
      "What time does the ECB interest rate decision come out?",

    answer:
      "Under the regular announcement schedule, the ECB publishes its policy decision at 14:15 local Frankfurt time, followed by the press conference at 14:45. Traders should confirm the meeting schedule and applicable daylight saving adjustments.",
  },
  {
    question:
      "Which forex pairs are affected by ECB meetings?",

    answer:
      "ECB announcements can influence all currency pairs involving the euro, including EUR/USD, EUR/GBP, EUR/JPY and EUR/CHF. The reaction depends partly on monetary policy expectations and economic conditions affecting the other currency.",
  },
  {
    question:
      "How do differences between ECB and Federal Reserve policy affect EUR/USD?",

    answer:
      "Differences in expected interest rates influence the relative attractiveness of European and US assets. A narrowing expected yield advantage for the US dollar may support EUR/USD, while a widening advantage may put pressure on the pair.",
  },
  {
    question:
      "Does the ECB control the exchange rate of the euro?",

    answer:
      "The ECB does not normally target a fixed euro exchange rate. Its primary objective is price stability, although exchange rate developments are relevant to inflation, economic activity and monetary policy transmission.",
  },
  {
    question:
      "Where can I follow ECB interest rate decisions?",

    answer:
      "Scheduled meetings, market expectations and actual economic releases can be monitored using the Broker Alarab economic calendar, alongside official European Central Bank policy announcements.",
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
   MAIN ARTICLE PAGE
========================================================= */


/* =========================================================
   FEATURED FOREX BROKERS
========================================================= */

const ECB_BROKER_SLUGS = ["xs", "xm"];

type ECBBroker = {
  id: number | string;
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

async function getECBBrokers(): Promise<ECBBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("id,slug,name,name_en,logo,rating,real_account_url")
      .in("slug", ECB_BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error("[ECB Brokers]", error.message);
      return [];
    }

    const brokers = (data ?? []) as ECBBroker[];

    return ECB_BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find((item) => item.slug === slug);
      return broker ? [broker] : [];
    });
  } catch (error) {
    console.error("[ECB Brokers]", error);
    return [];
  }
}

function getECBAccountUrl(value: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function ECBBrokerCards({
  brokers,
  language,
}: {
  brokers: ECBBroker[];
  language: "ar" | "en";
}) {
  if (!brokers.length) return null;

  const ar = language === "ar";
  const prefix = ar ? "" : "/en";

  return (
    <Panel
      title={
        ar
          ? "شركات تداول اليورو والعملات الأجنبية"
          : "Forex and Euro Trading Brokers"
      }
      icon={<ShieldCheck size={22} />}
      footnote={
        ar
          ? "قد يحصل بروكر العرب على مقابل عبر روابط الإحالة. تختلف شروط التداول حسب الدولة والحساب والكيان التنظيمي. ينطوي التداول على مخاطر خسارة رأس المال."
          : "Broker Alarab may receive compensation through affiliate links. Trading conditions vary by jurisdiction, account and legal entity. Trading involves the risk of capital loss."
      }
    >
      <div className="space-y-2.5 sm:space-y-3">
        {brokers.map((broker) => {
          const name = ar
            ? broker.name || broker.name_en || broker.slug.toUpperCase()
            : broker.name_en || broker.name || broker.slug.toUpperCase();

          const rating = Number(broker.rating);

          const validRating =
            broker.rating !== null &&
            Number.isFinite(rating) &&
            rating > 0 &&
            rating <= 5;

          const reviewUrl =
            prefix + "/brokers/" + broker.slug;

          const accountUrl =
            getECBAccountUrl(broker.real_account_url);

          return (
            <div
              key={broker.id}
              className="grid min-w-0 grid-cols-2 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm md:grid-cols-[135px_minmax(0,1fr)_165px] md:p-4 lg:grid-cols-[160px_minmax(0,1fr)_200px] lg:gap-5"
            >
              <div className="min-w-0">
                <Link
                  href={reviewUrl}
                  className="flex h-[65px] items-center justify-center overflow-hidden !no-underline md:h-[82px] lg:h-[90px]"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={name + " logo"}
                      loading="lazy"
                      className="!m-0 !block !h-[55px] !w-[115px] !max-w-full !rounded-none object-contain md:!h-[72px] md:!w-[130px] lg:!h-[80px] lg:!w-[150px]"
                    />
                  ) : (
                    <span className="text-base font-bold text-[#102747]">
                      {name}
                    </span>
                  )}
                </Link>

                {validRating && (
                  <div className="mt-1 flex items-center justify-center gap-1.5 md:hidden">
                    <Star
                      size={14}
                      className="fill-amber-400 text-amber-400"
                    />

                    <bdi className="text-xs font-bold text-[#102747]">
                      {rating.toFixed(2)} / 5
                    </bdi>
                  </div>
                )}
              </div>

              <div className="hidden min-w-0 md:block">
                <Link
                  href={reviewUrl}
                  className="block text-base font-bold leading-7 !text-[#102747] !no-underline hover:!text-[#176ac8] lg:text-lg"
                >
                  {name}
                </Link>

                <p className="!my-1.5 text-[13px] leading-6 text-slate-600">
                  {ar
                    ? "تعرف على حسابات التداول والمنصات وشروط تداول الفوركس والعملات الأجنبية."
                    : "Explore forex trading accounts, platforms, costs and trading conditions."}
                </p>

                {validRating && (
                  <div className="flex items-center gap-1.5">
                    <Star
                      size={16}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <bdi className="text-sm font-bold text-[#102747]">
                      {rating.toFixed(2)} / 5
                    </bdi>

                    <span className="text-[11px] text-slate-500">
                      {ar
                        ? "تقييم بروكر العرب"
                        : "Broker Alarab Rating"}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex min-w-0 flex-col gap-2 border-s border-slate-100 ps-3">
                <Link
                  href={reviewUrl}
                  className="flex min-h-[36px] items-center justify-center rounded-lg border border-[#176ac8] px-2 py-2 text-center text-xs font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[42px] sm:text-sm"
                >
                  {ar ? "تقييم الشركة" : "Read Review"}
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 py-2 text-center text-xs font-bold !text-white !no-underline transition hover:bg-[#102747] sm:min-h-[42px] sm:text-sm"
                  >
                    {ar ? "فتح حساب" : "Open Account"}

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
    </Panel>
  );
}


export default async function ECBImpactOnEuroEnglishPage() {
  const ecbBrokers = await getECBBrokers();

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
            European Central Bank interest rate
            decisions are among the most closely
            watched economic events in the forex
            market. Changes in monetary policy can
            influence European bond yields,
            international capital flows and the
            relative value of the euro against
            other major currencies.
          </Paragraph>

          <Paragraph>
            For participants following{" "}
            <Strong>EUR/USD</Strong>, however,
            understanding the ECB involves much
            more than identifying whether interest
            rates are rising or falling. Currency
            prices frequently adjust before policy
            announcements as investors anticipate
            future central bank decisions.
          </Paragraph>

          <Paragraph>
            This explains why the euro can decline
            following an interest rate increase,
            strengthen after a rate cut or move
            sharply even when the ECB leaves all
            three policy rates unchanged.
          </Paragraph>

          <Paragraph>
            This Broker Alarab analysis explains
            how ECB monetary policy affects the
            euro, why market expectations matter,
            how European and US interest rate
            differentials influence EUR/USD,
            and what historical policy decisions
            reveal about currency market reactions.
          </Paragraph>

          <ECBOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-ecb"
        eyebrow="European Monetary Policy"
        title="What Is the European Central Bank?"
      >
        <Paragraph>
          The European Central Bank, commonly
          referred to as the ECB, is the institution
          responsible for conducting monetary policy
          across the countries that have adopted
          the euro as their official currency.
          Established in 1998, the ECB is headquartered
          in Frankfurt, Germany.
        </Paragraph>

        <Paragraph>
          The ECB and the national central banks
          of euro area countries form the
          Eurosystem. The Governing Council is
          responsible for determining the principal
          monetary policy decisions that influence
          financing conditions across the region.
        </Paragraph>

        <SubHeading>
          What Is the ECB's Primary Objective?
        </SubHeading>

        <Paragraph>
          The ECB's primary objective is to
          maintain price stability. Its monetary
          policy strategy is based on a symmetric
          inflation target of{" "}
          <NumberValue color="blue">2%</NumberValue>{" "}
          over the medium term.
        </Paragraph>

        <Paragraph>
          A symmetric target means that persistent
          inflation above or below the objective
          is undesirable. Nevertheless, the ECB
          does not necessarily respond to every
          short-term inflation movement with an
          immediate change in interest rates.
        </Paragraph>

        <BulletList
          items={[
            "Setting key euro area policy interest rates.",
            "Conducting monetary policy and liquidity operations.",
            "Monitoring inflation and economic developments.",
            "Contributing to financial and banking system stability.",
          ]}
        />

        <Note
          title="Does the ECB Determine the Euro Exchange Rate?"
          tone="blue"
        >
          The ECB does not normally establish a
          fixed EUR/USD exchange rate or target a
          specific level of the euro. Currency
          movements are nevertheless relevant
          because they influence import prices,
          inflation and economic conditions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="ecb-interest-rates"
        eyebrow="ECB Policy Instruments"
        title="What Are the Three Key ECB Interest Rates?"
      >
        <Paragraph>
          Financial headlines often refer to a
          single European interest rate. In
          practice, the ECB sets three key policy
          rates, each serving a different function
          within the monetary policy framework.
        </Paragraph>

        <ECBRates />

        <SubHeading>
          What Are Basis Points in Monetary Policy?
        </SubHeading>

        <Paragraph>
          Interest rate changes are usually
          expressed in basis points, abbreviated
          as bp or bps. One basis point equals
          0.01 percentage points, allowing
          economists and market participants to
          describe interest rate changes precisely.
        </Paragraph>

        <Panel
          title="Understanding Basis Point Changes"
          icon={<Scale size={22} />}
        >
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              ["10 bp", "0.10%"],
              ["25 bp", "0.25%"],
              ["50 bp", "0.50%"],
              ["100 bp", "1.00%"],
            ].map(([bp, percent]) => (
              <div
                key={bp}
                className="rounded-xl border border-slate-200 bg-white p-4 text-center"
              >
                <div className="text-lg">
                  <NumberValue>{bp}</NumberValue>
                </div>

                <div className="my-1 text-xs text-slate-500">
                  Equivalent to
                </div>

                <div className="text-xl">
                  <NumberValue color="blue">
                    {percent}
                  </NumberValue>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          For example, an increase from 3.50%
          to 3.75% represents a 25-basis-point
          increase, not a 25% increase in the
          policy rate.
        </Paragraph>

        <Paragraph>
          Current policy rates can be monitored
          using our{" "}
          <ArticleLink href={LINKS.interestRates}>
            global central bank interest rates
          </ArticleLink>{" "}
          page.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="impact-on-euro"
        eyebrow="Interest Rates and Currency Markets"
        title="How Do ECB Interest Rate Decisions Affect the Euro?"
      >
        <Paragraph>
          ECB decisions influence the euro by
          changing expectations about the return
          on euro-denominated assets, the cost
          of financing and the future performance
          of the eurozone economy.
        </Paragraph>

        <Paragraph>
          When expected European interest rates
          rise relative to those of other economies,
          certain euro-denominated assets may
          become more attractive. This can
          increase demand for the currency,
          although the effect is not automatic.
        </Paragraph>

        <TransmissionFlow />

        <SubHeading>
          Bond Yields and Relative Asset Returns
        </SubHeading>

        <Paragraph>
          Short-term government bond yields are
          sensitive to expected central bank
          policy. Changes in European yields
          relative to US, UK or Japanese yields
          can affect investment allocation and
          currency demand.
        </Paragraph>

        <SubHeading>
          International Capital Flows
        </SubHeading>

        <Paragraph>
          Global investors regularly reassess
          the balance between returns and risks
          across different markets. Shifts into
          or out of European bonds, equities
          and other financial assets can
          contribute to changes in the value
          of the euro.
        </Paragraph>

        <SubHeading>
          Economic Growth and Financing Conditions
        </SubHeading>

        <Paragraph>
          Higher interest rates can restrict
          lending, spending and business investment.
          If monetary tightening creates concerns
          about a significant economic slowdown,
          the negative growth implications may
          offset the currency support associated
          with higher nominal interest rates.
        </Paragraph>

        <SubHeading>
          Inflation and Real Interest Rates
        </SubHeading>

        <Paragraph>
          International investors consider
          inflation-adjusted returns rather than
          nominal interest rates alone. A high
          policy rate may still be associated
          with relatively weak real returns if
          expected inflation is elevated.
        </Paragraph>

        <Paragraph>
          These relationships form an important
          part of{" "}
          <ArticleLink href={LINKS.fundamental}>
            fundamental analysis in financial markets
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="rate-scenarios"
        eyebrow="Interest Rate Decision Scenarios"
        title="How ECB Rate Hikes, Rate Cuts and Rate Holds Affect the Euro"
      >
        <SubHeading>
          What Happens to the Euro When the ECB Raises Rates?
        </SubHeading>

        <Paragraph>
          An unexpected interest rate increase
          may support the euro by raising the
          expected return on European financial
          assets. The effect can be especially
          significant when investors revise
          expectations for several future
          meetings rather than the current
          meeting alone.
        </Paragraph>

        <Paragraph>
          However, a fully anticipated rate hike
          may produce little additional currency
          strength. If investors interpret the
          increase as the final step in a
          tightening cycle, the euro may even
          weaken.
        </Paragraph>

        <SubHeading>
          What Happens to the Euro When the ECB Cuts Rates?
        </SubHeading>

        <Paragraph>
          Lower European interest rates may
          reduce the relative attractiveness
          of euro-denominated interest-bearing
          assets, particularly if other central
          banks maintain higher rates.
        </Paragraph>

        <Paragraph>
          A rate cut may nevertheless support
          the euro when markets expected a larger
          reduction or when easier financing
          conditions improve the outlook for
          European economic growth.
        </Paragraph>

        <SubHeading>
          What If the ECB Leaves Rates Unchanged?
        </SubHeading>

        <Paragraph>
          An unchanged interest rate does not
          guarantee an unchanged currency price.
          Updated inflation forecasts, revised
          policy language and comments about
          future meetings can cause significant
          changes in market expectations.
        </Paragraph>

        <RateScenarios />
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="market-expectations"
        eyebrow="Understanding Monetary Policy Surprises"
        title="Why the Euro Can Fall After an ECB Rate Hike"
      >
        <Paragraph>
          One of the most important concepts
          in central bank analysis is the
          difference between the expected
          policy decision and the actual
          announcement.
        </Paragraph>

        <Paragraph>
          Currency markets are forward-looking.
          If investors expect the ECB to raise
          interest rates, the euro may begin
          strengthening weeks before the
          meeting takes place.
        </Paragraph>

        <Paragraph>
          By the time the decision is announced,
          much of the anticipated information
          may already be reflected in market
          prices. This is commonly described
          as the decision being{" "}
          <Strong>priced in</Strong>.
        </Paragraph>

        <SurpriseExamples />

        <SubHeading>
          The Current Rate vs. the Future Policy Path
        </SubHeading>

        <Paragraph>
          A monetary policy surprise can involve
          more than the size of an immediate
          interest rate change. Investors may
          also revise expectations about how
          long rates will remain elevated, when
          reductions might begin, or how rapidly
          monetary policy could change.
        </Paragraph>

        <SubHeading>
          How Do Markets Estimate Future ECB Interest Rates?
        </SubHeading>

        <Paragraph>
          Institutional investors monitor money
          market instruments, including overnight
          index swaps (OIS), benchmarks such as
          the euro short-term rate (€STR), and
          short-dated government bond yields.
        </Paragraph>

        <Paragraph>
          These instruments provide information
          about market pricing, but the implied
          interest rate path is not a guarantee
          of future decisions. Risk premiums,
          liquidity and new economic information
          can change valuations.
        </Paragraph>

        <Note
          title="The Most Important Question on ECB Decision Day"
          tone="blue"
        >
          The relevant question is not simply
          whether the ECB raised or lowered
          interest rates. It is whether the
          announcement materially changed
          expectations about European monetary
          policy relative to what markets had
          already anticipated.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="hawkish-dovish"
        eyebrow="Central Bank Communication"
        title="Hawkish vs. Dovish ECB Monetary Policy Explained"
      >
        <Paragraph>
          The terms hawkish and dovish are
          widely used to describe central
          bank communication and monetary
          policy preferences.
        </Paragraph>

        <Paragraph>
          A hawkish stance generally places
          greater emphasis on controlling
          inflation through restrictive
          monetary conditions. A dovish
          stance generally places greater
          emphasis on reducing unnecessary
          monetary restriction when economic
          conditions justify it.
        </Paragraph>

        <PolicyComparison />

        <Paragraph>
          An ECB rate cut can be accompanied
          by a hawkish message if policymakers
          stress persistent inflation and
          signal that additional reductions
          may not follow quickly.
        </Paragraph>

        <Paragraph>
          Similarly, a rate increase may be
          interpreted as dovish relative to
          expectations if the ECB indicates
          that the tightening cycle is likely
          nearing its end.
        </Paragraph>

        <SubHeading>
          What Is ECB Forward Guidance?
        </SubHeading>

        <Paragraph>
          Forward guidance refers to information
          provided by central banks about the
          potential future direction of monetary
          policy. It can take the form of
          policy statements, economic projections
          or descriptions of the conditions
          required for further policy adjustments.
        </Paragraph>

        <Paragraph>
          Forward guidance is not necessarily
          a promise to follow a predetermined
          rate path. A data-dependent approach
          allows policymakers to adjust decisions
          as inflation and economic conditions
          evolve.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="ecb-vs-fed"
        eyebrow="European and US Monetary Policy"
        title="ECB vs. Federal Reserve: How Interest Rate Differentials Affect EUR/USD"
      >
        <Paragraph>
          EUR/USD reflects the relative value
          of two currencies. Consequently,
          the direction of the euro against
          the US dollar cannot be assessed
          through ECB policy alone.
        </Paragraph>

        <Paragraph>
          The difference between expected
          European and US interest rates
          plays an important role in currency
          valuation. A change in Federal
          Reserve expectations can therefore
          move EUR/USD even when the ECB
          has made no new announcement.
        </Paragraph>

        <RateDifferential />

        <Paragraph>
          In the hypothetical example above,
          the European interest rate remains
          unchanged while the US rate declines.
          The US interest rate advantage narrows
          from 1.50 to 0.50 percentage points.
        </Paragraph>

        <Paragraph>
          This reduction could make the euro
          relatively more attractive from a
          yield perspective, provided other
          economic and financial factors do
          not dominate the reaction.
        </Paragraph>

        <Panel
          title="Potential EUR/USD Reactions to ECB and Fed Policy Divergence"
          icon={<Scale size={22} />}
        >
          <DataTable
            headers={[
              "ECB Policy",
              "Federal Reserve Policy",
              "Potential EUR/USD Impact",
            ]}
            rows={[
              [
                "Rate Hikes",
                "Rate Cuts",
                "Euro support",
              ],
              [
                "Rate Cuts",
                "Rate Hikes",
                "Euro pressure",
              ],
              [
                "Rate Hold",
                "Rate Cuts",
                "Potential euro strength",
              ],
              [
                "Rate Cuts",
                "Rate Hold",
                "Potential euro weakness",
              ],
              [
                "Rate Cuts",
                "Rate Cuts",
                "Depends on relative scale and expectations",
              ],
              [
                "Rate Hold",
                "Rate Hold",
                "Depends on guidance and economic data",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Why Two-Year Government Bond Yields Matter
        </SubHeading>

        <Paragraph>
          The spread between US Treasury and
          German government bond yields,
          particularly at shorter maturities
          such as two years, is frequently
          monitored as an indicator of relative
          monetary policy expectations.
        </Paragraph>

        <Paragraph>
          However, this relationship varies
          across market conditions. Bond
          yields also incorporate risk
          premiums, liquidity conditions and
          other economic expectations.
        </Paragraph>

        <Paragraph>
          To examine the US dollar side of
          the exchange rate, see our guide
          to the{" "}
          <ArticleLink href={LINKS.dxy}>
            US Dollar Index (DXY)
          </ArticleLink>{" "}
          and our{" "}
          <ArticleLink href={LINKS.dollarForecast}>
            US dollar outlook
          </ArticleLink>.
        </Paragraph>

        <Note
          title="Interest Rate Differentials Are Not Guaranteed Trading Signals"
          tone="blue"
        >
          Currency hedging costs, expected
          inflation, economic growth and
          global risk conditions can all
          influence the attractiveness of
          higher-yielding currencies.
        </Note>
      </ArticleSection>

      <ECBBrokerCards brokers={ecbBrokers} language="en" />

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="economic-indicators"
        eyebrow="Eurozone Economic Data"
        title="What Economic Factors Influence ECB Interest Rate Decisions?"
      >
        <Paragraph>
          The ECB evaluates inflation dynamics,
          economic activity and the effectiveness
          of monetary policy transmission when
          determining appropriate policy settings.
          No single economic indicator provides
          a reliable prediction of every rate
          decision.
        </Paragraph>

        <EconomicIndicators />

        <SubHeading>
          Headline Inflation vs. Underlying Inflation
        </SubHeading>

        <Paragraph>
          Headline consumer inflation can
          decline because of lower energy
          prices even when services inflation
          remains elevated. Persistent wage
          growth and domestic pricing pressures
          may therefore complicate decisions
          about reducing interest rates.
        </Paragraph>

        <SubHeading>
          Wage Growth and Services Inflation
        </SubHeading>

        <Paragraph>
          Labour-intensive industries are
          particularly sensitive to wage
          developments. If employee compensation
          rises faster than productivity,
          businesses may face higher costs
          that can contribute to persistent
          services inflation.
        </Paragraph>

        <SubHeading>
          Economic Growth and Energy Price Shocks
        </SubHeading>

        <Paragraph>
          Energy price increases can simultaneously
          raise inflation and weaken economic
          activity. This creates a more difficult
          policy environment because restrictive
          monetary conditions may further reduce
          demand without directly resolving the
          underlying supply disruption.
        </Paragraph>

        <CalendarCTA />
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="press-conference"
        eyebrow="ECB Announcements and Press Conferences"
        title="Why the ECB Press Conference Can Move EUR/USD More Than the Rate Decision"
      >
        <Paragraph>
          The interest rate announcement is
          only one part of an ECB monetary
          policy event. The subsequent press
          conference provides additional
          information about the policymakers'
          economic assessment and potential
          future decisions.
        </Paragraph>

        <Paragraph>
          Even when an interest rate decision
          matches consensus expectations, the
          ECB president's interpretation of
          inflation risks or economic conditions
          may cause substantial changes in
          money market pricing.
        </Paragraph>

        <AnnouncementTimeline />

        <ReactionChart />

        <SubHeading>
          What Information Matters During the Press Conference?
        </SubHeading>

        <BulletList
          items={[
            "The assessment of inflation persistence.",
            "Concerns about weakening economic activity.",
            "Signals concerning possible future rate changes.",
            "Updated economic projections when published.",
            "The assessment of credit and financing conditions.",
          ]}
        />

        <Paragraph>
          The initial currency reaction may
          reflect the numerical interest
          rate decision, while subsequent
          movements reflect a more complete
          assessment of the statement and
          press conference.
        </Paragraph>

        <Paragraph>
          Price action can also be examined
          through{" "}
          <ArticleLink href={LINKS.technical}>
            technical analysis
          </ArticleLink>
          , although chart patterns do not
          independently establish the economic
          reasons behind an exchange rate
          movement.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="qe-qt"
        eyebrow="Unconventional Monetary Policy"
        title="How Quantitative Easing and Tightening Affect the Euro"
      >
        <Paragraph>
          Interest rates are not the only
          tools available to the ECB.
          Asset purchase programmes and
          longer-term refinancing operations
          can influence financial conditions
          beyond immediate changes in policy
          rates.
        </Paragraph>

        <SubHeading>
          What Is Quantitative Easing?
        </SubHeading>

        <Paragraph>
          Quantitative easing involves central
          bank purchases of eligible financial
          assets, generally intended to influence
          longer-term yields, improve monetary
          policy transmission or provide
          additional accommodation.
        </Paragraph>

        <Paragraph>
          Lower expected yields can reduce
          the relative attractiveness of
          domestic interest-bearing assets,
          potentially placing pressure on
          the currency. The outcome nevertheless
          depends on the size, timing and
          anticipated effectiveness of the
          programme.
        </Paragraph>

        <SubHeading>
          What Is Quantitative Tightening?
        </SubHeading>

        <Paragraph>
          Quantitative tightening involves
          reducing central bank asset holdings,
          commonly by allowing securities to
          mature without full reinvestment.
          Some central banks may also use
          outright asset sales.
        </Paragraph>

        <BalanceSheetComparison />

        <SubHeading>
          ECB Asset Purchase Programmes
        </SubHeading>

        <Paragraph>
          Important ECB asset purchase
          programmes have included the Asset
          Purchase Programme (APP) and the
          Pandemic Emergency Purchase Programme
          (PEPP).
        </Paragraph>

        <Paragraph>
          These programmes were introduced
          under different economic conditions.
          Their accumulation and subsequent
          reduction can affect financing
          conditions, long-term government
          bond yields and differences in
          sovereign borrowing costs across
          euro area countries.
        </Paragraph>

        <Note
          title="Why Quantitative Tightening May Not Strengthen the Euro"
          tone="blue"
        >
          If tighter monetary conditions
          contribute to financial stress,
          weaker growth or widening sovereign
          borrowing cost differentials,
          their negative economic impact may
          offset possible currency support
          from higher yields.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="currency-pairs"
        eyebrow="Forex Market Exposure"
        title="Which Currency Pairs Are Most Affected by ECB Decisions?"
      >
        <Paragraph>
          European monetary policy can
          influence every currency pair
          involving the euro. However,
          the direction and magnitude of
          the reaction depend on developments
          affecting both currencies in each
          pair.
        </Paragraph>

        <EuroPairs />

        <Paragraph>
          For instance, EUR/USD may strengthen
          when expectations for Federal Reserve
          rates decline, while EUR/GBP may
          weaken at the same time if UK monetary
          policy becomes more restrictive
          than expected.
        </Paragraph>

        <Paragraph>
          This distinction becomes particularly
          relevant during weeks containing
          multiple central bank meetings
          and major economic releases.
        </Paragraph>

        <Paragraph>
          Readers looking for a detailed
          explanation of the pair's specifications,
          pip values, trading sessions and
          transaction costs can explore our
          complete guide on{" "}
          <ArticleLink href={LINKS.eurusd}>
            how to trade EUR/USD
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="historical-examples"
        eyebrow="Historical Market Analysis"
        title="Historical Examples of ECB Interest Rate Decisions and Euro Market Reactions"
      >
        <Paragraph>
          Historical monetary policy decisions
          illustrate why the euro's reaction
          cannot be reduced to a simple
          relationship between higher interest
          rates and a stronger currency.
        </Paragraph>

        <HistoricalDecisions />

        <SubHeading>
          July 2022: The ECB Ends Negative Deposit Rates
        </SubHeading>

        <Paragraph>
          On July 21, 2022, the ECB announced
          a 50-basis-point increase in its
          key interest rates. The increase
          was larger than the initial step
          indicated following the previous
          meeting.
        </Paragraph>

        <Paragraph>
          The decision represented a significant
          policy transition. Nevertheless,
          the eurozone was also facing elevated
          energy costs, inflation pressures
          and concerns about economic growth.
          These conditions remained relevant
          to the currency outlook.
        </Paragraph>

        <SubHeading>
          June 2024: The Euro Strengthens After an Interest Rate Cut
        </SubHeading>

        <Paragraph>
          On June 6, 2024, the ECB announced
          a 25-basis-point reduction in its
          key policy rates. The decision
          followed a period of restrictive
          monetary conditions and declining
          inflation.
        </Paragraph>

        <Paragraph>
          Although an interest rate reduction
          would conventionally be associated
          with weaker currency returns, the
          euro strengthened during that day's
          trading as investors considered the
          ECB's cautious approach to subsequent
          cuts.
        </Paragraph>

        <June2024CaseStudy />

        <Paragraph>
          The June 2024 episode demonstrates
          how the information contained in
          a policy announcement can be more
          important than the direction of
          the announced rate change itself.
          Investors were not simply evaluating
          a quarter-point reduction; they
          were reassessing the likely pace
          of future easing.
        </Paragraph>

        <Note
          title="Historical Examples Are Not Predictive Rules"
          tone="blue"
        >
          Different inflation conditions,
          investor positions and international
          developments can produce different
          currency reactions to otherwise
          similar interest rate decisions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="ecb-meetings"
        eyebrow="Following Central Bank Announcements"
        title="How to Follow ECB Interest Rate Decisions and Meetings"
      >
        <Paragraph>
          The ECB normally holds monetary
          policy meetings every six weeks.
          Scheduled decisions are monitored
          alongside economic forecasts,
          inflation reports and other
          information influencing market
          expectations.
        </Paragraph>

        <Paragraph>
          A structured approach to following
          policy announcements involves
          understanding expectations before
          the meeting, examining the actual
          announcement and interpreting
          subsequent changes in the expected
          interest rate path.
        </Paragraph>

        <MeetingChecklist />

        <SubHeading>
          ECB Announcements and Forex Market Liquidity
        </SubHeading>

        <Paragraph>
          ECB decisions usually take place
          during active European market hours,
          near or within the period when US
          market participation increases,
          depending on seasonal time differences.
        </Paragraph>

        <Paragraph>
          Our guides to the{" "}
          <ArticleLink href={LINKS.london}>
            London forex trading session
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.newYork}>
            New York forex trading session
          </ArticleLink>{" "}
          explain how trading activity and
          liquidity conditions vary throughout
          the day.
        </Paragraph>

        <Paragraph>
          Important policy releases can produce
          wider bid-ask spreads and rapid
          changes in available liquidity.
          As a result,{" "}
          <ArticleLink href={LINKS.slippage}>
            forex slippage
          </ArticleLink>{" "}
          may become more significant than
          under normal market conditions.
        </Paragraph>

        <Note
          title="Higher Volatility Does Not Mean Easier Execution"
          tone="amber"
        >
          Prices can change rapidly during
          central bank announcements.
          Conventional stop-loss orders do
          not necessarily guarantee execution
          at the requested price, particularly
          during price gaps or temporary
          liquidity disruptions.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Market Analysis and Execution Risks"
        title="Common Mistakes When Analysing ECB Rate Decisions"
      >
        <Panel
          title="Six Common Mistakes During ECB Announcements"
          icon={<AlertTriangle size={22} />}
        >
          <div className="grid gap-3 md:grid-cols-2">
            {[
              {
                title: "Focusing Only on the Rate Change",

                text: "Ignoring market expectations and forward guidance can lead to an incomplete interpretation of euro price movements.",
              },
              {
                title: "Ignoring Federal Reserve Policy",

                text: "EUR/USD is influenced by the relative economic and monetary policy outlook for both currencies.",
              },
              {
                title: "Assuming the Initial Reaction Will Continue",

                text: "The first currency movement may reverse as investors assess the statement and press conference.",
              },
              {
                title: "Overlooking Transaction Costs",

                text: "Spreads and slippage can increase significantly during important economic announcements.",
              },
              {
                title: "Underestimating Leverage Risk",

                text: "Leveraged exposure can amplify losses when exchange rates move rapidly against an open position.",
              },
              {
                title: "Expecting Historical Reactions to Repeat",

                text: "Economic conditions, investor expectations and market positioning differ between policy meetings.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle
                    size={18}
                    className="mt-1 shrink-0 text-amber-600"
                  />

                  <div className="text-sm font-bold leading-7 text-[#102747]">
                    {item.title}
                  </div>
                </div>

                <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          Understanding the differences between{" "}
          <ArticleLink href={LINKS.spreadTypes}>
            fixed and variable spreads
          </ArticleLink>
          ,{" "}
          <ArticleLink href={LINKS.priceGaps}>
            price gaps
          </ArticleLink>{" "}
          and the{" "}
          <ArticleLink href={LINKS.leverage}>
            risks of high leverage
          </ArticleLink>{" "}
          provides a more realistic understanding
          of execution conditions during major
          policy events.
        </Paragraph>

        <Paragraph>
          Economic analysis and{" "}
          <ArticleLink href={LINKS.risk}>
            forex risk and money management
          </ArticleLink>{" "}
          serve different purposes. Correctly
          interpreting an ECB decision does
          not guarantee a profitable trading
          outcome.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Key Takeaways"
        title="Understanding the Relationship Between ECB Policy and the Euro"
      >
        <Paragraph>
          ECB interest rate decisions affect
          the euro through a combination of
          expected policy rates, relative
          asset returns, capital flows and
          broader economic developments.
        </Paragraph>

        <Paragraph>
          The currency market's response is
          often driven by changes in the
          expected monetary policy path rather
          than the announced rate change in
          isolation.
        </Paragraph>

        <Panel
          title="Key Takeaways: ECB Decisions and the Euro"
          icon={<ShieldCheck size={22} />}
        >
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <BulletList
              items={[
                "An ECB interest rate increase does not guarantee euro appreciation.",
                "A rate cut may support the euro if it is less accommodative than markets expected.",
                "Press conferences and forward guidance can significantly influence currency valuations.",
                "Relative ECB and Federal Reserve policy expectations are important drivers of EUR/USD.",
                "Economic growth, inflation, capital flows and financial risk can alter conventional currency responses.",
                "Historical policy reactions are useful educational examples, not guaranteed forecasts.",
              ]}
            />
          </div>
        </Panel>

        <Paragraph>
          For a broader assessment of the
          economic forces that could influence
          the euro in the coming year, explore
          our{" "}
          <ArticleLink href={LINKS.euroForecast}>
            EUR/USD forecast for 2027
          </ArticleLink>
          .
        </Paragraph>

        <RelatedResources />
      </ArticleSection>

      {/* =====================================================
          REFERENCES
      ===================================================== */}

      <SourcesPanel />

      {/* =====================================================
          FAQ SECTION
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About ECB Interest Rate Decisions and the Euro"
      >
        <div className="space-y-3">
          {FAQS.map((item) => (
            <FAQItem
              key={item.question}
              question={item.question}
            >
              {item.answer}
            </FAQItem>
          ))}
        </div>

        <Note
          title="Trading Risk Disclosure"
          tone="amber"
        >
          This article provides general economic
          information for educational purposes
          and does not constitute a recommendation
          to buy or sell any currency or financial
          instrument. Hypothetical examples and
          illustrative charts are not forecasts.
          Forex, CFDs and other leveraged financial
          instruments involve significant risk
          and may result in the loss of part or
          all of the capital invested. In certain
          circumstances, losses may exceed the
          initial deposit, depending on applicable
          account protections and the legal entity
          providing the service.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}