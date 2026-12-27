import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  TrendingUp,
  TrendingDown,
  ChartCandlestick,
  ArrowLeft,
  ArrowUpLeft,
  Star,
  Target,
  Layers3,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  BarChart3,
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

const SLUG = "divergence-in-trading";
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "ما هو الدايفرجنس (Divergence) في التداول؟",

  seoTitle: "الدايفرجنس في التداول: أنواعه وطريقة استخدامه",

  shortTitle: "الدايفرجنس في التداول",

  description:
    "تعرف على الدايفرجنس في التداول وأنواعه الإيجابية والسلبية والعادية والمخفية، وكيفية اكتشاف الانفراج السعري باستخدام RSI وMACD مع أمثلة ورسومات توضيحية.",

  subcategory: CATEGORY,

  articleType: "مقالة تعليمية في التحليل الفني",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-27",

  modified: "2026-12-27",

  heroAlt:
    "الدايفرجنس في التداول واختلاف حركة السعر عن مؤشرات الزخم RSI وMACD على الرسم البياني",

  heroCaption:
    "يكشف الدايفرجنس اختلاف حركة السعر عن حركة مؤشر الزخم، وقد يشير إلى احتمال انعكاس الاتجاه أو استمراره.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/learn-trading",

  technicalAnalysis: "/technical-analysis",

  strategies: "/strategies",

  rsi: "/strategies/rsi",

  supportResistance: "/strategies/support-and-resistance",

  macd: "/articles/macd-indicator",

  atr: "/articles/atr-indicator",

  fibonacci: "/articles/fibonacci-trading-levels",

  headAndShoulders: "/articles/head-and-shoulders-pattern",

  gaps: "/articles/price-gaps-trading",

  us30: "/articles/how-to-trade-us30",

  nasdaq: "/articles/nasdaq-100-trading-guide",

  platforms: "/articles/mt5-vs-ctrader",

  leverage: "/articles/high-leverage-trading-risks",

  slippage: "/articles/forex-slippage",

  spread: "/articles/fixed-vs-variable-spread",

  goldSpread: "/articles/gold-spread-trading-costs",

  riskCalculator: "/tools/risk-calculator",

  lotCalculator: "/tools/lot-size-calculator",

  profitCalculator: "/tools/profit-calculator",

  pipCalculator: "/tools/pip-calculator",

  calendar: "/tools/economic-calendar",

  exness: "/brokers/exness",
};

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
    "الدايفرجنس",
    "الانفراج السعري",
    "التباعد السعري",
    "التحليل الفني",
    "مؤشرات الزخم",
    "الدايفرجنس المخفي",
    "RSI",
    "MACD",
    "Divergence",
    "Hidden Divergence",
  ],

  keywords: [
    "ما هو الدايفرجنس",
    "الدايفرجنس في التداول",
    "شرح الدايفرجنس",
    "أنواع الدايفرجنس",
    "الدايفرجنس الإيجابي",
    "الدايفرجنس السلبي",
    "الدايفرجنس العادي",
    "الدايفرجنس المخفي",
    "الدايفرجنس الخفي",
    "الدايفرجنس الكلاسيكي",
    "الانفراج السعري",
    "التباعد في التحليل الفني",
    "استراتيجية الدايفرجنس",
    "الدايفرجنس RSI",
    "الدايفرجنس MACD",
    "الدايفرجنس الكاذب",
    "كيفية رسم الدايفرجنس",
    "الدايفرجنس في الذهب",
    "الدايفرجنس في الفوركس",
    "Bullish Divergence",
    "Bearish Divergence",
    "Regular Divergence",
    "Hidden Divergence",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Divergence Trading",
    },
    {
      "@type": "Thing",
      name: "Technical Analysis",
    },
    {
      "@type": "Thing",
      name: "Relative Strength Index",
    },
    {
      "@type": "Thing",
      name: "Moving Average Convergence Divergence",
    },
    {
      "@type": "Thing",
      name: "Momentum Indicators",
    },
    {
      "@type": "Thing",
      name: "Risk Management",
    },
  ],

  sources: [],
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-is-divergence",
    label: "ما هو الدايفرجنس في التداول؟",
  },
  {
    id: "why-divergence-happens",
    label: "لماذا يحدث الدايفرجنس؟",
  },
  {
    id: "divergence-types",
    label: "أنواع الدايفرجنس الأربعة",
  },
  {
    id: "regular-vs-hidden",
    label: "الفرق بين الدايفرجنس العادي والمخفي",
  },
  {
    id: "divergence-indicators",
    label: "أفضل مؤشرات اكتشاف الدايفرجنس",
  },
  {
    id: "how-to-identify-divergence",
    label: "كيفية اكتشاف ورسم الدايفرجنس",
  },
  {
    id: "trading-examples",
    label: "أمثلة عملية على الدايفرجنس",
  },
  {
    id: "divergence-confirmation",
    label: "كيفية تأكيد إشارات الدايفرجنس",
  },
  {
    id: "divergence-timeframes",
    label: "الأطر الزمنية المناسبة",
  },
  {
    id: "false-divergence",
    label: "الدايفرجنس الكاذب والأخطاء الشائعة",
  },
  {
    id: "advantages-limitations",
    label: "مزايا وعيوب الدايفرجنس",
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
    question: "ما معنى الدايفرجنس في التداول؟",
    answer:
      "الدايفرجنس أو الانفراج السعري هو اختلاف اتجاه القمم أو القيعان السعرية عن اتجاه القمم أو القيعان المقابلة لها على مؤشر فني مثل RSI أو MACD. وقد يشير إلى تغير الزخم واحتمال انعكاس الاتجاه أو استمراره.",
  },
  {
    question: "ما الفرق بين الدايفرجنس الإيجابي والسلبي؟",
    answer:
      "يرتبط الدايفرجنس الإيجابي باحتمال حركة صعودية، بينما يرتبط الدايفرجنس السلبي باحتمال حركة هبوطية. ويختلف شكل القمم والقيعان بحسب ما إذا كان الدايفرجنس عادياً أم مخفياً.",
  },
  {
    question: "ما الفرق بين الدايفرجنس العادي والمخفي؟",
    answer:
      "يشير الدايفرجنس العادي إلى احتمال ضعف الاتجاه الحالي وانعكاسه، بينما يظهر الدايفرجنس المخفي عادة أثناء تصحيح داخل اتجاه قائم وقد يشير إلى احتمال استمراره.",
  },
  {
    question: "هل الدايفرجنس مؤشر فني مستقل؟",
    answer:
      "لا، الدايفرجنس مفهوم في التحليل الفني يعتمد على مقارنة السعر بمؤشر فني آخر. توجد مؤشرات وبرامج مصممة لاكتشاف الدايفرجنس تلقائياً، لكنها تطبق قواعد محددة ولا تضمن صحة الإشارات.",
  },
  {
    question: "ما أفضل مؤشر لاكتشاف الدايفرجنس؟",
    answer:
      "يعد RSI وMACD وStochastic من أشهر المؤشرات المستخدمة. ولا يوجد مؤشر واحد يتفوق في جميع الأسواق والأطر الزمنية، لأن طريقة حساب الزخم تختلف من مؤشر إلى آخر.",
  },
  {
    question: "هل يشترط أن يكون مؤشر RSI فوق 70 أو تحت 30؟",
    answer:
      "لا، يمكن أن يظهر الدايفرجنس داخل النطاق المحايد أيضاً. لكن مناطق التشبع الشرائي والبيعي توفر سياقاً إضافياً يساعد على تفسير حركة الزخم.",
  },
  {
    question: "هل الدايفرجنس إشارة مؤكدة لانعكاس السعر؟",
    answer:
      "لا، قد يستمر السعر في اتجاهه الأصلي فترة طويلة بعد ظهور الدايفرجنس. ولذلك لا يكفي اختلاف حركة السعر والمؤشر لإثبات حدوث انعكاس فعلي.",
  },
  {
    question: "ما هو الدايفرجنس المزدوج؟",
    answer:
      "مصطلح يستخدم لوصف تكرر الدايفرجنس عبر أكثر من قمة أو قاع سعري. وقد يعكس استمرار الاختلاف بين السعر والزخم، لكنه لا يضمن حدوث انعكاس ولا يحدد توقيته.",
  },
  {
    question: "هل يمكن استخدام الدايفرجنس في تداول الذهب؟",
    answer:
      "نعم، يمكن دراسة الدايفرجنس على الذهب والفوركس والأسهم والمؤشرات وغيرها من الأسواق التي تتوفر لها بيانات سعرية ومؤشرات فنية. وتؤثر التقلبات والأخبار وتكاليف التداول في النتائج.",
  },
  {
    question: "هل يمكن اكتشاف الدايفرجنس على MT4 وMT5؟",
    answer:
      "نعم، تتوفر مؤشرات RSI وMACD وStochastic على منصتي MetaTrader 4 وMetaTrader 5، ويمكن مقارنة قمم السعر وقيعانه بالنقاط الزمنية المقابلة على المؤشر باستخدام أدوات الرسم.",
  },
  {
    question: "هل الدايفرجنس المخفي أقوى من الدايفرجنس العادي؟",
    answer:
      "لا توجد أفضلية مطلقة لأحدهما. فالدايفرجنس العادي والمخفي يقيسان حالتين مختلفتين، وتتأثر فائدة كل منهما بسياق الاتجاه والسوق والمؤشر المستخدم.",
  },
  {
    question: "هل يمكن أن يختفي الدايفرجنس بعد ظهوره؟",
    answer:
      "نعم، إذا لم تكتمل القمة أو القاع بعد، فقد تؤدي حركة السعر اللاحقة إلى تغيير شكل الإشارة. ولهذا تختلف الإشارات المكتملة عن الإشارات التي ما زالت تتشكل.",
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
   FEATURED PARTNER
========================================================= */

type FeaturedBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  real_account_url: string | null;
};

async function getFeaturedBroker(): Promise<FeaturedBroker | null> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select("slug,name,name_en,logo,real_account_url")
      .eq("slug", "exness")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {
      console.error("[Divergence Featured Partner]", error.message);
      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error("[Divergence Featured Partner]", error);
    return null;
  }
}

function getSafeExternalUrl(
  value: string | null | undefined
): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/* =========================================================
   REUSABLE UI
========================================================= */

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

        <h3 className="!m-0 !text-[14px] font-black leading-6 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-4 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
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
    <div
      dir="rtl"
      className="overflow-x-auto rounded-xl border border-slate-200 bg-white"
    >
      <table className="!m-0 w-full border-collapse">
        <thead>
          <tr className="bg-[#eaf0f7]">
            {headers.map((header, columnIndex) => (
              <th
                key={header}
                scope="col"
                className={`break-words px-2.5 py-3.5 !text-[12px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
                  columnIndex === 0
                    ? "!text-right"
                    : "!text-center"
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
              className="border-t border-slate-200 even:bg-slate-50/70"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`break-words px-2.5 py-3.5 align-middle !text-[12px] leading-6 text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    columnIndex === 0
                      ? "!text-right font-semibold"
                      : "!text-center"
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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const cards = [
    {
      title: "ما الذي يقيسه؟",
      value: "اختلاف الزخم",
      icon: Activity,
    },
    {
      title: "الأنواع الرئيسية",
      value: "4 أنواع",
      icon: Layers3,
    },
    {
      title: "الدايفرجنس العادي",
      value: "انعكاس محتمل",
      icon: TrendingUp,
    },
    {
      title: "الدايفرجنس المخفي",
      value: "استمرار محتمل",
      icon: ChartCandlestick,
    },
  ];

  return (
    <Panel
      title="الدايفرجنس في لمحة سريعة"
      icon={<Activity size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 sm:gap-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
            >
              <Icon
                size={25}
                className="mx-auto text-[#176ac8]"
              />

              <div className="mt-2 text-[11px] font-medium text-slate-500 sm:text-[13px]">
                {card.title}
              </div>

              <div className="mt-2 text-[13px] font-black text-[#102747] sm:text-base">
                {card.value}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   DIVERGENCE CHART CONFIGURATION
========================================================= */

type Point = readonly [number, number];

type DivergenceChartData = {
  id: string;
  title: string;
  english: string;
  bullish: boolean;
  hidden: boolean;
  price: Point[];
  oscillator: Point[];
  priceStart: Point;
  priceEnd: Point;
  indicatorStart: Point;
  indicatorEnd: Point;
  priceLabel: string;
  indicatorLabel: string;
  meaning: string;
};

const DIVERGENCE_TYPES: DivergenceChartData[] = [
  {
    id: "regular-bullish",
    title: "الدايفرجنس الإيجابي العادي",
    english: "Regular Bullish Divergence",
    bullish: true,
    hidden: false,

    price: [
      [20, 40],
      [50, 67],
      [85, 100],
      [120, 52],
      [155, 72],
      [190, 90],
      [225, 116],
      [260, 80],
      [300, 65],
    ],

    oscillator: [
      [20, 178],
      [50, 198],
      [85, 230],
      [120, 186],
      [155, 195],
      [190, 215],
      [225, 210],
      [260, 175],
      [300, 160],
    ],

    priceStart: [85, 100],
    priceEnd: [225, 116],

    indicatorStart: [85, 230],
    indicatorEnd: [225, 210],

    priceLabel: "قاع أدنى LL",
    indicatorLabel: "قاع أعلى HL",
    meaning: "احتمال انعكاس الاتجاه نحو الصعود",
  },

  {
    id: "regular-bearish",
    title: "الدايفرجنس السلبي العادي",
    english: "Regular Bearish Divergence",
    bullish: false,
    hidden: false,

    price: [
      [20, 105],
      [50, 80],
      [85, 45],
      [120, 92],
      [155, 72],
      [190, 50],
      [225, 25],
      [260, 68],
      [300, 90],
    ],

    oscillator: [
      [20, 230],
      [50, 199],
      [85, 158],
      [120, 215],
      [155, 193],
      [190, 180],
      [225, 178],
      [260, 210],
      [300, 227],
    ],

    priceStart: [85, 45],
    priceEnd: [225, 25],

    indicatorStart: [85, 158],
    indicatorEnd: [225, 178],

    priceLabel: "قمة أعلى HH",
    indicatorLabel: "قمة أدنى LH",
    meaning: "احتمال انعكاس الاتجاه نحو الهبوط",
  },

  {
    id: "hidden-bullish",
    title: "الدايفرجنس الإيجابي المخفي",
    english: "Hidden Bullish Divergence",
    bullish: true,
    hidden: true,

    price: [
      [20, 75],
      [50, 55],
      [85, 105],
      [120, 35],
      [155, 20],
      [190, 48],
      [225, 82],
      [260, 40],
      [300, 20],
    ],

    oscillator: [
      [20, 182],
      [50, 175],
      [85, 205],
      [120, 165],
      [155, 154],
      [190, 195],
      [225, 228],
      [260, 185],
      [300, 160],
    ],

    priceStart: [85, 105],
    priceEnd: [225, 82],

    indicatorStart: [85, 205],
    indicatorEnd: [225, 228],

    priceLabel: "قاع أعلى HL",
    indicatorLabel: "قاع أدنى LL",
    meaning: "احتمال استمرار الاتجاه الصاعد",
  },

  {
    id: "hidden-bearish",
    title: "الدايفرجنس السلبي المخفي",
    english: "Hidden Bearish Divergence",
    bullish: false,
    hidden: true,

    price: [
      [20, 72],
      [50, 90],
      [85, 34],
      [120, 90],
      [155, 119],
      [190, 102],
      [225, 62],
      [260, 95],
      [300, 122],
    ],

    oscillator: [
      [20, 205],
      [50, 230],
      [85, 181],
      [120, 214],
      [155, 234],
      [190, 204],
      [225, 157],
      [260, 207],
      [300, 233],
    ],

    priceStart: [85, 34],
    priceEnd: [225, 62],

    indicatorStart: [85, 181],
    indicatorEnd: [225, 157],

    priceLabel: "قمة أدنى LH",
    indicatorLabel: "قمة أعلى HH",
    meaning: "احتمال استمرار الاتجاه الهابط",
  },
];

/* =========================================================
   DIVERGENCE CHART
========================================================= */

function DivergenceChart({
  data,
}: {
  data: DivergenceChartData;
}) {
  const color = data.bullish ? "#15966c" : "#dc4650";

  const toPoints = (points: Point[]) =>
    points.map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-3 py-3.5 sm:px-4">
        <div className="flex items-center gap-2">
          {data.bullish ? (
            <TrendingUp
              size={19}
              className="shrink-0 text-emerald-600"
            />
          ) : (
            <TrendingDown
              size={19}
              className="shrink-0 text-red-600"
            />
          )}

          <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
            {data.title}
          </div>
        </div>

        <div
          dir="ltr"
          className="mt-1 text-right text-[10px] font-medium text-slate-500 sm:text-xs"
        >
          {data.english}
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <svg
          viewBox="0 0 320 260"
          role="img"
          aria-label={data.title}
          className="block h-auto w-full"
style={{ direction: "ltr" }}
textAnchor="start"
        >
          <rect
            x="8"
            y="12"
            width="304"
            height="122"
            rx="8"
            fill="#f4f7fa"
            stroke="#e2e8f0"
          />

          <rect
            x="8"
            y="145"
            width="304"
            height="104"
            rx="8"
            fill="#f4f7fa"
            stroke="#e2e8f0"
          />

          {[35, 65, 95, 165, 195, 225].map((y) => (
            <line
              key={y}
              x1="12"
              y1={y}
              x2="308"
              y2={y}
              stroke="#dbe3ec"
              strokeWidth="0.7"
            />
          ))}

          {[85, 225].map((x) => (
            <line
              key={x}
              x1={x}
              y1="22"
              x2={x}
              y2="244"
              stroke="#94a3b8"
              strokeWidth="0.9"
              strokeDasharray="4 4"
            />
          ))}

          <text
            x="20"
            y="27"
            fontSize="10"
            fontWeight="700"
            fill="#64748b"
          >
            PRICE
          </text>

          <text
            x="20"
            y="160"
            fontSize="10"
            fontWeight="700"
            fill="#64748b"
          >
            MOMENTUM
          </text>

          <polyline
            points={toPoints(data.price)}
            fill="none"
            stroke="#176ac8"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <polyline
            points={toPoints(data.oscillator)}
            fill="none"
            stroke="#c49432"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <line
            x1={data.priceStart[0]}
            y1={data.priceStart[1]}
            x2={data.priceEnd[0]}
            y2={data.priceEnd[1]}
            stroke={color}
            strokeWidth="2.8"
            strokeDasharray="6 3"
          />

          <line
            x1={data.indicatorStart[0]}
            y1={data.indicatorStart[1]}
            x2={data.indicatorEnd[0]}
            y2={data.indicatorEnd[1]}
            stroke={color}
            strokeWidth="2.8"
            strokeDasharray="6 3"
          />

          {[
            data.priceStart,
            data.priceEnd,
            data.indicatorStart,
            data.indicatorEnd,
          ].map(([x, y], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="4"
              fill="white"
              stroke={color}
              strokeWidth="2"
            />
          ))}
        </svg>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-[#edf4fc] p-2.5 text-center">
            <div className="text-[10px] text-slate-500 sm:text-xs">
              حركة السعر
            </div>

            <div className="mt-1 text-[12px] font-black text-[#176ac8] sm:text-sm">
              {data.priceLabel}
            </div>
          </div>

          <div className="rounded-lg bg-amber-50 p-2.5 text-center">
            <div className="text-[10px] text-slate-500 sm:text-xs">
              حركة المؤشر
            </div>

            <div className="mt-1 text-[12px] font-black text-amber-800 sm:text-sm">
              {data.indicatorLabel}
            </div>
          </div>
        </div>

        <div
          className={`mt-2 rounded-lg px-3 py-3 text-center text-[12px] font-bold sm:text-sm ${
            data.bullish
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {data.meaning}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   DIVERGENCE TYPES COMPARISON
========================================================= */

function DivergenceTypesGrid() {
  return (
    <Panel
      title="الأنواع الأربعة للدايفرجنس"
      icon={<Layers3 size={22} />}
      footnote="رسومات تعليمية افتراضية توضح العلاقة بين السعر ومؤشر الزخم، وليست بيانات تداول فعلية."
    >
      <div className="grid gap-3 md:grid-cols-2 sm:gap-4">
        {DIVERGENCE_TYPES.map((data) => (
          <DivergenceChart
            key={data.id}
            data={data}
          />
        ))}
      </div>
    </Panel>
  );
}

function DivergenceComparison() {
  return (
    <Panel
      title="جدول مقارنة أنواع الدايفرجنس"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "النوع",
          "السعر",
          "المؤشر",
          "الدلالة المحتملة",
        ]}
        rows={DIVERGENCE_TYPES.map((item) => [
          <span
            key={`${item.id}-type`}
            className={`font-bold ${
              item.bullish
                ? "text-emerald-700"
                : "text-red-600"
            }`}
          >
            {item.hidden ? "مخفي" : "عادي"}{" "}
            {item.bullish ? "إيجابي" : "سلبي"}
          </span>,

          item.priceLabel,

          item.indicatorLabel,

          <span
            key={`${item.id}-meaning`}
            className="font-medium text-[#102747]"
          >
            {item.meaning}
          </span>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   PRICE STRUCTURE GLOSSARY
========================================================= */

function SwingStructureCards() {
  const items = [
    {
      symbol: "HH",
      english: "Higher High",
      arabic: "قمة أعلى من السابقة",
    },
    {
      symbol: "HL",
      english: "Higher Low",
      arabic: "قاع أعلى من السابق",
    },
    {
      symbol: "LH",
      english: "Lower High",
      arabic: "قمة أدنى من السابقة",
    },
    {
      symbol: "LL",
      english: "Lower Low",
      arabic: "قاع أدنى من السابق",
    },
  ];

  return (
    <Panel
      title="مصطلحات القمم والقيعان"
      icon={<ChartCandlestick size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.symbol}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-4"
          >
            <div
              dir="ltr"
              className="text-xl font-black text-[#176ac8] sm:text-2xl"
            >
              {item.symbol}
            </div>

            <div className="mt-1 text-[10px] font-medium text-slate-500 sm:text-xs">
              {item.english}
            </div>

            <div className="mt-2 text-[12px] font-bold text-[#102747] sm:text-sm">
              {item.arabic}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FEATURED PARTNER CARD
========================================================= */

function FeaturedPartnerCard({
  broker,
}: {
  broker: FeaturedBroker | null;
}) {
  if (!broker) return null;

  const accountUrl = getSafeExternalUrl(
    broker.real_account_url
  );

  const displayName =
    broker.name_en || broker.name || "Exness";

  return (
    <aside
      dir="rtl"
      aria-label="عرض ترويجي لشريك بروكر العرب"
      className="relative my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-l from-[#174572] via-[#102747] to-[#0b1d31] shadow-md sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#e1b95c] via-[#f6d979] to-[#9d792c]" />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#e1b95c]/30 bg-white/5">
            <Star
              size={14}
              className="fill-[#e1b95c] text-[#e1b95c]"
            />
          </span>

          <span className="text-[12px] font-black text-[#f1d78a] sm:text-[15px]">
            تعرف على شريكنا المميز
          </span>
        </div>

        <span className="rounded-full border border-white/15 bg-white/5 px-2 py-1 text-[9px] text-slate-300 sm:text-[10px]">
          عرض ترويجي
        </span>
      </div>

      <div className="grid grid-cols-2 items-center gap-3 p-3.5 sm:grid-cols-[130px_minmax(0,1fr)_170px] sm:gap-4 sm:p-5 lg:grid-cols-[145px_minmax(0,1fr)_200px]">
        <Link
          href={LINKS.exness}
          className="flex h-[78px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-3 !no-underline sm:h-[90px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${displayName} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-[65px] !w-[115px] !max-w-full !rounded-none object-contain sm:!w-[130px]"
            />
          ) : (
            <span className="text-base font-black text-[#102747]">
              {displayName}
            </span>
          )}
        </Link>

        <div className="hidden min-w-0 sm:block">
          <div className="text-[18px] font-black text-white lg:text-[23px]">
            {displayName}
          </div>

          <div className="mt-1 text-[12px] leading-6 text-blue-100 lg:text-[14px]">
            تعرف على حسابات التداول والمنصات المتاحة
            وشروط الخدمات التي تقدمها الشركة.
          </div>

          <div className="mt-2 hidden flex-wrap gap-2 lg:flex">
            <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200">
              MT4
            </span>

            <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200">
              MT5
            </span>

            <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200">
              حسابات تداول متنوعة
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-l from-[#ffd84a] to-[#ffbd00] px-2 py-2.5 !text-[12px] font-black !text-[#102747] !no-underline transition hover:brightness-105 sm:!text-[13px]"
            >
              فتح حساب

              <ArrowLeft size={14} />
            </a>
          )}

          <Link
            href={LINKS.exness}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-2 py-2.5 !text-[12px] font-bold !text-white !no-underline transition hover:bg-white/10 sm:!text-[13px]"
          >
            تقييم الشركة

            <ArrowUpLeft size={14} />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-3.5 py-2.5 text-center text-[9px] leading-5 text-slate-300 sm:px-5 sm:text-[10px]">
        قد يحصل بروكر العرب على مقابل عبر روابط الإحالة.
        العرض الترويجي مستقل عن المحتوى التحريري.
        ينطوي التداول بالرافعة المالية على مخاطر خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   INDICATORS COMPARISON
========================================================= */

function IndicatorComparison() {
  return (
    <Panel
      title="مقارنة مؤشرات الدايفرجنس"
      icon={<Activity size={22} />}
    >
      <DataTable
        headers={[
          "المؤشر",
          "ما الذي يقيسه؟",
          "الخط المستخدم",
        ]}
        rows={[
          [
            <ArticleLink key="rsi" href={LINKS.rsi}>
              RSI
            </ArticleLink>,
            "القوة النسبية لحركات السعر",
            "خط RSI",
          ],

          [
            <ArticleLink key="macd" href={LINKS.macd}>
              MACD
            </ArticleLink>,
            "العلاقة بين متوسطين متحركين",
            "خط MACD أو الهيستوجرام وفق قواعد منفصلة",
          ],

          [
            "Stochastic",
            "موقع الإغلاق داخل النطاق السعري",
            "خط %K",
          ],

          [
            "CCI",
            "ابتعاد السعر عن متوسطه",
            "خط CCI",
          ],

          [
            "Momentum",
            "التغير السعري عبر فترة محددة",
            "خط Momentum",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   IDENTIFICATION WORKFLOW
========================================================= */

function DivergenceWorkflow() {
  const steps = [
    {
      title: "حدد الاتجاه",
      description:
        "صاعد أو هابط أو حركة عرضية.",
    },
    {
      title: "حدد نقطتين سعريتين",
      description:
        "قمتان متتاليتان أو قاعان متتاليان.",
    },
    {
      title: "قارن نقاط المؤشر",
      description:
        "استخدم نقاطاً متزامنة مع الحركة السعرية.",
    },
    {
      title: "حدد نوع الدايفرجنس",
      description:
        "عادي أو مخفي، إيجابي أو سلبي.",
    },
    {
      title: "افحص السياق السعري",
      description:
        "الدعم والمقاومة والاتجاه والنماذج الفنية.",
    },
    {
      title: "حدد شروط الإبطال",
      description:
        "ميّز بين السيناريو القائم والإشارة التي فشلت.",
    },
  ];

  return (
    <Panel
      title="كيفية اكتشاف الدايفرجنس خطوة بخطوة"
      icon={<Target size={22} />}
    >
      <div className="grid gap-2 md:grid-cols-2 sm:gap-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-sm font-black text-[#176ac8]">
              {index + 1}
            </div>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {step.title}
              </div>

              <div className="mt-1 text-[12px] leading-6 text-slate-600 sm:text-sm">
                {step.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   EXAMPLE CARD
========================================================= */

function ExampleCard({
  market,
  symbol,
  type,
  bullish,
  points,
  interpretation,
}: {
  market: string;
  symbol: string;
  type: string;
  bullish: boolean;
  points: {
    label: string;
    first: string;
    second: string;
  }[];
  interpretation: string;
}) {
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#f4f7fa] px-4 py-3.5 sm:px-5">
        <div>
          <div className="text-[14px] font-black text-[#102747] sm:text-base">
            {market}
          </div>

          <div
            dir="ltr"
            className="mt-1 text-right text-xs font-bold text-[#176ac8]"
          >
            {symbol}
          </div>
        </div>

        <span
          className={`rounded-lg px-3 py-2 text-[11px] font-bold sm:text-xs ${
            bullish
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {type}
        </span>
      </div>

      <div className="p-3 sm:p-4">
        <DataTable
          headers={[
            "العنصر",
            "النقطة الأولى",
            "النقطة الثانية",
          ]}
          rows={points.map((point) => [
            point.label,

            <span
              key={`${point.label}-first`}
              dir="ltr"
              className="font-bold tabular-nums text-[#102747]"
            >
              {point.first}
            </span>,

            <span
              key={`${point.label}-second`}
              dir="ltr"
              className="font-black tabular-nums text-[#176ac8]"
            >
              {point.second}
            </span>,
          ])}
        />

        <div
          className={`mt-3 rounded-xl border px-3 py-3.5 text-[12px] leading-7 sm:text-sm ${
            bullish
              ? "border-emerald-100 bg-emerald-50 text-emerald-800"
              : "border-red-100 bg-red-50 text-red-800"
          }`}
        >
          {interpretation}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FALSE DIVERGENCE VISUAL
========================================================= */

function FalseDivergenceVisual() {
  return (
    <Panel
      title="كيف يفشل الدايفرجنس رغم ظهور الإشارة؟"
      icon={<AlertTriangle size={22} />}
      footnote="رسم تعليمي افتراضي لدايفرجنس سلبي استمر السعر بعده في الصعود."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <svg
          viewBox="0 0 640 300"
          role="img"
          aria-label="دايفرجنس سلبي مع استمرار الاتجاه الصاعد"
          className="block h-auto w-full"
style={{ direction: "ltr" }}
textAnchor="start"
        >
          <rect
            x="10"
            y="10"
            width="620"
            height="132"
            rx="8"
            fill="#f4f7fa"
          />

          <rect
            x="10"
            y="157"
            width="620"
            height="132"
            rx="8"
            fill="#f4f7fa"
          />

          {[45, 75, 105, 190, 220, 250].map((y) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2="620"
              y2={y}
              stroke="#dbe3ec"
              strokeWidth="1"
            />
          ))}

          <text
            x="24"
            y="28"
            fontSize="12"
            fontWeight="700"
            fill="#64748b"
          >
            PRICE
          </text>

          <text
            x="24"
            y="175"
            fontSize="12"
            fontWeight="700"
            fill="#64748b"
          >
            RSI
          </text>

          <polyline
            points="20,125 75,100 130,115 185,55 240,90 310,35 365,75 430,23 485,55 545,18 615,12"
            fill="none"
            stroke="#176ac8"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          <polyline
            points="20,268 75,230 130,258 185,180 240,230 310,195 365,246 430,193 485,236 545,183 615,205"
            fill="none"
            stroke="#c49432"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {[185, 310].map((x) => (
            <line
              key={x}
              x1={x}
              y1="20"
              x2={x}
              y2="282"
              stroke="#94a3b8"
              strokeDasharray="5 4"
            />
          ))}

          <line
            x1="185"
            y1="55"
            x2="310"
            y2="35"
            stroke="#dc4650"
            strokeWidth="3"
            strokeDasharray="6 4"
          />

          <line
            x1="185"
            y1="180"
            x2="310"
            y2="195"
            stroke="#dc4650"
            strokeWidth="3"
            strokeDasharray="6 4"
          />

          {[
            [185, 55],
            [310, 35],
            [185, 180],
            [310, 195],
          ].map(([x, y], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="5"
              fill="white"
              stroke="#dc4650"
              strokeWidth="2"
            />
          ))}

          <line
            x1="370"
            y1="87"
            x2="590"
            y2="27"
            stroke="#15966c"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
        </svg>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg bg-red-50 p-3 text-[12px] font-bold leading-6 text-red-700 sm:text-sm">
            ظهرت إشارة ضعف في الزخم الصاعد.
          </div>

          <div className="rounded-lg bg-emerald-50 p-3 text-[12px] font-bold leading-6 text-emerald-700 sm:text-sm">
            لكن السعر استمر في تسجيل قمم جديدة.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   TIMEFRAME COMPARISON
========================================================= */

function TimeframeComparison() {
  return (
    <Panel
      title="مقارنة الدايفرجنس حسب الإطار الزمني"
      icon={<Clock3 size={22} />}
    >
      <DataTable
        headers={[
          "الإطار الزمني",
          "الاستخدام",
          "أهم الاعتبارات",
        ]}
        rows={[
          [
            "M5",
            "التداول قصير الأجل",
            "حساسية مرتفعة للحركة اللحظية والتكاليف",
          ],
          [
            "M15",
            "التداول اليومي",
            "تعدد الموجات السعرية القصيرة",
          ],
          [
            "H1",
            "متابعة الحركة اليومية",
            "السياق العام وتوقيت الأخبار",
          ],
          [
            "H4",
            "متابعة الموجات المتوسطة",
            "وقت أطول لتأكيد القمم والقيعان",
          ],
          [
            "D1",
            "تحليل الاتجاهات الممتدة",
            "إشارات أقل تكراراً وفترات انتظار أطول",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND LIMITATIONS
========================================================= */

function AdvantagesLimitations() {
  const advantages = [
    "يساعد على ملاحظة تغير العلاقة بين السعر والزخم.",
    "يفرق بين بعض سيناريوهات الانعكاس والاستمرار.",
    "يمكن تطبيقه على عدة مؤشرات فنية.",
    "يمكن دراسته عبر أسواق وأطر زمنية متعددة.",
    "يساعد على تنظيم التحليل ضمن سياق الاتجاه.",
  ];

  const limitations = [
    "لا يحدد توقيت انعكاس السعر بدقة.",
    "قد يظهر عدة مرات دون انعكاس فعلي.",
    "اختيار القمم والقيعان قد يخضع للتقدير الشخصي.",
    "تختلف الإشارات باختلاف المؤشر وإعداداته.",
    "لا يقيس بمفرده تكاليف التداول أو مخاطر الصفقة.",
  ];

  return (
    <div className="my-5 grid gap-3 md:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-emerald-200 bg-white">
        <div className="flex items-center gap-2 bg-emerald-50 p-4 text-sm font-black text-emerald-800">
          <CheckCircle2 size={20} />
          مزايا الدايفرجنس
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          {advantages.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 text-[13px] leading-7 text-slate-700 sm:text-sm"
            >
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-emerald-600"
              />

              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-red-200 bg-white">
        <div className="flex items-center gap-2 bg-red-50 p-4 text-sm font-black text-red-800">
          <AlertTriangle size={20} />
          عيوب الدايفرجنس
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          {limitations.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 text-[13px] leading-7 text-slate-700 sm:text-sm"
            >
              <AlertTriangle
                size={16}
                className="mt-1 shrink-0 text-red-500"
              />

              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title: "شرح مؤشر القوة النسبية RSI",
      description:
        "تعرف على الزخم ومستويات التشبع وإشارات مؤشر RSI.",
      href: LINKS.rsi,
    },
    {
      title: "شرح مؤشر MACD",
      description:
        "تعرف على خط الماكد وخط الإشارة والهيستوجرام.",
      href: LINKS.macd,
    },
    {
      title: "شرح مؤشر ATR",
      description:
        "تعلم كيفية دراسة تقلبات السوق والمدى السعري.",
      href: LINKS.atr,
    },
    {
      title: "مستويات فيبوناتشي في التداول",
      description:
        "تعرف على مستويات التصحيح والامتداد السعري.",
      href: LINKS.fibonacci,
    },
    {
      title: "نموذج الرأس والكتفين",
      description:
        "تعرف على أحد أبرز النماذج الانعكاسية في التحليل الفني.",
      href: LINKS.headAndShoulders,
    },
    {
      title: "الدعم والمقاومة في التداول",
      description:
        "تعلم قراءة المناطق السعرية وردود فعل السوق عندها.",
      href: LINKS.supportResistance,
    },
  ];

  return (
    <Panel
      title="مقالات مرتبطة بالدايفرجنس والتحليل الفني"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
        {articles.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">
              <BookOpen
                size={19}
                className="text-[#176ac8]"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-xs">
                {item.description}
              </div>
            </div>

            <ArrowLeft
              size={17}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default async function DivergenceArabicPage() {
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
            يعد{" "}
            <Strong>
              الدايفرجنس Divergence
            </Strong>{" "}
            أحد المفاهيم المهمة في التحليل الفني، ويشير
            إلى وجود اختلاف بين حركة سعر الأصل المالي
            وحركة أحد المؤشرات الفنية المستخدمة في قياس
            الزخم.
          </Paragraph>

          <Paragraph>
            فعندما يسجل السعر قمة جديدة أعلى من القمة
            السابقة، في حين يسجل مؤشر القوة النسبية RSI
            قمة أقل من قمته السابقة، فهذا يعني أن المؤشر
            لم يؤكد الحركة السعرية الجديدة. وقد يكون
            ذلك مؤشراً على تغير الزخم الصاعد رغم استمرار
            ارتفاع السعر.
          </Paragraph>

          <Paragraph>
            ولا يقتصر استخدام الدايفرجنس على محاولة
            اكتشاف الانعكاسات المحتملة، إذ توجد أنواع
            أخرى منه تساعد على دراسة احتمال استمرار
            الاتجاه الحالي بعد انتهاء التصحيح السعري.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نتعرف على
            معنى الدايفرجنس وأنواعه الأربعة، والفرق بين
            الدايفرجنس العادي والمخفي، وكيفية اكتشافه
            باستخدام المؤشرات الفنية مع أمثلة عملية
            ورسومات توضيحية في الفوركس والذهب والمؤشرات.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-divergence"
        eyebrow="أساسيات التحليل الفني"
        title="ما هو الدايفرجنس في التداول؟"
      >
        <Paragraph>
          الدايفرجنس، المعروف أيضاً باسم{" "}
          <Strong>
            الانفراج السعري أو التباعد السعري
          </Strong>{" "}
          هو حالة تظهر عندما تختلف القمم أو القيعان
          المتتالية على الرسم البياني للسعر عن القمم أو
          القيعان المقابلة لها على مؤشر فني.
        </Paragraph>

        <Paragraph>
          وبمعنى آخر، قد يواصل السعر حركته في اتجاه
          معين، بينما تعكس قراءة مؤشر الزخم تغيراً
          في طبيعة القوة الدافعة للحركة. ويمكن أن يحدث
          العكس أثناء التصحيحات السعرية داخل اتجاه قائم.
        </Paragraph>

        <Paragraph>
          لا يعتبر الدايفرجنس مؤشراً فنياً مستقلاً، وإنما
          هو أسلوب لتحليل العلاقة بين السعر والمؤشرات،
          ومن أشهرها{" "}
          <ArticleLink href={LINKS.rsi}>
            مؤشر القوة النسبية RSI
          </ArticleLink>{" "}
          و{" "}
          <ArticleLink href={LINKS.macd}>
            مؤشر الماكد MACD
          </ArticleLink>.
        </Paragraph>

        <SubHeading>
          ما المقصود بالزخم في التداول؟
        </SubHeading>

        <Paragraph>
          الزخم Momentum هو مفهوم يستخدم لوصف سرعة
          وقوة التغيرات السعرية خلال فترة معينة.
          فعلى سبيل المثال، قد يرتفع سعر أصل مالي
          بمقدار كبير خلال خمس شمعات، ثم يسجل ارتفاعاً
          إضافياً أصغر خلال فترة أطول.
        </Paragraph>

        <Paragraph>
          وفي هذه الحالة يظل الاتجاه السعري صاعداً،
          لكن طبيعة الحركة تغيرت. وقد تعكس بعض مؤشرات
          الزخم هذا التغير من خلال تسجيل قراءة أقل
          رغم وصول السعر إلى مستوى أعلى.
        </Paragraph>

        <Panel
          title="مثال مبسط على اختلاف السعر والزخم"
          icon={<Activity size={22} />}
        >
          <DataTable
            headers={[
              "العنصر",
              "القمة الأولى",
              "القمة الثانية",
            ]}
            rows={[
              ["السعر", "$100", "$108"],
              ["RSI", "76", "62"],
              [
                "النتيجة",
                "قمة سعرية أولى",
                "سعر أعلى وزخم أقل وفق RSI",
              ],
            ]}
          />
        </Panel>

        <Note
          title="الدايفرجنس لا يعني انعكاساً مؤكداً"
          tone="blue"
        >
          ظهور اختلاف بين السعر والمؤشر لا يعني
          بالضرورة انتهاء الاتجاه الحالي. قد يتباطأ
          الزخم ثم يستعيد قوته، وقد يستمر السعر في
          اتجاهه رغم ظهور عدة إشارات دايفرجنس.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="why-divergence-happens"
        eyebrow="السعر والزخم"
        title="لماذا يحدث الدايفرجنس في الأسواق المالية؟"
      >
        <Paragraph>
          تعتمد مؤشرات الزخم على حسابات مشتقة من
          البيانات السعرية خلال فترات محددة، لكنها
          لا تعكس المستوى المطلق للسعر بالطريقة نفسها
          التي يظهر بها الرسم البياني.
        </Paragraph>

        <Paragraph>
          فمؤشر RSI يقارن متوسط المكاسب والخسائر السعرية،
          بينما يعتمد MACD على العلاقة بين متوسطين
          متحركين أسيين. لذلك يمكن أن تتغير قراءة المؤشر
          بطريقة تختلف عن اتجاه القمم والقيعان السعرية.
        </Paragraph>

        <SubHeading>
          ضعف الزخم داخل الاتجاه الحالي
        </SubHeading>

        <Paragraph>
          قد يستمر السوق في الصعود، لكن الموجة الصاعدة
          الأخيرة تكون أبطأ أو تتخللها تراجعات أكبر.
          وفي هذه الحالة قد يفشل مؤشر الزخم في تسجيل
          قمة مماثلة لقمة السعر الجديدة.
        </Paragraph>

        <SubHeading>
          التصحيحات السعرية داخل الاتجاه
        </SubHeading>

        <Paragraph>
          تتحرك الأسواق عادة في موجات متتالية، تشمل
          حركات رئيسية وتصحيحات مؤقتة. وقد يتراجع
          المؤشر بصورة ملحوظة أثناء التصحيح، بينما
          يحافظ السعر على الهيكل العام للاتجاه.
          وهذه إحدى الحالات التي يرتبط بها الدايفرجنس
          المخفي.
        </Paragraph>

        <SubHeading>
          اختلاف التقلبات خلال الموجات السعرية
        </SubHeading>

        <Paragraph>
          قد تتسع الحركة السعرية أو تضيق أثناء فترات
          الأخبار أو تغير نشاط السوق. ويمكن استخدام{" "}
          <ArticleLink href={LINKS.atr}>
            مؤشر ATR
          </ArticleLink>{" "}
          لدراسة حجم التقلبات، مع الانتباه إلى أنه
          يقيس المدى السعري وليس اتجاه الزخم بصورة
          مباشرة.
        </Paragraph>

        <Paragraph>
          لذلك لا يكفي تفسير الدايفرجنس على أنه انتقال
          مؤكد للقوة من المشترين إلى البائعين أو العكس.
          فهو يوضح اختلافاً في سلوك السعر والمؤشر،
          بينما يحتاج فهم الاتجاه الفعلي إلى تحليل
          الحركة السعرية في سياقها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="divergence-types"
        eyebrow="أنواع الدايفرجنس"
        title="ما هي أنواع الدايفرجنس الأربعة؟"
      >
        <Paragraph>
          ينقسم الدايفرجنس إلى نوعين رئيسيين، هما
          الدايفرجنس العادي Regular Divergence
          والدايفرجنس المخفي Hidden Divergence.
          وينقسم كل منهما إلى حالة إيجابية وأخرى سلبية،
          ليصبح لدينا أربعة أنواع أساسية.
        </Paragraph>

        <SwingStructureCards />

        <SubHeading>
          1. الدايفرجنس الإيجابي العادي
        </SubHeading>

        <Paragraph>
          يعرف باسم Regular Bullish Divergence،
          ويظهر عندما يسجل السعر قاعاً أدنى من السابق
          Lower Low، بينما يسجل المؤشر قاعاً أعلى
          Higher Low.
        </Paragraph>

        <Paragraph>
          ورغم انخفاض السعر إلى مستوى جديد، فإن
          المؤشر لا يعكس الدرجة نفسها من ضعف الزخم.
          وقد يشير ذلك إلى احتمال تباطؤ الاتجاه الهابط
          أو بداية انعكاس صعودي.
        </Paragraph>

        <SubHeading>
          2. الدايفرجنس السلبي العادي
        </SubHeading>

        <Paragraph>
          يعرف باسم Regular Bearish Divergence،
          ويظهر عندما يسجل السعر قمة أعلى Higher High،
          بينما يسجل المؤشر قمة أدنى Lower High.
        </Paragraph>

        <Paragraph>
          تشير هذه الحالة إلى أن المؤشر لم يؤكد القمة
          السعرية الجديدة، وقد تعكس تغيراً في الزخم
          الصاعد واحتمال حدوث تصحيح أو انعكاس هبوطي.
        </Paragraph>

        <SubHeading>
          3. الدايفرجنس الإيجابي المخفي
        </SubHeading>

        <Paragraph>
          يعرف باسم Hidden Bullish Divergence،
          ويشار إليه أيضاً باسم الدايفرجنس الإيجابي
          الخفي أو التباعد الصعودي المخفي.
        </Paragraph>

        <Paragraph>
          يظهر عادة أثناء تصحيح داخل اتجاه صاعد،
          عندما يسجل السعر قاعاً أعلى من السابق،
          بينما يسجل المؤشر قاعاً أدنى.
        </Paragraph>

        <Paragraph>
          وعلى الرغم من تراجع المؤشر إلى قراءة أقل،
          يحافظ السعر على هيكله الصاعد من خلال عدم
          كسر القاع السابق. وقد تكون هذه الحالة
          مرتبطة باحتمال استمرار الاتجاه الصاعد.
        </Paragraph>

        <SubHeading>
          4. الدايفرجنس السلبي المخفي
        </SubHeading>

        <Paragraph>
          يعرف باسم Hidden Bearish Divergence،
          ويظهر عادة أثناء ارتداد صعودي تصحيحي داخل
          اتجاه هابط.
        </Paragraph>

        <Paragraph>
          في هذه الحالة يسجل السعر قمة أدنى من
          القمة السابقة، بينما يسجل المؤشر قمة أعلى.
          وقد يشير ذلك إلى أن الارتفاع المؤقت لم يغير
          الهيكل الهابط للسعر، وأن الاتجاه الأصلي
          ما زال قائماً.
        </Paragraph>

        <DivergenceTypesGrid />
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="regular-vs-hidden"
        eyebrow="الانعكاس واستمرار الاتجاه"
        title="الفرق بين الدايفرجنس العادي والمخفي"
      >
        <Paragraph>
          يكمن الاختلاف الأساسي بين الدايفرجنس
          العادي، الذي يسمى أحياناً الدايفرجنس
          الكلاسيكي Classic Divergence، والدايفرجنس
          المخفي في طبيعة الحركة التي يحاول كل منهما
          تفسيرها.
        </Paragraph>

        <Paragraph>
          يركز الدايفرجنس العادي على القمم أو القيعان
          الجديدة التي يصنعها السعر في اتجاهه الحالي،
          بينما يركز الدايفرجنس المخفي على القمم أو
          القيعان الناتجة عن التصحيح داخل اتجاه قائم.
        </Paragraph>

        <div className="my-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-blue-200 bg-[#edf4fc] p-4 sm:p-5">
            <TrendingUp
              size={25}
              className="text-[#176ac8]"
            />

            <div className="mt-3 text-base font-black text-[#102747]">
              الدايفرجنس العادي
            </div>

            <div className="mt-1 text-xs font-bold text-[#176ac8]">
              Regular Divergence
            </div>

            <div className="mt-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
              عدم تأكيد مؤشر الزخم لقمة أو قاع سعري
              جديد، وقد يكون مرتبطاً باحتمال انعكاس
              الاتجاه أو توقفه.
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
            <Activity
              size={25}
              className="text-amber-700"
            />

            <div className="mt-3 text-base font-black text-[#102747]">
              الدايفرجنس المخفي
            </div>

            <div className="mt-1 text-xs font-bold text-amber-700">
              Hidden Divergence
            </div>

            <div className="mt-3 text-[13px] leading-7 text-slate-700 sm:text-sm">
              اختلاف السعر والمؤشر خلال حركة تصحيحية،
              مع بقاء الهيكل الرئيسي للاتجاه قائماً
              واحتمال استمراره.
            </div>
          </div>
        </div>

        <DivergenceComparison />

        <Note
          title="كيف تميز بين النوعين؟"
          tone="blue"
        >
          لا يعتمد التصنيف على اتجاه الخط المرسوم على
          المؤشر وحده. يجب تحديد نوع القمة أو القاع
          على السعر أولاً، ثم مقارنتها بالمؤشر وفهم
          موقعها ضمن الاتجاه العام.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="divergence-indicators"
        eyebrow="مؤشرات الزخم"
        title="ما أفضل المؤشرات المستخدمة لاكتشاف الدايفرجنس؟"
      >
        <Paragraph>
          يمكن اكتشاف الدايفرجنس باستخدام مجموعة من
          المؤشرات الفنية، وخاصة المؤشرات التي تقيس
          الزخم أو التغيرات في الحركة السعرية.
          وتختلف النتائج المحتملة بحسب طريقة حساب
          المؤشر والفترة الزمنية المستخدمة.
        </Paragraph>

        <SubHeading>
          الدايفرجنس باستخدام مؤشر RSI
        </SubHeading>

        <Paragraph>
          يعد مؤشر القوة النسبية Relative Strength
          Index من أكثر المؤشرات شيوعاً لهذا الغرض.
          ويتحرك ضمن نطاق يتراوح بين صفر و100،
          ويستخدم عادة بإعداد 14 فترة.
        </Paragraph>

                <Paragraph>
          عند دراسة الدايفرجنس باستخدام RSI، تتم
          مقارنة قمتين سعريتين متتاليتين بالقراءتين
          المقابلتين لهما على المؤشر، أو مقارنة قاعين
          سعريين بالقراءتين المقابلتين لهما.
        </Paragraph>

        <Paragraph>
          فعلى سبيل المثال، إذا سجل السعر قاعاً جديداً
          أدنى من القاع السابق، بينما ارتفعت قراءة RSI
          عند القاع الثاني من 24 إلى 32، فإن هذه الحالة
          تمثل دايفرجنس إيجابياً عادياً، وقد تشير إلى
          ضعف الزخم الهابط.
        </Paragraph>

        <Paragraph>
          ولا يشترط أن تتكون إشارات الدايفرجنس عند
          مستويات التشبع الشرائي فوق 70 أو التشبع
          البيعي تحت 30، إذ يمكن أن تظهر أيضاً داخل
          النطاق المحايد للمؤشر.
        </Paragraph>

        <Paragraph>
          يمكن التعرف على طريقة قراءة المؤشر وإعداداته
          بالتفصيل من خلال دليل{" "}
          <ArticleLink href={LINKS.rsi}>
            مؤشر القوة النسبية RSI
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          الدايفرجنس باستخدام مؤشر MACD
        </SubHeading>

        <Paragraph>
          يعتمد مؤشر MACD على العلاقة بين متوسطين
          متحركين أسيين، ويستخدم لدراسة الاتجاه
          والتغيرات في الزخم السعري.
        </Paragraph>

        <Paragraph>
          يمكن اكتشاف الدايفرجنس من خلال مقارنة
          قمم السعر وقيعانه بالنقاط المقابلة لها على
          خط MACD. كما يستخدم بعض المتداولين أعمدة
          الهيستوجرام MACD Histogram لدراسة تغير
          الزخم، وفق قواعد تحليلية منفصلة.
        </Paragraph>

        <Paragraph>
          ومن المهم عدم الخلط بين خط الماكد وخط
          الإشارة والهيستوجرام عند مقارنة القمم
          والقيعان، لأن كل عنصر منها يقدم معلومة
          مختلفة.
        </Paragraph>

        <Paragraph>
          للمزيد من التفاصيل، يمكنك قراءة{" "}
          <ArticleLink href={LINKS.macd}>
            شرح مؤشر MACD وكيفية استخدامه في التداول
          </ArticleLink>
          .
        </Paragraph>

        <SubHeading>
          الدايفرجنس باستخدام مؤشر Stochastic
        </SubHeading>

        <Paragraph>
          يقيس مؤشر ستوكاستيك موقع سعر الإغلاق
          مقارنة بالنطاق السعري خلال عدد محدد
          من الفترات، ويتحرك بين صفر و100.
        </Paragraph>

        <Paragraph>
          يعتمد اكتشاف الدايفرجنس باستخدام هذا
          المؤشر عادة على مقارنة القمم والقيعان
          السعرية بالنقاط المقابلة على خط %K.
          وقد تتغير إشاراته بسرعة، خصوصاً على
          الأطر الزمنية القصيرة.
        </Paragraph>

        <SubHeading>
          الدايفرجنس باستخدام CCI ومؤشر Momentum
        </SubHeading>

        <Paragraph>
          يمكن أيضاً استخدام مؤشر CCI، الذي يقيس
          ابتعاد السعر عن متوسطه الإحصائي، ومؤشر
          Momentum الذي يقيس تغير السعر عبر فترة
          محددة، لدراسة الحالات التي لا تؤكد فيها
          حركة المؤشر القمم أو القيعان السعرية.
        </Paragraph>

        <IndicatorComparison />

        <Note
          title="هل يجب أن تظهر الإشارة على جميع المؤشرات؟"
          tone="blue"
        >
          ليس بالضرورة. قد يظهر الدايفرجنس على RSI
          دون ظهوره على MACD أو Stochastic، نتيجة
          اختلاف طرق الحساب والفترات المستخدمة.
          ولا يعني توافق عدة مؤشرات بالضرورة أن
          الإشارة ستؤدي إلى انعكاس أو استمرار مؤكد.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="how-to-identify-divergence"
        eyebrow="التطبيق العملي للتحليل الفني"
        title="كيفية اكتشاف ورسم الدايفرجنس على الرسم البياني"
      >
        <Paragraph>
          يعتمد اكتشاف الدايفرجنس بصورة صحيحة على
          اختيار القمم والقيعان المناسبة، ومقارنة
          حركة السعر بحركة المؤشر خلال الفترة
          الزمنية نفسها.
        </Paragraph>

        <Paragraph>
          ومن الأخطاء الشائعة رسم خطوط بين نقاط
          تبدو مختلفة على الرسم البياني دون التأكد
          من وجود علاقة زمنية واضحة بينها.
        </Paragraph>

        <DivergenceWorkflow />

        <SubHeading>
          تحديد القمم والقيعان الصحيحة
        </SubHeading>

        <Paragraph>
          قبل رسم الدايفرجنس، يجب التعرف على بنية
          الاتجاه السعري والتمييز بين الأنواع
          الأربعة للقمم والقيعان المستخدمة في
          التحليل الفني.
        </Paragraph>

        <SwingStructureCards />

        <Paragraph>
          عند دراسة الدايفرجنس الإيجابي، تكون
          المقارنة بين قاعين سعريين والنقاط
          المقابلة لهما على المؤشر.
        </Paragraph>

        <Paragraph>
          أما عند دراسة الدايفرجنس السلبي،
          فتكون المقارنة بين قمتين سعريتين
          والنقاط المقابلة لهما على المؤشر.
        </Paragraph>

        <SubHeading>
          مقارنة النقاط المتزامنة زمنياً
        </SubHeading>

        <Paragraph>
          يجب أن ترتبط قراءة المؤشر الأولى
          بالحركة السعرية الأولى، وأن ترتبط
          القراءة الثانية بالحركة السعرية الثانية.
          ولا يصح اختيار قمم أو قيعان متباعدة
          زمنياً بصورة عشوائية بهدف إيجاد إشارة.
        </Paragraph>

        <Paragraph>
          وقد لا تتطابق قمة المؤشر وقمة السعر
          تماماً في شمعة واحدة، نظراً لاختلاف
          طريقة حساب المؤشرات. لذلك ينبغي
          تحديد قواعد متسقة لاختيار النقاط
          المتقابلة.
        </Paragraph>

        <SubHeading>
          كيفية رسم الدايفرجنس على MT4 وMT5
        </SubHeading>

        <Paragraph>
          تتوفر المؤشرات المستخدمة لاكتشاف
          الدايفرجنس ضمن أدوات التحليل الفني
          في منصتي MetaTrader 4 وMetaTrader 5.
        </Paragraph>

        <div className="my-4 space-y-2.5">
          {[
            "افتح الرسم البياني للأداة المالية المطلوب تحليلها.",
            "حدد الإطار الزمني المستخدم في التحليل.",
            "أضف مؤشر RSI أو MACD إلى الرسم البياني.",
            "حدد قمتين أو قاعين سعريين واضحين.",
            "استخدم أداة خط الاتجاه للربط بين النقاط السعرية.",
            "ارسم خطاً آخر بين النقاط المقابلة على المؤشر.",
            "قارن اتجاه الخطين وحدد نوع الدايفرجنس المحتمل.",
          ].map((item, index) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f4f7fa] p-3 sm:p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[13px] font-black text-[#176ac8]">
                {index + 1}
              </span>

              <span className="text-[13px] leading-7 text-slate-700 sm:text-[15px]">
                {item}
              </span>
            </div>
          ))}
        </div>

        <Paragraph>
          ويمكن تطبيق خطوات مشابهة على منصات
          TradingView وcTrader وغيرها من المنصات
          التي توفر مؤشرات الزخم وأدوات الرسم.
          وللتعرف على الاختلافات بين المنصات،
          يمكنك الاطلاع على{" "}
          <ArticleLink href={LINKS.platforms}>
            مقارنة منصتي MT5 وcTrader
          </ArticleLink>
          .
        </Paragraph>

        <Note
          title="انتبه إلى القمم والقيعان غير المكتملة"
          tone="amber"
        >
          قد تتغير إشارة الدايفرجنس أثناء تكوّن
          الشمعة أو الموجة السعرية. كما أن إغلاق
          الشمعة وحده لا يعني بالضرورة تأكيد
          القمة أو القاع، إذ قد تكون هناك حاجة
          إلى عدة شموع لاحقة لتأكيد النقطة
          السعرية وفق قواعد التحليل المستخدمة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          FEATURED PARTNER
      ===================================================== */}

      <FeaturedPartnerCard broker={broker} />

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="trading-examples"
        eyebrow="أمثلة ورسوم تعليمية"
        title="أمثلة عملية على الدايفرجنس في التداول"
      >
        <Paragraph>
          يمكن دراسة الدايفرجنس في مختلف الأسواق
          المالية، بما فيها الفوركس والذهب والأسهم
          والمؤشرات الأمريكية.
        </Paragraph>

        <Paragraph>
          وعلى الرغم من اختلاف الأسعار وطبيعة
          الحركة والتقلبات بين هذه الأسواق،
          فإن القواعد الأساسية لمقارنة القمم
          والقيعان السعرية بمؤشرات الزخم تبقى
          متشابهة.
        </Paragraph>

        <SubHeading>
          مثال على الدايفرجنس الإيجابي في الذهب
        </SubHeading>

        <Paragraph>
          لنفترض أن الذهب يتحرك ضمن اتجاه هابط،
          وأن السعر سجل قاعاً أول عند 2,650 دولاراً،
          ثم ارتد قبل أن ينخفض إلى قاع جديد عند
          2,620 دولاراً للأونصة.
        </Paragraph>

        <Paragraph>
          في الوقت نفسه، ارتفعت قراءة مؤشر
          RSI من 25 عند القاع الأول إلى 34
          عند القاع الثاني.
        </Paragraph>

        <ExampleCard
          market="الذهب"
          symbol="XAUUSD"
          type="دايفرجنس إيجابي عادي"
          bullish={true}
          points={[
            {
              label: "سعر الذهب",
              first: "$2,650",
              second: "$2,620",
            },
            {
              label: "قراءة RSI",
              first: "25",
              second: "34",
            },
            {
              label: "الهيكل",
              first: "القاع الأول",
              second: "قاع أدنى LL",
            },
          ]}
          interpretation="انخفض سعر الذهب إلى قاع جديد، بينما سجل مؤشر RSI قاعاً أعلى. وقد يشير ذلك إلى ضعف الزخم الهابط، دون تأكيد حدوث انعكاس صعودي."
        />

        <Paragraph>
          إذا ظهر رد فعل سعري بالقرب من منطقة
          دعم مهمة، فقد يوفر ذلك معلومة إضافية
          لدراسة احتمال انعكاس الحركة. أما
          استمرار السعر في تسجيل قيعان أدنى
          فيعني أن الاتجاه الهابط لم ينته بالضرورة.
        </Paragraph>

        <SubHeading>
          مثال على الدايفرجنس السلبي في اليورو دولار
        </SubHeading>

        <Paragraph>
          نفترض أن زوج اليورو مقابل الدولار
          يتحرك في اتجاه صاعد، وأن السعر انتقل
          من قمة عند 1.0850 إلى قمة جديدة عند
          1.0920.
        </Paragraph>

        <Paragraph>
          وعلى الرغم من ارتفاع السعر، انخفضت
          قراءة مؤشر RSI من 76 عند القمة
          الأولى إلى 65 عند القمة الثانية.
        </Paragraph>

        <ExampleCard
          market="اليورو مقابل الدولار"
          symbol="EURUSD"
          type="دايفرجنس سلبي عادي"
          bullish={false}
          points={[
            {
              label: "سعر الزوج",
              first: "1.0850",
              second: "1.0920",
            },
            {
              label: "قراءة RSI",
              first: "76",
              second: "65",
            },
            {
              label: "الهيكل",
              first: "القمة الأولى",
              second: "قمة أعلى HH",
            },
          ]}
          interpretation="سجل الزوج قمة سعرية أعلى، بينما سجل مؤشر RSI قمة أدنى، مما يشير إلى عدم تأكيد الزخم الصاعد للقمة السعرية الجديدة."
        />

        <Paragraph>
          لا تعني هذه الحالة أن الزوج سيبدأ
          بالهبوط مباشرة، فقد يستمر الاتجاه
          الصاعد رغم تراجع قراءة المؤشر،
          أو يتحول السوق إلى حركة عرضية
          بدلاً من الانعكاس.
        </Paragraph>

        <SubHeading>
          مثال على الدايفرجنس المخفي في داو جونز
        </SubHeading>

        <Paragraph>
          لنفترض أن مؤشر داو جونز يتحرك
          في اتجاه صاعد، ثم شهد حركة
          تصحيحية سجل خلالها قاعاً عند
          43,200 نقطة، يليه قاع أعلى
          عند 43,650 نقطة.
        </Paragraph>

        <Paragraph>
          في المقابل، انخفضت قراءة مؤشر
          RSI عند القاع الثاني من 42
          إلى 35.
        </Paragraph>

        <ExampleCard
          market="مؤشر داو جونز"
          symbol="US30"
          type="دايفرجنس إيجابي مخفي"
          bullish={true}
          points={[
            {
              label: "مستوى المؤشر",
              first: "43,200",
              second: "43,650",
            },
            {
              label: "قراءة RSI",
              first: "42",
              second: "35",
            },
            {
              label: "الهيكل",
              first: "القاع الأول",
              second: "قاع أعلى HL",
            },
          ]}
          interpretation="حافظ السعر على قاع أعلى رغم انخفاض قراءة الزخم إلى مستوى أدنى، وهي حالة تتوافق مع الدايفرجنس الإيجابي المخفي واحتمال استمرار الاتجاه الصاعد."
        />

        <Paragraph>
          يمكن التعرف على خصائص تداول هذا
          المؤشر ومواصفات العقود من خلال
          دليل{" "}
          <ArticleLink href={LINKS.us30}>
            كيفية تداول مؤشر داو جونز US30
          </ArticleLink>
          ، أو الاطلاع على{" "}
          <ArticleLink href={LINKS.nasdaq}>
            دليل تداول مؤشر ناسداك 100
          </ArticleLink>
          .
        </Paragraph>

        <Note
          title="الأمثلة لأغراض تعليمية"
          tone="blue"
        >
          جميع الأسعار وقراءات المؤشرات الواردة
          في الأمثلة السابقة افتراضية، وتهدف
          إلى توضيح طريقة التعرف على أشكال
          الدايفرجنس، ولا تمثل أسعاراً حية
          أو صفقات تاريخية أو توصيات تداول.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="divergence-confirmation"
        eyebrow="تأكيد الإشارات وإدارة المخاطر"
        title="كيفية تأكيد إشارات الدايفرجنس قبل التداول"
      >
        <Paragraph>
          يعد الدايفرجنس أداة لدراسة العلاقة
          بين السعر والزخم، ولكنه لا يحدد
          بمفرده لحظة الدخول أو الخروج من
          الصفقة.
        </Paragraph>

        <Paragraph>
          ولهذا تستخدم بعض منهجيات التحليل
          الفني أدوات إضافية لدراسة ما إذا
          كانت حركة السعر تدعم السيناريو
          الذي يشير إليه الدايفرجنس.
        </Paragraph>

        <Panel
          title="أدوات تستخدم لتأكيد الدايفرجنس"
          icon={<ShieldCheck size={22} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                title: "الدعم والمقاومة",
                description:
                  "دراسة رد فعل السعر بالقرب من مناطق تاريخية شهدت تغيراً في الحركة.",
                href: LINKS.supportResistance,
                icon: Layers3,
              },
              {
                title: "خطوط الاتجاه",
                description:
                  "مراقبة تغير بنية الاتجاه أو كسر خط اتجاه قائم.",
                href: LINKS.strategies,
                icon: TrendingUp,
              },
              {
                title: "مستويات فيبوناتشي",
                description:
                  "مقارنة إشارات الدايفرجنس بمناطق التصحيح السعري.",
                href: LINKS.fibonacci,
                icon: Activity,
              },
              {
                title: "النماذج السعرية",
                description:
                  "دراسة نماذج الانعكاس مثل الرأس والكتفين والقمم والقيعان المزدوجة.",
                href: LINKS.headAndShoulders,
                icon: ChartCandlestick,
              },
              {
                title: "تقلبات السوق",
                description:
                  "دراسة حجم الحركة والتقلبات باستخدام مؤشر متوسط المدى الحقيقي.",
                href: LINKS.atr,
                icon: BarChart3,
              },
              {
                title: "الأخبار الاقتصادية",
                description:
                  "مراجعة الأحداث التي قد تغير الزخم أو تؤثر في حركة السوق.",
                href: LINKS.calendar,
                icon: Clock3,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-xl border border-slate-200 bg-white p-4 !no-underline transition hover:border-blue-300"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">
                      <Icon
                        size={21}
                        className="text-[#176ac8]"
                      />
                    </span>

                    <span className="text-[14px] font-black text-[#102747] group-hover:text-[#176ac8] sm:text-[15px]">
                      {item.title}
                    </span>
                  </div>

                  <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-sm">
                    {item.description}
                  </div>
                </Link>
              );
            })}
          </div>
        </Panel>

        <SubHeading>
          الدايفرجنس مع الدعم والمقاومة
        </SubHeading>

        <Paragraph>
          يضيف موقع الدايفرجنس على الرسم
          البياني سياقاً مهماً إلى قراءة
          الإشارة. فظهور دايفرجنس إيجابي
          بالقرب من منطقة دعم معروفة يمثل
          حالة تحليلية مختلفة عن ظهوره وسط
          حركة سعرية لا تتضمن مستويات واضحة.
        </Paragraph>

        <Paragraph>
          وبالمثل، قد يكون ظهور الدايفرجنس
          السلبي بالقرب من منطقة مقاومة
          مهماً لدراسة قدرة السوق على
          مواصلة الارتفاع.
        </Paragraph>

        <SubHeading>
          الدايفرجنس مع الشموع اليابانية
        </SubHeading>

        <Paragraph>
          يمكن دراسة سلوك الشموع اليابانية
          بعد ظهور الدايفرجنس للتعرف على
          رد فعل السعر، ومن الأمثلة على ذلك
          شمعة المطرقة Hammer والابتلاع
          الشرائي Bullish Engulfing والابتلاع
          البيعي Bearish Engulfing.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد يفشل نموذج الشموع
          حتى عند ظهوره بالتزامن مع
          الدايفرجنس، ولذلك فإن توافق
          الأدوات لا يضمن نتيجة معينة.
        </Paragraph>

        <SubHeading>
          الدايفرجنس مع كسر الهيكل السعري
        </SubHeading>

        <Paragraph>
          يمثل تغير بنية القمم والقيعان
          معلومة إضافية عند دراسة الاتجاه.
          فعندما يتوقف السعر عن تسجيل قيعان
          أدنى ويتمكن من تجاوز قمة فرعية
          سابقة، فإن ذلك قد يعكس تغيراً في
          السلوك السعري بعد ظهور دايفرجنس
          إيجابي عادي.
        </Paragraph>

        <Paragraph>
          أما في حالة الدايفرجنس المخفي،
          فيركز التحليل على بقاء الهيكل
          الأصلي للاتجاه قائماً وعدم
          إبطال المستويات المرتبطة به.
        </Paragraph>

        <SubHeading>
          إدارة المخاطر في استراتيجية الدايفرجنس
        </SubHeading>

        <Paragraph>
          لا يقيس الدايفرجنس حجم الخسارة
          المحتملة أو قيمة النقطة أو مقدار
          التعرض المالي للصفقة. ولهذا يجب
          الفصل بين دراسة الإشارة الفنية
          وحساب المخاطر والتكاليف المرتبطة
          بأي سيناريو تداول.
        </Paragraph>

        <Panel
          title="مثال افتراضي لحساب المخاطرة والعائد"
          icon={<Scale size={22} />}
          footnote="المثال يفترض أسعار تنفيذ محددة، ولا يشمل السبريد والعمولات والانزلاق السعري."
        >
          <DataTable
            headers={[
              "العنصر",
              "القيمة الافتراضية",
            ]}
            rows={[
              [
                "الأداة المالية",
                "EURUSD",
              ],
              [
                "سعر الدخول الافتراضي",
                "1.0800",
              ],
              [
                "مستوى وقف الخسارة",
                "1.0775",
              ],
              [
                "الهدف الافتراضي",
                "1.0850",
              ],
              [
                "المسافة إلى وقف الخسارة",
                "25 Pips",
              ],
              [
                "المسافة إلى الهدف",
                "50 Pips",
              ],
              [
                "العائد المحتمل إلى المخاطرة",
                <span
                  key="ratio"
                  dir="ltr"
                  className="font-black text-emerald-700"
                >
                  2 : 1
                </span>,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          تعني هذه النسبة أن المسافة السعرية
          إلى الهدف الافتراضي تبلغ ضعف
          المسافة إلى وقف الخسارة، لكنها
          لا توضح احتمال وصول السعر إلى
          أي منهما.
        </Paragraph>

        <Paragraph>
          كما قد تؤثر تكاليف التداول
          وعمولات التنفيذ و{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>{" "}
          في النتيجة الفعلية، خصوصاً أثناء
          الأخبار والتقلبات المرتفعة.
        </Paragraph>

        <Panel
          title="أدوات التداول وإدارة المخاطر"
          icon={<ShieldCheck size={22} />}
        >
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {[
              {
                title: "حاسبة المخاطر",
                href: LINKS.riskCalculator,
              },
              {
                title: "حاسبة حجم الصفقة",
                href: LINKS.lotCalculator,
              },
              {
                title: "حاسبة قيمة النقطة",
                href: LINKS.pipCalculator,
              },
              {
                title: "حاسبة الأرباح والخسائر",
                href: LINKS.profitCalculator,
              },
            ].map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
              >
                <span className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[14px]">
                  {tool.title}
                </span>

                <ArrowLeft
                  size={16}
                  className="shrink-0 text-[#176ac8]"
                />
              </Link>
            ))}
          </div>
        </Panel>

        <Paragraph>
          ومن المهم كذلك فهم تأثير{" "}
          <ArticleLink href={LINKS.leverage}>
            الرافعة المالية ومخاطر استخدامها
          </ArticleLink>{" "}
          على التعرض المالي والخسائر المحتملة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="divergence-timeframes"
        eyebrow="الأطر الزمنية والتحليل متعدد الفريمات"
        title="ما أفضل إطار زمني لاستخدام الدايفرجنس؟"
      >
        <Paragraph>
          يمكن اكتشاف الدايفرجنس على معظم
          الأطر الزمنية، بدءاً من الرسوم
          البيانية التي تعتمد على دقيقة واحدة
          وصولاً إلى الرسوم اليومية والأسبوعية.
        </Paragraph>

        <Paragraph>
          ولا يوجد إطار زمني واحد يمكن
          اعتباره الأفضل في جميع الحالات،
          إذ تختلف خصائص الإشارات بحسب
          السوق وطريقة التحليل وفترة
          الاحتفاظ بالصفقات.
        </Paragraph>

        <TimeframeComparison />

        <SubHeading>
          الدايفرجنس على الأطر الزمنية الصغيرة
        </SubHeading>

        <Paragraph>
          يمكن أن تظهر إشارات الدايفرجنس
          بصورة متكررة على فريمات M5 وM15،
          نظراً إلى تعدد الموجات السعرية
          القصيرة خلال جلسة التداول.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد تتأثر قراءة هذه
          الإشارات بالضوضاء السعرية
          والتغيرات اللحظية في السيولة،
          إضافة إلى تأثير{" "}
          <ArticleLink href={LINKS.spread}>
            السبريد وتكاليف التداول
          </ArticleLink>{" "}
          مقارنة بحجم الحركة السعرية.
        </Paragraph>

        <SubHeading>
          الدايفرجنس على إطار الساعة والأربع ساعات
        </SubHeading>

        <Paragraph>
          تسمح الأطر الزمنية المتوسطة
          بدراسة موجات سعرية تمتد عبر
          عدة ساعات أو جلسات تداول.
          وقد يكون من الأسهل خلالها
          التعرف على بعض القمم والقيعان
          الرئيسية مقارنة بالأطر الصغيرة.
        </Paragraph>

        <Paragraph>
          لكن ذلك لا يعني أن إشارات
          الدايفرجنس على هذه الأطر
          تتمتع بنسبة نجاح ثابتة أو
          أفضلية مضمونة.
        </Paragraph>

        <SubHeading>
          التحليل باستخدام أكثر من إطار زمني
        </SubHeading>

        <Paragraph>
          يستخدم بعض المتداولين إطاراً زمنياً
          أكبر لتحديد الاتجاه العام، ثم
          إطاراً أصغر لدراسة الموجات
          السعرية والتغيرات في الزخم.
        </Paragraph>

        <div className="my-5 grid gap-2 sm:grid-cols-3 sm:gap-3">
          {[
            {
              frame: "D1",
              title: "الاتجاه العام",
              description:
                "تحديد الهيكل الرئيسي ومناطق السعر المهمة.",
            },
            {
              frame: "H4",
              title: "دراسة الإشارة",
              description:
                "مراقبة القمم والقيعان والتغيرات في الزخم.",
            },
            {
              frame: "H1",
              title: "السلوك السعري",
              description:
                "دراسة التفاصيل وشروط التأكيد والإبطال.",
            },
          ].map((item) => (
            <div
              key={item.frame}
              className="rounded-xl border border-slate-200 bg-[#f4f7fa] p-4 text-center"
            >
              <div
                dir="ltr"
                className="text-xl font-black text-[#176ac8] sm:text-2xl"
              >
                {item.frame}
              </div>

              <div className="mt-2 text-[14px] font-black text-[#102747]">
                {item.title}
              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-sm">
                {item.description}
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          يمكن كذلك الاستفادة من صفحة{" "}
          <ArticleLink href={LINKS.technicalAnalysis}>
            التحليل الفني للعملات والذهب
          </ArticleLink>{" "}
          لمتابعة القراءات الفنية على
          أطر زمنية مختلفة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="false-divergence"
        eyebrow="الأخطاء الشائعة وحدود الإشارات"
        title="الدايفرجنس الكاذب ولماذا تفشل بعض الإشارات"
      >
        <Paragraph>
          من أكثر الأخطاء شيوعاً الاعتقاد
          بأن ظهور الدايفرجنس يعني أن
          الاتجاه الحالي قد انتهى، وأن
          السعر سيبدأ بالتحرك في الاتجاه
          المعاكس بصورة مباشرة.
        </Paragraph>

        <Paragraph>
          في الواقع، يمكن أن يتراجع الزخم
          الصاعد بينما يواصل السعر تسجيل
          قمم جديدة، كما يمكن أن يتحسن
          الزخم الهابط دون أن يتوقف
          السعر عن الانخفاض.
        </Paragraph>

        <FalseDivergenceVisual />

        <SubHeading>
          لماذا قد يستمر السعر رغم ظهور الدايفرجنس؟
        </SubHeading>

        <Paragraph>
          تقيس مؤشرات الزخم خصائص التحركات
          السعرية خلال فترات سابقة، ولذلك
          فإن تراجع قراءة المؤشر قد يعني
          أن السوق يتحرك بوتيرة أبطأ،
          وليس بالضرورة أنه أصبح مستعداً
          للانعكاس.
        </Paragraph>

        <Paragraph>
          ويمكن للسوق أن يستمر في اتجاهه
          الأصلي، أو يدخل في حركة عرضية،
          أو يشهد تصحيحاً محدوداً دون
          أن يتغير الاتجاه الرئيسي.
        </Paragraph>

        <SubHeading>
          أهم أخطاء استخدام الدايفرجنس
        </SubHeading>

        <div className="my-5 space-y-2.5">
          {[
            {
              title: "اعتبار الدايفرجنس إشارة دخول مستقلة",
              description:
                "اختلاف السعر والمؤشر لا يحدد بمفرده توقيت الدخول أو اتجاه الحركة التالية.",
            },
            {
              title: "رسم الخطوط بين قمم وقيعان غير متقابلة",
              description:
                "قد يؤدي الاختيار غير المتسق للنقاط إلى ظهور إشارات غير صحيحة.",
            },
            {
              title: "تجاهل الاتجاه الرئيسي",
              description:
                "يصعب تفسير الفرق بين الدايفرجنس العادي والمخفي دون دراسة بنية السوق.",
            },
            {
              title: "المقارنة بين مؤشرات مختلفة",
              description:
                "يجب عدم مقارنة القراءة الأولى على خط MACD مثلاً بالقراءة الثانية على الهيستوجرام.",
            },
            {
              title: "الاعتماد على الشمعة غير المكتملة",
              description:
                "قد تتغير قراءة المؤشر والقمة أو القاع قبل اكتمال الحركة السعرية.",
            },
            {
              title: "البحث عن إشارات توافق الرأي المسبق",
              description:
                "تغيير إعدادات المؤشر أو اختيار نقاط مختلفة حتى تظهر الإشارة المطلوبة قد يؤدي إلى تحيز التحليل.",
            },
            {
              title: "تجاهل الأخبار والتقلبات",
              description:
                "قد تؤثر الأحداث الاقتصادية في الزخم والسيولة بصورة لا تعكسها الإشارات السابقة بالكامل.",
            },
            {
              title: "إهمال إدارة المخاطر",
              description:
                "حتى الإشارة التي تبدو صحيحة قد تفشل وتؤدي إلى خسائر مالية.",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-red-100 bg-white p-3 sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[13px] font-black text-red-600">
                {index + 1}
              </span>

              <div className="min-w-0">
                <div className="text-[14px] font-black leading-6 text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-sm">
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        <SubHeading>
          ما هو الدايفرجنس المزدوج؟
        </SubHeading>

        <Paragraph>
          يستخدم مصطلح Double Divergence
          لوصف تكرر حالات الدايفرجنس عبر
          عدة قمم أو قيعان سعرية متتالية.
        </Paragraph>

        <Paragraph>
          فعلى سبيل المثال، قد يسجل السعر
          ثلاث قمم متصاعدة، بينما يسجل
          مؤشر RSI ثلاث قمم متناقصة.
          وتعكس هذه الحالة استمرار عدم
          تأكيد المؤشر للقمم السعرية.
        </Paragraph>

        <Paragraph>
          لكن تكرار الدايفرجنس لا يثبت
          أن الانعكاس أصبح وشيكاً، ولا
          يوجد عدد محدد من الإشارات
          يضمن نجاح السيناريو.
        </Paragraph>

        <SubHeading>
          هل توجد مؤشرات تكتشف الدايفرجنس تلقائياً؟
        </SubHeading>

        <Paragraph>
          تتوفر أدوات وإضافات برمجية على
          بعض منصات التداول تعمل على
          اكتشاف القمم والقيعان ورسم
          خطوط الدايفرجنس بصورة آلية.
        </Paragraph>

        <Paragraph>
          وتعتمد دقة اكتشافها على القواعد
          البرمجية المستخدمة، بما فيها
          عدد الشموع المطلوبة لتأكيد
          القمم والقيعان والمسافة
          بين النقاط.
        </Paragraph>

        <Paragraph>
          وقد تعيد بعض الأدوات رسم الإشارات
          أو تعديل مواضعها عند وصول بيانات
          سعرية جديدة، وهي ظاهرة تعرف
          باسم Repainting.
        </Paragraph>

        <Note
          title="انتبه عند الاختبار التاريخي"
          tone="amber"
        >
          قد تبدو بعض إشارات الدايفرجنس واضحة
          للغاية على الرسوم التاريخية بعد
          اكتمال الحركة السعرية، بينما لم
          تكن القمم والقيعان مؤكدة في وقتها.
          لذلك يجب التمييز بين المعلومات التي
          كانت متاحة لحظة تشكل الإشارة
          والمعلومات التي ظهرت لاحقاً.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="advantages-limitations"
        eyebrow="تقييم أدوات التحليل الفني"
        title="مزايا وعيوب الدايفرجنس في التداول"
      >
        <Paragraph>
          يساعد الدايفرجنس على دراسة تغير
          العلاقة بين السعر والزخم، ويوفر
          إطاراً إضافياً لفهم بعض حالات
          ضعف الاتجاه أو استمرار بنيته
          الرئيسية.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا يمثل الدايفرجنس
          استراتيجية تداول متكاملة بمفرده،
          ولا يقدم قياساً مباشراً لاحتمال
          نجاح الصفقة أو مقدار العائد المتوقع.
        </Paragraph>

        <AdvantagesLimitations />

        <SubHeading>
          هل الدايفرجنس مؤشر استباقي أم متأخر؟
        </SubHeading>

        <Paragraph>
          يصنف بعض المتداولين الدايفرجنس
          باعتباره إشارة تحذيرية مبكرة،
          لأنه قد يظهر قبل تغير واضح
          في اتجاه السعر.
        </Paragraph>

        <Paragraph>
          لكن المؤشرات المستخدمة في اكتشافه
          تعتمد أساساً على بيانات سعرية
          تاريخية. لذلك يستطيع الدايفرجنس
          وصف تغير العلاقة بين السعر والزخم،
          دون أن يمتلك قدرة مؤكدة على
          توقع حركة السوق المستقبلية.
        </Paragraph>

        <SubHeading>
          هل توجد نسبة نجاح ثابتة لاستراتيجية الدايفرجنس؟
        </SubHeading>

        <Paragraph>
          لا توجد نسبة نجاح واحدة يمكن
          تعميمها على جميع استراتيجيات
          الدايفرجنس، لأن النتائج تتأثر
          بنوع السوق والإطار الزمني
          والمؤشر المستخدم وطريقة تحديد
          القمم والقيعان.
        </Paragraph>

        <Paragraph>
          كما تتأثر النتائج بقواعد الدخول
          والخروج وتكاليف التنفيذ وطريقة
          إدارة المخاطر، ولذلك فإن أي
          تقييم رقمي للاستراتيجية يحتاج
          إلى اختبار واضح ومحدد لهذه
          المتغيرات.
        </Paragraph>

        <Paragraph>
          ويمكن متابعة المزيد من الشروحات
          الفنية ضمن قسم{" "}
          <ArticleLink href={LINKS.learnTrading}>
            تعلم التداول
          </ArticleLink>{" "}
          وقسم{" "}
          <ArticleLink href={LINKS.strategies}>
            استراتيجيات التداول
          </ArticleLink>{" "}
          في بروكر العرب.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المتداولين"
        title="الأسئلة الشائعة حول الدايفرجنس في التداول"
      >
        {FAQS.map((item) => (
          <FAQItem
            key={item.question}
            question={item.question}
          >
            {item.answer}
          </FAQItem>
        ))}

        <RelatedArticles />

        <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:rounded-2xl">
          <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3.5 sm:px-5 sm:py-4">
            <CheckCircle2
              size={22}
              className="shrink-0 text-[#e1b95c]"
            />

            <h3 className="!m-0 !text-[14px] font-black !text-white sm:!text-[17px]">
              خلاصة الدايفرجنس في التداول
            </h3>
          </div>

          <div className="space-y-4 p-4 text-[13px] leading-8 text-slate-700 sm:p-5 sm:text-[15px]">
            <p className="!m-0">
              يمثل الدايفرجنس أو الانفراج السعري
              أحد المفاهيم المهمة في التحليل الفني،
              ويعتمد على مقارنة حركة السعر بحركة
              مؤشرات الزخم للتعرف على حالات عدم
              التوافق بينهما.
            </p>

            <p className="!m-0">
              يشير الدايفرجنس العادي إلى احتمال
              ضعف الاتجاه الحالي أو انعكاسه،
              بينما يستخدم الدايفرجنس المخفي
              لدراسة احتمال استمرار اتجاه قائم
              بعد حركة تصحيحية.
            </p>

            <p className="!m-0">
              ويمكن اكتشاف هذه الحالات باستخدام
              مؤشرات RSI وMACD وStochastic،
              مع مراعاة اختيار النقاط السعرية
              الصحيحة وفهم الاتجاه العام
              والسياق الفني للسوق.
            </p>

            <p className="!m-0">
              وتبقى إشارات الدايفرجنس احتمالية،
              إذ لا تحدد بصورة مؤكدة توقيت
              انعكاس الأسعار أو استمرارها،
              ولا تغني عن دراسة مخاطر التداول
              وتكاليفه.
            </p>
          </div>
        </div>

        <Note
          title="تنبيه بشأن مخاطر التداول"
          tone="amber"
        >
          يقدم بروكر العرب محتوى تعليمياً
          ومعلوماتياً حول الأسواق المالية
          والتحليل الفني، ولا يقدم توصيات
          استثمارية شخصية أو ضمانات بشأن
          نتائج التداول.

          جميع الأمثلة والأسعار والرسومات
          البيانية المستخدمة في هذه المقالة
          افتراضية ولأغراض تعليمية، ولا
          تمثل صفقات فعلية أو نتائج
          استراتيجية مختبرة.

          ينطوي تداول الفوركس وعقود الفروقات
          والأدوات المالية باستخدام الرافعة
          المالية على مخاطر مرتفعة قد تؤدي
          إلى خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}