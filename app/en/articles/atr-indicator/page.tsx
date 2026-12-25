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
  Monitor,
  Clock3,
  Scale,
  Layers3,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Star,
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

const SLUG = "atr-indicator";
const CATEGORY = "Trading Education";
const CATEGORY_HREF = "/en/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title:
    "ATR Indicator: How to Measure Market Volatility",

  seoTitle:
    "ATR Indicator: Settings, Formula and Trading Uses",

  shortTitle:
    "ATR Indicator",

  description:
    "Learn how the Average True Range (ATR) indicator works, how to calculate and interpret it, its settings, and its applications in market volatility, stop-loss distances and position sizing.",

  subcategory: CATEGORY,

  articleType: "Technical Analysis Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-25",

  modified: "2026-12-25",

  heroAlt:
    "Average True Range ATR indicator on a financial trading chart showing market volatility and price movement ranges",

  heroCaption:
    "The ATR indicator measures the average true range of price movements, helping traders examine changes in market volatility without indicating price direction.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading:
    "/en/learn-trading",

  macd:
    "/en/articles/macd-indicator",

  fibonacci:
    "/en/articles/fibonacci-trading-levels",

  platforms:
    "/en/articles/mt5-vs-ctrader",

  goldSpread:
    "/en/articles/gold-spread-trading-costs",

  slippage:
    "/en/articles/forex-slippage",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  spread:
    "/en/articles/fixed-vs-variable-spread",

  riskCalculator:
    "/en/tools/risk-calculator",

  lotCalculator:
    "/en/tools/lot-size-calculator",

  pipCalculator:
    "/en/tools/pip-calculator",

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
      "TradingView – Average True Range (ATR)",

    url:
      "https://www.tradingview.com/support/solutions/43000501823-average-true-range-atr/",
  },
  {
    title:
      "Fidelity – Average True Range Calculation",

    url:
      "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/atr",
  },
  {
    title:
      "Fidelity – Average True Range Percent (ATRP)",

    url:
      "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/atrp",
  },
  {
    title:
      "MetaTrader 5 – Average True Range",

    url:
      "https://www.metatrader5.com/en/terminal/help/indicators/oscillators/atr",
  },
  {
    title:
      "cTrader – Average True Range Indicator",

    url:
      "https://help.ctrader.com/indicators/built-in/volatility/average-true-range/",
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
    "ATR Indicator",
    "Average True Range",
    "Market Volatility",
    "Technical Analysis",
    "Volatility Indicators",
    "ATR Stop Loss",
    "Risk Management",
    "Position Sizing",
    "Forex Trading",
    "Gold Trading",
    "Trading Education",
    "Average True Range Percent",
  ],

  keywords: [
    "ATR indicator explained",
    "average true range indicator",
    "how to use ATR indicator",
    "how to calculate ATR",
    "ATR formula",
    "ATR indicator settings",
    "best ATR settings",
    "ATR trading strategy",
    "ATR stop loss",
    "ATR position sizing",
    "ATR indicator forex",
    "ATR indicator gold trading",
    "ATR indicator for scalping",
    "ATR vs ADR",
    "ATR vs ATRP",
    "market volatility indicator",
    "how to measure market volatility",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Average True Range",
    },
    {
      "@type": "Thing",
      name: "Market Volatility",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
    },
    {
      "@type": "Thing",
      name: "Position Sizing",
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
    id: "what-is-atr",
    label: "What Is the ATR Indicator?",
  },
  {
    id: "true-range",
    label: "Price Range vs True Range",
  },
  {
    id: "atr-calculation",
    label: "How to Calculate ATR",
  },
  {
    id: "reading-atr",
    label: "How to Read the ATR Indicator",
  },
  {
    id: "atr-settings",
    label: "Best ATR Indicator Settings",
  },
  {
    id: "atr-pips",
    label: "How to Convert ATR into Pips",
  },
  {
    id: "atr-stop-loss",
    label: "Using ATR for Stop-Loss Distances",
  },
  {
    id: "atr-position-size",
    label: "ATR and Position Sizing",
  },
  {
    id: "atr-platforms",
    label: "ATR on Trading Platforms",
  },
  {
    id: "atr-vs-atrp-adr",
    label: "ATR vs ATRP vs ADR",
  },
  {
    id: "atr-strategies",
    label: "Combining ATR with Other Indicators",
  },
  {
    id: "atr-limitations",
    label: "ATR Advantages and Limitations",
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
  "exness",
  "fxpro",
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
        "[ATR Indicator EN]",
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
      "[ATR Indicator EN]",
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
  color?: "navy" | "blue" | "green" | "gold" | "red";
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

/* =========================================================
   ILLUSTRATIVE MARKET DATA

   All prices are synthetic.
   ATR values use Wilder smoothing.
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

function createSampleCandles(): Candle[] {
  let previousClose = 100;

  return Array.from(
    { length: 76 },
    (_, index): Candle => {
      const active =
        index >= 40 && index < 58;

      const cooling =
        index >= 58 && index < 65;

      const volatility = active
        ? 1.85
        : cooling
          ? 0.65
          : 0.23;

      const trend = active
        ? index < 49
          ? 0.45
          : -0.48
        : 0.035;

      const open = previousClose;

      const change =
        Math.sin(index * 1.65) *
          volatility *
          0.75 +
        trend;

      const close = open + change;

      const high =
        Math.max(open, close) +
        volatility *
          (0.25 +
            Math.abs(
              Math.sin(index * 0.87)
            ) *
              0.5);

      const low =
        Math.min(open, close) -
        volatility *
          (0.25 +
            Math.abs(
              Math.cos(index * 0.91)
            ) *
              0.5);

      previousClose = close;

      return {
        open,
        high,
        low,
        close,
      };
    }
  );
}

function calculateTrueRange(
  candle: Candle,
  previousClose?: number
): number {
  if (previousClose === undefined) {
    return candle.high - candle.low;
  }

  return Math.max(
    candle.high - candle.low,

    Math.abs(
      candle.high - previousClose
    ),

    Math.abs(
      candle.low - previousClose
    )
  );
}

function calculateATR(
  candles: Candle[],
  period: number
): (number | null)[] {
  const result: (number | null)[] =
    Array(candles.length).fill(null);

  if (
    period < 1 ||
    candles.length < period
  ) {
    return result;
  }

  const ranges = candles.map(
    (candle, index) =>
      calculateTrueRange(
        candle,
        index > 0
          ? candles[index - 1].close
          : undefined
      )
  );

  let currentATR =
    ranges
      .slice(0, period)
      .reduce(
        (sum, value) => sum + value,
        0
      ) / period;

  result[period - 1] = currentATR;

  for (
    let index = period;
    index < ranges.length;
    index++
  ) {
    currentATR =
      (
        currentATR * (period - 1) +
        ranges[index]
      ) / period;

    result[index] = currentATR;
  }

  return result;
}

const SAMPLE_CANDLES =
  createSampleCandles();

/* =========================================================
   ATR MARKET VOLATILITY CHART
========================================================= */

function ATRChart() {
  const startIndex = 28;

  const candles =
    SAMPLE_CANDLES.slice(startIndex);

  const atrValues = calculateATR(
    SAMPLE_CANDLES,
    14
  ).slice(startIndex);

  const left = 16;
  const right = 345;

  const priceTop = 22;
  const priceBottom = 156;

  const atrTop = 190;
  const atrBottom = 264;

  const step =
    (right - left) / candles.length;

  const minPrice = Math.min(
    ...candles.map(
      (candle) => candle.low
    )
  );

  const maxPrice = Math.max(
    ...candles.map(
      (candle) => candle.high
    )
  );

  const maxATR = Math.max(
    0.01,

    ...atrValues.map(
      (value) => value ?? 0
    )
  );

  const x = (index: number): number =>
    left + step * (index + 0.5);

  const priceY = (
    value: number
  ): number =>
    priceBottom -
    ((value - minPrice) /
      Math.max(
        maxPrice - minPrice,
        0.001
      )) *
      (priceBottom - priceTop);

  const atrY = (
    value: number
  ): number =>
    atrBottom -
    (value / maxATR) *
      (atrBottom - atrTop);

  const atrPoints = atrValues
    .map((value, index) =>
      value === null
        ? ""
        : `${x(index)},${atrY(value)}`
    )
    .filter(Boolean)
    .join(" ");

  const activeStart =
    left + step * (40 - startIndex);

  const activeEnd =
    left + step * (58 - startIndex);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
      <svg
        viewBox="0 0 360 294"
        className="block h-auto w-full"
        role="img"
        aria-label="Hypothetical price chart with ATR calculated using Wilder smoothing"
      >
        <rect
          x="0"
          y="0"
          width="360"
          height="294"
          rx="8"
          fill="#ffffff"
        />

        <rect
          x={activeStart}
          y="17"
          width={activeEnd - activeStart}
          height="252"
          fill="#f4e8c8"
          opacity="0.55"
        />

        {[0, 1, 2, 3, 4].map(
          (index) => {
            const position =
              priceTop +
              ((priceBottom - priceTop) *
                index) /
                4;

            return (
              <line
                key={`price-${index}`}
                x1={left}
                x2={right}
                y1={position}
                y2={position}
                stroke="#e2e8f0"
                strokeWidth="0.8"
              />
            );
          }
        )}

        {candles.map(
          (candle, index) => {
            const bullish =
              candle.close >= candle.open;

            const color = bullish
              ? "#059669"
              : "#dc2626";

            const top = priceY(
              Math.max(
                candle.open,
                candle.close
              )
            );

            const bodyHeight = Math.max(
              1.5,
              Math.abs(
                priceY(candle.open) -
                  priceY(candle.close)
              )
            );

            return (
              <g key={index}>
                <line
                  x1={x(index)}
                  x2={x(index)}
                  y1={priceY(candle.high)}
                  y2={priceY(candle.low)}
                  stroke={color}
                  strokeWidth="1"
                />

                <rect
                  x={x(index) - step * 0.32}
                  y={top}
                  width={step * 0.64}
                  height={bodyHeight}
                  fill={color}
                  rx="0.3"
                />
              </g>
            );
          }
        )}

        <line
          x1={left}
          x2={right}
          y1="172"
          y2="172"
          stroke="#cbd5e1"
        />

        {[0, 1, 2, 3].map(
          (index) => {
            const position =
              atrTop +
              ((atrBottom - atrTop) *
                index) /
                3;

            return (
              <line
                key={`atr-${index}`}
                x1={left}
                x2={right}
                y1={position}
                y2={position}
                stroke="#e2e8f0"
                strokeWidth="0.8"
              />
            );
          }
        )}

        <polyline
          points={atrPoints}
          fill="none"
          stroke="#176ac8"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        <text
          x="16"
          y="12"
          fill="#102747"
          fontSize="10"
          fontWeight="700"
        >
          Price Chart
        </text>

        <text
          x="16"
          y="185"
          fill="#176ac8"
          fontSize="10"
          fontWeight="700"
        >
          ATR (14)
        </text>

        <text
          x={(left + activeStart) / 2}
          y="283"
          textAnchor="middle"
          fontSize="9"
          fill="#64748b"
        >
          Low Volatility
        </text>

        <text
          x={(activeStart + activeEnd) / 2}
          y="283"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill="#98731c"
        >
          High Volatility
        </text>

        <text
          x={(activeEnd + right) / 2}
          y="283"
          textAnchor="middle"
          fontSize="9"
          fill="#64748b"
        >
          Cooling
        </text>
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-[10px] text-slate-500 sm:text-xs">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
          Bullish Candle
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-red-600" />
          Bearish Candle
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-5 bg-[#176ac8]" />
          ATR Indicator
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   ATR PERIOD COMPARISON
========================================================= */

function ATRSettingsChart() {
  const startIndex = 28;

  const settings = [
    {
      period: 7,
      color: "#dc2626",
    },
    {
      period: 14,
      color: "#176ac8",
    },
    {
      period: 28,
      color: "#b58b37",
    },
  ].map((item) => ({
    ...item,

    values: calculateATR(
      SAMPLE_CANDLES,
      item.period
    ).slice(startIndex),
  }));

  const count =
    settings[0].values.length;

  const maxValue = Math.max(
    0.01,

    ...settings.flatMap((item) =>
      item.values.map(
        (value) => value ?? 0
      )
    )
  );

  const x = (index: number): number =>
    20 +
    (index / Math.max(count - 1, 1)) *
      320;

  const y = (value: number): number =>
    162 - (value / maxValue) * 138;

  return (
    <Panel
      title="Comparing ATR Settings Using the Same Price Data"
      icon={<Activity size={21} />}
      footnote="All three ATR curves are calculated from the same hypothetical price series using Wilder smoothing."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-4">
          {settings.map((item) => (
            <div
              key={item.period}
              className="flex items-center gap-1.5"
            >
              <span
                className="h-0.5 w-5"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <span
                dir="ltr"
                className="text-[11px] font-bold text-slate-600 sm:text-sm"
              >
                ATR {item.period}
              </span>
            </div>
          ))}
        </div>

        <svg
          viewBox="0 0 360 190"
          className="block h-auto w-full"
          role="img"
          aria-label="Comparison of ATR settings using periods 7, 14 and 28"
        >
          {[0, 1, 2, 3, 4].map(
            (index) => (
              <line
                key={index}
                x1="20"
                x2="340"
                y1={24 + index * 34.5}
                y2={24 + index * 34.5}
                stroke="#e2e8f0"
                strokeWidth="0.8"
              />
            )
          )}

          {settings.map((item) => {
            const points = item.values
              .map((value, index) =>
                value === null
                  ? ""
                  : `${x(index)},${y(value)}`
              )
              .filter(Boolean)
              .join(" ");

            return (
              <polyline
                key={item.period}
                points={points}
                fill="none"
                stroke={item.color}
                strokeWidth="2.4"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            );
          })}

          <text
            x="180"
            y="183"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="9"
          >
            Same hypothetical price data
          </text>
        </svg>
      </div>
    </Panel>
  );
}

/* =========================================================
   TRUE RANGE DIAGRAMS
========================================================= */

type RangeExample = {
  title: string;
  high: number;
  low: number;
  previousClose: number;
};

function TrueRangeDiagram({
  example,
}: {
  example: RangeExample;
}) {
  const {
    title,
    high,
    low,
    previousClose,
  } = example;

  const normalRange = high - low;

  const trueRange = Math.max(
    normalRange,

    Math.abs(
      high - previousClose
    ),

    Math.abs(
      low - previousClose
    )
  );

  const trueHigh = Math.max(
    high,
    previousClose
  );

  const trueLow = Math.min(
    low,
    previousClose
  );

  const max = trueHigh + 1;
  const min = trueLow - 1;

  const y = (
    price: number
  ): number =>
    114 -
    ((price - min) /
      Math.max(max - min, 1)) *
      94;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
      <div className="text-center text-xs font-black text-[#102747] sm:text-sm">
        {title}
      </div>

      <svg
        viewBox="0 0 220 144"
        className="mt-3 block h-auto w-full"
        role="img"
        aria-label={title}
      >
        <line
          x1="8"
          x2="203"
          y1={y(previousClose)}
          y2={y(previousClose)}
          stroke="#94a3b8"
          strokeDasharray="4 3"
        />

        <circle
          cx="26"
          cy={y(previousClose)}
          r="3.5"
          fill="#64748b"
        />

        <text
          x="26"
          y={y(previousClose) - 8}
          textAnchor="middle"
          fontSize="9"
          fill="#64748b"
        >
          {previousClose}
        </text>

        <rect
          x="66"
          y={y(high)}
          width="25"
          height={y(low) - y(high)}
          rx="4"
          fill="#edf4fc"
          stroke="#176ac8"
          strokeWidth="1.5"
        />

        <text
          x="79"
          y={y(high) - 6}
          textAnchor="middle"
          fontSize="9"
          fill="#102747"
        >
          {high}
        </text>

        <text
          x="79"
          y={y(low) + 11}
          textAnchor="middle"
          fontSize="9"
          fill="#102747"
        >
          {low}
        </text>

        <line
          x1="132"
          x2="132"
          y1={y(high)}
          y2={y(low)}
          stroke="#176ac8"
          strokeWidth="2"
        />

        <line
          x1="126"
          x2="138"
          y1={y(high)}
          y2={y(high)}
          stroke="#176ac8"
          strokeWidth="2"
        />

        <line
          x1="126"
          x2="138"
          y1={y(low)}
          y2={y(low)}
          stroke="#176ac8"
          strokeWidth="2"
        />

        <line
          x1="190"
          x2="190"
          y1={y(trueHigh)}
          y2={y(trueLow)}
          stroke="#b58b37"
          strokeWidth="2"
        />

        <line
          x1="184"
          x2="196"
          y1={y(trueHigh)}
          y2={y(trueHigh)}
          stroke="#b58b37"
          strokeWidth="2"
        />

        <line
          x1="184"
          x2="196"
          y1={y(trueLow)}
          y2={y(trueLow)}
          stroke="#b58b37"
          strokeWidth="2"
        />

        <text
          x="26"
          y="137"
          textAnchor="middle"
          fontSize="8"
          fill="#64748b"
        >
          Prev. Close
        </text>

        <text
          x="132"
          y="137"
          textAnchor="middle"
          fontSize="9"
          fill="#176ac8"
        >
          Range
        </text>

        <text
          x="190"
          y="137"
          textAnchor="middle"
          fontSize="9"
          fill="#98731c"
        >
          TR
        </text>
      </svg>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-[#edf4fc] p-2.5 text-center">
          <div className="text-[10px] text-slate-500">
            Price Range
          </div>

          <div className="mt-1 text-lg font-black text-[#176ac8]">
            {normalRange}
          </div>
        </div>

        <div className="rounded-lg bg-[#fcf8ed] p-2.5 text-center">
          <div className="text-[10px] text-slate-500">
            True Range
          </div>

          <div className="mt-1 text-lg font-black text-[#98731c]">
            {trueRange}
          </div>
        </div>
      </div>
    </div>
  );
}

function TrueRangePanel() {
  const examples: RangeExample[] = [
    {
      title: "Price Movement Without a Gap",
      previousClose: 106,
      high: 108,
      low: 104,
    },
    {
      title: "Upward Price Gap",
      previousClose: 100,
      high: 110,
      low: 106,
    },
    {
      title: "Downward Price Gap",
      previousClose: 110,
      high: 104,
      low: 100,
    },
  ];

  return (
    <Panel
      title="How Does True Range Account for Price Gaps?"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        {examples.map((example) => (
          <TrueRangeDiagram
            key={example.title}
            example={example}
          />
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ARTICLE OVERVIEW
========================================================= */

function ATROverview() {
  return (
    <Panel
      title="ATR Indicator at a Glance"
      icon={<Activity size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {[
          {
            label: "Indicator Type",
            value: "Volatility",
            icon: Activity,
          },
          {
            label: "Traditional Setting",
            value: "14 Periods",
            icon: Clock3,
          },
          {
            label: "Price Direction",
            value: "Non-Directional",
            icon: TrendingUp,
          },
          {
            label: "Main Application",
            value: "Risk Management",
            icon: ShieldCheck,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={21} />
              </div>

              <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-xs">
                {item.label}
              </div>

              <div className="mt-1 text-xs font-black leading-5 text-[#102747] sm:text-sm">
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
   ATR DIRECTION COMPARISON
========================================================= */

function DirectionComparison() {
  return (
    <div className="my-5 grid grid-cols-2 gap-2 sm:gap-3">
      {[
        {
          title: "Bullish Market",
          icon: TrendingUp,
          color: "text-emerald-700",
          background:
            "border-emerald-100 bg-emerald-50",
          description:
            "ATR may increase as bullish candles develop wider ranges.",
        },
        {
          title: "Bearish Market",
          icon: TrendingDown,
          color: "text-red-600",
          background:
            "border-red-100 bg-red-50",
          description:
            "ATR may increase as bearish candles develop wider ranges.",
        },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className={`rounded-xl border p-3.5 sm:p-5 ${item.background}`}
          >
            <div className="flex items-center gap-2.5">
              <Icon
                size={23}
                className={`shrink-0 ${item.color}`}
              />

              <div
                className={`text-xs font-black sm:text-sm ${item.color}`}
              >
                {item.title}
              </div>
            </div>

            <div className="mt-3 text-[11px] leading-6 text-slate-700 sm:text-xs">
              {item.description}
            </div>

            <div className="mt-3 rounded-lg bg-white px-2 py-2 text-center text-xs font-black text-[#176ac8]">
              ATR ↑
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   STOP LOSS DIAGRAM
========================================================= */

function ATRStopLossChart() {
  const entry = 1.1000;
  const atr = 0.0050;

  const levels = [
    {
      label: "1 × ATR",
      price: entry - atr,
      pips: 50,
      color: "#176ac8",
    },
    {
      label: "1.5 × ATR",
      price: entry - atr * 1.5,
      pips: 75,
      color: "#b58b37",
    },
    {
      label: "2 × ATR",
      price: entry - atr * 2,
      pips: 100,
      color: "#dc2626",
    },
    {
      label: "3 × ATR",
      price: entry - atr * 3,
      pips: 150,
      color: "#64748b",
    },
  ];

  const min = 1.0830;
  const max = 1.1020;

  const y = (price: number): number =>
    230 -
    ((price - min) / (max - min)) *
      200;

  return (
    <Panel
      title="Comparing Stop-Loss Distances Using ATR Multipliers"
      icon={<Target size={21} />}
      footnote="The diagram represents a hypothetical long position for calculation purposes only. It does not identify an appropriate stop-loss location for a real trade."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
        <svg
          viewBox="0 0 380 250"
          className="block h-auto w-full"
          role="img"
          aria-label="Hypothetical comparison of stop-loss distances using ATR multipliers"
        >
          <rect
            x="15"
            y={y(entry)}
            width="236"
            height={
              y(entry - atr * 3) -
              y(entry)
            }
            fill="#fef2f2"
            opacity="0.75"
          />

          <line
            x1="15"
            x2="250"
            y1={y(entry)}
            y2={y(entry)}
            stroke="#059669"
            strokeWidth="2"
          />

          <text
            x="260"
            y={y(entry) - 3}
            fontSize="10"
            fontWeight="700"
            fill="#059669"
          >
            Entry
          </text>

          <text
            x="260"
            y={y(entry) + 10}
            fontSize="9.5"
            fill="#102747"
          >
            1.10000
          </text>

          <polyline
            points={[
              `25,${y(1.0985)}`,
              `50,${y(1.0997)}`,
              `75,${y(1.0989)}`,
              `100,${y(1.1005)}`,
              `125,${y(1.0993)}`,
              `150,${y(1.1008)}`,
              `180,${y(entry)}`,
            ].join(" ")}
            fill="none"
            stroke="#176ac8"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          <circle
            cx="180"
            cy={y(entry)}
            r="4.5"
            fill="#059669"
            stroke="#ffffff"
            strokeWidth="1.5"
          />

          {levels.map((level) => (
            <g key={level.label}>
              <line
                x1="15"
                x2="250"
                y1={y(level.price)}
                y2={y(level.price)}
                stroke={level.color}
                strokeWidth="1.3"
                strokeDasharray="5 4"
              />

              <text
                x="260"
                y={y(level.price) - 3}
                fontSize="10"
                fontWeight="700"
                fill={level.color}
              >
                {level.label}
              </text>

              <text
                x="260"
                y={y(level.price) + 10}
                fontSize="9.5"
                fill="#475569"
              >
                {level.price.toFixed(5)}
                {" | "}
                {level.pips} pips
              </text>
            </g>
          ))}
        </svg>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-[#edf4fc] p-3 text-center">
            <div className="text-[10px] text-slate-500 sm:text-xs">
              Hypothetical Entry
            </div>

            <div
              dir="ltr"
              className="mt-1 text-sm font-black text-[#176ac8] sm:text-lg"
            >
              1.10000
            </div>
          </div>

          <div className="rounded-lg bg-[#fcf8ed] p-3 text-center">
            <div className="text-[10px] text-slate-500 sm:text-xs">
              Hypothetical ATR
            </div>

            <div
              dir="ltr"
              className="mt-1 text-sm font-black text-[#98731c] sm:text-lg"
            >
              50 Pips
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   POSITION SIZE COMPARISON
========================================================= */

function PositionSizePanel() {
  const examples = [
    25, 50, 100, 200,
  ].map((distance) => ({
    distance,

    lots: 100 / (distance * 10),
  }));

  return (
    <Panel
      title="How Stop-Loss Distance Affects Position Size"
      icon={<Scale size={21} />}
      footnote="Hypothetical EUR/USD example using a USD-denominated account and a pip value of $10 per standard lot, excluding spreads, commissions and slippage."
    >
      <div className="mb-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-blue-100 bg-white p-4 text-center">
          <div className="text-[11px] text-slate-500">
            Assumed Monetary Risk
          </div>

          <div className="mt-2 text-2xl font-black text-[#176ac8]">
            $100
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-4 text-center">
          <div className="text-[11px] text-slate-500">
            Pip Value per Standard Lot
          </div>

          <div className="mt-2 text-2xl font-black text-emerald-700">
            $10
          </div>
        </div>
      </div>

      <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        {examples.map((item) => (
          <div
            key={item.distance}
            className="rounded-lg border border-slate-100 bg-slate-50 p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-bold text-slate-600 sm:text-sm">
                {item.distance}-Pip Stop
              </div>

              <bdi className="text-xs font-black text-[#176ac8] sm:text-base">
                {item.lots.toFixed(2)} Lot
              </bdi>
            </div>

            <div
              dir="ltr"
              className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"
            >
              <div
                className="h-full rounded-full bg-[#176ac8]"
                style={{
                  width: `${
                    (item.lots / 0.4) * 100
                  }%`,
                }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 sm:text-xs">
              <span>
                Theoretical Risk
              </span>

              <strong className="text-emerald-700">
                $100
              </strong>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   TRADING CALCULATOR LINKS
========================================================= */

function CalculatorLinks() {
  const tools = [
    {
      title: "Risk Calculator",
      href: LINKS.riskCalculator,

      description:
        "Calculate monetary risk and position size.",

      icon: ShieldCheck,
    },
    {
      title: "Lot Size Calculator",
      href: LINKS.lotCalculator,

      description:
        "Calculate position size from stop distance.",

      icon: Calculator,
    },
    {
      title: "Pip Value Calculator",
      href: LINKS.pipCalculator,

      description:
        "Calculate the monetary value of price changes.",

      icon: ChartCandlestick,
    },
  ];

  return (
    <Panel
      title="Broker Alarab Risk Management Tools"
      icon={<Calculator size={21} />}
    >
      <div className="grid gap-2 sm:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50/50 sm:p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Icon size={21} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-black leading-5 text-[#102747] sm:text-xs">
                  {tool.title}
                </span>

                <span className="mt-1 hidden text-[10px] leading-5 text-slate-500 lg:block">
                  {tool.description}
                </span>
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
   BROKER CARDS

   Approved mobile design.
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
          Brokers Offering Technical Analysis Platforms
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
                  Technical indicators, accounts and trading costs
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
        database. Brokers are not ranked according
        to the quality of their ATR indicators.
        Available platforms, accounts and services
        may vary depending on the legal entity and
        country of residence. Broker Alarab may
        earn a commission from referral links.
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

      path: "Insert → Indicators → Oscillators → Average True Range",

      detail:
        "Select the ATR indicator from the technical indicator menu, then configure its period and display settings.",
    },
    {
      name: "TradingView",

      path: "Indicators → Average True Range",

      detail:
        "Search for Average True Range, then configure the calculation period and available smoothing method.",
    },
    {
      name: "cTrader",

      path: "Indicators → Average True Range",

      detail:
        "Add the ATR indicator from the available indicators and review its period and moving average settings.",
    },
  ];

  return (
    <Panel
      title="How to Add ATR to Popular Trading Platforms"
      icon={<Monitor size={21} />}
      footnote="Menu locations, indicator settings and available features may differ depending on the platform version and device."
    >
      <div className="space-y-2 sm:space-y-3">
        {platforms.map((platform) => (
          <div
            key={platform.name}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Monitor size={20} />
              </span>

              <strong
                dir="ltr"
                className="text-xs font-black text-[#102747] sm:text-sm"
              >
                {platform.name}
              </strong>
            </div>

            <div
              dir="ltr"
              className="mt-3 break-words rounded-lg bg-slate-50 px-3 py-2.5 text-left text-[10px] font-bold leading-5 text-[#176ac8] sm:text-xs"
            >
              {platform.path}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-sm">
              {platform.detail}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ATRP COMPARISON
========================================================= */

function ATRPercentPanel() {
  const markets = [
    {
      name: "Gold XAUUSD",
      price: 2700,
      atr: 30,
    },
    {
      name: "EUR/USD",
      price: 1.1,
      atr: 0.0088,
    },
    {
      name: "US30",
      price: 44000,
      atr: 300,
    },
  ].map((item) => ({
    ...item,

    percentage:
      (item.atr / item.price) * 100,
  }));

  const maxPercentage = Math.max(
    ...markets.map(
      (item) => item.percentage
    )
  );

  return (
    <Panel
      title="Comparing Relative Market Volatility Using ATRP"
      icon={<Gauge size={21} />}
      footnote="Hypothetical data assuming an equivalent timeframe, calculation period and smoothing method for all instruments."
    >
      <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        {markets.map((market) => (
          <div
            key={market.name}
            className="rounded-xl border border-slate-100 bg-slate-50 p-3"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-black text-[#102747] sm:text-sm">
                {market.name}
              </span>

              <bdi className="text-sm font-black text-[#176ac8] sm:text-lg">
                {market.percentage.toFixed(2)}%
              </bdi>
            </div>

            <div
              dir="ltr"
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200"
            >
              <div
                className="h-full rounded-full bg-[#176ac8]"
                style={{
                  width: `${
                    (market.percentage /
                      maxPercentage) *
                    100
                  }%`,
                }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between gap-2 text-[10px] text-slate-500 sm:text-xs">
              <span>
                Price:{" "}
                <bdi>
                  {market.price.toLocaleString(
                    "en-US"
                  )}
                </bdi>
              </span>

              <span>
                ATR:{" "}
                <bdi>
                  {market.atr}
                </bdi>
              </span>
            </div>
          </div>
        ))}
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
      title: "MACD Indicator Explained",
      href: LINKS.macd,
      icon: Activity,
    },
    {
      title: "Fibonacci Levels in Trading",
      href: LINKS.fibonacci,
      icon: Layers3,
    },
    {
      title: "Financial Market Technical Analysis",
      href: LINKS.technicalAnalysis,
      icon: ChartCandlestick,
    },
    {
      title: "Risk Calculator",
      href: LINKS.riskCalculator,
      icon: ShieldCheck,
    },
    {
      title: "Economic Calendar",
      href: LINKS.calendar,
      icon: Clock3,
    },
    {
      title: "Trading Education",
      href: LINKS.learnTrading,
      icon: BookOpen,
    },
  ];

  return (
    <Panel
      title="Related Trading Guides and Tools"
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

export default async function ATRIndicatorEnglishPage() {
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
            The{" "}
            <Strong>
              Average True Range (ATR) indicator
            </Strong>{" "}
            is a widely used technical analysis
            tool designed to measure market
            volatility and examine the size
            of price movements over a selected
            number of periods.
          </Paragraph>

          <Paragraph>
            Unlike indicators that examine
            market direction or momentum, ATR
            does not predict whether prices
            will rise or fall. Instead, it
            measures how much prices have
            moved, including potential price
            gaps between consecutive periods.
          </Paragraph>

          <Paragraph>
            Traders use ATR across forex,
            gold, stocks and indices. It is
            also incorporated into several
            methods for examining stop-loss
            distances, position sizing and
            risk exposure.
          </Paragraph>

          <Paragraph>
            This Broker Alarab guide explains
            how to calculate and interpret
            ATR, how different settings affect
            its sensitivity, and how the
            indicator relates to market
            volatility and trade risk management.
          </Paragraph>

          <ATROverview />
        </>
      }
    >

      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-atr"
        eyebrow="Technical Analysis Fundamentals"
        title="What Is the ATR Indicator in Trading?"
      >
        <Paragraph>
          ATR stands for Average True Range.
          It is a technical indicator that
          measures the average true price
          range over a specified number of
          periods, taking into account
          potential gaps between consecutive
          candles.
        </Paragraph>

        <Paragraph>
          The indicator was developed by
          J. Welles Wilder and introduced
          in his 1978 book, which also
          presented several well-known
          technical indicators, including
          the Relative Strength Index and
          Average Directional Index.
        </Paragraph>

        <SubHeading>
          What Does the ATR Indicator Measure?
        </SubHeading>

        <Paragraph>
          ATR measures the magnitude of price
          movements rather than their direction.
          When a financial instrument experiences
          wider price ranges compared with
          previous periods, its ATR reading
          may increase regardless of whether
          prices are rising or falling.
        </Paragraph>

        <DirectionComparison />

        <Paragraph>
          Conversely, a declining ATR generally
          reflects a reduction in recent true
          price ranges. This may occur during
          consolidation or when a market
          continues moving in an established
          direction at a slower pace.
        </Paragraph>

        <Note
          title="Volatility Is Not Price Direction"
          tone="blue"
        >
          ATR can increase during a sharp market
          decline or a strong upward movement.
          A rising ATR is therefore not a
          standalone buy signal, and a falling
          ATR is not a standalone sell signal.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="true-range"
        eyebrow="Measuring Price Movements"
        title="What Is the Difference Between Price Range and True Range?"
      >
        <Paragraph>
          Understanding the Average True Range
          indicator begins with distinguishing
          an ordinary price range from True
          Range, commonly abbreviated as TR.
        </Paragraph>

        <SubHeading>
          What Is an Ordinary Price Range?
        </SubHeading>

        <Paragraph>
          A conventional price range is the
          difference between the highest and
          lowest prices during a particular
          candle or period. However, this
          measurement does not necessarily
          capture a gap between the current
          trading range and the previous
          closing price.
        </Paragraph>

        <FormulaBox
          title="Price Range Formula"
          formula="Range = High − Low"
          example="108 − 104 = 4"
        />

        <SubHeading>
          What Is True Range?
        </SubHeading>

        <Paragraph>
          True Range extends the measurement
          to include the previous closing
          price when necessary. This enables
          the calculation to account for
          upward and downward price gaps
          that would otherwise be excluded
          from the ordinary range.
        </Paragraph>

        <TrueRangePanel />

        <Paragraph>
          In the upward gap example, the
          current high is 110 and the current
          low is 106, while the previous
          closing price was 100. Although
          the current candle has a price
          range of four units, its true
          range equals ten units.
        </Paragraph>

        <Paragraph>
          This distinction is particularly
          relevant when analysing equities,
          indices and other instruments that
          may experience price gaps following
          market closures or significant
          changes in trading conditions.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="atr-calculation"
        eyebrow="ATR Formula and Calculations"
        title="How to Calculate the ATR Indicator Step by Step"
      >
        <Paragraph>
          The traditional ATR calculation
          begins by measuring the true range
          of each candle. These observations
          are then averaged over a selected
          number of periods using the
          smoothing method introduced by
          Welles Wilder.
        </Paragraph>

        <SubHeading>
          Step 1: Calculate True Range
        </SubHeading>

        <Paragraph>
          True Range is the largest of three
          values: the difference between
          the current high and low, the
          absolute difference between the
          current high and previous close,
          and the absolute difference between
          the current low and previous close.
        </Paragraph>

        <FormulaBox
          title="True Range Formula"
          formula="TR = max(H − L, |H − Prev Close|, |L − Prev Close|)"
        />

        <Panel
          title="EUR/USD True Range Calculation Example"
          icon={<Calculator size={21} />}
        >
          <DataTable
            headers={[
              "Price Information",
              "Value",
            ]}
            rows={[
              [
                "Previous Close",
                <NumberValue>
                  1.08000
                </NumberValue>,
              ],
              [
                "High",
                <NumberValue>
                  1.08700
                </NumberValue>,
              ],
              [
                "Low",
                <NumberValue>
                  1.08300
                </NumberValue>,
              ],
              [
                "High − Low",
                <NumberValue>
                  0.00400
                </NumberValue>,
              ],
              [
                "|High − Previous Close|",
                <NumberValue>
                  0.00700
                </NumberValue>,
              ],
              [
                "|Low − Previous Close|",
                <NumberValue>
                  0.00300
                </NumberValue>,
              ],
              [
                "True Range",
                <NumberValue color="green">
                  0.00700 = 70 Pips
                </NumberValue>,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Step 2: Calculate the Initial ATR
        </SubHeading>

        <Paragraph>
          With the traditional 14-period
          setting, the initial ATR value
          is generally calculated as the
          arithmetic average of the first
          14 true range observations.
        </Paragraph>

        <Panel
          title="Example of 14 True Range Observations in Pips"
          icon={<Calculator size={20} />}
        >
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
            <div
              dir="ltr"
              className="grid grid-cols-7 gap-1.5"
            >
              {[
                40, 55, 60, 50, 65, 75, 45,
                55, 60, 70, 50, 65, 85, 65,
              ].map((value, index) => (
                <div
                  key={index}
                  className="rounded-lg bg-[#edf4fc] py-3 text-center text-xs font-black text-[#176ac8] sm:text-sm"
                >
                  {value}
                </div>
              ))}
            </div>

            <div
              dir="ltr"
              className="mt-4 rounded-lg bg-slate-50 p-3 text-center text-lg font-black text-[#102747]"
            >
              840 ÷ 14 = 60 Pips
            </div>
          </div>
        </Panel>

        <SubHeading>
          Step 3: Update ATR Using Wilder Smoothing
        </SubHeading>

        <FormulaBox
          title="Wilder ATR Smoothing Formula"
          formula="ATR = ((Previous ATR × (n − 1)) + TR) ÷ n"
          example="((60 × 13) + 74) ÷ 14 = 61 Pips"
        />

        <Paragraph>
          If the previous ATR equals 60 pips
          and the latest true range is 74 pips,
          the updated 14-period ATR equals
          61 pips under Wilder&apos;s smoothing
          method.
        </Paragraph>

        <Paragraph>
          Results may differ when a simple
          moving average (SMA), exponential
          moving average (EMA) or another
          smoothing method is used. Differences
          in price data and candle closing
          times can also affect calculations
          across trading platforms.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="reading-atr"
        eyebrow="Interpreting Volatility"
        title="How to Read the ATR Indicator"
      >
        <Paragraph>
          ATR usually appears as a continuous
          line in a separate window beneath
          the main price chart. Its value
          changes as the average true range
          of recent price movements increases
          or decreases.
        </Paragraph>

        <Panel
          title="Relationship Between Price Movements and ATR"
          icon={<Activity size={21} />}
          footnote="The 14-period ATR is calculated from the displayed hypothetical candles, using additional historical observations for initialization."
        >
          <ATRChart />
        </Panel>

        <SubHeading>
          What Does a Rising ATR Mean?
        </SubHeading>

        <Paragraph>
          A rising ATR indicates that the
          average true range of recent price
          movements is increasing relative
          to earlier observations.
        </Paragraph>

        <Paragraph>
          This may occur around major economic
          releases, unexpected market events
          or periods of greater uncertainty.
          However, the indicator does not
          establish which direction the
          market will take.
        </Paragraph>

        <SubHeading>
          What Does a Falling ATR Mean?
        </SubHeading>

        <Paragraph>
          A declining ATR indicates a
          reduction in the average true
          price range. This may occur when
          candles become smaller or when
          the market enters an extended
          period of relatively limited
          price movements.
        </Paragraph>

        <SubHeading>
          Does Low ATR Predict a Market Breakout?
        </SubHeading>

        <Paragraph>
          Periods of low volatility may
          sometimes precede larger movements.
          Nevertheless, ATR does not predict
          the timing, direction or magnitude
          of a future breakout, and periods
          of reduced volatility can persist
          longer than expected.
        </Paragraph>

        <Paragraph>
          The Broker Alarab{" "}
          <InternalLink href={LINKS.calendar}>
            economic calendar
          </InternalLink>{" "}
          provides information about scheduled
          economic releases that may influence
          financial market volatility.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="atr-settings"
        eyebrow="Indicator Settings"
        title="What Are the Best ATR Indicator Settings?"
      >
        <Paragraph>
          The traditional ATR setting is
          14 periods. However, the calculation
          period can be adjusted according
          to the length of price history
          being analysed.
        </Paragraph>

        <ATRSettingsChart />

        <Panel
          title="Comparison of Common ATR Settings"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={[
              "Setting",
              "Response",
              "Characteristics",
            ]}
            rows={[
              [
                <NumberValue>ATR 7</NumberValue>,
                "Faster",
                "More sensitive to recent changes",
              ],
              [
                <NumberValue color="blue">
                  ATR 14
                </NumberValue>,
                "Moderate",
                "Traditional setting",
              ],
              [
                <NumberValue>ATR 20</NumberValue>,
                "Slower",
                "Smoother readings",
              ],
              [
                <NumberValue>ATR 28</NumberValue>,
                "Slower",
                "Less sensitive to short-term changes",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          ATR Period vs Chart Timeframe
        </SubHeading>

        <Paragraph>
          A common misunderstanding is that
          ATR 14 always represents 14 days.
          In reality, the period setting
          refers to the number of chart
          periods used in the calculation,
          not necessarily the number of
          calendar days.
        </Paragraph>

        <Panel
          title="Understanding ATR 14 Across Chart Timeframes"
          icon={<Clock3 size={20} />}
        >
          <DataTable
            headers={[
              "Timeframe",
              "Period Type",
            ]}
            rows={[
              [
                <NumberValue>M5</NumberValue>,
                "Five-minute periods",
              ],
              [
                <NumberValue>M15</NumberValue>,
                "Fifteen-minute periods",
              ],
              [
                <NumberValue>H1</NumberValue>,
                "Hourly periods",
              ],
              [
                <NumberValue>H4</NumberValue>,
                "Four-hour periods",
              ],
              [
                <NumberValue>D1</NumberValue>,
                "Daily periods",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          With Wilder smoothing, older
          observations do not immediately
          disappear from the calculation
          after moving outside the most
          recent 14 candles. Their influence
          gradually decreases through the
          smoothing process.
        </Paragraph>

        <Note
          title="Are There Ideal ATR Settings for Scalping?"
          tone="blue"
        >
          No ATR period is universally suitable
          for every market or trading style.
          Shorter periods react more quickly
          to volatility changes, while longer
          periods generally produce smoother
          but slower readings.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="atr-pips"
        eyebrow="Understanding Price Units"
        title="How to Convert ATR into Pips in Forex and Gold"
      >
        <Paragraph>
          ATR is normally displayed in the
          same price units as the underlying
          financial instrument. Consequently,
          the interpretation of its numerical
          value differs across forex pairs,
          precious metals and equity indices.
        </Paragraph>

        <SubHeading>
          Converting Forex ATR into Pips
        </SubHeading>

        <Paragraph>
          For most major forex currency pairs,
          a conventional pip equals 0.0001.
          For pairs involving the Japanese yen,
          the conventional pip size is
          typically 0.01.
        </Paragraph>

        <FormulaBox
          title="Converting ATR to Pips"
          formula="ATR in Pips = ATR ÷ Pip Size"
          example="0.0075 ÷ 0.0001 = 75 Pips"
        />

        <Panel
          title="Interpreting ATR Across Financial Markets"
          icon={<Calculator size={21} />}
          footnote="All values are hypothetical. Point sizes, tick sizes and contract specifications may vary between instruments and brokers."
        >
          <DataTable
            headers={[
              "Instrument",
              "ATR Reading",
              "Interpretation",
            ]}
            rows={[
              [
                "EUR/USD",
                <NumberValue>0.0075</NumberValue>,
                "75 Pips",
              ],
              [
                "GBP/USD",
                <NumberValue>0.0120</NumberValue>,
                "120 Pips",
              ],
              [
                "USD/JPY",
                <NumberValue>0.85</NumberValue>,
                "85 Pips",
              ],
              [
                "XAUUSD",
                <NumberValue>28.50</NumberValue>,
                "$28.50 per ounce",
              ],
              [
                "US30",
                <NumberValue>350</NumberValue>,
                "350 index points",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          What Is the Difference Between a Pip and a Point?
        </SubHeading>

        <Paragraph>
          Forex platforms displaying five
          decimal places for EUR/USD may use
          0.00001 as the smallest displayed
          price increment, often called a
          point. A traditional pip still
          represents 0.0001.
        </Paragraph>

        <Paragraph>
          An ATR reading of 0.0075 therefore
          corresponds to 75 conventional pips
          or 750 points on a five-decimal
          display. Understanding this distinction
          helps avoid mistakes when calculating
          trading distances and monetary
          exposure.
        </Paragraph>

        <SubHeading>
          How to Interpret ATR in Gold Trading
        </SubHeading>

        <Paragraph>
          If the ATR indicator on an XAUUSD
          chart displays 28.50, the calculated
          average true range is $28.50 per
          troy ounce for the selected timeframe
          and indicator settings.
        </Paragraph>

        <Paragraph>
          This figure does not represent the
          actual monetary profit or loss
          of a trading position. Financial
          exposure depends on contract size,
          lot size, account currency and
          instrument specifications.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href={LINKS.pipCalculator}>
            pip value calculator
          </InternalLink>{" "}
          provides a practical way to examine
          the relationship between price
          movements and their monetary value.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="atr-stop-loss"
        eyebrow="Volatility-Based Stops"
        title="How ATR Is Used to Calculate Stop-Loss Distances"
      >
        <Paragraph>
          One common application of ATR is
          the examination of stop-loss
          distances relative to recent
          market volatility, rather than
          relying entirely on a fixed
          distance for every instrument
          and market environment.
        </Paragraph>

        <Paragraph>
          Some volatility-based methods
          multiply the ATR reading by a
          selected coefficient to obtain a
          hypothetical price distance,
          such as 1.5 times or twice the
          current ATR.
        </Paragraph>

        <FormulaBox
          title="ATR Stop Distance Formula"
          formula="Stop Distance = ATR × Multiplier"
          example="50 × 1.5 = 75 Pips"
        />

        <ATRStopLossChart />

        <Panel
          title="ATR Multipliers with a 50-Pip ATR Reading"
          icon={<Target size={20} />}
        >
          <DataTable
            headers={[
              "ATR Multiplier",
              "Distance",
              "Relative Distance",
            ]}
            rows={[
              [
                <NumberValue>1 × ATR</NumberValue>,
                "50 Pips",
                "Shorter",
              ],
              [
                <NumberValue>1.5 × ATR</NumberValue>,
                "75 Pips",
                "Moderate",
              ],
              [
                <NumberValue>2 × ATR</NumberValue>,
                "100 Pips",
                "Wider",
              ],
              [
                <NumberValue>3 × ATR</NumberValue>,
                "150 Pips",
                "Relatively wider",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          ATR-Based Trailing Stops
        </SubHeading>

        <Paragraph>
          Some trailing stop systems calculate
          a distance based on an ATR multiple
          from a reference price or the highest
          or lowest price recorded during a
          selected period.
        </Paragraph>

        <Paragraph>
          Implementation varies among platforms
          and trading systems. Some trailing
          stops are programmed to move in
          only one direction, while technical
          indicator lines may move in both
          directions without placing any
          actual orders.
        </Paragraph>

        <SubHeading>
          Does an ATR Multiplier Guarantee an Appropriate Stop?
        </SubHeading>

        <Paragraph>
          ATR does not independently identify
          the price level at which the
          underlying assumption of a trade
          becomes invalid. A larger ATR
          multiplier also does not necessarily
          reduce monetary risk, because
          increasing the stop distance while
          keeping position size unchanged
          increases theoretical financial
          exposure.
        </Paragraph>

        <Note
          title="Important Risk Consideration"
          tone="amber"
        >
          These multipliers are hypothetical
          calculation examples, not recommended
          settings for individual trades or
          reasons to widen an existing stop.
          Slippage and price gaps may also
          result in stop execution at a
          different price from the specified
          level.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="atr-position-size"
        eyebrow="Position Sizing and Risk"
        title="ATR, Position Sizing and Trading Risk Management"
      >
        <Paragraph>
          Understanding market volatility
          requires more than examining the
          size of recent price movements.
          Position size, stop distance and
          the monetary value of each price
          increment influence how movements
          affect a trading account.
        </Paragraph>

        <FormulaBox
          title="Theoretical Lot Size Formula"
          formula="Lot Size = Risk Amount ÷ (Stop Distance × Pip Value per Lot)"
          example="100 ÷ (50 × 10) = 0.20 Lot"
        />

        <Paragraph>
          Consider a hypothetical EUR/USD
          calculation with an assumed monetary
          risk of $100 and an approximate
          pip value of $10 per standard lot.
          Different stop distances produce
          different theoretical position sizes
          when the monetary risk assumption
          remains unchanged.
        </Paragraph>

        <PositionSizePanel />

        <Paragraph>
          The example shows that doubling the
          stop distance from 50 to 100 pips
          reduces the calculated position
          size from 0.20 to 0.10 lots while
          maintaining the same theoretical
          monetary risk.
        </Paragraph>

        <Paragraph>
          The calculated risk is not a guaranteed
          maximum loss. Spreads, commissions,
          price gaps, slippage and differences
          in execution prices can affect the
          actual financial outcome of a trade.
        </Paragraph>

        <CalculatorLinks />

        <SubHeading>
          What Is the Relationship Between ATR and Leverage?
        </SubHeading>

        <Paragraph>
          Leverage does not directly affect
          the ATR calculation because it does
          not change the underlying instrument&apos;s
          price range.
        </Paragraph>

        <Paragraph>
          However, leverage affects the margin
          required to open positions and may
          allow financial exposure substantially
          larger than the account balance.
          Market volatility can therefore have
          a greater impact on highly leveraged
          positions.
        </Paragraph>

        <Paragraph>
          Learn more about this relationship in
          our educational guide to{" "}
          <InternalLink href={LINKS.leverage}>
            the risks of high trading leverage
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="atr-platforms"
        eyebrow="Trading Platforms"
        title="How to Add the ATR Indicator on MT4, MT5 and TradingView"
      >
        <Paragraph>
          Average True Range is available
          as a built-in technical indicator
          on many popular trading platforms.
          Traders can generally add it to
          financial charts without installing
          a third-party indicator.
        </Paragraph>

        <PlatformsGuide />

        <SubHeading>
          Why Can ATR Values Differ Between Platforms?
        </SubHeading>

        <Paragraph>
          Trading platforms may use different
          smoothing methods when calculating
          the indicator. TradingView uses
          RMA by default and allows users to
          select alternative methods, while
          cTrader documentation describes SMA
          as its default ATR calculation
          setting.
        </Paragraph>

        <Paragraph>
          Differences in price feeds, server
          time zones, candle construction and
          historical data availability may
          also contribute to differences
          between ATR readings.
        </Paragraph>

        <Paragraph>
          Comparing calculation settings and
          underlying chart data is therefore
          important before interpreting
          differing ATR values as an error.
        </Paragraph>

        <SubHeading>
          Brokers Offering Technical Analysis Platforms
        </SubHeading>

        <Paragraph>
          Several forex and CFD brokers offer
          trading platforms with volatility
          indicators, charting tools and
          technical analysis features.
          Available platforms and services
          may vary depending on the account
          type, legal entity and country of
          residence.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <Paragraph>
          Indicator availability is only one
          consideration when comparing brokers.
          Regulatory oversight, client
          protection, trading costs, execution
          conditions and withdrawal policies
          also deserve attention.
        </Paragraph>

        <Paragraph>
          For additional information, explore
          our comparison of{" "}
          <InternalLink href={LINKS.platforms}>
            MetaTrader 5 and cTrader
          </InternalLink>{" "}
          or visit the{" "}
          <InternalLink href={LINKS.compareAccounts}>
            trading account comparison section
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="atr-vs-atrp-adr"
        eyebrow="Volatility Indicator Comparison"
        title="What Is the Difference Between ATR, ATRP and ADR?"
      >
        <Paragraph>
          Financial market volatility can be
          measured using several approaches.
          ATR, ATRP and ADR are related
          measures, but their calculation
          methods and interpretation differ.
        </Paragraph>

        <Panel
          title="ATR vs ATRP vs ADR"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "Indicator",
              "Measurement",
              "Output Unit",
            ]}
            rows={[
              [
                <NumberValue>ATR</NumberValue>,
                "Average true price range",
                "Price units",
              ],
              [
                <NumberValue>ATRP</NumberValue>,
                "ATR relative to closing price",
                "Percentage",
              ],
              [
                <NumberValue>ADR</NumberValue>,
                "Average daily high-low range",
                "Price units",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          What Is Average True Range Percent?
        </SubHeading>

        <Paragraph>
          Average True Range Percent (ATRP)
          expresses ATR as a percentage of
          the instrument&apos;s closing price.
          This allows volatility to be examined
          relative to the price of the asset,
          rather than only in absolute price
          units.
        </Paragraph>

        <FormulaBox
          title="Average True Range Percent Formula"
          formula="ATRP = (ATR ÷ Closing Price) × 100"
          example="(30 ÷ 2700) × 100 = 1.11%"
        />

        <ATRPercentPanel />

        <Paragraph>
          In the example, gold has an absolute
          ATR of $30, while US30 has an ATR
          of 300 index points. This does not
          necessarily mean that US30 has
          greater relative volatility because
          the instruments have different prices
          and measurement units.
        </Paragraph>

        <SubHeading>
          ATR vs Average Daily Range
        </SubHeading>

        <Paragraph>
          Average Daily Range (ADR) traditionally
          measures the average difference
          between daily high and low prices
          over a specified number of days.
          ATR, in contrast, also considers
          the previous close when measuring
          true price range.
        </Paragraph>

        <Paragraph>
          As a result, price gaps that are
          not fully captured by an ordinary
          daily high-low range can be reflected
          in the ATR calculation. ATR can
          also be applied to intraday, daily,
          weekly and other chart timeframes.
        </Paragraph>

        <Note
          title="Comparing Volatility Across Markets"
          tone="blue"
        >
          When comparing ATRP values between
          financial instruments, use comparable
          timeframes, calculation periods
          and smoothing methods. Differences
          in trading hours and market
          characteristics should also be
          taken into account.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="atr-strategies"
        eyebrow="Combining Technical Indicators"
        title="How to Combine ATR with Other Technical Indicators"
      >
        <Paragraph>
          ATR provides information about the
          size of price movements, but it
          does not independently identify
          trend direction, momentum changes
          or potential support and resistance
          areas.
        </Paragraph>

        <Paragraph>
          It is therefore frequently examined
          alongside other technical analysis
          tools that measure different
          characteristics of market behavior.
        </Paragraph>

        <Panel
          title="Combining ATR with Other Technical Analysis Tools"
          icon={<Layers3 size={21} />}
        >
          <DataTable
            headers={[
              "Indicator or Tool",
              "Primary Information",
            ]}
            rows={[
              [
                <NumberValue>MACD</NumberValue>,
                "Trend and momentum changes",
              ],
              [
                <NumberValue>RSI</NumberValue>,
                "Relative price momentum",
              ],
              [
                <NumberValue>Fibonacci</NumberValue>,
                "Retracement and extension zones",
              ],
              [
                "Moving Averages",
                "Broader price direction",
              ],
              [
                <NumberValue>
                  Bollinger Bands
                </NumberValue>,
                "Price dispersion based on standard deviation",
              ],
              [
                "Support & Resistance",
                "Potential price reaction areas",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          Combining ATR with MACD
        </SubHeading>

        <Paragraph>
          MACD examines the relationship
          between moving averages and helps
          traders study trend and momentum
          changes. ATR provides complementary
          information about the magnitude
          of price movements associated
          with those changes.
        </Paragraph>

        <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 sm:p-5">
          <Link
            href={LINKS.macd}
            className="flex items-center gap-3 !no-underline"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">
              <Activity size={23} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-xs font-black leading-6 text-[#102747] sm:text-sm">
                MACD Indicator: How It Works and How to Use It
              </span>

              <span className="mt-1 block text-[10px] leading-5 text-slate-600 sm:text-xs">
                Explore MACD crossovers, momentum,
                histogram readings and divergence.
              </span>
            </span>

            <ArrowRight
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        </div>

        <SubHeading>
          Combining ATR with Fibonacci Levels
        </SubHeading>

        <Paragraph>
          Fibonacci analysis identifies
          potential retracement and extension
          levels based on a measured price
          movement. ATR can be used to compare
          the distance between these technical
          levels with the average true range
          of recent market movements.
        </Paragraph>

        <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 sm:p-5">
          <Link
            href={LINKS.fibonacci}
            className="flex items-center gap-3 !no-underline"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">
              <Layers3 size={23} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-xs font-black leading-6 text-[#102747] sm:text-sm">
                Fibonacci Levels in Trading: A Complete Guide
              </span>

              <span className="mt-1 block text-[10px] leading-5 text-slate-600 sm:text-xs">
                Learn Fibonacci retracements,
                extensions and the golden ratio.
              </span>
            </span>

            <ArrowRight
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        </div>

        <SubHeading>
          ATR vs Bollinger Bands
        </SubHeading>

        <Paragraph>
          ATR measures true price ranges,
          including the effect of gaps.
          Traditional Bollinger Bands use
          standard deviation around a moving
          average to examine price dispersion.
        </Paragraph>

        <Paragraph>
          Although both tools relate to market
          volatility, their mathematical
          calculations are different and
          their numerical values are not
          directly interchangeable.
        </Paragraph>

        <SubHeading>
          Using ATR Around Economic News Releases
        </SubHeading>

        <Paragraph>
          Market volatility may change rapidly
          around inflation releases, interest
          rate decisions and employment data.
          ATR reflects the effect of price
          movements that have occurred, rather
          than providing a guaranteed forecast
          of future volatility.
        </Paragraph>

        <Paragraph>
          Periods of elevated volatility may
          also coincide with wider bid-ask
          spreads. Our guide to{" "}
          <InternalLink href={LINKS.spread}>
            fixed vs variable spreads
          </InternalLink>{" "}
          examines how different pricing models
          relate to overall trading costs.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="atr-limitations"
        eyebrow="Limitations and Common Mistakes"
        title="Advantages, Limitations and Common ATR Trading Mistakes"
      >
        <Paragraph>
          Average True Range provides a
          structured measure of recent
          volatility, but it should not be
          confused with a complete trading
          system or a reliable prediction
          of future market movements.
        </Paragraph>

        <Panel
          title="Common Mistakes When Using the ATR Indicator"
          icon={<AlertTriangle size={21} />}
        >
          <div className="space-y-2">
            {[
              {
                title:
                  "Treating Rising ATR as a Buy Signal",

                description:
                  "Volatility can increase during either upward or downward price movements.",
              },
              {
                title:
                  "Assuming Low ATR Predicts a Reversal",

                description:
                  "Periods of low volatility can persist without an immediate reversal or breakout.",
              },
              {
                title:
                  "Comparing Absolute ATR Values Across Markets",

                description:
                  "Instruments use different price units. ATRP provides a method for examining relative volatility.",
              },
              {
                title:
                  "Confusing Pips with Points",

                description:
                  "Different price display conventions can result in substantial calculation errors.",
              },
              {
                title:
                  "Increasing Stop Distance Without Adjusting Position Size",

                description:
                  "A wider stop distance can increase theoretical monetary exposure when position size remains unchanged.",
              },
              {
                title:
                  "Treating ATR as a Future Price Range Forecast",

                description:
                  "ATR measures historical true ranges and does not establish the maximum size of a future price movement.",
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
          Does ATR Measure Trading Volume or Liquidity?
        </SubHeading>

        <Paragraph>
          ATR does not directly measure trading
          volume, market depth or available
          liquidity. Its calculation is based
          on price movements rather than
          transaction volume or order book
          information.
        </Paragraph>

        <Paragraph>
          Large price movements can occur
          during limited liquidity, while
          substantial trading volume does not
          necessarily produce an equivalent
          increase in price ranges.
        </Paragraph>

        <Paragraph>
          Execution conditions may also change
          during periods of elevated volatility.
          Learn more about{" "}
          <InternalLink href={LINKS.slippage}>
            slippage in forex trading
          </InternalLink>{" "}
          and why orders may be executed at
          prices different from the requested
          levels.
        </Paragraph>

        <Panel
          title="Advantages and Limitations of the ATR Indicator"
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
                  "Provides a structured measure of volatility.",
                  "Accounts for price gaps.",
                  "Can be applied across financial markets.",
                  "Relates price movements to risk calculations.",
                  "Supports different calculation periods.",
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
                  "Does not identify price direction.",
                  "Uses historical price information.",
                  "May respond slowly to abrupt volatility changes.",
                  "Does not directly measure liquidity.",
                  "Cannot guarantee successful trading outcomes.",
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
        title="Frequently Asked Questions About the ATR Indicator"
      >
        <FAQItem question="What is the ATR indicator in trading?">
          Average True Range is a technical
          indicator that measures the average
          true price range over a selected
          number of periods, including the
          effects of potential price gaps.
        </FAQItem>

        <FAQItem question="How is ATR calculated?">
          ATR is calculated by first measuring
          the True Range of each candle and
          then averaging these observations.
          The traditional Wilder method uses
          an initial arithmetic average followed
          by a recursive smoothing calculation.
        </FAQItem>

        <FAQItem question="What are the best settings for the ATR indicator?">
          The traditional setting is 14 periods.
          Shorter settings generally respond
          more quickly to recent volatility
          changes, while longer settings
          produce smoother readings. There
          is no universally optimal setting
          for all markets.
        </FAQItem>

        <FAQItem question="What does a rising ATR indicator mean?">
          A rising ATR indicates an increase
          in the calculated average true price
          range. It does not indicate whether
          upcoming market movements will be
          upward or downward.
        </FAQItem>

        <FAQItem question="Does ATR indicate market direction?">
          No. ATR is a non-directional volatility
          indicator. Its value can increase
          during both strong rallies and sharp
          market declines.
        </FAQItem>

        <FAQItem question="How do you convert ATR into pips?">
          Divide the ATR value by the conventional
          pip size of the financial instrument.
          For example, an EUR/USD ATR of 0.0075
          equals 75 pips when the pip size is
          0.0001.
        </FAQItem>

        <FAQItem question="Can ATR be used for gold trading?">
          Yes. ATR can be applied to gold and
          XAUUSD charts to measure average true
          price ranges. Its value usually represents
          the price movement per ounce rather
          than the monetary profit or loss
          of a position.
        </FAQItem>

        <FAQItem question="What is the difference between ATR and ADR?">
          ATR measures average true price ranges,
          including potential gaps, whereas
          traditional ADR measures the average
          daily high-low price range over a
          selected number of days.
        </FAQItem>

        <FAQItem question="What is the difference between ATR and RSI?">
          ATR measures price volatility in
          price units. RSI measures relative
          price momentum on a scale from zero
          to 100. They provide different types
          of technical information.
        </FAQItem>

        <FAQItem question="Is the ATR indicator suitable for scalping?">
          ATR can be calculated on short
          timeframes, including one-minute and
          five-minute charts. Its readings
          may change rapidly on these timeframes
          due to fluctuations in short-term
          price ranges.
        </FAQItem>

        <FAQItem question="How is ATR used in stop-loss calculations?">
          Some methods multiply the ATR reading
          by a selected coefficient to obtain a
          hypothetical stop distance. This
          calculation does not independently
          establish an appropriate stop level
          or the actual monetary risk of a trade.
        </FAQItem>

        <FAQItem question="Can the ATR indicator be used alone?">
          ATR measures price volatility but
          does not provide complete information
          about trend direction, momentum,
          liquidity or the probability of a
          successful trading outcome.
        </FAQItem>

        <SourcesPanel />

        <Note
          title="Risk Disclosure"
          tone="amber"
        >
          All charts, market data and numerical
          examples in this article are hypothetical
          and provided for educational purposes.
          They do not represent buy or sell
          recommendations, guaranteed signals
          or actual backtesting results.
          Trading forex, CFDs and leveraged
          financial instruments involves
          substantial risk and may result in
          the loss of capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}