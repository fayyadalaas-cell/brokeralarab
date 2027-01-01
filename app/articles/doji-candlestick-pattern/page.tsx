import { createClient } from "@/lib/supabase/server";
import type { ReactNode } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  Activity,
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  BarChart3,
  Scale,
  Target,
  Clock3,
  BookOpen,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Layers3,
  Globe2,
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

const SLUG = "doji-candlestick-pattern";

const CATEGORY = "تعلم التداول";

const CATEGORY_HREF = "/learn-trading";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "شمعة الدوجي (Doji): أنواعها ودلالاتها في التداول",

  shortTitle: "شرح شمعة الدوجي",

  seoTitle: "شرح شمعة الدوجي وأنواعها في التداول",

  description:
    "تعرف على شمعة الدوجي Doji وأنواعها الخمسة وكيفية قراءتها في التحليل الفني، ودلالتها بعد الصعود والهبوط وعند الدعم والمقاومة، مع رسوم بيانية وأمثلة عملية للمبتدئين.",

  subcategory: CATEGORY,

  articleType: "الشموع اليابانية والتحليل الفني",

  author: "فريق تحرير بروكر العرب",

  published: "2027-01-01",

  modified: "2027-01-01",

  heroAlt:
    "شرح شمعة الدوجي اليابانية وأنواعها ودلالاتها على الرسوم البيانية في التحليل الفني",

  heroCaption:
    "تتكون شمعة الدوجي عندما يكون سعر افتتاح الفترة قريباً جداً من سعر إغلاقها، وقد تعكس حالة من التردد وعدم حسم الاتجاه.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: "/learn-trading",

  technical: "/articles/what-is-technical-analysis",

  divergence: "/articles/divergence-in-trading",

  headShoulders: "/articles/head-and-shoulders-pattern",

  fibonacci: "/articles/fibonacci-trading-levels",

  macd: "/articles/macd-indicator",

  atr: "/articles/atr-indicator",

  gaps: "/articles/price-gaps-trading",

  risk: "/articles/forex-risk-money-management",

  slippage: "/articles/forex-slippage",

  spread: "/articles/fixed-vs-variable-spread",

  leverage: "/articles/high-leverage-trading-risks",

  fundamental: "/articles/what-is-fundamental-analysis",

  economicCalendar: "/tools/economic-calendar",

  technicalSnapshot: "/technical-analysis",

  eurusd: "/articles/how-to-trade-eurusd",

  supplyDemand: "/strategies/supply-and-demand",

  strategies: "/strategies",

  riskCalculator: "/tools/risk-calculator",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "CME Group – أساسيات التحليل الفني والرسوم البيانية",

    url:
      "https://www.cmegroup.com/education/courses/trading-and-analysis/technical-analysis",
  },
  {
    title:
      "Fidelity – التعرف على النماذج الفنية وأنماط الشموع اليابانية",

    url:
      "https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/learning-center/Idenitfying-Chart-Patterns.pdf",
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
    "شمعة الدوجي",
    "الشموع اليابانية",
    "Doji",
    "التحليل الفني",
    "النماذج الفنية",
    "حركة السعر",
    "الدعم والمقاومة",
  ],

  keywords: [
    "شمعة الدوجي",
    "شرح شمعة الدوجي",
    "أنواع شمعة الدوجي",
    "شمعة الدوجي في التداول",
    "شمعة الدوجي بعد الصعود",
    "شمعة الدوجي بعد الهبوط",
    "شمعة الدوجي الانعكاسية",
    "شمعة دوجي اليعسوب",
    "شمعة دوجي شاهد القبر",
    "الدوجي طويلة الساقين",
    "الفرق بين الدوجي والمطرقة",
    "تداول شمعة الدوجي",
    "Doji Candlestick",
    "Doji Candlestick Pattern",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Doji Candlestick Pattern",
    },
    {
      "@type": "Thing",
      name: "Japanese Candlesticks",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Price Action",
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
    id: "what-is-doji",
    label: "ما هي شمعة الدوجي؟",
  },
  {
    id: "doji-formation",
    label: "كيف تتكون شمعة الدوجي؟",
  },
  {
    id: "doji-types",
    label: "أنواع شمعة الدوجي",
  },
  {
    id: "doji-uptrend",
    label: "الدوجي بعد الاتجاه الصاعد",
  },
  {
    id: "doji-downtrend",
    label: "الدوجي بعد الاتجاه الهابط",
  },
  {
    id: "doji-sideways",
    label: "الدوجي في الاتجاه العرضي",
  },
  {
    id: "support-resistance",
    label: "الدوجي عند الدعم والمقاومة",
  },
  {
    id: "candle-comparison",
    label: "الفرق بين الدوجي والمطرقة والمغزل",
  },
  {
    id: "confirmation",
    label: "تأكيد إشارة شمعة الدوجي",
  },
  {
    id: "timeframes",
    label: "الأطر الزمنية المناسبة",
  },
  {
    id: "indicators",
    label: "دمج الدوجي مع المؤشرات الفنية",
  },
  {
    id: "practical-example",
    label: "مثال حسابي وتطبيقي",
  },
  {
    id: "common-mistakes",
    label: "الأخطاء الشائعة",
  },
  {
    id: "conclusion",
    label: "الخلاصة",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   SHARED DESIGN COMPONENTS
========================================================= */

function ArticleLink({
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

function NumberValue({
  children,
  color = "navy",
}: {
  children: ReactNode;
  color?: "navy" | "green" | "red" | "blue";
}) {
  const colors = {
    navy: "text-[#102747]",
    green: "text-emerald-700",
    red: "text-red-600",
    blue: "text-[#176ac8]",
  };

  return (
    <bdi
      dir="ltr"
      className={`inline-block whitespace-nowrap font-black tabular-nums ${colors[color]}`}
    >
      {children}
    </bdi>
  );
}

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <div className="min-w-0 text-sm font-black leading-6 text-white sm:text-[17px]">
          {title}
        </div>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-xs leading-6 text-slate-600 sm:px-5 sm:text-[13px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

function BulletList({
  items,
}: {
  items: ReactNode[];
}) {
  return (
    <ul className="!my-4 !list-none space-y-3 !p-0">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-2.5 text-sm leading-7 text-slate-700 sm:text-[15px]"
        >
          <CheckCircle2
            size={17}
            className="mt-1.5 shrink-0 text-[#176ac8]"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* =========================================================
   RESPONSIVE TABLE
========================================================= */

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="hidden overflow-x-auto md:block">
        <table
          dir="rtl"
          className="!m-0 w-full border-collapse text-[14px] leading-7 lg:text-[15px]"
        >
          <thead>
            <tr className="bg-[#e8eef6]">
              {headers.map((header, index) => (
                <th
                  key={index}
                  scope="col"
                  className={`border-b border-slate-200 px-4 py-4 font-black text-[#102747] ${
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
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`border-b border-slate-200 px-4 py-4 align-middle ${
                      cellIndex === 0
                        ? "text-right font-bold text-[#102747]"
                        : "text-center text-slate-700"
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

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`p-3.5 ${
              rowIndex % 2 === 0
                ? "bg-white"
                : "bg-slate-50"
            }`}
          >
            <div className="mb-2.5 text-sm font-black text-[#102747]">
              {row[0]}
            </div>

            <div className="grid gap-2">
              {row.slice(1).map((cell, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-3"
                >
                  <span className="w-[40%] shrink-0 text-[12px] font-semibold leading-6 text-slate-500">
                    {headers[index + 1]}
                  </span>

                  <div className="min-w-0 flex-1 text-left text-[13px] leading-6 text-slate-700">
                    {cell}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   CANDLESTICK DATA TYPES
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type CandleChartProps = {
  candles: Candle[];
  highlightIndex?: number;
  level?: number;
  levelType?: "support" | "resistance";
  label: string;
};

/* =========================================================
   REUSABLE ARTICLE CANDLESTICK CHART
========================================================= */

function CandleChart({
  candles,
  highlightIndex,
  level,
  levelType,
  label,
}: CandleChartProps) {
  const width = 480;

  const height = 235;

  const left = 24;

  const right = 456;

  const top = 22;

  const bottom = 213;

  const highest = Math.max(
    ...candles.map((candle) => candle.high),
    ...(level !== undefined ? [level] : [])
  );

  const lowest = Math.min(
    ...candles.map((candle) => candle.low),
    ...(level !== undefined ? [level] : [])
  );

  const range = Math.max(highest - lowest, 1);

  const max = highest + range * 0.12;

  const min = lowest - range * 0.12;

  const y = (value: number) =>
    bottom -
    ((value - min) / (max - min)) *
      (bottom - top);

  const step = (right - left) / candles.length;

  const candleWidth = Math.min(
    step * 0.52,
    20
  );

  const levelColor =
    levelType === "support"
      ? "#059669"
      : "#dc2626";

  return (
    <svg
  direction="ltr"
  viewBox={`0 0 ${width} ${height}`}
      className="block h-auto w-full"
      role="img"
      aria-label={label}
    >
      <rect
        x="1"
        y="1"
        width="478"
        height="233"
        rx="12"
        fill="#f4f7fa"
        stroke="#e2e8f0"
      />

      {[28, 73, 118, 163, 208].map((line) => (
        <line
          key={line}
          x1="12"
          x2="468"
          y1={line}
          y2={line}
          stroke="#dce5ed"
          strokeWidth="1"
        />
      ))}

      {highlightIndex !== undefined && (
        <rect
          x={left + step * highlightIndex}
          y="12"
          width={step}
          height="210"
          rx="6"
          fill="#f5e5b7"
          opacity="0.8"
          stroke="#d0a64b"
          strokeDasharray="5 4"
        />
      )}

      {level !== undefined && (
        <line
          x1="12"
          x2="468"
          y1={y(level)}
          y2={y(level)}
          stroke={levelColor}
          strokeWidth="2"
          strokeDasharray="7 5"
        />
      )}

      {candles.map((candle, index) => {
        const x = left + step * (index + 0.5);

        const isDoji =
          candle.open === candle.close;

        const color = isDoji
          ? "#b48a35"
          : candle.close > candle.open
            ? "#059669"
            : "#dc2626";

        const bodyTop = Math.min(
          y(candle.open),
          y(candle.close)
        );

        const bodyHeight = Math.max(
          Math.abs(
            y(candle.open) - y(candle.close)
          ),
          3
        );

        return (
          <g key={index}>
            <line
              x1={x}
              x2={x}
              y1={y(candle.high)}
              y2={y(candle.low)}
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
            />

            <rect
              x={x - candleWidth / 2}
              y={
                isDoji
                  ? y(candle.open) - 1.5
                  : bodyTop
              }
              width={candleWidth}
              height={bodyHeight}
              rx="1.5"
              fill={color}
            />
          </g>
        );
      })}
    </svg>
  );
}

/* =========================================================
   CANDLESTICK CHART LEGEND
========================================================= */

function ChartLegend({
  levelType,
}: {
  levelType?: "support" | "resistance";
}) {
  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-semibold text-slate-600 sm:text-xs">
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
        شمعة صاعدة
      </span>

      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-sm bg-red-600" />
        شمعة هابطة
      </span>

      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-sm bg-[#b48a35]" />
        شمعة الدوجي
      </span>

      {levelType && (
        <span className="flex items-center gap-1.5">
          <span
            className={`w-5 border-t-2 border-dashed ${
              levelType === "support"
                ? "border-emerald-600"
                : "border-red-600"
            }`}
          />

          {levelType === "support"
            ? "مستوى الدعم"
            : "مستوى المقاومة"}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   DOJI QUICK OVERVIEW
========================================================= */

function DojiOverview() {
  const items = [
    {
      title: "عدد الشموع",
      value: "1",
      description: "نمط يتكون من شمعة واحدة",
      icon: ChartCandlestick,
    },
    {
      title: "الأنواع الرئيسية",
      value: "5",
      description: "أشكال مختلفة للدوجي",
      icon: Layers3,
    },
    {
      title: "الدلالة الأساسية",
      value: "التردد",
      description: "عدم حسم الاتجاه",
      icon: Scale,
    },
    {
      title: "قوة الإشارة",
      value: "السياق",
      description: "تعتمد على موقع الشمعة",
      icon: Target,
    },
  ];

  return (
    <Panel
      title="شمعة الدوجي في لمحة"
      icon={<ChartCandlestick size={22} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
            >
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
                <Icon size={21} />
              </div>

              <div className="text-[12px] font-semibold text-slate-500 sm:text-sm">
                {item.title}
              </div>

              <div className="my-2 text-xl font-black text-[#102747] sm:text-2xl">
                {item.value}
              </div>

              <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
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
   DOJI ANATOMY
========================================================= */

function DojiAnatomy() {
  return (
    <Panel
      title="الأجزاء الرئيسية لشمعة الدوجي"
      icon={<ChartCandlestick size={22} />}
    >
      <div className="grid items-center gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <svg
            viewBox="0 0 300 250"
            direction="ltr"
            className="mx-auto block h-auto w-full max-w-[350px]"
            role="img"
            aria-label="شمعة دوجي تتكون من ظل علوي وظل سفلي وجسم أفقي صغير يمثل تقارب الافتتاح والإغلاق"
          >
            <rect
              x="1"
              y="1"
              width="298"
              height="248"
              rx="10"
              fill="#f4f7fa"
            />

            <line
              x1="150"
              x2="150"
              y1="25"
              y2="225"
              stroke="#102747"
              strokeWidth="5"
              strokeLinecap="round"
            />

            <rect
              x="106"
              y="122"
              width="88"
              height="7"
              rx="2"
              fill="#b48a35"
            />

            {[
              { y: 25, n: "1", color: "#176ac8" },
              { y: 125, n: "2", color: "#b48a35" },
              { y: 225, n: "3", color: "#176ac8" },
            ].map((item) => (
              <g key={item.n}>
                <line
                  x1="160"
                  x2="252"
                  y1={item.y}
                  y2={item.y}
                  stroke={item.color}
                  strokeDasharray="5 4"
                  strokeWidth="1.5"
                />

                <circle
                  cx="267"
                  cy={item.y}
                  r="14"
                  fill={item.color}
                />

                <text
                  x="267"
                  y={item.y + 5}
                  textAnchor="middle"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                  direction="ltr"
                >
                  {item.n}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="space-y-3">
          {[
            {
              number: 1,
              title: "أعلى سعر",
              english: "High",
              description:
                "أعلى مستوى وصل إليه السعر خلال الفترة الزمنية للشمعة.",
            },
            {
              number: 2,
              title: "الافتتاح والإغلاق",
              english: "Open & Close",
              description:
                "المستويان متساويان أو متقاربان جداً، لذلك يكون جسم الشمعة صغيراً.",
            },
            {
              number: 3,
              title: "أدنى سعر",
              english: "Low",
              description:
                "أدنى مستوى وصل إليه السعر قبل انتهاء الفترة الزمنية.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black text-white ${
                  item.number === 2
                    ? "bg-[#b48a35]"
                    : "bg-[#176ac8]"
                }`}
              >
                {item.number}
              </div>

              <div className="min-w-0 flex-1">
                <div className="font-black text-[#102747]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-right text-[11px] font-semibold text-slate-500"
                >
                  {item.english}
                </div>

                <div className="mt-1.5 text-[13px] leading-6 text-slate-700 sm:text-sm">
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HOW A DOJI FORMS
========================================================= */

function DojiFormation() {
  return (
    <Panel
      title="كيف تتكون شمعة الدوجي خلال الفترة الزمنية؟"
      icon={<Activity size={22} />}
      footnote="مسار افتراضي للسعر أثناء تكوّن الشمعة. لا يمكن معرفة ترتيب التحركات الداخلية من شكل الشمعة النهائي وحده."
    >
      <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
        <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
          <svg
            viewBox="0 0 480 220"
            className="block h-auto w-full"
            direction="ltr"
            role="img"
            aria-label="سعر يتحرك صعوداً ثم هبوطاً ويعود إلى مستوى الافتتاح"
          >
            <rect
              x="1"
              y="1"
              width="478"
              height="218"
              rx="10"
              fill="#f4f7fa"
            />

            {[30, 70, 110, 150, 190].map((line) => (
              <line
                key={line}
                x1="15"
                x2="465"
                y1={line}
                y2={line}
                stroke="#dce5ed"
              />
            ))}

            <line
              x1="20"
              x2="460"
              y1="110"
              y2="110"
              stroke="#b48a35"
              strokeWidth="2"
              strokeDasharray="6 5"
            />

            <polyline
              points="25,110 65,80 100,40 140,58 180,95 220,145 265,185 310,159 350,128 405,98 455,110"
              fill="none"
              stroke="#176ac8"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle
              cx="25"
              cy="110"
              r="5"
              fill="#b48a35"
            />

            <circle
              cx="455"
              cy="110"
              r="5"
              fill="#b48a35"
            />
          </svg>

          <div className="mt-3 flex items-center justify-between gap-3 text-xs font-black text-[#102747] sm:text-sm">
            <span>الإغلاق</span>

            <span className="text-[#b48a35]">
              نفس المستوى تقريباً
            </span>

            <span>الافتتاح</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <svg
            viewBox="0 0 160 180"
            className="mx-auto block h-[155px] w-auto sm:h-[180px]"
            role="img"
            aria-label="شمعة الدوجي الناتجة عن الحركة السعرية"
          >
            <line
              x1="80"
              x2="80"
              y1="15"
              y2="165"
              stroke="#102747"
              strokeWidth="4"
            />

            <rect
              x="47"
              y="87"
              width="66"
              height="6"
              fill="#b48a35"
              rx="2"
            />
          </svg>

          <div className="mt-3 text-sm font-black text-[#102747]">
            الشمعة عند الإغلاق
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FIVE DOJI PATTERNS
========================================================= */

const DOJI_TYPES = [
  {
    id: "standard",

    name: "الدوجي القياسية",

    english: "Standard Doji",

    upper: 52,

    lower: 52,

    body: 90,

    description:
      "يتقارب سعر الافتتاح مع الإغلاق، مع وجود ظل علوي وظل سفلي متوسطين في الطول.",

    meaning:
      "عدم حسم الاتجاه عند نهاية الفترة.",

    context:
      "تزداد أهميتها المحتملة بعد حركة اتجاهية واضحة أو بالقرب من مستوى فني مهم.",
  },
  {
    id: "long-legged",

    name: "الدوجي طويلة الساقين",

    english: "Long-Legged Doji",

    upper: 74,

    lower: 74,

    body: 90,

    description:
      "تتميز بظلال علوية وسفلية طويلة وجسم صغير جداً أو شبه معدوم.",

    meaning:
      "تقلب سعري واسع دون حسم واضح عند الإغلاق.",

    context:
      "قد تظهر أثناء ارتفاع التقلبات أو عقب حركة قوية أو صدور أخبار اقتصادية.",
  },
  {
    id: "dragonfly",

    name: "دوجي اليعسوب",

    english: "Dragonfly Doji",

    upper: 0,

    lower: 125,

    body: 31,

    description:
      "يقترب الافتتاح والإغلاق من أعلى سعر للشمعة، مع ظل سفلي طويل وغياب الظل العلوي أو صغره.",

    meaning:
      "تراجع السعر ثم تعافيه نحو مستوى الافتتاح.",

    context:
      "قد تحمل دلالة إيجابية بعد اتجاه هابط أو عند الدعم، إذا دعمتها حركة السعر التالية.",
  },
  {
    id: "gravestone",

    name: "دوجي شاهد القبر",

    english: "Gravestone Doji",

    upper: 125,

    lower: 0,

    body: 156,

    description:
      "يقترب الافتتاح والإغلاق من أدنى سعر للشمعة، مع ظل علوي طويل وغياب الظل السفلي أو صغره.",

    meaning:
      "ارتفاع السعر ثم تراجعه نحو مستوى الافتتاح.",

    context:
      "قد تشير إلى رفض الأسعار المرتفعة عند المقاومة أو بعد اتجاه صاعد.",
  },
  {
    id: "four-price",

    name: "دوجي الأسعار الأربعة",

    english: "Four-Price Doji",

    upper: 0,

    lower: 0,

    body: 90,

    description:
      "تتطابق أسعار الافتتاح والإغلاق وأعلى سعر وأدنى سعر في الفترة.",

    meaning:
      "عدم تسجيل تغير سعري خلال الفترة.",

    context:
      "قد تظهر في الأسواق ضعيفة النشاط أو الفترات شديدة الانخفاض في التقلبات.",
  },
];

/* =========================================================
   DOJI TYPES VISUAL CARDS
========================================================= */

function DojiTypes() {
  return (
    <Panel
      title="الأنواع الخمسة لشمعة الدوجي"
      icon={<Layers3 size={22} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {DOJI_TYPES.map((item) => (
          <div
            key={item.id}
            className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid sm:row-span-5 sm:[grid-template-rows:subgrid]"
          >
            <div className="border-b border-slate-100 p-3 text-center">
              <div className="text-[14px] font-black leading-6 text-[#102747]">
                {item.name}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-500">
                {item.english}
              </div>
            </div>

            <div className="p-3 sm:contents">
              <div className="rounded-lg bg-[#f4f7fa] sm:mx-3">
                <svg
                  viewBox="0 0 150 180"
                  className="mx-auto block h-[145px] w-auto sm:h-[160px]"
                  role="img"
                  aria-label={item.name}
                >
                  <line
                    x1="75"
                    x2="75"
                    y1={item.body - item.upper}
                    y2={item.body + item.lower}
                    stroke="#102747"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  <rect
                    x="43"
                    y={item.body - 3}
                    width="64"
                    height="6"
                    rx="2"
                    fill="#b48a35"
                  />
                </svg>
              </div>

              <div className="mt-3 text-[13px] leading-7 text-slate-700 sm:mt-0 sm:px-3">
                {item.description}
              </div>

              <div className="mt-3 rounded-lg bg-blue-50 p-3 sm:mt-0 sm:mx-3">
                <div className="text-[11px] font-black text-[#176ac8]">
                  الدلالة
                </div>

                <div className="mt-1 text-xs leading-6 text-[#102747]">
                  {item.meaning}
                </div>
              </div>

              <div className="mt-3 text-xs leading-6 text-slate-500 sm:mt-0 sm:px-3 sm:pb-3">
                {item.context}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   DOJI TYPES COMPARISON TABLE
========================================================= */

function DojiTypesTable() {
  return (
    <Panel
      title="جدول مقارنة أنواع شموع الدوجي"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "النوع",
          "الظل العلوي",
          "الظل السفلي",
          "الدلالة المحتملة",
        ]}
        rows={[
          [
            "القياسية",
            "متوسط عادةً",
            "متوسط عادةً",
            "تردد وعدم حسم",
          ],
          [
            "طويلة الساقين",
            "طويل",
            "طويل",
            "تقلب مرتفع وتردد",
          ],
          [
            "اليعسوب",
            "صغير أو معدوم",
            "طويل",
            "رفض أسعار منخفضة",
          ],
          [
            "شاهد القبر",
            "طويل",
            "صغير أو معدوم",
            "رفض أسعار مرتفعة",
          ],
          [
            "الأسعار الأربعة",
            "معدوم",
            "معدوم",
            "عدم تسجيل حركة سعرية",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   ILLUSTRATIVE CANDLESTICK DATA
========================================================= */

const BEARISH_REVERSAL: Candle[] = [
  { open: 20, high: 29, low: 17, close: 25 },
  { open: 25, high: 36, low: 22, close: 33 },
  { open: 33, high: 46, low: 30, close: 42 },
  { open: 41, high: 56, low: 38, close: 52 },
  { open: 51, high: 66, low: 48, close: 62 },
  { open: 62, high: 77, low: 56, close: 62 },
  { open: 60, high: 63, low: 44, close: 47 },
  { open: 48, high: 51, low: 36, close: 39 },
  { open: 40, high: 43, low: 26, close: 30 },
  { open: 30, high: 34, low: 20, close: 24 },
];

const BULLISH_REVERSAL: Candle[] = [
  { open: 82, high: 85, low: 70, close: 74 },
  { open: 74, high: 77, low: 60, close: 64 },
  { open: 64, high: 68, low: 48, close: 52 },
  { open: 52, high: 55, low: 37, close: 40 },
  { open: 40, high: 43, low: 25, close: 29 },
  { open: 29, high: 33, low: 10, close: 29 },
  { open: 30, high: 47, low: 27, close: 44 },
  { open: 44, high: 59, low: 41, close: 55 },
  { open: 55, high: 69, low: 52, close: 66 },
  { open: 66, high: 82, low: 63, close: 78 },
];

const SIDEWAYS_MARKET: Candle[] = [
  { open: 40, high: 60, low: 30, close: 55 },
  { open: 55, high: 66, low: 39, close: 44 },
  { open: 44, high: 58, low: 31, close: 53 },
  { open: 53, high: 67, low: 40, close: 45 },
  { open: 45, high: 59, low: 33, close: 50 },
  { open: 50, high: 66, low: 34, close: 50 },
  { open: 50, high: 62, low: 35, close: 39 },
  { open: 39, high: 58, low: 30, close: 55 },
  { open: 55, high: 67, low: 41, close: 47 },
  { open: 47, high: 61, low: 36, close: 54 },
];

const BULLISH_CONTINUATION: Candle[] = [
  { open: 20, high: 30, low: 17, close: 27 },
  { open: 27, high: 39, low: 24, close: 36 },
  { open: 36, high: 47, low: 31, close: 44 },
  { open: 44, high: 57, low: 41, close: 54 },
  { open: 54, high: 66, low: 50, close: 63 },
  { open: 63, high: 70, low: 58, close: 63 },
  { open: 63, high: 78, low: 60, close: 75 },
  { open: 75, high: 89, low: 71, close: 86 },
  { open: 86, high: 99, low: 83, close: 94 },
  { open: 94, high: 109, low: 90, close: 105 },
];

/* =========================================================
   SCENARIO CHART CARD
========================================================= */

function ScenarioChart({
  title,
  candles,
  description,
  positive,
  level,
  levelType,
}: {
  title: string;
  candles: Candle[];
  description: string;
  positive?: boolean;
  level?: number;
  levelType?: "support" | "resistance";
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        {positive === undefined ? (
          <Activity
            size={20}
            className="shrink-0 text-[#176ac8]"
          />
        ) : positive ? (
          <TrendingUp
            size={20}
            className="shrink-0 text-emerald-600"
          />
        ) : (
          <TrendingDown
            size={20}
            className="shrink-0 text-red-600"
          />
        )}

        <div className="text-sm font-black leading-6 text-[#102747] sm:text-base">
          {title}
        </div>
      </div>

      <CandleChart
        candles={candles}
        highlightIndex={5}
        level={level}
        levelType={levelType}
        label={title}
      />

      <ChartLegend levelType={levelType} />

      <p className="!mb-0 !mt-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
        {description}
      </p>
    </div>
  );
}

/* =========================================================
   DOJI AFTER AN UPTREND
========================================================= */

function UptrendExample() {
  return (
    <Panel
      title="مثال على شمعة الدوجي بعد اتجاه صاعد"
      icon={<TrendingDown size={22} />}
      footnote="رسم تعليمي افتراضي يوضح أحد السيناريوهات المحتملة، وليس حركة سعرية تاريخية."
    >
      <ScenarioChart
        title="صعود ثم دوجي ثم انعكاس هابط محتمل"
        candles={BEARISH_REVERSAL}
        positive={false}
        description="يظهر تردد بعد سلسلة من الشموع الصاعدة، ثم تتراجع الأسعار وتغلق الشمعة التالية أسفل أدنى سعر للدوجي، مما يدعم تفسير ضعف الاتجاه الصاعد في هذا المثال."
      />

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["قبل الدوجي", "اتجاه صاعد"],
          ["الدوجي", "عدم حسم"],
          ["بعد الدوجي", "تراجع السعر"],
        ].map(([title, value]) => (
          <div
            key={title}
            className="rounded-lg border border-slate-200 bg-white p-3 text-center"
          >
            <div className="text-[11px] text-slate-500">
              {title}
            </div>

            <div className="mt-1 text-[12px] font-black text-[#102747] sm:text-sm">
              {value}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   DOJI AFTER A DOWNTREND
========================================================= */

function DowntrendExample() {
  return (
    <Panel
      title="مثال على شمعة الدوجي بعد اتجاه هابط"
      icon={<TrendingUp size={22} />}
      footnote="مثال افتراضي. لا يمثل ظهور شمعة الدوجي وحده تأكيداً على حدوث انعكاس صاعد."
    >
      <ScenarioChart
        title="هبوط ثم دوجي ثم انعكاس صاعد محتمل"
        candles={BULLISH_REVERSAL}
        positive={true}
        description="بعد اتجاه هابط واضح، ينخفض السعر أثناء تكوّن الدوجي ثم يعود قرب مستوى الافتتاح. ويعقب ذلك ارتفاع وإغلاق أعلى قمة الدوجي في هذا السيناريو."
      />

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["قبل الدوجي", "اتجاه هابط"],
          ["الدوجي", "رفض الهبوط"],
          ["بعد الدوجي", "تعافي السعر"],
        ].map(([title, value]) => (
          <div
            key={title}
            className="rounded-lg border border-slate-200 bg-white p-3 text-center"
          >
            <div className="text-[11px] text-slate-500">
              {title}
            </div>

            <div className="mt-1 text-[12px] font-black text-[#102747] sm:text-sm">
              {value}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   DOJI IN A SIDEWAYS MARKET
========================================================= */

function SidewaysExample() {
  return (
    <Panel
      title="ظهور الدوجي وسط حركة سعرية عرضية"
      icon={<Activity size={22} />}
      footnote="رسم توضيحي افتراضي. لا تعني الدوجي وسط نطاق سعري حدوث اختراق أو انعكاس بالضرورة."
    >
      <ScenarioChart
        title="شمعة الدوجي دون اتجاه واضح"
        candles={SIDEWAYS_MARKET}
        description="تتحرك الأسعار داخل نطاق محدود، وتظهر الدوجي في منتصف النطاق دون أن تتبعها حركة اتجاهية واضحة. هنا تعكس الشمعة استمرار حالة عدم الحسم."
      />
    </Panel>
  );
}

/* =========================================================
   SUPPORT AND RESISTANCE EXAMPLES
========================================================= */

function SupportResistanceExamples() {
  return (
    <Panel
      title="شمعة الدوجي عند مستويات الدعم والمقاومة"
      icon={<Target size={22} />}
      footnote="الخطوط المتقطعة تمثل مستويات فنية افتراضية لأغراض الشرح."
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <ScenarioChart
          title="دوجي عند مستوى الدعم"
          candles={BULLISH_REVERSAL}
          positive={true}
          level={12}
          levelType="support"
          description="يتراجع السعر إلى منطقة الدعم قبل أن يتعافى عند الإغلاق. وقد تعزز الحركة التالية فرضية رفض الأسعار المنخفضة."
        />

        <ScenarioChart
          title="دوجي عند مستوى المقاومة"
          candles={BEARISH_REVERSAL}
          positive={false}
          level={75}
          levelType="resistance"
          description="يختبر السعر منطقة المقاومة ثم يغلق قريباً من افتتاح الشمعة. وقد تشير الحركة اللاحقة الهابطة إلى ضعف قدرة المشترين على الاستمرار."
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   CANDLESTICK COMPARISON
========================================================= */

function CandleComparison() {
  const examples = [
    {
      name: "شمعة الدوجي",

      english: "Doji",

      top: 20,

      bottom: 155,

      bodyTop: 85,

      bodyHeight: 5,

      color: "#b48a35",

      description:
        "جسم شبه معدوم نتيجة التقارب الشديد بين الافتتاح والإغلاق.",
    },
    {
      name: "شمعة المطرقة",

      english: "Hammer",

      top: 25,

      bottom: 155,

      bodyTop: 28,

      bodyHeight: 28,

      color: "#059669",

      description:
        "جسم حقيقي صغير قرب أعلى الشمعة وظل سفلي طويل.",
    },
    {
      name: "شمعة المغزل",

      english: "Spinning Top",

      top: 20,

      bottom: 155,

      bodyTop: 70,

      bodyHeight: 28,

      color: "#176ac8",

      description:
        "جسم حقيقي صغير لكنه أكبر نسبياً من جسم الدوجي، مع ظلال على الجانبين.",
    },
  ];

  return (
    <Panel
      title="مقارنة الدوجي والمطرقة والمغزل"
      icon={<Scale size={22} />}
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {examples.map((item) => (
          <div
            key={item.name}
            className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-5"
          >
            <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-base">
              {item.name}
            </div>

            <div className="text-[10px] text-slate-500 sm:text-xs">
              {item.english}
            </div>

            <div className="my-3 rounded-lg bg-[#f4f7fa]">
              <svg
                viewBox="0 0 120 175"
                className="mx-auto block h-auto w-full max-w-[110px] sm:max-w-[140px]"
                role="img"
                aria-label={item.name}
              >
                <line
                  x1="60"
                  x2="60"
                  y1={item.top}
                  y2={item.bottom}
                  stroke={item.color}
                  strokeWidth="3"
                />

                <rect
                  x="37"
                  y={item.bodyTop}
                  width="46"
                  height={item.bodyHeight}
                  rx="2"
                  fill={item.color}
                />
              </svg>
            </div>

            <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CONFIRMATION AND FAILED REVERSAL
========================================================= */

function ConfirmationExamples() {
  return (
    <Panel
      title="الفرق بين انعكاس الاتجاه واستمرار الاتجاه بعد الدوجي"
      icon={<ChartCandlestick size={22} />}
      footnote="كلا المثالين افتراضي. حتى شمعة التأكيد لا تضمن استمرار الحركة في الاتجاه المتوقع."
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <ScenarioChart
          title="حالة تدعم فرضية الانعكاس الهابط"
          candles={BEARISH_REVERSAL}
          positive={false}
          description="يتراجع السعر بعد الدوجي، وتدعم الشمعة التالية احتمال ضعف الاتجاه الصاعد."
        />

        <ScenarioChart
          title="حالة استمرار الاتجاه الصاعد"
          candles={BULLISH_CONTINUATION}
          positive={true}
          description="تظهر الدوجي بعد صعود، لكن السعر يتجاوز قمتها ويواصل الارتفاع. لم تتحول حالة التردد هنا إلى انعكاس هابط."
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   TIMEFRAME TABLE
========================================================= */

function TimeframesTable() {
  return (
    <Panel
      title="تفسير شمعة الدوجي على الأطر الزمنية المختلفة"
      icon={<Clock3 size={22} />}
    >
      <DataTable
        headers={[
          "الإطار الزمني",
          "ما الذي تمثله الشمعة؟",
          "ملاحظات",
        ]}
        rows={[
          [
            <NumberValue>M1–M5</NumberValue>,
            "دقيقة إلى خمس دقائق",
            "قد تتأثر بضوضاء السوق",
          ],
          [
            <NumberValue>M15–M30</NumberValue>,
            "15 إلى 30 دقيقة",
            "متابعة التغيرات قصيرة الأجل",
          ],
          [
            <NumberValue>H1–H4</NumberValue>,
            "ساعة إلى أربع ساعات",
            "سياق سعري أوسع",
          ],
          [
            <NumberValue>D1</NumberValue>,
            "يوم تداول",
            "تلخص حركة يوم كامل",
          ],
          [
            <NumberValue>W1</NumberValue>,
            "أسبوع تداول",
            "تعكس إطاراً زمنياً طويل الأجل",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   TECHNICAL INDICATOR COMBINATIONS
========================================================= */

function IndicatorCards() {
  const items = [
    {
      title: "مؤشر القوة النسبية RSI",

      purpose: "الزخم",

      text:
        "يساعد على تقييم قوة الحركة السعرية السابقة وملاحظة حالات ضعف الزخم، لكنه لا يؤكد الانعكاس بمفرده.",

      icon: Activity,

      href: LINKS.divergence,

      linkLabel: "شرح الدايفرجنس",
    },
    {
      title: "مؤشر MACD",

      purpose: "الاتجاه والزخم",

      text:
        "يمكن أن يوفر سياقاً إضافياً بشأن تغير اتجاه الزخم حول موقع شمعة الدوجي.",

      icon: BarChart3,

      href: LINKS.macd,

      linkLabel: "شرح مؤشر MACD",
    },
    {
      title: "مؤشر ATR",

      purpose: "التقلبات السعرية",

      text:
        "يساعد في مقارنة مدى شمعة الدوجي بالتقلب المعتاد، دون تقديم اتجاه صاعد أو هابط بمفرده.",

      icon: TrendingUp,

      href: LINKS.atr,

      linkLabel: "شرح مؤشر ATR",
    },
    {
      title: "مستويات فيبوناتشي",

      purpose: "المستويات الفنية",

      text:
        "تساعد على دراسة موقع الدوجي بالنسبة إلى مستويات التصحيح المحتملة ضمن الاتجاه.",

      icon: Layers3,

      href: LINKS.fibonacci,

      linkLabel: "شرح مستويات فيبوناتشي",
    },
  ];

  return (
    <Panel
      title="أدوات فنية تساعد على تفسير شمعة الدوجي"
      icon={<BarChart3 size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8]">
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-black leading-6 text-[#102747]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-xs text-slate-500">
                    {item.purpose}
                  </div>
                </div>
              </div>

              <p className="!my-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
                {item.text}
              </p>

              <ArticleLink href={item.href}>
                {item.linkLabel}
              </ArticleLink>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRACTICAL OHLC EXAMPLE
========================================================= */

function PracticalExample() {
  const opening = 1.085;

  const closing = 1.0851;

  const highest = 1.087;

  const lowest = 1.083;

  const body = Math.abs(closing - opening);

  const range = highest - lowest;

  const bodyRatio = (body / range) * 100;

  const values = [
    {
      label: "سعر الافتتاح",
      value: opening.toFixed(4),
    },
    {
      label: "أعلى سعر",
      value: highest.toFixed(4),
    },
    {
      label: "أدنى سعر",
      value: lowest.toFixed(4),
    },
    {
      label: "سعر الإغلاق",
      value: closing.toFixed(4),
    },
  ];

  return (
    <Panel
      title="مثال حسابي على شمعة دوجي في زوج EUR/USD"
      icon={<ChartCandlestick size={22} />}
      footnote="جميع الأسعار افتراضية لأغراض الشرح، ولا تمثل صفقة فعلية أو توصية تداول."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {values.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-4 text-center"
          >
            <div className="text-xs font-semibold text-slate-500 sm:text-sm">
              {item.label}
            </div>

            <div className="mt-2 text-lg sm:text-xl">
              <NumberValue>
                {item.value}
              </NumberValue>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <div className="text-sm font-bold text-[#102747]">
            حجم جسم الشمعة
          </div>

          <div className="mt-3 text-2xl">
            <NumberValue color="blue">
              {(body * 10000).toFixed(0)}
            </NumberValue>
          </div>

          <div className="mt-1 text-xs text-slate-500">
            نقطة Pip
          </div>

          <div className="mt-3 text-xs leading-6 text-slate-600">
            الفرق المطلق بين سعر الإغلاق والافتتاح
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <div className="text-sm font-bold text-[#102747]">
            المدى الكامل للشمعة
          </div>

          <div className="mt-3 text-2xl">
            <NumberValue>
              {(range * 10000).toFixed(0)}
            </NumberValue>
          </div>

          <div className="mt-1 text-xs text-slate-500">
            نقطة Pip
          </div>

          <div className="mt-3 text-xs leading-6 text-slate-600">
            الفرق بين أعلى سعر وأدنى سعر
          </div>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
          <div className="text-sm font-bold text-[#102747]">
            نسبة الجسم إلى المدى
          </div>

          <div className="mt-3 text-2xl">
            <NumberValue color="blue">
              {bodyRatio.toFixed(1)}%
            </NumberValue>
          </div>

          <div className="mt-3 text-xs leading-6 text-slate-600">
            حجم الجسم ÷ المدى الكامل × 100
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between gap-2 text-sm font-black text-[#102747]">
          <span>جسم الشمعة مقارنة بمداها</span>

          <NumberValue color="blue">
            {bodyRatio.toFixed(1)}%
          </NumberValue>
        </div>

        <div
          dir="ltr"
          className="mt-4 flex h-5 overflow-hidden rounded-lg bg-slate-200"
        >
          <div
            className="bg-[#b48a35]"
            style={{
              width: `${bodyRatio}%`,
            }}
          />

          <div
            className="flex-1 bg-[#b7c9dc]"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#b48a35]" />
            جسم الشمعة
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#b7c9dc]" />
            بقية المدى السعري
          </span>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMON MISTAKES
========================================================= */

function CommonMistakes() {
  const mistakes = [
    {
      title: "اعتبار كل دوجي إشارة انعكاس",

      description:
        "قد تظهر الدوجي خلال توقف مؤقت يعقبه استمرار الاتجاه السابق.",
    },
    {
      title: "قراءة الشمعة قبل إغلاقها",

      description:
        "قد تبدو الشمعة مثل الدوجي أثناء تكوّنها ثم يتغير شكلها قبل انتهاء الفترة.",
    },
    {
      title: "تجاهل الاتجاه السابق",

      description:
        "يختلف تفسير الدوجي بعد صعود قوي عن تفسيرها في سوق عرضي.",
    },
    {
      title: "تجاهل الدعم والمقاومة",

      description:
        "قد يكون موقع الشمعة بالنسبة إلى المستويات الفنية أهم من شكلها.",
    },
    {
      title: "الاعتماد على لون الدوجي",

      description:
        "الاختلاف الطفيف بين الافتتاح والإغلاق لا يحدد وحده الاتجاه المستقبلي.",
    },
    {
      title: "تجاهل تكاليف التداول والمخاطر",

      description:
        "قد تؤثر فروق الأسعار والانزلاق والرافعة المالية على النتائج حتى عند صحة قراءة النموذج.",
    },
  ];

  return (
    <Panel
      title="أخطاء شائعة في تفسير شمعة الدوجي"
      icon={<AlertTriangle size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {mistakes.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                size={18}
                className="mt-1 shrink-0 text-amber-600"
              />

              <div className="text-sm font-black leading-7 text-[#102747]">
                {item.title}
              </div>
            </div>

            <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED RESOURCES
========================================================= */

function RelatedResources() {
  const resources = [
    {
      title: "ما هو التحليل الفني؟",
      href: LINKS.technical,
    },
    {
      title: "شرح الدايفرجنس في التداول",
      href: LINKS.divergence,
    },
    {
      title: "نموذج الرأس والكتفين",
      href: LINKS.headShoulders,
    },
    {
      title: "شرح مؤشر MACD",
      href: LINKS.macd,
    },
    {
      title: "شرح مؤشر ATR",
      href: LINKS.atr,
    },
    {
      title: "مستويات فيبوناتشي",
      href: LINKS.fibonacci,
    },
    {
      title: "الفجوات السعرية في التداول",
      href: LINKS.gaps,
    },
    {
      title: "إدارة المخاطر ورأس المال",
      href: LINKS.risk,
    },
  ];

  return (
    <Panel
      title="مقالات مرتبطة بالشموع اليابانية والتحليل الفني"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {resources.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-[13px] font-bold leading-6 !text-[#102747] !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:text-sm"
          >
            {item.title}

            <ArrowLeft
              size={16}
              className="shrink-0 text-[#176ac8]"
            />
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
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-[13px] font-semibold leading-6 !text-[#176ac8] !no-underline hover:border-blue-300 sm:text-sm"
          >
            {source.title}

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
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQS = [
  {
    question: "ما هي شمعة الدوجي في التداول؟",

    answer:
      "هي إحدى الشموع اليابانية التي يتساوى أو يتقارب فيها سعر الافتتاح مع سعر الإغلاق، مما يجعل جسمها صغيراً جداً أو شبه معدوم. وقد تعكس حالة من عدم حسم الاتجاه خلال الفترة الزمنية.",
  },
  {
    question: "هل شمعة الدوجي صاعدة أم هابطة؟",

    answer:
      "تعد شمعة الدوجي محايدة في حد ذاتها، ولا تحدد اتجاه الحركة القادمة. ويتوقف تفسيرها على الاتجاه السابق وموقعها والمعلومات التي تقدمها الشموع اللاحقة.",
  },
  {
    question: "ماذا تعني شمعة الدوجي بعد صعود قوي؟",

    answer:
      "قد تشير إلى توقف الزخم الصاعد أو حالة تردد بعد ارتفاع السعر، لكنها لا تؤكد الانعكاس الهابط. وقد يستأنف السعر صعوده بعد فترة التردد.",
  },
  {
    question: "ماذا تعني شمعة الدوجي بعد اتجاه هابط؟",

    answer:
      "قد تعكس تراجع قدرة البائعين على مواصلة الهبوط، خصوصاً قرب مستوى دعم مهم. وتظل الحركة السعرية اللاحقة ضرورية لتقييم هذا التفسير.",
  },
  {
    question: "ما أنواع شمعة الدوجي؟",

    answer:
      "من أشهر أنواعها الدوجي القياسية، والدوجي طويلة الساقين، ودوجي اليعسوب، ودوجي شاهد القبر، ودوجي الأسعار الأربعة.",
  },
  {
    question: "ما الفرق بين شمعة الدوجي والمطرقة؟",

    answer:
      "تتميز الدوجي بجسم شبه معدوم، بينما تحتوي المطرقة على جسم حقيقي صغير قرب أعلى الشمعة وظل سفلي طويل. وقد يتشابه شكل المطرقة مع دوجي اليعسوب عندما يكون الجسم صغيراً جداً.",
  },
  {
    question: "هل شمعة الدوجي الخضراء أقوى من الحمراء؟",

    answer:
      "لا يحدد لون الدوجي قوتها أو اتجاهها المستقبلي. فاللون يعتمد عادة على الفرق الطفيف بين الافتتاح والإغلاق، بينما تتأثر دلالتها بالسياق السعري وطول الظلال.",
  },
  {
    question: "ما أفضل إطار زمني لشمعة الدوجي؟",

    answer:
      "لا يوجد إطار زمني أفضل لجميع الحالات. تظهر شمعة الدوجي على مختلف الأطر الزمنية، ويعتمد تفسيرها على طبيعة السوق والاستراتيجية والتقلبات والسياق الفني.",
  },
  {
    question: "كم تبلغ نسبة نجاح شمعة الدوجي؟",

    answer:
      "لا توجد نسبة نجاح عالمية ثابتة لشمعة الدوجي. تختلف نتائج اختبارها حسب تعريف النموذج والسوق والإطار الزمني وشروط التأكيد والتكاليف وفترة البيانات المستخدمة.",
  },
  {
    question: "هل يمكن التداول بالاعتماد على الدوجي وحدها؟",

    answer:
      "لا توفر شمعة الدوجي وحدها معلومات كافية لضمان تحديد الاتجاه المستقبلي. ويساعد تحليل الاتجاه والمستويات الفنية وحركة السعر اللاحقة على فهم دلالتها وحدودها بصورة أفضل.",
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
   MAIN ARTICLE PAGE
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
      .eq("slug", "xs")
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
    broker.name_en || broker.name || "XS";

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
              className="!m-0 !block !h-[60px] !w-[104px] !max-w-full !rounded-none object-contain md:!h-[76px] md:!w-[145px] lg:!w-[160px]"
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

export default async function DojiCandlestickArabicPage() {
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
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={
        <>
          <ArticleStructuredData config={ARTICLE_SEO} />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(FAQ_SCHEMA).replace(
                /</g,
                "\\u003c"
              ),
            }}
          />
        </>
      }
      introduction={
        <>
          <Paragraph>
            تعد{" "}
            <Strong>شمعة الدوجي (Doji)</Strong>{" "}
            من أشهر أشكال الشموع اليابانية
            المستخدمة في التحليل الفني، وتتميز
            بجسم صغير جداً نتيجة تقارب سعر
            الافتتاح مع سعر الإغلاق خلال
            الفترة الزمنية للشمعة.
          </Paragraph>

          <Paragraph>
            وتكمن أهمية الدوجي في المعلومات
            التي تقدمها حول حركة الأسعار
            وقدرة المشترين والبائعين على
            حسم الاتجاه. فقد تظهر بعد صعود
            قوي أو هبوط واضح، كما يمكن أن
            تظهر أثناء تحرك السوق عرضياً.
          </Paragraph>

          <Paragraph>
            ومن الأخطاء الشائعة الاعتقاد بأن
            ظهور شمعة الدوجي يعني بالضرورة
            انعكاس الاتجاه. فهذه الشمعة لا
            تعطي إشارة صعود أو هبوط مؤكدة،
            وإنما تعتمد دلالتها على موقعها
            والسياق الفني المحيط بها.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نتعرف على أنواع شمعة الدوجي
            وكيفية تكونها وقراءتها على
            الرسوم البيانية، مع أمثلة عملية
            توضح الحالات التي قد تدعم فيها
            احتمال الانعكاس أو استمرار الاتجاه.
          </Paragraph>

          <DojiOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-doji"
        eyebrow="أساسيات الشموع اليابانية"
        title="ما هي شمعة الدوجي (Doji)؟"
      >
        <Paragraph>
          شمعة الدوجي هي نمط من أنماط
          الشموع اليابانية يتكون عندما
          يكون سعر افتتاح الفترة مساوياً
          أو قريباً جداً من سعر إغلاقها،
          مقارنة بالمدى السعري الكامل
          الذي سجلته الشمعة.
        </Paragraph>

        <Paragraph>
          وقد يتحرك السعر صعوداً وهبوطاً
          خلال الفترة، لكنه يعود بالقرب
          من المستوى الذي بدأ عنده قبل
          انتهاء الشمعة.
        </Paragraph>

        <DojiAnatomy />

        <Paragraph>
          ويختلف شكل الدوجي بحسب طول
          الظلال العلوية والسفلية وموقع
          الافتتاح والإغلاق داخل المدى
          السعري للشمعة.
        </Paragraph>

        <Note
          title="هل يجب أن يتساوى الافتتاح والإغلاق تماماً؟"
          tone="blue"
        >
          ليس بالضرورة. قد يصنف المحللون
          الشمعة باعتبارها دوجي عندما يكون
          حجم جسمها صغيراً جداً مقارنة
          بمداها الكامل. ولا توجد نسبة
          رقمية موحدة يعتمدها جميع المتداولين
          وبرامج التحليل الفني.
        </Note>

        <Paragraph>
          وتعد معرفة كيفية قراءة الشموع
          اليابانية جزءاً أساسياً من{" "}
          <ArticleLink href={LINKS.technical}>
            التحليل الفني في التداول
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="doji-formation"
        eyebrow="سلوك حركة السعر"
        title="كيف تتكون شمعة الدوجي وماذا تعني؟"
      >
        <Paragraph>
          لفهم الدوجي، يمكن تصور فترة
          تداول بدأ فيها السعر عند مستوى
          معين، ثم ارتفع بفعل الطلب، قبل
          أن يتراجع نتيجة تغير حركة السوق،
          ويغلق بالقرب من نقطة البداية.
        </Paragraph>

        <DojiFormation />

        <Paragraph>
          ورغم أن الفرق بين الافتتاح
          والإغلاق صغير جداً، فقد تكون
          الحركة السعرية خلال الفترة واسعة.
          لذلك لا يعني جسم الدوجي الصغير
          دائماً أن السوق كان هادئاً.
        </Paragraph>

        <Paragraph>
          ويعكس شكلها عدم تحقيق تغير
          صافٍ كبير بين بداية الفترة
          ونهايتها، وقد يشير ذلك إلى
          التردد أو رفض بعض المستويات
          السعرية. لكنه لا يثبت أن أحجام
          الشراء والبيع كانت متساوية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="doji-types"
        eyebrow="أشكال شموع الدوجي"
        title="ما أنواع شمعة الدوجي في التداول؟"
      >
        <Paragraph>
          تتشابه أنواع الدوجي في صغر الجسم
          الحقيقي للشمعة، لكنها تختلف من
          حيث طول الظلال وموقع الافتتاح
          والإغلاق، وهو ما يمنح كل شكل
          دلالة فنية محتملة مختلفة.
        </Paragraph>

        <DojiTypes />

        <SubHeading>
          1. شمعة الدوجي القياسية
        </SubHeading>

        <Paragraph>
          وهي الشكل التقليدي للدوجي،
          حيث يظهر جسم صغير مع ظلال
          على الجانبين. وقد تعبر عن
          توقف مؤقت في الحركة الاتجاهية
          أو استمرار حالة التردد.
        </Paragraph>

        <SubHeading>
          2. الدوجي طويلة الساقين
        </SubHeading>

        <Paragraph>
          يشير طول الظلال في هذا النوع
          إلى تسجيل تحركات سعرية واسعة
          في الاتجاهين، رغم عودة السعر
          بالقرب من الافتتاح عند الإغلاق.
          وقد تظهر خلال فترات التقلب
          المرتفع.
        </Paragraph>

        <SubHeading>
          3. دوجي اليعسوب (Dragonfly Doji)
        </SubHeading>

        <Paragraph>
          تشبه هذه الشمعة حرف T، وتتميز
          بظل سفلي طويل وافتتاح وإغلاق
          قريبين من أعلى مستوى للفترة.
          وتوضح أن السعر سجل مستويات
          منخفضة قبل أن يتعافى.
        </Paragraph>

        <Paragraph>
          وقد تكون ذات أهمية خاصة بعد
          اتجاه هابط أو عند مستوى دعم،
          دون أن يكون شكلها ضماناً
          على بدء الصعود.
        </Paragraph>

        <SubHeading>
          4. دوجي شاهد القبر (Gravestone Doji)
        </SubHeading>

        <Paragraph>
          تشبه حرف T المقلوب، حيث يظهر
          ظل علوي طويل مع افتتاح وإغلاق
          قريبين من أدنى مستوى للشمعة.
          وقد تعكس رفضاً للأسعار المرتفعة،
          خصوصاً بعد صعود أو بالقرب من
          مستوى مقاومة.
        </Paragraph>

        <SubHeading>
          5. دوجي الأسعار الأربعة
        </SubHeading>

        <Paragraph>
          تظهر عندما يكون سعر الافتتاح
          والإغلاق وأعلى سعر وأدنى سعر
          متطابقين، ولذلك تبدو على الرسم
          البياني كخط أفقي قصير.
        </Paragraph>

        <Paragraph>
          وقد تعكس ضعف النشاط أو عدم
          تسجيل تغير سعري خلال الفترة،
          ولا تحمل وحدها دلالة اتجاهية.
        </Paragraph>

        <DojiTypesTable />
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="doji-uptrend"
        eyebrow="شمعة الدوجي بعد الصعود"
        title="ماذا تعني شمعة الدوجي بعد اتجاه صاعد؟"
      >
        <Paragraph>
          عندما تظهر شمعة الدوجي بعد
          سلسلة من القمم والقيعان الصاعدة،
          فقد تعكس توقفاً مؤقتاً في تقدم
          السعر أو ضعفاً محتملاً في الزخم
          الذي كان يدعم الاتجاه.
        </Paragraph>

        <UptrendExample />

        <Paragraph>
          وتصبح دلالة الشمعة أكثر ارتباطاً
          بفرضية الانعكاس عندما تظهر قرب
          مستوى مقاومة واضح وتتبعها حركة
          تؤكد رفض الأسعار المرتفعة.
        </Paragraph>

        <Paragraph>
          لكن ظهور الدوجي في منتصف اتجاه
          صاعد لا يعني أن القمة قد تشكلت.
          فقد تستأنف الأسعار الارتفاع بعد
          فترة قصيرة من التردد.
        </Paragraph>

        <Paragraph>
          ويمكن استخدام مفهوم{" "}
          <ArticleLink href={LINKS.divergence}>
            الدايفرجنس
          </ArticleLink>{" "}
          لدراسة ما إذا كان الزخم يدعم
          استمرار الحركة السعرية أو يظهر
          مؤشرات على الضعف.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="doji-downtrend"
        eyebrow="شمعة الدوجي بعد الهبوط"
        title="ماذا تعني شمعة الدوجي بعد اتجاه هابط؟"
      >
        <Paragraph>
          قد تعكس الدوجي بعد اتجاه هابط
          واضح توقفاً في تقدم الأسعار
          نحو مستويات منخفضة، خصوصاً
          عندما يكون لها ظل سفلي طويل.
        </Paragraph>

        <DowntrendExample />

        <Paragraph>
          وتتمثل الفكرة في أن السعر سجل
          مستويات منخفضة خلال الفترة
          لكنه لم يحافظ على هذه المستويات
          حتى الإغلاق، وهو ما قد يعكس
          ضعفاً مؤقتاً في الضغط البيعي.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد يستمر الاتجاه
          الهابط إذا عجز السعر عن تجاوز
          المستويات الفنية القريبة، أو
          إذا استعادت الحركة البيعية قوتها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="doji-sideways"
        eyebrow="الأسواق العرضية"
        title="ما دلالة شمعة الدوجي في الاتجاه العرضي؟"
      >
        <Paragraph>
          يختلف تفسير الدوجي في السوق
          العرضي عن تفسيرها بعد اتجاه قوي.
          فعندما يتحرك السعر بين مستويين
          دون تسجيل اتجاه واضح، تكون
          حالات التردد جزءاً طبيعياً من
          سلوك السوق.
        </Paragraph>

        <SidewaysExample />

        <Paragraph>
          لذلك قد تكون الدوجي في منتصف
          النطاق السعري أقل فائدة في
          تحديد الحركة التالية من الدوجي
          التي تظهر عند منطقة دعم أو
          مقاومة بعد حركة اتجاهية واضحة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="support-resistance"
        eyebrow="المستويات الفنية"
        title="كيفية قراءة شمعة الدوجي عند الدعم والمقاومة"
      >
        <Paragraph>
          يمثل موقع شمعة الدوجي أحد أهم
          العوامل في تفسيرها. فقد يحمل
          الشكل نفسه دلالة مختلفة عندما
          يظهر عند قمة سعرية أو قاع
          أو منطقة دعم ومقاومة.
        </Paragraph>

        <SupportResistanceExamples />

        <Paragraph>
          ويمكن النظر إلى هذه الإشارات
          ضمن نطاق أوسع يشمل القمم
          والقيعان السابقة ومناطق{" "}
          <ArticleLink href={LINKS.supplyDemand}>
            العرض والطلب
          </ArticleLink>{" "}
          وليس بناءً على شمعة واحدة
          بمعزل عن حركة السعر المحيطة.
        </Paragraph>

        <Note
          title="المستويات الفنية ليست حواجز مضمونة"
          tone="blue"
        >
          قد يختبر السعر مستوى دعم أو
          مقاومة مرات متعددة قبل تجاوزه،
          ولذلك لا يكفي ظهور الدوجي عند
          المستوى لتأكيد انعكاس الاتجاه.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="candle-comparison"
        eyebrow="مقارنة الشموع اليابانية"
        title="الفرق بين شمعة الدوجي والمطرقة والمغزل"
      >
        <Paragraph>
          قد تتشابه بعض أشكال الشموع
          اليابانية، خصوصاً عندما تكون
          أجسامها صغيرة مقارنة بالظلال.
          ويعد التمييز بينها مفيداً لفهم
          طبيعة حركة السعر.
        </Paragraph>

        <CandleComparison />

        <Paragraph>
          يتمثل الفرق الأساسي في حجم
          الجسم الحقيقي وموقعه داخل
          المدى السعري. فشمعة الدوجي
          تتميز بجسم شبه معدوم، بينما
          تمتلك المطرقة والمغزل جسماً
          حقيقياً أكثر وضوحاً.
        </Paragraph>

        <Paragraph>
          وقد تصبح بعض الحالات الحدية
          متشابهة جداً، مثل المطرقة ذات
          الجسم شديد الصغر ودوجي اليعسوب.
          ولذلك قد تختلف طريقة تصنيفها
          بين أدوات التحليل الفني.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleFeaturedBroker broker={featuredArticleBroker} />

      <ArticleSection
        id="confirmation"
        eyebrow="إشارات التأكيد"
        title="كيف يتم تأكيد إشارة شمعة الدوجي؟"
      >
        <Paragraph>
          يقصد بتأكيد الإشارة دراسة حركة
          السعر التي تتطور بعد اكتمال
          الشمعة، لمعرفة ما إذا كانت
          تدعم فرضية الانعكاس أو استمرار
          الاتجاه السابق.
        </Paragraph>

        <ConfirmationExamples />

        <Paragraph>
          في المثال الأول، يدعم انخفاض
          السعر أسفل مدى الدوجي احتمال
          ضعف الاتجاه الصاعد. أما في
          المثال الثاني، فإن تجاوز السعر
          لقمة الدوجي واستمرار ارتفاعه
          يدعمان تفسير التوقف المؤقت.
        </Paragraph>

        <Paragraph>
          ويشبه ذلك أهمية التأكيد عند
          دراسة نماذج فنية أكبر، مثل{" "}
          <ArticleLink href={LINKS.headShoulders}>
            نموذج الرأس والكتفين
          </ArticleLink>
          ، مع اختلاف طبيعة النموذج
          وطريقة تكوّنه.
        </Paragraph>

        <Note
          title="هل شمعة التأكيد تضمن نجاح النموذج؟"
          tone="amber"
        >
          لا. تضيف حركة السعر اللاحقة
          معلومات إلى التحليل، لكنها
          لا تمنع حدوث اختراقات كاذبة
          أو انعكاسات مفاجئة أو تغيرات
          في ظروف السوق.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="timeframes"
        eyebrow="الأطر الزمنية"
        title="ما أفضل إطار زمني لقراءة شمعة الدوجي؟"
      >
        <Paragraph>
          يمكن أن تظهر شمعة الدوجي
          على جميع الأطر الزمنية، بدءاً
          من الرسوم البيانية قصيرة الأجل
          وحتى الرسوم اليومية والأسبوعية.
        </Paragraph>

        <TimeframesTable />

        <Paragraph>
          فالدوجي على إطار الدقيقة
          تختصر حركة دقيقة واحدة،
          بينما الدوجي اليومية تعكس
          العلاقة بين افتتاح يوم
          التداول وإغلاقه ومداه السعري.
        </Paragraph>

        <Paragraph>
          ولا يعني استخدام إطار زمني
          أكبر أن الإشارة ستنجح
          بالضرورة. وإنما يوفر كل
          إطار معلومات عن فترة
          زمنية مختلفة من حركة السوق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="indicators"
        eyebrow="أدوات التحليل الفني"
        title="دمج شمعة الدوجي مع المؤشرات الفنية"
      >
        <Paragraph>
          يمكن دراسة الدوجي إلى جانب
          أدوات التحليل الفني التي
          تقدم معلومات عن الاتجاه
          والزخم والتقلبات والمستويات
          السعرية.
        </Paragraph>

        <IndicatorCards />

        <Paragraph>
          ومن المهم التمييز بين وظائف
          هذه الأدوات. فمؤشر ATR يقيس
          التقلبات السعرية، بينما تساعد
          بعض مؤشرات الزخم على دراسة
          قوة الحركة واتجاهها.
        </Paragraph>

        <Paragraph>
          كما أن توافق عدة مؤشرات
          لا يعني وجود عدة إشارات
          مستقلة بالضرورة، إذ تعتمد
          مؤشرات فنية كثيرة على
          بيانات الأسعار نفسها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="practical-example"
        eyebrow="مثال عملي للمبتدئين"
        title="كيف نتعرف على شمعة الدوجي من أسعار الافتتاح والإغلاق؟"
      >
        <Paragraph>
          لنفترض أننا نتابع حركة زوج
          اليورو مقابل الدولار على
          الإطار الزمني للساعة، وسجلت
          إحدى الشموع أسعار الافتتاح
          والإغلاق والقمة والقاع الموضحة
          في المثال التالي.
        </Paragraph>

        <PracticalExample />

        <Paragraph>
          نجد أن حجم جسم الشمعة يبلغ
          نقطة واحدة، رغم أن مداها
          الكامل يبلغ 40 نقطة. وهذا
          يعني أن الجسم يمثل 2.5%
          فقط من المدى السعري، وهي
          صورة نموذجية لشمعة قريبة
          من الدوجي.
        </Paragraph>

        <Paragraph>
          لكن هذه الأرقام لا تخبرنا
          وحدها بما إذا كانت الشمعة
          التالية ستكون صاعدة أم هابطة،
          لأن فهم الاتجاه يتطلب دراسة
          السياق المحيط بها.
        </Paragraph>

        <Paragraph>
          ويمكن الاطلاع على دليل{" "}
          <ArticleLink href={LINKS.eurusd}>
            تداول اليورو مقابل الدولار
          </ArticleLink>{" "}
          لفهم خصائص الزوج وقيمة النقطة
          وتكاليف التداول.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="إدارة المخاطر"
        title="الأخطاء الشائعة عند تحليل شمعة الدوجي"
      >
        <CommonMistakes />

        <Paragraph>
          ومن المهم أيضاً الانتباه إلى
          ظروف السوق عند صدور الأخبار
          الاقتصادية، إذ قد تتشكل شموع
          ذات ظلال طويلة نتيجة التحركات
          السعرية السريعة.
        </Paragraph>

        <Paragraph>
          ويمكن متابعة مواعيد هذه
          الأحداث من خلال{" "}
          <ArticleLink href={LINKS.economicCalendar}>
            التقويم الاقتصادي
          </ArticleLink>{" "}
          وفهم آثارها ضمن دراسة{" "}
          <ArticleLink href={LINKS.fundamental}>
            التحليل الأساسي
          </ArticleLink>.
        </Paragraph>

        <Paragraph>
          كما قد يؤدي اتساع فروق الأسعار
          وحدوث{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>{" "}
          أو{" "}
          <ArticleLink href={LINKS.gaps}>
            الفجوات السعرية
          </ArticleLink>{" "}
          إلى اختلاف النتائج الفعلية
          عن السيناريو النظري على
          الرسم البياني.
        </Paragraph>

        <Paragraph>
          ولهذا تظل{" "}
          <ArticleLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال
          </ArticleLink>{" "}
          جزءاً مستقلاً عن عملية
          التعرف على الشموع والنماذج
          الفنية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة الدليل"
        title="الخلاصة: هل شمعة الدوجي إشارة انعكاس قوية؟"
      >
        <Paragraph>
          تمثل شمعة الدوجي أداة تساعد
          على فهم حركة السعر وحالات
          التردد وعدم حسم الاتجاه.
          لكنها ليست إشارة انعكاس
          مؤكدة، سواء ظهرت بعد صعود
          أو هبوط.
        </Paragraph>

        <Panel
          title="أهم ما يجب معرفته عن شمعة الدوجي"
          icon={<ShieldCheck size={22} />}
        >
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <BulletList
              items={[
                "تتكون الدوجي عندما يكون الافتتاح والإغلاق متقاربين جداً مقارنة بالمدى السعري.",
                "يختلف تفسيرها بحسب طول الظلال وموقع الجسم.",
                "قد تشير إلى التردد أو توقف مؤقت في الزخم.",
                "ظهورها عند الدعم أو المقاومة يوفر سياقاً فنياً إضافياً.",
                "قد يعقبها انعكاس الاتجاه أو استمراره.",
                "لا توجد نسبة نجاح ثابتة لجميع الأسواق والأطر الزمنية.",
              ]}
            />
          </div>
        </Panel>

        <Paragraph>
          وتزداد القيمة التعليمية
          للدوجي عند فهم السياق
          الذي تتكون فيه، بدلاً
          من الاعتماد على شكلها
          باعتباره إشارة مستقلة.
        </Paragraph>

        <RelatedResources />
      </ArticleSection>

      {/* =====================================================
          REFERENCES
      ===================================================== */}

      <SourcesPanel />

      {/* =====================================================
          FAQ SECTION
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وإجابات"
        title="الأسئلة الشائعة حول شمعة الدوجي"
      >
        <div className="space-y-3">
          {FAQS.map((item) => (
            <FAQItem
              key={item.question}
              question={item.question}
            >
              {item.answer}
            </FAQItem>
          ))}
        </div>

        <Note
          title="تنبيه بشأن مخاطر التداول"
          tone="amber"
        >
          يقدم هذا المقال معلومات
          تعليمية حول التحليل الفني
          والشموع اليابانية، ولا يتضمن
          توصيات بشراء أو بيع الأدوات
          المالية. جميع الرسوم والأمثلة
          السعرية افتراضية لأغراض الشرح.
          ينطوي تداول الفوركس وعقود
          الفروقات باستخدام الرافعة
          المالية على مخاطر مرتفعة،
          وقد يؤدي إلى خسارة جزء من
          رأس المال أو كامل رأس المال
          المستثمر، وقد تتجاوزه الخسائر
          بحسب الحماية التنظيمية وشروط
          الحساب.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}