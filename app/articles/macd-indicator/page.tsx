import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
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

const CATEGORY = "تعلم التداول";

const CATEGORY_HREF = "/learn-trading";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "شرح مؤشر MACD وكيفية استخدامه في التداول",

  seoTitle:
    "شرح مؤشر MACD: الإعدادات وإشارات التداول",

  shortTitle: "شرح مؤشر MACD",

  description:
    "تعرف على مؤشر الماكد MACD وكيفية حسابه وقراءته، وأفضل إعداداته، وإشارات التقاطع والدايفرجنس، وطرق استخدامه في التحليل الفني وتداول الفوركس والذهب والأسهم.",

  subcategory: CATEGORY,

  articleType: "مقالة تعليمية في التحليل الفني",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-25",

  modified: "2026-12-25",

  heroAlt:
    "شرح مؤشر MACD للتحليل الفني مع خطوط الماكد والإشارة وأعمدة الزخم على الرسم البياني للتداول",

  heroCaption:
    "يساعد مؤشر MACD على دراسة اتجاه السوق وتغيرات الزخم من خلال العلاقة بين المتوسطات المتحركة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/learn-trading",

  technicalAnalysis: "/technical-analysis",

  platforms:
    "/articles/mt5-vs-ctrader",

  goldTrading:
    "/articles/gold-trading-for-beginners",

  leverage:
    "/articles/high-leverage-trading-risks",

  slippage:
    "/articles/forex-slippage",

  compareAccounts:
    "/compare-accounts",

  compareBrokers:
    "/compare",

  brokers:
    "/brokers",

  licenses:
    "/licenses",

  lotCalculator:
    "/tools/lot-size-calculator",

  calendar:
    "/tools/economic-calendar",

  marketHours:
    "/tools/market-hours",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "TradingView – شرح مؤشر MACD وطريقة حسابه",
    url:
      "https://www.tradingview.com/support/solutions/43000502344-moving-average-convergence-divergence-macd-indicator/",
  },
  {
    title:
      "MetaTrader 5 – دليل مؤشر MACD",
    url:
      "https://www.metatrader5.com/en/terminal/help/indicators/oscillators/macd",
  },
  {
    title:
      "Fidelity – دليل التحليل الفني لمؤشر MACD",
    url:
      "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/ma",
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
    "مؤشر MACD",
    "مؤشر الماكد",
    "التحليل الفني",
    "المؤشرات الفنية",
    "المتوسطات المتحركة",
    "الدايفرجنس",
    "مؤشرات الزخم",
    "تعلم التداول",
    "MACD Indicator",
    "MACD Histogram",
    "MACD Divergence",
    "Technical Analysis",
  ],

  keywords: [
    "شرح مؤشر MACD",
    "مؤشر الماكد",
    "كيفية استخدام مؤشر MACD",
    "أفضل إعدادات مؤشر MACD",
    "استراتيجية مؤشر الماكد",
    "دايفرجنس الماكد",
    "إشارات مؤشر MACD",
    "مؤشر MACD للذهب",
    "مؤشر MACD للفوركس",
    "مؤشر MACD للسكالبينج",
    "الفرق بين MACD و RSI",
    "شرح MACD Histogram",
    "MACD Indicator",
    "MACD Trading Strategy",
    "MACD Settings",
    "MACD Divergence",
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
    label: "ما هو مؤشر MACD؟",
  },
  {
    id: "macd-components",
    label: "مكونات مؤشر الماكد",
  },
  {
    id: "macd-calculation",
    label: "كيفية حساب مؤشر MACD",
  },
  {
    id: "macd-settings",
    label: "أفضل إعدادات مؤشر MACD",
  },
  {
    id: "macd-signals",
    label: "كيفية قراءة إشارات الماكد",
  },
  {
    id: "macd-histogram",
    label: "شرح أعمدة MACD Histogram",
  },
  {
    id: "macd-divergence",
    label: "الدايفرجنس في مؤشر MACD",
  },
  {
    id: "macd-platforms",
    label: "الماكد في MT4 وMT5 وTradingView",
  },
  {
    id: "macd-strategies",
    label: "استراتيجيات استخدام مؤشر الماكد",
  },
  {
    id: "macd-vs-other-indicators",
    label: "مقارنة MACD بالمؤشرات الأخرى",
  },
  {
    id: "macd-advantages-limitations",
    label: "مميزات وعيوب مؤشر MACD",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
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
        "[MACD Indicator AR]",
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
      "[MACD Indicator AR]",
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

   All charts use illustrative values.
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

  const macdValues = macd.slice(0, count);

  const signalValues = signal.slice(0, count);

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

      <div
        dir="rtl"
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] font-bold text-slate-600 sm:text-xs"
      >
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
      title="مؤشر MACD ومكوناته على الرسم البياني"
      icon={<ChartNoAxesCombined size={21} />}
      footnote="رسم تعليمي بقيم افتراضية لتوضيح العلاقة بين خط الماكد وخط الإشارة والأعمدة وخط الصفر، وليس بيانات سوق تاريخية."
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
        label="رسم توضيحي لمكونات مؤشر MACD"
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
      title: "خط الماكد",
      en: "MACD Line",
      formula: "EMA 12 − EMA 26",
      description:
        "يمثل الفرق بين المتوسط المتحرك الأسي السريع والمتوسط الأسي البطيء.",
      color: "#176ac8",
      background: "bg-[#edf4fc]",
      icon: Activity,
    },
    {
      title: "خط الإشارة",
      en: "Signal Line",
      formula: "EMA 9 / SMA 9",
      description:
        "متوسط متحرك لقيم الماكد، يختلف نوعه وفق إعدادات المنصة.",
      color: "#b38a2f",
      background: "bg-[#fbf3df]",
      icon: Activity,
    },
    {
      title: "أعمدة الماكد",
      en: "Histogram",
      formula: "MACD − Signal",
      description:
        "توضح الفرق بين خط الماكد وخط الإشارة في الشكل التقليدي للمؤشر.",
      color: "#14876b",
      background: "bg-emerald-50",
      icon: BarChart3,
    },
    {
      title: "خط الصفر",
      en: "Zero Line",
      formula: "0",
      description:
        "يفصل بين القيم الموجبة والسالبة ويبين علاقة المتوسط السريع بالبطيء.",
      color: "#64748b",
      background: "bg-slate-100",
      icon: ArrowLeftRight,
    },
  ];

  return (
    <Panel
      title="المكونات الرئيسية لمؤشر الماكد"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.en}
              className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${item.background}`}
                  style={{ color: item.color }}
                >
                  <Icon size={23} />
                </span>

                <div className="min-w-0">
                  <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                    {item.title}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-right text-[10px] font-bold text-slate-500 sm:text-xs"
                  >
                    {item.en}
                  </div>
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
      title="مثال عملي على حساب مؤشر MACD"
      icon={<Calculator size={21} />}
      footnote="أرقام افتراضية لتوضيح عملية الحساب. قيمة خط الإشارة مفترضة، إذ يحتاج حسابها فعلياً إلى سلسلة من قيم الماكد السابقة."
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {[
          {
            label: "المتوسط السريع",
            name: "EMA 12",
            value: "1.0850",
            color: "text-[#176ac8]",
          },
          {
            label: "المتوسط البطيء",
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

            <div
              dir="ltr"
              className="mt-2 text-xs font-black text-[#102747] sm:text-sm"
            >
              {item.name}
            </div>

            <div
              dir="ltr"
              className={`mt-3 text-2xl font-black tabular-nums sm:text-3xl ${item.color}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl bg-[#102747] p-4 text-center sm:p-6">
        <div className="text-xs font-bold text-white/80 sm:text-sm">
          قيمة خط MACD
        </div>

        <div
          dir="ltr"
          className="mt-3 text-sm font-bold text-white sm:text-lg"
        >
          1.0850 − 1.0820
        </div>

        <div
          dir="ltr"
          className="mt-2 text-3xl font-black tabular-nums text-[#e8bd64] sm:text-4xl"
        >
          0.0030
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <div className="text-xs font-bold text-slate-500">
            خط الإشارة المفترض
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-[#98731c] sm:text-2xl"
          >
            0.0020
          </div>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
          <div className="text-xs font-bold text-emerald-700">
            Histogram
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-emerald-700 sm:text-2xl"
          >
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
      title="مقارنة إعدادات مؤشر MACD"
      icon={<Settings2 size={21} />}
      footnote="الإعداد 12, 26, 9 هو الإعداد التقليدي الشائع. بقية الإعدادات أمثلة بديلة، ولا تمثل نتائج اختبارات أو ضماناً لتحسين الأداء."
    >
      <DataTable
        headers={[
          "الإعدادات",
          "الحساسية",
          "الخصائص",
        ]}
        rows={[
          [
            <NumberValue
              key="default"
              color="blue"
            >
              12, 26, 9
            </NumberValue>,
            "متوسطة",
            "الإعداد التقليدي الشائع",
          ],
          [
            <NumberValue key="fast">
              5, 13, 6
            </NumberValue>,
            "مرتفعة",
            "استجابة أسرع لتغير السعر",
          ],
          [
            <NumberValue key="medium">
              8, 21, 5
            </NumberValue>,
            "مرتفعة نسبياً",
            "إشارات أكثر حساسية",
          ],
          [
            <NumberValue key="slow">
              19, 39, 9
            </NumberValue>,
            "أقل",
            "استجابة أبطأ وتقلبات أقل في الإشارة",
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
  return (
    <Panel
      title="أبرز إشارات مؤشر MACD"
      icon={<ArrowLeftRight size={21} />}
      footnote="الرسوم تعليمية وتستخدم قيماً افتراضية، ولا تمثل إشارات تداول فعلية."
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <TrendingUp size={21} />
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                التقاطع الصاعد
              </div>

              <div className="text-[10px] text-slate-500 sm:text-xs">
                Bullish Crossover
              </div>
            </div>
          </div>

          <MacdChart
            macd={[
              -0.35, -0.6, -0.8, -0.65,
              -0.4, -0.1, 0.2, 0.5,
              0.75, 0.8,
            ]}
            signal={[
              -0.1, -0.25, -0.4, -0.5,
              -0.5, -0.4, -0.2, 0.05,
              0.3, 0.5,
            ]}
            highlight="crossover"
            label="تقاطع خط الماكد صعوداً مع خط الإشارة"
          />

          <div className="mt-3 text-xs leading-6 text-slate-600">
            يحدث عندما يعبر خط الماكد فوق
            خط الإشارة، وقد يعكس تحسناً
            في الزخم الصاعد.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <TrendingDown size={21} />
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                التقاطع الهابط
              </div>

              <div className="text-[10px] text-slate-500 sm:text-xs">
                Bearish Crossover
              </div>
            </div>
          </div>

          <MacdChart
            macd={[
              0.35, 0.6, 0.8, 0.65,
              0.4, 0.1, -0.2, -0.5,
              -0.75, -0.8,
            ]}
            signal={[
              0.1, 0.25, 0.4, 0.5,
              0.5, 0.4, 0.2, -0.05,
              -0.3, -0.5,
            ]}
            highlight="crossover"
            label="تقاطع خط الماكد هبوطاً مع خط الإشارة"
          />

          <div className="mt-3 text-xs leading-6 text-slate-600">
            يحدث عندما يعبر خط الماكد أسفل
            خط الإشارة، وقد يعكس ازدياد
            الزخم الهابط.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <TrendingUp size={21} />
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                اختراق الصفر للأعلى
              </div>

              <div className="text-[10px] text-slate-500 sm:text-xs">
                Bullish Zero Cross
              </div>
            </div>
          </div>

          <MacdChart
            macd={[
              -0.8, -0.7, -0.5, -0.3,
              -0.1, 0.15, 0.4, 0.65,
              0.8, 0.9,
            ]}
            signal={[
              -0.85, -0.8, -0.7, -0.55,
              -0.4, -0.2, 0.05, 0.25,
              0.45, 0.65,
            ]}
            highlight="zero"
            label="عبور خط الماكد فوق مستوى الصفر"
          />

          <div className="mt-3 text-xs leading-6 text-slate-600">
            يصبح المتوسط المتحرك السريع
            أعلى من المتوسط البطيء.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <TrendingDown size={21} />
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                اختراق الصفر للأسفل
              </div>

              <div className="text-[10px] text-slate-500 sm:text-xs">
                Bearish Zero Cross
              </div>
            </div>
          </div>

          <MacdChart
            macd={[
              0.8, 0.7, 0.5, 0.3,
              0.1, -0.15, -0.4, -0.65,
              -0.8, -0.9,
            ]}
            signal={[
              0.85, 0.8, 0.7, 0.55,
              0.4, 0.2, -0.05, -0.25,
              -0.45, -0.65,
            ]}
            highlight="zero"
            label="عبور خط الماكد أسفل مستوى الصفر"
          />

          <div className="mt-3 text-xs leading-6 text-slate-600">
            يصبح المتوسط المتحرك السريع
            أقل من المتوسط البطيء.
          </div>
        </div>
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
      aria-label="أعمدة توضيحية لزخم مؤشر MACD"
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
      title: "تزايد الزخم الإيجابي",
      values: [12, 22, 34, 46, 58],
      description:
        "يزداد الفرق الإيجابي بين خط الماكد وخط الإشارة.",
      color: "text-emerald-700",
    },
    {
      title: "تراجع الزخم الإيجابي",
      values: [58, 46, 34, 22, 12],
      description:
        "يظل الماكد أعلى من الإشارة لكن الفرق بينهما يتقلص.",
      color: "text-emerald-700",
    },
    {
      title: "تزايد الزخم السلبي",
      values: [-12, -22, -34, -46, -58],
      description:
        "يزداد الفرق السلبي بين خط الماكد وخط الإشارة.",
      color: "text-red-600",
    },
    {
      title: "تراجع الزخم السلبي",
      values: [-58, -46, -34, -22, -12],
      description:
        "يظل الماكد أسفل الإشارة لكن الفرق السلبي يتقلص.",
      color: "text-red-600",
    },
  ];

  return (
    <Panel
      title="الحالات الأربع لأعمدة MACD Histogram"
      icon={<BarChart3 size={21} />}
      footnote="الألوان المستخدمة للتوضيح، وقد تختلف ألوان الأعمدة حسب إعدادات منصة التداول."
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

   Two independent panels:
   price movement and MACD movement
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
      title: "الدايفرجنس الصاعد العادي",
      english: "Regular Bullish Divergence",
      prices: [
        105, 103, 100, 103, 104,
        101, 97, 100, 103,
      ],
      macd: [
        -0.2, -0.5, -0.9, -0.45,
        -0.2, -0.35, -0.55, -0.15, 0.1,
      ],
      description:
        "السعر يسجل قاعاً أدنى، بينما يسجل الماكد قاعاً أعلى.",
      implication:
        "قد يشير إلى ضعف الاتجاه الهابط.",
      color: "#14876b",
      background: "bg-emerald-50",
    },
    {
      title: "الدايفرجنس الهابط العادي",
      english: "Regular Bearish Divergence",
      prices: [
        97, 100, 105, 102, 101,
        104, 109, 106, 103,
      ],
      macd: [
        0.2, 0.5, 0.9, 0.45,
        0.2, 0.35, 0.55, 0.15, -0.1,
      ],
      description:
        "السعر يسجل قمة أعلى، بينما يسجل الماكد قمة أدنى.",
      implication:
        "قد يشير إلى ضعف الاتجاه الصاعد.",
      color: "#b94c4c",
      background: "bg-red-50",
    },
    {
      title: "الدايفرجنس الصاعد الخفي",
      english: "Hidden Bullish Divergence",
      prices: [
        105, 102, 100, 106, 108,
        106, 104, 109, 112,
      ],
      macd: [
        -0.1, -0.3, -0.5, 0.1,
        0.3, -0.5, -0.9, -0.2, 0.4,
      ],
      description:
        "السعر يسجل قاعاً أعلى، بينما يسجل الماكد قاعاً أدنى.",
      implication:
        "قد يتوافق مع استمرار اتجاه صاعد قائم.",
      color: "#14876b",
      background: "bg-emerald-50",
    },
    {
      title: "الدايفرجنس الهابط الخفي",
      english: "Hidden Bearish Divergence",
      prices: [
        100, 103, 105, 99, 97,
        99, 101, 96, 93,
      ],
      macd: [
        0.1, 0.3, 0.5, -0.1,
        -0.3, 0.5, 0.9, 0.2, -0.4,
      ],
      description:
        "السعر يسجل قمة أدنى، بينما يسجل الماكد قمة أعلى.",
      implication:
        "قد يتوافق مع استمرار اتجاه هابط قائم.",
      color: "#b94c4c",
      background: "bg-red-50",
    },
  ];

  return (
    <Panel
      title="الأنواع الأربعة للدايفرجنس في مؤشر MACD"
      icon={<ChartNoAxesCombined size={21} />}
      footnote="رسوم تخطيطية تعليمية مستقلة. لا تعكس بيانات أسعار فعلية أو نتائج اختبار لاستراتيجية تداول."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {cases.map((item) => (
          <div
            key={item.english}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="text-center text-sm font-black text-[#102747]">
              {item.title}
            </div>

            <div className="mt-1 text-center text-[10px] text-slate-500 sm:text-xs">
              {item.english}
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
      title="الفرق بين مؤشر MACD في منصات التداول"
      icon={<Monitor size={21} />}
      footnote="المقارنة تتناول العرض المدمج الشائع في MetaTrader والإعداد الأسي التقليدي في TradingView. قد تختلف المؤشرات المخصصة والإعدادات المعدلة."
    >
      <DataTable
        headers={[
          "المكون",
          "MetaTrader 4/5",
          "TradingView",
        ]}
        rows={[
          [
            "المتوسط السريع",
            "EMA 12",
            "EMA 12",
          ],
          [
            "المتوسط البطيء",
            "EMA 26",
            "EMA 26",
          ],
          [
            "خط الإشارة",
            "SMA 9",
            "EMA 9 افتراضياً",
          ],
          [
            "الأعمدة",
            "قيمة MACD",
            "MACD − Signal",
          ],
          [
            "عرض خط الماكد",
            "أعمدة في المؤشر المدمج",
            "خط مستقل",
          ],
          [
            "خط الصفر",
            "متاح",
            "متاح",
          ],
        ]}
      />
    </Panel>
  );
}

function PlatformSteps() {
  const platforms = [
    {
      title: "إضافة المؤشر في MT4 وMT5",
      steps: [
        "افتح الرسم البياني للأداة المالية.",
        "اختر Insert من القائمة العلوية.",
        "انتقل إلى Indicators ثم Oscillators.",
        "اختر MACD وحدد إعداداته.",
        "اضغط OK لإظهار المؤشر.",
      ],
    },
    {
      title: "إضافة المؤشر في TradingView",
      steps: [
        "افتح الرسم البياني للأداة المالية.",
        "اضغط على قائمة Indicators.",
        "ابحث عن MACD.",
        "اختر المؤشر المدمج.",
        "افتح الإعدادات لتعديل الفترات ونوع المتوسطات.",
      ],
    },
  ];

  return (
    <Panel
      title="كيفية إضافة مؤشر MACD إلى الرسم البياني"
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
   BROKER CARDS

   Horizontal layout
   Larger mobile logos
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
          شركات تداول توفر منصات التحليل الفني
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

              {/* BROKER INFORMATION - TABLET & DESKTOP */}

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

                  التحليل الفني
                </div>

                <div className="mt-1 hidden text-[11px] leading-5 text-slate-500 xl:block">
                  منصات التداول والمؤشرات الفنية والحسابات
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

      {/* DISCLOSURE */}

      <div className="border-t border-slate-200 bg-white/80 px-3 py-3 text-[10px] leading-5 text-slate-500 sm:px-5 sm:text-xs sm:leading-6">
        تُسحب الشعارات والتقييمات وروابط الحسابات
        ديناميكياً من قاعدة بيانات بروكر العرب.
        الشركات أمثلة لمقارنة منصات التداول، ولا
        يعني عرضها ترتيبها حسب جودة مؤشر MACD.
        قد تختلف المنصات والحسابات وفق الكيان
        القانوني ودولة الإقامة. قد يحصل الموقع
        على عمولة من روابط الإحالة.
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
              تابع التحليل الفني للأسواق المالية
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
              دراسة اتجاهات الفوركس والذهب والفضة
              باستخدام MACD وRSI والمتوسطات المتحركة
              ومؤشرات فنية أخرى.
            </div>
          </div>
        </div>

        <Link
          href={LINKS.technicalAnalysis}
          className="flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-xs font-black !text-white !no-underline transition hover:bg-[#1058a9]"
        >
          التحليل الفني للأسواق

          <ArrowLeft size={16} />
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
      title: "MACD والمتوسط المتحرك 200",
      description:
        "استخدام المتوسط طويل الأجل لدراسة الاتجاه العام، ومقارنة ذلك بإشارات الزخم التي يقدمها الماكد.",
      limitation:
        "يمكن أن تتأخر الإشارات عند انعكاس السوق.",
    },
    {
      icon: Activity,
      title: "MACD مع مؤشر RSI",
      description:
        "مقارنة تغير الزخم واتجاه المتوسطات مع قراءة القوة النسبية للأسعار.",
      limitation:
        "توافق المؤشرين ليس دليلاً على نجاح الصفقة.",
    },
    {
      icon: Target,
      title: "MACD والدعم والمقاومة",
      description:
        "دراسة تغير الزخم بالقرب من مستويات سعرية مهمة أو عند اختبار مستويات سابقة.",
      limitation:
        "قد يفشل الاختراق أو يستمر السعر في الاتجاه السابق.",
    },
    {
      icon: Clock3,
      title: "MACD والأطر الزمنية المتعددة",
      description:
        "مقارنة الاتجاه على إطار زمني أكبر مع تغيرات الزخم على إطار زمني أقصر.",
      limitation:
        "قد تتعارض الإشارات بين الأطر الزمنية.",
    },
  ];

  return (
    <Panel
      title="أربع طرق لدمج MACD مع التحليل الفني"
      icon={<Layers3 size={21} />}
      footnote="هذه أمثلة على أساليب تحليلية وليست استراتيجيات ذات نتائج ربحية مثبتة."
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
   MULTI TIMEFRAME EXAMPLE
========================================================= */

function MultiTimeframePanel() {
  return (
    <Panel
      title="مثال على اختلاف MACD بين الأطر الزمنية"
      icon={<Clock3 size={21} />}
      footnote="مثال افتراضي يوضح اختلاف الإشارات، ولا يمثل حالة سوق فعلية."
    >
      <div className="space-y-2">
        {[
          {
            frame: "D1",
            name: "الإطار اليومي",
            state: "الماكد فوق الصفر",
            interpretation:
              "المتوسط السريع أعلى من البطيء على الإطار اليومي.",
            color: "text-emerald-700",
            background: "bg-emerald-50",
          },
          {
            frame: "H4",
            name: "أربع ساعات",
            state: "تقاطع هابط",
            interpretation:
              "تراجع محتمل في الزخم على الإطار المتوسط.",
            color: "text-red-600",
            background: "bg-red-50",
          },
          {
            frame: "H1",
            name: "ساعة واحدة",
            state: "تقاطع صاعد",
            interpretation:
              "تحسن محتمل في الزخم قصير الأجل.",
            color: "text-emerald-700",
            background: "bg-emerald-50",
          },
        ].map((item) => (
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
      title="مقارنة MACD بأشهر مؤشرات التحليل الفني"
      icon={<Scale size={21} />}
    >
      <DataTable
        headers={[
          "المؤشر",
          "الوظيفة الأساسية",
          "ما الذي يقيسه؟",
        ]}
        rows={[
          [
            <NumberValue key="macd" color="blue">
              MACD
            </NumberValue>,
            "الاتجاه والزخم",
            "العلاقة بين متوسطين متحركين",
          ],
          [
            <NumberValue key="rsi">
              RSI
            </NumberValue>,
            "القوة النسبية",
            "زخم تحركات السعر",
          ],
          [
            <NumberValue key="stochastic">
              Stochastic
            </NumberValue>,
            "مذبذب الزخم",
            "موقع الإغلاق داخل النطاق السعري",
          ],
          [
            <NumberValue key="adx">
              ADX
            </NumberValue>,
            "قوة الاتجاه",
            "قوة الاتجاه دون تحديد اتجاهه",
          ],
          [
            <NumberValue key="atr">
              ATR
            </NumberValue>,
            "التقلبات",
            "متوسط النطاق الحقيقي",
          ],
          [
            <NumberValue key="ma">
              MA
            </NumberValue>,
            "تتبع الاتجاه",
            "متوسط الأسعار",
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
    "يساعد على دراسة اتجاه السوق والزخم.",
    "يمكن استخدامه على أطر زمنية وأسواق مختلفة.",
    "يوضح العلاقة بين المتوسطات المتحركة.",
    "يساعد في رصد تغيرات الزخم والدايفرجنس.",
    "يمكن دمجه مع أدوات التحليل الفني الأخرى.",
  ];

  const limitations = [
    "يعتمد على الأسعار الماضية ويتضمن تأخراً.",
    "قد ينتج تقاطعات متكررة في السوق العرضية.",
    "لا يحدد مستويات وقف الخسارة تلقائياً.",
    "قد تختلف قراءاته بحسب إعدادات المنصة.",
    "لا يقدم ضماناً لاتجاه السعر أو نجاح الصفقة.",
  ];

  return (
    <Panel
      title="مميزات وعيوب مؤشر الماكد"
      icon={<Scale size={21} />}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2.5 font-black text-emerald-700">
            <CheckCircle2 size={22} />
            المميزات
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
            العيوب والقيود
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
   SIDEWAYS MARKET
========================================================= */

function SidewaysMarketExample() {
  return (
    <Panel
      title="لماذا تكثر إشارات MACD في السوق العرضية؟"
      icon={<Activity size={21} />}
      footnote="رسم تعليمي يوضح تكرار التقاطعات حول الصفر في ظروف تذبذب افتراضية."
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
        label="تقاطعات متكررة لمؤشر MACD في سوق عرضية"
      />

      <div className="mt-3 rounded-lg border border-amber-100 bg-amber-50 p-3 text-xs leading-6 text-amber-800">
        تكرار التقاطعات لا يعني بالضرورة وجود
        فرص تداول متعددة، فقد تكون ناتجة عن
        غياب اتجاه واضح وتذبذب الأسعار ضمن
        نطاق محدود.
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
      title: "دليل تعلم التداول",
      href: LINKS.learnTrading,
      icon: BookOpen,
    },
    {
      title: "التحليل الفني للأسواق المالية",
      href: LINKS.technicalAnalysis,
      icon: ChartNoAxesCombined,
    },
    {
      title: "الفرق بين MT5 وcTrader",
      href: LINKS.platforms,
      icon: Monitor,
    },
    {
      title: "كيفية تداول الذهب للمبتدئين",
      href: LINKS.goldTrading,
      icon: TrendingUp,
    },
    {
      title: "مخاطر الرافعة المالية",
      href: LINKS.leverage,
      icon: AlertTriangle,
    },
    {
      title: "حاسبة حجم الصفقة",
      href: LINKS.lotCalculator,
      icon: Calculator,
    },
  ];

  return (
    <Panel
      title="مقالات وأدوات تساعدك على تعلم التداول"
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
   OFFICIAL SOURCES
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

export default async function MacdIndicatorArabicPage() {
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
            <Strong>مؤشر MACD</Strong>{" "}
            أو الماكد أحد أشهر مؤشرات التحليل
            الفني التي يستخدمها المتداولون
            لدراسة اتجاه الأسواق المالية
            والتغيرات في الزخم السعري.
          </Paragraph>

          <Paragraph>
            ويعتمد المؤشر على مقارنة متوسطين
            متحركين بأساليب حسابية تساعد على
            فهم العلاقة بين اتجاه السعر
            قصير الأجل واتجاهه الأطول أجلاً،
            بالإضافة إلى رصد بعض التغيرات
            المحتملة في قوة الحركة السعرية.
          </Paragraph>

          <Paragraph>
            ويستخدم الماكد في تحليل العديد
            من الأسواق، بما يشمل الفوركس
            والذهب والفضة والأسهم ومؤشرات
            الأسهم والسلع.
          </Paragraph>

          <Paragraph>
            في هذا الدليل التعليمي من بروكر
            العرب، نستعرض مكونات مؤشر MACD
            وكيفية حسابه وإعداداته، وطرق قراءة
            التقاطعات والدايفرجنس والأعمدة،
            مع أمثلة ورسوم توضيحية تساعد
            المتداول على فهم المؤشر وحدوده.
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
        eyebrow="أساسيات التحليل الفني"
        title="ما هو مؤشر MACD؟"
      >
        <Paragraph>
          مؤشر الماكد هو اختصار لعبارة{" "}
          <Strong>
            Moving Average Convergence
            Divergence
          </Strong>
          ، والتي تعني تقارب وتباعد المتوسطات
          المتحركة.
        </Paragraph>

        <Paragraph>
          تتمثل الفكرة الأساسية للمؤشر في
          قياس الفرق بين متوسط متحرك أسي
          سريع ومتوسط متحرك أسي بطيء،
          بهدف دراسة ما إذا كانت حركة
          الأسعار الأخيرة تزداد قوة أو
          تتراجع مقارنة بالحركة السابقة.
        </Paragraph>

        <SubHeading>
          لماذا يسمى مؤشر التقارب والتباعد؟
        </SubHeading>

        <Paragraph>
          عندما يبتعد المتوسط المتحرك
          السريع عن المتوسط البطيء،
          تزداد المسافة بينهما، وهو ما
          يظهر في تغير قيمة مؤشر الماكد.
        </Paragraph>

        <Paragraph>
          وعندما يبدأ المتوسطان بالاقتراب
          من بعضهما، تتراجع هذه المسافة،
          مما يعكس تغيراً في العلاقة بين
          الحركة السعرية الحديثة والحركة
          الأطول أجلاً.
        </Paragraph>

        <SubHeading>
          هل MACD مؤشر اتجاه أم مؤشر زخم؟
        </SubHeading>

        <Paragraph>
          يجمع مؤشر MACD بين خصائص
          مؤشرات تتبع الاتجاه ومذبذبات
          الزخم، لأنه يعتمد على المتوسطات
          المتحركة ويتيح دراسة تغير الفرق
          بين هذه المتوسطات.
        </Paragraph>

        <Note
          title="الزخم لا يعني اتجاه السعر وحده"
          tone="blue"
        >
          قد يستمر السعر في الارتفاع بينما
          يبدأ الزخم الصاعد بالتراجع. وبالمثل،
          قد يستمر السعر في الانخفاض رغم
          تحسن قراءة الزخم. لذلك يجب التمييز
          بين اتجاه السعر وقوة الحركة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="macd-components"
        eyebrow="مكونات المؤشر"
        title="ما هي مكونات مؤشر MACD؟"
      >
        <Paragraph>
          يتكون الشكل التقليدي لمؤشر
          MACD من خط الماكد وخط الإشارة
          والأعمدة التكرارية، بالإضافة إلى
          خط الصفر الذي يستخدم مرجعاً
          لقراءة القيم الموجبة والسالبة.
        </Paragraph>

        <MacdComponentsPanel />

        <SubHeading>
          خط الماكد MACD Line
        </SubHeading>

        <Paragraph>
          يمثل خط الماكد الفرق بين المتوسط
          المتحرك الأسي السريع والمتوسط
          المتحرك الأسي البطيء. ويستخدم
          الإعداد التقليدي متوسطاً من 12
          فترة وآخر من 26 فترة.
        </Paragraph>

        <Paragraph>
          إذا كان المتوسط السريع أعلى من
          المتوسط البطيء تكون قيمة الماكد
          موجبة، أما إذا كان أقل منه
          فتكون قيمته سالبة.
        </Paragraph>

        <SubHeading>
          خط الإشارة Signal Line
        </SubHeading>

        <Paragraph>
          خط الإشارة هو متوسط متحرك لقيم
          الماكد، وتستخدم له عادة تسع فترات.
          ويساعد على تنعيم حركة المؤشر
          ومقارنة قراءته الحالية بمتوسط
          قراءاته السابقة.
        </Paragraph>

        <Paragraph>
          قد يكون هذا المتوسط أسياً EMA
          أو بسيطاً SMA حسب المنصة
          وإعدادات المؤشر المستخدمة.
        </Paragraph>

        <SubHeading>
          الأعمدة التكرارية Histogram
        </SubHeading>

        <Paragraph>
          في العرض التقليدي للماكد، تمثل
          الأعمدة الفرق بين خط الماكد وخط
          الإشارة، وتتغير أطوالها مع اتساع
          أو تقلص المسافة بين الخطين.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="macd-calculation"
        eyebrow="المعادلات والأمثلة الحسابية"
        title="كيفية حساب مؤشر MACD"
      >
        <Paragraph>
          على الرغم من أن منصات التداول
          تحسب مؤشر MACD تلقائياً، فإن
          فهم طريقة حسابه يساعد على قراءة
          إشاراته بصورة أكثر دقة.
        </Paragraph>

        <FormulaBox
          title="معادلة خط MACD"
          formula="MACD = EMA(12) − EMA(26)"
          example="1.0850 − 1.0820 = 0.0030"
        />

        <FormulaBox
          title="معادلة خط الإشارة التقليدي"
          formula="Signal = EMA(9) of MACD"
        />

        <FormulaBox
          title="معادلة Histogram التقليدي"
          formula="Histogram = MACD − Signal"
          example="0.0030 − 0.0020 = 0.0010"
        />

        <MacdCalculationExample />

        <Paragraph>
          في المثال السابق، تشير القيمة
          الموجبة لخط الماكد إلى أن
          المتوسط المتحرك السريع أعلى من
          المتوسط المتحرك البطيء، بينما
          تعني قيمة الأعمدة الموجبة أن
          الماكد أعلى من خط الإشارة.
        </Paragraph>

        <SubHeading>
          ماذا تعني الفترات 12 و26 و9؟
        </SubHeading>

        <Paragraph>
          تشير هذه الأرقام إلى عدد الشموع
          أو الفترات المستخدمة في الحساب،
          وليس بالضرورة إلى عدد الأيام.
        </Paragraph>

        <Paragraph>
          فعلى الرسم البياني اليومي تمثل
          الفترة شمعة يومية، بينما تمثل
          الفترة على إطار الساعة شمعة
          مدتها ساعة واحدة.
        </Paragraph>

        <Note
          title="اختلاف قيمة الماكد بين الأدوات المالية"
          tone="blue"
        >
          تُحتسب قيمة MACD من فروق الأسعار
          والمتوسطات، ولذلك لا يمكن مقارنة
          القيمة المطلقة لمؤشر الذهب بالقيمة
          المطلقة لمؤشر اليورو دولار بصورة
          مباشرة دون مراعاة اختلاف مستويات
          الأسعار وخصائص الأدوات.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="macd-settings"
        eyebrow="إعدادات المؤشر والأطر الزمنية"
        title="ما هي أفضل إعدادات مؤشر MACD؟"
      >
        <Paragraph>
          تعتبر الإعدادات 12 و26 و9
          الإعدادات التقليدية الأكثر شيوعاً
          لمؤشر MACD، لكنها ليست الإعدادات
          الوحيدة الممكن استخدامها.
        </Paragraph>

        <MacdSettingsPanel />

        <SubHeading>
          إعدادات MACD للسكالبينج
        </SubHeading>

        <Paragraph>
          يمكن أن تؤدي الفترات الأقصر إلى
          زيادة حساسية المؤشر للتغيرات
          السعرية قصيرة الأجل، وبالتالي
          زيادة عدد التقاطعات والإشارات.
        </Paragraph>

        <Paragraph>
          إلا أن سرعة الاستجابة لا تعني
          تحسن دقة الإشارات، فقد تزيد
          التقاطعات غير المفيدة في الأسواق
          المتذبذبة أو على الأطر الزمنية
          الصغيرة.
        </Paragraph>

        <SubHeading>
          إعدادات MACD للتداول طويل الأجل
        </SubHeading>

        <Paragraph>
          تؤدي الفترات الأطول عادة إلى
          زيادة تنعيم المؤشر وتقليل حساسيته
          لبعض التحركات قصيرة الأجل، لكن
          ذلك قد يزيد التأخر في رصد
          تغيرات الاتجاه والزخم.
        </Paragraph>

        <SubHeading>
          ما هو أفضل إطار زمني للماكد؟
        </SubHeading>

        <Paragraph>
          لا يوجد إطار زمني يضمن نتائج
          أفضل لجميع المتداولين. وتختلف
          قراءة المؤشر باختلاف السوق
          وطبيعة التحليل والاستراتيجية
          المستخدمة.
        </Paragraph>

        <Paragraph>
          فعلى إطار الساعة قد يتغير
          الزخم عدة مرات خلال اليوم،
          بينما قد يعكس الإطار اليومي
          تغيرات أبطأ في العلاقة بين
          المتوسطات المتحركة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="macd-signals"
        eyebrow="التقاطعات وخط الصفر"
        title="كيفية قراءة إشارات مؤشر MACD"
      >
        <Paragraph>
          تعتمد القراءة التقليدية لمؤشر
          MACD على دراسة التقاطعات بين
          خط الماكد وخط الإشارة، بالإضافة
          إلى موقع المؤشر بالنسبة إلى
          خط الصفر.
        </Paragraph>

        <MacdSignalsPanel />

        <SubHeading>
          التقاطع الصاعد Bullish Crossover
        </SubHeading>

        <Paragraph>
          يحدث التقاطع الصاعد عندما ينتقل
          خط الماكد من أسفل خط الإشارة
          إلى أعلاه، وقد يشير إلى تحسن
          الزخم الصعودي أو تراجع قوة
          الحركة الهابطة.
        </Paragraph>

        <Paragraph>
          لكن حدوث تقاطع صاعد أسفل
          خط الصفر لا يعني بالضرورة
          أن الاتجاه العام أصبح صاعداً،
          فقد يكون مجرد ارتداد مؤقت
          داخل اتجاه هابط.
        </Paragraph>

        <SubHeading>
          التقاطع الهابط Bearish Crossover
        </SubHeading>

        <Paragraph>
          يحدث التقاطع الهابط عندما
          ينتقل خط الماكد من أعلى خط
          الإشارة إلى أسفله، وقد يعكس
          تراجع الزخم الصاعد أو ازدياد
          قوة الحركة الهابطة.
        </Paragraph>

        <SubHeading>
          التقاطع مع خط الصفر
        </SubHeading>

        <Paragraph>
          يختلف عبور خط الصفر عن
          التقاطع مع خط الإشارة، لأن
          عبور الصفر يعني تغير ترتيب
          المتوسط المتحرك السريع والبطيء.
        </Paragraph>

        <Paragraph>
          لذلك يعبر التقاطع مع خط
          الإشارة عن تغير العلاقة بين
          الماكد ومتوسطه، بينما يعبر
          تقاطع الصفر عن تغير العلاقة
          بين المتوسطين المستخدمين في
          حساب الماكد نفسه.
        </Paragraph>

        <Note
          title="التقاطعات ليست أوامر شراء وبيع مؤكدة"
          tone="amber"
        >
          تمثل التقاطعات إشارات فنية محتملة،
          وقد تتغير قبل إغلاق الشمعة أو
          تفشل في توقع الحركة السعرية
          التالية. ولا ينبغي تفسيرها على
          أنها ضمان لحدوث انعكاس أو استمرار
          للاتجاه.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="macd-histogram"
        eyebrow="قياس تغيرات الزخم"
        title="كيفية قراءة أعمدة MACD Histogram"
      >
        <Paragraph>
          تساعد أعمدة Histogram على
          متابعة اتساع وتقلص الفرق بين
          خط الماكد وخط الإشارة في الشكل
          التقليدي للمؤشر.
        </Paragraph>

        <HistogramPanel />

        <SubHeading>
          ماذا يعني Histogram فوق الصفر؟
        </SubHeading>

        <Paragraph>
          تعني الأعمدة الموجبة أن خط
          الماكد أعلى من خط الإشارة.
          وإذا أصبحت الأعمدة أطول،
          يزداد الفرق الإيجابي بينهما.
        </Paragraph>

        <Paragraph>
          أما إذا بدأت الأعمدة الموجبة
          بالتقلص، فهذا يعني أن المسافة
          بين الخطين تتراجع، وقد يكون
          ذلك مؤشراً على تغير الزخم.
        </Paragraph>

        <SubHeading>
          ماذا يعني Histogram تحت الصفر؟
        </SubHeading>

        <Paragraph>
          تعني الأعمدة السالبة أن خط
          الماكد أسفل خط الإشارة.
          وعندما يتقلص طول الأعمدة
          السالبة، يقل الفرق السلبي
          بين الخطين.
        </Paragraph>

        <Paragraph>
          ولا يعني تقلص الأعمدة السالبة
          بالضرورة أن السعر أصبح في اتجاه
          صاعد، بل قد يستمر في الانخفاض
          بوتيرة أبطأ.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="macd-divergence"
        eyebrow="الاختلاف بين السعر والمؤشر"
        title="شرح الدايفرجنس في مؤشر MACD"
      >
        <Paragraph>
          الدايفرجنس أو الانحراف السعري
          (Divergence) هو اختلاف نسبي
          بين حركة السعر وحركة المؤشر
          عند مقارنة قمم أو قيعان
          متقابلة.
        </Paragraph>

        <Paragraph>
          ويستخدم المتداولون الدايفرجنس
          لدراسة احتمالية ضعف الاتجاه
          الحالي أو استمرار الاتجاه،
          بحسب نوع الاختلاف والسياق
          العام للسوق.
        </Paragraph>

        <DivergencePanel />

        <SubHeading>
          الدايفرجنس الصاعد العادي
        </SubHeading>

        <Paragraph>
          يحدث عندما يشكل السعر قاعاً
          جديداً أدنى من القاع السابق،
          بينما يشكل مؤشر الماكد قاعاً
          أعلى من قاعه السابق.
        </Paragraph>

        <Paragraph>
          وقد يدل ذلك على أن الزخم
          الهابط لم يعد بالقوة نفسها،
          لكنه لا يؤكد انتهاء الاتجاه
          الهابط.
        </Paragraph>

        <SubHeading>
          الدايفرجنس الهابط العادي
        </SubHeading>

        <Paragraph>
          يحدث عندما يسجل السعر قمة
          أعلى من القمة السابقة، بينما
          يسجل الماكد قمة أدنى، وهو ما
          قد يعكس تراجع قوة الحركة
          الصعودية.
        </Paragraph>

        <SubHeading>
          الفرق بين الدايفرجنس العادي والخفي
        </SubHeading>

        <Paragraph>
          يدرس الدايفرجنس العادي عادة
          احتمالية ضعف الاتجاه أو انعكاسه،
          بينما يستخدم الدايفرجنس الخفي
          لدراسة احتمالية استمرار اتجاه
          قائم بعد حركة تصحيحية.
        </Paragraph>

        <Paragraph>
          وفي الحالتين يمكن أن يستمر
          السعر في اتجاهه السابق رغم
          ظهور الدايفرجنس، كما قد تتغير
          قراءة الاختلاف عند تشكل قمم
          أو قيعان جديدة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="macd-platforms"
        eyebrow="منصات التداول والمؤشرات الفنية"
        title="الفرق بين MACD في MT4 وMT5 وTradingView"
      >
        <Paragraph>
          قد يلاحظ المتداول اختلافاً في
          شكل مؤشر الماكد بين منصات
          التداول، حتى عندما يستخدم
          الإعدادات نفسها.
        </Paragraph>

        <Paragraph>
          ويرجع ذلك إلى اختلاف طريقة
          حساب بعض مكونات المؤشر وأسلوب
          عرضها على الرسم البياني.
        </Paragraph>

        <PlatformComparison />

        <Paragraph>
          في المؤشر المدمج الشائع في
          MetaTrader، تمثل الأعمدة قيمة
          الفرق بين المتوسط المتحرك السريع
          والبطيء، بينما يظهر خط الإشارة
          كمتوسط بسيط SMA لقيم الماكد.
        </Paragraph>

        <Paragraph>
          أما في العرض التقليدي المستخدم
          في TradingView، فيظهر خط الماكد
          وخط الإشارة كخطين منفصلين،
          وتمثل الأعمدة الفرق بينهما.
        </Paragraph>

        <Paragraph>
          لهذا السبب قد تختلف بعض نقاط
          التقاطع وقيم الأعمدة بين
          المنصتين، ولا يعني هذا بالضرورة
          وجود خطأ في البيانات.
        </Paragraph>

        <PlatformSteps />

        <Paragraph>
          يمكن التعرف بصورة أوسع على
          أدوات التحليل الفني والمنصات
          المتاحة من خلال مقالتنا حول{" "}
          <InternalLink href={LINKS.platforms}>
            الفرق بين منصتي MT5 وcTrader
          </InternalLink>
          .
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <div className="my-5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
          {[
            {
              title: "مقارنة حسابات التداول",
              href: LINKS.compareAccounts,
              icon: Scale,
            },
            {
              title: "مقارنة شركات التداول",
              href: LINKS.compareBrokers,
              icon: ArrowLeftRight,
            },
            {
              title: "تقييمات شركات التداول",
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

                <ArrowLeft
                  size={15}
                  className="shrink-0 text-[#176ac8]"
                />
              </Link>
            );
          })}
        </div>

        <Note
          title="المؤشر ليس ميزة حصرية لشركة تداول"
          tone="blue"
        >
          تتوفر أدوات MACD في العديد من
          منصات التحليل الفني. ولا ينبغي
          اختيار شركة التداول بناء على
          توفر هذا المؤشر وحده، بل تشمل
          المقارنة التراخيص والتكاليف وشروط
          الحساب وجودة تنفيذ الصفقات.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="macd-strategies"
        eyebrow="تطبيقات التحليل الفني"
        title="استراتيجيات استخدام مؤشر MACD في التداول"
      >
        <Paragraph>
          يستخدم بعض المتداولين مؤشر
          الماكد إلى جانب أدوات تحليل
          أخرى لفهم ظروف السوق، بدلاً من
          الاعتماد على تقاطعاته بصورة
          مستقلة.
        </Paragraph>

        <StrategiesPanel />

        <SubHeading>
          استخدام MACD مع المتوسط المتحرك 200
        </SubHeading>

        <Paragraph>
          يمكن استخدام المتوسط المتحرك
          طويل الأجل لدراسة الاتجاه
          العام، ثم مقارنة قراءة الماكد
          باتجاه السعر بالنسبة إلى هذا
          المتوسط.
        </Paragraph>

        <Paragraph>
          فعلى سبيل المثال، قد يظهر
          تقاطع هابط في الماكد رغم بقاء
          السعر أعلى من متوسطه طويل
          الأجل. وقد يمثل ذلك تغيراً
          في الزخم قصير الأجل دون أن
          يثبت انعكاس الاتجاه العام.
        </Paragraph>

        <SubHeading>
          استخدام MACD مع الدعم والمقاومة
        </SubHeading>

        <Paragraph>
          عند اقتراب السعر من مستوى
          دعم أو مقاومة، قد تساعد قراءة
          الماكد في دراسة ما إذا كانت
          العلاقة بين المتوسطات تتحسن
          أو تتراجع أثناء اختبار المستوى.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد يفشل المستوى
          في إيقاف حركة السعر، كما
          قد يتغير الزخم بعد ظهور
          الإشارة الفنية.
        </Paragraph>

        <SubHeading>
          استخدام MACD على أكثر من إطار زمني
        </SubHeading>

        <MultiTimeframePanel />

        <Paragraph>
          يوضح المثال كيف يمكن أن
          تختلف إشارات الماكد بين
          الرسم اليومي وإطار أربع
          ساعات وإطار الساعة.
        </Paragraph>

        <Paragraph>
          ولا يمثل هذا الاختلاف تناقضاً
          حسابياً، لأن المؤشر يستخدم
          سلسلة مختلفة من الشموع على
          كل إطار زمني.
        </Paragraph>

        <SubHeading>
          استخدام مؤشر MACD في تداول الذهب
        </SubHeading>

        <Paragraph>
          يمكن تطبيق مؤشر الماكد على
          الرسم البياني للذهب XAUUSD،
          كما هو الحال في أزواج العملات
          والأسهم والمؤشرات.
        </Paragraph>

        <Paragraph>
          لكن الذهب قد يشهد تحركات
          حادة عند صدور البيانات الاقتصادية
          وقرارات السياسة النقدية، مما
          قد يزيد من تغيرات قراءة المؤشر
          ومخاطر تنفيذ الأوامر.
        </Paragraph>

        <Paragraph>
          ويمكن متابعة{" "}
          <InternalLink href={LINKS.calendar}>
            التقويم الاقتصادي
          </InternalLink>{" "}
          والرجوع إلى دليل{" "}
          <InternalLink href={LINKS.goldTrading}>
            كيفية تداول الذهب للمبتدئين
          </InternalLink>{" "}
          لفهم خصوصية هذه السوق.
        </Paragraph>

        <TechnicalAnalysisCTA />
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="macd-vs-other-indicators"
        eyebrow="مقارنة المؤشرات الفنية"
        title="الفرق بين MACD والمؤشرات الفنية الأخرى"
      >
        <Paragraph>
          تختلف المؤشرات الفنية في طريقة
          حسابها والمعلومات التي تقدمها،
          ولذلك فإن فهم وظيفة كل مؤشر
          يساعد على اختيار أدوات تحليل
          متكاملة.
        </Paragraph>

        <IndicatorsComparison />

        <SubHeading>
          أيهما أفضل مؤشر MACD أم RSI؟
        </SubHeading>

        <Paragraph>
          يعتمد مؤشر RSI على قياس زخم
          التحركات السعرية من خلال مقارنة
          متوسط المكاسب والخسائر، وتتحرك
          قيمه ضمن نطاق من صفر إلى 100.
        </Paragraph>

        <Paragraph>
          أما مؤشر MACD فيعتمد على
          الفرق بين المتوسطات المتحركة،
          ولا يملك نطاقاً علوياً وسفلياً
          ثابتاً مثل مؤشر RSI.
        </Paragraph>

        <Paragraph>
          لا يوجد مؤشر أفضل بصورة مطلقة،
          فكل منهما يقدم معلومات مختلفة
          حول حركة السعر، كما قد ينتج
          كلاهما إشارات غير دقيقة.
        </Paragraph>

        <SubHeading>
          الفرق بين MACD وADX
        </SubHeading>

        <Paragraph>
          يستخدم ADX لقياس قوة الاتجاه
          دون تحديد ما إذا كان الاتجاه
          صاعداً أو هابطاً من خلال قيمة
          ADX وحدها، بينما يوضح MACD
          العلاقة الاتجاهية بين المتوسطات
          المتحركة وتغيرات الزخم المرتبطة بها.
        </Paragraph>

        <SubHeading>
          الفرق بين MACD وATR
        </SubHeading>

        <Paragraph>
          يقيس ATR متوسط النطاق الحقيقي
          لحركة الأسعار، ولذلك يستخدم
          لدراسة التقلبات السعرية، وليس
          لتحديد اتجاه السعر مباشرة.
        </Paragraph>

        <Paragraph>
          ومن الممكن أن يرتفع ATR
          في الوقت نفسه الذي يتراجع فيه
          مؤشر MACD، لأن كل مؤشر يقيس
          جانباً مختلفاً من سلوك السوق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="macd-advantages-limitations"
        eyebrow="مميزات المؤشر وحدوده"
        title="مميزات وعيوب مؤشر MACD والأخطاء الشائعة"
      >
        <Paragraph>
          يتميز مؤشر الماكد بسهولة
          فهم العلاقة الأساسية بين
          مكوناته، وإمكانية تطبيقه على
          العديد من الأدوات المالية.
        </Paragraph>

        <Paragraph>
          لكن من المهم فهم القيود الناتجة
          عن اعتماده على المتوسطات
          المتحركة والأسعار التاريخية.
        </Paragraph>

        <ProsConsPanel />

        <SubHeading>
          لماذا يعتبر MACD مؤشراً متأخراً؟
        </SubHeading>

        <Paragraph>
          يعتمد مؤشر الماكد على المتوسطات
          المتحركة التي تحسب باستخدام
          البيانات السعرية السابقة، ولذلك
          يظهر بعض التغير في قراءته
          بعد حدوث الحركة السعرية.
        </Paragraph>

        <SubHeading>
          مشكلة الإشارات في الأسواق العرضية
        </SubHeading>

        <Paragraph>
          عندما يتحرك السعر ضمن نطاق
          محدود، قد تتقارب المتوسطات
          المتحركة ويعبر خط الماكد خط
          الإشارة عدة مرات دون ظهور
          اتجاه سعري مستمر.
        </Paragraph>

        <SidewaysMarketExample />

        <SubHeading>
          أخطاء شائعة عند استخدام الماكد
        </SubHeading>

        <Panel
          title="أخطاء يجب الانتباه إليها عند قراءة MACD"
          icon={<AlertTriangle size={21} />}
        >
          <div className="space-y-2">
            {[
              {
                title:
                  "الاعتماد على التقاطع وحده",
                text:
                  "قد تظهر تقاطعات كثيرة دون بداية اتجاه جديد أو استمرار الحركة.",
              },
              {
                title:
                  "تجاهل حركة السعر",
                text:
                  "المؤشر مشتق من الأسعار ولا يمثل بديلاً عن دراسة الرسم البياني.",
              },
              {
                title:
                  "قراءة الإشارة قبل إغلاق الشمعة",
                text:
                  "قد تتغير قيمة الماكد ويختفي التقاطع قبل اكتمال الفترة.",
              },
              {
                title:
                  "تغيير الإعدادات باستمرار",
                text:
                  "ملاءمة الإعدادات مع نتائج الماضي لا تضمن نجاحها مستقبلاً.",
              },
              {
                title:
                  "تجاهل تكاليف التداول",
                text:
                  "قد تؤثر فروق الأسعار والعمولات والانزلاق السعري في نتائج الاستراتيجيات.",
              },
              {
                title:
                  "افتراض أن المؤشر يضمن الربح",
                text:
                  "المؤشرات الفنية احتمالية ولا تضمن نتائج الصفقات أو اتجاه الأسعار.",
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
          العلاقة بين المؤشرات وإدارة المخاطر
        </SubHeading>

        <Paragraph>
          لا يحدد مؤشر الماكد بمفرده
          حجم الصفقة أو مستوى الخسارة
          المحتملة، كما لا يلغي مخاطر
          الرافعة المالية أو تغير أسعار
          التنفيذ.
        </Paragraph>

        <Paragraph>
          يمكنك قراءة المزيد حول{" "}
          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية
          </InternalLink>{" "}
          و{" "}
          <InternalLink href={LINKS.slippage}>
            الانزلاق السعري في الفوركس
          </InternalLink>{" "}
          لفهم الجوانب الأخرى التي تؤثر
          في نتائج التداول.
        </Paragraph>

        <SubHeading>
          الخلاصة
        </SubHeading>

        <Paragraph>
          يوفر مؤشر MACD طريقة مفيدة
          لدراسة اتجاه السوق وتغيرات
          الزخم من خلال العلاقة بين
          المتوسطات المتحركة وخط الإشارة.
        </Paragraph>

        <Paragraph>
          ولكن فهم التقاطعات والأعمدة
          والدايفرجنس لا يعني القدرة على
          التنبؤ بجميع الحركات السعرية
          أو ضمان نتائج استراتيجيات التداول.
        </Paragraph>

        <Paragraph>
          وتزداد القيمة التعليمية للمؤشر
          عند استخدامه ضمن إطار متكامل
          يشمل تحليل حركة السعر والأطر
          الزمنية والظروف الاقتصادية
          وتكاليف التداول وإدارة المخاطر.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول مؤشر MACD"
      >
        <FAQItem question="ما هو مؤشر MACD في التداول؟">
          مؤشر الماكد هو مؤشر فني يعتمد
          على الفرق بين متوسطين متحركين،
          ويستخدم لدراسة اتجاه الأسواق
          والتغيرات في الزخم السعري.
        </FAQItem>

        <FAQItem question="ما هي أفضل إعدادات مؤشر MACD؟">
          تعتبر إعدادات 12 و26 و9
          الإعدادات التقليدية الأكثر
          شيوعاً، لكن لا توجد إعدادات
          تضمن نتائج أفضل لجميع الأسواق
          والأطر الزمنية.
        </FAQItem>

        <FAQItem question="متى يعطي مؤشر MACD إشارة صاعدة؟">
          يحدث التقاطع الصاعد عندما
          يعبر خط الماكد أعلى خط الإشارة،
          وقد يعكس تحسناً في الزخم الصاعد.
          لكنه لا يضمن ارتفاع السعر.
        </FAQItem>

        <FAQItem question="أيهما أفضل مؤشر MACD أم RSI؟">
          يقدم كل مؤشر معلومات مختلفة.
          يعتمد MACD على العلاقة بين
          المتوسطات المتحركة، بينما يقيس
          RSI زخم التحركات السعرية ضمن
          نطاق محدد. ولا يوجد مؤشر أفضل
          في جميع الظروف.
        </FAQItem>

        <FAQItem question="هل يعتبر مؤشر الماكد مؤشراً متأخراً؟">
          نعم، يتضمن الماكد تأخراً لأنه
          يعتمد على المتوسطات المتحركة
          المحسوبة من الأسعار السابقة.
        </FAQItem>

        <FAQItem question="هل يمكن استخدام مؤشر MACD في السكالبينج؟">
          يمكن تطبيق المؤشر على الأطر
          الزمنية الصغيرة، لكن ذلك قد
          يؤدي إلى زيادة التقاطعات
          والإشارات غير الدقيقة.
        </FAQItem>

        <FAQItem question="هل يمكن استخدام مؤشر MACD لتداول الذهب؟">
          نعم، يمكن تطبيقه على الرسم
          البياني للذهب مثل بقية الأدوات
          المالية، مع مراعاة اختلاف
          التقلبات وخصائص السوق.
        </FAQItem>

        <FAQItem question="لماذا يختلف مؤشر MACD بين MetaTrader وTradingView؟">
          قد يختلف نوع المتوسط المستخدم
          في حساب خط الإشارة، بالإضافة
          إلى اختلاف طريقة عرض الماكد
          والأعمدة بين المنصات والإعدادات
          المختلفة.
        </FAQItem>

        <FAQItem question="ما هو الدايفرجنس في مؤشر MACD؟">
          الدايفرجنس هو اختلاف بين حركة
          السعر وحركة مؤشر الماكد عند
          مقارنة القمم أو القيعان، وقد
          يساعد على دراسة تغيرات الزخم
          واحتمالية استمرار الاتجاه أو
          ضعفه.
        </FAQItem>

        <FAQItem question="هل يمكن الاعتماد على مؤشر MACD وحده؟">
          يمكن للمؤشر تقديم معلومات مفيدة
          عن الاتجاه والزخم، لكنه لا
          يكفي وحده لضمان دقة القرارات
          أو نتائج التداول.
        </FAQItem>

        <SourcesPanel />

        <Note
          title="تنبيه المخاطر"
          tone="amber"
        >
          جميع الرسوم والأمثلة الحسابية
          الواردة في المقالة تعليمية
          وافتراضية، ولا تمثل توصيات
          شراء أو بيع أو نتائج اختبارات
          فعلية. ينطوي تداول الفوركس
          وعقود الفروقات والأدوات المالية
          باستخدام الرافعة المالية على
          مخاطر مرتفعة قد تؤدي إلى
          خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}