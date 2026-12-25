import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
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
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title:
    "شرح مؤشر ATR وكيفية قياس تقلبات السوق",

  seoTitle:
    "شرح مؤشر ATR وقياس تقلبات السوق في التداول",

  shortTitle:
    "شرح مؤشر ATR",

  description:
    "تعرف على مؤشر ATR متوسط المدى الحقيقي، وطريقة حسابه وقراءته، وأهم إعداداته، وكيفية استخدامه في قياس التقلبات وتحديد مسافة وقف الخسارة ودراسة حجم الصفقة في الفوركس والذهب.",

  subcategory: CATEGORY,

  articleType: "مقالة تعليمية في التحليل الفني",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-25",

  modified: "2026-12-25",

  heroAlt:
    "شرح مؤشر ATR متوسط المدى الحقيقي على الرسم البياني للتداول لقياس تقلبات السوق وحجم الحركة السعرية",

  heroCaption:
    "يقيس مؤشر ATR متوسط المدى الحقيقي للحركة السعرية، بما يساعد على دراسة تغيرات التقلبات دون تحديد اتجاه السوق.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading:
    "/learn-trading",

  macd:
    "/articles/macd-indicator",

  fibonacci:
    "/articles/fibonacci-trading-levels",

  platforms:
    "/articles/mt5-vs-ctrader",

  goldSpread:
    "/articles/gold-spread-trading-costs",

  slippage:
    "/articles/forex-slippage",

  leverage:
    "/articles/high-leverage-trading-risks",

  spread:
    "/articles/fixed-vs-variable-spread",

  riskCalculator:
    "/tools/risk-calculator",

  lotCalculator:
    "/tools/lot-size-calculator",

  pipCalculator:
    "/tools/pip-calculator",

  calendar:
    "/tools/economic-calendar",

  technicalAnalysis:
    "/technical-analysis",

  compareAccounts:
    "/compare-accounts",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "TradingView – مؤشر متوسط المدى الحقيقي ATR",

    url:
      "https://www.tradingview.com/support/solutions/43000501823-average-true-range-atr/",
  },
  {
    title:
      "Fidelity – طريقة حساب مؤشر ATR",

    url:
      "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/atr",
  },
  {
    title:
      "Fidelity – متوسط المدى الحقيقي النسبي ATRP",

    url:
      "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/atrp",
  },
  {
    title:
      "MetaTrader 5 – مؤشر Average True Range",

    url:
      "https://www.metatrader5.com/en/terminal/help/indicators/oscillators/atr",
  },
  {
    title:
      "cTrader – مؤشر Average True Range",

    url:
      "https://help.ctrader.com/indicators/built-in/volatility/average-true-range/",
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "ar",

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
    "مؤشر ATR",
    "متوسط المدى الحقيقي",
    "تقلبات السوق",
    "التحليل الفني",
    "إدارة المخاطر",
    "وقف الخسارة",
    "حجم الصفقة",
    "المؤشرات الفنية",
    "تعلم التداول",
    "ATR Indicator",
    "Average True Range",
    "Market Volatility",
    "Risk Management",
    "ATR Stop Loss",
  ],

  keywords: [
    "شرح مؤشر ATR",
    "كيفية استخدام مؤشر ATR",
    "طريقة حساب مؤشر ATR",
    "أفضل إعدادات مؤشر ATR",
    "متوسط المدى الحقيقي",
    "قياس تقلبات السوق",
    "مؤشر ATR للذهب",
    "مؤشر ATR للفوركس",
    "مؤشر ATR للسكالبينج",
    "وقف الخسارة باستخدام ATR",
    "الفرق بين ATR وADR",
    "مؤشر ATR في التداول",
    "ATR Indicator",
    "Average True Range",
    "ATR Settings",
    "ATR Trading Strategy",
    "ATR Stop Loss",
    "Average True Range Percent",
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
    label: "ما هو مؤشر ATR؟",
  },
  {
    id: "true-range",
    label: "الفرق بين المدى السعري والمدى الحقيقي",
  },
  {
    id: "atr-calculation",
    label: "كيفية حساب مؤشر ATR",
  },
  {
    id: "reading-atr",
    label: "كيفية قراءة مؤشر ATR",
  },
  {
    id: "atr-settings",
    label: "أفضل إعدادات مؤشر ATR",
  },
  {
    id: "atr-pips",
    label: "تحويل قيمة ATR إلى نقاط",
  },
  {
    id: "atr-stop-loss",
    label: "استخدام ATR في وقف الخسارة",
  },
  {
    id: "atr-position-size",
    label: "ATR وحجم الصفقة وإدارة المخاطر",
  },
  {
    id: "atr-platforms",
    label: "إضافة ATR إلى منصات التداول",
  },
  {
    id: "atr-vs-atrp-adr",
    label: "الفرق بين ATR وATRP وADR",
  },
  {
    id: "atr-strategies",
    label: "دمج ATR مع المؤشرات الفنية",
  },
  {
    id: "atr-limitations",
    label: "مزايا وعيوب مؤشر ATR",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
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
        "[ATR Indicator AR]",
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
            broker.name ||
            broker.name_en ||
            broker.slug,
        },
      ];
    });
  } catch (error) {
    console.error(
      "[ATR Indicator AR]",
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
      <table className="w-full table-fixed border-collapse text-right">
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
   All ATR values are calculated using Wilder smoothing.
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
        aria-label="رسم سعري افتراضي مع مؤشر ATR محسوب باستخدام طريقة وايلدر"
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
          شمعة صاعدة
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-red-600" />
          شمعة هابطة
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-5 bg-[#176ac8]" />
          مؤشر ATR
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
      title="مقارنة إعدادات مؤشر ATR على البيانات نفسها"
      icon={<Activity size={21} />}
      footnote="جميع المنحنيات محسوبة من سلسلة الشموع الافتراضية نفسها باستخدام تنعيم وايلدر."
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
          aria-label="مقارنة قيم ATR بفترات 7 و14 و28"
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
            المدى السعري
          </div>

          <div className="mt-1 text-lg font-black text-[#176ac8]">
            {normalRange}
          </div>
        </div>

        <div className="rounded-lg bg-[#fcf8ed] p-2.5 text-center">
          <div className="text-[10px] text-slate-500">
            المدى الحقيقي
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
      title: "حركة دون فجوة",
      previousClose: 106,
      high: 108,
      low: 104,
    },
    {
      title: "فجوة سعرية صاعدة",
      previousClose: 100,
      high: 110,
      low: 106,
    },
    {
      title: "فجوة سعرية هابطة",
      previousClose: 110,
      high: 104,
      low: 100,
    },
  ];

  return (
    <Panel
      title="كيف يحتسب ATR الفجوات السعرية؟"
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
      title="مؤشر ATR باختصار"
      icon={<Activity size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {[
          {
            label: "نوع المؤشر",
            value: "قياس التقلبات",
            icon: Activity,
          },
          {
            label: "الإعداد التقليدي",
            value: "14 فترة",
            icon: Clock3,
          },
          {
            label: "اتجاه السعر",
            value: "لا يحدده",
            icon: TrendingUp,
          },
          {
            label: "أبرز الاستخدامات",
            value: "إدارة المخاطر",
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
          title: "سوق صاعد",
          icon: TrendingUp,
          color: "text-emerald-700",
          background:
            "border-emerald-100 bg-emerald-50",
          description:
            "قد يرتفع ATR مع اتساع الشموع الصاعدة.",
        },
        {
          title: "سوق هابط",
          icon: TrendingDown,
          color: "text-red-600",
          background:
            "border-red-100 bg-red-50",
          description:
            "قد يرتفع ATR مع اتساع الشموع الهابطة.",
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
      title="مقارنة مسافات وقف الخسارة باستخدام مضاعفات ATR"
      icon={<Target size={21} />}
      footnote="يمثل الرسم صفقة شراء افتراضية لتوضيح المسافات الحسابية فقط، ولا يحدد مكان الوقف المناسب لأي صفقة حقيقية."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
        <svg
          viewBox="0 0 380 250"
          className="block h-auto w-full"
          role="img"
          aria-label="مقارنة افتراضية بين مسافات وقف الخسارة بمضاعفات ATR"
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
              سعر الدخول الافتراضي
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
              قيمة ATR الافتراضية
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
      title="تأثير مسافة وقف الخسارة على حجم الصفقة"
      icon={<Scale size={21} />}
      footnote="مثال حسابي على EUR/USD بحساب مقوم بالدولار وقيمة نقطة 10 دولارات للوت القياسي، دون احتساب العمولات والسبريد والانزلاق السعري."
    >
      <div className="mb-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-blue-100 bg-white p-4 text-center">
          <div className="text-[11px] text-slate-500">
            المخاطرة النقدية المفترضة
          </div>

          <div className="mt-2 text-2xl font-black text-[#176ac8]">
            $100
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-4 text-center">
          <div className="text-[11px] text-slate-500">
            قيمة النقطة للوت القياسي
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
                وقف {item.distance} نقطة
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
                المخاطرة النظرية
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
      title: "حاسبة إدارة المخاطر",
      href: LINKS.riskCalculator,

      description:
        "حساب المخاطرة النقدية وحجم الصفقة.",

      icon: ShieldCheck,
    },
    {
      title: "حاسبة حجم اللوت",
      href: LINKS.lotCalculator,

      description:
        "حساب حجم الصفقة وفق مسافة الوقف.",

      icon: Calculator,
    },
    {
      title: "حاسبة قيمة النقطة",
      href: LINKS.pipCalculator,

      description:
        "معرفة القيمة النقدية لحركة السعر.",

      icon: ChartCandlestick,
    },
  ];

  return (
    <Panel
      title="أدوات بروكر العرب لإدارة المخاطر"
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

              <ArrowLeft
                size={15}
                className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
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
          شركات تداول توفر منصات التحليل الفني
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
                href={`/brokers/${broker.slug}`}
                className="col-start-1 row-start-1 flex h-[62px] min-w-0 items-center justify-center overflow-hidden !no-underline sm:col-start-auto sm:row-start-auto sm:h-[60px] lg:h-[64px]"
              >
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.displayName}`}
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
                  href={`/brokers/${broker.slug}`}
                  className="block break-words text-xs font-black leading-5 !text-[#102747] !no-underline hover:!text-[#176ac8] sm:text-sm lg:text-base"
                >
                  {broker.displayName}
                </Link>

                <div className="mt-1 flex items-center gap-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
                  <ChartCandlestick
                    size={14}
                    className="hidden shrink-0 text-[#98731c] sm:block"
                  />

                  منصات التداول والتحليل الفني
                </div>

                <div className="mt-1 hidden text-[11px] leading-5 text-slate-500 xl:block">
                  المؤشرات الفنية والحسابات وتكاليف التداول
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
                  href={`/brokers/${broker.slug}`}
                  className="flex min-h-[37px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8]/30 bg-[#edf4fc] px-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-100 sm:min-h-[43px] sm:text-xs"
                >
                  تقييم الشركة

                  <ArrowLeft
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
                    فتح حساب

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
        تُسحب الشعارات والتقييمات وروابط الحسابات
        ديناميكياً من قاعدة بيانات بروكر العرب.
        لا يمثل عرض الشركات ترتيباً بحسب جودة مؤشر
        ATR. قد تختلف المنصات والحسابات والخدمات
        بحسب الكيان القانوني ودولة الإقامة. قد يحصل
        الموقع على عمولة من روابط الإحالة.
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
        "اختيار المؤشر من قائمة المؤشرات الفنية، ثم تحديد الفترة وإعدادات العرض.",
    },
    {
      name: "TradingView",

      path: "Indicators → Average True Range",

      detail:
        "البحث عن مؤشر ATR، ثم اختيار الفترة وطريقة التنعيم المناسبة للتحليل.",
    },
    {
      name: "cTrader",

      path: "Indicators → Average True Range",

      detail:
        "إضافة المؤشر من قائمة المؤشرات المتاحة، ومراجعة الفترة ونوع المتوسط المستخدم.",
    },
  ];

  return (
    <Panel
      title="كيفية إضافة مؤشر ATR إلى منصات التداول"
      icon={<Monitor size={21} />}
      footnote="قد تختلف أسماء القوائم ومواقعها وخيارات المؤشر حسب إصدار المنصة والجهاز المستخدم."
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
      name: "الذهب XAUUSD",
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
      title="مقارنة التقلب النسبي باستخدام ATRP"
      icon={<Gauge size={21} />}
      footnote="بيانات افتراضية تفترض استخدام الفترة والإطار الزمني وطريقة الحساب نفسها لجميع الأدوات."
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
                السعر:{" "}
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
      title: "شرح مؤشر MACD",
      href: LINKS.macd,
      icon: Activity,
    },
    {
      title: "مستويات فيبوناتشي في التداول",
      href: LINKS.fibonacci,
      icon: Layers3,
    },
    {
      title: "التحليل الفني للأسواق المالية",
      href: LINKS.technicalAnalysis,
      icon: ChartCandlestick,
    },
    {
      title: "حاسبة إدارة المخاطر",
      href: LINKS.riskCalculator,
      icon: ShieldCheck,
    },
    {
      title: "التقويم الاقتصادي",
      href: LINKS.calendar,
      icon: Clock3,
    },
    {
      title: "مقالات تعلم التداول",
      href: LINKS.learnTrading,
      icon: BookOpen,
    },
  ];

  return (
    <Panel
      title="مقالات وأدوات مرتبطة بمؤشر ATR"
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

              <ArrowLeft
                size={15}
                className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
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
      title="المصادر والمراجع"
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

export default async function ATRIndicatorArabicPage() {
  const brokers = await getBrokers();

  return (
    <ArticleLayout
      language="ar"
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
            يُعد{" "}
            <Strong>
              مؤشر ATR أو متوسط المدى الحقيقي
            </Strong>{" "}
            أحد أهم مؤشرات التحليل الفني التي
            تساعد المتداولين على قياس تقلبات الأسواق
            المالية وفهم مقدار الحركة السعرية خلال
            فترة زمنية محددة.
          </Paragraph>

          <Paragraph>
            وبخلاف المؤشرات المستخدمة لدراسة اتجاه
            السوق أو الزخم، لا يحدد ATR ما إذا
            كان السعر مرشحاً للصعود أو الهبوط،
            وإنما يقيس حجم الحركة ومدى تغير
            التقلبات مقارنة بالفترات السابقة.
          </Paragraph>

          <Paragraph>
            ويُستخدم المؤشر في تحليل الفوركس
            والذهب والأسهم ومؤشرات الأسهم، كما
            يدخل ضمن بعض أساليب دراسة مسافة
            وقف الخسارة وحجم الصفقة وإدارة المخاطر.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نشرح
            كيفية حساب مؤشر ATR وقراءته، وأهم
            إعداداته واستخداماته، مع أمثلة حسابية
            ورسومات بيانية توضح العلاقة بين
            تقلبات السوق وإدارة المخاطر.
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
        eyebrow="أساسيات التحليل الفني"
        title="ما هو مؤشر ATR في التداول؟"
      >
        <Paragraph>
          مؤشر ATR هو اختصار لمصطلح
          Average True Range، ويعني متوسط
          المدى الحقيقي. وهو مؤشر فني يقيس
          متوسط نطاق الحركة السعرية خلال عدد
          من الفترات، مع مراعاة الفجوات السعرية
          بين الشموع المتتالية.
        </Paragraph>

        <Paragraph>
          ابتكر المؤشر عالم التحليل الفني ويلز
          وايلدر J. Welles Wilder، وقدمه في
          كتابه الصادر عام 1978، والذي تضمن
          أيضاً عدداً من المؤشرات المعروفة مثل
          مؤشر القوة النسبية RSI ومؤشر ADX.
        </Paragraph>

        <SubHeading>
          ماذا يقيس مؤشر ATR؟
        </SubHeading>

        <Paragraph>
          يقيس المؤشر حجم الحركة السعرية وليس
          اتجاهها. فإذا شهد السوق تحركات كبيرة
          مقارنة بالفترات السابقة، قد ترتفع
          قراءة ATR، سواء كانت تلك التحركات
          صاعدة أو هابطة.
        </Paragraph>

        <DirectionComparison />

        <Paragraph>
          أما انخفاض قراءة المؤشر فيشير عادة إلى
          تقلص متوسط نطاق الحركة السعرية الأخيرة.
          وقد يحدث ذلك أثناء فترات هدوء السوق أو
          داخل اتجاه يتحرك بوتيرة بطيئة.
        </Paragraph>

        <Note
          title="الفرق بين التقلبات والاتجاه"
          tone="blue"
        >
          يمكن أن يرتفع مؤشر ATR أثناء انهيار
          السوق كما يمكن أن يرتفع أثناء صعود قوي.
          لذلك لا تُعد قراءة ATR المرتفعة إشارة
          شراء، ولا تُعد القراءة المنخفضة إشارة
          بيع.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="true-range"
        eyebrow="طريقة قياس الحركة"
        title="الفرق بين المدى السعري والمدى الحقيقي True Range"
      >
        <Paragraph>
          لفهم طريقة عمل مؤشر ATR، يجب أولاً
          التمييز بين المدى السعري التقليدي
          Range والمدى الحقيقي True Range،
          الذي يرمز إليه بالاختصار TR.
        </Paragraph>

        <SubHeading>
          ما هو المدى السعري التقليدي؟
        </SubHeading>

        <Paragraph>
          يمثل المدى السعري الفرق بين أعلى
          سعر وأدنى سعر خلال شمعة واحدة أو
          فترة زمنية معينة. لكنه لا يحتسب
          بالضرورة الفجوة بين نطاق الشمعة
          الحالية وسعر إغلاق الشمعة السابقة.
        </Paragraph>

        <FormulaBox
          title="معادلة المدى السعري"
          formula="Range = High − Low"
          example="108 − 104 = 4"
        />

        <SubHeading>
          ما هو المدى الحقيقي True Range؟
        </SubHeading>

        <Paragraph>
          يوسع المدى الحقيقي عملية القياس لتشمل
          سعر الإغلاق السابق، خصوصاً عندما
          يحدث افتتاح بفجوة سعرية صاعدة أو
          هابطة.
        </Paragraph>

        <TrueRangePanel />

        <Paragraph>
          ففي مثال الفجوة الصاعدة، يبلغ أعلى
          سعر 110 وأدنى سعر 106، بينما كان
          الإغلاق السابق عند 100. وعلى الرغم
          من أن نطاق الشمعة الحالية يساوي 4،
          فإن المدى الحقيقي يساوي 10.
        </Paragraph>

        <Paragraph>
          ويُعد هذا الفرق مهماً عند تحليل
          الأسهم والمؤشرات والأسواق التي قد
          تشهد فجوات سعرية بعد فترات الإغلاق
          أو عند تغير ظروف التداول بشكل مفاجئ.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="atr-calculation"
        eyebrow="المعادلات الحسابية"
        title="كيفية حساب مؤشر ATR خطوة بخطوة"
      >
        <Paragraph>
          تعتمد طريقة الحساب التقليدية على
          تحديد المدى الحقيقي لكل شمعة، ثم
          حساب متوسطه خلال عدد محدد من الفترات
          باستخدام طريقة التنعيم التي وضعها
          ويلز وايلدر.
        </Paragraph>

        <SubHeading>
          الخطوة الأولى: حساب المدى الحقيقي
        </SubHeading>

        <Paragraph>
          يتم حساب ثلاث قيم واختيار أكبرها،
          وهي الفرق بين أعلى وأدنى سعر، والقيمة
          المطلقة للفرق بين أعلى سعر والإغلاق
          السابق، والقيمة المطلقة للفرق بين
          أدنى سعر والإغلاق السابق.
        </Paragraph>

        <FormulaBox
          title="معادلة True Range"
          formula="TR = max(H − L, |H − Prev Close|, |L − Prev Close|)"
        />

        <Panel
          title="مثال حساب المدى الحقيقي لزوج EUR/USD"
          icon={<Calculator size={21} />}
        >
          <DataTable
            headers={[
              "البيان",
              "القيمة",
            ]}
            rows={[
              [
                "الإغلاق السابق",
                <NumberValue>1.08000</NumberValue>,
              ],
              [
                "أعلى سعر",
                <NumberValue>1.08700</NumberValue>,
              ],
              [
                "أدنى سعر",
                <NumberValue>1.08300</NumberValue>,
              ],
              [
                "High − Low",
                <NumberValue>0.00400</NumberValue>,
              ],
              [
                "|High − Previous Close|",
                <NumberValue>0.00700</NumberValue>,
              ],
              [
                "|Low − Previous Close|",
                <NumberValue>0.00300</NumberValue>,
              ],
              [
                "المدى الحقيقي TR",
                <NumberValue color="green">
                  0.00700 = 70 Pips
                </NumberValue>,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          الخطوة الثانية: حساب القيمة الأولى لمؤشر ATR
        </SubHeading>

        <Paragraph>
          عند استخدام إعداد 14 فترة، تُحسب
          القيمة الأولى عادة من المتوسط الحسابي
          لقيم المدى الحقيقي للفترات الأربع عشرة
          الأولى.
        </Paragraph>

        <Panel
          title="مثال على 14 قيمة للمدى الحقيقي بالنقاط"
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
          الخطوة الثالثة: تحديث مؤشر ATR
        </SubHeading>

        <FormulaBox
          title="معادلة تنعيم وايلدر"
          formula="ATR = ((Previous ATR × (n − 1)) + TR) ÷ n"
          example="((60 × 13) + 74) ÷ 14 = 61 Pips"
        />

        <Paragraph>
          إذا كان مؤشر ATR السابق يساوي 60
          نقطة، وبلغ المدى الحقيقي للشمعة الجديدة
          74 نقطة، تصبح القراءة الجديدة عند
          استخدام 14 فترة مساوية لـ61 نقطة
          وفق طريقة وايلدر.
        </Paragraph>

        <Paragraph>
          قد تختلف النتائج عند استخدام المتوسط
          البسيط SMA أو المتوسط الأسي EMA
          بدلاً من طريقة وايلدر. كما قد تتأثر
          القراءة باختلاف البيانات السعرية
          ومواعيد تكوين الشموع بين المنصات.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="reading-atr"
        eyebrow="قراءة المؤشر"
        title="كيفية قراءة مؤشر ATR وقياس تقلبات السوق"
      >
        <Paragraph>
          يظهر مؤشر ATR عادة في نافذة مستقلة
          أسفل الرسم البياني للسعر على شكل
          خط متصل يتغير مع تغير متوسط المدى
          الحقيقي للشموع.
        </Paragraph>

        <Panel
          title="العلاقة بين حركة السعر ومؤشر ATR"
          icon={<Activity size={21} />}
          footnote="تم حساب ATR بفترة 14 من الشموع الافتراضية المعروضة، بعد استخدام بيانات تمهيدية لحساب المتوسط."
        >
          <ATRChart />
        </Panel>

        <SubHeading>
          ماذا يعني ارتفاع مؤشر ATR؟
        </SubHeading>

        <Paragraph>
          يعكس ارتفاع المؤشر اتساع متوسط المدى
          الحقيقي الأخير مقارنة بقراءاته السابقة.
          وقد يرتبط ذلك بزيادة تقلبات الأسواق
          خلال صدور البيانات الاقتصادية، أو
          حدوث تحركات سعرية مفاجئة.
        </Paragraph>

        <SubHeading>
          ماذا يعني انخفاض مؤشر ATR؟
        </SubHeading>

        <Paragraph>
          يشير انخفاض المؤشر إلى تراجع متوسط
          المدى الحقيقي. وقد يحدث ذلك عندما
          تصبح الشموع أصغر أو تدخل السوق في
          فترة من الحركة المحدودة.
        </Paragraph>

        <SubHeading>
          هل انخفاض ATR يعني اقتراب اختراق سعري؟
        </SubHeading>

        <Paragraph>
          قد يسبق انخفاض التقلبات أحياناً حركة
          سعرية أكبر، لكن المؤشر لا يتنبأ بتوقيت
          الاختراق أو اتجاهه. كما يمكن أن تستمر
          فترات التقلبات المنخفضة لمدة أطول
          مما يتوقعه المتداول.
        </Paragraph>

        <Paragraph>
          وتساعد متابعة{" "}
          <InternalLink href={LINKS.calendar}>
            التقويم الاقتصادي
          </InternalLink>{" "}
          على معرفة مواعيد البيانات المهمة التي
          قد ترتبط بارتفاع التقلبات، دون أن يعني
          ذلك القدرة على توقع حجم رد فعل السوق
          أو اتجاهه.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="atr-settings"
        eyebrow="إعدادات المؤشر"
        title="ما هي أفضل إعدادات مؤشر ATR؟"
      >
        <Paragraph>
          يُعد إعداد 14 فترة الأكثر شيوعاً
          ضمن طريقة ATR التقليدية. ومع ذلك،
          يمكن تغيير عدد الفترات وفق المدة
          التي يراد قياس التقلبات خلالها.
        </Paragraph>

        <ATRSettingsChart />

        <Panel
          title="مقارنة إعدادات مؤشر ATR"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={[
              "الإعداد",
              "الاستجابة",
              "طبيعة القراءة",
            ]}
            rows={[
              [
                <NumberValue>ATR 7</NumberValue>,
                "أسرع",
                "أكثر تأثراً بالتغيرات الحديثة",
              ],
              [
                <NumberValue color="blue">
                  ATR 14
                </NumberValue>,
                "متوسطة",
                "الإعداد التقليدي",
              ],
              [
                <NumberValue>ATR 20</NumberValue>,
                "أبطأ نسبياً",
                "قراءة أكثر سلاسة",
              ],
              [
                <NumberValue>ATR 28</NumberValue>,
                "أبطأ",
                "حساسية أقل للتقلبات القصيرة",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          الفرق بين فترة المؤشر والإطار الزمني
        </SubHeading>

        <Paragraph>
          يخلط بعض المتداولين بين فترة 14
          المستخدمة في المؤشر والإطار الزمني
          للرسم البياني. فالإعداد ATR 14
          يشير إلى عدد الفترات وليس عدد الأيام
          بالضرورة.
        </Paragraph>

        <Panel
          title="ماذا يعني ATR 14 على الأطر الزمنية المختلفة؟"
          icon={<Clock3 size={20} />}
        >
          <DataTable
            headers={[
              "الإطار الزمني",
              "الفترة المستخدمة",
            ]}
            rows={[
              [
                <NumberValue>M5</NumberValue>,
                "فترات مدتها 5 دقائق",
              ],
              [
                <NumberValue>M15</NumberValue>,
                "فترات مدتها 15 دقيقة",
              ],
              [
                <NumberValue>H1</NumberValue>,
                "فترات ساعية",
              ],
              [
                <NumberValue>H4</NumberValue>,
                "فترات مدتها 4 ساعات",
              ],
              [
                <NumberValue>D1</NumberValue>,
                "فترات يومية",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وباستخدام طريقة وايلدر، لا تختفي
          آثار البيانات الأقدم فور خروجها من
          آخر 14 شمعة، وإنما يستمر تأثيرها
          بشكل متناقص عبر عملية التنعيم.
        </Paragraph>

        <Note
          title="هل توجد إعدادات مثالية للسكالبينج؟"
          tone="blue"
        >
          لا توجد فترة واحدة تناسب جميع أدوات
          التداول والأطر الزمنية. الإعدادات
          الأقصر أكثر حساسية للتغيرات الحديثة،
          بينما تُظهر الإعدادات الأطول قراءة
          أكثر سلاسة ولكنها أبطأ في الاستجابة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="atr-pips"
        eyebrow="فهم وحدات الأسعار"
        title="كيفية تحويل مؤشر ATR إلى نقاط في الفوركس والذهب"
      >
        <Paragraph>
          تظهر قيمة ATR عادة بوحدة السعر نفسها
          المستخدمة في الرسم البياني. ولذلك
          تختلف طريقة تفسير القراءة من أداة
          مالية إلى أخرى.
        </Paragraph>

        <SubHeading>
          تحويل ATR إلى Pips في الفوركس
        </SubHeading>

        <Paragraph>
          في معظم أزواج العملات الرئيسية،
          تساوي النقطة التقليدية Pip مقدار
          0.0001، بينما تساوي في أزواج الين
          الياباني عادة 0.01.
        </Paragraph>

        <FormulaBox
          title="تحويل قيمة ATR إلى Pips"
          formula="ATR in Pips = ATR ÷ Pip Size"
          example="0.0075 ÷ 0.0001 = 75 Pips"
        />

        <Panel
          title="تفسير قراءة مؤشر ATR عبر الأسواق"
          icon={<Calculator size={21} />}
          footnote="جميع القيم افتراضية. تختلف مواصفات النقطة وحجم العقد حسب الأداة والمنصة والوسيط."
        >
          <DataTable
            headers={[
              "الأداة",
              "قراءة ATR",
              "معنى القراءة",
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
                "28.50 دولار للأونصة",
              ],
              [
                "US30",
                <NumberValue>350</NumberValue>,
                "350 نقطة مؤشر",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          الفرق بين Pip وPoint
        </SubHeading>

        <Paragraph>
          على منصات الفوركس التي تعرض الأسعار
          بخمس خانات عشرية، مثل EUR/USD،
          قد تساوي أصغر وحدة سعرية Point
          مقدار 0.00001، بينما تساوي Pip
          التقليدية مقدار 0.0001.
        </Paragraph>

        <Paragraph>
          وفي هذه الحالة تعادل قراءة ATR
          البالغة 0.0075 مقدار 75 Pips
          أو 750 Points وفق طريقة عرض السعر.
          ولذلك يجب التحقق من وحدة القياس
          المستخدمة عند إدخال مسافة وقف الخسارة
          أو حساب قيمة النقطة.
        </Paragraph>

        <SubHeading>
          كيفية قراءة ATR في الذهب
        </SubHeading>

        <Paragraph>
          إذا أظهر مؤشر ATR على الذهب قيمة
          28.50، فهذا يعني أن متوسط المدى
          الحقيقي المحسوب يبلغ 28.50 دولار
          للأونصة على الإطار الزمني المحدد.
          ولا يعني أن حساب المتداول سيربح أو
          يخسر 28.50 دولار.
        </Paragraph>

        <Paragraph>
          تتأثر القيمة النقدية الفعلية لحركة
          السعر بحجم العقد وحجم اللوت وعملة
          الحساب ومواصفات الأداة المالية.
          ويمكن استخدام{" "}
          <InternalLink href={LINKS.pipCalculator}>
            حاسبة قيمة النقطة
          </InternalLink>{" "}
          للمساعدة في فهم هذه العلاقة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="atr-stop-loss"
        eyebrow="وقف الخسارة والتقلبات"
        title="كيفية استخدام ATR في تحديد مسافة وقف الخسارة"
      >
        <Paragraph>
          من الاستخدامات المعروفة لمؤشر ATR
          دراسة مسافات وقف الخسارة بالاعتماد
          على متوسط تقلبات السوق بدلاً من
          استخدام مسافة ثابتة لجميع الأدوات
          والأوقات.
        </Paragraph>

        <Paragraph>
          تقوم بعض الأساليب على ضرب قيمة ATR
          في معامل محدد للحصول على مسافة
          سعرية افتراضية، مثل 1.5 أو 2 من
          قراءة المؤشر.
        </Paragraph>

        <FormulaBox
          title="حساب المسافة السعرية"
          formula="Stop Distance = ATR × Multiplier"
          example="50 × 1.5 = 75 Pips"
        />

        <ATRStopLossChart />

        <Panel
          title="مقارنة مضاعفات ATR عند قراءة 50 نقطة"
          icon={<Target size={20} />}
        >
          <DataTable
            headers={[
              "المضاعف",
              "المسافة",
              "طبيعة المسافة",
            ]}
            rows={[
              [
                <NumberValue>1 × ATR</NumberValue>,
                "50 نقطة",
                "أقصر نسبياً",
              ],
              [
                <NumberValue>1.5 × ATR</NumberValue>,
                "75 نقطة",
                "متوسطة",
              ],
              [
                <NumberValue>2 × ATR</NumberValue>,
                "100 نقطة",
                "أوسع",
              ],
              [
                <NumberValue>3 × ATR</NumberValue>,
                "150 نقطة",
                "أوسع نسبياً",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          وقف الخسارة المتحرك باستخدام ATR
        </SubHeading>

        <Paragraph>
          تستخدم بعض أساليب الوقف المتحرك
          Trailing Stop مسافة مرتبطة بمضاعف ATR
          من سعر مرجعي أو من أعلى وأدنى سعر
          خلال فترة محددة.
        </Paragraph>

        <Paragraph>
          وتختلف آلية هذه الأدوات بحسب طريقة
          البرمجة، فقد يكون الوقف مصمماً للتحرك
          في اتجاه واحد فقط، بينما قد تعرض
          بعض المؤشرات خطاً يتغير في الاتجاهين
          دون تنفيذ أي أوامر فعلية.
        </Paragraph>

        <SubHeading>
          هل مضاعف ATR يضمن وقفاً مناسباً؟
        </SubHeading>

        <Paragraph>
          لا يحدد مؤشر ATR بنفسه المنطقة
          السعرية التي تصبح عندها فرضية الصفقة
          غير صالحة. كما أن استخدام مضاعف
          أكبر لا يعني بالضرورة انخفاض
          المخاطرة، لأن المسافة الأوسع ترفع
          الخسارة النقدية المحتملة إذا بقي
          حجم الصفقة ثابتاً.
        </Paragraph>

        <Note
          title="مهم عند دراسة وقف الخسارة"
          tone="amber"
        >
          الأمثلة السابقة توضح حساب المسافة
          السعرية فقط. وهي لا تمثل توصية
          بمضاعف معين، ولا تبرر توسيع وقف
          خسارة صفقة مفتوحة. وقد يؤدي الانزلاق
          السعري أو الفجوات إلى تنفيذ الوقف
          بسعر مختلف عن المستوى المحدد.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="atr-position-size"
        eyebrow="إدارة المخاطر"
        title="العلاقة بين مؤشر ATR وحجم الصفقة وإدارة المخاطر"
      >
        <Paragraph>
          عند دراسة أثر تقلبات السوق على
          المخاطرة، لا يكفي معرفة متوسط الحركة
          السعرية أو مسافة وقف الخسارة، بل
          يجب فهم العلاقة بين تلك المسافة
          وحجم الصفقة والقيمة النقدية لكل نقطة.
        </Paragraph>

        <FormulaBox
          title="معادلة حجم اللوت الحسابية"
          formula="Lot Size = Risk Amount ÷ (Stop Distance × Pip Value per Lot)"
          example="100 ÷ (50 × 10) = 0.20 Lot"
        />

        <Paragraph>
          لنفترض مثالاً تعليمياً على زوج
          EUR/USD تبلغ فيه المخاطرة النقدية
          المفترضة 100 دولار، ويبلغ متوسط
          قيمة النقطة للوت القياسي 10 دولارات.
        </Paragraph>

        <PositionSizePanel />

        <Paragraph>
          يوضح المثال أن مضاعفة مسافة وقف
          الخسارة من 50 إلى 100 نقطة تؤدي إلى
          انخفاض حجم اللوت الحسابي من 0.20
          إلى 0.10، عند تثبيت المخاطرة النقدية
          الافتراضية في المعادلة.
        </Paragraph>

        <Paragraph>
          ولا يعني ثبات المخاطرة النظرية أن
          الخسارة الفعلية ستكون محدودة بالمبلغ
          نفسه، فقد تؤثر العمولات والسبريد
          والانزلاق السعري وتغير أسعار التنفيذ
          في النتيجة النهائية.
        </Paragraph>

        <CalculatorLinks />

        <SubHeading>
          العلاقة بين ATR والرافعة المالية
        </SubHeading>

        <Paragraph>
          لا تدخل الرافعة المالية مباشرة في
          حساب قيمة مؤشر ATR، لأنها لا تغير
          نطاق حركة السعر. لكنها تؤثر في
          الهامش المطلوب لفتح الصفقات، ويمكن
          أن تؤدي إلى زيادة حجم التعرض المالي
          مقارنة برصيد الحساب.
        </Paragraph>

        <Paragraph>
          ويمكن الاطلاع على مقالتنا حول{" "}
          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>{" "}
          لفهم تأثير التعرض المالي وحجم الصفقة
          على نتائج التداول.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="atr-platforms"
        eyebrow="منصات التداول"
        title="كيفية إضافة مؤشر ATR على MT4 وMT5 وTradingView"
      >
        <Paragraph>
          يتوفر مؤشر Average True Range
          ضمن المؤشرات الفنية المدمجة في العديد
          من منصات التداول، ويمكن إضافته إلى
          الرسم البياني دون الحاجة إلى تثبيت
          مؤشر خارجي.
        </Paragraph>

        <PlatformsGuide />

        <SubHeading>
          لماذا تختلف قراءة ATR من منصة إلى أخرى؟
        </SubHeading>

        <Paragraph>
          قد تستخدم المنصات طرقاً مختلفة لحساب
          المتوسط. فعلى سبيل المثال، تستخدم
          TradingView طريقة RMA افتراضياً
          مع إمكانية تعديل نوع التنعيم، بينما
          توضح وثائق cTrader استخدام المتوسط
          البسيط SMA كإعداد افتراضي للمؤشر.
        </Paragraph>

        <Paragraph>
          وقد تنتج اختلافات إضافية بسبب مصدر
          الأسعار ونطاق الشموع وتوقيت الخادم
          وكمية البيانات التاريخية المتاحة.
          ولذلك يجب مقارنة الإعدادات وبيانات
          الرسم البياني قبل اعتبار الاختلاف
          خطأً في المؤشر.
        </Paragraph>

        <SubHeading>
          شركات تداول توفر منصات التحليل الفني
        </SubHeading>

        <Paragraph>
          تتيح مجموعة من شركات التداول الوصول
          إلى منصات تحتوي على مؤشرات التقلبات
          وأدوات الرسم البياني والتحليل الفني.
          وقد تختلف المنصات المتاحة بحسب نوع
          الحساب والكيان القانوني ودولة الإقامة.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <Paragraph>
          عند مقارنة شركات التداول، من المهم
          دراسة مجموعة واسعة من العوامل تشمل
          التراخيص وحماية العملاء والسبريد
          والعمولات وظروف التنفيذ، بدلاً من
          الاعتماد على توفر مؤشر فني واحد.
        </Paragraph>

        <Paragraph>
          يمكن مقارنة تفاصيل المنصات في
          مقالتنا حول{" "}
          <InternalLink href={LINKS.platforms}>
            الفرق بين MT5 وcTrader
          </InternalLink>
          ، أو الانتقال إلى{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات التداول
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="atr-vs-atrp-adr"
        eyebrow="مقارنة مؤشرات التقلبات"
        title="الفرق بين مؤشر ATR وATRP وADR"
      >
        <Paragraph>
          توجد عدة طرق لقياس التقلبات السعرية،
          ويُعد ATR وATRP وADR من المقاييس
          التي قد تبدو متشابهة عند النظر
          إليها للمرة الأولى، لكنها تختلف في
          طريقة الحساب ووحدات القياس.
        </Paragraph>

        <Panel
          title="مقارنة ATR وATRP وADR"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "المؤشر",
              "طريقة القياس",
              "وحدة العرض",
            ]}
            rows={[
              [
                <NumberValue>ATR</NumberValue>,
                "متوسط المدى الحقيقي",
                "وحدة السعر",
              ],
              [
                <NumberValue>ATRP</NumberValue>,
                "ATR نسبة إلى سعر الإغلاق",
                "نسبة مئوية",
              ],
              [
                <NumberValue>ADR</NumberValue>,
                "متوسط نطاق السعر اليومي",
                "وحدة السعر",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          ما هو مؤشر ATRP؟
        </SubHeading>

        <Paragraph>
          مؤشر Average True Range Percent
          يعبر عن متوسط المدى الحقيقي كنسبة
          مئوية من سعر إغلاق الأداة المالية،
          مما يسمح بدراسة التقلب النسبي بدلاً
          من الاكتفاء بقيمة الحركة المطلقة.
        </Paragraph>

        <FormulaBox
          title="معادلة متوسط المدى الحقيقي النسبي"
          formula="ATRP = (ATR ÷ Closing Price) × 100"
          example="(30 ÷ 2700) × 100 = 1.11%"
        />

        <ATRPercentPanel />

        <Paragraph>
          في المثال السابق، تظهر قراءة الذهب
          المطلقة عند 30 دولاراً، وقراءة مؤشر
          US30 عند 300 نقطة. لكن ذلك لا
          يعني أن المؤشر الأمريكي أكثر تقلباً
          بالنسبة إلى سعره، لأن وحدات السعر
          والمستويات السعرية مختلفة.
        </Paragraph>

        <SubHeading>
          ما الفرق بين ATR وADR؟
        </SubHeading>

        <Paragraph>
          يقيس مؤشر ADR أو Average Daily
          Range متوسط المسافة بين أعلى وأدنى
          سعر خلال مجموعة من الأيام، بينما
          يحتسب ATR الإغلاق السابق والفجوات
          السعرية ضمن عملية حساب المدى الحقيقي.
        </Paragraph>

        <Paragraph>
          كما يمكن حساب ATR على أطر زمنية
          متعددة، في حين يشير ADR بصورته
          التقليدية إلى متوسط النطاق اليومي.
        </Paragraph>

        <Note
          title="شروط مقارنة التقلبات"
          tone="blue"
        >
          عند استخدام ATRP لمقارنة أدوات مالية
          مختلفة، يجب أن تكون المقارنة قائمة
          على أطر زمنية وفترات وطرق حساب
          متقاربة، مع مراعاة اختلاف ساعات
          التداول ومواصفات الأسواق.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="atr-strategies"
        eyebrow="دمج المؤشرات الفنية"
        title="كيفية استخدام مؤشر ATR مع المؤشرات الفنية الأخرى"
      >
        <Paragraph>
          يقدم مؤشر ATR معلومات عن مقدار
          الحركة السعرية، لكنه لا يحدد اتجاه
          السوق أو مناطق الدعم والمقاومة
          المحتملة بنفسه. لذلك يُستخدم أحياناً
          ضمن مجموعة من أدوات التحليل الفني
          التي تقدم معلومات مختلفة.
        </Paragraph>

        <Panel
          title="دور ATR عند دمجه مع المؤشرات الأخرى"
          icon={<Layers3 size={21} />}
        >
          <DataTable
            headers={[
              "المؤشر أو الأداة",
              "المعلومة التي يقدمها",
            ]}
            rows={[
              [
                <NumberValue>MACD</NumberValue>,
                "الاتجاه وتغيرات الزخم",
              ],
              [
                <NumberValue>RSI</NumberValue>,
                "الزخم النسبي للحركة",
              ],
              [
                <NumberValue>Fibonacci</NumberValue>,
                "مناطق التصحيح والامتداد",
              ],
              [
                "المتوسطات المتحركة",
                "الاتجاه السعري العام",
              ],
              [
                <NumberValue>Bollinger Bands</NumberValue>,
                "اتساع النطاق المبني على الانحراف المعياري",
              ],
              [
                "الدعم والمقاومة",
                "المناطق السعرية المحتملة للتفاعل",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          استخدام مؤشر ATR مع MACD
        </SubHeading>

        <Paragraph>
          يقيس مؤشر MACD العلاقة بين متوسطين
          متحركين، مما يساعد على دراسة الاتجاه
          والتغيرات في الزخم. أما ATR فيوضح
          مقدار اتساع الحركة السعرية المصاحبة
          لهذه التغيرات.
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
                شرح مؤشر MACD وكيفية استخدامه في التداول
              </span>

              <span className="mt-1 block text-[10px] leading-5 text-slate-600 sm:text-xs">
                دليل مؤشر الماكد والتقاطعات والزخم والدايفرجنس.
              </span>
            </span>

            <ArrowLeft
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        </div>

        <SubHeading>
          استخدام مؤشر ATR مع مستويات فيبوناتشي
        </SubHeading>

        <Paragraph>
          تحدد مستويات فيبوناتشي مناطق التصحيح
          والامتداد المحتملة وفقاً لحركة سعرية
          سابقة، بينما يتيح ATR مقارنة المسافة
          بين المستويات بمتوسط الحركة السعرية
          الأخيرة.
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
                مستويات فيبوناتشي وكيفية استخدامها في التداول
              </span>

              <span className="mt-1 block text-[10px] leading-5 text-slate-600 sm:text-xs">
                شرح مستويات التصحيح والامتداد والنسبة الذهبية.
              </span>
            </span>

            <ArrowLeft
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        </div>

        <SubHeading>
          الفرق بين ATR وBollinger Bands
        </SubHeading>

        <Paragraph>
          يعتمد ATR على المدى الحقيقي للحركة
          السعرية شاملاً أثر الفجوات، بينما
          تعتمد نطاقات بولينجر التقليدية على
          الانحراف المعياري حول متوسط متحرك.
          ورغم أن الأداتين تتعلقان بالتقلبات،
          فإنهما لا تقيسان الشيء نفسه رياضياً.
        </Paragraph>

        <SubHeading>
          استخدام ATR خلال الأخبار الاقتصادية
        </SubHeading>

        <Paragraph>
          يمكن أن تتغير التقلبات بسرعة أثناء
          أخبار التضخم وأسعار الفائدة وبيانات
          التوظيف. لكن ATR يعكس أثر التحركات
          التي حدثت في البيانات السعرية، وليس
          تقلبات مستقبلية مؤكدة.
        </Paragraph>

        <Paragraph>
          كما قد تتزامن التقلبات المرتفعة
          مع اتساع فروق أسعار الشراء والبيع،
          وهو ما نناقشه في مقالة{" "}
          <InternalLink href={LINKS.spread}>
            الفرق بين السبريد الثابت والمتغير
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="atr-limitations"
        eyebrow="الأخطاء والقيود"
        title="مزايا وعيوب مؤشر ATR والأخطاء الشائعة في استخدامه"
      >
        <Paragraph>
          يوفر مؤشر متوسط المدى الحقيقي
          مقياساً منظماً لتغيرات التقلبات،
          لكنه لا يمثل نظام تداول متكاملاً،
          ويجب فهم طبيعة البيانات التي
          يستخدمها قبل تفسير قراءاته.
        </Paragraph>

        <Panel
          title="أخطاء شائعة عند استخدام مؤشر ATR"
          icon={<AlertTriangle size={21} />}
        >
          <div className="space-y-2">
            {[
              {
                title:
                  "اعتبار ارتفاع ATR إشارة شراء",

                description:
                  "ارتفاع التقلب قد يحدث أثناء صعود الأسعار أو هبوطها.",
              },
              {
                title:
                  "اعتبار ATR المنخفض إشارة انعكاس",

                description:
                  "قد تستمر فترات هدوء السوق دون حدوث انعكاس أو اختراق مباشر.",
              },
              {
                title:
                  "مقارنة قيم ATR المطلقة بين الأسواق",

                description:
                  "تختلف وحدات السعر، ويمكن استخدام ATRP لدراسة التقلب النسبي.",
              },
              {
                title:
                  "الخلط بين Pips وPoints",

                description:
                  "قد يؤدي الاختلاف إلى خطأ كبير في حساب المسافات والقيمة النقدية.",
              },
              {
                title:
                  "زيادة مسافة الوقف مع ثبات اللوت",

                description:
                  "قد تزيد المخاطرة النقدية النظرية كلما اتسعت مسافة وقف الخسارة.",
              },
              {
                title:
                  "اعتبار ATR توقعاً لمدى الحركة المقبلة",

                description:
                  "يعتمد المؤشر على بيانات تاريخية ولا يحدد الحد الأقصى لحركة السعر المستقبلية.",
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
          هل يقيس مؤشر ATR السيولة أو حجم التداول؟
        </SubHeading>

        <Paragraph>
          لا يقيس ATR حجم التداول أو عمق
          السوق أو السيولة مباشرة، وإنما يعتمد
          على تحركات الأسعار. فقد تحدث حركة
          سعرية كبيرة خلال سيولة محدودة،
          وقد تكون السوق ذات حجم تداول مرتفع
          دون اتساع مماثل في نطاق الأسعار.
        </Paragraph>

        <Paragraph>
          كما يمكن أن تختلف ظروف تنفيذ الأوامر
          خلال التقلبات المرتفعة. ويتضح ذلك
          من خلال{" "}
          <InternalLink href={LINKS.slippage}>
            الانزلاق السعري
          </InternalLink>{" "}
          الذي قد يؤدي إلى تنفيذ الأوامر
          بأسعار مختلفة عن المستويات المحددة.
        </Paragraph>

        <Panel
          title="مزايا وعيوب مؤشر ATR"
          icon={<Scale size={21} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-100 bg-white p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-black text-emerald-700">
                <CheckCircle2 size={19} />

                المزايا
              </div>

              <div className="space-y-2">
                {[
                  "سهولة قياس تغيرات التقلبات.",
                  "احتساب أثر الفجوات السعرية.",
                  "إمكانية استخدامه في أسواق مختلفة.",
                  "ربط الحركة السعرية بدراسة المخاطر.",
                  "إمكانية تعديل فترة الحساب.",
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

                العيوب
              </div>

              <div className="space-y-2">
                {[
                  "لا يحدد اتجاه السوق.",
                  "يعتمد على بيانات سعرية سابقة.",
                  "قد يتأخر عن التغيرات المفاجئة.",
                  "لا يقيس السيولة بصورة مباشرة.",
                  "لا يضمن نجاح الصفقات أو الوقف.",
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
        eyebrow="أسئلة المتداولين"
        title="الأسئلة الشائعة حول مؤشر ATR"
      >
        <FAQItem question="ما هو مؤشر ATR في التداول؟">
          مؤشر Average True Range هو مؤشر فني
          يقيس متوسط المدى الحقيقي للحركة
          السعرية خلال عدد محدد من الفترات،
          بما يشمل أثر الفجوات السعرية.
        </FAQItem>

        <FAQItem question="كيف يتم حساب مؤشر ATR؟">
          يبدأ الحساب بتحديد المدى الحقيقي
          لكل شمعة، ثم حساب المتوسط خلال
          الفترة المختارة. وتعتمد طريقة وايلدر
          التقليدية على المتوسط الأولي ثم
          تحديث القراءة باستخدام التنعيم
          التراكمي.
        </FAQItem>

        <FAQItem question="ما أفضل إعداد لمؤشر ATR؟">
          الإعداد التقليدي الشائع هو 14 فترة.
          وتكون الإعدادات الأقصر أكثر حساسية
          للتغيرات الحديثة، في حين تكون
          الإعدادات الأطول أكثر سلاسة.
          ولا يوجد إعداد مثالي لجميع الأسواق.
        </FAQItem>

        <FAQItem question="ماذا يعني ارتفاع مؤشر ATR؟">
          يشير ارتفاع المؤشر إلى اتساع متوسط
          المدى الحقيقي للحركات السعرية
          الأخيرة، دون تحديد ما إذا كان
          اتجاه السوق صاعداً أو هابطاً.
        </FAQItem>

        <FAQItem question="هل مؤشر ATR يحدد اتجاه السوق؟">
          لا. يقيس مؤشر ATR مقدار الحركة
          السعرية فقط، ويمكن أن يرتفع في
          الأسواق الصاعدة والهابطة على حد
          سواء.
        </FAQItem>

        <FAQItem question="كيف أحول قيمة ATR إلى نقاط؟">
          تُقسم قيمة ATR على حجم Pip للأداة
          المالية. فعلى سبيل المثال، إذا
          كانت قيمة ATR لزوج EUR/USD
          تساوي 0.0075، فإنها تعادل 75
          Pips عند استخدام حجم النقطة
          التقليدي 0.0001.
        </FAQItem>

        <FAQItem question="هل يمكن استخدام مؤشر ATR في تداول الذهب؟">
          نعم. يمكن تطبيق المؤشر على الذهب
          لتحديد متوسط المدى الحقيقي على
          الإطار الزمني المختار. وتظهر
          القراءة عادة بوحدة سعر الذهب،
          وليس بقيمة الربح أو الخسارة
          النقدية للصفقة.
        </FAQItem>

        <FAQItem question="ما الفرق بين ATR وADR؟">
          يحسب ATR متوسط المدى الحقيقي
          شاملاً الفجوات السعرية، بينما
          يعتمد ADR التقليدي على متوسط
          الفرق بين أعلى وأدنى سعر خلال
          الفترات اليومية.
        </FAQItem>

        <FAQItem question="ما الفرق بين ATR وRSI؟">
          يقيس ATR التقلبات بوحدات السعر،
          بينما يقيس RSI الزخم النسبي
          للحركة السعرية ضمن نطاق من صفر
          إلى 100. وهما يقدمان معلومات
          مختلفة عن السوق.
        </FAQItem>

        <FAQItem question="هل يمكن استخدام ATR في السكالبينج؟">
          يمكن تطبيق المؤشر على الأطر الزمنية
          الصغيرة مثل الدقيقة والخمس دقائق،
          إلا أن قراءاته على هذه الأطر قد
          تتأثر بسرعة تغير نطاق الشموع
          وظروف السوق.
        </FAQItem>

        <FAQItem question="كيف يستخدم ATR في حساب وقف الخسارة؟">
          تعتمد بعض الأساليب على ضرب قيمة
          ATR في معامل محدد للحصول على
          مسافة سعرية افتراضية. ولا يكفي
          هذا الحساب وحده لتحديد مكان الوقف
          أو حجم المخاطرة الفعلية.
        </FAQItem>

        <FAQItem question="هل يمكن الاعتماد على مؤشر ATR وحده؟">
          لا يقدم المؤشر معلومات كاملة عن
          اتجاه السوق أو الزخم أو السيولة
          أو احتمالات نجاح الصفقة. ويُستخدم
          أساساً لفهم حجم الحركة السعرية
          وتغيرات التقلبات.
        </FAQItem>

        <SourcesPanel />

        <Note
          title="تنبيه المخاطر"
          tone="amber"
        >
          جميع الرسومات والبيانات والأمثلة
          الحسابية الواردة في هذه المقالة
          افتراضية وتعليمية، ولا تمثل توصيات
          شراء أو بيع أو نتائج اختبارات
          فعلية. ينطوي تداول الفوركس وعقود
          الفروقات والأدوات المالية باستخدام
          الرافعة المالية على مخاطر مرتفعة
          قد تؤدي إلى خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}