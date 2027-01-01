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

const SLUG = "hanging-man-candlestick-pattern";
const CATEGORY = "Trading Education";
const CATEGORY_HREF = "/en/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Hanging Man Candlestick Pattern: Meaning and Confirmation",
  seoTitle: "Hanging Man Candlestick Pattern: Meaning and Confirmation",
  shortTitle: "Hanging Man Candlestick Pattern",
  description:
    "Learn how to identify the hanging man candlestick pattern, confirm potential bearish reversals, distinguish it from a hammer, and understand its limitations with illustrated examples.",
  author: "Broker Alarab Editorial Team",
  published: "2027-01-01",
  modified: "2027-01-01",
  articleType: "Candlestick Patterns and Technical Analysis",
  heroAlt:
    "Hanging man candlestick pattern with a small real body and long lower shadow appearing after an upward price trend",
  heroCaption:
    "The hanging man is a potential bearish reversal warning that appears after an advance in price.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: CATEGORY_HREF,
  technical: "/en/articles/what-is-technical-analysis",
  fundamental: "/en/articles/what-is-fundamental-analysis",
  doji: "/en/articles/doji-candlestick-pattern",
  hammer: "/en/articles/hammer-candlestick-pattern",
  divergence: "/en/articles/divergence-in-trading",
  risk: "/en/articles/forex-risk-money-management",
  atr: "/en/articles/atr-indicator",
  macd: "/en/articles/macd-indicator",
  fibonacci: "/en/articles/fibonacci-trading-levels",
  headShoulders: "/en/articles/head-and-shoulders-pattern",
  eurusd: "/en/articles/how-to-trade-eurusd",
  gold: "/en/articles/gold-trading-for-beginners",
  slippage: "/en/articles/forex-slippage",
  spread: "/en/articles/fixed-vs-variable-spread",
  marketHours: "/en/articles/forex-market-hours",
  riskCalculator: "/en/tools/risk-calculator",
  fibonacciCalculator: "/en/tools/fibonacci-calculator",
  technicalAnalysis: "/en/technical-analysis",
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
    title: "CME Group – Candlestick and Other Chart Types",
    url: "https://www.cmegroup.com/education/courses/technical-analysis/chart-types-candlestick-line-bar?to=3",
  },
];

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "what-is-hanging-man", label: "What Is a Hanging Man Candlestick?" },
  { id: "hanging-man-shape", label: "Hanging Man Pattern Characteristics" },
  { id: "hanging-man-color", label: "Red vs. Green Hanging Man" },
  { id: "hanging-man-psychology", label: "Market Psychology" },
  { id: "hanging-man-location", label: "Where Does the Pattern Appear?" },
  { id: "hanging-man-confirmation", label: "Hanging Man Confirmation" },
  { id: "hanging-man-resistance", label: "Hanging Man at Resistance" },
  { id: "hanging-man-trading", label: "Trading Examples" },
  { id: "hanging-man-failure", label: "Failed Hanging Man Patterns" },
  { id: "hanging-man-indicators", label: "Technical Indicators" },
  { id: "hanging-man-timeframes", label: "Best Timeframes" },
  { id: "hanging-man-success", label: "Hanging Man Success Rate" },
  { id: "similar-patterns", label: "Hanging Man vs. Similar Patterns" },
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
    "Hanging Man Candlestick",
    "Candlestick Patterns",
    "Technical Analysis",
    "Bearish Reversal Patterns",
    "Trading Education",
  ],
  keywords: [
    "hanging man candlestick",
    "hanging man candlestick pattern",
    "hanging man candle meaning",
    "bearish hanging man",
    "red hanging man candlestick",
    "green hanging man candlestick",
    "hanging man candlestick confirmation",
    "hanging man vs hammer",
    "hanging man vs shooting star",
    "hanging man after uptrend",
    "hanging man candlestick trading",
    "hanging man candlestick success rate",
    "hanging man forex",
    "hanging man pattern strategy",
    "bearish reversal candlestick patterns",
  ],
  about: [
    { "@type": "Thing", name: "Hanging Man Candlestick" },
    { "@type": "Thing", name: "Bearish Reversal Patterns" },
    { "@type": "Thing", name: "Japanese Candlesticks" },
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

type ChartVariant =
  | "uptrend"
  | "confirmed"
  | "failed"
  | "downtrend"
  | "sideways";

/* =========================================================
   LOCAL UI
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

        <div className="text-[14px] font-bold leading-6 text-white sm:text-[17px]">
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
  variant = "red",
}: {
  variant?: "red" | "green" | "shooting" | "dragonfly";
}) {
  const color =
    variant === "green"
      ? COLORS.green
      : variant === "dragonfly"
        ? COLORS.gold
        : COLORS.red;

  const shooting = variant === "shooting";
  const dragonfly = variant === "dragonfly";

  return (
    <svg
      viewBox="0 0 180 150"
      direction="ltr"
      role="img"
      aria-label={`${variant} candlestick illustration`}
      className="mx-auto !block h-[120px] w-full sm:h-[145px]"
    >
      <rect x="0" y="0" width="180" height="150" rx="10" fill="#f3f6f9" />

      <line
        x1="90"
        y1="18"
        x2="90"
        y2="132"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {dragonfly ? (
        <line
          x1="65"
          y1="22"
          x2="115"
          y2="22"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ) : (
        <rect
          x="70"
          y={shooting ? 105 : 25}
          width="40"
          height="24"
          rx="2"
          fill={color}
        />
      )}
    </svg>
  );
}

/* =========================================================
   PATTERN ANATOMY
========================================================= */

function HangingManAnatomy() {
  return (
    <Panel
      title="Anatomy of a Hanging Man Candlestick"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
          <svg
            viewBox="0 0 340 260"
            direction="ltr"
            role="img"
            aria-label="Hanging man anatomy showing high, open, close, low and long lower wick"
            className="!block h-auto w-full max-w-[420px]"
          >
            <line
              x1="120" y1="32" x2="120" y2="220"
              stroke={COLORS.red} strokeWidth="5"
              strokeLinecap="round"
            />

            <rect
              x="94" y="48" width="52" height="38"
              rx="2" fill={COLORS.red}
            />

            {[
              { y: 32, text: "High" },
              { y: 48, text: "Open" },
              { y: 86, text: "Close" },
              { y: 220, text: "Low" },
            ].map((item) => (
              <g key={item.text}>
                <line
                  x1="151" y1={item.y}
                  x2="205" y2={item.y}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                />

                <text
                  x="214" y={item.y + 4}
                  fontSize="12" fill={COLORS.navy}
                  fontWeight="600"
                >
                  {item.text}
                </text>
              </g>
            ))}

            <line
              x1="66" y1="90" x2="66" y2="220"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

            <line x1="59" y1="90" x2="73" y2="90" stroke={COLORS.gold} strokeWidth="2" />
            <line x1="59" y1="220" x2="73" y2="220" stroke={COLORS.gold} strokeWidth="2" />

            <text x="80" y="242" fontSize="12" fontWeight="600" fill={COLORS.navy}>
              Long lower shadow
            </text>
          </svg>
        </div>

        <div className="grid gap-2.5">
          {[
            ["Small real body", "Located near the upper end of the candle's total range."],
            ["Long lower shadow", "Typically at least twice the size of the real body."],
            ["Minimal upper shadow", "A short upper wick or no upper wick is common."],
            ["Preceding uptrend", "The essential context that distinguishes a hanging man from a hammer."],
          ].map(([title, detail]) => (
            <div
              key={title}
              className="rounded-lg border border-slate-200 bg-white p-3"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />

                <div className="text-[13px] font-bold text-[#102640]">
                  {title}
                </div>
              </div>

              <div className="mt-1.5 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                {detail}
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
  { open: 92, high: 98, low: 90, close: 96 },
  { open: 96, high: 101, low: 94, close: 100 },
  { open: 100, high: 107, low: 98, close: 105 },
  { open: 105, high: 110, low: 103, close: 108 },
  { open: 108, high: 115, low: 106, close: 113 },
  { open: 113, high: 119, low: 111, close: 117 },
  { open: 117, high: 125, low: 115, close: 123 },
];

const HANGING: Candle = {
  open: 123,
  high: 124,
  low: 111,
  close: 121,
};

const DOWN: Candle[] = [
  { open: 132, high: 135, low: 124, close: 126 },
  { open: 126, high: 128, low: 117, close: 119 },
  { open: 119, high: 121, low: 111, close: 113 },
  { open: 113, high: 116, low: 104, close: 107 },
  { open: 107, high: 110, low: 96, close: 99 },
  { open: 99, high: 101, low: 90, close: 94 },
  { open: 94, high: 96, low: 87, close: 90 },
];

const CHARTS: Record<
  ChartVariant,
  {
    candles: Candle[];
    focus: number;
    title: string;
    color: string;
  }
> = {
  uptrend: {
    candles: [...UP, HANGING],
    focus: 7,
    title: "Hanging Man After an Uptrend",
    color: COLORS.red,
  },

  confirmed: {
    candles: [
      ...UP,
      HANGING,
      { open: 121, high: 122, low: 110, close: 112 },
      { open: 112, high: 114, low: 104, close: 106 },
      { open: 106, high: 108, low: 98, close: 100 },
    ],
    focus: 7,
    title: "Bearish Follow-Through",
    color: COLORS.red,
  },

  failed: {
    candles: [
      ...UP,
      HANGING,
      { open: 121, high: 129, low: 119, close: 128 },
      { open: 128, high: 135, low: 126, close: 134 },
      { open: 134, high: 141, low: 132, close: 139 },
    ],
    focus: 7,
    title: "Failed Reversal Warning",
    color: COLORS.green,
  },

  downtrend: {
    candles: [
      ...DOWN,
      { open: 90, high: 92, low: 78, close: 92 },
      { open: 92, high: 101, low: 91, close: 99 },
    ],
    focus: 7,
    title: "Hammer After a Downtrend",
    color: COLORS.green,
  },

  sideways: {
    candles: [
      { open: 102, high: 110, low: 99, close: 108 },
      { open: 108, high: 111, low: 100, close: 102 },
      { open: 102, high: 108, low: 100, close: 106 },
      { open: 106, high: 109, low: 98, close: 104 },
      { open: 104, high: 108, low: 93, close: 106 },
      { open: 106, high: 110, low: 100, close: 102 },
      { open: 102, high: 109, low: 99, close: 107 },
    ],
    focus: 4,
    title: "Similar Shape in a Range",
    color: COLORS.gold,
  },
};

/* =========================================================
   CANDLESTICK CHART
========================================================= */

function MarketChart({
  variant,
}: {
  variant: ChartVariant;
}) {
  const data = CHARTS[variant];
  const width = 460;
  const height = 245;
  const left = 16;
  const right = 444;
  const top = 20;
  const bottom = 218;

  const min = Math.min(...data.candles.map((c) => c.low)) - 5;
  const max = Math.max(...data.candles.map((c) => c.high)) + 5;
  const step = (right - left) / data.candles.length;

  const y = (price: number) =>
    bottom - ((price - min) / (max - min)) * (bottom - top);

  const x = (index: number) =>
    left + index * step + step / 2;

  const focus = data.candles[data.focus];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex min-h-[54px] items-center gap-2 border-b border-slate-100 px-3.5 py-3">
        <ChartCandlestick size={17} className="shrink-0 text-[#176ac8]" />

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
            x="0" y="0" width={width} height={height}
            fill="#f5f8fa" rx="10"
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
            rx="5"
            fill="#e9c970"
            fillOpacity="0.21"
          />

          {data.candles.map((candle, index) => {
            const color =
              candle.close >= candle.open
                ? COLORS.green
                : COLORS.red;

            const bodyTop = Math.min(y(candle.open), y(candle.close));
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
            cy={y(focus.high) - 7}
            r="4.5"
            fill={data.color}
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

function HangingManOverview() {
  return (
    <Panel
      title="Hanging Man Candlestick at a Glance"
      icon={<ChartCandlestick size={21} />}
      footnote="Illustrative candlesticks. The hanging man is a potential warning, not a guaranteed reversal."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        <MarketChart variant="uptrend" />

        <div className="grid grid-cols-2 gap-2.5">
          {[
            {
              label: "Pattern Type",
              value: "Potential Bearish Reversal",
              color: "text-red-600",
            },
            {
              label: "Market Context",
              value: "After an Uptrend",
              color: "text-[#102640]",
            },
            {
              label: "Main Feature",
              value: "Long Lower Shadow",
              color: "text-[#102640]",
            },
            {
              label: "Confirmation",
              value: "Bearish Follow-Through",
              color: "text-[#176ac8]",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex min-h-[83px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3 text-center sm:min-h-[100px]"
            >
              <div className={`text-[13px] font-bold leading-6 sm:text-[15px] ${item.color}`}>
                {item.value}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-[12px]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   RED AND GREEN HANGING MAN
========================================================= */

function ColorComparison() {
  const items = [
    {
      variant: "red" as const,
      title: "Red Hanging Man",
      label: "Close Below Open",
      text: "The market recovered from its intraperiod low but still closed below the opening price.",
      meaning: "May provide a more immediately bearish impression, although confirmation remains necessary.",
      color: "text-red-600",
    },
    {
      variant: "green" as const,
      title: "Green Hanging Man",
      label: "Close Above Open",
      text: "Buyers recovered enough of the decline to establish a close above the opening price.",
      meaning: "Can still warn of a potential reversal when it occurs after an established advance.",
      color: "text-emerald-600",
    },
  ];

  return (
    <Panel
      title="Red vs. Green Hanging Man Candlesticks"
      icon={<Scale size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.variant}
            className="grid grid-rows-subgrid row-span-4 gap-0 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="border-b border-slate-100 p-3 text-center">
              <div className={`text-sm font-bold sm:text-[16px] ${item.color}`}>
                {item.title}
              </div>

              <div className="mt-1 text-[11px] text-slate-500">
                {item.label}
              </div>
            </div>

            <div className="p-3">
              <CandleIcon variant={item.variant} />
            </div>

            <div className="px-3 pb-3 text-[12px] leading-6 text-slate-600 sm:text-[14px]">
              {item.text}
            </div>

            <div className="mx-3 mb-3 rounded-lg bg-[#edf4fb] p-3 text-[12px] leading-6 text-[#102640]">
              {item.meaning}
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

function ContextComparison() {
  const items: {
    variant: ChartVariant;
    title: string;
    meaning: string;
  }[] = [
    {
      variant: "uptrend",
      title: "After an Advance",
      meaning: "Potential hanging man and bearish reversal warning.",
    },
    {
      variant: "downtrend",
      title: "After a Decline",
      meaning: "Potential hammer and bullish reversal warning.",
    },
    {
      variant: "sideways",
      title: "Inside a Trading Range",
      meaning: "Uncertain significance without additional market context.",
    },
  ];

  return (
    <Panel
      title="Why the Preceding Trend Matters"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.variant}
            className="flex h-full flex-col gap-2"
          >
            <MarketChart variant={item.variant} />

            <div className="flex flex-1 flex-col rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-[13px] font-bold text-[#102640]">
                {item.title}
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600">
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
   CONFIRMATION VS FAILURE
========================================================= */

function ConfirmationComparison() {
  return (
    <Panel
      title="Confirmed vs. Failed Hanging Man Pattern"
      icon={<Activity size={21} />}
      footnote="Hypothetical illustrations showing two possible outcomes after a hanging man candle."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {[
          {
            variant: "confirmed" as const,
            title: "Bearish Confirmation",
            color: "text-red-600",
            bg: "bg-red-50",
            detail:
              "Subsequent candles close lower and price breaks below the hanging man's low.",
          },
          {
            variant: "failed" as const,
            title: "Reversal Failure",
            color: "text-emerald-700",
            bg: "bg-emerald-50",
            detail:
              "Price breaks above the pattern's high and resumes its previous upward trend.",
          },
        ].map((item) => (
          <div key={item.variant} className="flex h-full flex-col gap-2">
            <MarketChart variant={item.variant} />

            <div className={`flex-1 rounded-lg p-3 ${item.bg}`}>
              <div className={`text-sm font-bold ${item.color}`}>
                {item.title}
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600">
                {item.detail}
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

      <div className="grid grid-cols-[104px_minmax(0,1fr)] items-center gap-2.5 p-3 md:grid-cols-[142px_minmax(0,1fr)_280px] md:gap-4 md:p-4">
        <Link
          href={LINKS.broker}
          className="flex h-[70px] items-center justify-center overflow-hidden rounded-lg bg-white !no-underline md:h-[80px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${name} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-full !w-full !max-w-none !rounded-none scale-[1.45] object-contain md:scale-[1.5]"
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

        <div
          className={`col-span-2 grid gap-2 md:col-span-1 ${
            accountUrl ? "grid-cols-2" : "grid-cols-1"
          }`}
        >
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
   FORMATION COMPARISON
========================================================= */

function SimilarPatterns() {
  const patterns = [
    {
      title: "Hanging Man",
      variant: "red" as const,
      location: "After an uptrend",
      meaning: "Potential bearish reversal",
      color: "text-red-600",
    },
    {
      title: "Hammer",
      variant: "green" as const,
      location: "After a downtrend",
      meaning: "Potential bullish reversal",
      color: "text-emerald-600",
    },
    {
      title: "Shooting Star",
      variant: "shooting" as const,
      location: "After an uptrend",
      meaning: "Potential bearish reversal",
      color: "text-red-600",
    },
    {
      title: "Dragonfly Doji",
      variant: "dragonfly" as const,
      location: "Various contexts",
      meaning: "Context-dependent signal",
      color: "text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="Hanging Man and Similar Candlestick Patterns"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {patterns.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex min-h-[54px] items-center justify-center border-b border-slate-100 p-3 text-center text-[13px] font-bold text-[#102640] sm:text-[15px]">
              {item.title}
            </div>

            <div className="p-2.5">
              <CandleIcon variant={item.variant} />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-2 px-2.5 pb-3 text-center">
              <div className="text-[12px] leading-6 text-slate-600">
                {item.location}
              </div>

              <div className={`flex min-h-[48px] items-center justify-center rounded-lg bg-slate-50 p-2 text-[12px] font-bold leading-5 ${item.color}`}>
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
      footnote="Illustrative prices only, excluding spread, commissions, financing and slippage. Not a trading recommendation."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <svg
            viewBox="0 0 340 250"
            direction="ltr"
            role="img"
            aria-label="Hypothetical short trade showing entry, stop loss and profit target"
            className="!block h-auto w-full"
          >
            <rect x="16" y="24" width="180" height="65" fill="#fee2e2" rx="4" />
            <rect x="16" y="89" width="180" height="130" fill="#d1fae5" rx="4" />

            {[
              { y: 24, label: "Stop Loss", value: "1.1080", color: COLORS.red },
              { y: 89, label: "Entry", value: "1.1040", color: COLORS.blue },
              { y: 219, label: "Target", value: "1.0960", color: COLORS.green },
            ].map((item) => (
              <g key={item.label}>
                <line
                  x1="16" y1={item.y}
                  x2="205" y2={item.y}
                  stroke={item.color}
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />

                <text
                  x="219" y={item.y + 3}
                  fill={item.color}
                  fontSize="11"
                  fontWeight="700"
                >
                  {item.label}
                </text>

                <text
                  x="219" y={item.y + 17}
                  fill={COLORS.navy}
                  fontSize="11"
                >
                  {item.value}
                </text>
              </g>
            ))}

            <text
              x="106" y="62"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill={COLORS.red}
            >
              Risk: 40 pips
            </text>

            <text
              x="106" y="159"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill={COLORS.green}
            >
              Reward: 80 pips
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["Hypothetical Entry", "1.1040", "text-[#176ac8]"],
            ["Stop Loss", "1.1080", "text-red-600"],
            ["Profit Target", "1.0960", "text-emerald-600"],
            ["Risk-to-Reward", "1:2", "text-[#102640]"],
          ].map(([label, value, color]) => (
            <div
              key={label}
              className="flex min-h-[90px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3 text-center"
            >
              <div className={`text-[20px] font-bold tabular-nums ${color}`}>
                {value}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500">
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
    question: "What does a hanging man candlestick mean?",
    answer:
      "A hanging man is a potential bearish reversal warning that appears after an upward price trend. Its long lower shadow indicates that price experienced substantial downward pressure during the period, even though it recovered toward the close.",
  },
  {
    question: "Is the hanging man candlestick bullish or bearish?",
    answer:
      "The hanging man is traditionally classified as a potential bearish reversal pattern. However, subsequent bearish price action is important because the pattern alone does not establish that an uptrend has ended.",
  },
  {
    question: "Can a hanging man candlestick be green?",
    answer:
      "Yes. The hanging man can have either a green or red real body. Its location after an advance, small body and long lower shadow are more important to its identification than its color alone.",
  },
  {
    question: "What is the difference between a hammer and a hanging man?",
    answer:
      "Both patterns can have nearly identical candle shapes. A hammer appears after a decline and warns of a possible bullish reversal, while a hanging man appears after an advance and warns of a possible bearish reversal.",
  },
  {
    question: "How is a hanging man candlestick confirmed?",
    answer:
      "Traders commonly evaluate whether subsequent candles close below the hanging man's real body or whether price breaks below its low. Different confirmation rules have different trade-offs and neither guarantees a reversal.",
  },
  {
    question: "What invalidates a hanging man pattern?",
    answer:
      "A sustained move above the hanging man's high can undermine the bearish reversal interpretation. The precise invalidation rule depends on the strategy and surrounding market structure.",
  },
  {
    question: "What is the success rate of the hanging man candlestick?",
    answer:
      "There is no universal hanging man success rate. Results depend on the asset, timeframe, trend definition, confirmation criteria, exit rules, trading costs and historical period tested.",
  },
  {
    question: "What timeframe is best for the hanging man pattern?",
    answer:
      "There is no universally best timeframe. Daily and four-hour charts are commonly studied for broader market context, while shorter timeframes may produce more signals and more market noise.",
  },
  {
    question: "Can the hanging man be used in forex and gold trading?",
    answer:
      "Yes. The hanging man can appear on forex, gold, stock, index and cryptocurrency candlestick charts. Its interpretation should account for the characteristics and trading conditions of each market.",
  },
  {
    question: "Is a hanging man the same as a shooting star?",
    answer:
      "No. Both may warn of bearish reversals after an advance, but the hanging man has a long lower shadow, while the shooting star has a long upper shadow.",
  },
  {
    question: "Is a hanging man automatically a sell signal?",
    answer:
      "No. It is a potential warning of market weakness rather than an automatic sell instruction. Trend structure, resistance, confirmation and risk management remain important.",
  },
];

/* =========================================================
   ENGLISH ARTICLE PAGE
========================================================= */

export default async function HangingManEnglishPage() {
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
            The <Strong>hanging man candlestick pattern</Strong> is a
            single-candle formation that appears after an upward price
            trend and warns of a potential bearish reversal. It is
            identified by a small real body near the top of the candle
            and a long lower shadow.
          </Paragraph>

          <Paragraph>
            Unlike many bearish candlestick patterns, the hanging man
            can close above its opening price. Its significance comes
            from the selling pressure observed during the period and
            its position within the preceding market trend, rather than
            from the candle's color alone.
          </Paragraph>

          <Paragraph>
            In this guide, we explain how to identify the hanging man,
            evaluate confirmation, distinguish it from a hammer and
            understand why some bearish reversal signals fail. The
            illustrated examples also show how the pattern fits within
            a broader{" "}
            <InternalLink href={LINKS.technical}>
              technical analysis
            </InternalLink>{" "}
            framework.
          </Paragraph>

          <HangingManOverview />
        </>
      }
    >
      {/* =====================================================
          DEFINITION
      ===================================================== */}

      <ArticleSection
        id="what-is-hanging-man"
        eyebrow="Japanese Candlestick Patterns"
        title="What Is a Hanging Man Candlestick Pattern?"
      >
        <Paragraph>
          A hanging man is a potential bearish reversal candlestick
          that develops after rising prices. During the candle's
          formation, sellers push the asset substantially below its
          opening price, before buyers recover much of that decline.
        </Paragraph>

        <Paragraph>
          The resulting candle has a small real body near the upper end
          of its range and a relatively long lower wick. Although the
          recovery demonstrates that buyers remain active, the downward
          price movement introduces a possible warning that selling
          pressure is emerging within the uptrend.
        </Paragraph>

        <Paragraph>
          The hanging man is part of Japanese candlestick analysis,
          alongside formations such as the{" "}
          <InternalLink href={LINKS.doji}>doji</InternalLink>{" "}
          and{" "}
          <InternalLink href={LINKS.hammer}>hammer</InternalLink>.
          These formations become more informative when interpreted
          within the surrounding price structure.
        </Paragraph>

        <Note title="The Hanging Man Is a Warning, Not a Sell Signal">
          A hanging man does not establish that sellers have taken
          control of the market. It identifies a potentially important
          change in price behavior that requires further evaluation.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PATTERN CHARACTERISTICS
      ===================================================== */}

      <ArticleSection
        id="hanging-man-shape"
        eyebrow="Pattern Identification"
        title="How to Identify a Hanging Man Candlestick"
      >
        <Paragraph>
          The hanging man has several recognizable characteristics.
          However, identifying its shape without considering the
          preceding price movement can lead to an incorrect
          classification.
        </Paragraph>

        <HangingManAnatomy />

        <SubHeading>
          Calculating the Body and Lower Shadow
        </SubHeading>

        <Paragraph>
          A frequently used identification guideline is that the lower
          shadow should be at least twice the length of the real body.
          The upper shadow should be relatively small, and the real
          body should be positioned near the candle's high.
        </Paragraph>

        <Panel
          title="Hanging Man Candle Measurements"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["Component", "Formula", "Example"]}
            rows={[
              ["Open", "Opening price", "125"],
              ["High", "Highest price", "126"],
              ["Low", "Lowest price", "117"],
              ["Close", "Closing price", "123"],
              ["Real body", "|Close - Open|", "2"],
              ["Lower shadow", "Min(Open, Close) - Low", "6"],
              ["Upper shadow", "High - Max(Open, Close)", "1"],
              ["Lower shadow / body", "6 / 2", "3:1"],
            ]}
          />
        </Panel>

        <Paragraph>
          In this example, the lower shadow is three times the length
          of the real body. The candle has the typical geometry of a
          hanging man, provided that it appears after an advance in
          price.
        </Paragraph>

        <Paragraph>
          These measurements are useful guidelines rather than a
          universal mathematical standard. Pattern recognition
          software may apply different thresholds when classifying
          candlesticks.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          CANDLE COLOR
      ===================================================== */}

      <ArticleSection
        id="hanging-man-color"
        eyebrow="Candlestick Variations"
        title="Red vs. Green Hanging Man Candlestick"
      >
        <Paragraph>
          One of the most common misconceptions is that a hanging man
          must be red. In practice, both bullish-colored and
          bearish-colored candles can qualify as hanging man
          formations.
        </Paragraph>

        <ColorComparison />

        <SubHeading>Is a Red Hanging Man Stronger?</SubHeading>

        <Paragraph>
          A red hanging man may appear more immediately bearish
          because it closed below its opening price. Nevertheless,
          this does not establish that red hanging man formations
          consistently outperform green ones.
        </Paragraph>

        <Paragraph>
          The preceding trend, the location of the candle and
          subsequent price behavior are important considerations.
          Color alone is insufficient for determining the reliability
          of the pattern.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET PSYCHOLOGY
      ===================================================== */}

      <ArticleSection
        id="hanging-man-psychology"
        eyebrow="Price Action"
        title="The Market Psychology Behind the Hanging Man"
      >
        <Paragraph>
          During an established uptrend, buyers have generally been
          able to push prices toward higher levels. When a hanging man
          appears, the market has experienced a substantial decline
          during the candle's period before recovering.
        </Paragraph>

        <Panel
          title="Understanding the Hanging Man Formation"
          icon={<Activity size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Established Buying Pressure",
                description:
                  "Price has advanced before the formation, reflecting a previously bullish market structure.",
                icon: <TrendingUp size={19} />,
              },
              {
                title: "Intraperiod Selling Pressure",
                description:
                  "The market trades substantially below the opening price, producing the long lower shadow.",
                icon: <TrendingDown size={19} />,
              },
              {
                title: "Recovery Before the Close",
                description:
                  "Price recovers toward the upper part of the range, showing that buying interest has not disappeared.",
                icon: <Activity size={19} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          This sequence provides a useful conceptual explanation of
          the pattern, but OHLC data alone cannot establish the exact
          order of every intraperiod price movement or the intentions
          of market participants.
        </Paragraph>

        <Paragraph>
          Selling pressure may reflect profit-taking, decreasing
          demand, changing expectations or reactions to economic
          announcements. The candle itself cannot determine which
          explanation is correct.
        </Paragraph>

        <Paragraph>
          Combining chart observations with{" "}
          <InternalLink href={LINKS.fundamental}>
            fundamental analysis
          </InternalLink>{" "}
          can help traders investigate the broader forces influencing
          price behavior.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET LOCATION
      ===================================================== */}

      <ArticleSection
        id="hanging-man-location"
        eyebrow="Trend Context"
        title="Where Does a Hanging Man Candlestick Appear?"
      >
        <Paragraph>
          The most important characteristic of the hanging man is its
          position after an upward price movement. An identical candle
          appearing after a decline is generally classified as a
          hammer instead.
        </Paragraph>

        <ContextComparison />

        <SubHeading>Hanging Man After an Uptrend</SubHeading>

        <Paragraph>
          When the market has established higher highs and higher
          lows, a hanging man can draw attention to emerging selling
          pressure. The prior advance may be a major bullish trend or
          a shorter upward correction.
        </Paragraph>

        <SubHeading>Hanging Man Inside a Downtrend</SubHeading>

        <Paragraph>
          A hanging man can appear after a temporary upward correction
          within a broader downtrend. In this situation, the candle
          may indicate a potential end to the correction rather than
          the beginning of an entirely new bearish trend.
        </Paragraph>

        <SubHeading>Similar Candles in Sideways Markets</SubHeading>

        <Paragraph>
          Inside a trading range, long lower shadows may simply
          reflect repeated tests of support and resistance. Without a
          recognizable preceding advance, the classical hanging man
          interpretation becomes less appropriate.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          CONFIRMATION
      ===================================================== */}

      <ArticleSection
        id="hanging-man-confirmation"
        eyebrow="Bearish Reversal Confirmation"
        title="How to Confirm a Hanging Man Candlestick"
      >
        <Paragraph>
          The hanging man identifies a potential reversal warning,
          while subsequent price action helps traders assess whether
          that warning is developing into a more meaningful bearish
          movement.
        </Paragraph>

        <Panel
          title="Common Hanging Man Confirmation Methods"
          icon={<CheckCircle2 size={21} />}
        >
          <DataTable
            headers={["Method", "What Traders Observe", "Limitation"]}
            minWidth={540}
            rows={[
              [
                "Bearish next candle",
                "Price closes below the hanging man body",
                "May provide an early but weaker signal",
              ],
              [
                "Break below the low",
                "Price moves below the pattern's lowest point",
                "May result in a later entry",
              ],
              [
                "Close below the low",
                "A subsequent candle closes beneath the pattern",
                "Can still be followed by a false breakout",
              ],
              [
                "Market structure break",
                "Price breaks a relevant preceding swing low",
                "Requires additional price development",
              ],
              [
                "Resistance rejection",
                "Price fails to sustain a move above resistance",
                "Resistance levels can also break",
              ],
            ]}
          />
        </Panel>

        <ConfirmationComparison />

        <Paragraph>
          Different confirmation methods involve different trade-offs.
          Waiting for a more substantial decline may reduce exposure
          to some premature signals, but it can also produce a less
          favorable entry price or cause a potential opportunity to
          be missed.
        </Paragraph>

        <Note title="Confirmation Does Not Eliminate Risk">
          Even when price closes below the hanging man's low, the
          market may subsequently recover. Confirmation describes
          observed price behavior rather than a guarantee of future
          direction.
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
        id="hanging-man-resistance"
        eyebrow="Support and Resistance"
        title="Hanging Man Candlestick at Resistance"
      >
        <Paragraph>
          A hanging man appearing near an established resistance area
          may be more relevant to technical analysis than an identical
          candle surrounded by ordinary market fluctuations.
        </Paragraph>

        <Paragraph>
          Resistance represents an area where an upward price movement
          has previously encountered selling pressure or decreasing
          buying interest. The hanging man can offer additional
          information when price is already approaching such an area.
        </Paragraph>

        <Panel
          title="Technical Areas to Evaluate"
          icon={<Target size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Previous Swing High",
                description:
                  "A historical high that the market is approaching or retesting.",
                icon: <TrendingUp size={18} />,
              },
              {
                title: "Trendline Resistance",
                description:
                  "A technical boundary associated with previous price reactions.",
                icon: <Activity size={18} />,
              },
              {
                title: "Fibonacci Levels",
                description:
                  "Potential retracement areas derived from a relevant price movement.",
                icon: <Target size={18} />,
              },
              {
                title: "Psychological Price Levels",
                description:
                  "Round-number areas that may attract increased market attention.",
                icon: <Scale size={18} />,
              },
              {
                title: "Higher-Timeframe Resistance",
                description:
                  "A price area visible on broader charts such as the daily or weekly timeframe.",
                icon: <Clock3 size={18} />,
              },
              {
                title: "Price Structure",
                description:
                  "An area where previous buying momentum has weakened or failed.",
                icon: <BarChart3 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          Traders examining potential retracement levels can learn more
          in our{" "}
          <InternalLink href={LINKS.fibonacci}>
            Fibonacci retracement guide
          </InternalLink>{" "}
          or use the{" "}
          <InternalLink href={LINKS.fibonacciCalculator}>
            Fibonacci calculator
          </InternalLink>{" "}
          to explore hypothetical technical levels.
        </Paragraph>

        <Paragraph>
          Multiple technical observations do not automatically make a
          reversal reliable. Several indicators may simply reflect
          the same underlying price movement.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TRADING EXAMPLES
      ===================================================== */}

      <ArticleSection
        id="hanging-man-trading"
        eyebrow="Practical Examples"
        title="How Traders Analyze the Hanging Man Pattern"
      >
        <Paragraph>
          A structured hanging man analysis generally involves
          identifying the preceding trend, assessing the candle's
          characteristics, evaluating subsequent price action and
          determining whether the reversal interpretation remains
          valid.
        </Paragraph>

        <Panel
          title="A Structured Hanging Man Analysis"
          icon={<ChartCandlestick size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["1", "Identify the Advance", "Evaluate the preceding upward price movement."],
              ["2", "Inspect the Candle", "Check the real body, lower shadow and upper wick."],
              ["3", "Evaluate Confirmation", "Observe the subsequent price action and market structure."],
              ["4", "Define Invalidation", "Establish the conditions that would undermine the analysis."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#102640] text-xs font-bold text-white">
                    {number}
                  </span>

                  <div className="text-[13px] font-bold leading-5 text-[#102640]">
                    {title}
                  </div>
                </div>

                <div className="mt-2 text-[12px] leading-6 text-slate-600">
                  {description}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <SubHeading>
          Example 1: Hanging Man on EUR/USD
        </SubHeading>

        <Paragraph>
          Assume that EUR/USD has been advancing toward resistance.
          A candle opens at 1.1073, reaches a high of 1.1075,
          declines to 1.1050 and closes at 1.1070.
        </Paragraph>

        <Panel
          title="Hypothetical EUR/USD Hanging Man"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["Measurement", "Value"]}
            minWidth={270}
            rows={[
              ["Opening price", "1.1073"],
              ["Highest price", "1.1075"],
              ["Lowest price", "1.1050"],
              ["Closing price", "1.1070"],
              ["Real body", "3 pips"],
              ["Lower shadow", "20 pips"],
              ["Upper shadow", "2 pips"],
              ["Lower shadow / body", "6.67:1"],
            ]}
          />
        </Panel>

        <Paragraph>
          The candle satisfies commonly used hanging man geometry
          criteria. If later price action closes below 1.1050, that
          would be consistent with one commonly used method of
          bearish confirmation.
        </Paragraph>

        <RiskExample />

        <Paragraph>
          At the hypothetical entry, stop and target levels shown in
          the illustration, the planned distance to the stop is
          40 pips and the potential distance to the target is 80 pips.
          This represents a theoretical risk-to-reward ratio of 1:2.
          Actual execution may differ.
        </Paragraph>

        <Paragraph>
          For more information about this currency pair, see our
          dedicated guide on{" "}
          <InternalLink href={LINKS.eurusd}>
            how to trade EUR/USD
          </InternalLink>.
        </Paragraph>

        <SubHeading>
          Example 2: Hanging Man in the Gold Market
        </SubHeading>

        <Paragraph>
          Consider a hypothetical gold market that advances toward
          $2,700 per ounce. A candle opens at $2,706, trades as high
          as $2,708, falls to $2,688 and recovers to close at $2,702.
        </Paragraph>

        <Paragraph>
          The real body measures $4, while the lower shadow measures
          $14. If this formation follows a recognizable upward move,
          it may qualify as a hanging man.
        </Paragraph>

        <Paragraph>
          A subsequent move below $2,688 could be assessed as bearish
          follow-through, whereas a sustained advance above $2,708
          would challenge the reversal interpretation.
        </Paragraph>

        <Paragraph>
          Gold traders should also consider interest-rate expectations,
          US dollar movements and economic announcements. Our{" "}
          <InternalLink href={LINKS.gold}>
            guide to gold trading for beginners
          </InternalLink>{" "}
          provides additional market context.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FAILED PATTERNS
      ===================================================== */}

      <ArticleSection
        id="hanging-man-failure"
        eyebrow="False Signals"
        title="When Does the Hanging Man Pattern Fail?"
      >
        <Paragraph>
          A hanging man fails as a bearish reversal warning when price
          continues rising instead of developing the anticipated
          downward movement.
        </Paragraph>

        <Panel
          title="Example of a Failed Hanging Man"
          icon={<AlertTriangle size={21} />}
        >
          <MarketChart variant="failed" />

          <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[12px] leading-6 text-amber-900 sm:text-[13px]">
            Price moves above the hanging man's high and continues to
            establish higher levels. The preceding bullish trend remains
            intact despite the earlier reversal warning.
          </div>
        </Panel>

        <Paragraph>
          The pattern may also produce temporary bearish
          follow-through before the market reverses upward again.
          This means that even an initially confirmed formation can
          fail to develop into a sustained downtrend.
        </Paragraph>

        <SubHeading>Why Hanging Man Signals Can Fail</SubHeading>

        <ul className="my-3 list-disc space-y-2 pl-5 text-[14px] leading-7 text-slate-700">
          <li>The underlying bullish trend remains strong.</li>
          <li>The candle represents temporary volatility rather than lasting selling pressure.</li>
          <li>The market breaks through an established resistance area.</li>
          <li>New economic information changes market expectations.</li>
          <li>The candle appears without a meaningful preceding uptrend.</li>
          <li>A short-term reversal conflicts with a stronger higher-timeframe trend.</li>
        </ul>

        <Paragraph>
          Failed patterns demonstrate why{" "}
          <InternalLink href={LINKS.risk}>
            risk and money management
          </InternalLink>{" "}
          should remain a separate part of a trading framework,
          regardless of the apparent quality of a candlestick signal.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          INDICATORS
      ===================================================== */}

      <ArticleSection
        id="hanging-man-indicators"
        eyebrow="Technical Analysis Tools"
        title="Combining the Hanging Man With Technical Indicators"
      >
        <Paragraph>
          Technical indicators can help traders investigate whether
          the preceding upward movement is losing momentum or
          whether the hanging man's price range is unusual relative
          to recent market volatility.
        </Paragraph>

        <Panel
          title="Indicators Used With the Hanging Man"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={["Indicator", "Primary Function", "Potential Application"]}
            minWidth={520}
            rows={[
              [
                "RSI",
                "Momentum measurement",
                "Evaluate weakening upward momentum",
              ],
              [
                <InternalLink key="macd" href={LINKS.macd}>MACD</InternalLink>,
                "Trend and momentum",
                "Examine changes in bullish momentum",
              ],
              [
                <InternalLink key="divergence" href={LINKS.divergence}>Divergence</InternalLink>,
                "Price and indicator comparison",
                "Identify possible momentum disagreement",
              ],
              [
                <InternalLink key="atr" href={LINKS.atr}>ATR</InternalLink>,
                "Volatility",
                "Compare the candle's range with recent volatility",
              ],
              [
                "Moving averages",
                "Trend assessment",
                "Evaluate the broader trend direction",
              ],
              [
                "Support and resistance",
                "Market structure",
                "Assess the location of the formation",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Hanging Man and Bearish RSI Divergence
        </SubHeading>

        <Paragraph>
          Regular bearish divergence occurs when price records a higher
          high while a momentum indicator such as RSI establishes a
          lower high.
        </Paragraph>

        <Paragraph>
          If a hanging man appears near the second price high, traders
          may examine whether weakening momentum accompanies the
          candlestick warning. However, bearish divergence can
          persist while prices continue rising.
        </Paragraph>

        <Paragraph>
          Our detailed{" "}
          <InternalLink href={LINKS.divergence}>
            divergence trading guide
          </InternalLink>{" "}
          explains how regular and hidden divergence differ and why
          neither should be interpreted without market context.
        </Paragraph>

        <SubHeading>
          Hanging Man and Market Volatility
        </SubHeading>

        <Paragraph>
          A long lower shadow during a highly volatile period may be
          less unusual than an identical shadow during relatively
          quiet conditions. The{" "}
          <InternalLink href={LINKS.atr}>
            Average True Range indicator
          </InternalLink>{" "}
          provides a way to compare recent price ranges without
          predicting the direction of the next move.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TIMEFRAMES
      ===================================================== */}

      <ArticleSection
        id="hanging-man-timeframes"
        eyebrow="Chart Timeframes"
        title="What Is the Best Timeframe for a Hanging Man?"
      >
        <Paragraph>
          Hanging man candlesticks can appear on any timeframe.
          Their significance depends on the trading horizon,
          underlying market conditions and the rules used to evaluate
          the surrounding trend.
        </Paragraph>

        <Panel
          title="Hanging Man Across Different Timeframes"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={["Timeframe", "Typical Use", "Main Consideration"]}
            minWidth={490}
            rows={[
              ["5–15 minutes", "Short-term analysis", "Greater sensitivity to intraday noise"],
              ["1 hour", "Intraday analysis", "Session activity and economic releases"],
              ["4 hours", "Multi-session analysis", "Broader price structure"],
              ["Daily", "Swing and trend analysis", "Slower confirmation"],
              ["Weekly", "Longer-term analysis", "Wide ranges and fewer signals"],
            ]}
          />
        </Panel>

        <Paragraph>
          Higher timeframes aggregate more market activity into a
          single candle, but this does not prove that their hanging man
          signals have higher success rates. Lower timeframes may
          provide more observations while being more sensitive to
          trading costs and short-term fluctuations.
        </Paragraph>

        <Paragraph>
          In forex markets, session timing can also influence
          liquidity and price behavior. See our guide to{" "}
          <InternalLink href={LINKS.marketHours}>
            forex market hours
          </InternalLink>{" "}
          for further information about the major trading sessions.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SUCCESS RATE
      ===================================================== */}

      <ArticleSection
        id="hanging-man-success"
        eyebrow="Pattern Reliability"
        title="What Is the Hanging Man Candlestick Success Rate?"
      >
        <Paragraph>
          There is no single success rate that accurately describes
          hanging man performance across all financial markets.
          Published or independently calculated results depend on how
          the pattern and its outcome are defined.
        </Paragraph>

        <Panel
          title="Factors That Affect Hanging Man Performance"
          icon={<BarChart3 size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Market and Asset",
                description:
                  "Different assets can exhibit different volatility and price behavior.",
                icon: <Globe2 size={18} />,
              },
              {
                title: "Pattern Definition",
                description:
                  "Body, wick and prior-trend requirements affect which candles qualify.",
                icon: <ChartCandlestick size={18} />,
              },
              {
                title: "Confirmation Rules",
                description:
                  "Different entry conditions produce different samples and outcomes.",
                icon: <CheckCircle2 size={18} />,
              },
              {
                title: "Exit Conditions",
                description:
                  "Stop-loss, target and holding-period rules influence measured performance.",
                icon: <Target size={18} />,
              },
              {
                title: "Trading Costs",
                description:
                  "Spreads, commissions and slippage affect realized returns.",
                icon: <Scale size={18} />,
              },
              {
                title: "Historical Sample",
                description:
                  "Market regimes and sample size affect the reliability of test results.",
                icon: <Clock3 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          A meaningful assessment requires a clearly defined strategy
          and historical testing that accounts for realistic execution
          costs. Out-of-sample testing can also help evaluate whether
          historical findings remain useful beyond the original test
          period.
        </Paragraph>

        <Paragraph>
          Furthermore, the probability of a price decline is not
          equivalent to the probability of a profitable trade.
          Profitability also depends on the size of gains and losses.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SIMILAR PATTERNS
      ===================================================== */}

      <ArticleSection
        id="similar-patterns"
        eyebrow="Candlestick Pattern Comparison"
        title="Hanging Man vs. Hammer, Shooting Star and Doji"
      >
        <Paragraph>
          Several candlestick formations share similar
          characteristics with the hanging man. Understanding their
          differences helps prevent incorrect pattern identification.
        </Paragraph>

        <SimilarPatterns />

        <Panel
          title="Comparison of Similar Candlestick Patterns"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["Pattern", "Previous Trend", "Main Shadow", "Potential Meaning"]}
            minWidth={530}
            rows={[
              [
                "Hanging man",
                "Uptrend",
                "Lower",
                <span key="hm" className="font-bold text-red-600">Bearish reversal</span>,
              ],
              [
                <InternalLink key="hammer" href={LINKS.hammer}>Hammer</InternalLink>,
                "Downtrend",
                "Lower",
                <span key="bull" className="font-bold text-emerald-600">Bullish reversal</span>,
              ],
              [
                "Shooting star",
                "Uptrend",
                "Upper",
                <span key="ss" className="font-bold text-red-600">Bearish reversal</span>,
              ],
              [
                "Inverted hammer",
                "Downtrend",
                "Upper",
                <span key="ih" className="font-bold text-emerald-600">Bullish reversal</span>,
              ],
              [
                <InternalLink key="doji" href={LINKS.doji}>Dragonfly doji</InternalLink>,
                "Various contexts",
                "Lower",
                "Context-dependent",
              ],
            ]}
          />
        </Panel>

        <SubHeading>Hanging Man vs. Hammer</SubHeading>

        <Paragraph>
          The hanging man and hammer can have virtually identical
          shapes. Their classification is determined by the price
          movement that precedes them.
        </Paragraph>

        <Paragraph>
          A hammer develops after falling prices and warns of a
          potential bullish reversal. A hanging man appears after
          rising prices and warns of a potential bearish reversal.
          Read our complete{" "}
          <InternalLink href={LINKS.hammer}>
            hammer candlestick pattern guide
          </InternalLink>{" "}
          for detailed examples of the opposite formation.
        </Paragraph>

        <SubHeading>Hanging Man vs. Shooting Star</SubHeading>

        <Paragraph>
          Both formations may appear after an advance. The principal
          difference is the position of the long shadow. A hanging man
          has a prominent lower wick, whereas a shooting star has a
          prominent upper wick.
        </Paragraph>

        <SubHeading>Hanging Man vs. Dragonfly Doji</SubHeading>

        <Paragraph>
          A dragonfly doji generally has nearly identical opening and
          closing prices, producing little or no visible real body.
          A hanging man usually has a small but recognizable body.
          Market context remains important for interpreting both.
        </Paragraph>

        <SubHeading>Hanging Man vs. Head and Shoulders</SubHeading>

        <Paragraph>
          Unlike the single-candle hanging man, the{" "}
          <InternalLink href={LINKS.headShoulders}>
            head and shoulders pattern
          </InternalLink>{" "}
          is a broader chart formation involving multiple price swings.
          Each can warn of a potential bearish reversal, but they
          describe different aspects of market structure.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          RISK MANAGEMENT
      ===================================================== */}

      <ArticleSection
        id="risk-management"
        eyebrow="Trading Risk"
        title="Risk Management When Evaluating Hanging Man Patterns"
      >
        <Paragraph>
          The reliability of a trading framework cannot be determined
          by candlestick recognition alone. Position size, execution
          conditions, potential losses and the relationship between
          risk and expected reward must also be considered.
        </Paragraph>

        <Panel
          title="Important Risk Management Considerations"
          icon={<ShieldCheck size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Pattern Invalidation",
                description:
                  "Define the price behavior that would undermine the original bearish interpretation.",
                icon: <AlertTriangle size={18} />,
              },
              {
                title: "Position Sizing",
                description:
                  "Evaluate the potential monetary loss associated with the hypothetical position.",
                icon: <Scale size={18} />,
              },
              {
                title: "Risk-to-Reward",
                description:
                  "Compare the planned exposure with the potential distance to a target.",
                icon: <Target size={18} />,
              },
              {
                title: "Market Volatility",
                description:
                  "Consider current price ranges and the possibility of rapid market movements.",
                icon: <Activity size={18} />,
              },
              {
                title: "Execution Costs",
                description:
                  "Allow for spreads, commissions, financing costs and possible slippage.",
                icon: <BarChart3 size={18} />,
              },
              {
                title: "Economic Events",
                description:
                  "Recognize that new market information can invalidate technical expectations.",
                icon: <Globe2 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          In leveraged forex and CFD markets, the final execution price
          may differ from a requested stop level. This is particularly
          relevant during rapid market movements and periods of reduced
          liquidity.
        </Paragraph>

        <Paragraph>
          Learn more about{" "}
          <InternalLink href={LINKS.slippage}>forex slippage</InternalLink>,{" "}
          <InternalLink href={LINKS.spread}>fixed and variable spreads</InternalLink>{" "}
          and{" "}
          <InternalLink href={LINKS.risk}>forex risk management</InternalLink>.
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
        eyebrow="Practical Considerations"
        title="Common Hanging Man Candlestick Mistakes"
      >
        <Panel
          title="Mistakes to Avoid When Identifying the Pattern"
          icon={<AlertTriangle size={21} />}
        >
          <DataTable
            headers={["Common Mistake", "Why It Matters"]}
            minWidth={440}
            rows={[
              [
                "Treating every long lower wick as a hanging man",
                "The classical pattern requires a preceding upward movement.",
              ],
              [
                "Ignoring subsequent price action",
                "The formation alone does not establish a reversal.",
              ],
              [
                "Assuming green candles cannot qualify",
                "A hanging man can have either body color.",
              ],
              [
                "Confusing the pattern with a hammer",
                "Their identical appearance can have different implications.",
              ],
              [
                "Ignoring higher-timeframe context",
                "Short-term weakness may occur inside a stronger bullish trend.",
              ],
              [
                "Assuming confirmation guarantees success",
                "Confirmed-looking formations can still fail.",
              ],
              [
                "Ignoring spreads and execution costs",
                "Realized results may differ from theoretical chart calculations.",
              ],
              [
                "Using an unverified success rate",
                "Historical outcomes depend on the market and strategy rules.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          A consistent analytical process is more useful than assigning
          excessive importance to the appearance of a single candle.
          Technical observations should be evaluated alongside the
          broader trend and realistic trading conditions.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SUMMARY
      ===================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="Key Takeaways"
        title="Hanging Man Candlestick Pattern: Key Takeaways"
      >
        <Paragraph>
          The hanging man is a potential bearish reversal formation
          that appears after an advance in price. Its defining
          characteristics include a small real body near the top of
          the candle and a prominent lower shadow.
        </Paragraph>

        <div className="my-5 grid gap-2.5 sm:grid-cols-2">
          {[
            "The pattern requires a recognizable preceding upward movement.",
            "Both red and green hanging man candlesticks can occur.",
            "The lower shadow is typically at least twice the real body.",
            "Subsequent price action helps assess bearish confirmation.",
            "A sustained move above the pattern's high can undermine the bearish interpretation.",
            "There is no universal hanging man success rate.",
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
          The hanging man is best understood as one element of
          technical analysis rather than a standalone prediction
          tool. Its significance depends on price structure,
          confirmation, volatility and the conditions of the market
          being studied.
        </Paragraph>

        <Panel
          title="Continue Learning Technical Analysis"
          icon={<Layers3 size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Hammer Candlestick Pattern", LINKS.hammer],
              ["Doji Candlestick Pattern", LINKS.doji],
              ["What Is Technical Analysis?", LINKS.technical],
              ["Divergence in Trading", LINKS.divergence],
              ["Head and Shoulders Pattern", LINKS.headShoulders],
              ["Forex Risk and Money Management", LINKS.risk],
            ].map(([title, href]) => (
              <Link
                key={href}
                href={href}
                className="flex min-h-[65px] items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-3 !text-[13px] font-bold !text-[#102640] !no-underline transition hover:border-blue-300 hover:bg-blue-50"
              >
                <span>{title}</span>

                <ArrowRight
                  size={15}
                  className="shrink-0 text-[#176ac8]"
                />
              </Link>
            ))}
          </div>
        </Panel>

        <div className="my-4 flex justify-start">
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
        title="Hanging Man Candlestick Pattern FAQ"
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
          This article is provided for educational and informational
          purposes only. All illustrated charts, price levels and
          trading scenarios are hypothetical and do not constitute
          investment advice or recommendations to buy or sell financial
          instruments. Forex, CFDs and other leveraged products involve
          significant risk and may result in the loss of part or all
          of the capital invested. Applicable account protections and
          trading conditions vary by broker and legal entity.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}