import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  Activity,
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  Calculator,
  ShieldCheck,
  Target,
  Gauge,
  Scale,
  Layers3,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Star,
  Globe2,
  Building2,
  Coins,
  BarChart3,
  Clock3,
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

const SLUG = "head-and-shoulders-pattern";
const CATEGORY = "Trading Education";
const CATEGORY_HREF = "/en/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title:
    "Head and Shoulders Pattern: Types, Rules and Trading Examples",

  seoTitle:
    "Head and Shoulders Pattern in Trading",

  shortTitle:
    "Head and Shoulders Pattern",

  description:
    "Learn how head and shoulders and inverse head and shoulders patterns form, how to identify the neckline, calculate price targets and understand breakout risks.",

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
    "Head and shoulders technical analysis pattern illustrated on a financial candlestick chart with a neckline",

  heroCaption:
    "The head and shoulders pattern is used to analyze potential trend reversals, with a neckline breakout representing an important stage of pattern completion.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading:
    "/en/learn-trading",

  macd:
    "/en/articles/macd-indicator",

  atr:
    "/en/articles/atr-indicator",

  fibonacci:
    "/en/articles/fibonacci-trading-levels",

  gaps:
    "/en/articles/price-gaps-trading",

  slippage:
    "/en/articles/forex-slippage",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  riskCalculator:
    "/en/tools/risk-calculator",

  lotCalculator:
    "/en/tools/lot-size-calculator",

  pipCalculator:
    "/en/tools/pip-calculator",

  profitCalculator:
    "/en/tools/profit-calculator",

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
      "TradingView – Head and Shoulders Chart Pattern",

    url:
      "https://www.tradingview.com/support/solutions/43000653213-chart-pattern-head-and-shoulders/",
  },
  {
    title:
      "Federal Reserve Bank of New York – Head and Shoulders: Not Just a Flaky Pattern",

    url:
      "https://www.newyorkfed.org/research/staff_reports/sr4.html",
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
    "Head and Shoulders Pattern",
    "Inverse Head and Shoulders",
    "Chart Patterns",
    "Technical Analysis",
    "Reversal Patterns",
    "Neckline",
    "Trading Education",
    "Price Action",
    "Trend Reversal",
    "Risk Management",
  ],

  keywords: [
    "head and shoulders pattern",
    "head and shoulders chart pattern",
    "inverse head and shoulders pattern",
    "head and shoulders trading",
    "head and shoulders forex",
    "head and shoulders technical analysis",
    "head and shoulders neckline",
    "head and shoulders price target",
    "head and shoulders stop loss",
    "head and shoulders breakout",
    "head and shoulders confirmation",
    "failed head and shoulders pattern",
    "head and shoulders success rate",
    "head and shoulders pattern gold",
    "head and shoulders retest",
    "head and shoulders vs triple top",
    "bearish reversal pattern",
    "bullish reversal pattern",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Head and Shoulders Pattern",
    },
    {
      "@type": "Thing",
      name: "Inverse Head and Shoulders",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Chart Patterns",
    },
    {
      "@type": "Thing",
      name: "Trend Reversal",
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
    id: "what-is-head-and-shoulders",
    label: "What Is a Head and Shoulders Pattern?",
  },
  {
    id: "pattern-formation",
    label: "How the Pattern Forms",
  },
  {
    id: "inverse-head-and-shoulders",
    label: "Inverse Head and Shoulders",
  },
  {
    id: "pattern-confirmation",
    label: "Pattern Rules and Confirmation",
  },
  {
    id: "neckline-types",
    label: "How to Draw the Neckline",
  },
  {
    id: "price-target",
    label: "How to Calculate the Price Target",
  },
  {
    id: "trading-methods",
    label: "Trading Approaches",
  },
  {
    id: "trading-brokers",
    label: "Brokers and Technical Analysis",
  },
  {
    id: "stop-loss-risk-reward",
    label: "Stop Loss and Risk-to-Reward",
  },
  {
    id: "market-examples",
    label: "Forex, Gold and Stock Examples",
  },
  {
    id: "pattern-failure",
    label: "Pattern Failure and False Breakouts",
  },
  {
    id: "technical-indicators",
    label: "Using Technical Indicators",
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
      "What is a head and shoulders pattern in technical analysis?",

    answer:
      "A head and shoulders pattern is a reversal chart formation consisting of three peaks, with the middle peak higher than the two surrounding shoulders. The conventional bearish pattern develops after an uptrend and is considered complete when price breaks below its neckline.",
  },
  {
    question:
      "What is the difference between a head and shoulders and an inverse head and shoulders pattern?",

    answer:
      "The standard pattern consists of three peaks following an uptrend and suggests a potential bearish reversal. The inverse pattern consists of three troughs following a downtrend and suggests a potential bullish reversal.",
  },
  {
    question:
      "When is a head and shoulders pattern confirmed?",

    answer:
      "The conventional pattern is completed when price breaks below its neckline, while the inverse pattern is completed when price breaks above its neckline. Some trading methods require a candle close beyond the neckline as an additional confirmation criterion.",
  },
  {
    question:
      "How do you calculate a head and shoulders price target?",

    answer:
      "Measure the vertical distance between the head and the neckline at the head's position in time. Project this distance downward from the breakdown level for a standard pattern, or upward from the breakout level for an inverse pattern. The resulting target is an estimate rather than a guaranteed outcome.",
  },
  {
    question:
      "Do both shoulders have to be equal?",

    answer:
      "No. The shoulders do not need to have identical heights or durations. Some asymmetry is normal, provided the overall formation remains consistent with the pattern's structure and the head is clearly distinguished from the shoulders.",
  },
  {
    question:
      "Can a head and shoulders neckline be sloped?",

    answer:
      "Yes. A neckline can be horizontal, ascending or descending, depending on the price levels of the reaction lows in a standard pattern or the reaction highs in an inverse pattern.",
  },
  {
    question:
      "What is the success rate of the head and shoulders pattern?",

    answer:
      "There is no universal success rate applicable to all financial instruments and timeframes. Results depend on pattern recognition rules, entry and exit criteria, trading costs, market conditions and the historical sample used for testing.",
  },
  {
    question:
      "When does a head and shoulders pattern fail?",

    answer:
      "A potential pattern may fail before the neckline is broken, or price may reverse back through the neckline after an initial breakout. Depending on the analytical rules used, a move beyond the right shoulder or head may invalidate the original reversal hypothesis.",
  },
  {
    question:
      "What is the best timeframe for a head and shoulders pattern?",

    answer:
      "The pattern can be studied on intraday, four-hour, daily and other chart timeframes. No timeframe guarantees reliable results. Signal quality, market noise, volatility and execution conditions vary across markets and trading approaches.",
  },
  {
    question:
      "Is a neckline retest necessary?",

    answer:
      "No. A neckline retest does not occur after every breakout. Some approaches focus on the initial confirmed break, while others examine a subsequent return to the neckline. Each approach has different execution risks and trade-offs.",
  },
  {
    question:
      "Does the head and shoulders pattern work in gold trading?",

    answer:
      "The formation can be identified on gold, forex, stock and index charts. Its interpretation should account for the volatility, trading hours, liquidity and contract specifications of the relevant instrument.",
  },
  {
    question:
      "What is the difference between a head and shoulders pattern and a triple top?",

    answer:
      "A head and shoulders pattern has a middle peak that is higher than the two surrounding peaks. A triple top generally consists of three peaks at approximately the same price level. Both formations require analysis of their supporting price structure and completion criteria.",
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
  "exness",
  "xs",
  "ultima-markets",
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
        "[Head and Shoulders EN]",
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
      "[Head and Shoulders EN]",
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

  if (normalized === "exness") {
    return "scale-100";
  }

  if (normalized === "xs") {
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

function StatCard({
  label,
  value,
  description,
  color = "navy",
}: {
  label: string;
  value: string;
  description?: string;
  color?: "navy" | "blue" | "green" | "gold" | "red";
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5">
      <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-xs">
        {label}
      </div>

      <div className="mt-2 break-words text-base font-black sm:text-2xl">
        <NumberValue color={color}>
          {value}
        </NumberValue>
      </div>

      {description && (
        <div className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
          {description}
        </div>
      )}
    </div>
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

/* =========================================================
   ILLUSTRATIVE CANDLESTICK DATA

   All market prices and charts are synthetic.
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

type ChartLevel = {
  value: number;
  label?: string;
  color: string;
};

type ChartMarker = {
  index: number;
  value: number;
  label: string;
  position?: "above" | "below";
  color?: string;
};

type Neckline = {
  startIndex: number;
  startValue: number;
  endIndex: number;
  endValue: number;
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

const STANDARD_CANDLES = makeCandles([
  [81, 86, 80, 85],
  [85, 91, 84, 90],
  [90, 97, 89, 95],
  [95, 103, 94, 101],
  [101, 109, 100, 107],
  [107, 112, 105, 110],
  [110, 111, 104, 105],
  [105, 107, 101, 102],
  [102, 104, 100, 103],
  [103, 111, 102, 109],
  [109, 117, 108, 115],
  [115, 120, 114, 118],
  [118, 119, 110, 112],
  [112, 113, 104, 106],
  [106, 107, 100, 102],
  [102, 108, 101, 107],
  [107, 111, 106, 110],
  [110, 112, 108, 111],
  [111, 112, 104, 106],
  [106, 107, 100, 101],
  [101, 102, 98, 99],
  [99, 100, 91, 93],
  [93, 95, 85, 87],
  [87, 89, 80, 81],
]);

function mirrorCandles(
  candles: Candle[],
  center = 100
): Candle[] {
  return candles.map((item) => ({
    open: center * 2 - item.open,
    high: center * 2 - item.low,
    low: center * 2 - item.high,
    close: center * 2 - item.close,
  }));
}

function transformCandles(
  candles: Candle[],
  convert: (value: number) => number
): Candle[] {
  return candles.map((item) => ({
    open: convert(item.open),
    high: convert(item.high),
    low: convert(item.low),
    close: convert(item.close),
  }));
}

const INVERSE_CANDLES =
  mirrorCandles(STANDARD_CANDLES);

const FAILED_CANDLES = [
  ...STANDARD_CANDLES.slice(0, 21),

  ...makeCandles([
    [99, 104, 98, 103],
    [103, 110, 102, 109],
    [109, 116, 108, 115],
    [115, 121, 114, 120],
    [120, 125, 118, 124],
  ]),
];

const RETEST_CANDLES = [
  ...STANDARD_CANDLES.slice(0, 21),

  ...makeCandles([
    [99, 99.5, 94, 95],
    [95, 100, 94.5, 99],
    [99, 100, 93, 94],
    [94, 95, 86, 87],
    [87, 88, 80, 81],
  ]),
];

const STANDARD_MARKERS: ChartMarker[] = [
  {
    index: 5,
    value: 112,
    label: "LS",
  },
  {
    index: 11,
    value: 120,
    label: "H",
  },
  {
    index: 17,
    value: 112,
    label: "RS",
  },
];

const INVERSE_MARKERS: ChartMarker[] = [
  {
    index: 5,
    value: 88,
    label: "LS",
    position: "below",
  },
  {
    index: 11,
    value: 80,
    label: "H",
    position: "below",
  },
  {
    index: 17,
    value: 88,
    label: "RS",
    position: "below",
  },
];

const HORIZONTAL_NECKLINE: Neckline = {
  startIndex: 8,
  startValue: 100,
  endIndex: 14,
  endValue: 100,
};

/* =========================================================
   REUSABLE CANDLESTICK CHART
========================================================= */

function PatternChart({
  candles,
  neckline,
  markers = [],
  levels = [],
  decimals = 0,
  height = 260,
  ariaLabel,
}: {
  candles: Candle[];
  neckline?: Neckline;
  markers?: ChartMarker[];
  levels?: ChartLevel[];
  decimals?: number;
  height?: number;
  ariaLabel: string;
}) {
  const width = 560;

  const padding = {
    top: 30,
    right: 68,
    bottom: 35,
    left: 18,
  };

  const plotWidth =
    width - padding.left - padding.right;

  const plotHeight =
    height - padding.top - padding.bottom;

  const necklineSlope = neckline
    ? (neckline.endValue -
        neckline.startValue) /
      Math.max(
        1,
        neckline.endIndex -
          neckline.startIndex
      )
    : 0;

  const necklineEndValue = neckline
    ? neckline.endValue +
      necklineSlope *
        (candles.length -
          1 -
          neckline.endIndex)
    : 0;

  const values = [
    ...candles.flatMap((item) => [
      item.high,
      item.low,
    ]),

    ...levels.map((item) => item.value),

    ...markers.map((item) => item.value),

    ...(neckline
      ? [
          neckline.startValue,
          neckline.endValue,
          necklineEndValue,
        ]
      : []),
  ];

  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);

  const range =
    rawMax - rawMin || 1;

  const min =
    rawMin - range * 0.1;

  const max =
    rawMax + range * 0.1;

  const step =
    plotWidth / Math.max(candles.length, 1);

  const candleWidth =
    Math.min(15, step * 0.62);

  function x(index: number) {
    return (
      padding.left +
      step * index +
      step / 2
    );
  }

  function y(value: number) {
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
            />

            <text
              x={width - padding.right + 8}
              y={y(value) + 4}
              fontSize={11}
              fill="#64748b"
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
          />
        ))}

        {levels.map((level, index) => (
          <g key={`level-${index}`}>
            <line
              x1={padding.left}
              x2={width - padding.right}
              y1={y(level.value)}
              y2={y(level.value)}
              stroke={level.color}
              strokeWidth={1.3}
              strokeDasharray="5 4"
            />

            {level.label && (
              <text
                x={padding.left + 4}
                y={y(level.value) - 5}
                fontSize={10}
                fontWeight={700}
                fill={level.color}
              >
                {level.label}
              </text>
            )}
          </g>
        ))}

        {neckline && (
          <g>
            <line
              x1={x(neckline.startIndex)}
              x2={x(candles.length - 1)}
              y1={y(neckline.startValue)}
              y2={y(necklineEndValue)}
              stroke="#c29a40"
              strokeWidth={2}
              strokeDasharray="6 4"
            />

            <circle
              cx={x(neckline.startIndex)}
              cy={y(neckline.startValue)}
              r={3}
              fill="#c29a40"
            />

            <circle
              cx={x(neckline.endIndex)}
              cy={y(neckline.endValue)}
              r={3}
              fill="#c29a40"
            />

            <text
              x={x(neckline.startIndex) + 5}
              y={y(neckline.startValue) + 15}
              fontSize={11}
              fontWeight={700}
              fill="#98731c"
            >
              Neckline
            </text>
          </g>
        )}

        {candles.map((item, index) => {
          const bullish =
            item.close >= item.open;

          const color = bullish
            ? "#16a34a"
            : "#dc2626";

          const bodyHeight = Math.max(
            2,
            Math.abs(
              y(item.close) -
                y(item.open)
            )
          );

          return (
            <g key={`candle-${index}`}>
              <line
                x1={x(index)}
                x2={x(index)}
                y1={y(item.high)}
                y2={y(item.low)}
                stroke={color}
                strokeWidth={1.4}
              />

              <rect
                x={x(index) - candleWidth / 2}
                y={Math.min(
                  y(item.open),
                  y(item.close)
                )}
                width={candleWidth}
                height={bodyHeight}
                rx={1}
                fill={color}
              />
            </g>
          );
        })}

        {markers.map((marker, index) => {
          const below =
            marker.position === "below";

          return (
            <g key={`marker-${index}`}>
              <circle
                cx={x(marker.index)}
                cy={y(marker.value)}
                r={3.4}
                fill={
                  marker.color ||
                  "#c29a40"
                }
                stroke="#ffffff"
                strokeWidth={1}
              />

              <text
                x={x(marker.index)}
                y={
                  y(marker.value) +
                  (below ? 19 : -12)
                }
                textAnchor="middle"
                fontSize={12}
                fontWeight={800}
                fill={
                  marker.color ||
                  "#102747"
                }
              >
                {marker.label}
              </text>
            </g>
          );
        })}

        <line
          x1={padding.left}
          x2={width - padding.right}
          y1={height - padding.bottom}
          y2={height - padding.bottom}
          stroke="#cbd5e1"
        />

        <text
          x={padding.left + plotWidth / 2}
          y={height - 10}
          textAnchor="middle"
          fontSize={10}
          fill="#94a3b8"
        >
          Price Action / Time
        </text>
      </svg>
    </div>
  );
}

/* =========================================================
   CHART LEGEND
========================================================= */

function PatternLegend() {
  const items = [
    {
      label: "Left Shoulder",
      abbreviation: "LS",
    },
    {
      label: "Head",
      abbreviation: "H",
    },
    {
      label: "Right Shoulder",
      abbreviation: "RS",
    },
  ];

  return (
    <div className="mt-3 grid grid-cols-3 gap-2">
      {items.map((item) => (
        <div
          key={item.abbreviation}
          className="rounded-lg border border-slate-200 bg-white p-2 text-center sm:p-3"
        >
          <div className="text-sm font-black text-[#176ac8]">
            {item.abbreviation}
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-xs">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   PATTERN OVERVIEW
========================================================= */

function PatternOverview() {
  return (
    <Panel
      title="Anatomy of the Head and Shoulders Pattern"
      icon={<ChartCandlestick size={22} />}
      footnote="Synthetic market data illustrating the conventional pattern structure. The chart does not represent historical prices of a specific financial instrument."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        <StatCard
          label="Left Shoulder"
          value="LS"
          description="First Peak"
        />

        <StatCard
          label="Head"
          value="H"
          description="Highest Peak"
          color="gold"
        />

        <StatCard
          label="Right Shoulder"
          value="RS"
          description="Third Peak"
        />
      </div>

      <PatternChart
        candles={STANDARD_CANDLES}
        neckline={HORIZONTAL_NECKLINE}
        markers={[
          ...STANDARD_MARKERS,
          {
            index: 20,
            value: 99,
            label: "Break",
            position: "below",
            color: "#dc2626",
          },
        ]}
        height={290}
        ariaLabel="Bearish head and shoulders candlestick pattern with a neckline breakdown"
      />

      <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[10px] text-slate-500 sm:text-xs">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
          Bullish Candle
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-red-600" />
          Bearish Candle
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-5 bg-[#c29a40]" />
          Neckline
        </span>
      </div>
    </Panel>
  );
}

/* =========================================================
   FORMATION STAGES
========================================================= */

function PatternFormation() {
  const stages = [
    {
      title: "Prior Uptrend",

      description:
        "Price establishes a series of higher highs and higher lows.",

      icon: TrendingUp,
    },
    {
      title: "Left Shoulder",

      description:
        "Price forms an initial peak followed by a corrective decline.",

      icon: Activity,
    },
    {
      title: "Head",

      description:
        "A subsequent rally creates a higher peak above the left shoulder.",

      icon: Target,
    },
    {
      title: "Right Shoulder",

      description:
        "Price rallies again but fails to exceed the head.",

      icon: Gauge,
    },
    {
      title: "Neckline Breakdown",

      description:
        "Price moves below support, completing the conventional formation.",

      icon: TrendingDown,
    },
  ];

  return (
    <Panel
      title="Five Stages of Head and Shoulders Formation"
      icon={<Layers3 size={22} />}
    >
      <div className="space-y-2.5">
        {stages.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <div
              key={stage.title}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:gap-4 sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-sm font-black text-[#e1b95c] sm:h-11 sm:w-11">
                {index + 1}
              </span>

              <div className="min-w-0 flex-1">
                <h4 className="!m-0 text-xs font-black text-[#102747] sm:text-sm">
                  {stage.title}
                </h4>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
                  {stage.description}
                </div>
              </div>

              <Icon
                size={22}
                className="hidden shrink-0 text-[#176ac8] sm:block"
              />
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   STANDARD VS INVERSE PATTERN
========================================================= */

function PatternComparison() {
  return (
    <Panel
      title="Standard vs. Inverse Head and Shoulders"
      icon={<Scale size={22} />}
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-red-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <TrendingDown
              size={22}
              className="shrink-0 text-red-600"
            />

            <div>
              <h4 className="!m-0 text-sm font-black text-red-700">
                Head and Shoulders Top
              </h4>

              <div className="mt-1 text-[11px] text-slate-500">
                Bearish Reversal Pattern
              </div>
            </div>
          </div>

          <PatternChart
            candles={STANDARD_CANDLES}
            neckline={HORIZONTAL_NECKLINE}
            markers={STANDARD_MARKERS}
            height={260}
            ariaLabel="Standard bearish head and shoulders reversal pattern"
          />

          <div className="mt-3 rounded-lg bg-red-50 p-3 text-[11px] leading-6 text-red-800">
            Forms after an uptrend and is
            conventionally completed when
            price breaks below the neckline.
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp
              size={22}
              className="shrink-0 text-emerald-600"
            />

            <div>
              <h4 className="!m-0 text-sm font-black text-emerald-700">
                Inverse Head and Shoulders
              </h4>

              <div className="mt-1 text-[11px] text-slate-500">
                Bullish Reversal Pattern
              </div>
            </div>
          </div>

          <PatternChart
            candles={INVERSE_CANDLES}
            neckline={HORIZONTAL_NECKLINE}
            markers={INVERSE_MARKERS}
            height={260}
            ariaLabel="Inverse head and shoulders bullish reversal pattern"
          />

          <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-[11px] leading-6 text-emerald-800">
            Forms after a downtrend and is
            conventionally completed when
            price breaks above the neckline.
          </div>
        </div>
      </div>

      <PatternLegend />

      <div className="mt-4">
        <DataTable
          headers={[
            "Feature",
            "Standard Pattern",
            "Inverse Pattern",
          ]}
          rows={[
            [
              "Prior Trend",
              "Uptrend",
              "Downtrend",
            ],
            [
              "Structure",
              "Three Peaks",
              "Three Troughs",
            ],
            [
              "Head",
              "Highest Peak",
              "Lowest Trough",
            ],
            [
              "Neckline",
              "Support",
              "Resistance",
            ],
            [
              "Completion",
              "Downward Break",
              "Upward Break",
            ],
            [
              "Potential Signal",
              "Bearish Reversal",
              "Bullish Reversal",
            ],
          ]}
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   PATTERN CONFIRMATION
========================================================= */

function ConfirmationComparison() {
  const examples = [
    {
      title: "Potential Pattern",

      candles:
        STANDARD_CANDLES.slice(0, 20),

      confirmed: false,

      description:
        "The three peaks have formed, but price has not yet closed below the neckline.",
    },
    {
      title: "Completed Pattern",

      candles:
        STANDARD_CANDLES.slice(0, 22),

      confirmed: true,

      description:
        "Price has closed below the neckline according to the confirmation criterion used in this example.",
    },
  ];

  return (
    <Panel
      title="Potential vs. Confirmed Head and Shoulders"
      icon={<CheckCircle2 size={22} />}
      footnote="A candle close beyond the neckline is used as a confirmation criterion in this illustration. It does not guarantee subsequent trend continuation."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="mb-3 flex items-center gap-2">
              {item.confirmed ? (
                <CheckCircle2
                  size={19}
                  className="shrink-0 text-emerald-600"
                />
              ) : (
                <Clock3
                  size={19}
                  className="shrink-0 text-amber-600"
                />
              )}

              <h4 className="!m-0 text-xs font-black text-[#102747] sm:text-sm">
                {item.title}
              </h4>
            </div>

            <PatternChart
              candles={item.candles}
              neckline={HORIZONTAL_NECKLINE}
              markers={STANDARD_MARKERS}
              height={250}
              ariaLabel={item.title}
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
   NECKLINE TYPES
========================================================= */

function NecklineTypes() {
  const types = [
    {
      title: "Horizontal Neckline",

      points:
        "10,106 28,77 48,46 70,78 95,16 120,78 144,46 164,78 184,111",

      startY: 78,
      endY: 78,

      description:
        "The two reaction lows form at approximately the same price level.",
    },
    {
      title: "Ascending Neckline",

      points:
        "10,116 29,87 48,50 70,91 95,15 120,70 144,35 164,65 184,105",

      startY: 91,
      endY: 43.12,

      description:
        "The second reaction low is higher than the first.",
    },
    {
      title: "Descending Neckline",

      points:
        "10,108 29,77 48,35 70,62 95,15 120,80 144,49 164,101 184,127",

      startY: 62,
      endY: 103.04,

      description:
        "The second reaction low is lower than the first.",
    },
  ];

  return (
    <Panel
      title="The Three Main Neckline Configurations"
      icon={<Activity size={22} />}
      footnote="Horizontal and sloping necklines also occur in inverse head and shoulders patterns, where the line connects the reaction highs between the three troughs."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {types.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <svg
              viewBox="0 0 194 140"
              role="img"
              aria-label={item.title}
              className="block h-auto w-full rounded-lg bg-[#f4f7fa]"
            >
              {[30, 60, 90, 120].map((y) => (
                <line
                  key={y}
                  x1={8}
                  x2={188}
                  y1={y}
                  y2={y}
                  stroke="#dce5ed"
                />
              ))}

              <polyline
                points={item.points}
                fill="none"
                stroke="#176ac8"
                strokeWidth={2.4}
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              <line
                x1={70}
                x2={184}
                y1={item.startY}
                y2={item.endY}
                stroke="#c29a40"
                strokeWidth={2}
                strokeDasharray="5 3"
              />
            </svg>

            <h4 className="!mb-0 !mt-3 text-center text-xs font-black text-[#102747] sm:text-sm">
              {item.title}
            </h4>

            <div className="mt-2 text-[11px] leading-6 text-slate-600">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE TARGET EXAMPLES
========================================================= */

function PriceTargetExample({
  inverse = false,
}: {
  inverse?: boolean;
}) {
  const convert = (value: number) =>
    1.09 + (value - 100) * 0.0005;

  const candles = transformCandles(
    inverse
      ? INVERSE_CANDLES
      : STANDARD_CANDLES,
    convert
  );

  const head =
    inverse ? 1.08 : 1.1;

  const target =
    inverse ? 1.1 : 1.08;

  const markers = (
    inverse
      ? INVERSE_MARKERS
      : STANDARD_MARKERS
  ).map((item) => ({
    ...item,
    value: convert(item.value),
  }));

  return (
    <Panel
      title={
        inverse
          ? "Inverse Head and Shoulders Price Target"
          : "Head and Shoulders Price Target"
      }
      icon={<Target size={22} />}
      footnote="Hypothetical EUR/USD example using a horizontal neckline. The measured move represents a theoretical objective rather than a guaranteed price forecast."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        <StatCard
          label="Head Level"
          value={head.toFixed(4)}
        />

        <StatCard
          label="Neckline"
          value="1.0900"
          color="gold"
        />

        <StatCard
          label="Price Target"
          value={target.toFixed(4)}
          color={
            inverse ? "green" : "red"
          }
        />
      </div>

      <PatternChart
        candles={candles}
        neckline={{
          ...HORIZONTAL_NECKLINE,
          startValue: 1.09,
          endValue: 1.09,
        }}
        markers={markers}
        levels={[
          {
            value: head,
            label: "Head Level",
            color: "#64748b",
          },
          {
            value: target,
            label: "Target",
            color:
              inverse
                ? "#16a34a"
                : "#dc2626",
          },
        ]}
        decimals={4}
        height={300}
        ariaLabel="Measured move price target calculation for a head and shoulders pattern"
      />

      <div className="mt-3 grid grid-cols-2 gap-2">
        <StatCard
          label="Pattern Height"
          value="100 Pips"
          description="Vertical Distance"
          color="blue"
        />

        <StatCard
          label="Target Direction"
          value={
            inverse ? "Bullish" : "Bearish"
          }
          description="Measured Move"
          color={
            inverse ? "green" : "red"
          }
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   SLOPING NECKLINE TARGET
========================================================= */

function SlopingTargetExample() {
  const y = (value: number) =>
    44 + (115 - value) * 5;

  return (
    <Panel
      title="Calculating a Target With a Sloping Neckline"
      icon={<Calculator size={22} />}
      footnote="The vertical pattern height is measured at the head's position in time, then projected from the actual neckline break level."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-4">
        <svg
          viewBox="0 0 460 245"
          role="img"
          aria-label="Price target calculation using an ascending neckline"
          className="block h-auto w-full"
        >
          {[115, 102, 100, 87, 80].map(
            (value) => (
              <line
                key={value}
                x1={20}
                x2={400}
                y1={y(value)}
                y2={y(value)}
                stroke="#e7edf3"
              />
            )
          )}

          <polyline
            points={[
              `20,${y(82)}`,
              `55,${y(91)}`,
              `90,${y(108)}`,
              `112,${y(98.8)}`,
              `180,${y(115)}`,
              `224,${y(100.78)}`,
              `259,${y(109)}`,
              `292,${y(102)}`,
              `325,${y(91)}`,
              `380,${y(87)}`,
            ].join(" ")}
            fill="none"
            stroke="#176ac8"
            strokeWidth={3}
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <line
            x1={112}
            x2={292}
            y1={y(98.8)}
            y2={y(102)}
            stroke="#c29a40"
            strokeWidth={2}
            strokeDasharray="5 4"
          />

          <line
            x1={180}
            x2={180}
            y1={y(115)}
            y2={y(100)}
            stroke="#98731c"
            strokeWidth={2}
          />

          <text
            x={190}
            y={y(107)}
            fontSize={12}
            fontWeight={700}
            fill="#98731c"
          >
            Height = 15
          </text>

          <line
            x1={292}
            x2={292}
            y1={y(102)}
            y2={y(87)}
            stroke="#dc2626"
            strokeWidth={2}
            strokeDasharray="4 3"
          />

          <line
            x1={292}
            x2={420}
            y1={y(87)}
            y2={y(87)}
            stroke="#dc2626"
            strokeDasharray="5 4"
          />

          <circle
            cx={292}
            cy={y(102)}
            r={4}
            fill="#dc2626"
          />

          <text
            x={180}
            y={y(115) - 12}
            fontSize={12}
            textAnchor="middle"
            fontWeight={700}
            fill="#102747"
          >
            Head: 115
          </text>

          <text
            x={188}
            y={y(100) + 15}
            fontSize={10}
            fill="#98731c"
          >
            100
          </text>

          <text
            x={300}
            y={y(102) - 9}
            fontSize={11}
            fontWeight={700}
            fill="#102747"
          >
            Break: 102
          </text>

          <text
            x={300}
            y={y(87) + 16}
            fontSize={11}
            fontWeight={700}
            fill="#dc2626"
          >
            Target: 87
          </text>
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatCard
          label="Head Level"
          value="115"
        />

        <StatCard
          label="Neckline at Head"
          value="100"
          color="gold"
        />

        <StatCard
          label="Break Level"
          value="102"
          color="blue"
        />

        <StatCard
          label="Price Target"
          value="87"
          color="red"
        />
      </div>

      <FormulaBox
        title="Measured Move Calculation"
        formula="102 − (115 − 100)"
        example="87"
      />
    </Panel>
  );
}

/* =========================================================
   ENTRY METHODS
========================================================= */

function EntryMethods() {
  const methods = [
    {
      title: "Anticipation Entry",

      label: "Before Confirmation",

      candles: STANDARD_CANDLES,

      marker: {
        index: 18,
        value: 106,
        label: "Entry",
        position: "below" as const,
        color: "#176ac8",
      },

      advantage:
        "Potentially provides an earlier entry price.",

      risk:
        "The existing uptrend may continue without the pattern completing.",
    },
    {
      title: "Breakout Entry",

      label: "After Confirmation",

      candles: STANDARD_CANDLES,

      marker: {
        index: 20,
        value: 99,
        label: "Entry",
        position: "below" as const,
        color: "#176ac8",
      },

      advantage:
        "Provides additional price confirmation beyond the neckline.",

      risk:
        "Price may reverse after the initial breakdown.",
    },
    {
      title: "Retest Entry",

      label: "Neckline Retest",

      candles: RETEST_CANDLES,

      marker: {
        index: 22,
        value: 99,
        label: "Retest",
        position: "below" as const,
        color: "#176ac8",
      },

      advantage:
        "Allows analysis of price behavior around the broken neckline.",

      risk:
        "The market may continue moving without returning to the neckline.",
    },
  ];

  return (
    <Panel
      title="Comparing Head and Shoulders Entry Methods"
      icon={<ChartCandlestick size={22} />}
      footnote="These illustrations describe hypothetical analytical approaches. They are not trading signals or evidence of strategy performance."
    >
      <div className="grid gap-3">
        {methods.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="!m-0 text-sm font-black text-[#102747]">
                {item.title}
              </h4>

              <span className="rounded-md bg-[#edf4fc] px-2 py-1 text-[10px] font-bold text-[#176ac8]">
                {item.label}
              </span>
            </div>

            <PatternChart
              candles={item.candles}
              neckline={HORIZONTAL_NECKLINE}
              markers={[
                ...STANDARD_MARKERS,
                item.marker,
              ]}
              height={245}
              ariaLabel={item.title}
            />

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg bg-emerald-50 p-3">
                <div className="mb-1 text-xs font-black text-emerald-700">
                  Potential Advantage
                </div>

                <div className="text-[11px] leading-6 text-emerald-800">
                  {item.advantage}
                </div>
              </div>

              <div className="rounded-lg bg-red-50 p-3">
                <div className="mb-1 text-xs font-black text-red-700">
                  Risk
                </div>

                <div className="text-[11px] leading-6 text-red-800">
                  {item.risk}
                </div>
              </div>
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
          Forex Brokers With Technical Analysis Platforms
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

                  Trading and Technical Analysis Platforms
                </div>

                <div className="mt-1 hidden text-[11px] leading-5 text-slate-500 xl:block">
                  Charting tools, indicators and trading accounts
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
        Broker Alarab database.
        This selection does not represent
        a ranking of trading results using
        the head and shoulders pattern.
        Platforms, accounts and services vary
        by legal entity and country of residence.
        Broker Alarab may receive compensation
        through referral links.
      </div>
    </div>
  );
}

/* =========================================================
   RISK AND REWARD EXAMPLE
========================================================= */

function RiskRewardExample() {
  const convert = (value: number) =>
    1.09 + (value - 100) * 0.0005;

  const candles = transformCandles(
    STANDARD_CANDLES,
    convert
  );

  const markers = STANDARD_MARKERS.map(
    (item) => ({
      ...item,
      value: convert(item.value),
    })
  );

  return (
    <Panel
      title="Head and Shoulders Stop Loss and Reward-to-Risk Example"
      icon={<ShieldCheck size={22} />}
      footnote="Hypothetical EUR/USD short-position example. Calculations exclude spreads, commissions and slippage. Actual losses may exceed planned risk."
    >
      <div className="mb-3 grid grid-cols-3 gap-2">
        <StatCard
          label="Hypothetical Entry"
          value="1.0895"
          color="blue"
        />

        <StatCard
          label="Assumed Stop Loss"
          value="1.0965"
          color="red"
        />

        <StatCard
          label="Price Target"
          value="1.0800"
          color="green"
        />
      </div>

      <PatternChart
        candles={candles}
        neckline={{
          ...HORIZONTAL_NECKLINE,
          startValue: 1.09,
          endValue: 1.09,
        }}
        markers={[
          ...markers,
          {
            index: 20,
            value: 1.0895,
            label: "Entry",
            color: "#176ac8",
            position: "below",
          },
        ]}
        levels={[
          {
            value: 1.0965,
            color: "#dc2626",
            label: "Stop Loss",
          },
          {
            value: 1.0895,
            color: "#176ac8",
            label: "Entry",
          },
          {
            value: 1.08,
            color: "#16a34a",
            label: "Target",
          },
        ]}
        decimals={4}
        height={300}
        ariaLabel="Head and shoulders pattern with hypothetical entry, stop loss and target levels"
      />

      <div className="mt-3 space-y-4 rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">
              Planned Price Risk
            </span>

            <NumberValue color="red">
              70 Pips
            </NumberValue>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-red-500"
              style={{
                width: `${(70 / 95) * 100}%`,
              }}
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">
              Potential Reward
            </span>

            <NumberValue color="green">
              95 Pips
            </NumberValue>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-full rounded-full bg-emerald-500" />
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">
          <div className="text-xs font-bold text-[#176ac8]">
            Potential Reward-to-Risk Ratio
          </div>

          <div
            dir="ltr"
            className="mt-2 text-2xl font-black text-[#102747]"
          >
            {(95 / 70).toFixed(2)} : 1
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            Reward / Risk
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET EXAMPLES
========================================================= */

function MarketExamples() {
  const examples = [
    {
      title: "Head and Shoulders in Forex",

      symbol: "EUR/USD",

      icon: Globe2,

      candles: transformCandles(
        STANDARD_CANDLES,
        (value) =>
          1.09 + (value - 100) * 0.0005
      ),

      neckline: 1.09,
      head: 1.1,
      target: 1.08,
      decimals: 4,
      inverse: false,

      description:
        "A hypothetical bearish pattern with a measured height of 100 pips.",
    },
    {
      title: "Inverse Head and Shoulders in Gold",

      symbol: "XAU/USD",

      icon: Coins,

      candles: transformCandles(
        INVERSE_CANDLES,
        (value) =>
          2650 + (value - 100) * 2.5
      ),

      neckline: 2650,
      head: 2600,
      target: 2700,
      decimals: 0,
      inverse: true,

      description:
        "A hypothetical bullish reversal pattern with a height of $50 per ounce.",
    },
    {
      title: "Head and Shoulders in Stocks",

      symbol: "Stock",

      icon: Building2,

      candles: transformCandles(
        STANDARD_CANDLES,
        (value) =>
          150 + (value - 100) * 0.75
      ),

      neckline: 150,
      head: 165,
      target: 135,
      decimals: 0,
      inverse: false,

      description:
        "An illustrative bearish stock pattern with a measured height of $15.",
    },
  ];

  return (
    <Panel
      title="Head and Shoulders Examples Across Financial Markets"
      icon={<BarChart3 size={22} />}
      footnote="All prices and charts are hypothetical and provided for educational purposes. They do not represent live market prices or actual trading results."
    >
      <div className="space-y-3">
        {examples.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.symbol}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={21} />
                </span>

                <div className="min-w-0">
                  <h4 className="!m-0 text-xs font-black text-[#102747] sm:text-sm">
                    {item.title}
                  </h4>

                  <div className="text-[11px] font-bold text-slate-500">
                    {item.symbol}
                  </div>
                </div>
              </div>

              <PatternChart
                candles={item.candles}
                neckline={{
                  ...HORIZONTAL_NECKLINE,
                  startValue: item.neckline,
                  endValue: item.neckline,
                }}
                levels={[
                  {
                    value: item.head,
                    color: "#64748b",
                    label: "Head",
                  },
                  {
                    value: item.target,
                    color: item.inverse
                      ? "#16a34a"
                      : "#dc2626",
                    label: "Target",
                  },
                ]}
                decimals={item.decimals}
                height={270}
                ariaLabel={item.title}
              />

              <div className="mt-3 grid grid-cols-3 gap-2">
                <StatCard
                  label="Head"
                  value={item.head.toFixed(
                    item.decimals
                  )}
                />

                <StatCard
                  label="Neckline"
                  value={item.neckline.toFixed(
                    item.decimals
                  )}
                  color="gold"
                />

                <StatCard
                  label="Target"
                  value={item.target.toFixed(
                    item.decimals
                  )}
                  color={
                    item.inverse
                      ? "green"
                      : "red"
                  }
                />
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
   FAILED PATTERN
========================================================= */

function FailedPatternComparison() {
  return (
    <Panel
      title="Successful Continuation vs. Failed Head and Shoulders"
      icon={<AlertTriangle size={22} />}
      footnote="These charts illustrate alternative hypothetical outcomes following a neckline breakdown. The eventual outcome cannot be known in advance."
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2
              size={19}
              className="text-emerald-600"
            />

            <h4 className="!m-0 text-sm font-black text-[#102747]">
              Continuation After the Breakdown
            </h4>
          </div>

          <PatternChart
            candles={STANDARD_CANDLES}
            neckline={HORIZONTAL_NECKLINE}
            markers={STANDARD_MARKERS}
            levels={[
              {
                value: 80,
                label: "Target",
                color: "#dc2626",
              },
            ]}
            height={260}
            ariaLabel="Bearish price continuation after a neckline breakdown"
          />

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            Price continues declining toward
            the theoretical measured target.
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2">
            <AlertTriangle
              size={19}
              className="text-red-600"
            />

            <h4 className="!m-0 text-sm font-black text-[#102747]">
              False Breakdown and Pattern Failure
            </h4>
          </div>

          <PatternChart
            candles={FAILED_CANDLES}
            neckline={HORIZONTAL_NECKLINE}
            markers={[
              ...STANDARD_MARKERS,
              {
                index: 20,
                value: 98,
                label: "False Break",
                position: "below",
                color: "#dc2626",
              },
            ]}
            height={260}
            ariaLabel="Failed head and shoulders pattern followed by renewed bullish momentum"
          />

          <div className="mt-3 text-[11px] leading-6 text-slate-600">
            Price recovers above the neckline
            and eventually exceeds the head.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TECHNICAL INDICATORS
========================================================= */

function IndicatorComparison() {
  const indicators = [
    {
      name: "MACD",

      subtitle: "Momentum",

      icon: Activity,

      description:
        "Examines changes in momentum and potential divergence between price and the indicator.",

      href: LINKS.macd,
    },
    {
      name: "RSI",

      subtitle: "Relative Strength Index",

      icon: Gauge,

      description:
        "Measures relative momentum and potential divergence around the pattern's peaks or troughs.",
    },
    {
      name: "ATR",

      subtitle: "Average True Range",

      icon: ChartCandlestick,

      description:
        "Measures volatility and provides context for price distances around the formation.",

      href: LINKS.atr,
    },
    {
      name: "Trading Volume",

      subtitle: "Market Participation",

      icon: BarChart3,

      description:
        "Examines trading activity during pattern formation and neckline breakouts.",
    },
    {
      name: "Moving Averages",

      subtitle: "Trend Context",

      icon: TrendingUp,

      description:
        "Provides additional context about the preceding trend and broader price direction.",
    },
    {
      name: "Fibonacci Levels",

      subtitle: "Retracement Analysis",

      icon: Layers3,

      description:
        "Examines potential retracement levels without treating them as mandatory pattern requirements.",

      href: LINKS.fibonacci,
    },
  ];

  return (
    <Panel
      title="Technical Analysis Tools Used Alongside the Pattern"
      icon={<Layers3 size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2 lg:gap-3">
        {indicators.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <div className="min-w-0">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="block text-xs font-black !text-[#102747] !no-underline hover:!text-[#176ac8] sm:text-sm"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <div className="text-xs font-black text-[#102747] sm:text-sm">
                      {item.name}
                    </div>
                  )}

                  <div className="text-[10px] text-slate-500">
                    {item.subtitle}
                  </div>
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
   HEAD AND SHOULDERS VS TRIPLE TOP
========================================================= */

function TripleTopComparison() {
  const examples = [
    {
      title: "Head and Shoulders",

      points:
        "8,125 30,96 52,82 70,40 95,90 125,15 155,90 182,40 205,90 230,125",

      description:
        "The middle peak is higher than the two surrounding peaks.",
    },
    {
      title: "Triple Top",

      points:
        "8,125 30,96 52,82 70,40 95,90 125,38 155,90 182,41 205,90 230,125",

      description:
        "Three peaks develop at approximately the same price level.",
    },
  ];

  return (
    <Panel
      title="Head and Shoulders vs. Triple Top"
      icon={<Scale size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {examples.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <svg
              viewBox="0 0 240 140"
              role="img"
              aria-label={item.title}
              className="block h-auto w-full rounded-lg bg-[#f4f7fa]"
            >
              <line
                x1={90}
                x2={235}
                y1={90}
                y2={90}
                stroke="#c29a40"
                strokeWidth={2}
                strokeDasharray="5 4"
              />

              <polyline
                points={item.points}
                stroke="#176ac8"
                strokeWidth={2.7}
                strokeLinejoin="round"
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            <div className="mt-3 text-center text-[11px] font-black text-[#102747] sm:text-sm">
              {item.title}
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-xs">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   TOOLS AND RELATED LINKS
========================================================= */

function CalculatorLinks() {
  const tools = [
    {
      title: "Risk Management Calculator",

      description:
        "Estimate financial exposure using a hypothetical stop distance.",

      icon: ShieldCheck,

      href: LINKS.riskCalculator,
    },
    {
      title: "Lot Size Calculator",

      description:
        "Understand the relationship between position size and risk.",

      icon: Scale,

      href: LINKS.lotCalculator,
    },
    {
      title: "Pip Value Calculator",

      description:
        "Calculate the monetary value of price movements.",

      icon: Calculator,

      href: LINKS.pipCalculator,
    },
    {
      title: "Profit and Loss Calculator",

      description:
        "Explore hypothetical financial outcomes for trading positions.",

      icon: Activity,

      href: LINKS.profitCalculator,
    },
  ];

  return (
    <Panel
      title="Trading Calculators for Risk and Position Analysis"
      icon={<Calculator size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {tools.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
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

function RelatedLinks() {
  const articles = [
    {
      title: "MACD Indicator Explained",

      description:
        "Understanding momentum and potential trend changes.",

      href: LINKS.macd,

      icon: Activity,
    },
    {
      title: "ATR Indicator Explained",

      description:
        "Measuring market volatility and true range.",

      href: LINKS.atr,

      icon: Gauge,
    },
    {
      title: "Fibonacci Trading Levels",

      description:
        "Understanding retracements and technical price levels.",

      href: LINKS.fibonacci,

      icon: Layers3,
    },
    {
      title: "Price Gaps in Trading",

      description:
        "Analyzing price gaps and their impact on order execution.",

      href: LINKS.gaps,

      icon: ChartCandlestick,
    },
  ];

  return (
    <Panel
      title="Related Technical Analysis Guides"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {articles.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={19} />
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

export default async function HeadAndShouldersEnglishPage() {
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
            The{" "}
            <Strong>
              head and shoulders pattern
            </Strong>{" "}
            is one of the most widely
            recognized reversal formations
            in technical analysis. Traders
            use it to examine whether an
            existing uptrend may be losing
            momentum and developing into
            a potential downward reversal.
          </Paragraph>

          <Paragraph>
            The conventional pattern
            consists of three price peaks.
            The middle peak, known as
            the head, is higher than
            the two surrounding peaks,
            known as the left and
            right shoulders.
          </Paragraph>

          <Paragraph>
            A reversed version, called
            the inverse head and shoulders
            pattern, generally develops
            after a downtrend and may
            indicate a potential bullish
            reversal.
          </Paragraph>

          <Paragraph>
            In this comprehensive guide,
            Broker Alarab explains how
            both patterns form, their
            confirmation criteria,
            neckline construction,
            price target calculations
            and trading risks, with
            practical examples from
            forex, gold and stock markets.
          </Paragraph>

          <PatternOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-head-and-shoulders"
        eyebrow="Chart Pattern Fundamentals"
        title="What Is a Head and Shoulders Pattern in Trading?"
      >
        <Paragraph>
          The head and shoulders is
          a reversal chart pattern
          used in technical analysis
          to identify a potential
          change in the direction
          of an existing market trend.
        </Paragraph>

        <Paragraph>
          In its conventional bearish
          form, the pattern develops
          after an uptrend as the
          sequence of higher highs
          and higher lows begins
          to weaken.
        </Paragraph>

        <SubHeading>
          What Are the Main Components of the Pattern?
        </SubHeading>

        <Panel
          title="The Four Main Components"
          icon={<Layers3 size={21} />}
        >
          <DataTable
            headers={[
              "Component",
              "Role in the Pattern",
            ]}
            rows={[
              [
                <Strong key="ls">
                  Left Shoulder
                </Strong>,

                "The initial peak followed by a corrective decline.",
              ],
              [
                <Strong key="head">
                  Head
                </Strong>,

                "The central and highest peak of the formation.",
              ],
              [
                <Strong key="rs">
                  Right Shoulder
                </Strong>,

                "The third peak, which remains below the head.",
              ],
              [
                <Strong key="neckline">
                  Neckline
                </Strong>,

                "The line connecting the two reaction lows between the peaks.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          The neckline is a particularly
          important component because
          it represents the support
          structure within a standard
          head and shoulders pattern.
          In an inverse formation, it
          represents resistance instead.
        </Paragraph>

        <Note
          title="Three Peaks Alone Do Not Confirm a Reversal"
          tone="blue"
        >
          A price formation resembling
          a head and shoulders pattern
          does not establish that the
          previous trend has reversed.
          A neckline breakdown is
          an important part of conventional
          pattern confirmation.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="pattern-formation"
        eyebrow="Price Action and Market Structure"
        title="How Does the Head and Shoulders Pattern Form?"
      >
        <Paragraph>
          The formation can be interpreted
          as a potential change in the
          balance between buying and
          selling pressure. Each stage
          provides information about
          the market's evolving price
          structure.
        </Paragraph>

        <PatternFormation />

        <SubHeading>
          Stage 1: The Prior Uptrend
        </SubHeading>

        <Paragraph>
          A conventional head and
          shoulders pattern begins
          after an existing uptrend,
          typically characterized by
          higher highs and higher lows.
          The preceding trend provides
          the context for a potential
          reversal.
        </Paragraph>

        <SubHeading>
          Stage 2: The Left Shoulder
        </SubHeading>

        <Paragraph>
          Price advances to an initial
          peak before experiencing a
          corrective decline.
          This produces the left
          shoulder and establishes the
          first reaction low used
          to construct the neckline.
        </Paragraph>

        <SubHeading>
          Stage 3: The Head
        </SubHeading>

        <Paragraph>
          Buying pressure drives price
          above the previous peak,
          forming the highest point
          of the structure.
          A subsequent decline
          establishes the second
          reaction low.
        </Paragraph>

        <SubHeading>
          Stage 4: The Right Shoulder
        </SubHeading>

        <Paragraph>
          Price attempts another rally
          but fails to exceed the
          high established by the head.
          The resulting lower peak
          may indicate weakening
          bullish momentum.
        </Paragraph>

        <Paragraph>
          However, the lower peak alone
          does not establish that the
          uptrend has ended.
          The developing formation
          remains incomplete at this stage.
        </Paragraph>

        <SubHeading>
          Stage 5: The Neckline Breakdown
        </SubHeading>

        <Paragraph>
          Price returns toward the
          neckline. A break below this
          support structure completes
          the conventional pattern
          and creates a technical
          hypothesis of a potential
          bearish reversal.
        </Paragraph>

        <Paragraph>
          Subsequent price action
          determines whether the
          breakdown develops into
          a sustained downward move
          or proves unsuccessful.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="inverse-head-and-shoulders"
        eyebrow="Bullish Reversal Patterns"
        title="What Is an Inverse Head and Shoulders Pattern?"
      >
        <Paragraph>
          The inverse head and shoulders
          pattern, also known as a head
          and shoulders bottom, is the
          opposite of the conventional
          bearish formation.
        </Paragraph>

        <Paragraph>
          It typically develops after
          a downtrend and consists
          of three troughs, with the
          middle trough lower than
          the two surrounding troughs.
        </Paragraph>

        <PatternComparison />

        <SubHeading>
          How Does an Inverse Head and Shoulders Form?
        </SubHeading>

        <Paragraph>
          Price initially declines to
          form the left shoulder
          before rebounding to a
          reaction high.
        </Paragraph>

        <Paragraph>
          A subsequent decline creates
          a lower trough, known as
          the head. Price then rebounds
          again, establishing the
          second reaction high used
          to construct the neckline.
        </Paragraph>

        <Paragraph>
          The right shoulder develops
          when price declines without
          falling below the head.
          This may reflect a weakening
          of the previous downward trend.
        </Paragraph>

        <Paragraph>
          Connecting the two reaction
          highs creates the neckline.
          The conventional inverse
          formation is completed when
          price breaks above this
          resistance structure.
        </Paragraph>

        <Note
          title="A Bullish Breakout Is Not Guaranteed to Continue"
          tone="blue"
        >
          An inverse head and shoulders
          pattern can fail if price
          returns below the neckline
          or resumes its preceding
          downtrend. Breakout confirmation
          does not eliminate reversal risk.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="pattern-confirmation"
        eyebrow="Pattern Recognition Rules"
        title="Head and Shoulders Pattern Rules and Confirmation"
      >
        <Paragraph>
          Recognizing the visual shape
          of a chart pattern is only
          one part of technical analysis.
          The surrounding trend,
          reaction levels and
          completion criteria are also
          important when interpreting
          a head and shoulders formation.
        </Paragraph>

        <Panel
          title="Basic Head and Shoulders Recognition Criteria"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              "An identifiable preceding trend.",
              "Three recognizable peaks or troughs.",
              "A head clearly distinguished from both shoulders.",
              "Two reaction points for constructing the neckline.",
              "A right shoulder that does not exceed the head in the reversal direction.",
              "A neckline break consistent with the pattern type.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-3 text-[11px] font-bold leading-6 text-[#102747] sm:text-xs"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-emerald-600"
                />

                {item}
              </div>
            ))}
          </div>
        </Panel>

        <ConfirmationComparison />

        <SubHeading>
          Do Both Shoulders Have to Be Equal?
        </SubHeading>

        <Paragraph>
          No. The two shoulders do
          not have to be perfectly
          symmetrical in either
          price or duration.
        </Paragraph>

        <Paragraph>
          Market conditions may create
          differences in the width
          or height of the shoulders.
          The overall relationship
          between the shoulders,
          head and neckline is more
          important than achieving
          an exact geometric shape.
        </Paragraph>

        <Paragraph>
          There is also no mandatory
          Fibonacci ratio that the
          head must satisfy relative
          to the shoulders under the
          classical chart-pattern
          definition.
        </Paragraph>

        <SubHeading>
          Neckline Break vs. Candle-Close Confirmation
        </SubHeading>

        <Paragraph>
          Price may temporarily move
          beyond a neckline during
          the formation of a candle,
          only to return before that
          candle closes.
        </Paragraph>

        <Paragraph>
          Some technical approaches
          therefore use a completed
          candle closing beyond the
          neckline as an additional
          confirmation condition.
        </Paragraph>

        <Paragraph>
          This criterion depends on
          the selected timeframe
          and trading methodology.
          It cannot prevent every
          false breakout.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="neckline-types"
        eyebrow="Support and Resistance"
        title="How to Draw the Head and Shoulders Neckline"
      >
        <Paragraph>
          The neckline is central to
          identifying a completed
          formation and calculating
          its theoretical price target.
          Its position is determined
          by the reaction points
          within the chart pattern.
        </Paragraph>

        <Paragraph>
          In a standard head and
          shoulders formation, the
          neckline connects the two
          reaction lows between
          the left shoulder, head
          and right shoulder.
        </Paragraph>

        <Paragraph>
          In an inverse formation,
          it connects the two reaction
          highs located between the
          three troughs.
        </Paragraph>

        <NecklineTypes />

        <SubHeading>
          Horizontal Neckline
        </SubHeading>

        <Paragraph>
          A horizontal neckline forms
          when its two reaction points
          occur at similar price levels.
          This makes the breakout
          level and conventional
          measured-move calculations
          relatively straightforward.
        </Paragraph>

        <SubHeading>
          Ascending Neckline
        </SubHeading>

        <Paragraph>
          An ascending neckline occurs
          when the second reaction point
          is higher than the first.
          Its price level changes over
          time, meaning the neckline
          beneath the head may differ
          from its level at the actual
          breakout.
        </Paragraph>

        <SubHeading>
          Descending Neckline
        </SubHeading>

        <Paragraph>
          A descending neckline develops
          when the second reaction point
          is lower than the first.
          This configuration can appear
          in conventional and inverse
          head and shoulders formations.
        </Paragraph>

        <Note
          title="A Neckline Does Not Need to Be Horizontal"
          tone="blue"
        >
          The neckline should reflect
          identifiable reaction points
          in the price structure.
          Arbitrarily adjusting the
          line to produce an idealized
          chart pattern can distort
          the analysis.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="price-target"
        eyebrow="Measured Move Calculations"
        title="How to Calculate a Head and Shoulders Price Target"
      >
        <Paragraph>
          The conventional price
          projection for a head and
          shoulders pattern uses a
          measured move based on the
          vertical distance between
          the head and the neckline.
        </Paragraph>

        <SubHeading>
          Standard Head and Shoulders Price Target
        </SubHeading>

        <FormulaBox
          title="Pattern Height"
          formula="Pattern Height = Head High − Neckline at Head"
          example="1.1000 − 1.0900 = 0.0100"
        />

        <FormulaBox
          title="Bearish Price Target"
          formula="Price Target = Break Level − Pattern Height"
          example="1.0900 − 0.0100 = 1.0800"
        />

        <PriceTargetExample />

        <Paragraph>
          In this hypothetical EUR/USD
          example, the pattern height
          is 100 pips. Projecting this
          distance downward from the
          neckline break level gives
          a theoretical price target
          of 1.0800.
        </Paragraph>

        <SubHeading>
          Inverse Head and Shoulders Price Target
        </SubHeading>

        <FormulaBox
          title="Inverse Pattern Height"
          formula="Pattern Height = Neckline at Head − Head Low"
          example="1.0900 − 1.0800 = 0.0100"
        />

        <FormulaBox
          title="Bullish Price Target"
          formula="Price Target = Break Level + Pattern Height"
          example="1.0900 + 0.0100 = 1.1000"
        />

        <PriceTargetExample inverse />

        <Paragraph>
          For an inverse formation,
          the measured height is
          projected upward rather
          than downward from the
          neckline breakout level.
        </Paragraph>

        <SubHeading>
          Calculating the Target With a Sloping Neckline
        </SubHeading>

        <Paragraph>
          A sloping neckline introduces
          an additional consideration:
          its price level beneath or
          above the head may differ
          from its level at the time
          of the breakout.
        </Paragraph>

        <Paragraph>
          One conventional approach
          measures the vertical height
          of the formation at the
          head's position in time
          and projects that distance
          from the actual break level.
        </Paragraph>

        <SlopingTargetExample />

        <Note
          title="A Measured Price Target Is Not a Guaranteed Outcome"
          tone="amber"
        >
          Price can reverse before
          reaching the projected target,
          exceed the target or move
          in the opposite direction.
          Market conditions, intervening
          support and resistance,
          liquidity and unexpected
          developments can influence
          subsequent price movements.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="trading-methods"
        eyebrow="Trading Approaches"
        title="How Traders Use the Head and Shoulders Pattern"
      >
        <Paragraph>
          Trading approaches based on
          the head and shoulders pattern
          differ according to their
          confirmation requirements,
          execution assumptions and
          risk-management criteria.
        </Paragraph>

        <Paragraph>
          Common approaches include
          anticipating the pattern,
          examining the initial
          neckline break and waiting
          for a possible retest.
        </Paragraph>

        <EntryMethods />

        <SubHeading>
          Anticipating Pattern Completion
        </SubHeading>

        <Paragraph>
          An anticipation approach
          identifies potential trading
          opportunities while the
          right shoulder is still
          developing.
        </Paragraph>

        <Paragraph>
          Although this may provide
          an earlier entry price,
          the underlying pattern
          remains unconfirmed.
          Price may resume the preceding
          trend and exceed the head
          before the neckline is broken.
        </Paragraph>

        <SubHeading>
          Trading the Neckline Break
        </SubHeading>

        <Paragraph>
          Breakout-based approaches
          focus on price moving beyond
          the neckline according to
          predefined confirmation
          rules.
        </Paragraph>

        <Paragraph>
          A conventional bearish
          formation involves a downward
          break, while an inverse
          formation involves an
          upward break.
        </Paragraph>

        <Paragraph>
          Rapid price movements,
          market gaps and limited
          liquidity can affect the
          actual execution price,
          causing it to differ from
          the intended entry level.
        </Paragraph>

        <SubHeading>
          Trading a Neckline Retest
        </SubHeading>

        <Paragraph>
          Following a breakout, price
          may return to the neckline
          and test the former support
          or resistance level.
        </Paragraph>

        <Paragraph>
          In a standard head and
          shoulders pattern, former
          support may act as potential
          resistance. In an inverse
          formation, former resistance
          may act as potential support.
        </Paragraph>

        <Paragraph>
          Not every breakout is
          followed by a retest,
          and a return to the neckline
          can also develop into a
          failed breakout rather
          than a continuation.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="trading-brokers"
        eyebrow="Trading Platforms and Charting"
        title="Forex Brokers and Platforms for Chart Pattern Analysis"
      >
        <Paragraph>
          Head and shoulders formations
          can be examined using trading
          platforms that provide
          candlestick charts,
          trendline drawing tools,
          multiple timeframes and
          technical indicators.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <SubHeading>
          What Tools Are Used to Analyze Chart Patterns?
        </SubHeading>

        <div className="my-4 grid grid-cols-2 gap-2 lg:grid-cols-3">
          {[
            "Candlestick charts",
            "Trendline drawing tools",
            "Multiple chart timeframes",
            "Momentum and volatility indicators",
            "Price measurement tools",
            "Trading and risk-management orders",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-[#f4f7fa] p-3 text-[11px] font-bold leading-6 text-[#102747] sm:text-xs"
            >
              <ChartCandlestick
                size={16}
                className="mt-1 shrink-0 text-[#176ac8]"
              />

              {item}
            </div>
          ))}
        </div>

        <Paragraph>
          Platform features, account
          specifications and execution
          arrangements differ between
          brokers. These characteristics
          can be explored through
          our{" "}
          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          Access to advanced charting
          tools and technical indicators
          does not guarantee the
          reliability of individual
          chart patterns or future
          trading results.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="stop-loss-risk-reward"
        eyebrow="Position Risk and Trade Management"
        title="Head and Shoulders Stop Loss and Risk-to-Reward Analysis"
      >
        <Paragraph>
          Identifying a measured price
          target is different from
          evaluating the financial
          risk associated with a
          trading position.
        </Paragraph>

        <Paragraph>
          A formation may have a
          substantial theoretical
          target, but its technical
          invalidation level can also
          be relatively far from
          the assumed entry price.
        </Paragraph>

        <SubHeading>
          Conventional Stop-Loss Reference Levels
        </SubHeading>

        <Panel
          title="Common Stop-Loss Reference Methods"
          icon={<ShieldCheck size={21} />}
        >
          <DataTable
            headers={[
              "Stop Reference",
              "Characteristics",
            ]}
            rows={[
              [
                "Beyond the Right Shoulder",
                "Uses a nearby major peak or trough within the formation.",
              ],
              [
                "Beyond the Head",
                "Provides a wider price distance linked to the pattern's extreme point.",
              ],
              [
                "ATR-Based Distance",
                "Examines available price distances in relation to current volatility.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          In a conventional bearish
          pattern, some trading
          approaches reference a
          stop level above the right
          shoulder, while others
          use a wider level beyond
          the head.
        </Paragraph>

        <Paragraph>
          In an inverse formation,
          corresponding reference
          levels are below the right
          shoulder or head.
          The financial outcome also
          depends on position size
          and actual execution prices.
        </Paragraph>

        <RiskRewardExample />

        <FormulaBox
          title="Reward-to-Risk Calculation"
          formula="Reward / Risk = Potential Reward ÷ Planned Risk"
          example="95 ÷ 70 = 1.36"
        />

        <Paragraph>
          In this example, the
          hypothetical reward is
          approximately 1.36 times
          the planned price risk
          before transaction costs.
        </Paragraph>

        <Paragraph>
          The ratio does not measure
          the probability of reaching
          the target and cannot
          independently establish
          whether a trading approach
          is profitable.
        </Paragraph>

        <CalculatorLinks />

        <Note
          title="A Standard Stop Loss Does Not Guarantee the Exit Price"
          tone="amber"
        >
          <InternalLink href={LINKS.gaps}>
            Price gaps
          </InternalLink>
          {" "}and{" "}
          <InternalLink href={LINKS.slippage}>
            trading slippage
          </InternalLink>
          {" "}can result in execution at
          a different price from the
          specified stop level.
          Actual losses may therefore
          exceed the original risk
          estimate.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="market-examples"
        eyebrow="Practical Market Examples"
        title="Head and Shoulders in Forex, Gold and Stocks"
      >
        <Paragraph>
          The head and shoulders pattern
          can be examined across
          different financial markets
          because its structure is
          based on price action
          and the relationship between
          peaks and troughs.
        </Paragraph>

        <Paragraph>
          Trading hours, liquidity,
          volatility, contract
          specifications and execution
          conditions nevertheless
          vary between instruments.
        </Paragraph>

        <MarketExamples />

        <SubHeading>
          Head and Shoulders in Forex Trading
        </SubHeading>

        <Paragraph>
          The pattern can be identified
          on currency pairs such as
          EUR/USD, GBP/USD and USD/JPY.
          In forex markets, the
          formation's height is
          commonly expressed in pips
          when examining price targets
          and risk distances.
        </Paragraph>

        <Paragraph>
          Differences in price feeds,
          bid-ask spreads and trading
          conditions can influence
          the precise appearance
          of a formation on individual
          trading platforms.
        </Paragraph>

        <SubHeading>
          Head and Shoulders in Gold Trading
        </SubHeading>

        <Paragraph>
          Both standard and inverse
          formations may develop
          on XAU/USD charts.
          Gold's volatility and
          sensitivity to interest
          rate expectations, currency
          movements and global
          developments provide important
          context for analyzing
          these patterns.
        </Paragraph>

        <Paragraph>
          A measured move in the
          price of gold represents
          a change in its quoted
          price per unit.
          The monetary effect on a
          position depends on its
          contract specifications
          and actual position size.
        </Paragraph>

        <SubHeading>
          Head and Shoulders in Stock and Index Markets
        </SubHeading>

        <Paragraph>
          The pattern is also widely
          studied in equity markets
          and stock indices.
          Exchange-traded stocks
          can provide centralized
          trading-volume data that
          assists in evaluating
          market participation around
          a developing formation.
        </Paragraph>

        <Paragraph>
          Company announcements,
          earnings releases and
          opening price gaps may
          alter the structure of
          a potential pattern or
          affect execution around
          its neckline.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="pattern-failure"
        eyebrow="Pattern Reliability and False Breakouts"
        title="Failed Head and Shoulders Patterns and Success Rates"
      >
        <Paragraph>
          Despite its recognition in
          technical analysis, the
          head and shoulders pattern
          does not guarantee a
          reversal or a move toward
          its theoretical price target.
          Both unconfirmed and
          completed patterns can fail.
        </Paragraph>

        <FailedPatternComparison />

        <SubHeading>
          Pattern Failure Before the Neckline Break
        </SubHeading>

        <Paragraph>
          A developing right shoulder
          may initially resemble the
          expected formation.
          However, renewed buying
          pressure can drive price
          above the head before
          a neckline breakdown occurs.
        </Paragraph>

        <Paragraph>
          Under this scenario, the
          conventional bearish
          pattern has not completed,
          and the original reversal
          hypothesis may no longer
          be valid.
        </Paragraph>

        <SubHeading>
          False Neckline Breakouts
        </SubHeading>

        <Paragraph>
          A false breakout occurs
          when price initially moves
          beyond the neckline but
          subsequently returns to
          the preceding trading range
          rather than continuing
          in the expected direction.
        </Paragraph>

        <Paragraph>
          Changes in liquidity,
          unexpected market developments
          and insufficient momentum
          can all contribute to
          unsuccessful breakouts.
        </Paragraph>

        <SubHeading>
          Does Missing the Price Target Mean the Pattern Failed?
        </SubHeading>

        <Paragraph>
          Not necessarily. A formation
          may precede a partial
          trend reversal without
          price reaching the complete
          measured-move objective.
        </Paragraph>

        <Paragraph>
          Whether a pattern is
          classified as successful
          depends on the outcome
          being measured: directional
          change, target achievement
          or a positive financial
          result under specified
          trading rules.
        </Paragraph>

        <SubHeading>
          What Is the Success Rate of Head and Shoulders?
        </SubHeading>

        <Paragraph>
          There is no single success
          rate that applies across
          all assets, timeframes and
          trading methodologies.
        </Paragraph>

        <Paragraph>
          Historical research results
          depend on pattern-recognition
          criteria, entry and exit
          rules, transaction costs
          and the market conditions
          represented in the
          selected data sample.
        </Paragraph>

        <Paragraph>
          Research published in the
          Federal Reserve Bank of
          New York's Staff Reports
          series has examined the
          predictive properties of
          the head and shoulders
          pattern in currency markets
          using algorithmic pattern
          recognition and historical
          exchange-rate data.
        </Paragraph>

        <Paragraph>
          Such research provides
          useful historical context,
          but its results do not
          establish a universal
          success rate or guarantee
          comparable future performance.
        </Paragraph>

        <Note
          title="Win Rate Is Not the Same as Profitability"
          tone="amber"
        >
          Strategy results depend
          on the relationship between
          average gains, average losses,
          transaction costs, trading
          frequency and financial
          exposure, rather than the
          percentage of winning trades
          alone.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="technical-indicators"
        eyebrow="Combining Technical Analysis Tools"
        title="Using Technical Indicators With Head and Shoulders Patterns"
      >
        <Paragraph>
          A head and shoulders pattern
          provides a framework for
          analyzing price structure.
          Other technical tools can
          provide additional context
          about trend direction,
          momentum, volatility and
          market participation.
        </Paragraph>

        <IndicatorComparison />

        <SubHeading>
          Head and Shoulders and the MACD Indicator
        </SubHeading>

        <Paragraph>
          The{" "}
          <InternalLink href={LINKS.macd}>
            MACD indicator
          </InternalLink>
          {" "}can be used to examine
          momentum changes during
          the formation of the head
          and right shoulder.
        </Paragraph>

        <Paragraph>
          Bearish divergence may occur
          when price establishes
          a higher peak while the
          indicator forms a lower
          peak. This reflects a
          difference between price
          behavior and measured
          momentum.
        </Paragraph>

        <Paragraph>
          Divergence is neither a
          mandatory condition of a
          head and shoulders formation
          nor a guarantee of a
          subsequent reversal.
        </Paragraph>

        <SubHeading>
          Using ATR to Analyze Price Volatility
        </SubHeading>

        <Paragraph>
          The{" "}
          <InternalLink href={LINKS.atr}>
            Average True Range (ATR) indicator
          </InternalLink>
          {" "}measures market volatility
          and can provide context
          for price distances around
          the neckline, shoulders
          and head.
        </Paragraph>

        <Paragraph>
          ATR is used in some
          approaches to evaluate
          hypothetical stop distances
          relative to typical price
          fluctuations.
        </Paragraph>

        <Paragraph>
          However, ATR measures
          volatility rather than
          direction and does not
          independently confirm
          a reversal pattern.
        </Paragraph>

        <SubHeading>
          The Role of Trading Volume
        </SubHeading>

        <Paragraph>
          Volume analysis can help
          examine market participation
          during formation of the
          shoulders, head and
          neckline breakout.
        </Paragraph>

        <Paragraph>
          In exchange-traded markets,
          changes in trading volume
          may provide additional
          context about the strength
          of price movements and
          market participation.
        </Paragraph>

        <Paragraph>
          In decentralized spot forex,
          many retail platforms
          display tick volume,
          which counts price updates
          during a specified period
          rather than all currency
          transactions across the
          global market.
        </Paragraph>

        <SubHeading>
          Head and Shoulders vs. Triple Top
        </SubHeading>

        <Paragraph>
          The head and shoulders and
          triple top are both
          reversal chart patterns
          involving three peaks.
        </Paragraph>

        <Paragraph>
          The main structural
          difference is that a head
          and shoulders formation
          contains a distinctly
          higher middle peak,
          while a triple top generally
          consists of three peaks
          near the same price level.
        </Paragraph>

        <TripleTopComparison />

        <SubHeading>
          Common Head and Shoulders Analysis Mistakes
        </SubHeading>

        <Panel
          title="Common Mistakes and Important Considerations"
          icon={<AlertTriangle size={22} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-red-100 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-black text-red-600">
                <AlertTriangle size={19} />
                Common Mistakes
              </div>

              <div className="space-y-2.5">
                {[
                  "Treating every three-peak formation as a head and shoulders.",
                  "Ignoring the preceding trend.",
                  "Drawing the neckline inaccurately.",
                  "Assuming the measured target will always be reached.",
                  "Overlooking false breakout scenarios.",
                  "Relying on unsupported success-rate claims.",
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
                  "Examining the broader trend structure.",
                  "Identifying distinct shoulders and head levels.",
                  "Connecting relevant reaction points.",
                  "Distinguishing potential and completed formations.",
                  "Considering volatility and liquidity.",
                  "Understanding actual financial exposure.",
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
          The financial impact of a
          failed chart pattern can
          become more significant
          when position sizes are
          large relative to the
          available account balance.
          Our guide to the{" "}
          <InternalLink href={LINKS.leverage}>
            risks of high leverage in trading
          </InternalLink>
          {" "}explains how leveraged
          exposure can amplify
          changes in account equity.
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
        title="Frequently Asked Questions About Head and Shoulders Patterns"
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
          All charts, prices and
          calculations in this article
          are hypothetical and provided
          for educational purposes.
          They do not represent actual
          trading results or recommendations
          to buy or sell financial
          instruments. Chart patterns
          do not guarantee trend reversals
          or the achievement of price
          targets. Leveraged forex and
          CFD trading involves a high
          level of risk and may result
          in the loss of capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}