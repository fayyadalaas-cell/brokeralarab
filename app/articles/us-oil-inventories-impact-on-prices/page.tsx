import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Activity,
  TrendingUp,
  TrendingDown,
  BarChart3,
  CalendarDays,
  Clock3,
  Database,
  Droplets,
  Factory,
  Globe2,
  Scale,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  ArrowLeft,
  ExternalLink,
  Star,
  Target,
  Layers3,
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

const SLUG = "us-oil-inventories-impact-on-prices";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "تأثير مخزونات النفط الأمريكية على أسعار النفط",

  seoTitle: "تأثير مخزونات النفط الأمريكية على أسعار النفط",

  shortTitle: "مخزونات النفط الأمريكية وأسعار النفط",

  description:
    "تعرف على تأثير مخزونات النفط الأمريكية على أسعار النفط، والفرق بين تقريري EIA وAPI، ومواعيد صدور البيانات وكيفية تحليلها وتأثيرها على خام برنت وغرب تكساس.",

  subcategory: CATEGORY,

  articleType: "مقالة تحليلية في أسواق الطاقة",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-30",

  modified: "2026-12-30",

  heroAlt:
    "مخزونات النفط الأمريكية ومستودعات النفط الخام وتأثير بيانات العرض والطلب على أسعار خام برنت وغرب تكساس",

  heroCaption:
    "تعد تغيرات مخزونات النفط الأمريكية من المؤشرات المهمة لتقييم توازن العرض والطلب في أسواق الطاقة العالمية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  articles: "/articles",

  calendar: "/tools/economic-calendar",

  fundamentalAnalysis:
    "/articles/what-is-fundamental-analysis",

  technicalAnalysis:
    "/articles/what-is-technical-analysis",

  naturalGas:
    "/articles/factors-affecting-natural-gas-prices",

  vix:
    "/articles/vix-volatility-index",

  riskManagement:
    "/articles/forex-risk-money-management",

  leverage:
    "/articles/high-leverage-trading-risks",

  slippage:
    "/articles/forex-slippage",

  spread:
    "/articles/fixed-vs-variable-spread",

  marketHours:
    "/articles/forex-market-hours",

  lotCalculator:
    "/tools/lot-size-calculator",

  riskCalculator:
    "/tools/risk-calculator",

  profitCalculator:
    "/tools/profit-calculator",

  learnTrading:
    "/learn-trading",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const SOURCES = {
  eia:
    "https://www.eia.gov/petroleum/supply/weekly/",

  eiaSchedule:
    "https://www.eia.gov/petroleum/supply/weekly/schedule.php",

  eiaBalance:
    "https://www.eia.gov/finance/markets/crudeoil/balance.php",

  api:
    "https://www.api.org/energy-insights/statistics/wsb",

  historicalStocks:
    "https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=W&n=PET&s=WCESTUS1",

  historicalPrices:
    "https://www.eia.gov/dnav/pet/hist/rwtcd.htm",

  negativeOil:
    "https://www.eia.gov/todayinenergy/detail.php?id=43495",

  harvey:
    "https://www.eia.gov/outlooks/steo/archives/sep17.pdf",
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
    "مخزونات النفط الأمريكية",
    "مخزون النفط الخام",
    "أسعار النفط",
    "أسواق الطاقة",
    "النفط الأمريكي",
    "خام برنت",
    "غرب تكساس",
    "EIA",
    "API",
    "WTI",
    "Brent Crude",
    "Crude Oil Inventories",
  ],

  keywords: [
    "مخزونات النفط الأمريكية",
    "تأثير مخزونات النفط الأمريكية على الأسعار",
    "مخزون النفط الأمريكي الخام",
    "موعد صدور مخزونات النفط الأمريكية",
    "تقرير مخزونات النفط الأمريكية",
    "مخزون النفط الأمريكي اليوم",
    "تقرير مخزون النفط EIA",
    "تقرير النفط API",
    "الفرق بين EIA وAPI",
    "تأثير انخفاض مخزونات النفط",
    "تأثير ارتفاع مخزونات النفط",
    "تأثير مخزون النفط على خام برنت",
    "مخزونات كوشينغ",
    "الاحتياطي النفطي الاستراتيجي الأمريكي",
    "تحليل أخبار النفط",
    "تداول النفط وقت الأخبار",
    "موعد تقرير النفط بتوقيت السعودية",
    "مخزونات البنزين الأمريكية",
    "العرض والطلب على النفط",
  ],

  about: [
    {
      "@type": "Thing",
      name: "US Crude Oil Inventories",
    },
    {
      "@type": "Thing",
      name: "Energy Information Administration",
    },
    {
      "@type": "Thing",
      name: "American Petroleum Institute",
    },
    {
      "@type": "Thing",
      name: "West Texas Intermediate",
    },
    {
      "@type": "Thing",
      name: "Brent Crude Oil",
    },
    {
      "@type": "Thing",
      name: "Strategic Petroleum Reserve",
    },
    {
      "@type": "Thing",
      name: "Oil Supply and Demand",
    },
  ],

  sources: [],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "what-are-oil-inventories",
    label: "ما هي مخزونات النفط الأمريكية؟",
  },
  {
    id: "why-inventories-matter",
    label: "أهمية المخزونات في تسعير النفط",
  },
  {
    id: "eia-vs-api",
    label: "الفرق بين تقريري EIA وAPI",
  },
  {
    id: "release-time",
    label: "موعد صدور مخزونات النفط الأمريكية",
  },
  {
    id: "commercial-vs-strategic",
    label: "المخزون التجاري والاحتياطي الاستراتيجي",
  },
  {
    id: "how-to-read",
    label: "كيفية قراءة تقرير مخزونات النفط",
  },
  {
    id: "price-impact",
    label: "تأثير ارتفاع وانخفاض المخزونات",
  },
  {
    id: "unexpected-reactions",
    label: "لماذا يتحرك النفط عكس نتائج التقرير؟",
  },
  {
    id: "cushing-inventories",
    label: "أهمية مخزونات كوشينغ",
  },
  {
    id: "petroleum-products",
    label: "مخزونات البنزين ونواتج التقطير",
  },
  {
    id: "production-and-refineries",
    label: "الإنتاج والمصافي والواردات والصادرات",
  },
  {
    id: "oil-trading-brokers",
    label: "شركات تداول النفط",
  },
  {
    id: "wti-vs-brent",
    label: "تأثير المخزونات على خام برنت وWTI",
  },
  {
    id: "futures-curve",
    label: "المخزونات ومنحنى العقود الآجلة",
  },
  {
    id: "other-markets",
    label: "التأثير على العملات والأسهم والتضخم",
  },
  {
    id: "historical-examples",
    label: "أمثلة تاريخية على تأثير المخزونات",
  },
  {
    id: "trading-risks",
    label: "مخاطر التداول وقت صدور التقرير",
  },
  {
    id: "economic-calendar",
    label: "متابعة بيانات المخزونات",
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
    question: "ما هي مخزونات النفط الأمريكية؟",
    answer:
      "هي كميات النفط المخزنة داخل الولايات المتحدة في منشآت التخزين والمصافي وخطوط الأنابيب وغيرها من المرافق. ويشير مؤشر مخزون النفط الخام في التقويم الاقتصادي عادة إلى التغير الأسبوعي في المخزونات التجارية باستثناء الاحتياطي النفطي الاستراتيجي.",
  },
  {
    question: "متى يصدر تقرير مخزونات النفط الأمريكية؟",
    answer:
      "يصدر تقرير إدارة معلومات الطاقة الأمريكية EIA عادة يوم الأربعاء الساعة 10:30 صباحاً بتوقيت نيويورك، وقد يتغير اليوم أو الوقت خلال بعض العطلات الرسمية الأمريكية.",
  },
  {
    question: "متى يصدر تقرير مخزونات النفط بتوقيت السعودية؟",
    answer:
      "يصدر تقرير EIA عادة الساعة 5:30 مساءً بتوقيت السعودية خلال التوقيت الصيفي الأمريكي والساعة 6:30 مساءً خلال التوقيت الشتوي، باستثناء أيام العطلات أو التعديلات الرسمية على جدول الإصدار.",
  },
  {
    question: "هل انخفاض مخزونات النفط يؤدي إلى ارتفاع الأسعار؟",
    answer:
      "قد يدعم انخفاض المخزونات أسعار النفط، خصوصاً عندما يكون الانخفاض أكبر من توقعات السوق. لكن اتجاه الأسعار يتأثر أيضاً بالإنتاج والصادرات والمصافي والمخزونات الأخرى والتطورات الاقتصادية والجيوسياسية.",
  },
  {
    question: "لماذا ينخفض النفط رغم انخفاض المخزونات؟",
    answer:
      "قد يحدث ذلك عندما يكون انخفاض المخزونات أقل من المتوقع، أو عندما تكشف البيانات الأخرى عن ضعف الطلب على المنتجات النفطية، أو بسبب عوامل مثل ارتفاع الإنتاج أو تراجع توقعات النمو الاقتصادي.",
  },
  {
    question: "ما الفرق بين تقرير EIA وتقرير API؟",
    answer:
      "يصدر تقرير API عن معهد البترول الأمريكي، وهو مؤسسة تمثل قطاع النفط والغاز، بينما يصدر تقرير EIA عن إدارة معلومات الطاقة الحكومية. ويصدر تقرير API عادة قبل تقرير EIA، وقد تختلف نتائجهما بسبب اختلاف البيانات وطرق إعداد التقديرات.",
  },
  {
    question: "هل تشمل مخزونات النفط الأمريكية الاحتياطي الاستراتيجي؟",
    answer:
      "يعرض تقرير EIA بيانات المخزونات التجارية والاحتياطي النفطي الاستراتيجي، إلا أن مؤشر التغير الأسبوعي في مخزونات النفط الخام الذي يتابعه المتداولون يستثني عادة الاحتياطي الاستراتيجي.",
  },
  {
    question: "هل يؤثر تقرير المخزونات الأمريكية على خام برنت؟",
    answer:
      "نعم، قد تؤثر البيانات الأمريكية على خام برنت بسبب ترابط أسواق النفط العالمية، لكن خام غرب تكساس WTI يكون غالباً أكثر ارتباطاً بالتغيرات المباشرة في المخزونات والإنتاج والتخزين داخل الولايات المتحدة.",
  },
  {
    question: "ما المقصود بمخزونات كوشينغ؟",
    answer:
      "هي مخزونات النفط الخام في مركز كوشينغ بولاية أوكلاهوما، والذي يمثل نقطة تسليم مادية مهمة لعقود خام غرب تكساس الآجلة في بورصة نايمكس.",
  },
  {
    question: "هل يمكن معرفة اتجاه النفط من تقرير المخزونات فقط؟",
    answer:
      "لا، يمثل تقرير المخزونات أحد عناصر التحليل الأساسي لأسعار النفط، ولا يكفي بمفرده للتنبؤ بحركة الأسعار أو ضمان نتائج التداول.",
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
   BROKER DATABASE
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "xm",
  "equiti",
];

const BROKER_DETAILS: Record<string, string> = {
  exness:
    "توفر أدوات تداول مرتبطة بأسعار خام غرب تكساس وخام برنت، وفق مواصفات الحساب والكيان القانوني.",

  xm:
    "توفر مجموعة من عقود الفروقات على منتجات الطاقة، بما فيها أدوات مرتبطة بالنفط الأمريكي وخام برنت.",

  equiti:
    "توفر أدوات مرتبطة بأسواق النفط والطاقة، بما فيها خام غرب تكساس وبرنت وفق شروط التداول المتاحة.",
};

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
        "[US Oil Inventories Arabic]",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as BrokerRow[];

    return BROKER_SLUGS.flatMap((slug) => {
      const broker = brokers.find(
        (item) => item.slug === slug
      );

      if (!broker) return [];

      return [
        {
          ...broker,

          displayName:
            broker.name_en ||
            broker.name ||
            broker.slug,
        },
      ];
    });
  } catch (error) {
    console.error(
      "[US Oil Inventories Arabic]",
      error
    );

    return [];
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

function getBrokerRating(
  value: number | string | null
): number | null {
  if (
    value === null ||
    String(value).trim() === ""
  ) {
    return null;
  }

  const rating = Number(value);

  return (
    Number.isFinite(rating) &&
    rating > 0 &&
    rating <= 5
  )
    ? rating
    : null;
}

/* =========================================================
   SHARED COMPONENTS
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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function ExternalSource({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </a>
  );
}

function Num({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block whitespace-nowrap tabular-nums ${className}`}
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
    <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-4 py-3.5 sm:px-5 sm:py-4">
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
                key={header}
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
              className="border-t border-slate-200 even:bg-slate-50/80"
            >
              {row.map((cell, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`break-words px-2.5 py-3.5 align-middle !text-[12px] leading-6 text-slate-700 sm:px-5 sm:py-4 sm:!text-[15px] ${
                    columnIndex === 0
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

function InfoCard({
  label,
  value,
  color = "text-[#102747]",
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="flex min-h-[105px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-4 text-center">
      <div
        dir="ltr"
        className={`text-xl font-black tabular-nums sm:text-[27px] ${color}`}
      >
        {value}
      </div>

      <div className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-[13px]">
        {label}
      </div>
    </div>
  );
}

/* =========================================================
   INVENTORY AND PRICE RELATIONSHIP
========================================================= */

function SupplyDemandVisual() {
  return (
    <Panel
      title="العلاقة بين تغير المخزونات وأسعار النفط"
      icon={<Activity size={22} />}
      footnote="يمثل الرسم العلاقة الاقتصادية المحتملة عند ثبات العوامل الأخرى، وليس قاعدة مضمونة لحركة الأسعار."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 p-4">
            <div className="text-sm font-black text-[#102747] sm:text-base">
              ارتفاع المخزونات
            </div>

            <TrendingUp
              size={24}
              className="text-[#176ac8]"
            />
          </div>

          <div className="p-4 sm:p-5">
            <div
              dir="ltr"
              aria-hidden="true"
              className="flex h-28 items-end justify-center gap-4 rounded-xl bg-slate-50 px-5 pt-4 sm:h-36"
            >
              {[32, 49, 70, 92].map(
                (height, index) => (
                  <div
                    key={index}
                    className="w-10 rounded-t-md bg-[#176ac8] sm:w-14"
                    style={{
                      height: `${height}%`,
                    }}
                  />
                )
              )}
            </div>

            <div className="mt-4 text-center text-xs leading-6 text-slate-500 sm:text-sm">
              المعروض المتاح يفوق الاستهلاك
              أو تدفقات السحب من المخزون.
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-red-50 p-3 font-black text-red-600">
              <TrendingDown size={21} />

              ضغط هبوطي محتمل
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 p-4">
            <div className="text-sm font-black text-[#102747] sm:text-base">
              انخفاض المخزونات
            </div>

            <TrendingDown
              size={24}
              className="text-[#176ac8]"
            />
          </div>

          <div className="p-4 sm:p-5">
            <div
              dir="ltr"
              aria-hidden="true"
              className="flex h-28 items-end justify-center gap-4 rounded-xl bg-slate-50 px-5 pt-4 sm:h-36"
            >
              {[92, 70, 49, 32].map(
                (height, index) => (
                  <div
                    key={index}
                    className="w-10 rounded-t-md bg-[#176ac8] sm:w-14"
                    style={{
                      height: `${height}%`,
                    }}
                  />
                )
              )}
            </div>

            <div className="mt-4 text-center text-xs leading-6 text-slate-500 sm:text-sm">
              تراجع المعروض المتاح في المخزون
              مقارنة بالتدفقات الخارجة منه.
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-emerald-50 p-3 font-black text-emerald-700">
              <TrendingUp size={21} />

              دعم صعودي محتمل
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   EIA VS API COMPARISON
========================================================= */

function ReportComparison() {
  return (
    <Panel
      title="مقارنة تقرير EIA وتقرير API"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "وجه المقارنة",
          "تقرير EIA",
          "تقرير API",
        ]}
        rows={[
          [
            "الجهة المصدرة",
            "إدارة معلومات الطاقة",
            "معهد البترول الأمريكي",
          ],
          [
            "طبيعة الجهة",
            "جهة حكومية",
            "مؤسسة تابعة للقطاع",
          ],
          [
            "يوم الإصدار المعتاد",
            "الأربعاء",
            "الثلاثاء",
          ],
          [
            "توقيت نيويورك",
            <Num key="time">10:30 AM</Num>,
            <Num key="time">4:30 PM</Num>,
          ],
          [
            "المحتويات",
            "بيانات النفط والمنتجات والإنتاج والمصافي",
            "تقديرات النفط والمنتجات وعمليات القطاع",
          ],
          [
            "الوصول إلى التقرير",
            "متاح مجاناً",
            "النشرة التفصيلية عبر الاشتراك",
          ],
          [
            "دوره في السوق",
            "مرجع حكومي أسبوعي",
            "قراءة مبكرة قبل التقرير الحكومي",
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   RELEASE TIME TABLE
========================================================= */

type ReportTime = {
  time: string;
  day: string;
};

type CountryTime = {
  country: string;
  flag: string;
  summer: ReportTime;
  winter: ReportTime;
};

function TimeCell({
  time,
  day,
}: ReportTime) {
  return (
    <div className="flex flex-col items-center justify-center gap-1">
      <Num className="font-black text-[#102747]">
        {time}
      </Num>

      <span className="text-[10px] leading-4 text-slate-500 sm:text-xs">
        {day}
      </span>
    </div>
  );
}

function CountryLabel({
  country,
  flag,
}: {
  country: string;
  flag: string;
}) {
  return (
    <div className="flex flex-col items-start gap-1.5">
      <span>{country}</span>

      <img
        src={`/flags/${flag}.svg`}
        alt=""
        width={27}
        height={18}
        className="!m-0 !h-[18px] !w-[27px] rounded-sm object-cover shadow-sm"
      />
    </div>
  );
}

const EIA_TIMES: CountryTime[] = [
  {
    country: "الولايات المتحدة – نيويورك",
    flag: "us",

    summer: {
      time: "10:30",
      day: "الأربعاء",
    },

    winter: {
      time: "10:30",
      day: "الأربعاء",
    },
  },
  {
    country: "السعودية",
    flag: "sa",

    summer: {
      time: "17:30",
      day: "الأربعاء",
    },

    winter: {
      time: "18:30",
      day: "الأربعاء",
    },
  },
  {
    country: "الإمارات",
    flag: "ae",

    summer: {
      time: "18:30",
      day: "الأربعاء",
    },

    winter: {
      time: "19:30",
      day: "الأربعاء",
    },
  },
  {
    country: "الكويت",
    flag: "kw",

    summer: {
      time: "17:30",
      day: "الأربعاء",
    },

    winter: {
      time: "18:30",
      day: "الأربعاء",
    },
  },
  {
    country: "قطر",
    flag: "qa",

    summer: {
      time: "17:30",
      day: "الأربعاء",
    },

    winter: {
      time: "18:30",
      day: "الأربعاء",
    },
  },
  {
    country: "البحرين",
    flag: "bh",

    summer: {
      time: "17:30",
      day: "الأربعاء",
    },

    winter: {
      time: "18:30",
      day: "الأربعاء",
    },
  },
  {
    country: "عُمان",
    flag: "om",

    summer: {
      time: "18:30",
      day: "الأربعاء",
    },

    winter: {
      time: "19:30",
      day: "الأربعاء",
    },
  },
  {
    country: "الأردن",
    flag: "jo",

    summer: {
      time: "17:30",
      day: "الأربعاء",
    },

    winter: {
      time: "18:30",
      day: "الأربعاء",
    },
  },
];

const API_TIMES: CountryTime[] = [
  {
    country: "السعودية",
    flag: "sa",

    summer: {
      time: "23:30",
      day: "الثلاثاء",
    },

    winter: {
      time: "00:30",
      day: "الأربعاء",
    },
  },
  {
    country: "الإمارات",
    flag: "ae",

    summer: {
      time: "00:30",
      day: "الأربعاء",
    },

    winter: {
      time: "01:30",
      day: "الأربعاء",
    },
  },
  {
    country: "الكويت",
    flag: "kw",

    summer: {
      time: "23:30",
      day: "الثلاثاء",
    },

    winter: {
      time: "00:30",
      day: "الأربعاء",
    },
  },
  {
    country: "قطر",
    flag: "qa",

    summer: {
      time: "23:30",
      day: "الثلاثاء",
    },

    winter: {
      time: "00:30",
      day: "الأربعاء",
    },
  },
  {
    country: "البحرين",
    flag: "bh",

    summer: {
      time: "23:30",
      day: "الثلاثاء",
    },

    winter: {
      time: "00:30",
      day: "الأربعاء",
    },
  },
  {
    country: "عُمان",
    flag: "om",

    summer: {
      time: "00:30",
      day: "الأربعاء",
    },

    winter: {
      time: "01:30",
      day: "الأربعاء",
    },
  },
  {
    country: "الأردن",
    flag: "jo",

    summer: {
      time: "23:30",
      day: "الثلاثاء",
    },

    winter: {
      time: "00:30",
      day: "الأربعاء",
    },
  },
];

function ReportTimes({
  title,
  countries,
}: {
  title: string;
  countries: CountryTime[];
}) {
  return (
    <Panel
      title={title}
      icon={<Clock3 size={22} />}
      footnote="الأوقات بنظام 24 ساعة. يشير التوقيت الصيفي والشتوي إلى التوقيت المعمول به في الولايات المتحدة. قد تتغير المواعيد خلال العطلات."
    >
      <DataTable
        headers={[
          "الدولة",
          "التوقيت الصيفي الأمريكي",
          "التوقيت الشتوي الأمريكي",
        ]}
        rows={countries.map((item) => [
          <CountryLabel
            key="country"
            country={item.country}
            flag={item.flag}
          />,

          <TimeCell
            key="summer"
            {...item.summer}
          />,

          <TimeCell
            key="winter"
            {...item.winter}
          />,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   COMMERCIAL INVENTORY VS SPR
========================================================= */

function InventoryTypes() {
  return (
    <Panel
      title="المخزونات التجارية مقابل الاحتياطي الاستراتيجي"
      icon={<Database size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf2fb] text-[#176ac8]">
            <Factory size={26} />
          </div>

          <h4 className="!mb-0 !mt-4 text-base font-black text-[#102747]">
            المخزونات التجارية
          </h4>

          <div className="mt-1 text-xs text-slate-500">
            Commercial Crude Oil Stocks
          </div>

          <div className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
            <div>• تحتفظ بها منشآت القطاع النفطي.</div>

            <div>• تستخدم في العمليات التجارية والتكرير.</div>

            <div>• تعكس تغيرات الإمدادات والطلب.</div>

            <div>• تمثل أساس مؤشر مخزون الخام الأسبوعي.</div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <ShieldCheck size={26} />
          </div>

          <h4 className="!mb-0 !mt-4 text-base font-black text-[#102747]">
            الاحتياطي النفطي الاستراتيجي
          </h4>

          <div className="mt-1 text-xs text-slate-500">
            Strategic Petroleum Reserve – SPR
          </div>

          <div className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
            <div>• احتياطي تديره الحكومة الأمريكية.</div>

            <div>• يستخدم لدعم أمن الإمدادات.</div>

            <div>• قد يتغير نتيجة القرارات الحكومية.</div>

            <div>• يستثنى من مؤشر المخزونات التجارية.</div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ECONOMIC CALENDAR EXAMPLE
========================================================= */

function InventoryReadingExample() {
  return (
    <Panel
      title="مثال توضيحي على قراءة خبر مخزونات النفط"
      icon={<BarChart3 size={22} />}
      footnote="جميع الأرقام في المثال افتراضية، وتمثل تغير المخزون بملايين البراميل."
    >
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <InfoCard
          label="القراءة الفعلية"
          value="-3.5M"
          color="text-emerald-700"
        />

        <InfoCard
          label="توقعات السوق"
          value="-1.0M"
        />

        <InfoCard
          label="القراءة السابقة"
          value="+0.8M"
        />
      </div>

      <div className="mt-4 rounded-xl border border-[#dce5ed] bg-white p-4 text-center sm:p-6">
        <div className="text-sm font-bold text-slate-600">
          مفاجأة المخزونات مقارنة بالتوقعات
        </div>

        <div
          dir="ltr"
          className="mt-3 text-xl font-black text-[#102747] sm:text-3xl"
        >
          -3.5M - (-1.0M) = -2.5M
        </div>

        <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm font-bold leading-7 text-emerald-700">
          انخفاض المخزون بمقدار 2.5 مليون
          برميل إضافية مقارنة بالتوقعات،
          وهو ما قد يدعم الأسعار.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MARKET REACTION SCENARIOS
========================================================= */

function InventoryScenarios() {
  const scenarios = [
    {
      name: "ارتفاع أكبر من المتوقع",
      forecast: "+1.0M",
      actual: "+4.0M",
      reaction: "ضغط هبوطي",
      positive: false,
    },
    {
      name: "ارتفاع أقل من المتوقع",
      forecast: "+3.0M",
      actual: "+0.5M",
      reaction: "دعم صعودي",
      positive: true,
    },
    {
      name: "انخفاض أكبر من المتوقع",
      forecast: "-1.0M",
      actual: "-4.0M",
      reaction: "دعم صعودي",
      positive: true,
    },
    {
      name: "انخفاض أقل من المتوقع",
      forecast: "-4.0M",
      actual: "-1.0M",
      reaction: "ضغط هبوطي",
      positive: false,
    },
    {
      name: "ارتفاع بدلاً من انخفاض",
      forecast: "-2.0M",
      actual: "+3.0M",
      reaction: "ضغط هبوطي",
      positive: false,
    },
    {
      name: "انخفاض بدلاً من ارتفاع",
      forecast: "+2.0M",
      actual: "-3.0M",
      reaction: "دعم صعودي",
      positive: true,
    },
  ];

  return (
    <Panel
      title="سيناريوهات تأثير نتائج المخزونات على أسعار النفط"
      icon={<Activity size={22} />}
      footnote="السيناريوهات افتراضية وتوضح التفسير المحتمل للفرق بين القراءة والتوقعات، عند ثبات العوامل الأخرى."
    >
      <DataTable
        headers={[
          "حالة التقرير",
          "المتوقع",
          "الفعلي",
          "التأثير المحتمل",
        ]}
        rows={scenarios.map((item) => [
          item.name,

          <Num key="forecast">
            {item.forecast}
          </Num>,

          <Num key="actual">
            {item.actual}
          </Num>,

          <span
            key="reaction"
            className={`font-black ${
              item.positive
                ? "text-emerald-700"
                : "text-red-600"
            }`}
          >
            {item.reaction}
          </span>,
        ])}
      />
    </Panel>
  );
}

/* =========================================================
   PETROLEUM REPORT COMPONENTS
========================================================= */

function ReportComponents() {
  const items = [
    {
      title: "مخزونات النفط الخام",
      symbol: "Crude Oil Stocks",
      description:
        "تعكس كمية الخام المتبقية لدى القطاع التجاري وتغيرها مقارنة بالأسبوع السابق.",
      icon: <Droplets size={24} />,
    },
    {
      title: "مخزونات البنزين",
      symbol: "Gasoline Stocks",
      description:
        "تساعد على دراسة توازن المعروض والاستهلاك في سوق وقود المركبات.",
      icon: <Activity size={24} />,
    },
    {
      title: "نواتج التقطير",
      symbol: "Distillate Stocks",
      description:
        "تشمل منتجات مثل وقود الديزل وزيت التدفئة، وتتأثر بالنشاط الصناعي والنقل والطقس.",
      icon: <Layers3 size={24} />,
    },
    {
      title: "مخزونات كوشينغ",
      symbol: "Cushing Stocks",
      description:
        "توضح ظروف التخزين في مركز التسليم الرئيسي لعقود خام غرب تكساس.",
      icon: <Database size={24} />,
    },
    {
      title: "الإنتاج والواردات والصادرات",
      symbol: "Production and Trade",
      description:
        "توضح مصادر دخول النفط إلى السوق الأمريكية وخروجه منها.",
      icon: <Globe2 size={24} />,
    },
    {
      title: "عمليات تكرير النفط",
      symbol: "Refinery Operations",
      description:
        "تساعد على معرفة حجم النفط الخام الذي تعالجه المصافي لإنتاج المنتجات النفطية.",
      icon: <Factory size={24} />,
    },
  ];

  return (
    <Panel
      title="أهم البيانات داخل تقرير النفط الأسبوعي"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                {item.icon}
              </div>

              <div className="min-w-0">
                <div className="text-sm font-black text-[#102747] sm:text-base">
                  {item.title}
                </div>

                <div className="mt-1 text-[10px] text-slate-500">
                  {item.symbol}
                </div>
              </div>
            </div>

            <div className="mt-4 text-xs leading-7 text-slate-600 sm:text-sm">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OIL SUPPLY BALANCE
========================================================= */

function OilBalanceVisual() {
  return (
    <Panel
      title="كيف تتغير مخزونات النفط الأمريكية؟"
      icon={<Database size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2 font-black text-emerald-700">
            <TrendingUp size={23} />

            التدفقات الداخلة
          </div>

          <div className="mt-4 space-y-2 text-sm leading-7 text-emerald-800">
            <div>الإنتاج المحلي</div>
            <div>الواردات النفطية</div>
            <div>التحويلات إلى المخزون التجاري</div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf2fb] text-[#176ac8]">
            <Database size={30} />
          </div>

          <div className="mt-3 text-center font-black text-[#102747]">
            مخزونات النفط الخام
          </div>

          <div className="mt-2 text-center text-xs leading-6 text-slate-500">
            تتغير وفق الفرق بين التدفقات
            الداخلة والخارجة والتعديلات.
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2 font-black text-red-600">
            <TrendingDown size={23} />

            التدفقات الخارجة
          </div>

          <div className="mt-4 space-y-2 text-sm leading-7 text-red-700">
            <div>مدخلات مصافي النفط</div>
            <div>الصادرات إلى الخارج</div>
            <div>التحويلات الخارجة من المخزون</div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER CARDS
========================================================= */

function BrokerCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) {
    return null;
  }

  const hasAccountLinks = brokers.some(
    (broker) =>
      Boolean(
        getSafeExternalUrl(
          broker.real_account_url
        )
      )
  );

  return (
    <Panel
      title="شركات توفر أدوات تداول النفط والطاقة"
      icon={<ShieldCheck size={22} />}
    >
      <div className="space-y-2.5 sm:space-y-3">
        {brokers.map((broker) => {
          const rating =
            getBrokerRating(broker.rating);

          const accountUrl =
            getSafeExternalUrl(
              broker.real_account_url
            );

          const reviewUrl =
            `/brokers/${broker.slug}`;

          return (
            <div
              key={broker.id}
              className="grid min-w-0 grid-cols-2 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm md:grid-cols-[150px_minmax(0,1fr)_155px] md:gap-4 md:p-4 xl:grid-cols-[180px_minmax(0,1fr)_190px]"
            >
              {/* BROKER LOGO */}

              <div className="min-w-0">
                <Link
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[58px] items-center justify-center overflow-hidden !no-underline md:h-[80px] xl:h-[88px]"
                >
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`شعار ${broker.displayName}`}
                      loading="lazy"
                      className="!m-0 !block !h-[58px] !w-[125px] !max-w-full !rounded-none object-contain md:!h-[75px] md:!w-[150px] md:scale-[1.2] xl:!w-[175px]"
                    />
                  ) : (
                    <span className="text-center text-sm font-black text-[#102747]">
                      {broker.displayName}
                    </span>
                  )}
                </Link>

                {rating !== null && (
                  <div className="mt-1 flex items-center justify-center gap-1 text-xs font-black text-[#102747] md:hidden">
                    <Star
                      size={14}
                      fill="#e1b95c"
                      className="text-[#e1b95c]"
                    />

                    <Num>
                      {rating.toFixed(2)} / 5
                    </Num>
                  </div>
                )}
              </div>

              {/* DESKTOP AND TABLET INFORMATION */}

              <div className="hidden min-w-0 md:block">
                <Link
                  href={reviewUrl}
                  className="text-base font-black !text-[#102747] !no-underline lg:text-lg"
                >
                  {broker.displayName}
                </Link>

                <div className="mt-2 text-xs leading-6 text-slate-500 lg:text-[13px]">
                  {BROKER_DETAILS[broker.slug]}
                </div>

                {rating !== null && (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                    <Star
                      size={15}
                      fill="#e1b95c"
                      className="text-[#e1b95c]"
                    />

                    <Num className="font-black text-[#102747]">
                      {rating.toFixed(2)} / 5
                    </Num>

                    <span className="text-[11px] text-slate-500">
                      تقييم بروكر العرب
                    </span>
                  </div>
                )}
              </div>

              {/* BROKER ACTIONS */}

              <div className="flex min-w-0 flex-col gap-1.5 border-r border-slate-100 pr-3 md:gap-2 md:pr-4">
                <Link
                  href={reviewUrl}
                  className="flex min-h-[36px] items-center justify-center rounded-lg border border-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 md:min-h-[40px] md:text-xs"
                >
                  تقييم الشركة
                </Link>

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#102747] md:min-h-[40px] md:text-xs"
                  >
                    فتح حساب

                    <ExternalLink
                      size={12}
                      className="shrink-0"
                    />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-1 text-[10px] leading-6 text-slate-500 sm:text-xs">
        {hasAccountLinks && (
          <div>
            قد يحصل بروكر العرب على مقابل
            من خلال بعض روابط الإحالة.
          </div>
        )}

        <div>
          تختلف الأدوات وشروط التداول
          بحسب نوع الحساب والبلد والكيان
          القانوني. ينطوي تداول عقود الفروقات
          على مخاطر مرتفعة لخسارة رأس المال.
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   WTI VS BRENT
========================================================= */

function BenchmarkComparison() {
  return (
    <Panel
      title="مقارنة تأثير المخزونات الأمريكية على خامي النفط"
      icon={<Scale size={22} />}
    >
      <DataTable
        headers={[
          "وجه المقارنة",
          "خام غرب تكساس WTI",
          "خام برنت Brent",
        ]}
        rows={[
          [
            "السوق المرجعية",
            "الولايات المتحدة",
            "الأسواق العالمية",
          ],
          [
            "أهمية بيانات EIA",
            "ارتباط مباشر نسبياً",
            "تأثير عبر السوق العالمية",
          ],
          [
            "أهمية كوشينغ",
            "مرتفعة",
            "أقل مباشرة",
          ],
          [
            "قرارات أوبك+",
            "مؤثرة",
            "مؤثرة",
          ],
          [
            "اضطرابات الشحن العالمية",
            "مؤثرة",
            "قد يكون تأثيرها أكثر مباشرة",
          ],
          [
            "الرموز الشائعة للتداول",
            <Num key="symbol">USOIL</Num>,
            <Num key="symbol">UKOIL</Num>,
          ],
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   FUTURES CURVE VISUAL
========================================================= */

function FuturesCurveCard({
  type,
  title,
  description,
}: {
  type: "contango" | "backwardation";
  title: string;
  description: string;
}) {
  const rising = type === "contango";

  const values = rising
    ? [72, 74, 76, 78]
    : [78, 76, 74, 72];

  const points = values.map(
    (value, index) => ({
      x: 48 + index * 76,
      y: 138 - (value - 70) * 13,
    })
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="text-center">
        <div className="text-lg font-black text-[#102747]">
          {title}
        </div>

        <div className="mt-2 text-xs leading-6 text-slate-500">
          {description}
        </div>
      </div>

      <svg
        viewBox="0 0 320 180"
        role="img"
        aria-label={
          rising
            ? "رسم افتراضي لمنحنى عقود آجلة صاعد"
            : "رسم افتراضي لمنحنى عقود آجلة هابط"
        }
        className="mt-4 h-auto w-full"
      >
        <rect
          x="10"
          y="8"
          width="300"
          height="150"
          rx="10"
          fill="#f4f7fa"
        />

        {[72, 74, 76, 78].map((value) => {
          const y =
            138 - (value - 70) * 13;

          return (
            <g key={value}>
              <line
                x1="40"
                y1={y}
                x2="294"
                y2={y}
                stroke="#dce5ed"
                strokeDasharray="4 4"
              />

              <text
                x="33"
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#64748b"
              >
                {value}
              </text>
            </g>
          );
        })}

        <polyline
          points={points
            .map(
              (point) =>
                `${point.x},${point.y}`
            )
            .join(" ")}
          fill="none"
          stroke={
            rising ? "#176ac8" : "#059669"
          }
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((point, index) => (
          <g key={index}>
            <circle
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#ffffff"
              stroke={
                rising
                  ? "#176ac8"
                  : "#059669"
              }
              strokeWidth="2.5"
            />

            <text
              x={point.x}
              y="172"
              textAnchor="middle"
              direction="ltr"
              fontSize="10"
              fill="#64748b"
            >
              M{index + 1}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-2 text-center text-[11px] text-slate-500">
        العقود من الشهر الأول إلى الرابع
      </div>
    </div>
  );
}

function FuturesCurveVisual() {
  return (
    <Panel
      title="العلاقة بين المخزون ومنحنى العقود الآجلة"
      icon={<BarChart3 size={22} />}
      footnote="الأسعار والرسومات افتراضية لتوضيح شكل منحنى العقود الآجلة، ولا تمثل أسعار السوق الحالية."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <FuturesCurveCard
          type="contango"
          title="Contango"
          description="ارتفاع أسعار العقود الأبعد مقارنة بالعقود القريبة"
        />

        <FuturesCurveCard
          type="backwardation"
          title="Backwardation"
          description="ارتفاع أسعار العقود القريبة مقارنة بالعقود الأبعد"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL INVENTORY CHART
========================================================= */

function HistoricalInventoryChart() {
  const data = [
    {
      date: "03 Apr",
      value: 484.37,
    },
    {
      date: "10 Apr",
      value: 503.618,
    },
    {
      date: "17 Apr",
      value: 518.64,
    },
    {
      date: "24 Apr",
      value: 527.631,
    },
  ];

  return (
    <Panel
      title="ارتفاع مخزونات النفط الأمريكية خلال أبريل 2020"
      icon={<BarChart3 size={22} />}
      footnote={
        <>
          المخزونات التجارية باستثناء الاحتياطي
          الاستراتيجي، بملايين البراميل.
          {" "}المصدر:{" "}
          <ExternalSource href={SOURCES.historicalStocks}>
            بيانات EIA التاريخية
          </ExternalSource>
          .
        </>
      }
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div
          dir="ltr"
          className="flex h-[190px] items-end gap-2 sm:h-[250px] sm:gap-5"
        >
          {data.map((item) => (
            <div
              key={item.date}
              className="flex h-full min-w-0 flex-1 flex-col justify-end"
            >
              <div className="mb-2 text-center text-[11px] font-black text-[#102747] sm:text-[15px]">
                {item.value.toFixed(1)}
              </div>

              <div
                className="mx-auto w-full max-w-[110px] rounded-t-lg bg-gradient-to-t from-[#102747] to-[#176ac8]"
                style={{
                  height: `${item.value / 600 * 75}%`,
                }}
              />

              <div className="mt-3 text-center text-[10px] font-bold text-slate-600 sm:text-xs">
                {item.date}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4 text-center">
          <div className="text-xs text-slate-500">
            الزيادة بين 3 و24 أبريل 2020
          </div>

          <div
            dir="ltr"
            className="mt-2 text-2xl font-black text-[#176ac8] sm:text-3xl"
          >
            +43.26M
          </div>

          <div className="mt-1 text-xs text-slate-500">
            مليون برميل تقريباً
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL CASE STUDIES
========================================================= */

function HistoricalCases() {
  return (
    <div className="my-6 grid gap-4 lg:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <div className="bg-[#102747] p-4">
          <div className="text-xs font-bold text-[#e1b95c]">
            2017
          </div>

          <div className="mt-1 font-black text-white">
            إعصار هارفي والمصافي الأمريكية
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-[#edf4fb] p-3 text-center">
              <Num className="text-xl font-black text-[#176ac8]">
                +0.8M
              </Num>

              <div className="mt-2 text-[11px] leading-5 text-slate-500">
                مخزونات كوشينغ
              </div>
            </div>

            <div className="rounded-lg bg-[#edf4fb] p-3 text-center">
              <Num className="text-xl font-black text-[#176ac8]">
                +1.7M
              </Num>

              <div className="mt-2 text-[11px] leading-5 text-slate-500">
                مخزونات ساحل الخليج الأمريكي
              </div>
            </div>
          </div>

          <div className="mt-4 text-sm leading-7 text-slate-600">
            أدى تعطل المصافي إلى تراجع
            الطلب على الخام وتراكم المخزون
            في بعض المناطق خلال الأسبوع
            المنتهي في 1 سبتمبر 2017،
            بينما تعرضت إمدادات البنزين
            لضغوط مختلفة.
          </div>

          <div className="mt-4 text-xs">
            <ExternalSource href={SOURCES.harvey}>
              تقرير EIA – سبتمبر 2017
            </ExternalSource>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#dce5ed] bg-white">
        <div className="bg-[#102747] p-4">
          <div className="text-xs font-bold text-[#e1b95c]">
            2020
          </div>

          <div className="mt-1 font-black text-white">
            أزمة التخزين وأسعار النفط السلبية
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center">
            <div className="text-xs text-red-600">
              أدنى سعر لحظي لعقد WTI القريب
            </div>

            <div
              dir="ltr"
              className="mt-2 text-3xl font-black text-red-600"
            >
              -$40.32
            </div>

            <div className="mt-2 text-xs text-red-600">
              20 أبريل 2020
            </div>
          </div>

          <div className="mt-4 text-sm leading-7 text-slate-600">
            تزامن انهيار الطلب على النفط
            مع تزايد المخزونات ومحدودية
            التخزين واقتراب انتهاء عقد
            مايو، مما أدى إلى اضطراب
            استثنائي في أسواق العقود الآجلة.
          </div>

          <div className="mt-4 text-xs">
            <ExternalSource href={SOURCES.negativeOil}>
              تحليل EIA لحادثة الأسعار السلبية
            </ExternalSource>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   CALENDAR LINK CARD
========================================================= */

function EconomicCalendarCard() {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#dce5ed] bg-gradient-to-l from-[#102747] to-[#194775] shadow-sm sm:rounded-2xl">
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#e1b95c] sm:h-15 sm:w-15">
            <CalendarDays size={28} />
          </div>

          <div>
            <div className="text-base font-black text-white sm:text-xl">
              التقويم الاقتصادي لبروكر العرب
            </div>

            <div className="mt-2 text-xs leading-6 text-white/75 sm:text-sm">
              تابع مواعيد صدور مخزونات
              النفط الأمريكية والقراءات
              الفعلية والتوقعات والبيانات
              الاقتصادية المؤثرة على الأسواق.
            </div>
          </div>
        </div>

        <Link
          href={LINKS.calendar}
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e1b95c] px-5 py-3 text-sm font-black !text-[#102747] !no-underline transition hover:bg-[#f0cb78]"
        >
          التقويم الاقتصادي

          <ArrowLeft size={18} />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   RISK FACTORS
========================================================= */

function TradingRiskCards() {
  const risks = [
    {
      title: "اتساع السبريد",
      description:
        "قد تتسع الفجوة بين سعر الشراء والبيع أثناء صدور بيانات المخزونات.",
    },
    {
      title: "الانزلاق السعري",
      description:
        "قد ينفذ أمر التداول عند سعر مختلف عن السعر المتوقع بسبب سرعة حركة السوق.",
    },
    {
      title: "الانعكاسات السريعة",
      description:
        "قد يتغير اتجاه النفط بعد استيعاب تفاصيل التقرير والعوامل المتزامنة معه.",
    },
    {
      title: "مخاطر الرافعة المالية",
      description:
        "تزيد الصفقات ذات الأحجام الكبيرة أثر التحركات السعرية على رأس المال.",
    },
  ];

  return (
    <Panel
      title="مخاطر التداول أثناء الأخبار النفطية"
      icon={<AlertTriangle size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {risks.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
              <AlertTriangle size={19} />
            </div>

            <div>
              <div className="font-black text-[#102747]">
                {item.title}
              </div>

              <div className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                {item.description}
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
      title:
        "العوامل المؤثرة على أسعار الغاز الطبيعي",

      description:
        "دور العرض والطلب والمخزونات في أسواق الغاز.",

      href: LINKS.naturalGas,
    },
    {
      title:
        "ما هو التحليل الأساسي في الأسواق المالية؟",

      description:
        "كيفية تفسير البيانات والمؤشرات الاقتصادية.",

      href: LINKS.fundamentalAnalysis,
    },
    {
      title:
        "مؤشر الخوف VIX وعلاقته بأسواق الأسهم",

      description:
        "فهم التقلبات وتغير معنويات المستثمرين.",

      href: LINKS.vix,
    },
    {
      title:
        "إدارة المخاطر ورأس المال في الفوركس",

      description:
        "العلاقة بين المخاطرة وحجم الصفقة والتقلبات.",

      href: LINKS.riskManagement,
    },
  ];

  return (
    <Panel
      title="مقالات ذات صلة بأسواق الطاقة والاقتصاد"
      icon={<BookOpen size={22} />}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {articles.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#176ac8]"
          >
            <div className="min-w-0 flex-1">
              <div className="text-sm font-black leading-6 text-[#102747] group-hover:text-[#176ac8]">
                {item.title}
              </div>

              <div className="mt-1 text-xs leading-6 text-slate-500">
                {item.description}
              </div>
            </div>

            <ArrowLeft
              size={18}
              className="shrink-0 text-[#176ac8]"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function OfficialReferences() {
  return (
    <Panel
      title="المصادر الرسمية وبيانات مخزونات النفط"
      icon={<BookOpen size={22} />}
    >
      <div className="space-y-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="font-black text-[#102747]">
            إدارة معلومات الطاقة الأمريكية – EIA
          </div>

          <div className="mt-2 text-sm leading-7 text-slate-600">
            التقرير الأسبوعي وبيانات المخزونات
            والإنتاج والمصافي والأسعار التاريخية.
          </div>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <ExternalSource href={SOURCES.eia}>
              التقرير الأسبوعي
            </ExternalSource>

            <ExternalSource href={SOURCES.eiaSchedule}>
              مواعيد الإصدار
            </ExternalSource>

            <ExternalSource href={SOURCES.eiaBalance}>
              علاقة المخزونات بالأسعار
            </ExternalSource>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="font-black text-[#102747]">
            معهد البترول الأمريكي – API
          </div>

          <div className="mt-2 text-sm leading-7 text-slate-600">
            النشرة الإحصائية الأسبوعية
            للنفط الخام والمنتجات البترولية.
          </div>

          <div className="mt-3 text-sm">
            <ExternalSource href={SOURCES.api}>
              Weekly Statistical Bulletin
            </ExternalSource>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default async function USOilInventoriesArabicPage() {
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
            تعد{" "}
            <Strong>
              مخزونات النفط الأمريكية
            </Strong>{" "}
            من أهم البيانات الاقتصادية التي
            يتابعها المتداولون والمستثمرون
            في أسواق الطاقة، نظراً لدورها
            في تقييم مستويات المعروض والطلب
            على النفط الخام داخل الولايات
            المتحدة وتأثيرها المحتمل على
            الأسعار العالمية.
          </Paragraph>

          <Paragraph>
            فعندما ترتفع المخزونات بأكثر
            من توقعات السوق، قد يشير ذلك
            إلى وفرة نسبية في المعروض أو
            تراجع الطلب على الخام، مما يضع
            ضغوطاً على الأسعار. أما انخفاض
            المخزونات بأكثر من المتوقع فقد
            يدعم الأسعار نتيجة تراجع الكميات
            المتاحة في السوق.
          </Paragraph>

          <Paragraph>
            إلا أن العلاقة بين المخزونات
            وأسعار النفط ليست ثابتة، إذ قد
            يرتفع النفط رغم زيادة المخزونات،
            أو ينخفض رغم تراجعها. ويعود ذلك
            إلى أهمية توقعات السوق وتفاصيل
            التقرير والعوامل الاقتصادية
            والجيوسياسية الأخرى.
          </Paragraph>

          <Paragraph>
            نستعرض في هذا المقال كيفية
            قراءة تقارير مخزونات النفط
            الأمريكية، والفرق بين تقريري
            EIA وAPI، ومواعيد صدورهما،
            وكيف تؤثر هذه البيانات على
            خام برنت وغرب تكساس وأسواق
            الطاقة العالمية.
          </Paragraph>
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-are-oil-inventories"
        eyebrow="بيانات أسواق الطاقة"
        title="ما هي مخزونات النفط الأمريكية؟"
      >
        <Paragraph>
          مخزونات النفط الأمريكية هي
          كميات النفط الخام المحتفظ بها
          داخل الولايات المتحدة في
          مرافق التخزين والمصافي
          وخطوط الأنابيب وغيرها من
          المنشآت النفطية.
        </Paragraph>

        <Paragraph>
          وتوفر المخزونات هامشاً يسمح
          بتلبية احتياجات السوق عندما
          لا تتوافق الإمدادات الحالية
          مع الطلب الفعلي، إذ يمكن
          تخزين النفط عند وجود فائض،
          أو سحب كميات من المخزون عند
          الحاجة إلى إمدادات إضافية.
        </Paragraph>

        <Paragraph>
          ويقيس مؤشر مخزونات النفط
          الأمريكية في التقويم الاقتصادي
          عادة التغير الأسبوعي في
          المخزونات التجارية للنفط الخام،
          باستثناء الاحتياطي النفطي
          الاستراتيجي.
        </Paragraph>

        <Paragraph>
          فإذا أظهر التقرير زيادة قدرها
          ثلاثة ملايين برميل، فهذا يعني
          أن حجم المخزون التجاري ارتفع
          بهذا المقدار مقارنة بالأسبوع
          السابق، وليس أن إجمالي المخزون
          أصبح ثلاثة ملايين برميل فقط.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="why-inventories-matter"
        eyebrow="العرض والطلب"
        title="لماذا تؤثر مخزونات النفط الأمريكية على الأسعار؟"
      >
        <Paragraph>
          تعد الولايات المتحدة من أكبر
          منتجي ومستهلكي النفط في العالم،
          كما تمتلك سوقاً واسعة للتكرير
          والتخزين والتجارة الدولية.
          ولذلك تقدم بياناتها الأسبوعية
          مؤشرات مهمة حول التوازن بين
          الإمدادات والطلب على النفط.
        </Paragraph>

        <Paragraph>
          عندما يتجاوز النفط الداخل
          إلى السوق الكميات المستخدمة
          أو المصدرة، يمكن أن ترتفع
          المخزونات. وعندما تتجاوز
          التدفقات الخارجة الإمدادات
          الداخلة، يمكن أن تتراجع
          الكميات المخزنة.
        </Paragraph>

        <SupplyDemandVisual />

        <Paragraph>
          لكن المخزون ليس مقياساً
          مباشراً للاستهلاك النهائي.
          فقد ترتفع مخزونات الخام
          نتيجة توقف بعض المصافي
          عن العمل، حتى إذا لم يتراجع
          استهلاك البنزين بالضرورة.
        </Paragraph>

        <Paragraph>
          ولهذا فإن تحليل المخزونات
          يعد جزءاً من{" "}
          <ArticleLink href={LINKS.fundamentalAnalysis}>
            التحليل الأساسي للأسواق المالية
          </ArticleLink>{" "}
          ولا ينبغي فصله عن بقية
          البيانات المتعلقة بالإمدادات
          والطلب والنشاط الاقتصادي.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="eia-vs-api"
        eyebrow="تقارير النفط الأسبوعية"
        title="الفرق بين تقرير مخزونات النفط EIA وتقرير API"
      >
        <SubHeading>
          تقرير إدارة معلومات الطاقة الأمريكية EIA
        </SubHeading>

        <Paragraph>
          تصدر إدارة معلومات الطاقة
          الأمريكية Energy Information
          Administration تقريراً أسبوعياً
          يعرف باسم Weekly Petroleum
          Status Report.
        </Paragraph>

        <Paragraph>
          يتضمن التقرير تقديرات المخزونات
          والإنتاج والواردات والصادرات
          وعمليات التكرير ومخزونات المنتجات
          البترولية. وتستند البيانات إلى
          مسوح أسبوعية وتقديرات إحصائية
          للقطاع النفطي الأمريكي.
        </Paragraph>

        <SubHeading>
          تقرير معهد البترول الأمريكي API
        </SubHeading>

        <Paragraph>
          يصدر معهد البترول الأمريكي
          American Petroleum Institute
          نشرته الإحصائية الأسبوعية
          التي تقدم بيانات عن المخزونات
          وعمليات المصافي ومنتجات النفط.
        </Paragraph>

        <Paragraph>
          ويصدر تقرير API عادة قبل
          تقرير EIA، ولهذا تتم متابعته
          باعتباره قراءة مبكرة لحالة
          السوق، لكنه لا يضمن أن تأتي
          الأرقام الحكومية مطابقة له.
        </Paragraph>

        <ReportComparison />

        <Note
          title="هل يعتبر API توقعاً لتقرير EIA؟"
          tone="blue"
        >
          تقرير API ليس توقعاً رسمياً
          لتقرير EIA، بل هو تقرير مستقل.
          وقد تتباين النتائج بسبب اختلاف
          عينات البيانات وطرق التقدير
          والإبلاغ.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="release-time"
        eyebrow="جدول البيانات الاقتصادية"
        title="موعد صدور مخزونات النفط الأمريكية بتوقيت الدول العربية"
      >
        <Paragraph>
          يصدر تقرير EIA في الظروف
          الاعتيادية يوم الأربعاء
          الساعة 10:30 صباحاً بتوقيت
          نيويورك. وتغطي البيانات
          الأسبوع المنتهي عادة يوم
          الجمعة السابق.
        </Paragraph>

        <ReportTimes
          title="مواعيد صدور تقرير مخزونات النفط EIA"
          countries={EIA_TIMES}
        />

        <SubHeading>
          موعد تقرير معهد البترول الأمريكي API
        </SubHeading>

        <Paragraph>
          يصدر تقرير API عادة يوم
          الثلاثاء حوالي الساعة 4:30
          مساءً بتوقيت نيويورك.
          وقد يعني ذلك صدور التقرير
          بعد منتصف الليل في بعض
          الدول العربية.
        </Paragraph>

        <ReportTimes
          title="مواعيد صدور تقرير مخزونات النفط API"
          countries={API_TIMES}
        />

        <Note
          title="مواعيد التقارير خلال العطلات الأمريكية"
          tone="amber"
        >
          قد يتغير يوم إصدار التقرير
          أو ساعته خلال بعض العطلات
          الرسمية. لذلك ينبغي مراجعة{" "}
          <ArticleLink href={LINKS.calendar}>
            التقويم الاقتصادي
          </ArticleLink>{" "}
          أو{" "}
          <ExternalSource href={SOURCES.eiaSchedule}>
            جدول الإصدار الرسمي
          </ExternalSource>{" "}
          لمعرفة الموعد الفعلي.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="commercial-vs-strategic"
        eyebrow="أنواع المخزونات النفطية"
        title="الفرق بين مخزونات النفط التجارية والاحتياطي الاستراتيجي"
      >
        <Paragraph>
          من المهم التمييز بين
          المخزون التجاري الذي يستخدم
          في العمليات اليومية للقطاع
          النفطي، والاحتياطي النفطي
          الاستراتيجي الذي تحتفظ به
          الحكومة الأمريكية لدعم
          أمن الإمدادات.
        </Paragraph>

        <InventoryTypes />

        <Paragraph>
          عندما تقرر الحكومة بيع
          كميات من الاحتياطي الاستراتيجي،
          فقد تتغير الإمدادات المتاحة
          للقطاع التجاري والسوق.
          وعند إعادة ملء الاحتياطي،
          قد ينشأ طلب إضافي على
          النفط الخام.
        </Paragraph>

        <Paragraph>
          ولذلك يجب التحقق مما إذا
          كان التغير في المخزونات
          ناتجاً عن النشاط التجاري
          المعتاد أو قرارات مرتبطة
          بالاحتياطي الاستراتيجي.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="how-to-read"
        eyebrow="تفسير البيانات الاقتصادية"
        title="كيفية قراءة تقرير مخزونات النفط الأمريكية"
      >
        <Paragraph>
          عند متابعة مؤشر المخزونات
          في التقويم الاقتصادي، تظهر
          عادة ثلاثة أرقام رئيسية:
          القراءة الفعلية، والتوقعات،
          والقراءة السابقة.
        </Paragraph>

        <Panel
          title="العناصر الثلاثة لقراءة مؤشر مخزونات النفط"
          icon={<BarChart3 size={22} />}
        >
          <DataTable
            headers={[
              "القراءة",
              "المقصود بها",
            ]}
            rows={[
              [
                "الفعلي – Actual",
                "التغير المعلن في المخزونات خلال الأسبوع",
              ],
              [
                "المتوقع – Forecast",
                "تقديرات الاقتصاديين والمحللين قبل الإصدار",
              ],
              [
                "السابق – Previous",
                "التغير المسجل في الأسبوع السابق",
              ],
            ]}
          />
        </Panel>

        <Paragraph>
          تشير القراءة الموجبة إلى
          ارتفاع المخزونات، بينما
          تشير القراءة السالبة إلى
          انخفاضها. ولكن تأثير البيانات
          يعتمد بصورة كبيرة على مقدار
          اختلاف القراءة الفعلية
          عن توقعات السوق.
        </Paragraph>

        <InventoryReadingExample />

        <Paragraph>
          في المثال السابق، كان السوق
          يتوقع انخفاض المخزون بمليون
          برميل، لكن التقرير أظهر
          انخفاضاً قدره 3.5 ملايين
          برميل، مما يشير إلى تراجع
          المخزونات بأكبر من المتوقع.
        </Paragraph>

        <Paragraph>
          ولا تعني هذه النتيجة بالضرورة
          أن الطلب النهائي ارتفع، فقد
          ينتج الانخفاض أيضاً عن ارتفاع
          الصادرات أو تراجع الواردات
          أو تغير الإنتاج.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="price-impact"
        eyebrow="تحليل رد فعل الأسعار"
        title="تأثير ارتفاع وانخفاض مخزونات النفط الأمريكية على الأسعار"
      >
        <SubHeading>
          تأثير ارتفاع مخزونات النفط
        </SubHeading>

        <Paragraph>
          قد يؤدي تراكم المخزونات
          إلى زيادة المخاوف من وجود
          فائض في الإمدادات مقارنة
          بالطلب، خصوصاً إذا جاءت
          الزيادة أكبر من توقعات
          المحللين، مما قد يضع
          ضغوطاً هبوطية على أسعار
          النفط الخام.
        </Paragraph>

        <SubHeading>
          تأثير انخفاض مخزونات النفط
        </SubHeading>

        <Paragraph>
          قد يشير انخفاض المخزونات
          إلى زيادة السحب من الكميات
          المتاحة، مما يدعم الأسعار
          إذا كانت النتيجة أكبر من
          المتوقع ومتوافقة مع بقية
          مؤشرات السوق.
        </Paragraph>

        <InventoryScenarios />

        <Paragraph>
          يوضح الجدول أن ارتفاع
          المخزونات قد يكون داعماً
          للأسعار إذا كانت الزيادة
          أقل كثيراً من المتوقع،
          والعكس صحيح بالنسبة إلى
          انخفاض المخزونات.
        </Paragraph>

        <Note
          title="مفاجأة التقرير أهم من الإشارة الموجبة أو السالبة"
          tone="blue"
        >
          لا يكفي معرفة ما إذا كانت
          المخزونات ارتفعت أم انخفضت.
          الأهم هو تقييم الفرق بين
          القراءة الفعلية والتوقعات،
          ومعرفة العوامل التي أدت
          إلى هذا التغير.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="unexpected-reactions"
        eyebrow="فهم سلوك الأسواق"
        title="لماذا يرتفع النفط رغم ارتفاع المخزونات الأمريكية؟"
      >
        <Paragraph>
          لا تعكس الأسعار البيانات
          الاقتصادية الحالية فقط،
          بل تتأثر أيضاً بتوقعات
          السوق بشأن الإمدادات
          والطلب في المستقبل.
        </Paragraph>

        <Paragraph>
          وقد تكون زيادة المخزونات
          متوقعة ومسعرة بالفعل
          قبل صدور التقرير، أو
          تتزامن مع أخبار أخرى
          أكثر تأثيراً على أسعار
          النفط.
        </Paragraph>

        <Panel
          title="عوامل قد تغير رد فعل النفط تجاه المخزونات"
          icon={<Activity size={22} />}
        >
          <div className="grid gap-3 md:grid-cols-2">
            {[
              {
                title: "توقعات السوق",
                description:
                  "قد تكون الزيادة الفعلية أقل من الزيادة التي توقعها المتداولون.",
              },
              {
                title: "قرارات أوبك+",
                description:
                  "قد تدعم توقعات تقييد الإنتاج العالمي أسعار النفط رغم ارتفاع المخزون الأمريكي.",
              },
              {
                title: "مخزونات المنتجات",
                description:
                  "قد يشير انخفاض مخزونات البنزين والديزل إلى تشدد الإمدادات في أسواق المنتجات.",
              },
              {
                title: "التوترات الجيوسياسية",
                description:
                  "يمكن أن تؤثر المخاطر المرتبطة بالإنتاج والنقل والإمدادات العالمية في الأسعار.",
              },
              {
                title: "توقعات النمو الاقتصادي",
                description:
                  "قد يرفع تحسن التوقعات الاقتصادية تقديرات الطلب المستقبلي على الطاقة.",
              },
              {
                title: "التسعير السابق للبيانات",
                description:
                  "قد تكون نتائج API أو تقديرات السوق قد انعكست جزئياً في الأسعار قبل صدور EIA.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="font-black text-[#102747]">
                  {item.title}
                </div>

                <div className="mt-2 text-xs leading-7 text-slate-600 sm:text-sm">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          كما قد يؤدي ارتفاع حالة
          عدم اليقين في الأسواق
          إلى تغير سلوك المستثمرين
          والأسعار عبر عدة أصول
          في الوقت نفسه. ويمكن
          الاطلاع على مقال{" "}
          <ArticleLink href={LINKS.vix}>
            مؤشر الخوف VIX
          </ArticleLink>{" "}
          لفهم جانب آخر من العلاقة
          بين التقلبات ومعنويات
          الأسواق المالية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="cushing-inventories"
        eyebrow="مراكز تخزين النفط"
        title="ما هي مخزونات كوشينغ ولماذا تؤثر على أسعار النفط الأمريكي؟"
      >
        <Paragraph>
          ترتبط مخزونات كوشينغ
          Cushing Oil Inventories
          بمركز تخزين وتوزيع النفط
          في ولاية أوكلاهوما،
          الذي يمثل نقطة تسليم
          مادية لعقود خام غرب
          تكساس الآجلة المتداولة
          في بورصة نايمكس.
        </Paragraph>

        <Paragraph>
          وتكتسب هذه المخزونات
          أهمية خاصة عند اقتراب
          انتهاء العقود الآجلة،
          لأن قدرة السوق على
          تخزين النفط ونقله
          واستلامه تؤثر على
          تسعير العقود القريبة.
        </Paragraph>

        <Paragraph>
          وقد يؤدي تراكم الخام
          في كوشينغ مع محدودية
          المساحات المتاحة للتخزين
          إلى وضع ضغوط خاصة على
          عقود WTI القريبة، حتى
          إذا كانت ظروف التخزين
          أفضل في مناطق أخرى
          من العالم.
        </Paragraph>

        <Note
          title="المخزونات المحلية ليست المخزونات العالمية"
          tone="blue"
        >
          لا يعكس ارتفاع المخزون
          في كوشينغ بالضرورة وجود
          فائض نفطي عالمي، إذ قد
          تتعلق المشكلة بقيود
          التخزين أو حركة خطوط
          الأنابيب داخل السوق
          الأمريكية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="petroleum-products"
        eyebrow="بيانات المنتجات النفطية"
        title="تأثير مخزونات البنزين ونواتج التقطير على أسعار النفط"
      >
        <Paragraph>
          لا يقتصر تقرير EIA
          الأسبوعي على مخزون
          النفط الخام، بل يتضمن
          أيضاً بيانات مهمة عن
          البنزين ونواتج التقطير
          وغيرها من المنتجات
          البترولية.
        </Paragraph>

        <Paragraph>
          تساعد هذه البيانات على
          فهم ما إذا كانت التغيرات
          في مخزون الخام مرتبطة
          بالطلب على المنتجات
          النفطية أو بمستويات
          تشغيل المصافي وتوافر
          الإمدادات.
        </Paragraph>

        <ReportComponents />

        <SubHeading>
          مخزونات البنزين
        </SubHeading>

        <Paragraph>
          تتأثر مخزونات البنزين
          بمواسم السفر والقيادة
          وإنتاج المصافي والواردات
          والصادرات. وقد يرافق
          ارتفاع الاستهلاك خلال
          موسم القيادة الصيفي
          تراجع في المخزونات
          إذا لم ترتفع الإمدادات
          بالمقدار نفسه.
        </Paragraph>

        <SubHeading>
          مخزونات نواتج التقطير
        </SubHeading>

        <Paragraph>
          تشمل نواتج التقطير
          منتجات مثل الديزل وزيت
          التدفئة، وتتأثر بالنشاط
          الصناعي والنقل والظروف
          الجوية. ولهذا فإن
          تغيراتها تساعد في
          استكمال صورة العرض
          والطلب على الطاقة.
        </Paragraph>

        <Paragraph>
          فعندما يتراجع مخزون
          الخام بينما ترتفع
          مخزونات البنزين والديزل
          بصورة كبيرة، قد تكون
          الصورة الاقتصادية أقل
          إيجابية للنفط مما يوحي
          به رقم الخام وحده.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="production-and-refineries"
        eyebrow="ميزان الإمدادات النفطية"
        title="كيف تؤثر المصافي والإنتاج والواردات والصادرات على المخزونات؟"
      >
        <Paragraph>
          يتغير المخزون نتيجة
          التوازن بين تدفقات النفط
          الداخلة والخارجة، ولهذا
          لا يمكن اعتبار كل زيادة
          في المخزون دليلاً على
          ضعف الطلب النهائي،
          أو كل انخفاض دليلاً
          على زيادة الاستهلاك.
        </Paragraph>

        <OilBalanceVisual />

        <Paragraph>
          قد يؤدي ارتفاع الإنتاج
          المحلي أو الواردات إلى
          تراكم الخام المتاح
          للتخزين، بينما قد تساهم
          زيادة الصادرات في
          انخفاض المخزون دون
          تغير ملحوظ في الطلب
          المحلي.
        </Paragraph>

        <Paragraph>
          كذلك تؤدي أعمال الصيانة
          الموسمية أو تعطل المصافي
          أحياناً إلى انخفاض
          استهلاكها للنفط الخام،
          مما يساهم في تراكمه
          ويقلل في الوقت نفسه
          إنتاج البنزين والديزل.
        </Paragraph>

        <Paragraph>
          ويمكن أن تؤثر التغيرات
          في توقيت وصول شحنات
          النفط على البيانات
          الأسبوعية، لذلك تقدم
          المتوسطات المتحركة
          لأربعة أسابيع والمقارنة
          مع المستويات الموسمية
          صورة أكثر شمولاً من
          الاعتماد على أسبوع واحد.
        </Paragraph>

        <Note
          title="مؤشر مفيد لمتابعة توازن السوق"
          tone="blue"
        >
          يتيح التقرير أيضاً متابعة
          المخزون مقارنة بمتوسطاته
          التاريخية، ولا سيما متوسط
          خمس سنوات للفترة نفسها
          عند توفره. ويساعد ذلك على
          التمييز بين الحركة الموسمية
          المعتادة والتغير غير المعتاد.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      {brokers.length > 0 && (
        <ArticleSection
          id="oil-trading-brokers"
          eyebrow="شركات تداول الطاقة"
          title="شركات توفر تداول النفط الخام وخام برنت"
        >
          <Paragraph>
            توفر مجموعة من شركات
            التداول أدوات مالية
            مرتبطة بأسعار النفط
            الخام والطاقة، وتكون
            متاحة في كثير من الأحيان
            من خلال عقود الفروقات.
          </Paragraph>

          <Paragraph>
            ومن أمثلة الشركات التي
            تعرض أدوات مرتبطة
            بأسواق النفط Exness
            وXM وEquiti، مع اختلاف
            مواصفات العقود والسبريد
            والتمويل وساعات التداول
            بحسب الحساب والكيان
            القانوني.
          </Paragraph>

          <BrokerCards brokers={brokers} />

          <Paragraph>
            وتختلف عقود الفروقات
            عن امتلاك النفط الفعلي
            أو العقود الآجلة المتداولة
            مباشرة في البورصة.
            لذلك تتوقف تكاليف التداول
            والمخاطر على طبيعة الأداة
            المالية ومواصفاتها.
          </Paragraph>
        </ArticleSection>
      )}

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="wti-vs-brent"
        eyebrow="المؤشرات المرجعية العالمية"
        title="تأثير مخزونات النفط الأمريكية على خام برنت وغرب تكساس WTI"
      >
        <Paragraph>
          يمثل خام غرب تكساس
          West Texas Intermediate
          مرجعاً أساسياً لتسعير
          النفط الأمريكي، بينما
          يمثل خام برنت Brent
          مرجعاً واسع الاستخدام
          في تسعير النفط المتداول
          عالمياً.
        </Paragraph>

        <Paragraph>
          ولهذا ترتبط أسعار غرب
          تكساس بصورة مباشرة
          نسبياً بالبيانات الأمريكية
          ومستويات التخزين في
          كوشينغ، بينما يتأثر
          برنت أيضاً بتطورات
          المعروض والطلب والتجارة
          النفطية حول العالم.
        </Paragraph>

        <BenchmarkComparison />

        <Paragraph>
          لا يعني ذلك أن مخزونات
          النفط الأمريكية تؤثر
          على WTI دون برنت،
          إذ ترتبط أسواق النفط
          من خلال التجارة الدولية
          والتسعير والمنافسة على
          الإمدادات.
        </Paragraph>

        <Paragraph>
          وقد يتغير الفرق السعري
          بين الخامين Brent-WTI
          Spread عندما تختلف الظروف
          المحلية في الولايات المتحدة
          عن حالة أسواق النفط
          العالمية، بما في ذلك
          تكاليف النقل وقيود التصدير
          وظروف التخزين.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 14
      ===================================================== */}

      <ArticleSection
        id="futures-curve"
        eyebrow="هيكل أسعار النفط"
        title="العلاقة بين مخزونات النفط ومنحنى العقود الآجلة"
      >
        <Paragraph>
          تتداول العقود الآجلة
          للنفط بأسعار مختلفة
          وفق تاريخ التسليم.
          ويعرف ترتيب هذه الأسعار
          عبر الأشهر بمنحنى
          العقود الآجلة Futures
          Curve.
        </Paragraph>

        <SubHeading>
          حالة Contango
        </SubHeading>

        <Paragraph>
          تشير هذه الحالة إلى
          ارتفاع أسعار العقود
          الأبعد أجلاً مقارنة
          بالعقود القريبة. وقد
          ترتبط بوفرة الإمدادات
          الحالية أو ارتفاع
          تكلفة الاحتفاظ بالنفط
          وتخزينه.
        </Paragraph>

        <Paragraph>
          وإذا كان فرق الأسعار
          كبيراً بما يكفي لتغطية
          تكاليف التخزين والتمويل
          والنقل، فقد تصبح عملية
          الاحتفاظ بالنفط وبيعه
          في المستقبل أكثر جاذبية
          لبعض المشاركين في السوق.
        </Paragraph>

        <SubHeading>
          حالة Backwardation
        </SubHeading>

        <Paragraph>
          تشير إلى ارتفاع أسعار
          العقود القريبة مقارنة
          بالعقود الأبعد، وقد
          تعكس حاجة السوق إلى
          الإمدادات الفورية أو
          محدودية المخزونات
          المتاحة حالياً.
        </Paragraph>

        <FuturesCurveVisual />

        <Paragraph>
          يوفر منحنى العقود الآجلة
          معلومات إضافية لفهم حالة
          السوق، لكنه يتأثر أيضاً
          بتوقعات الأسعار المستقبلية
          وتكاليف التمويل والتخزين،
          ولذلك لا يعتبر مقياساً
          مباشراً للمخزونات وحدها.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="other-markets"
        eyebrow="ترابط الأسواق المالية"
        title="تأثير مخزونات النفط على العملات والأسهم والتضخم"
      >
        <SubHeading>
          الدولار الكندي وأسعار النفط
        </SubHeading>

        <Paragraph>
          تعد كندا من الدول
          المصدرة للنفط، ولهذا
          يمكن أن تؤثر تغيرات
          أسعار الطاقة على توقعات
          الصادرات والنشاط الاقتصادي
          والدولار الكندي.
        </Paragraph>

        <Paragraph>
          وقد يدعم ارتفاع أسعار
          النفط الدولار الكندي
          في بعض الظروف، لكن
          هذه العلاقة ليست ثابتة،
          إذ تتأثر العملات أيضاً
          بأسعار الفائدة والسياسة
          النقدية وقوة الدولار
          الأمريكي.
        </Paragraph>

        <SubHeading>
          أسهم شركات الطاقة
        </SubHeading>

        <Paragraph>
          قد تستفيد بعض شركات
          إنتاج النفط من ارتفاع
          الأسعار بسبب زيادة
          الإيرادات المحتملة، بينما
          تختلف الآثار على شركات
          التكرير والنقل تبعاً
          لتكاليف الخام وهوامش
          التكرير وطبيعة الأعمال.
        </Paragraph>

        <SubHeading>
          التضخم والسياسة النقدية
        </SubHeading>

        <Paragraph>
          يمكن لارتفاع أسعار النفط
          المستمر أن يرفع تكاليف
          الوقود والنقل والإنتاج،
          مما قد يؤثر على التضخم
          وتوقعات السياسة النقدية.
          لكن تقريراً أسبوعياً واحداً
          لا يكفي لتحديد مسار التضخم
          أو قرارات البنوك المركزية.
        </Paragraph>

        <Paragraph>
          وتتشابه بعض هذه العلاقات
          مع العوامل المؤثرة في
          أسواق الغاز، والتي شرحناها
          بصورة مستقلة في مقال{" "}
          <ArticleLink href={LINKS.naturalGas}>
            العوامل المؤثرة على أسعار الغاز الطبيعي
          </ArticleLink>.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="historical-examples"
        eyebrow="دراسات تاريخية"
        title="أمثلة تاريخية على تأثير المخزونات الأمريكية على أسعار النفط"
      >
        <Paragraph>
          تساعد دراسة الفترات
          التاريخية على توضيح
          أثر المخزونات وظروف
          التخزين والمصافي في
          تسعير النفط، وكذلك
          فهم الحالات التي لا
          تتحرك فيها الأسعار
          وفق قاعدة بسيطة واحدة.
        </Paragraph>

        <HistoricalCases />

        <SubHeading>
          أزمة النفط والتخزين في أبريل 2020
        </SubHeading>

        <Paragraph>
          خلال أزمة كورونا تراجع
          الطلب العالمي على الطاقة
          بصورة حادة، بينما لم
          تنخفض الإمدادات بالسرعة
          نفسها في بداية الأزمة،
          مما أدى إلى تراكم المخزونات
          النفطية الأمريكية.
        </Paragraph>

        <HistoricalInventoryChart />

        <Paragraph>
          في 20 أبريل 2020،
          هبط عقد خام غرب تكساس
          الأقرب إلى التسليم إلى
          أسعار سلبية، مع اقتراب
          انتهاء العقد ومحدودية
          التخزين وتراجع السيولة
          المتاحة لبعض المشاركين.
        </Paragraph>

        <Paragraph>
          وتوضح هذه الحالة الأهمية
          الاقتصادية للتخزين، لكنها
          لا تعني أن ارتفاع المخزون
          سيؤدي دائماً إلى أسعار
          سلبية، فقد كانت نتيجة
          مجموعة استثنائية من
          الظروف المتزامنة.
        </Paragraph>

        <SubHeading>
          ارتفاع النفط رغم استمرار تراكم المخزونات
        </SubHeading>

        <Paragraph>
          تشير بيانات EIA التاريخية
          إلى ارتفاع المخزونات
          التجارية من نحو 503.6
          ملايين برميل في الأسبوع
          المنتهي في 10 أبريل 2020
          إلى 518.6 مليون برميل
          في الأسبوع المنتهي في
          17 أبريل.
        </Paragraph>

        <Panel
          title="مقارنة المخزون وسعر WTI في أبريل 2020"
          icon={<BarChart3 size={22} />}
          footnote="أسعار WTI هي أسعار فورية يومية من EIA. لا تمثل حركة الدقائق التالية للتقرير ولا تثبت أن التقرير تسبب في التغير السعري."
        >
          <div className="grid grid-cols-2 gap-3">
            <InfoCard
              label="زيادة المخزون الأسبوعية"
              value="+15.02M"
              color="text-[#176ac8]"
            />

            <InfoCard
              label="تاريخ إصدار التقرير"
              value="22 Apr"
            />

            <InfoCard
              label="سعر WTI الفوري – 21 أبريل"
              value="$8.91"
            />

            <InfoCard
              label="سعر WTI الفوري – 22 أبريل"
              value="$13.64"
              color="text-emerald-700"
            />
          </div>

          <div className="mt-4 text-center text-xs leading-6 text-slate-500">
            المصدر:{" "}
            <ExternalSource href={SOURCES.historicalStocks}>
              بيانات المخزون
            </ExternalSource>{" "}
            و{" "}
            <ExternalSource href={SOURCES.historicalPrices}>
              بيانات الأسعار التاريخية
            </ExternalSource>.
          </div>
        </Panel>

        <Paragraph>
          توضح هذه المقارنة أن
          الأسعار يمكن أن ترتفع
          خلال يوم صدور بيانات
          تظهر زيادة كبيرة في
          المخزونات، بسبب تغير
          توقعات السوق أو ظروف
          العقود والتخزين وعوامل
          أخرى. ولا يجوز إرجاع
          كامل الحركة اليومية
          إلى رقم المخزون وحده.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="trading-risks"
        eyebrow="تقلبات الأسواق"
        title="مخاطر تداول النفط أثناء صدور بيانات المخزونات"
      >
        <Paragraph>
          قد تشهد أسعار النفط
          تقلبات سريعة بالقرب من
          موعد صدور تقرير المخزونات،
          خصوصاً عندما تختلف القراءة
          الفعلية بصورة كبيرة عن
          توقعات السوق.
        </Paragraph>

        <Paragraph>
          ويمكن أن يتغير اتجاه
          الحركة خلال فترة قصيرة
          بعد اطلاع المتداولين
          على تفاصيل الإنتاج
          والمصافي والصادرات
          ومخزونات المنتجات.
        </Paragraph>

        <TradingRiskCards />

        <Paragraph>
          كما أن{" "}
          <ArticleLink href={LINKS.slippage}>
            الانزلاق السعري
          </ArticleLink>{" "}
          واتساع{" "}
          <ArticleLink href={LINKS.spread}>
            السبريد
          </ArticleLink>{" "}
          قد يؤثران على النتيجة
          الفعلية للصفقات، حتى
          إذا كانت حركة السعر
          الرئيسية متوافقة مع
          توقعات المتداول.
        </Paragraph>

        <Paragraph>
          وتزيد{" "}
          <ArticleLink href={LINKS.leverage}>
            الرافعة المالية
          </ArticleLink>{" "}
          أثر تقلبات السوق عندما
          تسمح بحجم تعرض أكبر،
          مما يجعل فهم قيمة
          الحركة السعرية وحجم
          العقد و{" "}
          <ArticleLink href={LINKS.riskManagement}>
            إدارة المخاطر ورأس المال
          </ArticleLink>{" "}
          من العناصر المهمة في
          دراسة نتائج التداول.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 18
      ===================================================== */}

      <ArticleSection
        id="economic-calendar"
        eyebrow="متابعة أخبار النفط"
        title="كيفية متابعة وتحليل مخزونات النفط الأمريكية"
      >
        <Paragraph>
          يمكن متابعة موعد صدور
          بيانات EIA وAPI والقراءات
          الفعلية والتوقعات عبر
          التقويم الاقتصادي.
          وتسمح مقارنة الأرقام
          بتحديد ما إذا كان التقرير
          قد جاء متوافقاً مع
          توقعات السوق أم لا.
        </Paragraph>

        <EconomicCalendarCard />

        <Panel
          title="خطوات تحليل تقرير مخزونات النفط"
          icon={<CheckCircle2 size={22} />}
        >
          <div className="space-y-2.5">
            {[
              "التحقق من موعد صدور التقرير ومراعاة العطلات وفروق التوقيت.",
              "مراجعة توقعات السوق والقراءة السابقة.",
              "مقارنة القراءة الفعلية بالتوقعات وليس بالقراءة السابقة فقط.",
              "دراسة مخزونات البنزين ونواتج التقطير وكوشينغ.",
              "متابعة الإنتاج والواردات والصادرات ومعدلات تشغيل المصافي.",
              "مقارنة مستويات المخزون بالمتوسطات والاتجاهات الموسمية.",
              "تقييم العوامل الاقتصادية والجيوسياسية الأخرى المؤثرة في الأسعار.",
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-sm font-black text-[#176ac8]">
                  {index + 1}
                </span>

                <span className="text-sm leading-7 text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          ويمكن الاستفادة من{" "}
          <ArticleLink href={LINKS.technicalAnalysis}>
            التحليل الفني
          </ArticleLink>{" "}
          لفهم حركة الأسعار ومستويات
          الدعم والمقاومة والحالة
          الفنية للسوق، إلى جانب
          التحليل الأساسي لبيانات
          المخزونات والإنتاج.
        </Paragraph>

        <OfficialReferences />
      </ArticleSection>

      {/* =====================================================
          SECTION 19
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المتداولين"
        title="الأسئلة الشائعة حول مخزونات النفط الأمريكية"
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
          title="خلاصة تأثير المخزونات على أسعار النفط"
          icon={<Target size={22} />}
        >
          <div className="space-y-4 text-[13px] leading-8 text-slate-700 sm:text-[15px]">
            <p className="!m-0">
              تمثل مخزونات النفط الأمريكية
              أحد أهم المؤشرات الأسبوعية
              المستخدمة لدراسة التوازن بين
              العرض والطلب في أسواق الطاقة.
              وقد يدعم تراجع المخزونات
              الأسعار، بينما قد يضع ارتفاعها
              ضغوطاً هبوطية عليها.
            </p>

            <p className="!m-0">
              إلا أن التأثير الفعلي يعتمد
              على مدى اختلاف القراءة عن
              توقعات السوق، بالإضافة إلى
              بيانات المصافي والإنتاج
              والصادرات والواردات ومخزونات
              المنتجات النفطية.
            </p>

            <p className="!m-0">
              ويقدم تقرير API قراءة مبكرة
              عن حالة السوق، بينما يمثل
              تقرير EIA الحكومي مرجعاً
              أسبوعياً واسع الاستخدام
              لتحليل الإمدادات الأمريكية.
            </p>

            <p className="!m-0">
              ولذلك فإن الفهم الشامل
              لتقرير المخزونات يتطلب
              ربط بياناته بالعوامل
              الاقتصادية والجيوسياسية
              وظروف السوق العالمية،
              بدلاً من استخدام الرقم
              المعلن باعتباره إشارة
              تداول مستقلة.
            </p>
          </div>
        </Panel>

        <Note
          title="تنبيه بشأن مخاطر التداول"
          tone="amber"
        >
          يقدم بروكر العرب محتوى
          معلوماتياً وتعليمياً حول
          الأسواق المالية. ولا تمثل
          الأمثلة والسيناريوهات الواردة
          في هذه المقالة توصيات استثمارية
          أو ضمانات لحركة أسعار النفط
          أو نتائج التداول.

          ينطوي تداول عقود الفروقات
          والأدوات المالية باستخدام
          الرافعة المالية على مخاطر
          مرتفعة قد تؤدي إلى خسارة
          جزء من رأس المال أو جميعه،
          وقد تتجاوز الخسائر الإيداع
          الأولي في بعض الظروف بحسب
          الحماية المطبقة على الحساب.
        </Note>
      </ArticleSection>
    </ArticleLayout>
  );
}