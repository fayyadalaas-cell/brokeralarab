import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  ArrowRight,
  ExternalLink,
  Scale,
  Target,
  Layers3,
  Activity,
  ShieldCheck,
  AlertTriangle,
  Clock3,
  BookOpen,
  CheckCircle2,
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

const SLUG = "morning-star-evening-star-patterns";

const CATEGORY = "Trading Education";

const CATEGORY_HREF = "/en/learn-trading";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Morning Star and Evening Star Candlestick Patterns",

  shortTitle: "Morning Star and Evening Star",

  seoTitle: "Morning Star and Evening Star Patterns Explained",

  description:
    "Learn how Morning Star and Evening Star candlestick patterns form, how to identify bullish and bearish reversals, and how to confirm their signals with illustrated trading examples.",

  subcategory: CATEGORY,

  articleType: "Candlestick Patterns and Technical Analysis",

  author: "Broker Alarab Editorial Team",

  published: "2027-01-01",

  modified: "2027-01-01",

  heroAlt:
    "Bullish Morning Star and bearish Evening Star three-candle reversal patterns on a financial trading chart",

  heroCaption:
    "The Morning Star and Evening Star are opposing three-candle formations that may indicate a potential change in market direction.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  candlesticks: "/en/articles/how-to-read-candlestick-charts",
  technical: "/en/articles/what-is-technical-analysis",
  fundamental: "/en/articles/what-is-fundamental-analysis",

  doji: "/en/articles/doji-candlestick-pattern",
  hammer: "/en/articles/hammer-candlestick-pattern",
  hangingMan: "/en/articles/hanging-man-candlestick-pattern",
  invertedHammer: "/en/articles/inverted-hammer-candlestick-pattern",
  shootingStar: "/en/articles/shooting-star-candlestick-pattern",

  gaps: "/en/articles/price-gaps-trading",
  divergence: "/en/articles/divergence-in-trading",
  macd: "/en/articles/macd-indicator",
  atr: "/en/articles/atr-indicator",
  fibonacci: "/en/articles/fibonacci-trading-levels",
  headShoulders: "/en/articles/head-and-shoulders-pattern",

  risk: "/en/articles/forex-risk-money-management",
  pip: "/en/articles/what-is-pip-in-forex",
  eurusd: "/en/articles/how-to-trade-eurusd",
  gold: "/en/articles/gold-trading-for-beginners",
  spread: "/en/articles/fixed-vs-variable-spread",
  slippage: "/en/articles/forex-slippage",
  leverage: "/en/articles/high-leverage-trading-risks",

  calendar: "/en/tools/economic-calendar",
  riskCalculator: "/en/tools/risk-calculator",
  technicalSnapshot: "/en/technical-analysis",
  equiti: "/en/brokers/equiti",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "TradingView – Morning Star Candlestick Pattern",
    url: "https://www.tradingview.com/support/solutions/43000583787-morning-star-bullish/",
  },
  {
    title: "TradingView – Evening Star Candlestick Pattern",
    url: "https://www.tradingview.com/support/solutions/43000583772-evening-star-bearish/",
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
    "Morning Star Candlestick",
    "Evening Star Candlestick",
    "Candlestick Patterns",
    "Technical Analysis",
    "Bullish Reversal",
    "Bearish Reversal",
    "Price Action",
    "Trading Education",
  ],

  keywords: [
    "morning star candlestick pattern",
    "evening star candlestick pattern",
    "morning star and evening star",
    "morning star pattern in trading",
    "evening star pattern in trading",
    "bullish morning star",
    "bearish evening star",
    "morning doji star",
    "evening doji star",
    "three candle reversal patterns",
    "morning star forex pattern",
    "evening star forex pattern",
    "morning star confirmation",
    "evening star confirmation",
    "morning star vs evening star",
    "candlestick reversal patterns",
    "how to identify morning star",
    "how to identify evening star",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Morning Star Candlestick Pattern",
    },
    {
      "@type": "Thing",
      name: "Evening Star Candlestick Pattern",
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
      name: "Trend Reversal",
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
    id: "morning-star",
    label: "What Is a Morning Star Pattern?",
  },
  {
    id: "evening-star",
    label: "What Is an Evening Star Pattern?",
  },
  {
    id: "pattern-comparison",
    label: "Morning Star vs. Evening Star",
  },
  {
    id: "pattern-psychology",
    label: "The Psychology Behind the Patterns",
  },
  {
    id: "midpoint-rule",
    label: "The 50% Midpoint Rule",
  },
  {
    id: "price-gaps",
    label: "Are Price Gaps Required?",
  },
  {
    id: "doji-star-patterns",
    label: "Morning and Evening Doji Stars",
  },
  {
    id: "pattern-confirmation",
    label: "How to Confirm the Patterns",
  },
  {
    id: "practical-examples",
    label: "Practical Trading Examples",
  },
  {
    id: "pattern-failure",
    label: "When the Patterns Fail",
  },
  {
    id: "timeframes",
    label: "Understanding Different Timeframes",
  },
  {
    id: "other-patterns",
    label: "Comparison with Other Candlestick Patterns",
  },
  {
    id: "common-mistakes",
    label: "Common Trading Mistakes",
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
        <span className="flex shrink-0 items-center text-[#e1b95c]">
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
            className="mt-1 shrink-0 text-[#176ac8]"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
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

/* =========================================================
   RESPONSIVE TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  minWidth = 560,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="hidden overflow-x-auto md:block">
        <table
          dir="ltr"
          style={{ minWidth }}
          className="!m-0 w-full border-collapse text-[13px] leading-6 lg:text-[14px]"
        >
          <thead>
            <tr className="bg-[#e8eef6]">
              {headers.map((header, index) => (
                <th
                  key={index}
                  scope="col"
                  className={`border-b border-slate-200 px-4 py-4 font-bold text-[#102747] ${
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
                className={
                  rowIndex % 2 === 0
                    ? "bg-white"
                    : "bg-slate-50"
                }
              >
                {row.map((cell, index) => (
                  <td
                    key={index}
                    className={`border-b border-slate-200 px-4 py-4 align-middle ${
                      index === 0
                        ? "!text-left font-semibold text-[#102747]"
                        : "!text-center text-slate-700"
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
            className="p-3.5"
          >
            <div className="mb-3 font-bold text-[#102747]">
              {row[0]}
            </div>

            <div className="space-y-2.5">
              {row.slice(1).map((cell, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-3 text-[12px] leading-6"
                >
                  <span className="max-w-[43%] text-slate-500">
                    {headers[index + 1]}
                  </span>

                  <span className="min-w-0 flex-1 text-right font-medium text-slate-700">
                    {cell}
                  </span>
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
   CANDLESTICK DATA
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type PatternType = "morning" | "evening";

const MORNING_CLASSIC: Candle[] = [
  { open: 67, high: 70, low: 39, close: 42 },
  { open: 35, high: 40, low: 28, close: 37 },
  { open: 43, high: 67, low: 40, close: 64 },
];

const EVENING_CLASSIC: Candle[] = [
  { open: 51, high: 81, low: 48, close: 78 },
  { open: 85, high: 93, low: 82, close: 83 },
  { open: 77, high: 80, low: 52, close: 55 },
];

const MORNING_CONTINUOUS: Candle[] = [
  { open: 67, high: 70, low: 39, close: 42 },
  { open: 42, high: 45, low: 28, close: 40 },
  { open: 40, high: 67, low: 36, close: 64 },
];

const EVENING_CONTINUOUS: Candle[] = [
  { open: 51, high: 81, low: 48, close: 78 },
  { open: 78, high: 93, low: 75, close: 80 },
  { open: 80, high: 82, low: 52, close: 55 },
];

const MORNING_DOJI: Candle[] = [
  MORNING_CLASSIC[0],
  { open: 35, high: 40, low: 28, close: 35 },
  MORNING_CLASSIC[2],
];

const EVENING_DOJI: Candle[] = [
  EVENING_CLASSIC[0],
  { open: 85, high: 93, low: 82, close: 85 },
  EVENING_CLASSIC[2],
];

/* =========================================================
   CANDLESTICK SVG CHART
========================================================= */

function CandlestickChart({
  candles,
  label,
  highlightStart = 0,
  highlightEnd = 2,
  showMidpoint = false,
  level,
  levelLabel,
}: {
  candles: Candle[];
  label: string;
  highlightStart?: number;
  highlightEnd?: number;
  showMidpoint?: boolean;
  level?: number;
  levelLabel?: string;
}) {
  const width = 620;
  const height = 330;

  const left = 38;
  const right = 32;
  const top = 35;
  const bottom = 40;

  const values = candles.flatMap((candle) => [
    candle.high,
    candle.low,
  ]);

  const max = Math.max(...values, level ?? -Infinity) + 10;
  const min = Math.min(...values, level ?? Infinity) - 10;

  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;

  const step = plotWidth / candles.length;

  const bodyWidth = Math.min(44, step * 0.45);

  const y = (price: number) =>
    top + ((max - price) / (max - min)) * plotHeight;

  const x = (index: number) =>
    left + step * (index + 0.5);

  const first = candles[highlightStart];

  const midpoint = first
    ? (first.open + first.close) / 2
    : 0;

  return (
    <svg
      viewBox="0 0 620 330"
      direction="ltr"
      role="img"
      aria-label={label}
      className="block h-auto w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{label}</title>

      <rect
        x="1"
        y="1"
        width="618"
        height="328"
        rx="14"
        fill="#ffffff"
        stroke="#dce5ed"
      />

      {Array.from({ length: 6 }, (_, index) => {
        const gridY =
          top + (plotHeight / 5) * index;

        return (
          <line
            key={index}
            x1={left}
            x2={width - right}
            y1={gridY}
            y2={gridY}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        );
      })}

      <rect
        x={x(highlightStart) - step * 0.47}
        y="20"
        width={
          step *
          (highlightEnd - highlightStart + 0.94)
        }
        height="273"
        rx="9"
        fill="#eaf3fc"
        fillOpacity="0.8"
        stroke="#b6d3ee"
        strokeDasharray="5 4"
      />

      {showMidpoint && first && (
        <g>
          <line
            x1={x(highlightStart) - bodyWidth / 2}
            x2={width - right}
            y1={y(midpoint)}
            y2={y(midpoint)}
            stroke="#b88d37"
            strokeWidth="2"
            strokeDasharray="7 5"
          />

          <text
            x={width - right}
            y={y(midpoint) - 8}
            textAnchor="end"
            fill="#926a22"
            fontSize="13"
            fontWeight="700"
          >
            50% midpoint
          </text>
        </g>
      )}

      {typeof level === "number" && (
        <g>
          <line
            x1={left}
            x2={width - right}
            y1={y(level)}
            y2={y(level)}
            stroke="#176ac8"
            strokeWidth="2"
            strokeDasharray="6 5"
          />

          <text
            x={width - right}
            y={y(level) - 8}
            textAnchor="end"
            fill="#176ac8"
            fontSize="13"
            fontWeight="700"
          >
            {levelLabel || "Reference level"}
          </text>
        </g>
      )}

      {candles.map((candle, index) => {
        const bullish = candle.close > candle.open;
        const doji = candle.close === candle.open;

        const color = doji
          ? "#b88d37"
          : bullish
            ? "#059669"
            : "#dc3545";

        const bodyTop = Math.min(
          y(candle.open),
          y(candle.close)
        );

        const bodyHeight = Math.max(
          Math.abs(y(candle.open) - y(candle.close)),
          4
        );

        return (
          <g key={index}>
            <line
              x1={x(index)}
              x2={x(index)}
              y1={y(candle.high)}
              y2={y(candle.low)}
              stroke={color}
              strokeWidth="3"
              strokeLinecap="round"
            />

            <rect
              x={x(index) - bodyWidth / 2}
              y={bodyTop}
              width={bodyWidth}
              height={bodyHeight}
              rx="2"
              fill={color}
            />

            {index >= highlightStart &&
              index <= highlightEnd && (
                <text
                  x={x(index)}
                  y="316"
                  textAnchor="middle"
                  fill="#102747"
                  fontSize="14"
                  fontWeight="700"
                >
                  {index - highlightStart + 1}
                </text>
              )}
          </g>
        );
      })}
    </svg>
  );
}

/* =========================================================
   PATTERN COMPARISON CARDS
========================================================= */

function PatternCard({
  type,
  doji = false,
  continuous = false,
}: {
  type: PatternType;
  doji?: boolean;
  continuous?: boolean;
}) {
  const morning = type === "morning";

  const candles = morning
    ? doji
      ? MORNING_DOJI
      : continuous
        ? MORNING_CONTINUOUS
        : MORNING_CLASSIC
    : doji
      ? EVENING_DOJI
      : continuous
        ? EVENING_CONTINUOUS
        : EVENING_CLASSIC;

  const title = morning
    ? doji
      ? "Morning Doji Star"
      : "Morning Star"
    : doji
      ? "Evening Doji Star"
      : "Evening Star";

  return (
    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 p-3.5 sm:p-4">
        <div
          className={`flex items-center gap-2 font-bold ${
            morning
              ? "text-emerald-700"
              : "text-red-600"
          }`}
        >
          {morning ? (
            <TrendingUp size={19} className="shrink-0" />
          ) : (
            <TrendingDown size={19} className="shrink-0" />
          )}

          {title}
        </div>

        <div className="mt-1 text-xs text-slate-500">
          {morning
            ? "Potential bullish reversal"
            : "Potential bearish reversal"}
        </div>
      </div>

      <div className="p-3">
        <CandlestickChart
          candles={candles}
          label={`${title} three-candle formation`}
          showMidpoint
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="rounded-lg bg-slate-50 p-3 text-[13px] leading-6 text-slate-700">
          <div className="mb-1 font-bold text-[#102747]">
            Previous trend
          </div>

          {morning ? "Downtrend" : "Uptrend"}
        </div>

        <div
          className={`mt-auto rounded-lg p-3 text-[13px] leading-6 ${
            morning
              ? "bg-emerald-50 text-emerald-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          <div className="mb-1 font-bold">
            What it suggests
          </div>

          {morning
            ? "Selling pressure may be weakening as buyers regain control."
            : "Buying pressure may be weakening as sellers regain control."}
        </div>
      </div>
    </div>
  );
}

function PatternComparison() {
  return (
    <Panel
      title="Morning Star and Evening Star at a Glance"
      icon={<ChartCandlestick size={21} />}
      footnote="Illustrative candlesticks showing classical pattern structures. Neither formation guarantees a reversal."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        <PatternCard type="morning" />
        <PatternCard type="evening" />
      </div>
    </Panel>
  );
}

/* =========================================================
   THREE-CANDLE FORMATION
========================================================= */

function FormationSteps({
  type,
}: {
  type: PatternType;
}) {
  const morning = type === "morning";

  const steps = [
    {
      title: morning
        ? "Bearish first candle"
        : "Bullish first candle",
      description: morning
        ? "A relatively large red body extends the decline and reflects continued selling pressure."
        : "A relatively large green body extends the rally and reflects continued buying pressure.",
      color: morning
        ? "bg-red-50 text-red-700"
        : "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Small-bodied middle candle",
      description:
        "Price movement loses momentum. The real body becomes noticeably smaller than that of the first candle.",
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: morning
        ? "Bullish third candle"
        : "Bearish third candle",
      description: morning
        ? "Buyers push prices higher, ideally closing above the midpoint of the first candle's body."
        : "Sellers push prices lower, ideally closing below the midpoint of the first candle's body.",
      color: morning
        ? "bg-emerald-50 text-emerald-700"
        : "bg-red-50 text-red-700",
    },
  ];

  return (
    <div className="my-4 grid items-stretch gap-3 md:grid-cols-3">
      {steps.map((step, index) => (
        <div
          key={step.title}
          className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
        >
          <div className="flex items-start gap-2.5">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${step.color}`}
            >
              {index + 1}
            </span>

            <div className="flex min-h-8 items-center text-[13px] font-bold leading-6 text-[#102747] sm:text-[14px]">
              {step.title}
            </div>
          </div>

          <div className="mt-3 text-[13px] leading-7 text-slate-600">
            {step.description}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   TREND CONTEXT CHARTS
========================================================= */

function TrendContextChart({
  type,
  failed = false,
}: {
  type: PatternType;
  failed?: boolean;
}) {
  const morning = type === "morning";

  const before: Candle[] = morning
    ? [
        { open: 100, high: 104, low: 87, close: 90 },
        { open: 90, high: 93, low: 74, close: 78 },
        { open: 78, high: 81, low: 63, close: 67 },
      ]
    : [
        { open: 10, high: 27, low: 7, close: 24 },
        { open: 24, high: 41, low: 21, close: 38 },
        { open: 38, high: 54, low: 35, close: 51 },
      ];

  const after: Candle[] = morning
    ? failed
      ? [
          { open: 64, high: 67, low: 34, close: 38 },
          { open: 38, high: 40, low: 15, close: 20 },
        ]
      : [
          { open: 64, high: 78, low: 61, close: 75 },
          { open: 75, high: 92, low: 71, close: 89 },
        ]
    : failed
      ? [
          { open: 55, high: 89, low: 52, close: 86 },
          { open: 86, high: 104, low: 83, close: 100 },
        ]
      : [
          { open: 55, high: 58, low: 37, close: 40 },
          { open: 40, high: 43, low: 19, close: 22 },
        ];

  const candles = [
    ...before,
    ...(morning ? MORNING_CLASSIC : EVENING_CLASSIC),
    ...after,
  ];

  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
      <div className="mb-3 flex items-center gap-2">
        {failed ? (
          <AlertTriangle
            size={18}
            className="shrink-0 text-red-600"
          />
        ) : morning ? (
          <TrendingUp
            size={18}
            className="shrink-0 text-emerald-700"
          />
        ) : (
          <TrendingDown
            size={18}
            className="shrink-0 text-red-600"
          />
        )}

        <div className="text-sm font-bold text-[#102747]">
          {morning ? "Morning Star" : "Evening Star"}

          {failed ? " Failure" : " in Context"}
        </div>
      </div>

      <CandlestickChart
        candles={candles}
        label={`${morning ? "Morning Star" : "Evening Star"} ${failed ? "failed reversal" : "trend reversal"} illustration`}
        highlightStart={3}
        highlightEnd={5}
        level={
          failed
            ? morning
              ? 28
              : 93
            : undefined
        }
        levelLabel={
          morning ? "Pattern low" : "Pattern high"
        }
      />

      <div className="mt-3 flex-1 rounded-lg bg-slate-50 p-3 text-[13px] leading-6 text-slate-600">
        {failed
          ? morning
            ? "Price falls below the formation's low, invalidating the illustrated bullish reversal."
            : "Price rises above the formation's high, invalidating the illustrated bearish reversal."
          : morning
            ? "A preceding decline is followed by the three-candle pattern and additional bullish follow-through."
            : "A preceding rally is followed by the three-candle pattern and additional bearish follow-through."}
      </div>
    </div>
  );
}

/* =========================================================
   MIDPOINT RULE
========================================================= */

function MidpointRule() {
  return (
    <Panel
      title="How the 50% Midpoint Rule Works"
      icon={<Scale size={21} />}
      footnote="The midpoint is calculated using the opening and closing prices of the first candle, not its full high-to-low range."
    >
      <div className="mb-4 rounded-xl border border-blue-100 bg-[#eaf3fc] p-4 text-center">
        <div className="text-xs font-semibold text-slate-500">
          First candle midpoint
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[16px] font-bold text-[#176ac8] sm:text-xl"
        >
          (Open + Close) ÷ 2
        </div>
      </div>

      <div className="grid items-stretch gap-3 md:grid-cols-2">
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4">
          <div className="flex items-center gap-2 font-bold text-emerald-700">
            <TrendingUp size={18} />
            Morning Star
          </div>

          <div className="mt-3">
            <CandlestickChart
              candles={MORNING_CLASSIC}
              label="Morning Star closing above first candle midpoint"
              showMidpoint
            />
          </div>

          <div className="mt-3">
            <DataTable
              minWidth={240}
              headers={["Measurement", "Value"]}
              rows={[
                ["First candle open", "67"],
                ["First candle close", "42"],
                ["Midpoint", <NumberValue key="m">54.5</NumberValue>],
                ["Third candle close", <NumberValue key="c" color="green">64</NumberValue>],
              ]}
            />
          </div>
        </div>

        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4">
          <div className="flex items-center gap-2 font-bold text-red-600">
            <TrendingDown size={18} />
            Evening Star
          </div>

          <div className="mt-3">
            <CandlestickChart
              candles={EVENING_CLASSIC}
              label="Evening Star closing below first candle midpoint"
              showMidpoint
            />
          </div>

          <div className="mt-3">
            <DataTable
              minWidth={240}
              headers={["Measurement", "Value"]}
              rows={[
                ["First candle open", "51"],
                ["First candle close", "78"],
                ["Midpoint", <NumberValue key="m">64.5</NumberValue>],
                ["Third candle close", <NumberValue key="c" color="red">55</NumberValue>],
              ]}
            />
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FEATURED BROKER
========================================================= */

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

async function getFeaturedBroker():
  Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,rating,real_account_url")
      .eq("slug", "equiti")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[Morning Evening Star Equiti]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[Morning Evening Star Equiti]",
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

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const name =
    broker.name_en || broker.name || "Equiti";

  const accountUrl =
    getSafeExternalUrl(broker.real_account_url);

  return (
    <aside
      dir="ltr"
      aria-label="Featured trading broker"
      className="my-7 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-r from-[#0b1d31] via-[#102747] to-[#174572] shadow-sm sm:my-9"
    >
      <div className="h-[2px] bg-gradient-to-r from-[#b88d37] via-[#f6d979] to-[#e1b95c]" />

      <div className="grid grid-cols-[110px_minmax(0,1fr)] items-center gap-3 p-3 sm:grid-cols-[145px_minmax(0,1fr)_auto] sm:gap-4 sm:p-4 lg:grid-cols-[155px_minmax(0,1fr)_auto]">
        <Link
          href={LINKS.equiti}
          className="flex h-[68px] items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 !no-underline sm:h-[78px] sm:p-2"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${name} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-full !w-full !max-w-full !rounded-none object-contain !scale-[1.6] origin-center"
            />
          ) : (
            <span className="text-sm font-bold text-[#102747]">
              {name}
            </span>
          )}
        </Link>

        <div className="min-w-0 border-l border-white/10 pl-3 sm:border-l-0 sm:pl-0">
          <div className="text-[11px] font-bold leading-5 text-[#f1d78a] sm:text-[14px]">
            Discover This Trading Broker
          </div>

          <div className="mt-1 hidden text-[13px] leading-6 text-slate-200 lg:block">
            Explore trading accounts, platforms and
            available market conditions.
          </div>
        </div>

        <div className="col-span-2 flex min-w-0 gap-2 sm:col-span-1">
          <Link
            href={LINKS.equiti}
            className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 bg-white/5 px-3 text-center !text-[12px] font-bold !text-white !no-underline transition hover:bg-white/10 sm:min-w-[112px] sm:!text-[13px]"
          >
            Read Review

            <ExternalLink
              size={13}
              className="hidden lg:block"
            />
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#e5bd59] to-[#f8db79] px-3 text-center !text-[12px] font-bold !text-[#102747] !no-underline transition hover:brightness-105 sm:min-w-[120px] sm:!text-[13px]"
            >
              Open Account

              <ArrowRight
                size={14}
                className="hidden lg:block"
              />
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2.5 text-center text-[10px] leading-5 text-slate-300 sm:px-4 sm:text-[11px]">
        Broker Alarab may receive compensation through
        referral links. Leveraged trading involves the
        risk of capital loss.
      </div>
    </aside>
  );
}

/* =========================================================
   PRACTICAL PRICE EXAMPLES
========================================================= */

function ForexExample() {
  return (
    <Panel
      title="EUR/USD Morning Star Example"
      icon={<TrendingUp size={21} />}
      footnote="Hypothetical prices provided for educational purposes only."
    >
      <DataTable
        headers={[
          "Candle",
          "Open",
          "High",
          "Low",
          "Close",
        ]}
        rows={[
          [
            "First candle",
            "1.1050",
            "1.1055",
            "1.1005",
            <NumberValue key="a" color="red">
              1.1010
            </NumberValue>,
          ],
          [
            "Second candle",
            "1.1000",
            "1.1005",
            "1.0985",
            "1.1002",
          ],
          [
            "Third candle",
            "1.1012",
            "1.1048",
            "1.1008",
            <NumberValue key="b" color="green">
              1.1045
            </NumberValue>,
          ],
        ]}
      />

      <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          {
            label: "First candle body",
            value: "40 pips",
          },
          {
            label: "Middle candle body",
            value: "2 pips",
          },
          {
            label: "First candle midpoint",
            value: "1.1030",
          },
          {
            label: "Third candle close",
            value: "1.1045",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div className="text-lg font-bold text-[#176ac8] sm:text-xl">
              {item.value}
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-emerald-100 bg-emerald-50 p-3.5 text-[13px] leading-7 text-emerald-800">
        The third candle closes above 1.1030,
        satisfying the illustrated midpoint condition.
        This supports a bullish interpretation without
        guaranteeing that the next price movement will
        be higher.
      </div>
    </Panel>
  );
}

function GoldExample() {
  return (
    <Panel
      title="Gold Evening Star Example"
      icon={<TrendingDown size={21} />}
      footnote="Hypothetical XAU/USD prices in US dollars per troy ounce."
    >
      <DataTable
        headers={[
          "Candle",
          "Open",
          "High",
          "Low",
          "Close",
        ]}
        rows={[
          [
            "First candle",
            "$2,640",
            "$2,665",
            "$2,638",
            <NumberValue key="a" color="green">
              $2,660
            </NumberValue>,
          ],
          [
            "Second candle",
            "$2,664",
            "$2,672",
            "$2,662",
            "$2,665",
          ],
          [
            "Third candle",
            "$2,659",
            "$2,661",
            "$2,642",
            <NumberValue key="b" color="red">
              $2,645
            </NumberValue>,
          ],
        ]}
      />

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <div className="text-[12px] text-slate-500">
            First candle midpoint
          </div>

          <div className="mt-2 text-xl font-bold text-[#176ac8]">
            $2,650
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center">
          <div className="text-[12px] text-red-700">
            Third candle close
          </div>

          <div className="mt-2 text-xl font-bold text-red-700">
            $2,645
          </div>
        </div>
      </div>

      <div className="mt-3 text-[13px] leading-7 text-slate-600">
        The third candle closes $5 below the midpoint
        of the first candle. The pattern may indicate
        fading bullish momentum following the preceding
        advance.
      </div>
    </Panel>
  );
}

function StockExample() {
  return (
    <Panel
      title="Morning Star Example in the Stock Market"
      icon={<Activity size={21} />}
      footnote="Illustrative prices, not observations from a particular listed company."
    >
      <DataTable
        headers={[
          "Trading session",
          "Open",
          "Close",
          "Interpretation",
        ]}
        rows={[
          [
            "Day 1",
            "$100",
            "$90",
            "Strong selling",
          ],
          [
            "Day 2",
            "$87",
            "$88",
            "Selling momentum slows",
          ],
          [
            "Day 3",
            "$90",
            "$97",
            "Buyers recover",
          ],
        ]}
      />

      <div className="mt-3 rounded-lg bg-[#eaf3fc] p-4 text-center">
        <div className="text-xs text-slate-600">
          First candle midpoint
        </div>

        <div className="mt-2 text-lg font-bold text-[#176ac8]">
          ($100 + $90) ÷ 2 = $95
        </div>

        <div className="mt-2 text-[13px] leading-6 text-slate-700">
          The third session closes above the $95
          midpoint, completing the illustrated
          bullish pattern.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   CONFIRMATION CHECKLIST
========================================================= */

function ConfirmationChecklist() {
  const items = [
    {
      icon: <TrendingUp size={19} />,
      title: "A clear preceding trend",
      description:
        "Look for a meaningful decline before a Morning Star or an advance before an Evening Star.",
    },
    {
      icon: <Target size={19} />,
      title: "An important price level",
      description:
        "Support, resistance and established price structure provide context for the reversal.",
    },
    {
      icon: <ChartCandlestick size={19} />,
      title: "A completed third candle",
      description:
        "Assess the formation after the third candle closes rather than during its development.",
    },
    {
      icon: <Activity size={19} />,
      title: "Momentum or volume",
      description:
        "Additional evidence from momentum indicators or relevant volume data may support the interpretation.",
    },
    {
      icon: <Clock3 size={19} />,
      title: "Market conditions",
      description:
        "Consider volatility, liquidity and scheduled economic announcements.",
    },
    {
      icon: <ShieldCheck size={19} />,
      title: "Defined risk and invalidation",
      description:
        "Identify the price level at which the original interpretation would no longer apply.",
    },
  ];

  return (
    <Panel
      title="Six Factors to Check Before Interpreting a Star Pattern"
      icon={<CheckCircle2 size={21} />}
    >
      <div className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="shrink-0 text-[#176ac8]">
                {item.icon}
              </span>

              <div className="text-[13px] font-bold leading-6 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>
            </div>

            <div className="mt-3 text-[13px] leading-7 text-slate-600">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "What is a Morning Star candlestick pattern?",
    answer:
      "A Morning Star is a three-candle bullish reversal formation that typically develops after a decline. It consists of a bearish candle, a smaller middle candle and a bullish candle that recovers a meaningful portion of the first candle's body.",
  },
  {
    question: "What is an Evening Star candlestick pattern?",
    answer:
      "An Evening Star is a three-candle bearish reversal formation that develops after a price advance. It combines a bullish first candle, a small-bodied middle candle and a bearish third candle.",
  },
  {
    question: "What is the difference between Morning Star and Evening Star?",
    answer:
      "The Morning Star suggests a possible bullish reversal after a downtrend, while the Evening Star suggests a possible bearish reversal after an uptrend. Their market context and candle sequences are opposite.",
  },
  {
    question: "Does the middle candle have to be a doji?",
    answer:
      "No. The middle candle may have a relatively small bullish or bearish body. When its opening and closing prices are equal or nearly equal, the formation may be classified as a Morning Doji Star or Evening Doji Star.",
  },
  {
    question: "Can Morning Star and Evening Star patterns appear in forex?",
    answer:
      "Yes. Similar three-candle reversal formations appear in forex markets. Because forex trades almost continuously during the trading week, gaps between candle bodies are less common, so some traders and detection systems use more flexible definitions.",
  },
  {
    question: "Is a price gap required for a Morning Star pattern?",
    answer:
      "The classical definition includes separation between the first and middle candle bodies, with a further gap into the third candle preferred in strict definitions. Some forex and cryptocurrency interpretations relax the gap requirement.",
  },
  {
    question: "How do you confirm a Morning Star pattern?",
    answer:
      "A completed bullish third candle closing above the midpoint of the first candle provides a common structural confirmation. Support, weakening bearish momentum and subsequent bullish price action may provide additional evidence.",
  },
  {
    question: "How do you confirm an Evening Star pattern?",
    answer:
      "A bearish third candle closing below the midpoint of the first candle provides a common structural confirmation. Resistance, weakening bullish momentum and subsequent bearish price action may strengthen the interpretation.",
  },
  {
    question: "What is the best timeframe for Morning Star and Evening Star patterns?",
    answer:
      "There is no universally best timeframe. Both formations can occur on intraday, daily and weekly charts. Their usefulness depends on the market, volatility, trend context and trading approach.",
  },
  {
    question: "What is the success rate of the Morning Star pattern?",
    answer:
      "There is no universal success rate. Results vary according to the market, timeframe, pattern definition, confirmation rules, transaction costs and historical data used in testing.",
  },
  {
    question: "When does a Morning Star or Evening Star pattern fail?",
    answer:
      "A bullish reversal interpretation may be invalidated when price breaks below the pattern's low. A bearish interpretation may be invalidated when price breaks above the pattern's high. The precise invalidation rule depends on the analytical approach.",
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

export default async function MorningEveningStarEnglishPage() {
  const featuredBroker = await getFeaturedBroker();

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
            <Strong>
              Morning Star and Evening Star candlestick patterns
            </Strong>{" "}
            are three-candle reversal formations used in
            technical analysis to identify potential changes
            in market direction.
          </Paragraph>

          <Paragraph>
            A Morning Star develops after a decline and
            may indicate that buyers are beginning to
            regain control. An Evening Star develops
            after an advance and may suggest that selling
            pressure is increasing.
          </Paragraph>

          <Paragraph>
            Unlike single-candle formations, both patterns
            reveal a sequence of changing market behaviour
            across three consecutive candles. Understanding
            this sequence is more useful than simply
            memorising their appearance.
          </Paragraph>

          <Paragraph>
            In this guide, we explain how to identify
            each formation, why the midpoint of the first
            candle matters, how the patterns differ across
            financial markets and what happens when their
            reversal signals fail.
          </Paragraph>

          <PatternComparison />

          <Note title="New to Candlestick Analysis?" tone="blue">
            If you are unfamiliar with candle bodies,
            shadows and opening or closing prices, start
            with our guide on{" "}
            <ArticleLink href={LINKS.candlesticks}>
              how to read Japanese candlestick charts
            </ArticleLink>
            .
          </Note>
        </>
      }
    >
      {/* =================================================
          MORNING STAR
      ================================================= */}

      <ArticleSection
        id="morning-star"
        eyebrow="Bullish Reversal Pattern"
        title="What Is a Morning Star Candlestick Pattern?"
      >
        <Paragraph>
          The Morning Star is a bullish reversal
          formation consisting of three consecutive
          candles following a downward price movement.
          It reflects a transition from strong selling
          pressure to uncertainty and then renewed
          buying activity.
        </Paragraph>

        <Paragraph>
          Its defining characteristic is not simply the
          presence of a small candle between two larger
          ones. The pattern must also be interpreted
          within the context of the preceding decline.
        </Paragraph>

        <FormationSteps type="morning" />

        <Panel
          title="Morning Star Pattern After a Downtrend"
          icon={<TrendingUp size={21} />}
        >
          <TrendContextChart type="morning" />
        </Panel>

        <SubHeading>
          How to Identify a Morning Star
        </SubHeading>

        <BulletList
          items={[
            "Price has experienced a recognisable decline before the formation.",
            "The first candle has a relatively large bearish real body.",
            "The middle candle has a noticeably smaller body.",
            "The third candle is bullish and recovers a meaningful part of the first candle's decline.",
            "A close above the first candle's midpoint meets a commonly used classical condition.",
          ]}
        />

        <Paragraph>
          The middle candle can be bullish, bearish
          or nearly neutral. Its size and location are
          generally more important than its colour.
        </Paragraph>

        <Paragraph>
          A Morning Star near a previously established
          support area may attract particular attention.
          However, support is not an impenetrable barrier,
          and price can continue falling after the
          formation completes.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          EVENING STAR
      ================================================= */}

      <ArticleSection
        id="evening-star"
        eyebrow="Bearish Reversal Pattern"
        title="What Is an Evening Star Candlestick Pattern?"
      >
        <Paragraph>
          The Evening Star is the bearish counterpart
          to the Morning Star. It appears after an upward
          price movement and may indicate that buyers
          are losing momentum as sellers become more
          active.
        </Paragraph>

        <Paragraph>
          The pattern progresses from continued buying
          to a smaller candle representing a pause,
          followed by a bearish candle that pushes
          prices back into the first candle's range.
        </Paragraph>

        <FormationSteps type="evening" />

        <Panel
          title="Evening Star Pattern After an Uptrend"
          icon={<TrendingDown size={21} />}
        >
          <TrendContextChart type="evening" />
        </Panel>

        <SubHeading>
          How to Identify an Evening Star
        </SubHeading>

        <BulletList
          items={[
            "A meaningful upward movement precedes the pattern.",
            "The first candle has a relatively large bullish body.",
            "The second candle has a smaller body, reflecting reduced directional momentum.",
            "The third candle is bearish and reverses a significant portion of the initial advance.",
            "Its close falls below the midpoint of the first candle's real body in the classical formation.",
          ]}
        />

        <Paragraph>
          An Evening Star near resistance may provide
          a useful warning that a rally is becoming
          vulnerable. It does not establish that an
          extended downtrend will necessarily follow.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          COMPARISON
      ================================================= */}

      <ArticleSection
        id="pattern-comparison"
        eyebrow="Side-by-Side Comparison"
        title="Morning Star vs. Evening Star: Key Differences"
      >
        <Paragraph>
          Both formations describe a potential shift
          in control between buyers and sellers, but
          they occur in opposite market conditions.
          Their differences can be understood through
          the preceding trend, the candle sequence and
          the direction of the final candle.
        </Paragraph>

        <Panel
          title="Morning Star vs. Evening Star Comparison"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Characteristic",
              "Morning Star",
              "Evening Star",
            ]}
            rows={[
              [
                "Pattern type",
                <NumberValue key="a" color="green">
                  Bullish reversal
                </NumberValue>,
                <NumberValue key="b" color="red">
                  Bearish reversal
                </NumberValue>,
              ],
              [
                "Previous trend",
                "Downtrend",
                "Uptrend",
              ],
              [
                "First candle",
                "Large bearish body",
                "Large bullish body",
              ],
              [
                "Middle candle",
                "Small real body",
                "Small real body",
              ],
              [
                "Third candle",
                "Bullish",
                "Bearish",
              ],
              [
                "Midpoint condition",
                "Close above midpoint",
                "Close below midpoint",
              ],
              [
                "Relevant price area",
                "Support",
                "Resistance",
              ],
              [
                "Potential invalidation",
                "Break below pattern low",
                "Break above pattern high",
              ],
              [
                "Number of candles",
                "3",
                "3",
              ],
            ]}
          />
        </Panel>

        <Note title="Context Determines the Pattern" tone="blue">
          Three candles resembling a Morning Star inside
          a narrow sideways range do not carry the same
          reversal implications as a Morning Star following
          a sustained decline. The same principle applies
          to the Evening Star.
        </Note>
      </ArticleSection>

      {/* =================================================
          MARKET PSYCHOLOGY
      ================================================= */}

      <ArticleSection
        id="pattern-psychology"
        eyebrow="Price Action and Market Behaviour"
        title="The Psychology Behind Morning and Evening Star Patterns"
      >
        <Paragraph>
          Candlestick patterns represent the outcome of
          interactions between market participants over
          a particular period. Their structure can help
          traders interpret whether directional pressure
          is strengthening or weakening.
        </Paragraph>

        <Panel
          title="How Market Control Changes Across Three Candles"
          icon={<Layers3 size={21} />}
        >
          <div className="grid items-stretch gap-3 md:grid-cols-2">
            <div className="flex flex-col rounded-xl border border-emerald-100 bg-white p-4">
              <div className="flex items-center gap-2 font-bold text-emerald-700">
                <TrendingUp size={18} />
                Morning Star
              </div>

              <div className="mt-4 space-y-2.5">
                {[
                  {
                    title: "Sellers dominate",
                    detail: "Existing downward pressure continues.",
                    style: "bg-red-50 text-red-700",
                  },
                  {
                    title: "Selling momentum slows",
                    detail: "The candle body becomes smaller.",
                    style: "bg-amber-50 text-amber-800",
                  },
                  {
                    title: "Buying pressure returns",
                    detail: "Price recovers into the first candle's body.",
                    style: "bg-emerald-50 text-emerald-700",
                  },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className={`rounded-lg p-3 ${item.style}`}
                  >
                    <div className="text-[13px] font-bold">
                      {index + 1}. {item.title}
                    </div>

                    <div className="mt-1 text-[12px] leading-6">
                      {item.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col rounded-xl border border-red-100 bg-white p-4">
              <div className="flex items-center gap-2 font-bold text-red-600">
                <TrendingDown size={18} />
                Evening Star
              </div>

              <div className="mt-4 space-y-2.5">
                {[
                  {
                    title: "Buyers dominate",
                    detail: "Existing upward pressure continues.",
                    style: "bg-emerald-50 text-emerald-700",
                  },
                  {
                    title: "Buying momentum slows",
                    detail: "Directional conviction appears weaker.",
                    style: "bg-amber-50 text-amber-800",
                  },
                  {
                    title: "Selling pressure increases",
                    detail: "Price reverses into the first candle's body.",
                    style: "bg-red-50 text-red-700",
                  },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className={`rounded-lg p-3 ${item.style}`}
                  >
                    <div className="text-[13px] font-bold">
                      {index + 1}. {item.title}
                    </div>

                    <div className="mt-1 text-[12px] leading-6">
                      {item.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <Paragraph>
          This interpretation explains why the third
          candle is particularly important. A small
          middle candle can indicate a slowdown, but
          slowing momentum alone does not establish that
          the market has reversed.
        </Paragraph>

        <Paragraph>
          Traders studying the relationship between
          prices and momentum may also use{" "}
          <ArticleLink href={LINKS.divergence}>
            bullish and bearish divergence
          </ArticleLink>{" "}
          to look for additional signs of weakening trends.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          MIDPOINT
      ================================================= */}

      <ArticleSection
        id="midpoint-rule"
        eyebrow="Pattern Identification"
        title="The 50% Midpoint Rule Explained"
      >
        <Paragraph>
          One of the most useful ways to evaluate the
          third candle is to compare its closing price
          with the midpoint of the first candle's real
          body.
        </Paragraph>

        <Paragraph>
          For a classical Morning Star, the bullish
          third candle closes above this midpoint.
          For an Evening Star, the bearish third candle
          closes below it.
        </Paragraph>

        <MidpointRule />

        <Paragraph>
          The midpoint rule provides a practical
          distinction between a substantial recovery
          and a minor reaction following the small
          middle candle.
        </Paragraph>

        <SubHeading>
          Does the Third Candle Have to Engulf the First?
        </SubHeading>

        <Paragraph>
          No. The third candle does not need to erase
          the entire movement of the first candle.
          Recovering beyond its midpoint is a commonly
          used classical criterion. A deeper recovery
          may demonstrate greater countertrend pressure,
          but it cannot establish the probability of
          future success by itself.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          PRICE GAPS
      ================================================= */}

      <ArticleSection
        id="price-gaps"
        eyebrow="Classic and Modern Interpretations"
        title="Do Morning Star and Evening Star Patterns Require Gaps?"
      >
        <Paragraph>
          Traditional candlestick definitions were
          developed around markets with distinct trading
          sessions. In these markets, prices can open
          noticeably above or below the previous
          session's closing price.
        </Paragraph>

        <Paragraph>
          In the classical Morning Star, the middle
          candle's body is separated below the first
          candle's body. In the Evening Star, it is
          separated above it. Separation into the
          third candle is also a feature of stricter
          textbook definitions.
        </Paragraph>

        <Paragraph>
          This refers to the relationship between the
          real bodies. The shadows of adjacent candles
          may still overlap.
        </Paragraph>

        <Panel
          title="Classical Gap vs. Continuous-Market Formation"
          icon={<ChartCandlestick size={21} />}
        >
          <div className="grid items-stretch gap-3 sm:grid-cols-2">
            <PatternCard type="morning" />

            <PatternCard
              type="morning"
              continuous
            />

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-center text-[13px] font-medium text-[#102747] sm:col-span-2">
              The first chart illustrates the classical
              Morning Star. The second illustrates a
              similar three-candle reversal sequence
              without body gaps.
            </div>

            <PatternCard type="evening" />

            <PatternCard
              type="evening"
              continuous
            />

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-center text-[13px] font-medium text-[#102747] sm:col-span-2">
              The same distinction applies to
              the Evening Star.
            </div>
          </div>
        </Panel>

        <SubHeading>Forex Markets</SubHeading>

        <Paragraph>
          Forex trades almost continuously across the
          major international sessions during the trading
          week. As a result, gaps between consecutive
          intraday candles are generally less common than
          session-opening gaps in individual stocks.
        </Paragraph>

        <Paragraph>
          Some forex traders therefore recognise
          Morning Star-like and Evening Star-like
          formations without strict gaps, provided the
          candle sequence and surrounding trend remain
          meaningful.
        </Paragraph>

        <SubHeading>Stock Markets</SubHeading>

        <Paragraph>
          Individual stocks may experience overnight
          gaps following earnings announcements, corporate
          developments and changes in investor sentiment.
          This makes classical gap-based formations more
          readily observable on some daily stock charts.
        </Paragraph>

        <SubHeading>Cryptocurrency Markets</SubHeading>

        <Paragraph>
          Cryptocurrency markets generally operate
          continuously, including weekends. Strict
          session-based gap formations are therefore
          less common, although discontinuities can
          occur during liquidity disruptions or on
          particular trading venues.
        </Paragraph>

        <Note title="Pattern Definitions Can Vary" tone="blue">
          Different charting platforms and automated
          detection systems apply different body-size,
          gap and trend filters. A flexible formation
          should not be confused with a strict textbook
          Morning Star or Evening Star. Learn more about{" "}
          <ArticleLink href={LINKS.gaps}>
            price gaps in trading
          </ArticleLink>
          .
        </Note>
      </ArticleSection>

      {/* =================================================
          DOJI VARIANTS
      ================================================= */}

      <ArticleSection
        id="doji-star-patterns"
        eyebrow="Candlestick Pattern Variations"
        title="Morning Doji Star and Evening Doji Star"
      >
        <Paragraph>
          A Morning Doji Star or Evening Doji Star
          develops when the middle candle is a doji,
          meaning its opening and closing prices are
          identical or nearly identical.
        </Paragraph>

        <Paragraph>
          The doji represents a more pronounced
          absence of directional progress during the
          middle period. However, its presence does not
          automatically make the pattern more reliable.
        </Paragraph>

        <Panel
          title="Morning Doji Star vs. Evening Doji Star"
          icon={<ChartCandlestick size={21} />}
        >
          <div className="grid items-stretch gap-3 md:grid-cols-2">
            <PatternCard
              type="morning"
              doji
            />

            <PatternCard
              type="evening"
              doji
            />
          </div>
        </Panel>

        <Paragraph>
          The principal distinction between the
          standard and doji versions is the shape of
          the second candle. Their preceding trend and
          third-candle confirmation requirements remain
          broadly similar.
        </Paragraph>

        <Paragraph>
          For a detailed explanation of standard,
          dragonfly, gravestone and long-legged doji
          candles, see our{" "}
          <ArticleLink href={LINKS.doji}>
            Doji candlestick pattern guide
          </ArticleLink>
          .
        </Paragraph>

        <FeaturedBrokerCard broker={featuredBroker} />
      </ArticleSection>

      {/* =================================================
          CONFIRMATION
      ================================================= */}

      <ArticleSection
        id="pattern-confirmation"
        eyebrow="Trading Confirmation"
        title="How to Confirm Morning Star and Evening Star Patterns"
      >
        <Paragraph>
          A completed three-candle formation provides
          information about recent price behaviour.
          Additional evidence can help determine whether
          the formation is consistent with a potential
          trend reversal or merely a short-lived pause.
        </Paragraph>

        <ConfirmationChecklist />

        <SubHeading>
          1. Support and Resistance
        </SubHeading>

        <Paragraph>
          A Morning Star forming near an established
          support zone may indicate that selling pressure
          is meeting demand. An Evening Star near
          resistance may indicate that buying pressure
          is encountering supply.
        </Paragraph>

        <Paragraph>
          Support and resistance zones are a core
          element of{" "}
          <ArticleLink href={LINKS.technical}>
            technical analysis in trading
          </ArticleLink>
          . Traders may also examine previous swing highs
          and lows, trendlines and{" "}
          <ArticleLink href={LINKS.fibonacci}>
            Fibonacci retracement levels
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          2. RSI and Momentum Divergence
        </SubHeading>

        <Paragraph>
          A Morning Star accompanied by bullish RSI
          divergence may suggest that downward momentum
          was already weakening before the formation.
          An Evening Star accompanied by bearish
          divergence may indicate fading upside momentum.
        </Paragraph>

        <Paragraph>
          Oversold and overbought readings should not,
          however, be interpreted as automatic reversal
          signals.
        </Paragraph>

        <SubHeading>
          3. MACD and Changes in Momentum
        </SubHeading>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.macd}>
            MACD indicator
          </ArticleLink>{" "}
          can help assess whether momentum is changing
          alongside a reversal formation. A change in
          the histogram or a crossover may provide
          supporting evidence, although these signals
          can lag behind price.
        </Paragraph>

        <SubHeading>
          4. Volume and Market Participation
        </SubHeading>

        <Paragraph>
          In markets with meaningful exchange-reported
          volume, increased activity during the third
          candle may support the interpretation that
          market participation is shifting.
        </Paragraph>

        <Paragraph>
          Spot forex does not have one centralised
          exchange volume figure. Broker-provided tick
          volume is therefore not equivalent to total
          global traded volume.
        </Paragraph>

        <SubHeading>
          5. Economic Events and Volatility
        </SubHeading>

        <Paragraph>
          Interest rate decisions, inflation releases,
          employment reports and unexpected developments
          can invalidate technical formations.
          Understanding{" "}
          <ArticleLink href={LINKS.fundamental}>
            fundamental analysis
          </ArticleLink>{" "}
          and monitoring the{" "}
          <ArticleLink href={LINKS.calendar}>
            economic calendar
          </ArticleLink>{" "}
          can provide important context.
        </Paragraph>

        <Paragraph>
          The{" "}
          <ArticleLink href={LINKS.atr}>
            Average True Range indicator
          </ArticleLink>{" "}
          can also help evaluate prevailing volatility.
          ATR measures the magnitude of price movement,
          not its future direction.
        </Paragraph>

        <Note title="Confirmation Does Not Eliminate Risk" tone="amber">
          Multiple indicators may strengthen a technical
          interpretation, but indicators derived from
          the same price data are not fully independent
          sources of evidence. False signals remain
          possible.
        </Note>
      </ArticleSection>

      {/* =================================================
          PRACTICAL EXAMPLES
      ================================================= */}

      <ArticleSection
        id="practical-examples"
        eyebrow="Applied Candlestick Analysis"
        title="Morning Star and Evening Star Trading Examples"
      >
        <Paragraph>
          The following hypothetical examples illustrate
          how the two formations can be evaluated using
          actual opening, high, low and closing price
          relationships.
        </Paragraph>

        <SubHeading>
          Example 1: Morning Star on EUR/USD
        </SubHeading>

        <Paragraph>
          Assume EUR/USD has been declining before
          forming a large bearish candle. The following
          candle has a small real body, and the third
          candle recovers a significant portion of the
          decline.
        </Paragraph>

        <ForexExample />

        <Paragraph>
          The first candle has a 40-pip real body,
          while the middle candle has a body of only
          two pips. The final bullish candle closes
          15 pips above the first candle's midpoint.
        </Paragraph>

        <Paragraph>
          If you are unfamiliar with these measurements,
          see our explanation of{" "}
          <ArticleLink href={LINKS.pip}>
            pips and pip values in forex
          </ArticleLink>{" "}
          and our guide to{" "}
          <ArticleLink href={LINKS.eurusd}>
            trading EUR/USD
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          Example 2: Evening Star on Gold
        </SubHeading>

        <Paragraph>
          Assume gold has advanced toward an important
          resistance zone. A strong bullish candle is
          followed by a small-bodied candle and a
          substantial bearish candle.
        </Paragraph>

        <GoldExample />

        <Paragraph>
          Gold can respond rapidly to interest rate
          expectations, geopolitical developments and
          changes in the US dollar. These factors make
          market context especially important when
          evaluating reversal formations.
        </Paragraph>

        <SubHeading>
          Example 3: Morning Star on a Daily Stock Chart
        </SubHeading>

        <Paragraph>
          In an individual stock, the pattern may form
          over three separate trading sessions, with
          overnight gaps providing a clearer classical
          structure.
        </Paragraph>

        <StockExample />

        <SubHeading>
          Understanding Potential Invalidation and Risk
        </SubHeading>

        <Paragraph>
          A common educational approach is to identify
          the lowest point of a Morning Star or the
          highest point of an Evening Star as a
          reference for evaluating whether the original
          reversal interpretation remains valid.
        </Paragraph>

        <Paragraph>
          When analysing a hypothetical trade, traders
          also consider the distance to this level,
          position size, potential transaction costs
          and the possibility of adverse execution.
        </Paragraph>

        <BulletList
          items={[
            <>
              <ArticleLink href={LINKS.risk}>
                Risk and money management
              </ArticleLink>{" "}
              help evaluate potential losses independently
              of the pattern.
            </>,
            <>
              <ArticleLink href={LINKS.spread}>
                Trading spreads
              </ArticleLink>{" "}
              affect the cost of entering and exiting
              positions.
            </>,
            <>
              <ArticleLink href={LINKS.slippage}>
                Slippage
              </ArticleLink>{" "}
              may cause an order to execute at a
              different price than expected.
            </>,
            <>
              <ArticleLink href={LINKS.leverage}>
                Financial leverage
              </ArticleLink>{" "}
              can magnify losses as well as potential
              gains.
            </>,
          ]}
        />

        <Paragraph>
          Broker Alarab's{" "}
          <ArticleLink href={LINKS.riskCalculator}>
            risk calculator
          </ArticleLink>{" "}
          can help illustrate position-size calculations
          based on hypothetical risk parameters.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          PATTERN FAILURE
      ================================================= */}

      <ArticleSection
        id="pattern-failure"
        eyebrow="False Reversal Signals"
        title="When Do Morning Star and Evening Star Patterns Fail?"
      >
        <Paragraph>
          Not every completed candlestick pattern leads
          to a successful reversal. Sometimes the third
          candle represents a temporary reaction rather
          than a lasting change in market direction.
        </Paragraph>

        <Panel
          title="Examples of Failed Reversal Patterns"
          icon={<AlertTriangle size={21} />}
          footnote="Illustrative sequences showing price moving beyond the original pattern's extreme."
        >
          <div className="grid items-stretch gap-3 md:grid-cols-2">
            <TrendContextChart
              type="morning"
              failed
            />

            <TrendContextChart
              type="evening"
              failed
            />
          </div>
        </Panel>

        <Paragraph>
          A Morning Star can fail when selling pressure
          resumes and price falls below the formation's
          lowest point. Similarly, an Evening Star may
          fail when buyers regain control and price
          breaks above its highest point.
        </Paragraph>

        <SubHeading>
          Why Can These Patterns Fail?
        </SubHeading>

        <BulletList
          items={[
            "The existing trend is stronger than the temporary countertrend movement.",
            "The formation develops inside a sideways market without a meaningful preceding trend.",
            "An important economic announcement changes market conditions.",
            "Market liquidity is limited or spreads are unusually wide.",
            "The third candle is too weak to demonstrate a meaningful shift in directional pressure.",
          ]}
        />

        <SubHeading>
          Is There a Reliable Success Rate?
        </SubHeading>

        <Paragraph>
          There is no single success percentage that
          can be applied to every Morning Star or
          Evening Star formation.
        </Paragraph>

        <Paragraph>
          Meaningful statistical evaluation requires
          a clearly defined pattern, market, timeframe,
          entry and exit methodology, historical sample
          and transaction-cost assumptions.
        </Paragraph>

        <Paragraph>
          A pattern's forecasting accuracy and the
          profitability of a trading strategy are also
          different measurements. A strategy can generate
          correct directional signals without producing
          positive returns after costs and losses.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          TIMEFRAMES
      ================================================= */}

      <ArticleSection
        id="timeframes"
        eyebrow="Chart Timeframes"
        title="Morning Star and Evening Star Across Different Timeframes"
      >
        <Paragraph>
          Both patterns can appear on any candlestick
          timeframe because their construction depends
          on the relationship between three consecutive
          candles rather than a specific time interval.
        </Paragraph>

        <Panel
          title="Pattern Behaviour Across Trading Timeframes"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={[
              "Timeframe",
              "Typical context",
              "Important consideration",
            ]}
            rows={[
              [
                "M1 – M5",
                "Very short-term trading",
                "Market noise and execution costs",
              ],
              [
                "M15 – M30",
                "Intraday analysis",
                "Session volatility and liquidity",
              ],
              [
                "H1",
                "Intraday and short-term analysis",
                "Surrounding price structure",
              ],
              [
                "H4",
                "Multi-session analysis",
                "Broader directional context",
              ],
              [
                "D1",
                "Daily market analysis",
                "Overnight events and price gaps",
              ],
              [
                "W1",
                "Longer-term analysis",
                "Broad market trends",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Shorter timeframes may produce more formations
          but also expose traders to greater sensitivity
          to short-term price fluctuations and execution
          costs.
        </Paragraph>

        <Paragraph>
          Higher timeframes aggregate more market
          activity into each candle, but that does
          not establish a universally superior success
          rate.
        </Paragraph>

        <SubHeading>
          Multi-Timeframe Analysis
        </SubHeading>

        <Paragraph>
          A bullish Morning Star on a 15-minute chart
          may represent only a minor recovery within a
          larger daily downtrend. Similarly, an Evening
          Star on an hourly chart may indicate a
          temporary pullback within a broader rally.
        </Paragraph>

        <Paragraph>
          Comparing the formation with higher-timeframe
          price structure can help clarify whether it
          represents a potential major reversal or a
          smaller countertrend movement.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          OTHER CANDLESTICK PATTERNS
      ================================================= */}

      <ArticleSection
        id="other-patterns"
        eyebrow="Related Technical Formations"
        title="Morning Star and Evening Star vs. Other Candlestick Patterns"
      >
        <Paragraph>
          The Morning Star and Evening Star are part
          of a wider group of potential reversal
          formations. Their main distinction is that
          they describe changing market pressure across
          three consecutive candles.
        </Paragraph>

        <Panel
          title="Comparison with Other Japanese Candlestick Patterns"
          icon={<BookOpen size={21} />}
        >
          <DataTable
            minWidth={650}
            headers={[
              "Pattern",
              "Candles",
              "Previous trend",
              "Potential interpretation",
            ]}
            rows={[
              [
                "Morning Star",
                "3",
                "Downtrend",
                <NumberValue key="a" color="green">
                  Bullish reversal
                </NumberValue>,
              ],
              [
                "Evening Star",
                "3",
                "Uptrend",
                <NumberValue key="b" color="red">
                  Bearish reversal
                </NumberValue>,
              ],
              [
                <ArticleLink key="h" href={LINKS.hammer}>
                  Hammer
                </ArticleLink>,
                "1",
                "Downtrend",
                "Potential bullish reversal",
              ],
              [
                <ArticleLink key="hm" href={LINKS.hangingMan}>
                  Hanging Man
                </ArticleLink>,
                "1",
                "Uptrend",
                "Potential bearish reversal",
              ],
              [
                <ArticleLink key="ih" href={LINKS.invertedHammer}>
                  Inverted Hammer
                </ArticleLink>,
                "1",
                "Downtrend",
                "Potential bullish reversal",
              ],
              [
                <ArticleLink key="ss" href={LINKS.shootingStar}>
                  Shooting Star
                </ArticleLink>,
                "1",
                "Uptrend",
                "Potential bearish reversal",
              ],
              [
                <ArticleLink key="d" href={LINKS.doji}>
                  Doji
                </ArticleLink>,
                "1",
                "Varies",
                "Indecision or reduced directional progress",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Morning Star vs. Hammer
        </SubHeading>

        <Paragraph>
          The Hammer reflects rejection of lower
          prices within a single candle. The Morning
          Star instead incorporates a bearish period,
          a slowdown and a bullish recovery across
          three candles.
        </Paragraph>

        <SubHeading>
          Evening Star vs. Shooting Star
        </SubHeading>

        <Paragraph>
          The Shooting Star generally features a
          small body and a prominent upper shadow
          after an advance. The Evening Star requires
          a broader three-candle sequence and a
          bearish recovery candle.
        </Paragraph>

        <SubHeading>
          Candlestick Patterns vs. Chart Patterns
        </SubHeading>

        <Paragraph>
          Candlestick formations analyse a relatively
          small number of price bars. Larger technical
          structures, such as the{" "}
          <ArticleLink href={LINKS.headShoulders}>
            Head and Shoulders pattern
          </ArticleLink>
          , examine broader market movements and
          typically develop across more trading periods.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          COMMON MISTAKES
      ================================================= */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Avoiding Interpretation Errors"
        title="Common Mistakes When Trading Star Patterns"
      >
        <Panel
          title="Six Mistakes to Avoid"
          icon={<AlertTriangle size={21} />}
        >
          <div className="grid items-stretch gap-3 md:grid-cols-2">
            {[
              {
                title: "Ignoring the preceding trend",
                description:
                  "A three-candle shape inside a sideways market does not automatically represent a reversal.",
              },
              {
                title: "Acting before the third candle closes",
                description:
                  "The developing candle can change significantly before its trading period ends.",
              },
              {
                title: "Ignoring the first candle's midpoint",
                description:
                  "A minor countertrend candle may not satisfy the classical reversal structure.",
              },
              {
                title: "Expecting every doji to create a reversal",
                description:
                  "A doji indicates limited progress between opening and closing prices, not a guaranteed future direction.",
              },
              {
                title: "Overlooking economic announcements",
                description:
                  "Unexpected news and rapidly changing volatility can invalidate technical interpretations.",
              },
              {
                title: "Assuming a pattern guarantees profitability",
                description:
                  "Trading outcomes depend on risk, execution, transaction costs, market conditions and the underlying strategy.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-50 text-xs font-bold text-red-600">
                    {index + 1}
                  </span>

                  <div className="text-[13px] font-bold leading-6 text-[#102747] sm:text-[14px]">
                    {item.title}
                  </div>
                </div>

                <div className="mt-3 text-[13px] leading-7 text-slate-600">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </ArticleSection>

      {/* =================================================
          CONCLUSION
      ================================================= */}

      <ArticleSection
        id="conclusion"
        eyebrow="Key Takeaways"
        title="Understanding Morning Star and Evening Star Patterns"
      >
        <Paragraph>
          The Morning Star and Evening Star reveal
          potential changes in directional pressure
          across three consecutive candlesticks.
          Their value lies in the relationship between
          the preceding trend, the small middle candle
          and the opposing movement of the third candle.
        </Paragraph>

        <BulletList
          items={[
            "The Morning Star is a potential bullish reversal formation after a decline.",
            "The Evening Star is a potential bearish reversal formation after an advance.",
            "The middle candle may be a small-bodied candle or a doji.",
            "The first candle's body midpoint provides a useful structural reference.",
            "Classical gap requirements may differ from continuous-market interpretations.",
            "Additional confirmation and risk assessment remain essential.",
          ]}
        />

        <Paragraph>
          The most useful approach is to understand
          what the candles reveal about recent price
          behaviour rather than treating their visual
          appearance as a prediction of future prices.
        </Paragraph>

        <Paragraph>
          Continue developing your understanding of
          market structure through our{" "}
          <ArticleLink href={LINKS.candlesticks}>
            Japanese candlestick guide
          </ArticleLink>{" "}
          and the complete{" "}
          <ArticleLink href={CATEGORY_HREF}>
            trading education section
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          FREQUENTLY ASKED QUESTIONS
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Morning Star and Evening Star Pattern FAQs"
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

        <div className="my-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#102747]">
            <BookOpen
              size={17}
              className="shrink-0 text-[#176ac8]"
            />

            References and Further Reading
          </div>

          <div className="space-y-2">
            {SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 !text-[12px] font-medium !text-[#176ac8] !no-underline hover:border-blue-300 sm:!text-[13px]"
              >
                <span>{source.title}</span>

                <ExternalLink
                  size={13}
                  className="shrink-0"
                />
              </a>
            ))}
          </div>
        </div>

        <Note title="Trading Risk Disclosure" tone="amber">
          This article provides general educational
          information about candlestick patterns and
          technical analysis. It does not constitute
          investment advice or a recommendation to
          buy or sell financial instruments.

          All charts and numerical examples are
          hypothetical and provided for educational
          purposes.

          Forex, CFDs and other leveraged financial
          instruments involve significant risk and
          may result in the loss of part or all of
          invested capital. Losses may exceed the
          initial deposit in certain circumstances,
          depending on the applicable legal entity
          and account protections.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}