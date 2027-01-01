import Link from "next/link";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  BarChart3,
  BookOpen,
  ChartCandlestick,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Globe2,
  Layers3,
  Scale,
  ShieldCheck,
  Star,
  Target,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  ArrowLeft,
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

const SLUG = "how-to-read-candlestick-charts";

const CATEGORY = "تعلم التداول";

const CATEGORY_HREF = "/learn-trading";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "كيف تقرأ الشموع اليابانية في التداول؟",

  shortTitle: "قراءة الشموع اليابانية",

  seoTitle: "كيف تقرأ الشموع اليابانية في التداول؟",

  description:
    "تعلم كيفية قراءة الشموع اليابانية من الصفر، وفهم جسم الشمعة وظلالها وألوانها والأطر الزمنية، مع شرح أهم النماذج وأمثلة عملية ورسوم توضيحية للمبتدئين.",

  subcategory: CATEGORY,

  articleType: "دليل التحليل الفني",

  author: "فريق بروكر العرب",

  published: "2027-01-01",

  modified: "2027-01-01",

  heroAlt:
    "رسم بياني للشموع اليابانية الصاعدة والهابطة يوضح حركة الأسعار في الأسواق المالية",

  heroCaption:
    "تختصر الشموع اليابانية أربعة أسعار لكل فترة زمنية، وتساعد المتداول على قراءة حركة السعر وفهم سلوك السوق.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: "/learn-trading",

  technical: "/articles/what-is-technical-analysis",

  fundamental: "/articles/what-is-fundamental-analysis",

  doji: "/articles/doji-candlestick-pattern",

  hammer: "/articles/hammer-candlestick-pattern",

  hangingMan: "/articles/hanging-man-candlestick-pattern",

  invertedHammer:
    "/articles/inverted-hammer-candlestick-pattern",

  shootingStar:
    "/articles/shooting-star-candlestick-pattern",

  divergence: "/articles/divergence-in-trading",

  headShoulders: "/articles/head-and-shoulders-pattern",

  fibonacci: "/articles/fibonacci-trading-levels",

  macd: "/articles/macd-indicator",

  atr: "/articles/atr-indicator",

  risk: "/articles/forex-risk-money-management",

  pip: "/articles/what-is-pip-in-forex",

  gaps: "/articles/price-gaps-trading",

  spread: "/articles/fixed-vs-variable-spread",

  slippage: "/articles/forex-slippage",

  leverage: "/articles/high-leverage-trading-risks",

  eurusd: "/articles/how-to-trade-eurusd",

  gold: "/articles/gold-trading-for-beginners",

  calendar: "/tools/economic-calendar",

  riskCalculator: "/tools/risk-calculator",

  pipCalculator: "/tools/pip-calculator",

  technicalSnapshot: "/technical-analysis",

  oneroyal: "/brokers/oneroyal",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "StockCharts ChartSchool – Introduction to Candlesticks",
    url:
      "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/introduction-to-candlesticks",
  },
  {
    title: "CME Group – Chart Types: Candlestick, Line and Bar",
    url:
      "https://www.cmegroup.com/education/courses/technical-analysis/chart-types-candlestick-line-bar",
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
    "الشموع اليابانية",
    "قراءة الشموع اليابانية",
    "نماذج الشموع اليابانية",
    "التحليل الفني",
    "حركة السعر",
    "تعلم التداول",
    "Candlestick Charts",
    "Price Action",
  ],

  keywords: [
    "كيف تقرأ الشموع اليابانية",
    "قراءة الشموع اليابانية في التداول",
    "شرح الشموع اليابانية للمبتدئين",
    "تعلم الشموع اليابانية",
    "ما هي الشموع اليابانية",
    "طريقة قراءة الشموع اليابانية",
    "أشكال الشموع اليابانية",
    "أنواع الشموع اليابانية",
    "تحليل الشموع اليابانية",
    "الشمعة الصاعدة والهابطة",
    "جسم الشمعة اليابانية",
    "ظلال الشموع اليابانية",
    "الشموع اليابانية في الفوركس",
    "الشموع اليابانية في الذهب",
    "نماذج الشموع الانعكاسية",
    "نماذج الشموع الاستمرارية",
    "قراءة الشارت للمبتدئين",
    "Japanese Candlesticks",
    "Candlestick Chart",
    "OHLC",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Japanese Candlesticks",
    },
    {
      "@type": "Thing",
      name: "Candlestick Charts",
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
      name: "Financial Markets",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
    },
  ],

  sources: SOURCES.map(({ title, url }) => ({
    title,
    url,
  })),
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-are-candlesticks",
    label: "ما هي الشموع اليابانية؟",
  },
  {
    id: "candlestick-anatomy",
    label: "مكونات الشمعة اليابانية",
  },
  {
    id: "bullish-bearish-candles",
    label: "الشمعة الصاعدة والهابطة",
  },
  {
    id: "body-and-wicks",
    label: "كيفية تفسير جسم الشمعة وظلالها",
  },
  {
    id: "candlestick-timeframes",
    label: "الشموع والأطر الزمنية",
  },
  {
    id: "how-to-read-candles",
    label: "كيفية قراءة الشموع خطوة بخطوة",
  },
  {
    id: "candlestick-patterns",
    label: "أهم نماذج الشموع اليابانية",
  },
  {
    id: "single-multiple-patterns",
    label: "النماذج الفردية والمركبة",
  },
  {
    id: "market-context",
    label: "قراءة الشموع ضمن اتجاه السوق",
  },
  {
    id: "practical-examples",
    label: "أمثلة عملية لقراءة الشموع",
  },
  {
    id: "chart-types",
    label: "الشموع مقارنة بأنواع الرسوم الأخرى",
  },
  {
    id: "limitations",
    label: "حدود تحليل الشموع اليابانية",
  },
  {
    id: "common-mistakes",
    label: "أخطاء قراءة الشموع",
  },
  {
    id: "practical-test",
    label: "اختبر فهمك للشموع اليابانية",
  },
  {
    id: "conclusion",
    label: "خلاصة قراءة الشموع اليابانية",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "ما هي الشموع اليابانية في التداول؟",
    answer:
      "الشموع اليابانية إحدى طرق التمثيل البياني للأسعار، وتعرض كل شمعة سعر الافتتاح والإغلاق وأعلى وأدنى سعر خلال فترة زمنية محددة، مثل خمس دقائق أو ساعة أو يوم تداول.",
  },
  {
    question: "كيف أقرأ الشموع اليابانية للمبتدئين؟",
    answer:
      "ابدأ بتحديد الإطار الزمني، ثم اقرأ لون الشمعة وموقع الافتتاح والإغلاق وطول الجسم والظلال العلوية والسفلية. بعد ذلك قارنها بالشموع السابقة وحدد موقعها بالنسبة إلى الاتجاه العام ومستويات الدعم والمقاومة.",
  },
  {
    question: "ما الفرق بين الشمعة الخضراء والحمراء؟",
    answer:
      "تكون الشمعة خضراء عادة عندما يكون سعر الإغلاق أعلى من سعر الافتتاح، وتكون حمراء عندما يكون الإغلاق أدنى من الافتتاح. ويمكن تغيير هذه الألوان من إعدادات منصة التداول.",
  },
  {
    question: "ماذا يعني الظل الطويل في الشموع اليابانية؟",
    answer:
      "يدل الظل الطويل على أن السعر وصل إلى مستوى بعيد نسبياً عن جسم الشمعة قبل أن يتراجع عنه. وقد يعكس رفضاً سعرياً أو تقلباً قوياً، لكن تفسيره يعتمد على موقع الشمعة والاتجاه المحيط بها.",
  },
  {
    question: "ما أفضل إطار زمني لقراءة الشموع اليابانية؟",
    answer:
      "لا يوجد إطار زمني مثالي لجميع المتداولين. تساعد الأطر الأكبر مثل الأربع ساعات واليومي على رؤية الاتجاه العام، بينما تظهر الأطر الأصغر تفاصيل الحركة قصيرة الأجل وقد تحتوي على قدر أكبر من التقلبات.",
  },
  {
    question: "هل الشموع اليابانية تتنبأ بحركة السوق؟",
    answer:
      "تعرض الشموع حركة السعر التي حدثت خلال فترة معينة. وقد تساعد نماذجها على تكوين توقعات احتمالية، لكنها لا تضمن اتجاه السعر مستقبلاً ولا تمنع ظهور إشارات خاطئة.",
  },
  {
    question: "ما الفرق بين شمعة المطرقة وشمعة الرجل المشنوق؟",
    answer:
      "يتشابه النموذجان في وجود جسم صغير قرب أعلى نطاق الشمعة وظل سفلي طويل. تظهر المطرقة بعد انخفاض سعري، بينما يظهر الرجل المشنوق بعد ارتفاع سعري، ولذلك تختلف دلالتهما الفنية المحتملة.",
  },
  {
    question: "هل تختلف الشموع اليابانية في الذهب عن الفوركس؟",
    answer:
      "تُقرأ الشموع بالطريقة الأساسية نفسها في الذهب والفوركس والأسهم، لكن تختلف طبيعة التقلبات وساعات التداول والسيولة وحجم الحركات السعرية بين الأسواق.",
  },
  {
    question: "هل يجب انتظار إغلاق الشمعة قبل تحليلها؟",
    answer:
      "تتغير بيانات الشمعة أثناء تكوّنها، وقد يختلف شكلها النهائي كثيراً عن شكلها قبل الإغلاق. لذلك يحتاج تقييم النماذج المعتمدة على الإغلاق إلى انتظار اكتمال الفترة الزمنية المعنية.",
  },
  {
    question: "هل يمكن الاعتماد على الشموع اليابانية وحدها؟",
    answer:
      "يمكن دراسة حركة السعر باستعمال الشموع، لكن الاعتماد على نموذج منفرد بمعزل عن الاتجاه ومستويات الأسعار والتقلبات وإدارة المخاطر قد يؤدي إلى استنتاجات غير دقيقة.",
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
   FEATURED BROKER DATA
========================================================= */

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker(): Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug,name,name_en,logo,rating,real_account_url"
      )
      .eq("slug", "oneroyal")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[Candlestick Featured Broker]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error("[Candlestick Featured Broker]", error);

    return null;
  }
}

function getSafeExternalUrl(
  value: string | null | undefined
): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    return url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

/* =========================================================
   COMMON ARTICLE COMPONENTS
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
    <div
      dir="rtl"
      className="my-5 overflow-hidden rounded-2xl border border-slate-200 bg-[#f4f7fa] sm:my-7"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3 sm:px-5 sm:py-4">
        <span className="flex shrink-0 items-center text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] !font-black !leading-6 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">{children}</div>

      {footnote && (
        <div className="border-t border-slate-200 px-3.5 py-2.5 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
          {footnote}
        </div>
      )}
    </div>
  );
}

function DataTable({
  headers,
  rows,
  minWidth = 480,
}: {
  headers: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table
        dir="rtl"
        className="!m-0 w-full border-collapse text-[12px] sm:text-sm"
        style={{ minWidth }}
      >
        <thead>
          <tr className="bg-[#e8eff7]">
            {headers.map((header, index) => (
              <th
                key={index}
                className={`border-b border-slate-200 px-3 py-3.5 font-black text-[#102747] ${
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
          {rows.map((row, index) => (
            <tr
              key={index}
              className="odd:bg-white even:bg-[#f8fafc]"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`border-b border-slate-200 px-3 py-3.5 leading-7 last:border-l-0 ${
                    columnIndex === 0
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
  );
}

function BulletList({
  items,
}: {
  items: ReactNode[];
}) {
  return (
    <div className="my-4 space-y-2.5">
      {items.map((item, index) => (
        <div
          key={index}
          className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-[#f8fafc] px-3 py-2.5"
        >
          <CheckCircle2
            size={16}
            className="mt-1 shrink-0 text-[#176ac8]"
          />

          <div className="text-[13px] leading-7 text-slate-700 sm:text-[15px]">
            {item}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   CANDLESTICK CHART COMPONENT
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type ChartLevel = {
  value: number;
  label: string;
  color: string;
};

function CandleChart({
  candles,
  label,
  highlightedIndex,
  levels = [],
}: {
  candles: Candle[];
  label: string;
  highlightedIndex?: number;
  levels?: ChartLevel[];
}) {
  const width = 380;

  const height = 220;

  const paddingX = 24;

  const paddingY = 22;

  const maximum = Math.max(
    ...candles.map((candle) => candle.high),
    ...levels.map((level) => level.value)
  );

  const minimum = Math.min(
    ...candles.map((candle) => candle.low),
    ...levels.map((level) => level.value)
  );

  const range = maximum - minimum || 1;

  const highest = maximum + range * 0.12;

  const lowest = minimum - range * 0.12;

  const translateY = (price: number) =>
    paddingY +
    ((highest - price) / (highest - lowest)) *
      (height - paddingY * 2);

  const spacing =
    (width - paddingX * 2) / candles.length;

  const bodyWidth = Math.min(
    24,
    Math.max(8, spacing * 0.55)
  );

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      direction="ltr"
      role="img"
      aria-label={label}
      className="block h-auto w-full rounded-lg"
    >
      <rect
        width={width}
        height={height}
        rx="10"
        fill="#f4f7fa"
      />

      {[44, 88, 132, 176].map((y) => (
        <line
          key={y}
          x1="12"
          y1={y}
          x2={width - 12}
          y2={y}
          stroke="#dce5ee"
          strokeWidth="1"
        />
      ))}

      {levels.map((level) => (
        <g key={`${level.label}-${level.value}`}>
          <line
            x1="12"
            y1={translateY(level.value)}
            x2={width - 12}
            y2={translateY(level.value)}
            stroke={level.color}
            strokeWidth="1.6"
            strokeDasharray="6 5"
          />

          <text
            x={width - 15}
            y={translateY(level.value) - 6}
            textAnchor="end"
            fontSize="10"
            fontWeight="700"
            fill={level.color}
          >
            {level.label}
          </text>
        </g>
      ))}

      {candles.map((candle, index) => {
        const x =
          paddingX + spacing * index + spacing / 2;

        const color =
          candle.close > candle.open
            ? "#059669"
            : candle.close < candle.open
              ? "#dc2626"
              : "#b4913e";

        const top = translateY(
          Math.max(candle.open, candle.close)
        );

        const bottom = translateY(
          Math.min(candle.open, candle.close)
        );

        const bodyHeight = Math.max(2.5, bottom - top);

        return (
          <g key={index}>
            {highlightedIndex === index && (
              <rect
                x={x - bodyWidth / 2 - 7}
                y={translateY(candle.high) - 7}
                width={bodyWidth + 14}
                height={
                  Math.max(
                    10,
                    translateY(candle.low) -
                      translateY(candle.high) +
                      14
                  )
                }
                rx="5"
                fill="#e1b95c"
                fillOpacity="0.09"
                stroke="#b4913e"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            )}

            <line
              x1={x}
              y1={translateY(candle.high)}
              x2={x}
              y2={translateY(candle.low)}
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
            />

            <rect
              x={x - bodyWidth / 2}
              y={top}
              width={bodyWidth}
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
   SINGLE CANDLE ILLUSTRATION
========================================================= */

function CandleIllustration({
  candle,
  label,
}: {
  candle: Candle;
  label: string;
}) {
  return (
    <CandleChart
      candles={[candle]}
      label={label}
    />
  );
}

/* =========================================================
   ARTICLE OVERVIEW
========================================================= */

function CandlestickOverview() {
  const cards = [
    {
      title: "الافتتاح",
      english: "Open",
      description: "السعر الأول خلال الفترة الزمنية.",
      color: "#176ac8",
    },
    {
      title: "أعلى سعر",
      english: "High",
      description: "أعلى مستوى وصل إليه السعر.",
      color: "#059669",
    },
    {
      title: "أدنى سعر",
      english: "Low",
      description: "أدنى مستوى وصل إليه السعر.",
      color: "#dc2626",
    },
    {
      title: "الإغلاق",
      english: "Close",
      description: "السعر الأخير عند انتهاء الفترة.",
      color: "#b4913e",
    },
  ];

  return (
    <Panel
      title="أربع معلومات تختصرها كل شمعة يابانية"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {cards.map((item) => (
          <div
            key={item.english}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              className="font-black text-[15px] sm:text-lg"
              style={{ color: item.color }}
            >
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[11px] font-semibold text-slate-500"
            >
              {item.english}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-xs">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CANDLESTICK ANATOMY
========================================================= */

function AnatomyDiagram({
  bullish,
}: {
  bullish: boolean;
}) {
  const color = bullish ? "#059669" : "#dc2626";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <div
        className={`mb-1 text-center text-[14px] font-black sm:text-base ${
          bullish ? "text-emerald-700" : "text-red-600"
        }`}
      >
        {bullish ? "شمعة صاعدة" : "شمعة هابطة"}
      </div>

      <div className="text-center text-[11px] text-slate-500">
        {bullish ? "Bullish Candle" : "Bearish Candle"}
      </div>

      <svg
        viewBox="0 0 320 250"
        direction="ltr"
        role="img"
        aria-label={
          bullish
            ? "مكونات الشمعة اليابانية الصاعدة"
            : "مكونات الشمعة اليابانية الهابطة"
        }
        className="mx-auto block h-auto w-full max-w-[350px]"
      >
        <line
          x1="155"
          y1="28"
          x2="155"
          y2="221"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
        />

        <rect
          x="127"
          y="75"
          width="56"
          height="100"
          rx="2"
          fill={color}
        />

        {[
          {
            y: 28,
            label: "أعلى سعر",
          },
          {
            y: 75,
            label: bullish ? "الإغلاق" : "الافتتاح",
          },
          {
            y: 175,
            label: bullish ? "الافتتاح" : "الإغلاق",
          },
          {
            y: 221,
            label: "أدنى سعر",
          },
        ].map((item) => (
          <g key={item.y}>
            <line
              x1="186"
              y1={item.y}
              x2="219"
              y2={item.y}
              stroke="#94a3b8"
              strokeDasharray="4 3"
            />

            <circle
              cx="219"
              cy={item.y}
              r="2.5"
              fill="#64748b"
            />

            <text
              x="305"
              y={item.y + 4}
              textAnchor="end"
              fontSize="13"
              fontWeight="700"
              fill="#102747"
            >
              {item.label}
            </text>
          </g>
        ))}

        <g fill="#64748b" fontSize="12">
          <path
            d="M112 50 H82"
            fill="none"
            stroke="#94a3b8"
            strokeDasharray="4 3"
          />

          <text
            x="76"
            y="46"
            textAnchor="end"
          >
            الظل العلوي
          </text>

          <path
            d="M127 125 H82"
            fill="none"
            stroke="#94a3b8"
            strokeDasharray="4 3"
          />

          <text
            x="76"
            y="129"
            textAnchor="end"
          >
            جسم الشمعة
          </text>

          <path
            d="M112 198 H82"
            fill="none"
            stroke="#94a3b8"
            strokeDasharray="4 3"
          />

          <text
            x="76"
            y="194"
            textAnchor="end"
          >
            الظل السفلي
          </text>
        </g>
      </svg>

      <div className="rounded-lg bg-[#f4f7fa] p-3 text-center text-[12px] leading-6 text-slate-700">
        {bullish
          ? "سعر الإغلاق أعلى من سعر الافتتاح."
          : "سعر الإغلاق أدنى من سعر الافتتاح."}
      </div>
    </div>
  );
}

function CandlestickAnatomy() {
  return (
    <Panel
      title="التركيب الأساسي للشمعة اليابانية"
      icon={<Layers3 size={21} />}
      footnote="تسمى الخطوط الرفيعة أعلى الجسم وأسفله بالظلال أو الفتائل."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <AnatomyDiagram bullish={true} />
        <AnatomyDiagram bullish={false} />
      </div>
    </Panel>
  );
}

/* =========================================================
   BODY AND WICK EXAMPLES
========================================================= */

const CANDLE_SHAPES = [
  {
    title: "جسم صاعد طويل",
    candle: {
      open: 20,
      high: 88,
      low: 15,
      close: 82,
    },
    description:
      "ارتفاع واضح بين الافتتاح والإغلاق خلال الفترة.",
    meaning:
      "حركة صاعدة قوية نسبياً إذا قورنت بالشموع المحيطة.",
  },
  {
    title: "جسم هابط طويل",
    candle: {
      open: 82,
      high: 88,
      low: 15,
      close: 20,
    },
    description:
      "انخفاض واضح بين الافتتاح والإغلاق خلال الفترة.",
    meaning:
      "حركة هابطة قوية نسبياً، دون ضمان استمرارها.",
  },
  {
    title: "جسم صغير وظلان",
    candle: {
      open: 48,
      high: 88,
      low: 12,
      close: 54,
    },
    description:
      "تقارب الافتتاح والإغلاق رغم التحرك في الاتجاهين.",
    meaning:
      "توازن نسبي أو تردد خلال الفترة الزمنية.",
  },
  {
    title: "ظل علوي طويل",
    candle: {
      open: 24,
      high: 92,
      low: 19,
      close: 39,
    },
    description:
      "صعود السعر إلى مستوى أعلى ثم تراجعه قبل الإغلاق.",
    meaning:
      "رفض محتمل للأسعار المرتفعة.",
  },
  {
    title: "ظل سفلي طويل",
    candle: {
      open: 76,
      high: 83,
      low: 12,
      close: 64,
    },
    description:
      "هبوط السعر ثم تعافيه بعيداً عن أدنى مستوى.",
    meaning:
      "رفض محتمل للأسعار المنخفضة.",
  },
  {
    title: "شمعة دون ظلال",
    candle: {
      open: 15,
      high: 85,
      low: 15,
      close: 85,
    },
    description:
      "يتطابق الافتتاح والإغلاق مع طرفي النطاق السعري.",
    meaning:
      "تسمى ماروبوزو كاملة، وتصف حركة اتجاهية واضحة.",
  },
];

function CandleShapeCards() {
  return (
    <Panel
      title="كيف تقرأ اختلاف أشكال الشموع اليابانية؟"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CANDLE_SHAPES.map((item) => (
          <div
            key={item.title}
            className="grid h-full grid-rows-[auto_auto_1fr_auto] overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="border-b border-slate-100 p-3 text-center text-[13px] font-black text-[#102747] sm:text-sm">
              {item.title}
            </div>

            <div className="px-3 pt-3">
              <div className="mx-auto max-w-[230px]">
                <CandleIllustration
                  candle={item.candle}
                  label={item.title}
                />
              </div>
            </div>

            <div className="p-3 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
              {item.description}
            </div>

            <div className="mx-3 mb-3 rounded-lg bg-[#edf4fb] p-3">
              <div className="mb-1 text-[11px] font-bold text-[#176ac8]">
                الدلالة المحتملة
              </div>

              <div className="text-[12px] leading-6 text-slate-700">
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
   BODY AND RANGE CALCULATIONS
========================================================= */

function CandleCalculationExample() {
  return (
    <Panel
      title="مثال رقمي: حساب مكونات شمعة EUR/USD"
      icon={<Scale size={21} />}
      footnote="مثال افتراضي، على أساس أن النقطة الواحدة في EUR/USD تساوي 0.0001."
    >
      <div className="grid items-stretch gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <CandleChart
            candles={[
              {
                open: 1.0800,
                high: 1.0860,
                low: 1.0780,
                close: 1.0840,
              },
            ]}
            label="شمعة اليورو مقابل الدولار الصاعدة"
          />

          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              ["الافتتاح", "1.0800"],
              ["أعلى سعر", "1.0860"],
              ["أدنى سعر", "1.0780"],
              ["الإغلاق", "1.0840"],
            ].map(([title, value]) => (
              <div
                key={title}
                className="rounded-lg bg-slate-50 p-2.5 text-center"
              >
                <div className="text-[11px] text-slate-500">
                  {title}
                </div>

                <div
                  dir="ltr"
                  className="mt-1 font-black tabular-nums text-[#102747]"
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            {
              title: "حجم الجسم",
              value: "40",
              color: "text-emerald-700",
              formula: "1.0840 − 1.0800",
            },
            {
              title: "الظل العلوي",
              value: "20",
              color: "text-[#176ac8]",
              formula: "1.0860 − 1.0840",
            },
            {
              title: "الظل السفلي",
              value: "20",
              color: "text-[#176ac8]",
              formula: "1.0800 − 1.0780",
            },
            {
              title: "النطاق الكامل",
              value: "80",
              color: "text-[#102747]",
              formula: "1.0860 − 1.0780",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-4"
            >
              <div className="text-[12px] font-bold text-slate-600">
                {item.title}
              </div>

              <div
                className={`mt-2 text-2xl font-black ${item.color}`}
              >
                {item.value}
              </div>

              <div className="text-[10px] text-slate-500">
                نقطة
              </div>

              <div
                dir="ltr"
                className="mt-2 text-[10px] tabular-nums text-slate-500"
              >
                {item.formula}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TIMEFRAME AGGREGATION
========================================================= */

const FIFTEEN_MINUTE_CANDLES: Candle[] = [
  {
    open: 100,
    high: 104,
    low: 98,
    close: 103,
  },
  {
    open: 103,
    high: 107,
    low: 102,
    close: 106,
  },
  {
    open: 106,
    high: 108,
    low: 103,
    close: 104,
  },
  {
    open: 104,
    high: 110,
    low: 103,
    close: 109,
  },
];

function TimeframeAggregation() {
  return (
    <Panel
      title="كيف تتحول أربع شمعات إلى شمعة ساعة واحدة؟"
      icon={<Clock3 size={21} />}
    >
      <div className="grid items-center gap-3 sm:grid-cols-[1fr_40px_1fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-center text-sm font-black text-[#102747]">
            أربع شمعات × 15 دقيقة
          </div>

          <CandleChart
            candles={FIFTEEN_MINUTE_CANDLES}
            label="أربع شمعات متتالية على إطار خمس عشرة دقيقة"
          />

          <div
            dir="ltr"
            className="mt-2 grid grid-cols-4 text-center text-[10px] text-slate-500"
          >
            <span>09:00</span>
            <span>09:15</span>
            <span>09:30</span>
            <span>09:45</span>
          </div>
        </div>

        <div className="flex justify-center">
          <ArrowLeft
            size={28}
            className="-rotate-90 text-[#b4913e] sm:rotate-0"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-center text-sm font-black text-[#102747]">
            شمعة واحدة على إطار الساعة
          </div>

          <CandleChart
            candles={[
              {
                open: 100,
                high: 110,
                low: 98,
                close: 109,
              },
            ]}
            label="شمعة الساعة الناتجة عن تجميع الشموع الأربع"
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {[
          ["افتتاح الساعة", "100"],
          ["أعلى سعر", "110"],
          ["أدنى سعر", "98"],
          ["إغلاق الساعة", "109"],
        ].map(([title, value]) => (
          <div
            key={title}
            className="rounded-lg border border-slate-200 bg-white p-3 text-center"
          >
            <div className="text-[11px] text-slate-500">
              {title}
            </div>

            <div className="mt-1 text-lg font-black text-[#102747]">
              {value}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function TimeframesTable() {
  return (
    <Panel
      title="الأطر الزمنية الشائعة للشموع اليابانية"
      icon={<Clock3 size={21} />}
    >
      <DataTable
        minWidth={470}
        headers={[
          "الإطار الزمني",
          "مدة الشمعة",
          "الاستخدام الشائع",
        ]}
        rows={[
          ["M1", "دقيقة واحدة", "قراءة الحركة اللحظية"],
          ["M5", "5 دقائق", "التداول قصير الأجل"],
          ["M15", "15 دقيقة", "متابعة الحركة داخل الجلسة"],
          ["M30", "30 دقيقة", "تحليل حركة اليوم"],
          ["H1", "ساعة واحدة", "متابعة الاتجاهات اليومية"],
          ["H4", "4 ساعات", "رؤية الاتجاه متوسط الأجل"],
          ["D1", "يوم تداول", "تحليل الاتجاه العام"],
          ["W1", "أسبوع تداول", "دراسة الاتجاهات الأطول"],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   FEATURED BROKER CARD
========================================================= */

function FeaturedBrokerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const displayName =
    broker.name_en || broker.name || "OneRoyal";

  const accountUrl = getSafeExternalUrl(
    broker.real_account_url
  );

  const rating =
    broker.rating !== null &&
    broker.rating !== undefined
      ? Number(broker.rating)
      : null;

  const validRating =
    rating !== null &&
    Number.isFinite(rating) &&
    rating >= 0 &&
    rating <= 5;

  return (
    <aside
      dir="rtl"
      aria-label="تعرف على شركة ون رويال"
      className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-l from-[#174572] via-[#102747] to-[#0b1d31] shadow-md sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#d0a84b] via-[#f4d47e] to-[#9d792c]" />

      <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] items-center gap-3 p-3 sm:grid-cols-[130px_minmax(0,1fr)_150px] sm:gap-4 sm:p-4 lg:grid-cols-[150px_minmax(0,1fr)_185px]">
        <div className="min-w-0">
          <Link
            href={LINKS.oneroyal}
            className="flex h-[70px] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2 !no-underline sm:h-[82px]"
          >
            {broker.logo ? (
              <img
                src={broker.logo}
                alt={`${displayName} logo`}
                loading="lazy"
                decoding="async"
                className="!m-0 !block !h-full !w-full !max-w-full !rounded-none object-contain"
              />
            ) : (
              <span className="text-center text-sm font-black text-[#102747]">
                {displayName}
              </span>
            )}
          </Link>

          {validRating && (
            <div className="mt-1.5 flex items-center justify-center gap-1.5">
              <Star
                size={13}
                className="fill-[#e1b95c] text-[#e1b95c]"
              />

              <span
                dir="ltr"
                className="text-[12px] font-bold text-white"
              >
                {rating?.toFixed(2)}/5
              </span>
            </div>
          )}
        </div>

        <div className="hidden min-w-0 sm:block">
          <div className="text-[11px] font-bold text-[#e1b95c] sm:text-xs">
            تعرف على شركة التداول
          </div>

          {!broker.logo && (
            <div className="mt-1 text-lg font-black text-white">
              {displayName}
            </div>
          )}

          <div className="mt-1.5 text-[12px] leading-6 text-blue-100 lg:text-[14px]">
            استكشف حسابات OneRoyal ومنصاتها وتكاليف
            التداول والتراخيص والكيانات القانونية من خلال
            تقييم الشركة على بروكر العرب.
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2 border-r border-white/10 pr-3 sm:border-r-0 sm:pr-0">
          <div className="mb-0.5 text-center text-[10px] font-bold text-[#e1b95c] sm:hidden">
            تعرف على شركة التداول
          </div>

          <Link
            href={LINKS.oneroyal}
            className="flex min-h-[35px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-2 py-2 !text-[11px] font-bold !text-white !no-underline hover:bg-white/10 sm:!text-[13px]"
          >
            اقرأ التقييم
          </Link>

          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[35px] items-center justify-center gap-2 rounded-lg bg-gradient-to-l from-[#edc760] to-[#f4d888] px-2 py-2 !text-[11px] font-black !text-[#102747] !no-underline hover:brightness-105 sm:!text-[13px]"
            >
              فتح حساب
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-2 text-center text-[9px] leading-5 text-slate-300 sm:text-[11px]">
        قد يحصل بروكر العرب على مقابل عبر روابط الإحالة.
        تختلف شروط التداول والحماية حسب الحساب والكيان
        القانوني، وينطوي التداول بالرافعة المالية على مخاطر
        خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   READING PROCESS
========================================================= */

function ReadingSteps() {
  const steps = [
    {
      title: "حدد الإطار الزمني",
      description:
        "اعرف المدة التي تمثلها كل شمعة قبل مقارنة حجم الحركة أو تفسيرها.",
      icon: <Clock3 size={21} />,
    },
    {
      title: "اعرف اتجاه الشمعة",
      description:
        "قارن الافتتاح بالإغلاق، ولا تعتمد على اللون دون معرفة إعدادات المنصة.",
      icon: <ChartCandlestick size={21} />,
    },
    {
      title: "اقرأ الجسم والظلال",
      description:
        "قارن حجم الجسم بالنطاق الكامل وحدد المناطق التي ابتعد عنها السعر.",
      icon: <Scale size={21} />,
    },
    {
      title: "قارنها بالشموع السابقة",
      description:
        "لاحظ تغير حجم الأجسام والقمم والقيعان وطبيعة الحركة السعرية.",
      icon: <BarChart3 size={21} />,
    },
    {
      title: "حدد موقعها في السوق",
      description:
        "ابحث عن الاتجاه العام ومناطق الدعم والمقاومة والسياق المحيط.",
      icon: <Target size={21} />,
    },
    {
      title: "انتظر اكتمال النموذج",
      description:
        "افصل بين الشمعة المكتملة والشمعة التي ما زالت تتغير أثناء التداول.",
      icon: <CheckCircle2 size={21} />,
    },
  ];

  return (
    <Panel
      title="ست خطوات لقراءة الشموع اليابانية"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((item, index) => (
          <div
            key={item.title}
            className="h-full rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fb] text-[#176ac8]">
                {item.icon}
              </span>

              <div className="min-w-0 flex-1 text-[13px] font-black leading-6 text-[#102747] sm:text-sm">
                {item.title}
              </div>

              <span className="shrink-0 text-sm font-black text-[#b4913e]">
                {index + 1}
              </span>
            </div>

            <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CANDLESTICK PATTERN DIRECTORY
========================================================= */

const PATTERNS = [
  {
    title: "شمعة الدوجي",
    english: "Doji",
    candle: {
      open: 50,
      high: 90,
      low: 10,
      close: 50,
    },
    context: "بعد الصعود أو الهبوط أو داخل النطاق",
    meaning: "تردد أو توازن نسبي",
    href: LINKS.doji,
    tone: "neutral",
  },
  {
    title: "شمعة المطرقة",
    english: "Hammer",
    candle: {
      open: 73,
      high: 89,
      low: 10,
      close: 85,
    },
    context: "بعد اتجاه هابط",
    meaning: "انعكاس صاعد محتمل",
    href: LINKS.hammer,
    tone: "bullish",
  },
  {
    title: "شمعة الرجل المشنوق",
    english: "Hanging Man",
    candle: {
      open: 85,
      high: 89,
      low: 10,
      close: 73,
    },
    context: "بعد اتجاه صاعد",
    meaning: "انعكاس هابط محتمل",
    href: LINKS.hangingMan,
    tone: "bearish",
  },
  {
    title: "شمعة المطرقة المقلوبة",
    english: "Inverted Hammer",
    candle: {
      open: 14,
      high: 90,
      low: 10,
      close: 27,
    },
    context: "بعد اتجاه هابط",
    meaning: "انعكاس صاعد محتمل",
    href: LINKS.invertedHammer,
    tone: "bullish",
  },
  {
    title: "شمعة الشهاب",
    english: "Shooting Star",
    candle: {
      open: 27,
      high: 90,
      low: 10,
      close: 14,
    },
    context: "بعد اتجاه صاعد",
    meaning: "انعكاس هابط محتمل",
    href: LINKS.shootingStar,
    tone: "bearish",
  },
];

function PatternDirectory() {
  return (
    <Panel
      title="دليل أهم نماذج الشموع اليابانية الفردية"
      icon={<ChartCandlestick size={21} />}
      footnote="تعتمد تسمية النموذج ودلالته على موضعه في الاتجاه، وليس على شكل الشمعة أو لونها وحدهما."
    >
      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-5">
        {PATTERNS.map((pattern) => (
          <div
            key={pattern.english}
            className="grid h-full grid-rows-[auto_auto_1fr_auto] overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex min-h-[72px] flex-col items-center justify-center border-b border-slate-100 px-2.5 py-3 text-center">
              <div className="text-[13px] font-black leading-6 text-[#102747]">
                {pattern.title}
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[10px] text-slate-500"
              >
                {pattern.english}
              </div>
            </div>

            <div className="p-2.5">
              <CandleIllustration
                candle={pattern.candle}
                label={pattern.title}
              />
            </div>

            <div className="flex flex-col gap-2 px-2.5 pb-3">
              <div className="flex-1 text-center text-[11px] leading-6 text-slate-600">
                {pattern.context}
              </div>

              <div
                className={`flex min-h-[60px] items-center justify-center rounded-lg p-2 text-center text-[11px] font-bold leading-6 ${
                  pattern.tone === "bullish"
                    ? "bg-emerald-50 text-emerald-700"
                    : pattern.tone === "bearish"
                      ? "bg-red-50 text-red-700"
                      : "bg-amber-50 text-amber-800"
                }`}
              >
                {pattern.meaning}
              </div>
            </div>

            <Link
              href={pattern.href}
              className="mx-2.5 mb-2.5 flex items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-[#edf4fb] px-2 py-2.5 !text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-100"
            >
              شرح النموذج
              <ArrowLeft size={13} />
            </Link>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SAME SHAPE DIFFERENT CONTEXT
========================================================= */

function ContextComparison() {
  const examples = [
    {
      title: "المطرقة بعد الهبوط",
      description:
        "ظل سفلي طويل بعد انخفاض سعري، مع احتمال تراجع قوة البيع.",
      candles: [
        { open: 90, high: 95, low: 75, close: 78 },
        { open: 78, high: 82, low: 60, close: 64 },
        { open: 64, high: 70, low: 45, close: 49 },
        { open: 49, high: 53, low: 22, close: 46 },
        { open: 46, high: 65, low: 42, close: 62 },
      ],
      bullish: true,
    },
    {
      title: "الرجل المشنوق بعد الصعود",
      description:
        "الشكل نفسه بعد ارتفاع سعري، مع احتمال ضعف الاتجاه الصاعد.",
      candles: [
        { open: 20, high: 39, low: 15, close: 35 },
        { open: 35, high: 57, low: 31, close: 53 },
        { open: 53, high: 74, low: 49, close: 70 },
        { open: 74, high: 78, low: 47, close: 71 },
        { open: 71, high: 75, low: 50, close: 53 },
      ],
      bullish: false,
    },
  ];

  return (
    <Panel
      title="الشكل نفسه لا يعني الإشارة نفسها"
      icon={<Scale size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="mb-3 flex items-center gap-2">
              {item.bullish ? (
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

              <div className="text-[13px] font-black text-[#102747] sm:text-sm">
                {item.title}
              </div>
            </div>

            <CandleChart
              candles={item.candles}
              highlightedIndex={3}
              label={item.title}
            />

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MULTI-CANDLE PATTERNS
========================================================= */

const COMPOSITE_PATTERNS = [
  {
    title: "الابتلاع الصاعد",
    english: "Bullish Engulfing",
    candles: [
      { open: 70, high: 75, low: 44, close: 46 },
      { open: 43, high: 86, low: 38, close: 81 },
    ],
    description:
      "جسم شمعة صاعدة يحتوي جسم الشمعة الهابطة السابقة، بعد حركة هابطة.",
  },
  {
    title: "الابتلاع الهابط",
    english: "Bearish Engulfing",
    candles: [
      { open: 42, high: 75, low: 38, close: 70 },
      { open: 74, high: 80, low: 15, close: 26 },
    ],
    description:
      "جسم شمعة هابطة يحتوي جسم الشمعة الصاعدة السابقة، بعد حركة صاعدة.",
  },
  {
    title: "نجمة الصباح",
    english: "Morning Star",
    candles: [
      { open: 88, high: 94, low: 48, close: 52 },
      { open: 42, high: 45, low: 24, close: 35 },
      { open: 44, high: 90, low: 40, close: 80 },
    ],
    description:
      "ثلاث شمعات قد تشير إلى انتقال السوق من الضغط البيعي إلى التعافي.",
  },
  {
    title: "نجمة المساء",
    english: "Evening Star",
    candles: [
      { open: 18, high: 65, low: 12, close: 58 },
      { open: 71, high: 92, low: 65, close: 78 },
      { open: 63, high: 68, low: 17, close: 24 },
    ],
    description:
      "ثلاث شمعات قد تشير إلى ضعف الاتجاه الصاعد وظهور ضغط بيعي.",
  },
];

function CompositePatternCards() {
  return (
    <Panel
      title="أمثلة على نماذج الشموع الثنائية والثلاثية"
      icon={<Layers3 size={21} />}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {COMPOSITE_PATTERNS.map((item) => (
          <div
            key={item.english}
            className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex min-h-[65px] flex-col justify-center border-b border-slate-100 px-3 py-3 text-center">
              <div className="text-[13px] font-black text-[#102747]">
                {item.title}
              </div>

              <div className="mt-1 text-[10px] text-slate-500">
                {item.english}
              </div>
            </div>

            <div className="p-2.5">
              <CandleChart
                candles={item.candles}
                label={item.title}
              />
            </div>

            <div className="flex-1 px-3 pb-3 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET CONTEXT EXAMPLES
========================================================= */

function MarketContextCards() {
  const markets = [
    {
      title: "اتجاه صاعد",
      color: "text-emerald-700",
      icon: <TrendingUp size={20} />,
      candles: [
        { open: 20, high: 35, low: 15, close: 30 },
        { open: 30, high: 48, low: 27, close: 44 },
        { open: 44, high: 50, low: 34, close: 38 },
        { open: 38, high: 66, low: 35, close: 62 },
        { open: 62, high: 70, low: 50, close: 55 },
        { open: 55, high: 86, low: 52, close: 82 },
      ],
      description:
        "تتشكل قمم وقيعان أعلى تدريجياً، رغم وجود شمعات هابطة ضمن الحركة.",
    },
    {
      title: "اتجاه هابط",
      color: "text-red-600",
      icon: <TrendingDown size={20} />,
      candles: [
        { open: 85, high: 90, low: 67, close: 72 },
        { open: 72, high: 77, low: 50, close: 55 },
        { open: 55, high: 68, low: 52, close: 65 },
        { open: 65, high: 69, low: 38, close: 42 },
        { open: 42, high: 54, low: 37, close: 50 },
        { open: 50, high: 55, low: 17, close: 22 },
      ],
      description:
        "تتشكل قمم وقيعان أدنى، ولا تكفي شمعة صاعدة منفردة لإلغاء الاتجاه.",
    },
    {
      title: "اتجاه عرضي",
      color: "text-[#b4913e]",
      icon: <Activity size={20} />,
      candles: [
        { open: 40, high: 77, low: 31, close: 68 },
        { open: 68, high: 85, low: 55, close: 60 },
        { open: 60, high: 65, low: 24, close: 32 },
        { open: 32, high: 65, low: 20, close: 55 },
        { open: 55, high: 84, low: 48, close: 74 },
        { open: 74, high: 80, low: 27, close: 35 },
      ],
      description:
        "يتحرك السعر داخل نطاق دون تسلسل واضح للقمم والقيعان.",
    },
  ];

  return (
    <Panel
      title="قراءة الشموع ضمن الاتجاه العام للسوق"
      icon={<Activity size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {markets.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3"
          >
            <div
              className={`mb-3 flex items-center gap-2 text-sm font-black ${item.color}`}
            >
              {item.icon}
              {item.title}
            </div>

            <CandleChart
              candles={item.candles}
              label={item.title}
            />

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRACTICAL CHART EXAMPLES
========================================================= */

function SupportResistanceExamples() {
  const examples = [
    {
      title: "رفض سعري قرب الدعم",
      candles: [
        { open: 90, high: 94, low: 73, close: 77 },
        { open: 77, high: 81, low: 57, close: 62 },
        { open: 62, high: 65, low: 42, close: 47 },
        { open: 47, high: 54, low: 25, close: 51 },
        { open: 51, high: 72, low: 48, close: 68 },
      ],
      level: {
        value: 27,
        label: "Support",
        color: "#059669",
      },
      description:
        "اختبر السعر منطقة الدعم وابتعد عن القاع، ثم أغلقت شمعة لاحقة عند مستوى أعلى. يضيف ذلك دليلاً على محاولة التعافي دون ضمان استمرارها.",
    },
    {
      title: "رفض سعري قرب المقاومة",
      candles: [
        { open: 20, high: 42, low: 17, close: 39 },
        { open: 39, high: 63, low: 36, close: 59 },
        { open: 59, high: 76, low: 55, close: 72 },
        { open: 74, high: 94, low: 68, close: 70 },
        { open: 70, high: 73, low: 49, close: 54 },
      ],
      level: {
        value: 92,
        label: "Resistance",
        color: "#dc2626",
      },
      description:
        "وصل السعر إلى المقاومة ثم تراجع، وظهرت شمعة ذات ظل علوي طويل قبل إغلاق لاحق أدنى منها. قد يشير ذلك إلى ضعف محاولة الاختراق.",
    },
  ];

  return (
    <Panel
      title="أهمية موقع الشمعة قرب الدعم والمقاومة"
      icon={<Target size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="mb-3 text-sm font-black text-[#102747]">
              {item.title}
            </div>

            <CandleChart
              candles={item.candles}
              levels={[item.level]}
              highlightedIndex={3}
              label={item.title}
            />

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SAME OHLC DIFFERENT PRICE PATH
========================================================= */

function IntracandlePaths() {
  const paths = [
    {
      title: "المسار الأول",
      points: "22,130 95,32 175,190 300,78",
      description:
        "ارتفع السعر أولاً إلى أعلى مستوى، ثم هبط قبل أن يتعافى.",
    },
    {
      title: "المسار الثاني",
      points: "22,130 95,190 175,32 300,78",
      description:
        "هبط السعر أولاً إلى أدنى مستوى، ثم ارتفع وتراجع قبل الإغلاق.",
    },
  ];

  return (
    <Panel
      title="شمعة واحدة قد تنتج عن مسارين سعريين مختلفين"
      icon={<Activity size={21} />}
      footnote="القيم في المثالين متطابقة: الافتتاح 100، الأعلى 110، الأدنى 95، الإغلاق 105."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {paths.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="mb-3 text-center text-sm font-black text-[#102747]">
              {item.title}
            </div>

            <svg
              viewBox="0 0 320 220"
              direction="ltr"
              role="img"
              aria-label={item.title}
              className="block h-auto w-full rounded-lg bg-[#f4f7fa]"
            >
              {[32, 78, 130, 190].map((y) => (
                <line
                  key={y}
                  x1="12"
                  y1={y}
                  x2="308"
                  y2={y}
                  stroke="#dce5ee"
                  strokeDasharray="4 4"
                />
              ))}

              <polyline
                points={item.points}
                stroke="#176ac8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              <circle
                cx="22"
                cy="130"
                r="5"
                fill="#b4913e"
              />

              <circle
                cx="300"
                cy="78"
                r="5"
                fill="#059669"
              />
            </svg>

            <div className="mt-3 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CHART TYPES COMPARISON
========================================================= */

function ChartTypesComparison() {
  const candles: Candle[] = [
    { open: 20, high: 38, low: 15, close: 32 },
    { open: 32, high: 47, low: 28, close: 43 },
    { open: 43, high: 50, low: 31, close: 36 },
    { open: 36, high: 65, low: 33, close: 59 },
    { open: 59, high: 64, low: 48, close: 53 },
    { open: 53, high: 82, low: 50, close: 76 },
  ];

  const chartY = (value: number) => 208 - value * 2;

  return (
    <Panel
      title="مقارنة أنواع الرسوم البيانية في التداول"
      icon={<BarChart3 size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-center text-sm font-black text-[#102747]">
            الشموع اليابانية
          </div>

          <CandleChart
            candles={candles}
            label="الرسم البياني بالشموع اليابانية"
          />

          <div className="mt-3 text-center text-[12px] leading-6 text-slate-600">
            تعرض الأسعار الأربعة مع جسم وظلال.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-center text-sm font-black text-[#102747]">
            الرسم الخطي
          </div>

          <svg
            viewBox="0 0 380 220"
            direction="ltr"
            role="img"
            aria-label="الرسم البياني الخطي"
            className="block h-auto w-full rounded-lg bg-[#f4f7fa]"
          >
            {[44, 88, 132, 176].map((y) => (
              <line
                key={y}
                x1="12"
                x2="368"
                y1={y}
                y2={y}
                stroke="#dce5ee"
              />
            ))}

            <polyline
              points={candles
                .map(
                  (item, index) =>
                    `${40 + index * 60},${chartY(
                      item.close
                    )}`
                )
                .join(" ")}
              fill="none"
              stroke="#176ac8"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>

          <div className="mt-3 text-center text-[12px] leading-6 text-slate-600">
            يربط أسعار الإغلاق عادة لتبسيط الاتجاه.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 text-center text-sm font-black text-[#102747]">
            الرسم بالأعمدة
          </div>

          <svg
            viewBox="0 0 380 220"
            direction="ltr"
            role="img"
            aria-label="الرسم البياني بالأعمدة"
            className="block h-auto w-full rounded-lg bg-[#f4f7fa]"
          >
            {[44, 88, 132, 176].map((y) => (
              <line
                key={y}
                x1="12"
                x2="368"
                y1={y}
                y2={y}
                stroke="#dce5ee"
              />
            ))}

            {candles.map((item, index) => {
              const x = 40 + index * 60;

              const color =
                item.close >= item.open
                  ? "#059669"
                  : "#dc2626";

              return (
                <g
                  key={index}
                  stroke={color}
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <line
                    x1={x}
                    y1={chartY(item.high)}
                    x2={x}
                    y2={chartY(item.low)}
                  />

                  <line
                    x1={x - 12}
                    y1={chartY(item.open)}
                    x2={x}
                    y2={chartY(item.open)}
                  />

                  <line
                    x1={x}
                    y1={chartY(item.close)}
                    x2={x + 12}
                    y2={chartY(item.close)}
                  />
                </g>
              );
            })}
          </svg>

          <div className="mt-3 text-center text-[12px] leading-6 text-slate-600">
            يعرض الأسعار الأربعة دون جسم مستطيل.
          </div>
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
      title: "اعتبار كل شمعة خضراء إشارة شراء",
      explanation:
        "اللون يصف العلاقة بين الافتتاح والإغلاق، ولا يحدد وحده اتجاه الحركة القادمة.",
    },
    {
      title: "تفسير النموذج دون الاتجاه السابق",
      explanation:
        "قد يكون الشكل نفسه مطرقة أو رجلاً مشنوقاً تبعاً لموقعه ضمن حركة السوق.",
    },
    {
      title: "تحليل الشمعة قبل اكتمالها",
      explanation:
        "يمكن أن يتغير لون الشمعة وجسمها وظلالها بصورة كبيرة قبل الإغلاق.",
    },
    {
      title: "تجاهل حجم الشموع المحيطة",
      explanation:
        "قد تبدو الشمعة طويلة على رسم معين لكنها عادية مقارنة بالتقلبات الأخيرة.",
    },
    {
      title: "إهمال الأخبار الاقتصادية",
      explanation:
        "يمكن أن تؤدي البيانات الاقتصادية المفاجئة إلى تقلبات تتجاوز الإشارات الفنية.",
    },
    {
      title: "افتراض أن الظل يكشف ترتيب الحركة",
      explanation:
        "تحدد بيانات OHLC أعلى وأدنى سعر، لكنها لا تكشف دائماً ترتيب حدوثهما.",
    },
    {
      title: "استخدام نموذج واحد في جميع الأسواق",
      explanation:
        "تختلف السيولة والفجوات والتقلبات وتكاليف التنفيذ من سوق إلى آخر.",
    },
    {
      title: "تجاهل إدارة المخاطر",
      explanation:
        "قد يفشل النموذج الفني حتى عندما تكون شروطه الشكلية مكتملة.",
    },
  ];

  return (
    <Panel
      title="ثمانية أخطاء شائعة عند قراءة الشموع"
      icon={<AlertTriangle size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {mistakes.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle
                size={17}
                className="shrink-0 text-amber-600"
              />

              <div className="text-[13px] font-black leading-6 text-[#102747]">
                {item.title}
              </div>
            </div>

            <div className="mt-2 text-[12px] leading-7 text-slate-600">
              {item.explanation}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SELF-ASSESSMENT
========================================================= */

function ReadingPractice() {
  const questions = [
    {
      title: "السؤال الأول",
      candle: {
        open: 100,
        high: 112,
        low: 98,
        close: 110,
      },
      question:
        "إذا كان الافتتاح 100 والإغلاق 110، فهل الشمعة صاعدة أم هابطة؟",
      answer:
        "شمعة صاعدة، لأن الإغلاق أعلى من الافتتاح. حجم الجسم يساوي 10 وحدات سعرية، والظل العلوي وحدتين والسفلي وحدتين.",
    },
    {
      title: "السؤال الثاني",
      candle: {
        open: 100,
        high: 120,
        low: 98,
        close: 103,
      },
      question:
        "وصل السعر إلى 120 ثم أغلق عند 103. ما الذي يخبرنا به الظل العلوي؟",
      answer:
        "يوضح أن السعر ابتعد عن مستوى القمة قبل الإغلاق. وقد يعكس رفضاً للأسعار المرتفعة، لكن لا يمكن تحديد نموذج الشهاب دون معرفة الاتجاه السابق.",
    },
    {
      title: "السؤال الثالث",
      candle: {
        open: 100,
        high: 115,
        low: 88,
        close: 100,
      },
      question:
        "إذا تطابق الافتتاح والإغلاق رغم التقلبات، فما النموذج المحتمل؟",
      answer:
        "شمعة دوجي. يدل تطابق الافتتاح والإغلاق على عدم تحقيق تقدم سعري صافٍ خلال الفترة، لكنه لا يحدد اتجاه الشمعة التالية.",
    },
  ];

  return (
    <Panel
      title="اختبر قدرتك على قراءة الشموع اليابانية"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {questions.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="mb-3 font-black text-[#102747]">
              {item.title}
            </div>

            <CandleIllustration
              candle={item.candle}
              label={item.title}
            />

            <div className="my-3 flex-1 text-[13px] leading-7 text-slate-700">
              {item.question}
            </div>

            <details className="rounded-lg border border-blue-100 bg-[#edf4fb] p-3">
              <summary className="cursor-pointer text-[12px] font-black text-[#176ac8]">
                أظهر الإجابة
              </summary>

              <div className="mt-2 text-[12px] leading-7 text-slate-700">
                {item.answer}
              </div>
            </details>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedResources() {
  const resources = [
    {
      title: "ما هو التحليل الفني؟",
      description: "فهم الاتجاهات والرسوم البيانية.",
      href: LINKS.technical,
      icon: <BarChart3 size={20} />,
    },
    {
      title: "إدارة المخاطر ورأس المال",
      description: "فهم العلاقة بين الصفقة والمخاطرة.",
      href: LINKS.risk,
      icon: <ShieldCheck size={20} />,
    },
    {
      title: "مؤشر ATR",
      description: "قياس نطاقات الحركة والتقلب.",
      href: LINKS.atr,
      icon: <Activity size={20} />,
    },
    {
      title: "الدايفرجنس في التداول",
      description: "دراسة الاختلاف بين السعر والزخم.",
      href: LINKS.divergence,
      icon: <TrendingUp size={20} />,
    },
    {
      title: "نموذج الرأس والكتفين",
      description: "فهم النماذج السعرية المركبة.",
      href: LINKS.headShoulders,
      icon: <Layers3 size={20} />,
    },
    {
      title: "النقطة في الفوركس",
      description: "حساب مقدار الحركة السعرية.",
      href: LINKS.pip,
      icon: <Target size={20} />,
    },
  ];

  return (
    <Panel
      title="أكمل تعلم التحليل الفني"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fb] text-[#176ac8]">
              {item.icon}
            </span>

            <div className="min-w-0">
              <div className="text-[13px] font-black leading-6 text-[#102747]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500">
                {item.description}
              </div>
            </div>
          </Link>
        ))}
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
      title="مصادر للاطلاع"
      icon={<Globe2 size={20} />}
    >
      <div className="space-y-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 text-[12px] font-semibold leading-6 !text-[#176ac8] !no-underline hover:border-blue-300"
          >
            <span>{source.title}</span>

            <ExternalLink
              size={14}
              className="shrink-0"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function CandlestickChartsArabicPage() {
  const broker = await getFeaturedBroker();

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
            <Strong>
              الشموع اليابانية (Japanese Candlesticks)
            </Strong>{" "}
            من أكثر طرق عرض الأسعار استخداماً في الأسواق
            المالية، إذ تساعد المتداول على فهم حركة السوق
            خلال فترة زمنية محددة، سواء كان يتابع الفوركس
            أو الذهب أو الأسهم أو غيرها من الأصول المالية.
          </Paragraph>

          <Paragraph>
            ولكي تتعلم كيفية قراءة الشموع اليابانية، لا
            تحتاج في البداية إلى حفظ عشرات النماذج المعقدة.
            بل تحتاج إلى فهم أربعة أسعار أساسية، وهي سعر
            الافتتاح، وأعلى سعر، وأدنى سعر، وسعر الإغلاق،
            ثم معرفة ما تكشفه العلاقة بين هذه الأسعار عن
            الحركة التي حدثت خلال الفترة.
          </Paragraph>

          <Paragraph>
            يكمن الفرق بين قراءة الشموع للمبتدئين وتحليلها
            بصورة متقدمة في القدرة على فهم موقع كل شمعة
            ضمن الاتجاه العام للسوق، وليس مجرد التعرف
            على لونها أو حفظ اسم النموذج الذي تشكله.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نشرح أساسيات
            قراءة الشموع اليابانية خطوة بخطوة، مع أمثلة
            رقمية ورسوم توضيحية توضح كيفية الانتقال من
            قراءة شمعة واحدة إلى فهم الرسم البياني بأكمله.
          </Paragraph>

          <CandlestickOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1: WHAT ARE CANDLESTICKS?
      ===================================================== */}

      <ArticleSection
        id="what-are-candlesticks"
        eyebrow="أساسيات الرسوم البيانية"
        title="ما هي الشموع اليابانية في التداول؟"
      >
        <Paragraph>
          الشموع اليابانية هي طريقة مرئية لتمثيل حركة
          أسعار الأصول المالية خلال فترات زمنية متتابعة.
          تمثل كل شمعة فترة محددة، ويصف شكلها العلاقة بين
          الأسعار التي بدأ وانتهى عندها التداول، إضافة
          إلى أعلى وأدنى المستويات المسجلة خلالها.
        </Paragraph>

        <Paragraph>
          فعند فتح الرسم البياني لزوج اليورو مقابل الدولار
          على إطار الساعة، تختصر كل شمعة حركة السعر خلال
          ساعة واحدة. وإذا انتقلت إلى الإطار اليومي، فإن
          الشمعة تمثل فترة التداول اليومية وفق توقيت
          المنصة والسوق.
        </Paragraph>

        <Paragraph>
          ولهذا تعد الشموع اليابانية جزءاً أساسياً من{" "}
          <ArticleLink href={LINKS.technical}>
            التحليل الفني
          </ArticleLink>
          ، لأنها لا تعرض مستوى السعر فقط، بل توفر معلومات
          عن نطاق حركته والتغير بين افتتاح الفترة
          وإغلاقها.
        </Paragraph>

        <SubHeading>
          لماذا تسمى الشموع اليابانية بهذا الاسم؟
        </SubHeading>

        <Paragraph>
          ترتبط جذور أسلوب تحليل الشموع بممارسات دراسة
          الأسعار في أسواق الأرز اليابانية القديمة.
          وتطور هذا الأسلوب عبر الزمن قبل أن ينتشر في
          الأسواق الغربية الحديثة، خصوصاً مع أعمال ستيف
          نيسون (Steve Nison) في التعريف بتحليل الشموع.
        </Paragraph>

        <Paragraph>
          أما اليوم، فتستخدم الرسوم البيانية بالشموع في
          معظم منصات التداول والتحليل الفني، ومنها
          MetaTrader وTradingView.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2: ANATOMY
      ===================================================== */}

      <ArticleSection
        id="candlestick-anatomy"
        eyebrow="تكوين الشمعة"
        title="ما هي مكونات الشمعة اليابانية؟"
      >
        <Paragraph>
          لفهم كيفية قراءة الشموع، يجب التعرف على الأسعار
          الأربعة التي يشار إليها بالاختصار{" "}
          <Strong>OHLC</Strong>
          ، وهي Opening Price وHigh وLow وClosing Price.
        </Paragraph>

        <CandlestickAnatomy />

        <SubHeading>
          1. سعر الافتتاح (Open)
        </SubHeading>

        <Paragraph>
          يمثل السعر المسجل عند بداية الفترة الزمنية
          المعنية، وفق بيانات السوق أو مزود الأسعار.
          ويقع عند الطرف السفلي لجسم الشمعة الصاعدة،
          وعند الطرف العلوي لجسم الشمعة الهابطة.
        </Paragraph>

        <SubHeading>
          2. أعلى سعر (High)
        </SubHeading>

        <Paragraph>
          يمثل أعلى مستوى وصل إليه السعر خلال الفترة،
          ويظهر عند نهاية الظل العلوي. وفي حال عدم وجود
          ظل علوي، يتطابق أعلى سعر مع الطرف العلوي
          لجسم الشمعة.
        </Paragraph>

        <SubHeading>
          3. أدنى سعر (Low)
        </SubHeading>

        <Paragraph>
          يمثل أدنى مستوى سجله السعر خلال الفترة، ويظهر
          عند نهاية الظل السفلي، أو الطرف السفلي للجسم
          إذا لم تتشكل فتيلة سفلية.
        </Paragraph>

        <SubHeading>
          4. سعر الإغلاق (Close)
        </SubHeading>

        <Paragraph>
          هو السعر الأخير المسجل عند انتهاء الفترة.
          وتحظى الإغلاقات بأهمية خاصة في تحليل الشموع،
          لأن تغير سعر الإغلاق قد يغير شكل النموذج
          ودلالته الفنية بصورة ملحوظة.
        </Paragraph>

        <Note
          title="معلومة أساسية"
          tone="blue"
        >
          يمثل جسم الشمعة المسافة بين الافتتاح والإغلاق،
          بينما يمثل النطاق الكامل للشمعة المسافة بين
          أعلى سعر وأدنى سعر. لذلك لا ينبغي الخلط بين
          طول الجسم وطول الشمعة بالكامل.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 3: BULLISH AND BEARISH
      ===================================================== */}

      <ArticleSection
        id="bullish-bearish-candles"
        eyebrow="ألوان الشموع"
        title="الفرق بين الشمعة الصاعدة والشمعة الهابطة"
      >
        <Paragraph>
          يحدد اتجاه الشمعة من خلال مقارنة سعر الإغلاق
          بسعر الافتتاح، وليس من خلال مقارنة الإغلاق
          بإغلاق الشمعة السابقة.
        </Paragraph>

        <SubHeading>
          الشمعة الصاعدة (Bullish Candle)
        </SubHeading>

        <Paragraph>
          تتشكل عندما يكون سعر الإغلاق أعلى من سعر
          الافتتاح. ويستخدم اللون الأخضر أو الأبيض عادة
          لتمثيلها، بحسب إعدادات الرسم البياني.
        </Paragraph>

        <Paragraph>
          وتوضح هذه الشمعة أن السعر أنهى الفترة عند
          مستوى أعلى مما بدأ عنده. لكنها لا تعني
          بالضرورة أن الاتجاه العام للسوق صاعد.
          فقد تظهر شمعة خضراء أثناء تصحيح قصير داخل
          اتجاه هابط طويل.
        </Paragraph>

        <SubHeading>
          الشمعة الهابطة (Bearish Candle)
        </SubHeading>

        <Paragraph>
          يكون إغلاقها أدنى من افتتاحها، وتعرض عادة
          باللون الأحمر أو الأسود. وقد تعكس انخفاضاً
          سعرياً خلال الفترة، حتى لو ظل الاتجاه العام
          للسوق صاعداً.
        </Paragraph>

        <Panel
          title="مقارنة الشموع حسب العلاقة بين الافتتاح والإغلاق"
          icon={<Scale size={21} />}
        >
          <DataTable
            minWidth={450}
            headers={[
              "نوع الشمعة",
              "العلاقة السعرية",
              "اللون الشائع",
              "الدلالة الأساسية",
            ]}
            rows={[
              [
                <span className="text-emerald-700">
                  صاعدة
                </span>,
                "الإغلاق أعلى من الافتتاح",
                "أخضر",
                "ارتفاع خلال الفترة",
              ],
              [
                <span className="text-red-600">
                  هابطة
                </span>,
                "الإغلاق أدنى من الافتتاح",
                "أحمر",
                "انخفاض خلال الفترة",
              ],
              [
                "دوجي",
                "الإغلاق قريب جداً من الافتتاح",
                "حسب المنصة",
                "تغير صافٍ محدود",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          هل يمكن أن تكون الشمعة خضراء والسعر أقل من الإغلاق السابق؟
        </SubHeading>

        <Paragraph>
          نعم. إذا أغلق السهم في الجلسة السابقة عند
          100 دولار، ثم افتتح الجلسة التالية عند 95
          دولاراً وأغلق عند 97 دولاراً، تكون شمعة
          الجلسة الجديدة صاعدة، رغم أن السعر لا يزال
          أقل من إغلاق الجلسة السابقة.
        </Paragraph>

        <Paragraph>
          ولهذا يجب مراعاة{" "}
          <ArticleLink href={LINKS.gaps}>
            الفجوات السعرية
          </ArticleLink>{" "}
          وعدم استخدام لون الشمعة وحده لقياس أداء
          الأصل مقارنة بالفترة السابقة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4: BODIES AND WICKS
      ===================================================== */}

      <ArticleSection
        id="body-and-wicks"
        eyebrow="فهم حركة السعر"
        title="كيف تقرأ جسم الشمعة اليابانية وظلالها؟"
      >
        <Paragraph>
          يساعد حجم الجسم وطول الظلال في فهم طبيعة
          الحركة السعرية. فقد يكون السوق قد تحرك
          بقوة في اتجاه واحد، أو اختبر مستويات
          مرتفعة ومنخفضة قبل العودة إلى منطقة
          الافتتاح.
        </Paragraph>

        <CandleShapeCards />

        <SubHeading>
          ماذا يعني الجسم الطويل للشمعة؟
        </SubHeading>

        <Paragraph>
          يعكس الجسم الطويل وجود فرق كبير نسبياً
          بين سعر الافتتاح والإغلاق. لكن وصف الجسم
          بأنه طويل يعتمد على مقارنته بالشموع
          القريبة وظروف السوق، لا على عدد ثابت
          من النقاط يصلح لجميع الأصول.
        </Paragraph>

        <Paragraph>
          ويمكن الاستفادة من{" "}
          <ArticleLink href={LINKS.atr}>
            مؤشر متوسط المدى الحقيقي ATR
          </ArticleLink>{" "}
          لفهم حجم الحركة مقارنة بمستويات التقلب
          الأخيرة.
        </Paragraph>

        <SubHeading>
          ماذا يعني الجسم الصغير؟
        </SubHeading>

        <Paragraph>
          يشير الجسم الصغير إلى محدودية الفرق
          بين الافتتاح والإغلاق. وقد يظهر أثناء
          تراجع الزخم أو التردد أو فترات التماسك
          السعري.
        </Paragraph>

        <Paragraph>
          وإذا تقارب الافتتاح والإغلاق بصورة
          كبيرة جداً، فقد تتشكل{" "}
          <ArticleLink href={LINKS.doji}>
            شمعة الدوجي
          </ArticleLink>
          ، وهي لا تعني تلقائياً أن الاتجاه
          سيعكس مساره.
        </Paragraph>

        <SubHeading>
          ماذا تعني الظلال الطويلة؟
        </SubHeading>

        <Paragraph>
          يوضح الظل العلوي الطويل أن السعر وصل
          إلى مستويات أعلى من جسم الشمعة قبل أن
          يتراجع عنها. أما الظل السفلي الطويل،
          فيوضح أن السعر وصل إلى مستويات
          منخفضة ثم ارتد بعيداً عنها.
        </Paragraph>

        <Paragraph>
          قد تعكس هذه الحركات رفضاً سعرياً
          عند مستويات معينة، إلا أن الظلال
          لا تكشف وحدها سبب الحركة أو هوية
          المشاركين المسؤولين عنها.
        </Paragraph>

        <SubHeading>
          كيفية حساب طول الجسم والظلال
        </SubHeading>

        <Panel
          title="معادلات قراءة الشمعة اليابانية"
          icon={<Scale size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              {
                title: "حجم الجسم",
                formula:
                  "Body = |Close − Open|",
              },
              {
                title: "الظل العلوي",
                formula:
                  "High − Max(Open, Close)",
              },
              {
                title: "الظل السفلي",
                formula:
                  "Min(Open, Close) − Low",
              },
              {
                title: "مدى الشمعة الكامل",
                formula: "Range = High − Low",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-center"
              >
                <div className="mb-2 text-[13px] font-black text-[#102747]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="break-words rounded-lg bg-[#edf4fb] p-2.5 text-[11px] font-bold text-[#176ac8] sm:text-[13px]"
                >
                  {item.formula}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <CandleCalculationExample />

        <Paragraph>
          لفهم القيمة العددية لهذه الحركات في
          سوق العملات، يمكنك مراجعة دليل{" "}
          <ArticleLink href={LINKS.pip}>
            النقطة Pip في الفوركس
          </ArticleLink>{" "}
          واستخدام{" "}
          <ArticleLink href={LINKS.pipCalculator}>
            حاسبة قيمة النقطة
          </ArticleLink>{" "}
          عند دراسة الأثر المالي للحركة بحسب
          حجم الصفقة ومواصفات العقد.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5: TIMEFRAMES
      ===================================================== */}

      <ArticleSection
        id="candlestick-timeframes"
        eyebrow="الأطر الزمنية"
        title="كيف تتغير قراءة الشموع اليابانية حسب الإطار الزمني؟"
      >
        <Paragraph>
          يمثل الإطار الزمني (Timeframe) المدة
          التي تختصرها كل شمعة، ولذلك فإن
          تغيير الإطار الزمني لا يغير حركة
          السوق الأصلية، بل يغير طريقة
          تجميعها وعرضها.
        </Paragraph>

        <TimeframesTable />

        <SubHeading>
          كيف تتكون الشموع على الأطر الزمنية المختلفة؟
        </SubHeading>

        <Paragraph>
          يمكن تجميع أربع شمعات متتالية من
          إطار 15 دقيقة لتكوين شمعة ساعة،
          بشرط أن تكون هذه الفترات متوافقة
          زمنياً ومن مصدر البيانات نفسه.
        </Paragraph>

        <Paragraph>
          يأخذ افتتاح الساعة من بداية الشمعة
          الأولى، وإغلاقها من نهاية الشمعة
          الرابعة، بينما يؤخذ أعلى وأدنى
          سعر من كامل الشموع الأربع.
        </Paragraph>

        <TimeframeAggregation />

        <SubHeading>
          أي إطار زمني يناسب المتداول المبتدئ؟
        </SubHeading>

        <Paragraph>
          تساعد الأطر الزمنية الأكبر على ملاحظة
          الاتجاه العام بعيداً عن كثير من
          التفاصيل اللحظية. أما الأطر الصغيرة
          فتقدم معلومات أكثر عن الحركة داخل
          الجلسة، لكنها قد تعرض تقلبات قصيرة
          ومتكررة يصعب تفسيرها بمعزل عن السياق.
        </Paragraph>

        <Paragraph>
          ولا تعني زيادة الإطار الزمني أن كل
          نموذج سيصبح أكثر دقة تلقائياً. تختلف
          فاعلية النماذج تبعاً للسوق والمنهجية
          وفترة الدراسة وقواعد التأكيد.
        </Paragraph>

        <Note
          title="لماذا تختلف شموع اليومي بين منصات التداول؟"
          tone="blue"
        >
          قد تختلف شموع الإطار اليومي باختلاف
          توقيت خادم الوسيط ومصدر الأسعار
          وساعات السوق. وفي الفوركس، قد تبدأ
          وتنتهي الفترة اليومية في أوقات
          مختلفة بين مزودي البيانات، وهو ما
          يؤثر في قيم الافتتاح والإغلاق
          وأحياناً في شكل النموذج.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6: READ CANDLES
      ===================================================== */}

      <ArticleSection
        id="how-to-read-candles"
        eyebrow="القراءة العملية"
        title="كيفية قراءة الشموع اليابانية خطوة بخطوة"
      >
        <Paragraph>
          لا يبدأ تحليل الشموع بحفظ اسم النموذج،
          بل بفهم ما حدث للسعر خلال الفترة
          ومقارنة هذه المعلومات بما سبقها من
          حركات.
        </Paragraph>

        <ReadingSteps />

        <SubHeading>
          اقرأ الشموع من اليسار إلى اليمين
        </SubHeading>

        <Paragraph>
          تعرض الرسوم البيانية التقليدية الحركة
          الزمنية القديمة في الجهة اليسرى، بينما
          تظهر أحدث الشموع في الجهة اليمنى،
          حتى عندما تكون لغة واجهة المنصة
          عربية.
        </Paragraph>

        <Paragraph>
          وتسمح قراءة تسلسل الشموع بتحديد ما
          إذا كان السعر يسجل قمماً وقيعاناً
          أعلى، أو قمماً وقيعاناً أدنى، أو
          يتحرك داخل نطاق عرضي.
        </Paragraph>

        <SubHeading>
          راقب موقع الإغلاق داخل نطاق الشمعة
        </SubHeading>

        <Paragraph>
          قد تكون الشمعتان خضراوين وتحققان
          ارتفاعاً متشابهاً من الافتتاح إلى
          الإغلاق، لكن إغلاق إحداهما بالقرب
          من أعلى سعر قد يختلف في دلالته
          عن إغلاق الأخرى بعيداً عن القمة
          مع ظل علوي طويل.
        </Paragraph>

        <Paragraph>
          وتساعد هذه المقارنة على فهم مقدار
          التراجع عن المستويات التي اختبرها
          السعر، ومدى وضوح الحركة خلال الفترة.
        </Paragraph>

        <SubHeading>
          قراءة الشموع على منصة ميتاتريدر
        </SubHeading>

        <Paragraph>
          يمكن اختيار الرسم بالشموع اليابانية
          من أدوات الرسم البياني في MT4 أو
          MT5، ثم تحديد الإطار الزمني المناسب
          للدراسة.
        </Paragraph>

        <Paragraph>
          كما يمكن استخدام نافذة البيانات
          (Data Window) للاطلاع على أسعار
          الافتتاح والأعلى والأدنى والإغلاق
          لكل شمعة، بدلاً من الاعتماد على
          التقدير البصري وحده.
        </Paragraph>

        <Paragraph>
          ومن المهم الانتباه إلى نوع السعر
          الذي تعتمد عليه بيانات الرسم،
          فقد تعرض بعض المنصات شموعاً
          مبنية على سعر Bid، بينما تختلف
          أسعار تنفيذ بعض الأوامر بسبب
          الفرق بين Bid وAsk. ويمكن فهم
          هذه العلاقة من خلال مقال{" "}
          <ArticleLink href={LINKS.spread}>
            السبريد الثابت والمتغير
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7: PATTERN DIRECTORY
      ===================================================== */}

      <ArticleSection
        id="candlestick-patterns"
        eyebrow="نماذج الشموع"
        title="أهم نماذج الشموع اليابانية التي يجب أن تعرفها"
      >
        <Paragraph>
          تظهر نماذج الشموع اليابانية عندما
          تتخذ العلاقة بين الجسم والظلال
          والاتجاه السابق أشكالاً متكررة.
          ويمكن تصنيف بعض النماذج على أنها
          انعكاسية محتملة، بينما تعكس نماذج
          أخرى التردد أو استمرار الحركة.
        </Paragraph>

        <PatternDirectory />

        <SubHeading>
          شمعة الدوجي (Doji)
        </SubHeading>

        <Paragraph>
          تتشكل عندما يتقارب سعر الافتتاح
          والإغلاق إلى درجة كبيرة، وقد
          تشير إلى توازن أو تردد مؤقت.
          وتوجد منها أنواع مختلفة بحسب
          موقع الجسم وطول الظلال.
        </Paragraph>

        <Paragraph>
          راجع{" "}
          <ArticleLink href={LINKS.doji}>
            شرح شمعة الدوجي وأنواعها
          </ArticleLink>{" "}
          للتعرف على الأشكال المختلفة ودلالاتها.
        </Paragraph>

        <SubHeading>
          شمعة المطرقة (Hammer)
        </SubHeading>

        <Paragraph>
          تتميز بجسم صغير بالقرب من أعلى
          نطاقها وظل سفلي طويل، وتظهر بعد
          انخفاض سعري. وقد تكون إشارة
          مبكرة إلى رفض الأسعار المنخفضة
          ومحاولة انعكاس الاتجاه.
        </Paragraph>

        <Paragraph>
          تعرف على{" "}
          <ArticleLink href={LINKS.hammer}>
            شروط تكوّن شمعة المطرقة
          </ArticleLink>{" "}
          وكيف تختلف عن الشموع المتشابهة معها.
        </Paragraph>

        <SubHeading>
          شمعة الرجل المشنوق (Hanging Man)
        </SubHeading>

        <Paragraph>
          تتشابه مع المطرقة من حيث الشكل،
          لكنها تظهر بعد ارتفاع سعري،
          وقد تعكس ظهور ضغط بيعي أو
          تراجع استقرار الاتجاه الصاعد.
        </Paragraph>

        <Paragraph>
          اقرأ{" "}
          <ArticleLink href={LINKS.hangingMan}>
            شرح شمعة الرجل المشنوق
          </ArticleLink>{" "}
          لفهم سياق النموذج وأهمية التأكيد.
        </Paragraph>

        <SubHeading>
          شمعة المطرقة المقلوبة (Inverted Hammer)
        </SubHeading>

        <Paragraph>
          تتميز بجسم صغير قرب أدنى نطاقها
          وظل علوي طويل، وقد تظهر بعد
          اتجاه هابط عندما يحاول السعر
          الصعود قبل أن يتراجع عن
          مستوى القمة.
        </Paragraph>

        <Paragraph>
          تعرف على{" "}
          <ArticleLink href={LINKS.invertedHammer}>
            شمعة المطرقة المقلوبة
          </ArticleLink>{" "}
          وأهم شروط تفسيرها.
        </Paragraph>

        <SubHeading>
          شمعة الشهاب (Shooting Star)
        </SubHeading>

        <Paragraph>
          تتشابه في شكلها مع المطرقة
          المقلوبة، لكنها تظهر بعد حركة
          صاعدة، وقد تشير إلى رفض الأسعار
          المرتفعة واحتمال ضعف الاتجاه.
        </Paragraph>

        <Paragraph>
          للمزيد من الأمثلة، راجع{" "}
          <ArticleLink href={LINKS.shootingStar}>
            شرح شمعة الشهاب في التداول
          </ArticleLink>
          .
        </Paragraph>

        <ContextComparison />
      </ArticleSection>

      <FeaturedBrokerCard broker={broker} />

      {/* =====================================================
          SECTION 8: SINGLE AND MULTIPLE PATTERNS
      ===================================================== */}

      <ArticleSection
        id="single-multiple-patterns"
        eyebrow="تصنيف نماذج الشموع"
        title="الفرق بين نماذج الشموع الفردية والمركبة"
      >
        <Paragraph>
          لا تتكون جميع نماذج الشموع
          اليابانية من شمعة واحدة. فهناك
          نماذج تعتمد على العلاقة بين
          شمعتين أو ثلاث شمعات متتالية.
        </Paragraph>

        <Panel
          title="تصنيف النماذج وفق عدد الشموع"
          icon={<Layers3 size={21} />}
        >
          <DataTable
            minWidth={460}
            headers={[
              "التصنيف",
              "عدد الشموع",
              "أمثلة",
            ]}
            rows={[
              [
                "نماذج فردية",
                "شمعة واحدة",
                "الدوجي، المطرقة، الشهاب",
              ],
              [
                "نماذج ثنائية",
                "شمعتان",
                "الابتلاع الصاعد والهابط",
              ],
              [
                "نماذج ثلاثية",
                "ثلاث شمعات",
                "نجمة الصباح ونجمة المساء",
              ],
              [
                "نماذج متعددة",
                "أربع شمعات أو أكثر",
                "الطرق الثلاث الصاعدة والهابطة",
              ],
            ]}
          />
        </Panel>

        <CompositePatternCards />

        <SubHeading>
          النماذج الانعكاسية والاستمرارية
        </SubHeading>

        <Paragraph>
          تحاول النماذج الانعكاسية وصف
          ظروف قد يتغير فيها اتجاه السوق
          القائم، بينما تصف النماذج
          الاستمرارية ظروف التوقف أو
          التصحيح المؤقت قبل احتمال
          استئناف الاتجاه السابق.
        </Paragraph>

        <Paragraph>
          ومن المهم التفريق بين نماذج
          الشموع قصيرة التكوين والنماذج
          السعرية الأكبر، مثل{" "}
          <ArticleLink href={LINKS.headShoulders}>
            نموذج الرأس والكتفين
          </ArticleLink>
          ، الذي يتكون عادة عبر سلسلة
          أطول من الحركات والقمم والقيعان.
        </Paragraph>

        <Note
          title="عدد الشموع لا يحدد قوة النموذج وحده"
          tone="blue"
        >
          ليس كل نموذج مكون من ثلاث شمعات
          أقوى بالضرورة من نموذج مكون من
          شمعة واحدة. يجب تقييم السياق
          والقواعد الفنية وطبيعة السوق
          بدلاً من الاعتماد على عدد الشموع.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 9: MARKET CONTEXT
      ===================================================== */}

      <ArticleSection
        id="market-context"
        eyebrow="السياق الفني"
        title="كيف تقرأ الشموع اليابانية ضمن اتجاه السوق؟"
      >
        <Paragraph>
          لا يمكن تفسير الشمعة بمعزل عن
          الحركة التي سبقتها. فقد يحمل
          الجسم الصغير أو الظل الطويل
          دلالة مختلفة تماماً في قمة
          اتجاه صاعد مقارنة بقاع
          اتجاه هابط.
        </Paragraph>

        <MarketContextCards />

        <SubHeading>
          قراءة الشموع في الاتجاه الصاعد
        </SubHeading>

        <Paragraph>
          قد تتخلل الاتجاه الصاعد شمعات
          هابطة عديدة دون أن يتغير الهيكل
          العام للحركة. وحتى ظهور نموذج
          انعكاسي محتمل لا يعني أن
          القمم والقيعان الصاعدة قد
          توقفت فعلياً.
        </Paragraph>

        <SubHeading>
          قراءة الشموع في الاتجاه الهابط
        </SubHeading>

        <Paragraph>
          يمكن أن تظهر شمعة صاعدة كبيرة
          داخل اتجاه هابط نتيجة ارتداد
          أو تصحيح مؤقت. لذلك يجب
          النظر إلى المستويات التي وصل
          إليها السعر بعد الارتداد
          ومقارنتها بالقمم السابقة.
        </Paragraph>

        <SubHeading>
          قراءة الشموع في الأسواق العرضية
        </SubHeading>

        <Paragraph>
          تتكرر الشموع ذات الألوان
          المختلفة والظلال الطويلة
          أثناء التذبذب بين الدعم
          والمقاومة. وقد تعطي النماذج
          المتكونة في منتصف النطاق
          معلومات أقل من النماذج
          الواقعة قرب حدوده المهمة.
        </Paragraph>

        <SubHeading>
          أهمية الدعم والمقاومة
        </SubHeading>

        <Paragraph>
          تساعد مستويات الدعم والمقاومة
          على تحديد المناطق التي سبق
          أن تغير عندها سلوك السعر.
          وعندما يظهر نموذج شموع قريباً
          من إحدى هذه المناطق، يمكن
          تقييم ما إذا كانت الحركة
          تعكس اختباراً للمستوى أو
          اختراقاً أو رفضاً سعرياً.
        </Paragraph>

        <SupportResistanceExamples />

        <Paragraph>
          ويمكن دراسة هذه المناطق أيضاً
          باستخدام{" "}
          <ArticleLink href={LINKS.fibonacci}>
            مستويات فيبوناتشي
          </ArticleLink>{" "}
          أو مقارنة حركة السعر مع
          مؤشرات الزخم مثل{" "}
          <ArticleLink href={LINKS.macd}>
            مؤشر MACD
          </ArticleLink>{" "}
          ومفهوم{" "}
          <ArticleLink href={LINKS.divergence}>
            الدايفرجنس
          </ArticleLink>
          ، مع إدراك أن اجتماع عدة
          إشارات لا يضمن صحة التوقع.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10: PRACTICAL EXAMPLES
      ===================================================== */}

      <ArticleSection
        id="practical-examples"
        eyebrow="أمثلة تطبيقية"
        title="أمثلة عملية على قراءة الشموع في الفوركس والذهب والأسهم"
      >
        <SubHeading>
          المثال الأول: قراءة شمعة على زوج EUR/USD
        </SubHeading>

        <Paragraph>
          لنفترض أن زوج اليورو مقابل
          الدولار شكل الشمعة التالية
          على إطار الساعة بعد انخفاض
          سعري:
        </Paragraph>

        <Panel
          title="تحليل شمعة ذات ظل سفلي طويل"
          icon={<ChartCandlestick size={21} />}
        >
          <div className="grid items-center gap-3 sm:grid-cols-2">
            <CandleChart
              candles={[
                {
                  open: 1.0900,
                  high: 1.0910,
                  low: 1.0860,
                  close: 1.0908,
                },
              ]}
              label="شمعة افتراضية لزوج اليورو مقابل الدولار ذات ظل سفلي طويل"
            />

            <DataTable
              minWidth={0}
              headers={["السعر", "القيمة"]}
              rows={[
                ["الافتتاح", "1.0900"],
                ["الأعلى", "1.0910"],
                ["الأدنى", "1.0860"],
                ["الإغلاق", "1.0908"],
                ["الجسم", "8 نقاط"],
                ["الظل السفلي", "40 نقطة"],
                ["الظل العلوي", "2 نقطة"],
              ]}
            />
          </div>
        </Panel>

        <Paragraph>
          يوضح المثال أن السعر هبط
          بصورة ملحوظة ثم تعافى ليغلق
          أعلى الافتتاح، مع جسم صغير
          مقارنة بالظل السفلي.
        </Paragraph>

        <Paragraph>
          إذا ظهرت الشمعة بعد اتجاه
          هابط، فقد تتوافق مع شكل
          المطرقة. أما إذا ظهرت بعد
          ارتفاع سعري، فقد تتوافق مع
          نموذج الرجل المشنوق.
        </Paragraph>

        <Paragraph>
          يمكن فهم خصائص حركة هذا
          الزوج بصورة أوسع من خلال{" "}
          <ArticleLink href={LINKS.eurusd}>
            دليل تداول اليورو مقابل الدولار
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          المثال الثاني: قراءة شمعة على الذهب
        </SubHeading>

        <Paragraph>
          لنفترض أن الذهب افتتح إحدى
          الفترات عند 2600 دولار،
          وصعد إلى 2625 دولاراً،
          ثم سجل أدنى سعر عند
          2598 دولاراً وأغلق عند
          2603 دولارات.
        </Paragraph>

        <Paragraph>
          في هذه الحالة، تبلغ المسافة
          بين الافتتاح والإغلاق ثلاثة
          دولارات فقط، بينما يبلغ
          طول الظل العلوي 22 دولاراً.
          وهذا يعني أن الذهب تخلى
          عن جزء كبير من ارتفاعه
          قبل الإغلاق.
        </Paragraph>

        <Panel
          title="تفاصيل الحركة السعرية في مثال الذهب"
          icon={<Activity size={21} />}
          footnote="أسعار افتراضية لغرض الشرح وليست أسعاراً مباشرة للذهب."
        >
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              ["الافتتاح", "$2,600"],
              ["أعلى سعر", "$2,625"],
              ["أدنى سعر", "$2,598"],
              ["الإغلاق", "$2,603"],
            ].map(([title, value]) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-white p-3 text-center"
              >
                <div className="text-[11px] text-slate-500">
                  {title}
                </div>

                <div
                  dir="ltr"
                  className="mt-2 text-lg font-black tabular-nums text-[#102747]"
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          وقد تتشكل مثل هذه الحركة
          قرب مقاومة أو خلال صدور
          بيانات اقتصادية مهمة، وهو
          ما يوضح ضرورة مراعاة
          <ArticleLink href={LINKS.calendar}>
            {" "}جدول الأخبار الاقتصادية
          </ArticleLink>{" "}
          إلى جانب قراءة الرسم البياني.
        </Paragraph>

        <SubHeading>
          المثال الثالث: قراءة شمعة على سهم
        </SubHeading>

        <Paragraph>
          إذا افتتح سهم عند 50
          دولاراً، وسجل أعلى سعر
          عند 52 دولاراً وأدنى سعر
          عند 47 دولاراً وأغلق عند
          48 دولاراً، فإن الشمعة
          تكون هابطة، ويبلغ طول
          جسمها دولارين، بينما
          يبلغ نطاقها الكامل خمسة
          دولارات.
        </Paragraph>

        <Paragraph>
          وقد يكون هذا الانخفاض
          مرتبطاً بإعلان نتائج
          الشركة أو تغير توقعات
          المستثمرين أو تحركات
          السوق العام. لذلك ينبغي
          التمييز بين وصف الحركة
          السعرية وتفسير أسبابها،
          وهو أحد أوجه الاختلاف
          بين التحليل الفني و
          <ArticleLink href={LINKS.fundamental}>
            التحليل الأساسي
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11: CHART TYPES
      ===================================================== */}

      <ArticleSection
        id="chart-types"
        eyebrow="أنواع الرسوم البيانية"
        title="الفرق بين الشموع اليابانية والرسم الخطي والأعمدة"
      >
        <Paragraph>
          تعرض منصات التداول عدة أنواع
          من الرسوم البيانية، ولكل
          منها طريقة مختلفة لتقديم
          المعلومات السعرية. وتعد
          الشموع اليابانية من أكثر
          هذه الطرق شيوعاً بسبب
          سهولة ملاحظة العلاقة
          بين الافتتاح والإغلاق
          والحدود السعرية للفترة.
        </Paragraph>

        <ChartTypesComparison />

        <Panel
          title="مقارنة المعلومات التي يعرضها كل رسم بياني"
          icon={<Scale size={21} />}
        >
          <DataTable
            minWidth={460}
            headers={[
              "المعلومة",
              "الشموع",
              "الأعمدة",
              "الرسم الخطي",
            ]}
            rows={[
              ["سعر الافتتاح", "نعم", "نعم", "عادة لا"],
              ["أعلى سعر", "نعم", "نعم", "عادة لا"],
              ["أدنى سعر", "نعم", "نعم", "عادة لا"],
              ["سعر الإغلاق", "نعم", "نعم", "عادة نعم"],
              ["جسم مرئي للشمعة", "نعم", "لا", "لا"],
              ["وضوح الاتجاه", "جيد", "جيد", "مبسط"],
            ]}
          />
        </Panel>

        <Paragraph>
          لا تعرض الشموع اليابانية
          معلومات سعرية أساسية أكثر
          من أعمدة OHLC التقليدية،
          لكنها تقدم المعلومات نفسها
          بأسلوب بصري مختلف، مما يسهل
          التعرف على بعض العلاقات
          والنماذج.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12: LIMITATIONS
      ===================================================== */}

      <ArticleSection
        id="limitations"
        eyebrow="حدود التحليل"
        title="ما الذي لا تخبرك به الشموع اليابانية؟"
      >
        <Paragraph>
          رغم أهمية الشموع في دراسة
          حركة الأسعار، توجد معلومات
          لا يمكن استنتاجها بدقة
          من شكل شمعة واحدة.
          ويعد فهم هذه الحدود ضرورياً
          لتجنب تفسير كل حركة على
          أنها إشارة مؤكدة.
        </Paragraph>

        <SubHeading>
          الشمعة لا تكشف المسار الكامل للسعر
        </SubHeading>

        <Paragraph>
          تخبرنا بيانات OHLC بأعلى
          وأدنى سعر خلال الفترة، لكنها
          لا تكشف بالضرورة أيهما حدث
          أولاً، أو عدد مرات زيارة
          السعر لكل مستوى.
        </Paragraph>

        <IntracandlePaths />

        <Paragraph>
          قد تنتج الشمعة النهائية نفسها
          عن مسارات داخلية مختلفة
          تماماً. ويمكن الاطلاع على
          إطار زمني أصغر للحصول على
          تفاصيل إضافية، مع بقاء
          حدود دقة البيانات المستخدمة.
        </Paragraph>

        <SubHeading>
          الشموع لا تعرض حجم التداول تلقائياً
        </SubHeading>

        <Paragraph>
          لا يمثل طول الشمعة مقدار
          حجم التداول أو عدد الصفقات.
          فقد يتحرك السعر بمسافة
          كبيرة في ظروف منخفضة
          السيولة، بينما يبقى نطاق
          الحركة محدوداً رغم ارتفاع
          نشاط التداول في ظروف أخرى.
        </Paragraph>

        <Paragraph>
          وفي سوق الفوركس الفوري،
          يعرض كثير من مزودي البيانات
          حجم التيكات (Tick Volume)
          باعتباره مقياساً لنشاط
          تحديث الأسعار، وليس سجلاً
          مركزياً شاملاً لحجم التداول
          في السوق العالمية.
        </Paragraph>

        <SubHeading>
          الشموع لا تضمن استمرار الاتجاه أو انعكاسه
        </SubHeading>

        <Paragraph>
          قد يظهر نموذج المطرقة بعد
          الهبوط ثم يستمر السعر في
          انخفاضه، وقد تظهر شمعة
          الشهاب قبل استئناف الاتجاه
          الصاعد. فالأنماط الفنية
          تصف ظروفاً احتمالية،
          وتظل عرضة للفشل.
        </Paragraph>

        <Paragraph>
          ولهذا ينبغي عند تقييم أي
          منهجية مراعاة{" "}
          <ArticleLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال
          </ArticleLink>
          ، وتكاليف التداول وإمكان
          حدوث{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>{" "}
          ومخاطر{" "}
          <ArticleLink href={LINKS.leverage}>
            الرافعة المالية المرتفعة
          </ArticleLink>
          .
        </Paragraph>

        <Note
          title="الشموع اليابانية أداة لفهم السعر وليست أداة لمعرفة المستقبل"
          tone="amber"
        >
          لا يثبت نجاح نموذج في مثال
          تاريخي أنه سيحقق النتيجة نفسها
          مستقبلاً. ويحتاج تقييم أي
          استراتيجية إلى قواعد واضحة
          واختبارات مناسبة تشمل
          تكاليف التداول والمخاطر
          وظروف السوق المختلفة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 13: COMMON MISTAKES
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="أخطاء المتداولين"
        title="أخطاء شائعة عند تعلم قراءة الشموع اليابانية"
      >
        <Paragraph>
          يقع كثير من المبتدئين في
          خطأ التعامل مع الشموع
          اليابانية على أنها مجموعة
          من الإشارات الجاهزة. إذ
          يحاولون ربط كل لون أو شكل
          بقرار تداول مباشر، دون
          مراعاة الاتجاه والتقلبات
          والسياق المحيط.
        </Paragraph>

        <CommonMistakes />

        <SubHeading>
          كيف تطور قدرتك على قراءة الشموع؟
        </SubHeading>

        <BulletList
          items={[
            <>
              ابدأ بفهم الأسعار الأربعة لكل شمعة قبل
              الانتقال إلى النماذج المركبة.
            </>,
            <>
              قارن أشكال الشموع على أطر زمنية متعددة،
              ولاحظ اختلاف التفاصيل والاتجاهات.
            </>,
            <>
              افصل بين وصف الحركة السعرية
              والتوقعات المتعلقة بالحركة القادمة.
            </>,
            <>
              راجع الحالات التي فشلت فيها النماذج،
              وليس الأمثلة الناجحة فقط.
            </>,
            <>
              استخدم البيانات التاريخية والحسابات
              التجريبية للتعلم دون تعريض رأس مال
              حقيقي للمخاطر.
            </>,
          ]}
        />

        <Paragraph>
          كما يمكنك استخدام{" "}
          <ArticleLink href={LINKS.technicalSnapshot}>
            صفحة التحليل الفني
          </ArticleLink>{" "}
          لمتابعة المؤشرات الفنية،
          والاستفادة من{" "}
          <ArticleLink href={LINKS.riskCalculator}>
            حاسبة المخاطر
          </ArticleLink>{" "}
          في فهم العلاقة بين حجم
          الصفقة والمسافة السعرية
          والمخاطرة النظرية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14: PRACTICE
      ===================================================== */}

      <ArticleSection
        id="practical-test"
        eyebrow="تطبيق ما تعلمته"
        title="اختبر فهمك لطريقة قراءة الشموع اليابانية"
      >
        <Paragraph>
          بعد التعرف على مكونات
          الشمعة وأشكالها المختلفة،
          حاول تحليل الأمثلة التالية
          قبل إظهار الإجابات، لمعرفة
          مدى قدرتك على تفسير البيانات
          السعرية بطريقة صحيحة.
        </Paragraph>

        <ReadingPractice />

        <Paragraph>
          الهدف من هذه التمارين ليس
          معرفة ما إذا كانت الشمعة
          التالية سترتفع أم تنخفض،
          بل القدرة على فهم ما حدث
          بالفعل خلال الفترة، والتعرف
          على المعلومات التي تحتاجها
          قبل تكوين توقع فني.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15: CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="الخلاصة"
        title="خلاصة كيفية قراءة الشموع اليابانية"
      >
        <Paragraph>
          يبدأ تعلم قراءة الشموع
          اليابانية بفهم العلاقة
          بين سعر الافتتاح والإغلاق
          وأعلى وأدنى سعر. ويعرض
          جسم الشمعة التغير الصافي
          خلال الفترة، بينما تحدد
          الظلال نطاق الحركة خارج
          الجسم.
        </Paragraph>

        <Paragraph>
          وبعد إتقان هذه الأساسيات،
          يصبح من الأسهل التعرف على
          النماذج الفردية والمركبة
          وتقييم موقعها ضمن اتجاه
          السوق ومستويات الدعم
          والمقاومة.
        </Paragraph>

        <Panel
          title="ما الذي يجب أن تتذكره عند قراءة أي شمعة؟"
          icon={<CheckCircle2 size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              "لون الشمعة يصف الافتتاح مقارنة بالإغلاق.",
              "الجسم يوضح مقدار التغير السعري الصافي.",
              "الظلال تعرض أقصى المستويات التي وصل إليها السعر.",
              "حجم الشمعة يفسر مقارنة بالتقلبات المحيطة.",
              "مكان النموذج أهم من حفظ شكله فقط.",
              "النموذج الفني لا يضمن اتجاه الحركة التالية.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3"
              >
                <CheckCircle2
                  size={17}
                  className="mt-1 shrink-0 text-emerald-600"
                />

                <div className="text-[12px] leading-7 text-slate-700 sm:text-[13px]">
                  {item}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          إن الهدف من تحليل الشموع
          ليس حفظ أكبر عدد ممكن من
          الأسماء، وإنما تطوير القدرة
          على قراءة حركة الأسعار
          بطريقة منظمة وفهم حدود
          المعلومات التي يقدمها
          الرسم البياني.
        </Paragraph>

        <RelatedResources />

        <SourcesPanel />
      </ArticleSection>

      {/* =====================================================
          SECTION 16: FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول قراءة الشموع اليابانية"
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
          title="تنبيه المخاطر"
          tone="amber"
        >
          يقدم هذا المقال معلومات تعليمية
          عامة حول الشموع اليابانية والتحليل
          الفني، ولا يتضمن توصيات بشراء أو
          بيع أي أصل مالي. جميع الأسعار
          والأمثلة والرسوم التوضيحية افتراضية
          لأغراض الشرح. ينطوي تداول الفوركس
          وعقود الفروقات والأدوات المالية
          ذات الرافعة المالية على مخاطر
          مرتفعة، وقد يؤدي إلى خسارة جزء
          من رأس المال أو كامله، وقد
          تتجاوز الخسائر الإيداع الأولي في
          بعض الحالات وفق شروط الحساب
          والحماية التنظيمية المتاحة.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}