import Link from "next/link";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  ArrowRight,
  BarChart3,
  ChartCandlestick,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Globe2,
  Layers3,
  Scale,
  ShieldCheck,
  Target,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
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

const SLUG = "shooting-star-candlestick-pattern";
const CATEGORY = "Trading Education";
const CATEGORY_HREF = "/en/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Shooting Star Candlestick Pattern: Meaning and Confirmation",
  seoTitle: "Shooting Star Candlestick Pattern: Meaning and Confirmation",
  shortTitle: "Shooting Star Candlestick Pattern",
  description:
    "Learn how to identify the shooting star candlestick pattern, confirm potential bearish reversals, compare it with the inverted hammer, and understand its limitations with illustrated examples.",
  author: "Broker Alarab Editorial Team",
  published: "2027-01-01",
  modified: "2027-01-01",
  articleType: "Candlestick Patterns and Technical Analysis",
  heroAlt:
    "Shooting star candlestick pattern with a small lower body and long upper wick appearing after an uptrend",
  heroCaption:
    "The shooting star is a potential bearish reversal pattern that reflects the rejection of higher prices following an advance.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: CATEGORY_HREF,
  technical: "/en/articles/what-is-technical-analysis",
  fundamental: "/en/articles/what-is-fundamental-analysis",
  hammer: "/en/articles/hammer-candlestick-pattern",
  invertedHammer: "/en/articles/inverted-hammer-candlestick-pattern",
  hangingMan: "/en/articles/hanging-man-candlestick-pattern",
  doji: "/en/articles/doji-candlestick-pattern",
  divergence: "/en/articles/divergence-in-trading",
  macd: "/en/articles/macd-indicator",
  atr: "/en/articles/atr-indicator",
  risk: "/en/articles/forex-risk-money-management",
  fibonacci: "/en/articles/fibonacci-trading-levels",
  headShoulders: "/en/articles/head-and-shoulders-pattern",
  eurusd: "/en/articles/how-to-trade-eurusd",
  gold: "/en/articles/gold-trading-for-beginners",
  spread: "/en/articles/fixed-vs-variable-spread",
  slippage: "/en/articles/forex-slippage",
  marketHours: "/en/articles/forex-market-hours",
  riskCalculator: "/en/tools/risk-calculator",
  fibonacciCalculator: "/en/tools/fibonacci-calculator",
  broker: "/en/brokers/icmarkets",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    title: "StockCharts ChartSchool – Introduction to Candlesticks",
    url: "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/introduction-to-candlesticks",
  },
  {
    title: "TradingView – Shooting Star Candlestick Pattern",
    url: "https://www.tradingview.com/support/solutions/43000583789-shooting-star-bearish/",
  },
];

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "what-is-shooting-star", label: "What Is a Shooting Star Candlestick?" },
  { id: "shooting-star-shape", label: "Pattern Characteristics" },
  { id: "shooting-star-color", label: "Red vs. Green Shooting Star" },
  { id: "shooting-star-psychology", label: "Market Psychology" },
  { id: "shooting-star-location", label: "Shooting Star After an Uptrend or Downtrend" },
  { id: "shooting-star-gap", label: "Does a Shooting Star Require a Gap?" },
  { id: "shooting-star-confirmation", label: "Shooting Star Confirmation" },
  { id: "shooting-star-resistance", label: "Shooting Star at Resistance" },
  { id: "shooting-star-trading", label: "Practical Trading Examples" },
  { id: "shooting-star-failure", label: "Failed Shooting Star Patterns" },
  { id: "shooting-star-indicators", label: "Technical Indicators" },
  { id: "shooting-star-timeframes", label: "Best Timeframes" },
  { id: "shooting-star-success", label: "Shooting Star Success Rate" },
  { id: "similar-patterns", label: "Shooting Star vs. Similar Patterns" },
  { id: "risk-management", label: "Risk Management" },
  { id: "common-mistakes", label: "Common Trading Mistakes" },
  { id: "summary", label: "Key Takeaways" },
  { id: "faq", label: "Frequently Asked Questions" },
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
    "Shooting Star Candlestick",
    "Candlestick Patterns",
    "Technical Analysis",
    "Bearish Reversal Patterns",
    "Trading Education",
  ],
  keywords: [
    "shooting star candlestick",
    "shooting star candlestick pattern",
    "shooting star candle meaning",
    "bearish shooting star",
    "green shooting star candlestick",
    "red shooting star candlestick",
    "shooting star after uptrend",
    "shooting star after downtrend",
    "shooting star candlestick confirmation",
    "shooting star vs inverted hammer",
    "shooting star vs hanging man",
    "shooting star vs gravestone doji",
    "shooting star candlestick success rate",
    "shooting star trading strategy",
    "shooting star forex",
    "shooting star gap up",
    "bearish reversal candlestick patterns",
  ],
  about: [
    { "@type": "Thing", name: "Shooting Star Candlestick" },
    { "@type": "Thing", name: "Japanese Candlestick Patterns" },
    { "@type": "Thing", name: "Bearish Reversal Patterns" },
    { "@type": "Thing", name: "Technical Analysis" },
    { "@type": "Thing", name: "Price Action Trading" },
  ],
  sources: SOURCES,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   BROKER DATA
========================================================= */

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker(): Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "icmarkets")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) return null;

    return data as FeaturedBroker | null;
  } catch {
    return null;
  }
}

function safeExternalUrl(value: string | null): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/* =========================================================
   COLORS AND TYPES
========================================================= */

const COLORS = {
  navy: "#102640",
  blue: "#176ac8",
  gold: "#d4ad51",
  green: "#059669",
  red: "#dc2626",
  muted: "#64748b",
};

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type Variant =
  | "uptrend"
  | "confirmed"
  | "failed"
  | "downtrend"
  | "sideways";

type CandleVariant =
  | "red"
  | "green"
  | "hammer"
  | "hanging"
  | "gravestone";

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
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#f3f6f9] sm:my-7">
      <div className="flex items-center gap-2.5 bg-[#102640] px-3.5 py-3 sm:px-5 sm:py-4">
        {icon && (
          <span className="shrink-0 text-[#d9b65c]">
            {icon}
          </span>
        )}

        <div className="min-w-0 text-[14px] font-bold leading-6 text-white sm:text-[17px]">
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
                  className={`border-b border-slate-200 px-3 py-3 font-bold text-[#102640] sm:px-5 sm:py-4 ${
                    index === 0 ? "text-left" : "text-center"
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
                className={rowIndex % 2 === 0 ? "bg-white" : "bg-[#f8fafc]"}
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`border-b border-slate-100 px-3 py-3 align-middle text-slate-700 sm:px-5 sm:py-4 ${
                      cellIndex === 0
                        ? "text-left font-semibold text-[#102640]"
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
   INFORMATION CARDS
========================================================= */

function InfoCards({
  items,
}: {
  items: {
    title: string;
    description: string;
    icon: ReactNode;
  }[];
}) {
  return (
    <div className="grid auto-rows-fr gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
        >
          <div className="flex items-center gap-2.5">
            <span className="shrink-0 text-[#176ac8]">
              {item.icon}
            </span>

            <div className="text-[13px] font-bold leading-6 text-[#102640] sm:text-[15px]">
              {item.title}
            </div>
          </div>

          <div className="mt-2 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
            {item.description}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   SINGLE CANDLE GRAPHIC
========================================================= */

function CandleIcon({
  variant,
}: {
  variant: CandleVariant;
}) {
  const lowerShadow =
    variant === "hammer" ||
    variant === "hanging";

  const gravestone = variant === "gravestone";

  const color =
    variant === "green" || variant === "hammer"
      ? COLORS.green
      : gravestone
        ? COLORS.gold
        : COLORS.red;

  return (
    <svg
      viewBox="0 0 180 150"
      direction="ltr"
      role="img"
      aria-label={`${variant} candlestick illustration`}
      className="mx-auto !block h-[110px] w-full sm:h-[145px]"
    >
      <rect
        x="0" y="0"
        width="180" height="150"
        rx="9"
        fill="#f3f6f9"
      />

      <line
        x1="90" y1="23"
        x2="90" y2="129"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {gravestone ? (
        <line
          x1="65" y1="129"
          x2="115" y2="129"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ) : (
        <rect
          x="70"
          y={lowerShadow ? 27 : 99}
          width="40"
          height="26"
          rx="2"
          fill={color}
        />
      )}
    </svg>
  );
}

/* =========================================================
   CANDLE ANATOMY
========================================================= */

function ShootingStarAnatomy() {
  return (
    <Panel
      title="Anatomy of a Shooting Star Candlestick"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
          <svg
            viewBox="0 0 340 260"
            direction="ltr"
            role="img"
            aria-label="Shooting star candle showing a long upper wick and small real body near the low"
            className="!block h-auto w-full max-w-[430px]"
          >
            <line
              x1="130" y1="30"
              x2="130" y2="232"
              stroke={COLORS.red}
              strokeWidth="5"
              strokeLinecap="round"
            />

            <rect
              x="104" y="175"
              width="52" height="44"
              rx="2"
              fill={COLORS.red}
            />

            <line
              x1="74" y1="30"
              x2="74" y2="175"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

            <line x1="67" y1="30" x2="81" y2="30" stroke={COLORS.gold} strokeWidth="2" />
            <line x1="67" y1="175" x2="81" y2="175" stroke={COLORS.gold} strokeWidth="2" />

            <text
              x="63"
              y="95"
              textAnchor="end"
              fontSize="11"
              fontWeight="600"
              fill={COLORS.navy}
            >
              Upper
            </text>

            <text
              x="63"
              y="109"
              textAnchor="end"
              fontSize="11"
              fontWeight="600"
              fill={COLORS.navy}
            >
              shadow
            </text>

            {[
              { y: 30, label: "High", offset: 4 },
              { y: 175, label: "Open", offset: 4 },
              { y: 219, label: "Close", offset: 0 },
              { y: 232, label: "Low", offset: 8 },
            ].map((item) => (
              <g key={item.label}>
                <line
                  x1="161"
                  y1={item.y}
                  x2="224"
                  y2={item.y}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                />

                <text
                  x="234"
                  y={item.y + item.offset}
                  fontSize="12"
                  fontWeight="600"
                  fill={COLORS.navy}
                >
                  {item.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="grid gap-2.5">
          {[
            ["Small real body", "Positioned near the lower end of the candle's trading range."],
            ["Long upper shadow", "Typically at least twice the length of the real body."],
            ["Minimal lower shadow", "A short lower wick or no lower wick is common."],
            ["Preceding uptrend", "The context that distinguishes a shooting star from an inverted hammer."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />

                <div className="text-[13px] font-bold text-[#102640]">
                  {title}
                </div>
              </div>

              <div className="mt-1.5 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE CHART DATA
========================================================= */

const UP: Candle[] = [
  { open: 90, high: 98, low: 88, close: 95 },
  { open: 95, high: 104, low: 93, close: 101 },
  { open: 101, high: 110, low: 99, close: 107 },
  { open: 107, high: 117, low: 105, close: 114 },
  { open: 114, high: 123, low: 112, close: 120 },
  { open: 120, high: 130, low: 118, close: 127 },
  { open: 127, high: 136, low: 125, close: 133 },
];

const STAR: Candle = {
  open: 133,
  high: 145,
  low: 129,
  close: 130,
};

const DOWN: Candle[] = [
  { open: 145, high: 148, low: 136, close: 139 },
  { open: 139, high: 141, low: 129, close: 132 },
  { open: 132, high: 134, low: 120, close: 123 },
  { open: 123, high: 125, low: 113, close: 116 },
  { open: 116, high: 118, low: 105, close: 108 },
  { open: 108, high: 110, low: 95, close: 98 },
  { open: 98, high: 100, low: 88, close: 91 },
];

const CHARTS: Record<
  Variant,
  {
    candles: Candle[];
    focus: number;
    title: string;
  }
> = {
  uptrend: {
    candles: [...UP, STAR],
    focus: 7,
    title: "Shooting Star After an Uptrend",
  },

  confirmed: {
    candles: [
      ...UP,
      STAR,
      { open: 130, high: 132, low: 119, close: 122 },
      { open: 122, high: 125, low: 110, close: 114 },
      { open: 114, high: 116, low: 99, close: 102 },
    ],
    focus: 7,
    title: "Bearish Follow-Through",
  },

  failed: {
    candles: [
      ...UP,
      STAR,
      { open: 130, high: 142, low: 128, close: 140 },
      { open: 140, high: 151, low: 138, close: 149 },
      { open: 149, high: 160, low: 147, close: 157 },
    ],
    focus: 7,
    title: "Failed Shooting Star",
  },

  downtrend: {
    candles: [
      ...DOWN,
      { open: 91, high: 103, low: 90, close: 94 },
      { open: 94, high: 108, low: 92, close: 106 },
    ],
    focus: 7,
    title: "Inverted Hammer After a Downtrend",
  },

  sideways: {
    candles: [
      { open: 102, high: 111, low: 99, close: 109 },
      { open: 109, high: 112, low: 100, close: 103 },
      { open: 103, high: 110, low: 99, close: 107 },
      { open: 107, high: 110, low: 100, close: 102 },
      { open: 102, high: 113, low: 101, close: 104 },
      { open: 104, high: 110, low: 100, close: 108 },
      { open: 108, high: 111, low: 99, close: 102 },
    ],
    focus: 4,
    title: "Similar Formation in a Trading Range",
  },
};

/* =========================================================
   MARKET CHART
========================================================= */

function MarketChart({
  variant,
}: {
  variant: Variant;
}) {
  const data = CHARTS[variant];

  const width = 460;
  const height = 245;
  const left = 16;
  const right = 444;
  const top = 23;
  const bottom = 220;

  const min =
    Math.min(...data.candles.map((item) => item.low)) - 5;

  const max =
    Math.max(...data.candles.map((item) => item.high)) + 5;

  const step = (right - left) / data.candles.length;

  const y = (price: number) =>
    bottom - ((price - min) / (max - min)) * (bottom - top);

  const x = (index: number) =>
    left + index * step + step / 2;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex min-h-[56px] items-center gap-2 border-b border-slate-100 px-3.5 py-3">
        <ChartCandlestick
          size={17}
          className="shrink-0 text-[#176ac8]"
        />

        <div className="text-[13px] font-bold leading-6 text-[#102640] sm:text-[14px]">
          {data.title}
        </div>
      </div>

      <div className="p-2 sm:p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          direction="ltr"
          role="img"
          aria-label={data.title}
          className="!block h-auto w-full"
        >
          <rect
            x="0" y="0"
            width={width} height={height}
            rx="10"
            fill="#f5f8fa"
          />

          {[0, 1, 2, 3, 4].map((index) => {
            const gy = top + ((bottom - top) / 4) * index;

            return (
              <line
                key={index}
                x1={left}
                y1={gy}
                x2={right}
                y2={gy}
                stroke="#dce4ed"
                strokeWidth="1"
              />
            );
          })}

          <rect
            x={x(data.focus) - step * 0.43}
            y="10"
            width={step * 0.86}
            height={height - 20}
            fill="#e4be62"
            fillOpacity="0.22"
            rx="5"
          />

          {data.candles.map((candle, index) => {
            const color =
              candle.close >= candle.open
                ? COLORS.green
                : COLORS.red;

            const bodyTop = Math.min(
              y(candle.open),
              y(candle.close)
            );

            const bodyHeight = Math.max(
              2,
              Math.abs(y(candle.open) - y(candle.close))
            );

            return (
              <g key={index}>
                <line
                  x1={x(index)}
                  y1={y(candle.high)}
                  x2={x(index)}
                  y2={y(candle.low)}
                  stroke={color}
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <rect
                  x={x(index) - step * 0.27}
                  y={bodyTop}
                  width={step * 0.54}
                  height={bodyHeight}
                  rx="1.5"
                  fill={color}
                />
              </g>
            );
          })}

          <circle
            cx={x(data.focus)}
            cy={y(data.candles[data.focus].high) - 7}
            r="4"
            fill={COLORS.gold}
            stroke="white"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </div>
  );
}

/* =========================================================
   PATTERN OVERVIEW
========================================================= */

function PatternOverview() {
  return (
    <Panel
      title="Shooting Star Candlestick at a Glance"
      icon={<ChartCandlestick size={21} />}
      footnote="Illustrative price chart showing the formation of a shooting star after an upward price trend."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        <MarketChart variant="uptrend" />

        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["Pattern Type", "Potential Bearish Reversal", "text-red-600"],
            ["Market Context", "After an Uptrend", "text-[#102640]"],
            ["Main Feature", "Long Upper Shadow", "text-[#102640]"],
            ["Confirmation", "Bearish Follow-Through", "text-[#176ac8]"],
          ].map(([label, value, color]) => (
            <div
              key={label}
              className="flex min-h-[82px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3 text-center sm:min-h-[100px]"
            >
              <div className={`text-[13px] font-bold leading-6 sm:text-[15px] ${color}`}>
                {value}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-[12px]">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COLOR COMPARISON
========================================================= */

function ColorComparison() {
  const items = [
    {
      variant: "red" as const,
      title: "Red Shooting Star",
      subtitle: "Close Below Open",
      text: "Price fails to sustain its advance and closes below the opening level.",
      meaning: "Rejection of higher prices accompanied by a negative close.",
      color: "text-red-600",
    },
    {
      variant: "green" as const,
      title: "Green Shooting Star",
      subtitle: "Close Above Open",
      text: "Price retains a small portion of its gains despite falling substantially from the high.",
      meaning: "Potential weakness in the ability to sustain further gains.",
      color: "text-emerald-700",
    },
  ];

  return (
    <Panel
      title="Red vs. Green Shooting Star Candlesticks"
      icon={<Scale size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.variant}
            className="row-span-4 grid grid-rows-subgrid gap-0 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="border-b border-slate-100 p-2.5 text-center sm:p-3.5">
              <div className={`text-[12px] font-bold leading-6 sm:text-[16px] ${item.color}`}>
                {item.title}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[12px]">
                {item.subtitle}
              </div>
            </div>

            <div className="p-2.5 sm:p-3">
              <CandleIcon variant={item.variant} />
            </div>

            <div className="px-2.5 pb-3 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[14px]">
              {item.text}
            </div>

            <div className="mx-2.5 mb-2.5 rounded-lg bg-[#edf4fb] p-2.5 text-[11px] leading-6 text-[#102640] sm:mx-4 sm:mb-4 sm:p-3 sm:text-[13px]">
              <div className="mb-1 font-bold text-[#176ac8]">
                Potential Meaning
              </div>

              {item.meaning}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CONTEXT COMPARISON
========================================================= */

function ContextComparison() {
  const items: {
    variant: Variant;
    title: string;
    text: string;
  }[] = [
    {
      variant: "uptrend",
      title: "After an Advance",
      text: "Potential shooting star and bearish reversal warning.",
    },
    {
      variant: "downtrend",
      title: "After a Decline",
      text: "Potential inverted hammer and bullish reversal warning.",
    },
    {
      variant: "sideways",
      title: "Inside a Trading Range",
      text: "Interpretation depends on nearby technical levels and market context.",
    },
  ];

  return (
    <Panel
      title="How the Preceding Trend Changes the Pattern"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.variant} className="flex h-full flex-col gap-2">
            <MarketChart variant={item.variant} />

            <div className="flex-1 rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-[13px] font-bold text-[#102640]">
                {item.title}
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600">
                {item.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CONFIRMATION COMPARISON
========================================================= */

function ConfirmationComparison() {
  return (
    <Panel
      title="Confirmed vs. Failed Shooting Star Pattern"
      icon={<Activity size={21} />}
      footnote="Hypothetical charts showing two possible outcomes following the formation."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {[
          {
            variant: "confirmed" as const,
            title: "Bearish Confirmation",
            bg: "bg-red-50",
            color: "text-red-600",
            text: "Price breaks below the shooting star's low and develops subsequent bearish movement.",
          },
          {
            variant: "failed" as const,
            title: "Pattern Failure",
            bg: "bg-emerald-50",
            color: "text-emerald-700",
            text: "Price moves above the shooting star's high and resumes its previous upward trend.",
          },
        ].map((item) => (
          <div key={item.variant} className="flex h-full flex-col gap-2">
            <MarketChart variant={item.variant} />

            <div className={`flex-1 rounded-lg p-3 ${item.bg}`}>
              <div className={`text-[13px] font-bold ${item.color}`}>
                {item.title}
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {item.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FEATURED BROKER
========================================================= */

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl = safeExternalUrl(broker.real_account_url);
  const name = broker.name_en || broker.name || "IC Markets";

  return (
    <aside
      dir="ltr"
      aria-label={`Discover ${name}`}
      className="my-7 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-r from-[#0c1e32] via-[#102747] to-[#184575] shadow-sm"
    >
      <div className="h-[2px] bg-gradient-to-r from-[#bc9237] via-[#f6d779] to-[#bc9237]" />

      <div className="grid grid-cols-[108px_minmax(0,1fr)] items-center gap-2.5 p-3 lg:grid-cols-[150px_minmax(0,1fr)_280px] lg:gap-4 lg:p-4">
        <Link
          href={LINKS.broker}
          className="flex h-[70px] items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 !no-underline lg:h-[82px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${name} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-full !w-full !max-w-full !rounded-none object-contain"
            />
          ) : (
            <span className="p-2 text-center text-[13px] font-bold text-[#102640]">
              {name}
            </span>
          )}
        </Link>

        <div className="min-w-0">
          <div className="text-[12px] font-bold leading-5 text-[#f0d17b] md:text-[15px]">
            Discover This Trading Broker
          </div>

          <div className="mt-1 hidden text-[12px] leading-6 text-blue-100 md:block">
            Explore available trading accounts, platforms, fees and trading conditions.
          </div>
        </div>

        <div className={`col-span-2 grid gap-2 lg:col-span-1 ${
          accountUrl ? "grid-cols-2" : "grid-cols-1"
        }`}>
          <Link
            href={LINKS.broker}
            className="flex min-h-[36px] items-center justify-center rounded-lg border border-white/20 bg-white/5 px-2 py-2 text-center !text-[12px] font-bold !text-white !no-underline hover:bg-white/10 md:min-h-[42px]"
          >
            Read Review
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[36px] items-center justify-center rounded-lg bg-gradient-to-r from-[#e1b84f] to-[#f5d477] px-2 py-2 text-center !text-[12px] font-bold !text-[#102640] !no-underline hover:brightness-105 md:min-h-[42px]"
            >
              Open Account
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2 text-center text-[10px] leading-5 text-blue-100 sm:text-[11px]">
        Broker Alarab may receive compensation through referral links.
        Leveraged trading involves the risk of capital loss.
      </div>
    </aside>
  );
}

/* =========================================================
   GAP COMPARISON
========================================================= */

function GapComparison() {
  return (
    <Panel
      title="Shooting Star With and Without a Price Gap"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {[
          {
            title: "With a Price Gap",
            gap: true,
            text: "The candle opens above the previous close, as may occur between stock market sessions.",
          },
          {
            title: "Without a Price Gap",
            gap: false,
            text: "The candle opens near the preceding close, as frequently occurs in forex markets.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
          >
            <div className="mb-2 text-center text-[12px] font-bold text-[#102640] sm:text-[15px]">
              {item.title}
            </div>

            <svg
              viewBox="0 0 240 180"
              direction="ltr"
              role="img"
              aria-label={item.title}
              className="!block h-auto w-full rounded-lg"
            >
              <rect
                x="0" y="0"
                width="240" height="180"
                rx="8"
                fill="#f3f6f9"
              />

              {[40, 80, 120, 160].map((gy) => (
                <line
                  key={gy}
                  x1="8" y1={gy}
                  x2="232" y2={gy}
                  stroke="#dce4ed"
                />
              ))}

              {[
                { x: 40, top: 120, bottom: 146 },
                { x: 85, top: 101, bottom: 124 },
                { x: 130, top: 76, bottom: 101 },
              ].map((candle) => (
                <g key={candle.x}>
                  <line
                    x1={candle.x}
                    y1={candle.top - 6}
                    x2={candle.x}
                    y2={candle.bottom + 7}
                    stroke={COLORS.green}
                    strokeWidth="2"
                  />

                  <rect
                    x={candle.x - 10}
                    y={candle.top}
                    width="20"
                    height={candle.bottom - candle.top}
                    fill={COLORS.green}
                    rx="1"
                  />
                </g>
              ))}

              <line
                x1="188"
                y1={item.gap ? 11 : 22}
                x2="188"
                y2={item.gap ? 62 : 90}
                stroke={COLORS.red}
                strokeWidth="2.5"
              />

              <rect
                x="177"
                y={item.gap ? 46 : 76}
                width="22"
                height={item.gap ? 12 : 11}
                rx="1"
                fill={COLORS.red}
              />

              {item.gap && (
                <rect
                  x="159" y="62"
                  width="58" height="14"
                  rx="2"
                  fill="#d4ad51"
                  fillOpacity="0.25"
                  stroke="#d4ad51"
                  strokeDasharray="3 3"
                />
              )}
            </svg>

            <div className="mt-2 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {item.text}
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
  const patterns: {
    variant: CandleVariant;
    title: string;
    location: string;
    meaning: string;
    color: string;
  }[] = [
    {
      variant: "red",
      title: "Shooting Star",
      location: "After an uptrend",
      meaning: "Potential bearish reversal",
      color: "text-red-600",
    },
    {
      variant: "green",
      title: "Inverted Hammer",
      location: "After a downtrend",
      meaning: "Potential bullish reversal",
      color: "text-emerald-700",
    },
    {
      variant: "hanging",
      title: "Hanging Man",
      location: "After an uptrend",
      meaning: "Potential bearish reversal",
      color: "text-red-600",
    },
    {
      variant: "hammer",
      title: "Hammer",
      location: "After a downtrend",
      meaning: "Potential bullish reversal",
      color: "text-emerald-700",
    },
    {
      variant: "gravestone",
      title: "Gravestone Doji",
      location: "Various contexts",
      meaning: "Context-dependent signal",
      color: "text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="Shooting Star vs. Similar Candlestick Patterns"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {patterns.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex min-h-[64px] items-center justify-center border-b border-slate-100 p-2.5 text-center">
              <div className="text-[12px] font-bold leading-6 text-[#102640] sm:text-[14px]">
                {item.title}
              </div>
            </div>

            <div className="p-2.5">
              <CandleIcon variant={item.variant} />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-2 px-2.5 pb-3 text-center">
              <div className="text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {item.location}
              </div>

              <div className={`flex min-h-[48px] items-center justify-center rounded-lg bg-slate-50 p-2 text-[11px] font-bold leading-5 sm:text-[12px] ${item.color}`}>
                {item.meaning}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HYPOTHETICAL RISK EXAMPLE
========================================================= */

function RiskExample() {
  return (
    <Panel
      title="Hypothetical EUR/USD Risk-to-Reward Example"
      icon={<Target size={21} />}
      footnote="Illustrative prices only. Trading costs are excluded, and the example is not a trading recommendation."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <svg
            viewBox="0 0 340 270"
            direction="ltr"
            role="img"
            aria-label="Hypothetical short position showing a planned risk of 35 pips and potential reward of 70 pips"
            className="!block h-auto w-full"
          >
            <rect
              x="16" y="25"
              width="180" height="70"
              rx="4"
              fill="#fee2e2"
            />

            <rect
              x="16" y="95"
              width="180" height="140"
              rx="4"
              fill="#d1fae5"
            />

            {[
              { y: 25, label: "Stop Loss", value: "1.1075", color: COLORS.red },
              { y: 95, label: "Entry", value: "1.1040", color: COLORS.blue },
              { y: 235, label: "Target", value: "1.0970", color: COLORS.green },
            ].map((item) => (
              <g key={item.label}>
                <line
                  x1="16"
                  y1={item.y}
                  x2="207"
                  y2={item.y}
                  stroke={item.color}
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />

                <text
                  x="219"
                  y={item.y + 3}
                  fontSize="12"
                  fontWeight="700"
                  fill={item.color}
                >
                  {item.label}
                </text>

                <text
                  x="219"
                  y={item.y + 20}
                  fontSize="11"
                  fill={COLORS.navy}
                >
                  {item.value}
                </text>
              </g>
            ))}

            <text
              x="106" y="64"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill={COLORS.red}
            >
              Risk: 35 pips
            </text>

            <text
              x="106" y="173"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill={COLORS.green}
            >
              Reward: 70 pips
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["Hypothetical Entry", "1.1040", "text-[#176ac8]"],
            ["Stop Loss", "1.1075", "text-red-600"],
            ["Profit Target", "1.0970", "text-emerald-700"],
            ["Risk-to-Reward", "1:2", "text-[#102640]"],
          ].map(([label, value, color]) => (
            <div
              key={label}
              className="flex min-h-[86px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3 text-center"
            >
              <div className={`text-[19px] font-bold tabular-nums sm:text-[22px] ${color}`}>
                {value}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-[12px]">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "What is a shooting star candlestick pattern?",
    answer:
      "A shooting star is a single-candle formation with a small real body near the bottom of its range, a long upper shadow and little or no lower shadow. It develops after an advance and warns of a potential bearish reversal.",
  },
  {
    question: "Is the shooting star candlestick bullish or bearish?",
    answer:
      "The shooting star is traditionally classified as a potential bearish reversal pattern. However, its appearance alone does not establish that the preceding uptrend has ended.",
  },
  {
    question: "Can a shooting star candlestick be green?",
    answer:
      "Yes. Both red and green candles can qualify as shooting stars. Their identification depends primarily on candle geometry and the preceding upward price movement.",
  },
  {
    question: "What does a shooting star after a downtrend mean?",
    answer:
      "The same candle shape following a decline is generally called an inverted hammer, which is associated with a potential bullish reversal.",
  },
  {
    question: "What is the difference between a shooting star and an inverted hammer?",
    answer:
      "They can have identical shapes, but a shooting star appears after an advance and an inverted hammer appears after a decline. Their potential reversal implications are therefore opposite.",
  },
  {
    question: "How do traders confirm a shooting star candlestick?",
    answer:
      "Common confirmation methods include a lower close on the following candle, a break below the shooting star's low or a bearish market structure break. None guarantees a sustained reversal.",
  },
  {
    question: "Does a shooting star require a gap up?",
    answer:
      "Some classical definitions require the shooting star's real body to gap above the previous candle's body. Many modern interpretations accept similar formations without a gap, particularly in continuously traded markets.",
  },
  {
    question: "What is the difference between a shooting star and a hanging man?",
    answer:
      "Both are potential bearish reversal patterns that follow an advance. The shooting star has a long upper shadow, while the hanging man has a long lower shadow.",
  },
  {
    question: "What invalidates a shooting star pattern?",
    answer:
      "A sustained advance above the shooting star's high can undermine the bearish reversal interpretation. The precise invalidation condition depends on the analytical or trading rules used.",
  },
  {
    question: "What is the shooting star candlestick success rate?",
    answer:
      "There is no universal success rate. Results depend on the asset, timeframe, pattern definition, confirmation criteria, exit rules, trading costs and historical sample.",
  },
  {
    question: "Which timeframe is best for the shooting star pattern?",
    answer:
      "There is no universally best timeframe. Shooting stars can be studied on intraday, daily and weekly charts, with their practical relevance depending on market conditions and strategy definitions.",
  },
  {
    question: "Can the shooting star pattern be used in forex and gold trading?",
    answer:
      "Yes. Shooting stars can appear in forex, gold, stocks, indices and other markets. Their interpretation should account for market-specific conditions, liquidity and execution costs.",
  },
];

/* =========================================================
   ENGLISH ARTICLE PAGE
========================================================= */

export default async function ShootingStarEnglishPage() {
  const broker = await getFeaturedBroker();

  return (
    <ArticleLayout
      language="en"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={CATEGORY}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE.heroAlt}
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={<ArticleStructuredData config={ARTICLE_SEO} />}
      introduction={
        <>
          <Paragraph>
            The{" "}
            <Strong>shooting star candlestick pattern</Strong>{" "}
            is a single-candle formation associated with potential
            bearish reversals. It appears after an upward price
            movement and is identified by a small real body near
            the candle's low and a prominent upper shadow.
          </Paragraph>

          <Paragraph>
            The long upper wick shows that the market traded at
            substantially higher prices but failed to sustain
            those levels by the close. Within an uptrend, this
            behavior may provide an early warning of emerging
            selling pressure.
          </Paragraph>

          <Paragraph>
            This guide explains how to identify a shooting star,
            evaluate bearish confirmation, distinguish it from
            an inverted hammer and recognize its limitations.
            Illustrated examples demonstrate how the formation
            fits into a broader{" "}
            <InternalLink href={LINKS.technical}>
              technical analysis framework
            </InternalLink>{" "}
            across forex, stocks and commodity markets.
          </Paragraph>

          <PatternOverview />
        </>
      }
    >
      {/* =====================================================
          DEFINITION
      ===================================================== */}

      <ArticleSection
        id="what-is-shooting-star"
        eyebrow="Japanese Candlestick Patterns"
        title="What Is a Shooting Star Candlestick Pattern?"
      >
        <Paragraph>
          A shooting star is a potential bearish reversal
          formation that develops after rising prices. During
          the candle's period, the market reaches a relatively
          high level before closing near its opening price.
        </Paragraph>

        <Paragraph>
          This produces a long upper wick, a comparatively
          small real body and a short or nonexistent lower
          shadow.
        </Paragraph>

        <Paragraph>
          Its potential significance comes from the combination
          of rejected higher prices and a preceding upward
          movement. The candle suggests that maintaining the
          advance may have become more difficult.
        </Paragraph>

        <Paragraph>
          The shooting star can look identical to the{" "}
          <InternalLink href={LINKS.invertedHammer}>
            inverted hammer candlestick
          </InternalLink>
          . However, the preceding trend changes the pattern's
          classification and potential implications.
        </Paragraph>

        <Note title="A Shooting Star Is a Warning, Not a Guaranteed Sell Signal">
          A shooting star does not establish that sellers have
          gained lasting control. The formation may reflect
          temporary profit-taking or short-term volatility
          rather than the beginning of a sustained decline.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PATTERN CHARACTERISTICS
      ===================================================== */}

      <ArticleSection
        id="shooting-star-shape"
        eyebrow="Pattern Identification"
        title="How to Identify a Shooting Star Candlestick"
      >
        <Paragraph>
          Correct identification requires more than locating
          a candle with a long upper wick. The position of
          its real body, the relative shadow lengths and the
          surrounding trend must also be considered.
        </Paragraph>

        <ShootingStarAnatomy />

        <SubHeading>
          Calculating the Real Body and Upper Shadow
        </SubHeading>

        <Paragraph>
          A commonly used guideline is that the upper shadow
          should measure at least twice the length of the real
          body, while the lower shadow should remain relatively
          small.
        </Paragraph>

        <Panel
          title="Shooting Star Candlestick Measurements"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["Component", "Calculation", "Example"]}
            minWidth={450}
            rows={[
              ["Open", "Opening price", "120"],
              ["High", "Highest price", "129"],
              ["Low", "Lowest price", "117"],
              ["Close", "Closing price", "118"],
              ["Real body", "|Close - Open|", "2"],
              ["Upper shadow", "High - Max(Open, Close)", "9"],
              ["Lower shadow", "Min(Open, Close) - Low", "1"],
              ["Upper shadow / body", "9 ÷ 2", "4.5:1"],
            ]}
          />
        </Panel>

        <Paragraph>
          In this example, the upper shadow measures nine
          price units and the real body measures two.
          The upper wick is therefore 4.5 times the body.
        </Paragraph>

        <Paragraph>
          If this candle follows a recognizable upward
          movement, it satisfies commonly used shooting star
          geometry criteria. Different charting platforms
          may apply additional or alternative requirements.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          CANDLE COLOR
      ===================================================== */}

      <ArticleSection
        id="shooting-star-color"
        eyebrow="Candlestick Variations"
        title="Red vs. Green Shooting Star Candlestick"
      >
        <Paragraph>
          A shooting star does not have to be red. Both
          bullish-colored and bearish-colored real bodies
          can qualify, provided the candle meets the
          relevant shape and market-context requirements.
        </Paragraph>

        <ColorComparison />

        <SubHeading>
          Is a Red Shooting Star More Reliable?
        </SubHeading>

        <Paragraph>
          A red shooting star may appear more immediately
          bearish because it closes below its opening price.
          A green shooting star retains some gains despite
          rejecting substantially higher levels.
        </Paragraph>

        <Paragraph>
          However, candle color alone does not establish
          which formation has a higher probability of
          success. Trend strength, resistance levels and
          subsequent price action remain important.
        </Paragraph>

        <Paragraph>
          A green shooting star at an established resistance
          area may be followed by a decline, while a red
          formation in a strong uptrend may be followed by
          further gains.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET PSYCHOLOGY
      ===================================================== */}

      <ArticleSection
        id="shooting-star-psychology"
        eyebrow="Price Action Psychology"
        title="The Market Psychology Behind the Shooting Star"
      >
        <Paragraph>
          The shooting star is useful for illustrating the
          difference between reaching a high price and being
          able to maintain that price.
        </Paragraph>

        <Panel
          title="Understanding the Shooting Star Formation"
          icon={<Activity size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Established Buying Pressure",
                description:
                  "The market has been advancing before the formation appears.",
                icon: <TrendingUp size={19} />,
              },
              {
                title: "Attempted Trend Continuation",
                description:
                  "Price reaches substantially higher levels during the candle's period.",
                icon: <Activity size={19} />,
              },
              {
                title: "Rejection of Higher Prices",
                description:
                  "Price moves away from its high and closes near the lower end of the range.",
                icon: <TrendingDown size={19} />,
              },
            ]}
          />
        </Panel>

        <SubHeading>
          What Does the Long Upper Wick Tell Traders?
        </SubHeading>

        <Paragraph>
          The upper wick records the distance between the
          candle's high and the upper boundary of its real
          body. A prominent upper shadow indicates that
          higher prices were not maintained through the close.
        </Paragraph>

        <Paragraph>
          This behavior can result from increased selling,
          reduced buying interest, profit-taking or other
          developments affecting market demand.
        </Paragraph>

        <Paragraph>
          OHLC data alone cannot identify the precise motivations
          of market participants or reconstruct every movement
          within the period. The psychological interpretation
          is therefore an explanation of possible market behavior,
          rather than a confirmed account of participant intentions.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PATTERN LOCATION
      ===================================================== */}

      <ArticleSection
        id="shooting-star-location"
        eyebrow="Trend Context"
        title="Shooting Star After an Uptrend or Downtrend"
      >
        <Paragraph>
          The shooting star is one of the clearest examples
          of why candlestick patterns cannot be identified
          by shape alone.
        </Paragraph>

        <ContextComparison />

        <SubHeading>
          Shooting Star After an Uptrend
        </SubHeading>

        <Paragraph>
          Following a sequence of higher highs and higher
          lows, a shooting star may warn that the market is
          struggling to extend its previous advance.
        </Paragraph>

        <SubHeading>
          Shooting Star After a Downtrend
        </SubHeading>

        <Paragraph>
          A candle with identical geometry following a
          decline is generally classified as an inverted
          hammer. In that context, the attempted move toward
          higher prices may carry potential bullish implications.
        </Paragraph>

        <SubHeading>
          Shooting Star During a Bearish Pullback
        </SubHeading>

        <Paragraph>
          A shooting star can appear after a temporary
          upward correction within a broader downtrend.
          Its significance may then relate to the potential
          end of that correction rather than the start of
          an entirely new bearish market.
        </Paragraph>

        <Paragraph>
          Inside a sideways range, a long upper wick can
          simply represent another test of resistance.
          Without a preceding advance, the classical
          shooting star interpretation becomes less appropriate.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PRICE GAPS
      ===================================================== */}

      <ArticleSection
        id="shooting-star-gap"
        eyebrow="Classical and Modern Pattern Definitions"
        title="Does a Shooting Star Candlestick Require a Gap Up?"
      >
        <Paragraph>
          Some classical descriptions of the shooting star
          include an upward gap between the real body of
          the formation and the real body of the preceding
          candle.
        </Paragraph>

        <Paragraph>
          This characteristic is relevant to markets with
          defined trading sessions, where opening prices
          may differ substantially from the previous close.
        </Paragraph>

        <GapComparison />

        <Paragraph>
          In forex, where trading is generally continuous
          throughout the working week, comparable candle
          formations frequently appear without a clear gap.
        </Paragraph>

        <Paragraph>
          Consequently, many modern pattern definitions
          focus on the preceding advance, the long upper
          shadow and the small lower body rather than making
          a price gap mandatory.
        </Paragraph>

        <Note title="Pattern Definitions Can Differ">
          A candle without a gap may qualify under many modern
          shooting star definitions while failing to satisfy
          a stricter classical definition. This distinction
          matters when comparing historical performance statistics.
        </Note>
      </ArticleSection>

      {/* =====================================================
          CONFIRMATION
      ===================================================== */}

      <ArticleSection
        id="shooting-star-confirmation"
        eyebrow="Bearish Reversal Confirmation"
        title="How to Confirm a Shooting Star Candlestick"
      >
        <Paragraph>
          A shooting star records the rejection of higher
          prices during one period. Confirmation examines
          whether that rejection develops into further
          downward price movement.
        </Paragraph>

        <Panel
          title="Common Shooting Star Confirmation Methods"
          icon={<CheckCircle2 size={21} />}
        >
          <DataTable
            headers={["Method", "What Traders Observe", "Limitation"]}
            minWidth={540}
            rows={[
              [
                "Lower close",
                "A subsequent candle closes below the shooting star's body",
                "May provide only early evidence",
              ],
              [
                "Break below the low",
                "Price moves below the formation's lowest point",
                "The breakout may fail",
              ],
              [
                "Close below the low",
                "A subsequent candle closes beneath the formation",
                "May provide later confirmation",
              ],
              [
                "Market structure break",
                "Price breaks a relevant preceding swing low",
                "Requires further price development",
              ],
              [
                "Resistance rejection",
                "The market fails to sustain a resistance breakout",
                "Resistance may subsequently break",
              ],
            ]}
          />
        </Panel>

        <ConfirmationComparison />

        <Paragraph>
          Earlier confirmation methods may identify a
          potential reversal before more demanding conditions
          are satisfied. More restrictive approaches may
          produce fewer signals or identify them after
          price has already moved considerably.
        </Paragraph>

        <Paragraph>
          These alternatives involve trade-offs that can
          only be assessed meaningfully within clearly
          defined analytical or trading rules.
        </Paragraph>

        <Note title="Confirmation Does Not Guarantee a Reversal">
          Price may break below the shooting star's low and
          subsequently recover above its high. Even apparently
          confirmed reversal patterns can fail.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FEATURED BROKER
      ===================================================== */}

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          RESISTANCE
      ===================================================== */}

      <ArticleSection
        id="shooting-star-resistance"
        eyebrow="Support and Resistance"
        title="Shooting Star Candlestick at Resistance"
      >
        <Paragraph>
          Resistance can provide additional context when
          a shooting star appears following an upward move.
          The long upper shadow may reflect an unsuccessful
          attempt to maintain prices above a technical area.
        </Paragraph>

        <Panel
          title="Technical Areas to Evaluate With a Shooting Star"
          icon={<Target size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Previous Swing High",
                description:
                  "A historical high where the market previously encountered selling pressure.",
                icon: <TrendingUp size={18} />,
              },
              {
                title: "Fibonacci Retracement",
                description:
                  "A potential retracement level calculated from a previous price movement.",
                icon: <Target size={18} />,
              },
              {
                title: "Upper Channel Boundary",
                description:
                  "An area where price may encounter a temporary change in direction.",
                icon: <Activity size={18} />,
              },
              {
                title: "Psychological Level",
                description:
                  "A round-number price area that may attract increased market attention.",
                icon: <Scale size={18} />,
              },
              {
                title: "Higher-Timeframe Resistance",
                description:
                  "A price zone visible on broader daily or weekly charts.",
                icon: <Clock3 size={18} />,
              },
              {
                title: "Previous Broken Support",
                description:
                  "A former support area that may act as resistance when retested.",
                icon: <TrendingDown size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          Our{" "}
          <InternalLink href={LINKS.fibonacci}>
            Fibonacci retracement guide
          </InternalLink>{" "}
          explains how potential retracement areas are
          identified. The{" "}
          <InternalLink href={LINKS.fibonacciCalculator}>
            Fibonacci calculator
          </InternalLink>{" "}
          can also be used to explore hypothetical technical
          levels.
        </Paragraph>

        <Paragraph>
          The combination of resistance and a shooting star
          does not make the price level unbreakable.
          A strong advance can continue through both the
          resistance area and the formation's high.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PRACTICAL EXAMPLES
      ===================================================== */}

      <ArticleSection
        id="shooting-star-trading"
        eyebrow="Practical Trading Examples"
        title="How Traders Analyze the Shooting Star Pattern"
      >
        <Paragraph>
          A structured analysis separates pattern recognition
          from confirmation and risk assessment.
          The following illustrations demonstrate how these
          elements can be considered together.
        </Paragraph>

        <Panel
          title="A Structured Shooting Star Analysis"
          icon={<ChartCandlestick size={21} />}
        >
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              ["1", "Identify the Advance", "Evaluate the preceding upward price movement."],
              ["2", "Inspect the Candle", "Compare the real body and upper and lower shadows."],
              ["3", "Evaluate Confirmation", "Observe subsequent closes and price structure."],
              ["4", "Define Invalidation", "Identify conditions that would undermine the bearish interpretation."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#102640] text-xs font-bold text-white">
                    {number}
                  </span>

                  <div className="text-[12px] font-bold leading-5 text-[#102640] sm:text-[14px]">
                    {title}
                  </div>
                </div>

                <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                  {description}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <SubHeading>
          Example 1: Shooting Star on EUR/USD
        </SubHeading>

        <Paragraph>
          Assume EUR/USD has been advancing toward a
          potential resistance area. A candlestick develops
          with the following hypothetical prices.
        </Paragraph>

        <Panel
          title="Hypothetical EUR/USD Shooting Star"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["Measurement", "Value"]}
            minWidth={270}
            rows={[
              ["Opening price", "1.1050"],
              ["Highest price", "1.1070"],
              ["Lowest price", "1.1043"],
              ["Closing price", "1.1045"],
              ["Real body", "5 pips"],
              ["Upper shadow", "20 pips"],
              ["Lower shadow", "2 pips"],
              ["Upper shadow / body", "4:1"],
            ]}
          />
        </Panel>

        <Paragraph>
          The upper shadow is four times the size of the
          real body. Combined with the preceding advance,
          this satisfies commonly used shooting star
          identification criteria.
        </Paragraph>

        <Paragraph>
          Subsequent price movement below 1.1043 would be
          consistent with one possible bearish confirmation rule.
        </Paragraph>

        <RiskExample />

        <Paragraph>
          In the illustrated scenario, the distance from
          the hypothetical entry to the stop is 35 pips.
          The distance to the potential target is 70 pips,
          producing a theoretical risk-to-reward ratio of
          1:2 before execution costs.
        </Paragraph>

        <Paragraph>
          This ratio describes planned price distances,
          rather than the likelihood of achieving either
          outcome. For additional currency-pair context,
          see our guide on{" "}
          <InternalLink href={LINKS.eurusd}>
            how to trade EUR/USD
          </InternalLink>.
        </Paragraph>

        <SubHeading>
          Example 2: Shooting Star in the Gold Market
        </SubHeading>

        <Paragraph>
          Assume gold has advanced toward resistance.
          A hypothetical candle opens at $2,720, reaches
          $2,738, records a low of $2,714 and closes at
          $2,716.
        </Paragraph>

        <Paragraph>
          Its real body measures $4, its upper shadow
          measures $18 and its lower shadow measures $2.
          The candle demonstrates a pronounced rejection
          of higher prices during the period.
        </Paragraph>

        <Paragraph>
          A subsequent decline below $2,714 could be
          consistent with bearish follow-through.
          A sustained advance above $2,738 would
          undermine the reversal interpretation.
        </Paragraph>

        <Paragraph>
          Gold is also influenced by interest-rate
          expectations, currency movements and economic
          announcements. Our{" "}
          <InternalLink href={LINKS.gold}>
            gold trading guide for beginners
          </InternalLink>{" "}
          discusses these factors in greater detail.
        </Paragraph>

        <SubHeading>
          Example 3: Shooting Star in the Stock Market
        </SubHeading>

        <Paragraph>
          Consider a stock that advances from $45 to $52
          over several sessions. The next session opens
          at $53, reaches a high of $55, records a low
          of $52.50 and closes at $52.60.
        </Paragraph>

        <Paragraph>
          The candle has a relatively small real body and
          a prominent upper shadow. It also opens above
          the previous session's closing price.
        </Paragraph>

        <Paragraph>
          This illustrates how a shooting star may develop
          following an opening gap. Company-specific news,
          reported trading volume and subsequent session
          behavior can contribute additional context.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FAILED PATTERNS
      ===================================================== */}

      <ArticleSection
        id="shooting-star-failure"
        eyebrow="False Reversal Signals"
        title="When Does the Shooting Star Pattern Fail?"
      >
        <Paragraph>
          A shooting star fails as a bearish reversal warning
          when the market resumes its advance rather than
          developing a meaningful downward movement.
        </Paragraph>

        <Panel
          title="Example of a Failed Shooting Star"
          icon={<AlertTriangle size={21} />}
        >
          <MarketChart variant="failed" />

          <div className="mt-3 rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-[12px] leading-6 text-emerald-800 sm:text-[13px]">
            Price exceeds the shooting star's high and
            continues establishing higher levels.
            The underlying uptrend remains intact.
          </div>
        </Panel>

        <Paragraph>
          Pattern failure may also occur after initial
          bearish follow-through. An apparent reversal may
          develop into a temporary correction before the
          broader uptrend resumes.
        </Paragraph>

        <SubHeading>Why Shooting Star Patterns Can Fail</SubHeading>

        <ul className="my-3 list-disc space-y-2 pl-5 text-[14px] leading-7 text-slate-700">
          <li>Persistent buying pressure within a strong uptrend.</li>
          <li>A breakout through the nearby resistance area.</li>
          <li>Insufficient bearish follow-through.</li>
          <li>Temporary volatility during an economic announcement.</li>
          <li>Conflict with a stronger higher-timeframe trend.</li>
          <li>Changes in market expectations after the formation.</li>
        </ul>

        <Paragraph>
          Understanding the broader economic environment
          through{" "}
          <InternalLink href={LINKS.fundamental}>
            fundamental analysis
          </InternalLink>{" "}
          can provide additional context when technical
          expectations fail to develop.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TECHNICAL INDICATORS
      ===================================================== */}

      <ArticleSection
        id="shooting-star-indicators"
        eyebrow="Technical Analysis Tools"
        title="Combining the Shooting Star With Technical Indicators"
      >
        <Paragraph>
          Technical indicators can help investigate whether
          a shooting star appears alongside weakening
          momentum, unusual volatility or a significant
          resistance area.
        </Paragraph>

        <Panel
          title="Indicators Used With the Shooting Star"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={["Indicator", "Primary Function", "Potential Application"]}
            minWidth={535}
            rows={[
              [
                "RSI",
                "Momentum measurement",
                "Assess changes in buying momentum",
              ],
              [
                <InternalLink key="macd" href={LINKS.macd}>MACD</InternalLink>,
                "Trend and momentum",
                "Evaluate changes in bullish momentum",
              ],
              [
                <InternalLink key="divergence" href={LINKS.divergence}>Divergence</InternalLink>,
                "Price and indicator comparison",
                "Investigate possible momentum disagreement",
              ],
              [
                <InternalLink key="atr" href={LINKS.atr}>ATR</InternalLink>,
                "Volatility",
                "Compare candle range with recent volatility",
              ],
              [
                "Moving averages",
                "Trend assessment",
                "Evaluate the broader market direction",
              ],
              [
                "Volume",
                "Market activity",
                "Assess activity surrounding the rejection",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Shooting Star and Bearish RSI Divergence
        </SubHeading>

        <Paragraph>
          Regular bearish divergence occurs when price
          establishes a higher high while a momentum
          indicator establishes a lower high.
        </Paragraph>

        <Paragraph>
          A shooting star near the second price high may
          invite further examination of whether the rejection
          coincides with weakening bullish momentum.
        </Paragraph>

        <Paragraph>
          Bearish divergence can persist while prices
          continue advancing. Our{" "}
          <InternalLink href={LINKS.divergence}>
            divergence trading guide
          </InternalLink>{" "}
          explains its different forms and limitations.
        </Paragraph>

        <SubHeading>
          Shooting Star and Trading Volume
        </SubHeading>

        <Paragraph>
          In markets with reported transaction volume,
          such as listed stocks and exchange-traded futures,
          traders can compare activity during the shooting
          star with preceding periods.
        </Paragraph>

        <Paragraph>
          Elevated volume may indicate heightened participation,
          but it does not establish that the market will
          continue falling.
        </Paragraph>

        <Paragraph>
          Many retail spot forex platforms use tick volume
          or volume information from individual providers.
          These figures do not necessarily represent
          aggregate trading volume across the global forex market.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TIMEFRAMES
      ===================================================== */}

      <ArticleSection
        id="shooting-star-timeframes"
        eyebrow="Chart Timeframes"
        title="What Is the Best Timeframe for a Shooting Star?"
      >
        <Paragraph>
          The shooting star can appear on intraday,
          daily and weekly candlestick charts. Its
          practical significance depends on the duration
          of the candle and the surrounding price structure.
        </Paragraph>

        <Panel
          title="Shooting Star Across Different Timeframes"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={["Timeframe", "Typical Application", "Main Consideration"]}
            minWidth={490}
            rows={[
              ["5–15 minutes", "Short-term analysis", "Intraday noise and execution costs"],
              ["1 hour", "Intraday analysis", "Session activity and economic releases"],
              ["4 hours", "Multi-session analysis", "Broader price structure"],
              ["Daily", "Swing and trend analysis", "Slower confirmation"],
              ["Weekly", "Longer-term analysis", "Fewer signals and wider candle ranges"],
            ]}
          />
        </Panel>

        <Paragraph>
          Shorter timeframes may generate more formations
          but can also be more sensitive to market noise
          and trading costs. Higher timeframes aggregate
          price activity over longer periods without
          guaranteeing superior pattern reliability.
        </Paragraph>

        <Paragraph>
          Changes in liquidity across the major{" "}
          <InternalLink href={LINKS.marketHours}>
            forex trading sessions
          </InternalLink>{" "}
          may also influence candle formation and the
          practical relevance of intraday signals.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SUCCESS RATE
      ===================================================== */}

      <ArticleSection
        id="shooting-star-success"
        eyebrow="Pattern Reliability"
        title="What Is the Shooting Star Candlestick Success Rate?"
      >
        <Paragraph>
          No universal success rate accurately describes
          shooting star performance across every market
          and timeframe.
        </Paragraph>

        <Paragraph>
          Historical statistics depend on what researchers
          classify as a shooting star, how they define a
          successful reversal and whether trading costs
          are included.
        </Paragraph>

        <Panel
          title="Factors That Affect Shooting Star Performance"
          icon={<BarChart3 size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Market and Asset",
                description:
                  "Stocks, currencies and commodities can exhibit different price behavior.",
                icon: <Globe2 size={18} />,
              },
              {
                title: "Pattern Definition",
                description:
                  "Body-to-wick ratios, trend requirements and gap rules influence classification.",
                icon: <ChartCandlestick size={18} />,
              },
              {
                title: "Confirmation Criteria",
                description:
                  "Different confirmation rules produce different historical samples.",
                icon: <CheckCircle2 size={18} />,
              },
              {
                title: "Exit Conditions",
                description:
                  "Targets, stop levels and holding periods affect measured performance.",
                icon: <Target size={18} />,
              },
              {
                title: "Trading Costs",
                description:
                  "Spreads, commissions and slippage affect realized outcomes.",
                icon: <Scale size={18} />,
              },
              {
                title: "Historical Sample",
                description:
                  "Sample size, time period and market conditions influence reported statistics.",
                icon: <Clock3 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          Directional accuracy is not the same as trading
          profitability. Price may decline after a shooting
          star without reaching a hypothetical target, or
          it may first move higher before falling.
        </Paragraph>

        <Paragraph>
          Meaningful performance assessment requires clearly
          defined historical testing, realistic execution
          assumptions and evaluation beyond the original
          test period.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SIMILAR PATTERNS
      ===================================================== */}

      <ArticleSection
        id="similar-patterns"
        eyebrow="Candlestick Pattern Comparison"
        title="Shooting Star vs. Inverted Hammer, Hanging Man and Doji"
      >
        <Paragraph>
          Several candlestick patterns share similar body
          and shadow characteristics. Their differences
          become clearer when both geometry and preceding
          price direction are considered.
        </Paragraph>

        <SimilarPatterns />

        <Panel
          title="Comparison of Similar Candlestick Patterns"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["Pattern", "Previous Trend", "Long Shadow", "Potential Meaning"]}
            minWidth={550}
            rows={[
              [
                "Shooting star",
                "Uptrend",
                "Upper",
                <span key="star" className="font-bold text-red-600">Bearish reversal</span>,
              ],
              [
                <InternalLink key="inverted" href={LINKS.invertedHammer}>Inverted hammer</InternalLink>,
                "Downtrend",
                "Upper",
                <span key="inv-bull" className="font-bold text-emerald-700">Bullish reversal</span>,
              ],
              [
                <InternalLink key="hanging" href={LINKS.hangingMan}>Hanging man</InternalLink>,
                "Uptrend",
                "Lower",
                <span key="hang-bear" className="font-bold text-red-600">Bearish reversal</span>,
              ],
              [
                <InternalLink key="hammer" href={LINKS.hammer}>Hammer</InternalLink>,
                "Downtrend",
                "Lower",
                <span key="hammer-bull" className="font-bold text-emerald-700">Bullish reversal</span>,
              ],
              [
                <InternalLink key="doji" href={LINKS.doji}>Gravestone doji</InternalLink>,
                "Various contexts",
                "Upper",
                "Context-dependent",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Shooting Star vs. Inverted Hammer
        </SubHeading>

        <Paragraph>
          The shooting star and inverted hammer may be
          visually identical. Both feature a small lower
          body and a long upper shadow.
        </Paragraph>

        <Paragraph>
          The difference is their market context. A shooting
          star follows an advance and warns of a potential
          bearish reversal. An inverted hammer follows a
          decline and warns of a potential bullish reversal.
        </Paragraph>

        <Paragraph>
          Our guide to the{" "}
          <InternalLink href={LINKS.invertedHammer}>
            inverted hammer candlestick pattern
          </InternalLink>{" "}
          explains why the same candle shape can have
          different implications after falling prices.
        </Paragraph>

        <SubHeading>
          Shooting Star vs. Hanging Man
        </SubHeading>

        <Paragraph>
          Both patterns may appear after an uptrend and
          carry potential bearish reversal implications.
          However, the shooting star has a prominent upper
          wick, while the{" "}
          <InternalLink href={LINKS.hangingMan}>
            hanging man candlestick
          </InternalLink>{" "}
          has a prominent lower wick.
        </Paragraph>

        <Paragraph>
          The shooting star reflects the inability to
          sustain higher prices. The hanging man records
          a substantial downward excursion followed by
          recovery toward the upper end of the range.
        </Paragraph>

        <SubHeading>
          Shooting Star vs. Gravestone Doji
        </SubHeading>

        <Paragraph>
          A gravestone doji has nearly identical opening
          and closing prices near the low of its range.
          A shooting star generally has a small but
          identifiable real body.
        </Paragraph>

        <Paragraph>
          For a detailed explanation of these formations,
          see our guide to{" "}
          <InternalLink href={LINKS.doji}>
            doji candlestick patterns
          </InternalLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          RISK MANAGEMENT
      ===================================================== */}

      <ArticleSection
        id="risk-management"
        eyebrow="Trading Risk"
        title="Risk Management When Evaluating Shooting Star Patterns"
      >
        <Paragraph>
          Recognizing a shooting star does not determine
          position size, potential monetary loss or the
          costs associated with executing a hypothetical trade.
        </Paragraph>

        <Panel
          title="Risk Considerations for Shooting Star Patterns"
          icon={<ShieldCheck size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Pattern Invalidation",
                description:
                  "Identify price behavior that would undermine the bearish interpretation.",
                icon: <AlertTriangle size={18} />,
              },
              {
                title: "Position Sizing",
                description:
                  "Evaluate monetary exposure associated with hypothetical price movements.",
                icon: <Scale size={18} />,
              },
              {
                title: "Risk-to-Reward",
                description:
                  "Compare the planned loss distance with the potential distance to a target.",
                icon: <Target size={18} />,
              },
              {
                title: "Market Volatility",
                description:
                  "Account for ordinary price fluctuations and unusually wide ranges.",
                icon: <Activity size={18} />,
              },
              {
                title: "Execution Costs",
                description:
                  "Consider spreads, commissions, financing and potential slippage.",
                icon: <BarChart3 size={18} />,
              },
              {
                title: "Economic Events",
                description:
                  "Recognize that new information can invalidate technical expectations.",
                icon: <Globe2 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          Stop-loss orders do not necessarily execute at
          their requested price. Market gaps, rapid price
          changes and reduced liquidity can create a
          difference between planned and realized losses.
        </Paragraph>

        <Paragraph>
          Explore our guides to{" "}
          <InternalLink href={LINKS.risk}>
            forex risk and money management
          </InternalLink>{" "}
          and{" "}
          <InternalLink href={LINKS.slippage}>
            forex slippage
          </InternalLink>{" "}
          for more information about position exposure
          and execution conditions.
        </Paragraph>

        <Link
          href={LINKS.riskCalculator}
          className="my-5 flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-[#eef5fc] p-3.5 !no-underline sm:p-5"
        >
          <div>
            <div className="text-[14px] font-bold text-[#102640] sm:text-[16px]">
              Trading Risk Calculator
            </div>

            <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
              Explore hypothetical position sizes and planned monetary risk.
            </div>
          </div>

          <ArrowRight size={20} className="shrink-0 text-[#176ac8]" />
        </Link>
      </ArticleSection>

      {/* =====================================================
          COMMON MISTAKES
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="Common Trading Errors"
        title="Common Shooting Star Candlestick Mistakes"
      >
        <Panel
          title="Shooting Star Mistakes and Their Implications"
          icon={<AlertTriangle size={21} />}
        >
          <DataTable
            headers={["Common Mistake", "Why It Matters"]}
            minWidth={455}
            rows={[
              [
                "Classifying every long upper wick as a shooting star",
                "The preceding trend and body position are essential.",
              ],
              [
                "Assuming the candle must be red",
                "Both red and green formations can qualify.",
              ],
              [
                "Identifying the pattern before the candle closes",
                "Its final body and shadow proportions may change.",
              ],
              [
                "Ignoring subsequent price action",
                "The candle alone does not establish a reversal.",
              ],
              [
                "Confusing it with an inverted hammer",
                "Identical candle shapes can have opposite implications.",
              ],
              [
                "Ignoring nearby support levels",
                "A potential decline may encounter a technical barrier.",
              ],
              [
                "Ignoring execution costs",
                "Actual outcomes may differ from theoretical calculations.",
              ],
              [
                "Assuming a universal success rate",
                "Historical performance depends on clearly defined testing conditions.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          Broader chart formations such as the{" "}
          <InternalLink href={LINKS.headShoulders}>
            head and shoulders pattern
          </InternalLink>{" "}
          can provide information about market structure
          that cannot be obtained from a single candle.
        </Paragraph>

        <Paragraph>
          Short-term technical signals may also be affected
          by trading costs. Understanding{" "}
          <InternalLink href={LINKS.spread}>
            fixed and variable spreads
          </InternalLink>{" "}
          helps explain why theoretical chart movements and
          executable trading results can differ.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SUMMARY
      ===================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="Key Takeaways"
        title="Shooting Star Candlestick Pattern: Key Takeaways"
      >
        <Paragraph>
          The shooting star is a potential bearish reversal
          pattern that appears after an advance in price.
          It records the rejection of higher levels through
          a long upper shadow and a small real body near
          the lower end of the candle's range.
        </Paragraph>

        <div className="my-5 grid gap-2.5 sm:grid-cols-2">
          {[
            "The classical shooting star follows a recognizable upward price movement.",
            "Its upper shadow is typically at least twice the length of its real body.",
            "Both red and green shooting star candlesticks can occur.",
            "The same candle shape after a decline may be an inverted hammer.",
            "Resistance and subsequent price action help assess potential confirmation.",
            "A confirmed-looking shooting star can still fail to produce a reversal.",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#f5f8fb] p-3"
            >
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <div className="text-[12px] leading-6 text-[#102640] sm:text-[13px]">
                {item}
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          The shooting star is most informative when
          understood as evidence of observed price behavior,
          rather than a standalone forecast. Its interpretation
          depends on the preceding trend, nearby technical
          levels, subsequent confirmation and broader market
          conditions.
        </Paragraph>

        <Panel
          title="Continue Learning Candlestick Analysis"
          icon={<Layers3 size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Hammer Candlestick Pattern", LINKS.hammer],
              ["Inverted Hammer Candlestick Pattern", LINKS.invertedHammer],
              ["Hanging Man Candlestick Pattern", LINKS.hangingMan],
              ["Doji Candlestick Pattern", LINKS.doji],
              ["What Is Technical Analysis?", LINKS.technical],
              ["Divergence in Trading", LINKS.divergence],
            ].map(([title, href]) => (
              <Link
                key={href}
                href={href}
                className="flex min-h-[65px] items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-3 !text-[13px] font-bold !text-[#102640] !no-underline transition hover:border-blue-300 hover:bg-blue-50"
              >
                <span>{title}</span>

                <ArrowRight size={15} className="shrink-0 text-[#176ac8]" />
              </Link>
            ))}
          </div>
        </Panel>

        <div className="my-4">
          <InternalLink href={LINKS.education}>
            Explore More Trading Education Articles
          </InternalLink>
        </div>
      </ArticleSection>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Shooting Star Candlestick Pattern FAQ"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <Panel
          title="Further Reading and References"
          icon={<Globe2 size={20} />}
        >
          <div className="space-y-2">
            {SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-3 !text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline transition hover:border-blue-300 sm:!text-[13px]"
              >
                <span>{source.title}</span>

                <ExternalLink size={15} className="shrink-0" />
              </a>
            ))}
          </div>
        </Panel>

        <Note title="Educational and Risk Disclaimer">
          This article is provided for educational and
          informational purposes only. All illustrated
          candlestick charts, price levels and trading scenarios
          are hypothetical and do not constitute investment
          advice or recommendations to buy or sell financial
          instruments. Forex, CFDs and other leveraged products
          involve significant risk and may result in the loss
          of part or all of the capital invested. In certain
          circumstances, losses may exceed the initial deposit,
          depending on applicable account protections and the
          legal entity providing the service.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}