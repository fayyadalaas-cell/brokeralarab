import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowUpLeft,
  BarChart3,
  BookOpen,
  Building2,
  Calculator,
  CalendarDays,
  ChartCandlestick,
  CheckCircle2,
  Clock3,
  DollarSign,
  ExternalLink,
  Globe2,
  Landmark,
  Layers3,
  Percent,
  Scale,
  ShieldCheck,
  Star,
  Target,
  TrendingDown,
  TrendingUp,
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

const SLUG = "what-is-fundamental-analysis";
const CATEGORY = "تعلم التداول";
const CATEGORY_HREF = "/learn-trading";
const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "ما هو التحليل الأساسي في الأسواق المالية؟",

  seoTitle: "ما هو التحليل الأساسي في الأسواق المالية؟",

  shortTitle: "التحليل الأساسي",

  description:
    "تعرف على التحليل الأساسي في الأسواق المالية وأهم المؤشرات الاقتصادية وأسعار الفائدة والتضخم، وكيفية قراءة الأخبار وتحليل الفوركس والذهب والأسهم مع أمثلة عملية.",

  subcategory: CATEGORY,
  articleType: "مقالة تعليمية في التحليل الأساسي",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-28",
  modified: "2026-12-28",

  heroAlt:
    "التحليل الأساسي للأسواق المالية باستخدام البيانات الاقتصادية وأسعار الفائدة والتضخم وتقارير أرباح الشركات",

  heroCaption:
    "يدرس التحليل الأساسي العوامل الاقتصادية والمالية والسياسية المؤثرة في تقييم الأصول وحركة الأسواق المالية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  learnTrading: "/learn-trading",

  technicalAnalysis: "/articles/what-is-technical-analysis",

  technicalScanner: "/technical-analysis",

  calendar: "/tools/economic-calendar",

  interestRates: "/interest-rates",

  fedRates: "/interest-rates/fed",

  marketHours: "/tools/market-hours",

  strategies: "/strategies",

  dxy: "/articles/us-dollar-index-dxy",

  inflationGold: "/articles/us-inflation-impact-on-gold",

  nfpGold: "/articles/us-jobs-report-impact-on-gold",

  fedGold: "/articles/gold-reaction-fed-decisions",

  treasuryGold: "/articles/us-treasury-yields-impact-on-gold",

  centralBankGold: "/articles/why-central-banks-buy-gold",

  opec: "/articles/how-opec-decisions-affect-oil-prices",

  dollarForecast: "/articles/us-dollar-forecast-2027",

  gold: "/articles/gold-trading-for-beginners",

  us30: "/articles/how-to-trade-us30",

  nasdaq: "/articles/nasdaq-100-trading-guide",

  sp500: "/articles/sp500-trading-guide",

  stocksVsCfds: "/articles/stocks-vs-cfds",

  gaps: "/articles/price-gaps-trading",

  slippage: "/articles/forex-slippage",

  spread: "/articles/fixed-vs-variable-spread",

  riskManagement: "/articles/forex-risk-money-management",

  leverage: "/articles/high-leverage-trading-risks",

  riskCalculator: "/tools/risk-calculator",

  lotCalculator: "/tools/lot-size-calculator",

  profitCalculator: "/tools/profit-calculator",

  economicArticles: "/articles/category/financial-markets-economy",

  exness: "/brokers/exness",
};

/* =========================================================
   OFFICIAL AND EDUCATIONAL REFERENCES
========================================================= */

const SOURCES = [
  {
    title: "الاحتياطي الفيدرالي الأمريكي – السياسة النقدية",
    url: "https://www.federalreserve.gov/aboutthefed/fedexplained/monetary-policy.htm",
  },
  {
    title: "BLS – مؤشر أسعار المستهلك CPI",
    url: "https://www.bls.gov/cpi/",
  },
  {
    title: "BLS – تقرير التوظيف الأمريكي",
    url: "https://www.bls.gov/news.release/empsit.htm",
  },
  {
    title: "BEA – الناتج المحلي الإجمالي GDP",
    url: "https://www.bea.gov/data/gdp/gross-domestic-product",
  },
  {
    title: "BEA – مؤشر أسعار نفقات الاستهلاك الشخصي PCE",
    url: "https://www.bea.gov/data/personal-consumption-expenditures-price-index",
  },
  {
    title: "SEC – دليل قراءة القوائم المالية",
    url: "https://www.sec.gov/reportspubs/investor-publications/investorpubsbegfinstmtguidehtm.html",
  },
  {
    title: "EIA – التقرير الأسبوعي لأسواق النفط",
    url: "https://www.eia.gov/petroleum/supply/weekly/index.php",
  },
  {
    title: "Saxo Bank – أساسيات التحليل الأساسي",
    url: "https://www.home.saxo/learn/guides/trading-strategies/how-and-when-to-use-fundamental-analysis",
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
    "التحليل الأساسي",
    "التحليل الاقتصادي",
    "المؤشرات الاقتصادية",
    "الأخبار الاقتصادية",
    "التقويم الاقتصادي",
    "السياسة النقدية",
    "أسعار الفائدة",
    "التضخم",
    "Fundamental Analysis",
    "Trading Education",
  ],

  keywords: [
    "ما هو التحليل الأساسي",
    "التحليل الأساسي في الأسواق المالية",
    "التحليل الأساسي في التداول",
    "التحليل الأساسي للفوركس",
    "التحليل الأساسي للأسهم",
    "التحليل الأساسي للذهب",
    "تعلم التحليل الأساسي",
    "التحليل الأساسي للمبتدئين",
    "أدوات التحليل الأساسي",
    "أنواع التحليل الأساسي",
    "أساسيات التحليل الأساسي",
    "كيفية قراءة الأخبار الاقتصادية",
    "كيفية تحليل الأخبار الاقتصادية",
    "المؤشرات الاقتصادية للفوركس",
    "التحليل الاقتصادي للأسواق المالية",
    "أسعار الفائدة والتداول",
    "تحليل التضخم",
    "الفرق بين التحليل الفني والأساسي",
    "التقويم الاقتصادي للفوركس",
    "تحليل القوائم المالية",
    "القيمة العادلة للأسهم",
    "Fundamental Analysis",
    "Forex Fundamental Analysis",
    "Economic Indicators",
    "Monetary Policy",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Fundamental Analysis",
    },
    {
      "@type": "Thing",
      name: "Economic Indicators",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "Interest Rates",
    },
    {
      "@type": "Thing",
      name: "Inflation",
    },
    {
      "@type": "Thing",
      name: "Financial Markets",
    },
    {
      "@type": "Thing",
      name: "Financial Statement Analysis",
    },
  ],

  sources: SOURCES,
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "definition",
    label: "ما هو التحليل الأساسي؟",
  },
  {
    id: "intrinsic-value",
    label: "القيمة العادلة للأصول المالية",
  },
  {
    id: "analysis-types",
    label: "أنواع التحليل الأساسي",
  },
  {
    id: "market-drivers",
    label: "العوامل المؤثرة في الأسواق",
  },
  {
    id: "monetary-policy",
    label: "السياسة النقدية وأسعار الفائدة",
  },
  {
    id: "economic-indicators",
    label: "أهم المؤشرات الاقتصادية",
  },
  {
    id: "economic-calendar",
    label: "كيفية قراءة التقويم الاقتصادي",
  },
  {
    id: "market-expectations",
    label: "توقعات الأسواق وتسعير الأخبار",
  },
  {
    id: "forex-analysis",
    label: "التحليل الأساسي للفوركس",
  },
  {
    id: "gold-analysis",
    label: "التحليل الأساسي للذهب",
  },
  {
    id: "oil-analysis",
    label: "التحليل الأساسي للنفط",
  },
  {
    id: "stock-analysis",
    label: "التحليل الأساسي للأسهم",
  },
  {
    id: "stock-valuation",
    label: "مؤشرات تقييم الشركات",
  },
  {
    id: "market-indices",
    label: "التحليل الأساسي للمؤشرات",
  },
  {
    id: "practical-examples",
    label: "أمثلة عملية على تحليل الأخبار",
  },
  {
    id: "technical-vs-fundamental",
    label: "التحليل الفني مقابل الأساسي",
  },
  {
    id: "advantages-limitations",
    label: "مميزات وعيوب التحليل الأساسي",
  },
  {
    id: "news-risk",
    label: "مخاطر التداول وقت الأخبار",
  },
  {
    id: "learning-path",
    label: "كيفية تعلم التحليل الأساسي",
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
    question: "ما هو التحليل الأساسي ببساطة؟",
    answer:
      "التحليل الأساسي هو دراسة العوامل الاقتصادية والمالية والسياسية التي تؤثر في قيمة الأصول المالية وحركة الأسواق، مثل أسعار الفائدة والتضخم والنمو الاقتصادي وأرباح الشركات والعرض والطلب.",
  },
  {
    question: "ما أهمية التحليل الأساسي في التداول؟",
    answer:
      "يساعد التحليل الأساسي على فهم الأسباب المحتملة لتحركات الأسواق وتغير توقعات المستثمرين، وتقييم الظروف الاقتصادية والمالية المؤثرة في العملات والأسهم والسلع والمؤشرات.",
  },
  {
    question: "ما أهم المؤشرات الاقتصادية في التحليل الأساسي؟",
    answer:
      "تشمل أهم المؤشرات أسعار الفائدة، ومؤشر أسعار المستهلك CPI، ومؤشر نفقات الاستهلاك الشخصي PCE، والناتج المحلي الإجمالي GDP، وتقرير الوظائف NFP، والبطالة ومؤشرات النشاط الاقتصادي.",
  },
  {
    question: "ما الفرق بين التحليل الأساسي والتحليل الفني؟",
    answer:
      "يدرس التحليل الأساسي العوامل الاقتصادية والمالية المؤثرة في قيمة الأصل، بينما يركز التحليل الفني على حركة السعر والرسوم البيانية والاتجاهات والمؤشرات الفنية.",
  },
  {
    question: "هل التحليل الأساسي أفضل من التحليل الفني؟",
    answer:
      "لا توجد أفضلية مطلقة لأحدهما، فهما يدرسان جوانب مختلفة من السوق. ويمكن الجمع بين التحليل الأساسي لفهم السياق الاقتصادي والتحليل الفني لدراسة حركة السعر.",
  },
  {
    question: "هل يمكن استخدام التحليل الأساسي في الفوركس؟",
    answer:
      "نعم، يعتمد التحليل الأساسي للفوركس على مقارنة الأوضاع الاقتصادية والسياسات النقدية وتوقعات أسعار الفائدة بين الاقتصادات التي تمثلها العملات المكونة لزوج العملات.",
  },
  {
    question: "كيف يؤثر رفع أسعار الفائدة على العملات؟",
    answer:
      "قد يؤدي ارتفاع الفائدة أو توقع ارتفاعها إلى تعزيز جاذبية العملة في بعض الظروف، لكن الاستجابة الفعلية تعتمد على توقعات السوق والسياسات النقدية المقارنة والتضخم والنمو والمخاطر.",
  },
  {
    question: "لماذا ينخفض السعر بعد صدور خبر اقتصادي إيجابي؟",
    answer:
      "قد يكون الخبر محسوباً مسبقاً في الأسعار، أو أقل من التوقعات، أو متزامناً مع بيانات أخرى سلبية. وتعتمد حركة السوق على الفرق بين المعلومات الجديدة وما توقعه المشاركون قبل صدورها.",
  },
  {
    question: "ما الفرق بين القراءة السابقة والمتوقعة والفعلية؟",
    answer:
      "القراءة السابقة هي قيمة المؤشر في الفترة الماضية، والمتوقعة هي تقديرات السوق قبل الإعلان، والفعلية هي القيمة الجديدة المعلنة. وقد تخضع القراءات السابقة للمراجعة.",
  },
  {
    question: "هل التحليل الأساسي يقتصر على الأخبار الاقتصادية؟",
    answer:
      "لا، فهو يشمل أيضاً السياسات النقدية والمالية والظروف الجيوسياسية والقوائم المالية للشركات والعرض والطلب والتقييمات المستقبلية وغيرها من العوامل.",
  },
  {
    question: "هل التحليل الأساسي مناسب للتداول قصير الأجل؟",
    answer:
      "يمكن استخدامه لدراسة تأثير الأخبار وتغير توقعات السوق على المدى القصير، وكذلك لتقييم الاتجاهات الاقتصادية طويلة الأجل. إلا أن التداول وقت الأخبار قد ينطوي على مخاطر تنفيذ وتقلبات مرتفعة.",
  },
  {
    question: "هل يضمن التحليل الأساسي توقع حركة الأسواق؟",
    answer:
      "لا، لأن الأسواق تتأثر بعوامل متعددة ومتغيرة، وقد تكون بعض المعلومات محسوبة في الأسعار مسبقاً. ولذلك لا يضمن التحليل الأساسي تحديد اتجاه السعر أو توقيت الحركة بصورة مؤكدة.",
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
      console.error("[Fundamental Analysis Partner]", error.message);
      return null;
    }

    return data as FeaturedBroker | null;
  } catch (error) {
    console.error("[Fundamental Analysis Partner]", error);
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
   REUSABLE UI COMPONENTS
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
                className={`break-words px-2.5 py-3.5 !text-[12px] font-black leading-6 !text-[#102747] sm:px-5 sm:py-4 sm:!text-[15px] ${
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

function Ltr({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span
      dir="ltr"
      className="inline-block font-semibold tabular-nums"
    >
      {children}
    </span>
  );
}

function InfoCard({
  title,
  subtitle,
  icon,
  children,
  color = "#102747",
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
  color?: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5">
      {icon && (
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">
          {icon}
        </div>
      )}

      <div
        style={{ color }}
        className="text-sm font-black leading-6 sm:text-base"
      >
        {title}
      </div>

      {subtitle && (
        <div
          dir="ltr"
          className="mt-1 text-right text-[10px] leading-5 text-slate-500 sm:text-xs"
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
      className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50/40 sm:p-4"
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

function MetricCard({
  label,
  value,
  description,
  color = "#176ac8",
}: {
  label: string;
  value: string;
  description?: string;
  color?: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5">
      <div className="text-[11px] leading-5 text-slate-500 sm:text-xs">
        {label}
      </div>

      <div
        dir="ltr"
        style={{ color }}
        className="mt-2 text-xl font-black tabular-nums sm:text-2xl"
      >
        {value}
      </div>

      {description && (
        <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
          {description}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   QUICK SUMMARY
========================================================= */

function QuickSummary() {
  const items = [
    {
      title: "الهدف الأساسي",
      value: "فهم أسباب حركة السوق",
      icon: Target,
    },
    {
      title: "البيانات الرئيسية",
      value: "الاقتصاد والبيانات المالية",
      icon: BarChart3,
    },
    {
      title: "أبرز الأدوات",
      value: "الأخبار والمؤشرات الاقتصادية",
      icon: CalendarDays,
    },
    {
      title: "طبيعة النتائج",
      value: "تقييمات واحتمالات",
      icon: ShieldCheck,
    },
  ];

  return (
    <Panel
      title="التحليل الأساسي في التداول باختصار"
      icon={<Globe2 size={21} />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-3 text-center sm:p-5"
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8]">
                <Icon size={22} />
              </div>

              <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-xs">
                {item.title}
              </div>

              <div className="mt-1 text-xs font-black leading-6 text-[#102747] sm:text-sm">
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
   INTRINSIC VALUE VISUAL
========================================================= */

function IntrinsicValueVisual() {
  return (
    <Panel
      title="العلاقة بين سعر السوق والقيمة المقدرة للأصل"
      icon={<Scale size={21} />}
      footnote="مثال افتراضي لتوضيح مفهوم التقييم، وليس قيمة عادلة مؤكدة لأصل مالي حقيقي."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="text-center text-sm font-black text-[#102747]">
            سعر السوق مقابل القيمة المقدرة
          </div>

          <div
            dir="ltr"
            className="mt-5 flex h-[190px] items-end justify-center gap-10 border-b border-slate-300 px-5"
          >
            <div className="flex h-full w-[85px] flex-col justify-end text-center">
              <div className="mb-2 text-xl font-black text-[#176ac8]">
                $80
              </div>

              <div className="h-[104px] rounded-t-lg bg-[#176ac8]" />
            </div>

            <div className="flex h-full w-[85px] flex-col justify-end text-center">
              <div className="mb-2 text-xl font-black text-[#b5892f]">
                $100
              </div>

              <div className="h-[130px] rounded-t-lg bg-[#c99c40]" />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 text-center text-xs font-bold text-slate-600">
            <span>القيمة المقدرة</span>
            <span>سعر السوق</span>
          </div>
        </div>

        <div className="grid gap-3">
          <MetricCard
            label="سعر السوق الافتراضي"
            value="$80"
          />

          <MetricCard
            label="القيمة المقدرة وفق النموذج"
            value="$100"
            color="#b5892f"
          />

          <MetricCard
            label="الفرق نسبة إلى القيمة المقدرة"
            value="20%"
            color="#059669"
            description="لا يمثل عائداً مضموناً"
          />
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ANALYSIS APPROACHES
========================================================= */

function AnalysisTypesVisual() {
  return (
    <Panel
      title="التحليل الأساسي الكمي والنوعي"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <InfoCard
          title="التحليل الكمي"
          subtitle="Quantitative Analysis"
          icon={<Calculator size={21} />}
        >
          <div className="space-y-2">
            {[
              "الإيرادات والأرباح",
              "نسب التقييم المالية",
              "معدلات التضخم والنمو",
              "أسعار الفائدة والديون",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 border-b border-slate-100 pb-2 last:border-0"
              >
                <CheckCircle2
                  size={14}
                  className="shrink-0 text-[#176ac8]"
                />
                {item}
              </div>
            ))}
          </div>
        </InfoCard>

        <InfoCard
          title="التحليل النوعي"
          subtitle="Qualitative Analysis"
          icon={<Building2 size={21} />}
        >
          <div className="space-y-2">
            {[
              "جودة إدارة الشركات",
              "المنافسة والمزايا التنافسية",
              "الاستقرار السياسي والتنظيمي",
              "توقعات وثقة المستثمرين",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 border-b border-slate-100 pb-2 last:border-0"
              >
                <CheckCircle2
                  size={14}
                  className="shrink-0 text-[#176ac8]"
                />
                {item}
              </div>
            ))}
          </div>
        </InfoCard>
      </div>
    </Panel>
  );
}

function AnalysisDirectionVisual() {
  const methods = [
    {
      title: "من الأعلى إلى الأسفل",
      english: "Top-Down Analysis",
      steps: [
        "الاقتصاد العالمي والمحلي",
        "القطاع الاقتصادي",
        "الشركة أو الأصل المالي",
      ],
    },
    {
      title: "من الأسفل إلى الأعلى",
      english: "Bottom-Up Analysis",
      steps: [
        "الشركة أو الأصل المالي",
        "القطاع والمنافسون",
        "السياق الاقتصادي الأوسع",
      ],
    },
  ];

  return (
    <Panel
      title="منهجيات بناء التحليل الأساسي"
      icon={<Layers3 size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {methods.map((method) => (
          <div
            key={method.english}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="text-center text-sm font-black text-[#102747] sm:text-base">
              {method.title}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-center text-xs text-slate-500"
            >
              {method.english}
            </div>

            <div className="mt-5 space-y-2">
              {method.steps.map((step, index) => (
                <div key={step}>
                  <div
                    className={`rounded-lg px-3 py-3 text-center text-xs font-bold sm:text-sm ${
                      index === 0
                        ? "bg-[#102747] text-white"
                        : "bg-[#edf4fc] text-[#176ac8]"
                    }`}
                  >
                    {step}
                  </div>

                  {index < method.steps.length - 1 && (
                    <div className="py-1 text-center text-lg font-black text-[#b5892f]">
                      ↓
                    </div>
                  )}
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
   FUNDAMENTAL MARKET DRIVERS
========================================================= */

function MarketDrivers() {
  const items = [
    {
      title: "أسعار الفائدة",
      english: "Interest Rates",
      description:
        "تؤثر في تكلفة التمويل والعوائد وتقييمات الأصول.",
      icon: Landmark,
    },
    {
      title: "التضخم",
      english: "Inflation",
      description:
        "يؤثر في القوة الشرائية وتوقعات السياسة النقدية.",
      icon: Percent,
    },
    {
      title: "النمو الاقتصادي",
      english: "Economic Growth",
      description:
        "يعكس تغير النشاط الاقتصادي والطلب على السلع والخدمات.",
      icon: TrendingUp,
    },
    {
      title: "سوق العمل",
      english: "Labor Market",
      description:
        "يوفر معلومات حول التوظيف والبطالة والأجور.",
      icon: Building2,
    },
    {
      title: "العرض والطلب",
      english: "Supply and Demand",
      description:
        "يؤثر بصورة مباشرة في توازنات أسواق السلع والأصول.",
      icon: Scale,
    },
    {
      title: "المخاطر العالمية",
      english: "Geopolitical Risk",
      description:
        "قد تغير التوقعات والثقة وتدفقات رؤوس الأموال.",
      icon: Globe2,
    },
  ];

  return (
    <Panel
      title="أهم العوامل التي يدرسها المحلل الأساسي"
      icon={<Globe2 size={21} />}
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <InfoCard
              key={item.title}
              title={item.title}
              subtitle={item.english}
              icon={<Icon size={22} />}
            >
              {item.description}
            </InfoCard>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   MONETARY POLICY VISUAL
========================================================= */

function MonetaryPolicyVisual() {
  return (
    <Panel
      title="كيف تنتقل آثار السياسة النقدية إلى الأسواق؟"
      icon={<Landmark size={21} />}
    >
      <div className="mx-auto max-w-3xl">
        <div className="rounded-xl bg-[#102747] p-4 text-center text-sm font-black text-white sm:text-base">
          قرارات البنك المركزي وتوقعات السياسة النقدية
        </div>

        <div className="py-2 text-center text-2xl font-black text-[#b5892f]">
          ↓
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
            <div className="text-xs font-black text-[#176ac8] sm:text-sm">
              أسعار الفائدة والعوائد
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600">
              تغير تكلفة التمويل والعائد على الأصول
            </div>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
            <div className="text-xs font-black text-[#176ac8] sm:text-sm">
              التوقعات والأوضاع المالية
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600">
              تغير توقعات المستثمرين والمخاطر
            </div>
          </div>
        </div>

        <div className="py-2 text-center text-2xl font-black text-[#b5892f]">
          ↓
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            "العملات",
            "الأسهم",
            "الذهب",
            "السندات",
          ].map((item) => (
            <div
              key={item}
              className="rounded-lg border border-slate-200 bg-white p-3.5 text-center text-xs font-black text-[#102747] sm:text-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function InterestRateExample() {
  return (
    <Panel
      title="مثال على تغيير أسعار الفائدة"
      icon={<Percent size={21} />}
      footnote="مثال حسابي افتراضي لشرح النقاط الأساسية، وليس قراراً فعلياً لأي بنك مركزي."
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <MetricCard
          label="الفائدة السابقة"
          value="4.00%"
        />

        <MetricCard
          label="الفائدة الجديدة"
          value="4.25%"
          color="#059669"
        />

        <MetricCard
          label="مقدار التغيير"
          value="+25 bps"
          color="#b5892f"
        />
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3.5 text-center sm:p-5">
        <div className="text-xs font-black text-[#102747] sm:text-sm">
          100 نقطة أساس تساوي نقطة مئوية واحدة
        </div>

        <div
          dir="ltr"
          className="mt-2 text-sm font-black text-[#176ac8] sm:text-lg"
        >
          25 bps = 0.25 percentage points
        </div>
      </div>
    </Panel>
  );
}

function InterestRatesCard() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-[#dce5ed] bg-[#f4f8fc]">
      <div className="flex flex-col items-start gap-4 p-4 sm:p-6 md:flex-row md:items-center">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-[#e1b95c]">
          <Landmark size={28} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-sm font-black text-[#102747] sm:text-lg">
            أسعار الفائدة للبنوك المركزية
          </div>

          <p className="!mb-0 mt-2 text-xs leading-7 text-slate-600 sm:text-sm">
            تابع أسعار الفائدة المرجعية وقرارات البنوك المركزية
            ومواعيد الاجتماعات القادمة، وقارن السياسات النقدية
            بين الاقتصادات الرئيسية.
          </p>
        </div>

        <Link
          href={LINKS.interestRates}
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-5 py-3 !text-xs font-black !text-white !no-underline hover:bg-blue-700 md:w-auto"
        >
          متابعة أسعار الفائدة
          <ArrowLeft size={16} />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   ECONOMIC INDICATORS TABLE
========================================================= */

function EconomicIndicatorsTable() {
  return (
    <Panel
      title="أهم المؤشرات الاقتصادية في التحليل الأساسي"
      icon={<BarChart3 size={21} />}
      footnote="تختلف مواعيد إصدار المؤشرات وطرق احتسابها بين الدول. كما تختلف استجابة السوق بحسب السياق والتوقعات."
    >
      <DataTable
        headers={[
          "المؤشر الاقتصادي",
          "الرمز",
          "ما الذي يقيسه؟",
        ]}
        rows={[
          [
            "أسعار الفائدة",
            "Interest Rate",
            "توجه السياسة النقدية",
          ],
          [
            "أسعار المستهلك",
            "CPI",
            "التغير في أسعار سلة المستهلك",
          ],
          [
            "أسعار المنتجين",
            "PPI",
            "التغير في أسعار المنتجين",
          ],
          [
            "أسعار نفقات الاستهلاك",
            "PCE",
            "تغير أسعار السلع والخدمات الاستهلاكية",
          ],
          [
            "الناتج المحلي الإجمالي",
            "GDP",
            "أداء النشاط الاقتصادي",
          ],
          [
            "الوظائف غير الزراعية",
            "NFP",
            "تغير الوظائف في القطاعات غير الزراعية الأمريكية",
          ],
          [
            "معدل البطالة",
            "Unemployment",
            "نسبة العاطلين ضمن القوى العاملة",
          ],
          [
            "متوسط الأجور",
            "Average Earnings",
            "تغير مستويات الأجور",
          ],
          [
            "مديرو المشتريات",
            "PMI",
            "اتجاه النشاط في القطاعات الاقتصادية",
          ],
          [
            "مبيعات التجزئة",
            "Retail Sales",
            "نشاط الإنفاق على التجزئة",
          ],
          [
            "ثقة المستهلك",
            "Consumer Confidence",
            "تقييم المستهلكين للأوضاع والتوقعات",
          ],
          [
            "الميزان التجاري",
            "Trade Balance",
            "الفرق بين الصادرات والواردات",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   INFLATION VISUAL
========================================================= */

function InflationVisual() {
  const values = [
    {
      label: "الفترة الأولى",
      value: 5,
    },
    {
      label: "الفترة الثانية",
      value: 4,
    },
    {
      label: "الفترة الثالثة",
      value: 3.5,
    },
    {
      label: "الفترة الرابعة",
      value: 3,
    },
  ];

  return (
    <Panel
      title="انخفاض معدل التضخم لا يعني بالضرورة انخفاض الأسعار"
      icon={<TrendingDown size={21} />}
      footnote="معدلات تضخم افتراضية موجبة لفهم الفرق بين تباطؤ التضخم والانكماش السعري."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div
          dir="rtl"
          className="grid h-[200px] grid-cols-4 items-end gap-3 border-b border-slate-300 px-2 sm:gap-6 sm:px-6"
        >
          {values.map((item) => (
            <div
              key={item.label}
              className="flex h-full min-w-0 flex-col items-center justify-end"
            >
              <div
                dir="ltr"
                className="mb-2 text-sm font-black text-[#176ac8] sm:text-lg"
              >
                {item.value}%
              </div>

              <div
                style={{
                  height: `${item.value * 30}px`,
                }}
                className="w-full max-w-[95px] rounded-t-lg bg-gradient-to-t from-[#176ac8] to-[#65a4df]"
              />
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          {values.map((item) => (
            <div
              key={item.label}
              className="text-[10px] font-semibold leading-5 text-slate-500 sm:text-xs"
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50 p-3.5 text-xs leading-7 text-blue-900 sm:text-sm">
        تراجع معدل التضخم من 5% إلى 3% يعني أن الأسعار
        ترتفع بمعدل أبطأ، ما دام معدل التضخم موجباً.
        ولا يعني أن المستوى العام للأسعار عاد إلى
        مستواه السابق.
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC CALENDAR VISUAL
========================================================= */

function EconomicCalendarExample() {
  const rows = [
    {
      currency: "USD",
      event: "التضخم السنوي CPI",
      actual: "3.3%",
      forecast: "3.1%",
      previous: "3.4%",
      importance: 3,
      surprise: "above",
    },
    {
      currency: "USD",
      event: "الوظائف غير الزراعية NFP",
      actual: "220K",
      forecast: "150K",
      previous: "200K",
      importance: 3,
      surprise: "above",
    },
    {
      currency: "EUR",
      event: "الناتج المحلي الإجمالي",
      actual: "0.2%",
      forecast: "0.3%",
      previous: "0.1%",
      importance: 2,
      surprise: "below",
    },
    {
      currency: "GBP",
      event: "مبيعات التجزئة",
      actual: "0.4%",
      forecast: "0.4%",
      previous: "0.2%",
      importance: 2,
      surprise: "equal",
    },
  ];

  return (
    <Panel
      title="مثال تعليمي على قراءة جدول الأخبار الاقتصادية"
      icon={<CalendarDays size={21} />}
      footnote="جميع القراءات افتراضية. الألوان تقارن الرقم الفعلي بالمتوقع ولا تمثل إشارة شراء أو بيع للعملة."
    >
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white md:block">
        <table
          dir="rtl"
          className="!m-0 w-full border-collapse"
        >
          <thead>
            <tr className="bg-[#eaf0f7]">
              {[
                "الخبر الاقتصادي",
                "العملة",
                "الأهمية",
                "السابق",
                "المتوقع",
                "الفعلي",
              ].map((header, index) => (
                <th
                  key={header}
                  scope="col"
                  className={`px-3 py-4 !text-[13px] font-black !text-[#102747] ${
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
            {rows.map((row) => (
              <tr
                key={row.event}
                className="border-t border-slate-200 even:bg-slate-50/60"
              >
                <td className="px-3 py-4 !text-right text-sm font-semibold text-[#102747]">
                  {row.event}
                </td>

                <td className="px-3 py-4 !text-center text-sm font-bold">
                  {row.currency}
                </td>

                <td className="px-3 py-4 !text-center">
                  <div
                    aria-label={
                      row.importance === 3
                        ? "أهمية مرتفعة"
                        : "أهمية متوسطة"
                    }
                    className="flex justify-center gap-1"
                  >
                    {Array.from(
                      { length: 3 },
                      (_, index) => (
                        <span
                          key={index}
                          className={`h-2.5 w-2.5 rounded-full ${
                            index < row.importance
                              ? row.importance === 3
                                ? "bg-red-500"
                                : "bg-amber-400"
                              : "bg-slate-200"
                          }`}
                        />
                      )
                    )}
                  </div>
                </td>

                <td className="px-3 py-4 !text-center text-sm font-semibold text-slate-600">
                  <Ltr>{row.previous}</Ltr>
                </td>

                <td className="px-3 py-4 !text-center text-sm font-semibold text-slate-600">
                  <Ltr>{row.forecast}</Ltr>
                </td>

                <td
                  className={`px-3 py-4 !text-center text-sm font-black ${
                    row.surprise === "above"
                      ? "text-emerald-700"
                      : row.surprise === "below"
                        ? "text-red-700"
                        : "text-[#102747]"
                  }`}
                >
                  <Ltr>{row.actual}</Ltr>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-2.5 md:hidden">
        {rows.map((row) => (
          <div
            key={row.event}
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-black leading-6 text-[#102747]">
                {row.event}
              </div>

              <span className="rounded-md bg-[#edf4fc] px-2 py-1 text-[10px] font-black text-[#176ac8]">
                {row.currency}
              </span>
            </div>

            <div className="mt-1 text-[10px] text-slate-500">
              {row.importance === 3
                ? "أهمية مرتفعة"
                : "أهمية متوسطة"}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-slate-50 p-2">
                <div className="text-[10px] text-slate-500">
                  السابق
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-xs font-bold text-slate-700"
                >
                  {row.previous}
                </div>
              </div>

              <div className="rounded-lg bg-blue-50 p-2">
                <div className="text-[10px] text-[#176ac8]">
                  المتوقع
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-xs font-bold text-[#176ac8]"
                >
                  {row.forecast}
                </div>
              </div>

              <div
                className={`rounded-lg p-2 ${
                  row.surprise === "above"
                    ? "bg-emerald-50 text-emerald-700"
                    : row.surprise === "below"
                      ? "bg-red-50 text-red-700"
                      : "bg-slate-50 text-[#102747]"
                }`}
              >
                <div className="text-[10px]">
                  الفعلي
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-xs font-black"
                >
                  {row.actual}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-4 text-[11px]">
        <span className="flex items-center gap-1.5 text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
          أعلى من المتوقع
        </span>

        <span className="flex items-center gap-1.5 text-red-700">
          <span className="h-2 w-2 rounded-full bg-red-600" />
          أدنى من المتوقع
        </span>

        <span className="flex items-center gap-1.5 text-slate-600">
          <span className="h-2 w-2 rounded-full bg-slate-500" />
          مطابق للتوقعات
        </span>
      </div>
    </Panel>
  );
}

function EconomicCalendarCard() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-[#29415e] bg-gradient-to-l from-[#174572] via-[#102747] to-[#0b1d31] shadow-sm">
      <div className="h-[2px] bg-gradient-to-l from-[#e1b95c] to-[#b5892f]" />

      <div className="grid items-center gap-5 p-4 sm:p-6 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-bold text-[#e1b95c]">
            <CalendarDays size={19} />
            أدوات بروكر العرب
          </div>

          <div className="mt-3 text-lg font-black text-white sm:text-2xl">
            التقويم الاقتصادي اليوم
          </div>

          <p className="!mb-0 mt-3 text-xs leading-7 text-blue-100 sm:text-sm">
            تابع مواعيد الأخبار الاقتصادية وقرارات الفائدة
            والبيانات المؤثرة في العملات والذهب والأسواق
            العالمية، وقارن القراءات الفعلية والمتوقعة
            والسابقة وفق التوقيت المناسب لك.
          </p>

          <Link
            href={LINKS.calendar}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-l from-[#ffd84a] to-[#ffbd00] px-5 py-3 !text-xs font-black !text-[#102747] !no-underline hover:brightness-105 sm:!text-sm"
          >
            استكشف التقويم الاقتصادي
            <ArrowLeft size={17} />
          </Link>
        </div>

        <div className="rounded-xl border border-white/15 bg-white/5 p-4">
          {[
            {
              title: "الأخبار الاقتصادية",
              icon: CalendarDays,
            },
            {
              title: "قرارات البنوك المركزية",
              icon: Landmark,
            },
            {
              title: "توقعات ونتائج البيانات",
              icon: BarChart3,
            },
            {
              title: "توقيت محلي للأحداث",
              icon: Clock3,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3 border-b border-white/10 py-3 last:border-b-0"
              >
                <Icon
                  size={17}
                  className="shrink-0 text-[#e1b95c]"
                />

                <span className="text-xs font-bold text-white">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MARKET EXPECTATIONS
========================================================= */

function MarketExpectationsVisual() {
  return (
    <Panel
      title="لماذا قد تختلف حركة السوق عن نتيجة الخبر؟"
      icon={<Activity size={21} />}
      footnote="رسوم توضيحية افتراضية لحالات مختلفة من الاستجابة للخبر، وليست بيانات تاريخية أو توقعات للسوق."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <InfoCard title="استجابة إيجابية للمفاجأة">
          <svg
            viewBox="0 0 350 185"
            role="img"
            aria-label="ارتفاع السعر بعد إعلان خبر أعلى من المتوقع"
            style={{ direction: "ltr" }}
            className="!m-0 !block w-full rounded-lg"
          >
            <rect
              width="350"
              height="185"
              rx="10"
              fill="#f5f8fb"
            />

            <rect
              x="170"
              y="5"
              width="175"
              height="160"
              fill="#10b981"
              opacity=".06"
            />

            {[40, 80, 120, 160].map((y) => (
              <line
                key={y}
                x1="12"
                x2="338"
                y1={y}
                y2={y}
                stroke="#dce4ed"
              />
            ))}

            <line
              x1="170"
              x2="170"
              y1="22"
              y2="160"
              stroke="#b5892f"
              strokeDasharray="5 4"
              strokeWidth="2"
            />

            <polyline
              points="15,140 45,125 75,140 105,116 135,132 170,122 188,66 215,85 246,45 270,60 300,35 335,25"
              fill="none"
              stroke="#059669"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            <text
              x="170"
              y="15"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#a16207"
            >
              RELEASE
            </text>
          </svg>

          <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs">
            <span className="rounded-lg bg-emerald-50 p-2 text-emerald-700">
              تحرك بعد الخبر
            </span>

            <span className="rounded-lg bg-slate-50 p-2 text-slate-600">
              حركة قبل الخبر
            </span>
          </div>

          <p className="!mb-0 mt-3">
            قد تضيف القراءة المفاجئة معلومات جديدة تدفع
            المشاركين إلى إعادة تقييم السعر.
          </p>
        </InfoCard>

        <InfoCard title="تراجع السعر رغم الخبر الإيجابي">
          <svg
            viewBox="0 0 350 185"
            role="img"
            aria-label="ارتفاع السعر قبل إعلان الخبر ثم انخفاضه بعد النشر"
            style={{ direction: "ltr" }}
            className="!m-0 !block w-full rounded-lg"
          >
            <rect
              width="350"
              height="185"
              rx="10"
              fill="#f5f8fb"
            />

            <rect
              x="170"
              y="5"
              width="175"
              height="160"
              fill="#ef4444"
              opacity=".05"
            />

            {[40, 80, 120, 160].map((y) => (
              <line
                key={y}
                x1="12"
                x2="338"
                y1={y}
                y2={y}
                stroke="#dce4ed"
              />
            ))}

            <line
              x1="170"
              x2="170"
              y1="22"
              y2="160"
              stroke="#b5892f"
              strokeDasharray="5 4"
              strokeWidth="2"
            />

            <polyline
              points="15,150 45,120 75,131 105,78 135,90 170,36 190,30 215,85 246,65 270,121 300,110 335,151"
              fill="none"
              stroke="#176ac8"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            <text
              x="170"
              y="15"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#a16207"
            >
              RELEASE
            </text>
          </svg>

          <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs">
            <span className="rounded-lg bg-red-50 p-2 text-red-700">
              تراجع بعد الخبر
            </span>

            <span className="rounded-lg bg-slate-50 p-2 text-slate-600">
              ارتفاع قبل الخبر
            </span>
          </div>

          <p className="!mb-0 mt-3">
            ربما كانت التوقعات الإيجابية محسوبة مسبقاً
            في السعر، أو ظهرت عوامل أخرى غير متوقعة.
          </p>
        </InfoCard>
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
            تعرف على حسابات التداول والمنصات المتاحة
            وشروط الخدمات التي تقدمها الشركة.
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
   FOREX COMPARATIVE ANALYSIS
========================================================= */

function ForexComparisonVisual() {
  return (
    <Panel
      title="التحليل الأساسي لزوج اليورو مقابل الدولار"
      icon={<Globe2 size={21} />}
      footnote="بيانات اقتصادية افتراضية لتوضيح فكرة المقارنة بين الاقتصادين، وليست القراءات الحالية."
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <div className="text-3xl">
            🇪🇺
          </div>

          <div className="mt-2 text-sm font-black text-[#102747] sm:text-base">
            منطقة اليورو
          </div>

          <div className="mt-1 text-xs font-bold text-[#176ac8]">
            EUR
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-lg bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">
                معدل الفائدة
              </div>

              <div
                dir="ltr"
                className="mt-1 text-lg font-black text-[#102747]"
              >
                3.00%
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">
                التضخم السنوي
              </div>

              <div
                dir="ltr"
                className="mt-1 font-black text-[#102747]"
              >
                2.1%
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">
                النمو السنوي الحقيقي
              </div>

              <div
                dir="ltr"
                className="mt-1 font-black text-[#102747]"
              >
                1.0%
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <div className="text-3xl">
            🇺🇸
          </div>

          <div className="mt-2 text-sm font-black text-[#102747] sm:text-base">
            الولايات المتحدة
          </div>

          <div className="mt-1 text-xs font-bold text-[#176ac8]">
            USD
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-lg bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">
                معدل الفائدة
              </div>

              <div
                dir="ltr"
                className="mt-1 text-lg font-black text-[#102747]"
              >
                4.50%
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">
                التضخم السنوي
              </div>

              <div
                dir="ltr"
                className="mt-1 font-black text-[#102747]"
              >
                3.0%
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">
                النمو السنوي الحقيقي
              </div>

              <div
                dir="ltr"
                className="mt-1 font-black text-[#102747]"
              >
                2.2%
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center">
        <div className="text-xs font-bold text-slate-600 sm:text-sm">
          فرق أسعار الفائدة في المثال لصالح الدولار
        </div>

        <div
          dir="ltr"
          className="mt-2 text-2xl font-black text-[#176ac8] sm:text-3xl"
        >
          1.50%
        </div>

        <div className="mt-2 text-[11px] leading-6 text-slate-500">
          150 نقطة أساس، ولا يكفي هذا الفرق وحده
          لتوقع اتجاه زوج العملات.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD FUNDAMENTAL FACTORS
========================================================= */

function GoldFactors() {
  const factors = [
    {
      title: "أسعار الفائدة",
      href: LINKS.fedGold,
      description:
        "تغير توقعات السياسة النقدية والعائد على الأصول البديلة.",
    },
    {
      title: "التضخم الأمريكي",
      href: LINKS.inflationGold,
      description:
        "التضخم وتأثيره في القوة الشرائية وتوقعات الفائدة.",
    },
    {
      title: "عوائد السندات",
      href: LINKS.treasuryGold,
      description:
        "أهمية العوائد الاسمية والحقيقية في تقييم جاذبية الذهب.",
    },
    {
      title: "مؤشر الدولار DXY",
      href: LINKS.dxy,
      description:
        "العلاقة المتغيرة بين الدولار والذهب.",
    },
    {
      title: "بيانات الوظائف NFP",
      href: LINKS.nfpGold,
      description:
        "تأثير سوق العمل في توقعات الاقتصاد والسياسة النقدية.",
    },
    {
      title: "مشتريات البنوك المركزية",
      href: LINKS.centralBankGold,
      description:
        "دور الطلب الرسمي على الذهب والاحتياطيات النقدية.",
    },
  ];

  return (
    <Panel
      title="العوامل الأساسية المؤثرة في أسعار الذهب"
      icon={<DollarSign size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {factors.map((factor) => (
          <ReadingLink
            key={factor.href}
            {...factor}
          />
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   FINANCIAL STATEMENTS
========================================================= */

function FinancialStatementsGrid() {
  return (
    <Panel
      title="القوائم المالية الرئيسية لتحليل الشركات"
      icon={<Building2 size={21} />}
    >
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <InfoCard
          title="قائمة الدخل"
          subtitle="Income Statement"
          icon={<BarChart3 size={21} />}
        >
          تعرض الإيرادات والمصروفات وصافي الأرباح أو
          الخسائر خلال فترة مالية محددة.
        </InfoCard>

        <InfoCard
          title="الميزانية العمومية"
          subtitle="Balance Sheet"
          icon={<Scale size={21} />}
        >
          توضح الأصول والالتزامات وحقوق الملكية في
          تاريخ مالي محدد.
        </InfoCard>

        <InfoCard
          title="التدفقات النقدية"
          subtitle="Cash Flow Statement"
          icon={<DollarSign size={21} />}
        >
          تعرض التدفقات النقدية الناتجة عن الأنشطة
          التشغيلية والاستثمارية والتمويلية.
        </InfoCard>

        <InfoCard
          title="التغير في حقوق الملكية"
          subtitle="Shareholders' Equity"
          icon={<Layers3 size={21} />}
        >
          توضح التغيرات التي طرأت على حقوق المساهمين
          خلال الفترة المالية.
        </InfoCard>
      </div>
    </Panel>
  );
}

function CompanyGrowthVisual() {
  return (
    <Panel
      title="مثال افتراضي على تحليل نمو شركة"
      icon={<BarChart3 size={21} />}
      footnote="القيم بالمليون دولار، والشركة افتراضية بالكامل."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="text-center text-sm font-black text-[#102747]">
            نمو الإيرادات
          </div>

          <div className="mt-5 flex h-[190px] items-end justify-center gap-8 border-b border-slate-300">
            {[
              {
                value: "$100M",
                height: 120,
                color: "#94a3b8",
              },
              {
                value: "$120M",
                height: 144,
                color: "#176ac8",
              },
            ].map((item) => (
              <div
                key={item.value}
                className="flex h-full w-[85px] flex-col justify-end text-center"
              >
                <div className="mb-2 text-sm font-black text-[#102747]">
                  {item.value}
                </div>

                <div
                  style={{
                    height: item.height,
                    backgroundColor: item.color,
                  }}
                  className="rounded-t-lg"
                />
              </div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 text-center text-xs text-slate-500">
            <span>العام السابق</span>
            <span>العام الحالي</span>
          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg bg-emerald-50 p-2.5 text-center font-black text-emerald-700"
          >
            +20% Revenue Growth
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="text-center text-sm font-black text-[#102747]">
            نمو صافي الأرباح
          </div>

          <div className="mt-5 flex h-[190px] items-end justify-center gap-8 border-b border-slate-300">
            {[
              {
                value: "$10M",
                height: 120,
                color: "#94a3b8",
              },
              {
                value: "$12M",
                height: 144,
                color: "#059669",
              },
            ].map((item) => (
              <div
                key={item.value}
                className="flex h-full w-[85px] flex-col justify-end text-center"
              >
                <div className="mb-2 text-sm font-black text-[#102747]">
                  {item.value}
                </div>

                <div
                  style={{
                    height: item.height,
                    backgroundColor: item.color,
                  }}
                  className="rounded-t-lg"
                />
              </div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 text-center text-xs text-slate-500">
            <span>العام السابق</span>
            <span>العام الحالي</span>
          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg bg-emerald-50 p-2.5 text-center font-black text-emerald-700"
          >
            +20% Net Income Growth
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   FINANCIAL RATIOS
========================================================= */

function ValuationMetrics() {
  return (
    <Panel
      title="أهم مؤشرات التحليل الأساسي للأسهم"
      icon={<Calculator size={21} />}
    >
      <DataTable
        headers={[
          "المؤشر",
          "الرمز",
          "الاستخدام",
        ]}
        rows={[
          [
            "ربحية السهم",
            "EPS",
            "قياس الربح المنسوب إلى كل سهم عادي",
          ],
          [
            "مكرر الربحية",
            "P/E",
            "دراسة السعر مقارنة بربحية السهم",
          ],
          [
            "السعر إلى القيمة الدفترية",
            "P/B",
            "مقارنة السعر بالقيمة الدفترية للسهم",
          ],
          [
            "العائد على حقوق الملكية",
            "ROE",
            "قياس الربحية بالنسبة لحقوق المساهمين",
          ],
          [
            "هامش صافي الربح",
            "Net Margin",
            "قياس صافي الربح مقارنة بالإيرادات",
          ],
          [
            "الدين إلى حقوق الملكية",
            "D/E",
            "تقييم هيكل التمويل والاعتماد على الدين",
          ],
          [
            "التدفقات النقدية الحرة",
            "FCF",
            "تقييم النقد المتاح بعد النفقات الرأسمالية",
          ],
          [
            "عائد التوزيعات",
            "Dividend Yield",
            "مقارنة التوزيعات السنوية بسعر السهم",
          ],
        ]}
      />
    </Panel>
  );
}

function StockValuationExample() {
  return (
    <Panel
      title="مثال حسابي على ربحية السهم ومكرر الربحية"
      icon={<Calculator size={21} />}
      footnote="شركة افتراضية. يفترض المثال أن كامل صافي الربح منسوب إلى الأسهم العادية وأن المتوسط المرجح لعدد الأسهم يساوي 10 ملايين سهم."
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <MetricCard
          label="صافي الربح السنوي"
          value="$12M"
        />

        <MetricCard
          label="عدد الأسهم"
          value="10M"
        />

        <MetricCard
          label="ربحية السهم EPS"
          value="$1.20"
          color="#059669"
        />

        <MetricCard
          label="سعر السهم المفترض"
          value="$24"
        />
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <div className="text-xs font-black text-[#102747] sm:text-sm">
            حساب ربحية السهم
          </div>

          <div
            dir="ltr"
            className="mt-3 break-words text-sm font-black text-[#176ac8] sm:text-lg"
          >
            EPS = $12,000,000 ÷ 10,000,000
          </div>

          <div
            dir="ltr"
            className="mt-3 text-2xl font-black text-emerald-700"
          >
            $1.20
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <div className="text-xs font-black text-[#102747] sm:text-sm">
            حساب مكرر الربحية
          </div>

          <div
            dir="ltr"
            className="mt-3 text-sm font-black text-[#176ac8] sm:text-lg"
          >
            P/E = $24 ÷ $1.20
          </div>

          <div
            dir="ltr"
            className="mt-3 text-2xl font-black text-emerald-700"
          >
            20x
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   PRACTICAL ECONOMIC EXAMPLES
========================================================= */

function InflationSurpriseExample() {
  return (
    <Panel
      title="مثال عملي: قراءة تقرير التضخم الأمريكي"
      icon={<Percent size={21} />}
      footnote="الأرقام افتراضية ولا تمثل قراءة التضخم الأمريكي الحالية."
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <MetricCard
          label="القراءة السابقة"
          value="3.4%"
          color="#64748b"
        />

        <MetricCard
          label="القراءة المتوقعة"
          value="3.1%"
        />

        <MetricCard
          label="القراءة الفعلية"
          value="3.3%"
          color="#b5892f"
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="text-xs font-black text-emerald-800 sm:text-sm">
            مقارنة بالفترة السابقة
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-emerald-700"
          >
            -0.1 pp
          </div>

          <div className="mt-2 text-xs leading-6 text-emerald-800">
            انخفض معدل التضخم مقارنة بالقراءة السابقة.
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="text-xs font-black text-amber-800 sm:text-sm">
            مقارنة بتوقعات السوق
          </div>

          <div
            dir="ltr"
            className="mt-2 text-xl font-black text-amber-700"
          >
            +0.2 pp
          </div>

          <div className="mt-2 text-xs leading-6 text-amber-800">
            جاء التضخم أعلى من المتوقع رغم تراجعه
            مقارنة بالفترة السابقة.
          </div>
        </div>
      </div>
    </Panel>
  );
}

function EmploymentExample() {
  return (
    <Panel
      title="مثال عملي: قراءة تقرير الوظائف الأمريكية NFP"
      icon={<Building2 size={21} />}
      footnote="جميع البيانات افتراضية. لا يحدد رقم الوظائف منفرداً اتجاه الدولار أو الذهب."
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <MetricCard
          label="القراءة السابقة الأولية"
          value="200K"
          color="#64748b"
        />

        <MetricCard
          label="الوظائف المتوقعة"
          value="150K"
        />

        <MetricCard
          label="الوظائف الفعلية"
          value="220K"
          color="#059669"
        />
      </div>

      <div className="mt-4">
        <DataTable
          headers={[
            "عنصر التقرير",
            "المتوقع",
            "الفعلي",
          ]}
          rows={[
            [
              "الوظائف الجديدة",
              "150K",
              "220K",
            ],
            [
              "معدل البطالة",
              "4.1%",
              "4.3%",
            ],
            [
              "نمو الأجور الشهري",
              "0.3%",
              "0.1%",
            ],
          ]}
        />
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="text-xs font-black text-[#102747] sm:text-sm">
          مراجعة القراءة السابقة
        </div>

        <div
          dir="ltr"
          className="mt-2 text-center text-xl font-black text-[#b91c1c]"
        >
          200K → 140K
        </div>

        <div className="mt-2 text-center text-xs leading-6 text-slate-600">
          خفض القراءة السابقة بمقدار 60 ألف وظيفة.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ADVANTAGES AND LIMITATIONS
========================================================= */

function AdvantagesLimitations() {
  const advantages = [
    "يساعد على فهم أسباب التحركات السعرية.",
    "يوفر سياقاً اقتصادياً لتقييم الأسواق.",
    "يساعد على دراسة تغير توقعات السياسة النقدية.",
    "يسمح بتحليل مختلف فئات الأصول.",
    "يدعم تقييم أداء الشركات ومخاطرها.",
    "يمكن الجمع بينه وبين التحليل الفني.",
  ];

  const limitations = [
    "لا يحدد توقيت الحركة السعرية بدقة.",
    "قد تكون المعلومات محسوبة مسبقاً في الأسعار.",
    "تخضع بعض البيانات للمراجعة بعد صدورها.",
    "تختلف نتائج التقييم باختلاف الافتراضات.",
    "يمكن أن تتغير الظروف الاقتصادية بسرعة.",
    "قد تتعارض عدة عوامل اقتصادية في الوقت نفسه.",
  ];

  return (
    <Panel
      title="مميزات وعيوب التحليل الأساسي"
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
              <div
                key={item}
                className="flex items-start gap-2"
              >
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
            العيوب والقيود
          </div>

          <div className="space-y-3">
            {limitations.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2"
              >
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
   RISK DURING ECONOMIC NEWS
========================================================= */

function NewsRiskVisual() {
  return (
    <Panel
      title="أبرز مخاطر التداول أثناء الأخبار الاقتصادية"
      icon={<AlertTriangle size={21} />}
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <InfoCard
          title="ارتفاع التذبذب"
          color="#b91c1c"
          icon={<Activity size={21} />}
        >
          قد تتحرك الأسعار بسرعة خلال فترات صدور الأخبار.
        </InfoCard>

        <InfoCard
          title="اتساع السبريد"
          color="#b91c1c"
          icon={<Scale size={21} />}
        >
          قد تزداد الفجوة بين سعري العرض والطلب.
        </InfoCard>

        <InfoCard
          title="الانزلاق السعري"
          color="#b91c1c"
          icon={<TrendingDown size={21} />}
        >
          قد يختلف سعر تنفيذ الأمر عن السعر المطلوب.
        </InfoCard>

        <InfoCard
          title="الفجوات السعرية"
          color="#b91c1c"
          icon={<ChartCandlestick size={21} />}
        >
          قد تنتقل الأسعار بين مستويات دون توفر تنفيذ
          عند جميع الأسعار الوسيطة.
        </InfoCard>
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
      title: "فهم أساسيات الاقتصاد",
      description:
        "تعلم مفاهيم التضخم والنمو والبطالة وأسعار الفائدة.",
      links: [
        {
          title: "تعلم التداول",
          href: LINKS.learnTrading,
        },
        {
          title: "أسعار الفائدة",
          href: LINKS.interestRates,
        },
      ],
    },
    {
      title: "متابعة الأخبار والبيانات الاقتصادية",
      description:
        "فهم القراءات السابقة والمتوقعة والفعلية وأهمية المراجعات.",
      links: [
        {
          title: "التقويم الاقتصادي",
          href: LINKS.calendar,
        },
        {
          title: "تقرير الوظائف",
          href: LINKS.nfpGold,
        },
        {
          title: "التضخم",
          href: LINKS.inflationGold,
        },
      ],
    },
    {
      title: "تحليل السياسات النقدية",
      description:
        "دراسة قرارات البنوك المركزية وتوقعات الفائدة والعوائد.",
      links: [
        {
          title: "الفيدرالي الأمريكي",
          href: LINKS.fedRates,
        },
        {
          title: "عوائد السندات",
          href: LINKS.treasuryGold,
        },
        {
          title: "مؤشر الدولار",
          href: LINKS.dxy,
        },
      ],
    },
    {
      title: "دراسة العوامل الخاصة بكل أصل",
      description:
        "التمييز بين عوامل العملات والذهب والنفط والأسهم.",
      links: [
        {
          title: "البنوك المركزية والذهب",
          href: LINKS.centralBankGold,
        },
        {
          title: "أوبك وأسعار النفط",
          href: LINKS.opec,
        },
      ],
    },
    {
      title: "دمج التحليل مع إدارة المخاطر",
      description:
        "استخدام التحليل الفني لفهم السعر ودراسة التعرض المالي.",
      links: [
        {
          title: "التحليل الفني",
          href: LINKS.technicalAnalysis,
        },
        {
          title: "إدارة المخاطر",
          href: LINKS.riskManagement,
        },
        {
          title: "حاسبة المخاطر",
          href: LINKS.riskCalculator,
        },
      ],
    },
  ];

  return (
    <Panel
      title="مسار تعلم التحليل الأساسي من الصفر"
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
              <div className="text-sm font-black leading-6 text-[#102747] sm:text-base">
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
      title: "ما هو التحليل الفني؟",
      href: LINKS.technicalAnalysis,
      description:
        "تعرف على الاتجاهات والرسوم البيانية والمؤشرات الفنية.",
    },
    {
      title: "إدارة المخاطر ورأس المال في الفوركس",
      href: LINKS.riskManagement,
      description:
        "حساب المخاطرة وحجم الصفقة والتراجع في الحساب.",
    },
    {
      title: "تأثير قرارات الفيدرالي على الذهب",
      href: LINKS.fedGold,
      description:
        "دراسة تاريخية لحركة الذهب بعد قرارات الفائدة.",
    },
    {
      title: "تأثير التضخم الأمريكي على الذهب",
      href: LINKS.inflationGold,
      description:
        "فهم العلاقة بين التضخم والعوائد والدولار.",
    },
    {
      title: "تأثير الوظائف الأمريكية على الذهب",
      href: LINKS.nfpGold,
      description:
        "قراءة بيانات NFP والبطالة والأجور.",
    },
    {
      title: "مؤشر الدولار الأمريكي DXY",
      href: LINKS.dxy,
      description:
        "تعرف على المؤشر ومكوناته وتأثيره في الأسواق.",
    },
  ];

  return (
    <Panel
      title="مقالات مرتبطة بالتحليل الأساسي"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {articles.map((article) => (
          <ReadingLink
            key={article.href}
            {...article}
          />
        ))}
      </div>
    </Panel>
  );
}

function References() {
  return (
    <Panel
      title="المراجع الرسمية والمصادر التعليمية"
      icon={<BookOpen size={21} />}
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 !no-underline hover:border-blue-300 hover:bg-blue-50/30"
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

export default async function FundamentalAnalysisArabicPage() {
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
            يعتبر <Strong>التحليل الأساسي Fundamental Analysis</Strong>{" "}
            أحد أهم الأساليب المستخدمة في دراسة الأسواق
            المالية، ويعتمد على تحليل العوامل الاقتصادية
            والمالية والسياسية التي تؤثر في تقييم الأصول
            وحركة الأسعار.
          </Paragraph>

          <Paragraph>
            فعندما تتغير توقعات أسعار الفائدة، أو تصدر
            بيانات جديدة عن التضخم والوظائف والنمو الاقتصادي،
            قد يعيد المستثمرون تقييم العملات والأسهم والذهب
            والسندات وغيرها من الأصول المالية.
          </Paragraph>

          <Paragraph>
            ولا يقتصر التحليل الأساسي على متابعة الأخبار
            الاقتصادية، بل يشمل أيضاً دراسة السياسات النقدية
            وأداء الشركات والظروف الجيوسياسية والعرض والطلب
            والعوامل الخاصة بكل سوق.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نتعرف على مفهوم
            التحليل الأساسي وأنواعه وأهم أدواته، وكيفية قراءة
            التقويم الاقتصادي وتحليل الأخبار، وتطبيق هذه
            المفاهيم على الفوركس والذهب والنفط والأسهم
            والمؤشرات المالية.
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
        eyebrow="أساسيات تحليل الأسواق"
        title="ما هو التحليل الأساسي في الأسواق المالية؟"
      >
        <Paragraph>
          <Strong>التحليل الأساسي</Strong> هو أسلوب لدراسة
          العوامل الاقتصادية والمالية والسياسية المؤثرة في
          قيمة الأصول المالية، بهدف فهم أسباب تحركات السوق
          وتقييم الظروف الحالية والتوقعات المستقبلية.
        </Paragraph>

        <Paragraph>
          ففي سوق العملات، يهتم المحلل الأساسي بمقارنة
          الاقتصادات والسياسات النقدية وتوقعات أسعار الفائدة،
          بينما يركز في سوق الأسهم على الإيرادات والأرباح
          والتدفقات النقدية والمركز المالي للشركات.
        </Paragraph>

        <Paragraph>
          أما في أسواق السلع مثل الذهب والنفط، فتدخل عوامل
          أخرى مثل العرض والطلب والمخزونات والعوائد الحقيقية
          والمخاطر العالمية.
        </Paragraph>

        <SubHeading>
          ما الهدف من التحليل الأساسي؟
        </SubHeading>

        <Paragraph>
          يهدف التحليل الأساسي إلى تكوين صورة عن العوامل
          التي تؤثر في تقييم الأصول المالية، وفهم ما الذي
          يمكن أن يدفع المستثمرين إلى تغيير توقعاتهم بشأن
          الأسعار في المستقبل.
        </Paragraph>

        <Paragraph>
          وفي بعض الحالات، مثل تحليل الأسهم، يستخدم لتقدير
          القيمة الجوهرية أو العادلة للأصل. وفي حالات أخرى،
          مثل سوق الفوركس، يركز بصورة أكبر على مقارنة
          الأوضاع الاقتصادية والعوامل المؤثرة في العملات.
        </Paragraph>

        <Note
          title="التحليل الأساسي لا يقتصر على الأخبار"
          tone="blue"
        >
          الخبر الاقتصادي الجديد يمثل جزءاً واحداً فقط من
          عملية التحليل الأساسي. وتكتمل الصورة بدراسة
          الاتجاهات الاقتصادية والسياسات النقدية والتوقعات
          السابقة وظروف السوق والعوامل المؤثرة الأخرى.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="intrinsic-value"
        eyebrow="تقييم الأصول المالية"
        title="ما المقصود بالقيمة العادلة في التحليل الأساسي؟"
      >
        <Paragraph>
          تشير القيمة الجوهرية Intrinsic Value إلى تقدير
          نظري لقيمة الأصل المالي وفق مجموعة من المعلومات
          والافتراضات الاقتصادية والمالية، بدلاً من الاعتماد
          على سعره الحالي في السوق وحده.
        </Paragraph>

        <Paragraph>
          وقد يختلف السعر السوقي عن القيمة التي يتوصل إليها
          نموذج التقييم نتيجة اختلاف توقعات المستثمرين
          ومعدلات الخصم والمخاطر وظروف العرض والطلب.
        </Paragraph>

        <IntrinsicValueVisual />

        <Paragraph>
          فإذا كان سعر سهم افتراضي 80 دولاراً، بينما تشير
          نتيجة أحد نماذج التقييم إلى قيمة تبلغ 100 دولار،
          فإن السعر السوقي يكون أقل من القيمة المقدرة بنسبة
          20% عند حساب الفرق نسبة إلى القيمة المقدرة.
        </Paragraph>

        <Paragraph>
          لكن ذلك لا يعني أن السعر سيرتفع بالضرورة إلى
          100 دولار، ولا أن نموذج التقييم صحيح بصورة مؤكدة.
          فقد تتغير أرباح الشركة المستقبلية أو المخاطر
          أو الافتراضات التي بني عليها التقييم.
        </Paragraph>

        <SubHeading>
          هل توجد قيمة عادلة واحدة لجميع الأصول؟
        </SubHeading>

        <Paragraph>
          تختلف طرق التقييم بحسب طبيعة الأصل المالي.
          ويمكن تقدير قيمة بعض الشركات باستخدام التدفقات
          النقدية المستقبلية أو مضاعفات التقييم، بينما
          تحتاج العملات والسلع إلى أساليب مختلفة تراعي
          العوامل الاقتصادية والنقدية والعرض والطلب.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="analysis-types"
        eyebrow="مناهج التحليل"
        title="أنواع التحليل الأساسي"
      >
        <Paragraph>
          يشمل التحليل الأساسي مجموعة من الأساليب التي
          تختلف وفق نوع البيانات المستخدمة وطريقة البدء
          في دراسة الأصل المالي.
        </Paragraph>

        <AnalysisTypesVisual />

        <SubHeading>
          التحليل الأساسي الكمي
        </SubHeading>

        <Paragraph>
          يعتمد التحليل الكمي على البيانات القابلة للقياس،
          مثل معدلات النمو والتضخم والفائدة، والإيرادات
          والأرباح ونسب التقييم والديون.
        </Paragraph>

        <SubHeading>
          التحليل الأساسي النوعي
        </SubHeading>

        <Paragraph>
          يهتم التحليل النوعي بعوامل يصعب التعبير عنها
          برقم واحد، مثل جودة إدارة الشركة وقدرتها التنافسية
          والاستقرار التنظيمي والسياسي وتوقعات المستثمرين.
        </Paragraph>

        <AnalysisDirectionVisual />

        <Paragraph>
          يبدأ منهج Top-Down بدراسة الاقتصاد العام، ثم
          ينتقل إلى القطاعات والأصول أو الشركات الفردية،
          بينما يبدأ منهج Bottom-Up بدراسة الأصل أو الشركة،
          ثم يضعها ضمن السياق الاقتصادي والقطاعي الأوسع.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="market-drivers"
        eyebrow="محركات الأسواق"
        title="ما أهم العوامل المؤثرة في التحليل الأساسي؟"
      >
        <Paragraph>
          تتأثر الأسواق المالية بمجموعة من العوامل
          المترابطة، ولا يمكن تفسير جميع التحركات
          السعرية بالاعتماد على مؤشر اقتصادي واحد.
        </Paragraph>

        <MarketDrivers />

        <SubHeading>
          العوامل الاقتصادية
        </SubHeading>

        <Paragraph>
          تشمل العوامل الاقتصادية النمو والتضخم والتوظيف
          والإنفاق الاستهلاكي والإنتاج والتجارة الخارجية،
          وتساعد على تقييم حالة الاقتصاد والتوقعات
          المرتبطة بالسياسات المستقبلية.
        </Paragraph>

        <SubHeading>
          السياسة النقدية والسياسة المالية
        </SubHeading>

        <Paragraph>
          تتعلق السياسة النقدية بقرارات البنوك المركزية
          وأدواتها المؤثرة في أسعار الفائدة والأوضاع
          المالية، بينما تتعلق السياسة المالية بقرارات
          الحكومات بشأن الإنفاق والضرائب والاقتراض.
        </Paragraph>

        <SubHeading>
          العوامل السياسية والجيوسياسية
        </SubHeading>

        <Paragraph>
          قد تغير الانتخابات والتوترات التجارية والعقوبات
          والأحداث الجيوسياسية توقعات المستثمرين بشأن
          النمو والتجارة الدولية والطاقة والمخاطر.
        </Paragraph>

        <Paragraph>
          ويمكن أن تؤثر هذه التطورات في تدفقات رؤوس الأموال
          والطلب على بعض الأصول، لكن طبيعة الاستجابة تختلف
          بحسب ظروف السوق والمعلومات التي كانت متاحة مسبقاً.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="monetary-policy"
        eyebrow="البنوك المركزية"
        title="السياسة النقدية وأسعار الفائدة في التحليل الأساسي"
      >
        <Paragraph>
          تعد قرارات البنوك المركزية من أبرز العوامل
          التي يهتم بها المحللون الأساسيون، خصوصاً في
          أسواق الفوركس والذهب والسندات والأسهم.
        </Paragraph>

        <Paragraph>
          وتستخدم البنوك المركزية أدوات مختلفة للتأثير
          في الأوضاع النقدية والمالية، وفق الأهداف
          والاختصاصات المحددة لكل بنك.
        </Paragraph>

        <MonetaryPolicyVisual />

        <SubHeading>
          ماذا يعني رفع أسعار الفائدة؟
        </SubHeading>

        <Paragraph>
          يشير رفع أسعار الفائدة المرجعية إلى تشديد
          أحد جوانب السياسة النقدية، وقد تنتقل آثاره
          إلى تكاليف الاقتراض والعوائد المالية والإنفاق
          والاستثمار وتقييمات الأصول.
        </Paragraph>

        <Paragraph>
          وقد يؤدي ارتفاع العوائد النسبية إلى تعزيز
          جاذبية عملة معينة في بعض الظروف، لكن ذلك
          يعتمد أيضاً على التضخم والمخاطر والسياسات
          النقدية في الاقتصادات الأخرى.
        </Paragraph>

        <SubHeading>
          ماذا يعني خفض أسعار الفائدة؟
        </SubHeading>

        <Paragraph>
          يمكن أن يمثل خفض الفائدة اتجاهاً نحو تيسير
          السياسة النقدية، وقد يساعد على تخفيف تكلفة
          التمويل ودعم النشاط الاقتصادي عندما تسمح
          الظروف بذلك.
        </Paragraph>

        <Paragraph>
          لكن خفض الفائدة قد يتزامن أيضاً مع تزايد
          مخاوف التباطؤ أو الركود، ولذلك لا يعني
          بالضرورة ارتفاع الأسهم أو انخفاض العملة
          بصورة تلقائية.
        </Paragraph>

        <InterestRateExample />

        <SubHeading>
          لماذا تؤثر توقعات الفائدة قبل صدور القرار؟
        </SubHeading>

        <Paragraph>
          لا ينتظر المشاركون في الأسواق دائماً الإعلان
          الرسمي لاتخاذ قراراتهم، بل يبنون توقعاتهم
          استناداً إلى البيانات الاقتصادية وتصريحات
          المسؤولين والتطورات المالية.
        </Paragraph>

        <Paragraph>
          ولهذا قد تتفاعل الأسواق بقوة مع تغير مسار
          الفائدة المتوقع، حتى عندما يقرر البنك المركزي
          تثبيت سعر الفائدة الحالي دون تغيير.
        </Paragraph>

        <InterestRatesCard />

        <Paragraph>
          يمكنك أيضاً متابعة{" "}
          <ArticleLink href={LINKS.fedRates}>
            أسعار الفائدة الأمريكية وقرارات الفيدرالي
          </ArticleLink>{" "}
          لفهم السياق النقدي المرتبط بالدولار والأسواق
          العالمية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="economic-indicators"
        eyebrow="البيانات الاقتصادية"
        title="أهم المؤشرات الاقتصادية في التحليل الأساسي"
      >
        <Paragraph>
          المؤشرات الاقتصادية هي بيانات إحصائية تساعد
          على قياس جوانب مختلفة من أداء الاقتصاد، مثل
          تغير الأسعار والنشاط الاقتصادي والتوظيف
          والإنفاق والإنتاج.
        </Paragraph>

        <EconomicIndicatorsTable />

        <SubHeading>
          مؤشر أسعار المستهلك CPI
        </SubHeading>

        <Paragraph>
          يقيس مؤشر أسعار المستهلك التغير في أسعار
          سلة من السلع والخدمات الاستهلاكية، ويعتبر
          أحد أبرز المقاييس المستخدمة لمتابعة التضخم.
        </Paragraph>

        <Paragraph>
          ويهتم المحللون بالتغير الشهري والسنوي والتضخم
          الأساسي، كما يدرسون مساهمة المكونات المختلفة
          في حركة المؤشر وطبيعة الضغوط السعرية.
        </Paragraph>

        <InflationVisual />

        <Paragraph>
          ويمكن أن تؤثر مفاجآت التضخم في توقعات السياسة
          النقدية وعوائد السندات وحركة العملات. وقد
          تناولنا هذه العلاقة بالتفصيل في مقالة{" "}
          <ArticleLink href={LINKS.inflationGold}>
            تأثير التضخم الأمريكي على أسعار الذهب
          </ArticleLink>.
        </Paragraph>

        <SubHeading>
          مؤشر أسعار المنتجين PPI
        </SubHeading>

        <Paragraph>
          يقيس مؤشر أسعار المنتجين تغير الأسعار التي
          يتلقاها المنتجون مقابل منتجاتهم أو خدماتهم،
          وقد يوفر معلومات عن بعض الضغوط السعرية
          المرتبطة بمراحل الإنتاج.
        </Paragraph>

        <Paragraph>
          ولا تنتقل تغيرات أسعار المنتجين بالضرورة إلى
          المستهلكين بالمقدار أو التوقيت نفسه.
        </Paragraph>

        <SubHeading>
          مؤشر أسعار نفقات الاستهلاك الشخصي PCE
        </SubHeading>

        <Paragraph>
          يقيس هذا المؤشر التغير في أسعار السلع والخدمات
          المرتبطة بالإنفاق الاستهلاكي، ويستخدم الاحتياطي
          الفيدرالي الأمريكي التضخم المقاس بمؤشر PCE
          مرجعاً أساسياً لهدف استقرار الأسعار على
          المدى الطويل.
        </Paragraph>

        <SubHeading>
          الناتج المحلي الإجمالي GDP
        </SubHeading>

        <Paragraph>
          يمثل الناتج المحلي الإجمالي قيمة السلع والخدمات
          النهائية المنتجة داخل الاقتصاد خلال فترة محددة.
          وتستخدم معدلات نمو الناتج الحقيقي لدراسة
          تغير النشاط الاقتصادي بعد استبعاد أثر الأسعار.
        </Paragraph>

        <Paragraph>
          وعند مقارنة بيانات النمو يجب الانتباه إلى
          طريقة عرضها، مثل النمو ربع السنوي أو السنوي
          أو معدل النمو الربع سنوي المحول إلى معدل سنوي.
        </Paragraph>

        <SubHeading>
          تقرير الوظائف غير الزراعية NFP
        </SubHeading>

        <Paragraph>
          يقيس تقرير الوظائف غير الزراعية الأمريكي تغير
          عدد الوظائف في القطاعات غير الزراعية وفق
          مسح المنشآت، ويصدر ضمن تقرير التوظيف الذي
          يتضمن أيضاً بيانات البطالة والأجور وغيرها.
        </Paragraph>

        <Paragraph>
          ولا يكفي رقم الوظائف وحده لفهم حالة سوق العمل،
          إذ يمكن أن تؤثر مراجعات البيانات ونمو الأجور
          ومعدل المشاركة والبطالة في تفسير التقرير.
        </Paragraph>

        <ReadingLink
          href={LINKS.nfpGold}
          title="تأثير تقرير الوظائف الأمريكي NFP على الذهب"
          description="شرح مفصل لتقرير التوظيف والبطالة والأجور ومراجعات البيانات واستجابة أسعار الذهب."
        />

        <SubHeading>
          مؤشر مديري المشتريات PMI
        </SubHeading>

        <Paragraph>
          يعتمد مؤشر مديري المشتريات على مسوح دورية
          للنشاط الاقتصادي في قطاعات مثل التصنيع
          والخدمات.
        </Paragraph>

        <Paragraph>
          وتشير القراءة التي تتجاوز 50 عادة إلى توسع
          النشاط الذي يقيسه المسح مقارنة بالفترة السابقة،
          بينما تشير القراءة الأقل من 50 إلى انكماشه.
          ولا يعني ذلك بالضرورة توسع الاقتصاد كله أو
          انكماشه.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="economic-calendar"
        eyebrow="قراءة الأخبار الاقتصادية"
        title="كيفية قراءة التقويم الاقتصادي في التداول"
      >
        <Paragraph>
          التقويم الاقتصادي Economic Calendar هو أداة
          تعرض مواعيد صدور البيانات الاقتصادية وقرارات
          البنوك المركزية والأحداث التي قد تؤثر في
          الأسواق المالية.
        </Paragraph>

        <Paragraph>
          ويعتبر من أهم أدوات التحليل الأساسي، لأنه
          يساعد على تنظيم متابعة المعلومات الاقتصادية
          ومقارنة القراءات الجديدة بتوقعات الأسواق
          والقراءات السابقة.
        </Paragraph>

        <EconomicCalendarExample />

        <SubHeading>
          ما المقصود بالقراءة السابقة Previous؟
        </SubHeading>

        <Paragraph>
          تمثل القراءة السابقة قيمة المؤشر خلال الفترة
          الماضية. وقد تختلف القيمة المعروضة بعد تحديث
          البيانات أو مراجعتها من الجهة الرسمية.
        </Paragraph>

        <SubHeading>
          ما المقصود بالقراءة المتوقعة Forecast؟
        </SubHeading>

        <Paragraph>
          تمثل القراءة المتوقعة تقديرات المحللين أو
          إجماعاً محسوباً وفق منهجية مزود البيانات قبل
          الإعلان. وقد تختلف هذه التوقعات بين مزودي
          التقويم الاقتصادي.
        </Paragraph>

        <SubHeading>
          ما المقصود بالقراءة الفعلية Actual؟
        </SubHeading>

        <Paragraph>
          تمثل القراءة الفعلية القيمة الجديدة التي
          أعلنت عنها الجهة المسؤولة عن إصدار المؤشر.
          وتستخدم مقارنتها بالتوقعات لفهم مقدار
          المفاجأة الاقتصادية Economic Surprise.
        </Paragraph>

        <Panel
          title="شرح عناصر التقويم الاقتصادي"
          icon={<CalendarDays size={21} />}
        >
          <DataTable
            headers={[
              "العنصر",
              "المصطلح",
              "التفسير",
            ]}
            rows={[
              [
                "وقت الخبر",
                "Release Time",
                "موعد الإعلان وفق التوقيت المعروض",
              ],
              [
                "العملة",
                "Currency",
                "العملة أو الاقتصاد المرتبط بالحدث",
              ],
              [
                "الأهمية",
                "Impact",
                "تصنيف تقديري لأهمية الحدث",
              ],
              [
                "السابق",
                "Previous",
                "قيمة الفترة السابقة",
              ],
              [
                "المتوقع",
                "Forecast",
                "تقديرات السوق قبل الإعلان",
              ],
              [
                "الفعلي",
                "Actual",
                "القيمة الجديدة المعلنة",
              ],
              [
                "المراجعة",
                "Revision",
                "تعديل لاحق لبيانات سابقة",
              ],
            ]}
          />
        </Panel>

        <EconomicCalendarCard />

        <Note
          title="الأخضر لا يعني الشراء والأحمر لا يعني البيع"
          tone="blue"
        >
          قد تعرض المفكرة الاقتصادية ألواناً لمقارنة
          البيانات الفعلية بالمتوقعة، لكن دلالة ارتفاع
          الرقم أو انخفاضه تختلف بحسب المؤشر وظروف
          الاقتصاد وتوقعات السياسة النقدية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="market-expectations"
        eyebrow="توقعات المستثمرين"
        title="ما معنى تسعير الأخبار مسبقاً Priced In؟"
      >
        <Paragraph>
          يشير مفهوم تسعير الأخبار مسبقاً إلى انعكاس
          توقعات المشاركين بشأن حدث اقتصادي محتمل
          على أسعار الأصول قبل وقوع الحدث أو إعلان
          النتيجة الرسمية.
        </Paragraph>

        <Paragraph>
          فعلى سبيل المثال، إذا توقعت قطاعات واسعة
          من السوق خفض أسعار الفائدة لفترة قبل انعقاد
          اجتماع البنك المركزي، فقد تتغير الأسعار
          تدريجياً استجابة لهذه التوقعات قبل صدور
          القرار نفسه.
        </Paragraph>

        <MarketExpectationsVisual />

        <SubHeading>
          لماذا يتحرك السوق عكس الخبر؟
        </SubHeading>

        <Paragraph>
          قد يكون الخبر إيجابياً مقارنة بالفترة السابقة
          لكنه أقل من توقعات المستثمرين. كما قد تتزامن
          القراءة الإيجابية مع بيانات أخرى سلبية،
          أو مع تغيرات في توقعات السياسة النقدية.
        </Paragraph>

        <Paragraph>
          وتؤثر أيضاً المراكز القائمة في السوق وعمليات
          جني الأرباح والسيولة والأخبار المتزامنة في
          طبيعة الاستجابة السعرية بعد الإعلان.
        </Paragraph>

        <ReadingLink
          href={LINKS.fedGold}
          title="كيف يتأثر الذهب بقرارات الفيدرالي الأمريكي؟"
          description="دراسة منشورة في بروكر العرب تتناول حركة الذهب بعد 41 قراراً للفيدرالي، وتوضح اختلاف الاستجابة من اجتماع إلى آخر."
        />
      </ArticleSection>

      <FeaturedPartnerCard broker={broker} />

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="forex-analysis"
        eyebrow="التحليل الأساسي للعملات"
        title="كيفية استخدام التحليل الأساسي في سوق الفوركس"
      >
        <Paragraph>
          يعتمد التحليل الأساسي للفوركس على المقارنة
          بين الأوضاع الاقتصادية والنقدية للدول أو
          المناطق التي تمثلها العملات المكونة لزوج
          العملات.
        </Paragraph>

        <Paragraph>
          فعند دراسة زوج اليورو مقابل الدولار EUR/USD،
          لا يكفي تحليل الاقتصاد الأمريكي وحده، بل
          يجب دراسة منطقة اليورو وتوقعات السياسة
          النقدية الأوروبية ومقارنتها بالولايات المتحدة.
        </Paragraph>

        <ForexComparisonVisual />

        <Paragraph>
          يوضح المثال الافتراضي وجود فرق في الفائدة
          والنمو والتضخم بين الاقتصادين. لكن تحديد
          اتجاه زوج العملات يتطلب أيضاً فهم التغيرات
          المتوقعة في هذه البيانات، وليس مقارنة
          القراءات الحالية فقط.
        </Paragraph>

        <SubHeading>
          ما علاقة فروق أسعار الفائدة بالعملات؟
        </SubHeading>

        <Paragraph>
          قد تؤثر فروق أسعار الفائدة والعوائد في توزيع
          رؤوس الأموال بين العملات، لكن هذه العلاقة
          تتغير بحسب توقعات المستثمرين ومخاطر العملة
          والتضخم وظروف الأسواق العالمية.
        </Paragraph>

        <Paragraph>
          ويستخدم بعض المحللين{" "}
          <ArticleLink href={LINKS.dxy}>
            مؤشر الدولار الأمريكي DXY
          </ArticleLink>{" "}
          لدراسة أداء الدولار مقابل مجموعة من العملات،
          مع مراعاة أنه لا يمثل جميع العملات العالمية.
        </Paragraph>

        <Paragraph>
          كما تتضمن مقالة{" "}
          <ArticleLink href={LINKS.dollarForecast}>
            توقعات الدولار الأمريكي
          </ArticleLink>{" "}
          مثالاً على استخدام العوامل الاقتصادية
          والنقدية في بناء سيناريوهات مستقبلية قابلة
          للتغيير عند صدور معلومات جديدة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="gold-analysis"
        eyebrow="تحليل المعادن الثمينة"
        title="التحليل الأساسي للذهب"
      >
        <Paragraph>
          يختلف التحليل الأساسي للذهب عن تحليل العملات
          أو الشركات، لأن الذهب لا يحقق أرباحاً تشغيلية
          أو يدفع فائدة دورية لحامله، وتتأثر أسعاره
          بمجموعة من العوامل النقدية والاستثمارية
          وعوامل العرض والطلب.
        </Paragraph>

        <GoldFactors />

        <SubHeading>
          العوائد الحقيقية والذهب
        </SubHeading>

        <Paragraph>
          تعبر العوائد الحقيقية عن العائد بعد مراعاة
          التضخم، وتساعد في تقييم جاذبية الأصول المدرة
          للعائد مقارنة بالأصول التي لا تدفع فائدة
          دورية، مثل الذهب.
        </Paragraph>

        <Paragraph>
          ويستخدم المحللون في بعض الحالات الفرق
          التقريبي بين العائد الاسمي والتضخم المتوقع
          لفهم العائد الحقيقي المتوقع، مع مراعاة تطابق
          الآفاق الزمنية وطبيعة البيانات.
        </Paragraph>

        <Panel
          title="مثال مبسط على حساب العائد الحقيقي المتوقع"
          icon={<Calculator size={21} />}
          footnote="مثال حسابي افتراضي باستخدام التقريب بالطرح."
        >
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            <MetricCard
              label="العائد الاسمي"
              value="5.0%"
            />

            <MetricCard
              label="التضخم المتوقع"
              value="3.0%"
              color="#b5892f"
            />

            <MetricCard
              label="العائد الحقيقي التقريبي"
              value="2.0%"
              color="#059669"
            />
          </div>
        </Panel>

        <Paragraph>
          وقد يؤدي تغير العوائد الحقيقية إلى تغير
          جاذبية الذهب، لكن عوامل أخرى مثل اتجاه
          الدولار والطلب الاستثماري ومشتريات البنوك
          المركزية والمخاطر العالمية قد تدعم الحركة
          أو تعاكسها.
        </Paragraph>

        <Paragraph>
          للمزيد حول خصائص هذا السوق، يمكنك الاطلاع على{" "}
          <ArticleLink href={LINKS.gold}>
            دليل تداول الذهب للمبتدئين
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="oil-analysis"
        eyebrow="تحليل أسواق الطاقة"
        title="التحليل الأساسي للنفط"
      >
        <Paragraph>
          يعتمد التحليل الأساسي للنفط بدرجة كبيرة
          على دراسة توازنات العرض والطلب العالمي،
          إلى جانب الأوضاع الاقتصادية والطاقة
          الإنتاجية والمخزونات والمخاطر الجيوسياسية.
        </Paragraph>

        <Panel
          title="أبرز العوامل المؤثرة في أسعار النفط"
          icon={<Globe2 size={21} />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <InfoCard title="عوامل العرض">
              <div className="space-y-2">
                <div>إنتاج الدول المصدرة للنفط.</div>
                <div>قرارات أوبك وشركائها.</div>
                <div>الطاقة الإنتاجية والاستثمارات.</div>
                <div>تعطل الإمدادات والنقل.</div>
              </div>
            </InfoCard>

            <InfoCard title="عوامل الطلب">
              <div className="space-y-2">
                <div>معدلات النمو الاقتصادي العالمي.</div>
                <div>النشاط الصناعي والنقل.</div>
                <div>الاستهلاك الموسمي للطاقة.</div>
                <div>التغير في مزيج مصادر الطاقة.</div>
              </div>
            </InfoCard>
          </div>
        </Panel>

        <Paragraph>
          كما تساعد تقارير مخزونات النفط والمنتجات
          النفطية في دراسة التوازنات قصيرة الأجل،
          مع ضرورة التمييز بين تغير المخزونات
          وتغير توقعات السوق.
        </Paragraph>

        <Paragraph>
          ولا يؤدي ارتفاع الإنتاج أو انخفاضه دائماً
          إلى حركة سعرية محددة، إذ يعتمد التأثير
          على مستوى الطلب ودرجة الالتزام بقرارات
          الإنتاج والتوقعات السابقة.
        </Paragraph>

        <ReadingLink
          href={LINKS.opec}
          title="كيف تؤثر قرارات أوبك على أسعار النفط؟"
          description="شرح العلاقة بين قرارات الإنتاج والعرض والطلب والمخزونات والأسواق المالية."
        />
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="stock-analysis"
        eyebrow="تحليل الشركات"
        title="التحليل الأساسي للأسهم"
      >
        <Paragraph>
          يركز التحليل الأساسي للأسهم على فهم أداء الشركة
          ومدى قدرتها على تحقيق الأرباح وتوليد التدفقات
          النقدية والنمو، بالإضافة إلى تقييم مركزها المالي
          ومخاطرها وموقعها التنافسي.
        </Paragraph>

        <Paragraph>
          وتختلف دراسة الشركات عن قراءة البيانات
          الاقتصادية الكلية، لأنها تتطلب الاطلاع على
          التقارير المالية والإفصاحات وخصائص القطاع
          الذي تعمل فيه الشركة.
        </Paragraph>

        <FinancialStatementsGrid />

        <SubHeading>
          تحليل الإيرادات والأرباح
        </SubHeading>

        <Paragraph>
          يساعد تحليل الإيرادات على فهم تطور النشاط
          التجاري للشركة، بينما توضح الأرباح مقدار
          ما يتبقى بعد احتساب المصروفات والتكاليف
          والعناصر الأخرى ذات الصلة.
        </Paragraph>

        <CompanyGrowthVisual />

        <Paragraph>
          في المثال الافتراضي، ارتفعت الإيرادات من
          100 مليون إلى 120 مليون دولار، وارتفع
          صافي الربح من 10 ملايين إلى 12 مليون دولار،
          أي بنسبة نمو تبلغ 20% في كل منهما.
        </Paragraph>

        <Paragraph>
          لكن هامش صافي الربح ظل عند 10% في الفترتين،
          مما يوضح أن نمو الأرباح لا يعني بالضرورة
          تحسن كفاءة الربحية بالنسبة إلى الإيرادات.
        </Paragraph>

        <SubHeading>
          أهمية التدفقات النقدية والديون
        </SubHeading>

        <Paragraph>
          قد تختلف الأرباح المحاسبية عن التدفقات النقدية
          الفعلية نتيجة اختلاف توقيت الاعتراف بالإيرادات
          والمصروفات والعناصر غير النقدية.
        </Paragraph>

        <Paragraph>
          ولذلك يهتم المحللون بمستويات السيولة والتدفقات
          النقدية التشغيلية والالتزامات وآجال الديون،
          إلى جانب أرقام الإيرادات والأرباح.
        </Paragraph>

        <Paragraph>
          كما يجب التمييز بين تقييم سهم الشركة وبين
          تداول عقد مالي مرتبط بسعره، وهو ما نوضحه
          في مقالة{" "}
          <ArticleLink href={LINKS.stocksVsCfds}>
            الفرق بين الأسهم وعقود الفروقات
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="stock-valuation"
        eyebrow="مؤشرات تقييم الأسهم"
        title="أهم النسب المالية المستخدمة في التحليل الأساسي"
      >
        <Paragraph>
          تستخدم النسب المالية لتسهيل دراسة أداء الشركات
          ومقارنتها عبر الفترات الزمنية أو مع شركات
          أخرى تتمتع بخصائص متقاربة.
        </Paragraph>

        <ValuationMetrics />

        <StockValuationExample />

        <SubHeading>
          هل مكرر الربحية المنخفض يعني أن السهم رخيص؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة، فقد يعكس مكرر الربحية المنخفض
          توقعات بتراجع الأرباح أو مخاطر خاصة بالشركة
          أو ضعف النمو، بينما قد يرتبط المكرر المرتفع
          بتوقعات نمو أكبر أو تقييم متفائل.
        </Paragraph>

        <Panel
          title="مقارنة افتراضية لمكرر الربحية بين شركتين"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "المؤشر",
              "الشركة A",
              "الشركة B",
            ]}
            rows={[
              [
                "سعر السهم",
                <Ltr>$24</Ltr>,
                <Ltr>$30</Ltr>,
              ],
              [
                "ربحية السهم",
                <Ltr>$1.20</Ltr>,
                <Ltr>$2.00</Ltr>,
              ],
              [
                "مكرر الربحية",
                <Ltr>20x</Ltr>,
                <Ltr>15x</Ltr>,
              ],
              [
                "نمو الأرباح المفترض",
                "15%",
                "2%",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          لا يمكن الحكم على الشركة الأفضل من مكرر
          الربحية وحده. فقد تختلف فرص النمو والديون
          والتدفقات النقدية والمخاطر بصورة جوهرية،
          حتى بين شركات القطاع نفسه.
        </Paragraph>

        <SubHeading>
          تقييم الشركات بالتدفقات النقدية المخصومة
        </SubHeading>

        <Paragraph>
          تعتمد طريقة التدفقات النقدية المخصومة DCF
          على تقدير التدفقات النقدية المستقبلية
          وتحويلها إلى قيمة حالية باستخدام معدل
          خصم يعكس القيمة الزمنية للنقود والمخاطر
          ذات الصلة بالنموذج.
        </Paragraph>

        <Paragraph>
          وقد تختلف نتائج التقييم بصورة كبيرة عند
          تغيير توقعات التدفقات المستقبلية أو معدل
          الخصم أو القيمة النهائية، ولذلك لا يمثل
          الناتج قيمة مؤكدة للسهم.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="market-indices"
        eyebrow="تحليل مؤشرات الأسهم"
        title="التحليل الأساسي للمؤشرات المالية"
      >
        <Paragraph>
          تمثل مؤشرات الأسهم أداء مجموعات من الشركات
          وفق منهجيات محددة، ولذلك يعتمد تحليلها
          الأساسي على دراسة العوامل الاقتصادية العامة
          وأداء القطاعات والشركات المكونة لها.
        </Paragraph>

        <Panel
          title="أمثلة على العوامل الأساسية للمؤشرات"
          icon={<BarChart3 size={21} />}
        >
          <DataTable
            headers={[
              "المؤشر",
              "عوامل مهمة عند التحليل",
            ]}
            rows={[
              [
                <ArticleLink href={LINKS.us30}>
                  داو جونز US30
                </ArticleLink>,
                "أرباح الشركات المكونة وحالة الاقتصاد الأمريكي",
              ],
              [
                <ArticleLink href={LINKS.nasdaq}>
                  ناسداك 100
                </ArticleLink>,
                "أداء الشركات التقنية والنمو وتوقعات العوائد",
              ],
              [
                <ArticleLink href={LINKS.sp500}>
                  S&P 500
                </ArticleLink>,
                "الأرباح المجمعة والأوضاع المالية والاقتصاد الكلي",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وقد تتأثر المؤشرات بصورة مختلفة بالخبر الاقتصادي
          نفسه، نتيجة اختلاف الشركات المكونة والأوزان
          القطاعية وطبيعة التوقعات التي تعتمد عليها
          تقييماتها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="practical-examples"
        eyebrow="التطبيق العملي"
        title="أمثلة عملية على التحليل الأساسي للأخبار الاقتصادية"
      >
        <Paragraph>
          تساعد الأمثلة الافتراضية على توضيح أهمية
          قراءة البيانات الاقتصادية ضمن سياقها الكامل،
          بدلاً من الاكتفاء بمقارنة الرقم الفعلي بالقراءة
          السابقة أو الاعتماد على لون الخبر.
        </Paragraph>

        <SubHeading>
          المثال الأول: بيانات التضخم الأمريكي
        </SubHeading>

        <InflationSurpriseExample />

        <Paragraph>
          في هذا المثال تراجع التضخم من 3.4% إلى 3.3%،
          مما يشير إلى تباطؤ معدل ارتفاع الأسعار مقارنة
          بالفترة السابقة.
        </Paragraph>

        <Paragraph>
          لكن السوق كان يتوقع انخفاض التضخم إلى 3.1%،
          ولذلك جاءت القراءة الفعلية أعلى من التوقعات
          بمقدار 0.2 نقطة مئوية.
        </Paragraph>

        <Paragraph>
          وقد تدفع هذه المفاجأة بعض المشاركين إلى
          إعادة تقييم توقعات مسار الفائدة، رغم أن
          معدل التضخم نفسه انخفض مقارنة بالفترة السابقة.
          وتعتمد نتيجة ذلك في الأسواق على بقية البيانات
          وظروف السوق.
        </Paragraph>

        <SubHeading>
          المثال الثاني: تقرير الوظائف غير الزراعية
        </SubHeading>

        <EmploymentExample />

        <Paragraph>
          في المثال الثاني، جاءت الوظائف الجديدة أعلى
          من المتوقع بمقدار 70 ألف وظيفة، لكن التقرير
          يتضمن في الوقت نفسه ارتفاعاً في البطالة
          ونمواً أضعف من المتوقع في الأجور، إلى جانب
          مراجعة سلبية للقراءة السابقة.
        </Paragraph>

        <Paragraph>
          ويوضح هذا المثال كيف يمكن أن تحمل أجزاء
          التقرير الاقتصادي الواحد إشارات مختلفة،
          دون أن توجد نتيجة سعرية حتمية يمكن استنتاجها
          من قراءة واحدة.
        </Paragraph>

        <Note
          title="اقرأ التقرير كاملاً وليس الرقم الرئيسي فقط"
          tone="amber"
        >
          قد تختلف قراءة السوق عن الانطباع الأول الناتج
          عن عنوان الخبر. وتساعد دراسة المكونات
          والمراجعات والتوقعات والسياق النقدي على
          تفسير المعلومات بصورة أكثر شمولاً.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="technical-vs-fundamental"
        eyebrow="مقارنة طرق التحليل"
        title="ما الفرق بين التحليل الأساسي والتحليل الفني؟"
      >
        <Paragraph>
          يركز التحليل الأساسي على دراسة العوامل
          المؤثرة في الاقتصاد وقيمة الأصول المالية،
          بينما يهتم التحليل الفني بدراسة حركة السعر
          والأنماط والاتجاهات التي تظهر على الرسوم
          البيانية.
        </Paragraph>

        <Panel
          title="مقارنة التحليل الأساسي والتحليل الفني"
          icon={<Scale size={21} />}
        >
          <DataTable
            headers={[
              "وجه المقارنة",
              "التحليل الأساسي",
              "التحليل الفني",
            ]}
            rows={[
              [
                "محور الدراسة",
                "العوامل الاقتصادية والمالية",
                "حركة السعر وبيانات السوق",
              ],
              [
                "مصادر البيانات",
                "التقارير والأخبار والقوائم المالية",
                "الرسوم البيانية والأسعار والحجم",
              ],
              [
                "الأدوات",
                "المؤشرات الاقتصادية والتقييم",
                "المؤشرات الفنية والنماذج",
              ],
              [
                "الهدف",
                "فهم العوامل المؤثرة وتقييم الأصول",
                "دراسة الاتجاهات والسلوك السعري",
              ],
              [
                "الإطار الزمني",
                "قصير إلى طويل الأجل",
                "قصير إلى طويل الأجل",
              ],
              [
                "القيود",
                "عدم اليقين في التوقعات والتقييم",
                "الإشارات الكاذبة وتغير ظروف السوق",
              ],
            ]}
          />
        </Panel>

        <SubHeading>
          كيفية الجمع بين التحليل الأساسي والفني
        </SubHeading>

        <Paragraph>
          يمكن استخدام التحليل الأساسي لفهم السياق
          الاقتصادي والعوامل التي تدفع توقعات السوق،
          بينما يستخدم التحليل الفني لدراسة انعكاس
          هذه العوامل على حركة الأسعار والاتجاهات
          والمستويات الفنية.
        </Paragraph>

        <Paragraph>
          فعند تغير توقعات الفائدة، يمكن دراسة أثر
          المعلومات الجديدة على تقييم السوق، ثم
          ملاحظة ما إذا كانت بنية السعر والزخم قد
          تغيرت بالفعل.
        </Paragraph>

        <ReadingLink
          href={LINKS.technicalAnalysis}
          title="ما هو التحليل الفني وكيف يستخدم في التداول؟"
          description="الدليل الكامل لقراءة الرسوم البيانية والاتجاهات والدعم والمقاومة والمؤشرات والنماذج الفنية."
        />

        <Paragraph>
          ويمكن متابعة القراءات الفنية الدورية من خلال{" "}
          <ArticleLink href={LINKS.technicalScanner}>
            صفحة التحليل الفني للأسواق المالية
          </ArticleLink>،
          مع الانتباه إلى حالة البيانات ووقت تحديثها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="advantages-limitations"
        eyebrow="القيمة والقيود"
        title="مميزات وعيوب التحليل الأساسي"
      >
        <Paragraph>
          يساعد التحليل الأساسي على فهم السياق الأوسع
          للأسواق المالية، إلا أن استخدامه يتطلب
          التعامل مع عدم اليقين وتغير التوقعات
          وتعدد العوامل المؤثرة.
        </Paragraph>

        <AdvantagesLimitations />

        <SubHeading>
          ما نسبة نجاح التحليل الأساسي؟
        </SubHeading>

        <Paragraph>
          لا توجد نسبة نجاح ثابتة يمكن تعميمها على
          التحليل الأساسي، لأنه يمثل مجموعة من الأساليب
          والافتراضات المختلفة وليس استراتيجية تداول
          واحدة ذات قواعد محددة.
        </Paragraph>

        <Paragraph>
          وحتى عندما تكون التوقعات الاقتصادية صحيحة،
          قد يختلف اتجاه السعر أو توقيت الحركة نتيجة
          تسعير المعلومات مسبقاً أو ظهور عوامل جديدة.
        </Paragraph>

        <Paragraph>
          لذلك يجب الفصل بين دقة التوقع الاقتصادي
          ونتائج التداول المالية، التي تتأثر أيضاً
          بحجم الصفقة والمخاطر وتكاليف التنفيذ.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 18
      ===================================================== */}

      <ArticleSection
        id="news-risk"
        eyebrow="إدارة مخاطر الأخبار"
        title="مخاطر التداول وقت صدور الأخبار الاقتصادية"
      >
        <Paragraph>
          قد ترتفع التقلبات وتتغير ظروف السيولة والتنفيذ
          خلال فترات صدور الأخبار المهمة، مما يجعل
          متابعة التحليل الأساسي مرتبطة بفهم مخاطر
          السوق وليس فقط دراسة اتجاه الأسعار المتوقع.
        </Paragraph>

        <NewsRiskVisual />

        <Paragraph>
          يمكن أن يتسع{" "}
          <ArticleLink href={LINKS.spread}>
            السبريد
          </ArticleLink>{" "}
          أثناء التقلبات، كما قد يؤدي{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>{" "}
          إلى تنفيذ الأوامر بأسعار مختلفة عن المستويات
          المطلوبة.
        </Paragraph>

        <Paragraph>
          وقد تظهر أيضاً{" "}
          <ArticleLink href={LINKS.gaps}>
            فجوات سعرية
          </ArticleLink>{" "}
          نتيجة الانتقال السريع بين مستويات الأسعار
          أو تغير المعلومات المتاحة أثناء إغلاق السوق.
        </Paragraph>

        <Panel
          title="الأخطاء الشائعة في التحليل الأساسي"
          icon={<AlertTriangle size={21} />}
        >
          <DataTable
            headers={[
              "الخطأ",
              "المشكلة الناتجة",
            ]}
            rows={[
              [
                "الاعتماد على رقم اقتصادي واحد",
                "تجاهل بقية أجزاء التقرير",
              ],
              [
                "مقارنة الفعلي بالسابق فقط",
                "عدم مراعاة توقعات السوق",
              ],
              [
                "تجاهل مراجعات البيانات",
                "الاستناد إلى معلومات تغيرت",
              ],
              [
                "اعتبار كل رفع للفائدة إيجابياً للعملة",
                "تجاهل السياق والتوقعات النسبية",
              ],
              [
                "تجاهل تسعير الأخبار مسبقاً",
                "عدم فهم استجابة السوق الفعلية",
              ],
              [
                "الاعتماد على الشائعات",
                "استخدام معلومات غير موثقة",
              ],
              [
                "تجاهل تكاليف التنفيذ",
                "تقديرات غير واقعية للنتائج",
              ],
              [
                "استخدام رافعة مالية مرتفعة",
                "تضخيم آثار الحركة المعاكسة",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          وتزداد أهمية إدارة التعرض المالي نتيجة
          تأثير{" "}
          <ArticleLink href={LINKS.leverage}>
            الرافعة المالية
          </ArticleLink>{" "}
          في حجم الأرباح والخسائر المحتملة مقارنة
          برأس المال.
        </Paragraph>

        <ReadingLink
          href={LINKS.riskManagement}
          title="إدارة المخاطر ورأس المال في الفوركس"
          description="شرح متكامل لنسبة المخاطرة وحجم اللوت ووقف الخسارة والعائد إلى المخاطرة والتراجع في الحساب."
        />

        <Panel
          title="حاسبات التداول وإدارة المخاطر"
          icon={<Calculator size={21} />}
        >
          <div className="grid gap-2.5 sm:grid-cols-3">
            <ReadingLink
              href={LINKS.riskCalculator}
              title="حاسبة المخاطر"
              description="حساب التعرض المالي الافتراضي."
            />

            <ReadingLink
              href={LINKS.lotCalculator}
              title="حاسبة حجم اللوت"
              description="تقدير حجم الصفقة وفق المدخلات."
            />

            <ReadingLink
              href={LINKS.profitCalculator}
              title="حاسبة الربح والخسارة"
              description="حساب نتائج حركة سعرية افتراضية."
            />
          </div>
        </Panel>
      </ArticleSection>

      {/* =====================================================
          SECTION 19
      ===================================================== */}

      <ArticleSection
        id="learning-path"
        eyebrow="تعلم التحليل الأساسي"
        title="كيف تتعلم التحليل الأساسي من الصفر؟"
      >
        <Paragraph>
          يبدأ تعلم التحليل الأساسي بفهم المفاهيم
          الاقتصادية الرئيسية، ثم الانتقال إلى قراءة
          البيانات وفهم العلاقة بين المؤشرات والسياسات
          النقدية وتوقعات الأسواق.
        </Paragraph>

        <LearningPath />

        <Paragraph>
          ويمكن دراسة البيانات المنشورة ومقارنتها
          بالتوقعات السابقة، وتسجيل استجابة السوق
          بعد صدورها، ثم مراجعة العوامل المتزامنة
          التي ربما ساهمت في الحركة.
        </Paragraph>

        <Paragraph>
          كما تساعد متابعة البيانات الرسمية الصادرة
          عن البنوك المركزية والهيئات الإحصائية
          والجهات التنظيمية على فهم المؤشرات بعيداً
          عن التفسيرات المبسطة أو الأخبار غير الموثقة.
        </Paragraph>

        <Paragraph>
          يمكنك متابعة المزيد من التحليلات والدراسات
          في قسم{" "}
          <ArticleLink href={LINKS.economicArticles}>
            الأسواق المالية والاقتصاد العالمي
          </ArticleLink>{" "}
          في بروكر العرب، الذي يغطي عدداً من العوامل
          المؤثرة في العملات والذهب والنفط والأسهم.
        </Paragraph>

        <Note
          title="الهدف من تعلم التحليل الأساسي"
          tone="blue"
        >
          الهدف ليس حفظ قاعدة ثابتة تربط كل خبر
          اقتصادي باتجاه معين للسعر، وإنما فهم
          كيفية تغير التوقعات وتفاعل العوامل
          الاقتصادية والمالية مع ظروف السوق المختلفة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 20
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المتداولين"
        title="الأسئلة الشائعة حول التحليل الأساسي"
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
          title="خلاصة التحليل الأساسي في الأسواق المالية"
          icon={<CheckCircle2 size={21} />}
        >
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-8 text-slate-700 sm:p-5 sm:text-sm">
            <p className="!m-0">
              التحليل الأساسي هو أسلوب لدراسة العوامل
              الاقتصادية والمالية والسياسية المؤثرة في
              قيمة الأصول وحركة الأسواق المالية.
            </p>

            <p className="!m-0">
              وتشمل أدواته الأساسية متابعة أسعار الفائدة
              والتضخم والنمو الاقتصادي وسوق العمل
              والسياسات النقدية، إلى جانب القوائم
              المالية للشركات وعوامل العرض والطلب.
            </p>

            <p className="!m-0">
              وتعد مقارنة البيانات الفعلية بالتوقعات
              والقراءات السابقة من أهم خطوات فهم
              الأخبار الاقتصادية، مع مراعاة احتمالية
              تسعير بعض المعلومات مسبقاً في الأسواق.
            </p>

            <p className="!m-0">
              ولا يضمن التحليل الأساسي توقع حركة
              الأسعار بشكل مؤكد، لكنه يوفر إطاراً
              لفهم العوامل المؤثرة في الأسواق ويمكن
              دمجه مع التحليل الفني وإدارة المخاطر
              ضمن عملية تحليل متكاملة.
            </p>
          </div>
        </Panel>

        <References />

        <Note
          title="تنبيه بشأن مخاطر التداول"
          tone="amber"
        >
          يقدم بروكر العرب محتوى تعليمياً ومعلوماتياً
          حول الأسواق المالية والتحليل الأساسي،
          ولا يقدم توصيات استثمارية شخصية أو ضمانات
          بشأن نتائج التداول.

          جميع القيم والأرقام والسيناريوهات الاقتصادية
          والمالية الافتراضية المستخدمة في الأمثلة
          والرسوم التوضيحية مقدمة لأغراض تعليمية،
          ولا تمثل توقعات حالية أو توصيات للشراء والبيع.

          ينطوي تداول الفوركس وعقود الفروقات والأدوات
          المالية ذات الرافعة المالية على مخاطر
          مرتفعة قد تؤدي إلى خسارة جزء من رأس المال
          أو كله، وقد تتجاوز الخسائر مبلغ الإيداع
          في بعض الحالات بحسب طبيعة المنتج والكيان
          القانوني والحماية المطبقة على الحساب.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}