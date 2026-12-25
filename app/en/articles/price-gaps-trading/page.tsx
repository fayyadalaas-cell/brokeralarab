import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowDownRight,
  Activity,
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  Calculator,
  ShieldCheck,
  Clock3,
  CalendarDays,
  Scale,
  Layers3,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Star,
  Globe2,
  Newspaper,
  Building2,
  Coins,
  Zap,
  BarChart3,
  Gauge,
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

const SLUG = "price-gaps-trading";
const CATEGORY = "Trading Education";
const CATEGORY_HREF = "/en/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title:
    "Price Gaps in Trading: Types, Causes and How They Work",

  seoTitle:
    "Price Gaps in Trading: Types and Causes",

  shortTitle:
    "Price Gaps in Trading",

  description:
    "Learn how price gaps form in forex, stocks, gold and indices, their main types, gap fills, and their impact on trade execution and stop-loss orders.",

  subcategory: CATEGORY,

  articleType:
    "Technical Analysis Guide",

  author:
    "Broker Alarab Editorial Team",

  published:
    "2026-12-25",

  modified:
    "2026-12-25",

  heroAlt:
    "Price gaps in trading illustrated on a financial candlestick chart showing upward and downward market gaps",

  heroCaption:
    "Price gaps occur when market prices move between levels without intermediate trades or quotations being recorded within the intervening price range.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading:
    "/en/learn-trading",

  atr:
    "/en/articles/atr-indicator",

  macd:
    "/en/articles/macd-indicator",

  fibonacci:
    "/en/articles/fibonacci-trading-levels",

  slippage:
    "/en/articles/forex-slippage",

  spread:
    "/en/articles/fixed-vs-variable-spread",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  londonSession:
    "/en/articles/london-forex-session",

  holidayHours:
    "/en/articles/gold-forex-holiday-trading-hours-2026",

  goldSpread:
    "/en/articles/gold-spread-trading-costs",

  pipCalculator:
    "/en/tools/pip-calculator",

  profitCalculator:
    "/en/tools/profit-calculator",

  riskCalculator:
    "/en/tools/risk-calculator",

  lotCalculator:
    "/en/tools/lot-size-calculator",

  calendar:
    "/en/tools/economic-calendar",

  technicalAnalysis:
    "/en/technical-analysis",

  compareAccounts:
    "/en/compare-accounts",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "TradingView – Gaps",

    url:
      "https://www.tradingview.com/support/solutions/43000675999/",
  },
  {
    title:
      "Investor.gov – Types of Orders",

    url:
      "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders",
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
    "Price Gaps",
    "Trading Gaps",
    "Forex Gaps",
    "Technical Analysis",
    "Trading Education",
    "Gap Trading",
    "Gap Fill",
    "Breakaway Gap",
    "Runaway Gap",
    "Exhaustion Gap",
    "Trade Execution",
    "Risk Management",
  ],

  keywords: [
    "price gaps in trading",
    "what is a price gap",
    "types of price gaps",
    "forex gaps",
    "gap trading",
    "gap up and gap down",
    "weekend forex gap",
    "market opening gaps",
    "common gap",
    "breakaway gap",
    "runaway gap",
    "continuation gap",
    "exhaustion gap",
    "full gap vs partial gap",
    "gap fill trading",
    "do all price gaps get filled",
    "gold trading gaps",
    "stock market gaps",
    "price gaps and stop loss",
    "price gap vs fair value gap",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Price Gaps",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Trade Execution",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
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
    id: "what-are-price-gaps",
    label: "What Are Price Gaps?",
  },
  {
    id: "price-gap-causes",
    label: "What Causes Price Gaps?",
  },
  {
    id: "gap-up-gap-down",
    label: "Gap Up vs. Gap Down",
  },
  {
    id: "types-of-price-gaps",
    label: "Four Types of Price Gaps",
  },
  {
    id: "full-partial-gaps",
    label: "Full Gaps vs. Partial Gaps",
  },
  {
    id: "gaps-across-markets",
    label: "Gaps in Forex, Stocks, Gold and Indices",
  },
  {
    id: "weekend-opening-gaps",
    label: "Market Opening and Weekend Gaps",
  },
  {
    id: "gap-fill",
    label: "Do All Price Gaps Get Filled?",
  },
  {
    id: "brokers-gap-execution",
    label: "Brokers and Order Execution",
  },
  {
    id: "gaps-stop-loss-orders",
    label: "How Gaps Affect Trading Orders",
  },
  {
    id: "gap-calculation",
    label: "How to Calculate Gap Size",
  },
  {
    id: "gap-analysis",
    label: "Gap Analysis and Trading Risks",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question:
      "What is a price gap in forex trading?",

    answer:
      "A forex price gap occurs when a currency pair moves between price levels without intermediate quotations being recorded within the intervening range on the relevant price feed. Gaps commonly appear when the market reopens after a weekend, but they may also occur during rapid intraday price movements.",
  },
  {
    question:
      "Why do price gaps occur when markets open?",

    answer:
      "Economic conditions, news events and market expectations can change while trading is closed. When the market reopens, available prices may differ significantly from the previous session's closing price.",
  },
  {
    question:
      "Do all price gaps eventually get filled?",

    answer:
      "No. Some gaps fill during the same trading session, while others remain open for months or years. Some may never be filled. There is no universal market rule requiring prices to return to every gap.",
  },
  {
    question:
      "How long does it take for a price gap to fill?",

    answer:
      "There is no fixed timeframe. A gap may fill within minutes, days or considerably longer, depending on market conditions, the asset, the underlying reason for the gap and subsequent price movements.",
  },
  {
    question:
      "Can price gaps occur in gold trading?",

    answer:
      "Yes. Gold can experience price gaps following weekend closures, daily trading breaks and major economic or geopolitical developments. Gap behavior can vary between spot gold, futures and gold CFDs.",
  },
  {
    question:
      "Can a price gap move beyond a stop-loss order?",

    answer:
      "Yes. If prices move beyond a standard stop-loss level without an executable price at the specified level, the order may be executed at a different and less favorable price, depending on the applicable execution arrangements.",
  },
  {
    question:
      "Why do forex gaps differ between brokers?",

    answer:
      "Differences in liquidity providers, price feeds, trading hours, contract specifications, server time and bid-ask quotations can affect how gaps appear on different trading platforms.",
  },
  {
    question:
      "What is the difference between a price gap and a fair value gap?",

    answer:
      "A traditional price gap refers to a discontinuity between consecutive price levels or candle ranges. A Fair Value Gap, or FVG, in Smart Money Concepts generally describes a non-overlapping area between the first and third candles of a three-candle formation. Prices may have traded through that area during the middle candle.",
  },
  {
    question:
      "Can price gaps occur during normal trading hours?",

    answer:
      "Yes. Price gaps may occur during market hours when available quotations change rapidly, liquidity becomes limited or trading is temporarily suspended.",
  },
  {
    question:
      "How do you calculate the size of a price gap?",

    answer:
      "An opening gap is calculated by subtracting the previous closing price from the new opening price. Its absolute size can also be expressed in pips, price units, index points or percentage terms, depending on the financial instrument.",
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
   BROKER DATABASE
========================================================= */

const BROKER_SLUGS = [
  "icmarkets",
  "pepperstone",
  "fxpro",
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
        "[Price Gaps EN]",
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
      "[Price Gaps EN]",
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

  if (normalized === "icmarkets") {
    return "scale-110";
  }

  if (normalized === "fxpro") {
    return "scale-105";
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
  color = "navy",
}: {
  children: ReactNode;

  color?:
    | "navy"
    | "blue"
    | "green"
    | "gold"
    | "red";
}) {
  const colors = {
    navy: "text-[#102747]",
    blue: "text-[#176ac8]",
    green: "text-emerald-700",
    gold: "text-[#98731c]",
    red: "text-red-600",
  };

  return (
    <bdi
      className={`font-black tabular-nums ${colors[color]}`}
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
        className="mt-3 break-words text-[12px] font-black leading-7 text-[#102747] sm:text-lg"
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

function StatCard({
  label,
  value,
  description,
  color = "navy",
}: {
  label: string;
  value: string;
  description: string;
  color?: "navy" | "blue" | "green" | "gold" | "red";
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5">
      <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-xs">
        {label}
      </div>

      <div className="mt-2 text-lg font-black sm:text-2xl">
        <NumberValue color={color}>
          {value}
        </NumberValue>
      </div>

      <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
        {description}
      </div>
    </div>
  );
}

/* =========================================================
   ILLUSTRATIVE MARKET DATA

   All chart data is synthetic and educational.
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type CandleTuple = [
  number,
  number,
  number,
  number
];

type GapZone = {
  lower: number;
  upper: number;
  startIndex: number;
  endIndex?: number;
  color?: string;
};

type ChartLevel = {
  value: number;
  color: string;
  dashed?: boolean;
};

function makeCandles(
  data: CandleTuple[]
): Candle[] {
  return data.map(
    ([open, high, low, close]) => ({
      open,
      high,
      low,
      close,
    })
  );
}

function mirrorCandles(
  candles: Candle[],
  center: number
): Candle[] {
  return candles.map((candle) => ({
    open: center * 2 - candle.open,
    high: center * 2 - candle.low,
    low: center * 2 - candle.high,
    close: center * 2 - candle.close,
  }));
}

const GAP_UP_CANDLES = makeCandles([
  [98, 99.8, 97.2, 99],
  [99, 100.2, 98.4, 99.8],
  [99.8, 100.6, 98.8, 99.2],
  [99.2, 101, 98.9, 100.5],
  [105, 107, 104.5, 106.5],
  [106.5, 108.5, 105.8, 108],
  [108, 109, 106.4, 107],
  [107, 110, 106.8, 109.4],
  [109.4, 111.2, 108.8, 110.6],
]);

const GAP_DOWN_CANDLES = mirrorCandles(
  GAP_UP_CANDLES,
  105
);

const COMMON_GAP_CANDLES = makeCandles([
  [101, 103, 100, 102],
  [102, 103.4, 100.8, 101],
  [101, 102.3, 99.5, 100.2],
  [100.2, 102, 99.8, 101.6],
  [104.4, 105.2, 103.1, 104],
  [104, 104.6, 101.3, 102],
  [102, 103, 100.5, 101.2],
  [101.2, 103, 100.8, 102.5],
  [102.5, 103.4, 100.9, 101.8],
]);

const BREAKAWAY_GAP_CANDLES = makeCandles([
  [98, 101, 97, 100],
  [100, 101, 98.5, 99],
  [99, 101.2, 98.2, 100.7],
  [100.7, 101.5, 99.4, 100.1],
  [105, 108, 104.5, 107],
  [107, 109, 106, 108.4],
  [108.4, 110.5, 107.8, 109.5],
  [109.5, 112, 109, 111.2],
  [111.2, 113, 110.4, 112.5],
]);

const RUNAWAY_GAP_CANDLES = makeCandles([
  [94, 96.6, 93.2, 96],
  [96, 99, 95.6, 98],
  [98, 101, 97.3, 100],
  [100, 103, 99.5, 102.2],
  [106.5, 109, 106, 108.4],
  [108.4, 110.6, 107.8, 110],
  [110, 112.2, 109.5, 111.4],
  [111.4, 114, 111, 113.5],
  [113.5, 116, 113, 115.4],
]);

const EXHAUSTION_GAP_CANDLES = makeCandles([
  [94, 97, 93, 96],
  [96, 99, 95, 98.4],
  [98.4, 102, 98, 101],
  [101, 104.5, 100.4, 104],
  [109, 112.5, 108, 111],
  [111, 112, 108.2, 109.2],
  [109.2, 110, 105, 106],
  [106, 107, 102.6, 103.1],
  [103.1, 104.5, 99.5, 100.4],
]);

/* =========================================================
   REUSABLE CANDLESTICK CHART
========================================================= */

function CandleChart({
  candles,
  gap,
  levels = [],
  decimals = 0,
  height = 240,
  ariaLabel,
}: {
  candles: Candle[];
  gap?: GapZone;
  levels?: ChartLevel[];
  decimals?: number;
  height?: number;
  ariaLabel: string;
}) {
  const width = 460;

  const padding = {
    top: 18,
    right: 57,
    bottom: 27,
    left: 15,
  };

  const plotWidth =
    width - padding.left - padding.right;

  const plotHeight =
    height - padding.top - padding.bottom;

  const values = [
    ...candles.flatMap((candle) => [
      candle.high,
      candle.low,
    ]),

    ...levels.map((level) => level.value),

    ...(gap
      ? [gap.lower, gap.upper]
      : []),
  ];

  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);

  const range =
    rawMax - rawMin || 1;

  const min =
    rawMin - range * 0.08;

  const max =
    rawMax + range * 0.08;

  const step =
    plotWidth / Math.max(candles.length, 1);

  const candleWidth =
    Math.min(20, step * 0.56);

  function x(index: number): number {
    return (
      padding.left +
      step * index +
      step / 2
    );
  }

  function y(value: number): number {
    return (
      padding.top +
      ((max - value) / (max - min)) *
        plotHeight
    );
  }

  const gridLevels = Array.from(
    { length: 5 },
    (_, index) =>
      min + ((max - min) * index) / 4
  );

  const gapStart = gap
    ? padding.left +
      step * gap.startIndex
    : 0;

  const gapEnd = gap
    ? Math.min(
        width - padding.right,
        gap.endIndex !== undefined
          ? padding.left +
              step * (gap.endIndex + 1)
          : width - padding.right
      )
    : 0;

  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-lg border border-slate-200 bg-white"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={ariaLabel}
        className="block h-auto w-full"
      >
        <rect
          x={padding.left}
          y={padding.top}
          width={plotWidth}
          height={plotHeight}
          fill="#ffffff"
        />

        {gridLevels.map((value, index) => (
          <g key={`grid-${index}`}>
            <line
              x1={padding.left}
              x2={width - padding.right}
              y1={y(value)}
              y2={y(value)}
              stroke="#e7edf3"
              strokeWidth={1}
            />

            <text
              x={width - padding.right + 7}
              y={y(value) + 4}
              fill="#64748b"
              fontSize={10}
            >
              {value.toFixed(decimals)}
            </text>
          </g>
        ))}

        {candles.map((_, index) => (
          <line
            key={`vertical-${index}`}
            x1={x(index)}
            x2={x(index)}
            y1={padding.top}
            y2={height - padding.bottom}
            stroke="#f1f5f9"
            strokeWidth={1}
          />
        ))}

        {gap && (
          <g>
            <rect
              x={gapStart}
              y={y(gap.upper)}
              width={Math.max(
                0,
                gapEnd - gapStart
              )}
              height={Math.max(
                1,
                y(gap.lower) -
                  y(gap.upper)
              )}
              fill={gap.color || "#e1b95c"}
              fillOpacity={0.2}
            />

            {[gap.lower, gap.upper].map(
              (value, index) => (
                <line
                  key={`gap-line-${index}`}
                  x1={gapStart}
                  x2={gapEnd}
                  y1={y(value)}
                  y2={y(value)}
                  stroke={
                    gap.color || "#bd9135"
                  }
                  strokeWidth={1}
                  strokeDasharray="5 4"
                />
              )
            )}
          </g>
        )}

        {levels.map((level, index) => (
          <line
            key={`level-${index}`}
            x1={padding.left}
            x2={width - padding.right}
            y1={y(level.value)}
            y2={y(level.value)}
            stroke={level.color}
            strokeWidth={1.5}
            strokeDasharray={
              level.dashed ? "5 4" : undefined
            }
          />
        ))}

        {candles.map((candle, index) => {
          const bullish =
            candle.close >= candle.open;

          const color = bullish
            ? "#16a34a"
            : "#dc2626";

          const bodyTop = Math.min(
            y(candle.open),
            y(candle.close)
          );

          const bodyHeight = Math.max(
            2,
            Math.abs(
              y(candle.open) -
                y(candle.close)
            )
          );

          return (
            <g key={`candle-${index}`}>
              <line
                x1={x(index)}
                x2={x(index)}
                y1={y(candle.high)}
                y2={y(candle.low)}
                stroke={color}
                strokeWidth={1.6}
              />

              <rect
                x={x(index) - candleWidth / 2}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                rx={1}
                fill={color}
              />
            </g>
          );
        })}

        {gap && (
          <g>
            <line
              x1={gapStart}
              x2={gapStart}
              y1={padding.top}
              y2={height - padding.bottom}
              stroke="#94a3b8"
              strokeDasharray="3 5"
            />

            <text
              x={gapStart + 6}
              y={height - 9}
              fontSize={10}
              fontWeight={700}
              fill="#98731c"
            >
              GAP
            </text>
          </g>
        )}

        <line
          x1={padding.left}
          x2={width - padding.right}
          y1={height - padding.bottom}
          y2={height - padding.bottom}
          stroke="#cbd5e1"
        />
      </svg>
    </div>
  );
}

/* =========================================================
   CHART LEGEND
========================================================= */

function ChartLegend() {
  const items = [
    {
      color: "#16a34a",
      label: "Bullish Candle",
    },
    {
      color: "#dc2626",
      label: "Bearish Candle",
    },
    {
      color: "#e1b95c",
      label: "Gap Zone",
    },
  ];

  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] text-slate-500 sm:text-xs">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-1.5"
        >
          <span
            className="h-2.5 w-2.5 rounded-sm"
            style={{
              backgroundColor: item.color,
            }}
          />

          {item.label}
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   GAP OVERVIEW
========================================================= */

function GapOverview() {
  const candles = makeCandles([
    [1.077, 1.0785, 1.0764, 1.078],
    [1.078, 1.079, 1.0773, 1.0786],
    [1.0786, 1.08, 1.0782, 1.08],
    [1.085, 1.087, 1.085, 1.0865],
    [1.0865, 1.0878, 1.0858, 1.0872],
    [1.0872, 1.089, 1.0868, 1.0884],
    [1.0884, 1.09, 1.0872, 1.089],
  ]);

  return (
    <Panel
      title="Understanding a Price Gap"
      icon={<ChartCandlestick size={22} />}
      footnote="Hypothetical EUR/USD example assuming no intermediate quotations are recorded between the closing and opening prices."
    >
      <div className="mb-3 grid grid-cols-3 gap-2 sm:gap-3">
        <StatCard
          label="Previous Close"
          value="1.0800"
          description="Session close"
        />

        <StatCard
          label="New Open"
          value="1.0850"
          description="Session open"
          color="blue"
        />

        <StatCard
          label="Gap Size"
          value="50 Pips"
          description="Gap up"
          color="green"
        />
      </div>

      <CandleChart
        candles={candles}
        gap={{
          lower: 1.08,
          upper: 1.085,
          startIndex: 3,
        }}
        decimals={4}
        height={230}
        ariaLabel="EUR/USD candlestick chart illustrating an upward price gap from 1.0800 to 1.0850"
      />

      <ChartLegend />
    </Panel>
  );
}

/* =========================================================
   GAP CAUSES
========================================================= */

function GapCauses() {
  const causes = [
    {
      icon: CalendarDays,
      title: "Weekend Closures",
      description:
        "Market expectations change while trading is closed.",
    },
    {
      icon: Newspaper,
      title: "Economic News",
      description:
        "Unexpected economic data or policy decisions.",
    },
    {
      icon: Building2,
      title: "Corporate Earnings",
      description:
        "Company results and changes in financial outlook.",
    },
    {
      icon: Globe2,
      title: "Global Events",
      description:
        "Political and geopolitical developments.",
    },
    {
      icon: Activity,
      title: "Limited Liquidity",
      description:
        "Insufficient executable prices at consecutive levels.",
    },
    {
      icon: Clock3,
      title: "Trading Breaks",
      description:
        "Daily closures, holidays and trading suspensions.",
    },
  ];

  return (
    <Panel
      title="Common Causes of Price Gaps"
      icon={<Zap size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3">
        {causes.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={17} />
                </span>

                <h4 className="!m-0 text-[11px] font-black leading-5 text-[#102747] sm:text-sm">
                  {item.title}
                </h4>
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-xs">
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
   GAP UP AND GAP DOWN
========================================================= */

function GapDirectionComparison() {
  return (
    <Panel
      title="Gap Up vs. Gap Down"
      icon={<Scale size={21} />}
      footnote="The direction of a gap does not guarantee the direction of subsequent price movements."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <TrendingUp size={21} />
            </span>

            <div>
              <h4 className="!m-0 text-sm font-black text-emerald-700">
                Gap Up
              </h4>

              <div className="text-[11px] text-slate-500">
                Upward Price Gap
              </div>
            </div>
          </div>

          <CandleChart
            candles={GAP_UP_CANDLES}
            gap={{
              lower: 101,
              upper: 104.5,
              startIndex: 4,
              color: "#16a34a",
            }}
            height={220}
            ariaLabel="Candlestick chart showing a full upward price gap"
          />

          <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-[11px] leading-6 text-emerald-800 sm:text-xs">
            In a full upward gap, the current candle's low remains above the previous candle's high.
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <TrendingDown size={21} />
            </span>

            <div>
              <h4 className="!m-0 text-sm font-black text-red-700">
                Gap Down
              </h4>

              <div className="text-[11px] text-slate-500">
                Downward Price Gap
              </div>
            </div>
          </div>

          <CandleChart
            candles={GAP_DOWN_CANDLES}
            gap={{
              lower: 105.5,
              upper: 109,
              startIndex: 4,
              color: "#dc2626",
            }}
            height={220}
            ariaLabel="Candlestick chart showing a full downward price gap"
          />

          <div className="mt-3 rounded-lg bg-red-50 p-3 text-[11px] leading-6 text-red-800 sm:text-xs">
            In a full downward gap, the current candle's high remains below the previous candle's low.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FOUR TYPES OF PRICE GAPS
========================================================= */

function GapTypesChart() {
  const types = [
    {
      title: "Common Gap",
      context: "Trading Range",
      candles: COMMON_GAP_CANDLES,
      gap: {
        lower: 102,
        upper: 103.1,
        startIndex: 4,
        endIndex: 5,
      },
      description:
        "Typically appears within a trading range and may be filled relatively quickly.",
    },
    {
      title: "Breakaway Gap",
      context: "Trend Breakout",
      candles: BREAKAWAY_GAP_CANDLES,
      gap: {
        lower: 101.5,
        upper: 104.5,
        startIndex: 4,
      },
      description:
        "Occurs around a breakout from a trading range or important technical level.",
    },
    {
      title: "Runaway Gap",
      context: "Trend Continuation",
      candles: RUNAWAY_GAP_CANDLES,
      gap: {
        lower: 103,
        upper: 106,
        startIndex: 4,
      },
      description:
        "Develops during an established trend and may reflect continued momentum.",
    },
    {
      title: "Exhaustion Gap",
      context: "Potential Trend End",
      candles: EXHAUSTION_GAP_CANDLES,
      gap: {
        lower: 104.5,
        upper: 108,
        startIndex: 4,
        endIndex: 7,
      },
      description:
        "Appears after an extended move and may precede weakening momentum or a reversal.",
    },
  ];

  return (
    <Panel
      title="The Four Main Types of Price Gaps"
      icon={<Layers3 size={22} />}
      footnote="These are hypothetical chart patterns. Identifying a gap type may require observing subsequent price action."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {types.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="!m-0 text-sm font-black text-[#102747]">
                {item.title}
              </h4>

              <span className="rounded-md bg-[#edf4fc] px-2 py-1 text-[10px] font-bold text-[#176ac8]">
                {item.context}
              </span>
            </div>

            <CandleChart
              candles={item.candles}
              gap={item.gap}
              height={210}
              ariaLabel={`Candlestick example of a ${item.title}`}
            />

            <p className="!mb-0 mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <ChartLegend />
    </Panel>
  );
}

/* =========================================================
   FULL AND PARTIAL GAPS
========================================================= */

function FullPartialGapComparison() {
  const full = makeCandles([
    [99, 101, 98, 100],
    [100, 102, 99, 101],
    [101, 102.5, 99.5, 100],
    [105, 108, 104.5, 107],
    [107, 109, 106, 108],
  ]);

  const partial = makeCandles([
    [99, 101, 98, 100],
    [100, 102, 99, 101],
    [101, 103, 99.5, 100],
    [102, 105, 100.4, 104],
    [104, 106, 103, 105.5],
  ]);

  return (
    <Panel
      title="Full Gaps vs. Partial Opening Gaps"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-sm font-black text-[#102747]">
            Full Price Gap
          </div>

          <CandleChart
            candles={full}
            gap={{
              lower: 102.5,
              upper: 104.5,
              startIndex: 3,
            }}
            height={215}
            ariaLabel="Full gap showing two non-overlapping candle ranges"
          />

          <DataTable
            headers={[
              "Previous High",
              "Current Low",
            ]}
            rows={[
              [
                <NumberValue key="high">
                  102.50
                </NumberValue>,

                <NumberValue
                  key="low"
                  color="green"
                >
                  104.50
                </NumberValue>,
              ],
            ]}
          />

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            The candle ranges do not overlap, leaving a distinct price gap between them.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-sm font-black text-[#102747]">
            Partial Opening Gap
          </div>

          <CandleChart
            candles={partial}
            levels={[
              {
                value: 100,
                color: "#176ac8",
                dashed: true,
              },
              {
                value: 102,
                color: "#bd9135",
                dashed: true,
              },
            ]}
            height={215}
            ariaLabel="Partial opening gap inside the previous candle's trading range"
          />

          <DataTable
            headers={[
              "Previous Close",
              "New Open",
            ]}
            rows={[
              [
                <NumberValue key="close">
                  100.00
                </NumberValue>,

                <NumberValue
                  key="open"
                  color="blue"
                >
                  102.00
                </NumberValue>,
              ],
            ]}
          />

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            The new open differs from the previous close but remains within the earlier trading range.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKETS COMPARISON
========================================================= */

function MarketGapComparison() {
  const markets = [
    {
      icon: Globe2,
      title: "Forex",
      symbol: "FX",
      timing: "Weekly Open and News",
      description:
        "Gaps may appear after weekly closures or during rapid changes in prices and liquidity.",
    },
    {
      icon: Building2,
      title: "Stocks",
      symbol: "Equities",
      timing: "Session Open",
      description:
        "Earnings releases, company announcements and overnight changes in expectations.",
    },
    {
      icon: Coins,
      title: "Gold",
      symbol: "XAU/USD",
      timing: "Reopening and Trading Breaks",
      description:
        "Changes in interest rate expectations, currency prices and global developments.",
    },
    {
      icon: BarChart3,
      title: "Indices",
      symbol: "Stock Indices",
      timing: "Session Open",
      description:
        "Repricing of component stocks and developments in related futures markets.",
    },
  ];

  return (
    <Panel
      title="How Price Gaps Differ Across Markets"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2 sm:space-y-3">
        {markets.map((market) => {
          const Icon = market.icon;

          return (
            <div
              key={market.title}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:grid sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.8fr)] sm:items-center sm:gap-4 sm:p-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={21} />
                </span>

                <div>
                  <h4 className="!m-0 text-sm font-black text-[#102747]">
                    {market.title}
                  </h4>

                  <span className="text-[11px] text-slate-500">
                    {market.symbol}
                  </span>
                </div>
              </div>

              <div className="mt-2 text-[11px] font-bold leading-6 text-[#176ac8] sm:mt-0 sm:text-xs">
                {market.timing}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:mt-0 sm:text-xs">
                {market.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   WEEKEND GAP
========================================================= */

function WeekendGapTimeline() {
  const stages = [
    {
      title: "Friday Close",
      value: "1.0850",
      description:
        "Hypothetical closing quote before the weekend.",
      icon: Clock3,
      color: "text-[#102747]",
    },
    {
      title: "Weekend",
      value: "Closed",
      description:
        "New information changes market expectations.",
      icon: Newspaper,
      color: "text-[#98731c]",
    },
    {
      title: "Weekly Open",
      value: "1.0790",
      description:
        "The market reopens at a lower price.",
      icon: ChartCandlestick,
      color: "text-red-600",
    },
  ];

  const candles = makeCandles([
    [1.087, 1.088, 1.0862, 1.0875],
    [1.0875, 1.0884, 1.0858, 1.0866],
    [1.0866, 1.087, 1.0852, 1.0858],
    [1.0858, 1.086, 1.085, 1.085],
    [1.079, 1.0794, 1.0775, 1.0782],
    [1.0782, 1.0798, 1.0777, 1.0795],
    [1.0795, 1.0805, 1.0788, 1.08],
    [1.08, 1.0811, 1.0794, 1.0807],
  ]);

  return (
    <Panel
      title="How a Weekend Forex Gap Forms"
      icon={<CalendarDays size={21} />}
      footnote="Hypothetical prices. Market reopening times vary by instrument, broker and time zone."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        {stages.map((stage) => {
          const Icon = stage.icon;

          return (
            <div
              key={stage.title}
              className="rounded-xl border border-slate-200 bg-white p-2 text-center sm:p-4"
            >
              <Icon
                size={21}
                className="mx-auto mb-2 text-[#176ac8]"
              />

              <div className="text-[10px] font-bold leading-5 text-slate-600 sm:text-xs">
                {stage.title}
              </div>

              <div
                className={`mt-2 break-words text-xs font-black sm:text-lg ${stage.color}`}
              >
                {stage.value}
              </div>

              <div className="mt-2 hidden text-[11px] leading-6 text-slate-500 sm:block">
                {stage.description}
              </div>
            </div>
          );
        })}
      </div>

      <CandleChart
        candles={candles}
        gap={{
          lower: 1.0794,
          upper: 1.085,
          startIndex: 4,
          color: "#dc2626",
        }}
        decimals={4}
        height={240}
        ariaLabel="Downward forex gap following the weekend market closure"
      />

      <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-4 text-center">
        <div className="text-xs font-bold text-red-700">
          Close-to-Open Price Difference
        </div>

        <div className="mt-1 text-xl font-black text-red-700">
          60 Pips
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GAP FILL SCENARIOS
========================================================= */

function GapFillScenarios() {
  const base: CandleTuple[] = [
    [98, 99.5, 97.5, 99],
    [99, 100.5, 98.5, 100],
    [100, 100.5, 99.2, 100],
    [105, 108, 105, 107],
  ];

  const scenarios = [
    {
      title: "Full Gap Fill",

      description:
        "Price returns through the entire gap zone.",

      candles: makeCandles([
        ...base,
        [107, 107.5, 104, 105],
        [105, 105.5, 101.7, 102.4],
        [102.4, 103, 100, 100.8],
      ]),

      endIndex: 6,
    },
    {
      title: "Partial Gap Fill",

      description:
        "Price enters part of the gap before moving away.",

      candles: makeCandles([
        ...base,
        [107, 107.5, 103, 104],
        [104, 106, 103.5, 105.5],
        [105.5, 108, 105, 107.2],
      ]),

      endIndex: undefined,
    },
    {
      title: "Unfilled Gap",

      description:
        "Price continues moving away from the gap zone.",

      candles: makeCandles([
        ...base,
        [107, 109, 106.4, 108.3],
        [108.3, 111, 107.8, 110],
        [110, 112, 109.4, 111.4],
      ]),

      endIndex: undefined,
    },
    {
      title: "Delayed Gap Fill",

      description:
        "Price returns to the gap after an extended move.",

      candles: makeCandles([
        ...base,
        [107, 110, 106, 109],
        [109, 112, 108.5, 111],
        [111, 111.4, 106, 107],
        [107, 108, 100, 102],
      ]),

      endIndex: 7,
    },
  ];

  return (
    <Panel
      title="Possible Outcomes After a Price Gap"
      icon={<Activity size={22} />}
      footnote="Illustrative scenarios only. These charts are not historical backtests or estimates of gap-fill probabilities."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {scenarios.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <h4 className="!mb-3 !mt-0 text-sm font-black text-[#102747]">
              {item.title}
            </h4>

            <CandleChart
              candles={item.candles}
              gap={{
                lower: 100.5,
                upper: 105,
                startIndex: 3,
                endIndex: item.endIndex,
              }}
              height={205}
              ariaLabel={`Candlestick illustration of a ${item.title}`}
            />

            <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-xs">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER CARDS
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
    <div
      dir="ltr"
      className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-8 sm:rounded-2xl"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3 sm:px-6 sm:py-4">
        <ShieldCheck
          size={22}
          className="shrink-0 text-[#e1b95c]"
        />

        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-base lg:text-[17px]">
          Brokers for Comparing Trading Accounts and Execution Conditions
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

                  Trading Accounts and Platforms
                </div>

                <div className="mt-1 hidden text-[11px] leading-5 text-slate-500 xl:block">
                  Trading costs and execution conditions
                </div>
              </div>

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
                  Read Review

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
        Broker logos, ratings and account links
        are retrieved dynamically from the
        Broker Alarab database. This selection
        is not a ranking of execution quality
        during price gaps. Account availability
        and trading conditions vary by legal
        entity and country of residence.
        Broker Alarab may receive compensation
        through referral links.
      </div>
    </div>
  );
}

/* =========================================================
   STOP-LOSS GAP EXAMPLE
========================================================= */

function StopLossGapExample() {
  const candles = makeCandles([
    [1.09, 1.0905, 1.0893, 1.0897],
    [1.0897, 1.0901, 1.0888, 1.089],
    [1.089, 1.0894, 1.088, 1.0882],
    [1.0882, 1.0885, 1.088, 1.088],
    [1.083, 1.084, 1.0823, 1.0836],
    [1.0836, 1.0847, 1.0832, 1.0843],
    [1.0843, 1.0849, 1.0833, 1.0838],
  ]);

  return (
    <Panel
      title="How a Price Gap Can Affect a Stop-Loss Order"
      icon={<AlertTriangle size={22} />}
      footnote="Hypothetical one-standard-lot EUR/USD long position in a USD account, assuming execution at 1.0830 and a pip value of $10. Commissions and other costs are excluded."
    >
      <div className="mb-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
        <StatCard
          label="Entry Price"
          value="1.0900"
          description="Buy position"
        />

        <StatCard
          label="Stop Loss"
          value="1.0870"
          description="Planned exit"
          color="red"
        />

        <StatCard
          label="Friday Close"
          value="1.0880"
          description="Market close"
        />

        <StatCard
          label="Execution Price"
          value="1.0830"
          description="Hypothetical exit"
          color="red"
        />
      </div>

      <CandleChart
        candles={candles}
        gap={{
          lower: 1.084,
          upper: 1.088,
          startIndex: 4,
          color: "#dc2626",
        }}
        levels={[
          {
            value: 1.09,
            color: "#176ac8",
            dashed: true,
          },
          {
            value: 1.087,
            color: "#dc2626",
            dashed: true,
          },
          {
            value: 1.083,
            color: "#991b1b",
            dashed: true,
          },
        ]}
        decimals={4}
        height={270}
        ariaLabel="A downward price gap moving beyond the specified stop-loss level"
      />

      <div className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-600 sm:text-sm">
              Planned Loss
            </span>

            <NumberValue>
              $300
            </NumberValue>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100 sm:h-4">
            <div
              className="h-full rounded-full bg-slate-400"
              style={{
                width: `${(300 / 700) * 100}%`,
              }}
            />
          </div>

          <div className="mt-1 text-right text-[10px] text-slate-500">
            30 Pips
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-600 sm:text-sm">
              Actual Loss in Example
            </span>

            <NumberValue color="red">
              $700
            </NumberValue>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100 sm:h-4">
            <div className="h-full w-full rounded-full bg-red-500" />
          </div>

          <div className="mt-1 text-right text-[10px] text-red-600">
            70 Pips
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-100 bg-red-50 p-3">
          <div className="text-xs font-black text-red-700 sm:text-sm">
            Additional Loss
          </div>

          <div className="text-xl">
            <NumberValue color="red">
              $400
            </NumberValue>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ORDER TYPES TABLE
========================================================= */

function OrderImpactTable() {
  return (
    <Panel
      title="How Gaps Affect Different Trading Orders"
      icon={<Scale size={21} />}
    >
      <DataTable
        headers={[
          "Order Type",
          "Potential Effect of a Gap",
        ]}
        rows={[
          [
            <Strong key="sl">
              Stop Loss
            </Strong>,

            "May be executed at a less favorable price than the specified stop level.",
          ],
          [
            <Strong key="tp">
              Take Profit
            </Strong>,

            "Execution at the specified price or better depends on order mechanics and broker terms.",
          ],
          [
            <Strong key="buy-stop">
              Buy Stop
            </Strong>,

            "May trigger when prices gap above the entry level and execute at a higher price.",
          ],
          [
            <Strong key="sell-stop">
              Sell Stop
            </Strong>,

            "May trigger when prices gap below the entry level and execute at a lower price.",
          ],
          [
            <Strong key="buy-limit">
              Buy Limit
            </Strong>,

            "A conventional buy limit sets a maximum purchase price but does not guarantee execution.",
          ],
          [
            <Strong key="sell-limit">
              Sell Limit
            </Strong>,

            "A conventional sell limit sets a minimum selling price but does not guarantee execution.",
          ],
        ]}
      />

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-100 bg-amber-50 p-3 text-[11px] leading-6 text-amber-800 sm:text-xs">
        <AlertTriangle
          size={17}
          className="mt-0.5 shrink-0"
        />

        Pending-order, stop-loss and take-profit
        execution arrangements vary by trading
        platform, broker, instrument and
        applicable order-execution policy.
      </div>
    </Panel>
  );
}

/* =========================================================
   GAP SIZE EXAMPLES
========================================================= */

function GapCalculationExamples() {
  const examples = [
    {
      title: "Forex",
      symbol: "EUR/USD",
      icon: Globe2,
      close: "1.0800",
      open: "1.0850",
      gap: "50 Pips",
      description:
        "A 50-pip move represents $500 for one standard lot in a USD account.",
    },
    {
      title: "Gold",
      symbol: "XAU/USD",
      icon: Coins,
      close: "$2,650",
      open: "$2,675",
      gap: "$25",
      description:
        "A $25 move represents $2,500 for a hypothetical 100-ounce contract.",
    },
    {
      title: "Stocks",
      symbol: "Equity",
      icon: Building2,
      close: "$150",
      open: "$162",
      gap: "8%",
      description:
        "The share price opens $12 above its previous closing price.",
    },
    {
      title: "Indices",
      symbol: "Index",
      icon: BarChart3,
      close: "5,800",
      open: "5,750",
      gap: "−50 pts",
      description:
        "A downward opening gap of 50 index points.",
    },
  ];

  return (
    <Panel
      title="Price Gap Calculation Examples Across Markets"
      icon={<Calculator size={22} />}
      footnote="All examples use hypothetical prices. Financial exposure depends on contract specifications, position size, execution price and account currency."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.symbol}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <div>
                  <h4 className="!m-0 text-sm font-black text-[#102747]">
                    {item.title}
                  </h4>

                  <span className="text-[11px] font-semibold text-slate-500">
                    {item.symbol}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 rounded-lg bg-[#f4f7fa] p-3">
                <div className="text-center">
                  <div className="text-[10px] text-slate-500">
                    Previous Close
                  </div>

                  <div className="mt-1 text-sm">
                    <NumberValue>
                      {item.close}
                    </NumberValue>
                  </div>
                </div>

                <div className="border-s border-slate-200 text-center">
                  <div className="text-[10px] text-slate-500">
                    New Open
                  </div>

                  <div className="mt-1 text-sm">
                    <NumberValue>
                      {item.open}
                    </NumberValue>
                  </div>
                </div>
              </div>

              <div className="mt-3 text-center text-xl">
                <NumberValue color="blue">
                  {item.gap}
                </NumberValue>
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-600">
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
   ATR AND PRICE GAPS
========================================================= */

function ATRGapComparison() {
  return (
    <Panel
      title="How Price Gaps Affect True Range"
      icon={<Gauge size={21} />}
      footnote="ATR averages true range over a selected number of periods. This example calculates the true range of a single candle, not the complete ATR indicator."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        <StatCard
          label="Previous Close"
          value="100"
          description="Previous candle"
        />

        <StatCard
          label="Current High"
          value="109"
          description="Session high"
        />

        <StatCard
          label="Current Low"
          value="105"
          description="Session low"
        />
      </div>

      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-600">
              Traditional Price Range
            </span>

            <NumberValue color="blue">
              4
            </NumberValue>
          </div>

          <div className="h-3 rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#176ac8]"
              style={{
                width: `${(4 / 9) * 100}%`,
              }}
            />
          </div>

          <div className="mt-2 text-right text-[11px] text-slate-500">
            109 − 105 = 4
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-600">
              True Range (TR)
            </span>

            <NumberValue color="gold">
              9
            </NumberValue>
          </div>

          <div className="h-3 rounded-full bg-slate-100">
            <div className="h-full w-full rounded-full bg-[#d3ab50]" />
          </div>

          <div className="mt-2 text-right text-[11px] text-slate-500">
            MAX(4, 9, 5) = 9
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GAP VS FAIR VALUE GAP
========================================================= */

function FairValueGapComparison() {
  const classical = makeCandles([
    [98, 101, 97, 100],
    [100, 102, 99, 101],
    [106, 109, 105, 108],
    [108, 110, 107, 109],
  ]);

  const fvg = makeCandles([
    [98, 102, 97, 101],
    [101, 109, 100, 108],
    [108, 111, 106, 110],
  ]);

  return (
    <Panel
      title="Traditional Price Gap vs. Fair Value Gap"
      icon={<Layers3 size={22} />}
      footnote="Fair Value Gap is used here in the context of Smart Money Concepts. An FVG does not necessarily represent a price range in which no trading occurred."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-sm font-black text-[#102747]">
            Traditional Price Gap
          </div>

          <CandleChart
            candles={classical}
            gap={{
              lower: 102,
              upper: 105,
              startIndex: 2,
            }}
            height={200}
            ariaLabel="Traditional gap between two consecutive candlestick ranges"
          />

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            A price discontinuity between two consecutive, non-overlapping candle ranges.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-sm font-black text-[#102747]">
            Fair Value Gap (FVG)
          </div>

          <CandleChart
            candles={fvg}
            levels={[
              {
                value: 102,
                color: "#bd9135",
                dashed: true,
              },
              {
                value: 106,
                color: "#bd9135",
                dashed: true,
              },
            ]}
            height={200}
            ariaLabel="Three-candle bullish fair value gap formation"
          />

          <div className="mt-2 rounded-md bg-amber-50 px-3 py-2 text-center text-xs font-bold text-[#98731c]">
            FVG: 102 – 106
          </div>

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            A non-overlapping area between the first candle's high and the third candle's low, despite the middle candle trading through that range.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TOOLS AND RELATED CONTENT
========================================================= */

function CalculatorLinks() {
  const tools = [
    {
      icon: Calculator,
      title: "Pip Value Calculator",
      description:
        "Calculate the monetary value of price movements.",
      href: LINKS.pipCalculator,
    },
    {
      icon: Activity,
      title: "Profit and Loss Calculator",
      description:
        "Explore the effect of different execution prices.",
      href: LINKS.profitCalculator,
    },
    {
      icon: ShieldCheck,
      title: "Risk Management Calculator",
      description:
        "Estimate risk using a hypothetical stop distance.",
      href: LINKS.riskCalculator,
    },
    {
      icon: Scale,
      title: "Lot Size Calculator",
      description:
        "Understand position size and financial exposure.",
      href: LINKS.lotCalculator,
    },
  ];

  return (
    <Panel
      title="Trading Calculators for Measuring Price Movements"
      icon={<Calculator size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {tools.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
                <Icon size={20} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-xs font-black leading-6 text-[#102747] sm:text-sm">
                  {item.title}
                </div>

                <div className="text-[10px] leading-5 text-slate-500 sm:text-xs">
                  {item.description}
                </div>
              </div>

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

function EconomicCalendarCard() {
  return (
    <Link
      href={LINKS.calendar}
      className="my-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 !no-underline transition hover:border-blue-300 sm:gap-4 sm:p-5"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-[#e1b95c] sm:h-14 sm:w-14">
        <CalendarDays size={25} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="text-sm font-black text-[#102747] sm:text-base">
          Broker Alarab Economic Calendar
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
          Track inflation reports, employment data,
          central bank decisions and other
          market-moving economic events.
        </div>
      </div>

      <ArrowRight
        size={19}
        className="shrink-0 text-[#176ac8]"
      />
    </Link>
  );
}

function RelatedLinks() {
  const articles = [
    {
      title: "ATR Indicator Explained",
      description:
        "Measuring volatility and the effect of price gaps.",
      href: LINKS.atr,
      icon: Activity,
    },
    {
      title: "MACD Indicator",
      description:
        "Understanding momentum and potential trend changes.",
      href: LINKS.macd,
      icon: TrendingUp,
    },
    {
      title: "Fibonacci Trading Levels",
      description:
        "Analyzing retracements and price levels.",
      href: LINKS.fibonacci,
      icon: Layers3,
    },
    {
      title: "Slippage in Forex Trading",
      description:
        "Understanding differences between expected and actual execution prices.",
      href: LINKS.slippage,
      icon: ArrowDownRight,
    },
  ];

  return (
    <Panel
      title="Related Technical Analysis and Trading Guides"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {articles.map((article) => {
          const Icon = article.icon;

          return (
            <Link
              key={article.href}
              href={article.href}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={19} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-xs font-black leading-6 text-[#102747] sm:text-sm">
                  {article.title}
                </div>

                <div className="text-[10px] leading-5 text-slate-500 sm:text-xs">
                  {article.description}
                </div>
              </div>

              <ArrowRight
                size={15}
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
   OFFICIAL SOURCES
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

export default async function PriceGapsEnglishPage() {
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
        <>
          <ArticleStructuredData
            config={ARTICLE_SEO}
          />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                FAQ_SCHEMA
              ).replace(/</g, "\\u003c"),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            A{" "}
            <Strong>
              price gap
            </Strong>{" "}
            occurs when a financial instrument
            moves between price levels without
            intermediate trades or quotations
            being recorded within the
            intervening range, creating a
            visible space on a price chart.
          </Paragraph>

          <Paragraph>
            Price gaps are found in forex,
            stocks, gold, stock indices and
            other financial markets. They
            commonly occur when trading resumes
            after a market closure, following
            unexpected news, or during rapid
            changes in liquidity and market
            expectations.
          </Paragraph>

          <Paragraph>
            Gaps are important not only for
            technical analysis but also for
            understanding trade execution,
            pending orders and risk management.
            A sufficiently large gap can move
            beyond a standard stop-loss level
            and result in a different execution
            price from the one originally
            specified.
          </Paragraph>

          <Paragraph>
            In this guide, Broker Alarab explains
            the main types of price gaps, why
            they occur, how they differ across
            markets, how gap size is calculated
            and whether prices are required to
            return and fill them.
          </Paragraph>

          <GapOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-are-price-gaps"
        eyebrow="Technical Analysis Fundamentals"
        title="What Are Price Gaps in Trading?"
      >
        <Paragraph>
          A price gap is a discontinuity between
          price levels on a financial chart.
          It occurs when the recorded price
          moves between levels without
          intermediate trades or quotations
          appearing on the relevant market
          data feed.
        </Paragraph>

        <Paragraph>
          Gaps are particularly visible on
          candlestick charts when the price
          range of one candle does not
          overlap with the range of the
          preceding candle.
        </Paragraph>

        <SubHeading>
          How Does a Price Gap Appear on a Chart?
        </SubHeading>

        <Paragraph>
          Suppose EUR/USD closes at 1.0800
          before a market closure and reopens
          at 1.0850 without intermediate
          quotations being recorded.
        </Paragraph>

        <Paragraph>
          The difference between the previous
          closing price and the new opening
          price is 50 pips. If the new
          candle's low also remains above
          the previous candle's high, a full
          upward price gap appears between
          their trading ranges.
        </Paragraph>

        <SubHeading>
          Is Every Large Price Movement a Gap?
        </SubHeading>

        <Paragraph>
          No. A financial instrument can
          experience a substantial price
          movement while still recording
          consecutive quotations or trades
          throughout that movement.
        </Paragraph>

        <Paragraph>
          Such a move may indicate high
          volatility without necessarily
          creating a traditional price gap.
          The distinction concerns the
          continuity of recorded prices,
          rather than the size of the
          movement alone.
        </Paragraph>

        <Note
          title="Gaps Are Not Limited to Market Closures"
          tone="blue"
        >
          Gaps can form between trading
          sessions, but they may also appear
          during normal market hours when
          executable quotations change
          rapidly or become unavailable at
          intermediate price levels.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="price-gap-causes"
        eyebrow="Market Dynamics"
        title="What Causes Price Gaps in Financial Markets?"
      >
        <Paragraph>
          Price gaps develop when supply,
          demand or market expectations change
          sufficiently for available prices
          to move directly to new levels.
          Several fundamental and structural
          factors can contribute to this
          process.
        </Paragraph>

        <GapCauses />

        <SubHeading>
          Economic Releases and Monetary Policy
        </SubHeading>

        <Paragraph>
          Central bank decisions, inflation
          reports and employment figures can
          significantly influence market
          expectations. When new information
          differs materially from forecasts,
          executable prices may change
          rapidly.
        </Paragraph>

        <EconomicCalendarCard />

        <SubHeading>
          Corporate Earnings and Company Announcements
        </SubHeading>

        <Paragraph>
          Stocks may gap higher or lower
          after earnings releases, revised
          financial guidance, merger
          announcements or unexpected
          corporate developments.
        </Paragraph>

        <Paragraph>
          These announcements frequently
          occur outside regular exchange
          trading hours, allowing investors
          to reassess valuations before
          the next main session begins.
        </Paragraph>

        <SubHeading>
          Geopolitical Developments
        </SubHeading>

        <Paragraph>
          Political uncertainty, elections
          and major international developments
          can change expectations surrounding
          currencies, equities and commodities,
          particularly when the relevant
          markets are closed.
        </Paragraph>

        <SubHeading>
          Limited Market Liquidity
        </SubHeading>

        <Paragraph>
          During periods of reduced liquidity,
          there may be insufficient executable
          orders at consecutive price levels.
          Prices can therefore move directly
          to levels where liquidity is
          available.
        </Paragraph>

        <Paragraph>
          These conditions may also coincide
          with wider spreads and{" "}
          <InternalLink href={LINKS.slippage}>
            slippage in forex trading
          </InternalLink>
          , although each describes a
          different aspect of pricing
          or execution.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="gap-up-gap-down"
        eyebrow="Gap Direction"
        title="Gap Up vs. Gap Down: What Is the Difference?"
      >
        <Paragraph>
          Price gaps can initially be
          classified according to the
          direction of the price
          discontinuity. An upward movement
          creates a gap up, while a downward
          movement creates a gap down.
        </Paragraph>

        <GapDirectionComparison />

        <SubHeading>
          What Is a Gap Up?
        </SubHeading>

        <Paragraph>
          An upward opening gap occurs when
          the new opening price is above the
          previous closing price. A full
          upward gap remains between two
          completed candle ranges when the
          current candle's low is higher
          than the previous candle's high.
        </Paragraph>

        <Paragraph>
          An upward gap may reflect increased
          demand or more favorable market
          expectations. However, it does
          not establish that prices will
          continue rising after the gap
          appears.
        </Paragraph>

        <SubHeading>
          What Is a Gap Down?
        </SubHeading>

        <Paragraph>
          A downward opening gap occurs when
          the new opening price is below the
          previous closing price. A full
          downward gap forms when the current
          candle's high remains below the
          previous candle's low.
        </Paragraph>

        <Paragraph>
          Although a gap down may reflect
          selling pressure or deteriorating
          expectations, subsequent prices
          can stabilize, continue falling
          or reverse higher.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="types-of-price-gaps"
        eyebrow="Technical Analysis Patterns"
        title="The Four Main Types of Price Gaps"
      >
        <Paragraph>
          Traditional technical analysis
          generally identifies four main
          types of price gaps: common,
          breakaway, runaway and exhaustion
          gaps.
        </Paragraph>

        <Paragraph>
          These classifications consider
          where a gap appears within a
          trading range or trend, together
          with the price behavior surrounding
          its formation.
        </Paragraph>

        <GapTypesChart />

        <SubHeading>
          1. Common Gap
        </SubHeading>

        <Paragraph>
          A common gap typically develops
          within an established trading
          range rather than around a major
          technical breakout.
        </Paragraph>

        <Paragraph>
          Common gaps may occur because of
          temporary supply-demand imbalances
          or limited liquidity. Prices
          sometimes return to the gap
          relatively quickly, although
          a subsequent fill is not
          guaranteed.
        </Paragraph>

        <SubHeading>
          2. Breakaway Gap
        </SubHeading>

        <Paragraph>
          A breakaway gap occurs when prices
          move outside an established
          trading range or through an
          important technical level, such
          as support or resistance.
        </Paragraph>

        <Paragraph>
          It may accompany the beginning
          of a new trend or a significant
          repricing of the asset.
        </Paragraph>

        <Paragraph>
          In exchange-traded markets, above-
          average trading volume may provide
          additional context about the
          strength of a breakout. Breakaway
          gaps can remain unfilled for
          extended periods if prices
          continue moving away from the
          previous range.
        </Paragraph>

        <SubHeading>
          3. Runaway Gap
        </SubHeading>

        <Paragraph>
          A runaway gap, also known as a
          continuation gap or measuring gap,
          develops during an existing
          upward or downward trend.
        </Paragraph>

        <Paragraph>
          It can reflect sustained momentum
          or renewed participation in the
          prevailing direction. Some
          technical approaches use the
          location of measuring gaps when
          examining possible trend
          extensions.
        </Paragraph>

        <Paragraph>
          However, estimated extensions
          should not be interpreted as
          guaranteed price objectives.
        </Paragraph>

        <SubHeading>
          4. Exhaustion Gap
        </SubHeading>

        <Paragraph>
          An exhaustion gap may appear near
          the end of an extended price
          movement, as buying or selling
          pressure approaches a potential
          turning point.
        </Paragraph>

        <Paragraph>
          A failure to maintain momentum
          after the gap, followed by a
          return toward its price range,
          may suggest that the existing
          trend is weakening.
        </Paragraph>

        <Panel
          title="Comparison of Price Gap Types"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Gap Type",
              "Typical Location",
              "Possible Interpretation",
            ]}
            rows={[
              [
                "Common",
                "Within a range",
                "Temporary imbalance",
              ],
              [
                "Breakaway",
                "Outside a range",
                "Potential new trend",
              ],
              [
                "Runaway",
                "Within a trend",
                "Continued momentum",
              ],
              [
                "Exhaustion",
                "Late in a trend",
                "Possible trend weakness",
              ],
            ]}
          />
        </Panel>

        <Note
          title="Gap Classification Can Require Confirmation"
          tone="blue"
        >
          A runaway gap and an exhaustion
          gap may initially look similar.
          Their classification may become
          clearer only after additional
          price movements provide evidence
          of continuation or weakening
          momentum.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="full-partial-gaps"
        eyebrow="Understanding Price Ranges"
        title="What Is the Difference Between Full and Partial Gaps?"
      >
        <Paragraph>
          Gap terminology can vary depending
          on whether the analysis focuses
          on opening prices or completed
          candlestick ranges. This is an
          important distinction when
          comparing gap definitions.
        </Paragraph>

        <FullPartialGapComparison />

        <SubHeading>
          Full Price Gaps
        </SubHeading>

        <Paragraph>
          A full gap between completed
          candlestick ranges occurs when
          the current candle's trading
          range does not overlap the
          previous candle's range.
        </Paragraph>

        <Paragraph>
          For example, if the previous
          high is 102.50 and the current
          low is 104.50, the two candle
          ranges are separated by a
          two-unit price gap.
        </Paragraph>

        <SubHeading>
          Partial Opening Gaps
        </SubHeading>

        <Paragraph>
          In some opening-gap classifications,
          a partial gap occurs when the
          new opening price differs from
          the previous close but remains
          within the preceding session's
          trading range.
        </Paragraph>

        <Paragraph>
          Suppose a stock closes at $100,
          after reaching a session high
          of $103. If it subsequently
          opens at $102, it has opened
          higher without opening above
          the entire previous range.
        </Paragraph>

        <Note
          title="An Opening Gap May Disappear Before the Session Ends"
          tone="blue"
        >
          A market can initially open
          outside its previous trading
          range and subsequently return
          to that range during the same
          session. An opening gap therefore
          does not necessarily remain
          visible between completed
          candlestick ranges.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="gaps-across-markets"
        eyebrow="Global Financial Markets"
        title="Price Gaps in Forex, Stocks, Gold and Indices"
      >
        <Paragraph>
          Although the basic concept of
          a price gap is consistent across
          markets, differences in trading
          hours, market structure and
          price feeds influence how gaps
          appear on individual instruments.
        </Paragraph>

        <MarketGapComparison />

        <SubHeading>
          Price Gaps in Forex Trading
        </SubHeading>

        <Paragraph>
          The global forex market operates
          almost continuously throughout
          the trading week. Major currency
          pairs therefore generally exhibit
          fewer gaps related to regular
          daily session closures than
          exchange-traded stocks.
        </Paragraph>

        <Paragraph>
          Nevertheless, forex gaps can
          develop when trading resumes
          after the weekend or during
          unusually rapid intraday
          movements, reduced liquidity
          and major economic announcements.
        </Paragraph>

        <SubHeading>
          Stock Market Gaps
        </SubHeading>

        <Paragraph>
          Gaps are particularly noticeable
          in stocks when the regular
          exchange session opens following
          company-specific or market-wide
          announcements.
        </Paragraph>

        <Paragraph>
          For example, unexpectedly strong
          earnings may result in a stock
          opening above its previous
          closing price. Disappointing
          results may produce the
          opposite effect.
        </Paragraph>

        <Paragraph>
          Extended-hours trading may also
          influence the interpretation of
          a gap. Prices displayed as
          missing on a regular-session
          chart may have traded during
          pre-market or after-hours
          sessions.
        </Paragraph>

        <SubHeading>
          Price Gaps in Gold Trading
        </SubHeading>

        <Paragraph>
          Gold prices can gap after weekend
          market closures, daily trading
          breaks or unexpected developments
          affecting interest rate
          expectations, the US dollar
          and global risk sentiment.
        </Paragraph>

        <Paragraph>
          Spot gold, gold futures and gold
          CFDs do not necessarily share
          identical trading hours or
          pricing arrangements.
          Consequently, their gaps may
          differ in size and appearance.
        </Paragraph>

        <SubHeading>
          Price Gaps in Stock Indices
        </SubHeading>

        <Paragraph>
          A cash stock index may open
          at a different level from its
          previous close as the prices of
          its component stocks are
          updated.
        </Paragraph>

        <Paragraph>
          Related futures markets may
          have traded during additional
          hours, reflecting changing
          conditions before the cash
          market opens.
        </Paragraph>

        <Paragraph>
          An S&P 500 cash index chart,
          for instance, may show a gap
          that is not identical to the
          gap displayed on an associated
          futures contract or index CFD.
        </Paragraph>

        <SubHeading>
          Can Cryptocurrency Markets Experience Gaps?
        </SubHeading>

        <Paragraph>
          Most cryptocurrency spot
          markets operate continuously,
          but price gaps can still occur
          on individual venues during
          abrupt price movements or
          periods of limited liquidity.
          Cryptocurrency derivatives with
          specific trading schedules may
          also exhibit closure-related
          gaps.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="weekend-opening-gaps"
        eyebrow="Market Opening Conditions"
        title="Market Opening Gaps and Weekend Forex Gaps"
      >
        <Paragraph>
          Weekend gaps are among the most
          recognizable examples in forex
          trading. They become apparent
          when the first available prices
          of the new trading week differ
          from the final quotations
          recorded before the weekend.
        </Paragraph>

        <WeekendGapTimeline />

        <SubHeading>
          Why Can Prices Change While Markets Are Closed?
        </SubHeading>

        <Paragraph>
          A market closure does not prevent
          new economic information from
          emerging or investors from
          changing their expectations.
        </Paragraph>

        <Paragraph>
          Developments occurring during
          the weekend can affect the
          prices at which market
          participants are willing to
          buy or sell when trading
          resumes.
        </Paragraph>

        <Paragraph>
          The timing of the weekly opening
          depends on the instrument,
          trading venue, broker and local
          time zone.
        </Paragraph>

        <SubHeading>
          Why Do Gaps Differ Between Trading Platforms?
        </SubHeading>

        <Paragraph>
          The spot forex market is
          decentralized. Brokers may
          receive prices from different
          liquidity providers and use
          different pricing arrangements,
          trading schedules and server
          time conventions.
        </Paragraph>

        <Paragraph>
          Differences between bid and
          ask quotations, as well as
          the construction of individual
          candlesticks, can also influence
          the appearance of price gaps.
        </Paragraph>

        <Paragraph>
          Consequently, two platforms
          may display different-sized
          gaps without either chart
          necessarily representing
          an error.
        </Paragraph>

        <Note
          title="Weekly Reopening Is Different From a Session Opening"
          tone="blue"
        >
          The beginning of the London or
          New York forex session generally
          represents a change in regional
          market activity rather than the
          reopening of the entire global
          forex market. Weekend gaps are
          associated with the relevant
          instruments' weekly trading
          closures.
        </Note>

        <Paragraph>
          Read our guide to the{" "}
          <InternalLink href={LINKS.londonSession}>
            London forex trading session
          </InternalLink>
          {" "}for more information about
          trading sessions and changes
          in regional liquidity.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="gap-fill"
        eyebrow="Gap Fill Analysis"
        title="Do All Price Gaps Eventually Get Filled?"
      >
        <Paragraph>
          A common assumption in technical
          analysis is that every price gap
          will eventually be filled.
          However, there is no market
          mechanism that requires prices
          to revisit every gap.
        </Paragraph>

        <SubHeading>
          What Is a Gap Fill?
        </SubHeading>

        <Paragraph>
          A gap fill occurs when prices
          return to an area associated
          with an earlier price gap.
          An upward gap may be filled
          by a subsequent decline,
          whereas a downward gap may
          be filled by a subsequent rise.
        </Paragraph>

        <Paragraph>
          The exact definition of a
          complete fill depends on
          how the original gap was
          measured.
        </Paragraph>

        <Paragraph>
          An opening-gap strategy may
          define a fill as a return to
          the previous closing price,
          while a full-range gap may
          be considered filled when
          prices traverse the entire
          area separating the two
          candle ranges.
        </Paragraph>

        <GapFillScenarios />

        <SubHeading>
          Why Do Some Gaps Remain Unfilled?
        </SubHeading>

        <Paragraph>
          Some gaps reflect substantial
          changes in the valuation or
          outlook of an asset. If the
          new price range continues
          to attract market participation,
          prices may remain far away
          from the previous range.
        </Paragraph>

        <Paragraph>
          Breakaway and continuation
          gaps can remain open for
          extended periods. Other gaps
          may be filled within the
          same session.
        </Paragraph>

        <SubHeading>
          Is There a Universal Gap-Fill Percentage?
        </SubHeading>

        <Paragraph>
          There is no universal gap-fill
          rate applicable to all markets,
          timeframes and gap types.
          Statistical results depend on
          the selected asset, historical
          sample, gap definition and
          maximum period allowed for
          a fill.
        </Paragraph>

        <Note
          title="A Gap Fill Is Not Guaranteed"
          tone="amber"
        >
          The existence of an unfilled
          gap does not establish that
          prices must return to it.
          Market prices can continue
          moving away from the gap for
          extended periods or never
          revisit the original level.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="brokers-gap-execution"
        eyebrow="Trading Environment"
        title="Forex Brokers and Trade Execution During Price Gaps"
      >
        <Paragraph>
          Brokers cannot eliminate price
          gaps arising from changes in
          the underlying market and
          available liquidity.
        </Paragraph>

        <Paragraph>
          However, pricing arrangements,
          order-execution mechanisms,
          account specifications and
          contractual terms can influence
          the execution outcome
          experienced by a trader.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <SubHeading>
          What Influences Execution During a Gap?
        </SubHeading>

        <div className="my-4 grid grid-cols-2 gap-2 lg:grid-cols-3">
          {[
            "Price feeds and liquidity sources",
            "Order-execution arrangements",
            "Instrument trading hours",
            "Slippage policies",
            "Bid-ask spreads",
            "Stop and pending-order terms",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-[#f4f7fa] p-3 text-[11px] font-bold leading-6 text-[#102747] sm:text-xs"
            >
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-[#176ac8]"
              />

              {item}
            </div>
          ))}
        </div>

        <Paragraph>
          Low spreads under normal market
          conditions do not guarantee
          similarly low spreads during
          an unexpected price gap or
          market reopening.
        </Paragraph>

        <Paragraph>
          For more information about
          account specifications and
          pricing arrangements, explore
          our{" "}
          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison
          </InternalLink>
          {" "}and guide to{" "}
          <InternalLink href={LINKS.spread}>
            fixed versus variable spreads
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="gaps-stop-loss-orders"
        eyebrow="Order Execution and Risk"
        title="How Do Price Gaps Affect Stop Losses and Pending Orders?"
      >
        <Paragraph>
          One of the most important
          practical implications of
          price gaps is their potential
          impact on open positions and
          pending trading orders.
        </Paragraph>

        <Paragraph>
          A gap can move directly beyond
          a specified stop-loss level
          without an executable quotation
          being available at that price.
          As a result, a standard stop
          may execute at a different
          price from the intended level.
        </Paragraph>

        <StopLossGapExample />

        <SubHeading>
          Does a Stop Loss Guarantee the Execution Price?
        </SubHeading>

        <Paragraph>
          A standard stop-loss order
          provides a trigger level for
          closing a position according
          to the applicable execution
          arrangements. It does not
          necessarily guarantee the
          final execution price.
        </Paragraph>

        <Paragraph>
          In the preceding hypothetical
          EUR/USD example, the planned
          loss is $300. Following a
          price gap and assumed execution
          at 1.0830, the loss increases
          to $700.
        </Paragraph>

        <SubHeading>
          Guaranteed Stop-Loss Orders
        </SubHeading>

        <Paragraph>
          Some brokers offer guaranteed
          stop-loss orders on eligible
          instruments or accounts under
          specific contractual conditions.
          Additional charges or other
          limitations may apply.
        </Paragraph>

        <Paragraph>
          A guaranteed stop-loss order
          should not be confused with
          a conventional stop-loss order.
          Availability and applicable
          conditions depend on the
          broker and legal entity.
        </Paragraph>

        <OrderImpactTable />

        <SubHeading>
          Price Gaps vs. Slippage vs. Spread
        </SubHeading>

        <Panel
          title="Comparing Pricing and Execution Concepts"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Term",
              "Definition",
            ]}
            rows={[
              [
                <Strong key="gap">
                  Price Gap
                </Strong>,

                "A discontinuity between recorded price levels or consecutive trading ranges.",
              ],
              [
                <Strong key="slippage">
                  Slippage
                </Strong>,

                "The difference between the expected execution price and the actual execution price.",
              ],
              [
                <Strong key="spread">
                  Spread
                </Strong>,

                "The difference between the bid and ask quotations at a particular time.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          A price gap may lead to
          slippage when an order is
          executed, and changing
          market conditions may also
          result in wider spreads.
          Nevertheless, the three
          terms describe separate
          concepts.
        </Paragraph>

        <Note
          title="Calculated Risk Is Not a Guaranteed Maximum Loss"
          tone="amber"
        >
          Position-sizing and risk
          calculators rely on assumed
          execution prices. Actual losses
          may exceed those estimates
          when gaps or unfavorable
          slippage occur, particularly
          when trading leveraged
          instruments.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="gap-calculation"
        eyebrow="Practical Calculations"
        title="How to Calculate Price Gap Size and Financial Impact"
      >
        <Paragraph>
          Price gap measurements depend
          on the type of financial
          instrument. Forex gaps may be
          expressed in pips, while
          stock, gold and index gaps
          can be measured using their
          respective price units.
        </Paragraph>

        <SubHeading>
          Calculating an Opening Gap
        </SubHeading>

        <FormulaBox
          title="Opening Gap Formula"
          formula="Gap = New Open − Previous Close"
          example="1.0850 − 1.0800 = +0.0050"
        />

        <Paragraph>
          A positive result indicates an
          upward opening relative to the
          previous close, while a negative
          result indicates a downward
          opening. The absolute difference
          measures gap size without
          regard to direction.
        </Paragraph>

        <FormulaBox
          title="Converting a Forex Gap into Pips"
          formula="Gap in Pips = |Price Gap| ÷ Pip Size"
          example="0.0050 ÷ 0.0001 = 50 Pips"
        />

        <SubHeading>
          Calculating a Gap as a Percentage
        </SubHeading>

        <FormulaBox
          title="Opening Gap Percentage Formula"
          formula="Gap % = ((Open − Previous Close) ÷ Previous Close) × 100"
          example="((162 − 150) ÷ 150) × 100 = 8%"
        />

        <Paragraph>
          Percentage measurements help
          compare opening gaps across
          assets with different nominal
          prices. Measurements in pips
          or price units describe the
          absolute size of the move.
        </Paragraph>

        <GapCalculationExamples />

        <SubHeading>
          Gap Size vs. Actual Trading Profit or Loss
        </SubHeading>

        <Paragraph>
          The size of a market gap does
          not independently determine
          an individual trader's profit
          or loss.
        </Paragraph>

        <Paragraph>
          The financial outcome depends
          on position direction, position
          size, entry price, actual
          execution price, account
          currency and trading costs.
        </Paragraph>

        <FormulaBox
          title="Monetary Value of a Forex Price Movement"
          formula="Price Movement in Pips × Pip Value"
          example="50 Pips × $10 = $500"
        />

        <CalculatorLinks />
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="gap-analysis"
        eyebrow="Gap Trading and Technical Analysis"
        title="How to Analyze Price Gaps and Understand Their Risks"
      >
        <Paragraph>
          Gap analysis considers more
          than the visible space between
          candlesticks. The location of
          the gap, the surrounding trend,
          underlying market developments
          and subsequent price action
          all provide relevant context.
        </Paragraph>

        <SubHeading>
          Price Gaps as Support and Resistance
        </SubHeading>

        <Paragraph>
          In technical analysis, the
          boundaries of some price gaps
          may be considered potential
          support or resistance areas,
          particularly when prices
          return to test the gap.
        </Paragraph>

        <Paragraph>
          These levels are not guaranteed
          barriers. Prices may rebound
          from a gap boundary, trade
          within its range or move
          completely through it.
        </Paragraph>

        <SubHeading>
          Trading Volume and Gap Analysis
        </SubHeading>

        <Paragraph>
          Volume data can provide
          additional context when
          interpreting gaps in centralized
          exchange-traded markets such
          as stocks and futures.
        </Paragraph>

        <Paragraph>
          In spot forex, however, there
          is no single centralized
          transaction-volume figure
          representing the entire global
          currency market.
        </Paragraph>

        <Paragraph>
          Many retail forex platforms
          display tick volume, which
          measures activity through
          price updates during a
          selected period rather than
          the total number of currency
          units traded globally.
        </Paragraph>

        <SubHeading>
          Price Gaps and the ATR Indicator
        </SubHeading>

        <Paragraph>
          The{" "}
          <InternalLink href={LINKS.atr}>
            Average True Range (ATR) indicator
          </InternalLink>
          {" "}accounts for differences
          between the current candle's
          high and low and the previous
          candle's closing price.
        </Paragraph>

        <ATRGapComparison />

        <Paragraph>
          As a result, a substantial
          gap can increase true range
          even if the new candle's
          intraperiod trading range
          is relatively narrow.
        </Paragraph>

        <Paragraph>
          ATR measures volatility rather
          than price direction and does
          not predict whether a gap
          will be filled.
        </Paragraph>

        <SubHeading>
          Gap Fill Trading
        </SubHeading>

        <Paragraph>
          Gap fill trading refers to
          approaches that examine the
          possibility of prices returning
          toward the range of an
          earlier gap.
        </Paragraph>

        <Paragraph>
          Such approaches are often
          associated with temporary
          price dislocations or
          mean-reversion analysis.
          A persistent trend or
          fundamental repricing can
          invalidate the underlying
          assumption.
        </Paragraph>

        <SubHeading>
          What Is Gap and Go Trading?
        </SubHeading>

        <Paragraph>
          Gap and Go describes an
          approach that focuses on
          potential continuation in the
          direction of an opening gap.
          The term is particularly
          common in stock market
          opening-session trading.
        </Paragraph>

        <Paragraph>
          Continued momentum is one
          possible outcome following a
          gap, but rapid reversals,
          failed breakouts and unfavorable
          execution prices can also
          occur.
        </Paragraph>

        <SubHeading>
          Traditional Price Gaps vs. Fair Value Gaps
        </SubHeading>

        <Paragraph>
          Fair Value Gap, commonly
          abbreviated as FVG, is a term
          used in Smart Money Concepts
          (SMC) trading methodologies.
        </Paragraph>

        <Paragraph>
          In a commonly described bullish
          FVG formation, the high of the
          first candle remains below the
          low of the third candle,
          creating a non-overlapping
          area within a three-candle
          structure.
        </Paragraph>

        <FairValueGapComparison />

        <Paragraph>
          Unlike a traditional price gap,
          prices may have traded through
          a Fair Value Gap during the
          middle candle. The two concepts
          should therefore not be
          treated as interchangeable.
        </Paragraph>

        <SubHeading>
          Common Mistakes When Analyzing Price Gaps
        </SubHeading>

        <Panel
          title="Common Mistakes and Important Considerations"
          icon={<AlertTriangle size={21} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-red-100 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-black text-red-600">
                <AlertTriangle size={19} />

                Common Mistakes
              </div>

              <div className="space-y-2.5">
                {[
                  "Assuming every gap must eventually fill.",
                  "Treating every gap as a standalone signal.",
                  "Confusing price gaps with slippage.",
                  "Ignoring instrument trading schedules.",
                  "Assuming stop-loss prices are guaranteed.",
                  "Overlooking leveraged exposure.",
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

            <div className="rounded-xl border border-emerald-100 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-black text-emerald-700">
                <CheckCircle2 size={19} />

                Analysis Considerations
              </div>

              <div className="space-y-2.5">
                {[
                  "The gap's location within the trend.",
                  "Opening gaps versus full-range gaps.",
                  "Relevant news and market liquidity.",
                  "Applicable order-execution terms.",
                  "Differences between gap classifications.",
                  "Actual financial exposure of the position.",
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
          </div>
        </Panel>

        <Paragraph>
          The financial effect of a gap
          becomes particularly significant
          when positions are large relative
          to the available account balance.
          Our guide to the{" "}
          <InternalLink href={LINKS.leverage}>
            risks of high leverage in trading
          </InternalLink>
          {" "}explains how leveraged
          exposure can amplify changes
          in account equity.
        </Paragraph>

        <RelatedLinks />

        <Link
          href={LINKS.technicalAnalysis}
          className="my-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 !no-underline transition hover:border-blue-300"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-[#e1b95c]">
            <BarChart3 size={23} />
          </span>

          <div className="min-w-0 flex-1">
            <div className="text-sm font-black text-[#102747]">
              Financial Market Technical Analysis
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600">
              Explore trend, momentum and
              volatility indicators for
              currencies and precious metals.
            </div>
          </div>

          <ArrowRight
            size={18}
            className="shrink-0 text-[#176ac8]"
          />
        </Link>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Frequently Asked Questions About Price Gaps"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <SourcesPanel />

        <Note
          title="Risk Disclosure"
          tone="amber"
        >
          All charts, market data and
          calculations in this article
          are hypothetical and provided
          for educational purposes.
          They do not represent actual
          trading results or recommendations
          to buy or sell financial instruments.
          Price gaps and slippage can
          result in losses that exceed
          estimates based on standard
          stop-loss orders. Leveraged forex
          and CFD trading involves a high
          level of risk and may result
          in the loss of capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}