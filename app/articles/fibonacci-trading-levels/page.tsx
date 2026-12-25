import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  Calculator,
  Layers3,
  Target,
  Monitor,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Star,
  BookOpen,
  Activity,
  Clock3,
  Scale,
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

const SLUG = "fibonacci-trading-levels";
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title:
    "مستويات فيبوناتشي Fibonacci وكيفية استخدامها في التداول",

  seoTitle:
    "شرح مستويات فيبوناتشي في التداول وطريقة رسمها",

  shortTitle:
    "مستويات فيبوناتشي في التداول",

  description:
    "دليل شامل لشرح مستويات فيبوناتشي في التداول، وطريقة رسم مستويات التصحيح والامتداد، والنسبة الذهبية، مع أمثلة عملية على الذهب والفوركس وشرح استخدام الأداة في التحليل الفني.",

  subcategory: CATEGORY,

  articleType: "مقالة تعليمية في التحليل الفني",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-25",

  modified: "2026-12-25",

  heroAlt:
    "مستويات فيبوناتشي Fibonacci على الرسم البياني للتداول مع مستويات التصحيح والنسبة الذهبية",

  heroCaption:
    "تساعد مستويات فيبوناتشي على دراسة مناطق التصحيح والامتداد السعري المحتملة في الأسواق المالية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/learn-trading",

  fibonacciCalculator:
    "/tools/fibonacci-calculator",

  macd:
    "/articles/macd-indicator",

  platforms:
    "/articles/mt5-vs-ctrader",

  goldSpread:
    "/articles/gold-spread-trading-costs",

  slippage:
    "/articles/forex-slippage",

  leverage:
    "/articles/high-leverage-trading-risks",

  technicalAnalysis:
    "/technical-analysis",

  compareAccounts:
    "/compare-accounts",

  compareBrokers:
    "/compare",

  goldBrokers:
    "/best-brokers/gold",

  indicesBrokers:
    "/best-brokers/indices",

  calendar:
    "/tools/economic-calendar",
};

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title:
      "TradingView – أداة تصحيح فيبوناتشي",

    url:
      "https://www.tradingview.com/support/solutions/43000518158-fibonacci-retracement-drawing-tool/",
  },
  {
    title:
      "TradingView – امتدادات فيبوناتشي القائمة على الاتجاه",

    url:
      "https://www.tradingview.com/support/solutions/43000518137-trend-based-fib-extension-drawing-tool/",
  },
  {
    title:
      "MetaTrader 5 – أدوات فيبوناتشي",

    url:
      "https://www.metatrader5.com/en/terminal/help/objects/fibo",
  },
  {
    title:
      "cTrader – شرح أداة تصحيح فيبوناتشي",

    url:
      "https://help.ctrader.com/knowledge-base/ar/line-studies-tools/fibonacci-retracement/",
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
    "فيبوناتشي",
    "مستويات فيبوناتشي",
    "تصحيح فيبوناتشي",
    "امتدادات فيبوناتشي",
    "النسبة الذهبية",
    "التحليل الفني",
    "الدعم والمقاومة",
    "تعلم التداول",
    "Fibonacci",
    "Fibonacci Retracement",
    "Fibonacci Extension",
    "Technical Analysis",
    "Golden Ratio",
  ],

  keywords: [
    "مستويات فيبوناتشي في التداول",
    "شرح الفيبوناتشي",
    "طريقة رسم فيبوناتشي",
    "كيفية استخدام فيبوناتشي في التداول",
    "تصحيح فيبوناتشي",
    "امتدادات فيبوناتشي",
    "استراتيجية فيبوناتشي",
    "النسبة الذهبية في التداول",
    "مستويات فيبوناتشي للذهب",
    "أهم مستويات فيبوناتشي",
    "حاسبة فيبوناتشي",
    "Fibonacci Trading Levels",
    "Fibonacci Retracement",
    "Fibonacci Extension",
    "Fibonacci Trading Strategy",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Fibonacci Retracement",
    },
    {
      "@type": "Thing",
      name: "Fibonacci Extension",
    },
    {
      "@type": "Thing",
      name: "Golden Ratio",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Support and Resistance",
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
    id: "what-is-fibonacci",
    label: "ما هي مستويات فيبوناتشي؟",
  },
  {
    id: "fibonacci-sequence",
    label: "متتالية فيبوناتشي والنسبة الذهبية",
  },
  {
    id: "fibonacci-levels",
    label: "أهم مستويات فيبوناتشي",
  },
  {
    id: "fibonacci-uptrend",
    label: "رسم فيبوناتشي في الاتجاه الصاعد",
  },
  {
    id: "fibonacci-downtrend",
    label: "رسم فيبوناتشي في الاتجاه الهابط",
  },
  {
    id: "fibonacci-calculation",
    label: "كيفية حساب مستويات فيبوناتشي",
  },
  {
    id: "retracement-vs-extension",
    label: "الفرق بين التصحيح والامتداد",
  },
  {
    id: "fibonacci-platforms",
    label: "استخدام فيبوناتشي على منصات التداول",
  },
  {
    id: "fibonacci-strategies",
    label: "دمج فيبوناتشي مع المؤشرات الفنية",
  },
  {
    id: "fibonacci-timeframes",
    label: "أفضل الأطر الزمنية",
  },
  {
    id: "fibonacci-markets",
    label: "فيبوناتشي في الذهب والفوركس والأسهم",
  },
  {
    id: "fibonacci-mistakes",
    label: "أخطاء وعيوب استخدام فيبوناتشي",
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
  "pepperstone",
  "icmarkets",
  "equiti",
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
        "[Fibonacci Trading Levels AR]",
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
      "[Fibonacci Trading Levels AR]",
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

  if (normalized === "equiti") {
    return "scale-100";
  }

  if (normalized === "pepperstone") {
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
  gold = false,
}: {
  children: ReactNode;
  gold?: boolean;
}) {
  return (
    <bdi
      className={`font-black tabular-nums ${
        gold
          ? "text-[#98731c]"
          : "text-[#102747]"
      }`}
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
   ARTICLE OVERVIEW
========================================================= */

function FibonacciOverview() {
  return (
    <Panel
      title="مستويات فيبوناتشي باختصار"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {[
          {
            label: "تصحيح فيبوناتشي",
            value: "Retracement",
            icon: TrendingDown,
            color: "text-[#176ac8]",
          },
          {
            label: "امتداد فيبوناتشي",
            value: "Extension",
            icon: TrendingUp,
            color: "text-emerald-700",
          },
          {
            label: "النسبة الذهبية",
            value: "61.8%",
            icon: Target,
            color: "text-[#98731c]",
          },
          {
            label: "الاستخدام الرئيسي",
            value: "الدعم والمقاومة",
            icon: ChartCandlestick,
            color: "text-[#176ac8]",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc]">
                <Icon
                  size={21}
                  className={item.color}
                />
              </div>

              <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-xs">
                {item.label}
              </div>

              <div
                className={`mt-1 break-words text-xs font-black sm:text-sm ${item.color}`}
              >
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
   FIBONACCI SEQUENCE
========================================================= */

function FibonacciSequence() {
  const sequence = [
    0, 1, 1, 2, 3, 5, 8, 13, 21, 34,
  ];

  return (
    <Panel
      title="متتالية فيبوناتشي والنسبة الذهبية"
      icon={<Layers3 size={20} />}
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-6">
        <div
          dir="ltr"
          className="grid grid-cols-5 gap-1.5 sm:grid-cols-10 sm:gap-2"
        >
          {sequence.map((number, index) => (
            <div
              key={index}
              className={`flex h-10 items-center justify-center rounded-lg text-sm font-black tabular-nums sm:h-13 sm:text-base ${
                index >= 6
                  ? "bg-[#f5e9ce] text-[#98731c]"
                  : "bg-[#eaf1fa] text-[#102747]"
              }`}
            >
              {number}
            </div>
          ))}
        </div>

        <div className="mt-4 text-center text-xs leading-6 text-slate-600 sm:text-sm">
          كل عدد جديد يساوي مجموع العددين السابقين له.
        </div>

        <div
          dir="ltr"
          className="mt-3 rounded-lg bg-[#f4f7fa] p-3 text-center text-sm font-black text-[#102747] sm:text-lg"
        >
          8 + 13 = 21
          <span className="mx-3 text-slate-300">|</span>
          13 + 21 = 34
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-4">
          <div className="rounded-xl border border-[#ead9ae] bg-[#fcf8ed] p-4 text-center">
            <div className="text-[11px] font-bold text-[#98731c] sm:text-sm">
              النسبة الذهبية
            </div>

            <div className="mt-2 text-2xl font-black tabular-nums text-[#98731c] sm:text-4xl">
              1.618
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">
            <div className="text-[11px] font-bold text-[#176ac8] sm:text-sm">
              مقلوب النسبة الذهبية
            </div>

            <div className="mt-2 text-2xl font-black tabular-nums text-[#176ac8] sm:text-4xl">
              0.618
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   RETRACEMENT LEVELS
========================================================= */

const FIB_LEVELS = [
  {
    value: 0,
    description: "نهاية الحركة السعرية المقاسة",
  },
  {
    value: 23.6,
    description: "تصحيح محدود",
  },
  {
    value: 38.2,
    description: "تصحيح متوسط",
  },
  {
    value: 50,
    description: "منتصف الحركة السعرية",
  },
  {
    value: 61.8,
    description: "مستوى النسبة الذهبية",
  },
  {
    value: 78.6,
    description: "تصحيح عميق",
  },
  {
    value: 100,
    description: "تراجع كامل عن الحركة المقاسة",
  },
];

function FibonacciLevelsPanel() {
  return (
    <Panel
      title="أهم نسب تصحيح فيبوناتشي"
      icon={<Target size={21} />}
      footnote="تعبر النسب عن مقدار التصحيح من الحركة السابقة، ولا تمثل احتمالات نجاح الصفقة."
    >
      <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        {FIB_LEVELS.map((level) => {
          const golden = level.value === 61.8;

          return (
            <div
              key={level.value}
              className={`rounded-lg px-3 py-2.5 ${
                golden
                  ? "border border-[#ead9ae] bg-[#fcf8ed]"
                  : "bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 text-[11px] font-bold text-slate-700 sm:text-sm">
                  {level.description}
                </span>

                <span
                  dir="ltr"
                  className={`shrink-0 text-sm font-black tabular-nums sm:text-base ${
                    golden
                      ? "text-[#98731c]"
                      : "text-[#176ac8]"
                  }`}
                >
                  {level.value}%
                </span>
              </div>

              <div
                dir="ltr"
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200"
              >
                <div
                  className={`h-full rounded-full ${
                    golden
                      ? "bg-[#c9a343]"
                      : "bg-[#77a7d8]"
                  }`}
                  style={{
                    width: `${level.value}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   RETRACEMENT SVG CHART

   Original illustrative charts.
   No real-time market data.
========================================================= */

function FibonacciChart({
  direction,
  failed = false,
}: {
  direction: "up" | "down";
  failed?: boolean;
}) {
  const isUp = direction === "up";

  const left = 28;
  const right = 294;
  const top = 44;
  const bottom = 202;

  const y = (progress: number): number => {
    return isUp
      ? bottom - progress * (bottom - top)
      : top + progress * (bottom - top);
  };

  const points: [number, number][] = [
    [30, 0],
    [48, 0.22],
    [65, 0.12],
    [84, 0.46],
    [101, 0.34],
    [125, 0.72],
    [142, 0.59],
    [176, 1],
    [195, 0.78],
    [211, 0.86],
    [230, 0.51],
    [248, 0.382],
  ];

  const projected: [number, number][] = failed
    ? [
        [248, 0.382],
        [263, 0.27],
        [279, 0.33],
        [294, -0.12],
      ]
    : [
        [248, 0.382],
        [263, 0.58],
        [278, 0.52],
        [294, 0.82],
      ];

  const toPolyline = (
    values: [number, number][]
  ): string => {
    return values
      .map(([x, progress]) => {
        return `${x},${y(progress)}`;
      })
      .join(" ");
  };

  const zoneA = y(0.5);
  const zoneB = y(0.382);

  const label = failed
    ? "رسم تعليمي لفشل تصحيح فيبوناتشي وكسر بداية الحركة"
    : isUp
      ? "رسم تصحيح فيبوناتشي في الاتجاه الصاعد"
      : "رسم تصحيح فيبوناتشي في الاتجاه الهابط";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
      <div
        dir="ltr"
        className="w-full"
      >
        <svg
          viewBox="0 0 360 244"
          className="block h-auto w-full"
          role="img"
          aria-label={label}
        >
          <rect
            x="0"
            y="0"
            width="360"
            height="244"
            rx="8"
            fill="#ffffff"
          />

          <rect
            x={left}
            y={Math.min(zoneA, zoneB)}
            width={right - left}
            height={Math.abs(zoneB - zoneA)}
            fill="#f4e8c8"
            opacity="0.75"
          />

          {FIB_LEVELS.map((level) => {
            const position = y(
              1 - level.value / 100
            );

            const golden =
              level.value === 61.8;

            return (
              <g key={level.value}>
                <line
                  x1={left}
                  y1={position}
                  x2={right}
                  y2={position}
                  stroke={
                    golden
                      ? "#b58b37"
                      : "#cbd5e1"
                  }
                  strokeWidth={
                    golden ? 1.4 : 0.8
                  }
                  strokeDasharray={
                    golden ? undefined : "4 3"
                  }
                />

                <text
                  x="302"
                  y={position + 3.5}
                  fontSize="10"
                  fontWeight={
                    golden ? "700" : "500"
                  }
                  fill={
                    golden
                      ? "#98731c"
                      : "#64748b"
                  }
                >
                  {level.value}%
                </text>
              </g>
            );
          })}

          <polyline
            points={toPolyline(points)}
            fill="none"
            stroke="#176ac8"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <polyline
            points={toPolyline(projected)}
            fill="none"
            stroke={
              failed
                ? "#dc2626"
                : isUp
                  ? "#059669"
                  : "#dc2626"
            }
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray="5 4"
          />

          <circle
            cx="30"
            cy={y(0)}
            r="4"
            fill="#176ac8"
            stroke="#ffffff"
            strokeWidth="1.4"
          />

          <circle
            cx="176"
            cy={y(1)}
            r="4"
            fill="#176ac8"
            stroke="#ffffff"
            strokeWidth="1.4"
          />

          <circle
            cx="248"
            cy={y(0.382)}
            r="4.5"
            fill="#c9a343"
            stroke="#ffffff"
            strokeWidth="1.5"
          />

          <text
            x="30"
            y={
              isUp
                ? y(0) + 17
                : y(0) - 13
            }
            fontSize="9.5"
            fill="#102747"
          >
            {isUp ? "Swing Low" : "Swing High"}
          </text>

          <text
            x="176"
            y={
              isUp
                ? y(1) - 13
                : y(1) + 17
            }
            textAnchor="middle"
            fontSize="9.5"
            fill="#102747"
          >
            {isUp ? "Swing High" : "Swing Low"}
          </text>

          <text
            x="164"
            y="239"
            textAnchor="middle"
            fontSize="8.5"
            fill="#94a3b8"
          >
            Illustrative price movement
          </text>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-[10px] text-slate-500 sm:text-xs">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-5 bg-[#176ac8]" />
          الحركة السعرية
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-3 rounded-sm bg-[#ead9ae]" />
          منطقة 50% – 61.8%
        </span>

        <span className="flex items-center gap-1.5">
          <span
            className={`h-0.5 w-5 ${
              failed
                ? "bg-red-500"
                : isUp
                  ? "bg-emerald-500"
                  : "bg-red-500"
            }`}
          />

          سيناريو محتمل
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   FIBONACCI EXTENSION CHART
========================================================= */

function ExtensionChart() {
  const start = 2600;
  const end = 2800;
  const correction = 2700;

  const movement = end - start;

  const extensionLevels = [
    {
      label: "61.8%",
      price: correction + movement * 0.618,
    },
    {
      label: "100%",
      price: correction + movement,
    },
    {
      label: "127.2%",
      price: correction + movement * 1.272,
    },
    {
      label: "161.8%",
      price: correction + movement * 1.618,
    },
  ];

  const y = (price: number): number => {
    return (
      216 -
      ((price - 2550) / 550) * 192
    );
  };

  return (
    <Panel
      title="مثال على امتدادات فيبوناتشي بثلاث نقاط"
      icon={<TrendingUp size={21} />}
      footnote="مثال حسابي افتراضي يبدأ من النقطة الثالثة C، ولا يمثل توقعاً لسعر الذهب."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
        <svg
          viewBox="0 0 380 246"
          className="block h-auto w-full"
          role="img"
          aria-label="رسم امتداد فيبوناتشي من النقاط A وB وC"
          direction="ltr"
        >
          {extensionLevels.map((level) => {
            const position = y(level.price);

            return (
              <g key={level.label}>
                <line
                  x1="175"
                  y1={position}
                  x2="294"
                  y2={position}
                  stroke={
                    level.label === "161.8%"
                      ? "#c9a343"
                      : "#94a3b8"
                  }
                  strokeDasharray="4 3"
                  strokeWidth="1"
                />

                <text
                  x="301"
                  y={position - 1}
                  fontSize="9.5"
                  fill="#102747"
                  fontWeight="700"
                >
                  {level.label}
                </text>

                <text
                  x="301"
                  y={position + 10}
                  fontSize="8.5"
                  fill="#64748b"
                >
                  ${level.price.toFixed(2)}
                </text>
              </g>
            );
          })}

          <polyline
            points={`30,${y(start)} 75,${y(
              2700
            )} 93,${y(2665)} 130,${y(
              end
            )} 155,${y(2750)} 175,${y(
              correction
            )}`}
            stroke="#176ac8"
            strokeWidth="2.5"
            strokeLinejoin="round"
            fill="none"
          />

          <polyline
            points={`175,${y(
              correction
            )} 213,${y(
              2840
            )} 229,${y(
              2800
            )} 261,${y(
              2930
            )} 277,${y(
              2880
            )} 294,${y(3030)}`}
            fill="none"
            stroke="#059669"
            strokeWidth="2.4"
            strokeDasharray="5 4"
            strokeLinejoin="round"
          />

          {[
            {
              x: 30,
              price: start,
              label: "A",
            },
            {
              x: 130,
              price: end,
              label: "B",
            },
            {
              x: 175,
              price: correction,
              label: "C",
            },
          ].map((point) => (
            <g key={point.label}>
              <circle
                cx={point.x}
                cy={y(point.price)}
                r="4.5"
                fill="#176ac8"
                stroke="#ffffff"
                strokeWidth="1.4"
              />

              <text
                x={point.x}
                y={
                  y(point.price) +
                  (point.label === "B" ? -12 : 16)
                }
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#102747"
              >
                {point.label}
              </text>
            </g>
          ))}

          <line
            x1="20"
            y1="226"
            x2="360"
            y2="226"
            stroke="#e2e8f0"
          />

          <text
            x="190"
            y="240"
            textAnchor="middle"
            fontSize="8.5"
            fill="#94a3b8"
          >
            Three-point Fibonacci extension
          </text>
        </svg>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            {
              label: "بداية الحركة A",
              price: "$2,600",
            },
            {
              label: "نهاية الحركة B",
              price: "$2,800",
            },
            {
              label: "نهاية التصحيح C",
              price: "$2,700",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg bg-[#edf4fc] px-1 py-3 text-center"
            >
              <div className="text-[9px] leading-5 text-slate-600 sm:text-xs">
                {item.label}
              </div>

              <div
                dir="ltr"
                className="mt-1 text-xs font-black text-[#176ac8] sm:text-base"
              >
                {item.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   CALCULATOR CTA
========================================================= */

function FibonacciCalculatorCard() {
  return (
    <div className="my-6 rounded-xl border border-[#d5e4f3] bg-[#edf4fc] p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8] sm:h-14 sm:w-14">
            <Calculator size={27} />
          </span>

          <div className="min-w-0">
            <div className="text-sm font-black text-[#102747] sm:text-lg">
              حاسبة مستويات فيبوناتشي
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
              احسب مستويات التصحيح والامتداد لأي
              حركة سعرية باستخدام أداة بروكر العرب.
            </div>
          </div>
        </div>

        <Link
          href={LINKS.fibonacciCalculator}
          className="flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-xs font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:px-6 sm:text-sm"
        >
          استخدم حاسبة فيبوناتشي

          <ArrowLeft size={17} />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   BROKER CARDS

   Approved compact horizontal mobile layout.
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
          شركات تداول توفر أدوات التحليل الفني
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
                  أدوات الرسم والمؤشرات الفنية والحسابات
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
        عرض الشركات لا يمثل ترتيباً بحسب جودة
        أدوات فيبوناتشي. قد تختلف المنصات والحسابات
        والخدمات حسب الكيان القانوني ودولة الإقامة.
        قد يحصل الموقع على عمولة من روابط الإحالة.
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
      path: "Insert → Fibonacci / Objects",
      description:
        "اختيار أداة التصحيح، وتحديد بداية الحركة ونهايتها، ثم تعديل مستويات الأداة من الخصائص.",
    },
    {
      name: "TradingView",
      path: "Drawing Tools → Fib Retracement",
      description:
        "اختيار أداة فيبوناتشي من شريط الرسم الجانبي، مع إمكانية تعديل النسب وإظهار الأسعار.",
    },
    {
      name: "cTrader",
      path: "Drawing Tools → Fibonacci",
      description:
        "استخدام أدوات الرسم الفني المتاحة في المنصة لتحديد مستويات التصحيح على الرسم البياني.",
    },
  ];

  return (
    <Panel
      title="طريقة إضافة فيبوناتشي إلى منصات التداول"
      icon={<Monitor size={21} />}
      footnote="قد تختلف أماكن القوائم وخيارات الرسم وفق إصدار المنصة والجهاز المستخدم."
    >
      <div className="space-y-2 sm:space-y-3">
        {platforms.map((platform) => (
          <div
            key={platform.name}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                <Monitor size={20} />
              </div>

              <strong
                dir="ltr"
                className="text-xs font-black text-[#102747] sm:text-sm"
              >
                {platform.name}
              </strong>
            </div>

            <div
              dir="ltr"
              className="mt-3 rounded-lg bg-slate-50 px-2 py-2.5 text-left text-[10px] font-bold leading-5 text-[#176ac8] sm:text-xs"
            >
              {platform.path}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-sm">
              {platform.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CONFLUENCE CARDS
========================================================= */

function ConfluenceCards() {
  const items = [
    {
      title: "فيبوناتشي والدعم والمقاومة",
      description:
        "دراسة تلاقي مستوى التصحيح مع منطقة دعم أو مقاومة سابقة.",
      icon: Layers3,
    },
    {
      title: "فيبوناتشي ومؤشر MACD",
      description:
        "قراءة تغيرات الزخم عند اقتراب السعر من مستويات التصحيح.",
      icon: Activity,
    },
    {
      title: "فيبوناتشي والشموع اليابانية",
      description:
        "مراقبة رد فعل السعر وتكوين الشموع بالقرب من المستوى.",
      icon: ChartCandlestick,
    },
    {
      title: "فيبوناتشي والمتوسطات المتحركة",
      description:
        "مقارنة مناطق التصحيح مع اتجاه السعر والمتوسطات المتحركة.",
      icon: TrendingUp,
    },
  ];

  return (
    <Panel
      title="دمج فيبوناتشي مع أدوات التحليل الفني"
      icon={<Activity size={21} />}
    >
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  <Icon size={19} />
                </span>

                <div className="min-w-0 text-xs font-black leading-6 text-[#102747] sm:text-sm">
                  {item.title}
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
   RELATED LINKS
========================================================= */

function RelatedLinks() {
  const items = [
    {
      title: "حاسبة فيبوناتشي للتداول",
      href: LINKS.fibonacciCalculator,
      icon: Calculator,
    },
    {
      title: "شرح مؤشر MACD",
      href: LINKS.macd,
      icon: Activity,
    },
    {
      title: "الفرق بين MT5 وcTrader",
      href: LINKS.platforms,
      icon: Monitor,
    },
    {
      title: "التحليل الفني للأسواق المالية",
      href: LINKS.technicalAnalysis,
      icon: ChartCandlestick,
    },
    {
      title: "مقارنة حسابات التداول",
      href: LINKS.compareAccounts,
      icon: Scale,
    },
    {
      title: "مقالات تعلم التداول",
      href: LINKS.learnTrading,
      icon: BookOpen,
    },
  ];

  return (
    <Panel
      title="أدوات ومقالات تساعدك على تعلم التحليل الفني"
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

export default async function FibonacciArabicPage() {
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
            تُعد{" "}
            <Strong>
              مستويات فيبوناتشي Fibonacci
            </Strong>{" "}
            من أشهر أدوات التحليل الفني المستخدمة
            في الأسواق المالية، حيث تساعد المتداولين
            على دراسة مناطق التصحيح السعري المحتملة
            وتحديد مستويات الدعم والمقاومة والأهداف
            السعرية الافتراضية.
          </Paragraph>

          <Paragraph>
            وتعتمد هذه الأداة على مجموعة من النسب
            الرياضية التي تُطبق على حركة السعر بين
            قمة وقاع، مثل 38.2% و50% و61.8%
            و78.6%. وتتيح دراسة المسافة التي تراجع
            خلالها السعر مقارنة بحركته السابقة.
          </Paragraph>

          <Paragraph>
            وفي هذا الدليل من بروكر العرب، نستعرض
            كيفية رسم مستويات فيبوناتشي في الاتجاهات
            الصاعدة والهابطة، والفرق بين التصحيح
            والامتداد، مع أمثلة حسابية على الذهب
            والفوركس، وشرح كيفية دمج الأداة مع
            المؤشرات الفنية الأخرى.
          </Paragraph>

          <FibonacciOverview />
        </>
      }
    >

      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-fibonacci"
        eyebrow="أساسيات التحليل الفني"
        title="ما هي مستويات فيبوناتشي في التداول؟"
      >
        <Paragraph>
          مستويات فيبوناتشي هي خطوط أفقية تُرسم
          على الرسم البياني باستخدام نسب مئوية
          محددة من نطاق حركة سعرية سابقة. وتُستخدم
          هذه الخطوط لتحديد مناطق قد يتغير عندها
          سلوك السعر أثناء التصحيح أو استمرار
          الاتجاه.
        </Paragraph>

        <Paragraph>
          فعندما يتحرك سعر الذهب أو أحد أزواج
          العملات بقوة في اتجاه معين، لا يستمر
          السعر بالضرورة في ذلك الاتجاه بصورة
          متواصلة، بل قد يتراجع جزءاً من المسافة
          التي قطعها قبل أن يواصل الاتجاه أو يبدأ
          انعكاساً جديداً.
        </Paragraph>

        <SubHeading>
          لماذا يستخدم المتداولون مستويات فيبوناتشي؟
        </SubHeading>

        <Paragraph>
          تساعد مستويات فيبوناتشي على تحويل
          الحركة السعرية إلى نطاقات قابلة للقياس،
          بدلاً من الاكتفاء بوصف التراجع بأنه
          محدود أو كبير. كما تتيح مقارنة تصحيح
          الحركة الحالية مع مناطق الدعم والمقاومة
          التاريخية.
        </Paragraph>

        <div className="my-4 space-y-2">
          {[
            "قياس عمق التصحيح مقارنة بالحركة السابقة.",
            "تحديد مناطق الدعم والمقاومة المحتملة.",
            "دراسة استمرارية الاتجاه أو ضعفه.",
            "تقدير مستويات الامتداد السعري الافتراضية.",
            "دمج التحليل السعري مع المؤشرات الفنية.",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3"
            >
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <span className="text-xs leading-6 text-slate-700 sm:text-sm">
                {item}
              </span>
            </div>
          ))}
        </div>

        <SubHeading>
          هل فيبوناتشي مؤشر فني أم أداة رسم؟
        </SubHeading>

        <Paragraph>
          بخلاف مؤشرات مثل MACD وRSI التي تُحسب
          من سلسلة من الأسعار السابقة، تعتمد أداة
          فيبوناتشي على نقاط سعرية يحددها المتداول
          بنفسه. ولهذا قد تظهر مستويات مختلفة
          لمتداولين يستخدمان الأداة على الرسم
          البياني نفسه عند اختيار قمم وقيعان
          مختلفة.
        </Paragraph>

        <Note
          title="معلومة مهمة"
          tone="blue"
        >
          مستويات فيبوناتشي ليست إشارات آلية
          للشراء أو البيع. وهي تمثل مناطق تحليل
          محتملة يمكن للسعر احترامها أو تجاوزها
          بالكامل.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="fibonacci-sequence"
        eyebrow="الأساس الرياضي"
        title="متتالية فيبوناتشي والنسبة الذهبية"
      >
        <Paragraph>
          ترتبط مستويات فيبوناتشي بمتتالية رياضية
          اشتهرت في أوروبا من خلال عالم الرياضيات
          ليوناردو فيبوناتشي. وتتميز بأن كل عدد
          بعد العددين الأولين ينتج عن جمع العددين
          السابقين له.
        </Paragraph>

        <FibonacciSequence />

        <Paragraph>
          كلما تقدمنا في المتتالية، اقتربت نسبة
          قسمة العدد على العدد السابق له من
          1.618 تقريباً، بينما تقترب نسبة قسمة
          العدد على العدد التالي له من 0.618.
        </Paragraph>

        <SubHeading>
          من أين تأتي نسب فيبوناتشي المستخدمة في التداول؟
        </SubHeading>

        <Panel
          title="العلاقة الرياضية بين أهم النسب"
          icon={<Calculator size={20} />}
        >
          <DataTable
            headers={[
              "النسبة",
              "العلاقة الرياضية التقريبية",
            ]}
            rows={[
              [
                <NumberValue>61.8%</NumberValue>,
                "مقلوب النسبة الذهبية",
              ],
              [
                <NumberValue>38.2%</NumberValue>,
                "مربع 0.618 تقريباً",
              ],
              [
                <NumberValue>23.6%</NumberValue>,
                "مكعب 0.618 تقريباً",
              ],
              [
                <NumberValue>78.6%</NumberValue>,
                "الجذر التربيعي لـ 0.618",
              ],
              [
                <NumberValue gold>
                  161.8%
                </NumberValue>,
                "النسبة الذهبية",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          يُطبق المتداولون هذه العلاقات الرياضية
          على المسافة بين أعلى وأدنى سعر في حركة
          معينة. لكن وجود علاقة رياضية بين الأعداد
          لا يعني أن حركة الأسواق ملزمة بهذه
          النسب أو أن الأسعار ستنعكس عندها بصورة
          حتمية.
        </Paragraph>

        <Paragraph>
          كما أن مستوى 50% المستخدم في أدوات
          فيبوناتشي لا يُعد نسبة مشتقة مباشرة من
          المتتالية، وإنما يمثل منتصف نطاق الحركة
          السعرية، ويُدرج ضمن الأدوات الفنية
          المتعارف عليها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="fibonacci-levels"
        eyebrow="مستويات التصحيح"
        title="أهم مستويات فيبوناتشي ومعنى كل مستوى"
      >
        <Paragraph>
          تعتمد أداة تصحيح فيبوناتشي أو
          Fibonacci Retracement على تحديد حركة
          سعرية بين نقطتين، ثم تقسيم المسافة
          السعرية بينهما إلى مجموعة من المستويات
          المئوية.
        </Paragraph>

        <FibonacciLevelsPanel />

        <SubHeading>
          مستوى فيبوناتشي 23.6%
        </SubHeading>

        <Paragraph>
          يمثل تراجعاً محدوداً من الحركة السابقة.
          وقد يظهر أثناء الاتجاهات ذات الزخم
          المرتفع، عندما لا يعود السعر لمسافة
          كبيرة قبل حدوث حركة جديدة. ومع ذلك،
          لا يكفي التصحيح المحدود وحده لإثبات
          قوة الاتجاه.
        </Paragraph>

        <SubHeading>
          مستوى فيبوناتشي 38.2%
        </SubHeading>

        <Paragraph>
          يمثل مستوى تصحيح متوسطاً، ويستخدم
          المتداولون هذا المستوى لدراسة التراجعات
          السعرية داخل الاتجاهات القائمة، خصوصاً
          عند وجود مناطق فنية أخرى بالقرب منه.
        </Paragraph>

        <SubHeading>
          مستوى 50% ومنتصف الحركة
        </SubHeading>

        <Paragraph>
          يعني وصول السعر إلى مستوى 50% أنه
          تراجع نصف المسافة التي قطعها في الحركة
          المقاسة. ويسهل هذا المستوى مقارنة
          التصحيحات وفهم مقدار الحركة التي فقدها
          الاتجاه من مكاسبه أو خسائره السابقة.
        </Paragraph>

        <SubHeading>
          مستوى فيبوناتشي 61.8%
        </SubHeading>

        <Paragraph>
          يرتبط هذا المستوى بمقلوب النسبة الذهبية،
          ويُعد من أكثر مستويات التصحيح شهرة بين
          المتداولين. ويزيد الاهتمام به أحياناً
          عندما يتزامن مع منطقة دعم أو مقاومة
          سابقة.
        </Paragraph>

        <SubHeading>
          مستوى 78.6% والتصحيحات العميقة
        </SubHeading>

        <Paragraph>
          يدل الوصول إلى هذا المستوى على أن
          السعر استعاد جزءاً كبيراً من الحركة
          السابقة. وفي هذه الحالة قد يكون الاتجاه
          الأصلي قد ضعف، أو قد يتحول التصحيح إلى
          انعكاس سعري.
        </Paragraph>

        <Note
          title="هل مستوى 61.8% هو الأقوى دائماً؟"
          tone="amber"
        >
          لا توجد نسبة فيبوناتشي يمكن اعتبارها
          الأقوى في جميع الأسواق والظروف.
          تختلف استجابة السعر للمستويات بحسب
          الاتجاه والتقلبات والسيولة وطريقة
          اختيار نقاط الرسم.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="fibonacci-uptrend"
        eyebrow="التطبيق العملي"
        title="كيفية رسم فيبوناتشي في الاتجاه الصاعد"
      >
        <Paragraph>
          في الاتجاه الصاعد، ترتكز أداة تصحيح
          فيبوناتشي على تحديد قاع الحركة السعرية
          ثم القمة التي انتهت عندها تلك الحركة.
          وتُرسم الأداة بين النقطتين لقياس
          التراجعات اللاحقة من القمة.
        </Paragraph>

        <Panel
          title="رسم فيبوناتشي من القاع إلى القمة"
          icon={<TrendingUp size={21} />}
          footnote="الخط المتقطع يوضح احتمالاً لاستئناف الاتجاه، وليس توقعاً مؤكداً لحركة السعر."
        >
          <FibonacciChart direction="up" />
        </Panel>

        <SubHeading>
          خطوات رسم فيبوناتشي في الاتجاه الصاعد
        </SubHeading>

        <div className="my-4 space-y-2">
          {[
            "تحديد اتجاه صاعد واضح على الرسم البياني.",
            "اختيار القاع الذي بدأت منه الموجة الصاعدة.",
            "تحديد القمة التي انتهت عندها الحركة.",
            "رسم الأداة من القاع Swing Low إلى القمة Swing High.",
            "دراسة مستويات التصحيح مع حركة السعر والمناطق الفنية الأخرى.",
          ].map((item, index) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-sm font-black text-[#176ac8]">
                {index + 1}
              </span>

              <span className="text-xs leading-6 text-slate-700 sm:text-sm">
                {item}
              </span>
            </div>
          ))}
        </div>

        <Paragraph>
          إذا تراجع السعر نحو أحد مستويات
          فيبوناتشي أثناء اتجاه صاعد، فقد تمثل
          المنطقة مستوى دعم محتملاً. لكن استمرار
          الهبوط تحت بداية الحركة يلغي فرضية
          اعتبار التراجع مجرد تصحيح لتلك الموجة.
        </Paragraph>

        <Paragraph>
          وقد يؤدي اختيار قاع صغير داخل الموجة
          بدلاً من القاع الرئيسي إلى ظهور مستويات
          مختلفة بشكل ملحوظ. لذلك يجب توضيح
          الحركة التي يراد قياسها قبل رسم الأداة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="fibonacci-downtrend"
        eyebrow="التطبيق العملي"
        title="كيفية رسم فيبوناتشي في الاتجاه الهابط"
      >
        <Paragraph>
          في الاتجاه الهابط، تُستخدم الأداة
          بالطريقة المعاكسة للاتجاه الصاعد،
          حيث يتم تحديد القمة التي بدأت منها
          الموجة الهابطة، ثم القاع الذي وصل إليه
          السعر في نهاية الحركة المقاسة.
        </Paragraph>

        <Panel
          title="رسم فيبوناتشي من القمة إلى القاع"
          icon={<TrendingDown size={21} />}
          footnote="تمثل مناطق التصحيح الصعودي مستويات مقاومة محتملة داخل الحركة الهابطة."
        >
          <FibonacciChart direction="down" />
        </Panel>

        <Paragraph>
          عندما يرتفع السعر بعد موجة هابطة،
          يستخدم المتداولون مستويات التصحيح
          لدراسة المناطق التي قد تواجه فيها
          الحركة الصعودية مقاومة.
        </Paragraph>

        <Paragraph>
          وإذا ارتفع السعر متجاوزاً القمة التي
          بدأت منها الحركة الهابطة، فإن الموجة
          السابقة تكون قد استُعيدت بالكامل،
          ويصبح من الضروري إعادة تقييم بنية
          الاتجاه.
        </Paragraph>

        <Panel
          title="مقارنة طريقة الرسم بين الاتجاهين"
          icon={<Scale size={20} />}
        >
          <DataTable
            headers={[
              "المقارنة",
              "اتجاه صاعد",
              "اتجاه هابط",
            ]}
            rows={[
              [
                "بداية الرسم",
                "القاع",
                "القمة",
              ],
              [
                "نهاية الرسم",
                "القمة",
                "القاع",
              ],
              [
                "حركة التصحيح",
                "هبوط",
                "صعود",
              ],
              [
                "طبيعة المستويات",
                "دعم محتمل",
                "مقاومة محتملة",
              ],
            ]}
          />
        </Panel>

        <Note
          title="اختلاف عرض المستويات بين المنصات"
          tone="blue"
        >
          قد تختلف طريقة عرض مستوى 0% و100%
          بحسب إعدادات الأداة وخيار عكس المستويات.
          المهم أن تعكس المستويات مقدار التراجع
          من نهاية الحركة السعرية التي يتم قياسها.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="fibonacci-calculation"
        eyebrow="الأمثلة الحسابية"
        title="كيفية حساب مستويات فيبوناتشي مع مثال على الذهب"
      >
        <Paragraph>
          رغم أن منصات التداول تحسب مستويات
          فيبوناتشي تلقائياً، فإن فهم طريقة
          الحساب يساعد على تفسير الأسعار التي
          تظهر على الرسم البياني، وفهم الفرق
          بين الاتجاه الصاعد والهابط.
        </Paragraph>

        <SubHeading>
          معادلة حساب التصحيح للاتجاه الصاعد
        </SubHeading>

        <FormulaBox
          title="حساب مستوى التصحيح في الاتجاه الصاعد"
          formula="Level = High − (High − Low) × Ratio"
          example="2800 − (200 × 0.618) = 2676.40"
        />

        <SubHeading>
          معادلة حساب التصحيح للاتجاه الهابط
        </SubHeading>

        <FormulaBox
          title="حساب مستوى التصحيح في الاتجاه الهابط"
          formula="Level = Low + (High − Low) × Ratio"
          example="2600 + (200 × 0.618) = 2723.60"
        />

        <SubHeading>
          مثال افتراضي على تداول الذهب XAUUSD
        </SubHeading>

        <Paragraph>
          لنفترض أن سعر الذهب ارتفع من 2,600
          دولار إلى 2,800 دولار للأونصة، وبذلك
          يكون قد قطع مسافة سعرية قدرها 200
          دولار. يمكن حساب مستويات التصحيح
          بطرح نسبة من هذه المسافة من سعر القمة.
        </Paragraph>

        <Panel
          title="مستويات تصحيح فيبوناتشي للذهب"
          icon={<Calculator size={21} />}
          footnote="الأسعار المستخدمة افتراضية لأغراض الشرح الحسابي، ولا تمثل أسعار السوق الحالية."
        >
          <div className="mb-3 grid grid-cols-3 gap-2">
            {[
              {
                label: "أدنى سعر",
                price: "$2,600",
              },
              {
                label: "أعلى سعر",
                price: "$2,800",
              },
              {
                label: "حجم الحركة",
                price: "$200",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-200 bg-white p-3 text-center"
              >
                <div className="text-[10px] text-slate-500 sm:text-xs">
                  {item.label}
                </div>

                <div
                  dir="ltr"
                  className="mt-2 text-sm font-black text-[#102747] sm:text-lg"
                >
                  {item.price}
                </div>
              </div>
            ))}
          </div>

          <DataTable
            headers={[
              "مستوى التصحيح",
              "مقدار التراجع",
              "سعر الذهب",
            ]}
            rows={FIB_LEVELS.map((level) => {
              const retracement =
                200 * (level.value / 100);

              const price =
                2800 - retracement;

              return [
                <NumberValue
                  gold={level.value === 61.8}
                >
                  {level.value}%
                </NumberValue>,

                <bdi>
                  ${retracement.toFixed(2)}
                </bdi>,

                <NumberValue
                  gold={level.value === 61.8}
                >
                  $
                  {price.toLocaleString(
                    "en-US",
                    {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }
                  )}
                </NumberValue>,
              ];
            })}
          />
        </Panel>

        <Paragraph>
          في المثال السابق، يعني مستوى 61.8%
          أن الذهب تراجع بمقدار 123.60 دولار
          من موجته الصاعدة البالغة 200 دولار،
          ليصل افتراضياً إلى 2,676.40 دولار.
        </Paragraph>

        <Paragraph>
          وهذه النسبة تمثل مقدار التراجع السعري
          من الحركة المقاسة، وليست نسبة خسارة
          الحساب أو احتمال انعكاس السعر.
        </Paragraph>

        <FibonacciCalculatorCard />
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="retracement-vs-extension"
        eyebrow="التصحيح والامتداد"
        title="الفرق بين تصحيح فيبوناتشي وامتدادات فيبوناتشي"
      >
        <Paragraph>
          يستخدم المتداولون مصطلح فيبوناتشي
          للإشارة إلى عدد من أدوات التحليل
          الفني، لكن أداتي التصحيح والامتداد
          تختلفان في طريقة الحساب والهدف من
          استخدام كل منهما.
        </Paragraph>

        <Panel
          title="Fibonacci Retracement مقابل Fibonacci Extension"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "الميزة",
              "التصحيح",
              "الامتداد",
            ]}
            rows={[
              [
                "الاسم الإنجليزي",
                "Retracement",
                "Extension",
              ],
              [
                "الغرض",
                "قياس التراجع",
                "تقدير الحركة التالية",
              ],
              [
                "عدد النقاط",
                "نقطتان",
                "ثلاث نقاط للأداة القائمة على الاتجاه",
              ],
              [
                "أبرز المستويات",
                "38.2% و50% و61.8%",
                "100% و127.2% و161.8%",
              ],
              [
                "الاستخدام",
                "مناطق التصحيح",
                "أهداف سعرية محتملة",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          ما هي امتدادات فيبوناتشي؟
        </SubHeading>

        <Paragraph>
          امتدادات فيبوناتشي Fibonacci Extensions
          هي مستويات تُستخدم لدراسة المسافة التي
          قد يتحركها السعر بعد انتهاء مرحلة
          التصحيح، استناداً إلى حجم الموجة
          السابقة.
        </Paragraph>

        <Paragraph>
          تعتمد أداة الامتداد القائمة على الاتجاه
          على ثلاث نقاط رئيسية: بداية الحركة
          A، ونهاية الحركة B، ونهاية التصحيح C.
          ثم يُقاس امتداد الموجة السابقة ابتداءً
          من النقطة الثالثة.
        </Paragraph>

        <ExtensionChart />

        <FormulaBox
          title="حساب الامتداد الصاعد بثلاث نقاط"
          formula="Extension = C + (B − A) × Ratio"
          example="2700 + (200 × 1.618) = 3023.60"
        />

        <Paragraph>
          في هذا المثال، إذا كانت الموجة الأولى
          قد ارتفعت من 2,600 إلى 2,800 دولار،
          ثم انتهى التصحيح عند 2,700 دولار،
          فإن امتداد 161.8% يُحسب بإضافة
          323.60 دولار إلى نقطة انتهاء
          التصحيح، وليس إلى القاع أو القمة
          الأصلية.
        </Paragraph>

        <SubHeading>
          لماذا تختلف نتائج امتدادات فيبوناتشي؟
        </SubHeading>

        <Paragraph>
          يمكن لبعض الأدوات والحاسبات عرض امتدادات
          خارج النطاق الأصلي باستخدام نقطتين فقط،
          بينما تعتمد أداة Trend-Based Fibonacci
          Extension على ثلاث نقاط. ولذلك من
          الطبيعي أن تختلف النتائج بين الطريقتين
          عند تطبيق النسب نفسها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="fibonacci-platforms"
        eyebrow="منصات التداول"
        title="كيفية استخدام فيبوناتشي على MT4 وMT5 وTradingView"
      >
        <Paragraph>
          توفر العديد من منصات التداول أدوات
          فيبوناتشي ضمن أدوات الرسم والتحليل
          الفني. ويمكن استخدامها مباشرة على الرسم
          البياني دون الحاجة إلى حساب المستويات
          يدوياً.
        </Paragraph>

        <PlatformsGuide />

        <SubHeading>
          كيفية تعديل إعدادات فيبوناتشي
        </SubHeading>

        <Paragraph>
          تسمح منصات التداول عادة بتعديل النسب
          المعروضة وإضافة مستويات جديدة وتغيير
          ألوان الخطوط، كما تسمح بعض المنصات
          بإظهار السعر المقابل لكل مستوى.
        </Paragraph>

        <Paragraph>
          ويفضل عند دراسة عدة أطر زمنية تحديد
          الموجة التي تقيسها كل أداة، حتى لا
          تتداخل مستويات مأخوذة من حركات مختلفة
          بطريقة تجعل الرسم البياني صعب القراءة.
        </Paragraph>

        <Paragraph>
          يمكن التعرف بصورة أوسع على اختلاف
          أدوات التحليل الفني بين المنصات من
          خلال مقالتنا حول{" "}
          <InternalLink href={LINKS.platforms}>
            الفرق بين منصتي MT5 وcTrader
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          شركات تداول توفر منصات التحليل الفني
        </SubHeading>

        <Paragraph>
          توفر بعض شركات التداول إمكانية الوصول
          إلى منصات تحتوي على أدوات الرسم الفني
          ومستويات فيبوناتشي، مع اختلاف المنصات
          المتاحة بحسب نوع الحساب والكيان القانوني
          للشركة.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <Paragraph>
          عند مقارنة منصات التداول، لا يكفي
          توفر أداة فيبوناتشي وحدها لتقييم جودة
          الوسيط، بل تشمل المقارنة أيضاً التراخيص
          وتكاليف التداول وسهولة استخدام المنصة
          وظروف تنفيذ الأوامر.
        </Paragraph>

        <Paragraph>
          يمكن الاطلاع على تفاصيل الحسابات من
          خلال{" "}
          <InternalLink href={LINKS.compareAccounts}>
            قسم مقارنة حسابات التداول
          </InternalLink>{" "}
          في بروكر العرب.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="fibonacci-strategies"
        eyebrow="أدوات التحليل الفني"
        title="كيفية دمج مستويات فيبوناتشي مع المؤشرات الفنية"
      >
        <Paragraph>
          قد يؤدي الاعتماد على مستويات فيبوناتشي
          بصورة منفردة إلى تفسير حركة السعر
          بشكل غير دقيق، خصوصاً عندما تكون
          القمم والقيعان غير واضحة أو عندما
          يتغير الاتجاه الرئيسي للسوق.
        </Paragraph>

        <Paragraph>
          ويستخدم بعض المتداولين مفهوم التلاقي
          الفني Confluence، والذي يشير إلى اجتماع
          أكثر من عامل تحليلي بالقرب من منطقة
          سعرية واحدة.
        </Paragraph>

        <ConfluenceCards />

        <SubHeading>
          استخدام فيبوناتشي مع الدعم والمقاومة
        </SubHeading>

        <Paragraph>
          إذا تزامن مستوى تصحيح 50% أو 61.8%
          مع منطقة سعرية شهدت تفاعلاً سابقاً،
          فقد تصبح المنطقة ذات أهمية إضافية
          أثناء التحليل. لكن تلاقي الأدوات لا
          يضمن أن السعر سيحترم تلك المنطقة في
          المستقبل.
        </Paragraph>

        <SubHeading>
          استخدام فيبوناتشي مع مؤشر MACD
        </SubHeading>

        <Paragraph>
          تقدم مستويات فيبوناتشي معلومات عن
          موقع السعر بالنسبة إلى الحركة السابقة،
          بينما يساعد مؤشر MACD على دراسة
          تغيرات الاتجاه والزخم. ويمكن مقارنة
          حركة السعر عند مستويات التصحيح مع
          سلوك المؤشر دون اعتبار أي منهما
          إشارة مستقلة مؤكدة.
        </Paragraph>

        <div className="my-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 sm:p-5">
          <Link
            href={LINKS.macd}
            className="flex items-center gap-3 !no-underline"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8]">
              <Activity size={24} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-xs font-black leading-6 text-[#102747] sm:text-sm">
                شرح مؤشر MACD وكيفية استخدامه في التداول
              </span>

              <span className="mt-1 block text-[10px] leading-5 text-slate-600 sm:text-xs">
                تعرف على التقاطعات والزخم والدايفرجنس
                وطريقة قراءة مؤشر الماكد.
              </span>
            </span>

            <ArrowLeft
              size={19}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        </div>

        <SubHeading>
          استخدام فيبوناتشي مع الشموع اليابانية
        </SubHeading>

        <Paragraph>
          يمكن دراسة شكل الشموع عند اقتراب
          السعر من مستوى تصحيح معين، بما يشمل
          طول الظلال والأجسام وموقع الإغلاق.
          وقد يساعد ذلك على فهم كيفية استجابة
          السعر للمنطقة، لكنه لا يكفي لتأكيد
          انعكاس الحركة المقبلة.
        </Paragraph>

        <SubHeading>
          المنطقة الذهبية Golden Zone
        </SubHeading>

        <Paragraph>
          يطلق بعض المتداولين اسم المنطقة الذهبية
          على النطاق الممتد بين 50% و61.8%،
          بينما توجد تعريفات أخرى تستخدم نسباً
          مختلفة قليلاً. ولا تُعد هذه المنطقة
          معياراً موحداً أو منطقة دخول إلزامية،
          بل نطاقاً يمكن مراقبته ضمن التحليل
          الفني.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="fibonacci-timeframes"
        eyebrow="الأطر الزمنية"
        title="ما أفضل إطار زمني لاستخدام فيبوناتشي؟"
      >
        <Paragraph>
          يمكن تطبيق مستويات فيبوناتشي على
          معظم الأطر الزمنية، من الرسوم قصيرة
          الأجل إلى الرسوم اليومية والأسبوعية.
          لكن تختلف الموجات السعرية التي يتم
          قياسها تبعاً للإطار الزمني المختار.
        </Paragraph>

        <Panel
          title="الأطر الزمنية الشائعة حسب نوع التداول"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={[
              "نوع التداول",
              "أطر زمنية شائعة",
              "طبيعة التحليل",
            ]}
            rows={[
              [
                "السكالبينج",
                <NumberValue>M1 – M5</NumberValue>,
                "موجات قصيرة",
              ],
              [
                "التداول اليومي",
                <NumberValue>M15 – H1</NumberValue>,
                "حركات داخل اليوم",
              ],
              [
                "التداول المتأرجح",
                <NumberValue>H4 – D1</NumberValue>,
                "اتجاهات متوسطة",
              ],
              [
                "التداول طويل الأجل",
                <NumberValue>D1 – W1</NumberValue>,
                "حركات رئيسية",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          على الأطر الصغيرة، قد تتغير القمم
          والقيعان بسرعة، وتظهر موجات قصيرة
          تتأثر بالسبريد والتقلبات اللحظية.
          أما على الأطر الزمنية الأكبر، فقد
          تكون الحركة المقاسة أوسع وتستغرق
          عملية التصحيح مدة أطول.
        </Paragraph>

        <SubHeading>
          تحليل فيبوناتشي باستخدام عدة أطر زمنية
        </SubHeading>

        <Paragraph>
          قد تظهر مستويات تصحيح مختلفة للحركة
          اليومية مقارنة بالحركة على إطار
          الساعة، لأن كل إطار يعرض نطاقاً مختلفاً
          من الأسعار. ويمكن أن تتقارب بعض هذه
          المستويات، إلا أن هذا التقارب لا يوفر
          ضماناً إضافياً مستقلاً بأن السعر
          سينعكس عندها.
        </Paragraph>

        <Paragraph>
          لذلك لا يوجد إطار زمني أفضل لجميع
          المتداولين أو الأدوات المالية.
          ويتعلق اختيار الإطار الزمني بطبيعة
          الحركة المراد تحليلها والمدة التي يتم
          خلالها دراسة الاتجاه.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="fibonacci-markets"
        eyebrow="الأسواق المالية"
        title="استخدام فيبوناتشي في تداول الذهب والفوركس والأسهم"
      >
        <Paragraph>
          لا تقتصر مستويات فيبوناتشي على سوق
          العملات الأجنبية، إذ يمكن تطبيقها
          على مختلف الأدوات المالية التي تظهر
          تحركات سعرية قابلة للقياس.
        </Paragraph>

        <Panel
          title="أمثلة على مستويات فيبوناتشي في الأسواق المختلفة"
          icon={<ChartCandlestick size={21} />}
          footnote="جميع الأسعار افتراضية، والأمثلة مبنية على مستوى تصحيح 61.8% لحركات صاعدة."
        >
          <DataTable
            headers={[
              "الأداة",
              "الحركة",
              "مستوى 61.8%",
            ]}
            rows={[
              [
                <NumberValue>XAUUSD</NumberValue>,
                <bdi>2600 → 2800</bdi>,
                <NumberValue>2676.40</NumberValue>,
              ],
              [
                <NumberValue>EURUSD</NumberValue>,
                <bdi>1.0800 → 1.1000</bdi>,
                <NumberValue>1.08764</NumberValue>,
              ],
              [
                <NumberValue>US30</NumberValue>,
                <bdi>42000 → 44000</bdi>,
                <NumberValue>42764</NumberValue>,
              ],
              [
                "سهم افتراضي",
                <bdi>$100 → $120</bdi>,
                <NumberValue>$107.64</NumberValue>,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          مستويات فيبوناتشي في تداول الذهب
        </SubHeading>

        <Paragraph>
          قد يشهد الذهب تحركات سعرية كبيرة خلال
          صدور البيانات الاقتصادية أو تغير
          توقعات أسعار الفائدة الأمريكية. لذلك
          قد تختلف المسافة بين مستويات فيبوناتشي
          بصورة كبيرة من حركة إلى أخرى.
        </Paragraph>

        <Paragraph>
          ومن المهم التمييز بين المسافة السعرية
          على الرسم البياني والتكلفة الفعلية
          لتنفيذ الصفقة، بما فيها السبريد
          والعمولات. ويمكن التعرف على هذه
          التكاليف في مقالة{" "}
          <InternalLink href={LINKS.goldSpread}>
            سبريد الذهب XAUUSD وتكاليف التداول
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          مستويات فيبوناتشي في تداول الفوركس
        </SubHeading>

        <Paragraph>
          يمكن حساب التصحيح على أزواج العملات
          الرئيسية والثانوية باستخدام المعادلات
          نفسها، لكن تختلف قيمة الحركة بالنقاط
          والقيمة النقدية لكل نقطة بحسب الزوج
          وحجم العقد.
        </Paragraph>

        <SubHeading>
          مستويات فيبوناتشي في الأسهم والمؤشرات
        </SubHeading>

        <Paragraph>
          تستخدم هذه المستويات أيضاً لدراسة
          التصحيحات في أسعار الأسهم ومؤشرات
          الأسواق المالية. وقد تؤدي الفجوات
          السعرية أو إعلانات الأرباح أو تغير
          ظروف السوق إلى تجاوز عدة مستويات
          تصحيح خلال حركة واحدة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="fibonacci-mistakes"
        eyebrow="القيود وإدارة المخاطر"
        title="أخطاء شائعة عند استخدام مستويات فيبوناتشي"
      >
        <Paragraph>
          تقدم مستويات فيبوناتشي طريقة منظمة
          لقياس الحركات السعرية، لكن نتائجها
          تعتمد بدرجة كبيرة على اختيار نقاط
          الرسم والسياق الذي يتم فيه تحليل
          السوق.
        </Paragraph>

        <Panel
          title="أبرز أخطاء استخدام فيبوناتشي"
          icon={<AlertTriangle size={21} />}
        >
          <div className="space-y-2">
            {[
              {
                title: "اختيار قمم وقيعان عشوائية",
                description:
                  "قد ينتج عنها مستويات لا تعكس الموجة السعرية التي يراد قياسها.",
              },
              {
                title: "عكس اتجاه رسم الأداة",
                description:
                  "قد يؤدي إلى قراءة نسب التصحيح بطريقة معاكسة للحركة الأصلية.",
              },
              {
                title: "اعتبار المستوى إشارة مؤكدة",
                description:
                  "يمكن للسعر تجاوز مستوى 61.8% أو أي مستوى آخر دون انعكاس.",
              },
              {
                title: "تعديل نقاط الرسم باستمرار",
                description:
                  "قد يؤدي إلى انتقاء مستويات توافق توقع المتداول بدلاً من تحليل الحركة بموضوعية.",
              },
              {
                title: "تجاهل البيانات الاقتصادية",
                description:
                  "قد تؤدي الأخبار والتقلبات إلى تغييرات سريعة في بنية الاتجاه.",
              },
              {
                title: "الخلط بين التصحيح والانعكاس",
                description:
                  "ليس كل تراجع مؤقتاً، فقد تتغير ظروف السوق ويبدأ اتجاه جديد.",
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
          ماذا يحدث عندما تفشل مستويات فيبوناتشي؟
        </SubHeading>

        <Paragraph>
          قد يتجاوز السعر عدة مستويات للتصحيح
          دون أن يُظهر انعكاساً أو توقفاً ملحوظاً.
          وإذا استعاد كامل الحركة المقاسة ثم
          تجاوز بدايتها، فقد تصبح الفرضية التي
          بُني عليها تحليل استمرار تلك الموجة
          غير صالحة.
        </Paragraph>

        <Panel
          title="مثال على فشل مستويات التصحيح"
          icon={<AlertTriangle size={20} />}
          footnote="يوضح الرسم احتمال استمرار الهبوط وتجاوز بداية الموجة الصاعدة السابقة."
        >
          <FibonacciChart
            direction="up"
            failed={true}
          />
        </Panel>

        <SubHeading>
          الفرق بين المستوى الفني وسعر تنفيذ الصفقة
        </SubHeading>

        <Paragraph>
          قد يختلف سعر تنفيذ أمر التداول عن
          المستوى الظاهر على الرسم البياني،
          نتيجة السبريد أو طريقة عرض أسعار
          الشراء والبيع أو تغير السيولة المتاحة.
        </Paragraph>

        <Paragraph>
          وقد تؤثر التقلبات السريعة أيضاً في
          تنفيذ الأوامر، وهو ما نوضحه بالتفصيل
          في مقالة{" "}
          <InternalLink href={LINKS.slippage}>
            الانزلاق السعري في الفوركس وكيف يحدث
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          كما يمكن أن تزيد الرافعة المالية من
          أثر التحركات السعرية على الحساب،
          حتى عندما تكون المسافة بين مستويات
          فيبوناتشي محدودة على الرسم البياني.
          ويمكن معرفة المزيد في مقالتنا حول{" "}
          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>
          .
        </Paragraph>

        <Panel
          title="مزايا وعيوب مستويات فيبوناتشي"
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
                  "سهولة قياس التصحيحات السعرية.",
                  "إمكانية التطبيق على أسواق مختلفة.",
                  "تحديد مستويات واضحة قابلة للحساب.",
                  "إمكانية الدمج مع أدوات التحليل الأخرى.",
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
                  "تأثر النتائج باختيار نقاط الرسم.",
                  "إمكانية تجاوز جميع المستويات.",
                  "عدم القدرة على تحديد توقيت الانعكاس.",
                  "عدم ضمان استمرارية الاتجاه.",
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
        title="الأسئلة الشائعة حول مستويات فيبوناتشي"
      >
        <FAQItem question="ما هي مستويات فيبوناتشي في التداول؟">
          مستويات فيبوناتشي هي نسب مئوية تُطبق
          على حركة سعرية بين قمة وقاع لدراسة
          مناطق التصحيح والدعم والمقاومة والامتداد
          السعري المحتمل.
        </FAQItem>

        <FAQItem question="ما أقوى مستوى من مستويات فيبوناتشي؟">
          يُعد مستوى 61.8% من أشهر المستويات
          المستخدمة، لكن لا يوجد مستوى يضمن
          انعكاس السعر أو يقدم نتائج أفضل دائماً
          في جميع الأسواق.
        </FAQItem>

        <FAQItem question="كيف يتم رسم فيبوناتشي بطريقة صحيحة؟">
          يتم تحديد بداية الحركة ونهايتها.
          ففي الاتجاه الصاعد تُرسم أداة التصحيح
          من القاع إلى القمة، وفي الاتجاه الهابط
          من القمة إلى القاع، مع مراعاة إعدادات
          عرض المستويات في المنصة.
        </FAQItem>

        <FAQItem question="ما الفرق بين Fibonacci Retracement وFibonacci Extension؟">
          يُستخدم التصحيح لقياس تراجع السعر من
          الحركة السابقة، بينما تُستخدم الامتدادات
          لتقدير المسافات السعرية المحتملة
          للحركات التالية. وتعتمد أداة الامتداد
          القائمة على الاتجاه على ثلاث نقاط.
        </FAQItem>

        <FAQItem question="هل مستوى 50% من نسب فيبوناتشي؟">
          لا يُعد مستوى 50% نسبة مشتقة مباشرة
          من متتالية فيبوناتشي، لكنه يُستخدم
          بصورة شائعة ضمن أدوات التصحيح لأنه
          يمثل منتصف الحركة السعرية.
        </FAQItem>

        <FAQItem question="ما أفضل إطار زمني لاستخدام فيبوناتشي؟">
          لا يوجد إطار زمني أفضل في جميع
          الحالات. ويمكن استخدام الأداة على
          الأطر الصغيرة والكبيرة وفق طبيعة
          الحركة التي يتم تحليلها ومدة التداول.
        </FAQItem>

        <FAQItem question="هل يمكن استخدام فيبوناتشي في تداول الذهب؟">
          نعم، يمكن تطبيق مستويات فيبوناتشي
          على الذهب لقياس التصحيحات والامتدادات
          السعرية، تماماً كما تُستخدم مع العملات
          والأسهم والمؤشرات المالية.
        </FAQItem>

        <FAQItem question="ما هي المنطقة الذهبية في فيبوناتشي؟">
          يشير مصطلح Golden Zone غالباً إلى
          المنطقة بين مستويي 50% و61.8%،
          مع وجود تعريفات أخرى تستخدم نسباً
          مختلفة. ولا تمثل هذه المنطقة إشارة
          تداول مؤكدة.
        </FAQItem>

        <FAQItem question="هل يمكن دمج فيبوناتشي مع مؤشر MACD؟">
          نعم، يمكن استخدام مستويات فيبوناتشي
          لدراسة موقع السعر ضمن الحركة السابقة،
          ومؤشر MACD لدراسة تغيرات الاتجاه
          والزخم، مع مراعاة حدود الأداتين.
        </FAQItem>

        <FAQItem question="هل مستويات فيبوناتشي دقيقة دائماً؟">
          مستويات فيبوناتشي دقيقة من الناحية
          الحسابية عند تحديد نقاط الرسم، لكن
          ذلك لا يعني أن توقعات حركة السعر
          المبنية عليها ستكون دقيقة دائماً.
        </FAQItem>

        <FAQItem question="كيف أحسب مستويات فيبوناتشي دون منصة تداول؟">
          يمكن استخدام حاسبة فيبوناتشي في
          بروكر العرب بإدخال أعلى وأدنى سعر
          وتحديد اتجاه الحركة، للحصول على
          مستويات التصحيح والامتداد وفق طريقة
          الحساب المستخدمة في الأداة.
        </FAQItem>

        <SourcesPanel />

        <Note
          title="تنبيه المخاطر"
          tone="amber"
        >
          جميع الرسومات والأسعار والأمثلة
          الواردة في هذه المقالة افتراضية
          وتعليمية، ولا تمثل توصيات شراء أو
          بيع أو توقعات مؤكدة للأسواق المالية.
          ينطوي تداول الفوركس وعقود الفروقات
          باستخدام الرافعة المالية على مخاطر
          مرتفعة قد تؤدي إلى خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}