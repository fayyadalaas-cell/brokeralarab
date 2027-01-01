import Link from "next/link";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  ArrowLeft,
  AlertTriangle,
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

export const dynamic = "force-dynamic";

const SLUG = "morning-star-evening-star-patterns";

const CATEGORY = "تعلم التداول";

const CATEGORY_HREF = "/learn-trading";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "نموذجا نجمة الصباح والمساء في التداول",

  shortTitle: "نجمة الصباح والمساء",

  seoTitle: "نموذجا نجمة الصباح والمساء في التداول",

  description:
    "تعرف على نموذجي نجمة الصباح ونجمة المساء في الشموع اليابانية، وشروط تكوّنهما والفرق بينهما وكيفية تأكيد الانعكاس السعري مع أمثلة ورسوم توضيحية.",

  subcategory: CATEGORY,

  articleType: "نماذج الشموع اليابانية",

  author: "فريق بروكر العرب",

  published: "2027-01-01",

  modified: "2027-01-01",

  heroAlt:
    "نموذجا نجمة الصباح ونجمة المساء المكونان من ثلاث شمعات يابانية عند انعكاس الاتجاه السعري",

  heroCaption:
    "نجمة الصباح ونجمة المساء نموذجان انعكاسيان يتكون كل منهما من ثلاث شمعات، ويعكسان تغيراً محتملاً في اتجاه حركة السعر.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  education: "/learn-trading",

  candlesticks:
    "/articles/how-to-read-candlestick-charts",

  technical:
    "/articles/what-is-technical-analysis",

  fundamental:
    "/articles/what-is-fundamental-analysis",

  doji:
    "/articles/doji-candlestick-pattern",

  hammer:
    "/articles/hammer-candlestick-pattern",

  hangingMan:
    "/articles/hanging-man-candlestick-pattern",

  invertedHammer:
    "/articles/inverted-hammer-candlestick-pattern",

  shootingStar:
    "/articles/shooting-star-candlestick-pattern",

  gaps:
    "/articles/price-gaps-trading",

  divergence:
    "/articles/divergence-in-trading",

  macd:
    "/articles/macd-indicator",

  atr:
    "/articles/atr-indicator",

  fibonacci:
    "/articles/fibonacci-trading-levels",

  headShoulders:
    "/articles/head-and-shoulders-pattern",

  risk:
    "/articles/forex-risk-money-management",

  pip:
    "/articles/what-is-pip-in-forex",

  eurusd:
    "/articles/how-to-trade-eurusd",

  gold:
    "/articles/gold-trading-for-beginners",

  spread:
    "/articles/fixed-vs-variable-spread",

  slippage:
    "/articles/forex-slippage",

  leverage:
    "/articles/high-leverage-trading-risks",

  calendar:
    "/tools/economic-calendar",

  riskCalculator:
    "/tools/risk-calculator",

  technicalSnapshot:
    "/technical-analysis",

  equiti:
    "/brokers/equiti",
};

/* =========================================================
   REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "TradingView – Morning Star (Bullish)",

    url:
      "https://www.tradingview.com/support/solutions/43000583787-morning-star-bullish/",
  },
  {
    title: "TradingView – Evening Star (Bearish)",

    url:
      "https://www.tradingview.com/support/solutions/43000583772-evening-star-bearish/",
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
    "نجمة الصباح",
    "نجمة المساء",
    "الشموع اليابانية",
    "نماذج الشموع الثلاثية",
    "التحليل الفني",
    "النماذج الانعكاسية",
    "Morning Star",
    "Evening Star",
  ],

  keywords: [
    "نموذج نجمة الصباح",
    "نموذج نجمة المساء",
    "شمعة نجمة الصباح",
    "شمعة نجمة المساء",
    "نجمة الصباح والمساء في التداول",
    "الفرق بين نجمة الصباح ونجمة المساء",
    "شرح نموذج نجمة الصباح",
    "شرح نموذج نجمة المساء",
    "نجمة الصباح في الفوركس",
    "نجمة المساء في الفوركس",
    "نجمة الصباح في الذهب",
    "نجمة الصباح الدوجي",
    "نجمة المساء الدوجي",
    "نماذج الشموع اليابانية الثلاثية",
    "الشموع اليابانية الانعكاسية",
    "تأكيد نموذج نجمة الصباح",
    "Morning Star Candlestick Pattern",
    "Evening Star Candlestick Pattern",
    "Morning Doji Star",
    "Evening Doji Star",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Morning Star Candlestick Pattern",
    },
    {
      "@type": "Thing",
      name: "Evening Star Candlestick Pattern",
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
      name: "Trend Reversal",
    },
  ],

  sources: SOURCES.map(({ title, url }) => ({
    title,
    url,
  })),
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "morning-star",
    label: "ما هو نموذج نجمة الصباح؟",
  },
  {
    id: "evening-star",
    label: "ما هو نموذج نجمة المساء؟",
  },
  {
    id: "pattern-comparison",
    label: "الفرق بين نجمة الصباح والمساء",
  },
  {
    id: "pattern-psychology",
    label: "سيكولوجية المشترين والبائعين",
  },
  {
    id: "midpoint-rule",
    label: "أهمية منتصف الشمعة الأولى",
  },
  {
    id: "price-gaps",
    label: "الفجوات السعرية في النموذجين",
  },
  {
    id: "doji-star-patterns",
    label: "نجمة الصباح والمساء الدوجي",
  },
  {
    id: "pattern-confirmation",
    label: "كيفية تأكيد النموذجين",
  },
  {
    id: "practical-examples",
    label: "أمثلة عملية بالأرقام",
  },
  {
    id: "pattern-failure",
    label: "متى يفشل النموذج؟",
  },
  {
    id: "timeframes",
    label: "الأطر الزمنية المناسبة",
  },
  {
    id: "other-patterns",
    label: "الفرق عن نماذج الشموع الأخرى",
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
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question:
      "ما هو نموذج نجمة الصباح في التداول؟",

    answer:
      "نجمة الصباح نموذج انعكاسي صاعد محتمل يتكون من ثلاث شمعات بعد اتجاه هابط: شمعة هابطة طويلة، ثم شمعة صغيرة الجسم، ثم شمعة صاعدة واضحة تغلق داخل جسم الشمعة الأولى، ويفضل أن تتجاوز منتصفه.",
  },
  {
    question:
      "ما هو نموذج نجمة المساء في التداول؟",

    answer:
      "نجمة المساء نموذج انعكاسي هابط محتمل يتكون من ثلاث شمعات بعد اتجاه صاعد: شمعة صاعدة طويلة، ثم شمعة صغيرة الجسم، ثم شمعة هابطة واضحة تغلق داخل جسم الشمعة الأولى، ويفضل أن يكون إغلاقها أدنى من منتصفه.",
  },
  {
    question:
      "ما الفرق بين نجمة الصباح ونجمة المساء؟",

    answer:
      "تظهر نجمة الصباح بعد انخفاض سعري وتشير إلى احتمال انعكاس الاتجاه نحو الصعود، بينما تظهر نجمة المساء بعد ارتفاع سعري وتشير إلى احتمال انعكاسه نحو الهبوط.",
  },
  {
    question:
      "هل يشترط وجود فجوة سعرية في النموذج؟",

    answer:
      "يتضمن التعريف الكلاسيكي للنجوم انفصال جسم الشمعة الوسطى عن جسم الشمعة الأولى. لكن بعض المتداولين يستخدمون تعريفات أكثر مرونة في الفوركس والأسواق شبه المستمرة، حيث تقل الفجوات بين الشموع المتتالية. لذلك تختلف شروط التعرف على النموذج بحسب المنهجية.",
  },
  {
    question:
      "هل يجب أن تكون الشمعة الوسطى دوجي؟",

    answer:
      "لا. يمكن أن تكون الشمعة الوسطى صاعدة أو هابطة بشرط أن يكون جسمها صغيراً نسبياً. وإذا كان افتتاحها وإغلاقها متطابقين أو متقاربين جداً، فقد يتشكل نموذج نجمة الصباح الدوجي أو نجمة المساء الدوجي.",
  },
  {
    question:
      "كيف يتم تأكيد نموذج نجمة الصباح أو المساء؟",

    answer:
      "يبدأ التقييم باكتمال الشمعة الثالثة ومراجعة إغلاقها مقارنة بجسم الشمعة الأولى، ثم دراسة الاتجاه السابق ومستويات الدعم والمقاومة والحركة السعرية اللاحقة. ولا يضمن أي أسلوب تأكيد نجاح الانعكاس.",
  },
  {
    question:
      "هل نجمة الصباح أقوى من شمعة المطرقة؟",

    answer:
      "لا توجد أفضلية ثابتة لجميع الأسواق. توفر نجمة الصباح معلومات عبر ثلاث فترات متتالية، بينما تصف المطرقة حركة فترة واحدة. وتتوقف فاعلية كل نموذج على السوق والسياق وقواعد اختباره.",
  },
  {
    question:
      "ما أفضل إطار زمني لنموذجي نجمة الصباح والمساء؟",

    answer:
      "يمكن أن يظهر النموذجان على أطر زمنية مختلفة، ولا يوجد إطار يضمن دقة أعلى دائماً. تساعد أطر الساعة والأربع ساعات واليومي على دراسة النماذج ضمن حركة سعرية أوسع، بينما تعرض الأطر الأصغر تفاصيل وتقلبات أكثر.",
  },
  {
    question:
      "هل يمكن استخدام نجمة الصباح والمساء في تداول الذهب؟",

    answer:
      "نعم، يمكن دراسة النموذجين على الرسوم البيانية للذهب والفوركس والأسهم وغيرها، مع مراعاة اختلاف التقلبات والسيولة وساعات التداول ومواصفات الأدوات المالية.",
  },
  {
    question:
      "هل يضمن النموذجان انعكاس الاتجاه؟",

    answer:
      "لا. يصف النموذجان تغيراً محتملاً في سلوك السعر، وقد يستأنف السوق اتجاهه السابق حتى بعد اكتمال الشموع الثلاث. ولا يمكن اعتبار أي نموذج شموع ضماناً لتحقيق الأرباح أو توقع اتجاه السوق.",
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
   FEATURED BROKER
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
      .eq("slug", "equiti")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error(
        "[Star Patterns Featured Broker]",
        error.message
      );

      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error(
      "[Star Patterns Featured Broker]",
      error
    );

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
   SHARED ARTICLE COMPONENTS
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

      <div className="p-3 sm:p-5">
        {children}
      </div>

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
                  className={`border-b border-slate-200 px-3 py-3.5 leading-7 ${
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
   CHART TYPES AND DATA
========================================================= */

type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

type ChartLevel = {
  value: number;
  color: string;
};

type Highlight = {
  from: number;
  to: number;
};

const MORNING: Candle[] = [
  { open: 100, high: 104, low: 86, close: 90 },
  { open: 90, high: 94, low: 75, close: 78 },
  { open: 78, high: 82, low: 64, close: 67 },
  { open: 67, high: 70, low: 39, close: 42 },
  { open: 35, high: 40, low: 28, close: 37 },
  { open: 43, high: 67, low: 40, close: 64 },
  { open: 64, high: 78, low: 60, close: 75 },
  { open: 75, high: 93, low: 71, close: 89 },
];

const EVENING: Candle[] = [
  { open: 10, high: 28, low: 7, close: 24 },
  { open: 24, high: 41, low: 21, close: 38 },
  { open: 38, high: 54, low: 35, close: 51 },
  { open: 51, high: 81, low: 48, close: 78 },
  { open: 85, high: 93, low: 82, close: 83 },
  { open: 77, high: 80, low: 52, close: 55 },
  { open: 55, high: 60, low: 36, close: 40 },
  { open: 40, high: 43, low: 19, close: 22 },
];

const MORNING_CLASSIC = MORNING.slice(3, 6);

const EVENING_CLASSIC = EVENING.slice(3, 6);

const MORNING_DOJI: Candle[] = [
  { open: 67, high: 70, low: 39, close: 42 },
  { open: 35, high: 40, low: 28, close: 35 },
  { open: 43, high: 67, low: 40, close: 64 },
];

const EVENING_DOJI: Candle[] = [
  { open: 51, high: 81, low: 48, close: 78 },
  { open: 85, high: 93, low: 82, close: 85 },
  { open: 77, high: 80, low: 52, close: 55 },
];

const MORNING_CONTINUOUS: Candle[] = [
  { open: 95, high: 100, low: 60, close: 64 },
  { open: 64, high: 68, low: 55, close: 62 },
  { open: 62, high: 98, low: 60, close: 95 },
];

/* =========================================================
   CANDLE CHART
========================================================= */

function CandleChart({
  candles,
  label,
  highlight,
  levels = [],
  showNumbers = false,
}: {
  candles: Candle[];
  label: string;
  highlight?: Highlight;
  levels?: ChartLevel[];
  showNumbers?: boolean;
}) {
  const width = 380;

  const height = 220;

  const paddingX = 30;

  const paddingY = 24;

  const maximum = Math.max(
    ...candles.map((item) => item.high),
    ...levels.map((item) => item.value)
  );

  const minimum = Math.min(
    ...candles.map((item) => item.low),
    ...levels.map((item) => item.value)
  );

  const range = maximum - minimum || 1;

  const upper = maximum + range * 0.12;

  const lower = minimum - range * 0.12;

  const y = (value: number) =>
    paddingY +
    ((upper - value) / (upper - lower)) *
      (height - paddingY * 2);

  const spacing =
    (width - paddingX * 2) / candles.length;

  const x = (index: number) =>
    paddingX +
    spacing * index +
    spacing / 2;

  const bodyWidth = Math.min(
    38,
    spacing * 0.58
  );

  const highlightStart = highlight
    ? x(highlight.from) - spacing / 2 + 3
    : 0;

  const highlightWidth = highlight
    ? (highlight.to - highlight.from + 1) *
        spacing -
      6
    : 0;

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

      {[44, 88, 132, 176].map((lineY) => (
        <line
          key={lineY}
          x1="12"
          x2={width - 12}
          y1={lineY}
          y2={lineY}
          stroke="#dce5ee"
          strokeWidth="1"
        />
      ))}

      {highlight && (
        <rect
          x={highlightStart}
          y="12"
          width={highlightWidth}
          height={height - 29}
          rx="7"
          fill="#e1b95c"
          fillOpacity="0.08"
          stroke="#b4913e"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
      )}

      {levels.map((level, index) => (
        <line
          key={index}
          x1="12"
          x2={width - 12}
          y1={y(level.value)}
          y2={y(level.value)}
          stroke={level.color}
          strokeWidth="1.7"
          strokeDasharray="6 4"
        />
      ))}

      {candles.map((candle, index) => {
        const color =
          candle.close > candle.open
            ? "#059669"
            : candle.close < candle.open
              ? "#dc2626"
              : "#b4913e";

        const bodyTop = y(
          Math.max(candle.open, candle.close)
        );

        const bodyBottom = y(
          Math.min(candle.open, candle.close)
        );

        return (
          <g key={index}>
            <line
              x1={x(index)}
              y1={y(candle.high)}
              x2={x(index)}
              y2={y(candle.low)}
              stroke={color}
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            <rect
              x={x(index) - bodyWidth / 2}
              y={bodyTop}
              width={bodyWidth}
              height={Math.max(
                2.5,
                bodyBottom - bodyTop
              )}
              fill={color}
              rx="1.5"
            />

            {showNumbers && (
              <g>
                <circle
                  cx={x(index)}
                  cy="205"
                  r="8.5"
                  fill="#102747"
                />

                <text
                  x={x(index)}
                  y="208.5"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="white"
                >
                  {index + 1}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* =========================================================
   CHART LEVEL LEGEND
========================================================= */

function LevelLegend({
  color,
  label,
}: {
  color: string;
  label: string;
}) {
  return (
    <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-slate-600">
      <span
        className="w-7 shrink-0 border-t-2 border-dashed"
        style={{ borderColor: color }}
      />

      {label}
    </div>
  );
}

/* =========================================================
   MAIN OVERVIEW
========================================================= */

function PatternOverview() {
  const patterns = [
    {
      title: "نجمة الصباح",

      english: "Morning Star",

      candles: MORNING,

      tone: "text-emerald-700",

      background: "bg-emerald-50",

      context: "بعد اتجاه هابط",

      meaning: "انعكاس صاعد محتمل",

      icon: <TrendingUp size={20} />,
    },
    {
      title: "نجمة المساء",

      english: "Evening Star",

      candles: EVENING,

      tone: "text-red-600",

      background: "bg-red-50",

      context: "بعد اتجاه صاعد",

      meaning: "انعكاس هابط محتمل",

      icon: <TrendingDown size={20} />,
    },
  ];

  return (
    <Panel
      title="نجمة الصباح ونجمة المساء في لمحة واحدة"
      icon={<ChartCandlestick size={21} />}
      footnote="الإطار الذهبي يحدد الشموع الثلاث المكونة للنموذج. الرسوم افتراضية لأغراض الشرح."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {patterns.map((item) => (
          <div
            key={item.english}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="border-b border-slate-100 p-3.5">
              <div className="flex items-center gap-2">
                <span className={item.tone}>
                  {item.icon}
                </span>

                <div className="font-black text-[#102747]">
                  {item.title}
                </div>
              </div>

              <div className="mt-1 text-[11px] text-slate-500">
                {item.english}
              </div>
            </div>

            <div className="p-3">
              <CandleChart
                candles={item.candles}
                highlight={{ from: 3, to: 5 }}
                label={item.title}
              />

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-slate-50 p-3 text-center">
                  <div className="text-[10px] text-slate-500">
                    الاتجاه السابق
                  </div>

                  <div className="mt-1 text-[12px] font-black text-[#102747]">
                    {item.context}
                  </div>
                </div>

                <div
                  className={`rounded-lg p-3 text-center ${item.background}`}
                >
                  <div className="text-[10px] text-slate-500">
                    الدلالة المحتملة
                  </div>

                  <div
                    className={`mt-1 text-[12px] font-black ${item.tone}`}
                  >
                    {item.meaning}
                  </div>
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
   PATTERN FORMATION
========================================================= */

function PatternFormation({
  morning,
}: {
  morning: boolean;
}) {
  const candles = morning
    ? MORNING_CLASSIC
    : EVENING_CLASSIC;

  const stages = morning
    ? [
        {
          title: "شمعة هابطة طويلة",
          description:
            "استمرار الحركة الهابطة وابتعاد الإغلاق عن الافتتاح.",
          color: "text-red-600",
        },
        {
          title: "شمعة صغيرة الجسم",
          description:
            "تباطؤ الحركة السابقة وتقارب أسعار الافتتاح والإغلاق.",
          color: "text-amber-700",
        },
        {
          title: "شمعة صاعدة واضحة",
          description:
            "تعافٍ سعري وإغلاق داخل جسم الشمعة الأولى.",
          color: "text-emerald-700",
        },
      ]
    : [
        {
          title: "شمعة صاعدة طويلة",
          description:
            "استمرار الحركة الصاعدة وإغلاق أعلى بوضوح من الافتتاح.",
          color: "text-emerald-700",
        },
        {
          title: "شمعة صغيرة الجسم",
          description:
            "تباطؤ الحركة الصاعدة وظهور تغير محدود بين الافتتاح والإغلاق.",
          color: "text-amber-700",
        },
        {
          title: "شمعة هابطة واضحة",
          description:
            "تراجع سعري وإغلاق داخل جسم الشمعة الأولى.",
          color: "text-red-600",
        },
      ];

  return (
    <Panel
      title={
        morning
          ? "تكوين نموذج نجمة الصباح"
          : "تكوين نموذج نجمة المساء"
      }
      icon={<Layers3 size={21} />}
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3">
        <div className="mx-auto max-w-[500px]">
          <CandleChart
            candles={candles}
            showNumbers
            label={
              morning
                ? "الشموع الثلاث المكونة لنموذج نجمة الصباح"
                : "الشموع الثلاث المكونة لنموذج نجمة المساء"
            }
          />
        </div>
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        {stages.map((stage, index) => (
          <div
            key={stage.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-xs font-black text-white">
                {index + 1}
              </span>

              <div
                className={`text-[13px] font-black leading-6 ${stage.color}`}
              >
                {stage.title}
              </div>
            </div>

            <div className="mt-2 flex-1 text-[12px] leading-7 text-slate-600">
              {stage.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   COMPARISON TABLE
========================================================= */

function PatternComparison() {
  return (
    <Panel
      title="جدول مقارنة نجمة الصباح ونجمة المساء"
      icon={<Scale size={21} />}
    >
      <DataTable
        minWidth={520}
        headers={[
          "عنصر المقارنة",
          "نجمة الصباح",
          "نجمة المساء",
        ]}
        rows={[
          [
            "الاسم الإنجليزي",
            "Morning Star",
            "Evening Star",
          ],
          ["عدد الشموع", "3", "3"],
          [
            "الاتجاه السابق",
            "هابط",
            "صاعد",
          ],
          [
            "الشمعة الأولى",
            <span className="text-red-600">
              هابطة طويلة
            </span>,
            <span className="text-emerald-700">
              صاعدة طويلة
            </span>,
          ],
          [
            "الشمعة الثانية",
            "صغيرة الجسم",
            "صغيرة الجسم",
          ],
          [
            "الشمعة الثالثة",
            <span className="text-emerald-700">
              صاعدة
            </span>,
            <span className="text-red-600">
              هابطة
            </span>,
          ],
          [
            "شرط الإغلاق الشائع",
            "فوق منتصف الجسم الأول",
            "تحت منتصف الجسم الأول",
          ],
          [
            "الموقع الفني المحتمل",
            "قرب القيعان والدعم",
            "قرب القمم والمقاومة",
          ],
          [
            "الدلالة المحتملة",
            <span className="font-black text-emerald-700">
              انعكاس صاعد
            </span>,
            <span className="font-black text-red-600">
              انعكاس هابط
            </span>,
          ],
          [
            "تأكيد انعكاس الاتجاه",
            "غير مضمون",
            "غير مضمون",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   MARKET PSYCHOLOGY
========================================================= */

function MarketPsychology() {
  return (
    <Panel
      title="المراحل الثلاث للتغير المحتمل في سلوك السعر"
      icon={<Activity size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            title: "استمرار الاتجاه",

            icon: <TrendingDown size={22} />,

            color: "text-red-600",

            description:
              "تعكس الشمعة الأولى استمرار الزخم السعري في اتجاه الحركة السابقة.",
          },
          {
            title: "تباطؤ الحركة",

            icon: <Activity size={22} />,

            color: "text-amber-700",

            description:
              "يعكس الجسم الصغير للشمعة الثانية محدودية التغير الصافي في السعر.",
          },
          {
            title: "ظهور حركة معاكسة",

            icon: <TrendingUp size={22} />,

            color: "text-emerald-700",

            description:
              "تصف الشمعة الثالثة ظهور حركة مقابلة للاتجاه السابق واسترداد جزء من نطاق الجسم الأول.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50 ${item.color}`}
              >
                {item.icon}
              </span>

              <div className="text-[13px] font-black text-[#102747]">
                {item.title}
              </div>
            </div>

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
   MIDPOINT RULE
========================================================= */

function MidpointExamples() {
  const examples = [
    {
      title: "نجمة الصباح",

      candles: MORNING_CLASSIC,

      midpoint:
        (MORNING_CLASSIC[0].open +
          MORNING_CLASSIC[0].close) /
        2,

      description:
        "إغلاق الشمعة الثالثة فوق منتصف جسم الشمعة الهابطة الأولى.",

      color: "text-emerald-700",
    },
    {
      title: "نجمة المساء",

      candles: EVENING_CLASSIC,

      midpoint:
        (EVENING_CLASSIC[0].open +
          EVENING_CLASSIC[0].close) /
        2,

      description:
        "إغلاق الشمعة الثالثة أدنى من منتصف جسم الشمعة الصاعدة الأولى.",

      color: "text-red-600",
    },
  ];

  return (
    <Panel
      title="قاعدة منتصف جسم الشمعة الأولى"
      icon={<Target size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div
              className={`mb-3 text-center text-sm font-black ${item.color}`}
            >
              {item.title}
            </div>

            <CandleChart
              candles={item.candles}
              showNumbers
              levels={[
                {
                  value: item.midpoint,
                  color: "#b4913e",
                },
              ]}
              label={`منتصف جسم الشمعة الأولى في ${item.title}`}
            />

            <LevelLegend
              color="#b4913e"
              label="منتصف جسم الشمعة الأولى"
            />

            <div className="mt-3 flex-1 rounded-lg bg-slate-50 p-3 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-blue-100 bg-white p-4 text-center">
        <div className="text-[13px] font-black text-[#102747]">
          كيفية حساب منتصف جسم الشمعة
        </div>

        <div
          dir="ltr"
          className="mt-2 rounded-lg bg-[#edf4fb] px-3 py-3 text-[12px] font-bold text-[#176ac8] sm:text-sm"
        >
          Midpoint = (Open + Close) ÷ 2
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   CLASSIC VS CONTINUOUS MARKET
========================================================= */

function GapComparison() {
  return (
    <Panel
      title="النموذج الكلاسيكي والنموذج في الأسواق شبه المستمرة"
      icon={<Globe2 size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="mb-3 text-center text-sm font-black text-[#102747]">
            النموذج الكلاسيكي
          </div>

          <CandleChart
            candles={MORNING_CLASSIC}
            showNumbers
            label="نموذج نجمة الصباح مع انفصال جسم الشمعة الوسطى"
          />

          <div className="mt-3 rounded-lg bg-[#edf4fb] p-3 text-[12px] leading-7 text-slate-700">
            ينفصل جسم الشمعة الوسطى عن الجسم الأول،
            وتظهر فجوة أخرى قبل الجسم الثالث في
            الصورة الكلاسيكية المثالية.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="mb-3 text-center text-sm font-black text-[#102747]">
            النسخة المرنة في الفوركس
          </div>

          <CandleChart
            candles={MORNING_CONTINUOUS}
            showNumbers
            label="نموذج شبيه بنجمة الصباح دون فجوات واضحة بين الأجسام"
          />

          <div className="mt-3 rounded-lg bg-[#edf4fb] p-3 text-[12px] leading-7 text-slate-700">
            يظهر تسلسل الهبوط والتباطؤ والتعافي،
            دون الانفصال السعري المطلوب في التعريف
            الكلاسيكي الصارم للنموذج.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   DOJI STAR VARIATIONS
========================================================= */

function DojiStarVariations() {
  const examples = [
    {
      title: "نجمة الصباح الدوجي",

      english: "Morning Doji Star",

      candles: MORNING_DOJI,

      meaning: "انعكاس صاعد محتمل",

      tone: "text-emerald-700",
    },
    {
      title: "نجمة المساء الدوجي",

      english: "Evening Doji Star",

      candles: EVENING_DOJI,

      meaning: "انعكاس هابط محتمل",

      tone: "text-red-600",
    },
  ];

  return (
    <Panel
      title="نماذج النجوم عندما تكون الشمعة الوسطى دوجي"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => (
          <div
            key={item.english}
            className="rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="text-center text-[14px] font-black text-[#102747]">
              {item.title}
            </div>

            <div className="mb-3 mt-1 text-center text-[11px] text-slate-500">
              {item.english}
            </div>

            <CandleChart
              candles={item.candles}
              highlight={{ from: 1, to: 1 }}
              showNumbers
              label={item.title}
            />

            <div
              className={`mt-3 rounded-lg bg-slate-50 p-3 text-center text-[12px] font-black ${item.tone}`}
            >
              {item.meaning}
            </div>
          </div>
        ))}
      </div>

      <Link
        href={LINKS.doji}
        className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white p-3 !text-[13px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
      >
        تعرف على أنواع شمعة الدوجي

        <ArrowLeft size={15} />
      </Link>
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
    broker.name_en || broker.name || "Equiti";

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
      aria-label="تعرف على شركة إيكويتي"
      className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-l from-[#174572] via-[#102747] to-[#0b1d31] shadow-md sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#d0a84b] via-[#f4d47e] to-[#9d792c]" />

      <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] items-center gap-3 p-3 sm:grid-cols-[140px_minmax(0,1fr)_160px] sm:gap-4 sm:p-4 lg:grid-cols-[160px_minmax(0,1fr)_185px]">
        <div className="min-w-0">
          <Link
            href={LINKS.equiti}
            className="flex h-[72px] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 !no-underline sm:h-[84px]"
          >
            {broker.logo ? (
              <img
                src={broker.logo}
                alt={`${displayName} logo`}
                loading="lazy"
                decoding="async"
                className="!m-0 !block !h-full !w-full !max-w-full !rounded-none object-contain !scale-[1.6] origin-center"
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
          <div className="text-[12px] font-black text-[#e1b95c]">
            تعرف على شركة التداول
          </div>

          <div className="mt-2 text-[12px] leading-6 text-blue-100 lg:text-[14px]">
            تعرف على حسابات التداول والمنصات
            وتكاليف التداول والتراخيص المتاحة لدى
            Equiti من خلال تقييم الشركة على بروكر العرب.
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2 border-r border-white/10 pr-3 sm:border-r-0 sm:pr-0">
          <div className="text-center text-[10px] font-bold text-[#e1b95c] sm:hidden">
            تعرف على شركة التداول
          </div>

          <Link
            href={LINKS.equiti}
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
        تختلف شروط التداول حسب الحساب والكيان القانوني،
        وينطوي التداول بالرافعة المالية على مخاطر خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   CONFIRMATION EXAMPLES
========================================================= */

function ConfirmationExamples() {
  return (
    <Panel
      title="دراسة النموذج عند الدعم والمقاومة"
      icon={<Target size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          {
            title: "نجمة الصباح قرب الدعم",

            candles: MORNING,

            level: 29,

            color: "#059669",

            description:
              "اختبار منطقة الدعم ثم إغلاق الشمعة الثالثة داخل الجسم الهابط الأول، مع تعافٍ لاحق في السعر.",

            legend: "منطقة الدعم",
          },
          {
            title: "نجمة المساء قرب المقاومة",

            candles: EVENING,

            level: 92,

            color: "#dc2626",

            description:
              "اختبار منطقة المقاومة ثم ظهور شمعة هابطة واضحة داخل الجسم الصاعد الأول، مع تراجع لاحق في السعر.",

            legend: "منطقة المقاومة",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="mb-3 text-[14px] font-black text-[#102747]">
              {item.title}
            </div>

            <CandleChart
              candles={item.candles}
              highlight={{ from: 3, to: 5 }}
              levels={[
                {
                  value: item.level,
                  color: item.color,
                },
              ]}
              label={item.title}
            />

            <LevelLegend
              color={item.color}
              label={item.legend}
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

function ConfirmationChecklist() {
  const items = [
    {
      title: "وجود اتجاه سابق واضح",

      description:
        "هبوط قبل نجمة الصباح أو صعود قبل نجمة المساء.",

      icon: <Activity size={21} />,
    },
    {
      title: "اكتمال الشموع الثلاث",

      description:
        "عدم تقييم النموذج اعتماداً على شمعة ثالثة ما زالت تتكون.",

      icon: <Clock3 size={21} />,
    },
    {
      title: "وضوح إغلاق الشمعة الثالثة",

      description:
        "قياس مدى استرداد الجسم الأول في الاتجاه المقابل.",

      icon: <ChartCandlestick size={21} />,
    },
    {
      title: "الموقع الفني للنموذج",

      description:
        "دراسة مناطق الدعم والمقاومة والقمم والقيعان السابقة.",

      icon: <Target size={21} />,
    },
    {
      title: "متابعة حركة السعر اللاحقة",

      description:
        "تقييم استجابة السوق بعد تكون النموذج واحتمال فشله.",

      icon: <BarChart3 size={21} />,
    },
    {
      title: "تقييم المخاطر والتكاليف",

      description:
        "مراعاة التقلبات والسبريد وظروف التنفيذ والمخاطرة المحتملة.",

      icon: <ShieldCheck size={21} />,
    },
  ];

  return (
    <Panel
      title="قائمة التحقق من النموذجين"
      icon={<CheckCircle2 size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fb] text-[#176ac8]">
                {item.icon}
              </span>

              <div className="text-[13px] font-black leading-6 text-[#102747]">
                {item.title}
              </div>
            </div>

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-600">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRACTICAL NUMERICAL EXAMPLES
========================================================= */

const EURUSD_EXAMPLE: Candle[] = [
  {
    open: 1.1050,
    high: 1.1055,
    low: 1.1005,
    close: 1.1010,
  },
  {
    open: 1.1000,
    high: 1.1005,
    low: 1.0985,
    close: 1.1002,
  },
  {
    open: 1.1012,
    high: 1.1048,
    low: 1.1008,
    close: 1.1045,
  },
];

const GOLD_EXAMPLE: Candle[] = [
  {
    open: 2640,
    high: 2665,
    low: 2638,
    close: 2660,
  },
  {
    open: 2664,
    high: 2672,
    low: 2662,
    close: 2665,
  },
  {
    open: 2659,
    high: 2661,
    low: 2642,
    close: 2645,
  },
];

function NumericalExample({
  title,
  candles,
  midpoint,
  format,
  bullish,
}: {
  title: string;
  candles: Candle[];
  midpoint: number;
  format: (price: number) => string;
  bullish: boolean;
}) {
  const rows = candles.map(
    (item, index) => [
      `الشمعة ${index + 1}`,
      format(item.open),
      format(item.high),
      format(item.low),
      format(item.close),
    ]
  );

  return (
    <Panel
      title={title}
      icon={<Scale size={21} />}
      footnote="هذه الأسعار افتراضية لغرض الشرح، ولا تمثل بيانات سوق مباشرة أو توصية تداول."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3">
        <div className="mx-auto max-w-[490px]">
          <CandleChart
            candles={candles}
            showNumbers
            levels={[
              {
                value: midpoint,
                color: "#b4913e",
              },
            ]}
            label={title}
          />
        </div>

        <LevelLegend
          color="#b4913e"
          label="منتصف جسم الشمعة الأولى"
        />
      </div>

      <div className="mt-3">
        <DataTable
          minWidth={490}
          headers={[
            "الشمعة",
            "الافتتاح",
            "الأعلى",
            "الأدنى",
            "الإغلاق",
          ]}
          rows={rows}
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
          <div className="text-[11px] text-slate-500">
            منتصف الجسم الأول
          </div>

          <div
            dir="ltr"
            className="mt-1 text-lg font-black text-[#102747]"
          >
            {format(midpoint)}
          </div>
        </div>

        <div
          className={`rounded-xl border p-3 text-center ${
            bullish
              ? "border-emerald-100 bg-emerald-50"
              : "border-red-100 bg-red-50"
          }`}
        >
          <div className="text-[11px] text-slate-500">
            إغلاق الشمعة الثالثة
          </div>

          <div
            dir="ltr"
            className={`mt-1 text-lg font-black ${
              bullish
                ? "text-emerald-700"
                : "text-red-600"
            }`}
          >
            {format(candles[2].close)}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   PATTERN FAILURE
========================================================= */

const FAILED_MORNING: Candle[] = [
  ...MORNING.slice(0, 6),

  {
    open: 64,
    high: 69,
    low: 39,
    close: 43,
  },
  {
    open: 43,
    high: 47,
    low: 18,
    close: 23,
  },
];

const FAILED_EVENING: Candle[] = [
  ...EVENING.slice(0, 6),

  {
    open: 55,
    high: 84,
    low: 52,
    close: 81,
  },
  {
    open: 81,
    high: 104,
    low: 78,
    close: 100,
  },
];

function FailureExamples() {
  const examples = [
    {
      title: "فشل نجمة الصباح",

      candles: FAILED_MORNING,

      level: 28,

      description:
        "يتشكل النموذج ثم يستأنف السعر الهبوط ويتجاوز أدنى مستوى للشموع الثلاث.",
    },
    {
      title: "فشل نجمة المساء",

      candles: FAILED_EVENING,

      level: 93,

      description:
        "يتشكل النموذج ثم يتعافى السعر ويتجاوز أعلى مستوى للشموع الثلاث.",
    },
  ];

  return (
    <Panel
      title="أمثلة على فشل النماذج الانعكاسية"
      icon={<AlertTriangle size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {examples.map((item) => (
          <div
            key={item.title}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <div className="mb-3 flex items-center gap-2">
              <XCircle
                size={19}
                className="shrink-0 text-red-600"
              />

              <div className="text-sm font-black text-[#102747]">
                {item.title}
              </div>
            </div>

            <CandleChart
              candles={item.candles}
              highlight={{ from: 3, to: 5 }}
              levels={[
                {
                  value: item.level,
                  color: "#dc2626",
                },
              ]}
              label={item.title}
            />

            <LevelLegend
              color="#dc2626"
              label="المستوى الذي تجاوزَه السعر"
            />

            <div className="mt-3 flex-1 rounded-lg bg-red-50 p-3 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OTHER CANDLESTICK PATTERNS
========================================================= */

function RelatedPatterns() {
  const patterns = [
    {
      title: "شمعة المطرقة",

      english: "Hammer",

      candle: {
        open: 73,
        high: 89,
        low: 10,
        close: 85,
      },

      meaning: "انعكاس صاعد محتمل",

      href: LINKS.hammer,

      tone: "text-emerald-700",
    },
    {
      title: "الرجل المشنوق",

      english: "Hanging Man",

      candle: {
        open: 85,
        high: 89,
        low: 10,
        close: 73,
      },

      meaning: "انعكاس هابط محتمل",

      href: LINKS.hangingMan,

      tone: "text-red-600",
    },
    {
      title: "المطرقة المقلوبة",

      english: "Inverted Hammer",

      candle: {
        open: 14,
        high: 90,
        low: 10,
        close: 27,
      },

      meaning: "انعكاس صاعد محتمل",

      href: LINKS.invertedHammer,

      tone: "text-emerald-700",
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

      meaning: "انعكاس هابط محتمل",

      href: LINKS.shootingStar,

      tone: "text-red-600",
    },
  ];

  return (
    <Panel
      title="نماذج انعكاسية أخرى ضمن الشموع اليابانية"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {patterns.map((item) => (
          <div
            key={item.english}
            className="grid h-full grid-rows-[auto_auto_1fr_auto] overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex min-h-[68px] flex-col items-center justify-center border-b border-slate-100 p-2 text-center">
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {item.title}
              </div>

              <div className="text-[10px] text-slate-500">
                {item.english}
              </div>
            </div>

            <div className="p-2.5">
              <CandleChart
                candles={[item.candle]}
                label={item.title}
              />
            </div>

            <div
              className={`px-2.5 pb-3 text-center text-[11px] font-bold leading-6 ${item.tone}`}
            >
              {item.meaning}
            </div>

            <Link
              href={item.href}
              className="mx-2.5 mb-2.5 flex items-center justify-center gap-1 rounded-lg bg-[#edf4fb] p-2.5 !text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-100"
            >
              شرح النموذج

              <ArrowLeft size={12} />
            </Link>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMON MISTAKES
========================================================= */

function CommonMistakes() {
  const items = [
    {
      title: "البحث عن النموذج دون اتجاه سابق",

      description:
        "ظهور ثلاث شمعات متشابهة داخل نطاق عرضي لا يكفي وحده لاعتبارها نموذجاً انعكاسياً.",
    },
    {
      title: "تجاهل حجم الشمعة الأولى",

      description:
        "ضعف الجسم الأول مقارنة بالشموع المحيطة قد يجعل التسلسل أقل وضوحاً.",
    },
    {
      title: "تحليل النموذج قبل إغلاق الشمعة الثالثة",

      description:
        "قد تتغير الشمعة الثالثة من صاعدة إلى هابطة أو العكس قبل انتهاء الفترة.",
    },
    {
      title: "اشتراط لون محدد للشمعة الوسطى",

      description:
        "صغر الجسم وموقع الشمعة الوسطى أهم من كونها خضراء أو حمراء.",
    },
    {
      title: "الخلط بين النماذج الكلاسيكية والمرنة",

      description:
        "ينبغي تحديد قواعد الفجوات المستخدمة قبل مقارنة أداء النموذج في الأسواق المختلفة.",
    },
    {
      title: "اعتبار النموذج ضماناً للانعكاس",

      description:
        "قد يستمر الاتجاه السابق بعد اكتمال النموذج وتجاوز أعلى أو أدنى مستوياته.",
    },
  ];

  return (
    <Panel
      title="أخطاء شائعة في تحليل نجمة الصباح والمساء"
      icon={<AlertTriangle size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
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
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   RELATED LEARNING
========================================================= */

function RelatedResources() {
  const resources = [
    {
      title: "كيفية قراءة الشموع اليابانية",

      description:
        "تعلم قراءة الجسم والظلال والأسعار الأربعة.",

      href: LINKS.candlesticks,

      icon: <ChartCandlestick size={20} />,
    },
    {
      title: "ما هو التحليل الفني؟",

      description:
        "فهم الاتجاه وحركة الأسعار والمستويات الفنية.",

      href: LINKS.technical,

      icon: <BarChart3 size={20} />,
    },
    {
      title: "الدايفرجنس في التداول",

      description:
        "فهم التباعد بين حركة السعر ومؤشرات الزخم.",

      href: LINKS.divergence,

      icon: <Activity size={20} />,
    },
    {
      title: "إدارة المخاطر ورأس المال",

      description:
        "التعرف على حجم المخاطرة والتعرض المالي.",

      href: LINKS.risk,

      icon: <ShieldCheck size={20} />,
    },
  ];

  return (
    <Panel
      title="أكمل تعلم التحليل الفني"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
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
   REFERENCES PANEL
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
            <span>
              {source.title}
            </span>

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

export default async function MorningEveningStarArabicPage() {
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
            يعد نموذجا{" "}
            <Strong>
              نجمة الصباح (Morning Star)
              ونجمة المساء (Evening Star)
            </Strong>{" "}
            من أشهر النماذج الانعكاسية
            الثلاثية في تحليل الشموع
            اليابانية. ويتكون كل نموذج
            من ثلاث شمعات متتالية
            تصف انتقال السعر من حركة
            اتجاهية واضحة إلى مرحلة
            تباطؤ، ثم ظهور حركة في
            الاتجاه المقابل.
          </Paragraph>

          <Paragraph>
            تظهر نجمة الصباح عادة
            بعد انخفاض سعري، وتشير
            إلى احتمال انعكاس الاتجاه
            نحو الصعود، بينما تظهر
            نجمة المساء بعد ارتفاع
            سعري وقد تشير إلى احتمال
            انعكاسه نحو الهبوط.
          </Paragraph>

          <Paragraph>
            وعلى خلاف بعض النماذج
            الفردية، مثل المطرقة
            والشهاب، يعرض النموذجان
            تسلسلاً سعرياً عبر ثلاث
            فترات زمنية. ومع ذلك،
            فإن اكتمال الشموع الثلاث
            لا يضمن أن السوق سيغير
            اتجاهه فعلياً.
          </Paragraph>

          <Paragraph>
            في هذا الدليل، نشرح
            شروط تكوّن نجمة الصباح
            ونجمة المساء والفرق بينهما،
            وكيفية تفسير الشمعة الوسطى
            وإغلاق الشمعة الثالثة،
            مع أمثلة عملية من الفوركس
            والذهب والأسهم.
          </Paragraph>

          <PatternOverview />
        </>
      }
    >
      {/* =====================================================
          SECTION 1: MORNING STAR
      ===================================================== */}

      <ArticleSection
        id="morning-star"
        eyebrow="النموذج الانعكاسي الصاعد"
        title="ما هو نموذج نجمة الصباح (Morning Star)؟"
      >
        <Paragraph>
          نجمة الصباح هي نموذج
          شموع يابانية يتكون من
          ثلاث شمعات بعد اتجاه
          هابط أو حركة انخفاض
          واضحة، ويشير إلى احتمال
          تراجع الزخم البيعي
          وظهور حركة صاعدة.
        </Paragraph>

        <Paragraph>
          يتكون النموذج من شمعة
          هابطة كبيرة، تليها شمعة
          صغيرة الجسم قرب الجزء
          السفلي من الحركة، ثم
          شمعة صاعدة تسترد جزءاً
          مهماً من جسم الشمعة
          الأولى.
        </Paragraph>

        <PatternFormation
          morning={true}
        />

        <SubHeading>
          الشمعة الأولى: استمرار الهبوط
        </SubHeading>

        <Paragraph>
          تكون الشمعة الأولى
          هابطة وذات جسم طويل
          نسبياً مقارنة بالشموع
          القريبة، بما يعكس استمرار
          انخفاض السعر خلال
          الفترة الزمنية.
        </Paragraph>

        <SubHeading>
          الشمعة الثانية: تباطؤ الحركة
        </SubHeading>

        <Paragraph>
          تتميز الشمعة الثانية
          بصغر جسمها مقارنة
          بالشمعة الأولى. وقد
          تكون صاعدة أو هابطة
          أو على شكل دوجي،
          بحسب العلاقة بين
          سعر الافتتاح والإغلاق.
        </Paragraph>

        <Paragraph>
          في التعريف الكلاسيكي،
          يتشكل جسم الشمعة
          الوسطى أسفل جسم الشمعة
          الأولى، مع وجود انفصال
          سعري بين الجسمين.
        </Paragraph>

        <SubHeading>
          الشمعة الثالثة: ظهور التعافي
        </SubHeading>

        <Paragraph>
          تكون الشمعة الثالثة
          صاعدة، وتغلق داخل جسم
          الشمعة الأولى. ومن
          المعايير الشائعة أن
          يتجاوز إغلاقها منتصف
          جسم الشمعة الهابطة
          الأولى.
        </Paragraph>

        <Note
          title="متى تكتمل نجمة الصباح؟"
          tone="blue"
        >
          لا يكتمل النموذج بمجرد
          ظهور شمعتين أو بدء
          صعود الشمعة الثالثة.
          يجب انتظار إغلاق
          الشمعة الثالثة لتقييم
          مدى استيفائها لشروط
          النموذج المعتمد.
        </Note>

        <Paragraph>
          إذا كنت تتعلم تحليل
          الشموع للمرة الأولى،
          يمكنك مراجعة دليل{" "}
          <ArticleLink href={LINKS.candlesticks}>
            كيفية قراءة الشموع اليابانية في التداول
          </ArticleLink>{" "}
          لفهم الجسم والظلال
          وأسعار الافتتاح والإغلاق.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2: EVENING STAR
      ===================================================== */}

      <ArticleSection
        id="evening-star"
        eyebrow="النموذج الانعكاسي الهابط"
        title="ما هو نموذج نجمة المساء (Evening Star)؟"
      >
        <Paragraph>
          نجمة المساء هي المقابل
          الهابط لنجمة الصباح.
          وتتكون من ثلاث شمعات
          بعد اتجاه صاعد أو
          حركة ارتفاع واضحة،
          وقد تشير إلى ضعف
          الزخم الصاعد واحتمال
          تغير اتجاه السوق.
        </Paragraph>

        <PatternFormation
          morning={false}
        />

        <SubHeading>
          الشمعة الأولى: استمرار الصعود
        </SubHeading>

        <Paragraph>
          تكون الشمعة الأولى
          صاعدة وذات جسم طويل
          نسبياً، وتوضح أن السعر
          استمر في الارتفاع
          خلال الفترة.
        </Paragraph>

        <SubHeading>
          الشمعة الثانية: تباطؤ الصعود
        </SubHeading>

        <Paragraph>
          تظهر شمعة صغيرة الجسم
          قرب المنطقة العليا
          للحركة السعرية.
          وفي النموذج الكلاسيكي،
          ينفصل جسمها عن جسم
          الشمعة الأولى باتجاه
          الأعلى.
        </Paragraph>

        <Paragraph>
          لا يشترط أن تكون
          حمراء، فقد تكون خضراء
          أو هابطة أو دوجي.
          ويعكس جسمها الصغير
          محدودية التغير بين
          الافتتاح والإغلاق.
        </Paragraph>

        <SubHeading>
          الشمعة الثالثة: ظهور الضغط الهابط
        </SubHeading>

        <Paragraph>
          تكون الشمعة الثالثة
          هابطة وتسترد جزءاً
          مهماً من جسم الشمعة
          الصاعدة الأولى.
          ومن المعايير المستخدمة
          أن تغلق أدنى من منتصف
          ذلك الجسم.
        </Paragraph>

        <Paragraph>
          وتزداد أهمية دراسة
          السياق عندما يظهر
          النموذج قرب قمة سعرية
          أو منطقة مقاومة سبق
          أن واجه السعر صعوبة
          في تجاوزها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3: COMPARISON
      ===================================================== */}

      <ArticleSection
        id="pattern-comparison"
        eyebrow="مقارنة النموذجين"
        title="ما الفرق بين نجمة الصباح ونجمة المساء؟"
      >
        <Paragraph>
          يتمثل الفرق الأساسي
          في اتجاه الحركة التي
          تسبق النموذج واتجاه
          الشمعة الثالثة.
          فنجمة الصباح تتشكل
          بعد الهبوط، بينما
          تتشكل نجمة المساء
          بعد الصعود.
        </Paragraph>

        <PatternComparison />

        <Paragraph>
          ورغم التشابه في عدد
          الشموع وطبيعة الشمعة
          الوسطى، فإن موقع
          النموذج داخل الرسم
          البياني هو أحد
          الشروط الأساسية
          لتحديد دلالته.
        </Paragraph>

        <Paragraph>
          يشبه ذلك العلاقة
          بين{" "}
          <ArticleLink href={LINKS.hammer}>
            شمعة المطرقة
          </ArticleLink>{" "}
          و
          <ArticleLink href={LINKS.hangingMan}>
            شمعة الرجل المشنوق
          </ArticleLink>
          ، حيث يتغير تفسير
          الشكل تبعاً للاتجاه
          السابق له.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4: PSYCHOLOGY
      ===================================================== */}

      <ArticleSection
        id="pattern-psychology"
        eyebrow="سلوك السوق"
        title="ماذا يخبرنا النموذجان عن المشترين والبائعين؟"
      >
        <Paragraph>
          تكمن أهمية النماذج
          الثلاثية في أنها
          تسمح بملاحظة تغير
          حركة السعر عبر
          مراحل متتالية،
          بدلاً من الاعتماد
          على شمعة واحدة.
        </Paragraph>

        <MarketPsychology />

        <SubHeading>
          سيكولوجية نموذج نجمة الصباح
        </SubHeading>

        <Paragraph>
          تعكس الشمعة الأولى
          استمرار الحركة
          الهابطة، بينما يظهر
          الجسم الصغير للشمعة
          الثانية أن السعر
          لم يحقق تقدماً
          هابطاً صافياً
          بالمقدار نفسه.
        </Paragraph>

        <Paragraph>
          ومع ظهور الشمعة
          الثالثة، يسترد
          السعر جزءاً كبيراً
          من الانخفاض السابق،
          وهو ما يمكن تفسيره
          باعتباره تغيراً
          محتملاً في توازن
          الضغط الشرائي والبيعي.
        </Paragraph>

        <SubHeading>
          سيكولوجية نموذج نجمة المساء
        </SubHeading>

        <Paragraph>
          تبدأ الحركة باستمرار
          الصعود، ثم يضيق الفرق
          بين الافتتاح والإغلاق
          في الشمعة الوسطى،
          قبل أن تظهر حركة
          هابطة واضحة في
          الشمعة الثالثة.
        </Paragraph>

        <Paragraph>
          وقد يعكس هذا التسلسل
          ضعف قدرة السوق
          على الاحتفاظ بالمكاسب،
          أو ظهور عمليات بيع
          بعد ارتفاع الأسعار.
          لكن الشموع وحدها
          لا تكشف السبب الفعلي
          للحركة أو هوية
          المتداولين الذين
          تسببوا بها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5: MIDPOINT
      ===================================================== */}

      <ArticleSection
        id="midpoint-rule"
        eyebrow="شروط تكوّن النموذج"
        title="أهمية إغلاق الشمعة الثالثة بالنسبة إلى منتصف الشمعة الأولى"
      >
        <Paragraph>
          يستخدم الكثير من
          المحللين منتصف جسم
          الشمعة الأولى معياراً
          لتقييم مدى وضوح
          الحركة المعاكسة
          في الشمعة الثالثة.
        </Paragraph>

        <MidpointExamples />

        <Paragraph>
          على سبيل المثال،
          إذا افتتحت الشمعة
          الهابطة الأولى عند
          مستوى 100 وأغلقت
          عند 80، فإن منتصف
          جسمها يساوي 90.
        </Paragraph>

        <Paragraph>
          فإذا كانت الشمعة
          الثالثة صاعدة
          وأغلقت عند 94،
          فإنها تكون قد
          استعادت أكثر من
          نصف جسم الشمعة
          الهابطة الأولى.
        </Paragraph>

        <Paragraph>
          أما إذا أغلقت
          عند 85 فقط، فقد
          لا تستوفي قاعدة
          المنتصف، حتى لو
          كانت صاعدة.
        </Paragraph>

        <Note
          title="منتصف الجسم وليس منتصف الظلال"
          tone="blue"
        >
          تحسب قاعدة المنتصف
          باستخدام سعري
          الافتتاح والإغلاق
          للشمعة الأولى،
          وليس أعلى وأدنى
          سعر لها. وتختلف
          بعض تعريفات النموذج
          في مقدار الاختراق
          المطلوب داخل الجسم.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6: PRICE GAPS
      ===================================================== */}

      <ArticleSection
        id="price-gaps"
        eyebrow="اختلاف الأسواق"
        title="هل يجب وجود فجوات سعرية في نجمة الصباح والمساء؟"
      >
        <Paragraph>
          يرتبط التكوين
          الكلاسيكي لنماذج
          النجوم بوجود انفصال
          بين جسم الشمعة
          الوسطى وجسم الشمعة
          الأولى.
        </Paragraph>

        <Paragraph>
          ويظهر هذا النوع
          من التكوين بصورة
          طبيعية في بعض
          الرسوم اليومية
          للأسهم، حيث يمكن
          أن يختلف افتتاح
          الجلسة الجديدة
          عن إغلاق الجلسة
          السابقة.
        </Paragraph>

        <GapComparison />

        <SubHeading>
          النموذج في سوق الفوركس
        </SubHeading>

        <Paragraph>
          يعمل سوق الفوركس
          بصورة شبه مستمرة
          خلال أيام التداول
          الأسبوعية، ولذلك
          تبدأ كثير من الشموع
          عند أسعار قريبة
          من إغلاق الشمعة
          السابقة.
        </Paragraph>

        <Paragraph>
          ولهذا يستخدم بعض
          المتداولين تعريفاً
          مرناً لنماذج النجوم،
          يركز على تسلسل
          الحركة الاتجاهية،
          وتباطؤ الشمعة الوسطى،
          ثم الحركة المعاكسة
          في الشمعة الثالثة،
          حتى دون فجوات واضحة.
        </Paragraph>

        <Paragraph>
          لكن ينبغي التمييز
          بين النموذج الكلاسيكي
          الصارم وبين التكوين
          الشبيه به، لأنهما
          قد لا يعطيان النتائج
          نفسها عند الاختبار.
        </Paragraph>

        <Paragraph>
          يمكنك التعرف على
          آلية اختلاف أسعار
          الافتتاح والإغلاق
          من خلال مقال{" "}
          <ArticleLink href={LINKS.gaps}>
            الفجوات السعرية في التداول
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7: DOJI VARIATIONS
      ===================================================== */}

      <ArticleSection
        id="doji-star-patterns"
        eyebrow="أنواع نماذج النجوم"
        title="نجمة الصباح الدوجي ونجمة المساء الدوجي"
      >
        <Paragraph>
          عندما تكون الشمعة
          الوسطى ضمن أحد
          نماذج النجوم شمعة
          دوجي، يظهر نوع
          خاص من النموذج
          يعرف باسم نجمة
          الصباح الدوجي أو
          نجمة المساء الدوجي.
        </Paragraph>

        <DojiStarVariations />

        <SubHeading>
          نجمة الصباح الدوجي
        </SubHeading>

        <Paragraph>
          يتكون نموذج Morning
          Doji Star بعد
          حركة هابطة، وتكون
          شمعته الوسطى ذات
          افتتاح وإغلاق
          متطابقين أو متقاربين
          جداً، قبل ظهور
          الشمعة الصاعدة
          الثالثة.
        </Paragraph>

        <SubHeading>
          نجمة المساء الدوجي
        </SubHeading>

        <Paragraph>
          يظهر نموذج Evening
          Doji Star بعد
          حركة صاعدة، ويعكس
          وجود شمعة دوجي
          قبل ظهور الشمعة
          الهابطة الثالثة.
        </Paragraph>

        <Paragraph>
          قد تعكس الدوجي
          تباطؤاً أوضح في
          التغير الصافي
          للسعر، لكنها
          لا تثبت أن النموذج
          سيكون أكثر نجاحاً
          من نموذج النجمة
          العادي في جميع
          الأسواق.
        </Paragraph>

        <Note
          title="الشمعة الوسطى ليست إشارة مستقلة"
          tone="blue"
        >
          ظهور الدوجي بمفردها
          بعد هبوط أو صعود
          لا يعني بالضرورة
          أن نجمة الصباح أو
          نجمة المساء قد
          تشكلت، لأن الشمعة
          الثالثة جزء أساسي
          من النموذج.
        </Note>
      </ArticleSection>

      <FeaturedBrokerCard
        broker={broker}
      />

      {/* =====================================================
          SECTION 8: CONFIRMATION
      ===================================================== */}

      <ArticleSection
        id="pattern-confirmation"
        eyebrow="التحقق من النموذج"
        title="كيفية تأكيد نموذج نجمة الصباح ونجمة المساء"
      >
        <Paragraph>
          يمثل اكتمال الشمعة
          الثالثة شرطاً
          أساسياً للتعرف
          على النموذج، لكن
          تأكيد تغير اتجاه
          السوق يحتاج إلى
          دراسة الحركة السعرية
          المحيطة بالنموذج
          وما يحدث بعده.
        </Paragraph>

        <ConfirmationChecklist />

        <SubHeading>
          الدعم والمقاومة
        </SubHeading>

        <Paragraph>
          تساعد مناطق الدعم
          والمقاومة على تحديد
          المستويات التي
          استجاب لها السعر
          في السابق.
        </Paragraph>

        <Paragraph>
          فعندما تظهر نجمة
          الصباح بعد انخفاض
          سعري قرب الدعم،
          يصبح من الممكن
          دراسة ما إذا كانت
          الحركة تعكس رفضاً
          للأسعار المنخفضة.
        </Paragraph>

        <Paragraph>
          وبالمثل، قد تعكس
          نجمة المساء قرب
          المقاومة عدم قدرة
          السعر على الاحتفاظ
          بمكاسبه السابقة.
        </Paragraph>

        <ConfirmationExamples />

        <SubHeading>
          تأكيد النموذج باستخدام المؤشرات الفنية
        </SubHeading>

        <Paragraph>
          يمكن مقارنة سلوك
          السعر مع مؤشرات
          الزخم، مثل{" "}
          <ArticleLink href={LINKS.macd}>
            مؤشر MACD
          </ArticleLink>
          ، أو دراسة وجود{" "}
          <ArticleLink href={LINKS.divergence}>
            دايفرجنس
          </ArticleLink>{" "}
          بين السعر والمؤشر.
        </Paragraph>

        <Paragraph>
          ويمكن الاستفادة
          من{" "}
          <ArticleLink href={LINKS.atr}>
            مؤشر ATR
          </ArticleLink>{" "}
          لمعرفة حجم
          تقلبات السوق،
          بالإضافة إلى دراسة{" "}
          <ArticleLink href={LINKS.fibonacci}>
            مستويات فيبوناتشي
          </ArticleLink>{" "}
          كمناطق فنية
          محتملة.
        </Paragraph>

        <SubHeading>
          الحركة بعد اكتمال النموذج
        </SubHeading>

        <Paragraph>
          يراقب بعض المحللين
          تجاوز أعلى مستوى
          للشموع الثلاث في
          نجمة الصباح، أو
          كسر أدنى مستوى
          لها في نجمة
          المساء، باعتباره
          دليلاً إضافياً
          على استمرار الحركة
          المعاكسة.
        </Paragraph>

        <Paragraph>
          غير أن انتظار
          تأكيد إضافي قد
          يؤدي إلى تغير
          مستويات الأسعار
          المتاحة، ولا
          يمنع فشل النموذج
          أو تعرض الحركة
          اللاحقة للانعكاس.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9: NUMERICAL EXAMPLES
      ===================================================== */}

      <ArticleSection
        id="practical-examples"
        eyebrow="تطبيقات عملية"
        title="أمثلة على نجمة الصباح والمساء في الفوركس والذهب والأسهم"
      >
        <SubHeading>
          المثال الأول: نجمة الصباح على EUR/USD
        </SubHeading>

        <Paragraph>
          لنفترض أن زوج
          اليورو مقابل الدولار
          يتحرك في اتجاه
          هابط، ثم تظهر
          الشموع الثلاث
          الموضحة في المثال
          الافتراضي التالي.
        </Paragraph>

        <NumericalExample
          title="مثال رقمي على نجمة الصباح"
          candles={EURUSD_EXAMPLE}
          midpoint={1.1030}
          format={(price) =>
            price.toFixed(4)
          }
          bullish={true}
        />

        <Paragraph>
          يبلغ حجم جسم الشمعة
          الأولى 40 نقطة،
          بينما يبلغ جسم
          الشمعة الثانية
          نقطتين فقط،
          ويبلغ جسم الشمعة
          الثالثة 33 نقطة.
        </Paragraph>

        <Paragraph>
          ويلاحظ أن إغلاق
          الشمعة الثالثة
          عند 1.1045 تجاوز
          منتصف جسم الشمعة
          الأولى البالغ
          1.1030، وهو ما
          يستوفي معيار
          المنتصف في هذا
          المثال.
        </Paragraph>

        <Paragraph>
          يمكنك معرفة المزيد
          عن قياس حركة
          أزواج العملات
          من خلال مقال{" "}
          <ArticleLink href={LINKS.pip}>
            ما هي النقطة Pip في الفوركس؟
          </ArticleLink>
          ، أو مراجعة{" "}
          <ArticleLink href={LINKS.eurusd}>
            دليل تداول اليورو مقابل الدولار
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          المثال الثاني: نجمة المساء على الذهب
        </SubHeading>

        <Paragraph>
          لنفترض أن الذهب
          سجل ارتفاعاً
          سعرياً، ثم تشكلت
          الشموع الموضحة
          في المثال التالي.
        </Paragraph>

        <NumericalExample
          title="مثال رقمي على نجمة المساء في الذهب"
          candles={GOLD_EXAMPLE}
          midpoint={2650}
          format={(price) =>
            `$${price.toLocaleString("en-US")}`
          }
          bullish={false}
        />

        <Paragraph>
          يبلغ جسم الشمعة
          الصاعدة الأولى
          20 دولاراً،
          بينما يبلغ جسم
          الشمعة الوسطى
          دولاراً واحداً.
        </Paragraph>

        <Paragraph>
          أما الشمعة الثالثة،
          فتغلق عند 2645
          دولاراً، أي أسفل
          منتصف الجسم الأول
          البالغ 2650 دولاراً،
          ما يوضح ظهور
          حركة معاكسة
          في هذا المثال.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد
          تتأثر حركة الذهب
          بالبيانات الاقتصادية
          وقرارات البنوك
          المركزية، ولذلك
          يوفر{" "}
          <ArticleLink href={LINKS.calendar}>
            التقويم الاقتصادي
          </ArticleLink>{" "}
          معلومات مكملة
          لدراسة الرسم
          البياني.
        </Paragraph>

        <SubHeading>
          المثال الثالث: نجمة الصباح على سهم
        </SubHeading>

        <Paragraph>
          لنفترض أن سهماً
          يتراجع خلال
          عدة جلسات،
          ثم يفتتح إحدى
          الجلسات عند
          100 دولار ويغلق
          عند 90 دولاراً.
        </Paragraph>

        <Paragraph>
          في الجلسة
          التالية، يفتتح
          عند 87 دولاراً
          ويغلق عند 88
          دولاراً، فتظهر
          شمعة صغيرة الجسم
          أسفل جسم الشمعة
          الأولى. ثم يفتتح
          الجلسة الثالثة
          عند 90 دولاراً
          ويغلق عند 97
          دولاراً.
        </Paragraph>

        <Panel
          title="تحليل أسعار الجلسات الثلاث"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            minWidth={380}
            headers={[
              "الجلسة",
              "الافتتاح",
              "الإغلاق",
              "نوع الشمعة",
            ]}
            rows={[
              [
                "الأولى",
                "$100",
                "$90",
                "هابطة",
              ],
              [
                "الثانية",
                "$87",
                "$88",
                "صغيرة الجسم",
              ],
              [
                "الثالثة",
                "$90",
                "$97",
                "صاعدة",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          في هذا المثال
          البسيط، أغلق
          السهم في الجلسة
          الثالثة فوق منتصف
          جسم الشمعة الأولى
          البالغ 95 دولاراً.
          وتوضح الأسعار
          أيضاً الانفصال
          بين جسم الجلسة
          الثانية والجسمين
          المجاورين.
        </Paragraph>

        <Paragraph>
          لكن معرفة أسباب
          التغير في سعر
          السهم تتطلب دراسة
          عوامل إضافية،
          مثل نتائج الشركة
          والأخبار المؤثرة،
          من خلال أدوات{" "}
          <ArticleLink href={LINKS.fundamental}>
            التحليل الأساسي
          </ArticleLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10: FAILURE
      ===================================================== */}

      <ArticleSection
        id="pattern-failure"
        eyebrow="إشارات الانعكاس الخاطئة"
        title="متى يفشل نموذج نجمة الصباح أو نجمة المساء؟"
      >
        <Paragraph>
          قد يستوفي النموذج
          شروطه الشكلية
          بصورة واضحة،
          ثم يستأنف السعر
          اتجاهه السابق
          بدلاً من مواصلة
          الحركة المعاكسة.
        </Paragraph>

        <FailureExamples />

        <SubHeading>
          فشل نموذج نجمة الصباح
        </SubHeading>

        <Paragraph>
          قد يظهر النموذج
          بعد الانخفاض، ثم
          يتراجع السعر
          مجدداً ويصل إلى
          مستويات أدنى من
          قاع الشموع الثلاث.
          ويعد ذلك دليلاً
          محتملاً على فشل
          فرضية الانعكاس
          الصاعد، قبل حدوث
          أي تقييم جديد
          للسوق.
        </Paragraph>

        <SubHeading>
          فشل نموذج نجمة المساء
        </SubHeading>

        <Paragraph>
          قد تظهر الشمعة
          الثالثة هابطة،
          لكن يعود السعر
          إلى الصعود ويتجاوز
          أعلى مستوى للنموذج،
          ما يشير إلى أن
          الحركة الهابطة
          لم تتحول بالضرورة
          إلى اتجاه جديد.
        </Paragraph>

        <SubHeading>
          إدارة المخاطر عند دراسة النماذج
        </SubHeading>

        <Paragraph>
          يستخدم بعض
          المتداولين أقصى
          مستوى سعري
          للنموذج مرجعاً
          لتحديد المستوى
          الذي قد تصبح
          عنده فرضية
          الانعكاس غير
          صالحة.
        </Paragraph>

        <Paragraph>
          ولا يمثل هذا
          المستوى ضماناً
          لتنفيذ أوامر
          وقف الخسارة عند
          سعر معين، خصوصاً
          أثناء الفجوات
          السعرية أو ارتفاع
          التقلبات.
        </Paragraph>

        <Paragraph>
          كما أن شكل النموذج
          لا يحدد حجم الصفقة،
          أو مقدار الخسارة
          المحتملة، أو الهدف
          السعري المتوقع.
          وتبقى هذه العناصر
          مرتبطة بمنهجية{" "}
          <ArticleLink href={LINKS.risk}>
            إدارة المخاطر ورأس المال
          </ArticleLink>
          .
        </Paragraph>

        <Paragraph>
          وتؤثر تكاليف التنفيذ،
          ومنها{" "}
          <ArticleLink href={LINKS.spread}>
            السبريد
          </ArticleLink>{" "}
          و
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>
          ، في النتيجة
          الفعلية لأي منهجية
          تداول، كما يمكن
          أن تزيد{" "}
          <ArticleLink href={LINKS.leverage}>
            الرافعة المالية المرتفعة
          </ArticleLink>{" "}
          حجم الخسائر المحتملة.
        </Paragraph>

        <Note
          title="اكتمال النموذج لا يضمن نجاحه"
          tone="amber"
        >
          لا توجد نسبة نجاح
          ثابتة لنموذجي نجمة
          الصباح والمساء.
          وتعتمد نتائج أي
          دراسة على السوق
          والإطار الزمني
          وتعريف النموذج
          وتكاليف التداول
          وقواعد التقييم
          المستخدمة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11: TIMEFRAMES
      ===================================================== */}

      <ArticleSection
        id="timeframes"
        eyebrow="الأطر الزمنية"
        title="ما الأطر الزمنية المناسبة لنجمة الصباح والمساء؟"
      >
        <Paragraph>
          يمكن أن يظهر النموذجان
          على مختلف الأطر
          الزمنية للشموع،
          لأن تكوينها يعتمد
          على العلاقة بين
          ثلاث فترات متتالية،
          وليس على مدة
          زمنية ثابتة.
        </Paragraph>

        <Panel
          title="فترة تكوّن النموذج حسب الإطار الزمني"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            minWidth={430}
            headers={[
              "الإطار الزمني",
              "مدة الشموع الثلاث",
              "طبيعة الدراسة",
            ]}
            rows={[
              [
                "M5",
                "15 دقيقة",
                "حركة قصيرة الأجل",
              ],
              [
                "M15",
                "45 دقيقة",
                "حركة داخل الجلسة",
              ],
              [
                "H1",
                "3 ساعات",
                "اتجاهات خلال اليوم",
              ],
              [
                "H4",
                "12 ساعة",
                "حركات سعرية أوسع",
              ],
              [
                "D1",
                "3 جلسات يومية",
                "دراسة الاتجاه العام",
              ],
              [
                "W1",
                "3 أسابيع تداول",
                "اتجاهات طويلة نسبياً",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          على إطار الخمس
          دقائق، يكتمل النموذج
          خلال 15 دقيقة من
          فترات الرسم البياني،
          بينما يتكون على
          الإطار اليومي
          من ثلاث جلسات
          تداول.
        </Paragraph>

        <Paragraph>
          ويمكن للأطر الأكبر
          أن تعرض حركة سعرية
          أوسع، لكن لا توجد
          قاعدة تضمن أن
          نماذجها أكثر
          نجاحاً دائماً
          من الأطر الأصغر.
          ويتطلب إثبات ذلك
          اختباراً موضوعياً
          لكل سوق ومنهجية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12: OTHER PATTERNS
      ===================================================== */}

      <ArticleSection
        id="other-patterns"
        eyebrow="مقارنة فنية"
        title="الفرق بين نماذج النجوم ونماذج الشموع الأخرى"
      >
        <Paragraph>
          تنتمي نجمة الصباح
          ونجمة المساء إلى
          النماذج الانعكاسية
          متعددة الشموع،
          بينما توجد نماذج
          أخرى تعكس تغيراً
          محتملاً في حركة
          السعر خلال شمعة
          واحدة أو شمعتين.
        </Paragraph>

        <RelatedPatterns />

        <SubHeading>
          الفرق بين نجمة الصباح والمطرقة
        </SubHeading>

        <Paragraph>
          تتكون المطرقة
          من شمعة فردية
          تتميز بظل سفلي
          طويل بعد انخفاض
          سعري، بينما تتكون
          نجمة الصباح من
          ثلاث شمعات تصف
          الهبوط ثم التباطؤ
          ثم التعافي.
        </Paragraph>

        <SubHeading>
          الفرق بين نجمة المساء والشهاب
        </SubHeading>

        <Paragraph>
          تتكون شمعة الشهاب
          من جسم صغير وظل
          علوي طويل بعد
          اتجاه صاعد، بينما
          تحتاج نجمة المساء
          إلى تسلسل من ثلاث
          شمعات، تنتهي
          بحركة هابطة واضحة.
        </Paragraph>

        <Paragraph>
          ومن المهم عدم
          الخلط بين أنماط
          الشموع التي تتكون
          خلال عدد محدد
          من الفترات وبين
          النماذج السعرية
          الأكبر، مثل{" "}
          <ArticleLink href={LINKS.headShoulders}>
            نموذج الرأس والكتفين
          </ArticleLink>
          ، الذي يتشكل عبر
          مجموعة من القمم
          والقيعان السعرية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13: COMMON MISTAKES
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="أخطاء المتداولين"
        title="الأخطاء الشائعة عند قراءة نجمة الصباح والمساء"
      >
        <Paragraph>
          لا يكفي التعرف
          البصري على ثلاثة
          أشكال متتالية
          من الشموع لتحديد
          فرصة انعكاس.
          إذ يعتمد تفسير
          نموذج النجمة
          على خصائص الشموع
          والاتجاه الذي
          سبقها والسياق
          السعري المحيط بها.
        </Paragraph>

        <CommonMistakes />

        <BulletList
          items={[
            <>
              حدد تعريف النموذج المستخدم،
              خصوصاً شروط الفجوات والشمعة
              الثالثة، قبل دراسة أمثلته.
            </>,
            <>
              راجع حالات فشل النموذج،
              وليس الحالات التي انعكس
              فيها السوق فقط.
            </>,
            <>
              افصل بين اكتمال الشموع الثلاث
              وتأكيد تغير الاتجاه العام.
            </>,
            <>
              لا تستنتج حجم التداول أو
              عدد المشترين والبائعين
              من شكل الشموع وحده.
            </>,
          ]}
        />
      </ArticleSection>

      {/* =====================================================
          SECTION 14: CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="الخلاصة"
        title="خلاصة نموذج نجمة الصباح ونجمة المساء"
      >
        <Paragraph>
          تمثل نجمة الصباح
          ونجمة المساء
          نموذجين متعاكسين
          من نماذج الشموع
          اليابانية الثلاثية.
          تظهر الأولى بعد
          الانخفاض وتشير
          إلى احتمال التعافي،
          بينما تظهر الثانية
          بعد الارتفاع وقد
          تشير إلى احتمال
          التراجع.
        </Paragraph>

        <Panel
          title="أهم المعلومات حول النموذجين"
          icon={<CheckCircle2 size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              "يتكون كل نموذج من ثلاث شمعات متتالية.",
              "يختلف الاتجاه السابق بين نجمة الصباح والمساء.",
              "تتميز الشمعة الوسطى بصغر جسمها النسبي.",
              "يساعد إغلاق الشمعة الثالثة في تقييم اكتمال النموذج.",
              "تختلف شروط الفجوات بين التعريفات الكلاسيكية والمرنة.",
              "لا يضمن أي من النموذجين انعكاس اتجاه السعر.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3"
              >
                <CheckCircle2
                  size={17}
                  className="mt-1 shrink-0 text-emerald-600"
                />

                <div className="text-[12px] leading-7 text-slate-700">
                  {item}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          إن فهم النموذجين
          يساعد على قراءة
          تغير سلوك السعر
          عبر عدة فترات
          زمنية متتالية.
          غير أن الاستخدام
          التعليمي الصحيح
          للشموع اليابانية
          يعتمد على الجمع
          بين فهم التكوين
          والسياق الفني
          وحدود التوقعات
          المحتملة.
        </Paragraph>

        <RelatedResources />

        <SourcesPanel />
      </ArticleSection>

      {/* =====================================================
          SECTION 15: FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول نجمة الصباح ونجمة المساء"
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
          يقدم هذا المقال معلومات تعليمية عامة
          حول نماذج الشموع اليابانية والتحليل الفني،
          ولا يتضمن توصيات بشراء أو بيع الأصول المالية.
          جميع الأسعار والأمثلة والرسوم التوضيحية
          افتراضية لأغراض الشرح. ينطوي تداول الفوركس
          وعقود الفروقات والأدوات ذات الرافعة المالية
          على مخاطر مرتفعة، وقد يؤدي إلى خسارة جزء
          من رأس المال أو كامله، وقد تتجاوز الخسائر
          الإيداع الأولي في بعض الحالات وفق شروط
          الحساب والحماية التنظيمية المتاحة.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}