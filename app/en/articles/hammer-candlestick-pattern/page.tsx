import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  Activity,
  BarChart3,
  BookOpen,
  CandlestickChart,
  CheckCircle2,
  CircleAlert,
  ExternalLink,
  Globe2,
  Layers3,
  Scale,
  ShieldCheck,
  Target,
  TrendingUp,
  TrendingDown,
  XCircle,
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

const SLUG = "hammer-candlestick-pattern";

const CATEGORY = "Trading Education";

const CATEGORY_HREF =
  "/en/articles/category/trading-education";

const HERO_IMAGE =
  "/articles/hammer-candlestick-pattern.webp";

const ARTICLE = {
  title:
    "Hammer Candlestick Pattern: How It Works in Trading",

  seoTitle:
    "Hammer Candlestick Pattern: How It Works in Trading",

  shortTitle:
    "Hammer Candlestick Pattern",

  description:
    "Learn how to identify the hammer candlestick pattern, interpret red and green hammers, confirm bullish reversals, and understand trading risks with illustrated examples.",

  subcategory: CATEGORY,

  articleType:
    "Technical Analysis Guide",

  author:
    "Broker Alarab Editorial Team",

  published: "2027-01-01",

  modified: "2027-01-01",

  heroAlt:
    "Bullish hammer candlestick pattern with a long lower wick following a downward price trend",

  heroCaption:
    "The hammer candlestick is a potential bullish reversal pattern that forms after a price decline.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: CATEGORY_HREF,

  technical:
    "/en/articles/what-is-technical-analysis",

  fundamental:
    "/en/articles/what-is-fundamental-analysis",

  doji:
    "/en/articles/doji-candlestick-pattern",

  divergence:
    "/en/articles/divergence-in-trading",

  risk:
    "/en/articles/forex-risk-money-management",

  atr:
    "/en/articles/atr-indicator",

  macd:
    "/en/articles/macd-indicator",

  fibonacci:
    "/en/articles/fibonacci-trading-levels",

  headShoulders:
    "/en/articles/head-and-shoulders-pattern",

  technicalAnalysis:
    "/en/technical-analysis",

  riskCalculator:
    "/en/tools/risk-calculator",

  fibonacciCalculator:
    "/en/tools/fibonacci-calculator",

  gold:
    "/en/articles/gold-trading-for-beginners",

  eurusd:
    "/en/articles/how-to-trade-eurusd",

  spread:
    "/en/articles/fixed-vs-variable-spread",

  slippage:
    "/en/articles/forex-slippage",

  marketHours:
    "/en/articles/forex-market-hours",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    title:
      "StockCharts ChartSchool – Candlestick Bullish Reversal Patterns",

    url:
      "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/candlestick-bullish-reversal-patterns",
  },
  {
    title:
      "CME Group – Candlestick and Other Chart Types",

    url:
      "https://www.cmegroup.com/education/courses/technical-analysis/chart-types-candlestick-line-bar?to=3",
  },
];

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-hammer",
    label: "What Is a Hammer Candlestick?",
  },
  {
    id: "hammer-shape",
    label: "Hammer Pattern Characteristics",
  },
  {
    id: "green-red-hammer",
    label: "Green vs. Red Hammer",
  },
  {
    id: "hammer-psychology",
    label: "Market Psychology",
  },
  {
    id: "hammer-location",
    label: "Hammer After a Downtrend or Uptrend",
  },
  {
    id: "hammer-confirmation",
    label: "Hammer Candlestick Confirmation",
  },
  {
    id: "hammer-support",
    label: "Hammer at Support Levels",
  },
  {
    id: "hammer-trading",
    label: "Trading Examples",
  },
  {
    id: "hammer-failure",
    label: "Failed Hammer Patterns",
  },
  {
    id: "hammer-indicators",
    label: "Combining Technical Indicators",
  },
  {
    id: "hammer-timeframes",
    label: "Best Timeframes",
  },
  {
    id: "hammer-success-rate",
    label: "Hammer Pattern Success Rate",
  },
  {
    id: "similar-patterns",
    label: "Hammer vs. Similar Patterns",
  },
  {
    id: "hammer-risk",
    label: "Risk Management",
  },
  {
    id: "hammer-mistakes",
    label: "Common Mistakes",
  },
  {
    id: "summary",
    label: "Key Takeaways",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   SEO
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
    "Hammer Candlestick",
    "Candlestick Patterns",
    "Technical Analysis",
    "Trading Education",
    "Bullish Reversal Patterns",
  ],

  keywords: [
    "hammer candlestick",
    "hammer candlestick pattern",
    "bullish hammer candlestick",
    "hammer candlestick meaning",
    "red hammer candlestick",
    "green hammer candlestick",
    "hammer candlestick confirmation",
    "hammer candlestick trading",
    "hammer pattern after downtrend",
    "hammer candle after uptrend",
    "hammer candlestick success rate",
    "hammer candlestick forex",
    "hammer candlestick strategy",
    "hammer candle stop loss",
    "hammer vs inverted hammer",
    "hammer vs hanging man",
    "bullish reversal candlestick patterns",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Hammer Candlestick",
    },
    {
      "@type": "Thing",
      name: "Bullish Reversal Patterns",
    },
    {
      "@type": "Thing",
      name: "Japanese Candlestick Charts",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Price Action Trading",
    },
  ],

  sources: SOURCES,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   COLORS
========================================================= */

const COLORS = {
  navy: "#102640",
  blue: "#176ac8",
  gold: "#d9b65c",
  green: "#059669",
  red: "#dc2626",
  muted: "#64748b",
};

/* =========================================================
   TYPES
========================================================= */

type CandleData = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type ChartVariant =
  | "hammer"
  | "confirmed"
  | "failed"
  | "uptrend"
  | "sideways";

/* =========================================================
   INTERNAL LINK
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
      className="font-semibold !text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   PANEL
========================================================= */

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
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-[#f3f6f9] sm:my-8">

      <div className="flex items-center gap-2.5 bg-[#102640] px-3.5 py-3.5 sm:px-5 sm:py-4">

        {icon && (
          <span className="shrink-0 text-[#d9b65c]">
            {icon}
          </span>
        )}

        <div className="text-[14px] font-bold leading-7 text-white sm:text-[17px]">
          {title}
        </div>

      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-slate-200 px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
          {footnote}
        </div>
      )}

    </div>
  );
}

/* =========================================================
   TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  minWidth = 440,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

      <div className="overflow-x-auto">

        <table
          dir="ltr"
          className="w-full border-collapse text-[12px] leading-6 sm:text-[14px]"
          style={{ minWidth }}
        >

          <thead>
            <tr className="bg-[#e8eff7]">

              {headers.map((header, index) => (
                <th
                  key={header}
                  scope="col"
                  className={`border-b border-slate-200 px-3 py-3.5 font-bold text-[#102640] sm:px-5 sm:py-4 ${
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

                {row.map((cell, index) => (
                  <td
                    key={index}
                    className={`border-b border-slate-200 px-3 py-3.5 align-middle text-slate-700 sm:px-5 sm:py-4 ${
                      index === 0
                        ? "text-left font-semibold"
                        : "text-center"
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

    </div>
  );
}

/* =========================================================
   TEXT COLORS
========================================================= */

function Positive({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span className="font-bold text-emerald-700">
      {children}
    </span>
  );
}

function Negative({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span className="font-bold text-red-600">
      {children}
    </span>
  );
}

/* =========================================================
   SVG CANDLE
========================================================= */

function Candle({
  candle,
  x,
  scale,
  width = 13,
}: {
  candle: CandleData;
  x: number;
  scale: (price: number) => number;
  width?: number;
}) {
  const color =
    candle.close >= candle.open
      ? COLORS.green
      : COLORS.red;

  const top = scale(
    Math.max(candle.open, candle.close)
  );

  const bottom = scale(
    Math.min(candle.open, candle.close)
  );

  return (
    <g>

      <line
        x1={x}
        x2={x}
        y1={scale(candle.high)}
        y2={scale(candle.low)}
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <rect
        x={x - width / 2}
        y={top}
        width={width}
        height={Math.max(2, bottom - top)}
        fill={color}
        rx="1"
      />

    </g>
  );
}

/* =========================================================
   ILLUSTRATIVE CHART DATA
========================================================= */

const DOWNTREND: CandleData[] = [
  {
    open: 128,
    high: 130,
    low: 120,
    close: 122,
  },
  {
    open: 123,
    high: 125,
    low: 114,
    close: 116,
  },
  {
    open: 116,
    high: 118,
    low: 108,
    close: 110,
  },
  {
    open: 110,
    high: 112,
    low: 103,
    close: 105,
  },
  {
    open: 105,
    high: 107,
    low: 97,
    close: 99,
  },
];

const HAMMER: CandleData = {
  open: 99,
  high: 102,
  low: 91,
  close: 101,
};

const CONFIRMED: CandleData[] = [
  {
    open: 101,
    high: 109,
    low: 100,
    close: 107,
  },
  {
    open: 107,
    high: 115,
    low: 105,
    close: 113,
  },
  {
    open: 113,
    high: 121,
    low: 111,
    close: 119,
  },
];

const FAILED: CandleData[] = [
  {
    open: 101,
    high: 103,
    low: 90,
    close: 92,
  },
  {
    open: 92,
    high: 95,
    low: 85,
    close: 87,
  },
  {
    open: 87,
    high: 89,
    low: 81,
    close: 83,
  },
];

const UPTREND: CandleData[] = [
  {
    open: 92,
    high: 99,
    low: 90,
    close: 97,
  },
  {
    open: 97,
    high: 105,
    low: 95,
    close: 103,
  },
  {
    open: 103,
    high: 111,
    low: 101,
    close: 109,
  },
  {
    open: 109,
    high: 117,
    low: 107,
    close: 115,
  },
  {
    open: 115,
    high: 124,
    low: 113,
    close: 122,
  },
  {
    open: 122,
    high: 125,
    low: 114,
    close: 124,
  },
];

const SIDEWAYS: CandleData[] = [
  {
    open: 107,
    high: 113,
    low: 102,
    close: 111,
  },
  {
    open: 111,
    high: 114,
    low: 104,
    close: 106,
  },
  {
    open: 106,
    high: 113,
    low: 103,
    close: 110,
  },
  {
    open: 110,
    high: 115,
    low: 104,
    close: 107,
  },
  {
    open: 107,
    high: 112,
    low: 102,
    close: 105,
  },
  {
    open: 105,
    high: 108,
    low: 97,
    close: 107,
  },
];

/* =========================================================
   HAMMER CHART
========================================================= */

function HammerChart({
  variant = "hammer",
  showSupport = false,
}: {
  variant?: ChartVariant;
  showSupport?: boolean;
}) {
  let data: CandleData[];

  if (variant === "uptrend") {
    data = UPTREND;
  } else if (variant === "sideways") {
    data = SIDEWAYS;
  } else if (variant === "confirmed") {
    data = [
      ...DOWNTREND,
      HAMMER,
      ...CONFIRMED,
    ];
  } else if (variant === "failed") {
    data = [
      ...DOWNTREND,
      HAMMER,
      ...FAILED,
    ];
  } else {
    data = [
      ...DOWNTREND,
      HAMMER,
    ];
  }

  const highest =
    Math.max(
      ...data.map((item) => item.high)
    ) + 3;

  const lowest =
    Math.min(
      ...data.map((item) => item.low)
    ) - 3;

  const scale = (price: number) =>
    15 +
    ((highest - price) /
      (highest - lowest)) *
      164;

  const position = (index: number) =>
    32 + index * (260 / (data.length - 1));

  const highlightX = position(5);

  const highlighted = data[5];

  const focusColor =
    variant === "failed"
      ? COLORS.red
      : COLORS.blue;

  return (
    <svg
      direction="ltr"
      viewBox="0 0 324 200"
      className="h-auto w-full"
      role="img"
      aria-label="Illustrative price chart showing a hammer-shaped candlestick in its market context"
    >

      <rect
        x="3"
        y="3"
        width="318"
        height="194"
        rx="10"
        fill="#f8fafc"
        stroke="#dce4ed"
      />

      {[30, 65, 100, 135, 170].map(
        (y) => (
          <line
            key={y}
            x1="12"
            x2="312"
            y1={y}
            y2={y}
            stroke="#dce4ed"
            strokeWidth=".8"
          />
        )
      )}

      {[55, 110, 165, 220, 275].map(
        (x) => (
          <line
            key={x}
            x1={x}
            x2={x}
            y1="12"
            y2="188"
            stroke="#e6edf4"
            strokeWidth=".8"
          />
        )
      )}

      {showSupport && (
        <g>

          <rect
            x="13"
            y={scale(94)}
            width="298"
            height={scale(90) - scale(94)}
            fill="#10b981"
            fillOpacity=".1"
          />

          <line
            x1="13"
            x2="311"
            y1={scale(92)}
            y2={scale(92)}
            stroke="#059669"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />

        </g>
      )}

      <rect
        x={highlightX - 14}
        y="9"
        width="28"
        height="179"
        rx="5"
        fill={focusColor}
        fillOpacity=".08"
        stroke={focusColor}
        strokeDasharray="4 3"
        strokeOpacity=".6"
      />

      {variant === "failed" && (
        <line
          x1="13"
          x2="311"
          y1={scale(HAMMER.low)}
          y2={scale(HAMMER.low)}
          stroke={COLORS.red}
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
      )}

      {variant === "confirmed" && (
        <line
          x1="13"
          x2="311"
          y1={scale(HAMMER.high)}
          y2={scale(HAMMER.high)}
          stroke={COLORS.green}
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
      )}

      {data.map((candle, index) => (
        <Candle
          key={index}
          candle={candle}
          x={position(index)}
          scale={scale}
          width={13}
        />
      ))}

      <circle
        cx={highlightX}
        cy={scale(highlighted.low)}
        r="4.5"
        fill={focusColor}
        stroke="white"
        strokeWidth="1.5"
      />

    </svg>
  );
}

/* =========================================================
   OVERVIEW
========================================================= */

function HammerOverview() {
  return (
    <Panel
      title="The Bullish Hammer Candlestick Pattern"
      icon={<CandlestickChart size={22} />}
      footnote="Illustrative chart showing a hammer after a price decline and subsequent bullish follow-through. It does not represent actual market prices."
    >

      <div className="grid items-center gap-3 lg:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">

          <div className="mb-3 flex items-center justify-between gap-2">

            <div className="text-[15px] font-bold text-[#102640]">
              Hammer Formation
            </div>

            <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
              Bullish Hammer
            </span>

          </div>

          <HammerChart
            variant="confirmed"
            showSupport
          />

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-slate-600 sm:text-[12px]">

            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-red-500" />
              Downtrend
            </span>

            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-600" />
              Hammer
            </span>

            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
              Bullish Follow-Through
            </span>

          </div>

        </div>

        <div className="grid grid-cols-2 gap-2.5">

          {[
            {
              label: "Pattern Type",
              value: "Potential Reversal",
              icon:
                <TrendingUp size={21} />,
              style:
                "bg-emerald-50 text-emerald-700",
            },
            {
              label: "Prior Trend",
              value: "Downtrend",
              icon:
                <TrendingDown size={21} />,
              style:
                "bg-red-50 text-red-600",
            },
            {
              label: "Number of Candles",
              value: "One Candle",
              icon:
                <CandlestickChart size={21} />,
              style:
                "bg-blue-50 text-blue-700",
            },
            {
              label: "Lower Wick",
              value: "Typically 2× Body or More",
              icon:
                <Scale size={21} />,
              style:
                "bg-amber-50 text-amber-700",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
            >

              <div
                className={`mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg ${item.style}`}
              >
                {item.icon}
              </div>

              <div className="text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                {item.label}
              </div>

              <div className="mt-1 text-[13px] font-bold leading-6 text-[#102640] sm:text-[16px]">
                {item.value}
              </div>

            </div>
          ))}

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   HAMMER ANATOMY
========================================================= */

function HammerAnatomy() {
  return (
    <Panel
      title="Anatomy of a Hammer Candlestick"
      icon={<CandlestickChart size={22} />}
    >

      <div className="grid items-center gap-4 md:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-4">

          <svg
            direction="ltr"
            viewBox="0 0 300 240"
            className="h-auto w-full"
            role="img"
            aria-label="Hammer candlestick showing the open, high, low and close"
          >

            <rect
              x="6"
              y="6"
              width="288"
              height="228"
              rx="12"
              fill="#f8fafc"
              stroke="#e2e8f0"
            />

            {[40, 80, 120, 160, 200].map(
              (y) => (
                <line
                  key={y}
                  x1="16"
                  x2="284"
                  y1={y}
                  y2={y}
                  stroke="#e5ebf1"
                />
              )
            )}

            <line
              x1="105"
              x2="105"
              y1="28"
              y2="207"
              stroke={COLORS.green}
              strokeWidth="5"
              strokeLinecap="round"
            />

            <rect
              x="79"
              y="42"
              width="52"
              height="38"
              rx="2"
              fill={COLORS.green}
            />

            {[
              { y: 28, number: 1 },
              { y: 42, number: 2 },
              { y: 80, number: 3 },
              { y: 207, number: 4 },
            ].map((item) => (
              <line
                key={item.number}
                x1={
                  item.number === 1 ||
                  item.number === 4
                    ? 105
                    : 132
                }
                x2="211"
                y1={item.y}
                y2={item.y}
                stroke="#64748b"
                strokeWidth="1.1"
                strokeDasharray="4 3"
              />
            ))}

            {[
              { number: 1, y: 22 },
              { number: 2, y: 49 },
              { number: 3, y: 80 },
              { number: 4, y: 207 },
            ].map((item) => (
              <g key={item.number}>

                <circle
                  cx="225"
                  cy={item.y}
                  r="10"
                  fill={
                    item.number === 2
                      ? COLORS.green
                      : COLORS.navy
                  }
                />

                <text
                  x="225"
                  y={item.y + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="white"
                >
                  {item.number}
                </text>

              </g>
            ))}

            <line
              x1="53"
              x2="53"
              y1="80"
              y2="207"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

            <line
              x1="46"
              x2="60"
              y1="80"
              y2="80"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

            <line
              x1="46"
              x2="60"
              y1="207"
              y2="207"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

          </svg>

        </div>

        <div className="space-y-2.5">

          {[
            {
              number: 1,
              title: "High",
              text:
                "The highest price reached during the candle's trading period.",
            },
            {
              number: 2,
              title: "Close",
              text:
                "The final price of the period, above the open in this green hammer.",
            },
            {
              number: 3,
              title: "Open",
              text:
                "The price at the beginning of the selected trading period.",
            },
            {
              number: 4,
              title: "Low",
              text:
                "The lowest price reached before the period ended.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5"
            >

              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#102640] text-[12px] font-bold text-white">
                {item.number}
              </span>

              <div className="min-w-0 flex-1">

                <div className="text-[13px] font-bold text-[#102640] sm:text-[14px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                  {item.text}
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50 p-3.5 text-[12px] leading-7 text-slate-700 sm:text-[14px]">
        The open and close exchange positions in a red hammer. The high and low remain the upper and lower extremes of the candle.
      </div>

    </Panel>
  );
}

/* =========================================================
   CANDLE CALCULATION
========================================================= */

function CandleCalculation() {
  return (
    <Panel
      title="How to Calculate Hammer Wick and Body Length"
      icon={<Scale size={22} />}
      footnote="Hypothetical price data for educational purposes."
    >

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">

        {[
          { title: "Open", value: "100" },
          { title: "Close", value: "102" },
          { title: "High", value: "103" },
          { title: "Low", value: "94" },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
          >

            <div className="text-xl font-bold tabular-nums text-[#102640] sm:text-2xl">
              {item.value}
            </div>

            <div className="mt-1 text-[11px] text-slate-500 sm:text-[13px]">
              {item.title}
            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 grid gap-2.5 md:grid-cols-3">

        {[
          {
            title: "Real Body",
            formula: "102 - 100 = 2",
            style:
              "bg-blue-50 border-blue-100 text-blue-700",
          },
          {
            title: "Lower Wick",
            formula: "100 - 94 = 6",
            style:
              "bg-emerald-50 border-emerald-100 text-emerald-700",
          },
          {
            title: "Upper Wick",
            formula: "103 - 102 = 1",
            style:
              "bg-white border-slate-200 text-slate-700",
          },
        ].map((item) => (
          <div
            key={item.title}
            className={`rounded-lg border p-3.5 text-center ${item.style}`}
          >

            <div className="text-[12px] font-semibold sm:text-[13px]">
              {item.title}
            </div>

            <div className="mt-2 text-[17px] font-bold tabular-nums">
              {item.formula}
            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">

        <CheckCircle2
          size={21}
          className="mt-0.5 shrink-0 text-emerald-700"
        />

        <div>

          <div className="text-[14px] font-bold text-emerald-800">
            Lower wick = three times the real body
          </div>

          <div className="mt-1 text-[12px] leading-7 text-emerald-800 sm:text-[13px]">
            The candle meets the traditional shape requirements. Its classification as a hammer still depends on the preceding price trend.
          </div>

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   SINGLE CANDLE SHAPES
========================================================= */

type ShapeType =
  | "green"
  | "red"
  | "large-body"
  | "upper-wick"
  | "doji"
  | "inverted";

function SingleCandle({
  type,
}: {
  type: ShapeType;
}) {
  const red = type === "red";

  const doji = type === "doji";

  const inverted = type === "inverted";

  const color = red
    ? COLORS.red
    : doji
      ? COLORS.blue
      : COLORS.green;

  const bodyY =
    inverted
      ? 96
      : type === "upper-wick"
        ? 55
        : 19;

  const bodyHeight =
    type === "large-body"
      ? 80
      : 26;

  return (
    <svg
      viewBox="0 0 105 145"
      className="mx-auto h-[105px] w-auto sm:h-[135px]"
      role="img"
      aria-label={`${type} candlestick illustration`}
    >

      <line
        x1="52.5"
        x2="52.5"
        y1="12"
        y2="135"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />

      {doji ? (
        <line
          x1="30"
          x2="75"
          y1="14"
          y2="14"
          stroke={color}
          strokeWidth="3.5"
        />
      ) : (
        <rect
          x="33"
          y={bodyY}
          width="39"
          height={bodyHeight}
          rx="2"
          fill={color}
        />
      )}

    </svg>
  );
}

/* =========================================================
   VALID SHAPES
========================================================= */

function ValidShapes() {
  const items: {
    title: string;
    type: ShapeType;
    valid: boolean;
    text: string;
  }[] = [
    {
      title: "Green Hammer",
      type: "green",
      valid: true,
      text:
        "Small body and long lower wick.",
    },
    {
      title: "Red Hammer",
      type: "red",
      valid: true,
      text:
        "A red body does not invalidate the pattern.",
    },
    {
      title: "Large Real Body",
      type: "large-body",
      valid: false,
      text:
        "Lower wick is too short relative to the body.",
    },
    {
      title: "Long Upper Wick",
      type: "upper-wick",
      valid: false,
      text:
        "Does not match the traditional hammer shape.",
    },
  ];

  return (
    <Panel
      title="Valid and Invalid Hammer Shapes"
      icon={<CheckCircle2 size={22} />}
      footnote="These classifications refer to shape only. A preceding decline remains essential to the conventional bullish hammer interpretation."
    >

      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">

        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >

            <div className="text-[13px] font-bold text-[#102640] sm:text-[15px]">
              {item.title}
            </div>

            <SingleCandle
              type={item.type}
            />

            <div
              className={`flex items-center justify-center gap-1.5 rounded-lg p-2 ${
                item.valid
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-600"
              }`}
            >

              {item.valid ? (
                <CheckCircle2
                  size={16}
                  className="shrink-0"
                />
              ) : (
                <XCircle
                  size={16}
                  className="shrink-0"
                />
              )}

              <span className="text-[11px] font-bold sm:text-[12px]">
                {item.valid
                  ? "Valid Shape"
                  : "Invalid Shape"}
              </span>

            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {item.text}
            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   GREEN VS RED HAMMER
========================================================= */

function ColorComparison() {
  return (
    <Panel
      title="Green vs. Red Hammer Candlestick"
      icon={<Scale size={22} />}
    >

      <div className="grid grid-cols-2 gap-2.5">

        {[
          {
            title: "Green Hammer",
            type: "green" as const,
            text:
              "Closing price is above the opening price.",
            style:
              "text-emerald-700 bg-emerald-50",
          },
          {
            title: "Red Hammer",
            type: "red" as const,
            text:
              "Closing price is below the opening price.",
            style:
              "text-red-600 bg-red-50",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
          >

            <div className="text-[13px] font-bold text-[#102640] sm:text-[16px]">
              {item.title}
            </div>

            <SingleCandle
              type={item.type}
            />

            <div
              className={`rounded-lg p-2.5 text-[11px] font-semibold leading-6 sm:text-[13px] ${item.style}`}
            >
              {item.text}
            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   MARKET CONTEXT
========================================================= */

function LocationComparison() {
  const items: {
    title: string;
    variant: ChartVariant;
    result: string;
    color: string;
    text: string;
  }[] = [
    {
      title: "After a Downtrend",
      variant: "hammer",
      result: "Potential Hammer",
      color:
        "bg-emerald-50 text-emerald-700",
      text:
        "The location supports the traditional bullish reversal interpretation.",
    },
    {
      title: "After an Uptrend",
      variant: "uptrend",
      result: "Potential Hanging Man",
      color:
        "bg-red-50 text-red-600",
      text:
        "The same candle shape has a different meaning after a sustained advance.",
    },
    {
      title: "During a Sideways Market",
      variant: "sideways",
      result: "Unclear Reversal Context",
      color:
        "bg-amber-50 text-amber-700",
      text:
        "Without a clear prior trend, the conventional reversal interpretation becomes less meaningful.",
    },
  ];

  return (
    <Panel
      title="Why the Previous Trend Changes the Interpretation"
      icon={<Layers3 size={22} />}
    >

      <div className="grid gap-3 lg:grid-cols-3">

        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >

            <div className="mb-3 text-[14px] font-bold text-[#102640] sm:text-[15px]">
              {item.title}
            </div>

            <HammerChart
              variant={item.variant}
            />

            <div
              className={`mt-3 rounded-lg p-2.5 text-center text-[12px] font-bold sm:text-[13px] ${item.color}`}
            >
              {item.result}
            </div>

            <div className="mt-2 text-[12px] leading-7 text-slate-600">
              {item.text}
            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   CONFIRMED AND FAILED HAMMER
========================================================= */

function ConfirmationComparison() {
  return (
    <Panel
      title="Confirmed Hammer vs. Failed Hammer"
      icon={<ShieldCheck size={22} />}
      footnote="Hypothetical scenarios. Bullish confirmation does not guarantee that a reversal will continue."
    >

      <div className="grid gap-3 md:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">

          <div className="mb-3 flex items-center gap-2 text-[14px] font-bold text-emerald-700 sm:text-[16px]">

            <CheckCircle2
              size={20}
              className="shrink-0"
            />

            Bullish Confirmation

          </div>

          <HammerChart
            variant="confirmed"
          />

          <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-[12px] leading-7 text-emerald-800 sm:text-[13px]">
            Price advances beyond the hammer's high, providing additional evidence of a potential recovery.
          </div>

        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">

          <div className="mb-3 flex items-center gap-2 text-[14px] font-bold text-red-600 sm:text-[16px]">

            <XCircle
              size={20}
              className="shrink-0"
            />

            Failed Hammer

          </div>

          <HammerChart
            variant="failed"
          />

          <div className="mt-3 rounded-lg bg-red-50 p-3 text-[12px] leading-7 text-red-800 sm:text-[13px]">
            Selling pressure resumes and price breaks below the hammer's low, weakening the bullish reversal scenario.
          </div>

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   TRADING EXAMPLE CHART
========================================================= */

const GOLD_EXAMPLE_DATA: CandleData[] = [
  {
    open: 2710,
    high: 2711,
    low: 2705,
    close: 2706,
  },
  {
    open: 2706,
    high: 2707,
    low: 2701,
    close: 2702,
  },
  {
    open: 2702,
    high: 2703,
    low: 2698,
    close: 2699,
  },
  {
    open: 2699,
    high: 2699.5,
    low: 2695,
    close: 2698.5,
  },
  {
    open: 2698.5,
    high: 2701,
    low: 2698,
    close: 2700,
  },
  {
    open: 2700,
    high: 2705,
    low: 2699.5,
    close: 2704,
  },
  {
    open: 2704,
    high: 2708,
    low: 2703,
    close: 2707,
  },
  {
    open: 2707,
    high: 2713,
    low: 2706,
    close: 2712,
  },
];

function TradingExampleChart() {
  const scale = (price: number) =>
    20 + ((2714 - price) / 22) * 176;

  const levels = [
    {
      label: "Target",
      price: 2712,
      color: COLORS.green,
    },
    {
      label: "Entry",
      price: 2700,
      color: COLORS.blue,
    },
    {
      label: "Stop Loss",
      price: 2694,
      color: COLORS.red,
    },
  ];

  return (
    <svg
      viewBox="0 0 340 218"
      className="h-auto w-full"
      role="img"
      aria-label="Hypothetical gold hammer trade showing entry at 2700, stop at 2694 and target at 2712"
    >

      <rect
        x="4"
        y="4"
        width="332"
        height="210"
        rx="10"
        fill="#f8fafc"
        stroke="#e2e8f0"
      />

      {[35, 70, 105, 140, 175].map(
        (y) => (
          <line
            key={y}
            x1="12"
            x2="328"
            y1={y}
            y2={y}
            stroke="#dce4ed"
          />
        )
      )}

      <rect
        x="150"
        y={scale(2712)}
        width="177"
        height={
          scale(2700) - scale(2712)
        }
        fill="#10b981"
        fillOpacity=".12"
      />

      <rect
        x="150"
        y={scale(2700)}
        width="177"
        height={
          scale(2694) - scale(2700)
        }
        fill="#ef4444"
        fillOpacity=".10"
      />

      <rect
        x="108"
        y="12"
        width="25"
        height="195"
        rx="4"
        stroke="#176ac8"
        strokeDasharray="4 3"
        fill="#176ac8"
        fillOpacity=".06"
      />

      {GOLD_EXAMPLE_DATA.map(
        (candle, index) => (
          <Candle
            key={index}
            candle={candle}
            x={30 + index * 30}
            scale={scale}
            width={12}
          />
        )
      )}

      {levels.map((level) => (
        <g key={level.label}>

          <line
            x1="150"
            x2="327"
            y1={scale(level.price)}
            y2={scale(level.price)}
            stroke={level.color}
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />

          <rect
            x="271"
            y={scale(level.price) - 10}
            width="56"
            height="20"
            rx="4"
            fill={level.color}
          />

          <text
            x="299"
            y={scale(level.price) + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="bold"
            fill="white"
          >
            {level.price.toLocaleString("en-US")}
          </text>

        </g>
      ))}

      <circle
        cx="150"
        cy={scale(2700)}
        r="4.5"
        fill={COLORS.blue}
        stroke="white"
        strokeWidth="1.5"
      />

    </svg>
  );
}

/* =========================================================
   GOLD TRADING EXAMPLE
========================================================= */

function TradingExample() {
  return (
    <Panel
      title="Hypothetical Gold Hammer Trading Example"
      icon={<Target size={22} />}
      footnote="All prices are hypothetical and do not represent a trading recommendation. Actual monetary profit or loss depends on position size, contract specifications and trading costs."
    >

      <div className="grid items-center gap-3 lg:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-3.5">

          <TradingExampleChart />

        </div>

        <div className="space-y-2.5">

          {[
            {
              title: "Hypothetical Entry",
              value: "$2,700",
              text:
                "After bullish follow-through.",
              style:
                "bg-blue-50 text-blue-700",
            },
            {
              title: "Stop Loss",
              value: "$2,694",
              text:
                "Below the illustrative hammer low.",
              style:
                "bg-red-50 text-red-600",
            },
            {
              title: "Hypothetical Target",
              value: "$2,712",
              text:
                "A potential price objective, not a guaranteed outcome.",
              style:
                "bg-emerald-50 text-emerald-700",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 sm:p-4"
            >

              <div className="min-w-0">

                <div className="text-[13px] font-bold text-[#102640] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                  {item.text}
                </div>

              </div>

              <div
                className={`shrink-0 rounded-lg px-2.5 py-2 text-[14px] font-bold tabular-nums sm:text-[17px] ${item.style}`}
              >
                {item.value}
              </div>

            </div>
          ))}

        </div>

      </div>

      <div className="mt-3 grid grid-cols-3 gap-2.5">

        {[
          {
            title: "Risk Distance",
            value: "$6",
            color: "text-red-600",
          },
          {
            title: "Reward Distance",
            value: "$12",
            color: "text-emerald-700",
          },
          {
            title: "Reward-to-Risk",
            value: "2:1",
            color: "text-blue-700",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
          >

            <div
              className={`text-lg font-bold tabular-nums sm:text-2xl ${item.color}`}
            >
              {item.value}
            </div>

            <div className="mt-1 text-[10px] leading-6 text-slate-500 sm:text-[13px]">
              {item.title}
            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   SIMILAR PATTERNS
========================================================= */

function SimilarPatterns() {
  const items: {
    title: string;
    shape: ShapeType;
    text: string;
  }[] = [
    {
      title: "Hammer",
      shape: "green",
      text:
        "Long lower wick after a decline.",
    },
    {
      title: "Inverted Hammer",
      shape: "inverted",
      text:
        "Long upper wick after a decline.",
    },
    {
      title: "Hanging Man",
      shape: "red",
      text:
        "Hammer-shaped candle after an advance.",
    },
    {
      title: "Dragonfly Doji",
      shape: "doji",
      text:
        "Near-identical open and close with a long lower wick.",
    },
  ];

  return (
    <Panel
      title="Hammer Compared With Similar Candlestick Patterns"
      icon={<Layers3 size={22} />}
    >

      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">

        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >

            <div className="text-[13px] font-bold text-[#102640] sm:text-[15px]">
              {item.title}
            </div>

            <SingleCandle
              type={item.shape}
            />

            <div className="rounded-lg bg-slate-50 p-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {item.text}
            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   CHECKLIST
========================================================= */

function HammerChecklist() {
  const items = [
    "An identifiable preceding price decline.",
    "A small body near the top of the candle.",
    "A lower wick substantially longer than the body.",
    "Little or no upper wick.",
    "A fully completed candlestick.",
    "An assessment of nearby support levels.",
    "An assessment of subsequent price action.",
    "A clearly defined invalidation level.",
  ];

  return (
    <Panel
      title="Hammer Candlestick Identification Checklist"
      icon={<CheckCircle2 size={22} />}
    >

      <div className="grid gap-2 md:grid-cols-2">

        {items.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3.5"
          >

            <CheckCircle2
              size={18}
              className="shrink-0 text-emerald-600"
            />

            <span className="text-[12px] font-semibold leading-6 text-slate-700 sm:text-[14px]">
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

function RelatedArticles() {
  const items = [
    {
      title: "Doji Candlestick Pattern",
      text:
        "Understand indecision, different doji formations and their interpretation.",
      href: LINKS.doji,
    },
    {
      title: "What Is Technical Analysis?",
      text:
        "Learn how charts, trends and technical tools are used in financial markets.",
      href: LINKS.technical,
    },
    {
      title: "Divergence in Trading",
      text:
        "Explore differences between price movements and momentum indicators.",
      href: LINKS.divergence,
    },
    {
      title: "Forex Risk and Money Management",
      text:
        "Understand position sizing, risk exposure and trading costs.",
      href: LINKS.risk,
    },
  ];

  return (
    <Panel
      title="Continue Learning Technical Analysis"
      icon={<BookOpen size={21} />}
    >

      <div className="grid gap-2.5 md:grid-cols-2">

        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50/30 sm:p-4"
          >

            <div className="flex items-center justify-between gap-2">

              <div className="text-[14px] font-bold text-[#176ac8] sm:text-[15px]">
                {item.title}
              </div>

              <span
                aria-hidden="true"
                className="shrink-0 text-[#176ac8]"
              >
                →
              </span>

            </div>

            <div className="mt-1.5 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.text}
            </div>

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
      icon={<Globe2 size={20} />}
    >

      <div className="space-y-2">

        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline transition hover:border-blue-300 sm:text-[13px]"
          >

            <span>
              {source.title}
            </span>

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
   FAQ
========================================================= */

const FAQS = [
  {
    question:
      "What does a hammer candlestick mean?",

    answer:
      "A hammer is a potential bullish reversal pattern that forms after a price decline. It has a small real body near the top of its range and a long lower wick, indicating that price recovered from substantially lower levels during the period.",
  },
  {
    question:
      "Is a hammer candlestick bullish or bearish?",

    answer:
      "The traditional hammer is classified as a potential bullish reversal pattern after a downtrend. Its real body may be green or red. The preceding trend is more important than body color when classifying the pattern.",
  },
  {
    question:
      "Can a red hammer candlestick be bullish?",

    answer:
      "Yes. A red hammer closes below its opening price but still recovers significantly from its low. If it meets the shape requirements and follows a decline, it may qualify as a bullish reversal pattern.",
  },
  {
    question:
      "Is a green hammer stronger than a red hammer?",

    answer:
      "Some analysts prefer green hammers because they close above the opening price. However, color alone does not establish reliability. Trend context, location, confirmation and market conditions remain important.",
  },
  {
    question:
      "How do you identify a valid hammer candlestick?",

    answer:
      "A traditional hammer has a small real body near the upper end of the candle, a lower wick typically at least twice the body length and little or no upper wick. It should form after a recognizable price decline.",
  },
  {
    question:
      "What confirms a bullish hammer pattern?",

    answer:
      "Common confirmation methods include a subsequent bullish close, a close above the hammer's high or a change in market structure. These provide additional evidence but do not guarantee a successful reversal.",
  },
  {
    question:
      "What does a hammer candlestick after an uptrend mean?",

    answer:
      "A hammer-shaped candle after an advance is traditionally classified as a potential hanging man rather than a bullish hammer. Its interpretation changes because the preceding trend is different.",
  },
  {
    question:
      "What is the difference between a hammer and an inverted hammer?",

    answer:
      "A hammer has a long lower wick with its body near the top of the candle. An inverted hammer has a long upper wick with its body near the bottom. Both are potential bullish reversal patterns when they appear after a decline.",
  },
  {
    question:
      "What is the difference between a hammer and a dragonfly doji?",

    answer:
      "A hammer usually has a visible real body, while a dragonfly doji has nearly identical opening and closing prices. Both can have long lower shadows, but their body structures differ.",
  },
  {
    question:
      "What is the success rate of the hammer candlestick pattern?",

    answer:
      "There is no universal success rate. Results depend on the market, timeframe, identification rules, confirmation criteria, trading costs and the definition of a successful outcome.",
  },
  {
    question:
      "Does the hammer candlestick work in forex and gold trading?",

    answer:
      "Hammer patterns can be studied in forex, gold, stocks, indices and other markets using candlestick charts. Their usefulness and outcomes depend on market conditions and the rules of the strategy being tested.",
  },
  {
    question:
      "How many candles form a hammer pattern?",

    answer:
      "The hammer itself consists of one candlestick. However, identifying its market context requires preceding price data, and evaluating its reversal implications may require subsequent candles.",
  },
];

/* =========================================================
   ENGLISH ARTICLE PAGE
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
      .eq("slug", "equiti")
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
    broker.name_en || broker.name || "Equiti";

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
              className="!m-0 !block !h-[60px] !w-[104px] !max-w-full !rounded-none object-contain md:!h-[76px] md:!w-[145px] lg:!w-[160px] scale-[1.9]"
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

export default async function HammerCandlestickEnglishPage() {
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
      heroImageCaption={
        ARTICLE.heroCaption
      }
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>

          <Paragraph>
            The
            {" "}
            <Strong>
              hammer candlestick pattern
            </Strong>
            {" "}
            is a single-candle formation associated with potential bullish reversals. It appears after a price decline and is recognized by its small real body, long lower wick and minimal upper wick.
          </Paragraph>

          <Paragraph>
            Traders study hammer patterns across forex, gold, stock and index markets because they can reveal when prices have recovered from substantially lower levels. However, a hammer is not automatically a buy signal, nor does it establish that a downtrend has ended.
          </Paragraph>

          <Paragraph>
            This guide explains how to identify a bullish hammer, interpret green and red variations, assess confirmation and distinguish successful-looking formations from failed signals. It also explores how the pattern fits within a broader
            {" "}
            <InternalLink
              href={LINKS.technical}
            >
              technical analysis framework
            </InternalLink>
            {" "}
            using illustrated charts and hypothetical trading examples.
          </Paragraph>

          <HammerOverview />

        </>
      }
    >

      {/* =====================================================
          DEFINITION
      ===================================================== */}

      <ArticleSection
        id="what-is-hammer"
        eyebrow="Japanese Candlestick Patterns"
        title="What Is a Hammer Candlestick Pattern?"
      >

        <Paragraph>
          A hammer is a potential bullish reversal pattern that develops after declining prices. Its appearance is characterized by a small real body positioned near the upper end of the candle, a prominent lower shadow and little or no upper shadow.
        </Paragraph>

        <Paragraph>
          The name comes from its resemblance to a hammer: the real body forms the head, while the extended lower wick resembles the handle.
        </Paragraph>

        <Paragraph>
          Unlike a conventional bullish candle with a large body, the hammer communicates information through the distance between its low and its closing price. The market traded considerably lower during the period but recovered before the candle closed.
        </Paragraph>

        <Paragraph>
          This recovery may reflect weakening selling pressure, renewed buying interest or temporary repositioning. Its significance depends on the market structure surrounding the formation.
        </Paragraph>

        <Note title="A Hammer Is a Potential Signal">
          A hammer describes completed price behavior. It does not predict the next candle with certainty and cannot establish that a sustained bullish reversal will occur.
        </Note>

      </ArticleSection>

      {/* =====================================================
          IDENTIFICATION
      ===================================================== */}

      <ArticleSection
        id="hammer-shape"
        eyebrow="Pattern Identification"
        title="How to Identify a Hammer Candlestick"
      >

        <Paragraph>
          Identifying a hammer requires more than finding a candle with a long lower wick. The relationship between the opening price, closing price and total trading range must be considered alongside the previous price trend.
        </Paragraph>

        <HammerAnatomy />

        <Panel
          title="Traditional Hammer Pattern Requirements"
          icon={<CandlestickChart size={21} />}
        >

          <DataTable
            headers={[
              "Characteristic",
              "Traditional Requirement",
            ]}
            minWidth={350}
            rows={[
              [
                "Real Body",
                "Small and near the upper end",
              ],
              [
                "Lower Wick",
                "Typically at least twice the body",
              ],
              [
                "Upper Wick",
                "Small or nearly absent",
              ],
              [
                "Body Color",
                "Green or red",
              ],
              [
                "Preceding Trend",
                <Negative>
                  Price decline
                </Negative>,
              ],
              [
                "Potential Implication",
                <Positive>
                  Bullish reversal
                </Positive>,
              ],
            ]}
          />

        </Panel>

        <SubHeading>
          Measuring the Hammer Body and Wicks
        </SubHeading>

        <Paragraph>
          The real body is calculated as the absolute difference between the opening and closing prices. The lower wick is the distance between the candle's low and the lower of the opening or closing prices. The upper wick is the distance between its high and the higher of those two prices.
        </Paragraph>

        <CandleCalculation />

        <Paragraph>
          The commonly used two-to-one wick-to-body requirement is a conventional identification guideline rather than a universal rule. Automated candlestick scanners may use different thresholds or compare the candle's total range with previous market activity.
        </Paragraph>

        <ValidShapes />

      </ArticleSection>

      {/* =====================================================
          BODY COLOR
      ===================================================== */}

      <ArticleSection
        id="green-red-hammer"
        eyebrow="Candlestick Color"
        title="Green Hammer vs. Red Hammer Candlestick"
      >

        <Paragraph>
          Both green and red candles can qualify as hammers. The distinction describes where the market closed relative to its opening price, rather than whether the overall pattern is bullish or bearish.
        </Paragraph>

        <ColorComparison />

        <SubHeading>
          Green Hammer Candlestick
        </SubHeading>

        <Paragraph>
          A green hammer closes above its opening price after trading significantly lower during the period. This demonstrates that the market recovered enough to finish above its starting point.
        </Paragraph>

        <SubHeading>
          Red Hammer Candlestick
        </SubHeading>

        <Paragraph>
          A red hammer closes below its opening price but still finishes substantially above its low. Its body can therefore remain bearish while the formation carries a potential bullish reversal interpretation.
        </Paragraph>

        <Paragraph>
          Some technical analysts prefer green hammers, but a green body does not guarantee a better outcome. A red hammer forming at an important support zone may have a more meaningful context than a green hammer appearing in an unstructured market.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          PSYCHOLOGY
      ===================================================== */}

      <ArticleSection
        id="hammer-psychology"
        eyebrow="Understanding Price Action"
        title="The Market Psychology Behind a Bullish Hammer"
      >

        <Paragraph>
          The distinctive feature of a hammer is its rejection of substantially lower prices. Although the market experiences a significant decline within the candle's range, it does not remain near its lowest point when the period ends.
        </Paragraph>

        <Panel
          title="How Hammer Price Action Can Develop"
          icon={<Activity size={21} />}
        >

          <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-4">

            {[
              {
                title: "Prior Decline",
                text:
                  "The market is already moving lower.",
                icon:
                  <TrendingDown size={20} />,
                style:
                  "bg-red-50 text-red-600",
              },
              {
                title: "Lower Prices",
                text:
                  "The price trades well below its opening level.",
                icon:
                  <Activity size={20} />,
                style:
                  "bg-red-50 text-red-600",
              },
              {
                title: "Price Recovery",
                text:
                  "The market moves away from its lowest levels.",
                icon:
                  <TrendingUp size={20} />,
                style:
                  "bg-emerald-50 text-emerald-700",
              },
              {
                title: "Hammer Close",
                text:
                  "The period ends with a small body and long lower wick.",
                icon:
                  <CandlestickChart size={20} />,
                style:
                  "bg-blue-50 text-blue-700",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
              >

                <div className="flex items-center gap-2.5">

                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.style}`}
                  >
                    {item.icon}
                  </div>

                  <div className="text-[13px] font-bold text-[#102640] sm:text-[14px]">
                    {item.title}
                  </div>

                </div>

                <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.text}
                </div>

              </div>
            ))}

          </div>

        </Panel>

        <Paragraph>
          The recovery may result from new buying activity, short covering, changes in available liquidity or a combination of these factors.
        </Paragraph>

        <Paragraph>
          Standard OHLC data does not reveal the exact sequence of all intraperiod price movements or the intentions of market participants. Hammer psychology should therefore be understood as an interpretation of price behavior, not a verified account of investor motives.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          MARKET LOCATION
      ===================================================== */}

      <ArticleSection
        id="hammer-location"
        eyebrow="Trend Context"
        title="Hammer Candlestick After a Downtrend or Uptrend"
      >

        <Paragraph>
          The same candle shape can carry different technical implications depending on where it appears. This distinction is particularly important when identifying a hammer during trending or ranging market conditions.
        </Paragraph>

        <LocationComparison />

        <SubHeading>
          Hammer After a Downtrend
        </SubHeading>

        <Paragraph>
          A recognizable price decline provides the conventional setting for a bullish hammer. The formation may indicate that lower prices encountered resistance from buying interest or reduced selling pressure.
        </Paragraph>

        <SubHeading>
          Hammer-Shaped Candle After an Uptrend
        </SubHeading>

        <Paragraph>
          When the identical candle shape develops after an advance, it is generally classified as a hanging man. Its potential implication is bearish because substantial downward movement has appeared within an otherwise rising market.
        </Paragraph>

        <SubHeading>
          Hammer in a Sideways Market
        </SubHeading>

        <Paragraph>
          A hammer-shaped candle inside a trading range may reveal a temporary rejection of the range's lower area. However, without a recognizable preceding decline, the conventional bullish reversal interpretation is less clearly established.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          CONFIRMATION
      ===================================================== */}

      <ArticleSection
        id="hammer-confirmation"
        eyebrow="Bullish Confirmation"
        title="How to Confirm a Hammer Candlestick Pattern"
      >

        <Paragraph>
          Completing a hammer is different from confirming a market reversal. Subsequent price action can help distinguish a temporary intraperiod recovery from a developing change in market direction.
        </Paragraph>

        <Panel
          title="Common Hammer Confirmation Methods"
          icon={<CheckCircle2 size={22} />}
        >

          <div className="grid gap-2.5 md:grid-cols-3">

            {[
              {
                title:
                  "Bullish Follow-Through",
                text:
                  "A subsequent candle closes higher, providing evidence that the recovery has continued.",
              },
              {
                title:
                  "Break Above the Hammer High",
                text:
                  "Price exceeds the pattern's high. Some strategies require a completed close above that level.",
              },
              {
                title:
                  "Market Structure Change",
                text:
                  "Price begins establishing higher lows or breaks a previous swing high.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >

                <div className="flex items-center gap-2 text-[14px] font-bold text-[#102640]">

                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-emerald-600"
                  />

                  {item.title}

                </div>

                <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.text}
                </div>

              </div>
            ))}

          </div>

        </Panel>

        <ConfirmationComparison />

        <Paragraph>
          Waiting for stronger confirmation may provide additional information, but it can also produce a less favorable hypothetical entry price or increase the distance to a stop-loss level.
        </Paragraph>

        <Paragraph>
          Confirmation rules therefore involve a trade-off between responsiveness and supporting evidence. No confirmation method eliminates false signals.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SUPPORT
      ===================================================== */}

      <ArticleFeaturedBroker broker={featuredArticleBroker} />

      <ArticleSection
        id="hammer-support"
        eyebrow="Support and Resistance"
        title="Using the Hammer Candlestick at Support Levels"
      >

        <Paragraph>
          A hammer can attract particular attention when it forms near an established support zone. In this situation, rejection of lower prices coincides with an area where earlier market activity suggested buying interest.
        </Paragraph>

        <Panel
          title="Illustrative Hammer Formation at Support"
          icon={<Target size={21} />}
          footnote="The shaded area represents a hypothetical support zone. Support can fail and does not guarantee a rebound."
        >

          <div className="mx-auto max-w-[650px] rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">

            <HammerChart
              variant="confirmed"
              showSupport
            />

            <div className="mt-3 flex flex-wrap justify-center gap-4 text-[11px] text-slate-600 sm:text-[12px]">

              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-emerald-100 ring-1 ring-emerald-400" />
                Support Zone
              </span>

              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-blue-600" />
                Hammer Candle
              </span>

            </div>

          </div>

        </Panel>

        <Paragraph>
          Support is better understood as an area of potential market interest than as an exact price floor. Price can temporarily move through support, recover, and subsequently break the zone again.
        </Paragraph>

        <Paragraph>
          Previous swing lows, trendlines and
          {" "}
          <InternalLink
            href={LINKS.fibonacci}
          >
            Fibonacci retracement levels
          </InternalLink>
          {" "}
          are commonly studied when assessing the location of a hammer.
        </Paragraph>

        <Paragraph>
          The
          {" "}
          <InternalLink
            href={
              LINKS.fibonacciCalculator
            }
          >
            Fibonacci calculator
          </InternalLink>
          {" "}
          provides calculated retracement and extension levels based on selected price movements.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          TRADING EXAMPLES
      ===================================================== */}

      <ArticleSection
        id="hammer-trading"
        eyebrow="Trading Applications"
        title="How Traders Use the Hammer Candlestick Pattern"
      >

        <Paragraph>
          A hammer-based trading framework typically combines pattern identification with confirmation, a defined invalidation point, position sizing and predetermined exit rules.
        </Paragraph>

        <Paragraph>
          The candlestick itself does not provide a complete trading strategy. Different entry rules can produce substantially different results even when they begin with the same pattern.
        </Paragraph>

        <Panel
          title="Comparing Hammer Entry Approaches"
          icon={<Scale size={21} />}
        >

          <DataTable
            headers={[
              "Entry Approach",
              "Trigger",
              "Main Limitation",
            ]}
            minWidth={470}
            rows={[
              [
                "Hammer Close",
                "Pattern completion",
                "No subsequent confirmation",
              ],
              [
                "Break of Hammer High",
                "Price exceeds the high",
                "Potential false breakout",
              ],
              [
                "Confirmation Candle",
                "A later bullish close",
                "Potentially delayed entry",
              ],
              [
                "Structure Break",
                "Change in swing structure",
                "Potentially wider risk distance",
              ],
            ]}
          />

        </Panel>

        <SubHeading>
          Hammer Candlestick Example in Gold Trading
        </SubHeading>

        <Paragraph>
          Consider a hypothetical decline in gold followed by a hammer that trades as low as $2,695 per ounce. Subsequent price action moves higher, and the illustrative scenario uses an entry at $2,700, a stop-loss level at $2,694 and a target at $2,712.
        </Paragraph>

        <TradingExample />

        <Paragraph>
          The entry-to-stop distance is $6 per ounce, compared with a $12 distance to the target. This produces a theoretical reward-to-risk ratio of 2:1 before transaction costs.
        </Paragraph>

        <Paragraph>
          These figures describe price distances, not total monetary profit or loss. The financial outcome depends on contract size, the number of units traded and execution conditions.
        </Paragraph>

        <Paragraph>
          Readers who are unfamiliar with the instrument can explore our
          {" "}
          <InternalLink href={LINKS.gold}>
            beginner's guide to gold trading
          </InternalLink>
          {" "}
          for additional context about market characteristics and trading risks.
        </Paragraph>

        <SubHeading>
          Hammer Candlestick Example in Forex
        </SubHeading>

        <Paragraph>
          Suppose EUR/USD forms a hammer following a decline, with its low at 1.0800. A hypothetical trading scenario uses an entry of 1.0840, a stop at 1.0790 and a target of 1.0940.
        </Paragraph>

        <Panel
          title="EUR/USD Hammer Example: Pip and Risk Calculations"
          icon={<BarChart3 size={21} />}
          footnote="Hypothetical example using the standard EUR/USD pip size of 0.0001."
        >

          <DataTable
            minWidth={350}
            headers={[
              "Trade Component",
              "Illustrative Value",
            ]}
            rows={[
              [
                "Entry Price",
                <span className="font-bold text-[#176ac8]">
                  1.0840
                </span>,
              ],
              [
                "Stop Loss",
                <Negative>
                  1.0790
                </Negative>,
              ],
              [
                "Target",
                <Positive>
                  1.0940
                </Positive>,
              ],
              [
                "Risk Distance",
                <Negative>
                  50 pips
                </Negative>,
              ],
              [
                "Reward Distance",
                <Positive>
                  100 pips
                </Positive>,
              ],
              [
                "Reward-to-Risk",
                <span className="font-bold text-[#176ac8]">
                  2:1
                </span>,
              ],
            ]}
          />

        </Panel>

        <Paragraph>
          The example does not imply that these stop-loss or target distances are suitable under every market condition. Their relevance depends on volatility, liquidity and the tested rules of the strategy.
        </Paragraph>

        <Paragraph>
          Our
          {" "}
          <InternalLink
            href={LINKS.eurusd}
          >
            EUR/USD trading guide
          </InternalLink>
          {" "}
          provides additional information about the characteristics of this major currency pair.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FAILED HAMMER
      ===================================================== */}

      <ArticleSection
        id="hammer-failure"
        eyebrow="False Reversal Signals"
        title="When Does a Hammer Candlestick Fail?"
      >

        <Paragraph>
          Hammer patterns can fail when the apparent rejection of lower prices is temporary. Instead of developing into a sustained recovery, the market may resume its previous downward movement.
        </Paragraph>

        <Panel
          title="Example of a Failed Hammer Pattern"
          icon={<CircleAlert size={22} />}
        >

          <div className="mx-auto max-w-[630px] rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">

            <HammerChart
              variant="failed"
            />

            <div className="mt-3 rounded-lg bg-red-50 p-3 text-center text-[13px] font-semibold leading-7 text-red-700">
              Price resumes its decline and breaks below the hammer's low.
            </div>

          </div>

        </Panel>

        <div className="my-5 grid gap-2.5 md:grid-cols-2">

          {[
            {
              title:
                "Persistent Bearish Momentum",
              text:
                "The recovery may represent a temporary interruption within a sustained downtrend.",
            },
            {
              title:
                "Weak Market Context",
              text:
                "The candle may appear without an established trend or meaningful price level.",
            },
            {
              title:
                "No Bullish Follow-Through",
              text:
                "Subsequent candles fail to support the potential reversal.",
            },
            {
              title:
                "News and Market Volatility",
              text:
                "New economic information may overwhelm the significance of the original pattern.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >

              <div className="flex items-center gap-2 text-[14px] font-bold text-[#102640]">

                <CircleAlert
                  size={19}
                  className="shrink-0 text-amber-600"
                />

                {item.title}

              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
                {item.text}
              </div>

            </div>
          ))}

        </div>

        <Paragraph>
          Some trading frameworks invalidate the pattern when price trades below its low, while others require a completed close below the level. The distinction can materially affect historical testing and trading outcomes.
        </Paragraph>

        <Paragraph>
          Combining chart analysis with an understanding of
          {" "}
          <InternalLink
            href={LINKS.fundamental}
          >
            fundamental analysis
          </InternalLink>
          {" "}
          can provide context for significant economic releases and changes in market expectations.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          INDICATORS
      ===================================================== */}

      <ArticleSection
        id="hammer-indicators"
        eyebrow="Technical Confluence"
        title="Combining Hammer Candlesticks With Technical Indicators"
      >

        <Paragraph>
          The hammer describes price behavior, while technical indicators can provide additional information about momentum, trend conditions and volatility. Combining these tools can support a more structured market assessment.
        </Paragraph>

        <Panel
          title="Technical Tools Used Alongside Hammer Patterns"
          icon={<Activity size={21} />}
        >

          <DataTable
            minWidth={470}
            headers={[
              "Indicator or Tool",
              "Primary Function",
              "Relevance to the Hammer",
            ]}
            rows={[
              [
                "RSI",
                "Momentum",
                "Assess changes in selling momentum",
              ],
              [
                <InternalLink
                  href={LINKS.macd}
                >
                  MACD
                </InternalLink>,
                "Trend and momentum",
                "Study momentum shifts",
              ],
              [
                <InternalLink
                  href={LINKS.atr}
                >
                  ATR
                </InternalLink>,
                "Volatility",
                "Evaluate the candle's price range",
              ],
              [
                <InternalLink
                  href={LINKS.divergence}
                >
                  Divergence
                </InternalLink>,
                "Price and indicator comparison",
                "Identify potential trend weakness",
              ],
              [
                "Moving Averages",
                "Trend assessment",
                "Evaluate the surrounding market trend",
              ],
              [
                <InternalLink
                  href={LINKS.fibonacci}
                >
                  Fibonacci
                </InternalLink>,
                "Potential technical levels",
                "Assess support and retracement areas",
              ],
            ]}
          />

        </Panel>

        <SubHeading>
          Bullish Hammer and RSI Divergence
        </SubHeading>

        <Paragraph>
          A hammer may form while price records a lower low and a momentum indicator records a higher low. This relationship is known as regular bullish divergence and may suggest that downward momentum is weakening.
                </Paragraph>

        <Paragraph>
          The combination of a hammer and
          bullish divergence may provide
          additional context about weakening
          selling momentum. However, neither
          signal guarantees that the existing
          downtrend will reverse.
        </Paragraph>

        <Paragraph>
          Read our guide to
          {" "}
          <InternalLink
            href={LINKS.divergence}
          >
            divergence in trading
          </InternalLink>
          {" "}
          to understand how differences
          between price action and momentum
          indicators are interpreted.
        </Paragraph>

        <SubHeading>
          Using the Hammer With ATR
        </SubHeading>

        <Paragraph>
          The Average True Range (ATR)
          measures market volatility rather
          than price direction. It can help
          assess whether a hammer candle
          has an unusually large range
          compared with recent price activity.
        </Paragraph>

        <Paragraph>
          A long lower wick during unusually
          volatile market conditions does
          not necessarily indicate a stronger
          bullish reversal.
        </Paragraph>

        <Paragraph>
          Traders can also use the
          {" "}
          <InternalLink
            href={LINKS.technicalAnalysis}
          >
            Broker Alarab technical analysis tools
          </InternalLink>
          {" "}
          to explore market trends,
          momentum indicators and
          relevant technical levels.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          TIMEFRAMES
      ===================================================== */}

      <ArticleSection
        id="hammer-timeframes"
        eyebrow="Chart Timeframes"
        title="What Is the Best Timeframe for Hammer Candlesticks?"
      >

        <Paragraph>
          Hammer candlesticks can form on
          virtually any chart timeframe,
          from one-minute charts to daily
          and weekly charts. There is no
          universally superior timeframe
          for identifying or analysing
          this pattern.
        </Paragraph>

        <Paragraph>
          The appropriate timeframe
          depends on the market, trading
          approach, liquidity, volatility
          and transaction costs.
        </Paragraph>

        <Panel
          title="Hammer Candlesticks Across Different Timeframes"
          icon={<BarChart3 size={22} />}
        >

          <DataTable
            minWidth={450}
            headers={[
              "Timeframe",
              "Trading Context",
              "Key Considerations",
            ]}
            rows={[
              [
                "1–5 Minutes",
                "Short-term analysis",
                "Market noise and execution costs",
              ],
              [
                "15–30 Minutes",
                "Intraday analysis",
                "Session liquidity",
              ],
              [
                "1–4 Hours",
                "Intraday and swing analysis",
                "Trend structure and support",
              ],
              [
                "Daily",
                "Swing trading analysis",
                "Economic releases and gaps",
              ],
              [
                "Weekly",
                "Longer-term analysis",
                "Wider price ranges",
              ],
            ]}
          />

        </Panel>

        <Paragraph>
          Higher timeframes may reduce
          the influence of some short-term
          price fluctuations, but they
          do not guarantee more accurate
          reversal signals. They can also
          produce wider candle ranges,
          affecting the distance between
          hypothetical entry and
          invalidation levels.
        </Paragraph>

        <Paragraph>
          Shorter timeframes are generally
          more sensitive to spreads,
          execution costs and temporary
          changes in market liquidity.
        </Paragraph>

        <Paragraph>
          In forex trading, understanding
          the differences between
          {" "}
          <InternalLink
            href={LINKS.marketHours}
          >
            forex market trading sessions
          </InternalLink>
          {" "}
          can provide additional context
          when evaluating candlestick
          formations.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SUCCESS RATE
      ===================================================== */}

      <ArticleSection
        id="hammer-success-rate"
        eyebrow="Pattern Reliability"
        title="What Is the Success Rate of the Hammer Candlestick Pattern?"
      >

        <Paragraph>
          There is no universal success rate
          for the hammer candlestick pattern.
          Its historical performance depends
          on the financial instrument,
          timeframe, market conditions,
          identification criteria and
          trading rules.
        </Paragraph>

        <Paragraph>
          Measuring the percentage of
          successful reversal signals is
          also different from measuring
          the profitability of a complete
          trading strategy.
        </Paragraph>

        <Panel
          title="Why a Higher Win Rate Does Not Always Mean Higher Profitability"
          icon={<Scale size={22} />}
          footnote="Hypothetical mathematical illustration, not historical backtesting results for the hammer pattern."
        >

          <DataTable
            minWidth={450}
            headers={[
              "Performance Metric",
              "Strategy A",
              "Strategy B",
            ]}
            rows={[
              [
                "Total Trades",
                "100",
                "100",
              ],
              [
                "Win Rate",
                "40%",
                "60%",
              ],
              [
                "Average Winning Trade",
                "$100",
                "$50",
              ],
              [
                "Average Losing Trade",
                "$50",
                "$100",
              ],
              [
                "Gross Profit",
                <Positive>
                  $4,000
                </Positive>,
                <Positive>
                  $3,000
                </Positive>,
              ],
              [
                "Gross Loss",
                <Negative>
                  $3,000
                </Negative>,
                <Negative>
                  $4,000
                </Negative>,
              ],
              [
                "Net Result Before Costs",
                <Positive>
                  +$1,000
                </Positive>,
                <Negative>
                  -$1,000
                </Negative>,
              ],
            ]}
          />

        </Panel>

        <Paragraph>
          In this hypothetical example,
          Strategy A has a lower percentage
          of winning trades but generates
          a positive overall result because
          its average winning trade is
          larger than its average loss.
        </Paragraph>

        <Paragraph>
          This illustrates why evaluating
          a candlestick strategy requires
          more than counting successful
          reversal signals.
        </Paragraph>

        <Paragraph>
          A meaningful historical test
          should include objective hammer
          identification rules, entry
          and exit conditions, a sufficiently
          large sample, transaction costs
          and consideration of changing
          market environments.
        </Paragraph>

        <Note title="Understanding Pattern Reliability">
          Published win rates should not
          be treated as universally
          applicable unless the underlying
          market, timeframe, data sample
          and testing methodology are
          clearly specified.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SIMILAR CANDLESTICK PATTERNS
      ===================================================== */}

      <ArticleSection
        id="similar-patterns"
        eyebrow="Candlestick Pattern Comparison"
        title="Hammer vs. Inverted Hammer, Hanging Man and Doji"
      >

        <Paragraph>
          Several Japanese candlestick
          patterns share visual similarities
          with the hammer. The position
          of the real body, the length
          of the shadows and the preceding
          trend help distinguish these
          formations.
        </Paragraph>

        <SimilarPatterns />

        <SubHeading>
          Hammer vs. Inverted Hammer
        </SubHeading>

        <Paragraph>
          A traditional hammer has a long
          lower wick and a small body near
          the top of its trading range.
          An inverted hammer has a long
          upper wick and a small body near
          the bottom of its range.
        </Paragraph>

        <Paragraph>
          Both patterns are traditionally
          associated with potential bullish
          reversals following price declines,
          although they represent different
          price behaviour during their
          formation.
        </Paragraph>

        <SubHeading>
          Hammer vs. Hanging Man
        </SubHeading>

        <Paragraph>
          The hammer and hanging man can
          have virtually identical shapes.
          Their primary distinction is
          the trend that precedes the
          candlestick.
        </Paragraph>

        <Paragraph>
          A hammer forms after a price
          decline, whereas a hanging man
          forms after an advance and may
          indicate emerging selling pressure.
        </Paragraph>

        <SubHeading>
          Hammer vs. Dragonfly Doji
        </SubHeading>

        <Paragraph>
          Both the hammer and dragonfly
          doji can feature a long lower
          shadow and little or no upper
          shadow.
        </Paragraph>

        <Paragraph>
          The hammer normally has a small
          but visible real body, whereas a
          dragonfly doji has identical or
          nearly identical opening and
          closing prices.
        </Paragraph>

        <Paragraph>
          Our guide to the
          {" "}
          <InternalLink href={LINKS.doji}>
            doji candlestick pattern
          </InternalLink>
          {" "}
          explains the different doji
          formations and their interpretation
          across various market conditions.
        </Paragraph>

        <Paragraph>
          Single-candle formations also
          differ from larger chart patterns
          such as the
          {" "}
          <InternalLink
            href={LINKS.headShoulders}
          >
            head and shoulders pattern
          </InternalLink>,
          {" "}
          which develops across multiple
          price swings.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          RISK MANAGEMENT
      ===================================================== */}

      <ArticleSection
        id="hammer-risk"
        eyebrow="Capital Protection"
        title="Risk Management When Trading Hammer Patterns"
      >

        <Paragraph>
          Identifying a technically correct
          hammer is only one component of
          market analysis. Position size,
          exposure, volatility and execution
          costs can significantly affect
          financial outcomes.
        </Paragraph>

        <Paragraph>
          A hammer with a particularly
          long lower wick may create
          a substantial distance between
          a hypothetical entry and the
          pattern's low. The monetary
          implications of that distance
          depend on position size and
          contract specifications.
        </Paragraph>

        <Panel
          title="Key Risk Management Considerations"
          icon={<ShieldCheck size={22} />}
        >

          <div className="grid gap-2.5 md:grid-cols-2">

            {[
              {
                title: "Pattern Invalidation",
                text:
                  "Define the price level at which the original reversal premise is no longer considered valid under the strategy's rules.",
              },
              {
                title: "Position Sizing",
                text:
                  "Assess monetary exposure using the position size, contract value and distance to the invalidation level.",
              },
              {
                title: "Risk-to-Reward Analysis",
                text:
                  "Compare potential profit distances with potential downside while considering relevant technical levels.",
              },
              {
                title: "Execution Costs",
                text:
                  "Account for spreads, commissions, slippage and possible differences between requested and executed prices.",
              },
            ].map((item) => (

              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >

                <div className="flex items-center gap-2 text-[14px] font-bold text-[#102640]">

                  <ShieldCheck
                    size={19}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {item.title}

                </div>

                <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
                  {item.text}
                </div>

              </div>

            ))}

          </div>

        </Panel>

        <Paragraph>
          Unexpected market movements
          can cause wider
          {" "}
          <InternalLink href={LINKS.spread}>
            trading spreads
          </InternalLink>
          {" "}
          or
          {" "}
          <InternalLink
            href={LINKS.slippage}
          >
            price slippage
          </InternalLink>,
          {" "}
          particularly during periods
          of elevated volatility.
        </Paragraph>

        <Paragraph>
          A stop-loss order may therefore
          be executed at a different
          price from its specified level,
          depending on market conditions
          and the applicable execution
          arrangements.
        </Paragraph>

        <Paragraph>
          For further information, see
          our guide to
          {" "}
          <InternalLink href={LINKS.risk}>
            forex risk and money management
          </InternalLink>
          {" "}
          or explore the
          {" "}
          <InternalLink
            href={LINKS.riskCalculator}
          >
            trading risk calculator
          </InternalLink>
          {" "}
          to evaluate hypothetical
          position sizes and risk exposure.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          COMMON MISTAKES
      ===================================================== */}

      <ArticleSection
        id="hammer-mistakes"
        eyebrow="Common Trading Mistakes"
        title="Common Mistakes When Analysing Hammer Candlesticks"
      >

        <Paragraph>
          Many mistakes associated with
          the hammer pattern result from
          interpreting the candle in
          isolation rather than assessing
          its surrounding market structure.
        </Paragraph>

        <div className="my-5 grid gap-2.5 md:grid-cols-2">

          {[
            {
              title: "Ignoring the Previous Trend",
              text:
                "A hammer-shaped candle does not carry the same meaning after an uptrend as it does after a downtrend.",
            },
            {
              title: "Focusing Only on Candle Color",
              text:
                "Both red and green candles can qualify as hammer patterns when the other conditions are satisfied.",
            },
            {
              title: "Reading an Unfinished Candle",
              text:
                "The body and shadows may change significantly before the candle's trading period ends.",
            },
            {
              title: "Treating Every Long Wick as a Hammer",
              text:
                "The real body, upper shadow and surrounding price action must also be considered.",
            },
            {
              title: "Assuming Reversals Are Guaranteed",
              text:
                "The existing downtrend may continue despite the appearance of a properly formed hammer.",
            },
            {
              title: "Ignoring Position Size and Costs",
              text:
                "Even a correctly interpreted pattern can lead to an unfavourable financial outcome when risk exposure is poorly understood.",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >

              <div className="flex items-center gap-2 text-[14px] font-bold text-[#102640]">

                <XCircle
                  size={19}
                  className="shrink-0 text-red-500"
                />

                {item.title}

              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
                {item.text}
              </div>

            </div>

          ))}

        </div>

        <HammerChecklist />

      </ArticleSection>

      {/* =====================================================
          CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="Key Takeaways"
        title="Understanding the Hammer Candlestick Pattern"
      >

        <Paragraph>
          The hammer is a single-candle
          formation that may indicate
          a potential bullish reversal
          after a price decline.
        </Paragraph>

        <Paragraph>
          Its distinctive small real body
          and long lower wick show that
          price recovered from substantially
          lower levels during the candle's
          trading period.
        </Paragraph>

        <Paragraph>
          Both red and green candles can
          qualify as hammers. Their
          interpretation depends on the
          preceding trend, technical
          location and subsequent
          market behaviour.
        </Paragraph>

        <Panel
          title="Essential Facts About the Hammer Pattern"
          icon={<CandlestickChart size={22} />}
        >

          <div className="grid gap-2 md:grid-cols-2">

            {[
              "The hammer forms after an identifiable price decline.",
              "Its lower wick is traditionally at least twice the real body.",
              "Its body may be either red or green.",
              "A hammer after an uptrend may instead be a hanging man.",
              "Confirmation provides context but does not guarantee a reversal.",
              "Risk management and objective testing remain essential.",
            ].map((item) => (

              <div
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-3.5"
              >

                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <span className="text-[12px] font-semibold leading-7 text-slate-700 sm:text-[14px]">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </Panel>

        <Paragraph>
          Ultimately, the hammer is best
          understood as a tool for studying
          price behaviour rather than a
          standalone prediction of future
          market direction.
        </Paragraph>

        <RelatedArticles />

        <SourcesPanel />

      </ArticleSection>

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Hammer Candlestick Pattern FAQs"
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

        <Note title="Trading Risk Disclosure">
          This article is provided for
          general educational and informational
          purposes only. It does not constitute
          a recommendation to buy or sell
          financial instruments. All illustrated
          charts and numerical trading examples
          are hypothetical. Candlestick patterns
          do not guarantee profitable results.
          Forex, CFDs and other leveraged
          financial instruments involve
          significant risk and may result
          in the loss of part or all of
          the capital invested. In certain
          circumstances, losses may exceed
          the initial deposit, depending
          on applicable account protections
          and trading conditions.
        </Note>

      </ArticleSection>

    </ArticleLayout>
  );
}