
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Monitor,
  BarChart3,
  TrendingUp,
  ArrowLeft,
  ArrowLeftRight,
  CheckCircle2,
  XCircle,
  Layers3,
  Clock3,
  CalendarDays,
  Bot,
  Code2,
  Smartphone,
  Globe2,
  Coins,
  GraduationCap,
  Zap,
  ShieldCheck,
  ExternalLink,
  Info,
  Settings2,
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
   BROKER ALARAB
   ARABIC ARTICLE — MT4 VS MT5
========================================================= */

export const revalidate = 3600;

const SLUG = "mt4-vs-mt5";

const HERO_IMAGE = "/articles/mt4-vs-mt5.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title:
    "الفرق بين MT4 وMT5 – أيهما أفضل للتداول؟",

  seoTitle:
    "الفرق بين MT4 وMT5: أيهما أفضل للتداول؟",

  titleMain:
    "الفرق بين MT4 وMT5",

  titleHighlight:
    "– أيهما أفضل للتداول؟",

  description:
    "تعرف على الفرق بين منصتي ميتاتريدر 4 وميتاتريدر 5 (MT4 وMT5) من حيث المؤشرات الفنية والأوامر والتداول الآلي والسرعة، وأيهما أفضل لتداول الفوركس والذهب والمبتدئين.",

  subcategory:
    "أدلة التداول",

  articleType:
    "مقارنة منصات التداول",

  breadcrumb:
    "الفرق بين MT4 وMT5",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-07",

  modified:
    "2026-12-07",

  heroAlt:
    "مقارنة بين منصة ميتاتريدر 4 MT4 ومنصة ميتاتريدر 5 MT5 للتداول في أسواق الفوركس والذهب والأسواق المالية",

  heroCaption:
    "مقارنة شاملة بين منصتي MetaTrader 4 وMetaTrader 5 وأبرز الاختلافات التي تهم المتداول.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  lowestSpread: "/lowest-spread-brokers",

  bestBrokers: "/best-brokers",

  goldBrokers: "/best-brokers/gold",

  learnTrading: "/learn-trading",

  licenses: "/licenses",

  marketHours: "/tools/market-hours",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",
};

/* =========================================================
   OFFICIAL SOURCES — TWO REFERENCES ONLY
========================================================= */

const sources = [
  {
    title:
      "MetaQuotes – المقارنة الرسمية بين MT4 وMT5",

    url:
      "https://www.metatrader5.com/en/trading-platform/comparison-mt5-mt4",
  },
  {
    title:
      "MetaTrader 5 – دليل اختبار استراتيجيات التداول",

    url:
      "https://www.metatrader5.com/en/terminal/help/algotrading/testing",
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
    "ميتاتريدر 4",
    "ميتاتريدر 5",
    "MT4",
    "MT5",
    "منصات التداول",
    "التداول الآلي",
    "تداول الفوركس",
    "تداول الذهب",
  ],

  keywords: [
    "الفرق بين MT4 وMT5",
    "الفرق بين ميتاتريدر 4 و5",
    "الفرق بين ميتاتريدر 4 وميتاتريدر 5",
    "أيهما أفضل MT4 أم MT5",
    "مقارنة MT4 وMT5",
    "منصة ميتاتريدر 4",
    "منصة ميتاتريدر 5",
    "أفضل منصة تداول للمبتدئين",
    "أفضل منصة تداول الفوركس",
    "أفضل منصة لتداول الذهب",
    "مميزات وعيوب MT4",
    "مميزات وعيوب MT5",
    "الفرق بين حساب MT4 وحساب MT5",
    "شركات التداول التي تدعم MT4 وMT5",
    "التداول الآلي على ميتاتريدر",
    "الفرق بين MQL4 وMQL5",
    "الانتقال من MT4 إلى MT5",
    "هل MT5 أفضل من MT4",
    "هل منصة ميتاتريدر مجانية",
    "MT4 vs MT5",
  ],

  about: [
    {
      "@type": "Thing",
      name: "MetaTrader 4",
    },
    {
      "@type": "Thing",
      name: "MetaTrader 5",
    },
    {
      "@type": "Thing",
      name: "منصات التداول",
    },
    {
      "@type": "Thing",
      name: "التداول الآلي",
    },
    {
      "@type": "Organization",
      name: "MetaQuotes",
    },
  ],

  sources,
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "mt4-mt5-comparison",
    label: "جدول مقارنة MT4 وMT5",
  },
  {
    id: "what-is-mt4",
    label: "ما هي منصة ميتاتريدر 4؟",
  },
  {
    id: "what-is-mt5",
    label: "ما هي منصة ميتاتريدر 5؟",
  },
  {
    id: "technical-analysis",
    label: "الفرق في أدوات التحليل الفني",
  },
  {
    id: "trading-orders",
    label: "الفرق في أوامر التداول وتنفيذ الصفقات",
  },
  {
    id: "automated-trading",
    label: "الفرق في التداول الآلي والإكسبرتات",
  },
  {
    id: "gold-forex-scalping",
    label: "أيهما أفضل للذهب والفوركس والسكالبينج؟",
  },
  {
    id: "supported-brokers",
    label: "شركات التداول التي تدعم MT4 وMT5",
  },
  {
    id: "choose-platform",
    label: "كيف تختار المنصة المناسبة لك؟",
  },
  {
    id: "switch-to-mt5",
    label: "الانتقال من MT4 إلى MT5",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "sources",
    label: "المصادر",
  },
];

/* =========================================================
   SELECTED BROKERS
   EDITORIAL SELECTION — NO RANKING
========================================================= */

const SELECTED_BROKERS = [
  {
    slug: "exness",
    name: "إكسنس",
    nameEn: "Exness",
  },
  {
    slug: "equiti",
    name: "إيكويتي",
    nameEn: "Equiti",
  },
  {
    slug: "xs",
    name: "إكس أس",
    nameEn: "XS",
  },
  {
    slug: "ic-markets",
    name: "آي سي ماركتس",
    nameEn: "IC Markets",
  },
  {
    slug: "pepperstone",
    name: "بيبرستون",
    nameEn: "Pepperstone",
  },
];

type BrokerData = {
  id: number;

  slug: string | null;

  name: string | null;

  name_en: string | null;

  logo: string | null;

  rating: number | null;

  is_full_review: boolean | null;

  publication_status: string | null;
};

async function getSelectedBrokers(): Promise<BrokerData[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(`
        id,
        slug,
        name,
        name_en,
        logo,
        rating,
        is_full_review,
        publication_status
      `)
      .in(
        "slug",
        SELECTED_BROKERS.map((broker) => broker.slug)
      )
      .eq("is_full_review", true)
      .eq("publication_status", "published");

    if (error) {
      console.error(
        "[MT4 vs MT5 Article] Brokers:",
        error.message
      );

      return [];
    }

    return (data ?? []) as BrokerData[];
  } catch (error) {
    console.error(
      "[MT4 vs MT5 Article] Request failed:",
      error
    );

    return [];
  }
}

/* =========================================================
   PLATFORM MARK
========================================================= */

function PlatformMark({
  version,
  large = false,
}: {
  version: 4 | 5;
  large?: boolean;
}) {
  return (
    <div
      dir="ltr"
      className={`inline-flex items-center justify-center font-black tracking-tight ${
        large
          ? "text-[42px] sm:text-[58px]"
          : "text-[17px] sm:text-[21px]"
      } ${
        version === 4
          ? "text-[#176ac8]"
          : "text-[#14876b]"
      }`}
    >
      MT
      <span
        className={
          version === 4
            ? "text-[#102747]"
            : "text-[#14876b]"
        }
      >
        {version}
      </span>
    </div>
  );
}

/* =========================================================
   QUICK PLATFORM COMPARISON
========================================================= */

function QuickComparison() {
  const platforms = [
    {
      version: 4 as const,

      name: "MetaTrader 4",

      subtitle: "البساطة والتداول التقليدي",

      timeframes: 9,

      indicators: 30,

      orders: 4,

      color: "#176ac8",

      features: [
        "واجهة تداول مألوفة",
        "دعم إكسبرتات MQL4",
        "أدوات مناسبة للتحليل التقليدي",
      ],
    },
    {
      version: 5 as const,

      name: "MetaTrader 5",

      subtitle: "التحليل والتداول المتقدم",

      timeframes: 21,

      indicators: 38,

      orders: 6,

      color: "#14876b",

      features: [
        "أطر زمنية وأوامر أكثر",
        "تقويم اقتصادي مدمج",
        "اختبار استراتيجيات متقدم",
      ],
    },
  ];

  return (
    <div
      dir="rtl"
      className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-[#f5f8fc]"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">
        <ArrowLeftRight
          size={27}
          className="shrink-0 text-[#91c7ff]"
        />

        <div>
          <h3 className="!m-0 text-[17px] font-black leading-7 !text-white sm:text-[23px]">
            MT4 أم MT5؟ مقارنة سريعة
          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[13px]">
            أبرز الاختلافات بين منصتي ميتاتريدر في لمحة واحدة
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-2.5 sm:gap-4 sm:p-5">
        {platforms.map((platform) => (
          <div
            key={platform.version}
            className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-slate-200 bg-white"
          >
            <div
              className="h-1.5"
              style={{
                backgroundColor: platform.color,
              }}
            />

            <div className="p-3 text-center sm:p-5">
              <PlatformMark
                version={platform.version}
                large
              />

              <div
                dir="ltr"
                className="mt-1 text-[12px] font-black text-[#102747] sm:text-[17px]"
              >
                {platform.name}
              </div>

              <div className="mt-2 flex min-h-[36px] items-center justify-center text-[10px] font-bold leading-5 text-slate-500 sm:text-[12px]">
                {platform.subtitle}
              </div>
            </div>

            <div className="space-y-4 border-t border-slate-100 px-3 py-4 sm:px-5">
              {[
                {
                  label: "الأطر الزمنية",
                  value: platform.timeframes,
                  max: 21,
                },
                {
                  label: "المؤشرات الفنية",
                  value: platform.indicators,
                  max: 38,
                },
                {
                  label: "الأوامر المعلقة",
                  value: platform.orders,
                  max: 6,
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between gap-1">
                    <span className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                      {item.label}
                    </span>

                    <span
                      dir="ltr"
                      className="text-[20px] font-black sm:text-[25px]"
                      style={{
                        color: platform.color,
                      }}
                    >
                      {item.value}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${
                          (item.value / item.max) * 100
                        }%`,
                        backgroundColor: platform.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto space-y-2.5 border-t border-slate-100 p-3 sm:p-5">
              {platform.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-1.5 sm:gap-2"
                >
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0"
                    style={{
                      color: platform.color,
                    }}
                  />

                  <span className="text-[10px] font-medium leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        المقارنة تستند إلى المواصفات الأساسية للمنصتين
        على أجهزة الكمبيوتر وفق بيانات MetaQuotes.
      </div>
    </div>
  );
}

/* =========================================================
   FULL COMPARISON TABLE
========================================================= */

const comparisonRows = [
  {
    feature: "سنة الإصدار",
    mt4: "2005",
    mt5: "2010",
  },
  {
    feature: "الأطر الزمنية",
    mt4: "9",
    mt5: "21",
  },
  {
    feature: "المؤشرات الفنية المدمجة",
    mt4: "30",
    mt5: "38",
  },
  {
    feature: "الأدوات الرسومية",
    mt4: "31",
    mt5: "44",
  },
  {
    feature: "أنواع الأوامر المعلقة",
    mt4: "4",
    mt5: "6",
  },
  {
    feature: "التقويم الاقتصادي المدمج",
    mt4: false,
    mt5: true,
  },
  {
    feature: "عمق السوق DOM",
    mt4: "وظائف محدودة",
    mt5: "دعم متقدم",
  },
  {
    feature: "لغة البرمجة",
    mt4: "MQL4",
    mt5: "MQL5",
  },
  {
    feature: "التداول الآلي",
    mt4: true,
    mt5: true,
  },
  {
    feature: "اختبار الاستراتيجيات",
    mt4: "أساسي",
    mt5: "متعدد المسارات والأصول",
  },
  {
    feature: "نظام التحوط Hedging",
    mt4: true,
    mt5: true,
  },
  {
    feature: "نظام Netting",
    mt4: false,
    mt5: true,
  },
  {
    feature: "تداول الفوركس والذهب",
    mt4: true,
    mt5: true,
  },
  {
    feature: "دعم الأسواق",
    mt4: "الفوركس وعقود الفروقات",
    mt5: "منصة متعددة الأصول",
  },
  {
    feature: "تطبيقات الهاتف",
    mt4: true,
    mt5: true,
  },
  {
    feature: "الحساب التجريبي",
    mt4: true,
    mt5: true,
  },
  {
    feature: "تكلفة المنصة للمتداول",
    mt4: "مجانية عادةً",
    mt5: "مجانية عادةً",
  },
];

function ComparisonValue({
  value,
  version,
}: {
  value: string | boolean;
  version: 4 | 5;
}) {
  if (typeof value === "boolean") {
    return (
      <span className="inline-flex items-center justify-center">
        {value ? (
          <CheckCircle2
            size={19}
            className="text-[#14876b]"
            aria-label="متوفر"
          />
        ) : (
          <XCircle
            size={19}
            className="text-slate-400"
            aria-label="غير متوفر"
          />
        )}
      </span>
    );
  }

  return (
    <span
      className={`font-bold ${
        version === 4
          ? "text-[#176ac8]"
          : "text-[#14876b]"
      }`}
    >
      {value}
    </span>
  );
}

function PlatformComparisonTable() {
  return (
    <figure
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <BarChart3
          size={25}
          className="shrink-0 text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[15px] font-black leading-7 !text-white sm:text-[21px]">
          جدول الفرق بين ميتاتريدر 4 وميتاتريدر 5
        </h3>
      </div>

      <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse text-[10px] sm:text-[13px]">
        <thead>
          <tr className="border-b border-slate-200 bg-[#edf4fc]">
            <th
              scope="col"
              className="w-[40%] px-2 py-3 !text-right font-black text-[#102747]"
            >
              الميزة
            </th>

            <th
              scope="col"
              className="w-[30%] border-r border-blue-100 px-1 py-3 !text-center"
            >
              <PlatformMark version={4} />
            </th>

            <th
              scope="col"
              className="w-[30%] border-r border-blue-100 px-1 py-3 !text-center"
            >
              <PlatformMark version={5} />
            </th>
          </tr>
        </thead>

        <tbody>
          {comparisonRows.map((row) => (
            <tr
              key={row.feature}
              className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fc]"
            >
              <td className="break-words px-2 py-3.5 !text-right font-bold leading-6 text-[#102747] sm:px-4">
                {row.feature}
              </td>

              <td className="break-words border-r border-slate-100 px-1.5 py-3.5 !text-center align-middle leading-6 sm:px-3">
                <ComparisonValue
                  value={row.mt4}
                  version={4}
                />
              </td>

              <td className="break-words border-r border-slate-100 px-1.5 py-3.5 !text-center align-middle leading-6 sm:px-3">
                <ComparisonValue
                  value={row.mt5}
                  version={5}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        قد تختلف الأدوات المالية وأنواع الحسابات وأنظمة
        تنفيذ الصفقات المتاحة حسب شركة التداول والكيان
        التنظيمي وإصدار المنصة.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   PLATFORM ADVANTAGES AND LIMITATIONS
========================================================= */

function PlatformProsCons({
  version,
  pros,
  cons,
}: {
  version: 4 | 5;
  pros: string[];
  cons: string[];
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#f5f8fc] p-4">
        <PlatformMark version={version} />

        <h3 className="!m-0 text-[14px] font-black text-[#102747] sm:text-[17px]">
          مميزات وعيوب ميتاتريدر {version}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2">
        <div className="border-b border-slate-100 p-4 sm:border-b-0 sm:border-l">
          <div className="mb-4 flex items-center gap-2 text-[13px] font-black text-[#14876b]">
            <CheckCircle2 size={21} />
            أبرز المميزات
          </div>

          <div className="space-y-3">
            {pros.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-[#14876b]"
                />

                <span className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4">
          <div className="mb-4 flex items-center gap-2 text-[13px] font-black text-[#b45349]">
            <XCircle size={21} />
            أبرز القيود
          </div>

          <div className="space-y-3">
            {cons.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2"
              >
                <XCircle
                  size={16}
                  className="mt-1 shrink-0 text-[#b45349]"
                />

                <span className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   TECHNICAL ANALYSIS COMPARISON
========================================================= */

const analysisFeatures = [
  {
    title: "الأطر الزمنية",

    mt4: 9,

    mt5: 21,

    suffix: "إطار زمني",

    icon: Clock3,
  },
  {
    title: "المؤشرات الفنية المدمجة",

    mt4: 30,

    mt5: 38,

    suffix: "مؤشر فني",

    icon: TrendingUp,
  },
  {
    title: "الأدوات الرسومية",

    mt4: 31,

    mt5: 44,

    suffix: "أداة رسم",

    icon: BarChart3,
  },
  {
    title: "الأوامر المعلقة",

    mt4: 4,

    mt5: 6,

    suffix: "أنواع أوامر",

    icon: Layers3,
  },
];

function TechnicalAnalysisChart() {
  return (
    <figure className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">
      <div className="border-b border-[#dce6ef] bg-[#f5f8fc] p-4 sm:p-5">
        <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">
          مقارنة أدوات التداول بالأرقام
        </h3>

        <div
          dir="ltr"
          className="mt-3 flex justify-center gap-5"
        >
          <span className="flex items-center gap-2 text-[12px] font-black text-[#176ac8]">
            <span className="h-3 w-3 rounded-sm bg-[#176ac8]" />
            MT4
          </span>

          <span className="flex items-center gap-2 text-[12px] font-black text-[#14876b]">
            <span className="h-3 w-3 rounded-sm bg-[#14876b]" />
            MT5
          </span>
        </div>
      </div>

      <div className="divide-y divide-slate-100 px-4 sm:px-6">
        {analysisFeatures.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="py-5"
            >
              <div className="mb-4 flex items-center gap-2">
                <Icon
                  size={19}
                  className="text-[#176ac8]"
                />

                <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                  {feature.title}
                </span>
              </div>

              {[
                {
                  label: "MT4",
                  value: feature.mt4,
                  color: "#176ac8",
                },
                {
                  label: "MT5",
                  value: feature.mt5,
                  color: "#14876b",
                },
              ].map((platform) => (
                <div
                  key={platform.label}
                  className="mb-3 flex items-center gap-3 last:mb-0"
                >
                  <span
                    dir="ltr"
                    className="w-9 shrink-0 text-[11px] font-black text-slate-500"
                  >
                    {platform.label}
                  </span>

                  <div className="h-4 flex-1 overflow-hidden rounded-md bg-slate-100 sm:h-5">
                    <div
                      className="h-full rounded-md"
                      style={{
                        width: `${
                          (platform.value / feature.mt5) *
                          100
                        }%`,
                        backgroundColor: platform.color,
                      }}
                    />
                  </div>

                  <span
                    dir="ltr"
                    className="w-8 shrink-0 text-center text-[15px] font-black sm:text-[18px]"
                    style={{
                      color: platform.color,
                    }}
                  >
                    {platform.value}
                  </span>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <figcaption className="border-t border-slate-200 px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
        عدد الأدوات الأساسية المدمجة وفق المقارنة الرسمية
        للمنصتين، دون احتساب المؤشرات والإضافات الخارجية.
      </figcaption>
    </figure>
  );
}

/* =========================================================
   PENDING ORDER TYPES
========================================================= */

const pendingOrders = [
  {
    name: "Buy Limit",

    description:
      "أمر شراء بسعر أقل من السعر الحالي.",

    mt4: true,
  },
  {
    name: "Sell Limit",

    description:
      "أمر بيع بسعر أعلى من السعر الحالي.",

    mt4: true,
  },
  {
    name: "Buy Stop",

    description:
      "أمر شراء عند وصول السعر إلى مستوى أعلى.",

    mt4: true,
  },
  {
    name: "Sell Stop",

    description:
      "أمر بيع عند وصول السعر إلى مستوى أقل.",

    mt4: true,
  },
  {
    name: "Buy Stop Limit",

    description:
      "يُفعّل أمر شراء محدد عند بلوغ سعر التفعيل.",

    mt4: false,
  },
  {
    name: "Sell Stop Limit",

    description:
      "يُفعّل أمر بيع محدد عند بلوغ سعر التفعيل.",

    mt4: false,
  },
];

function PendingOrdersTable() {
  return (
    <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <Layers3
          size={24}
          className="shrink-0 text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[15px] font-black !text-white sm:text-[19px]">
          أنواع الأوامر المعلقة
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {pendingOrders.map((order) => (
          <div
            key={order.name}
            className="flex items-center gap-3 p-3 odd:bg-white even:bg-[#f5f8fc] sm:p-4"
          >
            <div className="min-w-0 flex-1">
              <div
                dir="ltr"
                className="text-right text-[13px] font-black text-[#102747] sm:text-[15px]"
              >
                {order.name}
              </div>

              <div className="mt-1 text-[10px] leading-6 text-slate-500 sm:text-[12px]">
                {order.description}
              </div>
            </div>

            <div
              dir="ltr"
              className="flex shrink-0 items-center gap-2"
            >
              <span
                className={`rounded-md px-2 py-1 text-[10px] font-black ${
                  order.mt4
                    ? "bg-blue-50 text-[#176ac8]"
                    : "bg-slate-100 text-slate-400 line-through"
                }`}
              >
                MT4
              </span>

              <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-black text-[#14876b]">
                MT5
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   HEDGING VS NETTING
========================================================= */

function PositionSystems() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">
        <div className="border-b border-blue-100 bg-[#edf4fc] p-4">
          <div
            dir="ltr"
            className="text-center text-[21px] font-black text-[#176ac8]"
          >
            Hedging
          </div>

          <div className="mt-1 text-center text-[11px] font-bold text-slate-500">
            نظام التحوط والصفقات المنفصلة
          </div>
        </div>

        <div className="p-4">
          <div
            dir="ltr"
            className="grid grid-cols-2 gap-2"
          >
            <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-center">
              <div className="text-[11px] font-bold text-emerald-700">
                BUY
              </div>

              <div className="mt-1 text-[21px] font-black text-emerald-700">
                1 Lot
              </div>
            </div>

            <div className="rounded-lg border border-red-100 bg-red-50 p-3 text-center">
              <div className="text-[11px] font-bold text-red-700">
                SELL
              </div>

              <div className="mt-1 text-[21px] font-black text-red-700">
                0.4 Lot
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-slate-100 p-3 text-center text-[12px] font-black text-[#102747]">
            صفقتان منفصلتان على الأداة نفسها
          </div>

          <div className="mt-3 text-center text-[11px] font-bold text-[#176ac8]">
            متوفر في MT4 وMT5
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">
        <div className="border-b border-emerald-100 bg-emerald-50 p-4">
          <div
            dir="ltr"
            className="text-center text-[21px] font-black text-[#14876b]"
          >
            Netting
          </div>

          <div className="mt-1 text-center text-[11px] font-bold text-slate-500">
            نظام المركز الصافي
          </div>
        </div>

        <div className="p-4">
          <div
            dir="ltr"
            className="rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-center"
          >
            <div className="text-[11px] font-bold text-emerald-700">
              NET BUY POSITION
            </div>

            <div className="mt-1 text-[21px] font-black text-emerald-700">
              0.6 Lot
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-slate-100 p-3 text-center text-[12px] font-black text-[#102747]">
            مركز شراء صافٍ واحد
          </div>

          <div className="mt-3 text-center text-[11px] font-bold text-[#14876b]">
            متوفر في MT5 حسب نوع الحساب
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   AUTOMATED TRADING
========================================================= */

function AutomatedTradingComparison() {
  const platforms = [
    {
      version: 4 as const,

      language: "MQL4",

      color: "#176ac8",

      features: [
        "تشغيل الإكسبرتات والمؤشرات المخصصة.",
        "مناسب للاستراتيجيات المطورة بلغة MQL4.",
        "اختبار تاريخي بأدوات أقل تقدماً.",
      ],
    },
    {
      version: 5 as const,

      language: "MQL5",

      color: "#14876b",

      features: [
        "تشغيل الإكسبرتات والمؤشرات المطورة بلغة MQL5.",
        "اختبار متعدد المسارات والأصول.",
        "أدوات متقدمة لتحسين الاستراتيجيات.",
      ],
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {platforms.map((platform) => (
        <div
          key={platform.version}
          className="flex flex-col overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
        >
          <div className="flex items-center justify-between border-b border-slate-100 bg-[#f5f8fc] p-4">
            <Code2
              size={27}
              style={{
                color: platform.color,
              }}
            />

            <PlatformMark
              version={platform.version}
            />
          </div>

          <div className="p-4">
            <div
              dir="ltr"
              className="mb-4 rounded-lg bg-[#102747] p-4 text-center font-mono text-[26px] font-black text-white"
            >
              {platform.language}
            </div>

            <div className="space-y-3">
              {platform.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0"
                    style={{
                      color: platform.color,
                    }}
                  />

                  <span className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function BrokerShowcase({
  brokers,
}: {
  brokers: BrokerData[];
}) {
  const orderedBrokers = SELECTED_BROKERS
    .map((selected) => {
      const broker = brokers.find(
        (item) => item.slug === selected.slug
      );

      if (!broker) return null;

      return {
        ...broker,
        displayName: selected.name,
        displayNameEn: selected.nameEn,
      };
    })
    .filter(
      (broker): broker is NonNullable<typeof broker> =>
        broker !== null
    );

  if (!orderedBrokers.length) return null;

  return (
    <aside
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >
      {/* HEADER */}
      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">
        <Monitor
          size={25}
          className="shrink-0 text-[#91c7ff]"
        />

        <div>
          <h3 className="!m-0 text-[16px] font-black leading-7 !text-white sm:text-[21px]">
            شركات تداول توفر MT4 وMT5
          </h3>

          <p className="!m-0 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">
            قارن منصات التداول وتقييمات الشركات
          </p>
        </div>
      </div>

      {/* DESKTOP & IPAD HEADER */}
      <div className="hidden grid-cols-[minmax(0,1.5fr)_0.7fr_0.5fr_0.5fr_1fr] items-center gap-3 border-b border-blue-100 bg-[#edf4fc] px-4 py-3 text-center text-[12px] font-black text-[#102747] md:grid">
        <div className="text-right">شركة التداول</div>
        <div>التقييم</div>
        <div>MT4</div>
        <div>MT5</div>
        <div>التفاصيل</div>
      </div>

      {/* BROKER ROWS */}
      <div className="divide-y divide-slate-200">
        {orderedBrokers.map((broker) => {
          const reviewUrl = `/brokers/${broker.slug}`;

          const rating =
            broker.rating !== null &&
            Number.isFinite(Number(broker.rating))
              ? Number(broker.rating).toFixed(2)
              : "—";

          return (
            <div
              key={broker.id}
              className="group grid grid-cols-[minmax(0,1fr)_85px] items-center gap-x-3 gap-y-3 px-3 py-3 transition odd:bg-white even:bg-[#f7faff] hover:bg-blue-50/50 md:grid-cols-[minmax(0,1.5fr)_0.7fr_0.5fr_0.5fr_1fr] md:px-4"
            >
              {/* LOGO AND NAME */}
              <Link
                href={reviewUrl}
                className="flex min-w-0 items-center gap-2 !no-underline lg:gap-4"
              >
                <div className="flex h-[52px] w-[95px] shrink-0 items-center justify-center md:w-[105px] lg:w-[135px]">
                  {broker.logo ? (
                    <img
                      src={broker.logo}
                      alt={`شعار شركة ${broker.displayName}`}
                      loading="lazy"
                      className="!m-0 !h-[48px] !w-full !max-w-full !rounded-none object-contain md:!h-[52px]"
                    />
                  ) : (
                    <span
                      dir="ltr"
                      className="text-[13px] font-black text-[#102747]"
                    >
                      {broker.displayNameEn}
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="text-[12px] font-black leading-6 text-[#102747] lg:text-[15px]">
                    {broker.displayName}
                  </div>

                  <div
                    dir="ltr"
                    className="text-right text-[10px] leading-5 text-slate-500"
                  >
                    {broker.displayNameEn}
                  </div>
                </div>
              </Link>

              {/* RATING */}
              <div className="text-center">
                <div
                  dir="ltr"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-[#edf4fc] px-3 py-2 text-[18px] font-black leading-none text-[#176ac8] lg:text-[22px]"
                >
                  {rating}

                  <span className="text-[14px] text-amber-500">
                    ★
                  </span>
                </div>

                <div className="mt-1 text-[9px] font-medium text-slate-500 md:hidden">
                  تقييم الشركة
                </div>
              </div>

              {/* MT4 DESKTOP */}
              <div className="hidden justify-center md:flex">
                <CheckCircle2
                  size={23}
                  className="text-[#14876b]"
                  aria-label="MT4 متوفر"
                />
              </div>

              {/* MT5 DESKTOP */}
              <div className="hidden justify-center md:flex">
                <CheckCircle2
                  size={23}
                  className="text-[#14876b]"
                  aria-label="MT5 متوفر"
                />
              </div>

              {/* REVIEW BUTTON DESKTOP */}
              <Link
                href={reviewUrl}
                className="hidden min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9] md:flex lg:text-[13px]"
              >
                تقييم الشركة
                <ArrowLeft size={15} />
              </Link>

              {/* MOBILE PLATFORMS */}
              <div
                dir="ltr"
                className="flex flex-wrap items-center justify-end gap-2 md:hidden"
              >
                <span className="inline-flex items-center gap-1 rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-[11px] font-black text-[#176ac8]">
                  <CheckCircle2 size={13} />
                  MT4
                </span>

                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-100 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-black text-[#14876b]">
                  <CheckCircle2 size={13} />
                  MT5
                </span>
              </div>

              {/* MOBILE REVIEW BUTTON */}
              <Link
                href={reviewUrl}
                className="flex min-h-[34px] items-center justify-center gap-1 rounded-lg bg-[#176ac8] px-1.5 text-[10px] font-black !text-white !no-underline md:hidden"
              >
                التقييم
                <ArrowLeft size={12} />
              </Link>
            </div>
          );
        })}
      </div>

      {/* COMPARISON LINKS */}
      <div className="grid grid-cols-2 gap-2 border-t border-[#dce6ef] bg-[#f5f8fc] p-3">
        <Link
          href={LINKS.compare}
          className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
        >
          <ArrowLeftRight size={15} />
          مقارنة شركات التداول
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
        >
          مقارنة حسابات التداول
          <ArrowLeft size={15} />
        </Link>
      </div>

      {/* DISCLAIMER */}
      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        الشركات معروضة دون ترتيب تفضيلي. قد تختلف المنصات
        المتاحة حسب بلد الإقامة ونوع الحساب والكيان التنظيمي.
        قد يحصل بروكر العرب على مقابل مالي من بعض روابط
        الإحالة التجارية.
      </div>
    </aside>
  );
}

/* =========================================================
   PLATFORM SELECTION TABLE
========================================================= */

const platformChoices = [
  {
    user: "المتداول المبتدئ",

    platform: "MT4 أو MT5",

    description:
      "تعتمد الأفضلية على سهولة الاستخدام والخصائص المطلوبة.",
  },
  {
    user: "متداول الفوركس التقليدي",

    platform: "MT4 أو MT5",

    description:
      "المنصتان توفران الأدوات الأساسية اللازمة للتداول.",
  },
  {
    user: "متداول الذهب",

    platform: "MT4 أو MT5",

    description:
      "شروط حساب الذهب لدى الوسيط أهم من اسم المنصة.",
  },
  {
    user: "متداول السكالبينج",

    platform: "MT4 أو MT5",

    description:
      "تعتمد الملاءمة على السبريد والعمولة والتنفيذ.",
  },
  {
    user: "محلل فني متقدم",

    platform: "MT5",

    description:
      "تتميز بأطر زمنية ومؤشرات وأدوات رسم أكثر.",
  },
  {
    user: "مطور استراتيجيات آلية",

    platform: "MT5",

    description:
      "أدوات اختبار وتحسين أكثر تقدماً.",
  },
  {
    user: "مستخدم إكسبرتات MQL4",

    platform: "MT4",

    description:
      "تحافظ على توافق الإكسبرتات المطورة للمنصة.",
  },
  {
    user: "متداول الأسواق المتعددة",

    platform: "MT5",

    description:
      "تدعم بنية المنصة مجموعة أوسع من الأسواق.",
  },
];

function PlatformChoiceTable() {
  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <GraduationCap
          size={27}
          className="shrink-0 text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[21px]">
          اختر المنصة حسب أسلوب تداولك
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {platformChoices.map((item) => (
          <div
            key={item.user}
            className="flex items-center justify-between gap-3 p-3 odd:bg-white even:bg-[#f5f8fc] sm:p-4"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {item.user}
              </div>

              <div className="mt-1 text-[10px] leading-6 text-slate-500 sm:text-[12px]">
                {item.description}
              </div>
            </div>

            <span
              dir="ltr"
              className={`shrink-0 rounded-lg px-2.5 py-2 text-[11px] font-black sm:px-4 sm:text-[13px] ${
                item.platform === "MT5"
                  ? "bg-emerald-50 text-[#14876b]"
                  : "bg-blue-50 text-[#176ac8]"
              }`}
            >
              {item.platform}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   RELATED TRADING GUIDES
========================================================= */

function RelatedGuides() {
  const items = [
    {
      title: "كيف تختار أفضل وسيط فوركس؟",

      description:
        "تعرف على أهم معايير اختيار شركة التداول.",

      href: LINKS.chooseBroker,

      icon: ShieldCheck,
    },
    {
      title: "الفرق بين Standard وRaw Spread",

      description:
        "قارن بين أنواع حسابات التداول وتكاليفها.",

      href: LINKS.standardRaw,

      icon: ArrowLeftRight,
    },
    {
      title: "تداول الذهب للمبتدئين",

      description:
        "دليل لفهم تداول الذهب وأبرز مخاطره.",

      href: LINKS.goldBeginners,

      icon: Coins,
    },
    {
      title: "أقل شركات التداول سبريد",

      description:
        "قارن فروق الأسعار وتكاليف التداول.",

      href: LINKS.lowestSpread,

      icon: BarChart3,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 items-center gap-3 rounded-[14px] border border-[#dce6ef] bg-[#f7faff] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">
              <Icon size={22} />
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="!m-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                {item.title}
              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500">
                {item.description}
              </p>
            </div>

            <ArrowLeft
              size={17}
              className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
            />
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   MIGRATION CHECKLIST
========================================================= */

const migrationSteps = [
  {
    title: "تحقق من دعم الوسيط لمنصة MT5",

    description:
      "تأكد من توفر المنصة ونوع الحساب والأدوات المالية التي تستخدمها.",
  },
  {
    title: "افتح حساب MT5 مناسباً",

    description:
      "يحتاج الانتقال عادةً إلى حساب تداول مخصص لمنصة MT5 وبيانات دخول منفصلة.",
  },
  {
    title: "راجع المؤشرات والإكسبرتات",

    description:
      "تحقق من وجود نسخ متوافقة مع MQL5 للمؤشرات والروبوتات التي تعتمد عليها.",
  },
  {
    title: "اختبر استراتيجيتك على حساب تجريبي",

    description:
      "تأكد من طريقة تنفيذ الأوامر وإعدادات المخاطر وعمل الاستراتيجية.",
  },
  {
    title: "راجع الصفقات والأموال قبل الانتقال",

    description:
      "لا تنتقل الصفقات المفتوحة تلقائياً بين المنصتين. تحقق من إجراءات الوسيط قبل نقل الرصيد أو إغلاق المراكز.",
  },
];

function MigrationSteps() {
  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-3 bg-[#102747] p-4">
        <ArrowLeftRight
          size={25}
          className="text-[#91c7ff]"
        />

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[20px]">
          خطوات الانتقال من MT4 إلى MT5
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {migrationSteps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 p-4 odd:bg-white even:bg-[#f5f8fc]"
          >
            <span
              dir="ltr"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-[13px] font-black text-white"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <div>
              <h3 className="!m-0 text-[13px] font-black leading-7 text-[#102747] sm:text-[15px]">
                {step.title}
              </h3>

              <p className="!mb-0 mt-1 text-[11px] leading-7 text-slate-600 sm:text-[13px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "ما الفرق الأساسي بين MT4 وMT5؟",

    answer:
      "ميتاتريدر 4 منصة صممت أساساً لتداول الفوركس، بينما ميتاتريدر 5 منصة متعددة الأصول توفر 21 إطاراً زمنياً و38 مؤشراً فنياً وستة أنواع من الأوامر المعلقة، بالإضافة إلى أدوات أكثر تقدماً للتداول الآلي واختبار الاستراتيجيات.",
  },
  {
    question:
      "أيهما أفضل للتداول MT4 أم MT5؟",

    answer:
      "تتفوق MT5 من حيث عدد الأدوات والخصائص الفنية وإمكانات اختبار الاستراتيجيات، بينما تظل MT4 مناسبة للمتداولين الذين يفضلون واجهتها أو يعتمدون على مؤشرات وإكسبرتات MQL4. يعتمد الاختيار على احتياجات المتداول وشروط الوسيط.",
  },
  {
    question:
      "أيهما أفضل للمبتدئين ميتاتريدر 4 أم 5؟",

    answer:
      "يمكن للمبتدئين استخدام أي من المنصتين. قد يجد بعضهم MT4 أبسط، بينما توفر MT5 خيارات أكثر يمكن الاستفادة منها مع تطور الخبرة. يُفضل تجربة المنصتين على حساب تجريبي قبل استخدام أموال حقيقية.",
  },
  {
    question:
      "أيهما أفضل لتداول الذهب MT4 أم MT5؟",

    answer:
      "تدعم المنصتان تداول الذهب إذا وفره الوسيط. تعتمد الملاءمة على فروق الأسعار والعمولات وحجم العقد والتنفيذ والأدوات التي تحتاجها. وقد تكون MT5 أكثر مناسبة لمن يعتمد على التحليل الفني المتقدم.",
  },
  {
    question:
      "هل منصة MT5 أسرع من MT4؟",

    answer:
      "تتميز MT5 ببنية تقنية وقدرات معالجة واختبار أكثر تطوراً، لكن ذلك لا يضمن تنفيذ صفقات أسرع لدى كل وسيط. تعتمد سرعة التنفيذ الفعلية أيضاً على خوادم الوسيط والسيولة والاتصال بالإنترنت وظروف السوق.",
  },
  {
    question:
      "هل يمكن استخدام حساب MT4 على منصة MT5؟",

    answer:
      "عادةً لا يمكن تسجيل الدخول إلى MT5 باستخدام حساب تداول مخصص لمنصة MT4، لأن الحسابات ترتبط بخوادم وأنظمة مختلفة. يحتاج المتداول غالباً إلى فتح حساب MT5 لدى شركة التداول.",
  },
  {
    question:
      "هل تعمل إكسبرتات MT4 على MT5؟",

    answer:
      "لا تعمل ملفات إكسبرتات MT4 بصيغة EX4 مباشرة على MT5، كما أن المؤشرات والبرامج المكتوبة بلغة MQL4 تحتاج عادةً إلى تعديل أو إعادة تطوير لتصبح متوافقة مع MQL5.",
  },
  {
    question:
      "هل منصتا ميتاتريدر 4 و5 مجانيتان؟",

    answer:
      "توفر شركات التداول عادةً منصتي MT4 وMT5 للمتداولين دون رسوم مباشرة لاستخدام المنصة. ومع ذلك قد توجد تكاليف تداول تشمل السبريد والعمولات ورسوم التبييت، إضافة إلى خدمات أو إضافات اختيارية مدفوعة.",
  },
  {
    question:
      "هل السبريد أقل على MT5 مقارنة مع MT4؟",

    answer:
      "لا يوجد فرق ثابت في السبريد بسبب المنصة وحدها. يعتمد السبريد على شركة التداول ونوع الحساب والأداة المالية ومزودي السيولة وظروف السوق. لذلك يجب مقارنة شروط الحسابات الفعلية بدلاً من الاعتماد على اسم المنصة فقط.",
  },
];

/* =========================================================
   ARTICLE SOURCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 space-y-2.5">
      {sources.map((source, index) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[12px] font-black text-[#176ac8]">
            {index + 1}
          </span>

          <span className="min-w-0 flex-1 text-[12px] font-bold leading-7 text-[#102747] sm:text-[13px]">
            {source.title}
          </span>

          <ExternalLink
            size={16}
            className="shrink-0 text-[#176ac8]"
          />
        </a>
      ))}
    </div>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function MT4vsMT5Page() {
  const brokers = await getSelectedBrokers();

  return (
    <ArticleLayout
      language="ar"
      slug={SLUG}
      title={ARTICLE.titleMain}
      titleHighlight={ARTICLE.titleHighlight}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.breadcrumb}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE.heroAlt}
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }
      introduction={
        <>
          <Paragraph>
            عند فتح حساب لدى إحدى شركات تداول الفوركس،
            ستجد غالباً خيارين من أشهر منصات التداول في
            العالم:{" "}
            <Strong>ميتاتريدر 4 (MT4)</Strong> و
            <Strong>ميتاتريدر 5 (MT5)</Strong>. ورغم
            التشابه الكبير بينهما في الشكل وطريقة
            الاستخدام، فإن هناك اختلافات مهمة قد تؤثر
            على تجربة التداول واختيار الحساب المناسب.
          </Paragraph>

          <Paragraph>
            يتمثل الفرق الأساسي بين MT4 وMT5 في أن
            منصة ميتاتريدر 5 توفر أدوات تحليل أكثر،
            وأوامر تداول إضافية، وإمكانات متقدمة
            للتداول الآلي، بينما تتميز ميتاتريدر 4
            بواجهتها التقليدية وتوافقها مع عدد كبير من
            الإكسبرتات والمؤشرات المطورة عبر السنوات.
          </Paragraph>

          <Paragraph>
            لكن هل تحتاج فعلاً إلى MT5؟ أم أن MT4
            تكفي لتداول الفوركس والذهب؟ في هذا الدليل
            من بروكر العرب نستعرض الاختلافات العملية
            بين المنصتين لمساعدتك على اختيار الأنسب
            لاحتياجاتك.
          </Paragraph>

          <QuickComparison />
        </>
      }
    >
      {/* =================================================
          SECTION 1 — FULL COMPARISON
      ================================================= */}

      <ArticleSection
        id="mt4-mt5-comparison"
        eyebrow="مقارنة منصات التداول"
        title="جدول الفرق بين MT4 وMT5"
      >
        <Paragraph>
          طورت شركة MetaQuotes المنصتين، لكن لكل
          منهما بنية تقنية وخصائص مختلفة. يوضح الجدول
          التالي أبرز الاختلافات بين ميتاتريدر 4
          وميتاتريدر 5 من حيث أدوات التحليل والأوامر
          والتداول الآلي.
        </Paragraph>

        <PlatformComparisonTable />

        <Note title="هل MT5 أفضل في جميع الحالات؟">
          توفر MT5 إمكانات فنية أكثر من MT4، لكن
          ذلك لا يعني أنها الأنسب لكل متداول. فقد
          يكون توافق الاستراتيجية والمؤشرات الحالية
          مع MT4 أكثر أهمية من الحصول على خصائص
          إضافية لا يستخدمها المتداول.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 2 — METATRADER 4
      ================================================= */}

      <ArticleSection
        id="what-is-mt4"
        eyebrow="MetaTrader 4"
        title="ما هي منصة ميتاتريدر 4 (MT4)؟"
      >
        <Paragraph>
          ميتاتريدر 4 هي منصة تداول إلكترونية أطلقتها
          شركة MetaQuotes عام 2005، وصممت أساساً
          لتداول العملات الأجنبية. ومع مرور الوقت،
          أصبحت من أشهر منصات تداول الفوركس وعقود
          الفروقات لدى شركات الوساطة المالية.
        </Paragraph>

        <Paragraph>
          توفر المنصة الرسوم البيانية والمؤشرات الفنية
          وأوامر التداول الأساسية، إضافة إلى إمكانية
          تشغيل برامج التداول الآلي المعروفة باسم
          الإكسبرتات Expert Advisors.
        </Paragraph>

        <PlatformProsCons
          version={4}
          pros={[
            "واجهة مألوفة وبسيطة نسبياً.",
            "توفر عدد كبير من المؤشرات والإكسبرتات الخارجية.",
            "مناسبة لتداول الفوركس والذهب عند توفرهما لدى الوسيط.",
            "دعم التداول اليدوي والآلي والحسابات التجريبية.",
          ]}
          cons={[
            "عدد أقل من الأطر الزمنية والمؤشرات المدمجة.",
            "لا تحتوي على تقويم اقتصادي مدمج.",
            "إمكانات اختبار استراتيجيات أقل تطوراً.",
            "لا تعمل برامج MQL5 عليها مباشرة.",
          ]}
        />

        <Paragraph>
          تظل MT4 خياراً عملياً لمن يعتمد على أدوات
          التحليل التقليدية أو يمتلك استراتيجية تداول
          قائمة على مؤشرات وإكسبرتات MQL4.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 3 — METATRADER 5
      ================================================= */}

      <ArticleSection
        id="what-is-mt5"
        eyebrow="MetaTrader 5"
        title="ما هي منصة ميتاتريدر 5 (MT5)؟"
      >
        <Paragraph>
          ميتاتريدر 5 هي منصة تداول متعددة الأصول
          أطلقت عام 2010. صممت لتلبية احتياجات أوسع
          من تداول الفوركس التقليدي، مع دعم بنية
          تداول تشمل الأسهم والعقود المستقبلية
          والأدوات المالية الأخرى.
        </Paragraph>

        <Paragraph>
          تتميز MT5 بتوفير 21 إطاراً زمنياً، وتقويم
          اقتصادي مدمج، وأدوات أكثر تقدماً لتحليل
          الرسوم البيانية واختبار استراتيجيات التداول
          الآلي.
        </Paragraph>

        <PlatformProsCons
          version={5}
          pros={[
            "21 إطاراً زمنياً و38 مؤشراً فنياً مدمجاً.",
            "ستة أنواع من أوامر التداول المعلقة.",
            "تقويم اقتصادي وأدوات متقدمة لعمق السوق.",
            "اختبار استراتيجيات متعدد المسارات والأصول.",
            "دعم أنظمة Hedging وNetting وفق إعداد الحساب.",
          ]}
          cons={[
            "قد تحتاج بعض الأدوات المتقدمة إلى وقت للتعلم.",
            "عدم التوافق المباشر مع إكسبرتات MT4.",
            "قد يتطلب الانتقال إعادة إعداد استراتيجية التداول.",
            "بعض الأسواق والخصائص تعتمد على الوسيط.",
          ]}
        />
      </ArticleSection>

      {/* =================================================
          SECTION 4 — TECHNICAL ANALYSIS
      ================================================= */}

      <ArticleSection
        id="technical-analysis"
        eyebrow="التحليل الفني"
        title="الفرق بين MT4 وMT5 في أدوات التحليل الفني"
      >
        <Paragraph>
          إذا كنت تعتمد على التحليل الفني، فإن الفرق
          بين المنصتين يصبح واضحاً عند مقارنة عدد
          الأطر الزمنية والمؤشرات والأدوات الرسومية.
        </Paragraph>

        <TechnicalAnalysisChart />

        <SubHeading>
          الأطر الزمنية والمؤشرات الفنية
        </SubHeading>

        <Paragraph>
          توفر MT4 تسعة أطر زمنية أساسية، بينما توفر
          MT5 أطرًا إضافية مثل دقيقتين وثلاث دقائق
          وست دقائق وساعتين وثلاث ساعات، ما يمنح
          المتداول مرونة أكبر في تحليل حركة الأسعار
          عبر فترات مختلفة.
        </Paragraph>

        <SubHeading>
          التقويم الاقتصادي
        </SubHeading>

        <Paragraph>
          تحتوي MT5 على تقويم اقتصادي مدمج يساعد
          المتداول على متابعة الأحداث الاقتصادية
          المرتبطة بالعملات المختلفة. أما MT4 فلا
          توفر هذه الميزة بشكل مدمج مماثل، ويمكن
          الاستعانة بمصادر خارجية لمتابعة الأخبار.
        </Paragraph>

        <Paragraph>
          ويمكنك أيضاً معرفة أوقات نشاط الأسواق
          باستخدام{" "}
          <Link
            href={LINKS.marketHours}
            className="font-bold text-[#176ac8] hover:underline"
          >
            أداة ساعات تداول الفوركس
          </Link>{" "}
          المتوفرة على بروكر العرب.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 5 — ORDERS AND EXECUTION
      ================================================= */}

      <ArticleSection
        id="trading-orders"
        eyebrow="أوامر التداول"
        title="الفرق بين MT4 وMT5 في تنفيذ الصفقات والأوامر"
      >
        <Paragraph>
          تدعم المنصتان أوامر السوق وأوامر وقف الخسارة
          وجني الأرباح. إلا أن MT5 توفر نوعين إضافيين
          من الأوامر المعلقة، ما يسمح بإعداد شروط
          دخول أكثر مرونة لبعض استراتيجيات التداول.
        </Paragraph>

        <PendingOrdersTable />

        <SubHeading>
          الفرق بين Hedging وNetting
        </SubHeading>

        <Paragraph>
          يسمح نظام Hedging بوجود صفقات منفصلة
          على الأداة المالية نفسها، بينما يجمع نظام
          Netting المعاملات على الأداة في مركز صافٍ
          واحد. تدعم MT5 النظامين، ويحدد الوسيط
          النظام المتاح بحسب نوع الحساب.
        </Paragraph>

        <PositionSystems />

        <Note title="هل تنفيذ الصفقات على MT5 أسرع؟">
          رغم أن MT5 تتمتع ببنية تقنية أكثر تطوراً،
          فإن سرعة تنفيذ الصفقة لا تعتمد على المنصة
          وحدها. تلعب خوادم شركة التداول والسيولة
          والاتصال بالإنترنت وظروف السوق دوراً أساسياً
          في سرعة التنفيذ والانزلاق السعري.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 6 — AUTOMATED TRADING
      ================================================= */}

      <ArticleSection
        id="automated-trading"
        eyebrow="التداول الآلي"
        title="الفرق بين MT4 وMT5 في الإكسبرتات والتداول الآلي"
      >
        <Paragraph>
          تدعم المنصتان تشغيل روبوتات التداول
          والإكسبرتات والمؤشرات المخصصة، لكنهما
          تستخدمان لغتي برمجة مختلفتين: MQL4 في
          ميتاتريدر 4 وMQL5 في ميتاتريدر 5.
        </Paragraph>

        <AutomatedTradingComparison />

        <Paragraph>
          تتميز MT5 بإمكانات أكثر تقدماً لاختبار
          الاستراتيجيات على البيانات التاريخية، بما
          في ذلك الاختبار متعدد الأصول والاستفادة
          من موارد معالجة متعددة لتسريع عمليات
          تحسين الاستراتيجيات.
        </Paragraph>

        <Note title="انتبه إلى توافق الإكسبرتات">
          لا يمكن تشغيل ملفات EX4 المخصصة لمنصة
          MT4 مباشرة على MT5. لذلك يجب التأكد من
          توفر نسخة متوافقة أو إعادة تطوير البرنامج
          قبل الانتقال إلى المنصة الجديدة. كما أن
          نتائج الاختبارات التاريخية لا تضمن تحقيق
          أرباح مستقبلية.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 7 — GOLD, FOREX AND SCALPING
      ================================================= */}

      <ArticleSection
        id="gold-forex-scalping"
        eyebrow="اختيار المنصة حسب السوق"
        title="أيهما أفضل لتداول الذهب والفوركس والسكالبينج؟"
      >
        <div className="!my-6 space-y-3">
          {[
            {
              title: "تداول الذهب XAU/USD",

              icon: Coins,

              description:
                "تصلح المنصتان لتداول الذهب عند توفره لدى الوسيط. الأهم هو مقارنة السبريد والعمولة وحجم العقد وشروط التنفيذ. وقد يستفيد المحلل الفني المتقدم من الأطر الزمنية الإضافية في MT5.",

              href: LINKS.goldBrokers,

              button: "شركات تداول الذهب",
            },
            {
              title: "تداول الفوركس",

              icon: Globe2,

              description:
                "توفر MT4 وMT5 الأدوات اللازمة لتحليل أزواج العملات وإدارة الصفقات. يعتمد الاختيار على أسلوب التداول ومدى الحاجة إلى الخصائص المتقدمة.",

              href: LINKS.brokers,

              button: "دليل شركات التداول",
            },
            {
              title: "تداول السكالبينج",

              icon: Zap,

              description:
                "لا توجد منصة تضمن سبريداً أقل أو أرباحاً أفضل للسكالبينج. يجب مقارنة تكاليف الحساب وسرعة التنفيذ والانزلاق السعري وسياسة الوسيط تجاه التداول قصير الأجل.",

              href: LINKS.lowestSpread,

              button: "مقارنة أقل السبريد",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-[15px] border border-[#dce6ef] bg-[#f7faff] p-4 sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">
                    <Icon size={25} />
                  </span>

                  <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">
                    {item.title}
                  </h3>
                </div>

                <p className="!mb-0 mt-3 text-[12px] leading-8 text-slate-600 sm:text-[13px]">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-3 inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-2 text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
                >
                  {item.button}

                  <ArrowLeft size={15} />
                </Link>
              </div>
            );
          })}
        </div>

        <Paragraph>
          قبل اختيار المنصة، من المفيد أيضاً التعرف
          على{" "}
          <Link
            href={LINKS.standardRaw}
            className="font-bold text-[#176ac8] hover:underline"
          >
            الفرق بين حساب Standard وحساب Raw Spread
          </Link>
          ، لأن نوع حساب التداول قد يكون أكثر تأثيراً
          على التكاليف من اختيار MT4 أو MT5.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 8 — SELECTED BROKERS
      ================================================= */}

      <ArticleSection
        id="supported-brokers"
        eyebrow="شركات ومنصات التداول"
        title="شركات التداول التي تدعم منصتي MT4 وMT5"
      >
        <Paragraph>
          توفر العديد من شركات الفوركس العالمية
          منصتي ميتاتريدر 4 وميتاتريدر 5، ما يتيح
          للمتداول اختيار المنصة المناسبة دون أن يكون
          مضطراً بالضرورة إلى تغيير شركة التداول.
        </Paragraph>

        <Paragraph>
          فيما يلي مجموعة من الشركات المدرجة في
          بروكر العرب التي توفر المنصتين، مع إمكانية
          الاطلاع على تقييم كل شركة والتراخيص
          وأنواع حسابات التداول وشروطها.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <Paragraph>
          لا يكفي توفر MT4 وMT5 للحكم على جودة
          شركة التداول. تحقق من التراخيص المالية
          والكيان الذي ستفتح حسابك لديه وشروط السحب
          والتنفيذ. يمكنك الاطلاع على دليل{" "}
          <Link
            href={LINKS.verifyLicense}
            className="font-bold text-[#176ac8] hover:underline"
          >
            كيفية التحقق من ترخيص شركة التداول
          </Link>{" "}
          لمعرفة الخطوات الأساسية.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 9 — CHOOSE YOUR PLATFORM
      ================================================= */}

      <ArticleSection
        id="choose-platform"
        eyebrow="دليل اختيار المنصة"
        title="MT4 أم MT5: كيف تختار المنصة المناسبة لك؟"
      >
        <Paragraph>
          إذا كنت تبدأ التداول من الصفر ولا تعتمد
          على مؤشرات أو إكسبرتات قديمة، فقد تكون
          MT5 خياراً مناسباً للاستفادة من أدواتها
          الإضافية مستقبلاً. أما إذا كنت تستخدم
          استراتيجية مستقرة على MT4، فلا يوجد سبب
          تقني يجبرك على تغيير المنصة لمجرد توفر
          إصدار أحدث.
        </Paragraph>

        <PlatformChoiceTable />

        <SubHeading>
          أيهما أفضل للمبتدئين؟
        </SubHeading>

        <Paragraph>
          يمكن للمبتدئ تعلم التداول على أي من
          المنصتين، لأنهما تتشاركان الكثير من
          الوظائف الأساسية. وقد يكون من المفيد
          تجربة حساب تجريبي على كل منصة للتعرف
          على طريقة فتح الصفقات وإغلاقها وإدارة
          المخاطر قبل التداول الحقيقي.
        </Paragraph>

        <RelatedGuides />
      </ArticleSection>

      {/* =================================================
          SECTION 10 — PLATFORM MIGRATION
      ================================================= */}

      <ArticleSection
        id="switch-to-mt5"
        eyebrow="تغيير منصة التداول"
        title="هل يمكن الانتقال من MT4 إلى MT5؟"
      >
        <Paragraph>
          يمكن الانتقال من ميتاتريدر 4 إلى ميتاتريدر
          5 إذا كانت شركة التداول توفر المنصتين،
          لكن العملية ليست مجرد تحديث للبرنامج.
          فقد تحتاج إلى فتح حساب جديد وإعادة إعداد
          المؤشرات والإكسبرتات واستراتيجيات التداول.
        </Paragraph>

        <MigrationSteps />

        <div className="!my-6 overflow-hidden rounded-[16px] border border-blue-200 bg-[#edf4fc] p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <Monitor
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <h3 className="!m-0 text-[17px] font-black text-[#102747]">
              الخلاصة: أيهما أفضل MT4 أم MT5؟
            </h3>
          </div>

          <Paragraph>
            تتفوق MT5 من حيث الخصائص التقنية
            وإمكانات التحليل والتداول الآلي واختبار
            الاستراتيجيات، بينما تظل MT4 مناسبة
            للمتداولين الذين يعتمدون على أدواتها
            الحالية ويفضلون واجهتها التقليدية.
          </Paragraph>

          <Paragraph>
            لا توجد منصة تضمن تحقيق أرباح أفضل.
            اختر المنصة التي تتناسب مع أسلوب تداولك
            واستراتيجيتك، وقارن أيضاً شروط حسابات
            التداول والتكاليف والتراخيص قبل اتخاذ
            القرار.
          </Paragraph>
        </div>
      </ArticleSection>

      {/* =================================================
          SECTION 11 — FAQ
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="إجابات مختصرة"
        title="الأسئلة الشائعة حول الفرق بين MT4 وMT5"
      >
        <div className="space-y-3">
          {FAQs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>
          ))}
        </div>
      </ArticleSection>

      {/* =================================================
          SECTION 12 — SOURCES
      ================================================= */}

      <ArticleSection
        id="sources"
        eyebrow="المراجع"
        title="المصادر"
      >
        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 sm:p-4">
          <div className="flex items-start gap-2.5">
            <Info
              size={18}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">
              أُعد هذا المقال لأغراض تعليمية ومعلوماتية.
              قد تختلف خصائص منصات التداول والأدوات
              المالية المتاحة بحسب شركة التداول ونوع
              الحساب. ينطوي تداول الفوركس وعقود
              الفروقات على مخاطر مالية مرتفعة، وقد يؤدي
              استخدام الرافعة المالية إلى خسائر كبيرة.
            </p>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* ================= END ARTICLE ================= */
