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

const SLUG = "inverted-hammer-candlestick-pattern";
const CATEGORY = "Trading Education";
const CATEGORY_HREF = "/en/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "Inverted Hammer Candlestick Pattern: Meaning and Confirmation",
  seoTitle: "Inverted Hammer Candlestick Pattern: Meaning and Confirmation",
  shortTitle: "Inverted Hammer Candlestick Pattern",
  description:
    "Learn how to identify the inverted hammer candlestick, confirm potential bullish reversals, compare it with the shooting star, and understand its limitations with illustrated trading examples.",
  author: "Broker Alarab Editorial Team",
  published: "2027-01-01",
  modified: "2027-01-01",
  articleType: "Candlestick Patterns and Technical Analysis",
  heroAlt:
    "Inverted hammer candlestick pattern with a small lower body and long upper wick following a downward price trend",
  heroCaption:
    "The inverted hammer is a potential bullish reversal formation that appears after a decline in price.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: CATEGORY_HREF,
  technical: "/en/articles/what-is-technical-analysis",
  fundamental: "/en/articles/what-is-fundamental-analysis",
  hammer: "/en/articles/hammer-candlestick-pattern",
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
  broker: "/en/brokers/ultima-markets",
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
    title: "TradingView – Bullish Inverted Hammer",
    url: "https://www.tradingview.com/support/solutions/43000583780-bullish-inverted-hammer-spotting-early-buying-signals-in-a-downtrend/",
  },
];

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "what-is-inverted-hammer", label: "What Is an Inverted Hammer?" },
  { id: "inverted-hammer-shape", label: "Pattern Characteristics" },
  { id: "inverted-hammer-color", label: "Green vs. Red Inverted Hammer" },
  { id: "inverted-hammer-psychology", label: "Market Psychology" },
  { id: "inverted-hammer-location", label: "Inverted Hammer After a Downtrend or Uptrend" },
  { id: "inverted-hammer-confirmation", label: "Inverted Hammer Confirmation" },
  { id: "inverted-hammer-support", label: "Inverted Hammer at Support" },
  { id: "inverted-hammer-trading", label: "Practical Trading Examples" },
  { id: "inverted-hammer-failure", label: "Failed Inverted Hammer Patterns" },
  { id: "inverted-hammer-indicators", label: "Technical Indicators" },
  { id: "inverted-hammer-timeframes", label: "Best Timeframes" },
  { id: "inverted-hammer-success", label: "Inverted Hammer Success Rate" },
  { id: "similar-patterns", label: "Inverted Hammer vs. Similar Patterns" },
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
    "Inverted Hammer Candlestick",
    "Candlestick Patterns",
    "Technical Analysis",
    "Bullish Reversal Patterns",
    "Trading Education",
  ],
  keywords: [
    "inverted hammer candlestick",
    "inverted hammer candlestick pattern",
    "inverted hammer meaning",
    "bullish inverted hammer",
    "green inverted hammer candlestick",
    "red inverted hammer candlestick",
    "inverted hammer after downtrend",
    "inverted hammer after uptrend",
    "inverted hammer confirmation",
    "inverted hammer vs shooting star",
    "hammer vs inverted hammer",
    "inverted hammer success rate",
    "inverted hammer trading strategy",
    "inverted hammer forex",
    "inverse hammer candlestick",
    "bullish reversal candlestick patterns",
  ],
  about: [
    { "@type": "Thing", name: "Inverted Hammer Candlestick" },
    { "@type": "Thing", name: "Japanese Candlestick Patterns" },
    { "@type": "Thing", name: "Bullish Reversal Patterns" },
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
      .eq("slug", "ultima-markets")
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
  | "downtrend"
  | "confirmed"
  | "failed"
  | "uptrend"
  | "sideways";

type CandleVariant =
  | "green"
  | "red"
  | "hammer"
  | "hanging"
  | "shooting"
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
        x1="90" y1="20"
        x2="90" y2="130"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {gravestone ? (
        <line
          x1="66" y1="130"
          x2="114" y2="130"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ) : (
        <rect
          x="70"
          y={lowerShadow ? 24 : 101}
          width="40"
          height="25"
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

function InvertedHammerAnatomy() {
  return (
    <Panel
      title="Anatomy of an Inverted Hammer Candlestick"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
          <svg
            viewBox="0 0 340 260"
            direction="ltr"
            role="img"
            aria-label="Inverted hammer showing the high, open, close, low and long upper shadow"
            className="!block h-auto w-full max-w-[430px]"
          >
            <line
              x1="130" y1="26"
              x2="130" y2="233"
              stroke={COLORS.green}
              strokeWidth="5"
              strokeLinecap="round"
            />

            <rect
              x="104" y="170"
              width="52" height="43"
              rx="2"
              fill={COLORS.green}
            />

            <line
              x1="73" y1="26"
              x2="73" y2="167"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

            <line x1="66" y1="26" x2="80" y2="26" stroke={COLORS.gold} strokeWidth="2" />
            <line x1="66" y1="167" x2="80" y2="167" stroke={COLORS.gold} strokeWidth="2" />

            <text
              x="62"
              y="88"
              textAnchor="end"
              fontSize="10"
              fontWeight="600"
              fill={COLORS.navy}
            >
              Upper
            </text>

            <text
              x="62"
              y="102"
              textAnchor="end"
              fontSize="10"
              fontWeight="600"
              fill={COLORS.navy}
            >
              shadow
            </text>

            {[
              { y: 26, label: "High" },
              { y: 170, label: "Close" },
              { y: 213, label: "Open" },
              { y: 233, label: "Low" },
            ].map((item) => (
              <g key={item.label}>
                <line
                  x1="161"
                  y1={item.y}
                  x2="218"
                  y2={item.y}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                />

                <text
                  x="228"
                  y={item.y + 4}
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
            ["Small real body", "Located near the lower end of the candle's price range."],
            ["Long upper shadow", "Typically at least twice the length of the real body."],
            ["Minimal lower shadow", "A very short lower wick or no lower wick is common."],
            ["Preceding downtrend", "Distinguishes the inverted hammer from an identical-looking shooting star."],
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

const DOWN: Candle[] = [
  { open: 140, high: 143, low: 132, close: 134 },
  { open: 134, high: 137, low: 124, close: 127 },
  { open: 127, high: 130, low: 119, close: 121 },
  { open: 121, high: 124, low: 112, close: 115 },
  { open: 115, high: 118, low: 106, close: 109 },
  { open: 109, high: 112, low: 100, close: 102 },
  { open: 102, high: 105, low: 93, close: 95 },
];

const INVERTED: Candle = {
  open: 95,
  high: 106,
  low: 94,
  close: 98,
};

const UP: Candle[] = [
  { open: 92, high: 99, low: 90, close: 97 },
  { open: 97, high: 105, low: 95, close: 103 },
  { open: 103, high: 111, low: 100, close: 108 },
  { open: 108, high: 116, low: 106, close: 114 },
  { open: 114, high: 122, low: 111, close: 120 },
  { open: 120, high: 129, low: 117, close: 126 },
  { open: 126, high: 135, low: 123, close: 132 },
];

const CHARTS: Record<
  Variant,
  {
    candles: Candle[];
    focus: number;
    title: string;
  }
> = {
  downtrend: {
    candles: [...DOWN, INVERTED],
    focus: 7,
    title: "Inverted Hammer After a Downtrend",
  },

  confirmed: {
    candles: [
      ...DOWN,
      INVERTED,
      { open: 98, high: 110, low: 97, close: 108 },
      { open: 108, high: 118, low: 106, close: 115 },
      { open: 115, high: 126, low: 113, close: 124 },
    ],
    focus: 7,
    title: "Bullish Follow-Through",
  },

  failed: {
    candles: [
      ...DOWN,
      INVERTED,
      { open: 98, high: 99, low: 88, close: 90 },
      { open: 90, high: 93, low: 80, close: 83 },
      { open: 83, high: 86, low: 72, close: 75 },
    ],
    focus: 7,
    title: "Failed Inverted Hammer",
  },

  uptrend: {
    candles: [
      ...UP,
      { open: 132, high: 143, low: 129, close: 130 },
      { open: 130, high: 132, low: 120, close: 123 },
    ],
    focus: 7,
    title: "Shooting Star After an Uptrend",
  },

  sideways: {
    candles: [
      { open: 102, high: 110, low: 99, close: 108 },
      { open: 108, high: 111, low: 100, close: 102 },
      { open: 102, high: 109, low: 99, close: 107 },
      { open: 107, high: 110, low: 100, close: 101 },
      { open: 101, high: 111, low: 100, close: 103 },
      { open: 103, high: 110, low: 101, close: 108 },
      { open: 108, high: 110, low: 99, close: 102 },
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
  const top = 20;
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
            rx="5"
            fill="#e4be62"
            fillOpacity="0.22"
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
      title="Inverted Hammer Candlestick at a Glance"
      icon={<ChartCandlestick size={21} />}
      footnote="Illustrative price chart showing the formation and its position within a preceding downtrend."
    >
      <div className="grid items-stretch gap-3 md:grid-cols-2">
        <MarketChart variant="downtrend" />

        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["Pattern Type", "Potential Bullish Reversal", "text-emerald-700"],
            ["Market Context", "After a Downtrend", "text-[#102640]"],
            ["Main Feature", "Long Upper Shadow", "text-[#102640]"],
            ["Confirmation", "Bullish Follow-Through", "text-[#176ac8]"],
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
      variant: "green" as const,
      title: "Green Inverted Hammer",
      subtitle: "Close Above Open",
      text: "Price moved higher during the period and retained some of its gains, closing above the opening price.",
      meaning: "May reflect emerging buying interest following a decline.",
      color: "text-emerald-700",
    },
    {
      variant: "red" as const,
      title: "Red Inverted Hammer",
      subtitle: "Close Below Open",
      text: "Price attempted to advance but subsequently closed slightly below its opening level.",
      meaning: "A potential reversal warning that requires further price confirmation.",
      color: "text-red-600",
    },
  ];

  return (
    <Panel
      title="Green vs. Red Inverted Hammer Candlesticks"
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
      variant: "downtrend",
      title: "After a Decline",
      text: "Potential inverted hammer and bullish reversal warning.",
    },
    {
      variant: "uptrend",
      title: "After an Advance",
      text: "Potential shooting star and bearish reversal warning.",
    },
    {
      variant: "sideways",
      title: "Inside a Trading Range",
      text: "Uncertain significance without a meaningful preceding trend.",
    },
  ];

  return (
    <Panel
      title="How Market Context Changes the Interpretation"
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
      title="Confirmed vs. Failed Inverted Hammer"
      icon={<Activity size={21} />}
      footnote="Hypothetical illustrations of two possible outcomes following the formation."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {[
          {
            variant: "confirmed" as const,
            title: "Bullish Confirmation",
            bg: "bg-emerald-50",
            color: "text-emerald-700",
            text: "Subsequent candles advance and price moves above the inverted hammer's high.",
          },
          {
            variant: "failed" as const,
            title: "Pattern Failure",
            bg: "bg-red-50",
            color: "text-red-600",
            text: "Price breaks below the candle's low and resumes the previous downward trend.",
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
  const name = broker.name_en || broker.name || "Ultima Markets";

  return (
    <aside
      dir="ltr"
      aria-label={`Discover ${name}`}
      className="my-7 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-r from-[#0c1e32] via-[#102747] to-[#184575] shadow-sm"
    >
      <div className="h-[2px] bg-gradient-to-r from-[#bc9237] via-[#f6d779] to-[#bc9237]" />

      <div className="grid grid-cols-[108px_minmax(0,1fr)] items-center gap-2.5 p-3 md:grid-cols-[150px_minmax(0,1fr)_280px] md:gap-4 md:p-4">
        <Link
          href={LINKS.broker}
          className="flex h-[70px] items-center justify-center overflow-hidden rounded-lg bg-white !no-underline md:h-[82px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${name} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-full !w-full !max-w-none !rounded-none scale-[0.90] object-contain md:scale-[0.95]"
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
      variant: "green",
      title: "Inverted Hammer",
      location: "After a downtrend",
      meaning: "Potential bullish reversal",
      color: "text-emerald-700",
    },
    {
      variant: "hammer",
      title: "Hammer",
      location: "After a downtrend",
      meaning: "Potential bullish reversal",
      color: "text-emerald-700",
    },
    {
      variant: "shooting",
      title: "Shooting Star",
      location: "After an uptrend",
      meaning: "Potential bearish reversal",
      color: "text-red-600",
    },
    {
      variant: "hanging",
      title: "Hanging Man",
      location: "After an uptrend",
      meaning: "Potential bearish reversal",
      color: "text-red-600",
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
      title="Inverted Hammer vs. Similar Candlestick Patterns"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {patterns.map((item) => (
          <div
            key={item.variant}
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
      footnote="Illustrative prices only. Trading costs are excluded, and the example is not a recommendation."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <svg
            viewBox="0 0 340 270"
            direction="ltr"
            role="img"
            aria-label="Hypothetical long position showing a target of 70 pips and a stop distance of 35 pips"
            className="!block h-auto w-full"
          >
            <rect
              x="16" y="25"
              width="180" height="140"
              rx="4"
              fill="#d1fae5"
            />

            <rect
              x="16" y="165"
              width="180" height="70"
              rx="4"
              fill="#fee2e2"
            />

            {[
              { y: 25, label: "Target", value: "1.0915", color: COLORS.green },
              { y: 165, label: "Entry", value: "1.0845", color: COLORS.blue },
              { y: 235, label: "Stop Loss", value: "1.0810", color: COLORS.red },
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
              x="106"
              y="100"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill={COLORS.green}
            >
              Reward: 70 pips
            </text>

            <text
              x="106"
              y="204"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill={COLORS.red}
            >
              Risk: 35 pips
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            ["Hypothetical Entry", "1.0845", "text-[#176ac8]"],
            ["Stop Loss", "1.0810", "text-red-600"],
            ["Profit Target", "1.0915", "text-emerald-700"],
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
    question: "What is an inverted hammer candlestick?",
    answer:
      "An inverted hammer is a single-candle formation with a small real body near the bottom of its range, a long upper shadow and little or no lower shadow. It appears after a decline and warns of a potential bullish reversal.",
  },
  {
    question: "Is the inverted hammer bullish or bearish?",
    answer:
      "The inverted hammer is traditionally classified as a potential bullish reversal pattern because it develops after a downtrend. Its formation alone does not establish that the market will rise.",
  },
  {
    question: "What does an inverted hammer after an uptrend mean?",
    answer:
      "A candle with the same geometry appearing after rising prices is generally called a shooting star. It is associated with a potential bearish reversal rather than the classical bullish inverted hammer.",
  },
  {
    question: "Can an inverted hammer candlestick be red?",
    answer:
      "Yes. Both red and green candles can qualify as inverted hammers. The candle's shape and its position after a decline are more important to its classification than its color alone.",
  },
  {
    question: "What is the difference between a hammer and an inverted hammer?",
    answer:
      "A hammer has a long lower shadow and a small body near its high. An inverted hammer has a long upper shadow and a small body near its low. Both are potential bullish reversal patterns when they form after a decline.",
  },
  {
    question: "Is an inverted hammer the same as a shooting star?",
    answer:
      "They can have identical shapes but different market contexts. An inverted hammer follows a decline, while a shooting star follows an advance.",
  },
  {
    question: "How do traders confirm an inverted hammer?",
    answer:
      "Common confirmation methods include a higher close on the following candle, a break above the inverted hammer's high or a subsequent bullish market structure break. Confirmation does not guarantee a successful reversal.",
  },
  {
    question: "What invalidates an inverted hammer pattern?",
    answer:
      "A sustained decline below the inverted hammer's low may undermine the bullish reversal interpretation. The exact invalidation condition depends on the chosen analytical framework.",
  },
  {
    question: "What is the inverted hammer candlestick success rate?",
    answer:
      "There is no universal success rate. Historical results depend on pattern definitions, market conditions, timeframes, confirmation criteria, trading costs and exit rules.",
  },
  {
    question: "Which timeframe is best for the inverted hammer?",
    answer:
      "There is no single best timeframe. The pattern can be studied on intraday, daily and weekly charts, with reliability and practical relevance depending on market context and tested strategy rules.",
  },
  {
    question: "Can the inverted hammer be used in forex and gold trading?",
    answer:
      "Yes. Inverted hammers can appear in forex, gold, stock, index and cryptocurrency markets. Their interpretation must account for the characteristics and conditions of each market.",
  },
  {
    question: "Is the inverted hammer an automatic buy signal?",
    answer:
      "No. The inverted hammer warns of a possible bullish reversal but does not prove that buying pressure will continue. Subsequent price action and risk considerations remain important.",
  },
];

/* =========================================================
   ENGLISH ARTICLE PAGE
========================================================= */

export default async function InvertedHammerEnglishPage() {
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
            <Strong>inverted hammer candlestick pattern</Strong>{" "}
            is a single-candle formation associated with potential
            bullish reversals. It develops after a price decline
            and is recognized by its small lower body, long upper
            wick and minimal lower shadow.
          </Paragraph>

          <Paragraph>
            Unlike the traditional hammer, the inverted hammer does
            not show a strong recovery from an intraperiod low.
            Instead, it records an attempt to push prices higher
            within a previously bearish market.
          </Paragraph>

          <Paragraph>
            This guide explains how to identify an inverted hammer,
            evaluate confirmation, distinguish it from a shooting
            star and understand its limitations in forex, gold and
            other financial markets. Illustrated examples show how
            the pattern fits into a broader{" "}
            <InternalLink href={LINKS.technical}>
              technical analysis
            </InternalLink>{" "}
            framework.
          </Paragraph>

          <PatternOverview />
        </>
      }
    >
      {/* =====================================================
          DEFINITION
      ===================================================== */}

      <ArticleSection
        id="what-is-inverted-hammer"
        eyebrow="Japanese Candlestick Patterns"
        title="What Is an Inverted Hammer Candlestick Pattern?"
      >
        <Paragraph>
          An inverted hammer is a potential bullish reversal
          formation that appears after falling prices. Its name
          reflects its resemblance to a traditional hammer turned
          upside down.
        </Paragraph>

        <Paragraph>
          The candle records a substantial move above the lower
          portion of its range, followed by a closing price near
          its opening level. This creates a prominent upper shadow
          and a relatively small real body.
        </Paragraph>

        <Paragraph>
          Its significance is not simply that price moved higher.
          Rather, the attempt occurred within a market that had
          previously been declining. Subsequent price action helps
          determine whether the attempt develops into a more
          meaningful recovery.
        </Paragraph>

        <Paragraph>
          The inverted hammer belongs to the same family of
          single-candle reversal formations as the{" "}
          <InternalLink href={LINKS.hammer}>hammer</InternalLink>,{" "}
          <InternalLink href={LINKS.hangingMan}>hanging man</InternalLink>{" "}
          and shooting star.
        </Paragraph>

        <Note title="A Potential Reversal, Not a Guaranteed Buy Signal">
          An inverted hammer identifies a possible change in
          price behavior. It does not establish that the previous
          downtrend has ended or that a profitable trade will follow.
        </Note>
      </ArticleSection>

      {/* =====================================================
          PATTERN CHARACTERISTICS
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-shape"
        eyebrow="Pattern Identification"
        title="How to Identify an Inverted Hammer Candlestick"
      >
        <Paragraph>
          Correct identification requires examining both the
          candle's price geometry and the preceding market trend.
          A long upper wick by itself is insufficient.
        </Paragraph>

        <InvertedHammerAnatomy />

        <SubHeading>
          Calculating the Real Body and Upper Shadow
        </SubHeading>

        <Paragraph>
          A frequently used identification guideline is an upper
          shadow measuring at least twice the length of the real
          body. The lower shadow should be relatively short,
          and the real body should appear near the low.
        </Paragraph>

        <Panel
          title="Inverted Hammer Candlestick Measurements"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["Component", "Calculation", "Example"]}
            minWidth={450}
            rows={[
              ["Open", "Opening price", "100"],
              ["High", "Highest price", "109"],
              ["Low", "Lowest price", "99"],
              ["Close", "Closing price", "102"],
              ["Real body", "|Close - Open|", "2"],
              ["Upper shadow", "High - Max(Open, Close)", "7"],
              ["Lower shadow", "Min(Open, Close) - Low", "1"],
              ["Upper shadow / body", "7 ÷ 2", "3.5:1"],
            ]}
          />
        </Panel>

        <Paragraph>
          In this example, the upper shadow measures seven price
          units, while the body measures two. The resulting ratio
          is 3.5:1, which satisfies a commonly used inverted
          hammer geometry requirement.
        </Paragraph>

        <Paragraph>
          If the candle follows a meaningful downward movement,
          it may qualify as an inverted hammer. If the same candle
          follows an advance, its classification may instead be
          a shooting star.
        </Paragraph>

        <Paragraph>
          Pattern detection software can use different body-to-wick
          thresholds and trend definitions. There is no universal
          numerical rule that applies to every implementation.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          CANDLE COLOR
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-color"
        eyebrow="Candlestick Variations"
        title="Green vs. Red Inverted Hammer Candlestick"
      >
        <Paragraph>
          The inverted hammer can have either a bullish-colored
          or bearish-colored real body. Its color changes the
          relationship between the open and close, but does not
          determine the classification by itself.
        </Paragraph>

        <ColorComparison />

        <SubHeading>
          Is a Green Inverted Hammer More Bullish?
        </SubHeading>

        <Paragraph>
          A green formation may appear more encouraging because
          price retained some gains by the close. A red inverted
          hammer indicates that the market gave back its gains
          and closed slightly below the open.
        </Paragraph>

        <Paragraph>
          Neither observation proves that one color consistently
          produces better trading outcomes. The preceding trend,
          nearby technical levels and subsequent confirmation
          remain important considerations.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          MARKET PSYCHOLOGY
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-psychology"
        eyebrow="Price Action Psychology"
        title="The Market Psychology Behind the Inverted Hammer"
      >
        <Paragraph>
          During an established downtrend, sellers have generally
          been able to push prices toward lower levels. An inverted
          hammer records a temporary advance within that bearish
          environment.
        </Paragraph>

        <Panel
          title="Understanding the Inverted Hammer Formation"
          icon={<Activity size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Established Selling Pressure",
                description:
                  "The market has been declining before the inverted hammer forms.",
                icon: <TrendingDown size={19} />,
              },
              {
                title: "Attempted Bullish Movement",
                description:
                  "Price advances substantially during the candle's period, creating the long upper wick.",
                icon: <TrendingUp size={19} />,
              },
              {
                title: "Rejection of Higher Prices",
                description:
                  "The advance is not fully sustained, and price closes near the lower part of its range.",
                icon: <Activity size={19} />,
              },
            ]}
          />
        </Panel>

        <SubHeading>
          Why Is the Inverted Hammer Bullish Despite Its Long Upper Wick?
        </SubHeading>

        <Paragraph>
          A long upper shadow indicates that higher prices were
          not sustained. At first glance, this may seem inconsistent
          with a bullish reversal interpretation.
        </Paragraph>

        <Paragraph>
          The distinction is the preceding downtrend. The inability
          to maintain the entire advance does not erase the fact
          that price was able to move substantially higher during
          the period.
        </Paragraph>

        <Paragraph>
          That move can provide an early warning of changing
          market behavior. A later bullish close or structural
          breakout may add evidence that buying pressure is
          becoming more persistent.
        </Paragraph>

        <Paragraph>
          However, OHLC data cannot reveal every intraperiod
          movement or establish the exact intentions of buyers
          and sellers. The psychological explanation is an
          interpretation of the observed price behavior.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PATTERN LOCATION
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-location"
        eyebrow="Trend Context"
        title="Inverted Hammer After a Downtrend or Uptrend"
      >
        <Paragraph>
          The preceding trend is central to identifying the
          inverted hammer. Candles with identical shapes can
          have different implications depending on where they
          appear.
        </Paragraph>

        <ContextComparison />

        <SubHeading>
          Inverted Hammer After a Downtrend
        </SubHeading>

        <Paragraph>
          When the market has established lower highs and lower
          lows, the inverted hammer can draw attention to a
          possible interruption of downward momentum.
        </Paragraph>

        <SubHeading>
          Inverted Hammer After an Uptrend
        </SubHeading>

        <Paragraph>
          A similar-looking candle after an advance is generally
          classified as a shooting star. In this context, the
          long upper wick may warn that the market is struggling
          to sustain higher prices.
        </Paragraph>

        <SubHeading>
          Inverted Hammer During a Bullish Pullback
        </SubHeading>

        <Paragraph>
          An inverted hammer can develop after a temporary
          decline within a broader uptrend. Its potential
          significance may then relate to the end of a corrective
          movement rather than the start of an entirely new
          bullish trend.
        </Paragraph>

        <Paragraph>
          In sideways markets, the same geometry may simply
          represent ordinary price fluctuations within a range,
          without the classical reversal implications.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          CONFIRMATION
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-confirmation"
        eyebrow="Bullish Reversal Confirmation"
        title="How to Confirm an Inverted Hammer Candlestick"
      >
        <Paragraph>
          Confirmation refers to subsequent price behavior that
          supports the possibility of a bullish reversal.
          Different analytical approaches apply different
          confirmation requirements.
        </Paragraph>

        <Panel
          title="Common Inverted Hammer Confirmation Methods"
          icon={<CheckCircle2 size={21} />}
        >
          <DataTable
            headers={["Method", "What Traders Observe", "Limitation"]}
            minWidth={540}
            rows={[
              [
                "Higher close",
                "A subsequent candle closes above the real body",
                "May provide only early evidence",
              ],
              [
                "Break above the high",
                "Price exceeds the inverted hammer's high",
                "The breakout may fail",
              ],
              [
                "Close above the high",
                "A subsequent candle closes above the pattern",
                "Confirmation may arrive later",
              ],
              [
                "Market structure break",
                "Price breaks a relevant previous swing high",
                "Requires additional price development",
              ],
              [
                "Support reaction",
                "Price rebounds from an established technical area",
                "Support can still break",
              ],
            ]}
          />
        </Panel>

        <ConfirmationComparison />

        <Paragraph>
          A move above the real body can develop sooner than
          a break of the candle's entire price range. More
          demanding confirmation rules may identify different
          opportunities and produce different historical results.
        </Paragraph>

        <Note title="Confirmation Does Not Eliminate False Signals">
          Price can close above an inverted hammer's high and
          subsequently resume its decline. Confirmation should be
          understood as additional evidence rather than certainty.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FEATURED BROKER
      ===================================================== */}

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          SUPPORT
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-support"
        eyebrow="Support and Resistance"
        title="Inverted Hammer Candlestick at Support"
      >
        <Paragraph>
          An inverted hammer appearing near a recognized support
          area may offer more relevant market context than an
          identical candle appearing in the middle of an otherwise
          uninterrupted decline.
        </Paragraph>

        <Panel
          title="Technical Areas to Evaluate With an Inverted Hammer"
          icon={<Target size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Previous Swing Low",
                description:
                  "A historical price low where the market previously stabilized or recovered.",
                icon: <TrendingDown size={18} />,
              },
              {
                title: "Fibonacci Retracement",
                description:
                  "A potential retracement area calculated from a relevant prior price movement.",
                icon: <Target size={18} />,
              },
              {
                title: "Rising Trendline",
                description:
                  "A possible support boundary during a correction within a broader uptrend.",
                icon: <TrendingUp size={18} />,
              },
              {
                title: "Psychological Level",
                description:
                  "A round-number price area that may attract increased market attention.",
                icon: <Scale size={18} />,
              },
              {
                title: "Higher-Timeframe Support",
                description:
                  "A price area visible on daily or weekly charts.",
                icon: <Clock3 size={18} />,
              },
              {
                title: "Previous Breakout",
                description:
                  "A prior resistance area that price later returns to test.",
                icon: <Activity size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          Our guide to{" "}
          <InternalLink href={LINKS.fibonacci}>
            Fibonacci retracement levels
          </InternalLink>{" "}
          explains how potential correction levels are identified.
          The{" "}
          <InternalLink href={LINKS.fibonacciCalculator}>
            Fibonacci calculator
          </InternalLink>{" "}
          can also be used to explore levels derived from hypothetical
          price movements.
        </Paragraph>

        <Paragraph>
          Support is an area of potential price reaction, not an
          unbreakable boundary. The presence of an inverted hammer
          does not prevent the market from declining through it.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          PRACTICAL EXAMPLES
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-trading"
        eyebrow="Practical Trading Examples"
        title="How Traders Analyze the Inverted Hammer Pattern"
      >
        <Paragraph>
          Inverted hammer analysis can be organized around four
          elements: identifying the preceding decline, inspecting
          candle geometry, evaluating subsequent price action
          and defining the conditions that would undermine the
          bullish interpretation.
        </Paragraph>

        <Panel
          title="A Structured Inverted Hammer Analysis"
          icon={<ChartCandlestick size={21} />}
        >
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              ["1", "Identify the Decline", "Evaluate the downward price movement preceding the candle."],
              ["2", "Inspect the Formation", "Compare the real body with the upper and lower shadows."],
              ["3", "Evaluate Confirmation", "Observe subsequent closes and changes in market structure."],
              ["4", "Define Invalidation", "Identify the behavior that would undermine the reversal interpretation."],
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
          Example 1: Inverted Hammer on EUR/USD
        </SubHeading>

        <Paragraph>
          Assume EUR/USD has been declining toward a potential
          support area. A candle subsequently develops with the
          following hypothetical prices.
        </Paragraph>

        <Panel
          title="Hypothetical EUR/USD Inverted Hammer"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["Measurement", "Value"]}
            minWidth={270}
            rows={[
              ["Opening price", "1.0815"],
              ["Highest price", "1.0840"],
              ["Lowest price", "1.0813"],
              ["Closing price", "1.0820"],
              ["Real body", "5 pips"],
              ["Upper shadow", "20 pips"],
              ["Lower shadow", "2 pips"],
              ["Upper shadow / body", "4:1"],
            ]}
          />
        </Panel>

        <Paragraph>
          The upper shadow is four times the size of the body.
          Together with the preceding decline, this satisfies
          commonly used inverted hammer identification criteria.
        </Paragraph>

        <Paragraph>
          Subsequent movement above 1.0840 would be consistent
          with one commonly used bullish confirmation method.
          The following illustration demonstrates how hypothetical
          entry, stop and target distances could be compared.
        </Paragraph>

        <RiskExample />

        <Paragraph>
          The hypothetical entry and stop-loss levels are
          separated by 35 pips, while the distance between
          the entry and target is 70 pips. The resulting
          theoretical risk-to-reward ratio is 1:2, excluding
          execution costs.
        </Paragraph>

        <Paragraph>
          This ratio describes planned price distances, not the
          probability of either outcome. Read our guide on{" "}
          <InternalLink href={LINKS.eurusd}>
            how to trade EUR/USD
          </InternalLink>{" "}
          for further information about the currency pair.
        </Paragraph>

        <SubHeading>
          Example 2: Inverted Hammer in the Gold Market
        </SubHeading>

        <Paragraph>
          Consider a hypothetical gold market experiencing a
          decline. A candle opens at $2,650, rises to $2,668,
          records a low of $2,648 and closes at $2,654.
        </Paragraph>

        <Paragraph>
          The real body measures $4, the upper shadow measures
          $14 and the lower shadow measures $2. The formation
          shows a substantial attempted advance, despite the
          market's inability to retain all its gains.
        </Paragraph>

        <Paragraph>
          Subsequent movement above $2,668 could support the
          bullish interpretation, whereas a sustained decline
          below $2,648 could undermine it.
        </Paragraph>

        <Paragraph>
          Gold prices are also influenced by interest-rate
          expectations, currency movements and economic events.
          These influences are discussed further in our{" "}
          <InternalLink href={LINKS.gold}>
            gold trading guide for beginners
          </InternalLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          FAILED PATTERNS
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-failure"
        eyebrow="False Reversal Signals"
        title="When Does the Inverted Hammer Pattern Fail?"
      >
        <Paragraph>
          An inverted hammer fails as a bullish reversal warning
          when the market continues declining rather than
          developing the anticipated recovery.
        </Paragraph>

        <Panel
          title="Example of a Failed Inverted Hammer"
          icon={<AlertTriangle size={21} />}
        >
          <MarketChart variant="failed" />

          <div className="mt-3 rounded-lg border border-red-100 bg-red-50 p-3 text-[12px] leading-6 text-red-800 sm:text-[13px]">
            Price breaks below the inverted hammer's low and
            continues establishing new lows. The earlier attempt
            to advance has not changed the prevailing bearish trend.
          </div>
        </Panel>

        <Paragraph>
          Failure can also occur after apparently successful
          confirmation. An initial recovery may develop into
          only a short-lived correction before the broader
          downward movement resumes.
        </Paragraph>

        <SubHeading>
          Why Inverted Hammer Patterns Can Fail
        </SubHeading>

        <ul className="my-3 list-disc space-y-2 pl-5 text-[14px] leading-7 text-slate-700">
          <li>Persistent selling pressure within a strong downtrend.</li>
          <li>A breakdown through an established support area.</li>
          <li>Insufficient bullish follow-through.</li>
          <li>Temporary volatility caused by economic announcements.</li>
          <li>Conflict with the trend on a higher timeframe.</li>
          <li>Changes in market expectations after the formation.</li>
        </ul>

        <Paragraph>
          Combining candlestick analysis with{" "}
          <InternalLink href={LINKS.fundamental}>
            fundamental analysis
          </InternalLink>{" "}
          may help identify broader developments capable of
          changing the market's direction.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TECHNICAL INDICATORS
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-indicators"
        eyebrow="Technical Analysis Tools"
        title="Combining the Inverted Hammer With Technical Indicators"
      >
        <Paragraph>
          Technical indicators can help traders assess whether
          an inverted hammer appears alongside changing momentum,
          unusual volatility or a relevant technical price area.
        </Paragraph>

        <Panel
          title="Indicators Used With the Inverted Hammer"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={["Indicator", "Primary Function", "Potential Application"]}
            minWidth={535}
            rows={[
              [
                "RSI",
                "Momentum measurement",
                "Assess changes in selling momentum",
              ],
              [
                <InternalLink key="macd" href={LINKS.macd}>MACD</InternalLink>,
                "Trend and momentum",
                "Evaluate changes in bearish momentum",
              ],
              [
                <InternalLink key="divergence" href={LINKS.divergence}>Divergence</InternalLink>,
                "Price and indicator comparison",
                "Identify potential momentum disagreement",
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
                "Support and resistance",
                "Market structure",
                "Investigate the formation's location",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Inverted Hammer and Bullish RSI Divergence
        </SubHeading>

        <Paragraph>
          Regular bullish divergence occurs when price records
          a lower low while a momentum indicator records a
          higher low.
        </Paragraph>

        <Paragraph>
          When an inverted hammer forms near the second price
          low, traders may investigate whether its attempted
          advance coincides with weakening bearish momentum.
          Divergence can nevertheless persist while prices
          continue declining.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href={LINKS.divergence}>
            divergence trading guide
          </InternalLink>{" "}
          provides a detailed comparison of regular and hidden
          divergence and the limitations of momentum-based signals.
        </Paragraph>

        <SubHeading>
          Inverted Hammer and the ATR Indicator
        </SubHeading>

        <Paragraph>
          The{" "}
          <InternalLink href={LINKS.atr}>
            Average True Range indicator
          </InternalLink>{" "}
          can help determine whether the inverted hammer's
          total price range is unusually large relative to
          recent market conditions.
        </Paragraph>

        <Paragraph>
          A long wick during elevated volatility may be less
          exceptional than an identical wick during relatively
          quiet conditions. ATR measures volatility rather
          than predicting future price direction.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          TIMEFRAMES
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-timeframes"
        eyebrow="Chart Timeframes"
        title="What Is the Best Timeframe for the Inverted Hammer?"
      >
        <Paragraph>
          Inverted hammers can develop on intraday, daily,
          weekly and longer-term charts. Their practical
          relevance depends on the market and the analytical
          horizon.
        </Paragraph>

        <Panel
          title="Inverted Hammer Across Different Timeframes"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={["Timeframe", "Typical Application", "Main Consideration"]}
            minWidth={490}
            rows={[
              ["5–15 minutes", "Short-term analysis", "Intraday noise and execution costs"],
              ["1 hour", "Intraday analysis", "Session activity and economic events"],
              ["4 hours", "Multi-session analysis", "Broader price structure"],
              ["Daily", "Swing and trend analysis", "Slower confirmation"],
              ["Weekly", "Longer-term analysis", "Fewer signals and wider price ranges"],
            ]}
          />
        </Panel>

        <Paragraph>
          Higher timeframes aggregate more market activity
          into each candle, while shorter timeframes generate
          more observations. Neither characteristic establishes
          a universally superior success rate.
        </Paragraph>

        <Paragraph>
          Forex traders should also account for changes in
          liquidity throughout the major trading sessions.
          Our guide to{" "}
          <InternalLink href={LINKS.marketHours}>
            forex market hours
          </InternalLink>{" "}
          provides additional information about session timing.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SUCCESS RATE
      ===================================================== */}

      <ArticleSection
        id="inverted-hammer-success"
        eyebrow="Pattern Reliability"
        title="What Is the Inverted Hammer Candlestick Success Rate?"
      >
        <Paragraph>
          There is no universal success rate for the inverted
          hammer. Any meaningful performance statistic requires
          a specific definition of the pattern, the market
          being tested and the outcome being measured.
        </Paragraph>

        <Panel
          title="Factors That Affect Inverted Hammer Performance"
          icon={<BarChart3 size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Market and Asset",
                description:
                  "Forex, stocks and commodities can exhibit different price behavior.",
                icon: <Globe2 size={18} />,
              },
              {
                title: "Pattern Definition",
                description:
                  "Body-to-wick ratios and prior-trend requirements change which candles qualify.",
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
                  "Profit targets, stops and holding periods affect measured outcomes.",
                icon: <Target size={18} />,
              },
              {
                title: "Trading Costs",
                description:
                  "Spreads, commissions and slippage change realized trading results.",
                icon: <Scale size={18} />,
              },
              {
                title: "Historical Sample",
                description:
                  "Market regimes, sample size and test periods influence reported performance.",
                icon: <Clock3 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          The probability that price rises after an inverted
          hammer is not equivalent to the probability of a
          profitable trade. A temporary recovery may fail to
          reach a hypothetical target or may be preceded by
          additional losses.
        </Paragraph>

        <Paragraph>
          Historical testing should distinguish directional
          accuracy from strategy profitability and account
          for trading costs. Testing outside the original
          historical sample can help assess whether observed
          results remain relevant under different conditions.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SIMILAR PATTERNS
      ===================================================== */}

      <ArticleSection
        id="similar-patterns"
        eyebrow="Candlestick Comparison"
        title="Inverted Hammer vs. Hammer, Shooting Star and Doji"
      >
        <Paragraph>
          The inverted hammer shares characteristics with
          several other Japanese candlestick patterns.
          Understanding the relationship between candle geometry
          and market context is essential for distinguishing them.
        </Paragraph>

        <SimilarPatterns />

        <Panel
          title="Comparison of Single-Candle Reversal Patterns"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["Pattern", "Previous Trend", "Long Shadow", "Potential Meaning"]}
            minWidth={550}
            rows={[
              [
                "Inverted hammer",
                "Downtrend",
                "Upper",
                <span key="inverted" className="font-bold text-emerald-700">Bullish reversal</span>,
              ],
              [
                <InternalLink key="hammer" href={LINKS.hammer}>Hammer</InternalLink>,
                "Downtrend",
                "Lower",
                <span key="hammer-bull" className="font-bold text-emerald-700">Bullish reversal</span>,
              ],
              [
                "Shooting star",
                "Uptrend",
                "Upper",
                <span key="star-bear" className="font-bold text-red-600">Bearish reversal</span>,
              ],
              [
                <InternalLink key="hanging" href={LINKS.hangingMan}>Hanging man</InternalLink>,
                "Uptrend",
                "Lower",
                <span key="hanging-bear" className="font-bold text-red-600">Bearish reversal</span>,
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
          Hammer vs. Inverted Hammer
        </SubHeading>

        <Paragraph>
          The traditional hammer shows a recovery from
          substantially lower prices, creating a long lower
          shadow and a body near the high. The inverted hammer
          records an attempted advance that was not fully
          sustained, creating a long upper shadow.
        </Paragraph>

        <Paragraph>
          Both may appear after a decline and warn of a
          potential bullish reversal. Their different shapes
          describe different price behavior during the period.
          See our complete{" "}
          <InternalLink href={LINKS.hammer}>
            hammer candlestick pattern guide
          </InternalLink>{" "}
          for further examples.
        </Paragraph>

        <SubHeading>
          Inverted Hammer vs. Shooting Star
        </SubHeading>

        <Paragraph>
          These two patterns are particularly easy to confuse
          because their shapes may be virtually identical.
          Their preceding trends determine their classification.
        </Paragraph>

        <Paragraph>
          The inverted hammer follows a decline and warns of
          a potential bullish reversal. The shooting star
          follows an advance and warns of a potential bearish
          reversal.
        </Paragraph>

        <SubHeading>
          Inverted Hammer vs. Gravestone Doji
        </SubHeading>

        <Paragraph>
          A gravestone doji has nearly identical opening and
          closing prices near the lower end of the candle.
          An inverted hammer generally has a small but visible
          real body.
        </Paragraph>

        <Paragraph>
          Learn more about formations with nearly identical
          opening and closing prices in our guide to{" "}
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
        title="Risk Management When Evaluating the Inverted Hammer"
      >
        <Paragraph>
          Candlestick recognition is only one element of a
          trading framework. Potential loss, position size,
          execution conditions and the relationship between
          planned risk and reward remain separate considerations.
        </Paragraph>

        <Panel
          title="Risk Considerations for Inverted Hammer Patterns"
          icon={<ShieldCheck size={21} />}
        >
          <InfoCards
            items={[
              {
                title: "Pattern Invalidation",
                description:
                  "Define the price behavior that would undermine the bullish interpretation.",
                icon: <AlertTriangle size={18} />,
              },
              {
                title: "Position Sizing",
                description:
                  "Evaluate the potential monetary exposure associated with a hypothetical position.",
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
                  "Account for normal price fluctuations and the possibility of unusually wide ranges.",
                icon: <Activity size={18} />,
              },
              {
                title: "Execution Costs",
                description:
                  "Consider spreads, commissions, financing and possible slippage.",
                icon: <BarChart3 size={18} />,
              },
              {
                title: "Economic Events",
                description:
                  "Recognize that new information can change the prevailing market direction.",
                icon: <Globe2 size={18} />,
              },
            ]}
          />
        </Panel>

        <Paragraph>
          Stop-loss orders do not always execute at the requested
          price. Gaps and rapid market movements can produce
          differences between planned and realized losses,
          depending on order type and trading conditions.
        </Paragraph>

        <Paragraph>
          See our guides on{" "}
          <InternalLink href={LINKS.risk}>
            forex risk and money management
          </InternalLink>,{" "}
          <InternalLink href={LINKS.slippage}>
            forex slippage
          </InternalLink>{" "}
          and{" "}
          <InternalLink href={LINKS.spread}>
            fixed vs. variable spreads
          </InternalLink>{" "}
          for further information.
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
        title="Common Mistakes When Trading Inverted Hammer Patterns"
      >
        <Panel
          title="Inverted Hammer Mistakes and Their Implications"
          icon={<AlertTriangle size={21} />}
        >
          <DataTable
            headers={["Common Mistake", "Why It Matters"]}
            minWidth={455}
            rows={[
              [
                "Ignoring the preceding trend",
                "A shooting star may be incorrectly classified as an inverted hammer.",
              ],
              [
                "Relying on candle color",
                "Either red or green bodies can qualify.",
              ],
              [
                "Identifying the pattern before the close",
                "The final candle geometry may change before the period ends.",
              ],
              [
                "Treating the long wick as confirmation",
                "An attempted advance does not establish sustained buying pressure.",
              ],
              [
                "Ignoring nearby resistance",
                "A potential recovery may encounter another technical barrier.",
              ],
              [
                "Assuming confirmation guarantees success",
                "Apparently confirmed patterns can still fail.",
              ],
              [
                "Using an unverified success rate",
                "Performance depends on clearly defined market and strategy conditions.",
              ],
              [
                "Ignoring risk management",
                "No candlestick pattern eliminates the possibility of loss.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          A single candlestick also provides less information
          about broader market structure than multi-swing
          formations such as the{" "}
          <InternalLink href={LINKS.headShoulders}>
            head and shoulders pattern
          </InternalLink>.
          The value of each formation depends on what aspect
          of price behavior is being analyzed.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SUMMARY
      ===================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="Key Takeaways"
        title="Inverted Hammer Candlestick Pattern: Key Takeaways"
      >
        <Paragraph>
          The inverted hammer is a potential bullish reversal
          formation that appears after declining prices. It
          records an attempted advance through its long upper
          shadow, despite the market closing near the lower
          part of the candle's range.
        </Paragraph>

        <div className="my-5 grid gap-2.5 sm:grid-cols-2">
          {[
            "The classical inverted hammer follows a recognizable price decline.",
            "Its upper shadow is typically at least twice the length of its body.",
            "Both green and red inverted hammer candlesticks can occur.",
            "The same candle shape after an advance may be a shooting star.",
            "Subsequent price action helps evaluate bullish confirmation.",
            "There is no universal success rate or guaranteed reversal outcome.",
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
          Rather than treating the inverted hammer as a
          standalone signal, it is more informative to examine
          how the candle relates to the preceding trend,
          support levels, changes in momentum and subsequent
          price development.
        </Paragraph>

        <Panel
          title="Continue Learning Candlestick Analysis"
          icon={<Layers3 size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Hammer Candlestick Pattern", LINKS.hammer],
              ["Hanging Man Candlestick Pattern", LINKS.hangingMan],
              ["Doji Candlestick Pattern", LINKS.doji],
              ["What Is Technical Analysis?", LINKS.technical],
              ["Divergence in Trading", LINKS.divergence],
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
        title="Inverted Hammer Candlestick Pattern FAQ"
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
          purposes only. All illustrated candlestick charts, price
          levels and trading scenarios are hypothetical and do not
          constitute investment advice or recommendations to buy or
          sell financial instruments. Forex, CFDs and other leveraged
          instruments involve significant risk and may result in the
          loss of part or all of the capital invested. In certain
          circumstances, losses may exceed the initial deposit,
          depending on applicable account protections and the legal
          entity providing the service.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}