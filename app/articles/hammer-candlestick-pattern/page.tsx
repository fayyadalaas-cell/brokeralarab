import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  Activity,
  BarChart3,
  BookOpen,
  CandlestickChart,
  CheckCircle2,
  CircleAlert,
  ExternalLink,
  Globe2,
  Layers3,
  Scale,
  ShieldCheck,
  Target,
  TrendingUp,
  TrendingDown,
  XCircle,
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

const SLUG = "hammer-candlestick-pattern";

const CATEGORY = "تعلم التداول";

const CATEGORY_HREF =
  "/articles/category/trading-education";

const HERO_IMAGE =
  "/articles/hammer-candlestick-pattern.webp";

const ARTICLE = {
  title:
    "شرح شمعة المطرقة (Hammer) في التداول",

  seoTitle:
    "شرح شمعة المطرقة (Hammer) في التداول",

  shortTitle:
    "شمعة المطرقة في التداول",

  description:
    "تعرف على شمعة المطرقة Hammer في التداول، وشروط تكوّنها والفرق بين المطرقة الحمراء والخضراء، وكيفية تأكيد إشاراتها مع رسوم بيانية وأمثلة عملية.",

  subcategory: CATEGORY,

  articleType:
    "مقالة تعليمية في التحليل الفني",

  author:
    "فريق تحرير بروكر العرب",

  published: "2027-01-01",

  modified: "2027-01-01",

  heroAlt:
    "شمعة المطرقة Hammer ذات الظل السفلي الطويل بعد اتجاه سعري هابط",

  heroCaption:
    "تعد شمعة المطرقة أحد نماذج الشموع اليابانية التي قد تنبه إلى احتمال انعكاس الاتجاه الهابط.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: CATEGORY_HREF,

  technical:
    "/articles/what-is-technical-analysis",

  fundamental:
    "/articles/what-is-fundamental-analysis",

  doji:
    "/articles/doji-candlestick-pattern",

  divergence:
    "/articles/divergence-in-trading",

  risk:
    "/articles/forex-risk-money-management",

  atr:
    "/articles/atr-indicator",

  macd:
    "/articles/macd-indicator",

  fibonacci:
    "/articles/fibonacci-trading-levels",

  headShoulders:
    "/articles/head-and-shoulders-pattern",

  technicalAnalysis:
    "/technical-analysis",

  riskCalculator:
    "/tools/risk-calculator",

  fibonacciCalculator:
    "/tools/fibonacci-calculator",

  gold:
    "/articles/gold-trading-for-beginners",

  eurusd:
    "/articles/how-to-trade-eurusd",

  spread:
    "/articles/fixed-vs-variable-spread",

  slippage:
    "/articles/forex-slippage",

  marketHours:
    "/articles/forex-market-hours",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    title:
      "StockCharts ChartSchool – نماذج الشموع الانعكاسية الصاعدة",

    url:
      "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/candlestick-bullish-reversal-patterns",
  },
  {
    title:
      "CME Group – قراءة الرسوم البيانية والشموع اليابانية",

    url:
      "https://www.cmegroup.com/education/courses/technical-analysis/chart-types-candlestick-line-bar?to=3",
  },
];

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-hammer",
    label: "ما هي شمعة المطرقة؟",
  },
  {
    id: "hammer-shape",
    label: "شكل شمعة المطرقة وشروطها",
  },
  {
    id: "green-red-hammer",
    label: "المطرقة الحمراء والخضراء",
  },
  {
    id: "hammer-psychology",
    label: "سيكولوجية شمعة المطرقة",
  },
  {
    id: "hammer-location",
    label: "المطرقة بعد الهبوط والصعود",
  },
  {
    id: "hammer-confirmation",
    label: "كيفية تأكيد شمعة المطرقة",
  },
  {
    id: "hammer-support",
    label: "المطرقة عند الدعم",
  },
  {
    id: "hammer-trading",
    label: "أمثلة عملية في التداول",
  },
  {
    id: "hammer-failure",
    label: "متى تفشل شمعة المطرقة؟",
  },
  {
    id: "hammer-indicators",
    label: "استخدام المؤشرات الفنية",
  },
  {
    id: "hammer-timeframes",
    label: "أفضل الأطر الزمنية",
  },
  {
    id: "hammer-success-rate",
    label: "نسبة نجاح شمعة المطرقة",
  },
  {
    id: "similar-patterns",
    label: "الفرق عن الشموع المشابهة",
  },
  {
    id: "hammer-risk",
    label: "إدارة المخاطر",
  },
  {
    id: "hammer-mistakes",
    label: "الأخطاء الشائعة",
  },
  {
    id: "summary",
    label: "الخلاصة",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   SEO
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
    "شمعة المطرقة",
    "الشموع اليابانية",
    "التحليل الفني",
    "تعلم التداول",
    "النماذج الانعكاسية",
  ],

  keywords: [
    "شمعة المطرقة",
    "شرح شمعة المطرقة",
    "شمعة المطرقة في التداول",
    "شمعة المطرقة اليابانية",
    "شمعة المطرقة الصاعدة",
    "شمعة المطرقة الحمراء",
    "شمعة المطرقة الخضراء",
    "شكل شمعة المطرقة",
    "شروط شمعة المطرقة",
    "كيفية التداول بشمعة المطرقة",
    "تأكيد شمعة المطرقة",
    "شمعة المطرقة بعد الهبوط",
    "نسبة نجاح شمعة المطرقة",
    "Hammer Candlestick",
    "Bullish Hammer",
    "Hammer Candlestick Pattern",
    "الشموع اليابانية الانعكاسية",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Hammer Candlestick",
    },
    {
      "@type": "Thing",
      name: "Bullish Reversal Patterns",
    },
    {
      "@type": "Thing",
      name: "Japanese Candlestick Charts",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Price Action Trading",
    },
  ],

  sources: SOURCES,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   COLORS
========================================================= */

const COLORS = {
  navy: "#102640",
  blue: "#176ac8",
  gold: "#d9b65c",
  green: "#059669",
  red: "#dc2626",
  muted: "#64748b",
};

/* =========================================================
   TYPES
========================================================= */

type CandleData = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type ChartVariant =
  | "hammer"
  | "confirmed"
  | "failed"
  | "uptrend"
  | "sideways";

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
      className="font-bold !text-[#176ac8] underline-offset-4 hover:underline"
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
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-[#f3f6f9] sm:my-8">

      <div className="flex items-center gap-2.5 bg-[#102640] px-3.5 py-3.5 sm:px-5 sm:py-4">

        {icon && (
          <span className="shrink-0 text-[#d9b65c]">
            {icon}
          </span>
        )}

        <div className="text-[14px] font-black leading-7 text-white sm:text-[17px]">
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
  minWidth = 420,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

      <div className="overflow-x-auto">

        <table
          dir="rtl"
          className="w-full border-collapse text-[12px] leading-6 sm:text-[14px]"
          style={{ minWidth }}
        >
          <thead>
            <tr className="bg-[#e8eff7]">

              {headers.map((header, index) => (
                <th
                  key={header}
                  scope="col"
                  className={`border-b border-slate-200 px-3 py-3.5 font-black text-[#102640] sm:px-5 sm:py-4 ${
                    index === 0
                      ? "text-right"
                      : "text-center"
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
                className={
                  rowIndex % 2 === 0
                    ? "bg-white"
                    : "bg-slate-50"
                }
              >

                {row.map((cell, index) => (
                  <td
                    key={index}
                    className={`border-b border-slate-200 px-3 py-3.5 align-middle text-slate-700 sm:px-5 sm:py-4 ${
                      index === 0
                        ? "text-right font-bold"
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
   TEXT COLORS
========================================================= */

function Positive({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span className="font-bold text-emerald-700">
      {children}
    </span>
  );
}

function Negative({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span className="font-bold text-red-600">
      {children}
    </span>
  );
}

/* =========================================================
   SVG CANDLE
========================================================= */

function Candle({
  candle,
  x,
  scale,
  width = 13,
}: {
  candle: CandleData;
  x: number;
  scale: (price: number) => number;
  width?: number;
}) {
  const color =
    candle.close >= candle.open
      ? COLORS.green
      : COLORS.red;

  const top = scale(
    Math.max(candle.open, candle.close)
  );

  const bottom = scale(
    Math.min(candle.open, candle.close)
  );

  return (
    <g>

      <line
        x1={x}
        x2={x}
        y1={scale(candle.high)}
        y2={scale(candle.low)}
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <rect
        x={x - width / 2}
        y={top}
        width={width}
        height={Math.max(2, bottom - top)}
        fill={color}
        rx="1"
      />

    </g>
  );
}

/* =========================================================
   CHART DATA
========================================================= */

const DOWNTREND: CandleData[] = [
  {
    open: 128,
    high: 130,
    low: 120,
    close: 122,
  },
  {
    open: 123,
    high: 125,
    low: 114,
    close: 116,
  },
  {
    open: 116,
    high: 118,
    low: 108,
    close: 110,
  },
  {
    open: 110,
    high: 112,
    low: 103,
    close: 105,
  },
  {
    open: 105,
    high: 107,
    low: 97,
    close: 99,
  },
];

const HAMMER: CandleData = {
  open: 99,
  high: 102,
  low: 91,
  close: 101,
};

const CONFIRMED: CandleData[] = [
  {
    open: 101,
    high: 109,
    low: 100,
    close: 107,
  },
  {
    open: 107,
    high: 115,
    low: 105,
    close: 113,
  },
  {
    open: 113,
    high: 121,
    low: 111,
    close: 119,
  },
];

const FAILED: CandleData[] = [
  {
    open: 101,
    high: 103,
    low: 90,
    close: 92,
  },
  {
    open: 92,
    high: 95,
    low: 85,
    close: 87,
  },
  {
    open: 87,
    high: 89,
    low: 81,
    close: 83,
  },
];

const UPTREND: CandleData[] = [
  {
    open: 92,
    high: 99,
    low: 90,
    close: 97,
  },
  {
    open: 97,
    high: 105,
    low: 95,
    close: 103,
  },
  {
    open: 103,
    high: 111,
    low: 101,
    close: 109,
  },
  {
    open: 109,
    high: 117,
    low: 107,
    close: 115,
  },
  {
    open: 115,
    high: 124,
    low: 113,
    close: 122,
  },
  {
    open: 122,
    high: 125,
    low: 114,
    close: 124,
  },
];

const SIDEWAYS: CandleData[] = [
  {
    open: 107,
    high: 113,
    low: 102,
    close: 111,
  },
  {
    open: 111,
    high: 114,
    low: 104,
    close: 106,
  },
  {
    open: 106,
    high: 113,
    low: 103,
    close: 110,
  },
  {
    open: 110,
    high: 115,
    low: 104,
    close: 107,
  },
  {
    open: 107,
    high: 112,
    low: 102,
    close: 105,
  },
  {
    open: 105,
    high: 108,
    low: 97,
    close: 107,
  },
];

/* =========================================================
   HAMMER CHART
========================================================= */

function HammerChart({
  variant = "hammer",
  showSupport = false,
}: {
  variant?: ChartVariant;
  showSupport?: boolean;
}) {
  let data: CandleData[];

  if (variant === "uptrend") {
    data = UPTREND;
  } else if (variant === "sideways") {
    data = SIDEWAYS;
  } else if (variant === "confirmed") {
    data = [
      ...DOWNTREND,
      HAMMER,
      ...CONFIRMED,
    ];
  } else if (variant === "failed") {
    data = [
      ...DOWNTREND,
      HAMMER,
      ...FAILED,
    ];
  } else {
    data = [
      ...DOWNTREND,
      HAMMER,
    ];
  }

  const highest =
    Math.max(
      ...data.map((item) => item.high)
    ) + 3;

  const lowest =
    Math.min(
      ...data.map((item) => item.low)
    ) - 3;

  const scale = (price: number) =>
    15 +
    ((highest - price) /
      (highest - lowest)) *
      164;

  const position = (index: number) =>
    32 + index * (260 / (data.length - 1));

  const highlightX = position(5);

  const highlighted = data[5];

  const focusColor =
    variant === "failed"
      ? COLORS.red
      : COLORS.blue;

  return (
    <svg
      direction="ltr"
      viewBox="0 0 324 200"
      className="h-auto w-full"
      role="img"
      aria-label="رسم تعليمي افتراضي لحركة السعر وشكل شمعة المطرقة"
    >

      <rect
        x="3"
        y="3"
        width="318"
        height="194"
        rx="10"
        fill="#f8fafc"
        stroke="#dce4ed"
      />

      {[30, 65, 100, 135, 170].map(
        (y) => (
          <line
            key={y}
            x1="12"
            x2="312"
            y1={y}
            y2={y}
            stroke="#dce4ed"
            strokeWidth=".8"
          />
        )
      )}

      {[55, 110, 165, 220, 275].map(
        (x) => (
          <line
            key={x}
            x1={x}
            x2={x}
            y1="12"
            y2="188"
            stroke="#e6edf4"
            strokeWidth=".8"
          />
        )
      )}

      {showSupport && (
        <g>

          <rect
            x="13"
            y={scale(94)}
            width="298"
            height={scale(90) - scale(94)}
            fill="#10b981"
            fillOpacity=".1"
          />

          <line
            x1="13"
            x2="311"
            y1={scale(92)}
            y2={scale(92)}
            stroke="#059669"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />

        </g>
      )}

      <rect
        x={highlightX - 14}
        y="9"
        width="28"
        height="179"
        rx="5"
        fill={focusColor}
        fillOpacity=".08"
        stroke={focusColor}
        strokeDasharray="4 3"
        strokeOpacity=".6"
      />

      {variant === "failed" && (
        <line
          x1="13"
          x2="311"
          y1={scale(HAMMER.low)}
          y2={scale(HAMMER.low)}
          stroke={COLORS.red}
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
      )}

      {variant === "confirmed" && (
        <line
          x1="13"
          x2="311"
          y1={scale(HAMMER.high)}
          y2={scale(HAMMER.high)}
          stroke={COLORS.green}
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
      )}

      {data.map((candle, index) => (
        <Candle
          key={index}
          candle={candle}
          x={position(index)}
          scale={scale}
          width={13}
        />
      ))}

      <circle
        cx={highlightX}
        cy={scale(highlighted.low)}
        r="4.5"
        fill={focusColor}
        stroke="white"
        strokeWidth="1.5"
      />

    </svg>
  );
}

/* =========================================================
   MAIN SUMMARY
========================================================= */

function HammerOverview() {
  return (
    <Panel
      title="شمعة المطرقة على الرسم البياني"
      icon={<CandlestickChart size={22} />}
      footnote="رسم افتراضي يوضح تكوّن المطرقة بعد الهبوط وظهور حركة صاعدة لاحقة، ولا يمثل بيانات سوق حقيقية."
    >
      <div className="grid items-center gap-3 lg:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">

          <div className="mb-3 flex items-center justify-between gap-2">

            <div className="text-[15px] font-black text-[#102640]">
              نموذج المطرقة
            </div>

            <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              Hammer
            </span>

          </div>

          <HammerChart
            variant="confirmed"
            showSupport
          />

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-slate-600 sm:text-[12px]">

            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-red-500" />
              اتجاه هابط
            </span>

            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-600" />
              شمعة المطرقة
            </span>

            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
              حركة صاعدة لاحقة
            </span>

          </div>

        </div>

        <div className="grid grid-cols-2 gap-2.5">

          {[
            {
              label: "نوع النموذج",
              value: "انعكاسي محتمل",
              icon:
                <TrendingUp size={21} />,
              style:
                "bg-emerald-50 text-emerald-700",
            },
            {
              label: "الاتجاه السابق",
              value: "اتجاه هابط",
              icon:
                <TrendingDown size={21} />,
              style:
                "bg-red-50 text-red-600",
            },
            {
              label: "عدد الشموع",
              value: "شمعة واحدة",
              icon:
                <CandlestickChart size={21} />,
              style:
                "bg-blue-50 text-blue-700",
            },
            {
              label: "الظل السفلي",
              value: "ضعف الجسم أو أكثر",
              icon:
                <Scale size={21} />,
              style:
                "bg-amber-50 text-amber-700",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
            >

              <div
                className={`mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg ${item.style}`}
              >
                {item.icon}
              </div>

              <div className="text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                {item.label}
              </div>

              <div className="mt-1 text-[13px] font-black leading-6 text-[#102640] sm:text-[16px]">
                {item.value}
              </div>

            </div>
          ))}

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   HAMMER ANATOMY
========================================================= */

function HammerAnatomy() {
  return (
    <Panel
      title="الشكل الفني ومكونات شمعة المطرقة"
      icon={<CandlestickChart size={22} />}
    >

      <div className="grid items-center gap-4 md:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-4">

          <svg
            direction="ltr"
            viewBox="0 0 300 240"
            className="h-auto w-full"
            role="img"
            aria-label="مكونات المطرقة: أعلى سعر وإغلاق وافتتاح وأدنى سعر"
          >

            <rect
              x="6"
              y="6"
              width="288"
              height="228"
              rx="12"
              fill="#f8fafc"
              stroke="#e2e8f0"
            />

            {[40, 80, 120, 160, 200].map(
              (y) => (
                <line
                  key={y}
                  x1="16"
                  x2="284"
                  y1={y}
                  y2={y}
                  stroke="#e5ebf1"
                />
              )
            )}

            <line
              x1="105"
              x2="105"
              y1="28"
              y2="207"
              stroke={COLORS.green}
              strokeWidth="5"
              strokeLinecap="round"
            />

            <rect
              x="79"
              y="42"
              width="52"
              height="38"
              rx="2"
              fill={COLORS.green}
            />

            {[
              { y: 28, number: 1 },
              { y: 42, number: 2 },
              { y: 80, number: 3 },
              { y: 207, number: 4 },
            ].map((item) => (
              <g key={item.number}>

                <line
                  x1={
                    item.number === 1 ||
                    item.number === 4
                      ? 105
                      : 132
                  }
                  x2="211"
                  y1={item.y}
                  y2={item.y}
                  stroke="#64748b"
                  strokeWidth="1.1"
                  strokeDasharray="4 3"
                />

              </g>
            ))}

            {[
              {
                number: 1,
                y: 22,
              },
              {
                number: 2,
                y: 49,
              },
              {
                number: 3,
                y: 80,
              },
              {
                number: 4,
                y: 207,
              },
            ].map((item) => (
              <g key={item.number}>

                <circle
                  cx="225"
                  cy={item.y}
                  r="10"
                  fill={
                    item.number === 2
                      ? COLORS.green
                      : COLORS.navy
                  }
                />

                <text
                  x="225"
                  y={item.y + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="white"
                >
                  {item.number}
                </text>

              </g>
            ))}

            <line
              x1="53"
              x2="53"
              y1="80"
              y2="207"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

            <line
              x1="46"
              x2="60"
              y1="80"
              y2="80"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

            <line
              x1="46"
              x2="60"
              y1="207"
              y2="207"
              stroke={COLORS.gold}
              strokeWidth="2"
            />

          </svg>

        </div>

        <div className="space-y-2.5">

          {[
            {
              number: 1,
              title: "أعلى سعر",
              english: "High",
              text:
                "أعلى مستوى وصل إليه السعر خلال فترة تكوّن الشمعة.",
            },
            {
              number: 2,
              title: "سعر الإغلاق",
              english: "Close",
              text:
                "السعر الذي انتهى عنده التداول خلال الفترة في المثال الصاعد.",
            },
            {
              number: 3,
              title: "سعر الافتتاح",
              english: "Open",
              text:
                "السعر الذي بدأت عنده الفترة الزمنية للشمعة.",
            },
            {
              number: 4,
              title: "أدنى سعر",
              english: "Low",
              text:
                "أدنى مستوى وصل إليه السعر قبل التعافي قرب نهاية الفترة.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5"
            >

              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#102640] text-[12px] font-black text-white">
                {item.number}
              </span>

              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center justify-between gap-1.5">

                  <span className="text-[13px] font-black text-[#102640] sm:text-[14px]">
                    {item.title}
                  </span>

                  <span
                    dir="ltr"
                    className="text-[11px] font-bold text-[#176ac8]"
                  >
                    {item.english}
                  </span>

                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
                  {item.text}
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

      <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50 p-3.5 text-[12px] leading-7 text-slate-700 sm:text-[14px]">
        في هذا المثال يكون الإغلاق أعلى من الافتتاح. أما في المطرقة الحمراء فيكون الافتتاح أعلى من الإغلاق، دون أن يتغير التعريف الأساسي لشكل الظلال.
      </div>

    </Panel>
  );
}

/* =========================================================
   NUMERICAL CANDLE EXAMPLE
========================================================= */

function CandleCalculation() {
  return (
    <Panel
      title="مثال حسابي لتحديد شكل المطرقة"
      icon={<Scale size={22} />}
      footnote="جميع الأسعار الواردة في المثال افتراضية."
    >

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">

        {[
          {
            title: "سعر الافتتاح",
            value: "100",
          },
          {
            title: "سعر الإغلاق",
            value: "102",
          },
          {
            title: "أعلى سعر",
            value: "103",
          },
          {
            title: "أدنى سعر",
            value: "94",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
          >

            <div
              dir="ltr"
              className="text-xl font-black text-[#102640] sm:text-2xl"
            >
              {item.value}
            </div>

            <div className="mt-1 text-[11px] text-slate-500 sm:text-[13px]">
              {item.title}
            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 grid gap-2.5 md:grid-cols-3">

        {[
          {
            title: "طول الجسم",
            formula: "102 - 100 = 2",
            style:
              "bg-blue-50 border-blue-100 text-blue-700",
          },
          {
            title: "طول الظل السفلي",
            formula: "100 - 94 = 6",
            style:
              "bg-emerald-50 border-emerald-100 text-emerald-700",
          },
          {
            title: "طول الظل العلوي",
            formula: "103 - 102 = 1",
            style:
              "bg-white border-slate-200 text-slate-700",
          },
        ].map((item) => (
          <div
            key={item.title}
            className={`rounded-lg border p-3.5 text-center ${item.style}`}
          >

            <div className="text-[12px] font-bold sm:text-[13px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[17px] font-black"
            >
              {item.formula}
            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">

        <CheckCircle2
          size={21}
          className="mt-0.5 shrink-0 text-emerald-700"
        />

        <div>

          <div className="text-[14px] font-black text-emerald-800">
            الظل السفلي يساوي ثلاثة أضعاف الجسم
          </div>

          <div className="mt-1 text-[12px] leading-7 text-emerald-800 sm:text-[13px]">
            يتوافق الشكل مع خصائص المطرقة التقليدية، ويصبح تصنيفه مطرقة مرتبطاً بوجود اتجاه هابط سابق.
          </div>

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   SINGLE CANDLE SHAPES
========================================================= */

type ShapeType =
  | "green"
  | "red"
  | "large-body"
  | "upper-wick"
  | "short-wick"
  | "doji"
  | "inverted";

function SingleCandle({
  type,
}: {
  type: ShapeType;
}) {
  const red = type === "red";

  const doji = type === "doji";

  const inverted = type === "inverted";

  const color = red
    ? COLORS.red
    : doji
      ? COLORS.blue
      : COLORS.green;

  const bodyY =
    inverted
      ? 96
      : type === "upper-wick"
        ? 55
        : type === "short-wick"
          ? 46
          : 19;

  const bodyHeight =
    type === "large-body"
      ? 80
      : type === "short-wick"
        ? 70
        : 26;

  return (
    <svg
      viewBox="0 0 105 145"
      className="mx-auto h-[105px] w-auto sm:h-[135px]"
      role="img"
      aria-label="شكل تعليمي لشمعة يابانية"
    >

      <line
        x1="52.5"
        x2="52.5"
        y1={
          type === "short-wick"
            ? 40
            : 12
        }
        y2={
          type === "short-wick"
            ? 127
            : 135
        }
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />

      {doji ? (
        <line
          x1="30"
          x2="75"
          y1="14"
          y2="14"
          stroke={color}
          strokeWidth="3.5"
        />
      ) : (
        <rect
          x="33"
          y={bodyY}
          width="39"
          height={bodyHeight}
          rx="2"
          fill={color}
        />
      )}

    </svg>
  );
}

/* =========================================================
   VALID AND INVALID SHAPES
========================================================= */

function ValidShapes() {
  const items: {
    title: string;
    type: ShapeType;
    valid: boolean;
    text: string;
  }[] = [
    {
      title: "مطرقة خضراء",
      type: "green",
      valid: true,
      text:
        "جسم صغير وظل سفلي طويل",
    },
    {
      title: "مطرقة حمراء",
      type: "red",
      valid: true,
      text:
        "اللون لا يمنع تصنيف النموذج",
    },
    {
      title: "جسم كبير",
      type: "large-body",
      valid: false,
      text:
        "الظل السفلي قصير مقارنة بالجسم",
    },
    {
      title: "ظل علوي طويل",
      type: "upper-wick",
      valid: false,
      text:
        "لا يطابق شكل المطرقة التقليدي",
    },
  ];

  return (
    <Panel
      title="كيف تميز شكل المطرقة الصحيح؟"
      icon={<CheckCircle2 size={22} />}
      footnote="المطابقة هنا شكلية فقط، ويظل الاتجاه السابق شرطاً أساسياً لتفسير النموذج."
    >

      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">

        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >

            <div className="text-[13px] font-black text-[#102640] sm:text-[15px]">
              {item.title}
            </div>

            <SingleCandle
              type={item.type}
            />

            <div
              className={`flex items-center justify-center gap-1.5 rounded-lg p-2 ${
                item.valid
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-600"
              }`}
            >

              {item.valid ? (
                <CheckCircle2
                  size={16}
                  className="shrink-0"
                />
              ) : (
                <XCircle
                  size={16}
                  className="shrink-0"
                />
              )}

              <span className="text-[11px] font-black sm:text-[12px]">
                {item.valid
                  ? "مطابق شكلياً"
                  : "غير مطابق"}
              </span>

            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {item.text}
            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   GREEN AND RED HAMMER
========================================================= */

function ColorComparison() {
  return (
    <Panel
      title="مقارنة المطرقة الخضراء والمطرقة الحمراء"
      icon={<Scale size={22} />}
    >

      <div className="grid grid-cols-2 gap-2.5">

        {[
          {
            title: "المطرقة الخضراء",
            english: "Green Hammer",
            type: "green" as const,
            text:
              "الإغلاق أعلى من الافتتاح.",
            style:
              "text-emerald-700 bg-emerald-50",
          },
          {
            title: "المطرقة الحمراء",
            english: "Red Hammer",
            type: "red" as const,
            text:
              "الإغلاق أدنى من الافتتاح.",
            style:
              "text-red-600 bg-red-50",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
          >

            <div className="text-[13px] font-black text-[#102640] sm:text-[16px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[10px] text-slate-500 sm:text-[12px]"
            >
              {item.english}
            </div>

            <SingleCandle
              type={item.type}
            />

            <div
              className={`rounded-lg p-2.5 text-[11px] font-bold leading-6 sm:text-[13px] ${item.style}`}
            >
              {item.text}
            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   MARKET LOCATION
========================================================= */

function LocationComparison() {
  const items: {
    title: string;
    variant: ChartVariant;
    result: string;
    color: string;
    text: string;
  }[] = [
    {
      title: "بعد اتجاه هابط",
      variant: "hammer",
      result: "مطرقة محتملة",
      color:
        "bg-emerald-50 text-emerald-700",
      text:
        "الشكل يتوافق مع الدلالة الانعكاسية الصاعدة التقليدية.",
    },
    {
      title: "بعد اتجاه صاعد",
      variant: "uptrend",
      result: "رجل مشنوق محتمل",
      color:
        "bg-red-50 text-red-600",
      text:
        "الشكل نفسه يحمل تفسيراً مختلفاً بسبب الاتجاه السابق.",
    },
    {
      title: "داخل اتجاه عرضي",
      variant: "sideways",
      result: "دلالة غير واضحة",
      color:
        "bg-amber-50 text-amber-700",
      text:
        "غياب اتجاه سابق واضح يقلل من وضوح الدلالة الانعكاسية.",
    },
  ];

  return (
    <Panel
      title="لماذا يحدد الاتجاه السابق معنى الشمعة؟"
      icon={<Layers3 size={22} />}
    >

      <div className="grid gap-3 lg:grid-cols-3">

        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >

            <div className="mb-3 text-[14px] font-black text-[#102640] sm:text-[15px]">
              {item.title}
            </div>

            <HammerChart
              variant={item.variant}
            />

            <div
              className={`mt-3 rounded-lg p-2.5 text-center text-[13px] font-black ${item.color}`}
            >
              {item.result}
            </div>

            <div className="mt-2 text-[12px] leading-7 text-slate-600">
              {item.text}
            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   CONFIRMATION VERSUS FAILURE
========================================================= */

function ConfirmationComparison() {
  return (
    <Panel
      title="المطرقة بين التأكيد والفشل"
      icon={<ShieldCheck size={22} />}
      footnote="الأمثلة افتراضية، ولا يعني تأكيد النموذج أن حركة السعر ستستمر حتماً في الاتجاه المتوقع."
    >

      <div className="grid gap-3 md:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">

          <div className="mb-3 flex items-center gap-2 text-[14px] font-black text-emerald-700 sm:text-[16px]">

            <CheckCircle2
              size={20}
              className="shrink-0"
            />

            تأكيد النموذج

          </div>

          <HammerChart
            variant="confirmed"
          />

          <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-[12px] leading-7 text-emerald-800 sm:text-[13px]">
            يرتفع السعر بعد ظهور المطرقة ويتجاوز أعلى مستوى لها، مما يدعم احتمال تغير الاتجاه الهابط.
          </div>

        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">

          <div className="mb-3 flex items-center gap-2 text-[14px] font-black text-red-600 sm:text-[16px]">

            <XCircle
              size={20}
              className="shrink-0"
            />

            فشل النموذج

          </div>

          <HammerChart
            variant="failed"
          />

          <div className="mt-3 rounded-lg bg-red-50 p-3 text-[12px] leading-7 text-red-800 sm:text-[13px]">
            يستأنف السعر الاتجاه الهابط ويكسر أدنى مستوى للمطرقة، مما يضعف الفكرة الانعكاسية.
          </div>

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   TRADING LEVELS
========================================================= */

function TradingExampleChart() {
  const levels = [
    {
      label: "الهدف الافتراضي",
      price: "2,712",
      y: 24,
      color: COLORS.green,
    },
    {
      label: "الدخول الافتراضي",
      price: "2,700",
      y: 132,
      color: COLORS.blue,
    },
    {
      label: "وقف الخسارة",
      price: "2,694",
      y: 186,
      color: COLORS.red,
    },
  ];

  return (
    <svg
      direction="ltr"
      viewBox="0 0 340 218"
      className="h-auto w-full"
      role="img"
      aria-label="رسم افتراضي للدخول والهدف ووقف الخسارة في مثال شمعة المطرقة"
    >

      <rect
        x="4"
        y="4"
        width="332"
        height="210"
        rx="10"
        fill="#f8fafc"
        stroke="#e2e8f0"
      />

      {[35, 70, 105, 140, 175].map(
        (y) => (
          <line
            key={y}
            x1="12"
            x2="328"
            y1={y}
            y2={y}
            stroke="#dce4ed"
          />
        )
      )}

      <rect
        x="130"
        y="24"
        width="197"
        height="108"
        fill="#10b981"
        fillOpacity=".12"
      />

      <rect
        x="130"
        y="132"
        width="197"
        height="54"
        fill="#ef4444"
        fillOpacity=".10"
      />

      <polyline
        points="18,58 48,86 73,80 95,112 111,108 130,132 158,105 182,115 206,78 231,65 265,35"
        fill="none"
        stroke="#102640"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      <line
        x1="104"
        x2="104"
        y1="140"
        y2="177"
        stroke={COLORS.green}
        strokeWidth="2.5"
      />

      <rect
        x="98"
        y="141"
        width="12"
        height="9"
        fill={COLORS.green}
        rx="1"
      />

      {levels.map((level) => (
        <g key={level.label}>

          <line
            x1="130"
            x2="327"
            y1={level.y}
            y2={level.y}
            stroke={level.color}
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />

          <rect
            x="271"
            y={level.y - 10}
            width="56"
            height="20"
            rx="4"
            fill={level.color}
          />

          <text
            x="299"
            y={level.y + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="bold"
            fill="white"
          >
            {level.price}
          </text>

        </g>
      ))}

      <circle
        cx="130"
        cy="132"
        r="4.5"
        fill={COLORS.blue}
        stroke="white"
        strokeWidth="1.5"
      />

    </svg>
  );
}

/* =========================================================
   CALCULATED TRADING EXAMPLE
========================================================= */

function TradingExample() {
  return (
    <Panel
      title="مثال افتراضي على شمعة المطرقة في الذهب"
      icon={<Target size={22} />}
      footnote="المثال يوضح المسافات السعرية فقط، ولا يمثل توصية تداول أو أسعاراً حالية. الربح والخسارة الفعليان يعتمدان على حجم المركز ومواصفات العقد والتكاليف."
    >

      <div className="grid items-center gap-3 lg:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-3.5">

          <TradingExampleChart />

        </div>

        <div className="space-y-2.5">

          {[
            {
              title: "الدخول الافتراضي",
              value: "$2,700",
              text:
                "بعد تأكيد الحركة الصاعدة في المثال.",
              style:
                "bg-blue-50 text-blue-700",
            },
            {
              title: "وقف الخسارة",
              value: "$2,694",
              text:
                "أسفل أدنى سعر للمطرقة في المثال.",
              style:
                "bg-red-50 text-red-600",
            },
            {
              title: "الهدف الافتراضي",
              value: "$2,712",
              text:
                "مستوى سعري محتمل وليس نتيجة مضمونة.",
              style:
                "bg-emerald-50 text-emerald-700",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 sm:p-4"
            >

              <div className="min-w-0">

                <div className="text-[13px] font-black text-[#102640] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                  {item.text}
                </div>

              </div>

              <div
                dir="ltr"
                className={`shrink-0 rounded-lg px-2.5 py-2 text-[14px] font-black sm:text-[17px] ${item.style}`}
              >
                {item.value}
              </div>

            </div>
          ))}

        </div>

      </div>

      <div className="mt-3 grid grid-cols-3 gap-2.5">

        {[
          {
            title: "مسافة المخاطرة",
            value: "$6",
            color: "text-red-600",
          },
          {
            title: "مسافة الهدف",
            value: "$12",
            color: "text-emerald-700",
          },
          {
            title: "العائد إلى المخاطرة",
            value: "2:1",
            color: "text-blue-700",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
          >

            <div
              dir="ltr"
              className={`text-lg font-black sm:text-2xl ${item.color}`}
            >
              {item.value}
            </div>

            <div className="mt-1 text-[10px] leading-6 text-slate-500 sm:text-[13px]">
              {item.title}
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
  const items: {
    title: string;
    english: string;
    shape: ShapeType;
    text: string;
  }[] = [
    {
      title: "المطرقة",
      english: "Hammer",
      shape: "green",
      text:
        "ظل سفلي طويل بعد الهبوط",
    },
    {
      title: "المطرقة المقلوبة",
      english: "Inverted Hammer",
      shape: "inverted",
      text:
        "ظل علوي طويل بعد الهبوط",
    },
    {
      title: "الرجل المشنوق",
      english: "Hanging Man",
      shape: "red",
      text:
        "شكل المطرقة بعد الصعود",
    },
    {
      title: "دوجي اليعسوب",
      english: "Dragonfly Doji",
      shape: "doji",
      text:
        "جسم شبه معدوم وظل سفلي طويل",
    },
  ];

  return (
    <Panel
      title="الفرق البصري بين المطرقة والنماذج المشابهة"
      icon={<Layers3 size={22} />}
    >

      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">

        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >

            <div className="text-[13px] font-black text-[#102640] sm:text-[15px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[10px] text-slate-500 sm:text-[11px]"
            >
              {item.english}
            </div>

            <SingleCandle
              type={item.shape}
            />

            <div className="rounded-lg bg-slate-50 p-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {item.text}
            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   CHECKLIST
========================================================= */

function HammerChecklist() {
  const items = [
    "وجود حركة هابطة سابقة.",
    "جسم صغير قرب أعلى نطاق الشمعة.",
    "ظل سفلي طويل مقارنة بالجسم.",
    "ظل علوي قصير أو شبه معدوم.",
    "اكتمال الشمعة وإغلاقها.",
    "دراسة موقع الشمعة بالنسبة للدعم.",
    "مراقبة حركة السعر اللاحقة.",
    "تحديد مستوى إبطال الفكرة.",
  ];

  return (
    <Panel
      title="قائمة التحقق من شمعة المطرقة"
      icon={<CheckCircle2 size={22} />}
    >

      <div className="grid gap-2 md:grid-cols-2">

        {items.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3.5"
          >

            <CheckCircle2
              size={18}
              className="shrink-0 text-emerald-600"
            />

            <span className="text-[12px] font-semibold leading-6 text-slate-700 sm:text-[14px]">
              {item}
            </span>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const items = [
    {
      title: "شرح شمعة الدوجي",
      text:
        "تعرف على أنواع الدوجي ومعنى تقارب سعري الافتتاح والإغلاق.",
      href: LINKS.doji,
    },
    {
      title: "ما هو التحليل الفني؟",
      text:
        "افهم الاتجاهات والرسوم البيانية والأدوات الفنية.",
      href: LINKS.technical,
    },
    {
      title: "الدايفرجنس في التداول",
      text:
        "تعلم قراءة الاختلاف بين حركة السعر والمؤشر.",
      href: LINKS.divergence,
    },
    {
      title: "إدارة المخاطر ورأس المال",
      text:
        "تعرف على حساب حجم المركز والمخاطر المحتملة.",
      href: LINKS.risk,
    },
  ];

  return (
    <Panel
      title="مقالات تساعدك على تطوير مهارات التحليل الفني"
      icon={<BookOpen size={21} />}
    >

      <div className="grid gap-2.5 md:grid-cols-2">

        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50/30 sm:p-4"
          >

            <div className="flex items-center justify-between gap-2">

              <div className="text-[14px] font-black text-[#176ac8] sm:text-[15px]">
                {item.title}
              </div>

              <span
                aria-hidden="true"
                className="shrink-0 text-[#176ac8]"
              >
                ←
              </span>

            </div>

            <div className="mt-1.5 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.text}
            </div>

          </Link>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   SOURCES PANEL
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="المصادر والمراجع"
      icon={<Globe2 size={20} />}
    >

      <div className="space-y-2">

        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline transition hover:border-blue-300 sm:text-[13px]"
          >

            <span>
              {source.title}
            </span>

            <ExternalLink
              size={15}
              className="shrink-0"
            />

          </a>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   FAQ
========================================================= */

const FAQS = [
  {
    question:
      "ما هي شمعة المطرقة في التداول؟",

    answer:
      "شمعة المطرقة نموذج من الشموع اليابانية يظهر بعد انخفاض الأسعار، ويتكون من جسم صغير قرب أعلى نطاق الشمعة وظل سفلي طويل. وقد يشير إلى رفض الأسعار المنخفضة واحتمال انعكاس الاتجاه الهابط.",
  },
  {
    question:
      "هل شمعة المطرقة صاعدة أم هابطة؟",

    answer:
      "تعتبر المطرقة نموذج انعكاس صاعد محتمل عند ظهورها بعد اتجاه هابط، حتى لو كان جسم الشمعة أحمر. ويختلف اتجاه جسم الشمعة عن الدلالة الفنية للنموذج.",
  },
  {
    question:
      "ماذا تعني شمعة المطرقة الحمراء؟",

    answer:
      "تعني المطرقة الحمراء أن السعر أغلق أدنى من سعر الافتتاح، لكنه تعافى بصورة ملحوظة من أدنى مستوى وصل إليه خلال الفترة. ويمكن اعتبارها مطرقة إذا استوفت شروط الشكل والاتجاه السابق.",
  },
  {
    question:
      "هل المطرقة الخضراء أقوى من الحمراء؟",

    answer:
      "قد يمنح بعض المحللين أهمية إضافية للمطرقة الخضراء لأن الإغلاق أعلى من الافتتاح، لكن اللون وحده لا يحدد دقة النموذج. ويظل الاتجاه السابق والموقع والتأكيد من أهم عناصر التقييم.",
  },
  {
    question:
      "كيف أعرف أن شمعة المطرقة صحيحة؟",

    answer:
      "يتميز الشكل التقليدي بجسم صغير قرب الأعلى، وظل سفلي يبلغ ضعف الجسم تقريباً أو أكثر، وظل علوي قصير أو شبه معدوم. كما يجب دراسة وجود حركة هابطة سابقة وانتظار اكتمال الشمعة.",
  },
  {
    question:
      "متى يتم تأكيد شمعة المطرقة؟",

    answer:
      "توجد طرق مختلفة لتأكيد النموذج، ومنها ظهور شمعة صاعدة لاحقة أو إغلاق السعر فوق أعلى مستوى للمطرقة، أو حدوث تغير في بنية القمم والقيعان. ولا يضمن أي تأكيد استمرار الارتفاع.",
  },
  {
    question:
      "ماذا تعني شمعة المطرقة بعد الصعود؟",

    answer:
      "إذا ظهر الشكل نفسه بعد اتجاه صاعد، فإنه قد يصنف ضمن نموذج الرجل المشنوق، الذي يحمل دلالة هبوطية محتملة، وليس مطرقة بالمعنى الانعكاسي الصاعد التقليدي.",
  },
  {
    question:
      "ما الفرق بين المطرقة والمطرقة المقلوبة؟",

    answer:
      "تمتلك المطرقة ظلاً سفلياً طويلاً وجسماً قرب أعلى نطاقها، بينما تمتلك المطرقة المقلوبة ظلاً علوياً طويلاً وجسماً قرب أسفل نطاقها. ويظهر النموذجان عادة بعد هبوط.",
  },
  {
    question:
      "ما الفرق بين المطرقة وشمعة الدوجي؟",

    answer:
      "تمتلك المطرقة جسماً صغيراً ولكنه واضح عادة، بينما تتميز الدوجي بتساوي سعر الافتتاح والإغلاق أو تقاربهما بصورة كبيرة. ويشبه دوجي اليعسوب المطرقة بسبب ظله السفلي الطويل.",
  },
  {
    question:
      "ما نسبة نجاح شمعة المطرقة؟",

    answer:
      "لا توجد نسبة نجاح ثابتة لجميع الأسواق والأطر الزمنية. وتتأثر النتائج بتعريف النموذج وطريقة التأكيد وقواعد الدخول والخروج والتكاليف. ويحتاج تقييمه إلى اختبار تاريخي منظم.",
  },
  {
    question:
      "هل يمكن استخدام شمعة المطرقة في تداول الذهب؟",

    answer:
      "نعم، يمكن دراسة شمعة المطرقة على الرسوم البيانية للذهب والفوركس والأسهم والمؤشرات. لكن خصائص الحركة والسيولة والتقلبات تختلف بين الأسواق، ولا تضمن الشمعة انعكاس السعر.",
  },
  {
    question:
      "كم عدد شموع نموذج المطرقة؟",

    answer:
      "يتكون نموذج المطرقة من شمعة واحدة، لكن تصنيفه يحتاج إلى دراسة حركة السعر السابقة، وقد يتطلب تقييم دلالته مراقبة شمعة أو عدة شموع لاحقة.",
  },
];

/* =========================================================
   ARABIC ARTICLE PAGE
========================================================= */


/* =========================================================
   ARTICLE FEATURED BROKER
========================================================= */

type ArticleFeaturedBrokerData = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getArticleFeaturedBroker(): Promise<ArticleFeaturedBrokerData | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "equiti")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error || !data) {
      return null;
    }

    return data as ArticleFeaturedBrokerData;
  } catch {
    return null;
  }
}

function ArticleFeaturedBroker({
  broker,
}: {
  broker: ArticleFeaturedBrokerData | null;
}) {
  if (!broker) return null;

  const displayName =
    broker.name_en || broker.name || "Equiti";

  const reviewHref =
    "/brokers/" + broker.slug;

  let accountUrl: string | null = null;

  try {
    if (broker.real_account_url) {
      const url = new URL(broker.real_account_url);

      if (url.protocol === "https:") {
        accountUrl = url.toString();
      }
    }
  } catch {
    accountUrl = null;
  }

  return (
    <aside
      dir="rtl"
      aria-label="تعرف على شركة التداول"
      className="relative my-6 overflow-hidden rounded-xl border border-[#29415e] bg-gradient-to-r from-[#0d2036] via-[#102747] to-[#19466f] shadow-sm sm:my-8"
    >

      <div className="h-[2px] bg-gradient-to-r from-[#b78c37] via-[#f2d277] to-[#b78c37]" />

      <div className="grid grid-cols-[112px_minmax(0,1fr)] items-center gap-3 p-3.5 md:grid-cols-[155px_minmax(0,1fr)_235px] md:gap-4 md:px-5 md:py-4 lg:grid-cols-[170px_minmax(0,1fr)_270px]">

        <Link
          href={reviewHref}
          className="flex h-[72px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2 !no-underline md:h-[88px]"
        >

          {broker.logo ? (
            <img
              src={broker.logo}
              alt={displayName + " logo"}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-[60px] !w-[104px] !max-w-full !rounded-none object-contain md:!h-[76px] md:!w-[145px] lg:!w-[160px] scale-[1.9]"
            />
          ) : (
            <span className="text-sm font-black text-[#102747]">
              {displayName}
            </span>
          )}

        </Link>

        <div className="min-w-0">

          <div className="text-[13px] font-black leading-6 text-[#e1b95c] md:text-[15px]">
            تعرف على شركة التداول
          </div>

          

          <div className="mt-1.5 hidden text-[12px] leading-6 text-blue-100 md:block xl:text-[14px]">
            اكتشف حسابات التداول والمنصات وشروط الخدمات المتاحة لدى الشركة.
          </div>

        </div>

        <div className="col-span-2 grid grid-cols-2 gap-2 md:col-span-1">

          <Link
            href={reviewHref}
            className="flex min-h-[40px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-2 text-center !text-[12px] font-bold !text-white !no-underline transition hover:bg-white/15 sm:!text-[13px]"
          >
            اقرأ التقييم
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[40px] items-center justify-center rounded-lg bg-gradient-to-r from-[#e7b942] to-[#f5d878] px-2 text-center !text-[12px] font-black !text-[#102747] !no-underline transition hover:brightness-105 sm:!text-[13px]"
            >
              فتح حساب
            </a>
          )}

        </div>

      </div>

      <div className="border-t border-white/10 px-3.5 py-2 text-center text-[9px] leading-[18px] text-slate-300 sm:px-5 sm:text-[10px]">
        قد يحصل بروكر العرب على مقابل عبر روابط الإحالة. ينطوي التداول بالرافعة المالية على مخاطر خسارة رأس المال.
      </div>

    </aside>
  );
}

export default async function HammerCandlestickArabicPage() {
  const featuredArticleBroker = await getArticleFeaturedBroker();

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
      heroImageCaption={
        ARTICLE.heroCaption
      }
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>

          <Paragraph>
            تعد
            {" "}
            <Strong>
              شمعة المطرقة (Hammer)
            </Strong>
            {" "}
            من أشهر نماذج الشموع اليابانية المستخدمة في التحليل الفني للتعرف على احتمالات انعكاس الاتجاه الهابط. وتتميز بجسم صغير وظل سفلي طويل يعكس انخفاض السعر خلال الفترة قبل تعافيه قرب الإغلاق.
          </Paragraph>

          <Paragraph>
            ويبحث المتداولون عن هذا النموذج في أسواق الفوركس والذهب والأسهم والمؤشرات، خصوصاً بعد انخفاض الأسعار أو بالقرب من مناطق الدعم. لكن ظهور المطرقة لا يعني بالضرورة انتهاء الهبوط أو بداية اتجاه صاعد جديد.
          </Paragraph>

          <Paragraph>
            في هذا المقال من بروكر العرب نتعرف على شكل شمعة المطرقة وشروطها، والفرق بين المطرقة الحمراء والخضراء، وكيفية تفسيرها وتأكيد إشاراتها ضمن أدوات
            {" "}
            <InternalLink
              href={LINKS.technical}
            >
              التحليل الفني في التداول
            </InternalLink>
            {" "}
            مع أمثلة ورسوم توضيحية تساعد المبتدئين على فهم النموذج.
          </Paragraph>

          <HammerOverview />

        </>
      }
    >

      {/* =====================================================
          DEFINITION
      ===================================================== */}

      <ArticleSection
        id="what-is-hammer"
        eyebrow="نماذج الشموع اليابانية"
        title="ما هي شمعة المطرقة Hammer؟"
      >

        <Paragraph>
          شمعة المطرقة هي نموذج انعكاسي صاعد محتمل يتكون من شمعة يابانية واحدة، ويظهر عادة بعد حركة سعرية هابطة. تمتلك الشمعة جسماً صغيراً بالقرب من أعلى نطاقها، وظلاً سفلياً طويلاً، وظلاً علوياً قصيراً أو غير موجود تقريباً.
        </Paragraph>

        <Paragraph>
          يشبه النموذج أداة المطرقة، حيث يمثل الجسم الصغير رأس المطرقة، بينما يمثل الظل السفلي الطويل مقبضها.
        </Paragraph>

        <Paragraph>
          ويشير تكوّن هذا الشكل إلى أن السعر انخفض خلال الفترة الزمنية قبل أن يتعافى ويغلق بالقرب من أعلى النطاق. وقد يكون ذلك مؤشراً أولياً على رفض مستويات سعرية منخفضة أو تراجع الضغط البيعي.
        </Paragraph>

        <Paragraph>
          ولا يشترط أن يؤدي ظهور المطرقة إلى انعكاس كامل للاتجاه. فقد يتبعها ارتداد قصير، أو حركة عرضية، أو استمرار للهبوط بعد انتهاء التعافي المؤقت.
        </Paragraph>

        <Note title="المطرقة ليست إشارة مؤكدة">
          تعبر شمعة المطرقة عن سلوك سعري حدث خلال فترة زمنية محددة، وليس عن ضمان لحركة السوق المستقبلية. وتتوقف دلالتها على الاتجاه السابق وموقعها والتطورات السعرية اللاحقة.
        </Note>

      </ArticleSection>

      {/* =====================================================
          ANATOMY AND REQUIREMENTS
      ===================================================== */}

      <ArticleSection
        id="hammer-shape"
        eyebrow="قراءة شكل الشمعة"
        title="شكل شمعة المطرقة وشروط تكوّنها"
      >

        <Paragraph>
          يعتمد التعرف على المطرقة على دراسة العلاقة بين جسم الشمعة وظلالها، إضافة إلى السياق السعري الذي ظهرت فيه. ولا يكفي وجود ظل سفلي طويل وحده لتصنيف أي شمعة باعتبارها مطرقة.
        </Paragraph>

        <HammerAnatomy />

        <Panel
          title="الخصائص الأساسية لشمعة المطرقة"
          icon={<CandlestickChart size={21} />}
        >

          <DataTable
            headers={[
              "الخاصية",
              "المواصفات التقليدية",
            ]}
            minWidth={340}
            rows={[
              [
                "جسم الشمعة",
                "صغير قرب أعلى نطاقها",
              ],
              [
                "الظل السفلي",
                "ضعف الجسم تقريباً أو أكثر",
              ],
              [
                "الظل العلوي",
                "قصير أو شبه معدوم",
              ],
              [
                "لون الجسم",
                "أخضر أو أحمر",
              ],
              [
                "الاتجاه السابق",
                <Negative>
                  حركة هابطة
                </Negative>,
              ],
              [
                "الدلالة الفنية",
                <Positive>
                  انعكاس صاعد محتمل
                </Positive>,
              ],
            ]}
          />

        </Panel>

        <SubHeading>
          كيفية حساب حجم جسم المطرقة والظلال
        </SubHeading>

        <Paragraph>
          يحسب طول الجسم من الفرق المطلق بين سعري الافتتاح والإغلاق. ويحسب الظل السفلي بطرح أدنى سعر من السعر الأقل بين الافتتاح والإغلاق، بينما يحسب الظل العلوي بطرح السعر الأعلى بينهما من أعلى سعر للشمعة.
        </Paragraph>

        <CandleCalculation />

        <Paragraph>
          يستخدم طول الظل السفلي الذي يبلغ ضعف الجسم أو أكثر معياراً تقليدياً للتعرف على الشكل. لكن بعض أدوات اكتشاف النماذج الآلية تستخدم شروطاً إضافية، مثل مقارنة نطاق الشمعة بمتوسط نطاق الشموع السابقة.
        </Paragraph>

        <ValidShapes />

      </ArticleSection>

      {/* =====================================================
          RED AND GREEN
      ===================================================== */}

      <ArticleSection
        id="green-red-hammer"
        eyebrow="ألوان الشموع اليابانية"
        title="الفرق بين شمعة المطرقة الحمراء والخضراء"
      >

        <Paragraph>
          يمكن أن تظهر شمعة المطرقة باللون الأخضر أو الأحمر، لأن تحديد النموذج يعتمد بصورة أساسية على موقعه وشكله، وليس على اتجاه جسم الشمعة وحده.
        </Paragraph>

        <ColorComparison />

        <SubHeading>
          شمعة المطرقة الخضراء
        </SubHeading>

        <Paragraph>
          تتشكل عندما ينخفض السعر خلال الفترة ثم يرتد ليغلق فوق سعر افتتاحها. وقد يعكس هذا الإغلاق تعافياً سعرياً قوياً نسبياً خلال الشمعة.
        </Paragraph>

        <SubHeading>
          شمعة المطرقة الحمراء
        </SubHeading>

        <Paragraph>
          تتشكل عندما ينخفض السعر ثم يتعافى من أدنى مستوى، ولكن دون أن يتجاوز سعر الافتتاح عند الإغلاق. ولذلك يمكن أن تمتلك دلالة انعكاسية صاعدة محتملة رغم لونها الأحمر.
        </Paragraph>

        <Paragraph>
          ولا توجد قاعدة تثبت أن المطرقة الخضراء تحقق نتائج أفضل دائماً من المطرقة الحمراء. فقد تكون المطرقة الحمراء عند منطقة دعم مهمة أكثر جدارة بالدراسة من مطرقة خضراء ظهرت في موقع غير ملائم.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          PSYCHOLOGY
      ===================================================== */}

      <ArticleSection
        id="hammer-psychology"
        eyebrow="فهم حركة السعر"
        title="ماذا تعني شمعة المطرقة من الناحية النفسية؟"
      >

        <Paragraph>
          خلال الاتجاهات الهابطة، يواصل السعر عادة تسجيل مستويات منخفضة نتيجة اختلال التوازن بين الطلب والعرض. ويبرز ظهور المطرقة عندما يفشل السعر في البقاء قرب أدنى مستويات الفترة ويعود للإغلاق بالقرب من أعلاها.
        </Paragraph>

        <Panel
          title="تفسير المراحل المحتملة لتكوّن المطرقة"
          icon={<Activity size={21} />}
        >

          <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-4">

            {[
              {
                title: "اتجاه هابط سابق",
                text:
                  "يبدأ النموذج في سياق انخفاض سعري.",
                icon:
                  <TrendingDown size={20} />,
                style:
                  "bg-red-50 text-red-600",
              },
              {
                title: "امتداد الهبوط",
                text:
                  "يتداول السعر عند مستويات أدنى خلال الفترة.",
                icon:
                  <Activity size={20} />,
                style:
                  "bg-red-50 text-red-600",
              },
              {
                title: "تعافي السعر",
                text:
                  "يرتد السعر من المستويات المنخفضة.",
                icon:
                  <TrendingUp size={20} />,
                style:
                  "bg-emerald-50 text-emerald-700",
              },
              {
                title: "إغلاق المطرقة",
                text:
                  "يكتمل الجسم الصغير والظل السفلي الطويل.",
                icon:
                  <CandlestickChart size={20} />,
                style:
                  "bg-blue-50 text-blue-700",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
              >

                <div className="flex items-center gap-2.5">

                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.style}`}
                  >
                    {item.icon}
                  </div>

                  <div className="text-[13px] font-black text-[#102640] sm:text-[14px]">
                    {item.title}
                  </div>

                </div>

                <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.text}
                </div>

              </div>
            ))}

          </div>

        </Panel>

        <Paragraph>
          قد ينتج التعافي عن دخول مشترين جدد، أو إغلاق بعض مراكز البيع، أو تغير السيولة المتاحة عند الأسعار المنخفضة.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا يمكن تحديد دوافع المشاركين في السوق أو المسار الكامل للتداول داخل الشمعة من شكلها وحده. لذلك ينبغي التعامل مع تفسير سيكولوجية الشمعة باعتباره قراءة محتملة لسلوك السعر.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          LOCATION
      ===================================================== */}

      <ArticleSection
        id="hammer-location"
        eyebrow="الاتجاه والموقع"
        title="ماذا تعني شمعة المطرقة بعد الهبوط والصعود؟"
      >

        <Paragraph>
          يمثل الاتجاه السابق أحد أهم عناصر تحديد شمعة المطرقة. فقد تظهر شموع ذات شكل متطابق في مواقع مختلفة، ولكن تتغير دلالتها الفنية نتيجة اختلاف السياق السعري.
        </Paragraph>

        <LocationComparison />

        <SubHeading>
          المطرقة بعد اتجاه هابط
        </SubHeading>

        <Paragraph>
          تمثل الحالة التقليدية للنموذج. فإذا ظهر الظل السفلي الطويل بعد انخفاض واضح، فقد يكشف ذلك عن رفض الأسعار المنخفضة واحتمال حدوث تعافٍ.
        </Paragraph>

        <SubHeading>
          ظهور شكل المطرقة بعد اتجاه صاعد
        </SubHeading>

        <Paragraph>
          عندما يظهر الشكل نفسه بعد حركة صاعدة، فقد يسمى الرجل المشنوق
          {" "}
          <span dir="ltr">
            (Hanging Man)
          </span>.
          {" "}
          وتختلف دلالته لأنه يكشف عن ظهور حركة بيعية داخل سياق صاعد.
        </Paragraph>

        <SubHeading>
          ظهور المطرقة داخل سوق عرضي
        </SubHeading>

        <Paragraph>
          قد تعكس الشمعة رفضاً مؤقتاً لسعر منخفض، لكن غياب اتجاه سابق واضح يجعل تفسيرها باعتبارها نموذج انعكاس تقليدياً أقل وضوحاً.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          CONFIRMATION
      ===================================================== */}

      <ArticleSection
        id="hammer-confirmation"
        eyebrow="تأكيد الإشارات الفنية"
        title="كيفية تأكيد شمعة المطرقة في التداول"
      >

        <Paragraph>
          لا يعني إغلاق شمعة المطرقة اكتمال انعكاس الاتجاه الهابط. فقد تكون الشمعة أولى العلامات على حدوث تغير، بينما تساعد حركة السعر اللاحقة في تقييم ما إذا كان التعافي يمتلك استمرارية.
        </Paragraph>

        <Panel
          title="طرق تأكيد شمعة المطرقة"
          icon={<CheckCircle2 size={22} />}
        >

          <div className="grid gap-2.5 md:grid-cols-3">

            {[
              {
                title: "إغلاق صاعد لاحق",
                text:
                  "تظهر شمعة صاعدة بعد المطرقة، ويغلق السعر فوق إغلاقها.",
              },
              {
                title: "تجاوز أعلى المطرقة",
                text:
                  "يتجاوز السعر قمة النموذج، وقد يشترط بعض المحللين إغلاقاً فوقها.",
              },
              {
                title: "تغير البنية السعرية",
                text:
                  "تبدأ الحركة في تشكيل قيعان أعلى أو تجاوز قمة سابقة.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >

                <div className="flex items-center gap-2 text-[14px] font-black text-[#102640]">

                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-emerald-600"
                  />

                  {item.title}

                </div>

                <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.text}
                </div>

              </div>
            ))}

          </div>

        </Panel>

        <ConfirmationComparison />

        <Paragraph>
          قد يوفر انتظار تأكيد أكبر معلومات إضافية عن حركة السعر، لكنه قد يؤدي أيضاً إلى الابتعاد عن أدنى مستوى للمطرقة وزيادة المسافة إلى مستوى إبطال الفكرة.
        </Paragraph>

        <Paragraph>
          ولهذا تختلف طرق التأكيد من استراتيجية إلى أخرى، ولا توجد طريقة تمنع الإشارات الخاطئة بصورة كاملة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SUPPORT
      ===================================================== */}

      <ArticleFeaturedBroker broker={featuredArticleBroker} />

      <ArticleSection
        id="hammer-support"
        eyebrow="المستويات السعرية"
        title="استخدام شمعة المطرقة عند مستويات الدعم"
      >

        <Paragraph>
          قد تكتسب المطرقة أهمية فنية إضافية عندما تظهر قرب منطقة دعم سابقة، إذ يجتمع رفض السعر لمستوى منخفض مع وجود منطقة لاحظ فيها السوق اهتماماً شرائياً من قبل.
        </Paragraph>

        <Panel
          title="مثال على المطرقة قرب منطقة دعم"
          icon={<Target size={21} />}
          footnote="المنطقة الخضراء تمثل نطاق دعم افتراضياً وليس مستوى مضموناً لارتداد السعر."
        >

          <div className="mx-auto max-w-[650px] rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">

            <HammerChart
              variant="confirmed"
              showSupport
            />

            <div className="mt-3 flex flex-wrap justify-center gap-4 text-[11px] text-slate-600 sm:text-[12px]">

              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-emerald-100 ring-1 ring-emerald-400" />
                منطقة الدعم
              </span>

              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-blue-600" />
                شمعة المطرقة
              </span>

            </div>

          </div>

        </Panel>

        <Paragraph>
          ومن المهم التمييز بين الدعم باعتباره منطقة سعرية محتملة للارتداد وبين الاعتقاد بأن السعر لا يستطيع تجاوزها، إذ يمكن أن تظهر المطرقة عند مستوى دعم ثم يفشل النموذج ويستمر الهبوط.
        </Paragraph>

        <Paragraph>
          وتشمل الأدوات المستخدمة لتحديد المناطق الفنية القمم والقيعان السابقة وخطوط الاتجاه و
          <InternalLink
            href={LINKS.fibonacci}
          >
            مستويات فيبوناتشي
          </InternalLink>.
          {" "}
          كما يمكن الاستفادة من
          {" "}
          <InternalLink
            href={
              LINKS.fibonacciCalculator
            }
          >
            حاسبة فيبوناتشي
          </InternalLink>
          {" "}
          لدراسة مستويات التصحيح والامتداد الحسابية.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          PRACTICAL EXAMPLES
      ===================================================== */}

      <ArticleSection
        id="hammer-trading"
        eyebrow="أمثلة تطبيقية"
        title="كيفية استخدام شمعة المطرقة في التداول"
      >

        <Paragraph>
          يمكن دراسة المطرقة ضمن سيناريو تحليلي يجمع بين الاتجاه السابق وشكل النموذج والتأكيد السعري ومستوى إبطال الفكرة. وتختلف طرق تحديد الدخول والهدف بحسب قواعد الاستراتيجية.
        </Paragraph>

        <SubHeading>
          طرق الدخول المرتبطة بالمطرقة
        </SubHeading>

        <Panel
          title="مقارنة طرق الدخول الافتراضية"
          icon={<Scale size={21} />}
        >

          <DataTable
            headers={[
              "الطريقة",
              "الأساس",
              "أبرز القيود",
            ]}
            minWidth={440}
            rows={[
              [
                "بعد إغلاق المطرقة",
                "اكتمال شكل الشمعة",
                "غياب التأكيد اللاحق",
              ],
              [
                "بعد تجاوز أعلى سعر",
                "ظهور حركة صاعدة",
                "احتمال اختراق غير مستمر",
              ],
              [
                "بعد شمعة تأكيد",
                "إغلاق سعري لاحق",
                "قد يتأخر سعر الدخول",
              ],
              [
                "بعد تغير بنية الاتجاه",
                "تجاوز قمة أو تشكيل قاع أعلى",
                "قد تكون مسافة الوقف أكبر",
              ],
            ]}
          />

        </Panel>

        <SubHeading>
          مثال عملي افتراضي على الذهب
        </SubHeading>

        <Paragraph>
          نفترض أن الذهب تعرض لحركة هابطة، ثم ظهرت مطرقة انخفضت إلى 2,695 دولاراً للأونصة قبل أن تتعافى، وتبعتها شمعة صاعدة. ولغرض المثال الحسابي، نستخدم سعراً افتراضياً للدخول عند 2,700 دولار، ووقف خسارة عند 2,694 دولاراً، وهدفاً عند 2,712 دولاراً.
        </Paragraph>

        <TradingExample />

        <Paragraph>
          تبلغ المسافة بين سعر الدخول والوقف 6 دولارات للأونصة، بينما تبلغ المسافة بين الدخول والهدف 12 دولاراً، أي نسبة عائد إلى مخاطرة مقدارها ضعفين قبل احتساب تكاليف التداول.
        </Paragraph>

        <Paragraph>
          ولا يحدد النموذج المسافة التي يمكن أن يتحرك بها السعر بعد الانعكاس. ولهذا قد ترتبط الأهداف المحتملة بمقاومة سابقة أو قمة سعرية أو قاعدة خروج محددة مسبقاً.
        </Paragraph>

        <Paragraph>
          ويمكن التعرف على خصائص الأداة ومواصفات تداولها من خلال دليل
          {" "}
          <InternalLink href={LINKS.gold}>
            تداول الذهب للمبتدئين
          </InternalLink>.
        </Paragraph>

        <SubHeading>
          مثال افتراضي على اليورو مقابل الدولار
        </SubHeading>

        <Paragraph>
          إذا ظهر نموذج مطرقة على زوج اليورو مقابل الدولار بعد هبوط، وكان أدنى سعر له 1.0800، يمكن دراسة سيناريو افتراضي لدخول عند 1.0840 ووقف عند 1.0790 وهدف عند 1.0940.
        </Paragraph>

        <Panel
          title="حساب المسافات السعرية في مثال EUR/USD"
          icon={<BarChart3 size={21} />}
          footnote="مثال تعليمي يفترض أن النقطة القياسية في الزوج تساوي 0.0001."
        >

          <DataTable
            minWidth={350}
            headers={[
              "العنصر",
              "القيمة",
            ]}
            rows={[
              [
                "الدخول الافتراضي",
                <span
                  dir="ltr"
                  className="font-bold text-[#176ac8]"
                >
                  1.0840
                </span>,
              ],
              [
                "وقف الخسارة",
                <span dir="ltr">
                  <Negative>
                    1.0790
                  </Negative>
                </span>,
              ],
              [
                "الهدف الافتراضي",
                <span dir="ltr">
                  <Positive>
                    1.0940
                  </Positive>
                </span>,
              ],
              [
                "مسافة المخاطرة",
                <Negative>
                  50 نقطة
                </Negative>,
              ],
              [
                "مسافة الهدف",
                <Positive>
                  100 نقطة
                </Positive>,
              ],
              [
                "العائد إلى المخاطرة",
                <span
                  dir="ltr"
                  className="font-black text-[#176ac8]"
                >
                  2:1
                </span>,
              ],
            ]}
          />

        </Panel>

        <Paragraph>
          تختلف الخسارة والربح الفعليان بحسب حجم الصفقة وقيمة النقطة وتكاليف التنفيذ. ويمكن الاطلاع على دليل
          {" "}
          <InternalLink
            href={LINKS.eurusd}
          >
            تداول اليورو مقابل الدولار
          </InternalLink>
          {" "}
          لمزيد من المعلومات حول خصائص الزوج.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FAILED HAMMER
      ===================================================== */}

      <ArticleSection
        id="hammer-failure"
        eyebrow="حدود النماذج الفنية"
        title="متى تفشل شمعة المطرقة؟"
      >

        <Paragraph>
          قد تفشل المطرقة عندما يكون التعافي السعري مؤقتاً ولا يتبعه طلب كافٍ لاستمرار الارتفاع. وفي هذه الحالة قد يعود السوق إلى تسجيل قيعان أدنى ويستأنف اتجاهه الهابط.
        </Paragraph>

        <Panel
          title="مثال على فشل شمعة المطرقة"
          icon={<CircleAlert size={22} />}
        >

          <div className="mx-auto max-w-[630px] rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">

            <HammerChart
              variant="failed"
            />

            <div className="mt-3 rounded-lg bg-red-50 p-3 text-center text-[13px] font-bold leading-7 text-red-700">
              استمرار الهبوط وكسر أدنى مستوى للمطرقة
            </div>

          </div>

        </Panel>

        <div className="my-5 grid gap-2.5 md:grid-cols-2">

          {[
            {
              title: "زخم هابط مستمر",
              text:
                "قد يكون الارتداد مؤقتاً داخل اتجاه هابط قوي.",
            },
            {
              title: "غياب منطقة فنية مهمة",
              text:
                "قد تظهر شموع مشابهة بصورة متكررة دون سياق واضح.",
            },
            {
              title: "عدم وجود تأكيد",
              text:
                "لا تظهر حركة سعرية لاحقة تدعم تغير الاتجاه.",
            },
            {
              title: "الأخبار والتقلبات",
              text:
                "قد تؤدي الأحداث الاقتصادية إلى تغير الأسعار بسرعة وتجاوز أثر النموذج.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >

              <div className="flex items-center gap-2 text-[14px] font-black text-[#102640]">

                <CircleAlert
                  size={19}
                  className="shrink-0 text-amber-600"
                />

                {item.title}

              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
                {item.text}
              </div>

            </div>
          ))}

        </div>

        <Paragraph>
          ويحدد بعض المحللين إبطال النموذج باختراق أدنى سعر للمطرقة، بينما يشترط آخرون إغلاقاً أسفل هذا المستوى. ويتوقف الفرق على قواعد التحليل والتنفيذ المستخدمة.
        </Paragraph>

        <Paragraph>
          كما يساعد فهم
          {" "}
          <InternalLink
            href={LINKS.fundamental}
          >
            التحليل الأساسي
          </InternalLink>
          {" "}
          في التعرف على الظروف الاقتصادية التي قد تؤثر في حركة السوق، خصوصاً خلال صدور البيانات والأخبار المهمة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          TECHNICAL INDICATORS
      ===================================================== */}

      <ArticleSection
        id="hammer-indicators"
        eyebrow="دمج أدوات التحليل"
        title="استخدام شمعة المطرقة مع المؤشرات الفنية"
      >

        <Paragraph>
          يمكن تحليل المطرقة إلى جانب مؤشرات الزخم والاتجاه والتقلبات. ويهدف الدمج إلى فهم جوانب مختلفة من حركة السعر، وليس جمع مجموعة من الإشارات وافتراض أنها تضمن نجاح النموذج.
        </Paragraph>

        <Panel
          title="مؤشرات وأدوات مكملة لشمعة المطرقة"
          icon={<Activity size={21} />}
        >

          <DataTable
            minWidth={450}
            headers={[
              "المؤشر أو الأداة",
              "وظيفته",
              "علاقته بالمطرقة",
            ]}
            rows={[
              [
                "RSI",
                "قياس الزخم",
                "دراسة تغير قوة الهبوط",
              ],
              [
                <InternalLink
                  href={LINKS.macd}
                >
                  MACD
                </InternalLink>,
                "الاتجاه والزخم",
                "متابعة تغير الزخم",
              ],
              [
                <InternalLink
                  href={LINKS.atr}
                >
                  ATR
                </InternalLink>,
                "قياس التقلبات",
                "تقييم نطاق حركة الشمعة",
              ],
              [
                <InternalLink
                  href={LINKS.divergence}
                >
                  الدايفرجنس
                </InternalLink>,
                "مقارنة السعر والمؤشر",
                "دراسة ضعف الاتجاه",
              ],
              [
                "المتوسطات المتحركة",
                "قراءة الاتجاه",
                "تحديد السياق السعري",
              ],
              [
                <InternalLink
                  href={LINKS.fibonacci}
                >
                  فيبوناتشي
                </InternalLink>,
                "تحديد مستويات محتملة",
                "دراسة مناطق الدعم والتصحيح",
              ],
            ]}
          />

        </Panel>

        <SubHeading>
          شمعة المطرقة والدايفرجنس الإيجابي
        </SubHeading>

        <Paragraph>
          قد يتزامن ظهور المطرقة مع تسجيل السعر قاعاً أدنى، بينما يسجل مؤشر الزخم قاعاً أعلى. ويعرف هذا الاختلاف باسم الدايفرجنس الإيجابي، وقد يعكس ضعفاً في الزخم الهابط.
        </Paragraph>

        <Paragraph>
          واجتماع النموذجين يوفر أكثر من عنصر لدراسة الحركة، لكنه لا يضمن انعكاسها. ويمكن الاطلاع على
          {" "}
          <InternalLink
            href={LINKS.divergence}
          >
            شرح الدايفرجنس في التداول
          </InternalLink>
          {" "}
          لفهم أنواع التباعد وشروط تفسيره.
        </Paragraph>

        <SubHeading>
          المطرقة ومؤشر ATR
        </SubHeading>

        <Paragraph>
          يساعد مؤشر ATR في مقارنة نطاق حركة المطرقة بمستوى التقلبات السائد في السوق. فقد تكون الشمعة كبيرة نتيجة ارتفاع التقلبات، دون أن يعني ذلك أن دلالتها الانعكاسية أقوى.
        </Paragraph>

        <Paragraph>
          كما يمكن متابعة
          {" "}
          <InternalLink
            href={
              LINKS.technicalAnalysis
            }
          >
            التحليل الفني للأسواق والعملات
          </InternalLink>
          {" "}
          لاستعراض قراءات المؤشرات والمستويات الفنية المتاحة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          TIMEFRAMES
      ===================================================== */}

      <ArticleSection
        id="hammer-timeframes"
        eyebrow="الأطر الزمنية"
        title="ما أفضل إطار زمني لشمعة المطرقة؟"
      >

        <Paragraph>
          يمكن أن تظهر المطرقة على الأطر الزمنية الصغيرة والكبيرة، من الدقيقة الواحدة إلى الإطار الأسبوعي. ولا يوجد إطار مثالي لجميع المتداولين، إذ يتغير اختيار الإطار بحسب أسلوب التداول والسوق وظروف السيولة.
        </Paragraph>

        <Panel
          title="شمعة المطرقة على الأطر الزمنية المختلفة"
          icon={<BarChart3 size={21} />}
        >

          <DataTable
            minWidth={440}
            headers={[
              "الإطار الزمني",
              "نوع التحليل",
              "أهم الاعتبارات",
            ]}
            rows={[
              [
                "دقيقة إلى 5 دقائق",
                "قصير جداً",
                "التقلبات اللحظية وتكاليف التداول",
              ],
              [
                "15 إلى 30 دقيقة",
                "التداول اليومي",
                "السيولة أثناء جلسة التداول",
              ],
              [
                "ساعة إلى 4 ساعات",
                "تحليل يومي ومتوسط",
                "الاتجاه والمستويات الفنية",
              ],
              [
                "الإطار اليومي",
                "تحليل متوسط الأجل",
                "الأخبار والفجوات السعرية",
              ],
              [
                "الإطار الأسبوعي",
                "الاتجاهات الواسعة",
                "مدة تكوّن النموذج ونطاق الحركة",
              ],
            ]}
          />

        </Panel>

        <Paragraph>
          قد تساعد الأطر الزمنية الكبيرة في تقليل أثر بعض التحركات اللحظية، لكن الشموع قد تمتلك نطاقات سعرية أوسع. ومن جهة أخرى تكون النماذج على الأطر الصغيرة أكثر حساسية للتكاليف وتغيرات السيولة.
        </Paragraph>

        <Paragraph>
          لذلك من المهم فهم
          {" "}
          <InternalLink
            href={LINKS.marketHours}
          >
            أوقات جلسات تداول الفوركس
          </InternalLink>
          {" "}
          وتأثير اختلاف النشاط والسيولة بين الفترات الزمنية.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SUCCESS RATE
      ===================================================== */}

      <ArticleSection
        id="hammer-success-rate"
        eyebrow="قياس فعالية النموذج"
        title="ما نسبة نجاح شمعة المطرقة؟"
      >

        <Paragraph>
          لا توجد نسبة نجاح ثابتة لشمعة المطرقة يمكن تعميمها على جميع الأسواق. فقد تختلف نتائج النموذج بصورة كبيرة بحسب السوق والإطار الزمني وتعريف المطرقة وقواعد التأكيد والدخول والخروج.
        </Paragraph>

        <Paragraph>
          كما أن تحديد نجاح النموذج من خلال ارتفاع السعر بعده فقط لا يكفي لقياس نجاح استراتيجية التداول، لأن الربحية تعتمد أيضاً على مقدار الربح والخسارة والتكاليف.
        </Paragraph>

        <Panel
          title="مثال افتراضي على تقييم استراتيجية"
          icon={<Scale size={22} />}
          footnote="مثال حسابي افتراضي وليس نتيجة اختبار تاريخي لشمعة المطرقة."
        >

          <DataTable
            minWidth={430}
            headers={[
              "العنصر",
              "الاستراتيجية الأولى",
              "الاستراتيجية الثانية",
            ]}
            rows={[
              [
                "عدد الصفقات",
                "100",
                "100",
              ],
              [
                "نسبة النجاح",
                "40%",
                "60%",
              ],
              [
                "متوسط ربح الصفقة",
                "100 دولار",
                "50 دولاراً",
              ],
              [
                "متوسط خسارة الصفقة",
                "50 دولاراً",
                "100 دولار",
              ],
              [
                "إجمالي الأرباح",
                <Positive>
                  4,000 دولار
                </Positive>,
                <Positive>
                  3,000 دولار
                </Positive>,
              ],
              [
                "إجمالي الخسائر",
                <Negative>
                  3,000 دولار
                </Negative>,
                <Negative>
                  4,000 دولار
                </Negative>,
              ],
              [
                "النتيجة قبل التكاليف",
                <Positive>
                  ربح 1,000 دولار
                </Positive>,
                <Negative>
                  خسارة 1,000 دولار
                </Negative>,
              ],
            ]}
          />

        </Panel>

        <Paragraph>
          يوضح المثال أن ارتفاع نسبة النجاح لا يضمن تحقيق ربح. ولتقييم المطرقة بطريقة موضوعية، يجب تحديد شروطها واختبارها على عينة كافية من البيانات مع احتساب السبريد والعمولات والانزلاق السعري.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SIMILAR PATTERNS
      ===================================================== */}

      <ArticleSection
        id="similar-patterns"
        eyebrow="تمييز نماذج الشموع"
        title="الفرق بين المطرقة والشموع اليابانية المشابهة"
      >

        <Paragraph>
          توجد عدة نماذج يابانية تتشابه مع المطرقة، ويمكن التفريق بينها من خلال موقع الجسم وطول الظلال والاتجاه السابق.
        </Paragraph>

        <SimilarPatterns />

        <SubHeading>
          الفرق بين المطرقة والمطرقة المقلوبة
        </SubHeading>

        <Paragraph>
          تمتلك المطرقة ظلاً سفلياً طويلاً وجسماً قرب الأعلى، بينما تمتلك المطرقة المقلوبة ظلاً علوياً طويلاً وجسماً قرب الأسفل. ويظهر كلا النموذجين تقليدياً بعد اتجاه هابط.
        </Paragraph>

        <SubHeading>
          الفرق بين المطرقة والرجل المشنوق
        </SubHeading>

        <Paragraph>
          يتشابه النموذجان في الشكل، لكن المطرقة تظهر بعد انخفاض الأسعار، بينما يظهر الرجل المشنوق بعد ارتفاعها. ويمثل الاتجاه السابق العامل الأساسي في التفريق بينهما.
        </Paragraph>

        <SubHeading>
          الفرق بين المطرقة ودوجي اليعسوب
        </SubHeading>

        <Paragraph>
          تمتلك المطرقة جسماً صغيراً واضحاً، بينما يتميز دوجي اليعسوب بتقارب سعري الافتتاح والإغلاق بصورة تجعل الجسم شبه معدوم. وقد تناولنا هذه الخصائص بالتفصيل في مقال
          {" "}
          <InternalLink href={LINKS.doji}>
            شرح شمعة الدوجي وأنواعها
          </InternalLink>.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          RISK MANAGEMENT
      ===================================================== */}

      <ArticleSection
        id="hammer-risk"
        eyebrow="حماية رأس المال"
        title="إدارة المخاطر عند التداول باستخدام المطرقة"
      >

        <Paragraph>
          قد تمتلك شمعة المطرقة ظلاً سفلياً طويلاً بدرجة تجعل المسافة بين سعر الدخول الافتراضي وأدنى الشمعة كبيرة، مما يؤثر مباشرة في حجم المخاطرة النقدية بحسب حجم المركز.
        </Paragraph>

        <Panel
          title="عناصر تقييم المخاطر"
          icon={<ShieldCheck size={22} />}
        >

          <div className="grid gap-2.5 md:grid-cols-2">

            {[
              {
                title:
                  "مستوى إبطال النموذج",
                text:
                  "تحديد المستوى الذي تصبح عنده الفكرة الانعكاسية غير صالحة وفق قواعد التحليل.",
              },
              {
                title:
                  "حجم المركز",
                text:
                  "احتساب الأثر النقدي للحركة السعرية ومسافة الوقف ومواصفات العقد.",
              },
              {
                title:
                  "العائد المحتمل",
                text:
                  "دراسة المسافة إلى الهدف مقارنة بالمسافة إلى مستوى الوقف.",
              },
              {
                title:
                  "تكاليف التنفيذ",
                text:
                  "احتساب السبريد والعمولات واحتمال تنفيذ الأوامر عند أسعار مختلفة.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >

                <div className="flex items-center gap-2 text-[14px] font-black text-[#102640]">

                  <ShieldCheck
                    size={19}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {item.title}

                </div>

                <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
                  {item.text}
                </div>

              </div>
            ))}

          </div>

        </Panel>

        <Paragraph>
          ويمكن أن تتأثر نتيجة التنفيذ بتغير
          {" "}
          <InternalLink href={LINKS.spread}>
            السبريد
          </InternalLink>
          {" "}
          أو حدوث
          {" "}
          <InternalLink
            href={LINKS.slippage}
          >
            انزلاق سعري
          </InternalLink>
          {" "}
          خصوصاً في فترات التقلبات المرتفعة.
        </Paragraph>

        <Paragraph>
          ولمعرفة كيفية احتساب التعرض المالي، يمكن مراجعة مقال
          {" "}
          <InternalLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال في الفوركس
          </InternalLink>
          {" "}
          والاستفادة من
          {" "}
          <InternalLink
            href={LINKS.riskCalculator}
          >
            حاسبة إدارة المخاطر
          </InternalLink>
          {" "}
          لإجراء الحسابات اللازمة وفق بيانات الصفقة الافتراضية.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          COMMON MISTAKES
      ===================================================== */}

      <ArticleSection
        id="hammer-mistakes"
        eyebrow="الأخطاء الشائعة"
        title="أخطاء يجب الانتباه إليها عند قراءة شمعة المطرقة"
      >

        <Paragraph>
          يرتبط عدد من أخطاء المبتدئين في التعامل مع المطرقة بتفسير الشمعة بعيداً عن السياق السعري أو توقع نتائج مؤكدة من نموذج واحد.
        </Paragraph>

        <div className="my-5 grid gap-2.5 md:grid-cols-2">

          {[
            {
              title:
                "تجاهل الاتجاه السابق",
              text:
                "قد لا يمثل شكل المطرقة نموذجاً انعكاسياً صاعداً عند ظهوره بعد ارتفاع.",
            },
            {
              title:
                "الاعتماد على اللون",
              text:
                "يمكن أن تكون المطرقة حمراء أو خضراء.",
            },
            {
              title:
                "قراءة الشمعة قبل الإغلاق",
              text:
                "قد يتغير شكل الجسم والظلال قبل اكتمال الفترة الزمنية.",
            },
            {
              title:
                "اعتبار كل ظل طويل مطرقة",
              text:
                "يجب دراسة نسبة الظل إلى الجسم وموقعه داخل نطاق الشمعة.",
            },
            {
              title:
                "تجاهل الإشارات الخاطئة",
              text:
                "قد يستمر الاتجاه الهابط رغم ظهور النموذج أو تأكيده.",
            },
            {
              title:
                "تجاهل المخاطر والتكاليف",
              text:
                "قد تكون الفكرة الفنية منطقية بينما يكون التعرض المالي مرتفعاً.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >

              <div className="flex items-center gap-2 text-[14px] font-black text-[#102640]">

                <XCircle
                  size={19}
                  className="shrink-0 text-red-500"
                />

                {item.title}

              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
                {item.text}
              </div>

            </div>
          ))}

        </div>

        <HammerChecklist />

      </ArticleSection>

      {/* =====================================================
          SUMMARY
      ===================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="الخلاصة"
        title="ماذا نستفيد من شمعة المطرقة في التداول؟"
      >

        <Paragraph>
          تعد شمعة المطرقة من أبسط نماذج الشموع اليابانية من حيث الشكل، لكنها تحتاج إلى فهم الاتجاه السابق وموقع ظهورها لتفسير دلالتها بصورة صحيحة.
        </Paragraph>

        <Paragraph>
          يتمثل جوهر النموذج في رفض الأسعار المنخفضة والتعافي قرب أعلى نطاق الشمعة بعد حركة هابطة. وقد يكون ذلك إشارة مبكرة إلى ضعف الضغط البيعي واحتمال انعكاس السعر.
        </Paragraph>

        <Paragraph>
          وتبقى المطرقة أداة مساعدة ضمن منظومة التحليل الفني، وليست استراتيجية تداول متكاملة بذاتها. إذ يعتمد تقييمها على التأكيد السعري والمستويات الفنية وإدارة المخاطر والاختبار الموضوعي لقواعد استخدامها.
        </Paragraph>

        <RelatedArticles />

        <SourcesPanel />

      </ArticleSection>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="أسئلة شائعة حول شمعة المطرقة في التداول"
      >

        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <Note title="إخلاء المسؤولية ومخاطر التداول">
          يقدم هذا المقال لأغراض تعليمية ومعلوماتية عامة، ولا يمثل توصية استثمارية بشراء أو بيع أي أصل مالي. جميع الرسوم والأمثلة الحسابية المعروضة افتراضية ومخصصة لشرح المفاهيم الفنية. لا تضمن نماذج الشموع اليابانية أو المؤشرات الفنية تحقيق الأرباح. ينطوي تداول الفوركس وعقود الفروقات والأدوات المالية باستخدام الرافعة المالية على مخاطر مرتفعة قد تؤدي إلى خسارة جزء من رأس المال أو كامله، وقد تتجاوز الخسائر الإيداع الأولي بحسب شروط الحساب والحماية التنظيمية المتاحة.
        </Note>

      </ArticleSection>

    </ArticleLayout>
  );
}