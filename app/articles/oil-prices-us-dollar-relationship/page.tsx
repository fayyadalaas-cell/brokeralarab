import type { ReactNode } from "react";
import Link from "next/link";

import {
  Activity,
  ArrowLeft,
  ArrowDown,
  ArrowUp,
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Globe2,
  Scale,
  Landmark,
  Droplets,
  Calculator,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  ExternalLink,
  Layers3,
  Target,
  ShieldCheck,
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

const SLUG = "oil-prices-us-dollar-relationship";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "العلاقة بين أسعار النفط والدولار الأمريكي",

  seoTitle: "العلاقة بين أسعار النفط والدولار الأمريكي",

  shortTitle: "العلاقة بين النفط والدولار",

  description:
    "تعرف على العلاقة بين أسعار النفط والدولار الأمريكي، ولماذا يتحركان غالباً في اتجاهين متعاكسين، وتأثير الفائدة والتضخم ومؤشر الدولار DXY على أسعار النفط مع أمثلة تاريخية وعملية.",

  subcategory: CATEGORY,

  articleType: "تحليل اقتصادي لأسواق النفط والعملات",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-30",

  modified: "2026-12-30",

  heroAlt:
    "العلاقة بين أسعار النفط والدولار الأمريكي وتأثير مؤشر الدولار وأسعار الصرف على أسواق النفط العالمية",

  heroCaption:
    "تتغير العلاقة بين أسعار النفط والدولار الأمريكي بحسب الظروف الاقتصادية والسياسة النقدية وعوامل العرض والطلب في أسواق الطاقة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  articles: "/articles",

  oilInventories:
    "/articles/us-oil-inventories-impact-on-prices",

  naturalGas:
    "/articles/factors-affecting-natural-gas-prices",

  vix:
    "/articles/vix-volatility-index",

  fundamentalAnalysis:
    "/articles/what-is-fundamental-analysis",

  technicalAnalysis:
    "/articles/what-is-technical-analysis",

  riskManagement:
    "/articles/forex-risk-money-management",

  eurusd:
    "/articles/eur-usd-forecast-2027",

  leverage:
    "/articles/high-leverage-trading-risks",

  slippage:
    "/articles/forex-slippage",

  spread:
    "/articles/fixed-vs-variable-spread",

  economicCalendar:
    "/tools/economic-calendar",

  learnTrading:
    "/learn-trading",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const SOURCES = [
  {
    title:
      "إدارة معلومات الطاقة الأمريكية EIA – تأثير قوة الدولار على أسعار النفط في الأسواق العالمية",

    url:
      "https://www.eia.gov/todayinenergy/detail.php?id=52399",
  },
  {
    title:
      "البنك المركزي الأوروبي ECB – العلاقة بين أسعار النفط والدولار الأمريكي وآثارها الاقتصادية",

    url:
      "https://www.ecb.europa.eu/press/economic-bulletin/focus/2024/html/ecb.ebbox202407_02~5ce155d504.en.html",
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
    "أسعار النفط",
    "الدولار الأمريكي",
    "مؤشر الدولار",
    "أسعار الفائدة",
    "الاقتصاد العالمي",
    "خام برنت",
    "خام غرب تكساس",
    "البترودولار",
    "التضخم",
    "أسواق الطاقة",
  ],

  keywords: [
    "العلاقة بين أسعار النفط والدولار الأمريكي",
    "العلاقة بين النفط والدولار",
    "تأثير الدولار على أسعار النفط",
    "تأثير ارتفاع الدولار على النفط",
    "تأثير انخفاض الدولار على النفط",
    "العلاقة العكسية بين النفط والدولار",
    "لماذا ينخفض النفط عند ارتفاع الدولار",
    "هل ارتفاع النفط يؤدي إلى انخفاض الدولار",
    "مؤشر الدولار وأسعار النفط",
    "مؤشر الدولار DXY",
    "تأثير أسعار الفائدة على النفط",
    "تأثير النفط على التضخم",
    "العلاقة بين النفط والدولار الكندي",
    "أسعار النفط والعملات",
    "البترودولار",
    "Oil and US Dollar Correlation",
    "Crude Oil and DXY",
    "Oil Prices and USD",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Crude Oil Prices",
    },
    {
      "@type": "Thing",
      name: "United States Dollar",
    },
    {
      "@type": "Thing",
      name: "US Dollar Index",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Petrodollar",
    },
    {
      "@type": "Thing",
      name: "Energy Markets",
    },
    {
      "@type": "Thing",
      name: "Inflation",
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
    id: "oil-dollar-relationship",
    label: "العلاقة بين النفط والدولار",
  },
  {
    id: "oil-priced-in-dollars",
    label: "لماذا يسعر النفط بالدولار؟",
  },
  {
    id: "petrodollar",
    label: "ما هو البترودولار؟",
  },
  {
    id: "strong-dollar",
    label: "تأثير ارتفاع الدولار على النفط",
  },
  {
    id: "weak-dollar",
    label: "تأثير انخفاض الدولار على النفط",
  },
  {
    id: "dxy-oil",
    label: "مؤشر الدولار DXY والنفط",
  },
  {
    id: "inverse-relationship",
    label: "هل العلاقة عكسية دائماً؟",
  },
  {
    id: "historical-examples",
    label: "أمثلة تاريخية",
  },
  {
    id: "shale-oil",
    label: "تأثير النفط الصخري الأمريكي",
  },
  {
    id: "interest-rates",
    label: "تأثير أسعار الفائدة",
  },
  {
    id: "inflation",
    label: "النفط والتضخم والدولار",
  },
  {
    id: "geopolitical-risk",
    label: "الأزمات الجيوسياسية والركود",
  },
  {
    id: "canadian-dollar",
    label: "النفط والدولار الكندي",
  },
  {
    id: "arab-economies",
    label: "التأثير على الاقتصادات العربية",
  },
  {
    id: "currency-calculation",
    label: "حساب تكلفة النفط بالعملات",
  },
  {
    id: "market-scenarios",
    label: "سيناريوهات حركة النفط والدولار",
  },
  {
    id: "market-analysis",
    label: "كيفية تحليل العلاقة في التداول",
  },
  {
    id: "common-mistakes",
    label: "الأخطاء الشائعة",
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
      "ما العلاقة بين أسعار النفط والدولار الأمريكي؟",

    answer:
      "تميل أسعار النفط والدولار الأمريكي إلى التحرك في اتجاهين متعاكسين في بعض الظروف الاقتصادية، لأن النفط يسعر عالمياً بالدولار في الغالب. ومع ذلك، تتغير قوة العلاقة واتجاهها بحسب العرض والطلب وأسعار الفائدة والنمو الاقتصادي والمخاطر الجيوسياسية.",
  },
  {
    question:
      "لماذا ينخفض سعر النفط عند ارتفاع الدولار؟",

    answer:
      "قد يؤدي ارتفاع الدولار إلى زيادة تكلفة شراء النفط بالنسبة للمستوردين الذين يستخدمون عملات أخرى، مما قد يضغط على الطلب والأسعار. لكن انخفاض النفط ليس نتيجة حتمية لارتفاع الدولار.",
  },
  {
    question:
      "هل يرتفع النفط عندما ينخفض الدولار الأمريكي؟",

    answer:
      "قد يدعم ضعف الدولار أسعار النفط من خلال تحسين القدرة الشرائية لبعض المستوردين، لكن تأثيره قد يكون محدوداً إذا كان الطلب العالمي ضعيفاً أو كان المعروض النفطي مرتفعاً.",
  },
  {
    question:
      "هل يمكن أن يرتفع النفط والدولار في الوقت نفسه؟",

    answer:
      "نعم، حدث ذلك خلال فترات شهدت اضطرابات في إمدادات الطاقة بالتزامن مع ارتفاع الطلب على الدولار أو تشديد السياسة النقدية الأمريكية، كما ظهر خلال أجزاء من عام 2022.",
  },
  {
    question:
      "لماذا يتم تسعير النفط بالدولار الأمريكي؟",

    answer:
      "يرتبط تسعير النفط بالدولار بدوره الواسع في التجارة الدولية والاحتياطيات والتمويل العالمي، إضافة إلى اعتماد أسواق العقود النفطية الرئيسية عليه. ويمكن تنفيذ بعض المعاملات النفطية بعملات أخرى.",
  },
  {
    question:
      "هل انخفاض أسعار النفط يقوي الدولار الأمريكي؟",

    answer:
      "ليس بالضرورة. فقد يدعم انخفاض النفط الدولار في بعض الظروف، بينما قد تؤدي أسباب انخفاض النفط، مثل ضعف الاقتصاد الأمريكي أو تراجع توقعات الفائدة، إلى انخفاض الدولار أيضاً.",
  },
  {
    question:
      "ما تأثير مؤشر الدولار DXY على أسعار النفط؟",

    answer:
      "يستخدم مؤشر DXY لمراقبة قوة الدولار أمام سلة من ست عملات رئيسية. ويمكن أن توفر تحركاته سياقاً إضافياً لتحليل النفط، لكنه لا يقيس جميع عوامل العرض والطلب ولا يقدم توقعاً مؤكداً للأسعار.",
  },
  {
    question:
      "هل رفع الفائدة الأمريكية يؤدي إلى انخفاض النفط؟",

    answer:
      "يمكن أن يضغط رفع الفائدة على النفط من خلال ارتفاع تكاليف التمويل وتباطؤ النشاط الاقتصادي أو دعم الدولار، لكن رد فعل السوق يعتمد أيضاً على توقعات المستثمرين وظروف الإمدادات والطلب العالمي.",
  },
  {
    question:
      "ما العلاقة بين النفط وزوج الدولار الأمريكي مقابل الكندي؟",

    answer:
      "قد يستفيد الدولار الكندي من ارتفاع أسعار النفط نظراً لأهمية صادرات الطاقة للاقتصاد الكندي، مما قد يضغط على زوج USD/CAD. إلا أن اختلاف أسعار الفائدة والبيانات الاقتصادية وعوامل أخرى قد يغير هذه العلاقة.",
  },
  {
    question:
      "هل يمكن الاعتماد على الدولار وحده لتوقع أسعار النفط؟",

    answer:
      "لا، ينبغي دراسة الدولار باعتباره أحد عناصر التحليل، إلى جانب الإنتاج والمخزونات والاستهلاك العالمي وقرارات المنتجين والنمو الاقتصادي والأحداث الجيوسياسية.",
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
   REUSABLE ARTICLE COMPONENTS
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
      className="my-5 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl"
    >
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <span className="shrink-0 text-[#e1b95c]">
          {icon}
        </span>

        <h3 className="!m-0 !text-[14px] font-black leading-7 !text-white sm:!text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-3 sm:p-5">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-[#dce5ed] px-3.5 py-3 text-[11px] leading-6 text-slate-500 sm:px-5 sm:text-xs">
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
              className="border-t border-slate-200 even:bg-slate-50"
            >
              {row.map((cell, index) => (
                <td
                  key={index}
                  className={`px-2.5 py-3.5 align-middle !text-[12px] leading-6 !text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    index === 0
                      ? "!text-right font-bold"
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

function NumberText({
  children,
  color = "neutral",
}: {
  children: ReactNode;
  color?: "neutral" | "green" | "red" | "blue";
}) {
  const colors = {
    neutral: "text-[#102747]",
    green: "text-emerald-700",
    red: "text-red-600",
    blue: "text-[#176ac8]",
  };

  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap font-black tabular-nums ${colors[color]}`}
    >
      {children}
    </span>
  );
}

function Direction({
  direction,
  label,
}: {
  direction: "up" | "down";
  label?: string;
}) {
  const positive = direction === "up";

  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 font-bold ${
        positive
          ? "text-emerald-700"
          : "text-red-600"
      }`}
    >
      {positive ? (
        <ArrowUp size={16} />
      ) : (
        <ArrowDown size={16} />
      )}

      {label || (positive ? "ارتفاع" : "انخفاض")}
    </span>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      icon: <Scale size={23} />,

      title: "العلاقة التقليدية",

      text:
        "يميل النفط والدولار إلى التحرك في اتجاهين متعاكسين في بعض الظروف الاقتصادية.",
    },
    {
      icon: <DollarSign size={23} />,

      title: "قوة الدولار",

      text:
        "قد تزيد تكلفة شراء النفط بالنسبة للدول التي تستخدم عملات أخرى.",
    },
    {
      icon: <Droplets size={23} />,

      title: "العرض والطلب",

      text:
        "قد تتغلب اضطرابات الإمدادات والطلب العالمي على تأثير الدولار.",
    },
    {
      icon: <Activity size={23} />,

      title: "علاقة متغيرة",

      text:
        "يمكن أن يرتفع النفط والدولار معاً أو ينخفضا في الوقت نفسه.",
    },
  ];

  return (
    <Panel
      title="العلاقة بين النفط والدولار في نقاط"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                {item.icon}
              </div>

              <h4 className="!m-0 !text-[14px] font-black !text-[#102747] sm:!text-base">
                {item.title}
              </h4>
            </div>

            <p className="!mb-0 !mt-3 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL AND DOLLAR RELATIONSHIP CHARTS
========================================================= */

function RelationshipChart({
  positive,
}: {
  positive: boolean;
}) {
  const dollarPoints =
    "18,145 65,126 112,137 159,92 206,108 253,63 300,32";

  const oilPoints = positive
    ? "18,157 65,147 112,108 159,118 206,69 253,81 300,21"
    : "18,35 65,49 112,40 159,92 206,76 253,126 300,153";

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 p-3.5 sm:p-4">
        <div className="flex items-center gap-2">
          {positive ? (
            <TrendingUp
              size={21}
              className="text-emerald-600"
            />
          ) : (
            <Activity
              size={21}
              className="text-[#176ac8]"
            />
          )}

          <h4 className="!m-0 !text-[14px] font-black !text-[#102747] sm:!text-base">
            {positive
              ? "العلاقة الطردية"
              : "العلاقة العكسية"}
          </h4>
        </div>

        <p className="!mb-0 !mt-1 text-[11px] leading-6 text-slate-500 sm:text-xs">
          {positive
            ? "تحرك النفط والدولار في الاتجاه نفسه"
            : "تحرك النفط والدولار في اتجاهين متعاكسين"}
        </p>
      </div>

      <div className="p-3 sm:p-4">
        <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-2">
          <svg
            viewBox="0 0 320 180"
            className="block h-auto w-full"
            role="img"
            aria-label={
              positive
                ? "رسم توضيحي لارتفاع النفط والدولار معاً"
                : "رسم توضيحي لارتفاع الدولار وانخفاض النفط"
            }
          >
            {[30, 60, 90, 120, 150].map((y) => (
              <line
                key={y}
                x1="10"
                x2="310"
                y1={y}
                y2={y}
                stroke="#dce5ed"
                strokeWidth="1"
              />
            ))}

            {[18, 65, 112, 159, 206, 253, 300].map(
              (x) => (
                <line
                  key={x}
                  x1={x}
                  x2={x}
                  y1="10"
                  y2="170"
                  stroke="#e2e8f0"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              )
            )}

            <polyline
              points={dollarPoints}
              fill="none"
              stroke="#176ac8"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <polyline
              points={oilPoints}
              fill="none"
              stroke="#bd9132"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle
              cx="300"
              cy="32"
              r="4"
              fill="#176ac8"
            />

            <circle
              cx="300"
              cy={positive ? 21 : 153}
              r="4"
              fill="#bd9132"
            />
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-600 sm:text-xs">
            <span className="h-1 w-6 rounded-full bg-[#176ac8]" />

            الدولار الأمريكي
          </div>

          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-600 sm:text-xs">
            <span className="h-1 w-6 rounded-full bg-[#bd9132]" />

            أسعار النفط
          </div>
        </div>
      </div>
    </div>
  );
}

function RelationshipCharts() {
  return (
    <Panel
      title="العلاقة العكسية والطردية بين النفط والدولار"
      icon={<BarChart3 size={22} />}
      footnote="رسوم بيانية افتراضية لتوضيح طبيعة الارتباط، وليست بيانات سعرية فعلية."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <RelationshipChart positive={false} />

        <RelationshipChart positive />
      </div>
    </Panel>
  );
}

/* =========================================================
   DOLLAR STRENGTH EXPLAINER
========================================================= */

function DollarImpactDiagram({
  strong,
}: {
  strong: boolean;
}) {
  const items = strong
    ? [
        {
          title: "الدولار الأمريكي",
          subtitle: "ارتفاع قيمة الدولار",
          direction: "up" as const,
          icon: <DollarSign size={25} />,
        },
        {
          title: "تكلفة شراء النفط",
          subtitle: "ترتفع بالعملات الأضعف",
          direction: "up" as const,
          icon: <Calculator size={25} />,
        },
        {
          title: "الطلب على النفط",
          subtitle: "قد يتعرض للضغط",
          direction: "down" as const,
          icon: <Droplets size={25} />,
        },
        {
          title: "أسعار النفط",
          subtitle: "احتمال ضغط هبوطي",
          direction: "down" as const,
          icon: <TrendingDown size={25} />,
        },
      ]
    : [
        {
          title: "الدولار الأمريكي",
          subtitle: "انخفاض قيمة الدولار",
          direction: "down" as const,
          icon: <DollarSign size={25} />,
        },
        {
          title: "تكلفة شراء النفط",
          subtitle: "تنخفض بالعملات الأقوى",
          direction: "down" as const,
          icon: <Calculator size={25} />,
        },
        {
          title: "القدرة الشرائية",
          subtitle: "قد تتحسن لدى المستوردين",
          direction: "up" as const,
          icon: <Globe2 size={25} />,
        },
        {
          title: "أسعار النفط",
          subtitle: "احتمال دعم صعودي",
          direction: "up" as const,
          icon: <TrendingUp size={25} />,
        },
      ];

  return (
    <Panel
      title={
        strong
          ? "كيف يمكن أن يؤثر الدولار القوي على النفط؟"
          : "كيف يمكن أن يؤثر الدولار الضعيف على النفط؟"
      }
      icon={<Activity size={22} />}
      footnote="يفترض المخطط ثبات العوامل الأخرى المؤثرة في السوق، ويوضح مساراً اقتصادياً محتملاً وليس نتيجة مؤكدة."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 flex-col items-center rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">
              {item.icon}
            </div>

            <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]">
              {item.title}
            </div>

            <div className="my-2">
              <Direction direction={item.direction} />
            </div>

            <div className="text-[11px] leading-6 text-slate-500 sm:text-xs">
              {item.subtitle}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CORRELATION SCALE
========================================================= */

function CorrelationScale() {
  const values = [
    {
      value: "-1",
      label: "ارتباط عكسي كامل",
      color: "text-red-600",
    },
    {
      value: "0",
      label: "لا ارتباط خطي",
      color: "text-slate-600",
    },
    {
      value: "+1",
      label: "ارتباط طردي كامل",
      color: "text-emerald-700",
    },
  ];

  return (
    <Panel
      title="كيفية قراءة معامل الارتباط"
      icon={<Scale size={22} />}
      footnote="يقيس معامل الارتباط الخطي اتجاه وقوة العلاقة الإحصائية، ولا يثبت أن أحد الأصلين يتسبب مباشرة في حركة الآخر."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div dir="ltr">
          <div
            className="h-3.5 rounded-full sm:h-5"
            style={{
              background:
                "linear-gradient(to right, #dc2626, #f1a7a7, #e2e8f0, #a7ddc8, #059669)",
            }}
          />

          <div className="mt-3 grid grid-cols-3 gap-2">
            {values.map((item) => (
              <div
                key={item.value}
                className="text-center"
              >
                <div
                  className={`text-lg font-black tabular-nums sm:text-2xl ${item.color}`}
                >
                  {item.value}
                </div>

                <div
                  dir="rtl"
                  className="mt-1 text-[10px] font-bold leading-5 text-slate-600 sm:text-[13px]"
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL DATA VISUALIZATION
========================================================= */

function HistoricalComparison() {
  const data = [
    {
      label: "ارتفاع سعر برنت بالدولار",

      value: 59,

      color: "#176ac8",

      textColor: "text-[#176ac8]",
    },
    {
      label: "ارتفاع سعر برنت باليورو",

      value: 86,

      color: "#bd9132",

      textColor: "text-[#a77a20]",
    },
  ];

  return (
    <Panel
      title="أثر قوة الدولار على تكلفة النفط خلال 2021–2022"
      icon={<BarChart3 size={22} />}
      footnote={
        <>
          المصدر: إدارة معلومات الطاقة الأمريكية EIA،
          تقرير 17 مايو 2022، مقارنة بالفترة التي بدأت
          في 1 يونيو 2021.
        </>
      }
    >
      <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        {data.map((item) => (
          <div key={item.label}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[15px]">
                {item.label}
              </div>

              <div
                dir="ltr"
                className={`text-xl font-black tabular-nums sm:text-2xl ${item.textColor}`}
              >
                +{item.value}%
              </div>
            </div>

            <div
              dir="ltr"
              className="h-6 overflow-hidden rounded-lg bg-slate-100 sm:h-8"
            >
              <div
                className="h-full rounded-lg"
                style={{
                  width: `${item.value}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>
        ))}

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-center sm:p-5">
          <div
            dir="ltr"
            className="text-2xl font-black text-[#a77a20] sm:text-3xl"
          >
            27
          </div>

          <div className="mt-1 text-[12px] font-bold leading-6 text-amber-900 sm:text-[14px]">
            نقطة مئوية فرقاً بين الارتفاع باليورو
            والارتفاع بالدولار
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FEDERAL RESERVE TRANSMISSION
========================================================= */

function InterestRateChannels() {
  const channels = [
    {
      icon: <DollarSign size={23} />,

      title: "قناة العملات",

      text:
        "قد تدعم الفائدة المرتفعة الدولار، مما يزيد تكلفة النفط على بعض المستوردين.",
    },
    {
      icon: <Landmark size={23} />,

      title: "قناة التمويل",

      text:
        "ترتفع تكاليف الاقتراض وتمويل الاستثمار والمخزون عند تشديد السياسة النقدية.",
    },
    {
      icon: <Globe2 size={23} />,

      title: "قناة النمو الاقتصادي",

      text:
        "قد يؤدي تباطؤ النشاط الاقتصادي والنقل والصناعة إلى ضعف الطلب على الطاقة.",
    },
  ];

  return (
    <Panel
      title="قنوات تأثير الفائدة الأمريكية على النفط"
      icon={<Landmark size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        {channels.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                {item.icon}
              </div>

              <div className="text-[14px] font-black text-[#102747] sm:text-[15px]">
                {item.title}
              </div>
            </div>

            <p className="!mb-0 !mt-3 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CURRENCY CONVERSION EXAMPLE
========================================================= */

function CurrencyCalculation() {
  return (
    <>
      <Panel
        title="طريقة حساب سعر النفط بالعملة المحلية"
        icon={<Calculator size={22} />}
      >
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
          <div className="text-[12px] font-bold text-slate-500 sm:text-[14px]">
            المعادلة
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[14px] font-black leading-8 text-[#102747] sm:gap-4 sm:text-lg">
            <span className="rounded-lg bg-[#edf4fc] px-3 py-2">
              سعر النفط بالدولار
            </span>

            <span>×</span>

            <span className="rounded-lg bg-amber-50 px-3 py-2">
              وحدات العملة المحلية لكل دولار
            </span>
          </div>

          <div className="my-3 text-xl font-black text-slate-400">
            =
          </div>

          <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 text-[15px] font-black text-[#176ac8] sm:text-xl">
            سعر النفط بالعملة المحلية
          </div>
        </div>
      </Panel>

      <Panel
        title="مثال: ثبات سعر النفط وارتفاع الدولار"
        icon={<DollarSign size={22} />}
        footnote="أسعار صرف افتراضية لأغراض توضيحية، ولا تمثل أسعار العملات الحالية."
      >
        <DataTable
          headers={[
            "العنصر",
            "الحالة الأولى",
            "الحالة الثانية",
          ]}
          rows={[
            [
              "سعر البرميل",

              <NumberText>$80</NumberText>,

              <NumberText>$80</NumberText>,
            ],
            [
              "سعر الدولار بالعملة المحلية",

              <NumberText>10</NumberText>,

              <NumberText>11</NumberText>,
            ],
            [
              "تكلفة البرميل بالعملة المحلية",

              <NumberText>800</NumberText>,

              <NumberText color="red">
                880
              </NumberText>,
            ],
            [
              "تغير تكلفة شراء النفط",

              "—",

              <NumberText color="red">
                +10%
              </NumberText>,
            ],
          ]}
        />

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
            <div
              dir="ltr"
              className="text-2xl font-black text-[#102747] sm:text-3xl"
            >
              0%
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-[13px]">
              تغير سعر النفط بالدولار
            </div>
          </div>

          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center sm:p-5">
            <div
              dir="ltr"
              className="text-2xl font-black text-red-600 sm:text-3xl"
            >
              +10%
            </div>

            <div className="mt-2 text-[11px] leading-6 text-red-700 sm:text-[13px]">
              ارتفاع التكلفة بالعملة المحلية
            </div>
          </div>
        </div>
      </Panel>
    </>
  );
}

/* =========================================================
   MARKET SCENARIOS
========================================================= */

function MarketScenarios() {
  const scenarios = [
    {
      title: "ارتفاع الدولار وانخفاض النفط",

      usd: "up" as const,

      oil: "down" as const,

      explanation:
        "قد يظهر خلال تشديد السياسة النقدية أو ضعف الطلب العالمي أو ارتفاع النفور من المخاطر.",

      style: "border-blue-200 bg-blue-50/50",
    },
    {
      title: "انخفاض الدولار وارتفاع النفط",

      usd: "down" as const,

      oil: "up" as const,

      explanation:
        "قد يظهر مع تحسن آفاق النمو العالمي وتراجع قوة الدولار وزيادة الطلب على الطاقة.",

      style: "border-emerald-200 bg-emerald-50/50",
    },
    {
      title: "ارتفاع الدولار والنفط معاً",

      usd: "up" as const,

      oil: "up" as const,

      explanation:
        "قد يحدث عند اضطراب إمدادات النفط بالتزامن مع ارتفاع الطلب على الدولار أو تشديد السياسة النقدية.",

      style: "border-amber-200 bg-amber-50/50",
    },
    {
      title: "انخفاض الدولار والنفط معاً",

      usd: "down" as const,

      oil: "down" as const,

      explanation:
        "قد يحدث عند تباطؤ الاقتصاد الأمريكي مع تراجع توقعات الفائدة وضعف الطلب العالمي على النفط.",

      style: "border-slate-200 bg-slate-50",
    },
  ];

  return (
    <Panel
      title="السيناريوهات الأربعة لحركة النفط والدولار"
      icon={<Layers3 size={22} />}
      footnote="السيناريوهات توضيحية، وقد تنتج الحركات المتشابهة عن أسباب اقتصادية مختلفة."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {scenarios.map((item) => (
          <div
            key={item.title}
            className={`rounded-xl border p-3.5 sm:p-5 ${item.style}`}
          >
            <h4 className="!m-0 !text-[14px] font-black leading-7 !text-[#102747] sm:!text-base">
              {item.title}
            </h4>

            <div className="my-3 grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-slate-200 bg-white p-3 text-center">
                <div className="mb-2 text-[11px] font-bold text-slate-500 sm:text-xs">
                  الدولار الأمريكي
                </div>

                <Direction direction={item.usd} />
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3 text-center">
                <div className="mb-2 text-[11px] font-bold text-slate-500 sm:text-xs">
                  أسعار النفط
                </div>

                <Direction direction={item.oil} />
              </div>
            </div>

            <p className="!m-0 text-[12px] leading-7 text-slate-600 sm:text-[14px]">
              {item.explanation}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ANALYSIS CHECKLIST
========================================================= */

function AnalysisChecklist() {
  const steps = [
    {
      title: "تحديد اتجاه الدولار",

      text:
        "مراقبة حركة DXY وتوقعات أسعار الفائدة وعوائد السندات الأمريكية.",
    },
    {
      title: "دراسة سوق النفط",

      text:
        "متابعة الإنتاج والمخزونات والاستهلاك العالمي وأخبار الإمدادات.",
    },
    {
      title: "تحديد نوع المحرك الاقتصادي",

      text:
        "التمييز بين صدمات العرض وصدمات الطلب وتغيرات السياسة النقدية.",
    },
    {
      title: "مقارنة حركة الأصلين",

      text:
        "تحليل عوائد النفط والدولار خلال الفترة الزمنية نفسها.",
    },
    {
      title: "مراجعة الأخبار المرتقبة",

      text:
        "متابعة بيانات التضخم والفائدة والنمو ومواعيد صدور تقارير الطاقة.",
    },
    {
      title: "تقييم المخاطر",

      text:
        "مراعاة التقلبات وتكاليف التداول واحتمال تغير العلاقة التاريخية.",
    },
  ];

  return (
    <Panel
      title="خطوات تحليل العلاقة بين النفط والدولار"
      icon={<Target size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-sm font-black text-white">
              {index + 1}
            </div>

            <div className="min-w-0">
              <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                {step.title}
              </div>

              <p className="!mb-0 !mt-1 text-[12px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {step.text}
              </p>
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
      href: LINKS.oilInventories,

      title:
        "تأثير مخزونات النفط الأمريكية على الأسعار",

      description:
        "فهم تقارير المخزونات وتأثير مفاجآت العرض والطلب على أسعار النفط.",
    },
    {
      href: LINKS.naturalGas,

      title:
        "العوامل المؤثرة على أسعار الغاز الطبيعي",

      description:
        "التعرف على أهم محركات أسعار الغاز الطبيعي وأسواق الطاقة.",
    },
    {
      href: LINKS.vix,

      title:
        "مؤشر الخوف VIX وعلاقته بأسواق الأسهم",

      description:
        "دراسة تقلبات الأسواق وتغير مستويات المخاطر لدى المستثمرين.",
    },
    {
      href: LINKS.fundamentalAnalysis,

      title:
        "ما هو التحليل الأساسي في الأسواق المالية؟",

      description:
        "فهم البيانات الاقتصادية والسياسة النقدية وتأثيرهما على الأسواق.",
    },
    {
      href: LINKS.technicalAnalysis,

      title:
        "ما هو التحليل الفني وكيف يستخدم في التداول؟",

      description:
        "قراءة الرسوم البيانية وتحليل الاتجاهات والمستويات السعرية.",
    },
    {
      href: LINKS.riskManagement,

      title:
        "إدارة المخاطر ورأس المال في الفوركس",

      description:
        "التعرف على مخاطر التداول والارتباط بين الأصول المالية.",
    },
  ];

  return (
    <Panel
      title="مقالات ذات صلة بأسواق النفط والعملات"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {articles.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
              <BookOpen size={19} />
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
   SOURCES PANEL
========================================================= */

function SourcesPanel() {
  return (
    <Panel
      title="المصادر والمراجع الرسمية"
      icon={<Globe2 size={22} />}
    >
      <div className="space-y-2.5">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-[12px] font-bold leading-6 !text-[#176ac8] !no-underline transition hover:border-blue-300 sm:p-4 sm:text-[14px]"
          >
            <span>{source.title}</span>

            <ExternalLink
              size={17}
              className="shrink-0"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default function OilDollarRelationshipArabicPage() {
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
            ترتبط{" "}
            <Strong>
              أسعار النفط والدولار الأمريكي
            </Strong>{" "}
            بعلاقة اقتصادية مهمة تؤثر في أسواق الطاقة
            والعملات والتضخم العالمي، نظراً إلى أن
            النفط الخام يسعر في الأسواق الدولية
            بالدولار الأمريكي في الغالب.
          </Paragraph>

          <Paragraph>
            ومن الناحية التقليدية، قد يؤدي ارتفاع
            قيمة الدولار إلى زيادة تكلفة شراء النفط
            بالنسبة للدول التي تستخدم عملات أخرى،
            مما قد يضع ضغوطاً على الطلب والأسعار.
            وفي المقابل، يمكن أن يوفر ضعف الدولار
            دعماً لأسعار النفط.
          </Paragraph>

          <Paragraph>
            لكن هذه العلاقة ليست ثابتة. فقد شهدت
            الأسواق العالمية فترات ارتفعت فيها أسعار
            النفط وقيمة الدولار الأمريكي معاً،
            خصوصاً عندما تزامنت اضطرابات إمدادات
            الطاقة مع تشديد السياسة النقدية أو
            ارتفاع الطلب على الدولار.
          </Paragraph>

          <Paragraph>
            في هذا المقال من بروكر العرب، نتعرف
            على طبيعة العلاقة بين النفط والدولار،
            وكيف تؤثر أسعار الفائدة والتضخم
            والأحداث الاقتصادية فيها، ولماذا تختلف
            حركة الأصلين من فترة إلى أخرى، مع أمثلة
            تاريخية ورسومات توضيحية.
          </Paragraph>

          <QuickSummary />
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="oil-dollar-relationship"
        eyebrow="أسواق الطاقة والعملات"
        title="ما العلاقة بين أسعار النفط والدولار الأمريكي؟"
      >
        <Paragraph>
          تتمثل العلاقة بين النفط والدولار الأمريكي
          في التأثير المتبادل المحتمل بين القوة
          الشرائية للعملة التي يسعر بها النفط
          وبين قيمة إحدى أهم السلع المتداولة
          عالمياً.
        </Paragraph>

        <Paragraph>
          وبما أن معظم الأسعار المرجعية للنفط،
          ومنها خام برنت{" "}
          <Strong>Brent</Strong>{" "}
          وخام غرب تكساس الوسيط{" "}
          <Strong>WTI</Strong>، تكون مقومة بالدولار،
          فإن تغير قيمة العملة الأمريكية يمكن
          أن يغير التكلفة الفعلية للنفط بالنسبة
          للمشترين خارج الولايات المتحدة.
        </Paragraph>

        <Paragraph>
          فعند ارتفاع الدولار مقابل عملة دولة
          مستوردة للنفط، تحتاج تلك الدولة إلى
          وحدات أكثر من عملتها المحلية لشراء
          الكمية نفسها من النفط، حتى لو ظل سعر
          البرميل بالدولار دون تغيير.
        </Paragraph>

        <Paragraph>
          لكن النفط يمتلك أيضاً محركات سعرية
          مستقلة، تشمل الإنتاج العالمي والاستهلاك
          والمخزونات والطاقة الإنتاجية وقرارات
          الدول المنتجة.
        </Paragraph>

        <Note
          title="ارتباط اقتصادي وليس قاعدة سعرية ثابتة"
          tone="blue"
        >
          لا يكفي ارتفاع الدولار لتوقع انخفاض
          النفط، كما لا يكفي ارتفاع النفط لتوقع
          انخفاض الدولار. تعتمد النتيجة على
          مصدر الحركة الاقتصادية وقوة العوامل
          الأخرى المؤثرة في السوق.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="oil-priced-in-dollars"
        eyebrow="التجارة الدولية"
        title="لماذا يتم تسعير النفط بالدولار الأمريكي؟"
      >
        <Paragraph>
          يستخدم الدولار الأمريكي على نطاق واسع
          في التجارة الدولية والاحتياطيات الأجنبية
          والتمويل العالمي، وهو ما جعله العملة
          الرئيسية لتسعير العديد من السلع،
          وعلى رأسها النفط الخام.
        </Paragraph>

        <Paragraph>
          كما تعتمد أسواق العقود الآجلة الرئيسية
          للنفط على أسعار مقومة بالدولار لكل
          برميل، مما يوفر مرجعاً مشتركاً يمكن
          استخدامه في العقود التجارية والتحوط
          وإدارة مخاطر الأسعار.
        </Paragraph>

        <SubHeading>
          أهم أسباب استخدام الدولار في تسعير النفط
        </SubHeading>

        <Panel
          title="دور الدولار في أسواق النفط العالمية"
          icon={<Globe2 size={22} />}
        >
          <DataTable
            headers={[
              "العامل",
              "أهميته في أسواق النفط",
            ]}
            rows={[
              [
                "التجارة الدولية",
                "استخدام الدولار على نطاق واسع في تسوية المعاملات التجارية.",
              ],
              [
                "السيولة",
                "توافر أسواق مالية عميقة وأدوات تمويل وتحوط مقومة بالدولار.",
              ],
              [
                "الأسعار المرجعية",
                "تسعير خام برنت وغرب تكساس بالدولار لكل برميل.",
              ],
              [
                "الاحتياطيات الأجنبية",
                "احتفاظ بنوك مركزية ومؤسسات مالية بأصول دولارية.",
              ],
              [
                "التمويل الدولي",
                "استخدام الدولار في تمويل التجارة والعقود والالتزامات المالية.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          ولا يعني ذلك أن جميع صفقات النفط حول
          العالم يجب أن تتم بالدولار حصراً.
          فقد تستخدم بعض الدول والشركات عملات
          أخرى في التسوية، بينما يظل السعر
          المرجعي للنفط مرتبطاً بالدولار في
          كثير من المعاملات.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="petrodollar"
        eyebrow="النفط والنظام النقدي الدولي"
        title="ما هو البترودولار Petrodollar؟"
      >
        <Paragraph>
          البترودولار{" "}
          <Strong>Petrodollar</Strong>{" "}
          هو مصطلح اقتصادي يشير إلى الإيرادات
          المقومة بالدولار الأمريكي التي تحصل
          عليها الدول والجهات المصدرة للنفط
          نتيجة بيع منتجاتها في الأسواق العالمية.
        </Paragraph>

        <Paragraph>
          ويمكن استخدام هذه الإيرادات في تمويل
          الواردات والإنفاق الحكومي والاستثمارات
          الخارجية والاحتفاظ بالأصول والاحتياطيات
          المالية.
        </Paragraph>

        <Paragraph>
          ويرتبط بذلك مفهوم إعادة تدوير
          البترودولار Petrodollar Recycling،
          الذي يصف عودة جزء من الإيرادات النفطية
          إلى الاقتصاد والأسواق المالية الدولية
          من خلال التجارة والاستثمار والتمويل.
        </Paragraph>

        <Panel
          title="دورة الإيرادات النفطية المقومة بالدولار"
          icon={<DollarSign size={22} />}
        >
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              {
                icon: <Droplets size={24} />,
                title: "تصدير النفط",
                desc: "بيع النفط في الأسواق الدولية",
              },
              {
                icon: <DollarSign size={24} />,
                title: "الإيرادات",
                desc: "استلام عائدات مقومة بالدولار",
              },
              {
                icon: <Landmark size={24} />,
                title: "الاحتياطيات",
                desc: "إدارة الإيرادات والأصول المالية",
              },
              {
                icon: <Globe2 size={24} />,
                title: "إعادة الاستثمار",
                desc: "تمويل التجارة والاستثمارات",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
                  {item.icon}
                </div>

                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-xs">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Note
          title="البترودولار ليس عملة مستقلة"
          tone="blue"
        >
          لا توجد عملة نقدية منفصلة باسم البترودولار.
          المصطلح يصف الإيرادات النفطية المقومة
          بالدولار وآثارها الاقتصادية والمالية،
          ولا يمثل نظاماً يفرض استخدام الدولار
          في جميع صفقات النفط حول العالم.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="strong-dollar"
        eyebrow="تأثير أسعار الصرف"
        title="كيف يؤثر ارتفاع الدولار الأمريكي على أسعار النفط؟"
      >
        <Paragraph>
          عندما ترتفع قيمة الدولار أمام العملات
          الأخرى، تصبح تكلفة شراء السلع المقومة
          به أعلى بالنسبة لبعض المستوردين،
          حتى إذا لم تتغير أسعار تلك السلع
          بالدولار.
        </Paragraph>

        <Paragraph>
          وقد يدفع ارتفاع تكلفة الطاقة الشركات
          والمستهلكين إلى تخفيض الاستهلاك أو
          تأجيل بعض الأنشطة الإنتاجية، خصوصاً
          في الاقتصادات التي تعاني من ضعف
          عملاتها أو ارتفاع تكاليف التمويل.
        </Paragraph>

        <DollarImpactDiagram strong />

        <SubHeading>
          لماذا قد يكون تأثير الدولار القوي محدوداً؟
        </SubHeading>

        <Paragraph>
          لا تستطيع كثير من الصناعات وقطاعات
          النقل تخفيض استهلاك النفط بسرعة،
          لأن الوقود يمثل مدخلاً أساسياً
          في أنشطتها. ولذلك تختلف استجابة
          الطلب لتغير التكلفة بحسب الفترة
          الزمنية والبدائل المتاحة.
        </Paragraph>

        <Paragraph>
          وإذا تزامن ارتفاع الدولار مع نقص
          في المعروض النفطي أو زيادة قوية
          في الاستهلاك العالمي، فقد ترتفع
          أسعار النفط رغم قوة العملة الأمريكية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="weak-dollar"
        eyebrow="القوة الشرائية للسلع"
        title="كيف يؤثر انخفاض الدولار الأمريكي على أسعار النفط؟"
      >
        <Paragraph>
          قد يؤدي انخفاض الدولار إلى تحسين
          القدرة الشرائية للمستوردين الذين
          ارتفعت عملاتهم أمامه، مما يساعد
          على دعم الطلب على النفط في بعض
          الظروف.
        </Paragraph>

        <Paragraph>
          وقد يتزامن ضعف الدولار أيضاً مع
          تيسير السياسة النقدية وانخفاض
          تكاليف التمويل وتحسن توقعات النمو،
          وهي عوامل يمكن أن تدعم الاستهلاك
          والاستثمار والطلب على الطاقة.
        </Paragraph>

        <DollarImpactDiagram strong={false} />

        <Paragraph>
          ومع ذلك، قد يكون ضعف الدولار نتيجة
          تراجع توقعات النمو الأمريكي أو
          مخاوف اقتصادية تؤثر في الطلب
          العالمي على النفط. وفي هذه الحالة
          قد ينخفض الدولار والنفط معاً.
        </Paragraph>

        <Note
          title="سبب انخفاض الدولار أهم من الانخفاض نفسه"
          tone="blue"
        >
          يختلف أثر انخفاض الدولار الناتج عن
          تحسن آفاق النمو العالمي عن انخفاضه
          الناتج عن أزمة اقتصادية أو تدهور
          توقعات الطلب. لذلك ينبغي دراسة
          المحرك الأساسي للحركة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="dxy-oil"
        eyebrow="قياس قوة الدولار"
        title="العلاقة بين مؤشر الدولار DXY وأسعار النفط"
      >
        <Paragraph>
          يعد مؤشر الدولار الأمريكي{" "}
          <Strong>
            US Dollar Index – DXY
          </Strong>{" "}
          من أشهر المؤشرات المستخدمة لمتابعة
          قوة الدولار أمام سلة تتكون من ست
          عملات رئيسية، وهي اليورو والين
          الياباني والجنيه الإسترليني والدولار
          الكندي والكرونة السويدية والفرنك
          السويسري.
        </Paragraph>

        <Paragraph>
          ويساعد المؤشر على دراسة حركة الدولار
          بصورة أوسع من مراقبة زوج عملات
          واحد، ولذلك يستخدمه محللو أسواق
          السلع عند دراسة النفط والذهب
          والمعادن.
        </Paragraph>

        <Panel
          title="المكونات والأوزان المرجعية لمؤشر DXY"
          icon={<BarChart3 size={22} />}
        >
          <DataTable
            headers={[
              "العملة",
              "الرمز",
              "الوزن",
            ]}
            rows={[
              [
                "اليورو",
                "EUR",
                <NumberText>57.6%</NumberText>,
              ],
              [
                "الين الياباني",
                "JPY",
                <NumberText>13.6%</NumberText>,
              ],
              [
                "الجنيه الإسترليني",
                "GBP",
                <NumberText>11.9%</NumberText>,
              ],
              [
                "الدولار الكندي",
                "CAD",
                <NumberText>9.1%</NumberText>,
              ],
              [
                "الكرونة السويدية",
                "SEK",
                <NumberText>4.2%</NumberText>,
              ],
              [
                "الفرنك السويسري",
                "CHF",
                <NumberText>3.6%</NumberText>,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          هل يعكس DXY قوة الدولار أمام جميع الدول المستوردة للنفط؟
        </SubHeading>

        <Paragraph>
          لا، فالمؤشر لا يتضمن عملات جميع
          الاقتصادات الكبرى المستهلكة للنفط،
          كما أن اليورو يشكل الحصة الأكبر
          من تركيبته.
        </Paragraph>

        <Paragraph>
          ولذلك قد يرتفع DXY نتيجة ضعف
          الاقتصاد الأوروبي، دون أن ترتفع
          قيمة الدولار بالنسبة لجميع العملات
          الأخرى بالنسبة نفسها.
        </Paragraph>

        <Paragraph>
          وتساعد متابعة{" "}
          <ArticleLink href={LINKS.eurusd}>
            حركة اليورو مقابل الدولار
          </ArticleLink>{" "}
          على فهم جزء مهم من محركات المؤشر،
          إلى جانب دراسة أسعار الصرف الفعلية
          في الاقتصادات المستهلكة للطاقة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="inverse-relationship"
        eyebrow="الارتباط بين الأسواق المالية"
        title="هل العلاقة بين النفط والدولار عكسية دائماً؟"
      >
        <Paragraph>
          على الرغم من انتشار مفهوم العلاقة
          العكسية بين النفط والدولار،
          فإن البيانات التاريخية لا تدعم
          اعتبارها علاقة ثابتة في جميع
          الفترات.
        </Paragraph>

        <Paragraph>
          فقد أشار البنك المركزي الأوروبي
          في دراسة منشورة عام 2024 إلى
          أن الارتباط أصبح سلبياً بصورة
          أوضح خلال الفترة التالية للأزمة
          المالية العالمية، بينما شهدت
          السنوات اللاحقة فترات من الارتفاع
          المتزامن في النفط والدولار.
        </Paragraph>

        <RelationshipCharts />

        <SubHeading>
          كيفية قياس الارتباط بين النفط والدولار
        </SubHeading>

        <Paragraph>
          يمكن استخدام معامل الارتباط
          Correlation Coefficient لدراسة
          اتجاه وقوة العلاقة الإحصائية بين
          تغيرات أسعار النفط وتغيرات الدولار
          خلال فترة زمنية محددة.
        </Paragraph>

        <CorrelationScale />

        <Paragraph>
          وعند دراسة العلاقة بين الأصلين،
          من المهم مقارنة التغيرات النسبية
          في الأسعار خلال الفترات نفسها،
          وليس الاكتفاء بمقارنة مستويات
          الأسعار أو شكل الخطوط على الرسم
          البياني.
        </Paragraph>

        <Paragraph>
          كما يمكن استخدام الارتباط المتحرك
          Rolling Correlation لمراقبة تغير
          العلاقة عبر الزمن، إذ قد تختلف
          قراءة الارتباط خلال شهر واحد
          بصورة كبيرة عن قراءته خلال
          سنة كاملة.
        </Paragraph>

        <Note
          title="الارتباط لا يعني السببية"
          tone="amber"
        >
          قد ينخفض النفط ويرتفع الدولار
          نتيجة عامل اقتصادي ثالث، مثل
          تراجع شهية المخاطرة أو توقعات
          الركود العالمي، دون أن تكون
          حركة أحدهما السبب المباشر
          والكامل لحركة الآخر.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="historical-examples"
        eyebrow="دراسة تاريخية للأسواق"
        title="أمثلة تاريخية على العلاقة بين النفط والدولار"
      >
        <SubHeading>
          الأزمة المالية العالمية 2008–2009
        </SubHeading>

        <Paragraph>
          أدى تدهور النشاط الاقتصادي العالمي
          خلال الأزمة المالية إلى تراجع
          توقعات الطلب على الطاقة، بالتزامن
          مع ارتفاع الطلب على الدولار
          والسيولة والأصول التي ينظر إليها
          المستثمرون باعتبارها أكثر أماناً.
        </Paragraph>

        <Paragraph>
          وتوضح هذه الفترة كيف يمكن لعوامل
          المخاطر والنمو أن تدفع النفط
          والدولار في اتجاهين متعاكسين،
          دون أن يكون سعر الصرف وحده
          المسؤول عن تحركات النفط.
        </Paragraph>

        <SubHeading>
          ارتفاع النفط والدولار خلال 2021–2022
        </SubHeading>

        <Paragraph>
          مع تعافي الاقتصاد العالمي من
          تداعيات الجائحة، ثم ظهور اضطرابات
          كبيرة في إمدادات الطاقة خلال
          عام 2022، ارتفعت أسعار النفط
          بالتزامن مع قوة الدولار الأمريكي
          خلال أجزاء من تلك الفترة.
        </Paragraph>

        <Paragraph>
          وأوضحت إدارة معلومات الطاقة الأمريكية
          في تقرير نشرته بتاريخ 17 مايو 2022
          أن ارتفاع خام برنت منذ 1 يونيو 2021
          بلغ نحو 59% عند قياسه بالدولار،
          مقابل 86% عند قياسه باليورو.
        </Paragraph>

        <HistoricalComparison />

        <Paragraph>
          توضح هذه الأرقام أن ارتفاع السعر
          المرجعي للنفط قد يتضاعف أثره
          على بعض الاقتصادات المستوردة
          عندما ترتفع قيمة الدولار مقابل
          عملاتها المحلية في الوقت نفسه.
        </Paragraph>

        <Panel
          title="مقارنة طبيعة المحركات التاريخية"
          icon={<Activity size={22} />}
        >
          <DataTable
            headers={[
              "الفترة",
              "المحرك الاقتصادي",
              "طبيعة العلاقة",
            ]}
            rows={[
              [
                "الأزمة المالية العالمية",
                "ضعف الطلب والنفور من المخاطر",
                "عكسية خلال فترات من الأزمة",
              ],
              [
                "2021–2022",
                "تعافي الطلب واضطرابات الإمدادات وقوة الدولار",
                "ارتفاع متزامن خلال أجزاء من الفترة",
              ],
            ]}
          />
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="shale-oil"
        eyebrow="التحولات الهيكلية في الاقتصاد الأمريكي"
        title="كيف غيّر النفط الصخري الأمريكي العلاقة بين النفط والدولار؟"
      >
        <Paragraph>
          شهد قطاع الطاقة الأمريكي تغيرات
          كبيرة نتيجة تطور تقنيات استخراج
          النفط الصخري Shale Oil، مما
          ساهم في زيادة الإنتاج المحلي
          والصادرات وتقليل الاعتماد النسبي
          على الواردات النفطية.
        </Paragraph>

        <Paragraph>
          وفي الفترات التي كانت تعتمد
          فيها الولايات المتحدة بصورة
          أكبر على استيراد النفط، كان
          ارتفاع أسعار الطاقة يمثل عبئاً
          إضافياً على فاتورة الاستيراد.
        </Paragraph>

        <Paragraph>
          أما مع توسع قطاع الإنتاج المحلي،
          فقد أصبحت بعض الشركات والقطاعات
          الأمريكية تستفيد بصورة أكبر من
          ارتفاع أسعار النفط، خصوصاً
          شركات الإنتاج والتصدير والخدمات
          المرتبطة بالطاقة.
        </Paragraph>

        <Panel
          title="تغير الأثر الاقتصادي المحتمل لارتفاع النفط"
          icon={<Droplets size={22} />}
        >
          <DataTable
            headers={[
              "العامل",
              "اقتصاد أكثر اعتماداً على الاستيراد",
              "اقتصاد بقطاع إنتاج وتصدير أكبر",
            ]}
            rows={[
              [
                "فاتورة الاستيراد",
                "ارتفاع التكلفة",
                "استمرار التأثر مع تغير حجم التعرض",
              ],
              [
                "شركات الطاقة",
                "استفادة المنتجين المحليين",
                "استفادة محتملة على نطاق أوسع",
              ],
              [
                "المستهلكون",
                "ارتفاع تكلفة الوقود والطاقة",
                "استمرار التعرض لارتفاع تكلفة الطاقة",
              ],
              [
                "الأثر على الدولار",
                "يعتمد على ظروف الاقتصاد",
                "يعتمد على موازنة الآثار المختلفة",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          ومن المهم التمييز بين صافي تجارة
          النفط الخام وحده وصافي تجارة
          النفط والمنتجات البترولية مجتمعة.
          فقد تكون الولايات المتحدة مصدراً
          صافياً عند احتساب المنتجات
          البترولية، مع استمرار استيراد
          كميات من النفط الخام.
        </Paragraph>

        <Note
          title="النفط الصخري لا يلغي العلاقة العكسية"
          tone="blue"
        >
          تشير دراسة البنك المركزي الأوروبي
          إلى أن توسع الإنتاج الأمريكي لا
          يكفي وحده لإثبات تحول دائم
          في العلاقة نحو الارتباط الطردي.
          وتظل طبيعة الصدمات الاقتصادية
          عنصراً أساسياً في تفسير الحركة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="interest-rates"
        eyebrow="السياسة النقدية الأمريكية"
        title="تأثير أسعار الفائدة الأمريكية على النفط والدولار"
      >
        <Paragraph>
          تؤثر قرارات الاحتياطي الفيدرالي
          الأمريكي في أسواق العملات والسلع
          من خلال تكاليف الاقتراض والعوائد
          المالية وتوقعات النشاط الاقتصادي.
        </Paragraph>

        <Paragraph>
          فعند ارتفاع أسعار الفائدة الأمريكية
          مقارنة بأسعار الفائدة في الاقتصادات
          الأخرى، قد تزداد جاذبية بعض
          الأصول المقومة بالدولار، مما
          يمكن أن يدعم قيمة العملة الأمريكية.
        </Paragraph>

        <InterestRateChannels />

        <SubHeading>
          هل خفض الفائدة يؤدي دائماً إلى ارتفاع النفط؟
        </SubHeading>

        <Paragraph>
          لا تعتمد استجابة النفط على قرار
          خفض الفائدة وحده، بل على الأسباب
          التي دفعت البنك المركزي إلى اتخاذ
          القرار.
        </Paragraph>

        <Paragraph>
          فإذا جاء خفض الفائدة مع انخفاض
          التضخم واستمرار نمو الاقتصاد،
          فقد تتحسن توقعات الطلب على الطاقة.
          أما إذا كان الخفض استجابة لركود
          اقتصادي حاد، فقد تظل أسعار النفط
          تحت الضغط رغم انخفاض الفائدة.
        </Paragraph>

        <Panel
          title="العلاقة المحتملة بين السياسة النقدية والنفط"
          icon={<Landmark size={22} />}
        >
          <DataTable
            headers={[
              "القرار",
              "التأثير المحتمل على الدولار",
              "التأثير المحتمل على النفط",
            ]}
            rows={[
              [
                "رفع الفائدة",
                <Direction
                  direction="up"
                  label="دعم محتمل"
                />,
                <Direction
                  direction="down"
                  label="ضغط محتمل"
                />,
              ],
              [
                "خفض الفائدة",
                <Direction
                  direction="down"
                  label="ضغط محتمل"
                />,
                <Direction
                  direction="up"
                  label="دعم محتمل"
                />,
              ],
              [
                "تثبيت الفائدة",
                "بحسب التوقعات",
                "بحسب النمو والطلب",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وقد تتحرك الأسواق قبل صدور القرار
          بسبب توقعات المستثمرين، ولذلك
          لا تعتمد الاستجابة دائماً على
          اتجاه القرار، وإنما على مدى
          اختلافه عن التوقعات السابقة.
        </Paragraph>

        <Paragraph>
          ويمكن متابعة اجتماعات الاحتياطي
          الفيدرالي وبيانات التضخم والنمو
          والوظائف من خلال{" "}
          <ArticleLink href={LINKS.economicCalendar}>
            التقويم الاقتصادي
          </ArticleLink>{" "}
          على بروكر العرب.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="inflation"
        eyebrow="أسعار الطاقة والتضخم"
        title="كيف يؤثر ارتفاع أسعار النفط على التضخم والدولار؟"
      >
        <Paragraph>
          يشكل النفط ومشتقاته جزءاً مهماً
          من تكاليف الطاقة والنقل والإنتاج،
          ولذلك يمكن أن يؤدي ارتفاع أسعاره
          إلى زيادة بعض تكاليف السلع
          والخدمات.
        </Paragraph>

        <Paragraph>
          وقد يظهر الأثر بصورة مباشرة
          في أسعار الوقود، أو بصورة
          غير مباشرة من خلال ارتفاع
          تكاليف الشحن والإنتاج وتوزيع
          المنتجات.
        </Paragraph>

        <Panel
          title="انتقال ارتفاع أسعار النفط إلى الاقتصاد"
          icon={<TrendingUp size={22} />}
        >
          <div className="space-y-2.5">
            {[
              "ارتفاع أسعار النفط الخام",
              "ارتفاع بعض تكاليف الطاقة والنقل",
              "ضغوط محتملة على أسعار السلع والخدمات",
              "تغير توقعات التضخم والسياسة النقدية",
            ].map((item, index) => (
              <div key={item}>
                <div className="rounded-xl border border-slate-200 bg-white px-3 py-3.5 text-center text-[13px] font-black leading-7 text-[#102747] sm:text-[15px]">
                  {item}
                </div>

                {index !== 3 && (
                  <div className="flex justify-center pt-2.5 text-[#bd9132]">
                    <ArrowDown size={20} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          وإذا أدى ارتفاع أسعار النفط إلى
          زيادة توقعات التضخم الأمريكي،
          فقد يغير المستثمرون تقديراتهم
          لمسار الفائدة، مما يمكن أن
          يؤثر في الدولار وعوائد السندات.
        </Paragraph>

        <Paragraph>
          لكن صدمة الطاقة قد تؤدي أيضاً
          إلى تراجع القوة الشرائية
          وإضعاف النمو. وفي هذه الحالة
          تصبح استجابة الدولار مرتبطة
          بكيفية تقييم الأسواق للموازنة
          بين مخاطر التضخم والنمو.
        </Paragraph>

        <Paragraph>
          وتعد دراسة هذه التفاعلات من أهم
          تطبيقات{" "}
          <ArticleLink href={LINKS.fundamentalAnalysis}>
            التحليل الأساسي في الأسواق المالية
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="geopolitical-risk"
        eyebrow="الأزمات والمخاطر العالمية"
        title="تأثير الأزمات الجيوسياسية والركود على النفط والدولار"
      >
        <Paragraph>
          قد تؤدي الأزمات الجيوسياسية
          إلى اضطرابات في إنتاج النفط
          أو نقله أو تصديره، مما يرفع
          مخاوف السوق بشأن توافر الإمدادات.
        </Paragraph>

        <Paragraph>
          وفي الوقت نفسه، قد يرتفع الطلب
          على الدولار الأمريكي نتيجة
          حاجة المستثمرين والمؤسسات
          إلى السيولة أو الأصول التي
          ينظر إليها باعتبارها ملاذاً
          نسبياً خلال الأزمات.
        </Paragraph>

        <Paragraph>
          ويفسر ذلك بعض الحالات التي
          ترتفع فيها أسعار النفط والدولار
          معاً، رغم العلاقة العكسية
          المتداولة بينهما.
        </Paragraph>

        <Panel
          title="الفرق بين صدمات العرض وصدمات الطلب"
          icon={<Globe2 size={22} />}
        >
          <DataTable
            headers={[
              "نوع الصدمة",
              "الأثر المحتمل على النفط",
              "الأثر المحتمل على الدولار",
            ]}
            rows={[
              [
                "اضطراب الإمدادات",
                <Direction direction="up" />,
                "يتوقف على المخاطر والسياسة النقدية",
              ],
              [
                "ضعف الطلب العالمي",
                <Direction direction="down" />,
                "قد يستفيد من النفور من المخاطر",
              ],
              [
                "تحسن النمو العالمي",
                <Direction direction="up" />,
                "قد يضعف مع تحسن شهية المخاطرة",
              ],
              [
                "ركود أمريكي حاد",
                "ضغط محتمل على الطلب",
                "يعتمد على الفائدة والطلب على السيولة",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وتوفر متابعة{" "}
          <ArticleLink href={LINKS.vix}>
            مؤشر الخوف VIX
          </ArticleLink>{" "}
          سياقاً إضافياً لفهم تغير توقعات
          تقلبات أسواق الأسهم ومستويات
          النفور من المخاطر، لكنه لا يقيس
          اضطرابات النفط أو مخاطر الطاقة
          بصورة مباشرة.
        </Paragraph>

        <Paragraph>
          وقد تمتد اضطرابات أسواق النفط
          إلى أسواق الطاقة الأخرى،
          إلا أن{" "}
          <ArticleLink href={LINKS.naturalGas}>
            العوامل المؤثرة على أسعار الغاز الطبيعي
          </ArticleLink>{" "}
          تختلف جزئياً بسبب طبيعة الإنتاج
          والتخزين والنقل والأسواق الإقليمية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="canadian-dollar"
        eyebrow="العملات المرتبطة بالسلع"
        title="العلاقة بين أسعار النفط والدولار الكندي USD/CAD"
      >
        <Paragraph>
          لا يقتصر تأثير النفط على الدولار
          الأمريكي، إذ ترتبط بعض العملات
          باقتصادات تمتلك قطاعات مهمة
          لإنتاج وتصدير السلع والطاقة.
        </Paragraph>

        <Paragraph>
          ومن أبرز هذه العملات الدولار
          الكندي CAD، نظراً إلى أهمية
          قطاع النفط والطاقة في صادرات
          الاقتصاد الكندي.
        </Paragraph>

        <Paragraph>
          وقد يؤدي ارتفاع أسعار النفط
          إلى تحسن إيرادات الصادرات
          وبعض المؤشرات الاقتصادية
          الكندية، مما يمكن أن يوفر
          دعماً للدولار الكندي.
        </Paragraph>

        <Panel
          title="العلاقة التقليدية المحتملة بين النفط وزوج USD/CAD"
          icon={<Activity size={22} />}
          footnote="السيناريو يفترض ثبات العوامل الاقتصادية الأخرى، ولا يمثل إشارة تداول مؤكدة."
        >
          <DataTable
            headers={[
              "حركة النفط",
              "الدولار الكندي",
              "زوج USD/CAD",
            ]}
            rows={[
              [
                <Direction direction="up" />,
                <Direction
                  direction="up"
                  label="قوة محتملة"
                />,
                <Direction
                  direction="down"
                  label="انخفاض محتمل"
                />,
              ],
              [
                <Direction direction="down" />,
                <Direction
                  direction="down"
                  label="ضعف محتمل"
                />,
                <Direction
                  direction="up"
                  label="ارتفاع محتمل"
                />,
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          لماذا قد يرتفع USD/CAD رغم ارتفاع النفط؟
        </SubHeading>

        <Paragraph>
          يتأثر الزوج أيضاً بفارق أسعار
          الفائدة بين الولايات المتحدة
          وكندا، وبيانات التضخم والوظائف
          وتوقعات النمو وتدفقات رؤوس الأموال.
        </Paragraph>

        <Paragraph>
          فإذا ارتفع النفط بالتزامن مع
          زيادة قوية في الطلب على الدولار
          الأمريكي، فقد يرتفع زوج USD/CAD
          رغم تحسن ظروف قطاع الطاقة
          الكندي.
        </Paragraph>

        <Note
          title="DXY يختلف عن USD/CAD"
          tone="blue"
        >
          يقيس مؤشر DXY الدولار أمام
          سلة من العملات، بينما يقارن
          زوج USD/CAD بين العملتين
          الأمريكية والكندية تحديداً.
          ولذلك لا يجوز اعتبار العلاقة
          بين النفط والزوج مساوية
          لعلاقته بمؤشر الدولار.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="arab-economies"
        eyebrow="أسواق الشرق الأوسط"
        title="تأثير العلاقة بين النفط والدولار على الاقتصادات العربية"
      >
        <Paragraph>
          تختلف آثار تحركات النفط والدولار
          على الاقتصادات العربية بحسب
          طبيعة كل اقتصاد، وما إذا كان
          مصدراً صافياً للطاقة أو مستورداً
          لها، إضافة إلى نظام سعر صرف
          العملة المحلية.
        </Paragraph>

        <SubHeading>
          الدول العربية المصدرة للنفط
        </SubHeading>

        <Paragraph>
          يمكن أن يؤدي ارتفاع أسعار
          النفط إلى زيادة إيرادات الصادرات
          الحكومية والخارجية، لكن الأثر
          النهائي يعتمد على حجم الإنتاج
          والصادرات وتكاليف الاستيراد
          والإنفاق العام والالتزامات
          المالية.
        </Paragraph>

        <SubHeading>
          الدول العربية المستوردة للنفط
        </SubHeading>

        <Paragraph>
          قد تواجه الدول المستوردة ضغوطاً
          إضافية عندما ترتفع أسعار النفط
          بالتزامن مع ارتفاع الدولار
          أمام عملاتها، نتيجة ارتفاع
          تكلفة الطاقة وتزايد احتياجات
          التمويل بالعملات الأجنبية.
        </Paragraph>

        <Panel
          title="أنظمة أسعار الصرف في دول مجلس التعاون الخليجي"
          icon={<Globe2 size={22} />}
        >
          <DataTable
            headers={[
              "الدولة",
              "العملة",
              "نظام سعر الصرف",
            ]}
            rows={[
              [
                "السعودية",
                "الريال السعودي",
                "ربط بالدولار",
              ],
              [
                "الإمارات",
                "الدرهم الإماراتي",
                "ربط بالدولار",
              ],
              [
                "قطر",
                "الريال القطري",
                "ربط بالدولار",
              ],
              [
                "البحرين",
                "الدينار البحريني",
                "ربط بالدولار",
              ],
              [
                "عمان",
                "الريال العماني",
                "ربط بالدولار",
              ],
              [
                "الكويت",
                "الدينار الكويتي",
                "ربط بسلة عملات",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وفي الاقتصادات التي ترتبط
          عملاتها بالدولار، يظل أثر
          تغير سعر الصرف الثنائي مع
          الدولار محدوداً عادةً ما دام
          نظام الربط قائماً.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد تتأثر هذه الاقتصادات
          بتحركات الدولار أمام العملات
          الأخرى، وبالسياسة النقدية
          الأمريكية، وأسعار الواردات
          والتغيرات في الطلب العالمي
          على النفط.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="currency-calculation"
        eyebrow="مثال حسابي عملي"
        title="كيف تتغير تكلفة النفط بسبب سعر صرف الدولار؟"
      >
        <Paragraph>
          لفهم الأثر المباشر لقيمة الدولار،
          يمكن الفصل بين سعر النفط المقوم
          بالدولار وتكلفة شرائه باستخدام
          عملة محلية أخرى.
        </Paragraph>

        <Paragraph>
          فإذا كان سعر البرميل 80 دولاراً،
          فإن تكلفة شرائه بالعملة المحلية
          تعتمد على عدد وحدات تلك العملة
          المطلوبة للحصول على الدولار
          الواحد.
        </Paragraph>

        <CurrencyCalculation />

        <SubHeading>
          ماذا يحدث إذا ارتفع النفط والدولار معاً؟
        </SubHeading>

        <Paragraph>
          لنفترض أن سعر برميل النفط
          ارتفع من 80 إلى 88 دولاراً،
          بينما ارتفع سعر الدولار من
          10 إلى 11 وحدة من العملة
          المحلية.
        </Paragraph>

        <Panel
          title="الأثر المركب لارتفاع النفط والدولار"
          icon={<Calculator size={22} />}
        >
          <DataTable
            headers={[
              "العنصر",
              "قبل الارتفاع",
              "بعد الارتفاع",
            ]}
            rows={[
              [
                "سعر النفط",

                <NumberText>$80</NumberText>,

                <NumberText>$88</NumberText>,
              ],
              [
                "سعر الصرف",

                <NumberText>10</NumberText>,

                <NumberText>11</NumberText>,
              ],
              [
                "التكلفة بالعملة المحلية",

                <NumberText>800</NumberText>,

                <NumberText color="red">
                  968
                </NumberText>,
              ],
            ]}
          />

          <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-4 text-center sm:p-6">
            <div
              dir="ltr"
              className="text-3xl font-black text-red-600 sm:text-4xl"
            >
              +21%
            </div>

            <div className="mt-2 text-[12px] font-bold leading-6 text-red-700 sm:text-[15px]">
              إجمالي ارتفاع تكلفة البرميل
              بالعملة المحلية
            </div>
          </div>
        </Panel>

        <Paragraph>
          يوضح المثال أن ارتفاع سعر النفط
          بنسبة 10% وارتفاع الدولار بنسبة
          10% يؤديان إلى ارتفاع التكلفة
          بالعملة المحلية بنسبة 21%،
          وليس 20%، نتيجة الأثر المركب
          للتغيرين.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="market-scenarios"
        eyebrow="تحليل السيناريوهات الاقتصادية"
        title="متى يرتفع النفط والدولار معاً ومتى يتحركان بشكل عكسي؟"
      >
        <Paragraph>
          يمكن تقسيم حركة النفط والدولار
          إلى أربعة سيناريوهات أساسية.
          ويساعد تحديد السيناريو والمحرك
          الاقتصادي وراءه على فهم طبيعة
          العلاقة خلال الفترة التي تتم
          دراستها.
        </Paragraph>

        <MarketScenarios />

        <Paragraph>
          ولا يكفي تصنيف حركة الأصلين
          على أنها طردية أو عكسية.
          فقد تنتج الحركة نفسها عن
          صدمات مختلفة، مما يؤدي إلى
          اختلاف آثارها الاقتصادية
          ومدى استمرارها.
        </Paragraph>

        <Paragraph>
          فعلى سبيل المثال، يختلف ارتفاع
          النفط نتيجة نمو الطلب العالمي
          عن ارتفاعه بسبب نقص الإمدادات،
          حتى وإن كانت النتيجة السعرية
          في الحالتين متشابهة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="market-analysis"
        eyebrow="تطبيقات التحليل الاقتصادي"
        title="كيفية استخدام العلاقة بين النفط والدولار في تحليل الأسواق"
      >
        <Paragraph>
          يمكن أن تشكل العلاقة بين النفط
          والدولار جزءاً من إطار تحليل
          الأسواق المتعددة Intermarket
          Analysis، الذي يقوم على دراسة
          التفاعلات بين العملات والسلع
          والأسهم والسندات.
        </Paragraph>

        <Paragraph>
          ولا يهدف هذا النوع من التحليل
          إلى استخدام حركة أحد الأصول
          باعتبارها إشارة تلقائية لتحرك
          أصل آخر، وإنما إلى بناء فهم
          أكثر شمولاً للظروف الاقتصادية
          المحيطة بالأسواق.
        </Paragraph>

        <AnalysisChecklist />

        <SubHeading>
          أهم البيانات الاقتصادية المرتبطة بالنفط والدولار
        </SubHeading>

        <Panel
          title="البيانات والأحداث التي تستحق المتابعة"
          icon={<BarChart3 size={22} />}
        >
          <DataTable
            headers={[
              "البيانات أو الحدث",
              "الأهمية التحليلية",
            ]}
            rows={[
              [
                "قرارات الفيدرالي",
                "توقعات الفائدة وقوة الدولار وتكاليف التمويل.",
              ],
              [
                "التضخم CPI وPCE",
                "تغير توقعات الأسعار والسياسة النقدية.",
              ],
              [
                "الناتج المحلي GDP",
                "تقييم قوة النمو والطلب الاقتصادي.",
              ],
              [
                "مؤشرات مديري المشتريات PMI",
                "متابعة النشاط الصناعي والخدمي.",
              ],
              [
                "مخزونات النفط الأمريكية",
                "دراسة التغيرات في توازن العرض والطلب.",
              ],
              [
                "قرارات أوبك+",
                "متابعة التغيرات المحتملة في الإمدادات النفطية.",
              ],
              [
                "الأحداث الجيوسياسية",
                "تقييم مخاطر الإمدادات وتغير شهية المخاطرة.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          ومن البيانات المهمة في تحليل
          أسواق النفط تقرير المخزونات
          الأمريكية، الذي يختلف تأثيره
          عن تأثير حركة الدولار.
          وقد شرحنا آلية قراءة هذه
          البيانات بالتفصيل في مقالة{" "}
          <ArticleLink href={LINKS.oilInventories}>
            تأثير مخزونات النفط الأمريكية على الأسعار
          </ArticleLink>.
        </Paragraph>

        <SubHeading>
          الجمع بين التحليل الأساسي والفني
        </SubHeading>

        <Paragraph>
          يساعد التحليل الأساسي على
          تفسير المحركات الاقتصادية،
          بينما يوفر{" "}
          <ArticleLink href={LINKS.technicalAnalysis}>
            التحليل الفني
          </ArticleLink>{" "}
          أدوات لدراسة حركة السعر
          والاتجاهات والتقلبات الفعلية
          في السوق.
        </Paragraph>

        <Paragraph>
          كما يمثل فهم{" "}
          <ArticleLink href={LINKS.riskManagement}>
            إدارة المخاطر ورأس المال
          </ArticleLink>{" "}
          جانباً مهماً عند دراسة التعرض
          لعدة أصول مالية مرتبطة
          بمحركات اقتصادية مشتركة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 18
      ===================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="حدود العلاقة الإحصائية"
        title="الأخطاء الشائعة عند تحليل العلاقة بين النفط والدولار"
      >
        <Panel
          title="أخطاء ينبغي تجنبها عند دراسة النفط والعملات"
          icon={<AlertTriangle size={22} />}
        >
          <DataTable
            headers={[
              "الخطأ",
              "التفسير الصحيح",
            ]}
            rows={[
              [
                "اعتبار العلاقة العكسية ثابتة",
                "يمكن أن يتغير الارتباط حسب الظروف الاقتصادية.",
              ],
              [
                "تجاهل العرض والطلب",
                "تمتلك أسواق النفط محركات سعرية مستقلة عن الدولار.",
              ],
              [
                "الخلط بين DXY وUSD/CAD",
                "يقيس كل منهما علاقة مختلفة بين العملات.",
              ],
              [
                "مقارنة مستويات الأسعار فقط",
                "يفضل استخدام التغيرات النسبية ضمن إطار زمني موحد.",
              ],
              [
                "تجاهل العملة المحلية",
                "قد تختلف تكلفة النفط بالعملة المحلية عن تغير سعره بالدولار.",
              ],
              [
                "اعتبار الارتباط دليلاً على السببية",
                "قد يتحرك الأصلان نتيجة عوامل اقتصادية مشتركة.",
              ],
              [
                "الاعتماد على فترة تاريخية واحدة",
                "تتغير العلاقات الإحصائية عبر الزمن.",
              ],
              [
                "تجاهل تكاليف التداول والمخاطر",
                "قد تؤثر التقلبات والرافعة والتكاليف في النتائج الفعلية.",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وتزداد أهمية إدارة المخاطر
          عند تداول النفط خلال الأخبار
          الاقتصادية، إذ قد تتسع فروق
          الأسعار ويحدث{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>{" "}
          خلال التحركات السريعة،
          خصوصاً عند استخدام{" "}
          <ArticleLink href={LINKS.leverage}>
            الرافعة المالية المرتفعة
          </ArticleLink>.
        </Paragraph>

        <Note
          title="مخاطر الارتباط بين المراكز المالية"
          tone="amber"
        >
          قد يؤدي فتح مراكز في النفط
          والعملات في الوقت نفسه إلى
          زيادة التعرض لمحرك اقتصادي
          مشترك دون أن يكون ذلك واضحاً
          عند تقييم كل مركز بصورة منفصلة.
          كما يمكن أن يؤدي تغير الارتباط
          إلى إضعاف فعالية التحوط.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 19
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة حول النفط والعملات"
        title="الأسئلة الشائعة حول العلاقة بين النفط والدولار"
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

        <SourcesPanel />

        <Panel
          title="خلاصة العلاقة بين أسعار النفط والدولار الأمريكي"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-[13px] leading-8 text-slate-700 sm:p-6 sm:text-[15px]">
            <p className="!m-0">
              ترتبط أسعار النفط والدولار
              الأمريكي من خلال دور الدولار
              في تسعير النفط والتمويل
              والتجارة الدولية، مما يجعل
              تحركات أسعار الصرف مؤثرة
              في التكلفة الفعلية للطاقة
              بالنسبة للمستوردين.
            </p>

            <p className="!m-0">
              وقد يؤدي ارتفاع الدولار إلى
              الضغط على أسعار النفط، كما
              قد يدعم انخفاضه أسعار الطاقة،
              إلا أن هذه العلاقة لا تمثل
              قاعدة ثابتة يمكن تطبيقها
              على جميع الظروف الاقتصادية.
            </p>

            <p className="!m-0">
              وتتأثر العلاقة بالسياسة
              النقدية والتضخم والنمو العالمي
              واضطرابات الإمدادات وتغير
              طبيعة قطاع الطاقة الأمريكي
              وشهية المخاطرة في الأسواق.
            </p>

            <p className="!m-0">
              ولذلك يتطلب تحليل أسعار
              النفط والدولار دراسة المحركات
              الاقتصادية للأصلين بصورة
              متكاملة، بدلاً من الاعتماد
              على الارتباط التاريخي وحده
              لتوقع الحركة المستقبلية.
            </p>
          </div>
        </Panel>

        <Note
          title="تنبيه بشأن مخاطر التداول"
          tone="amber"
        >
          يقدم بروكر العرب محتوى معلوماتياً
          وتعليمياً حول الأسواق المالية
          والاقتصاد، ولا يقدم توصيات
          استثمارية شخصية أو ضمانات
          بشأن تحركات الأسعار المستقبلية.

          الرسوم البيانية والأمثلة الحسابية
          التوضيحية الواردة في المقالة
          افتراضية، باستثناء البيانات
          التاريخية المنسوبة صراحة إلى
          المصادر الرسمية.

          ينطوي تداول النفط والعملات
          وعقود الفروقات باستخدام الرافعة
          المالية على مخاطر مرتفعة قد
          تؤدي إلى خسارة رأس المال.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}