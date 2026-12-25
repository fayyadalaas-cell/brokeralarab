import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  BarChart3,
  ChartNoAxesCombined,
  ChartCandlestick,
  Activity,
  Calculator,
  Monitor,
  Settings2,
  Scale,
  Layers3,
  Target,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Star,
  BookOpen,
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

const SLUG = "macd-indicator";

const CATEGORY = "Learn Trading";

const CATEGORY_HREF = "/en/learn-trading";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "MACD Indicator: How It Works and How to Use It",

  seoTitle:
    "MACD Indicator: Settings and Trading Signals",

  shortTitle: "MACD Indicator",

  description:
    "Learn how the MACD indicator works, how to calculate and interpret it, its settings, crossover signals, histogram, divergence and applications in forex, gold and stock trading.",

  subcategory: CATEGORY,

  articleType: "Technical Analysis Guide",

  author: "Broker Alarab Editorial Team",

  published: "2026-12-25",

  modified: "2026-12-25",

  heroAlt:
    "MACD technical analysis indicator showing the MACD line, signal line and momentum histogram on a financial trading chart",

  heroCaption:
    "The MACD indicator helps traders examine market trends and changes in momentum through the relationship between moving averages.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/en/learn-trading",

  technicalAnalysis: "/en/technical-analysis",

  platforms:
    "/en/articles/mt5-vs-ctrader",

  goldTrading:
    "/en/articles/gold-trading-for-beginners",

  leverage:
    "/en/articles/high-leverage-trading-risks",

  slippage:
    "/en/articles/forex-slippage",

  compareAccounts:
    "/en/compare-accounts",

  compareBrokers:
    "/en/compare",

  brokers:
    "/en/brokers",

  licenses:
    "/en/licenses",

  lotCalculator:
    "/en/tools/lot-size-calculator",

  calendar:
    "/en/tools/economic-calendar",

  marketHours:
    "/en/tools/market-hours",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "TradingView – Moving Average Convergence Divergence (MACD)",
    url:
      "https://www.tradingview.com/support/solutions/43000502344-moving-average-convergence-divergence-macd-indicator/",
  },
  {
    title:
      "MetaTrader 5 – MACD Oscillator and Calculation",
    url:
      "https://www.metatrader5.com/en/terminal/help/indicators/oscillators/macd",
  },
  {
    title:
      "Fidelity – MACD Technical Indicator Guide",
    url:
      "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/ma",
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
    "MACD Indicator",
    "Moving Average Convergence Divergence",
    "Technical Analysis",
    "Trading Indicators",
    "Moving Averages",
    "MACD Divergence",
    "MACD Histogram",
    "Momentum Indicators",
    "Forex Trading",
    "Gold Trading",
    "Learn Trading",
  ],

  keywords: [
    "MACD indicator",
    "MACD explained",
    "how to use MACD indicator",
    "best MACD settings",
    "MACD trading strategy",
    "MACD crossover",
    "MACD divergence",
    "MACD histogram explained",
    "MACD indicator for forex",
    "MACD indicator for gold trading",
    "MACD settings for scalping",
    "MACD vs RSI",
    "MACD indicator MetaTrader 5",
    "MACD TradingView",
    "how to calculate MACD",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Moving Average Convergence Divergence",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Exponential Moving Average",
    },
    {
      "@type": "Thing",
      name: "Momentum Indicators",
    },
    {
      "@type": "Thing",
      name: "Forex Trading",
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
    id: "what-is-macd",
    label: "What Is the MACD Indicator?",
  },
  {
    id: "macd-components",
    label: "Components of the MACD Indicator",
  },
  {
    id: "macd-calculation",
    label: "How to Calculate MACD",
  },
  {
    id: "macd-settings",
    label: "MACD Indicator Settings",
  },
  {
    id: "macd-signals",
    label: "How to Read MACD Trading Signals",
  },
  {
    id: "macd-histogram",
    label: "Understanding the MACD Histogram",
  },
  {
    id: "macd-divergence",
    label: "MACD Divergence Explained",
  },
  {
    id: "macd-platforms",
    label: "MACD on MT4, MT5 and TradingView",
  },
  {
    id: "macd-strategies",
    label: "MACD Trading Strategies",
  },
  {
    id: "macd-vs-other-indicators",
    label: "MACD vs Other Technical Indicators",
  },
  {
    id: "macd-advantages-limitations",
    label: "Advantages and Limitations of MACD",
  },
  {
    id: "faq",
    label: "Frequently Asked Questions",
  },
];

/* =========================================================
   BROKER SELECTION AND DATABASE
========================================================= */

const BROKER_SLUGS = [
  "icmarkets",
  "xs",
  "exness",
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
        "[MACD Indicator EN]",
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
      "[MACD Indicator EN]",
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
    return "scale-105";
  }

  return "scale-110";
}

/* =========================================================
   SHARED UI COMPONENTS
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

function NumberValue({
  children,
  color = "navy",
}: {
  children: ReactNode;
  color?: "navy" | "green" | "red" | "blue" | "gold";
}) {
  const colors = {
    navy: "text-[#102747]",
    green: "text-emerald-700",
    red: "text-red-600",
    blue: "text-[#176ac8]",
    gold: "text-[#98731c]",
  };

  return (
    <bdi
      className={`font-black tabular-nums ${colors[color]}`}
    >
      {children}
    </bdi>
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
    <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">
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
   MACD SVG CHART

   Illustrative values.
   Histogram = MACD - Signal
========================================================= */

type MacdChartProps = {
  macd: number[];
  signal: number[];
  highlight?: "crossover" | "zero";
  label: string;
};

function MacdChart({
  macd,
  signal,
  highlight,
  label,
}: MacdChartProps) {
  const width = 640;
  const height = 250;

  const left = 32;
  const right = 612;
  const top = 18;
  const bottom = 224;

  const count = Math.min(
    macd.length,
    signal.length
  );

  const macdValues =
    macd.slice(0, count);

  const signalValues =
    signal.slice(0, count);

  const histogram = macdValues.map(
    (value, index) =>
      value - signalValues[index]
  );

  const maxValue =
    Math.max(
      0.001,
      ...macdValues.map(Math.abs),
      ...signalValues.map(Math.abs),
      ...histogram.map(Math.abs)
    ) * 1.2;

  const x = (index: number): number =>
    left +
    (index / Math.max(1, count - 1)) *
      (right - left);

  const y = (value: number): number =>
    top +
    ((maxValue - value) /
      (maxValue * 2)) *
      (bottom - top);

  const zeroY = y(0);

  const macdPoints = macdValues
    .map(
      (value, index) =>
        `${x(index)},${y(value)}`
    )
    .join(" ");

  const signalPoints = signalValues
    .map(
      (value, index) =>
        `${x(index)},${y(value)}`
    )
    .join(" ");

  const barWidth = Math.min(
    24,
    ((right - left) /
      Math.max(1, count)) *
      0.65
  );

  const crossings: {
    cx: number;
    cy: number;
  }[] = [];

  if (highlight) {
    for (let index = 1; index < count; index++) {
      const previous =
        highlight === "zero"
          ? macdValues[index - 1]
          : histogram[index - 1];

      const current =
        highlight === "zero"
          ? macdValues[index]
          : histogram[index];

      const crossed =
        (previous < 0 && current >= 0) ||
        (previous > 0 && current <= 0);

      if (!crossed) {
        continue;
      }

      const fraction =
        previous / (previous - current);

      const markerX =
        x(index - 1) +
        fraction *
          (x(index) - x(index - 1));

      const markerValue =
        highlight === "zero"
          ? 0
          : macdValues[index - 1] +
            fraction *
              (
                macdValues[index] -
                macdValues[index - 1]
              );

      crossings.push({
        cx: markerX,
        cy: y(markerValue),
      });
    }
  }

  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 sm:p-4"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={label}
        className="h-auto w-full"
      >
        {Array.from(
          { length: 6 },
          (_, index) => index
        ).map((index) => {
          const gy =
            top +
            (index / 5) *
              (bottom - top);

          return (
            <line
              key={`horizontal-${index}`}
              x1={left - 10}
              y1={gy}
              x2={right + 10}
              y2={gy}
              stroke="#e9eef4"
              strokeWidth="1"
            />
          );
        })}

        {Array.from(
          { length: 8 },
          (_, index) => index
        ).map((index) => {
          const gx =
            left +
            (index / 7) *
              (right - left);

          return (
            <line
              key={`vertical-${index}`}
              x1={gx}
              y1={top}
              x2={gx}
              y2={bottom}
              stroke="#edf1f6"
              strokeWidth="1"
            />
          );
        })}

        <line
          x1={left - 12}
          y1={zeroY}
          x2={right + 14}
          y2={zeroY}
          stroke="#94a3b8"
          strokeWidth="1.5"
          strokeDasharray="6 5"
        />

        {histogram.map((value, index) => (
          <rect
            key={index}
            x={x(index) - barWidth / 2}
            y={Math.min(zeroY, y(value))}
            width={barWidth}
            height={Math.abs(y(value) - zeroY)}
            rx="2"
            fill={
              value >= 0
                ? "#15966c"
                : "#d65b5b"
            }
            opacity="0.6"
          />
        ))}

        <polyline
          points={signalPoints}
          fill="none"
          stroke="#d1a238"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <polyline
          points={macdPoints}
          fill="none"
          stroke="#176ac8"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {crossings.map((marker, index) => (
          <g key={index}>
            <line
              x1={marker.cx}
              y1={top}
              x2={marker.cx}
              y2={bottom}
              stroke="#94a3b8"
              strokeDasharray="4 4"
              opacity="0.7"
            />

            <circle
              cx={marker.cx}
              cy={marker.cy}
              r="7"
              fill="#ffffff"
              stroke="#176ac8"
              strokeWidth="3"
            />
          </g>
        ))}

        <text
          x={right + 14}
          y={zeroY - 6}
          fill="#64748b"
          fontSize="11"
          textAnchor="end"
        >
          0
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] font-bold text-slate-600 sm:text-xs">
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-5 rounded-full bg-[#176ac8]" />
          MACD
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-1 w-5 rounded-full bg-[#d1a238]" />
          Signal
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-[#15966c]" />
          Histogram
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   INTRODUCTION CHART
========================================================= */

function MacdOverview() {
  return (
    <Panel
      title="Understanding the MACD Indicator"
      icon={<ChartNoAxesCombined size={21} />}
      footnote="Illustrative chart showing the relationship between the MACD line, signal line, histogram and zero line. It does not represent historical market data."
    >
      <MacdChart
        macd={[
          -0.2, -0.45, -0.7, -0.8,
          -0.65, -0.3, 0.05, 0.4,
          0.8, 1.0, 0.9, 0.65,
          0.3, 0.05, -0.25, -0.5,
          -0.4, -0.1,
        ]}
        signal={[
          -0.1, -0.2, -0.35, -0.5,
          -0.6, -0.55, -0.4, -0.15,
          0.15, 0.4, 0.6, 0.7,
          0.6, 0.45, 0.2, -0.05,
          -0.2, -0.25,
        ]}
        label="Illustrative chart showing the components of the MACD indicator"
      />
    </Panel>
  );
}

/* =========================================================
   MACD COMPONENTS
========================================================= */

function MacdComponentsPanel() {
  const items = [
    {
      title: "MACD Line",
      formula: "EMA 12 − EMA 26",
      description:
        "Represents the difference between a faster exponential moving average and a slower exponential moving average.",
      color: "#176ac8",
      background: "bg-[#edf4fc]",
      icon: Activity,
    },
    {
      title: "Signal Line",
      formula: "EMA 9 / SMA 9",
      description:
        "A moving average of MACD values. The average type depends on the platform and indicator settings.",
      color: "#b38a2f",
      background: "bg-[#fbf3df]",
      icon: Activity,
    },
    {
      title: "Histogram",
      formula: "MACD − Signal",
      description:
        "Displays the difference between the MACD and signal lines in the conventional indicator layout.",
      color: "#14876b",
      background: "bg-emerald-50",
      icon: BarChart3,
    },
    {
      title: "Zero Line",
      formula: "0",
      description:
        "Separates positive and negative readings and reflects the relationship between the two moving averages.",
      color: "#64748b",
      background: "bg-slate-100",
      icon: ArrowLeftRight,
    },
  ];

  return (
    <Panel
      title="The Four Main Components of MACD"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${item.background}`}
                  style={{ color: item.color }}
                >
                  <Icon size={23} />
                </span>

                <div className="min-w-0 text-[13px] font-black text-[#102747] sm:text-sm">
                  {item.title}
                </div>
              </div>

              <div
                dir="ltr"
                className={`mt-3 rounded-lg px-3 py-2.5 text-center text-xs font-black sm:text-sm ${item.background}`}
                style={{ color: item.color }}
              >
                {item.formula}
              </div>

              <div className="mt-3 text-xs leading-6 text-slate-600">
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
   MACD CALCULATION EXAMPLE
========================================================= */

function MacdCalculationExample() {
  return (
    <Panel
      title="Practical MACD Calculation Example"
      icon={<Calculator size={21} />}
      footnote="Hypothetical values for educational purposes. The signal line value is assumed because calculating it requires a series of previous MACD readings."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {[
          {
            label: "Fast Moving Average",
            name: "EMA 12",
            value: "1.0850",
            color: "text-[#176ac8]",
          },
          {
            label: "Slow Moving Average",
            name: "EMA 26",
            value: "1.0820",
            color: "text-[#98731c]",
          },
        ].map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6"
          >
            <div className="text-xs font-bold text-slate-500">
              {item.label}
            </div>

            <div className="mt-2 text-xs font-black text-[#102747] sm:text-sm">
              {item.name}
            </div>

            <div
              className={`mt-3 text-2xl font-black tabular-nums sm:text-3xl ${item.color}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl bg-[#102747] p-4 text-center sm:p-6">
        <div className="text-xs font-bold text-white/80 sm:text-sm">
          MACD Line Value
        </div>

        <div className="mt-3 text-sm font-bold text-white sm:text-lg">
          1.0850 − 1.0820
        </div>

        <div className="mt-2 text-3xl font-black tabular-nums text-[#e8bd64] sm:text-4xl">
          0.0030
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <div className="text-xs font-bold text-slate-500">
            Assumed Signal Line
          </div>

          <div className="mt-2 text-xl font-black text-[#98731c] sm:text-2xl">
            0.0020
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
          <div className="text-xs font-bold text-emerald-700">
            Histogram
          </div>

          <div className="mt-2 text-xl font-black text-emerald-700 sm:text-2xl">
            0.0010
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MACD SETTINGS
========================================================= */

function MacdSettingsPanel() {
  return (
    <Panel
      title="Comparing MACD Indicator Settings"
      icon={<Settings2 size={21} />}
      footnote="12, 26, 9 is the conventional setting. The alternatives are illustrative configurations, not verified performance results or guarantees of profitability."
    >
      <DataTable
        headers={[
          "Settings",
          "Sensitivity",
          "Characteristics",
        ]}
        rows={[
          [
            <NumberValue
              key="default"
              color="blue"
            >
              12, 26, 9
            </NumberValue>,
            "Moderate",
            "Conventional default setting",
          ],
          [
            <NumberValue key="fast">
              5, 13, 6
            </NumberValue>,
            "High",
            "Faster response to price changes",
          ],
          [
            <NumberValue key="medium">
              8, 21, 5
            </NumberValue>,
            "Relatively high",
            "More responsive readings",
          ],
          [
            <NumberValue key="slow">
              19, 39, 9
            </NumberValue>,
            "Lower",
            "Slower and smoother response",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   CROSSOVER SIGNALS
========================================================= */

function MacdSignalsPanel() {
  const signals = [
    {
      title: "Bullish Crossover",
      icon: TrendingUp,
      color: "text-emerald-700",
      background: "bg-emerald-50",
      macd: [
        -0.35, -0.6, -0.8, -0.65,
        -0.4, -0.1, 0.2, 0.5,
        0.75, 0.8,
      ],
      signal: [
        -0.1, -0.25, -0.4, -0.5,
        -0.5, -0.4, -0.2, 0.05,
        0.3, 0.5,
      ],
      highlight: "crossover" as const,
      description:
        "Occurs when the MACD line crosses above the signal line, potentially reflecting improving upward momentum.",
    },
    {
      title: "Bearish Crossover",
      icon: TrendingDown,
      color: "text-red-600",
      background: "bg-red-50",
      macd: [
        0.35, 0.6, 0.8, 0.65,
        0.4, 0.1, -0.2, -0.5,
        -0.75, -0.8,
      ],
      signal: [
        0.1, 0.25, 0.4, 0.5,
        0.5, 0.4, 0.2, -0.05,
        -0.3, -0.5,
      ],
      highlight: "crossover" as const,
      description:
        "Occurs when the MACD line crosses below the signal line, potentially reflecting increasing downward momentum.",
    },
    {
      title: "Bullish Zero-Line Crossover",
      icon: TrendingUp,
      color: "text-emerald-700",
      background: "bg-emerald-50",
      macd: [
        -0.8, -0.7, -0.5, -0.3,
        -0.1, 0.15, 0.4, 0.65,
        0.8, 0.9,
      ],
      signal: [
        -0.85, -0.8, -0.7, -0.55,
        -0.4, -0.2, 0.05, 0.25,
        0.45, 0.65,
      ],
      highlight: "zero" as const,
      description:
        "The faster moving average becomes higher than the slower moving average.",
    },
    {
      title: "Bearish Zero-Line Crossover",
      icon: TrendingDown,
      color: "text-red-600",
      background: "bg-red-50",
      macd: [
        0.8, 0.7, 0.5, 0.3,
        0.1, -0.15, -0.4, -0.65,
        -0.8, -0.9,
      ],
      signal: [
        0.85, 0.8, 0.7, 0.55,
        0.4, 0.2, -0.05, -0.25,
        -0.45, -0.65,
      ],
      highlight: "zero" as const,
      description:
        "The faster moving average becomes lower than the slower moving average.",
    },
  ];

  return (
    <Panel
      title="Four Common MACD Signals"
      icon={<ArrowLeftRight size={21} />}
      footnote="Charts use hypothetical indicator values and are intended for educational purposes, not actual trading signals."
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {signals.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.background} ${item.color}`}
                >
                  <Icon size={21} />
                </span>

                <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                  {item.title}
                </div>
              </div>

              <MacdChart
                macd={item.macd}
                signal={item.signal}
                highlight={item.highlight}
                label={item.title}
              />

              <div className="mt-3 text-xs leading-6 text-slate-600">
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
   HISTOGRAM VISUALIZATION
========================================================= */

function HistogramChart({
  values,
}: {
  values: number[];
}) {
  const zeroY = 72;

  return (
    <svg
      viewBox="0 0 240 144"
      role="img"
      aria-label="Illustrative MACD histogram momentum bars"
      className="h-auto w-full"
    >
      <line
        x1="12"
        y1={zeroY}
        x2="228"
        y2={zeroY}
        stroke="#94a3b8"
        strokeDasharray="5 4"
      />

      {values.map((value, index) => {
        const barHeight =
          Math.abs(value);

        return (
          <rect
            key={index}
            x={24 + index * 40}
            y={
              value >= 0
                ? zeroY - barHeight
                : zeroY
            }
            width="29"
            height={barHeight}
            rx="3"
            fill={
              value >= 0
                ? "#14876b"
                : "#cd5555"
            }
            opacity="0.9"
          />
        );
      })}
    </svg>
  );
}

function HistogramPanel() {
  const items = [
    {
      title: "Increasing Positive Momentum",
      values: [12, 22, 34, 46, 58],
      description:
        "The positive difference between MACD and the signal line expands.",
      color: "text-emerald-700",
    },
    {
      title: "Decreasing Positive Momentum",
      values: [58, 46, 34, 22, 12],
      description:
        "MACD remains above the signal line, but the difference narrows.",
      color: "text-emerald-700",
    },
    {
      title: "Increasing Negative Momentum",
      values: [-12, -22, -34, -46, -58],
      description:
        "The negative difference between MACD and the signal line expands.",
      color: "text-red-600",
    },
    {
      title: "Decreasing Negative Momentum",
      values: [-58, -46, -34, -22, -12],
      description:
        "MACD remains below the signal line, but the negative difference narrows.",
      color: "text-red-600",
    },
  ];

  return (
    <Panel
      title="Four MACD Histogram Conditions"
      icon={<BarChart3 size={21} />}
      footnote="Colors are illustrative and may differ according to the charting platform and indicator settings."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
          >
            <div
              className={`text-center text-xs font-black leading-5 sm:text-sm ${item.color}`}
            >
              {item.title}
            </div>

            <div dir="ltr">
              <HistogramChart
                values={item.values}
              />
            </div>

            <div className="text-center text-[10px] leading-5 text-slate-600 sm:text-xs sm:leading-6">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   DIVERGENCE CHART
========================================================= */

type DivergenceChartProps = {
  prices: number[];
  macd: number[];
  pivotA: number;
  pivotB: number;
  color: string;
  label: string;
};

function DivergenceChart({
  prices,
  macd,
  pivotA,
  pivotB,
  color,
  label,
}: DivergenceChartProps) {
  const left = 22;
  const right = 318;

  const pointX = (
    index: number,
    length: number
  ): number =>
    left +
    (index /
      Math.max(1, length - 1)) *
      (right - left);

  function makeY(
    values: number[],
    top: number,
    bottom: number
  ): (value: number) => number {
    const min = Math.min(...values);
    const max = Math.max(...values);

    const padding =
      Math.max((max - min) * 0.15, 0.001);

    const low = min - padding;
    const high = max + padding;

    return (value: number): number =>
      top +
      ((high - value) /
        (high - low)) *
        (bottom - top);
  }

  const priceY = makeY(
    prices,
    22,
    104
  );

  const macdY = makeY(
    macd,
    147,
    229
  );

  const pricePoints = prices
    .map(
      (value, index) =>
        `${pointX(index, prices.length)},${priceY(value)}`
    )
    .join(" ");

  const macdPoints = macd
    .map(
      (value, index) =>
        `${pointX(index, macd.length)},${macdY(value)}`
    )
    .join(" ");

  return (
    <svg
      viewBox="0 0 340 246"
      role="img"
      aria-label={label}
      className="h-auto w-full"
    >
      <rect
        x="5"
        y="6"
        width="330"
        height="110"
        rx="8"
        fill="#f7f9fc"
      />

      <rect
        x="5"
        y="131"
        width="330"
        height="110"
        rx="8"
        fill="#f7f9fc"
      />

      {[35, 60, 85, 160, 185, 210].map(
        (y) => (
          <line
            key={y}
            x1="18"
            y1={y}
            x2="322"
            y2={y}
            stroke="#e4e9ef"
          />
        )
      )}

      <text
        x="15"
        y="20"
        fontSize="10"
        fontWeight="bold"
        fill="#64748b"
      >
        Price
      </text>

      <text
        x="15"
        y="145"
        fontSize="10"
        fontWeight="bold"
        fill="#64748b"
      >
        MACD
      </text>

      {[pivotA, pivotB].map((pivot) => (
        <line
          key={pivot}
          x1={pointX(pivot, prices.length)}
          y1="18"
          x2={pointX(pivot, macd.length)}
          y2="230"
          stroke="#94a3b8"
          strokeDasharray="4 4"
          opacity="0.5"
        />
      ))}

      <polyline
        points={pricePoints}
        fill="none"
        stroke="#102747"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <polyline
        points={macdPoints}
        fill="none"
        stroke="#176ac8"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <line
        x1={pointX(pivotA, prices.length)}
        y1={priceY(prices[pivotA])}
        x2={pointX(pivotB, prices.length)}
        y2={priceY(prices[pivotB])}
        stroke={color}
        strokeWidth="3"
        strokeDasharray="5 3"
      />

      <line
        x1={pointX(pivotA, macd.length)}
        y1={macdY(macd[pivotA])}
        x2={pointX(pivotB, macd.length)}
        y2={macdY(macd[pivotB])}
        stroke={color}
        strokeWidth="3"
        strokeDasharray="5 3"
      />

      {[pivotA, pivotB].map((pivot) => (
        <g key={pivot}>
          <circle
            cx={pointX(pivot, prices.length)}
            cy={priceY(prices[pivot])}
            r="4.5"
            fill="white"
            stroke={color}
            strokeWidth="2.5"
          />

          <circle
            cx={pointX(pivot, macd.length)}
            cy={macdY(macd[pivot])}
            r="4.5"
            fill="white"
            stroke={color}
            strokeWidth="2.5"
          />
        </g>
      ))}
    </svg>
  );
}

function DivergencePanel() {
  const cases = [
    {
      title: "Regular Bullish Divergence",
      prices: [
        105, 103, 100, 103, 104,
        101, 97, 100, 103,
      ],
      macd: [
        -0.2, -0.5, -0.9, -0.45,
        -0.2, -0.35, -0.55, -0.15, 0.1,
      ],
      description:
        "Price forms a lower low while MACD forms a higher low.",
      implication:
        "May indicate weakening downward momentum.",
      color: "#14876b",
      background: "bg-emerald-50",
    },
    {
      title: "Regular Bearish Divergence",
      prices: [
        97, 100, 105, 102, 101,
        104, 109, 106, 103,
      ],
      macd: [
        0.2, 0.5, 0.9, 0.45,
        0.2, 0.35, 0.55, 0.15, -0.1,
      ],
      description:
        "Price forms a higher high while MACD forms a lower high.",
      implication:
        "May indicate weakening upward momentum.",
      color: "#b94c4c",
      background: "bg-red-50",
    },
    {
      title: "Hidden Bullish Divergence",
      prices: [
        105, 102, 100, 106, 108,
        106, 104, 109, 112,
      ],
      macd: [
        -0.1, -0.3, -0.5, 0.1,
        0.3, -0.5, -0.9, -0.2, 0.4,
      ],
      description:
        "Price forms a higher low while MACD forms a lower low.",
      implication:
        "May be consistent with an existing uptrend continuing.",
      color: "#14876b",
      background: "bg-emerald-50",
    },
    {
      title: "Hidden Bearish Divergence",
      prices: [
        100, 103, 105, 99, 97,
        99, 101, 96, 93,
      ],
      macd: [
        0.1, 0.3, 0.5, -0.1,
        -0.3, 0.5, 0.9, 0.2, -0.4,
      ],
      description:
        "Price forms a lower high while MACD forms a higher high.",
      implication:
        "May be consistent with an existing downtrend continuing.",
      color: "#b94c4c",
      background: "bg-red-50",
    },
  ];

  return (
    <Panel
      title="Four Types of MACD Divergence"
      icon={<ChartNoAxesCombined size={21} />}
      footnote="Independent schematic illustrations for educational purposes. They are not historical market data or strategy backtest results."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {cases.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="text-center text-sm font-black text-[#102747]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-3"
            >
              <DivergenceChart
                prices={item.prices}
                macd={item.macd}
                pivotA={2}
                pivotB={6}
                color={item.color}
                label={item.title}
              />
            </div>

            <div className="mt-2 text-xs leading-6 text-slate-600">
              {item.description}
            </div>

            <div
              className={`mt-3 rounded-lg p-2.5 text-center text-[11px] font-bold leading-5 ${item.background}`}
              style={{ color: item.color }}
            >
              {item.implication}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MACD PLATFORM COMPARISON
========================================================= */

function PlatformComparison() {
  return (
    <Panel
      title="MACD on MetaTrader and TradingView"
      icon={<Monitor size={21} />}
      footnote="This comparison describes the standard built-in MetaTrader indicator and conventional exponential moving average settings on TradingView. Custom indicators and modified settings may differ."
    >
      <DataTable
        headers={[
          "Component",
          "MetaTrader 4/5",
          "TradingView",
        ]}
        rows={[
          [
            "Fast Average",
            "EMA 12",
            "EMA 12",
          ],
          [
            "Slow Average",
            "EMA 26",
            "EMA 26",
          ],
          [
            "Signal Line",
            "SMA 9",
            "EMA 9 by default",
          ],
          [
            "Histogram",
            "MACD value",
            "MACD − Signal",
          ],
          [
            "MACD Display",
            "Bars in built-in indicator",
            "Separate line",
          ],
          [
            "Zero Line",
            "Available",
            "Available",
          ],
        ]}
      />
    </Panel>
  );
}

function PlatformSteps() {
  const platforms = [
    {
      title: "Adding MACD on MT4 and MT5",
      steps: [
        "Open the financial instrument chart.",
        "Select Insert from the top menu.",
        "Go to Indicators, then Oscillators.",
        "Select MACD and configure its settings.",
        "Click OK to display the indicator.",
      ],
    },
    {
      title: "Adding MACD on TradingView",
      steps: [
        "Open the financial instrument chart.",
        "Select the Indicators menu.",
        "Search for MACD.",
        "Choose the built-in MACD indicator.",
        "Open settings to adjust periods and moving average types.",
      ],
    },
  ];

  return (
    <Panel
      title="How to Add MACD to a Trading Chart"
      icon={<Settings2 size={21} />}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {platforms.map((platform) => (
          <div
            key={platform.title}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                <Monitor size={21} />
              </span>

              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                {platform.title}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {platform.steps.map((step, index) => (
                <div
                  key={step}
                  className="flex items-start gap-2.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf4fc] text-xs font-black text-[#176ac8]">
                    {index + 1}
                  </span>

                  <span className="pt-1 text-xs leading-6 text-slate-600">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HORIZONTAL BROKER CARDS

   Improved mobile logo dimensions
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

      {/* HEADER */}

      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3 sm:px-6 sm:py-4">
        <ShieldCheck
          size={22}
          className="shrink-0 text-[#e1b95c]"
        />

        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-base lg:text-[17px]">
          Brokers Offering Technical Analysis Platforms
        </h3>
      </div>

      {/* BROKER LIST */}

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

              {/* BROKER INFORMATION - TABLET & DESKTOP */}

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

                  Technical Analysis
                </div>

                <div className="mt-1 hidden text-[11px] leading-5 text-slate-500 xl:block">
                  Trading platforms, technical indicators and accounts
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

      {/* DISCLOSURE */}

      <div className="border-t border-slate-200 bg-white/80 px-3 py-3 text-[10px] leading-5 text-slate-500 sm:px-5 sm:text-xs sm:leading-6">
        Broker logos, ratings and account links are
        retrieved dynamically from the Broker Alarab
        database. These brokers are examples for
        comparing trading platforms and are not ranked
        according to MACD indicator quality. Platform
        availability and account conditions may vary
        depending on the legal entity and country of
        residence. Broker Alarab may earn a commission
        from referral links.
      </div>
    </div>
  );
}

/* =========================================================
   TECHNICAL ANALYSIS CTA
========================================================= */

function TechnicalAnalysisCTA() {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-blue-100 bg-[#edf4fc] p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">
            <ChartNoAxesCombined size={27} />
          </span>

          <div className="min-w-0">
            <div className="text-[13px] font-black text-[#102747] sm:text-base">
              Explore Financial Market Technical Analysis
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
              Examine forex, gold and silver trends
              using MACD, RSI, moving averages
              and other technical indicators.
            </div>
          </div>
        </div>

        <Link
          href={LINKS.technicalAnalysis}
          className="flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-xs font-black !text-white !no-underline transition hover:bg-[#1058a9]"
        >
          Technical Analysis

          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   STRATEGY COMPARISON
========================================================= */

function StrategiesPanel() {
  const strategies = [
    {
      icon: TrendingUp,
      title: "MACD and the 200-Period Moving Average",
      description:
        "Examine longer-term trend conditions using a moving average and compare them with momentum changes identified by MACD.",
      limitation:
        "Signals can lag behind rapid changes in market direction.",
    },
    {
      icon: Activity,
      title: "MACD and RSI",
      description:
        "Compare momentum changes and moving average relationships with relative price strength readings.",
      limitation:
        "Agreement between indicators does not guarantee a successful trade.",
    },
    {
      icon: Target,
      title: "MACD with Support and Resistance",
      description:
        "Study momentum changes near important price levels or when previous market levels are being tested.",
      limitation:
        "Breakouts may fail and prices may continue in their previous direction.",
    },
    {
      icon: Clock3,
      title: "MACD and Multiple Timeframes",
      description:
        "Compare broader market trends with shorter-term momentum readings across different chart timeframes.",
      limitation:
        "Technical signals can conflict across different timeframes.",
    },
  ];

  return (
    <Panel
      title="Four Ways to Combine MACD with Technical Analysis"
      icon={<Layers3 size={21} />}
      footnote="These are examples of analytical approaches, not strategies with verified profitability or guaranteed outcomes."
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
        {strategies.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={22} />
                </span>

                <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                  {item.title}
                </div>
              </div>

              <div className="mt-3 text-xs leading-6 text-slate-600">
                {item.description}
              </div>

              <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-[11px] leading-5 text-amber-800">
                <AlertTriangle
                  size={15}
                  className="mt-0.5 shrink-0"
                />

                {item.limitation}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   MULTIPLE TIMEFRAME EXAMPLE
========================================================= */

function MultiTimeframePanel() {
  const timeframes = [
    {
      frame: "D1",
      name: "Daily Timeframe",
      state: "MACD Above Zero",
      interpretation:
        "The faster moving average is above the slower average on the daily chart.",
      color: "text-emerald-700",
      background: "bg-emerald-50",
    },
    {
      frame: "H4",
      name: "Four-Hour Timeframe",
      state: "Bearish Crossover",
      interpretation:
        "Potential weakening of momentum on the intermediate timeframe.",
      color: "text-red-600",
      background: "bg-red-50",
    },
    {
      frame: "H1",
      name: "One-Hour Timeframe",
      state: "Bullish Crossover",
      interpretation:
        "Potential improvement in shorter-term momentum.",
      color: "text-emerald-700",
      background: "bg-emerald-50",
    },
  ];

  return (
    <Panel
      title="MACD Across Different Trading Timeframes"
      icon={<Clock3 size={21} />}
      footnote="Hypothetical example illustrating differing MACD readings, not an actual market assessment."
    >
      <div className="space-y-2">
        {timeframes.map((item) => (
          <div
            key={item.frame}
            className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:flex-nowrap sm:p-4"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-sm font-black text-white">
              {item.frame}
            </span>

            <div className="min-w-0 flex-1">
              <div className="text-xs font-black text-[#102747] sm:text-sm">
                {item.name}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs">
                {item.interpretation}
              </div>
            </div>

            <span
              className={`rounded-lg px-3 py-2 text-[11px] font-bold sm:text-xs ${item.background} ${item.color}`}
            >
              {item.state}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   TECHNICAL INDICATORS COMPARISON
========================================================= */

function IndicatorsComparison() {
  return (
    <Panel
      title="MACD vs Other Technical Indicators"
      icon={<Scale size={21} />}
    >
      <DataTable
        headers={[
          "Indicator",
          "Main Function",
          "What It Measures",
        ]}
        rows={[
          [
            <NumberValue key="macd" color="blue">
              MACD
            </NumberValue>,
            "Trend and momentum",
            "Relationship between moving averages",
          ],
          [
            <NumberValue key="rsi">
              RSI
            </NumberValue>,
            "Relative strength",
            "Momentum of price movements",
          ],
          [
            <NumberValue key="stochastic">
              Stochastic
            </NumberValue>,
            "Momentum oscillator",
            "Closing price relative to a price range",
          ],
          [
            <NumberValue key="adx">
              ADX
            </NumberValue>,
            "Trend strength",
            "Strength of a trend, not its direction",
          ],
          [
            <NumberValue key="atr">
              ATR
            </NumberValue>,
            "Volatility",
            "Average true price range",
          ],
          [
            <NumberValue key="ma">
              MA
            </NumberValue>,
            "Trend following",
            "Average price",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND LIMITATIONS
========================================================= */

function ProsConsPanel() {
  const advantages = [
    "Helps examine market trends and momentum.",
    "Can be applied across different markets and timeframes.",
    "Illustrates the relationship between moving averages.",
    "Helps identify momentum changes and divergence.",
    "Can be combined with other technical analysis tools.",
  ];

  const limitations = [
    "Uses historical prices and incorporates a degree of lag.",
    "May produce repeated crossovers in sideways markets.",
    "Does not independently determine stop loss levels.",
    "Readings can differ according to platform settings.",
    "Cannot guarantee price direction or trading success.",
  ];

  return (
    <Panel
      title="Advantages and Disadvantages of MACD"
      icon={<Scale size={21} />}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2.5 font-black text-emerald-700">
            <CheckCircle2 size={22} />
            Advantages
          </div>

          <div className="mt-4 space-y-3">
            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-xs leading-6 text-slate-600 sm:text-sm"
              >
                <CheckCircle2
                  size={17}
                  className="mt-1 shrink-0 text-emerald-700"
                />

                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-amber-100 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2.5 font-black text-amber-700">
            <AlertTriangle size={22} />
            Limitations
          </div>

          <div className="mt-4 space-y-3">
            {limitations.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-xs leading-6 text-slate-600 sm:text-sm"
              >
                <AlertTriangle
                  size={17}
                  className="mt-1 shrink-0 text-amber-700"
                />

                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   SIDEWAYS MARKET EXAMPLE
========================================================= */

function SidewaysMarketExample() {
  return (
    <Panel
      title="Why MACD Can Produce False Signals in Sideways Markets"
      icon={<Activity size={21} />}
      footnote="Educational illustration of repeated crossovers around the zero line during hypothetical range-bound market conditions."
    >
      <MacdChart
        macd={[
          0.05, 0.2, 0.05, -0.2,
          -0.05, 0.25, 0.08, -0.18,
          -0.04, 0.22, 0.04, -0.16,
          -0.04, 0.17,
        ]}
        signal={[
          0, 0.07, 0.08, 0,
          -0.08, 0, 0.08, 0.02,
          -0.06, 0.02, 0.09, 0.01,
          -0.04, 0.02,
        ]}
        highlight="crossover"
        label="Repeated MACD crossovers during sideways market conditions"
      />

      <div className="mt-3 rounded-lg border border-amber-100 bg-amber-50 p-3 text-xs leading-6 text-amber-800">
        Repeated crossovers do not necessarily
        represent multiple trading opportunities.
        They may reflect the absence of a clear
        trend and price fluctuations within a
        limited range.
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES AND TOOLS
========================================================= */

function RelatedArticles() {
  const items = [
    {
      title: "Learn Trading",
      href: LINKS.learnTrading,
      icon: BookOpen,
    },
    {
      title: "Financial Market Technical Analysis",
      href: LINKS.technicalAnalysis,
      icon: ChartNoAxesCombined,
    },
    {
      title: "MT5 vs cTrader",
      href: LINKS.platforms,
      icon: Monitor,
    },
    {
      title: "Gold Trading for Beginners",
      href: LINKS.goldTrading,
      icon: TrendingUp,
    },
    {
      title: "High Leverage Trading Risks",
      href: LINKS.leverage,
      icon: AlertTriangle,
    },
    {
      title: "Position Size Calculator",
      href: LINKS.lotCalculator,
      icon: Calculator,
    },
  ];

  return (
    <Panel
      title="Related Trading Guides and Tools"
      icon={<BookOpen size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50/50 sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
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
   OFFICIAL SOURCES
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="Sources and Further Reading"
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

export default async function MacdIndicatorEnglishPage() {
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
            <Strong>MACD indicator</Strong>{" "}
            is one of the most widely used
            technical analysis indicators for
            examining market trends and changes
            in price momentum.
          </Paragraph>

          <Paragraph>
            MACD compares two moving averages
            to help traders understand the
            relationship between shorter-term
            and longer-term price movements,
            while highlighting potential
            changes in market momentum.
          </Paragraph>

          <Paragraph>
            The indicator can be applied across
            numerous financial markets, including
            forex, gold, silver, stocks, stock
            indices and commodities.
          </Paragraph>

          <Paragraph>
            In this educational guide, Broker
            Alarab explains how the MACD indicator
            works, how it is calculated, how to
            interpret its crossover signals,
            histogram and divergences, and how
            traders use it alongside other
            technical analysis tools.
          </Paragraph>

          <MacdOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-macd"
        eyebrow="Technical Analysis Fundamentals"
        title="What Is the MACD Indicator?"
      >
        <Paragraph>
          MACD stands for{" "}
          <Strong>
            Moving Average Convergence
            Divergence
          </Strong>
          . It is a technical indicator that
          measures the relationship between
          two moving averages of a financial
          instrument.
        </Paragraph>

        <Paragraph>
          The conventional MACD calculation
          subtracts a slower exponential
          moving average from a faster
          exponential moving average.
        </Paragraph>

        <Paragraph>
          By examining how the difference
          between these averages changes,
          traders can study the direction
          and momentum of recent price
          movements relative to longer-term
          price activity.
        </Paragraph>

        <SubHeading>
          Why is MACD called convergence and divergence?
        </SubHeading>

        <Paragraph>
          When the faster moving average
          moves further away from the
          slower average, the difference
          between them expands.
        </Paragraph>

        <Paragraph>
          When the moving averages begin
          moving closer together, their
          difference narrows. These changes
          are reflected in the MACD line
          and may provide information about
          changes in market momentum.
        </Paragraph>

        <SubHeading>
          Is MACD a trend or momentum indicator?
        </SubHeading>

        <Paragraph>
          MACD combines characteristics of
          trend-following indicators and
          momentum oscillators because it
          is calculated from moving averages
          and examines changes in their
          relationship.
        </Paragraph>

        <Note
          title="Momentum and price direction are different"
          tone="blue"
        >
          Prices can continue rising while
          upward momentum weakens. Similarly,
          prices may continue declining even
          when downward momentum decreases.
          Understanding this distinction is
          important when interpreting MACD.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="macd-components"
        eyebrow="Indicator Components"
        title="The Main Components of the MACD Indicator"
      >
        <Paragraph>
          The conventional MACD indicator
          consists of a MACD line, a signal
          line, a histogram and a zero
          reference line that separates
          positive and negative readings.
        </Paragraph>

        <MacdComponentsPanel />

        <SubHeading>
          The MACD line
        </SubHeading>

        <Paragraph>
          The MACD line represents the
          difference between a faster
          exponential moving average and
          a slower exponential moving
          average.
        </Paragraph>

        <Paragraph>
          The conventional settings use
          a 12-period EMA and a 26-period
          EMA. When the faster average
          is higher, the MACD value is
          positive. When it is lower,
          the MACD value is negative.
        </Paragraph>

        <SubHeading>
          The signal line
        </SubHeading>

        <Paragraph>
          The signal line is a moving
          average of MACD values, generally
          calculated over nine periods.
        </Paragraph>

        <Paragraph>
          Its purpose is to smooth MACD
          readings and provide a reference
          against which changes in the
          MACD line can be examined.
        </Paragraph>

        <Paragraph>
          Depending on the trading platform
          and indicator configuration, the
          signal line may use an exponential
          moving average or a simple moving
          average.
        </Paragraph>

        <SubHeading>
          The MACD histogram
        </SubHeading>

        <Paragraph>
          In the conventional MACD display,
          the histogram represents the
          difference between the MACD line
          and the signal line.
        </Paragraph>

        <Paragraph>
          Its bars expand or contract as
          the distance between the two
          lines changes.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="macd-calculation"
        eyebrow="MACD Formula and Calculation"
        title="How to Calculate the MACD Indicator"
      >
        <Paragraph>
          Although trading platforms calculate
          MACD automatically, understanding
          how the indicator is constructed
          helps explain the meaning of its
          readings and trading signals.
        </Paragraph>

        <FormulaBox
          title="MACD Line Formula"
          formula="MACD = EMA(12) − EMA(26)"
          example="1.0850 − 1.0820 = 0.0030"
        />

        <FormulaBox
          title="Conventional Signal Line Formula"
          formula="Signal = EMA(9) of MACD"
        />

        <FormulaBox
          title="Conventional Histogram Formula"
          formula="Histogram = MACD − Signal"
          example="0.0030 − 0.0020 = 0.0010"
        />

        <MacdCalculationExample />

        <Paragraph>
          In this example, the positive
          MACD value indicates that the
          faster moving average is higher
          than the slower moving average.
        </Paragraph>

        <Paragraph>
          The positive histogram value
          also means that the MACD line
          is above the signal line at
          that point.
        </Paragraph>

        <SubHeading>
          What do the MACD settings 12, 26 and 9 mean?
        </SubHeading>

        <Paragraph>
          The numbers represent the number
          of chart periods used in the
          moving average calculations,
          rather than necessarily referring
          to calendar days.
        </Paragraph>

        <Paragraph>
          On a daily chart, each period
          represents one daily candle.
          On a one-hour chart, each period
          represents one hourly candle.
        </Paragraph>

        <Note
          title="MACD values depend on the financial instrument"
          tone="blue"
        >
          MACD is calculated from price
          differences and moving averages.
          Consequently, the absolute MACD
          value for gold cannot be directly
          compared with the MACD value for
          EUR/USD without accounting for
          their different pricing scales
          and characteristics.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="macd-settings"
        eyebrow="Indicator Settings and Timeframes"
        title="What Are the Best MACD Indicator Settings?"
      >
        <Paragraph>
          The conventional MACD settings
          are 12, 26 and 9. These are
          widely used across trading and
          charting platforms, although the
          indicator can also be configured
          using different periods.
        </Paragraph>

        <MacdSettingsPanel />

        <SubHeading>
          MACD settings for scalping
        </SubHeading>

        <Paragraph>
          Shorter calculation periods generally
          make MACD more sensitive to recent
          price changes and may increase the
          frequency of crossover signals.
        </Paragraph>

        <Paragraph>
          However, faster responses do not
          necessarily produce more accurate
          signals. Greater sensitivity may
          result in additional misleading
          crossovers in volatile or range-bound
          markets.
        </Paragraph>

        <SubHeading>
          MACD settings for longer-term trading
        </SubHeading>

        <Paragraph>
          Longer periods generally smooth
          indicator readings and make them
          less sensitive to certain short-term
          price movements.
        </Paragraph>

        <Paragraph>
          The trade-off is that the indicator
          may react more slowly when market
          momentum or trend conditions change.
        </Paragraph>

        <SubHeading>
          What is the best timeframe for MACD?
        </SubHeading>

        <Paragraph>
          No single timeframe provides
          consistently superior results
          for every market or trading
          approach.
        </Paragraph>

        <Paragraph>
          MACD readings on an hourly
          chart may change several times
          throughout a trading day, while
          daily readings reflect broader
          changes in moving averages.
        </Paragraph>

        <Paragraph>
          The suitability of a particular
          configuration depends on the
          instrument, market conditions,
          analytical objectives and the
          individual trading methodology.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="macd-signals"
        eyebrow="Crossovers and Zero-Line Signals"
        title="How to Read MACD Trading Signals"
      >
        <Paragraph>
          Traditional MACD analysis focuses
          on crossovers between the MACD
          and signal lines, as well as
          the position of the MACD line
          relative to zero.
        </Paragraph>

        <MacdSignalsPanel />

        <SubHeading>
          Bullish MACD crossover
        </SubHeading>

        <Paragraph>
          A bullish crossover occurs when
          the MACD line moves from below
          the signal line to above it.
          This may reflect improving upward
          momentum or weakening downward
          momentum.
        </Paragraph>

        <Paragraph>
          A bullish crossover occurring
          below the zero line does not
          necessarily establish a new
          uptrend. It may simply reflect
          a temporary recovery within
          a broader downtrend.
        </Paragraph>

        <SubHeading>
          Bearish MACD crossover
        </SubHeading>

        <Paragraph>
          A bearish crossover occurs when
          the MACD line moves from above
          the signal line to below it.
          This may reflect weakening upward
          momentum or increasing downward
          momentum.
        </Paragraph>

        <SubHeading>
          MACD zero-line crossovers
        </SubHeading>

        <Paragraph>
          Crossing the zero line differs
          from crossing the signal line
          because a zero-line crossover
          reflects a change in the relative
          position of the two moving
          averages used to calculate MACD.
        </Paragraph>

        <Paragraph>
          A signal-line crossover represents
          a changing relationship between
          MACD and its smoothed average,
          while a zero-line crossover
          represents a change in the
          relationship between the faster
          and slower moving averages.
        </Paragraph>

        <Note
          title="MACD crossovers are not guaranteed trading signals"
          tone="amber"
        >
          Crossovers are potential technical
          signals. They can change before a
          candle closes, and they may fail
          to anticipate subsequent price
          movements. They do not guarantee
          a trend reversal, continuation
          or profitable trading outcome.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="macd-histogram"
        eyebrow="Understanding Momentum Changes"
        title="How to Read the MACD Histogram"
      >
        <Paragraph>
          The MACD histogram helps traders
          examine the expanding and
          contracting difference between
          the MACD line and signal line
          in the conventional indicator
          display.
        </Paragraph>

        <HistogramPanel />

        <SubHeading>
          What does a positive MACD histogram mean?
        </SubHeading>

        <Paragraph>
          Positive histogram bars indicate
          that the MACD line is above the
          signal line.
        </Paragraph>

        <Paragraph>
          When positive bars increase in
          size, the difference between
          the two lines expands in the
          positive direction. When the
          bars contract, the difference
          narrows.
        </Paragraph>

        <Paragraph>
          A contracting positive histogram
          does not necessarily mean that
          the market price has started
          falling. It may indicate a
          weakening relationship between
          current MACD momentum and its
          recent average.
        </Paragraph>

        <SubHeading>
          What does a negative MACD histogram mean?
        </SubHeading>

        <Paragraph>
          Negative histogram bars indicate
          that the MACD line is below
          the signal line.
        </Paragraph>

        <Paragraph>
          When negative bars become smaller
          in magnitude, the negative
          difference between the lines
          narrows. This does not necessarily
          mean that prices have started
          rising, as the market may still
          be declining at a slower pace.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="macd-divergence"
        eyebrow="Price and Indicator Divergence"
        title="MACD Divergence Explained"
      >
        <Paragraph>
          Divergence occurs when the relative
          movement of market prices differs
          from that of a technical indicator
          when corresponding swing highs or
          swing lows are compared.
        </Paragraph>

        <Paragraph>
          Traders use MACD divergence to
          examine potential weakening trends
          or possible trend continuation,
          depending on the type of divergence
          and the broader market context.
        </Paragraph>

        <DivergencePanel />

        <SubHeading>
          Regular bullish divergence
        </SubHeading>

        <Paragraph>
          Regular bullish divergence occurs
          when the market price forms a
          lower low while MACD forms a
          higher low.
        </Paragraph>

        <Paragraph>
          This may suggest that downward
          momentum is weakening even
          though the price has reached
          a new low. However, it does
          not confirm the end of the
          downtrend.
        </Paragraph>

        <SubHeading>
          Regular bearish divergence
        </SubHeading>

        <Paragraph>
          Regular bearish divergence occurs
          when the market price forms a
          higher high while MACD forms
          a lower high.
        </Paragraph>

        <Paragraph>
          This may suggest weakening
          upward momentum despite the
          market recording a higher
          price peak.
        </Paragraph>

        <SubHeading>
          Regular vs hidden MACD divergence
        </SubHeading>

        <Paragraph>
          Regular divergence is commonly
          examined in relation to potential
          trend weakening or reversal.
        </Paragraph>

        <Paragraph>
          Hidden divergence is commonly
          examined in relation to the
          possibility of an existing
          trend continuing after a
          corrective price movement.
        </Paragraph>

        <Paragraph>
          Neither type guarantees that
          the market will move in the
          anticipated direction. Divergence
          can persist for extended periods
          or change as new swing highs
          and swing lows develop.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="macd-platforms"
        eyebrow="Trading Platforms and Charting Tools"
        title="MACD on MT4, MT5 and TradingView"
      >
        <Paragraph>
          Traders may notice that the
          MACD indicator appears differently
          across trading platforms, even
          when the same numerical settings
          are used.
        </Paragraph>

        <Paragraph>
          These differences can result from
          the moving average calculation
          method and the way the indicator
          components are displayed.
        </Paragraph>

        <PlatformComparison />

        <Paragraph>
          In the standard built-in MetaTrader
          MACD indicator, the bars display
          the difference between the faster
          and slower exponential moving
          averages. The signal line uses
          a simple moving average of MACD
          values.
        </Paragraph>

        <Paragraph>
          In the conventional TradingView
          display, the MACD and signal
          lines are plotted separately,
          while the histogram represents
          the difference between them.
        </Paragraph>

        <Paragraph>
          As a result, some crossover
          points and histogram values
          may differ between platforms.
          This does not necessarily
          indicate a data error.
        </Paragraph>

        <PlatformSteps />

        <Paragraph>
          For more information about
          charting tools, indicators and
          platform functionality, explore
          our{" "}
          <InternalLink href={LINKS.platforms}>
            MT5 vs cTrader comparison
          </InternalLink>
          .
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <div className="my-5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
          {[
            {
              title: "Compare Trading Accounts",
              href: LINKS.compareAccounts,
              icon: Scale,
            },
            {
              title: "Compare Forex Brokers",
              href: LINKS.compareBrokers,
              icon: ArrowLeftRight,
            },
            {
              title: "Forex Broker Reviews",
              href: LINKS.brokers,
              icon: ShieldCheck,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 !no-underline transition hover:bg-blue-100 sm:p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <span className="min-w-0 flex-1 text-xs font-black text-[#102747]">
                  {item.title}
                </span>

                <ArrowRight
                  size={15}
                  className="shrink-0 text-[#176ac8]"
                />
              </Link>
            );
          })}
        </div>

        <Note
          title="MACD is not exclusive to a particular broker"
          tone="blue"
        >
          MACD is available on many charting
          and trading platforms. Meaningful
          broker comparisons also consider
          regulatory oversight, account
          conditions, client protections,
          trading costs and execution policies.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="macd-strategies"
        eyebrow="Technical Analysis Applications"
        title="MACD Trading Strategies and Analytical Approaches"
      >
        <Paragraph>
          Many traders examine MACD alongside
          other technical indicators and
          market analysis tools rather
          than relying exclusively on
          crossover signals.
        </Paragraph>

        <StrategiesPanel />

        <SubHeading>
          MACD with the 200-period moving average
        </SubHeading>

        <Paragraph>
          A longer-term moving average,
          such as the 200-period MA,
          can provide context for broader
          trend conditions when interpreting
          changes in MACD.
        </Paragraph>

        <Paragraph>
          For example, a bearish MACD
          crossover may occur while the
          market price remains above its
          longer-term moving average.
        </Paragraph>

        <Paragraph>
          This may reflect weakening
          short-term momentum without
          independently establishing a
          longer-term trend reversal.
        </Paragraph>

        <SubHeading>
          MACD with support and resistance
        </SubHeading>

        <Paragraph>
          When prices approach a support
          or resistance level, changes
          in MACD may provide additional
          information about the momentum
          associated with that price
          movement.
        </Paragraph>

        <Paragraph>
          However, important price levels
          can be broken, breakouts can
          fail, and momentum conditions
          can change after an indicator
          signal appears.
        </Paragraph>

        <SubHeading>
          Using MACD across multiple timeframes
        </SubHeading>

        <MultiTimeframePanel />

        <Paragraph>
          This example demonstrates how
          MACD readings can differ across
          daily, four-hour and hourly
          charts.
        </Paragraph>

        <Paragraph>
          These differences are not
          necessarily contradictory because
          the indicator is calculated
          using a different series of
          candles on each timeframe.
        </Paragraph>

        <SubHeading>
          Using MACD for gold trading
        </SubHeading>

        <Paragraph>
          MACD can be applied to gold
          charts, commonly identified
          by the symbol XAUUSD, in much
          the same way as it is applied
          to currency pairs, stocks and
          stock indices.
        </Paragraph>

        <Paragraph>
          However, gold prices can
          experience substantial volatility
          around major economic releases,
          interest rate decisions and
          changes in global market
          sentiment.
        </Paragraph>

        <Paragraph>
          These conditions may also affect
          MACD readings, trading spreads
          and order execution.
        </Paragraph>

        <Paragraph>
          Our{" "}
          <InternalLink href={LINKS.calendar}>
            economic calendar
          </InternalLink>{" "}
          and guide to{" "}
          <InternalLink href={LINKS.goldTrading}>
            gold trading for beginners
          </InternalLink>{" "}
          provide additional information
          about these market conditions.
        </Paragraph>

        <TechnicalAnalysisCTA />
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="macd-vs-other-indicators"
        eyebrow="Technical Indicator Comparison"
        title="MACD vs Other Technical Indicators"
      >
        <Paragraph>
          Technical indicators differ in
          their calculation methods and
          the market characteristics they
          measure.
        </Paragraph>

        <Paragraph>
          Understanding these differences
          helps traders recognize whether
          multiple indicators are providing
          complementary information or
          measuring similar aspects of
          price behavior.
        </Paragraph>

        <IndicatorsComparison />

        <SubHeading>
          MACD vs RSI: What is the difference?
        </SubHeading>

        <Paragraph>
          The Relative Strength Index, or
          RSI, measures price momentum by
          comparing average gains and
          losses over a specified period.
          Its values range from zero
          to 100.
        </Paragraph>

        <Paragraph>
          MACD measures the difference
          between moving averages and
          does not operate within a fixed
          numerical range like RSI.
        </Paragraph>

        <Paragraph>
          Neither indicator is universally
          superior. They provide different
          perspectives on price behavior,
          and both can generate misleading
          signals.
        </Paragraph>

        <SubHeading>
          MACD vs ADX
        </SubHeading>

        <Paragraph>
          The Average Directional Index
          measures trend strength without
          independently establishing whether
          that trend is bullish or bearish.
        </Paragraph>

        <Paragraph>
          MACD provides information about
          the relationship between moving
          averages and associated changes
          in market momentum.
        </Paragraph>

        <SubHeading>
          MACD vs ATR
        </SubHeading>

        <Paragraph>
          The Average True Range indicator
          measures the average true price
          range over a specified period.
          It is primarily a volatility
          indicator rather than a
          directional indicator.
        </Paragraph>

        <Paragraph>
          ATR may increase at the same
          time that MACD declines because
          the two indicators measure
          different aspects of the market.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="macd-advantages-limitations"
        eyebrow="Indicator Strengths and Limitations"
        title="Advantages, Disadvantages and Common MACD Mistakes"
      >
        <Paragraph>
          MACD provides a relatively
          straightforward framework for
          examining the relationship
          between moving averages and
          changes in market momentum.
        </Paragraph>

        <Paragraph>
          Nevertheless, its reliance on
          moving averages and historical
          price data introduces several
          important limitations.
        </Paragraph>

        <ProsConsPanel />

        <SubHeading>
          Why is MACD considered a lagging indicator?
        </SubHeading>

        <Paragraph>
          MACD is calculated using moving
          averages derived from historical
          prices. Consequently, changes
          in indicator readings may occur
          after the underlying price
          movement has already begun.
        </Paragraph>

        <SubHeading>
          MACD in sideways and range-bound markets
        </SubHeading>

        <Paragraph>
          When market prices fluctuate
          within a limited range, the
          moving averages may repeatedly
          converge and diverge without
          producing a sustained directional
          price movement.
        </Paragraph>

        <SidewaysMarketExample />

        <SubHeading>
          Common mistakes when using MACD
        </SubHeading>

        <Panel
          title="Six Common MACD Trading Mistakes"
          icon={<AlertTriangle size={21} />}
        >
          <div className="space-y-2">
            {[
              {
                title:
                  "Relying on crossovers alone",
                text:
                  "Repeated crossovers can occur without a sustained trend or significant price movement.",
              },
              {
                title:
                  "Ignoring price action",
                text:
                  "MACD is derived from prices and does not replace analysis of the underlying chart.",
              },
              {
                title:
                  "Reading signals before a candle closes",
                text:
                  "MACD values can change, and an apparent crossover may disappear before the period ends.",
              },
              {
                title:
                  "Continuously changing indicator settings",
                text:
                  "Optimizing settings for past price movements does not guarantee future performance.",
              },
              {
                title:
                  "Ignoring trading costs",
                text:
                  "Spreads, commissions and slippage can materially affect trading strategy results.",
              },
              {
                title:
                  "Assuming that indicators guarantee profits",
                text:
                  "Technical indicators cannot guarantee market direction or successful trading outcomes.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <AlertTriangle size={18} />
                </span>

                <div className="min-w-0">
                  <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                    {item.title}
                  </div>

                  <div className="mt-1 text-xs leading-6 text-slate-600">
                    {item.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <SubHeading>
          MACD and trading risk management
        </SubHeading>

        <Paragraph>
          MACD does not independently
          determine position size, potential
          monetary losses or appropriate
          stop loss levels.
        </Paragraph>

        <Paragraph>
          It also does not eliminate risks
          associated with financial leverage,
          market volatility, gaps or execution
          price differences.
        </Paragraph>

        <Paragraph>
          Learn more about{" "}
          <InternalLink href={LINKS.leverage}>
            the risks of high-leverage trading
          </InternalLink>{" "}
          and{" "}
          <InternalLink href={LINKS.slippage}>
            forex slippage and order execution
          </InternalLink>{" "}
          to understand additional factors
          affecting trading outcomes.
        </Paragraph>

        <SubHeading>
          Final thoughts
        </SubHeading>

        <Paragraph>
          The MACD indicator is a useful
          technical analysis tool for
          examining market trends and
          changes in momentum through
          the relationship between moving
          averages and the signal line.
        </Paragraph>

        <Paragraph>
          Understanding crossovers, histogram
          readings and divergence can
          provide additional context when
          studying financial markets.
        </Paragraph>

        <Paragraph>
          However, MACD cannot predict
          every market movement or guarantee
          profitable trading results. Its
          analytical value is best understood
          alongside price action, market
          conditions, trading costs and
          risk management considerations.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="MACD Indicator: Frequently Asked Questions"
      >
        <FAQItem question="What is the MACD indicator in trading?">
          MACD is a technical indicator
          calculated from the difference
          between two moving averages.
          It is used to examine market
          trends and changes in price
          momentum.
        </FAQItem>

        <FAQItem question="What are the best MACD indicator settings?">
          The conventional settings are
          12, 26 and 9. However, no
          configuration guarantees better
          results across all financial
          markets, timeframes and trading
          conditions.
        </FAQItem>

        <FAQItem question="When does MACD give a bullish signal?">
          A bullish crossover occurs when
          the MACD line crosses above
          the signal line. It may reflect
          improving upward momentum but
          does not guarantee that market
          prices will rise.
        </FAQItem>

        <FAQItem question="Which is better, MACD or RSI?">
          MACD measures the relationship
          between moving averages, while
          RSI measures relative price
          momentum within a fixed range.
          Both have different functions
          and limitations, and neither
          is universally superior.
        </FAQItem>

        <FAQItem question="Is MACD a lagging indicator?">
          Yes. MACD incorporates a degree
          of lag because it is calculated
          from moving averages based on
          historical price data.
        </FAQItem>

        <FAQItem question="Can MACD be used for scalping?">
          MACD can be applied to short
          chart timeframes. However, shorter
          timeframes and more responsive
          settings may generate additional
          crossovers and misleading signals.
        </FAQItem>

        <FAQItem question="Can MACD be used for gold trading?">
          Yes. MACD can be applied to
          gold price charts and other
          financial instruments. Its
          interpretation should account
          for the specific characteristics
          and volatility of the market.
        </FAQItem>

        <FAQItem question="Why does MACD look different on MetaTrader and TradingView?">
          Platforms may use different
          moving average types for the
          signal line and different
          methods of displaying MACD
          values and histogram bars.
          Custom indicator settings may
          introduce further differences.
        </FAQItem>

        <FAQItem question="What is MACD divergence?">
          MACD divergence occurs when
          market prices and the indicator
          form differing patterns of
          corresponding highs or lows.
          It may provide information
          about potential changes in
          momentum or trend conditions.
        </FAQItem>

        <FAQItem question="Can traders rely on MACD alone?">
          MACD provides information about
          trends and momentum, but it
          does not independently guarantee
          accurate market forecasts or
          profitable trading decisions.
        </FAQItem>

        <SourcesPanel />

        <Note
          title="Risk Warning"
          tone="amber"
        >
          All charts and calculations in
          this article are hypothetical
          educational illustrations. They
          do not represent trading
          recommendations, actual market
          signals or verified strategy
          performance. Forex and CFD
          trading involve significant
          financial risk, particularly
          when leverage is used, and
          may result in the loss of
          invested capital.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}