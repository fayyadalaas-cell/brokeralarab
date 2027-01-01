import { createClient } from "@/lib/supabase/server";
import type { ReactNode } from "react";
import Link from "next/link";

import {
  ArrowRight,
  Activity,
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  BarChart3,
  Scale,
  Target,
  Clock3,
  BookOpen,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Layers3,
  Globe2,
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

const SLUG = "doji-candlestick-pattern";

const CATEGORY = "Trading Education";

const CATEGORY_HREF = "/en/learn-trading";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Doji Candlestick Pattern: Types, Meaning and Trading",

  shortTitle: "Doji Candlestick Pattern",

  seoTitle: "Doji Candlestick Pattern: Types and Meaning",

  description:
    "Learn what a doji candlestick is, explore the five main doji types, and understand how doji patterns behave in uptrends, downtrends and sideways markets with illustrated trading examples.",

  subcategory: CATEGORY,

  articleType: "Candlestick Patterns and Technical Analysis",

  author: "Broker Alarab Editorial Team",

  published: "2027-01-01",

  modified: "2027-01-01",

  heroAlt:
    "Doji candlestick patterns and their meaning in forex trading and technical analysis charts",

  heroCaption:
    "A doji forms when an asset's opening and closing prices are nearly identical, potentially reflecting uncertainty or a temporary pause in directional price movement.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: "/en/learn-trading",

  technical: "/en/articles/what-is-technical-analysis",

  divergence: "/en/articles/divergence-in-trading",

  headShoulders: "/en/articles/head-and-shoulders-pattern",

  fibonacci: "/en/articles/fibonacci-trading-levels",

  macd: "/en/articles/macd-indicator",

  atr: "/en/articles/atr-indicator",

  gaps: "/en/articles/price-gaps-trading",

  risk: "/en/articles/forex-risk-money-management",

  slippage: "/en/articles/forex-slippage",

  spread: "/en/articles/fixed-vs-variable-spread",

  leverage: "/en/articles/high-leverage-trading-risks",

  fundamental: "/en/articles/what-is-fundamental-analysis",

  economicCalendar: "/en/tools/economic-calendar",

  technicalSnapshot: "/en/technical-analysis",

  eurusd: "/en/articles/how-to-trade-eurusd",

  supplyDemand: "/en/strategies/supply-and-demand",

  strategies: "/en/strategies",

  riskCalculator: "/en/tools/risk-calculator",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "CME Group – Technical Analysis and Candlestick Charts",

    url:
      "https://www.cmegroup.com/education/courses/trading-and-analysis/technical-analysis",
  },
  {
    title: "Fidelity – Identifying Chart Patterns with Technical Analysis",

    url:
      "https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/learning-center/Idenitfying-Chart-Patterns.pdf",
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
    "Doji Candlestick",
    "Candlestick Patterns",
    "Technical Analysis",
    "Forex Trading",
    "Price Action",
    "Support and Resistance",
    "Trading Education",
  ],

  keywords: [
    "doji candlestick pattern",
    "what is a doji candle",
    "doji candle meaning",
    "types of doji candlesticks",
    "doji candlestick trading",
    "bullish doji candlestick",
    "bearish doji candlestick",
    "dragonfly doji",
    "gravestone doji",
    "long legged doji",
    "four price doji",
    "doji after uptrend",
    "doji after downtrend",
    "doji vs hammer",
    "doji vs spinning top",
    "doji candle confirmation",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Doji Candlestick Pattern",
    },
    {
      "@type": "Thing",
      name: "Japanese Candlesticks",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Price Action Trading",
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
    id: "what-is-doji",
    label: "What Is a Doji Candlestick?",
  },
  {
    id: "doji-formation",
    label: "How a Doji Forms",
  },
  {
    id: "doji-types",
    label: "Five Types of Doji Candlesticks",
  },
  {
    id: "doji-uptrend",
    label: "Doji After an Uptrend",
  },
  {
    id: "doji-downtrend",
    label: "Doji After a Downtrend",
  },
  {
    id: "doji-sideways",
    label: "Doji in Sideways Markets",
  },
  {
    id: "support-resistance",
    label: "Doji at Support and Resistance",
  },
  {
    id: "candle-comparison",
    label: "Doji vs. Hammer and Spinning Top",
  },
  {
    id: "confirmation",
    label: "Doji Confirmation Signals",
  },
  {
    id: "timeframes",
    label: "Doji Patterns Across Timeframes",
  },
  {
    id: "indicators",
    label: "Combining Doji with Indicators",
  },
  {
    id: "practical-example",
    label: "Practical EUR/USD Example",
  },
  {
    id: "common-mistakes",
    label: "Common Doji Trading Mistakes",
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
   SHARED DESIGN COMPONENTS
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
    <bdi
      dir="ltr"
      className={`inline-block whitespace-nowrap font-bold tabular-nums ${colors[color]}`}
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

        <div className="min-w-0 text-sm font-bold leading-6 text-white sm:text-[17px]">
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
   RESPONSIVE TABLE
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
                  <span className="w-[40%] shrink-0 text-[12px] font-semibold leading-6 text-slate-500">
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

/* =========================================================
   CANDLESTICK DATA TYPES
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type CandleChartProps = {
  candles: Candle[];
  highlightIndex?: number;
  level?: number;
  levelType?: "support" | "resistance";
  label: string;
};

/* =========================================================
   CANDLESTICK CHART
========================================================= */

function CandleChart({
  candles,
  highlightIndex,
  level,
  levelType,
  label,
}: CandleChartProps) {
  const width = 480;

  const height = 235;

  const left = 24;

  const right = 456;

  const top = 22;

  const bottom = 213;

  const highest = Math.max(
    ...candles.map((candle) => candle.high),
    ...(level !== undefined ? [level] : [])
  );

  const lowest = Math.min(
    ...candles.map((candle) => candle.low),
    ...(level !== undefined ? [level] : [])
  );

  const range = Math.max(highest - lowest, 1);

  const max = highest + range * 0.12;

  const min = lowest - range * 0.12;

  const y = (value: number) =>
    bottom -
    ((value - min) / (max - min)) *
      (bottom - top);

  const step = (right - left) / candles.length;

  const candleWidth = Math.min(
    step * 0.52,
    20
  );

  const levelColor =
    levelType === "support"
      ? "#059669"
      : "#dc2626";

  return (
    <svg
  direction="ltr"
  viewBox={`0 0 ${width} ${height}`}
      className="block h-auto w-full"
      role="img"
      aria-label={label}
    >
      <rect
        x="1"
        y="1"
        width="478"
        height="233"
        rx="12"
        fill="#f4f7fa"
        stroke="#e2e8f0"
      />

      {[28, 73, 118, 163, 208].map((line) => (
        <line
          key={line}
          x1="12"
          x2="468"
          y1={line}
          y2={line}
          stroke="#dce5ed"
          strokeWidth="1"
        />
      ))}

      {highlightIndex !== undefined && (
        <rect
          x={left + step * highlightIndex}
          y="12"
          width={step}
          height="210"
          rx="6"
          fill="#f5e5b7"
          opacity="0.8"
          stroke="#d0a64b"
          strokeDasharray="5 4"
        />
      )}

      {level !== undefined && (
        <line
          x1="12"
          x2="468"
          y1={y(level)}
          y2={y(level)}
          stroke={levelColor}
          strokeWidth="2"
          strokeDasharray="7 5"
        />
      )}

      {candles.map((candle, index) => {
        const x = left + step * (index + 0.5);

        const isDoji =
          candle.open === candle.close;

        const color = isDoji
          ? "#b48a35"
          : candle.close > candle.open
            ? "#059669"
            : "#dc2626";

        const bodyTop = Math.min(
          y(candle.open),
          y(candle.close)
        );

        const bodyHeight = Math.max(
          Math.abs(
            y(candle.open) - y(candle.close)
          ),
          3
        );

        return (
          <g key={index}>
            <line
              x1={x}
              x2={x}
              y1={y(candle.high)}
              y2={y(candle.low)}
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
            />

            <rect
              x={x - candleWidth / 2}
              y={
                isDoji
                  ? y(candle.open) - 1.5
                  : bodyTop
              }
              width={candleWidth}
              height={bodyHeight}
              rx="1.5"
              fill={color}
            />
          </g>
        );
      })}
    </svg>
  );
}

/* =========================================================
   CHART LEGEND
========================================================= */

function ChartLegend({
  levelType,
}: {
  levelType?: "support" | "resistance";
}) {
  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-semibold text-slate-600 sm:text-xs">
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
        Bullish Candle
      </span>

      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-sm bg-red-600" />
        Bearish Candle
      </span>

      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-sm bg-[#b48a35]" />
        Doji Candle
      </span>

      {levelType && (
        <span className="flex items-center gap-1.5">
          <span
            className={`w-5 border-t-2 border-dashed ${
              levelType === "support"
                ? "border-emerald-600"
                : "border-red-600"
            }`}
          />

          {levelType === "support"
            ? "Support Level"
            : "Resistance Level"}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   QUICK OVERVIEW
========================================================= */

function DojiOverview() {
  const items = [
    {
      title: "Candles Required",
      value: "1",
      description: "Single-candle pattern",
      icon: ChartCandlestick,
    },
    {
      title: "Main Types",
      value: "5",
      description: "Different doji formations",
      icon: Layers3,
    },
    {
      title: "Primary Meaning",
      value: "Indecision",
      description: "Limited directional conviction",
      icon: Scale,
    },
    {
      title: "Interpretation",
      value: "Context",
      description: "Depends on price location",
      icon: Target,
    },
  ];

  return (
    <Panel
      title="The Doji Candlestick Pattern at a Glance"
      icon={<ChartCandlestick size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
            >
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
                <Icon size={21} />
              </div>

              <div className="text-[12px] font-semibold text-slate-500 sm:text-sm">
                {item.title}
              </div>

              <div className="my-2 text-lg font-bold text-[#102747] sm:text-2xl">
                {item.value}
              </div>

              <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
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
   DOJI ANATOMY
========================================================= */

function DojiAnatomy() {
  return (
    <Panel
      title="Anatomy of a Doji Candlestick"
      icon={<ChartCandlestick size={22} />}
    >
      <div className="grid items-center gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <svg
            viewBox="0 0 300 250"
            direction="ltr"
            className="mx-auto block h-auto w-full max-w-[350px]"
            role="img"
            aria-label="Doji candlestick with upper wick, lower wick and nearly identical opening and closing prices"
          >
            <rect
              x="1"
              y="1"
              width="298"
              height="248"
              rx="10"
              fill="#f4f7fa"
            />

            <line
              x1="150"
              x2="150"
              y1="25"
              y2="225"
              stroke="#102747"
              strokeWidth="5"
              strokeLinecap="round"
            />

            <rect
              x="106"
              y="122"
              width="88"
              height="7"
              rx="2"
              fill="#b48a35"
            />

            {[
              { y: 25, n: "1", color: "#176ac8" },
              { y: 125, n: "2", color: "#b48a35" },
              { y: 225, n: "3", color: "#176ac8" },
            ].map((item) => (
              <g key={item.n}>
                <line
                  x1="160"
                  x2="252"
                  y1={item.y}
                  y2={item.y}
                  stroke={item.color}
                  strokeDasharray="5 4"
                  strokeWidth="1.5"
                />

                <circle
                  cx="267"
                  cy={item.y}
                  r="14"
                  fill={item.color}
                />

                <text
                  x="267"
                  y={item.y + 5}
                  textAnchor="middle"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                  direction="ltr"
                >
                  {item.n}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="space-y-3">
          {[
            {
              number: 1,

              title: "High Price",

              description:
                "The highest traded or recorded price during the candle's time period, represented by the top of the upper wick.",
            },
            {
              number: 2,

              title: "Open and Close",

              description:
                "The opening and closing prices are identical or extremely close, creating a very small or nearly absent real body.",
            },
            {
              number: 3,

              title: "Low Price",

              description:
                "The lowest recorded price during the candle's time period, represented by the bottom of the lower wick.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                  item.number === 2
                    ? "bg-[#b48a35]"
                    : "bg-[#176ac8]"
                }`}
              >
                {item.number}
              </div>

              <div className="min-w-0 flex-1">
                <div className="font-bold text-[#102747]">
                  {item.title}
                </div>

                <div className="mt-1.5 text-[13px] leading-6 text-slate-700 sm:text-sm">
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   DOJI FORMATION
========================================================= */

function DojiFormation() {
  return (
    <Panel
      title="How a Doji Candlestick Forms During a Trading Period"
      icon={<Activity size={22} />}
      footnote="Hypothetical intraperiod price movement. The final candle alone does not reveal the precise order in which the high and low occurred."
    >
      <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
          <svg
            viewBox="0 0 480 220"
            className="block h-auto w-full"
            direction="ltr"
            role="img"
            aria-label="Price rises, falls and eventually closes near the opening price, forming a doji"
          >
            <rect
              x="1"
              y="1"
              width="478"
              height="218"
              rx="10"
              fill="#f4f7fa"
            />

            {[30, 70, 110, 150, 190].map((line) => (
              <line
                key={line}
                x1="15"
                x2="465"
                y1={line}
                y2={line}
                stroke="#dce5ed"
              />
            ))}

            <line
              x1="20"
              x2="460"
              y1="110"
              y2="110"
              stroke="#b48a35"
              strokeWidth="2"
              strokeDasharray="6 5"
            />

            <polyline
              points="25,110 65,80 100,40 140,58 180,95 220,145 265,185 310,159 350,128 405,98 455,110"
              fill="none"
              stroke="#176ac8"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle
              cx="25"
              cy="110"
              r="5"
              fill="#b48a35"
            />

            <circle
              cx="455"
              cy="110"
              r="5"
              fill="#b48a35"
            />
          </svg>

          <div className="mt-3 flex items-center justify-between gap-3 text-xs font-bold text-[#102747] sm:text-sm">
            <span>Open</span>

            <span className="text-center text-[#b48a35]">
              Nearly Identical Prices
            </span>

            <span>Close</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <svg
            viewBox="0 0 160 180"
            className="mx-auto block h-[155px] w-auto sm:h-[180px]"
            role="img"
            aria-label="The completed doji candlestick"
          >
            <line
              x1="80"
              x2="80"
              y1="15"
              y2="165"
              stroke="#102747"
              strokeWidth="4"
            />

            <rect
              x="47"
              y="87"
              width="66"
              height="6"
              fill="#b48a35"
              rx="2"
            />
          </svg>

          <div className="mt-3 text-sm font-bold text-[#102747]">
            Completed Doji Candle
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FIVE DOJI PATTERNS
========================================================= */

const DOJI_TYPES = [
  {
    id: "standard",

    name: "Standard Doji",

    upper: 52,

    lower: 52,

    body: 90,

    description:
      "The opening and closing prices are nearly identical, with moderate upper and lower shadows.",

    meaning:
      "Limited directional conviction at the close.",

    context:
      "Potentially relevant after a strong trend or near an important technical level.",
  },
  {
    id: "long-legged",

    name: "Long-Legged Doji",

    upper: 74,

    lower: 74,

    body: 90,

    description:
      "Long upper and lower shadows surround a very small or virtually absent real body.",

    meaning:
      "Wide price fluctuations without a decisive close.",

    context:
      "May appear during elevated volatility or around major economic announcements.",
  },
  {
    id: "dragonfly",

    name: "Dragonfly Doji",

    upper: 0,

    lower: 125,

    body: 31,

    description:
      "The opening and closing prices are near the high, with a long lower wick and little or no upper wick.",

    meaning:
      "Lower prices were rejected before the close.",

    context:
      "May have bullish implications after a downtrend or around support, subject to confirmation.",
  },
  {
    id: "gravestone",

    name: "Gravestone Doji",

    upper: 125,

    lower: 0,

    body: 156,

    description:
      "The opening and closing prices are near the low, with a long upper wick and little or no lower wick.",

    meaning:
      "Higher prices were rejected before the close.",

    context:
      "May have bearish implications after an uptrend or near resistance.",
  },
  {
    id: "four-price",

    name: "Four-Price Doji",

    upper: 0,

    lower: 0,

    body: 90,

    description:
      "The opening, high, low and closing prices are all identical during the candle's time period.",

    meaning:
      "No recorded price movement during the period.",

    context:
      "Can occur in very inactive markets or periods with exceptionally low price movement.",
  },
];

/* =========================================================
   DOJI TYPE CARDS
========================================================= */

function DojiTypes() {
  return (
    <Panel
      title="The Five Main Types of Doji Candlesticks"
      icon={<Layers3 size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {DOJI_TYPES.map((item) => (
          <div
            key={item.id}
            className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid sm:row-span-5 sm:[grid-template-rows:subgrid]"
          >
            <div className="border-b border-slate-100 p-3 text-center">
              <div className="text-[14px] font-bold leading-6 text-[#102747]">
                {item.name}
              </div>
            </div>

            <div className="p-3 sm:contents">
              <div className="rounded-lg bg-[#f4f7fa] sm:mx-3">
                <svg
                  viewBox="0 0 150 180"
                  className="mx-auto block h-[145px] w-auto sm:h-[160px]"
                  role="img"
                  aria-label={item.name}
                >
                  <line
                    x1="75"
                    x2="75"
                    y1={item.body - item.upper}
                    y2={item.body + item.lower}
                    stroke="#102747"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  <rect
                    x="43"
                    y={item.body - 3}
                    width="64"
                    height="6"
                    rx="2"
                    fill="#b48a35"
                  />
                </svg>
              </div>

              <div className="mt-3 text-[13px] leading-7 text-slate-700 sm:mt-0 sm:px-3">
                {item.description}
              </div>

              <div className="mt-3 rounded-lg bg-blue-50 p-3 sm:mt-0 sm:mx-3">
                <div className="text-[11px] font-bold text-[#176ac8]">
                  What It Suggests
                </div>

                <div className="mt-1 text-xs leading-6 text-[#102747]">
                  {item.meaning}
                </div>
              </div>

              <div className="mt-3 text-xs leading-6 text-slate-500 sm:mt-0 sm:px-3 sm:pb-3">
                {item.context}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   DOJI TYPES COMPARISON TABLE
========================================================= */

function DojiTypesTable() {
  return (
    <Panel
      title="Doji Candlestick Types Compared"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "Doji Type",
          "Upper Wick",
          "Lower Wick",
          "Potential Interpretation",
        ]}
        rows={[
          [
            "Standard Doji",
            "Usually moderate",
            "Usually moderate",
            "Market indecision",
          ],
          [
            "Long-Legged Doji",
            "Long",
            "Long",
            "High volatility and indecision",
          ],
          [
            "Dragonfly Doji",
            "Small or absent",
            "Long",
            "Rejection of lower prices",
          ],
          [
            "Gravestone Doji",
            "Long",
            "Small or absent",
            "Rejection of higher prices",
          ],
          [
            "Four-Price Doji",
            "Absent",
            "Absent",
            "No recorded price movement",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   ILLUSTRATIVE CANDLESTICK DATA
========================================================= */

const BEARISH_REVERSAL: Candle[] = [
  { open: 20, high: 29, low: 17, close: 25 },
  { open: 25, high: 36, low: 22, close: 33 },
  { open: 33, high: 46, low: 30, close: 42 },
  { open: 41, high: 56, low: 38, close: 52 },
  { open: 51, high: 66, low: 48, close: 62 },
  { open: 62, high: 77, low: 56, close: 62 },
  { open: 60, high: 63, low: 44, close: 47 },
  { open: 48, high: 51, low: 36, close: 39 },
  { open: 40, high: 43, low: 26, close: 30 },
  { open: 30, high: 34, low: 20, close: 24 },
];

const BULLISH_REVERSAL: Candle[] = [
  { open: 82, high: 85, low: 70, close: 74 },
  { open: 74, high: 77, low: 60, close: 64 },
  { open: 64, high: 68, low: 48, close: 52 },
  { open: 52, high: 55, low: 37, close: 40 },
  { open: 40, high: 43, low: 25, close: 29 },
  { open: 29, high: 33, low: 10, close: 29 },
  { open: 30, high: 47, low: 27, close: 44 },
  { open: 44, high: 59, low: 41, close: 55 },
  { open: 55, high: 69, low: 52, close: 66 },
  { open: 66, high: 82, low: 63, close: 78 },
];

const SIDEWAYS_MARKET: Candle[] = [
  { open: 40, high: 60, low: 30, close: 55 },
  { open: 55, high: 66, low: 39, close: 44 },
  { open: 44, high: 58, low: 31, close: 53 },
  { open: 53, high: 67, low: 40, close: 45 },
  { open: 45, high: 59, low: 33, close: 50 },
  { open: 50, high: 66, low: 34, close: 50 },
  { open: 50, high: 62, low: 35, close: 39 },
  { open: 39, high: 58, low: 30, close: 55 },
  { open: 55, high: 67, low: 41, close: 47 },
  { open: 47, high: 61, low: 36, close: 54 },
];

const BULLISH_CONTINUATION: Candle[] = [
  { open: 20, high: 30, low: 17, close: 27 },
  { open: 27, high: 39, low: 24, close: 36 },
  { open: 36, high: 47, low: 31, close: 44 },
  { open: 44, high: 57, low: 41, close: 54 },
  { open: 54, high: 66, low: 50, close: 63 },
  { open: 63, high: 70, low: 58, close: 63 },
  { open: 63, high: 78, low: 60, close: 75 },
  { open: 75, high: 89, low: 71, close: 86 },
  { open: 86, high: 99, low: 83, close: 94 },
  { open: 94, high: 109, low: 90, close: 105 },
];

/* =========================================================
   SCENARIO CHART CARD
========================================================= */

function ScenarioChart({
  title,
  candles,
  description,
  positive,
  level,
  levelType,
}: {
  title: string;
  candles: Candle[];
  description: string;
  positive?: boolean;
  level?: number;
  levelType?: "support" | "resistance";
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        {positive === undefined ? (
          <Activity
            size={20}
            className="shrink-0 text-[#176ac8]"
          />
        ) : positive ? (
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

        <div className="text-sm font-bold leading-6 text-[#102747] sm:text-base">
          {title}
        </div>
      </div>

      <CandleChart
        candles={candles}
        highlightIndex={5}
        level={level}
        levelType={levelType}
        label={title}
      />

      <ChartLegend levelType={levelType} />

      <p className="!mb-0 !mt-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
        {description}
      </p>
    </div>
  );
}

/* =========================================================
   DOJI AFTER AN UPTREND
========================================================= */

function UptrendExample() {
  return (
    <Panel
      title="Doji Candlestick After an Uptrend"
      icon={<TrendingDown size={22} />}
      footnote="Illustrative price scenario for educational purposes. This is not historical market data."
    >
      <ScenarioChart
        title="Uptrend, Doji and Potential Bearish Reversal"
        candles={BEARISH_REVERSAL}
        positive={false}
        description="The doji appears after a series of bullish candles. The following candle closes below the doji low, supporting the interpretation that upward momentum has weakened in this example."
      />

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["Before the Doji", "Uptrend"],
          ["Doji Formation", "Indecision"],
          ["After the Doji", "Price Decline"],
        ].map(([title, value]) => (
          <div
            key={title}
            className="rounded-lg border border-slate-200 bg-white p-3 text-center"
          >
            <div className="text-[11px] text-slate-500">
              {title}
            </div>

            <div className="mt-1 text-[12px] font-bold text-[#102747] sm:text-sm">
              {value}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   DOJI AFTER A DOWNTREND
========================================================= */

function DowntrendExample() {
  return (
    <Panel
      title="Doji Candlestick After a Downtrend"
      icon={<TrendingUp size={22} />}
      footnote="Hypothetical example. The appearance of a doji alone does not confirm a bullish reversal."
    >
      <ScenarioChart
        title="Downtrend, Doji and Potential Bullish Reversal"
        candles={BULLISH_REVERSAL}
        positive={true}
        description="Following a sustained decline, the price reaches a new low during the doji period but recovers near its opening price. The subsequent candle closes above the doji high in this illustrated scenario."
      />

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["Before the Doji", "Downtrend"],
          ["Doji Formation", "Price Rejection"],
          ["After the Doji", "Price Recovery"],
        ].map(([title, value]) => (
          <div
            key={title}
            className="rounded-lg border border-slate-200 bg-white p-3 text-center"
          >
            <div className="text-[11px] text-slate-500">
              {title}
            </div>

            <div className="mt-1 text-[12px] font-bold text-[#102747] sm:text-sm">
              {value}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   DOJI IN SIDEWAYS MARKETS
========================================================= */

function SidewaysExample() {
  return (
    <Panel
      title="Doji Candlestick in a Sideways Market"
      icon={<Activity size={22} />}
      footnote="Illustrative price action. A doji within a trading range does not necessarily signal an imminent breakout or reversal."
    >
      <ScenarioChart
        title="Doji Formation Without a Clear Trend"
        candles={SIDEWAYS_MARKET}
        description="The price continues moving within a relatively narrow range. A doji develops near the middle of the range, but subsequent candles do not establish a sustained directional move."
      />
    </Panel>
  );
}

/* =========================================================
   SUPPORT AND RESISTANCE EXAMPLES
========================================================= */

function SupportResistanceExamples() {
  return (
    <Panel
      title="Using Market Context: Doji at Support and Resistance"
      icon={<Target size={22} />}
      footnote="Dashed lines represent hypothetical technical levels, not actual market prices."
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <ScenarioChart
          title="Doji at a Support Level"
          candles={BULLISH_REVERSAL}
          positive={true}
          level={12}
          levelType="support"
          description="Price tests a support area before recovering near the opening level. Subsequent bullish price action may strengthen the interpretation that lower prices were rejected."
        />

        <ScenarioChart
          title="Doji at a Resistance Level"
          candles={BEARISH_REVERSAL}
          positive={false}
          level={75}
          levelType="resistance"
          description="Price tests a resistance area but fails to maintain its gains. The subsequent decline supports a potential bearish reversal interpretation in this example."
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   DOJI VS OTHER CANDLESTICKS
========================================================= */

function CandleComparison() {
  const examples = [
    {
      name: "Doji",

      top: 20,

      bottom: 155,

      bodyTop: 85,

      bodyHeight: 5,

      color: "#b48a35",

      description:
        "An almost nonexistent real body caused by nearly identical opening and closing prices.",
    },
    {
      name: "Hammer",

      top: 25,

      bottom: 155,

      bodyTop: 28,

      bodyHeight: 28,

      color: "#059669",

      description:
        "A small but visible real body near the high, with a long lower shadow.",
    },
    {
      name: "Spinning Top",

      top: 20,

      bottom: 155,

      bodyTop: 70,

      bodyHeight: 28,

      color: "#176ac8",

      description:
        "A small real body with upper and lower shadows, generally larger than the body of a doji.",
    },
  ];

  return (
    <Panel
      title="Doji vs. Hammer vs. Spinning Top Candlesticks"
      icon={<Scale size={22} />}
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {examples.map((item) => (
          <div
            key={item.name}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-5"
          >
            <div className="text-[13px] font-bold leading-6 text-[#102747] sm:text-base">
              {item.name}
            </div>

            <div className="my-3 rounded-lg bg-[#f4f7fa]">
              <svg
                viewBox="0 0 120 175"
                className="mx-auto block h-auto w-full max-w-[110px] sm:max-w-[140px]"
                role="img"
                aria-label={item.name}
              >
                <line
                  x1="60"
                  x2="60"
                  y1={item.top}
                  y2={item.bottom}
                  stroke={item.color}
                  strokeWidth="3"
                />

                <rect
                  x="37"
                  y={item.bodyTop}
                  width="46"
                  height={item.bodyHeight}
                  rx="2"
                  fill={item.color}
                />
              </svg>
            </div>

            <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   REVERSAL VS CONTINUATION
========================================================= */

function ConfirmationExamples() {
  return (
    <Panel
      title="Doji Reversal vs. Trend Continuation"
      icon={<ChartCandlestick size={22} />}
      footnote="Both scenarios are hypothetical. Subsequent candle confirmation does not guarantee that price will continue moving in the anticipated direction."
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <ScenarioChart
          title="Potential Bearish Reversal"
          candles={BEARISH_REVERSAL}
          positive={false}
          description="Price falls following the doji. In this example, the subsequent bearish candle supports the possibility that the previous uptrend is weakening."
        />

        <ScenarioChart
          title="Bullish Trend Continuation"
          candles={BULLISH_CONTINUATION}
          positive={true}
          description="A doji forms during an uptrend, but price subsequently moves above the doji high and continues rising. The temporary indecision does not develop into a bearish reversal."
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   TIMEFRAME TABLE
========================================================= */

function TimeframesTable() {
  return (
    <Panel
      title="Doji Candlestick Interpretation Across Timeframes"
      icon={<Clock3 size={22} />}
    >
      <DataTable
        headers={[
          "Timeframe",
          "Period Represented",
          "Considerations",
        ]}
        rows={[
          [
            <NumberValue>M1–M5</NumberValue>,
            "1 to 5 minutes",
            "Sensitive to short-term market noise",
          ],
          [
            <NumberValue>M15–M30</NumberValue>,
            "15 to 30 minutes",
            "Provides short-term price context",
          ],
          [
            <NumberValue>H1–H4</NumberValue>,
            "1 to 4 hours",
            "Provides broader intraday context",
          ],
          [
            <NumberValue>D1</NumberValue>,
            "1 trading day",
            "Summarises the full daily candle",
          ],
          [
            <NumberValue>W1</NumberValue>,
            "1 trading week",
            "Reflects longer-term price behaviour",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   TECHNICAL INDICATOR COMBINATIONS
========================================================= */

function IndicatorCards() {
  const items = [
    {
      title: "Relative Strength Index (RSI)",

      purpose: "Momentum",

      text:
        "Helps evaluate the strength of preceding price movements and identify potential momentum divergence.",

      icon: Activity,

      href: LINKS.divergence,

      linkLabel: "Understanding Divergence",
    },
    {
      title: "MACD Indicator",

      purpose: "Trend and Momentum",

      text:
        "Provides additional context about changes in momentum around a doji candlestick and its preceding trend.",

      icon: BarChart3,

      href: LINKS.macd,

      linkLabel: "MACD Indicator Explained",
    },
    {
      title: "Average True Range (ATR)",

      purpose: "Volatility",

      text:
        "Helps compare the candle's range with typical market volatility. ATR does not provide a bullish or bearish signal on its own.",

      icon: TrendingUp,

      href: LINKS.atr,

      linkLabel: "ATR Indicator Explained",
    },
    {
      title: "Fibonacci Retracement",

      purpose: "Technical Levels",

      text:
        "Provides additional context for evaluating a doji near potential retracement levels within an established trend.",

      icon: Layers3,

      href: LINKS.fibonacci,

      linkLabel: "Fibonacci Trading Levels",
    },
  ];

  return (
    <Panel
      title="Technical Indicators That Can Complement Doji Analysis"
      icon={<BarChart3 size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8]">
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-bold leading-6 text-[#102747]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-xs text-slate-500">
                    {item.purpose}
                  </div>
                </div>
              </div>

              <p className="!my-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
                {item.text}
              </p>

              <ArticleLink href={item.href}>
                {item.linkLabel}
              </ArticleLink>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRACTICAL EUR/USD EXAMPLE
========================================================= */

function PracticalExample() {
  const opening = 1.085;

  const closing = 1.0851;

  const highest = 1.087;

  const lowest = 1.083;

  const body = Math.abs(closing - opening);

  const range = highest - lowest;

  const bodyRatio = (body / range) * 100;

  const values = [
    {
      label: "Opening Price",
      value: opening.toFixed(4),
    },
    {
      label: "High Price",
      value: highest.toFixed(4),
    },
    {
      label: "Low Price",
      value: lowest.toFixed(4),
    },
    {
      label: "Closing Price",
      value: closing.toFixed(4),
    },
  ];

  return (
    <Panel
      title="Practical Doji Candlestick Example on EUR/USD"
      icon={<ChartCandlestick size={22} />}
      footnote="Hypothetical prices for educational purposes. This example is not an actual trade or trading recommendation."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {values.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-4 text-center"
          >
            <div className="text-xs font-semibold text-slate-500 sm:text-sm">
              {item.label}
            </div>

            <div className="mt-2 text-lg sm:text-xl">
              <NumberValue>
                {item.value}
              </NumberValue>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <div className="text-sm font-bold text-[#102747]">
            Real Body Size
          </div>

          <div className="mt-3 text-2xl">
            <NumberValue color="blue">
              {(body * 10000).toFixed(0)}
            </NumberValue>
          </div>

          <div className="mt-1 text-xs text-slate-500">
            Pip
          </div>

          <div className="mt-3 text-xs leading-6 text-slate-600">
            Absolute difference between open and close
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <div className="text-sm font-bold text-[#102747]">
            Total Candle Range
          </div>

          <div className="mt-3 text-2xl">
            <NumberValue>
              {(range * 10000).toFixed(0)}
            </NumberValue>
          </div>

          <div className="mt-1 text-xs text-slate-500">
            Pips
          </div>

          <div className="mt-3 text-xs leading-6 text-slate-600">
            Difference between the high and low prices
          </div>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
          <div className="text-sm font-bold text-[#102747]">
            Body-to-Range Ratio
          </div>

          <div className="mt-3 text-2xl">
            <NumberValue color="blue">
              {bodyRatio.toFixed(1)}%
            </NumberValue>
          </div>

          <div className="mt-3 text-xs leading-6 text-slate-600">
            Real body ÷ total range × 100
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between gap-2 text-sm font-bold text-[#102747]">
          <span>Real Body Relative to the Full Candle Range</span>

          <NumberValue color="blue">
            {bodyRatio.toFixed(1)}%
          </NumberValue>
        </div>

        <div
          dir="ltr"
          className="mt-4 flex h-5 overflow-hidden rounded-lg bg-slate-200"
        >
          <div
            className="bg-[#b48a35]"
            style={{
              width: `${bodyRatio}%`,
            }}
          />

          <div className="flex-1 bg-[#b7c9dc]" />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#b48a35]" />
            Real Body
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#b7c9dc]" />
            Remaining Price Range
          </span>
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
      title: "Treating Every Doji as a Reversal Signal",

      description:
        "A doji may reflect temporary consolidation before the existing trend continues.",
    },
    {
      title: "Reading an Unfinished Candle",

      description:
        "A candle that currently resembles a doji may develop a substantial real body before the period closes.",
    },
    {
      title: "Ignoring the Previous Trend",

      description:
        "A doji after a sustained directional move differs from a doji appearing in the middle of a trading range.",
    },
    {
      title: "Overlooking Support and Resistance",

      description:
        "The candle's relationship with important price levels may be more informative than its shape alone.",
    },
    {
      title: "Relying on the Candle Colour",

      description:
        "A marginally higher or lower closing price does not independently establish the future direction.",
    },
    {
      title: "Ignoring Execution Costs and Trading Risks",

      description:
        "Spreads, slippage and leverage can affect results even when a technical pattern has been interpreted correctly.",
    },
  ];

  return (
    <Panel
      title="Common Mistakes When Analysing Doji Candlesticks"
      icon={<AlertTriangle size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {mistakes.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                size={18}
                className="mt-1 shrink-0 text-amber-600"
              />

              <div className="text-sm font-bold leading-7 text-[#102747]">
                {item.title}
              </div>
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
   RELATED RESOURCES
========================================================= */

function RelatedResources() {
  const resources = [
    {
      title: "What Is Technical Analysis?",
      href: LINKS.technical,
    },
    {
      title: "Divergence in Trading",
      href: LINKS.divergence,
    },
    {
      title: "Head and Shoulders Pattern",
      href: LINKS.headShoulders,
    },
    {
      title: "MACD Indicator Explained",
      href: LINKS.macd,
    },
    {
      title: "ATR Indicator Explained",
      href: LINKS.atr,
    },
    {
      title: "Fibonacci Trading Levels",
      href: LINKS.fibonacci,
    },
    {
      title: "Price Gaps in Trading",
      href: LINKS.gaps,
    },
    {
      title: "Forex Risk and Money Management",
      href: LINKS.risk,
    },
  ];

  return (
    <Panel
      title="Related Candlestick and Technical Analysis Guides"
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
    question: "What is a doji candlestick pattern?",

    answer:
      "A doji is a Japanese candlestick formation in which the opening and closing prices are identical or nearly identical relative to the candle's total range. It often reflects limited directional conviction at the end of the trading period.",
  },
  {
    question: "Is a doji candlestick bullish or bearish?",

    answer:
      "A doji is generally neutral on its own. Its potential bullish or bearish implications depend on the preceding trend, its location relative to technical levels and subsequent price action.",
  },
  {
    question: "What does a doji after an uptrend indicate?",

    answer:
      "A doji after an uptrend may indicate temporary indecision or weakening upward momentum. It does not independently confirm a bearish reversal, and the existing uptrend may subsequently continue.",
  },
  {
    question: "What does a doji after a downtrend indicate?",

    answer:
      "A doji following a decline may reflect reduced directional conviction or rejection of lower prices. Its significance depends on market context and whether subsequent price action supports a bullish interpretation.",
  },
  {
    question: "What are the five types of doji candles?",

    answer:
      "The five commonly recognised types are the standard doji, long-legged doji, dragonfly doji, gravestone doji and four-price doji.",
  },
  {
    question: "What is the difference between a doji and a hammer?",

    answer:
      "A doji has an almost nonexistent real body because its opening and closing prices are nearly identical. A hammer generally has a visible small body near the high and a long lower shadow.",
  },
  {
    question: "Is a green doji stronger than a red doji?",

    answer:
      "The colour of a doji usually reflects only a small difference between the opening and closing prices. Its colour alone does not determine the reliability or future direction of the pattern.",
  },
  {
    question: "What is the best timeframe for doji candlestick patterns?",

    answer:
      "There is no universally best timeframe. Doji candles can appear on intraday, daily and weekly charts, and their usefulness depends on the market, volatility, analytical approach and surrounding price structure.",
  },
  {
    question: "What is the success rate of a doji candlestick pattern?",

    answer:
      "There is no universal success rate for doji patterns. Backtesting results depend on the pattern definition, market, timeframe, confirmation criteria, transaction costs and historical data sample.",
  },
  {
    question: "Can a doji be used as a standalone trading signal?",

    answer:
      "A doji alone does not reliably determine future price direction. Analysing the surrounding trend, technical levels and subsequent price behaviour can provide additional context, but uncertainty remains.",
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
   ARTICLE FEATURED BROKER
========================================================= */

type ArticleFeaturedBrokerData = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getArticleFeaturedBroker(): Promise<ArticleFeaturedBrokerData | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "xs")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error || !data) {
      return null;
    }

    return data as ArticleFeaturedBrokerData;
  } catch {
    return null;
  }
}

function ArticleFeaturedBroker({
  broker,
}: {
  broker: ArticleFeaturedBrokerData | null;
}) {
  if (!broker) return null;

  const displayName =
    broker.name_en || broker.name || "XS";

  const reviewHref =
    "/en/brokers/" + broker.slug;

  let accountUrl: string | null = null;

  try {
    if (broker.real_account_url) {
      const url = new URL(broker.real_account_url);

      if (url.protocol === "https:") {
        accountUrl = url.toString();
      }
    }
  } catch {
    accountUrl = null;
  }

  return (
    <aside
      dir="ltr"
      aria-label="Discover This Trading Broker"
      className="relative my-6 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-r from-[#0d2036] via-[#102747] to-[#19466f] shadow-sm sm:my-8"
    >

      <div className="h-[2px] bg-gradient-to-r from-[#b78c37] via-[#f2d277] to-[#b78c37]" />

      <div className="grid grid-cols-[112px_minmax(0,1fr)] items-center gap-3 p-3.5 md:grid-cols-[155px_minmax(0,1fr)_235px] md:gap-4 md:px-5 md:py-4 lg:grid-cols-[170px_minmax(0,1fr)_270px]">

        <Link
          href={reviewHref}
          className="flex h-[72px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2 !no-underline md:h-[88px]"
        >

          {broker.logo ? (
            <img
              src={broker.logo}
              alt={displayName + " logo"}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-[60px] !w-[104px] !max-w-full !rounded-none object-contain md:!h-[76px] md:!w-[145px] lg:!w-[160px]"
            />
          ) : (
            <span className="text-sm font-black text-[#102747]">
              {displayName}
            </span>
          )}

        </Link>

        <div className="min-w-0">

          <div className="text-[13px] font-black leading-6 text-[#e1b95c] md:text-[15px]">
            Discover This Trading Broker
          </div>

          

          <div className="mt-1.5 hidden text-[12px] leading-6 text-blue-100 md:block xl:text-[14px]">
            Explore trading accounts, platforms and available account conditions.
          </div>

        </div>

        <div className="col-span-2 grid grid-cols-2 gap-2 md:col-span-1">

          <Link
            href={reviewHref}
            className="flex min-h-[40px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-2 text-center !text-[12px] font-bold !text-white !no-underline transition hover:bg-white/15 sm:!text-[13px]"
          >
            Read Review
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[40px] items-center justify-center rounded-lg bg-gradient-to-r from-[#e7b942] to-[#f5d878] px-2 text-center !text-[12px] font-black !text-[#102747] !no-underline transition hover:brightness-105 sm:!text-[13px]"
            >
              Open Account
            </a>
          )}

        </div>

      </div>

      <div className="border-t border-white/10 px-3.5 py-2 text-center text-[9px] leading-[18px] text-slate-300 sm:px-5 sm:text-[10px]">
        Broker Alarab may receive compensation through referral links. Leveraged trading involves the risk of capital loss.
      </div>

    </aside>
  );
}

export default async function DojiCandlestickEnglishPage() {
  const featuredArticleBroker = await getArticleFeaturedBroker();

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
            The{" "}
            <Strong>doji candlestick pattern</Strong>{" "}
            is one of the most recognisable
            formations in Japanese candlestick
            analysis. It develops when an
            asset's opening and closing prices
            are nearly identical, creating
            a very small or almost nonexistent
            real body.
          </Paragraph>

          <Paragraph>
            Although a doji is frequently
            associated with market indecision
            and potential trend reversals,
            its appearance does not automatically
            mean that an existing trend is
            about to end.
          </Paragraph>

          <Paragraph>
            The same doji candle can carry
            different implications depending
            on whether it appears after
            a strong rally, following a
            sustained decline, near an important
            technical level or within a
            sideways trading range.
          </Paragraph>

          <Paragraph>
            This illustrated guide from
            Broker Alarab explains the five
            main types of doji candlesticks,
            how they form, what their shadows
            reveal about price behaviour,
            and how market context affects
            their interpretation.
          </Paragraph>

          <DojiOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-doji"
        eyebrow="Candlestick Chart Fundamentals"
        title="What Is a Doji Candlestick Pattern?"
      >
        <Paragraph>
          A doji is a single-candle formation
          characterised by an opening price
          that is identical or extremely
          close to its closing price.
          The real body is therefore very
          small relative to the overall
          trading range.
        </Paragraph>

        <Paragraph>
          A financial asset may experience
          considerable price fluctuations
          during the candle's time period
          before returning close to its
          original opening level.
        </Paragraph>

        <DojiAnatomy />

        <Paragraph>
          The upper and lower shadows,
          also called wicks, reveal the
          highest and lowest prices reached
          during the period.
        </Paragraph>

        <Paragraph>
          Their length and position help
          distinguish between different
          doji formations.
        </Paragraph>

        <Note
          title="Does a Doji Require Identical Opening and Closing Prices?"
          tone="blue"
        >
          Not necessarily. Many technical
          analysis methods also classify
          candles with exceptionally small
          real bodies as doji patterns.
          There is no universal body-to-range
          threshold used by every analyst
          or charting platform.
        </Note>

        <Paragraph>
          Understanding these formations
          provides a foundation for learning{" "}
          <ArticleLink href={LINKS.technical}>
            technical analysis
          </ArticleLink>{" "}
          and interpreting price action
          across financial markets.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="doji-formation"
        eyebrow="Understanding Price Behaviour"
        title="How Does a Doji Candle Form?"
      >
        <Paragraph>
          Consider a trading period in
          which an asset initially rises,
          subsequently falls and ultimately
          returns close to its opening
          level before the candle closes.
        </Paragraph>

        <DojiFormation />

        <Paragraph>
          Despite the price movement
          that occurred during the period,
          the final difference between
          the opening and closing prices
          remains relatively small.
        </Paragraph>

        <Paragraph>
          This illustrates why a doji
          can appear during periods of
          substantial market volatility.
          A small real body does not
          necessarily mean that the market
          experienced limited price movement.
        </Paragraph>

        <SubHeading>
          What Does a Doji Tell Traders About Market Sentiment?
        </SubHeading>

        <Paragraph>
          A doji indicates that price
          failed to establish substantial
          net progress in either direction
          between the opening and closing
          of the period.
        </Paragraph>

        <Paragraph>
          This can reflect indecision,
          temporary consolidation or rejection
          of particular price levels.
          However, the pattern does not
          prove that buying and selling
          volumes were equal or reveal
          the precise sequence of trades.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="doji-types"
        eyebrow="Japanese Candlestick Formations"
        title="The Five Types of Doji Candlestick Patterns"
      >
        <Paragraph>
          Doji candlesticks are classified
          into several recognisable formations
          based on the length of their
          shadows and the location of the
          opening and closing prices within
          the candle's range.
        </Paragraph>

        <DojiTypes />

        <SubHeading>
          1. Standard Doji
        </SubHeading>

        <Paragraph>
          The standard doji is the classic
          cross-shaped candle. It typically
          has moderate upper and lower
          shadows and an extremely small
          real body.
        </Paragraph>

        <Paragraph>
          It represents a period in which
          price closes near its starting
          point and may suggest a temporary
          pause in directional market
          behaviour.
        </Paragraph>

        <SubHeading>
          2. Long-Legged Doji
        </SubHeading>

        <Paragraph>
          A long-legged doji contains
          relatively long upper and lower
          shadows, demonstrating that
          price moved substantially in
          both directions during the
          period.
        </Paragraph>

        <Paragraph>
          Despite the wide trading range,
          price eventually closes near
          its opening level. This pattern
          can reflect elevated volatility
          combined with limited directional
          conviction.
        </Paragraph>

        <SubHeading>
          3. Dragonfly Doji
        </SubHeading>

        <Paragraph>
          The dragonfly doji resembles
          the letter T. Its opening and
          closing prices are close to the
          high of the candle, while a
          long lower shadow extends
          beneath the body.
        </Paragraph>

        <Paragraph>
          This formation indicates that
          price traded at significantly
          lower levels before recovering.
          When it develops after a decline
          or near support, analysts may
          interpret it as a potential
          warning that bearish momentum
          is weakening.
        </Paragraph>

        <SubHeading>
          4. Gravestone Doji
        </SubHeading>

        <Paragraph>
          A gravestone doji resembles
          an inverted T. It forms when
          the opening and closing prices
          are close to the low, accompanied
          by a long upper shadow.
        </Paragraph>

        <Paragraph>
          The formation demonstrates that
          price reached higher levels but
          failed to maintain those gains
          before closing. It may be
          particularly relevant near
          resistance or after a sustained
          uptrend.
        </Paragraph>

        <SubHeading>
          5. Four-Price Doji
        </SubHeading>

        <Paragraph>
          The four-price doji occurs when
          the open, high, low and close
          are identical.
        </Paragraph>

        <Paragraph>
          It appears as a short horizontal
          line without meaningful shadows
          and can occur during unusually
          inactive trading periods.
          It provides little directional
          information on its own.
        </Paragraph>

        <DojiTypesTable />
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="doji-uptrend"
        eyebrow="Potential Bearish Interpretation"
        title="What Does a Doji After an Uptrend Mean?"
      >
        <Paragraph>
          A doji appearing after a sequence
          of higher highs and higher lows
          may indicate that the market's
          upward progress has temporarily
          stalled.
        </Paragraph>

        <Paragraph>
          If the candle develops at an
          important resistance level,
          technical analysts may examine
          whether it reflects weakening
          bullish momentum or a rejection
          of higher prices.
        </Paragraph>

        <UptrendExample />

        <Paragraph>
          In this illustrative scenario,
          the subsequent price decline
          provides additional evidence that
          upward momentum may have weakened.
          However, the doji itself does
          not establish that a market
          top has formed.
        </Paragraph>

        <Paragraph>
          Momentum concepts such as{" "}
          <ArticleLink href={LINKS.divergence}>
            bearish divergence
          </ArticleLink>{" "}
          can provide additional context
          when examining whether momentum
          continues to support rising prices.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="doji-downtrend"
        eyebrow="Potential Bullish Interpretation"
        title="What Does a Doji After a Downtrend Mean?"
      >
        <Paragraph>
          When a doji follows a sustained
          price decline, it may reflect
          reduced downward momentum or
          temporary rejection of lower
          price levels.
        </Paragraph>

        <DowntrendExample />

        <Paragraph>
          A long lower shadow may be
          especially relevant when price
          has tested an established
          support area before recovering
          near its opening level.
        </Paragraph>

        <Paragraph>
          Nevertheless, the surrounding
          price structure remains important.
          A temporary recovery may be
          followed by renewed selling
          pressure and continuation of
          the original downtrend.
        </Paragraph>

        <Paragraph>
          This is why the term bullish
          doji is best understood as
          a contextual interpretation
          rather than an inherently
          bullish candle formation.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="doji-sideways"
        eyebrow="Range-Bound Price Action"
        title="What Does a Doji Mean in a Sideways Market?"
      >
        <Paragraph>
          When an asset trades within an
          established range, temporary
          indecision is already a common
          characteristic of its price
          behaviour.
        </Paragraph>

        <SidewaysExample />

        <Paragraph>
          A doji forming in the middle
          of a sideways range may therefore
          provide relatively little additional
          information about future direction.
        </Paragraph>

        <Paragraph>
          Its interpretation may become
          more relevant near the boundaries
          of the range, where price
          behaviour can reveal whether
          the market is rejecting or
          moving beyond an established
          technical level.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="support-resistance"
        eyebrow="Technical Price Levels"
        title="Doji Candlestick Patterns at Support and Resistance"
      >
        <Paragraph>
          The location of a doji is
          often more informative than
          its shape in isolation.
          A candle that forms near an
          established technical level
          may have different implications
          from an identical candle in
          the middle of a trend.
        </Paragraph>

        <SupportResistanceExamples />

        <Paragraph>
          Support and resistance levels
          can be assessed alongside
          previous swing highs and lows,
          chart structures and{" "}
          <ArticleLink href={LINKS.supplyDemand}>
            supply and demand zones
          </ArticleLink>.
        </Paragraph>

        <Note
          title="Support and Resistance Are Not Guaranteed Barriers"
          tone="blue"
        >
          Price may repeatedly test a
          technical level before breaking
          through it. A doji near
          support or resistance is not
          conclusive evidence that the
          level will hold.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="candle-comparison"
        eyebrow="Comparing Japanese Candlesticks"
        title="Doji vs. Hammer vs. Spinning Top: What Is the Difference?"
      >
        <Paragraph>
          Doji, hammer and spinning top
          candles can appear visually
          similar because they often
          have relatively small real bodies.
          Their differences become clearer
          when examining the size and
          location of the body and the
          relative length of their wicks.
        </Paragraph>

        <CandleComparison />

        <SubHeading>
          Doji vs. Hammer
        </SubHeading>

        <Paragraph>
          A hammer generally has a small
          but visible real body near the
          upper end of its range, together
          with a long lower shadow.
          It is typically interpreted
          within the context of a
          preceding decline.
        </Paragraph>

        <Paragraph>
          A dragonfly doji can resemble
          a hammer, but its opening and
          closing prices are almost
          identical.
        </Paragraph>

        <SubHeading>
          Doji vs. Spinning Top
        </SubHeading>

        <Paragraph>
          A spinning top has a relatively
          small real body and shadows
          on both sides. The body is
          normally more pronounced than
          the nearly absent body of
          a doji.
        </Paragraph>

        <Paragraph>
          Classification near these
          boundaries may vary between
          technical analysis platforms,
          particularly when they use
          different quantitative definitions.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleFeaturedBroker broker={featuredArticleBroker} />

      <ArticleSection
        id="confirmation"
        eyebrow="Confirmation and Price Action"
        title="How Do Traders Confirm a Doji Candlestick Pattern?"
      >
        <Paragraph>
          Confirmation refers to examining
          subsequent price behaviour for
          additional evidence supporting
          a particular interpretation
          of the doji.
        </Paragraph>

        <Paragraph>
          A completed doji establishes
          an observable price range
          through its high and low.
          Subsequent movement beyond
          these levels may help distinguish
          between a temporary pause and
          a possible change in direction.
        </Paragraph>

        <ConfirmationExamples />

        <Paragraph>
          In the first example, price
          declines following the doji.
          In the second, the previous
          uptrend resumes. Both scenarios
          begin with market indecision,
          yet their outcomes are different.
        </Paragraph>

        <Paragraph>
          Confirmation is also an important
          concept when interpreting larger
          chart formations, including
          the{" "}
          <ArticleLink href={LINKS.headShoulders}>
            head and shoulders pattern
          </ArticleLink>
          , although those formations have
          different structural requirements.
        </Paragraph>

        <Note
          title="Confirmation Is Not a Guarantee"
          tone="amber"
        >
          Subsequent candle movement can
          strengthen a technical interpretation,
          but false breakouts, unexpected
          news and changing market conditions
          can invalidate an apparent signal.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="timeframes"
        eyebrow="Trading Timeframes"
        title="What Is the Best Timeframe for Doji Candlestick Patterns?"
      >
        <Paragraph>
          Doji patterns can develop across
          all candlestick chart timeframes,
          from one-minute intraday charts
          to daily, weekly and monthly charts.
        </Paragraph>

        <TimeframesTable />

        <Paragraph>
          A five-minute doji describes
          price behaviour over five
          minutes, while a daily doji
          summarises the relationship
          between the opening and closing
          prices of a full daily candle.
        </Paragraph>

        <Paragraph>
          Shorter timeframes may contain
          more temporary price fluctuations,
          while longer timeframes provide
          broader market context. However,
          neither timeframe guarantees
          a more accurate interpretation
          of future prices.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="indicators"
        eyebrow="Technical Analysis Tools"
        title="Combining Doji Candlesticks with Technical Indicators"
      >
        <Paragraph>
          Technical indicators can provide
          additional information about
          momentum, volatility and the
          broader price structure surrounding
          a doji pattern.
        </Paragraph>

        <IndicatorCards />

        <Paragraph>
          The role of each analytical
          tool should be understood
          separately. ATR measures volatility,
          while momentum indicators can
          provide information about the
          strength of recent price movements.
        </Paragraph>

        <Paragraph>
          Agreement between several
          indicators does not necessarily
          represent several independent
          signals, because many indicators
          are calculated from the same
          underlying price data.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="practical-example"
        eyebrow="Practical Forex Example"
        title="How to Identify a Doji Candlestick Using OHLC Prices"
      >
        <Paragraph>
          The opening, high, low and
          closing prices of a candle,
          collectively known as OHLC
          data, can be used to measure
          the relationship between its
          real body and total range.
        </Paragraph>

        <Paragraph>
          Suppose an hourly EUR/USD
          candle records the following
          hypothetical prices.
        </Paragraph>

        <PracticalExample />

        <Paragraph>
          The difference between the
          opening and closing prices is
          one pip, while the complete
          high-to-low range is 40 pips.
          The real body therefore represents
          just 2.5% of the candle's
          total range.
        </Paragraph>

        <Paragraph>
          This illustrates a candle
          with a very small real body
          relative to its overall range.
          It remains important to assess
          the surrounding trend rather
          than interpreting the ratio
          as a directional trading signal.
        </Paragraph>

        <Paragraph>
          For more information about
          currency pair specifications,
          price movements and trading
          costs, see our guide on{" "}
          <ArticleLink href={LINKS.eurusd}>
            how to trade EUR/USD
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Trading Risks and Limitations"
        title="Common Mistakes When Trading Doji Candlestick Patterns"
      >
        <CommonMistakes />

        <SubHeading>
          Doji Patterns During Economic News
        </SubHeading>

        <Paragraph>
          Important economic announcements
          can generate rapid price changes
          in both directions, potentially
          producing candles with long
          shadows and relatively small
          real bodies.
        </Paragraph>

        <Paragraph>
          These formations should be
          understood within the broader
          economic context. The{" "}
          <ArticleLink href={LINKS.economicCalendar}>
            economic calendar
          </ArticleLink>{" "}
          helps identify scheduled events
          that may contribute to elevated
          volatility.
        </Paragraph>

        <Paragraph>
          Understanding{" "}
          <ArticleLink href={LINKS.fundamental}>
            fundamental analysis
          </ArticleLink>{" "}
          can also provide context that
          is not visible from the candle
          itself.
        </Paragraph>

        <Paragraph>
          Furthermore, wider spreads,
          increased{" "}
          <ArticleLink href={LINKS.slippage}>
            forex slippage
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink href={LINKS.gaps}>
            price gaps
          </ArticleLink>{" "}
          may affect execution outcomes
          during volatile market conditions.
        </Paragraph>

        <Paragraph>
          Technical pattern recognition
          and{" "}
          <ArticleLink href={LINKS.risk}>
            forex risk and money management
          </ArticleLink>{" "}
          are separate aspects of market
          participation. Correctly identifying
          a candle does not guarantee
          a profitable trading outcome.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="Key Takeaways"
        title="Is the Doji a Reliable Reversal Candlestick Pattern?"
      >
        <Paragraph>
          A doji is a useful visual
          representation of a period
          in which price has made
          relatively little net progress
          between the open and the close.
        </Paragraph>

        <Paragraph>
          Its value comes from interpreting
          this behaviour within the surrounding
          market structure rather than
          assigning an automatic bullish
          or bearish direction to the
          candle itself.
        </Paragraph>

        <Panel
          title="Key Takeaways About Doji Candlestick Patterns"
          icon={<ShieldCheck size={22} />}
        >
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <BulletList
              items={[
                "A doji forms when the opening and closing prices are nearly identical relative to the candle's range.",
                "Different doji types are distinguished by their shadows and body position.",
                "A doji can indicate temporary indecision or rejection of certain price levels.",
                "The previous trend and nearby support or resistance provide important context.",
                "Both trend reversals and trend continuations are possible after a doji.",
                "There is no universally applicable success rate for doji candlestick patterns.",
              ]}
            />
          </div>
        </Panel>

        <Paragraph>
          Understanding these limitations
          helps distinguish meaningful
          contextual analysis from the
          assumption that a single
          candlestick can reliably predict
          the market's next move.
        </Paragraph>

        <RelatedResources />
      </ArticleSection>

      {/* =====================================================
          REFERENCES
      ===================================================== */}

      <SourcesPanel />

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Questions and Answers"
        title="Frequently Asked Questions About Doji Candlestick Patterns"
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
          This article provides general
          educational information about
          candlestick patterns and technical
          analysis. It does not provide
          recommendations to buy or sell
          financial instruments. All price
          examples and illustrated charts
          are hypothetical. Forex, CFDs
          and other leveraged financial
          instruments involve significant
          risk and may result in the loss
          of part or all of the capital
          invested. In certain circumstances,
          losses may exceed the initial
          deposit, depending on applicable
          account protections and trading
          conditions.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}