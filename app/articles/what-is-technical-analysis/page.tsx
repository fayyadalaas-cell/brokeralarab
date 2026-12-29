import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  ArrowLeft,
  ArrowUpLeft,
  BarChart3,
  BookOpen,
  Calculator,
  ChartCandlestick,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Layers3,
  Scale,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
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

const SLUG = "what-is-technical-analysis";
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "ما هو التحليل الفني وكيف يستخدم في التداول؟",
  seoTitle: "ما هو التحليل الفني وكيف يستخدم في التداول؟",
  shortTitle: "التحليل الفني في التداول",

  description:
    "تعرف على التحليل الفني في التداول وأهم مبادئه وأدواته، وكيفية قراءة الرسوم البيانية وتحديد الاتجاهات والدعم والمقاومة واستخدام المؤشرات الفنية، مع أمثلة عملية للمبتدئين.",

  subcategory: CATEGORY,
  articleType: "مقالة تعليمية في التحليل الفني",
  author: "فريق تحرير بروكر العرب",

  published: "2026-12-28",
  modified: "2026-12-28",

  heroAlt:
    "التحليل الفني في التداول باستخدام الرسوم البيانية والشموع اليابانية وخطوط الاتجاه ومؤشرات الأسواق المالية",

  heroCaption:
    "يعتمد التحليل الفني على دراسة حركة الأسعار والبيانات التاريخية لفهم سلوك السوق وتقييم السيناريوهات السعرية المحتملة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/learn-trading",
  technicalAnalysis: "/technical-analysis",
  strategies: "/strategies",

  supportResistance: "/strategies/support-and-resistance",
  rsi: "/strategies/rsi",

  macd: "/articles/macd-indicator",
  atr: "/articles/atr-indicator",
  fibonacci: "/articles/fibonacci-trading-levels",
  divergence: "/articles/divergence-in-trading",
  headAndShoulders: "/articles/head-and-shoulders-pattern",
  gaps: "/articles/price-gaps-trading",

  riskManagement: "/articles/forex-risk-money-management",
  leverage: "/articles/high-leverage-trading-risks",
  slippage: "/articles/forex-slippage",
  spread: "/articles/fixed-vs-variable-spread",

  platforms: "/articles/mt5-vs-ctrader",
  gold: "/articles/gold-trading-for-beginners",
  goldSpread: "/articles/gold-spread-trading-costs",
  us30: "/articles/how-to-trade-us30",
  nasdaq: "/articles/nasdaq-100-trading-guide",
  sp500: "/articles/sp500-trading-guide",
  stocksVsCfds: "/articles/stocks-vs-cfds",

  riskCalculator: "/tools/risk-calculator",
  lotCalculator: "/tools/lot-size-calculator",
  pipCalculator: "/tools/pip-calculator",
  profitCalculator: "/tools/profit-calculator",
  drawdownCalculator: "/tools/drawdown-calculator",
  fibonacciCalculator: "/tools/fibonacci-calculator",
  pivotCalculator: "/tools/pivot-point-calculator",

  calendar: "/tools/economic-calendar",
  marketHours: "/tools/market-hours",

  exness: "/brokers/exness",
};

/* =========================================================
   EDUCATIONAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "Fidelity – مقدمة إلى التحليل الفني",
    url: "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/what-is-technical-analysis",
  },
  {
    title: "IG Academy – أساسيات التحليل الفني",
    url: "https://www.ig.com/en/ig-academy/the-basics-of-technical-analysis/introduction-to-technical-analysis",
  },
  {
    title: "Saxo Bank – مفهوم التحليل الفني وتطبيقاته",
    url: "https://www.home.saxo/learn/guides/trading-strategies/what-is-technical-analysis",
  },
  {
    title: "XTB Academy – التحليل الفني للأسواق المالية",
    url: "https://www.xtb.com/ar/learn-to-trade/financial-technical-analysis",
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
    "التحليل الفني",
    "تعلم التحليل الفني",
    "الشموع اليابانية",
    "المؤشرات الفنية",
    "الدعم والمقاومة",
    "خطوط الاتجاه",
    "Technical Analysis",
    "Price Action",
    "Trading Education",
  ],

  keywords: [
    "ما هو التحليل الفني",
    "التحليل الفني في التداول",
    "تعلم التحليل الفني",
    "التحليل الفني للمبتدئين",
    "أساسيات التحليل الفني",
    "مبادئ التحليل الفني",
    "أدوات التحليل الفني",
    "أنواع التحليل الفني",
    "التحليل الفني للفوركس",
    "التحليل الفني للأسهم",
    "التحليل الفني للذهب",
    "كيفية قراءة الرسم البياني",
    "تحليل حركة الأسعار",
    "المؤشرات الفنية",
    "النماذج الفنية",
    "الدعم والمقاومة",
    "خطوط الاتجاه",
    "التحليل الفني الكلاسيكي",
    "التحليل الفني والتحليل الأساسي",
    "نسبة نجاح التحليل الفني",
    "Technical Analysis",
    "Market Structure",
    "Chart Patterns",
  ],

  about: [
    { "@type": "Thing", name: "Technical Analysis" },
    { "@type": "Thing", name: "Financial Markets" },
    { "@type": "Thing", name: "Candlestick Charts" },
    { "@type": "Thing", name: "Market Structure" },
    { "@type": "Thing", name: "Technical Indicators" },
    { "@type": "Thing", name: "Risk Management" },
  ],

  sources: SOURCES,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "definition", label: "ما هو التحليل الفني؟" },
  { id: "history", label: "نشأة التحليل الفني وتطوره" },
  { id: "principles", label: "مبادئ التحليل الفني الثلاثة" },
  { id: "chart-types", label: "أنواع الرسوم البيانية" },
  { id: "candlesticks", label: "قراءة الشموع اليابانية" },
  { id: "market-trends", label: "اتجاهات السوق وبنية السعر" },
  { id: "support-resistance", label: "الدعم والمقاومة" },
  { id: "trendlines", label: "خطوط الاتجاه والقنوات" },
  { id: "indicators", label: "أهم المؤشرات الفنية" },
  { id: "chart-patterns", label: "النماذج الفنية" },
  { id: "analysis-methods", label: "أنواع التحليل الفني" },
  { id: "timeframes", label: "الأطر الزمنية للتحليل الفني" },
  { id: "how-to-use", label: "كيفية استخدام التحليل الفني" },
  { id: "examples", label: "أمثلة عملية على التحليل الفني" },
  { id: "technical-vs-fundamental", label: "التحليل الفني والأساسي" },
  { id: "accuracy", label: "ما نسبة نجاح التحليل الفني؟" },
  { id: "advantages-limitations", label: "مميزات وعيوب التحليل الفني" },
  { id: "mistakes", label: "الأخطاء الشائعة" },
  { id: "learning-path", label: "كيف تتعلم التحليل الفني؟" },
  { id: "faq", label: "الأسئلة الشائعة" },
];

/* =========================================================
   FAQ DATA
========================================================= */

const FAQS = [
  {
    question: "ما هو التحليل الفني ببساطة؟",
    answer:
      "التحليل الفني هو دراسة حركة الأسعار الحالية والتاريخية باستخدام الرسوم البيانية والمؤشرات والنماذج الفنية، بهدف فهم سلوك السوق وتقييم اتجاهاته وحركاته المحتملة في المستقبل.",
  },
  {
    question: "ما هي المبادئ الثلاثة للتحليل الفني؟",
    answer:
      "يقوم التحليل الفني التقليدي على ثلاثة مبادئ، وهي أن حركة السعر تعكس المعلومات المؤثرة في السوق، وأن الأسعار تميل إلى التحرك في اتجاهات، وأن بعض الأنماط والسلوكيات السعرية قد تتكرر بمرور الوقت.",
  },
  {
    question: "هل التحليل الفني مناسب للمبتدئين؟",
    answer:
      "يمكن للمبتدئ تعلم التحليل الفني تدريجياً، بدءاً من قراءة الرسوم البيانية والشموع اليابانية، ثم تحديد الاتجاهات والدعم والمقاومة، قبل الانتقال إلى المؤشرات والنماذج الأكثر تعقيداً.",
  },
  {
    question: "ما أهم أدوات التحليل الفني؟",
    answer:
      "تشمل الأدوات الأساسية الرسوم البيانية والشموع اليابانية ومستويات الدعم والمقاومة وخطوط الاتجاه والمتوسطات المتحركة، إضافة إلى مؤشرات RSI وMACD وATR وغيرها.",
  },
  {
    question: "هل يمكن استخدام التحليل الفني دون مؤشرات؟",
    answer:
      "نعم، يعتمد تحليل حركة السعر Price Action على دراسة الشموع والقمم والقيعان والمستويات السعرية دون الحاجة إلى إضافة عدد كبير من المؤشرات الفنية.",
  },
  {
    question: "ما الفرق بين التحليل الفني والتحليل الأساسي؟",
    answer:
      "يركز التحليل الفني على السعر وحركة السوق وبيانات التداول، بينما يدرس التحليل الأساسي العوامل الاقتصادية والمالية المؤثرة في قيمة الأصل. ويمكن الجمع بين الأسلوبين لفهم السوق من زوايا مختلفة.",
  },
  {
    question: "هل التحليل الفني دقيق بنسبة 100%؟",
    answer:
      "لا، فالتحليل الفني يعتمد على الاحتمالات وليس اليقين. وقد تفشل المؤشرات والنماذج الفنية بسبب تغير ظروف السوق أو الأخبار المفاجئة أو عوامل أخرى، ولا توجد نسبة نجاح ثابتة لجميع الاستراتيجيات.",
  },
  {
    question: "ما أفضل إطار زمني للتحليل الفني؟",
    answer:
      "لا يوجد إطار زمني واحد يناسب الجميع. يعتمد الاختيار على طبيعة السوق وأسلوب التداول والمدة المتوقعة للصفقة، ويمكن دراسة أكثر من إطار زمني للحصول على سياق أشمل.",
  },
  {
    question: "هل يمكن استخدام التحليل الفني في تداول الذهب؟",
    answer:
      "نعم، يمكن تطبيق أدوات التحليل الفني على الذهب والفوركس والأسهم والمؤشرات وغيرها، مع مراعاة اختلاف التقلبات والسيولة وساعات التداول وتكاليف التنفيذ بين الأسواق.",
  },
  {
    question: "هل التحليل الفني الكلاسيكي يختلف عن Price Action؟",
    answer:
      "يتداخل الأسلوبان في دراسة حركة السعر. ويشمل التحليل الكلاسيكي عادة الاتجاهات والدعم والمقاومة والنماذج السعرية، بينما يركز Price Action بصورة أكبر على سلوك السعر والشموع وبنية السوق.",
  },
  {
    question: "كم يستغرق تعلم التحليل الفني؟",
    answer:
      "لا توجد مدة ثابتة. يمكن فهم المفاهيم الأساسية خلال فترة قصيرة نسبياً، لكن تطبيقها بصورة متسقة وتقييم نتائجها يحتاج إلى ممارسة واختبار ومراجعة مستمرة.",
  },
  {
    question: "هل يكفي التحليل الفني وحده لتحقيق الأرباح؟",
    answer:
      "لا يضمن التحليل الفني تحقيق الأرباح. وتتأثر نتائج التداول بإدارة المخاطر وحجم الصفقات وتكاليف التنفيذ والانضباط وظروف السوق وفعالية الاستراتيجية المستخدمة.",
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
      console.error("[Technical Analysis Partner]", error.message);
      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error("[Technical Analysis Partner]", error);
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
   REUSABLE COMPONENTS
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
            {headers.map((header, index) => (
              <th
                key={index}
                scope="col"
                className={`px-2.5 py-3.5 !text-[12px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
                  index === 0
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

function Ltr({ children }: { children: ReactNode }) {
  return (
    <span dir="ltr" className="inline-block font-semibold tabular-nums">
      {children}
    </span>
  );
}

function InfoCard({
  title,
  subtitle,
  children,
  color = "#102747",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  color?: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">
      <div
        style={{ color }}
        className="text-sm font-black leading-6 sm:text-base"
      >
        {title}
      </div>

      {subtitle && (
        <div
          dir="ltr"
          className="mt-1 text-right text-[10px] text-slate-500 sm:text-xs"
        >
          {subtitle}
        </div>
      )}

      <div className="mt-3 text-xs leading-7 text-slate-600 sm:text-sm">
        {children}
      </div>
    </div>
  );
}

function ReadingLink({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50/30 sm:p-4"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
        <BookOpen size={19} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="text-xs font-black leading-6 text-[#102747] sm:text-sm">
          {title}
        </div>

        <div className="mt-1 text-[11px] leading-5 text-slate-500 sm:text-xs">
          {description}
        </div>
      </div>

      <ArrowLeft
        size={16}
        className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
      />
    </Link>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      title: "الهدف الأساسي",
      value: "فهم حركة السوق",
      icon: Target,
    },
    {
      title: "البيانات الأساسية",
      value: "السعر والحجم",
      icon: BarChart3,
    },
    {
      title: "الأدوات الرئيسية",
      value: "الرسوم والمؤشرات",
      icon: ChartCandlestick,
    },
    {
      title: "طبيعة النتائج",
      value: "احتمالات وليست ضمانات",
      icon: ShieldCheck,
    },
  ];

  return (
    <Panel
      title="التحليل الفني في التداول باختصار"
      icon={<Activity size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8]">
                <Icon size={21} />
              </div>

              <div className="mt-3 text-[10px] text-slate-500 sm:text-xs">
                {item.title}
              </div>

              <div className="mt-1 text-xs font-black text-[#102747] sm:text-sm">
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
   GENERAL SVG CHART
========================================================= */

type ChartLine = {
  y: number;
  color: string;
  dashed?: boolean;
};

type ChartGuide = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  dashed?: boolean;
};

type ChartLabel = {
  x: number;
  y: number;
  text: string;
  color?: string;
};

function PriceChart({
  points,
  color = "#176ac8",
  lines = [],
  guides = [],
  labels = [],
  title,
}: {
  points: string;
  color?: string;
  lines?: ChartLine[];
  guides?: ChartGuide[];
  labels?: ChartLabel[];
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 340 190"
      role="img"
      aria-label={title}
      style={{ direction: "ltr" }}
      className="!m-0 !block w-full overflow-hidden rounded-lg"
    >
      <rect
        x="1"
        y="1"
        width="338"
        height="188"
        rx="10"
        fill="#f5f8fb"
        stroke="#e2e8f0"
      />

      {[35, 70, 105, 140].map((y) => (
        <line
          key={y}
          x1="15"
          x2="325"
          y1={y}
          y2={y}
          stroke="#dce4ed"
          strokeWidth="1"
        />
      ))}

      {[65, 125, 185, 245, 305].map((x) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1="12"
          y2="175"
          stroke="#e6edf3"
          strokeWidth="1"
        />
      ))}

      {lines.map((line, index) => (
        <line
          key={index}
          x1="15"
          y1={line.y}
          x2="325"
          y2={line.y}
          stroke={line.color}
          strokeWidth="2"
          strokeDasharray={line.dashed ? "6 4" : undefined}
        />
      ))}

      {guides.map((guide, index) => (
        <line
          key={index}
          x1={guide.x1}
          y1={guide.y1}
          x2={guide.x2}
          y2={guide.y2}
          stroke={guide.color}
          strokeWidth="2"
          strokeDasharray={guide.dashed ? "6 4" : undefined}
        />
      ))}

      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {labels.map((label, index) => (
        <text
          key={index}
          x={label.x}
          y={label.y}
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill={label.color || "#334155"}
        >
          {label.text}
        </text>
      ))}
    </svg>
  );
}

/* =========================================================
   PRINCIPLES
========================================================= */

function PrinciplesGrid() {
  const principles = [
    {
      number: "01",
      title: "السعر يعكس معلومات السوق",
      english: "Market Action Discounts Everything",
      description:
        "تنعكس المعلومات والتوقعات وقوى العرض والطلب في الأسعار، وإن لم تكن جميع المعلومات معروفة أو مستوعبة فوراً.",
      icon: Activity,
    },
    {
      number: "02",
      title: "الأسعار تتحرك في اتجاهات",
      english: "Prices Move in Trends",
      description:
        "تميل بعض الحركات السعرية إلى الاستمرار ضمن اتجاه معين، إلى أن تتغير الظروف أو بنية السوق.",
      icon: TrendingUp,
    },
    {
      number: "03",
      title: "الأنماط تميل إلى التكرار",
      english: "History Tends to Repeat",
      description:
        "قد يؤدي تكرار بعض سلوكيات المشاركين في السوق إلى ظهور أنماط متشابهة، دون ضمان تكرار النتائج.",
      icon: Layers3,
    },
  ];

  return (
    <Panel
      title="المبادئ الثلاثة للتحليل الفني"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        {principles.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.number}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
                <Icon size={23} />
              </span>

              <div className="mt-4 text-sm font-black text-[#102747] sm:text-base">
                {item.title}
              </div>

              <div
                dir="ltr"
                className="mt-1 text-right text-[10px] leading-5 text-slate-500 sm:text-xs"
              >
                {item.english}
              </div>

              <p className="!mb-0 mt-3 text-xs leading-7 text-slate-600 sm:text-sm">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   CHART TYPES
========================================================= */

const CHART_DATA = [
  { o: 40, h: 49, l: 35, c: 46 },
  { o: 46, h: 62, l: 43, c: 58 },
  { o: 58, h: 64, l: 47, c: 51 },
  { o: 51, h: 70, l: 48, c: 66 },
  { o: 66, h: 79, l: 62, c: 75 },
  { o: 75, h: 80, l: 63, c: 68 },
  { o: 68, h: 90, l: 65, c: 86 },
  { o: 86, h: 96, l: 80, c: 92 },
];

function ChartTypeVisual({
  type,
}: {
  type: "line" | "bar" | "candle";
}) {
  const getX = (index: number) => 24 + index * 39;
  const getY = (value: number) => 165 - value * 1.42;

  return (
    <svg
      viewBox="0 0 320 180"
      role="img"
      aria-label={`رسم بياني توضيحي من نوع ${type}`}
      style={{ direction: "ltr" }}
      className="!m-0 !block w-full"
    >
      <rect
        x="0"
        y="0"
        width="320"
        height="180"
        rx="10"
        fill="#f5f8fb"
      />

      {[35, 70, 105, 140].map((y) => (
        <line
          key={y}
          x1="10"
          x2="310"
          y1={y}
          y2={y}
          stroke="#dce4ed"
        />
      ))}

      {type === "line" ? (
        <polyline
          points={CHART_DATA.map(
            (item, index) =>
              `${getX(index)},${getY(item.c)}`
          ).join(" ")}
          fill="none"
          stroke="#176ac8"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        CHART_DATA.map((item, index) => {
          const x = getX(index);
          const color = item.c >= item.o ? "#059669" : "#dc2626";

          return (
            <g key={index}>
              <line
                x1={x}
                x2={x}
                y1={getY(item.h)}
                y2={getY(item.l)}
                stroke={color}
                strokeWidth="2"
              />

              {type === "bar" ? (
                <>
                  <line
                    x1={x - 9}
                    x2={x}
                    y1={getY(item.o)}
                    y2={getY(item.o)}
                    stroke={color}
                    strokeWidth="2.8"
                  />

                  <line
                    x1={x}
                    x2={x + 9}
                    y1={getY(item.c)}
                    y2={getY(item.c)}
                    stroke={color}
                    strokeWidth="2.8"
                  />
                </>
              ) : (
                <rect
                  x={x - 8}
                  y={Math.min(getY(item.o), getY(item.c))}
                  width="16"
                  height={Math.max(
                    2,
                    Math.abs(getY(item.o) - getY(item.c))
                  )}
                  rx="1.5"
                  fill={color}
                />
              )}
            </g>
          );
        })
      )}
    </svg>
  );
}

function ChartTypesGrid() {
  const items = [
    {
      title: "الرسم البياني الخطي",
      english: "Line Chart",
      type: "line" as const,
      description: "يعرض عادة تطور أسعار الإغلاق عبر الزمن.",
    },
    {
      title: "الرسم البياني بالأعمدة",
      english: "Bar Chart",
      type: "bar" as const,
      description: "يعرض الافتتاح والإغلاق وأعلى وأدنى سعر.",
    },
    {
      title: "الشموع اليابانية",
      english: "Candlestick Chart",
      type: "candle" as const,
      description: "تعرض البيانات السعرية الأربعة بطريقة مرئية.",
    },
  ];

  return (
    <Panel
      title="مقارنة أنواع الرسوم البيانية"
      icon={<ChartCandlestick size={21} />}
      footnote="تعرض الرسوم الثلاثة البيانات السعرية الافتراضية نفسها لتوضيح اختلاف طرق العرض."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.type}
            className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="text-sm font-black text-[#102747]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-right text-[11px] text-slate-500"
            >
              {item.english}
            </div>

            <div className="mt-4">
              <ChartTypeVisual type={item.type} />
            </div>

            <p className="!mb-0 mt-3 text-xs leading-6 text-slate-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CANDLESTICK ANATOMY
========================================================= */

function CandleAnatomy({
  bullish,
}: {
  bullish: boolean;
}) {
  const color = bullish ? "#059669" : "#dc2626";

  const labels = [
    { y: 24, text: "HIGH", value: "أعلى سعر" },
    {
      y: 60,
      text: bullish ? "CLOSE" : "OPEN",
      value: bullish ? "الإغلاق" : "الافتتاح",
    },
    {
      y: 132,
      text: bullish ? "OPEN" : "CLOSE",
      value: bullish ? "الافتتاح" : "الإغلاق",
    },
    { y: 168, text: "LOW", value: "أدنى سعر" },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
      <div
        className={`text-center text-sm font-black sm:text-base ${
          bullish ? "text-emerald-700" : "text-red-700"
        }`}
      >
        {bullish ? "شمعة صاعدة" : "شمعة هابطة"}
      </div>

      <div className="mt-1 text-center text-xs text-slate-500" dir="ltr">
        {bullish ? "Bullish Candlestick" : "Bearish Candlestick"}
      </div>

      <svg
        viewBox="0 0 300 195"
        style={{ direction: "ltr" }}
        role="img"
        aria-label={bullish ? "أجزاء الشمعة الصاعدة" : "أجزاء الشمعة الهابطة"}
        className="mx-auto !my-3 !block w-full max-w-[350px]"
      >
        <rect width="300" height="195" rx="10" fill="#f7fafc" />

        <line
          x1="100"
          x2="100"
          y1="24"
          y2="168"
          stroke={color}
          strokeWidth="3"
        />

        <rect
          x="75"
          y="60"
          width="50"
          height="72"
          fill={color}
          rx="3"
        />

        {labels.map((item) => (
          <g key={item.text}>
            <line
              x1="130"
              x2="179"
              y1={item.y}
              y2={item.y}
              stroke="#94a3b8"
              strokeDasharray="4 3"
            />

            <text
              x="188"
              y={item.y + 4}
              textAnchor="start"
              fontSize="12"
              fontWeight="700"
              fill="#334155"
            >
              {item.text}
            </text>
          </g>
        ))}
      </svg>

      <div className="grid grid-cols-2 gap-2 text-xs">
        {labels.map((item) => (
          <div
            key={item.text}
            className="rounded-lg bg-slate-50 px-2 py-2 text-center"
          >
            <div className="font-semibold text-[#102747]">
              {item.value}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[10px] text-slate-500"
            >
              {item.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CandlestickVisual() {
  return (
    <Panel
      title="مكونات الشمعة اليابانية"
      icon={<ChartCandlestick size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
        <CandleAnatomy bullish />
        <CandleAnatomy bullish={false} />
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET STRUCTURE
========================================================= */

function MarketStructureVisual() {
  return (
    <Panel
      title="أنواع اتجاهات السوق"
      icon={<TrendingUp size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        <InfoCard
          title="الاتجاه الصاعد"
          subtitle="Uptrend"
          color="#047857"
        >
          <PriceChart
            title="قمم وقيعان صاعدة"
            points="18,160 65,105 112,133 165,67 211,95 264,30 285,56 320,20"
            color="#059669"
            guides={[
              {
                x1: 18,
                y1: 169,
                x2: 310,
                y2: 51,
                color: "#059669",
                dashed: true,
              },
            ]}
            labels={[
              { x: 65, y: 92, text: "HH", color: "#047857" },
              { x: 112, y: 151, text: "HL", color: "#047857" },
              { x: 165, y: 53, text: "HH", color: "#047857" },
              { x: 211, y: 113, text: "HL", color: "#047857" },
              { x: 264, y: 17, text: "HH", color: "#047857" },
            ]}
          />

          <p className="!mb-0 mt-3">
            قمم أعلى وقيعان أعلى مقارنة بالحركات السابقة.
          </p>
        </InfoCard>

        <InfoCard
          title="الاتجاه الهابط"
          subtitle="Downtrend"
          color="#b91c1c"
        >
          <PriceChart
            title="قمم وقيعان هابطة"
            points="18,25 65,78 112,50 165,117 211,91 264,155 285,127 320,174"
            color="#dc2626"
            guides={[
              {
                x1: 18,
                y1: 16,
                x2: 310,
                y2: 134,
                color: "#dc2626",
                dashed: true,
              },
            ]}
            labels={[
              { x: 65, y: 94, text: "LL", color: "#b91c1c" },
              { x: 112, y: 37, text: "LH", color: "#b91c1c" },
              { x: 165, y: 134, text: "LL", color: "#b91c1c" },
              { x: 211, y: 78, text: "LH", color: "#b91c1c" },
              { x: 264, y: 171, text: "LL", color: "#b91c1c" },
            ]}
          />

          <p className="!mb-0 mt-3">
            قمم أدنى وقيعان أدنى مقارنة بالحركات السابقة.
          </p>
        </InfoCard>

        <InfoCard
          title="الاتجاه العرضي"
          subtitle="Sideways Market"
          color="#a16207"
        >
          <PriceChart
            title="حركة سعرية داخل نطاق عرضي"
            points="18,100 53,42 96,143 141,47 189,143 237,44 280,137 320,82"
            color="#c19336"
            lines={[
              { y: 40, color: "#b58b32", dashed: true },
              { y: 145, color: "#b58b32", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            يتحرك السعر ضمن نطاق دون بناء اتجاه صاعد أو هابط واضح.
          </p>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   SUPPORT AND RESISTANCE
========================================================= */

function SupportResistanceVisual() {
  return (
    <Panel
      title="كيف تتفاعل الأسعار مع الدعم والمقاومة؟"
      icon={<Target size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <InfoCard
          title="منطقة الدعم"
          subtitle="Support"
          color="#047857"
        >
          <PriceChart
            title="ارتداد السعر من منطقة الدعم"
            points="18,35 57,85 99,146 148,67 194,143 247,65 320,26"
            lines={[
              { y: 146, color: "#059669", dashed: true },
            ]}
          />

          <div className="mt-3 rounded-lg bg-emerald-50 p-2.5 text-center text-xs font-bold text-emerald-700">
            منطقة يزداد فيها احتمال ظهور طلب
          </div>
        </InfoCard>

        <InfoCard
          title="منطقة المقاومة"
          subtitle="Resistance"
          color="#b91c1c"
        >
          <PriceChart
            title="تراجع السعر من منطقة المقاومة"
            points="18,159 60,112 101,42 149,117 198,45 248,125 320,160"
            lines={[
              { y: 41, color: "#dc2626", dashed: true },
            ]}
          />

          <div className="mt-3 rounded-lg bg-red-50 p-2.5 text-center text-xs font-bold text-red-700">
            منطقة يزداد فيها احتمال ظهور عرض
          </div>
        </InfoCard>

        <InfoCard title="اختراق المقاومة وإعادة الاختبار">
          <PriceChart
            title="مثال اختراق مقاومة وإعادة اختبارها"
            points="18,151 62,93 104,130 145,92 175,125 215,52 250,92 280,58 320,22"
            lines={[
              { y: 92, color: "#c19336", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            قد تتحول المقاومة السابقة إلى دعم بعد الاختراق، لكن ذلك ليس مضموناً.
          </p>
        </InfoCard>

        <InfoCard title="الاختراق الكاذب">
          <PriceChart
            title="اختراق كاذب والعودة إلى النطاق"
            points="18,151 63,91 103,132 147,91 182,126 218,28 256,106 288,137 320,119"
            lines={[
              { y: 90, color: "#dc2626", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            تجاوز السعر للمقاومة ثم عودته دونها يوضح كيف يمكن أن تفشل إشارات الاختراق.
          </p>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   TRENDLINES AND CHANNELS
========================================================= */

function TrendlinesVisual() {
  return (
    <Panel
      title="خطوط الاتجاه والقنوات السعرية"
      icon={<TrendingUp size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        <InfoCard title="خط اتجاه صاعد">
          <PriceChart
            title="خط اتجاه صاعد يربط القيعان"
            points="20,160 65,90 105,130 153,58 195,98 246,26 277,69 320,17"
            guides={[
              {
                x1: 18,
                y1: 164,
                x2: 320,
                y2: 53,
                color: "#059669",
                dashed: true,
              },
            ]}
          />
          <p className="!mb-0 mt-3">يربط مجموعة من القيعان الصاعدة.</p>
        </InfoCard>

        <InfoCard title="خط اتجاه هابط">
          <PriceChart
            title="خط اتجاه هابط يربط القمم"
            points="20,25 65,91 105,55 153,124 195,86 246,159 277,116 320,174"
            guides={[
              {
                x1: 18,
                y1: 20,
                x2: 320,
                y2: 132,
                color: "#dc2626",
                dashed: true,
              },
            ]}
          />
          <p className="!mb-0 mt-3">يربط مجموعة من القمم الهابطة.</p>
        </InfoCard>

        <InfoCard title="قناة سعرية صاعدة">
          <PriceChart
            title="قناة سعرية صاعدة بين خطين متوازيين"
            points="22,154 63,82 105,128 151,55 193,101 239,30 280,76 320,16"
            guides={[
              {
                x1: 16,
                y1: 87,
                x2: 326,
                y2: 2,
                color: "#176ac8",
                dashed: true,
              },
              {
                x1: 16,
                y1: 157,
                x2: 326,
                y2: 72,
                color: "#176ac8",
                dashed: true,
              },
            ]}
          />
          <p className="!mb-0 mt-3">
            نطاق متحرك بين حدين متوازيين تقريباً.
          </p>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   TECHNICAL INDICATORS
========================================================= */

function IndicatorTable() {
  return (
    <Panel
      title="مقارنة أشهر مؤشرات التحليل الفني"
      icon={<BarChart3 size={21} />}
      footnote="تقيس المؤشرات جوانب مختلفة من حركة السوق، ولا تعني قراءاتها بالضرورة وجود إشارة شراء أو بيع مؤكدة."
    >
      <DataTable
        headers={["المؤشر", "التصنيف", "الاستخدام الأساسي"]}
        rows={[
          ["SMA / EMA", "الاتجاه", "متابعة الاتجاه ومتوسط السعر"],
          [
            <ArticleLink href={LINKS.rsi}>RSI</ArticleLink>,
            "الزخم",
            "قياس الزخم النسبي للحركة السعرية",
          ],
          [
            <ArticleLink href={LINKS.macd}>MACD</ArticleLink>,
            "الاتجاه والزخم",
            "دراسة العلاقة بين المتوسطات وتغير الزخم",
          ],
          [
            <ArticleLink href={LINKS.atr}>ATR</ArticleLink>,
            "التذبذب",
            "قياس نطاق الحركة السعرية",
          ],
          ["ADX", "قوة الاتجاه", "تقييم قوة الاتجاه دون تحديد جهته"],
          ["Bollinger Bands", "التذبذب", "دراسة نطاق الحركة حول المتوسط"],
          ["Stochastic", "الزخم", "موقع الإغلاق ضمن نطاق سعري"],
          ["Volume", "الحجم", "قياس نشاط التداول عند توفر بياناته"],
        ]}
      />
    </Panel>
  );
}

function IndicatorChart() {
  return (
    <Panel
      title="العلاقة بين السعر والمؤشرات الفنية"
      icon={<Activity size={21} />}
      footnote="الرسم توضيحي لمواضع المؤشرات وطبيعة استخدامها، وليس ناتجاً عن حساب فعلي لمجموعة بيانات سوقية."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-xs font-black text-[#102747] sm:text-sm">
            السعر والمتوسط المتحرك
          </span>
          <span dir="ltr" className="text-[10px] text-slate-500">
            PRICE + MA
          </span>
        </div>

        <svg
          viewBox="0 0 640 215"
          role="img"
          aria-label="رسم توضيحي للسعر والمتوسط المتحرك"
          style={{ direction: "ltr" }}
          className="!m-0 !block w-full rounded-lg"
        >
          <rect width="640" height="215" rx="10" fill="#f5f8fb" />

          {[40, 80, 120, 160, 200].map((y) => (
            <line
              key={y}
              x1="15"
              x2="625"
              y1={y}
              y2={y}
              stroke="#dae4ee"
            />
          ))}

          <path
            d="M20 180 L65 155 L110 167 L155 110 L200 136 L245 92 L290 126 L335 75 L380 95 L425 50 L470 81 L515 32 L560 55 L620 19"
            fill="none"
            stroke="#176ac8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M20 183 C110 180 145 150 200 145 S300 118 350 105 S445 78 495 70 S575 45 620 42"
            fill="none"
            stroke="#c19336"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        <div className="my-4 flex flex-wrap justify-center gap-4 text-xs">
          <span className="flex items-center gap-2 font-semibold text-[#176ac8]">
            <span className="h-1 w-5 rounded bg-[#176ac8]" />
            حركة السعر
          </span>
          <span className="flex items-center gap-2 font-semibold text-[#a16207]">
            <span className="h-1 w-5 rounded bg-[#c19336]" />
            المتوسط المتحرك
          </span>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <div className="mb-3 text-xs font-black text-[#102747] sm:text-sm">
            مثال مرئي على مؤشر الزخم
          </div>

          <svg
            viewBox="0 0 640 145"
            role="img"
            aria-label="مؤشر زخم مع مستويات 30 و70"
            style={{ direction: "ltr" }}
            className="!m-0 !block w-full rounded-lg"
          >
            <rect width="640" height="145" rx="10" fill="#f5f8fb" />

            <rect
              x="16"
              y="42"
              width="570"
              height="62"
              fill="#eef0fa"
            />

            <line
              x1="16"
              x2="586"
              y1="42"
              y2="42"
              stroke="#dc2626"
              strokeDasharray="6 4"
            />

            <line
              x1="16"
              x2="586"
              y1="104"
              y2="104"
              stroke="#059669"
              strokeDasharray="6 4"
            />

            <text
              x="610"
              y="46"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#dc2626"
            >
              70
            </text>

            <text
              x="610"
              y="108"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#059669"
            >
              30
            </text>

            <polyline
              points="18,99 60,86 105,104 150,61 196,81 242,32 285,57 330,45 375,72 420,24 465,54 510,37 550,66 586,42"
              fill="none"
              stroke="#7651ae"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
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
      aria-label="عرض إعلاني لشريك بروكر العرب"
      className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-l from-[#174572] via-[#102747] to-[#0b1d31] shadow-md sm:my-8"
    >
      <div className="h-[2px] bg-gradient-to-l from-[#e1b95c] via-[#f6d979] to-[#9d792c]" />

      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5 sm:px-5">
        <div className="flex items-center gap-2">
          <Star
            size={16}
            className="shrink-0 fill-[#e1b95c] text-[#e1b95c]"
          />

          <span className="text-xs font-black text-[#f1d78a] sm:text-sm">
            تعرف على شريكنا المميز
          </span>
        </div>

        <span className="rounded-full border border-white/15 bg-white/5 px-2 py-1 text-[10px] text-slate-300">
          عرض ترويجي
        </span>
      </div>

      <div className="grid grid-cols-2 items-center gap-3 p-3.5 sm:grid-cols-[145px_minmax(0,1fr)_180px] sm:gap-5 sm:p-5">
        <Link
          href={LINKS.exness}
          className="flex h-[80px] min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-3 !no-underline sm:h-[85px]"
        >
          {broker.logo ? (
            <img
              src={broker.logo}
              alt={`${displayName} logo`}
              loading="lazy"
              decoding="async"
              className="!m-0 !block !h-[60px] !w-[125px] !max-w-full !rounded-none object-contain"
            />
          ) : (
            <span className="font-black text-[#102747]">
              {displayName}
            </span>
          )}
        </Link>

        <div className="hidden min-w-0 sm:block">
          <div className="text-lg font-black text-white">
            {displayName}
          </div>

          <div className="mt-1 text-xs leading-6 text-blue-100 lg:text-sm">
            تعرف على حسابات التداول والمنصات المتاحة وشروط الخدمات التي تقدمها الشركة.
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          {accountUrl && (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-l from-[#ffd84a] to-[#ffbd00] px-2 py-2.5 !text-[12px] font-black !text-[#102747] !no-underline hover:brightness-105"
            >
              فتح حساب
              <ArrowLeft size={15} />
            </a>
          )}

          <Link
            href={LINKS.exness}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-2 py-2.5 !text-[12px] font-bold !text-white !no-underline hover:bg-white/10"
          >
            تقييم الشركة
            <ArrowUpLeft size={14} />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-3.5 py-2.5 text-center text-[10px] leading-5 text-slate-300">
        عرض ترويجي مستقل عن المحتوى التحريري.
        قد يحصل بروكر العرب على مقابل عبر روابط الإحالة.
        ينطوي التداول بالرافعة المالية على مخاطر خسارة رأس المال.
      </div>
    </aside>
  );
}

/* =========================================================
   CHART PATTERNS
========================================================= */

function PatternsGrid() {
  return (
    <Panel
      title="أمثلة على أشهر النماذج السعرية"
      icon={<Layers3 size={21} />}
      footnote="الشكل المرئي للنموذج لا يكفي وحده لإثبات اكتماله أو توقع نتيجته."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <InfoCard
          title="الرأس والكتفين"
          subtitle="Head and Shoulders"
        >
          <PriceChart
            title="نموذج الرأس والكتفين"
            points="18,160 70,65 115,117 170,22 225,117 270,65 310,117 325,155"
            lines={[
              { y: 117, color: "#c19336", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            نموذج انعكاسي محتمل يتكون من ثلاث قمم، تكون الوسطى أعلى من القمتين الجانبيتين.
          </p>

          <div className="mt-3">
            <ArticleLink href={LINKS.headAndShoulders}>
              شرح نموذج الرأس والكتفين بالتفصيل
            </ArticleLink>
          </div>
        </InfoCard>

        <InfoCard
          title="القمة المزدوجة"
          subtitle="Double Top"
        >
          <PriceChart
            title="نموذج القمة المزدوجة"
            points="18,160 90,38 170,118 245,42 290,118 325,159"
            lines={[
              { y: 118, color: "#c19336", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            قمتان متقاربتان في المستوى، قد تعكسان ضعفاً في استمرار الاتجاه الصاعد.
          </p>
        </InfoCard>

        <InfoCard
          title="القاع المزدوج"
          subtitle="Double Bottom"
        >
          <PriceChart
            title="نموذج القاع المزدوج"
            points="18,25 90,150 170,70 245,148 290,70 325,26"
            lines={[
              { y: 70, color: "#c19336", dashed: true },
            ]}
          />

          <p className="!mb-0 mt-3">
            قاعان متقاربان، قد يشيران إلى تغير محتمل في سلوك الاتجاه الهابط.
          </p>
        </InfoCard>

        <InfoCard
          title="المثلث المتماثل"
          subtitle="Symmetrical Triangle"
        >
          <PriceChart
            title="نموذج المثلث المتماثل"
            points="18,35 60,155 100,54 140,136 180,73 220,116 260,91 285,102 325,40"
            guides={[
              {
                x1: 18,
                y1: 35,
                x2: 296,
                y2: 102,
                color: "#c19336",
                dashed: true,
              },
              {
                x1: 18,
                y1: 175,
                x2: 296,
                y2: 102,
                color: "#c19336",
                dashed: true,
              },
            ]}
          />

          <p className="!mb-0 mt-3">
            تضيق تدريجي في نطاق الحركة، وقد ينتهي باختراق في أي من الاتجاهين.
          </p>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   ANALYSIS METHODS
========================================================= */

function MethodsGrid() {
  const methods = [
    {
      title: "التحليل الفني الكلاسيكي",
      english: "Classical Technical Analysis",
      description:
        "يركز على الاتجاهات والدعم والمقاومة والقنوات والنماذج السعرية.",
    },
    {
      title: "تحليل حركة السعر",
      english: "Price Action",
      description:
        "يدرس الشموع والقمم والقيعان وسلوك السعر حول المستويات المهمة.",
    },
    {
      title: "التحليل باستخدام المؤشرات",
      english: "Indicator-Based Analysis",
      description:
        "يستخدم الحسابات الرياضية لتقييم الاتجاه والزخم والتذبذب.",
    },
    {
      title: "تحليل فيبوناتشي",
      english: "Fibonacci Analysis",
      description:
        "يدرس مناطق التصحيح والامتداد المحتملة استناداً إلى حركة سعرية محددة.",
      href: LINKS.fibonacci,
    },
    {
      title: "موجات إليوت",
      english: "Elliott Wave Theory",
      description:
        "يفسر التحركات السعرية من خلال هياكل موجية، ويعتمد على قراءة قد تختلف بين المحللين.",
    },
    {
      title: "تحليل الأطر الزمنية المتعددة",
      english: "Multi-Timeframe Analysis",
      description:
        "يقارن بنية السوق واتجاهاته عبر أكثر من إطار زمني.",
    },
  ];

  return (
    <Panel
      title="أبرز أساليب التحليل الفني"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {methods.map((method) => (
          <InfoCard
            key={method.title}
            title={method.title}
            subtitle={method.english}
          >
            {method.description}

            {method.href && (
              <div className="mt-3">
                <ArticleLink href={method.href}>
                  اقرأ الشرح التفصيلي
                </ArticleLink>
              </div>
            )}
          </InfoCard>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MULTIPLE TIMEFRAMES
========================================================= */

function MultiTimeframeVisual() {
  return (
    <Panel
      title="اختلاف قراءة الاتجاه بين الأطر الزمنية"
      icon={<Clock3 size={21} />}
      footnote="الرسومان يمثلان تصوراً تعليمياً لاتجاه يومي هابط يحتوي على حركة صاعدة قصيرة الأجل."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <InfoCard
          title="الاتجاه على الرسم اليومي"
          subtitle="D1"
          color="#b91c1c"
        >
          <PriceChart
            title="اتجاه يومي هابط مع تصحيح"
            points="18,20 66,69 112,42 168,119 212,87 258,163 285,139 320,109"
            color="#dc2626"
          />

          <div className="mt-3 rounded-lg bg-red-50 p-3 text-center text-xs font-bold text-red-700">
            الاتجاه الأكبر هابط
          </div>
        </InfoCard>

        <InfoCard
          title="تفاصيل الحركة على إطار الساعة"
          subtitle="H1"
          color="#047857"
        >
          <PriceChart
            title="حركة صاعدة قصيرة الأجل داخل التصحيح"
            points="18,156 65,102 110,132 156,74 196,99 246,37 280,59 320,20"
            color="#059669"
          />

          <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-center text-xs font-bold text-emerald-700">
            حركة صاعدة قصيرة الأجل
          </div>
        </InfoCard>
      </div>
    </Panel>
  );
}

/* =========================================================
   TECHNICAL ANALYSIS PLATFORM
========================================================= */

function TechnicalAnalysisCard() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-[#dce5ed] bg-[#f4f8fc]">
      <div className="flex flex-col gap-5 p-4 sm:p-6 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#176ac8]">
            <Activity size={18} />
            أدوات بروكر العرب
          </div>

          <div className="mt-2 text-lg font-black text-[#102747] sm:text-xl">
            استكشف التحليل الفني للأسواق المالية
          </div>

          <p className="!mb-0 mt-2 text-xs leading-7 text-slate-600 sm:text-sm">
            اطلع على القراءات الفنية الدورية للذهب والفضة وأزواج
            العملات، وقارن المؤشرات والاتجاهات بين الأطر الزمنية
            المختلفة، مع مراجعة وقت التحديث وحالة البيانات.
          </p>

          <div className="mt-4">
            <Link
              href={LINKS.technicalAnalysis}
              className="inline-flex items-center gap-2 rounded-lg bg-[#176ac8] px-5 py-3 !text-xs font-black !text-white !no-underline hover:bg-blue-700 sm:!text-sm"
            >
              استكشف التحليل الفني
              <ArrowLeft size={17} />
            </Link>
          </div>
        </div>

        <div className="w-full rounded-xl border border-slate-200 bg-white p-4 lg:w-[290px]">
          {[
            ["Moving Averages", "المتوسطات المتحركة"],
            ["RSI / MACD", "مؤشرات الزخم"],
            ["ADX", "قوة الاتجاه"],
            ["ATR", "التذبذب"],
          ].map(([english, arabic]) => (
            <div
              key={english}
              className="flex items-center justify-between gap-2 border-b border-slate-100 py-2.5 last:border-b-0"
            >
              <span className="text-[11px] text-slate-600">
                {arabic}
              </span>

              <span
                dir="ltr"
                className="text-[10px] font-black text-[#176ac8] sm:text-xs"
              >
                {english}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#dce5ed] px-4 py-3 text-center text-[11px] leading-6 text-slate-500">
        القراءات الفنية معلوماتية ودورية، وليست أسعار تنفيذ لحظية
        أو توصيات مضمونة بالشراء والبيع.
      </div>
    </div>
  );
}

/* =========================================================
   ANALYSIS WORKFLOW
========================================================= */

function AnalysisWorkflow() {
  const steps = [
    {
      title: "تحديد الأصل والإطار الزمني",
      text: "اختيار السوق والمدة التي يغطيها التحليل.",
    },
    {
      title: "تحديد الاتجاه العام",
      text: "قراءة القمم والقيعان على الرسم البياني.",
    },
    {
      title: "رسم المناطق السعرية",
      text: "تحديد مناطق الدعم والمقاومة المهمة.",
    },
    {
      title: "دراسة سلوك السعر",
      text: "مراقبة الشموع والاختراقات والتصحيحات.",
    },
    {
      title: "فحص المؤشرات الفنية",
      text: "استخدام أدوات مكملة لدراسة الزخم أو التذبذب.",
    },
    {
      title: "تحديد شروط السيناريو",
      text: "توضيح ما يدعم الفرضية والمستوى الذي يبطلها.",
    },
    {
      title: "تقييم المخاطر",
      text: "حساب التعرض المحتمل وتكاليف التنفيذ.",
    },
    {
      title: "الاختبار والمراجعة",
      text: "تسجيل النتائج وتقييم القواعد بصورة متسقة.",
    },
  ];

  return (
    <Panel
      title="خطوات بناء تحليل فني متكامل"
      icon={<CheckCircle2 size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-xs font-black text-white">
              {index + 1}
            </span>

            <div className="min-w-0">
              <div className="text-xs font-black leading-6 text-[#102747] sm:text-sm">
                {step.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
                {step.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRACTICAL EXAMPLES
========================================================= */

function ExampleVisual({
  bearish,
}: {
  bearish: boolean;
}) {
  const targetY = bearish ? 151 : 31;
  const stopY = bearish ? 31 : 151;
  const entryY = bearish ? 71 : 111;

  const points = bearish
    ? "20,32 75,70 124,47 172,105 215,71 270,71"
    : "20,149 75,92 124,124 172,70 215,111 270,111";

  const target = bearish ? "2330" : "1.0950";
  const entry = bearish ? "2350" : "1.0850";
  const stop = bearish ? "2360" : "1.0800";

  return (
    <svg
      viewBox="0 0 360 190"
      role="img"
      aria-label="مثال افتراضي لمستويات السيناريو السعري"
      style={{ direction: "ltr" }}
      className="!m-0 !block w-full rounded-lg"
    >
      <rect width="360" height="190" rx="10" fill="#f5f8fb" />

      {[35, 70, 105, 140, 175].map((y) => (
        <line
          key={y}
          x1="10"
          x2="350"
          y1={y}
          y2={y}
          stroke="#e2e8f0"
        />
      ))}

      <rect
        x="220"
        y={Math.min(entryY, targetY)}
        width="64"
        height={Math.abs(entryY - targetY)}
        fill="#10b981"
        opacity=".12"
      />

      <rect
        x="220"
        y={Math.min(entryY, stopY)}
        width="64"
        height={Math.abs(entryY - stopY)}
        fill="#ef4444"
        opacity=".12"
      />

      {[
        { y: targetY, color: "#059669", value: target },
        { y: entryY, color: "#176ac8", value: entry },
        { y: stopY, color: "#dc2626", value: stop },
      ].map((level) => (
        <g key={level.value}>
          <line
            x1="10"
            x2="284"
            y1={level.y}
            y2={level.y}
            stroke={level.color}
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />

          <rect
            x="286"
            y={level.y - 10}
            width="68"
            height="20"
            rx="4"
            fill={level.color}
          />

          <text
            x="320"
            y={level.y + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="white"
          >
            {level.value}
          </text>
        </g>
      ))}

      <polyline
        points={points}
        fill="none"
        stroke="#176ac8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        cx="270"
        cy={entryY}
        r="5"
        fill="white"
        stroke="#176ac8"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function TradingExamples() {
  return (
    <>
      <Panel
        title="مثال افتراضي: التحليل الفني لزوج اليورو مقابل الدولار"
        icon={<TrendingUp size={21} />}
        footnote="أسعار افتراضية لأغراض الشرح فقط، ولا تمثل تحليلاً حالياً أو توصية تداول."
      >
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <span dir="ltr" className="font-black text-[#102747]">
                EUR/USD
              </span>

              <span className="rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700">
                سيناريو صاعد
              </span>
            </div>

            <ExampleVisual bearish={false} />

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-emerald-50 p-2">
                <div className="text-[10px] text-emerald-700">
                  الهدف النظري
                </div>
                <div className="mt-1 text-xs font-black text-emerald-700" dir="ltr">
                  1.0950
                </div>
              </div>

              <div className="rounded-lg bg-blue-50 p-2">
                <div className="text-[10px] text-blue-700">
                  الدخول المفترض
                </div>
                <div className="mt-1 text-xs font-black text-blue-700" dir="ltr">
                  1.0850
                </div>
              </div>

              <div className="rounded-lg bg-red-50 p-2">
                <div className="text-[10px] text-red-700">
                  وقف الخسارة
                </div>
                <div className="mt-1 text-xs font-black text-red-700" dir="ltr">
                  1.0800
                </div>
              </div>
            </div>
          </div>

          <DataTable
            headers={["عنصر التحليل", "القيمة المفترضة"]}
            rows={[
              ["الاتجاه العام", "صاعد"],
              ["السياق الفني", "تصحيح نحو منطقة سعرية مهمة"],
              ["الدخول المفترض", <Ltr>1.0850</Ltr>],
              ["وقف الخسارة المفترض", <Ltr>1.0800</Ltr>],
              ["الهدف النظري", <Ltr>1.0950</Ltr>],
              ["مسافة المخاطرة", "50 pip"],
              ["مسافة العائد", "100 pip"],
              ["المخاطرة إلى العائد", <Ltr>1 : 2</Ltr>],
            ]}
          />
        </div>
      </Panel>

      <Panel
        title="مثال افتراضي: التحليل الفني للذهب"
        icon={<TrendingDown size={21} />}
        footnote="المسافات السعرية بالدولار لكل أونصة، وليست الأرباح أو الخسائر المالية النهائية للحساب."
      >
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <span dir="ltr" className="font-black text-[#102747]">
                XAU/USD
              </span>

              <span className="rounded-md bg-red-50 px-2 py-1 text-[11px] font-bold text-red-700">
                سيناريو هابط
              </span>
            </div>

            <ExampleVisual bearish />

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-red-50 p-2">
                <div className="text-[10px] text-red-700">
                  وقف الخسارة
                </div>
                <div className="mt-1 text-xs font-black text-red-700" dir="ltr">
                  $2,360
                </div>
              </div>

              <div className="rounded-lg bg-blue-50 p-2">
                <div className="text-[10px] text-blue-700">
                  الدخول المفترض
                </div>
                <div className="mt-1 text-xs font-black text-blue-700" dir="ltr">
                  $2,350
                </div>
              </div>

              <div className="rounded-lg bg-emerald-50 p-2">
                <div className="text-[10px] text-emerald-700">
                  الهدف النظري
                </div>
                <div className="mt-1 text-xs font-black text-emerald-700" dir="ltr">
                  $2,330
                </div>
              </div>
            </div>
          </div>

          <DataTable
            headers={["عنصر التحليل", "القيمة المفترضة"]}
            rows={[
              ["الاتجاه العام", "هابط"],
              ["السياق الفني", "ارتداد نحو مقاومة محتملة"],
              ["الدخول المفترض", <Ltr>$2,350</Ltr>],
              ["وقف الخسارة المفترض", <Ltr>$2,360</Ltr>],
              ["الهدف النظري", <Ltr>$2,330</Ltr>],
              ["مسافة المخاطرة", <Ltr>$10</Ltr>],
              ["مسافة العائد", <Ltr>$20</Ltr>],
              ["المخاطرة إلى العائد", <Ltr>1 : 2</Ltr>],
            ]}
          />
        </div>
      </Panel>
    </>
  );
}

/* =========================================================
   ADVANTAGES AND LIMITATIONS
========================================================= */

function AdvantagesLimitations() {
  const advantages = [
    "يوفر طريقة مرئية لدراسة سلوك السعر.",
    "يساعد على تنظيم السيناريوهات السعرية.",
    "يمكن تطبيقه عبر أسواق وأطر زمنية متعددة.",
    "يساعد على تحديد مستويات إبطال الفرضيات.",
    "يسمح باختبار بعض الاستراتيجيات القابلة للقياس.",
    "يمكن دمجه مع أدوات إدارة المخاطر.",
  ];

  const limitations = [
    "لا يضمن توقع الحركة المستقبلية بدقة.",
    "تعتمد بعض المؤشرات على بيانات متأخرة.",
    "قد تظهر نماذج واختراقات كاذبة.",
    "يمكن أن يختلف تفسير الرسوم بين المحللين.",
    "قد تغير الأخبار المفاجئة ظروف السوق.",
    "تؤثر جودة البيانات وتكاليف التنفيذ في النتائج.",
  ];

  return (
    <Panel
      title="مميزات وعيوب التحليل الفني"
      icon={<Scale size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 font-black text-emerald-700">
            <CheckCircle2 size={20} />
            المميزات
          </div>

          <div className="space-y-3">
            {advantages.map((item) => (
              <div key={item} className="flex items-start gap-2">
                <CheckCircle2
                  size={15}
                  className="mt-1 shrink-0 text-emerald-600"
                />
                <span className="text-xs leading-6 text-slate-700 sm:text-sm">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 font-black text-red-700">
            <AlertTriangle size={20} />
            القيود والعيوب
          </div>

          <div className="space-y-3">
            {limitations.map((item) => (
              <div key={item} className="flex items-start gap-2">
                <AlertTriangle
                  size={15}
                  className="mt-1 shrink-0 text-red-500"
                />
                <span className="text-xs leading-6 text-slate-700 sm:text-sm">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   LEARNING PATH
========================================================= */

function LearningPath() {
  const levels = [
    {
      title: "المرحلة الأولى: أساسيات قراءة السوق",
      description:
        "تعلم قراءة الرسوم البيانية والشموع اليابانية والاتجاهات.",
      links: [
        {
          title: "تعلم التداول",
          href: LINKS.learnTrading,
        },
        {
          title: "الدعم والمقاومة",
          href: LINKS.supportResistance,
        },
      ],
    },
    {
      title: "المرحلة الثانية: المؤشرات الفنية",
      description:
        "فهم الفرق بين مؤشرات الاتجاه والزخم والتذبذب.",
      links: [
        { title: "مؤشر RSI", href: LINKS.rsi },
        { title: "مؤشر MACD", href: LINKS.macd },
        { title: "مؤشر ATR", href: LINKS.atr },
      ],
    },
    {
      title: "المرحلة الثالثة: النماذج وحركة السعر",
      description:
        "دراسة النماذج السعرية والتصحيحات والتغيرات في الزخم.",
      links: [
        {
          title: "الرأس والكتفين",
          href: LINKS.headAndShoulders,
        },
        {
          title: "مستويات فيبوناتشي",
          href: LINKS.fibonacci,
        },
        {
          title: "الدايفرجنس",
          href: LINKS.divergence,
        },
        {
          title: "الفجوات السعرية",
          href: LINKS.gaps,
        },
      ],
    },
    {
      title: "المرحلة الرابعة: إدارة المخاطر",
      description:
        "تعلم حساب حجم الصفقة وتقييم المخاطرة والتراجع في الحساب.",
      links: [
        {
          title: "إدارة المخاطر ورأس المال",
          href: LINKS.riskManagement,
        },
        {
          title: "حاسبة حجم اللوت",
          href: LINKS.lotCalculator,
        },
        {
          title: "حاسبة المخاطر",
          href: LINKS.riskCalculator,
        },
      ],
    },
    {
      title: "المرحلة الخامسة: التطبيق والاختبار",
      description:
        "اختبار قواعد واضحة ومراجعة النتائج على أسواق وأطر زمنية مختلفة.",
      links: [
        {
          title: "استراتيجيات التداول",
          href: LINKS.strategies,
        },
        {
          title: "أداة التحليل الفني",
          href: LINKS.technicalAnalysis,
        },
      ],
    },
  ];

  return (
    <Panel
      title="مسار تعلم التحليل الفني في بروكر العرب"
      icon={<BookOpen size={21} />}
    >
      <div className="space-y-3">
        {levels.map((level, index) => (
          <div
            key={level.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:gap-4 sm:p-5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-sm font-black text-white sm:h-11 sm:w-11">
              {index + 1}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-sm font-black text-[#102747] sm:text-base">
                {level.title}
              </div>

              <p className="!mb-0 mt-2 text-xs leading-7 text-slate-600 sm:text-sm">
                {level.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {level.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-md bg-[#edf4fc] px-2.5 py-1.5 !text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-100 sm:!text-xs"
                  >
                    {link.title}
                  </Link>
                ))}
              </div>
            </div>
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
  const articles = [
    {
      title: "إدارة المخاطر ورأس المال في الفوركس",
      href: LINKS.riskManagement,
      description: "حساب المخاطرة وحجم الصفقة وإدارة التراجع.",
    },
    {
      title: "شرح مؤشر MACD",
      href: LINKS.macd,
      description: "فهم الاتجاه والزخم والإشارات الفنية.",
    },
    {
      title: "شرح مؤشر ATR",
      href: LINKS.atr,
      description: "قياس التذبذب والنطاق السعري.",
    },
    {
      title: "نموذج الرأس والكتفين",
      href: LINKS.headAndShoulders,
      description: "شروط اكتمال النموذج وقراءة خط العنق.",
    },
    {
      title: "مستويات فيبوناتشي في التداول",
      href: LINKS.fibonacci,
      description: "تحليل التصحيحات والامتدادات السعرية.",
    },
    {
      title: "الدايفرجنس في التداول",
      href: LINKS.divergence,
      description: "دراسة الاختلاف بين حركة السعر والزخم.",
    },
  ];

  return (
    <Panel
      title="مقالات تساعدك على تعلم التحليل الفني"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {articles.map((article) => (
          <ReadingLink key={article.href} {...article} />
        ))}
      </div>
    </Panel>
  );
}

function References() {
  return (
    <Panel
      title="المراجع والمصادر التعليمية"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline hover:border-blue-300"
          >
            <BookOpen
              size={20}
              className="shrink-0 text-[#176ac8]"
            />

            <span className="min-w-0 flex-1 text-xs font-bold leading-6 text-[#102747] sm:text-sm">
              {source.title}
            </span>

            <ExternalLink
              size={14}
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

export default async function TechnicalAnalysisArabicPage() {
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
            يعتبر <Strong>التحليل الفني Technical Analysis</Strong>{" "}
            أحد أشهر الأساليب المستخدمة لدراسة الأسواق المالية،
            ويعتمد على تحليل حركة الأسعار والبيانات التاريخية
            باستخدام الرسوم البيانية والمؤشرات الفنية، بهدف فهم
            سلوك السوق وتقييم اتجاهاته المحتملة.
          </Paragraph>

          <Paragraph>
            ويستخدم المتداولون التحليل الفني في سوق الفوركس
            والأسهم والذهب والمؤشرات والعملات الرقمية، لدراسة
            الاتجاه العام وتحديد المناطق السعرية المهمة
            ومتابعة تغيرات الزخم والتذبذب.
          </Paragraph>

          <Paragraph>
            وعلى الرغم من تطور أدوات التحليل الفني ومنصات
            التداول، فإن فهم أساسيات قراءة السعر يظل خطوة
            ضرورية لتفسير المؤشرات والنماذج الفنية بطريقة
            صحيحة.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نتعرف على مفهوم
            التحليل الفني ومبادئه وأنواعه وأدواته الأساسية،
            وكيفية استخدامه في دراسة الأسواق المالية، مع أمثلة
            عملية ومسار تعليمي يساعد المبتدئين على بناء
            معرفتهم تدريجياً.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="definition"
        eyebrow="أساسيات التداول"
        title="ما هو التحليل الفني في التداول؟"
      >
        <Paragraph>
          <Strong>التحليل الفني</Strong> هو أسلوب لدراسة حركة
          الأسعار الحالية والتاريخية للأصول المالية، باستخدام
          الرسوم البيانية وبيانات السوق، بهدف التعرف على
          الاتجاهات والأنماط والمستويات السعرية التي تساعد على
          تقييم الحركات المستقبلية المحتملة.
        </Paragraph>

        <Paragraph>
          ويركز هذا النوع من التحليل على ما يظهر في بيانات
          التداول الفعلية، مثل تغير السعر وحجم التداول عند
          توفره وسرعة الحركة السعرية، بدلاً من التركيز مباشرة
          على تقدير القيمة الاقتصادية أو المالية للأصل.
        </Paragraph>

        <SubHeading>ما الهدف من التحليل الفني؟</SubHeading>

        <Paragraph>
          يساعد التحليل الفني على تحويل حركة السعر إلى
          مجموعة من الملاحظات والفرضيات المنظمة. فبدلاً من
          الاكتفاء بملاحظة ارتفاع السعر أو انخفاضه، يمكن دراسة
          طبيعة الاتجاه وقوة الحركة والمناطق التي تغير عندها
          سلوك المشاركين في السوق.
        </Paragraph>

        <Panel
          title="الوظائف الأساسية للتحليل الفني"
          icon={<Target size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "تحديد اتجاه السوق",
              "دراسة مناطق الدعم والمقاومة",
              "متابعة الزخم والتذبذب",
              "تقييم السيناريوهات السعرية",
              "تحديد مستويات إبطال التحليل",
              "المساعدة في تنظيم المخاطر",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-3.5 text-xs font-bold text-[#102747] sm:text-sm"
              >
                <CheckCircle2
                  size={17}
                  className="shrink-0 text-[#176ac8]"
                />
                {item}
              </div>
            ))}
          </div>
        </Panel>

        <Note title="التحليل الفني يعتمد على الاحتمالات" tone="blue">
          لا يهدف التحليل الفني إلى معرفة السعر المستقبلي
          بصورة مؤكدة، وإنما يساعد على بناء سيناريوهات قابلة
          للدراسة والاختبار، مع احتمال أن تتحرك الأسعار
          بطريقة مختلفة عن التوقعات.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="history"
        eyebrow="تاريخ التحليل الفني"
        title="نشأة التحليل الفني وتطوره"
      >
        <Paragraph>
          سبقت دراسة الأسواق وحركة الأسعار ظهور منصات التداول
          الإلكترونية بوقت طويل. وقد تطورت طرق تسجيل الأسعار
          ومقارنة تحركاتها في أسواق مختلفة على مدى سنوات.
        </Paragraph>

        <Paragraph>
          ويرتبط تطور التحليل الفني الحديث بأفكار تشارلز داو
          Charles Dow، التي أصبحت من الأسس التي بنيت عليها
          نظرية داو Dow Theory، بما تتضمنه من دراسة الاتجاهات
          الرئيسية والثانوية والحركات السعرية المختلفة.
        </Paragraph>

        <Paragraph>
          ومع تطور الحوسبة والرسوم البيانية الإلكترونية، أصبح
          من الممكن حساب المتوسطات المتحركة ومؤشرات الزخم
          والتذبذب بصورة آلية، مما وسع نطاق استخدام التحليل
          الفني في الأسواق المالية.
        </Paragraph>

        <Paragraph>
          وتوفر منصات التداول الحديثة أدوات للرسم وإجراء
          الحسابات ومقارنة الأطر الزمنية واختبار الاستراتيجيات.
          ومع ذلك، فإن توفر أدوات متقدمة لا يعني بالضرورة أن
          نتائج التحليل ستكون أكثر دقة.
        </Paragraph>

        <Paragraph>
          يمكنك التعرف على بعض الفروق بين منصات التحليل
          والتداول في مقالتنا عن{" "}
          <ArticleLink href={LINKS.platforms}>
            الفرق بين MT5 وcTrader
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="principles"
        eyebrow="فلسفة التحليل الفني"
        title="ما هي المبادئ الثلاثة للتحليل الفني؟"
      >
        <Paragraph>
          تعتمد الفلسفة التقليدية للتحليل الفني على ثلاثة
          مبادئ رئيسية تساعد على تفسير العلاقة بين الأسعار
          وسلوك المشاركين في السوق.
        </Paragraph>

        <PrinciplesGrid />

        <SubHeading>1. حركة السعر تعكس معلومات السوق</SubHeading>

        <Paragraph>
          يفترض المحللون الفنيون أن حركة السعر تعكس جانباً
          مهماً من أثر المعلومات المتاحة والتوقعات الاقتصادية
          وقرارات المشاركين في السوق، من خلال التفاعل بين
          قوى العرض والطلب.
        </Paragraph>

        <Paragraph>
          لكن هذا المبدأ لا يعني أن جميع المعلومات معروفة
          أو أن الأسواق تستوعب الأخبار الجديدة بصورة فورية
          وكاملة. وقد تتغير الأسعار بشكل حاد عند ظهور
          معلومات غير متوقعة.
        </Paragraph>

        <SubHeading>2. الأسعار تميل إلى التحرك في اتجاهات</SubHeading>

        <Paragraph>
          قد تتحرك الأسعار ضمن اتجاه صاعد أو هابط خلال فترة
          زمنية معينة، وقد تمر أيضاً بمراحل من التذبذب العرضي
          دون اتجاه واضح.
        </Paragraph>

        <Paragraph>
          ويسعى التحليل الفني إلى التمييز بين الاتجاه القائم
          والتصحيح المؤقت والحالات التي تتغير فيها بنية السوق.
        </Paragraph>

        <SubHeading>3. بعض الأنماط السعرية تميل إلى التكرار</SubHeading>

        <Paragraph>
          تتأثر الأسواق بسلوكيات بشرية ومؤسسية متكررة، مثل
          تغير التوقعات والخوف من الخسارة والرغبة في تحقيق
          الأرباح. وقد يؤدي ذلك إلى تشكيل أنماط سعرية متشابهة
          خلال فترات مختلفة.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا يضمن تشابه الشكل السعري تكرار النتيجة
          نفسها، لأن ظروف السيولة والأخبار والتقلبات وتكوين
          المشاركين في السوق قد تختلف.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="chart-types"
        eyebrow="قراءة الرسوم البيانية"
        title="أنواع الرسوم البيانية في التحليل الفني"
      >
        <Paragraph>
          يمثل الرسم البياني Chart الوسيلة الأساسية لعرض
          حركة الأسعار وتغيرها عبر الزمن. وتختلف أنواع
          الرسوم في طريقة عرض المعلومات السعرية، رغم إمكانية
          اعتمادها على البيانات الأساسية نفسها.
        </Paragraph>

        <ChartTypesGrid />

        <SubHeading>الرسم البياني الخطي Line Chart</SubHeading>

        <Paragraph>
          يربط الرسم الخطي عادة أسعار الإغلاق المتتالية،
          ويوفر نظرة مبسطة على الاتجاه العام وحركة السعر،
          لكنه لا يعرض بالضرورة تفاصيل التذبذب داخل كل فترة.
        </Paragraph>

        <SubHeading>الرسم البياني بالأعمدة Bar Chart</SubHeading>

        <Paragraph>
          يعرض كل عمود أعلى وأدنى سعر خلال الفترة، بالإضافة
          إلى سعر الافتتاح والإغلاق، مما يسمح بدراسة الحركة
          السعرية بتفصيل أكبر مقارنة بالرسم الخطي.
        </Paragraph>

        <SubHeading>الشموع اليابانية Candlesticks</SubHeading>

        <Paragraph>
          تعرض الشموع اليابانية المعلومات الأساسية نفسها
          الموجودة في الرسم بالأعمدة، لكنها تستخدم جسماً
          وظلالاً وألواناً تساعد على ملاحظة العلاقة بين
          الافتتاح والإغلاق ونطاق الحركة.
        </Paragraph>

        <Panel
          title="الفرق بين أنواع الرسوم البيانية"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={["نوع الرسم", "المعلومات", "الاستخدام"]}
            rows={[
              ["الخطي", "سعر واحد لكل فترة، غالباً الإغلاق", "قراءة الاتجاه العام"],
              ["الأعمدة", "بيانات OHLC", "دراسة نطاق الحركة"],
              ["الشموع اليابانية", "بيانات OHLC بصرياً", "تحليل سلوك السعر والأنماط"],
            ]}
          />
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="candlesticks"
        eyebrow="أساسيات قراءة السعر"
        title="كيفية قراءة الشموع اليابانية"
      >
        <Paragraph>
          تمثل كل شمعة يابانية حركة السعر خلال فترة زمنية
          محددة. فعلى إطار الساعة تمثل الشمعة الواحدة بيانات
          ساعة كاملة، بينما تمثل على الرسم اليومي بيانات
          الفترة اليومية وفق توقيت السوق ومزود البيانات.
        </Paragraph>

        <CandlestickVisual />

        <Panel
          title="البيانات السعرية الأربعة OHLC"
          icon={<ChartCandlestick size={21} />}
        >
          <DataTable
            headers={["العنصر", "المصطلح", "التفسير"]}
            rows={[
              ["سعر الافتتاح", "Open", "السعر عند بداية الفترة"],
              ["أعلى سعر", "High", "أعلى مستوى سجل خلال الفترة"],
              ["أدنى سعر", "Low", "أدنى مستوى سجل خلال الفترة"],
              ["سعر الإغلاق", "Close", "السعر عند نهاية الفترة"],
            ]}
          />
        </Panel>

        <Paragraph>
          يعبر جسم الشمعة عن الفرق بين الافتتاح والإغلاق،
          بينما تمثل الظلال المسافات بين الجسم وأعلى وأدنى
          سعر خلال الفترة.
        </Paragraph>

        <Paragraph>
          وتشير الشمعة الصاعدة إلى إغلاق أعلى من الافتتاح،
          بينما تشير الشمعة الهابطة إلى إغلاق أدنى منه.
          ولا يكشف شكل شمعة واحدة بالضرورة عن التسلسل الكامل
          لتحركات الأسعار داخل الفترة الزمنية.
        </Paragraph>

        <Paragraph>
          وتكتسب بعض أشكال الشموع، مثل المطرقة والابتلاع
          والدوجي، دلالاتها من سياق ظهورها والاتجاه السابق
          والمستويات السعرية المحيطة بها، وليس من شكلها وحده.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="market-trends"
        eyebrow="بنية السوق"
        title="كيفية تحديد اتجاه السوق باستخدام التحليل الفني"
      >
        <Paragraph>
          يمثل تحديد الاتجاه أحد المفاهيم الأساسية في
          التحليل الفني. ويعتمد المحلل على دراسة ترتيب القمم
          والقيعان لفهم ما إذا كان السوق يتحرك في اتجاه صاعد
          أو هابط أو داخل نطاق عرضي.
        </Paragraph>

        <MarketStructureVisual />

        <Panel
          title="مصطلحات القمم والقيعان في التحليل الفني"
          icon={<Activity size={21} />}
        >
          <DataTable
            headers={["الرمز", "المصطلح", "المعنى"]}
            rows={[
              ["HH", "Higher High", "قمة أعلى من القمة السابقة"],
              ["HL", "Higher Low", "قاع أعلى من القاع السابق"],
              ["LH", "Lower High", "قمة أدنى من القمة السابقة"],
              ["LL", "Lower Low", "قاع أدنى من القاع السابق"],
            ]}
          />
        </Panel>

        <SubHeading>الاتجاه الصاعد</SubHeading>

        <Paragraph>
          يتميز الاتجاه الصاعد عادة بتكوين قمم أعلى وقيعان
          أعلى. ولا يعني ذلك ارتفاع السعر بصورة مستمرة دون
          تراجع، إذ يمكن أن تحدث حركات تصحيحية داخل الاتجاه
          الأكبر.
        </Paragraph>

        <SubHeading>الاتجاه الهابط</SubHeading>

        <Paragraph>
          يظهر الاتجاه الهابط عندما يميل السعر إلى تسجيل قمم
          أدنى وقيعان أدنى، وقد تتخلله ارتفاعات مؤقتة لا تعني
          بالضرورة انتهاء الحركة الهابطة.
        </Paragraph>

        <SubHeading>الاتجاه العرضي</SubHeading>

        <Paragraph>
          يحدث عندما يتحرك السعر بين مناطق سعرية متقاربة
          دون تكوين سلسلة واضحة من القمم والقيعان الصاعدة
          أو الهابطة.
        </Paragraph>

        <SubHeading>الفرق بين التصحيح وانعكاس الاتجاه</SubHeading>

        <Paragraph>
          يشير التصحيح إلى حركة مؤقتة معاكسة للاتجاه القائم،
          بينما يرتبط الانعكاس بتغير أوسع في اتجاه السوق
          وبنيته. ولا يمكن التمييز بين الحالتين دائماً في
          المراحل الأولى من حدوث الحركة.
        </Paragraph>

        <Note title="الاتجاه يرتبط بالإطار الزمني" tone="blue">
          قد يكون السوق صاعداً على الرسم البياني للساعة
          وهابطاً على الرسم اليومي في الوقت نفسه. لذلك يجب
          ربط أي وصف للاتجاه بالفترة الزمنية التي يستند إليها.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="support-resistance"
        eyebrow="المستويات السعرية"
        title="الدعم والمقاومة في التحليل الفني"
      >
        <Paragraph>
          تعد مستويات الدعم والمقاومة من أكثر الأدوات
          استخداماً لفهم المناطق التي قد يتغير عندها سلوك
          السعر نتيجة التفاعل بين العرض والطلب.
        </Paragraph>

        <Paragraph>
          <Strong>الدعم Support</Strong> هو منطقة قد يزداد
          فيها الطلب أو يتراجع عندها ضغط البيع، بينما تمثل{" "}
          <Strong>المقاومة Resistance</Strong> منطقة قد
          يزداد فيها العرض أو يتراجع عندها ضغط الشراء.
        </Paragraph>

        <SupportResistanceVisual />

        <SubHeading>الفرق بين المستوى والمنطقة السعرية</SubHeading>

        <Paragraph>
          لا يتوقف السعر دائماً عند رقم محدد بصورة دقيقة.
          لذلك يستخدم بعض المحللين مناطق سعرية بدلاً من خطوط
          ضيقة، خصوصاً في الأسواق ذات التذبذب المرتفع.
        </Paragraph>

        <SubHeading>الاختراق والكسر وإعادة الاختبار</SubHeading>

        <Paragraph>
          يحدث الاختراق عندما يتجاوز السعر منطقة مقاومة،
          بينما يشير الكسر إلى تجاوزه منطقة دعم نحو الأسفل.
          وفي بعض الحالات يعود السعر لاختبار المنطقة السابقة،
          وقد تتغير وظيفتها من مقاومة إلى دعم أو العكس.
        </Paragraph>

        <Paragraph>
          لكن عودة السعر إلى المستوى السابق لا تحدث في جميع
          الحالات، كما يمكن أن يفشل الاختراق ويعود السعر إلى
          نطاقه الأصلي.
        </Paragraph>

        <Paragraph>
          للمزيد من التفاصيل، يمكنك الاطلاع على شرح{" "}
          <ArticleLink href={LINKS.supportResistance}>
            الدعم والمقاومة
          </ArticleLink>{" "}
          واستخدام{" "}
          <ArticleLink href={LINKS.pivotCalculator}>
            حاسبة النقاط المحورية
          </ArticleLink>{" "}
          لدراسة مستويات سعرية محسوبة وفق قواعد محددة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="trendlines"
        eyebrow="أدوات الرسم الفني"
        title="خطوط الاتجاه والقنوات السعرية"
      >
        <Paragraph>
          خط الاتجاه Trendline هو خط يرسم على الرسم البياني
          لربط مجموعة من القمم أو القيعان، بهدف إظهار المسار
          العام للحركة السعرية.
        </Paragraph>

        <TrendlinesVisual />

        <Paragraph>
          يرسم خط الاتجاه الصاعد عادة أسفل مجموعة من القيعان
          الصاعدة، بينما يرسم خط الاتجاه الهابط أعلى مجموعة
          من القمم الهابطة.
        </Paragraph>

        <Paragraph>
          ويكفي وجود نقطتين هندسياً لرسم خط، لكن تفاعل السعر
          معه في نقاط إضافية قد يوفر معلومات أكبر عن مدى
          ملاءمته لوصف الاتجاه. ولا يعد لمس الخط أو تجاوزه
          دليلاً مؤكداً على استمرار الحركة أو انعكاسها.
        </Paragraph>

        <SubHeading>ما هي القنوات السعرية؟</SubHeading>

        <Paragraph>
          تتكون القناة السعرية Price Channel من حدين
          متوازيين تقريباً يحيطان بجانب من حركة السعر، وقد
          تكون صاعدة أو هابطة أو عرضية.
        </Paragraph>

        <Paragraph>
          وتستخدم القنوات لوصف حدود الحركة خلال فترة محددة،
          مع مراعاة أن تغير التذبذب أو تسارع الاتجاه قد
          يؤدي إلى خروج السعر من القناة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="indicators"
        eyebrow="المؤشرات الفنية"
        title="أهم مؤشرات التحليل الفني في التداول"
      >
        <Paragraph>
          المؤشرات الفنية Technical Indicators هي أدوات
          حسابية تستند إلى بيانات السعر أو الحجم أو كليهما،
          وتستخدم لدراسة جوانب مختلفة من سلوك السوق، مثل
          الاتجاه والزخم والتذبذب وقوة الحركة.
        </Paragraph>

        <IndicatorTable />

        <IndicatorChart />

        <SubHeading>مؤشرات الاتجاه</SubHeading>

        <Paragraph>
          تهدف مؤشرات الاتجاه، مثل المتوسط المتحرك البسيط
          SMA والمتوسط المتحرك الأسي EMA، إلى تنعيم التغيرات
          السعرية وإظهار الاتجاه بصورة أكثر وضوحاً.
        </Paragraph>

        <Paragraph>
          لكنها تعتمد على بيانات سابقة، ولذلك قد تتأخر
          قراءاتها عن بعض التغيرات السعرية السريعة.
        </Paragraph>

        <SubHeading>مؤشرات الزخم</SubHeading>

        <Paragraph>
          تساعد مؤشرات الزخم على دراسة سرعة أو قوة التغير
          السعري. ومن أشهرها{" "}
          <ArticleLink href={LINKS.rsi}>
            مؤشر القوة النسبية RSI
          </ArticleLink>{" "}
          وStochastic، إلى جانب{" "}
          <ArticleLink href={LINKS.macd}>
            مؤشر الماكد MACD
          </ArticleLink>{" "}
          الذي يجمع بين قراءة الاتجاه وتغيرات الزخم.
        </Paragraph>

        <Paragraph>
          وقد تختلف حركة المؤشر عن حركة السعر، وهي حالة
          تعرف باسم{" "}
          <ArticleLink href={LINKS.divergence}>
            الدايفرجنس أو الانفراج السعري
          </ArticleLink>، وقد توفر سياقاً إضافياً حول تغير
          الزخم دون أن تضمن انعكاس الاتجاه.
        </Paragraph>

        <SubHeading>مؤشرات التذبذب</SubHeading>

        <Paragraph>
          تقيس مؤشرات التذبذب نطاق حركة الأسعار، ومن أبرزها{" "}
          <ArticleLink href={LINKS.atr}>
            مؤشر متوسط المدى الحقيقي ATR
          </ArticleLink>{" "}
          ونطاقات بولينجر Bollinger Bands.
        </Paragraph>

        <Paragraph>
          ويجب التمييز بين ارتفاع التذبذب واتجاه السعر؛
          فارتفاع ATR مثلاً لا يعني بحد ذاته أن السعر
          سيتحرك صعوداً أو هبوطاً.
        </Paragraph>

        <SubHeading>مؤشرات حجم التداول</SubHeading>

        <Paragraph>
          يستخدم الحجم لدراسة نشاط التداول ومدى مشاركة
          المتعاملين في السوق. وفي الأسواق التي تتوفر فيها
          بيانات تداول مركزية يمكن قياس الحجم المتداول بصورة
          مباشرة ضمن نطاق السوق أو البورصة المعنية.
        </Paragraph>

        <Paragraph>
          أما سوق الفوركس الفوري فهو سوق لامركزي، ولذلك
          لا توفر بيانات وسيط واحد حجماً مركزياً شاملاً
          لجميع عمليات التداول. وتستخدم بعض المنصات
          Tick Volume، الذي يعبر عن عدد تحديثات السعر
          خلال الفترة، وليس الحجم النقدي الفعلي للسوق كله.
        </Paragraph>

        <Note title="هل كثرة المؤشرات تعني تحليلاً أفضل؟" tone="blue">
          ليس بالضرورة. فقد تعتمد عدة مؤشرات على البيانات
          نفسها وتقيس جوانب متقاربة من الحركة. لذلك لا يمثل
          اتفاق مجموعة من المؤشرات دائماً مجموعة أدلة مستقلة.
        </Note>
      </ArticleSection>

      <FeaturedPartnerCard broker={broker} />

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="chart-patterns"
        eyebrow="النماذج السعرية"
        title="ما هي النماذج الفنية في التحليل الفني؟"
      >
        <Paragraph>
          النماذج الفنية Chart Patterns هي أشكال تتكون
          نتيجة ترتيب القمم والقيعان وتحركات السعر خلال
          فترة معينة، وتستخدم لدراسة احتمال استمرار الاتجاه
          أو تغيره.
        </Paragraph>

        <PatternsGrid />

        <SubHeading>النماذج الانعكاسية</SubHeading>

        <Paragraph>
          تستخدم لدراسة احتمال تغير الاتجاه الحالي، وتشمل
          نموذج الرأس والكتفين والقمة المزدوجة والقاع
          المزدوج. ولا يكفي ظهور الشكل الهندسي وحده
          للحكم على اكتمال النموذج.
        </Paragraph>

        <SubHeading>النماذج الاستمرارية</SubHeading>

        <Paragraph>
          تشمل بعض أشكال الأعلام والرايات والقنوات،
          وقد تظهر أثناء مراحل التوقف أو التصحيح داخل
          اتجاه قائم. ويمكن أن تفشل هذه النماذج أو
          تتحرك الأسعار في الاتجاه المعاكس للتوقع.
        </Paragraph>

        <Paragraph>
          كما ترتبط بعض أنماط الحركة بحدوث{" "}
          <ArticleLink href={LINKS.gaps}>
            الفجوات السعرية في التداول
          </ArticleLink>، خصوصاً عند تغير ظروف السوق
          بين فترات التداول أو صدور أخبار مؤثرة.
        </Paragraph>

        <ReadingLink
          href={LINKS.headAndShoulders}
          title="الدليل الكامل لنموذج الرأس والكتفين"
          description="تعرف على النموذج التقليدي والمقلوب وخط العنق وشروط الاكتمال وحالات الفشل."
        />
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="analysis-methods"
        eyebrow="مدارس التحليل الفني"
        title="أنواع وأساليب التحليل الفني"
      >
        <Paragraph>
          لا يقتصر التحليل الفني على طريقة واحدة، بل يشمل
          مجموعة من الأساليب التي قد تتداخل فيما بينها،
          وتختلف بحسب الأدوات المستخدمة وطبيعة البيانات
          التي يركز عليها المحلل.
        </Paragraph>

        <MethodsGrid />

        <SubHeading>
          الفرق بين التحليل الفني الكلاسيكي وتحليل حركة السعر
        </SubHeading>

        <Paragraph>
          يعتمد التحليل الكلاسيكي بصورة أساسية على الاتجاهات
          والمستويات السعرية والنماذج الفنية، بينما يركز
          تحليل حركة السعر Price Action على تفسير السلوك
          السعري المباشر من خلال الشموع والقمم والقيعان.
        </Paragraph>

        <Paragraph>
          ولا يوجد فصل مطلق بين الأسلوبين، إذ يستخدم كثير
          من المحللين عناصر مشتركة منهما ضمن عملية التحليل.
        </Paragraph>

        <SubHeading>التحليل باستخدام مستويات فيبوناتشي</SubHeading>

        <Paragraph>
          تعتمد بعض الأساليب على قياس حركة سعرية محددة
          واستخدام نسب مثل 38.2% و61.8% لدراسة مناطق
          التصحيح المحتملة، دون افتراض أن السعر سيتوقف
          بالضرورة عند مستوى بعينه.
        </Paragraph>

        <Paragraph>
          يمكنك مراجعة شرح{" "}
          <ArticleLink href={LINKS.fibonacci}>
            مستويات فيبوناتشي في التداول
          </ArticleLink>{" "}
          أو استخدام{" "}
          <ArticleLink href={LINKS.fibonacciCalculator}>
            حاسبة فيبوناتشي
          </ArticleLink>{" "}
          لحساب المستويات المرتبطة بحركة سعرية افتراضية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="timeframes"
        eyebrow="الأطر الزمنية"
        title="ما أفضل إطار زمني للتحليل الفني؟"
      >
        <Paragraph>
          يحدد الإطار الزمني Timeframe الفترة التي تمثلها
          كل شمعة أو وحدة سعرية على الرسم البياني. ويؤثر
          اختياره في مقدار التفاصيل وطبيعة الاتجاهات
          والأنماط التي تظهر أثناء التحليل.
        </Paragraph>

        <Panel
          title="أشهر الأطر الزمنية واستخداماتها"
          icon={<Clock3 size={21} />}
        >
          <DataTable
            headers={["الإطار الزمني", "المدة", "الاستخدام الشائع"]}
            rows={[
              ["M1 – M5", "دقيقة إلى 5 دقائق", "التحركات قصيرة جداً"],
              ["M15 – M30", "15 إلى 30 دقيقة", "التحليل قصير الأجل"],
              ["H1", "ساعة", "متابعة التحركات خلال اليوم"],
              ["H4", "4 ساعات", "دراسة الاتجاهات والتصحيحات"],
              ["D1", "يوم", "دراسة الاتجاه اليومي"],
              ["W1 / MN1", "أسبوع / شهر", "الاتجاهات طويلة الأجل"],
            ]}
          />
        </Panel>

        <SubHeading>التحليل باستخدام أكثر من إطار زمني</SubHeading>

        <Paragraph>
          يعتمد التحليل عبر الأطر الزمنية المتعددة على
          دراسة السوق من نطاقات زمنية مختلفة، بحيث توفر
          الأطر الأكبر سياقاً عاماً للحركة، بينما تكشف
          الأطر الأصغر تفاصيل التحركات التي تحدث داخلها.
        </Paragraph>

        <MultiTimeframeVisual />

        <Paragraph>
          لا يمثل اختلاف اتجاه السعر على إطارين زمنيين
          بالضرورة تناقضاً، فقد تعكس الحركة الصاعدة القصيرة
          تصحيحاً داخل اتجاه هابط طويل الأجل.
        </Paragraph>

        <TechnicalAnalysisCard />
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="how-to-use"
        eyebrow="التطبيق العملي"
        title="كيفية استخدام التحليل الفني في التداول خطوة بخطوة"
      >
        <Paragraph>
          لا يقوم التحليل الفني المتكامل على اختيار مؤشر
          واحد أو البحث عن نموذج سعري بشكل عشوائي، وإنما
          يتطلب تحديد الهدف من التحليل وتنظيم المعلومات
          وتوضيح الشروط التي تستند إليها الفرضية.
        </Paragraph>

        <AnalysisWorkflow />

        <SubHeading>دراسة السياق العام للسوق</SubHeading>

        <Paragraph>
          يبدأ التحليل بفهم طبيعة الأصل المالي وخصائصه
          السعرية والفترة الزمنية المقصودة، ثم دراسة الاتجاه
          والمستويات المهمة والحركات الأخيرة.
        </Paragraph>

        <Paragraph>
          كما تختلف ظروف السيولة والتذبذب خلال جلسات
          التداول والأخبار الاقتصادية. ويمكن استخدام{" "}
          <ArticleLink href={LINKS.marketHours}>
            أداة ساعات تداول الأسواق
          </ArticleLink>{" "}
          و{" "}
          <ArticleLink href={LINKS.calendar}>
            المفكرة الاقتصادية
          </ArticleLink>{" "}
          لمعرفة السياق الزمني للأحداث المؤثرة.
        </Paragraph>

        <SubHeading>تحديد شروط تحقق التحليل وفشله</SubHeading>

        <Paragraph>
          ينبغي أن يوضح السيناريو الفني الأسباب التي يستند
          إليها، وما إذا كانت بنية السعر والمستويات والمؤشرات
          تدعمه، بالإضافة إلى تحديد التغير الذي قد يجعل
          الفرضية غير صالحة.
        </Paragraph>

        <Paragraph>
          ويختلف ذلك عن التمسك بتوقع معين مهما تغيرت
          ظروف السوق. فقد يكون التحليل منطقياً عند إعداده،
          ثم يصبح غير مناسب بعد ظهور بيانات أو حركة سعرية
          جديدة.
        </Paragraph>

        <SubHeading>العلاقة بين التحليل الفني وإدارة المخاطر</SubHeading>

        <Paragraph>
          يساعد التحليل الفني على دراسة المستويات السعرية،
          لكنه لا يحدد وحده حجم الصفقة أو قيمة التعرض
          المالي المحتمل. وتدخل هنا عناصر إدارة رأس المال
          وحجم العقد ومسافة وقف الخسارة وتكاليف التنفيذ.
        </Paragraph>

        <ReadingLink
          href={LINKS.riskManagement}
          title="إدارة المخاطر ورأس المال في الفوركس"
          description="دليل متكامل لحساب المخاطرة وحجم اللوت والعائد إلى المخاطرة والتراجع في الحساب."
        />

        <Panel
          title="أدوات حسابية مرتبطة بالتحليل وإدارة المخاطر"
          icon={<Calculator size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            <ReadingLink
              href={LINKS.riskCalculator}
              title="حاسبة إدارة المخاطر"
              description="حساب التعرض المالي باستخدام مدخلات افتراضية."
            />

            <ReadingLink
              href={LINKS.lotCalculator}
              title="حاسبة حجم اللوت"
              description="حساب حجم الصفقة بناءً على المدخلات."
            />

            <ReadingLink
              href={LINKS.pipCalculator}
              title="حاسبة قيمة النقطة"
              description="معرفة القيمة المالية للحركة السعرية."
            />

            <ReadingLink
              href={LINKS.profitCalculator}
              title="حاسبة الربح والخسارة"
              description="تقدير نتيجة حركة سعرية افتراضية."
            />
          </div>
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="examples"
        eyebrow="أمثلة تعليمية"
        title="أمثلة عملية على استخدام التحليل الفني"
      >
        <Paragraph>
          تساعد الأمثلة الحسابية على توضيح العلاقة بين
          الاتجاه والمستويات السعرية والسيناريو الفني
          وإدارة المخاطر، بدلاً من الاعتماد على قراءة
          نظرية للأدوات وحدها.
        </Paragraph>

        <Paragraph>
          نفترض في المثال الأول وجود اتجاه صاعد على زوج
          اليورو مقابل الدولار، مع عودة السعر نحو منطقة
          مهمة بعد حركة ارتفاع سابقة.
        </Paragraph>

        <Paragraph>
          وفي المثال الثاني نفترض وجود اتجاه هابط على الذهب،
          مع تصحيح نحو منطقة مقاومة محتملة. وتوضح المستويات
          المعروضة الفرق الحسابي بين مسافة المخاطرة ومسافة
          العائد في السيناريوهين.
        </Paragraph>

        <TradingExamples />

        <Paragraph>
          في مثال اليورو مقابل الدولار، تساوي المسافة بين
          سعر الدخول المفترض ووقف الخسارة 50 نقطة Pip،
          بينما تساوي المسافة إلى الهدف النظري 100 نقطة.
        </Paragraph>

        <Paragraph>
          وفي مثال الذهب تبلغ المسافة السعرية المفترضة
          للمخاطرة 10 دولارات لكل أونصة، مقابل مسافة
          محتملة للعائد تبلغ 20 دولاراً لكل أونصة، قبل
          احتساب حجم العقد وتكاليف التداول.
        </Paragraph>

        <Note title="ماذا لو فشل السيناريو الفني؟" tone="amber">
          تجاوز مستوى إبطال الفرضية يعني أن السيناريو
          الأصلي يحتاج إلى إعادة تقييم. ولا يعني تحديد
          وقف الخسارة أن الخسارة المالية مضمونة عند قيمة
          ثابتة، إذ قد تؤثر الفجوات السعرية والانزلاق
          وظروف التنفيذ في النتيجة الفعلية.
        </Note>

        <SubHeading>
          هل تختلف طريقة التحليل الفني بين الأسواق؟
        </SubHeading>

        <Paragraph>
          يمكن استخدام المفاهيم الأساسية نفسها في دراسة
          الفوركس والذهب والأسهم والمؤشرات، لكن تختلف
          خصائص هذه الأسواق من حيث ساعات التداول والسيولة
          وحجم العقد وتأثير الأخبار.
        </Paragraph>

        <Panel
          title="تطبيقات التحليل الفني عبر الأسواق المالية"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={["السوق", "عوامل مهمة عند التحليل"]}
            rows={[
              ["الفوركس", "جلسات التداول والفائدة والبيانات الاقتصادية"],
              [
                <ArticleLink href={LINKS.gold}>الذهب</ArticleLink>,
                "الدولار والعوائد والتذبذب",
              ],
              [
                <ArticleLink href={LINKS.us30}>داو جونز US30</ArticleLink>,
                "جلسات الأسهم الأمريكية والأخبار",
              ],
              [
                <ArticleLink href={LINKS.nasdaq}>ناسداك 100</ArticleLink>,
                "التكنولوجيا والفائدة وتقلبات السوق",
              ],
              [
                <ArticleLink href={LINKS.sp500}>S&P 500</ArticleLink>,
                "الاتجاه العام للأسهم الأمريكية والاقتصاد",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          كما ينبغي التمييز بين تحليل سعر الأصل الأساسي
          وتداوله من خلال المشتقات المالية، وهي نقطة تناولناها
          في مقالة{" "}
          <ArticleLink href={LINKS.stocksVsCfds}>
            الفرق بين الأسهم وعقود الفروقات
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="technical-vs-fundamental"
        eyebrow="مقارنة طرق التحليل"
        title="الفرق بين التحليل الفني والتحليل الأساسي"
      >
        <Paragraph>
          يعد التحليل الفني والتحليل الأساسي من أبرز
          الأساليب المستخدمة لدراسة الأسواق المالية، لكنهما
          يختلفان في طبيعة المعلومات التي يركز كل منهما
          عليها وفي الأسئلة التي يحاول الإجابة عنها.
        </Paragraph>

        <Paragraph>
          يركز التحليل الفني على ما يحدث في سلوك السعر
          وبيانات السوق، بينما يهتم التحليل الأساسي بالعوامل
          الاقتصادية والمالية التي تؤثر في تقييم الأصول
          وتوقعات المشاركين في السوق.
        </Paragraph>

        <Panel
          title="مقارنة التحليل الفني والتحليل الأساسي"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "وجه المقارنة",
              "التحليل الفني",
              "التحليل الأساسي",
            ]}
            rows={[
              ["التركيز", "حركة السعر والسوق", "العوامل المالية والاقتصادية"],
              ["البيانات", "الأسعار والحجم", "الأخبار والتقارير والبيانات"],
              ["الأدوات", "الرسوم والمؤشرات", "التقييم والتحليل الاقتصادي"],
              ["الهدف", "دراسة الاتجاه والسلوك", "فهم القيمة والعوامل المؤثرة"],
              ["الإطار الزمني", "قصير إلى طويل الأجل", "بحسب الأصل والهدف"],
              ["القيود", "الإشارات الكاذبة وتغير السوق", "عدم دقة التوقع وسرعة استجابة السوق"],
            ]}
          />
        </Panel>

        <SubHeading>هل يمكن الجمع بين التحليل الفني والأساسي؟</SubHeading>

        <Paragraph>
          نعم، يمكن استخدام التحليل الأساسي لفهم العوامل
          المؤثرة في السوق، بينما يستخدم التحليل الفني لدراسة
          كيفية انعكاس هذه العوامل على حركة السعر والاتجاهات
          والمناطق السعرية.
        </Paragraph>

        <Paragraph>
          وقد يوفر هذا الجمع سياقاً أوسع، لكنه لا يلغي عدم
          اليقين ولا يضمن نجاح التوقعات أو الصفقات.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="accuracy"
        eyebrow="فعالية التحليل الفني"
        title="ما نسبة نجاح التحليل الفني في التداول؟"
      >
        <Paragraph>
          لا توجد نسبة نجاح واحدة يمكن تعميمها على التحليل
          الفني، إذ تختلف النتائج بحسب نوع الاستراتيجية
          والسوق والإطار الزمني وطريقة تحديد الإشارات
          وإدارة المخاطر وتكاليف التداول.
        </Paragraph>

        <Paragraph>
          كما يجب التمييز بين دقة التوقع السعري ونسبة
          الصفقات الرابحة والربحية النهائية للاستراتيجية.
          فقد تحقق استراتيجية نسبة نجاح مرتفعة، لكنها
          تسجل خسائر إذا كانت قيمة الصفقات الخاسرة أكبر
          من مجموع الأرباح.
        </Paragraph>

        <Panel
          title="مقاييس مختلفة لتقييم الاستراتيجية"
          icon={<BarChart3 size={21} />}
          footnote="مثال حسابي يفترض 10 صفقات ومخاطرة ثابتة وتكاليف تداول تساوي صفراً."
        >
          <DataTable
            headers={["المقياس", "الاستراتيجية A", "الاستراتيجية B"]}
            rows={[
              ["عدد الصفقات", "10", "10"],
              ["الصفقات الرابحة", "7", "4"],
              ["الصفقات الخاسرة", "3", "6"],
              ["نسبة النجاح", "70%", "40%"],
              ["متوسط الربح", <Ltr>$50</Ltr>, <Ltr>$200</Ltr>],
              ["متوسط الخسارة", <Ltr>$150</Ltr>, <Ltr>$100</Ltr>],
              ["إجمالي الأرباح", <Ltr>$350</Ltr>, <Ltr>$800</Ltr>],
              ["إجمالي الخسائر", <Ltr>$450</Ltr>, <Ltr>$600</Ltr>],
              [
                "النتيجة النظرية",
                <span dir="ltr" className="font-black text-red-700">-$100</span>,
                <span dir="ltr" className="font-black text-emerald-700">+$200</span>,
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          يوضح المثال أن ارتفاع نسبة الصفقات الرابحة لا يكفي
          وحده لتقييم جودة استراتيجية التداول. كما أن عينة
          صغيرة من الصفقات لا تثبت فعالية استراتيجية في
          الأسواق الحقيقية.
        </Paragraph>

        <SubHeading>الاختبار التاريخي Backtesting</SubHeading>

        <Paragraph>
          يقصد بالاختبار التاريخي تطبيق مجموعة قواعد محددة
          على بيانات سابقة لدراسة النتائج التي كان من الممكن
          أن تنتج عنها وفق الافتراضات المستخدمة.
        </Paragraph>

        <Paragraph>
          ومن عناصر الاختبار السليم مراعاة تكاليف التداول،
          وتجنب استخدام معلومات لم تكن متاحة لحظة الإشارة،
          وفصل البيانات التي استخدمت لتطوير الاستراتيجية
          عن البيانات المستخدمة لتقييمها.
        </Paragraph>

        <Paragraph>
          وقد تختلف النتائج الفعلية عن الاختبار التاريخي
          نتيجة تغير ظروف السوق أو{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>{" "}
          أو{" "}
          <ArticleLink href={LINKS.spread}>
            اختلاف السبريد
          </ArticleLink>{" "}
          وتكاليف التنفيذ الأخرى.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="advantages-limitations"
        eyebrow="المزايا والقيود"
        title="مميزات وعيوب التحليل الفني"
      >
        <Paragraph>
          يوفر التحليل الفني إطاراً منظماً لدراسة الأسعار،
          لكن استخدامه بصورة صحيحة يتطلب إدراك القيود
          المرتبطة بالبيانات والافتراضات والمؤشرات الفنية.
        </Paragraph>

        <AdvantagesLimitations />

        <Paragraph>
          ومن أهم القيود أن المؤشرات والنماذج تستند إلى
          بيانات سابقة أو حالية، بينما تتأثر الأسعار
          المستقبلية بمعلومات وقرارات وظروف قد لا تكون
          معروفة عند إعداد التحليل.
        </Paragraph>

        <Paragraph>
          كذلك قد يؤدي استخدام{" "}
          <ArticleLink href={LINKS.leverage}>
            الرافعة المالية المرتفعة
          </ArticleLink>{" "}
          إلى تضخيم الخسائر الناتجة عن الحركات السعرية،
          حتى عندما يكون التحليل العام للسوق منطقياً.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 18
      ===================================================== */}

      <ArticleSection
        id="mistakes"
        eyebrow="أخطاء المتداولين"
        title="الأخطاء الشائعة عند استخدام التحليل الفني"
      >
        <Paragraph>
          لا ترتبط جميع أخطاء التحليل الفني باختيار
          المؤشر أو طريقة رسم الخطوط، إذ تنتج بعض الأخطاء
          عن تفسير المعلومات بطريقة غير متسقة أو تجاهل
          المخاطر وظروف السوق.
        </Paragraph>

        <Panel
          title="أبرز أخطاء التحليل الفني وكيفية فهمها"
          icon={<AlertTriangle size={21} />}
        >
          <DataTable
            headers={["الخطأ", "المشكلة الناتجة"]}
            rows={[
              ["استخدام مؤشرات كثيرة", "تكرار معلومات متشابهة وتشويش القراءة"],
              ["تجاهل الاتجاه الأكبر", "فقدان السياق الزمني للحركة"],
              ["الاعتماد على إشارة واحدة", "عدم دراسة العوامل المكملة"],
              ["فرض نموذج على الرسم", "تفسير انتقائي للبيانات"],
              ["التحليل قبل اكتمال الشمعة", "احتمال تغير الإشارة قبل الإغلاق"],
              ["تجاهل الأخبار", "عدم مراعاة التغير المفاجئ في ظروف السوق"],
              ["تجاهل تكاليف التداول", "تقدير غير واقعي للنتائج"],
              ["الإفراط في تحسين الاستراتيجية", "ملاءمة زائدة للبيانات الماضية"],
              ["تجاهل إدارة المخاطر", "زيادة التعرض للخسائر المالية"],
            ]}
          />
        </Panel>

        <Paragraph>
          ومن الأخطاء المهمة أيضاً اعتبار التحليل الفني
          دليلاً على صحة توقع سابق، بدلاً من البحث عن
          المعلومات التي تدعمه أو تتعارض معه بصورة متوازنة.
        </Paragraph>

        <Paragraph>
          كما يساعد تسجيل القرارات والنتائج على دراسة
          الأخطاء المتكررة والتمييز بين تغير ظروف السوق
          ومشكلات الاستراتيجية أو طريقة تنفيذها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 19
      ===================================================== */}

      <ArticleSection
        id="learning-path"
        eyebrow="تعلم التحليل الفني"
        title="كيف تتعلم التحليل الفني من الصفر؟"
      >
        <Paragraph>
          يبدأ تعلم التحليل الفني بفهم البيانات التي يعرضها
          الرسم البياني، قبل الانتقال إلى الأدوات الأكثر
          تعقيداً. ولا يحتاج المبتدئ في البداية إلى دراسة
          جميع المؤشرات أو المدارس الفنية في الوقت نفسه.
        </Paragraph>

        <Paragraph>
          ويمكن تنظيم عملية التعلم في مراحل مترابطة، تبدأ
          بقراءة السعر وتحديد الاتجاهات، ثم دراسة المستويات
          والنماذج والمؤشرات، وصولاً إلى تقييم الاستراتيجيات
          والمخاطر.
        </Paragraph>

        <LearningPath />

        <Paragraph>
          ومن المفيد خلال مرحلة التعلم استخدام الرسوم
          التاريخية والأمثلة الافتراضية لفهم كيفية تغير
          الإشارات مع الزمن، ودراسة النماذج الناجحة والفاشلة
          معاً، بدلاً من التركيز على الأمثلة التي حققت
          النتائج المتوقعة فقط.
        </Paragraph>

        <Paragraph>
          كما يمكن الاستفادة من{" "}
          <ArticleLink href={LINKS.drawdownCalculator}>
            حاسبة التراجع في الحساب
          </ArticleLink>{" "}
          لفهم التأثير التراكمي للخسائر، بالتوازي مع دراسة
          حركة السعر والأدوات الفنية.
        </Paragraph>

        <Note title="التعلم عملية مستمرة" tone="blue">
          معرفة أسماء المؤشرات والنماذج لا تعادل امتلاك
          استراتيجية قابلة للتطبيق والاختبار. وتتطلب دراسة
          التداول فهماً للسوق والمخاطر والتكاليف، إلى جانب
          الالتزام بقواعد واضحة ومراجعة النتائج.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 20
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المتداولين"
        title="الأسئلة الشائعة حول التحليل الفني في التداول"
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

        <Panel
          title="خلاصة التحليل الفني في التداول"
          icon={<CheckCircle2 size={21} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-8 text-slate-700 sm:p-5 sm:text-sm">
            <p className="!m-0">
              التحليل الفني هو أحد الأساليب الرئيسية لدراسة
              الأسواق المالية، ويعتمد على قراءة حركة الأسعار
              والبيانات التاريخية لفهم الاتجاهات والمستويات
              السعرية والزخم والتذبذب.
            </p>

            <p className="!m-0">
              وتشمل أدواته الأساسية الشموع اليابانية والدعم
              والمقاومة وخطوط الاتجاه والنماذج السعرية
              والمؤشرات الفنية، التي يمكن استخدامها بطرق
              مختلفة بحسب السوق والإطار الزمني.
            </p>

            <p className="!m-0">
              ولا تكمن أهمية التحليل الفني في ضمان توقع
              الحركة القادمة، وإنما في توفير إطار منظم
              لفهم سلوك السوق وبناء فرضيات قابلة للمراجعة
              والاختبار.
            </p>

            <p className="!m-0">
              وتكتمل دراسة التحليل الفني بفهم إدارة المخاطر
              وتكاليف التداول وحدود البيانات، وعدم التعامل
              مع أي مؤشر أو نموذج باعتباره ضماناً لتحقيق
              الأرباح.
            </p>
          </div>
        </Panel>

        <References />

        <Note title="تنبيه بشأن مخاطر التداول" tone="amber">
          يقدم بروكر العرب معلومات تعليمية حول الأسواق
          المالية والتحليل الفني، ولا يقدم توصيات استثمارية
          شخصية أو ضمانات بشأن نتائج التداول.

          جميع الأسعار والرسوم والأمثلة الحسابية المستخدمة
          في هذه المقالة افتراضية ولأغراض تعليمية، ولا تمثل
          صفقات فعلية أو نتائج استراتيجية مثبتة.

          ينطوي تداول الفوركس وعقود الفروقات والأدوات
          المالية ذات الرافعة المالية على مخاطر مرتفعة قد
          تؤدي إلى خسارة جزء من رأس المال أو كله. وقد
          تتجاوز الخسائر مبلغ الإيداع في بعض الحالات، بحسب
          طبيعة الحساب والحماية المطبقة والكيان القانوني.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}