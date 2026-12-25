import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  Calculator,
  Layers3,
  Target,
  Monitor,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Star,
  BookOpen,
  Activity,
  Clock3,
  Scale,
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

const SLUG = "fibonacci-trading-levels";
const CATEGORY = "Trading Education";
const CATEGORY_HREF = "/en/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title:
    "Fibonacci Levels in Trading: A Complete Guide",

  seoTitle:
    "Fibonacci Levels in Trading: How to Use Them",

  shortTitle:
    "Fibonacci Trading Levels",

  description:
    "Learn how Fibonacci levels work in trading, how to draw retracements and extensions, calculate key ratios, and use Fibonacci in forex, gold, stocks and technical analysis.",

  subcategory: CATEGORY,

  articleType: "Technical Analysis Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-25",

  modified: "2026-12-25",

  heroAlt:
    "Fibonacci trading levels on a financial chart showing retracement levels and the golden ratio",

  heroCaption:
    "Fibonacci levels help traders examine potential retracement and extension areas within financial market price movements.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/en/learn-trading",

  fibonacciCalculator:
    "/en/tools/fibonacci-calculator",

  macd:
    "/en/articles/macd-indicator",

  platforms:
    "/en/articles/mt5-vs-ctrader",

  goldSpread:
    "/en/articles/gold-spread-trading-costs",

  slippage:
    "/en/articles/forex-slippage",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  technicalAnalysis:
    "/en/technical-analysis",

  compareAccounts:
    "/en/compare-accounts",

  compareBrokers:
    "/en/compare",

  goldBrokers:
    "/en/best-brokers/gold",

  indicesBrokers:
    "/en/best-brokers/indices",

  calendar:
    "/en/tools/economic-calendar",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "TradingView – Fibonacci Retracement Drawing Tool",

    url:
      "https://www.tradingview.com/support/solutions/43000518158-fibonacci-retracement-drawing-tool/",
  },
  {
    title:
      "TradingView – Trend-Based Fibonacci Extension",

    url:
      "https://www.tradingview.com/support/solutions/43000518137-trend-based-fib-extension-drawing-tool/",
  },
  {
    title:
      "MetaTrader 5 – Fibonacci Tools",

    url:
      "https://www.metatrader5.com/en/terminal/help/objects/fibo",
  },
  {
    title:
      "cTrader – Fibonacci Retracement",

    url:
      "https://help.ctrader.com/knowledge-base/line-studies-tools/fibonacci-retracement/",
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
    "Fibonacci",
    "Fibonacci Trading Levels",
    "Fibonacci Retracement",
    "Fibonacci Extension",
    "Golden Ratio",
    "Technical Analysis",
    "Support and Resistance",
    "Forex Trading",
    "Gold Trading",
    "Trading Education",
    "Price Action",
  ],

  keywords: [
    "Fibonacci levels in trading",
    "Fibonacci retracement explained",
    "how to draw Fibonacci retracement",
    "how to use Fibonacci in trading",
    "Fibonacci extension levels",
    "Fibonacci trading strategy",
    "Fibonacci golden ratio",
    "best Fibonacci retracement levels",
    "Fibonacci levels for gold",
    "Fibonacci retracement forex",
    "Fibonacci calculator",
    "Fibonacci retracement MT5",
    "Fibonacci TradingView",
    "Fibonacci retracement vs extension",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Fibonacci Retracement",
    },
    {
      "@type": "Thing",
      name: "Fibonacci Extension",
    },
    {
      "@type": "Thing",
      name: "Golden Ratio",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Support and Resistance",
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
    id: "what-is-fibonacci",
    label: "What Are Fibonacci Levels?",
  },
  {
    id: "fibonacci-sequence",
    label: "The Fibonacci Sequence and Golden Ratio",
  },
  {
    id: "fibonacci-levels",
    label: "Key Fibonacci Retracement Levels",
  },
  {
    id: "fibonacci-uptrend",
    label: "Drawing Fibonacci in an Uptrend",
  },
  {
    id: "fibonacci-downtrend",
    label: "Drawing Fibonacci in a Downtrend",
  },
  {
    id: "fibonacci-calculation",
    label: "How to Calculate Fibonacci Levels",
  },
  {
    id: "retracement-vs-extension",
    label: "Fibonacci Retracement vs Extension",
  },
  {
    id: "fibonacci-platforms",
    label: "Fibonacci on Trading Platforms",
  },
  {
    id: "fibonacci-strategies",
    label: "Combining Fibonacci with Other Indicators",
  },
  {
    id: "fibonacci-timeframes",
    label: "Best Timeframes for Fibonacci",
  },
  {
    id: "fibonacci-markets",
    label: "Fibonacci in Forex, Gold and Stocks",
  },
  {
    id: "fibonacci-mistakes",
    label: "Common Mistakes and Limitations",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   BROKER DATABASE
========================================================= */

const BROKER_SLUGS = [
  "pepperstone",
  "icmarkets",
  "equiti",
];

type BrokerRow = {
  id: number | string;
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
        "[Fibonacci Trading Levels EN]",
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
      "[Fibonacci Trading Levels EN]",
      error
    );

    return [];
  }
}

function getSafeExternalUrl(
  value: string | null | undefined
): string | null {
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

function getBrokerRating(
  value: string | number | null
): number | null {
  if (
    value === null ||
    String(value).trim() === ""
  ) {
    return null;
  }

  const rating = Number(value);

  return Number.isFinite(rating) &&
    rating > 0 &&
    rating <= 5
    ? rating
    : null;
}

function getLogoScaleClass(
  slug: string
): string {
  const normalized = slug
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  if (normalized === "equiti") {
    return "scale-100";
  }

  if (normalized === "pepperstone") {
    return "scale-110";
  }

  return "scale-110";
}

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
          <span className="flex shrink-0 items-center justify-center text-[#e1b95c]">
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
        <div className="border-t border-slate-200 bg-white/80 px-3.5 py-3 text-[11px] leading-5 text-slate-500 sm:px-5 sm:text-xs sm:leading-6">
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
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="bg-[#eaf0f7]">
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

function NumberValue({
  children,
  gold = false,
}: {
  children: ReactNode;
  gold?: boolean;
}) {
  return (
    <bdi
      className={`font-black tabular-nums ${
        gold
          ? "text-[#98731c]"
          : "text-[#102747]"
      }`}
    >
      {children}
    </bdi>
  );
}

function FormulaBox({
  title,
  formula,
  example,
}: {
  title: string;
  formula: string;
  example?: string;
}) {
  return (
    <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 text-center sm:p-6">
      <div className="text-xs font-bold text-[#176ac8] sm:text-sm">
        {title}
      </div>

      <div
        dir="ltr"
        className="mt-3 break-words text-[13px] font-black leading-7 text-[#102747] sm:text-lg"
      >
        {formula}
      </div>

      {example && (
        <div
          dir="ltr"
          className="mt-3 rounded-lg bg-white px-3 py-3 text-sm font-black tabular-nums text-[#176ac8] sm:text-lg"
        >
          {example}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   ARTICLE OVERVIEW
========================================================= */

function FibonacciOverview() {
  return (
    <Panel
      title="Fibonacci Levels at a Glance"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {[
          {
            label: "Price Pullbacks",
            value: "Retracement",
            icon: TrendingDown,
            color: "text-[#176ac8]",
          },
          {
            label: "Price Projections",
            value: "Extension",
            icon: TrendingUp,
            color: "text-emerald-700",
          },
          {
            label: "Golden Ratio Level",
            value: "61.8%",
            icon: Target,
            color: "text-[#98731c]",
          },
          {
            label: "Main Application",
            value: "Support & Resistance",
            icon: ChartCandlestick,
            color: "text-[#176ac8]",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc]">
                <Icon
                  size={21}
                  className={item.color}
                />
              </div>

              <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-xs">
                {item.label}
              </div>

              <div
                className={`mt-1 break-words text-xs font-black sm:text-sm ${item.color}`}
              >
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
   FIBONACCI SEQUENCE
========================================================= */

function FibonacciSequence() {
  const sequence = [
    0, 1, 1, 2, 3, 5, 8, 13, 21, 34,
  ];

  return (
    <Panel
      title="The Fibonacci Sequence and Golden Ratio"
      icon={<Layers3 size={20} />}
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-6">
        <div
          dir="ltr"
          className="grid grid-cols-5 gap-1.5 sm:grid-cols-10 sm:gap-2"
        >
          {sequence.map((number, index) => (
            <div
              key={index}
              className={`flex h-10 items-center justify-center rounded-lg text-sm font-black tabular-nums sm:h-[52px] sm:text-base ${
                index >= 6
                  ? "bg-[#f5e9ce] text-[#98731c]"
                  : "bg-[#eaf1fa] text-[#102747]"
              }`}
            >
              {number}
            </div>
          ))}
        </div>

        <div className="mt-4 text-center text-xs leading-6 text-slate-600 sm:text-sm">
          Each new number is the sum of the
          previous two numbers.
        </div>

        <div
          dir="ltr"
          className="mt-3 rounded-lg bg-[#f4f7fa] p-3 text-center text-sm font-black text-[#102747] sm:text-lg"
        >
          8 + 13 = 21
          <span className="mx-3 text-slate-300">|</span>
          13 + 21 = 34
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-4">
          <div className="rounded-xl border border-[#ead9ae] bg-[#fcf8ed] p-4 text-center">
            <div className="text-[11px] font-bold text-[#98731c] sm:text-sm">
              Golden Ratio
            </div>

            <div className="mt-2 text-2xl font-black tabular-nums text-[#98731c] sm:text-4xl">
              1.618
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">
            <div className="text-[11px] font-bold text-[#176ac8] sm:text-sm">
              Inverse Golden Ratio
            </div>

            <div className="mt-2 text-2xl font-black tabular-nums text-[#176ac8] sm:text-4xl">
              0.618
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   RETRACEMENT LEVELS
========================================================= */

const FIB_LEVELS = [
  {
    value: 0,
    description: "End of the measured price move",
  },
  {
    value: 23.6,
    description: "Shallow retracement",
  },
  {
    value: 38.2,
    description: "Moderate retracement",
  },
  {
    value: 50,
    description: "Midpoint of the price move",
  },
  {
    value: 61.8,
    description: "Golden ratio retracement",
  },
  {
    value: 78.6,
    description: "Deep retracement",
  },
  {
    value: 100,
    description: "Full retracement of the measured move",
  },
];

function FibonacciLevelsPanel() {
  return (
    <Panel
      title="Key Fibonacci Retracement Ratios"
      icon={<Target size={21} />}
      footnote="These percentages measure the depth of a retracement. They do not represent the probability of a successful trade."
    >
      <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        {FIB_LEVELS.map((level) => {
          const golden = level.value === 61.8;

          return (
            <div
              key={level.value}
              className={`rounded-lg px-3 py-2.5 ${
                golden
                  ? "border border-[#ead9ae] bg-[#fcf8ed]"
                  : "bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 text-[11px] font-bold text-slate-700 sm:text-sm">
                  {level.description}
                </span>

                <span
                  dir="ltr"
                  className={`shrink-0 text-sm font-black tabular-nums sm:text-base ${
                    golden
                      ? "text-[#98731c]"
                      : "text-[#176ac8]"
                  }`}
                >
                  {level.value}%
                </span>
              </div>

              <div
                dir="ltr"
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200"
              >
                <div
                  className={`h-full rounded-full ${
                    golden
                      ? "bg-[#c9a343]"
                      : "bg-[#77a7d8]"
                  }`}
                  style={{
                    width: `${level.value}%`,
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
   RETRACEMENT SVG CHART

   Original illustrative charts.
   No real-time market data.
========================================================= */

function FibonacciChart({
  direction,
  failed = false,
}: {
  direction: "up" | "down";
  failed?: boolean;
}) {
  const isUp = direction === "up";

  const left = 28;
  const right = 294;
  const top = 44;
  const bottom = 202;

  const y = (progress: number): number => {
    return isUp
      ? bottom - progress * (bottom - top)
      : top + progress * (bottom - top);
  };

  const points: [number, number][] = [
    [30, 0],
    [48, 0.22],
    [65, 0.12],
    [84, 0.46],
    [101, 0.34],
    [125, 0.72],
    [142, 0.59],
    [176, 1],
    [195, 0.78],
    [211, 0.86],
    [230, 0.51],
    [248, 0.382],
  ];

  const projected: [number, number][] = failed
    ? [
        [248, 0.382],
        [263, 0.27],
        [279, 0.33],
        [294, -0.12],
      ]
    : [
        [248, 0.382],
        [263, 0.58],
        [278, 0.52],
        [294, 0.82],
      ];

  const toPolyline = (
    values: [number, number][]
  ): string => {
    return values
      .map(([x, progress]) => {
        return `${x},${y(progress)}`;
      })
      .join(" ");
  };

  const zoneA = y(0.5);
  const zoneB = y(0.382);

  const label = failed
    ? "Illustrative Fibonacci retracement failure"
    : isUp
      ? "Fibonacci retracement in an uptrend"
      : "Fibonacci retracement in a downtrend";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
      <div
        dir="ltr"
        className="w-full"
      >
        <svg
          viewBox="0 0 360 244"
          className="block h-auto w-full"
          role="img"
          aria-label={label}
        >
          <rect
            x="0"
            y="0"
            width="360"
            height="244"
            rx="8"
            fill="#ffffff"
          />

          <rect
            x={left}
            y={Math.min(zoneA, zoneB)}
            width={right - left}
            height={Math.abs(zoneB - zoneA)}
            fill="#f4e8c8"
            opacity="0.75"
          />

          {FIB_LEVELS.map((level) => {
            const position = y(
              1 - level.value / 100
            );

            const golden =
              level.value === 61.8;

            return (
              <g key={level.value}>
                <line
                  x1={left}
                  y1={position}
                  x2={right}
                  y2={position}
                  stroke={
                    golden
                      ? "#b58b37"
                      : "#cbd5e1"
                  }
                  strokeWidth={
                    golden ? 1.4 : 0.8
                  }
                  strokeDasharray={
                    golden ? undefined : "4 3"
                  }
                />

                <text
                  x="302"
                  y={position + 3.5}
                  fontSize="10"
                  fontWeight={
                    golden ? "700" : "500"
                  }
                  fill={
                    golden
                      ? "#98731c"
                      : "#64748b"
                  }
                >
                  {level.value}%
                </text>
              </g>
            );
          })}

          <polyline
            points={toPolyline(points)}
            fill="none"
            stroke="#176ac8"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <polyline
            points={toPolyline(projected)}
            fill="none"
            stroke={
              failed
                ? "#dc2626"
                : isUp
                  ? "#059669"
                  : "#dc2626"
            }
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray="5 4"
          />

          <circle
            cx="30"
            cy={y(0)}
            r="4"
            fill="#176ac8"
            stroke="#ffffff"
            strokeWidth="1.4"
          />

          <circle
            cx="176"
            cy={y(1)}
            r="4"
            fill="#176ac8"
            stroke="#ffffff"
            strokeWidth="1.4"
          />

          <circle
            cx="248"
            cy={y(0.382)}
            r="4.5"
            fill="#c9a343"
            stroke="#ffffff"
            strokeWidth="1.5"
          />

          <text
            x="30"
            y={
              isUp
                ? y(0) + 17
                : y(0) - 13
            }
            fontSize="9.5"
            fill="#102747"
          >
            {isUp ? "Swing Low" : "Swing High"}
          </text>

          <text
            x="176"
            y={
              isUp
                ? y(1) - 13
                : y(1) + 17
            }
            textAnchor="middle"
            fontSize="9.5"
            fill="#102747"
          >
            {isUp ? "Swing High" : "Swing Low"}
          </text>

          <text
            x="164"
            y="239"
            textAnchor="middle"
            fontSize="8.5"
            fill="#94a3b8"
          >
            Illustrative price movement
          </text>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-[10px] text-slate-500 sm:text-xs">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-5 bg-[#176ac8]" />
          Price Movement
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-3 rounded-sm bg-[#ead9ae]" />
          50% – 61.8% Zone
        </span>

        <span className="flex items-center gap-1.5">
          <span
            className={`h-0.5 w-5 ${
              failed
                ? "bg-red-500"
                : isUp
                  ? "bg-emerald-500"
                  : "bg-red-500"
            }`}
          />

          Possible Scenario
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   FIBONACCI EXTENSION CHART
========================================================= */

function ExtensionChart() {
  const start = 2600;
  const end = 2800;
  const correction = 2700;

  const movement = end - start;

  const extensionLevels = [
    {
      label: "61.8%",
      price: correction + movement * 0.618,
    },
    {
      label: "100%",
      price: correction + movement,
    },
    {
      label: "127.2%",
      price: correction + movement * 1.272,
    },
    {
      label: "161.8%",
      price: correction + movement * 1.618,
    },
  ];

  const y = (price: number): number => {
    return (
      216 -
      ((price - 2550) / 550) * 192
    );
  };

  return (
    <Panel
      title="Three-Point Fibonacci Extension Example"
      icon={<TrendingUp size={21} />}
      footnote="This hypothetical calculation starts from point C and does not represent a gold price forecast."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
        <svg
          viewBox="0 0 380 246"
          className="block h-auto w-full"
          role="img"
          aria-label="Fibonacci extension chart showing points A, B and C"
          direction="ltr"
        >
          {extensionLevels.map((level) => {
            const position = y(level.price);

            return (
              <g key={level.label}>
                <line
                  x1="175"
                  y1={position}
                  x2="294"
                  y2={position}
                  stroke={
                    level.label === "161.8%"
                      ? "#c9a343"
                      : "#94a3b8"
                  }
                  strokeDasharray="4 3"
                  strokeWidth="1"
                />

                <text
                  x="301"
                  y={position - 1}
                  fontSize="9.5"
                  fill="#102747"
                  fontWeight="700"
                >
                  {level.label}
                </text>

                <text
                  x="301"
                  y={position + 10}
                  fontSize="8.5"
                  fill="#64748b"
                >
                  ${level.price.toFixed(2)}
                </text>
              </g>
            );
          })}

          <polyline
            points={`30,${y(start)} 75,${y(
              2700
            )} 93,${y(2665)} 130,${y(
              end
            )} 155,${y(2750)} 175,${y(
              correction
            )}`}
            stroke="#176ac8"
            strokeWidth="2.5"
            strokeLinejoin="round"
            fill="none"
          />

          <polyline
            points={`175,${y(
              correction
            )} 213,${y(
              2840
            )} 229,${y(
              2800
            )} 261,${y(
              2930
            )} 277,${y(
              2880
            )} 294,${y(3030)}`}
            fill="none"
            stroke="#059669"
            strokeWidth="2.4"
            strokeDasharray="5 4"
            strokeLinejoin="round"
          />

          {[
            {
              x: 30,
              price: start,
              label: "A",
            },
            {
              x: 130,
              price: end,
              label: "B",
            },
            {
              x: 175,
              price: correction,
              label: "C",
            },
          ].map((point) => (
            <g key={point.label}>
              <circle
                cx={point.x}
                cy={y(point.price)}
                r="4.5"
                fill="#176ac8"
                stroke="#ffffff"
                strokeWidth="1.4"
              />

              <text
                x={point.x}
                y={
                  y(point.price) +
                  (point.label === "B" ? -12 : 16)
                }
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#102747"
              >
                {point.label}
              </text>
            </g>
          ))}

          <line
            x1="20"
            y1="226"
            x2="360"
            y2="226"
            stroke="#e2e8f0"
          />

          <text
            x="190"
            y="240"
            textAnchor="middle"
            fontSize="8.5"
            fill="#94a3b8"
          >
            Three-point Fibonacci extension
          </text>
        </svg>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            {
              label: "Move Start A",
              price: "$2,600",
            },
            {
              label: "Move End B",
              price: "$2,800",
            },
            {
              label: "Pullback End C",
              price: "$2,700",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg bg-[#edf4fc] px-1 py-3 text-center"
            >
              <div className="text-[9px] leading-5 text-slate-600 sm:text-xs">
                {item.label}
              </div>

              <div
                dir="ltr"
                className="mt-1 text-xs font-black text-[#176ac8] sm:text-base"
              >
                {item.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   CALCULATOR CTA
========================================================= */

function FibonacciCalculatorCard() {
  return (
    <div className="my-6 rounded-xl border border-[#d5e4f3] bg-[#edf4fc] p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8] sm:h-14 sm:w-14">
            <Calculator size={27} />
          </span>

          <div className="min-w-0">
            <div className="text-sm font-black text-[#102747] sm:text-lg">
              Fibonacci Calculator
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
              Calculate Fibonacci retracement and
              extension levels for any price movement
              using the Broker Alarab calculator.
            </div>
          </div>
        </div>

        <Link
          href={LINKS.fibonacciCalculator}
          className="flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-xs font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:px-6 sm:text-sm"
        >
          Fibonacci Calculator

          <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   BROKER CARDS

   Approved mobile layout.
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
    <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-8 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3 sm:px-6 sm:py-4">
        <ShieldCheck
          size={22}
          className="shrink-0 text-[#e1b95c]"
        />

        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-base lg:text-[17px]">
          Brokers Offering Technical Analysis Tools
        </h3>
      </div>

      <div className="space-y-2 p-2 sm:space-y-3 sm:p-4">
        {brokers.map((broker) => {
          const rating = getBrokerRating(
            broker.rating
          );

          const accountUrl = getSafeExternalUrl(
            broker.real_account_url
          );

          return (
            <div
              key={broker.id}
              className="grid min-w-0 grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-center gap-x-3 gap-y-1 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:grid-cols-[110px_minmax(0,1fr)_auto] sm:gap-x-4 sm:gap-y-3 sm:p-4 lg:grid-cols-[120px_minmax(0,1fr)_auto_245px] lg:gap-x-5"
            >
              {/* BROKER LOGO */}

              <Link
                href={`/en/brokers/${broker.slug}`}
                className="col-start-1 row-start-1 flex h-[62px] min-w-0 items-center justify-center overflow-hidden !no-underline sm:col-start-auto sm:row-start-auto sm:h-[60px] lg:h-[64px]"
              >
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`${broker.displayName} logo`}
                    loading="lazy"
                    className={`!m-0 !block !h-[62px] !w-[130px] !max-w-full !rounded-none object-contain sm:!h-[52px] sm:!w-[100px] lg:!h-[58px] lg:!w-[112px] ${getLogoScaleClass(
                      broker.slug
                    )}`}
                  />
                ) : (
                  <span className="break-words text-center text-xs font-black text-[#102747]">
                    {broker.displayName}
                  </span>
                )}
              </Link>

              {/* BROKER INFORMATION */}

              <div className="hidden min-w-0 sm:block">
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="block break-words text-xs font-black leading-5 !text-[#102747] !no-underline hover:!text-[#176ac8] sm:text-sm lg:text-base"
                >
                  {broker.displayName}
                </Link>

                <div className="mt-1 flex items-center gap-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
                  <ChartCandlestick
                    size={14}
                    className="hidden shrink-0 text-[#98731c] sm:block"
                  />

                  Trading Platforms & Analysis
                </div>

                <div className="mt-1 hidden text-[11px] leading-5 text-slate-500 xl:block">
                  Charting tools, technical indicators and trading accounts
                </div>
              </div>

              {/* BROKER RATING */}

              <div className="col-start-1 row-start-2 flex shrink-0 justify-center sm:col-start-auto sm:row-start-auto">
                {rating !== null ? (
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 rounded-md border border-emerald-100 bg-emerald-50 px-2.5 py-1 sm:gap-1.5 sm:rounded-lg sm:px-3 sm:py-3"
                  >
                    <Star
                      size={13}
                      className="shrink-0 fill-amber-400 text-amber-400 sm:h-4 sm:w-4"
                    />

                    <span className="text-[12px] font-black tabular-nums text-emerald-700 sm:text-base">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-slate-500 sm:text-[10px]">
                      / 5
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-400">
                    —
                  </span>
                )}
              </div>

              {/* ACTION BUTTONS */}

              <div
                className={`col-start-2 row-span-2 row-start-1 grid grid-cols-1 gap-2 self-center border-s border-slate-100 ps-3 sm:col-span-3 sm:col-start-auto sm:row-span-1 sm:row-start-auto sm:border-s-0 sm:border-t sm:ps-0 sm:pt-3 lg:col-span-1 lg:border-t-0 lg:pt-0 ${
                  accountUrl
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-1"
                }`}
              >
                <Link
                  href={`/en/brokers/${broker.slug}`}
                  className="flex min-h-[37px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8]/30 bg-[#edf4fc] px-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[43px] sm:text-xs"
                >
                  Broker Review

                  <ArrowRight
                    size={14}
                    className="shrink-0"
                  />
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[37px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black leading-5 !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:text-xs"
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

      <div className="border-t border-slate-200 bg-white/80 px-3 py-3 text-[10px] leading-5 text-slate-500 sm:px-5 sm:text-xs sm:leading-6">
        Broker logos, ratings and account links are
        retrieved dynamically from the Broker Alarab
        database. Brokers are not ranked according to
        the quality of their Fibonacci tools. Platform
        availability, accounts and services may vary
        depending on the legal entity and country of
        residence. Broker Alarab may earn a commission
        from referral links.
      </div>
    </div>
  );
}

/* =========================================================
   PLATFORM GUIDE
========================================================= */

function PlatformsGuide() {
  const platforms = [
    {
      name: "MetaTrader 4 / 5",

      path: "Insert → Fibonacci / Objects",

      description:
        "Select the retracement tool, identify the start and end of the price movement, and configure the displayed levels through the object properties.",
    },
    {
      name: "TradingView",

      path: "Drawing Tools → Fib Retracement",

      description:
        "Select Fibonacci from the drawing toolbar and choose the two anchor points. Customize the displayed ratios and price labels through the tool settings.",
    },
    {
      name: "cTrader",

      path: "Drawing Tools → Fibonacci",

      description:
        "Use the available technical drawing tools to place Fibonacci retracement levels on the chart and configure the displayed ratios.",
    },
  ];

  return (
    <Panel
      title="How to Add Fibonacci to Trading Platforms"
      icon={<Monitor size={21} />}
      footnote="Menu locations and drawing options may differ depending on the platform version and device."
    >
      <div className="space-y-2 sm:space-y-3">
        {platforms.map((platform) => (
          <div
            key={platform.name}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                <Monitor size={20} />
              </div>

              <strong
                dir="ltr"
                className="text-xs font-black text-[#102747] sm:text-sm"
              >
                {platform.name}
              </strong>
            </div>

            <div
              dir="ltr"
              className="mt-3 rounded-lg bg-slate-50 px-2 py-2.5 text-left text-[10px] font-bold leading-5 text-[#176ac8] sm:text-xs"
            >
              {platform.path}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-sm">
              {platform.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CONFLUENCE CARDS
========================================================= */

function ConfluenceCards() {
  const items = [
    {
      title: "Fibonacci and Support & Resistance",

      description:
        "Examine whether retracement levels overlap with previously established support or resistance zones.",

      icon: Layers3,
    },
    {
      title: "Fibonacci and MACD",

      description:
        "Examine momentum changes as price approaches a Fibonacci retracement level.",

      icon: Activity,
    },
    {
      title: "Fibonacci and Candlesticks",

      description:
        "Observe candlestick formations and price reactions around retracement areas.",

      icon: ChartCandlestick,
    },
    {
      title: "Fibonacci and Moving Averages",

      description:
        "Compare retracement zones with the broader price trend and moving averages.",

      icon: TrendingUp,
    },
  ];

  return (
    <Panel
      title="Combining Fibonacci with Technical Analysis Tools"
      icon={<Activity size={21} />}
    >
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <div className="min-w-0 text-xs font-black leading-6 text-[#102747] sm:text-sm">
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
   RELATED LINKS
========================================================= */

function RelatedLinks() {
  const items = [
    {
      title: "Fibonacci Calculator",
      href: LINKS.fibonacciCalculator,
      icon: Calculator,
    },
    {
      title: "MACD Indicator Explained",
      href: LINKS.macd,
      icon: Activity,
    },
    {
      title: "MT5 vs cTrader",
      href: LINKS.platforms,
      icon: Monitor,
    },
    {
      title: "Financial Market Technical Analysis",
      href: LINKS.technicalAnalysis,
      icon: ChartCandlestick,
    },
    {
      title: "Compare Trading Accounts",
      href: LINKS.compareAccounts,
      icon: Scale,
    },
    {
      title: "Trading Education",
      href: LINKS.learnTrading,
      icon: BookOpen,
    },
  ];

  return (
    <Panel
      title="Related Trading Tools and Educational Guides"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50/50 sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={19} />
              </span>

              <span className="min-w-0 flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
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
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={18} />
            </span>

            <span className="min-w-0 flex-1 text-[11px] font-black leading-6 text-[#102747] sm:text-sm">
              {source.title}
            </span>

            <ExternalLink
              size={15}
              className="shrink-0 text-[#176ac8]"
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

export default async function FibonacciEnglishPage() {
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
            <Strong>Fibonacci levels</Strong>{" "}
            are among the most widely recognized
            technical analysis tools used in financial
            markets. They help traders examine potential
            price retracements, support and resistance
            areas, and possible price extensions.
          </Paragraph>

          <Paragraph>
            Fibonacci tools apply mathematical ratios
            such as 38.2%, 50%, 61.8% and 78.6%
            to a measured price movement. These ratios
            provide a framework for understanding how
            much of a previous market move has been
            retraced.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide explains how
            Fibonacci retracement and extension tools
            work, how to draw them in uptrends and
            downtrends, and how they can be combined
            with other technical analysis techniques
            across forex, gold, stocks and indices.
          </Paragraph>

          <FibonacciOverview />
        </>
      }
    >

      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-fibonacci"
        eyebrow="Technical Analysis Fundamentals"
        title="What Are Fibonacci Levels in Trading?"
      >
        <Paragraph>
          Fibonacci levels are horizontal lines plotted
          on a financial chart using percentages of a
          previous price movement. Traders use them to
          examine potential areas where a price
          retracement may slow, reverse or develop
          into a larger market move.
        </Paragraph>

        <Paragraph>
          Financial markets rarely move continuously
          in a single direction. After a significant
          upward or downward movement, prices may
          retrace part of that movement before
          continuing in the original direction or
          developing a new trend.
        </Paragraph>

        <SubHeading>
          Why Do Traders Use Fibonacci Levels?
        </SubHeading>

        <Paragraph>
          Fibonacci provides a structured method for
          measuring price pullbacks rather than
          describing a correction simply as shallow
          or deep. It also allows traders to compare
          the size of a retracement with historical
          price zones.
        </Paragraph>

        <div className="my-4 space-y-2">
          {[
            "Measure the depth of a price retracement.",
            "Identify potential support and resistance zones.",
            "Examine trend continuation and weakening.",
            "Calculate hypothetical price extension levels.",
            "Combine price structure with technical indicators.",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3"
            >
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <span className="text-xs leading-6 text-slate-700 sm:text-sm">
                {item}
              </span>
            </div>
          ))}
        </div>

        <SubHeading>
          Is Fibonacci a Technical Indicator or a Drawing Tool?
        </SubHeading>

        <Paragraph>
          Unlike indicators such as MACD and RSI,
          which use a series of historical prices
          in their calculations, Fibonacci retracement
          depends on price points selected by the
          trader. Two traders may therefore obtain
          different Fibonacci levels on the same
          chart if they select different swing highs
          and swing lows.
        </Paragraph>

        <Note
          title="Important to Understand"
          tone="blue"
        >
          Fibonacci levels are not automatic buy
          or sell signals. They identify potential
          areas of interest that prices may respect,
          temporarily cross or move through entirely.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="fibonacci-sequence"
        eyebrow="Mathematical Foundations"
        title="The Fibonacci Sequence and the Golden Ratio"
      >
        <Paragraph>
          Fibonacci levels are associated with a
          mathematical sequence popularized in Europe
          by Leonardo Fibonacci. In this sequence,
          every number after the initial two is
          calculated by adding the two preceding
          numbers.
        </Paragraph>

        <FibonacciSequence />

        <Paragraph>
          As the sequence progresses, the ratio between
          a number and the previous number approaches
          approximately 1.618. Dividing a number by
          the following number produces a ratio
          approaching 0.618.
        </Paragraph>

        <SubHeading>
          Where Do Fibonacci Trading Ratios Come From?
        </SubHeading>

        <Panel
          title="Mathematical Relationships Between Fibonacci Ratios"
          icon={<Calculator size={20} />}
        >
          <DataTable
            headers={[
              "Ratio",
              "Approximate Mathematical Relationship",
            ]}
            rows={[
              [
                <NumberValue>61.8%</NumberValue>,
                "Inverse of the golden ratio",
              ],
              [
                <NumberValue>38.2%</NumberValue>,
                "Square of 0.618",
              ],
              [
                <NumberValue>23.6%</NumberValue>,
                "Cube of 0.618",
              ],
              [
                <NumberValue>78.6%</NumberValue>,
                "Square root of 0.618",
              ],
              [
                <NumberValue gold>
                  161.8%
                </NumberValue>,
                "The golden ratio",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Traders apply these mathematical relationships
          to the distance between two prices. However,
          the existence of mathematical relationships
          within the sequence does not establish that
          financial markets must behave according to
          those ratios.
        </Paragraph>

        <Paragraph>
          The 50% retracement level is also commonly
          included in Fibonacci drawing tools, although
          it is not directly derived from the Fibonacci
          sequence. It simply represents the midpoint
          of the measured price range.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="fibonacci-levels"
        eyebrow="Retracement Levels"
        title="Key Fibonacci Retracement Levels and Their Meaning"
      >
        <Paragraph>
          The Fibonacci retracement tool divides
          the distance between two selected price
          points into percentage-based levels. Each
          percentage represents how much of the
          measured movement has been retraced.
        </Paragraph>

        <FibonacciLevelsPanel />

        <SubHeading>
          The 23.6% Fibonacci Level
        </SubHeading>

        <Paragraph>
          The 23.6% level represents a relatively
          shallow pullback. It may appear during
          periods of strong market momentum when
          prices retrace only a small proportion
          of the preceding move. A shallow pullback
          alone, however, does not establish that
          a trend will continue.
        </Paragraph>

        <SubHeading>
          The 38.2% Fibonacci Level
        </SubHeading>

        <Paragraph>
          The 38.2% level represents a moderate
          retracement and is frequently monitored
          during established trends. Its relevance
          may also be examined alongside other
          technical features on the chart.
        </Paragraph>

        <SubHeading>
          The 50% Retracement Level
        </SubHeading>

        <Paragraph>
          When a price reaches the 50% retracement
          level, it has recovered half of the
          measured price movement. The midpoint
          provides a straightforward reference for
          comparing the extent of different
          market pullbacks.
        </Paragraph>

        <SubHeading>
          The 61.8% Fibonacci Level
        </SubHeading>

        <Paragraph>
          Associated with the inverse golden ratio,
          the 61.8% retracement is one of the most
          recognized Fibonacci levels. Traders may
          examine this area alongside historical
          support, resistance and other technical
          information.
        </Paragraph>

        <SubHeading>
          The 78.6% Fibonacci Level
        </SubHeading>

        <Paragraph>
          A 78.6% retracement indicates that most
          of the preceding price movement has been
          recovered. Such a deep retracement may
          reflect substantial weakening of the
          original trend or the development of a
          broader reversal.
        </Paragraph>

        <Note
          title="Is 61.8% the Strongest Fibonacci Level?"
          tone="amber"
        >
          No Fibonacci level is consistently the
          strongest across all financial instruments
          and market conditions. Price reactions
          depend on trend structure, volatility,
          liquidity and the selected anchor points.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="fibonacci-uptrend"
        eyebrow="Practical Chart Analysis"
        title="How to Draw Fibonacci Retracement in an Uptrend"
      >
        <Paragraph>
          In an uptrend, a Fibonacci retracement
          is drawn between the swing low where the
          measured upward movement began and the
          swing high where that movement ended.
          The resulting levels measure subsequent
          downward retracements from the high.
        </Paragraph>

        <Panel
          title="Drawing Fibonacci from Swing Low to Swing High"
          icon={<TrendingUp size={21} />}
          footnote="The dashed line represents one hypothetical continuation scenario, not a prediction of future prices."
        >
          <FibonacciChart direction="up" />
        </Panel>

        <SubHeading>
          Steps for Drawing Fibonacci in an Uptrend
        </SubHeading>

        <div className="my-4 space-y-2">
          {[
            "Identify a clear upward price movement.",
            "Locate the swing low at the beginning of the move.",
            "Locate the swing high at the end of the move.",
            "Draw the Fibonacci tool from the swing low to the swing high.",
            "Examine the retracement levels within the broader market structure.",
          ].map((item, index) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-sm font-black text-[#176ac8]">
                {index + 1}
              </span>

              <span className="text-xs leading-6 text-slate-700 sm:text-sm">
                {item}
              </span>
            </div>
          ))}
        </div>

        <Paragraph>
          If prices decline towards a Fibonacci
          retracement level within an uptrend, the
          area may represent potential support.
          However, if the price moves below the
          starting point of the measured upward
          movement, the assumption that the decline
          is merely a retracement of that particular
          move no longer holds.
        </Paragraph>

        <Paragraph>
          Selecting a minor swing low instead of
          the main swing low can produce substantially
          different levels. Defining the specific
          price movement being measured is therefore
          essential to interpreting the drawing.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="fibonacci-downtrend"
        eyebrow="Practical Chart Analysis"
        title="How to Draw Fibonacci Retracement in a Downtrend"
      >
        <Paragraph>
          In a downtrend, the Fibonacci retracement
          tool is applied in the opposite direction.
          The trader selects the swing high where
          the downward movement started and the
          swing low where the measured decline ended.
        </Paragraph>

        <Panel
          title="Drawing Fibonacci from Swing High to Swing Low"
          icon={<TrendingDown size={21} />}
          footnote="Upward retracement levels may represent potential resistance within a broader downward movement."
        >
          <FibonacciChart direction="down" />
        </Panel>

        <Paragraph>
          When prices rise after a significant decline,
          Fibonacci retracement levels provide a
          framework for examining areas where the
          upward correction may encounter resistance.
        </Paragraph>

        <Paragraph>
          If prices recover beyond the swing high
          from which the measured decline began,
          the previous move has been fully retraced.
          The original trend structure must then be
          reassessed.
        </Paragraph>

        <Panel
          title="Fibonacci Drawing: Uptrend vs Downtrend"
          icon={<Scale size={20} />}
        >
          <DataTable
            headers={[
              "Feature",
              "Uptrend",
              "Downtrend",
            ]}
            rows={[
              [
                "Starting Point",
                "Swing Low",
                "Swing High",
              ],
              [
                "Ending Point",
                "Swing High",
                "Swing Low",
              ],
              [
                "Retracement Direction",
                "Downward",
                "Upward",
              ],
              [
                "Potential Levels",
                "Support",
                "Resistance",
              ],
            ]}
          />
        </Panel>

        <Note
          title="Different Platform Settings"
          tone="blue"
        >
          The position of the 0% and 100% labels
          may differ depending on the platform
          settings and whether the reverse option
          is enabled. The relevant measurement is
          the amount retraced from the end of the
          selected price movement.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="fibonacci-calculation"
        eyebrow="Practical Calculations"
        title="How to Calculate Fibonacci Levels: A Gold Trading Example"
      >
        <Paragraph>
          Although modern trading platforms calculate
          Fibonacci levels automatically, understanding
          the underlying formulas helps traders
          interpret the price values displayed on
          charts and distinguish between calculations
          for upward and downward movements.
        </Paragraph>

        <SubHeading>
          Fibonacci Retracement Formula for an Uptrend
        </SubHeading>

        <FormulaBox
          title="Uptrend Retracement Formula"
          formula="Level = High − (High − Low) × Ratio"
          example="2800 − (200 × 0.618) = 2676.40"
        />

        <SubHeading>
          Fibonacci Retracement Formula for a Downtrend
        </SubHeading>

        <FormulaBox
          title="Downtrend Retracement Formula"
          formula="Level = Low + (High − Low) × Ratio"
          example="2600 + (200 × 0.618) = 2723.60"
        />

        <SubHeading>
          A Hypothetical Gold Trading Example
        </SubHeading>

        <Paragraph>
          Suppose the price of gold, represented by
          XAUUSD, increases from $2,600 to $2,800
          per troy ounce. The total price movement
          is $200. Fibonacci retracement levels can
          then be calculated by subtracting the
          relevant proportion of that movement
          from the swing high.
        </Paragraph>

        <Panel
          title="Gold Fibonacci Retracement Levels"
          icon={<Calculator size={21} />}
          footnote="These hypothetical gold prices are used for educational calculations and do not represent current market prices."
        >
          <div className="mb-3 grid grid-cols-3 gap-2">
            {[
              {
                label: "Swing Low",
                price: "$2,600",
              },
              {
                label: "Swing High",
                price: "$2,800",
              },
              {
                label: "Price Range",
                price: "$200",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-200 bg-white p-3 text-center"
              >
                <div className="text-[10px] text-slate-500 sm:text-xs">
                  {item.label}
                </div>

                <div
                  dir="ltr"
                  className="mt-2 text-sm font-black text-[#102747] sm:text-lg"
                >
                  {item.price}
                </div>
              </div>
            ))}
          </div>

          <DataTable
            headers={[
              "Retracement",
              "Price Decline",
              "Gold Price",
            ]}
            rows={FIB_LEVELS.map((level) => {
              const retracement =
                200 * (level.value / 100);

              const price =
                2800 - retracement;

              return [
                <NumberValue
                  gold={level.value === 61.8}
                >
                  {level.value}%
                </NumberValue>,

                <bdi>
                  ${retracement.toFixed(2)}
                </bdi>,

                <NumberValue
                  gold={level.value === 61.8}
                >
                  $
                  {price.toLocaleString(
                    "en-US",
                    {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }
                  )}
                </NumberValue>,
              ];
            })}
          />
        </Panel>

        <Paragraph>
          In this example, the 61.8% retracement
          represents a decline of $123.60 from
          the $2,800 swing high. The resulting
          hypothetical gold price is $2,676.40.
        </Paragraph>

        <Paragraph>
          The retracement percentage measures the
          proportion of the previous price movement
          that has been reversed. It does not
          represent the percentage loss of a
          trading account or the probability
          of a successful trade.
        </Paragraph>

        <FibonacciCalculatorCard />
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="retracement-vs-extension"
        eyebrow="Retracements and Extensions"
        title="Fibonacci Retracement vs Fibonacci Extension"
      >
        <Paragraph>
          Fibonacci retracement and Fibonacci
          extension tools serve different purposes
          in technical analysis. Although both
          apply related mathematical ratios, their
          calculation methods and interpretation
          depend on the type of movement being
          measured.
        </Paragraph>

        <Panel
          title="Fibonacci Retracement and Extension Compared"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Feature",
              "Retracement",
              "Extension",
            ]}
            rows={[
              [
                "Purpose",
                "Measure pullbacks",
                "Project possible price movements",
              ],
              [
                "Anchor Points",
                "Two points",
                "Three points for trend-based extensions",
              ],
              [
                "Common Levels",
                "38.2%, 50%, 61.8%",
                "100%, 127.2%, 161.8%",
              ],
              [
                "Main Application",
                "Retracement zones",
                "Potential price objectives",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          What Are Fibonacci Extensions?
        </SubHeading>

        <Paragraph>
          Fibonacci extensions are price levels
          used to estimate possible movements
          beyond a completed retracement. They
          apply Fibonacci ratios to the length
          of a previous price movement.
        </Paragraph>

        <Paragraph>
          A trend-based Fibonacci extension uses
          three anchor points: point A at the
          beginning of the move, point B at its
          end, and point C at the end of the
          subsequent correction. The extension
          is then projected from point C using
          the length of the original move.
        </Paragraph>

        <ExtensionChart />

        <FormulaBox
          title="Three-Point Upward Fibonacci Extension"
          formula="Extension = C + (B − A) × Ratio"
          example="2700 + (200 × 1.618) = 3023.60"
        />

        <Paragraph>
          In this hypothetical example, gold rises
          from $2,600 to $2,800 before retracing
          to $2,700. The 161.8% extension is
          calculated by adding $323.60 to the
          end of the retracement at point C.
          This produces a projected level of
          $3,023.60.
        </Paragraph>

        <SubHeading>
          Why Can Fibonacci Extension Results Differ?
        </SubHeading>

        <Paragraph>
          Some drawing tools and calculators use
          two anchor points to calculate external
          Fibonacci levels beyond the original
          price range. Trend-based extensions,
          in contrast, use three points and
          project the measured movement from the
          end of a correction.
        </Paragraph>

        <Paragraph>
          Applying the same percentage to these
          different calculation methods can produce
          different price levels. The distinction
          is important when comparing results from
          different trading platforms and online
          calculators.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="fibonacci-platforms"
        eyebrow="Trading Platforms"
        title="How to Use Fibonacci on MT4, MT5 and TradingView"
      >
        <Paragraph>
          Fibonacci retracement and extension tools
          are available on many popular trading
          platforms. They can generally be accessed
          through the chart drawing tools without
          requiring traders to calculate individual
          price levels manually.
        </Paragraph>

        <PlatformsGuide />

        <SubHeading>
          How to Customize Fibonacci Settings
        </SubHeading>

        <Paragraph>
          Trading platforms typically allow users
          to customize the displayed Fibonacci
          ratios, line colors, labels and other
          visual settings. Some also display
          the corresponding price next to each
          percentage level.
        </Paragraph>

        <Paragraph>
          When examining several timeframes, clearly
          identifying the price movement associated
          with each drawing helps prevent different
          sets of retracement levels from making
          the chart unnecessarily difficult to read.
        </Paragraph>

        <Paragraph>
          For a broader comparison of trading and
          charting features, read our guide to{" "}
          <InternalLink href={LINKS.platforms}>
            MT5 vs cTrader
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Brokers Offering Technical Analysis Platforms
        </SubHeading>

        <Paragraph>
          Several forex and CFD brokers provide
          access to trading platforms that include
          Fibonacci drawing tools. Available platforms
          and account options may differ depending
          on the relevant broker entity and the
          trader&apos;s country of residence.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <Paragraph>
          Platform selection is only one consideration
          when evaluating a broker. Regulatory
          oversight, trading costs, execution
          conditions, account specifications and
          withdrawal arrangements also deserve
          consideration.
        </Paragraph>

        <Paragraph>
          Individual account features and costs
          can be explored through the Broker Alarab{" "}
          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison section
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="fibonacci-strategies"
        eyebrow="Technical Analysis Techniques"
        title="Combining Fibonacci Levels with Other Technical Indicators"
      >
        <Paragraph>
          Fibonacci retracement levels provide
          information about the position of a
          price within a measured market movement.
          However, they do not directly measure
          trading volume, price momentum or the
          strength of underlying market participation.
        </Paragraph>

        <Paragraph>
          Some technical analysts use the concept
          of confluence, which describes the presence
          of multiple technical factors within a
          similar price area. This can provide
          additional context, although it does not
          establish a guaranteed trading outcome.
        </Paragraph>

        <ConfluenceCards />

        <SubHeading>
          Fibonacci and Support and Resistance
        </SubHeading>

        <Paragraph>
          When a 50% or 61.8% Fibonacci retracement
          overlaps with a historical support or
          resistance area, the shared zone may
          receive greater attention during technical
          analysis.
        </Paragraph>

        <Paragraph>
          However, historical price reactions do
          not guarantee that the same area will be
          respected in the future. Price may break
          through a zone regardless of how many
          technical tools identify it.
        </Paragraph>

        <SubHeading>
          Fibonacci and the MACD Indicator
        </SubHeading>

        <Paragraph>
          Fibonacci levels describe the position
          of the price relative to a previous
          movement, while MACD examines changes
          in trend and momentum through the
          relationship between moving averages.
        </Paragraph>

        <Paragraph>
          Comparing price behavior near retracement
          levels with MACD movements may help explain
          whether momentum is changing. Neither
          tool independently confirms that a price
          reversal or trend continuation will occur.
        </Paragraph>

        <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 sm:p-5">
          <Link
            href={LINKS.macd}
            className="flex items-center gap-3 !no-underline"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">
              <Activity size={24} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-xs font-black leading-6 text-[#102747] sm:text-sm">
                MACD Indicator: How It Works and How to Use It
              </span>

              <span className="mt-1 block text-[10px] leading-5 text-slate-600 sm:text-xs">
                Explore MACD crossovers, momentum,
                histogram analysis and divergence.
              </span>
            </span>

            <ArrowRight
              size={19}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        </div>

        <SubHeading>
          Fibonacci and Candlestick Patterns
        </SubHeading>

        <Paragraph>
          Candlestick analysis examines price behavior
          within individual trading periods, including
          opening and closing prices, candle bodies
          and shadows.
        </Paragraph>

        <Paragraph>
          Observing how candles form near Fibonacci
          retracement levels may provide additional
          information about market reactions. However,
          candlestick formations cannot independently
          confirm the direction of the next price
          movement.
        </Paragraph>

        <SubHeading>
          What Is the Fibonacci Golden Zone?
        </SubHeading>

        <Paragraph>
          The term Golden Zone is frequently used
          to describe the area between the 50%
          and 61.8% retracement levels, although
          definitions can vary between trading
          methodologies.
        </Paragraph>

        <Paragraph>
          It is a potential area of interest during
          technical analysis rather than a
          universally defined entry zone or a
          guaranteed reversal area.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="fibonacci-timeframes"
        eyebrow="Trading Timeframes"
        title="What Is the Best Timeframe for Fibonacci Trading?"
      >
        <Paragraph>
          Fibonacci levels can be applied across
          most chart timeframes, from short-term
          intraday charts to daily and weekly
          charts. The measured price movement,
          however, changes according to the
          selected timeframe and anchor points.
        </Paragraph>

        <Panel
          title="Common Fibonacci Timeframes by Trading Style"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={[
              "Trading Style",
              "Common Timeframes",
              "Price Movements",
            ]}
            rows={[
              [
                "Scalping",
                <NumberValue>M1 – M5</NumberValue>,
                "Short-term swings",
              ],
              [
                "Day Trading",
                <NumberValue>M15 – H1</NumberValue>,
                "Intraday movements",
              ],
              [
                "Swing Trading",
                <NumberValue>H4 – D1</NumberValue>,
                "Medium-term trends",
              ],
              [
                "Position Trading",
                <NumberValue>D1 – W1</NumberValue>,
                "Broader market trends",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          On lower timeframes, swing highs and
          swing lows may change rapidly. Short
          price movements can also be more sensitive
          to spreads, temporary volatility and
          execution conditions.
        </Paragraph>

        <Paragraph>
          Higher timeframes may display broader
          market movements and retracements that
          develop over considerably longer periods.
          They are not automatically more reliable,
          and the suitability of a timeframe
          depends on the specific movement under
          analysis.
        </Paragraph>

        <SubHeading>
          Multiple-Timeframe Fibonacci Analysis
        </SubHeading>

        <Paragraph>
          Fibonacci levels drawn on a daily chart
          can differ substantially from levels
          drawn on an hourly chart because the
          selected price ranges are different.
          Some levels may overlap, while others
          may remain widely separated.
        </Paragraph>

        <Paragraph>
          Overlapping levels can be examined within
          the overall market structure, but they
          do not provide independent guarantees
          that prices will reverse or continue
          from those areas.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="fibonacci-markets"
        eyebrow="Financial Markets"
        title="Using Fibonacci in Forex, Gold, Stocks and Indices"
      >
        <Paragraph>
          Fibonacci analysis is not limited to
          foreign exchange markets. It can be
          applied to a wide range of financial
          instruments with measurable price
          movements, including precious metals,
          stocks and equity indices.
        </Paragraph>

        <Panel
          title="Fibonacci Examples Across Different Markets"
          icon={<ChartCandlestick size={21} />}
          footnote="All prices are hypothetical. Calculations represent a 61.8% retracement of an upward price movement."
        >
          <DataTable
            headers={[
              "Instrument",
              "Price Movement",
              "61.8% Level",
            ]}
            rows={[
              [
                <NumberValue>XAUUSD</NumberValue>,
                <bdi>2600 → 2800</bdi>,
                <NumberValue>2676.40</NumberValue>,
              ],
              [
                <NumberValue>EURUSD</NumberValue>,
                <bdi>1.0800 → 1.1000</bdi>,
                <NumberValue>1.08764</NumberValue>,
              ],
              [
                <NumberValue>US30</NumberValue>,
                <bdi>42000 → 44000</bdi>,
                <NumberValue>42764</NumberValue>,
              ],
              [
                "Example Stock",
                <bdi>$100 → $120</bdi>,
                <NumberValue>$107.64</NumberValue>,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Fibonacci Levels in Gold Trading
        </SubHeading>

        <Paragraph>
          Gold prices can experience significant
          changes during economic data releases
          and shifts in expectations surrounding
          US monetary policy. As a result, the
          dollar distance between Fibonacci levels
          can vary substantially between price
          movements.
        </Paragraph>

        <Paragraph>
          The distance between technical levels
          should also be distinguished from the
          actual costs of trading gold, including
          spreads and commissions. These factors
          are explained in our guide to{" "}
          <InternalLink href={LINKS.goldSpread}>
            XAUUSD spreads and gold trading costs
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          Fibonacci Retracement in Forex Trading
        </SubHeading>

        <Paragraph>
          The same retracement formulas can be applied
          to major and minor forex currency pairs.
          However, pip sizes, pip values and the
          financial impact of price movements vary
          according to the currency pair, position
          size and account currency.
        </Paragraph>

        <SubHeading>
          Fibonacci Levels in Stock and Index Trading
        </SubHeading>

        <Paragraph>
          Fibonacci levels can also be used to examine
          equity prices and stock market indices.
          Corporate earnings, economic events and
          market opening gaps may cause prices to
          move across several retracement levels
          without a gradual reaction at each one.
        </Paragraph>

        <Paragraph>
          This highlights the distinction between a
          calculated technical level and the actual
          market conditions under which transactions
          take place.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="fibonacci-mistakes"
        eyebrow="Limitations and Risk"
        title="Common Fibonacci Trading Mistakes and Limitations"
      >
        <Paragraph>
          Fibonacci provides a structured framework
          for measuring price movements. Its practical
          interpretation nevertheless depends heavily
          on the selected anchor points and the broader
          market environment.
        </Paragraph>

        <Panel
          title="Common Mistakes When Using Fibonacci Levels"
          icon={<AlertTriangle size={21} />}
        >
          <div className="space-y-2">
            {[
              {
                title: "Selecting Random Highs and Lows",

                description:
                  "Poorly defined anchor points may create levels that do not represent the intended market movement.",
              },
              {
                title: "Drawing in the Wrong Direction",

                description:
                  "Incorrect orientation can lead to a misleading interpretation of retracement percentages.",
              },
              {
                title: "Treating Levels as Guaranteed Signals",

                description:
                  "Prices can move through the 61.8% level or any other Fibonacci ratio without reversing.",
              },
              {
                title: "Constantly Changing Anchor Points",

                description:
                  "Repeated adjustments can encourage selecting levels that fit an existing market expectation.",
              },
              {
                title: "Ignoring Economic Events",

                description:
                  "News, changing liquidity and volatility can quickly alter market structure.",
              },
              {
                title: "Confusing Retracements with Reversals",

                description:
                  "A pullback may develop into a new trend rather than remaining a temporary correction.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                  <AlertTriangle size={19} />
                </span>

                <div className="min-w-0">
                  <div className="text-xs font-black leading-6 text-[#102747] sm:text-sm">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <SubHeading>
          What Happens When Fibonacci Levels Fail?
        </SubHeading>

        <Paragraph>
          Prices may move through multiple Fibonacci
          retracement levels without a meaningful
          reversal. If the price fully retraces
          the measured movement and breaks beyond
          its starting point, the original trend
          continuation assumption may no longer
          be relevant.
        </Paragraph>

        <Panel
          title="Example of a Fibonacci Retracement Failure"
          icon={<AlertTriangle size={20} />}
          footnote="The illustration shows a hypothetical decline beyond the beginning of the preceding upward movement."
        >
          <FibonacciChart
            direction="up"
            failed={true}
          />
        </Panel>

        <SubHeading>
          Technical Levels vs Actual Trade Execution
        </SubHeading>

        <Paragraph>
          The price at which a trading order is
          executed may differ from the level shown
          on a chart. Bid and ask prices, spreads,
          available liquidity and order execution
          conditions can influence the final
          transaction price.
        </Paragraph>

        <Paragraph>
          This becomes particularly relevant during
          periods of elevated market volatility.
          Learn more in our explanation of{" "}
          <InternalLink href={LINKS.slippage}>
            slippage in forex trading
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          Leverage can also magnify the financial
          impact of relatively small price movements.
          A narrow distance between Fibonacci levels
          does not necessarily imply a small
          financial exposure. Our guide to{" "}
          <InternalLink href={LINKS.leverage}>
            the risks of high trading leverage
          </InternalLink>{" "}
          explains this relationship in greater detail.
        </Paragraph>

        <Panel
          title="Advantages and Limitations of Fibonacci Levels"
          icon={<Scale size={21} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-100 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-black text-emerald-700">
                <CheckCircle2 size={19} />
                Advantages
              </div>

              <div className="space-y-2">
                {[
                  "Provides a structured way to measure pullbacks.",
                  "Can be applied across multiple financial markets.",
                  "Produces clearly defined numerical levels.",
                  "Can be combined with other technical tools.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs leading-6 text-slate-700"
                  >
                    <CheckCircle2
                      size={14}
                      className="mt-1 shrink-0 text-emerald-600"
                    />

                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-red-100 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-black text-red-600">
                <AlertTriangle size={19} />
                Limitations
              </div>

              <div className="space-y-2">
                {[
                  "Results depend on the selected anchor points.",
                  "Price can break through every retracement level.",
                  "Does not identify the exact timing of a reversal.",
                  "Cannot guarantee that a trend will continue.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs leading-6 text-slate-700"
                  >
                    <AlertTriangle
                      size={14}
                      className="mt-1 shrink-0 text-red-500"
                    />

                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <RelatedLinks />
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Common Trading Questions"
        title="Frequently Asked Questions About Fibonacci Levels"
      >
        <FAQItem question="What are Fibonacci levels in trading?">
          Fibonacci levels are percentage-based price
          levels applied to a measured market movement.
          They are used to examine potential price
          retracements, support and resistance areas,
          and extension levels.
        </FAQItem>

        <FAQItem question="What is the strongest Fibonacci retracement level?">
          The 61.8% level is among the most recognized
          Fibonacci retracement ratios. However, no
          level is consistently stronger across all
          financial instruments and market conditions.
        </FAQItem>

        <FAQItem question="How do you draw Fibonacci retracement correctly?">
          Identify the beginning and end of the price
          movement being measured. Draw from the
          swing low to the swing high for an upward
          movement, or from the swing high to the
          swing low for a downward movement, while
          checking the platform&apos;s orientation settings.
        </FAQItem>

        <FAQItem question="What is the difference between Fibonacci retracement and extension?">
          Fibonacci retracement measures how much
          of a previous price movement has been
          recovered. Fibonacci extension estimates
          potential future price distances based on
          a previously measured movement.
        </FAQItem>

        <FAQItem question="Is 50% a Fibonacci ratio?">
          The 50% level is not directly derived from
          the Fibonacci sequence. It is commonly
          included in retracement tools because it
          represents the midpoint of a price movement.
        </FAQItem>

        <FAQItem question="What is the best timeframe for Fibonacci retracement?">
          Fibonacci retracement can be used across
          multiple timeframes. There is no universally
          optimal timeframe, as the relevant levels
          depend on the market movement, trading
          horizon and selected anchor points.
        </FAQItem>

        <FAQItem question="Can Fibonacci levels be used for gold trading?">
          Yes. Fibonacci retracement and extension
          tools can be applied to gold, including
          XAUUSD charts, as well as currencies,
          stocks, indices and other financial
          instruments.
        </FAQItem>

        <FAQItem question="What is the Fibonacci Golden Zone?">
          The Golden Zone commonly refers to the
          area between the 50% and 61.8% retracement
          levels, although definitions vary. It is
          an analytical area of interest rather
          than a guaranteed entry or reversal zone.
        </FAQItem>

        <FAQItem question="Can Fibonacci be combined with MACD?">
          Yes. Fibonacci describes the price
          location relative to a previous market
          movement, while MACD examines changes
          in trend and momentum. Neither tool
          guarantees future price behavior.
        </FAQItem>

        <FAQItem question="Are Fibonacci retracement levels always accurate?">
          Fibonacci levels are mathematically
          accurate when calculated from the selected
          anchor points. This does not mean that
          prices will consistently react to them
          or that resulting trading predictions
          will be accurate.
        </FAQItem>

        <FAQItem question="How can I calculate Fibonacci levels without a trading platform?">
          The Broker Alarab Fibonacci calculator
          allows users to enter a high price,
          a low price and the direction of the
          measured movement to calculate
          retracement and extension levels
          according to the calculator&apos;s methodology.
        </FAQItem>

        <SourcesPanel />

        <Note
          title="Risk Disclosure"
          tone="amber"
        >
          All charts, prices and calculations in
          this guide are hypothetical and intended
          for educational purposes. They do not
          represent buy or sell recommendations,
          guaranteed trading signals or forecasts.
          Trading forex, CFDs and leveraged
          financial instruments involves substantial
          risk and may result in the loss of capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}