import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowDown,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  BarChart3,
  Landmark,
  Coins,
  CircleDollarSign,
  CalendarDays,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  ChartNoAxesCombined,
  Layers3,
  Scale,
  Info,
  Star,
  Globe2,
  Target,
  Calculator,
  Activity,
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
   US TREASURY YIELDS AND GOLD PRICES
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "us-treasury-yields-impact-on-gold";

const HERO_IMAGE =
  "/articles/us-treasury-yields-impact-on-gold.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const ARTICLE = {
  title:
    "تأثير عوائد السندات الأمريكية على الذهب",

  seoTitle:
    "تأثير عوائد السندات الأمريكية على الذهب",

  shortTitle:
    "تأثير عوائد السندات على الذهب",

  titleMain:
    "تأثير عوائد السندات الأمريكية",

  titleHighlight:
    "على الذهب",

  description:
    "دراسة العلاقة بين عوائد السندات الأمريكية وأسعار الذهب، وتأثير العوائد الحقيقية والدولار والتضخم وقرارات الفيدرالي على الذهب، مع بيانات تاريخية وسيناريوهات تحليلية عملية.",

  subcategory: CATEGORY,

  articleType:
    "دراسة وتحليل اقتصادي",

  breadcrumb:
    "عوائد السندات والذهب",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-15",

  modified:
    "2026-12-15",

  heroAlt:
    "العلاقة بين عوائد سندات الخزانة الأمريكية وأسعار الذهب والعوائد الحقيقية والدولار الأمريكي",

  heroCaption:
    "تمثل العوائد الحقيقية لسندات الخزانة الأمريكية أحد المؤشرات المهمة لفهم تكلفة الفرصة البديلة لامتلاك الذهب، إلى جانب الدولار والتضخم والطلب الاستثماري.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  licenses: "/licenses",

  bestGoldBrokers:
    "/best-brokers/gold",

  bestCommodityBrokers:
    "/best-brokers/commodities",

  economicCalendar:
    "/tools/economic-calendar",

  interestRates:
    "/interest-rates",

  fedRate:
    "/interest-rates/fed",

  goldDollar:
    "/articles/gold-us-dollar-relationship",

  inflationGold:
    "/articles/us-inflation-impact-on-gold",

  fedGold:
    "/articles/gold-reaction-fed-decisions",

  goldForecast:
    "/articles/gold-price-forecast-2027",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  goldTradingTimes:
    "/articles/best-time-to-trade-gold",

  goldPhysical:
    "/articles/gold-trading-vs-physical-gold",

  leverageRisk:
    "/articles/high-leverage-trading-risks",

  riskCalculator:
    "/tools/risk-calculator",
};

/* =========================================================
   EXTERNAL RESEARCH SOURCES
========================================================= */

const SOURCES = [
  {
    name:
      "الاحتياطي الفيدرالي في سانت لويس — FRED",

    description:
      "بيانات عوائد سندات الخزانة الأمريكية الاسمية والحقيقية لأجل عشر سنوات ومعدل التضخم التعادلي.",

    url:
      "https://fred.stlouisfed.org/graph/?graph_id=1394748",

    label:
      "Federal Reserve Economic Data",
  },
  {
    name:
      "مجلس الذهب العالمي — World Gold Council",

    description:
      "دراسة منشورة في يونيو 2025 حول المخاوف المالية الأمريكية والعوائد الحقيقية والطلب على الذهب.",

    url:
      "https://www.gold.org/goldhub/gold-focus/2025/06/you-asked-we-answered-are-fiscal-concerns-driving-gold",

    label:
      "Gold Market Research",
  },
];

/* =========================================================
   SELECTED COMMERCIAL BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "آي سي ماركتس",

    nameEn: "IC Markets",

    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
  {
    name: "إيكويتي",

    nameEn: "Equiti",

    aliases: [
      "equiti",
      "equiti-group",
      "equitigroup",
    ],
  },
  {
    name: "إكس إس",

    nameEn: "XS",

    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type BrokerData = {
  id: number;
  name: string | null;
  name_en: string | null;
  slug: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = BrokerData & {
  displayName: string;
  displayNameEn: string;
};

/* =========================================================
   DATA HELPERS
========================================================= */

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function formatRating(
  value: number | string | null
) {
  if (
    value === null ||
    String(value).trim() === "" ||
    !Number.isFinite(Number(value))
  ) {
    return "—";
  }

  return Number(value).toFixed(2);
}

function hasValidReferral(
  broker: PreparedBroker
) {
  if (
    !broker.slug ||
    !broker.real_account_url?.trim()
  ) {
    return false;
  }

  try {
    const url = new URL(
      broker.real_account_url
    );

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

function formatPercent(value: number) {
  return `${value.toFixed(2)}%`;
}

/* =========================================================
   FETCH SELECTED BROKERS
========================================================= */

async function getSelectedBrokers():
  Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const result = await supabase
      .from("brokers")
      .select(`
        id,
        name,
        name_en,
        slug,
        logo,
        rating,
        real_account_url
      `);

    if (result.error) {
      console.error(
        "Treasury yields article AR: broker query failed",
        result.error.message
      );

      return [];
    }

    const brokers =
      (result.data || []) as BrokerData[];

    return SELECTED_BROKERS.map((item) => {
      const broker = brokers.find((broker) => {
        const slug =
          normalizeName(broker.slug);

        const nameEn =
          normalizeName(broker.name_en);

        const name =
          normalizeName(broker.name);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            nameEn ===
              normalizeName(item.nameEn) ||
            name ===
              normalizeName(item.nameEn)
          )
        );
      });

      if (!broker) {
        return null;
      }

      return {
        ...broker,

        displayName:
          item.name,

        displayNameEn:
          item.nameEn,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "Treasury yields article AR: broker data error",
      error
    );

    return [];
  }
}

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
    "أسعار الذهب",
    "عوائد السندات الأمريكية",
    "عوائد السندات الحقيقية",
    "الدولار الأمريكي",
    "الاحتياطي الفيدرالي",
    "التضخم الأمريكي",
    "سندات الخزانة",
    "التحليل الأساسي",
  ],

  keywords: [
    "تأثير عوائد السندات الأمريكية على الذهب",
    "علاقة الذهب بعوائد السندات الأمريكية",
    "العلاقة بين الذهب والسندات",
    "ارتفاع عوائد السندات والذهب",
    "انخفاض عوائد السندات والذهب",
    "عوائد السندات الأمريكية 10 سنوات",
    "عائد السندات الأمريكية لأجل عامين",
    "عوائد السندات الأمريكية 30 سنة",
    "العوائد الحقيقية والذهب",
    "العوائد الاسمية والحقيقية",
    "تأثير السندات الأمريكية على سعر الذهب",
    "لماذا ينخفض الذهب عند ارتفاع عوائد السندات",
    "لماذا يرتفع الذهب رغم ارتفاع عوائد السندات",
    "علاقة السندات بالدولار والذهب",
    "تأثير الفائدة الأمريكية على الذهب",
    "سندات الخزانة الأمريكية والذهب",
    "سندات TIPS",
    "عوائد السندات المحمية من التضخم",
    "معدل التضخم التعادلي",
    "تكلفة الفرصة البديلة للذهب",
    "تحليل الذهب والسندات الأمريكية",
    "توقعات الذهب وعوائد السندات",
    "تأثير التضخم على عوائد السندات",
    "مخاطر الديون الأمريكية والذهب",
    "كيفية متابعة عوائد السندات الأمريكية",
    "US10Y",
    "DFII10",
    "DGS10",
    "XAUUSD",
  ],

  about: [
    {
      "@type": "Thing",
      name: "الذهب",
    },
    {
      "@type": "Thing",
      name: "سندات الخزانة الأمريكية",
    },
    {
      "@type": "Thing",
      name: "عوائد السندات الحقيقية",
    },
    {
      "@type": "Thing",
      name: "الدولار الأمريكي",
    },
    {
      "@type": "Thing",
      name: "التضخم",
    },
    {
      "@type": "Thing",
      name: "السياسة النقدية",
    },
    {
      "@type": "Thing",
      name: "تكلفة الفرصة البديلة",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS — 14 SECTIONS
========================================================= */

const contents = [
  {
    id: "what-are-treasury-yields",
    label: "ما هي عوائد السندات الأمريكية؟",
  },
  {
    id: "why-yields-affect-gold",
    label: "لماذا تؤثر عوائد السندات على الذهب؟",
  },
  {
    id: "nominal-vs-real-yields",
    label: "الفرق بين العوائد الاسمية والحقيقية",
  },
  {
    id: "treasury-maturities",
    label: "سندات عامين و10 سنوات و30 سنة",
  },
  {
    id: "gold-dollar-yields",
    label: "العلاقة بين الذهب والدولار والعوائد",
  },
  {
    id: "rising-falling-yields",
    label: "تأثير ارتفاع وانخفاض عوائد السندات",
  },
  {
    id: "gold-rising-with-yields",
    label: "لماذا يرتفع الذهب رغم ارتفاع العوائد؟",
  },
  {
    id: "inflation-fed-yields",
    label: "تأثير التضخم والفيدرالي على العوائد",
  },
  {
    id: "historical-analysis",
    label: "دراسة تاريخية وبيانات العوائد",
  },
  {
    id: "gold-economic-scenarios",
    label: "6 سيناريوهات اقتصادية للذهب",
  },
  {
    id: "monitoring-treasury-yields",
    label: "كيف تتابع العوائد وتحلل الذهب؟",
  },
  {
    id: "gold-trading-brokers",
    label: "مقارنة شركات تداول الذهب",
  },
  {
    id: "conclusion",
    label: "خلاصة بروكر العرب",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   VERIFIED FRED DATA
   Daily observations — December 2026

   DGS10: Nominal 10-year Treasury yield
   DFII10: Real 10-year Treasury yield
   Breakeven: Calculated difference
========================================================= */

const DATA_DATE = "14 ديسمبر 2026";

const YIELD_DATA = [
  {
    date: "8 ديسمبر",
    shortDate: "08/12",
    nominal: 5.01,
    real: 2.88,
  },
  {
    date: "9 ديسمبر",
    shortDate: "09/12",
    nominal: 4.92,
    real: 2.81,
  },
  {
    date: "10 ديسمبر",
    shortDate: "10/12",
    nominal: 4.93,
    real: 2.80,
  },
  {
    date: "11 ديسمبر",
    shortDate: "11/12",
    nominal: 4.88,
    real: 2.79,
  },
  {
    date: "14 ديسمبر",
    shortDate: "14/12",
    nominal: 4.86,
    real: 2.78,
  },
];

const FIRST_YIELD = YIELD_DATA[0];

const LAST_YIELD =
  YIELD_DATA[YIELD_DATA.length - 1];

const NOMINAL_CHANGE_BPS = Math.round(
  (
    LAST_YIELD.nominal -
    FIRST_YIELD.nominal
  ) * 100
);

const REAL_CHANGE_BPS = Math.round(
  (
    LAST_YIELD.real -
    FIRST_YIELD.real
  ) * 100
);

const BREAKEVEN_INFLATION =
  LAST_YIELD.nominal -
  LAST_YIELD.real;

/* =========================================================
   SHARED DESIGN COMPONENTS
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
      className="font-bold text-[#176ac8] underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

function PanelHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 bg-[#102747] px-3.5 py-3.5 text-white sm:px-5 sm:py-4">
      <div className="mt-0.5 shrink-0 text-[#e8bd64]">
        {children}
      </div>

      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
          {title}
        </div>

        {subtitle && (
          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px] sm:leading-6">
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

function PanelFooter({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
      {children}
    </div>
  );
}

function WarningBox({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
      <div className="flex items-start gap-2 text-[13px] font-black text-amber-900 sm:text-[15px]">
        <AlertTriangle
          size={21}
          className="mt-0.5 shrink-0"
        />

        <span>{title}</span>
      </div>

      <div className="mt-2 text-[12px] leading-7 text-amber-900 sm:text-[13px]">
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   TREASURY PRICE AND YIELD EXAMPLE
========================================================= */

function BondPriceYieldExample() {
  const items = [
    {
      price: "$900",

      yield: "4.44%",

      label: "انخفاض سعر السند",

      direction: "ارتفاع العائد الجاري",

      color: "text-[#c34b45]",

      background: "bg-red-50",
    },
    {
      price: "$1,000",

      yield: "4.00%",

      label: "السعر المرجعي",

      direction: "العائد الجاري الأساسي",

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
    {
      price: "$1,100",

      yield: "3.64%",

      label: "ارتفاع سعر السند",

      direction: "انخفاض العائد الجاري",

      color: "text-[#14876b]",

      background: "bg-emerald-50",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="العلاقة العكسية بين سعر السند والعائد"
        subtitle="مثال تعليمي لسند بقيمة اسمية 1,000 دولار وكوبون سنوي 40 دولاراً"
      >
        <Landmark size={25} />
      </PanelHeader>

      <div className="grid grid-cols-3 gap-2 p-2.5 sm:gap-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.price}
            className={`min-w-0 rounded-xl border border-slate-200 p-2.5 text-center sm:p-4 ${item.background}`}
          >
            <div className="text-[10px] font-bold leading-5 text-slate-600 sm:text-[12px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[17px] font-black text-[#102747] sm:text-[27px]"
            >
              {item.price}
            </div>

            <div className="my-2 border-t border-slate-200" />

            <div
              dir="ltr"
              className={`text-[20px] font-black sm:text-[30px] ${item.color}`}
            >
              {item.yield}
            </div>

            <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
              {item.direction}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-lg bg-[#edf3f9] p-3 text-center sm:mx-4 sm:mb-4">
        <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
          العائد الجاري = الكوبون السنوي ÷ سعر السند
        </div>
      </div>

      <PanelFooter>
        هذا المثال يوضح العائد الجاري Current Yield
        وليس العائد حتى الاستحقاق YTM، الذي يأخذ
        في الاعتبار مدة السند وقيمة الاسترداد
        والتدفقات النقدية المتبقية.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   GOLD VS REAL YIELDS RELATIONSHIP
========================================================= */

function YieldGoldRelationship() {
  const scenarios = [
    {
      title: "ارتفاع العوائد الحقيقية",

      icon: TrendingUp,

      middle:
        "ارتفاع تكلفة الفرصة البديلة لامتلاك الذهب",

      result:
        "ضغط هبوطي محتمل",

      text:
        "على أسعار الذهب",

      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",

      resultIcon: TrendingDown,
    },
    {
      title: "انخفاض العوائد الحقيقية",

      icon: TrendingDown,

      middle:
        "انخفاض تكلفة الفرصة البديلة لامتلاك الذهب",

      result:
        "دعم صعودي محتمل",

      text:
        "لأسعار الذهب",

      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",

      resultIcon: TrendingUp,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="كيف تنتقل حركة العوائد إلى أسعار الذهب؟"
        subtitle="قناة تكلفة الفرصة البديلة"
      >
        <ArrowLeftRight size={25} />
      </PanelHeader>

      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-4">
        {scenarios.map((item) => {
          const Icon = item.icon;

          const ResultIcon =
            item.resultIcon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col"
            >
              <div className="flex min-h-[90px] flex-col items-center justify-center gap-2 rounded-xl bg-[#102747] p-2.5 text-center sm:min-h-[105px] sm:p-4">
                <Icon
                  size={30}
                  className="text-[#e8bd64]"
                />

                <div className="text-[11px] font-black leading-6 !text-white sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div className="flex justify-center py-2">
                <ArrowDown
                  size={20}
                  className="text-slate-400"
                />
              </div>

              <div className="flex flex-1 items-center justify-center rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-2.5 text-center sm:p-4">
                <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[13px] sm:leading-7">
                  {item.middle}
                </div>
              </div>

              <div className="flex justify-center py-2">
                <ArrowDown
                  size={20}
                  className="text-slate-400"
                />
              </div>

              <div className={`flex min-h-[105px] flex-col items-center justify-center rounded-xl border p-2.5 text-center sm:p-4 ${item.background}`}>
                <ResultIcon
                  size={30}
                  className={item.color}
                />

                <div className={`mt-2 text-[12px] font-black leading-6 sm:text-[15px] ${item.color}`}>
                  {item.result}
                </div>

                <div className="mt-1 text-[10px] text-slate-600 sm:text-[12px]">
                  {item.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <PanelFooter>
        يوضح الرسم العلاقة الاقتصادية النظرية
        عند ثبات العوامل الأخرى. لا يمثل قاعدة
        حتمية أو إشارة لشراء الذهب أو بيعه.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   NOMINAL VS REAL YIELDS
========================================================= */

function RealYieldFormula() {
  const items = [
    {
      title: "العائد الاسمي",

      value: "4.5%",

      description:
        "عائد السند المعلن",

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
    {
      title: "التضخم المتوقع",

      value: "3%",

      description:
        "تراجع القوة الشرائية المتوقع",

      color: "text-[#c34b45]",

      background: "bg-red-50",
    },
    {
      title: "العائد الحقيقي",

      value: "1.5%",

      description:
        "العائد التقريبي بعد التضخم",

      color: "text-[#14876b]",

      background: "bg-emerald-50",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="كيف نحسب العائد الحقيقي للسندات؟"
        subtitle="مثال حسابي مبسط"
      >
        <Calculator size={24} />
      </PanelHeader>

      <div className="grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className={`min-w-0 rounded-xl border border-slate-200 p-2.5 text-center sm:p-4 ${item.background}`}
          >
            <div className="text-[10px] font-black leading-5 text-[#102747] sm:text-[13px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[23px] font-black sm:text-[37px] ${item.color}`}
            >
              {item.value}
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#102747] p-3 text-center sm:mx-4 sm:mb-4 sm:p-5">
        <div
          dir="ltr"
          className="text-[24px] font-black tracking-wide !text-white sm:text-[34px]"
        >
          4.5% − 3% = 1.5%
        </div>

        <div className="mt-2 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
          العائد الاسمي − التضخم المتوقع
          ≈ العائد الحقيقي
        </div>
      </div>

      <PanelFooter>
        الأرقام افتراضية للتوضيح. هذه معادلة
        تقريبية للعائد الحقيقي المتوقع، بينما
        يمكن متابعة عوائد سندات TIPS مباشرة
        لقياس العائد الحقيقي السوقي.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   REAL YIELD COMPARISON TABLE
========================================================= */

function RealYieldScenarioTable() {
  const rows = [
    {
      name: "السيناريو المرجعي",
      nominal: "4.5%",
      inflation: "3%",
      real: "1.5%",
      impact: "نقطة المقارنة",
      color: "text-slate-600",
      background: "bg-slate-100",
    },
    {
      name: "ارتفاع العائد الاسمي",
      nominal: "5%",
      inflation: "4%",
      real: "1%",
      impact: "دعم محتمل للذهب",
      color: "text-[#14876b]",
      background: "bg-emerald-50",
    },
    {
      name: "انخفاض العائد الاسمي",
      nominal: "4%",
      inflation: "2%",
      real: "2%",
      impact: "ضغط محتمل على الذهب",
      color: "text-[#c34b45]",
      background: "bg-red-50",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="لماذا لا يكفي النظر إلى العائد الاسمي وحده؟">
        <Scale size={23} />
      </PanelHeader>

      {/* Desktop and tablet */}

      <div className="hidden md:block">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {[
                "السيناريو",
                "العائد الاسمي",
                "التضخم المتوقع",
                "العائد الحقيقي",
                "الأثر النظري",
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="border-b border-slate-200 px-2 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.name}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <td className="px-2 py-3.5 text-center text-[12px] font-bold leading-6 text-[#102747]">
                  {row.name}
                </td>

                {[row.nominal, row.inflation, row.real].map(
                  (value, valueIndex) => (
                    <td
                      key={valueIndex}
                      dir="ltr"
                      className={`px-2 py-3.5 text-center text-[15px] font-black ${
                        valueIndex === 2
                          ? "text-[#176ac8]"
                          : "text-[#102747]"
                      }`}
                    >
                      {value}
                    </td>
                  )
                )}

                <td className="p-2 text-center">
                  <span className={`inline-flex rounded-lg px-2 py-2 text-[11px] font-bold leading-5 ${row.background} ${row.color}`}>
                    {row.impact}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row) => (
          <div
            key={row.name}
            className="p-3"
          >
            <div className="mb-2 text-[12px] font-black text-[#102747]">
              {row.name}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  name: "العائد الاسمي",
                  value: row.nominal,
                },
                {
                  name: "التضخم المتوقع",
                  value: row.inflation,
                },
                {
                  name: "العائد الحقيقي",
                  value: row.real,
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className="min-w-0 rounded-lg bg-[#edf3f9] p-2 text-center"
                >
                  <div className="text-[10px] leading-5 text-slate-500">
                    {item.name}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-[17px] font-black text-[#102747]"
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div className={`mt-2 rounded-lg p-2 text-center text-[12px] font-bold ${row.background} ${row.color}`}>
              {row.impact}
            </div>
          </div>
        ))}
      </div>

      <PanelFooter>
        مقارنة افتراضية بالنسبة إلى السيناريو المرجعي.
        يفترض الأثر النظري ثبات بقية العوامل المؤثرة
        في سعر الذهب.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   TREASURY MATURITY COMPARISON
========================================================= */

function TreasuryMaturityCards() {
  const items = [
    {
      title: "سندات عامين",

      symbol: "US02Y",

      focus: "توقعات الفيدرالي",

      description:
        "تتأثر بدرجة كبيرة بتوقعات مسار الفائدة الأمريكية خلال الأجل القريب.",

      usage:
        "مفيدة عند تحليل بيانات التضخم والوظائف واجتماعات الفيدرالي.",

      featured: false,
    },
    {
      title: "سندات 10 سنوات",

      symbol: "US10Y",

      focus: "مرجع رئيسي للأسواق",

      description:
        "تعكس توقعات النمو والتضخم والفائدة وعلاوة الأجل خلال فترة أطول.",

      usage:
        "تكتسب عوائدها الحقيقية أهمية خاصة عند تحليل تكلفة الاحتفاظ بالذهب.",

      featured: true,
    },
    {
      title: "سندات 30 سنة",

      symbol: "US30Y",

      focus: "المخاطر طويلة الأجل",

      description:
        "تتأثر بالتوقعات الاقتصادية طويلة الأجل وعرض السندات وعلاوة الأجل.",

      usage:
        "مفيدة في دراسة المخاوف المرتبطة بالديون والعجز المالي الأمريكي.",

      featured: false,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="أي عوائد السندات يجب متابعتها عند تحليل الذهب؟">
        <Clock3 size={24} />
      </PanelHeader>

      <div className="grid grid-cols-1 gap-3 p-3 md:grid-cols-3 md:p-4">
        {items.map((item) => (
          <div
            key={item.symbol}
            className={`flex min-w-0 flex-col rounded-xl border p-3.5 sm:p-4 ${
              item.featured
                ? "border-[#91b8e5] bg-[#eef5fc]"
                : "border-[#dce6ef] bg-[#f8fafc]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div
                dir="ltr"
                className="rounded-md bg-[#102747] px-2.5 py-1 text-[11px] font-black !text-white"
              >
                {item.symbol}
              </div>

              {item.featured && (
                <span className="rounded-md bg-white px-2 py-1 text-[10px] font-black text-[#176ac8]">
                  مرجع مهم
                </span>
              )}
            </div>

            <div className="mt-3 text-[19px] font-black text-[#102747] sm:text-[23px]">
              {item.title}
            </div>

            <div className="mt-1 text-[12px] font-bold text-[#176ac8]">
              {item.focus}
            </div>

            <div className="mt-3 text-[12px] leading-7 text-slate-700">
              {item.description}
            </div>

            <div className="mt-auto pt-3">
              <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-[11px] leading-6 text-slate-600">
                {item.usage}
              </div>
            </div>
          </div>
        ))}
      </div>

      <PanelFooter>
        رموز العوائد قد تختلف بين مزودي البيانات
        والمنصات. المقارنة هنا تتعلق بآجال سندات
        الخزانة، وليس بعقود تداول السندات.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   GOLD, DOLLAR AND YIELDS
========================================================= */

function GoldDollarYieldDiagram() {
  const items = [
    {
      title: "عوائد السندات",

      subtitle:
        "تكلفة الفرصة البديلة",

      icon: Landmark,

      description:
        "ارتفاع العوائد الحقيقية قد يزيد جاذبية الأصول المدرة للدخل.",
    },
    {
      title: "الدولار الأمريكي",

      subtitle:
        "قوة العملة",

      icon: CircleDollarSign,

      description:
        "ارتفاع الدولار قد يزيد تكلفة شراء الذهب بالنسبة لحائزي العملات الأخرى.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="ثلاثة متغيرات مترابطة في سوق الذهب">
        <Layers3 size={24} />
      </PanelHeader>

      <div className="p-3 sm:p-5">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-3 text-center sm:p-4"
              >
                <Icon
                  size={30}
                  className="mx-auto text-[#176ac8]"
                />

                <div className="mt-2 text-[13px] font-black text-[#102747] sm:text-[16px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] font-bold text-[#176ac8] sm:text-[12px]">
                  {item.subtitle}
                </div>

                <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                  {item.description}
                </div>
              </div>
            );
          })}
        </div>

        <svg
          viewBox="0 0 320 50"
          className="mx-auto block h-[48px] w-full max-w-[500px]"
          aria-hidden="true"
        >
          <path
            d="M80 0 V18 H160 M240 0 V18 H160 V42"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
          />

          <path
            d="M154 35 L160 43 L166 35"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="mx-auto max-w-[520px] rounded-xl border border-amber-200 bg-[#fff9eb] p-4 text-center sm:p-5">
          <Coins
            size={37}
            className="mx-auto text-amber-600"
          />

          <div className="mt-2 text-[21px] font-black text-[#102747] sm:text-[26px]">
            أسعار الذهب
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[12px] font-bold text-amber-700"
          >
            XAU/USD
          </div>

          <div className="mt-2 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
            يتحدد الأثر النهائي من خلال تفاعل
            العوائد والدولار والطلب الاستثماري
            والمخاطر الاقتصادية والجيوسياسية.
          </div>
        </div>
      </div>

      <PanelFooter>
        لا يتحرك الدولار والعوائد دائماً في
        الاتجاه نفسه، وقد يؤدي اختلافهما إلى
        إشارات متعارضة في سوق الذهب.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   RISING AND FALLING YIELDS
========================================================= */

function YieldDirectionCards() {
  const items = [
    {
      title: "ارتفاع العوائد",

      icon: TrendingUp,

      result:
        "ضغط محتمل على الذهب",

      description:
        "إذا كان الارتفاع مدفوعاً بتوقعات فائدة حقيقية أعلى واستقرار اقتصادي، فقد ترتفع جاذبية السندات مقارنة بالذهب.",

      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",

      factors: [
        "توقعات تشديد السياسة النقدية",
        "ارتفاع العوائد الحقيقية",
        "قوة الدولار الأمريكي",
      ],
    },
    {
      title: "انخفاض العوائد",

      icon: TrendingDown,

      result:
        "دعم محتمل للذهب",

      description:
        "إذا تراجعت العوائد الحقيقية، فقد تنخفض تكلفة الفرصة البديلة لامتلاك الذهب، بما يدعم الطلب عليه.",

      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",

      factors: [
        "توقعات خفض أسعار الفائدة",
        "ضعف الدولار الأمريكي",
        "مخاوف تباطؤ النمو الاقتصادي",
      ],
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-4">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className={`flex min-w-0 flex-col rounded-2xl border p-3 sm:p-4 ${item.background}`}
          >
            <Icon
              size={32}
              className={item.color}
            />

            <div className="mt-2 text-[14px] font-black text-[#102747] sm:text-[19px]">
              {item.title}
            </div>

            <div className={`mt-1 text-[11px] font-black leading-6 sm:text-[13px] ${item.color}`}>
              {item.result}
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-700 sm:text-[13px] sm:leading-7">
              {item.description}
            </div>

            <div className="mt-auto pt-3">
              <div className="space-y-2 rounded-xl bg-white/80 p-2.5 sm:p-3">
                {item.factors.map((factor) => (
                  <div
                    key={factor}
                    className="flex items-start gap-1.5 text-[10px] font-bold leading-5 text-slate-700 sm:text-[12px]"
                  >
                    <CheckCircle2
                      size={14}
                      className={`mt-0.5 shrink-0 ${item.color}`}
                    />

                    {factor}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   WHY GOLD MAY RISE WITH YIELDS
========================================================= */

function GoldResilienceFactors() {
  const items = [
    {
      icon: Landmark,

      title: "مشتريات البنوك المركزية",

      text:
        "قد يدعم الطلب على الذهب لأغراض تنويع الاحتياطيات سعره حتى في بيئة العوائد المرتفعة.",
    },
    {
      icon: ShieldCheck,

      title: "ارتفاع الطلب على الملاذات الآمنة",

      text:
        "قد يبحث المستثمرون عن الذهب في فترات عدم اليقين الاقتصادي والجيوسياسي.",
    },
    {
      icon: BarChart3,

      title: "ارتفاع توقعات التضخم",

      text:
        "قد يرتفع العائد الاسمي بينما ينخفض العائد الحقيقي إذا زادت توقعات التضخم بدرجة أكبر.",
    },
    {
      icon: Globe2,

      title: "مخاوف الديون الأمريكية",

      text:
        "قد يؤدي القلق بشأن الاستدامة المالية إلى ارتفاع العوائد وزيادة الطلب على الذهب بالتزامن.",
    },
    {
      icon: CircleDollarSign,

      title: "ضعف الدولار الأمريكي",

      text:
        "قد يدعم تراجع الدولار الطلب على الذهب حتى إذا بقيت العوائد عند مستويات مرتفعة.",
    },
    {
      icon: Activity,

      title: "التدفقات الاستثمارية والزخم",

      text:
        "قد تؤثر مشتريات الصناديق والمستثمرين واتجاهات الأسعار في الحركة قصيرة ومتوسطة الأجل.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="6 عوامل قد تتغلب على تأثير ارتفاع العوائد"
        subtitle="لماذا لا تكون العلاقة العكسية ثابتة دائماً؟"
      >
        <Coins size={25} />
      </PanelHeader>

      <div className="grid grid-cols-2 gap-2.5 p-3 md:grid-cols-3 md:gap-3 md:p-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={23} />
              </div>

              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>

              <div className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {item.text}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   ECONOMIC EVENTS IMPACT
========================================================= */

function EconomicImpactTable() {
  const events = [
    {
      name: "مؤشر أسعار المستهلك",

      symbol: "CPI",

      impact:
        "يغير توقعات التضخم والسياسة النقدية.",

      higher:
        "قد ترتفع العوائد إذا زادت توقعات التشديد.",

      lower:
        "قد تتراجع العوائد إذا زادت توقعات التيسير.",
    },
    {
      name: "مؤشر نفقات الاستهلاك الشخصي",

      symbol: "PCE",

      impact:
        "مؤشر مهم في تقييم الفيدرالي للتضخم.",

      higher:
        "قد يدعم توقعات بقاء الفائدة مرتفعة.",

      lower:
        "قد يدعم توقعات خفض الفائدة.",
    },
    {
      name: "الوظائف الأمريكية",

      symbol: "NFP",

      impact:
        "يكشف عن قوة سوق العمل والنشاط الاقتصادي.",

      higher:
        "قد يدعم العوائد إذا تراجعت توقعات الخفض.",

      lower:
        "قد يضغط على العوائد مع زيادة مخاوف التباطؤ.",
    },
    {
      name: "قرارات الفيدرالي",

      symbol: "FOMC",

      impact:
        "تعيد تشكيل توقعات مسار الفائدة.",

      higher:
        "اللهجة المتشددة قد تدعم العوائد.",

      lower:
        "اللهجة التيسيرية قد تضغط على العوائد.",
    },
    {
      name: "الناتج المحلي الإجمالي",

      symbol: "GDP",

      impact:
        "يؤثر في توقعات النمو الاقتصادي.",

      higher:
        "قد ترتفع العوائد مع توقعات نمو أقوى.",

      lower:
        "قد تتراجع العوائد مع مخاوف الركود.",
    },
    {
      name: "مزادات سندات الخزانة",

      symbol: "Auctions",

      impact:
        "تعكس مستوى الطلب على إصدارات الدين.",

      higher:
        "ضعف الطلب قد يدفع العوائد للارتفاع.",

      lower:
        "قوة الطلب قد تدعم أسعار السندات.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="الأحداث الاقتصادية المؤثرة في عوائد السندات والذهب"
        subtitle="التأثير المحتمل بحسب طبيعة المفاجأة الاقتصادية"
      >
        <CalendarDays size={25} />
      </PanelHeader>

      <div className="divide-y divide-slate-200">
        {events.map((event, index) => (
          <div
            key={event.symbol}
            className={`p-3 sm:p-4 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f8fafc]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                {event.name}
              </div>

              <span
                dir="ltr"
                className="shrink-0 rounded-md bg-[#eaf2fb] px-2 py-1 text-[10px] font-black text-[#176ac8] sm:text-[12px]"
              >
                {event.symbol}
              </span>
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {event.impact}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="min-w-0 rounded-lg border border-blue-100 bg-blue-50 p-2.5">
                <TrendingUp
                  size={18}
                  className="mb-1 text-[#176ac8]"
                />

                <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]">
                  {event.higher}
                </div>
              </div>

              <div className="min-w-0 rounded-lg border border-emerald-100 bg-emerald-50 p-2.5">
                <TrendingDown
                  size={18}
                  className="mb-1 text-[#14876b]"
                />

                <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]">
                  {event.lower}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <PanelFooter>
        التأثيرات الموضحة افتراضية ومشروطة
        بتوقعات الأسواق وتفسير المستثمرين للبيانات.
        قد تختلف استجابة العوائد والذهب عن الاتجاه
        النظري.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   HISTORICAL MARKET ANALYSIS
========================================================= */

function HistoricalAnalysis() {
  const periods = [
    {
      year: "2019",

      title: "العودة إلى السياسة النقدية التيسيرية",

      yieldDirection:
        "تراجع العوائد خلال فترات من العام",

      description:
        "أعاد تباطؤ النمو وتغير توقعات الفائدة التركيز على تكلفة الاحتفاظ بالذهب، مع زيادة أهمية توقعات السياسة النقدية.",

      color: "#176ac8",
    },
    {
      year: "2020",

      title: "الجائحة وتزايد عدم اليقين",

      yieldDirection:
        "بيئة عوائد منخفضة",

      description:
        "اجتمعت المخاطر الاقتصادية مع التوسع النقدي وتراجع العوائد الحقيقية خلال أجزاء من العام، وهي عوامل ساعدت على دعم جاذبية الذهب.",

      color: "#14876b",
    },
    {
      year: "2022",

      title: "ارتفاع العوائد الحقيقية",

      yieldDirection:
        "تشديد السياسة النقدية",

      description:
        "شكل صعود العوائد وقوة الدولار تحدياً للذهب، لكن عوامل الطلب الأخرى منعت تحول العلاقة النظرية إلى نتيجة موحدة طوال العام.",

      color: "#c34b45",
    },
    {
      year: "2023–2024",

      title: "تزايد أهمية العوامل المستقلة",

      yieldDirection:
        "بيئة عوائد حقيقية مرتفعة",

      description:
        "أصبح الطلب الرسمي والاستثماري والمخاطر العالمية أكثر أهمية في تفسير قدرة الذهب على الصمود أو الارتفاع رغم استمرار ارتفاع تكلفة الفرصة البديلة.",

      color: "#d09b35",
    },
    {
      year: "2025",

      title: "المخاوف المالية الأمريكية",

      yieldDirection:
        "ارتفاع أهمية مخاطر الدين",

      description:
        "أشار بحث مجلس الذهب العالمي في يونيو إلى دور القلق المالي الأمريكي وتغير تدفقات رؤوس الأموال في تفسير قوة الذهب رغم ارتفاع العوائد.",

      color: "#176ac8",
    },
    {
      year: "2026",

      title: "متابعة العائد الحقيقي إلى جانب العائد الاسمي",

      yieldDirection:
        "قراءة العوامل بصورة مشتركة",

      description:
        "توضح بيانات ديسمبر الواردة أدناه أهمية مراقبة العائد الحقيقي ومعدل التضخم التعادلي. لا تمثل هذه البيانات دراسة كاملة لأداء الذهب خلال العام.",

      color: "#102747",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="محطات تاريخية في العلاقة بين الذهب وعوائد السندات"
        subtitle="قراءة نوعية للفترة 2019–2026"
      >
        <Clock3 size={25} />
      </PanelHeader>

      <div className="p-3 sm:p-5">
        {periods.map((period, index) => (
          <div
            key={period.year}
            className="relative flex items-stretch gap-3 sm:gap-4"
          >
            <div className="flex w-[67px] shrink-0 flex-col items-center sm:w-[88px]">
              <div
                dir="ltr"
                className="z-10 flex min-h-[36px] w-full items-center justify-center rounded-lg px-1 text-[11px] font-black !text-white sm:min-h-[44px] sm:text-[14px]"
                style={{
                  backgroundColor:
                    period.color,
                }}
              >
                {period.year}
              </div>

              {index !== periods.length - 1 && (
                <div className="min-h-[20px] w-px flex-1 bg-slate-300" />
              )}
            </div>

            <div className={`min-w-0 flex-1 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4 ${
              index !== periods.length - 1
                ? "mb-3"
                : ""
            }`}>
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]">
                {period.title}
              </div>

              <div
                className="mt-1 text-[11px] font-bold leading-6 sm:text-[12px]"
                style={{
                  color: period.color,
                }}
              >
                {period.yieldDirection}
              </div>

              <div className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {period.description}
              </div>
            </div>
          </div>
        ))}
      </div>

      <PanelFooter>
        تلخيص تحليلي من بروكر العرب للمراحل
        الاقتصادية الرئيسية، بالاستناد إلى سياق
        السياسة النقدية وبيانات العوائد وأبحاث
        مجلس الذهب العالمي. لا يمثل اختباراً
        إحصائياً لمعامل الارتباط بين الذهب والعوائد.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   VERIFIED MARKET SNAPSHOT
========================================================= */

function CurrentYieldSnapshot() {
  const items = [
    {
      title: "العائد الاسمي",

      value: formatPercent(
        LAST_YIELD.nominal
      ),

      code: "DGS10",

      description:
        "سندات الخزانة لأجل 10 سنوات",

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
    {
      title: "العائد الحقيقي",

      value: formatPercent(
        LAST_YIELD.real
      ),

      code: "DFII10",

      description:
        "سندات محمية من التضخم لأجل 10 سنوات",

      color: "text-[#14876b]",

      background: "bg-emerald-50",
    },
    {
      title: "التضخم التعادلي",

      value: formatPercent(
        BREAKEVEN_INFLATION
      ),

      code: "DGS10 − DFII10",

      description:
        "الفرق المحسوب بين العائدين",

      color: "text-amber-700",

      background: "bg-amber-50",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="لقطة موثقة لعوائد السندات الأمريكية"
        subtitle={`بيانات جلسة ${DATA_DATE} — FRED`}
      >
        <Activity size={25} />
      </PanelHeader>

      <div className="grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className={`min-w-0 rounded-xl border border-slate-200 p-2.5 text-center sm:p-4 ${item.background}`}
          >
            <div className="text-[10px] font-black leading-5 text-[#102747] sm:text-[13px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[22px] font-black leading-none sm:text-[36px] ${item.color}`}
            >
              {item.value}
            </div>

            <div
              dir="ltr"
              className="mt-2 break-words text-[9px] font-bold text-slate-500 sm:text-[11px]"
            >
              {item.code}
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
              {item.description}
            </div>
          </div>
        ))}
      </div>

      <PanelFooter>
        بيانات تاريخية ثابتة بتاريخ الدراسة وليست
        أسعاراً لحظية. معدل التضخم التعادلي محسوب
        بطرح عائد السندات المحمية من التضخم من
        العائد الاسمي للأجل نفسه.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   ORIGINAL TREASURY YIELDS CHART
   STATIC SVG — NO CLIENT JAVASCRIPT
========================================================= */

function YieldMiniChart({
  type,
}: {
  type: "nominal" | "real";
}) {
  const isNominal =
    type === "nominal";

  const color =
    isNominal
      ? "#176ac8"
      : "#14876b";

  const width = 340;

  const height = 175;

  const left = 42;

  const right = 18;

  const top = 23;

  const bottom = 34;

  const plotWidth =
    width - left - right;

  const plotHeight =
    height - top - bottom;

  const min =
    isNominal ? 4.80 : 2.74;

  const max =
    isNominal ? 5.05 : 2.92;

  const ticks =
    isNominal
      ? [4.80, 4.85, 4.90, 4.95, 5.00, 5.05]
      : [2.74, 2.80, 2.86, 2.92];

  function getX(index: number) {
    return (
      left +
      (index / (YIELD_DATA.length - 1)) *
        plotWidth
    );
  }

  function getY(value: number) {
    return (
      top +
      (
        (max - value) /
        (max - min)
      ) *
        plotHeight
    );
  }

  const points = YIELD_DATA.map(
    (row, index) => ({
      x: getX(index),

      y: getY(row[type]),

      value: row[type],

      date: row.shortDate,
    })
  );

  const line = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const area = [
    line,
    `L ${points[points.length - 1].x} ${top + plotHeight}`,
    `L ${points[0].x} ${top + plotHeight}`,
    "Z",
  ].join(" ");

  const gradientId =
    `yield-gradient-${type}`;

  return (
    <div className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-3">
      <div className="flex items-start justify-between gap-2 px-1">
        <div>
          <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
            {isNominal
              ? "العائد الاسمي"
              : "العائد الحقيقي"}
          </div>

          <div
            dir="ltr"
            className="mt-1 text-right text-[10px] text-slate-500"
          >
            {isNominal
              ? "DGS10"
              : "DFII10"}
          </div>
        </div>

        <div
          dir="ltr"
          className="shrink-0 text-[23px] font-black sm:text-[27px]"
          style={{
            color,
          }}
        >
          {formatPercent(
            LAST_YIELD[type]
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={
          isNominal
            ? "رسم بياني للعوائد الاسمية من 8 إلى 14 ديسمبر 2026"
            : "رسم بياني للعوائد الحقيقية من 8 إلى 14 ديسمبر 2026"
        }
        className="mt-2 block h-auto w-full"
        direction="ltr"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor={color}
              stopOpacity="0.20"
            />

            <stop
              offset="100%"
              stopColor={color}
              stopOpacity="0.02"
            />
          </linearGradient>
        </defs>

        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={left}
              y1={getY(tick)}
              x2={width - right}
              y2={getY(tick)}
              stroke="#e2e8f0"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            <text
              x={left - 6}
              y={getY(tick) + 3}
              textAnchor="end"
              fontSize="10"
              fill="#64748b"
            >
              {tick.toFixed(2)}%
            </text>
          </g>
        ))}

        <path
          d={area}
          fill={`url(#${gradientId})`}
        />

        <path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((point, index) => (
          <g key={point.date}>
            <circle
              cx={point.x}
              cy={point.y}
              r="3.7"
              fill="white"
              stroke={color}
              strokeWidth="2"
            >
              <title>
                {`${point.date}: ${point.value.toFixed(2)}%`}
              </title>
            </circle>

            <text
              x={point.x}
              y={
                index === 0
                  ? point.y - 9
                  : point.y - 10
              }
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={color}
            >
              {point.value.toFixed(2)}
            </text>

            <text
              x={point.x}
              y={height - 13}
              textAnchor="middle"
              fontSize="10"
              fill="#64748b"
            >
              {point.date}
            </text>
          </g>
        ))}
      </svg>

      <div className="flex items-center justify-between gap-2 rounded-lg bg-[#f3f7fb] px-3 py-2">
        <span className="text-[10px] font-bold text-slate-600 sm:text-[11px]">
          التغير خلال الفترة
        </span>

        <span
          dir="ltr"
          className="text-[13px] font-black text-[#176ac8]"
        >
          {isNominal
            ? NOMINAL_CHANGE_BPS
            : REAL_CHANGE_BPS}{" "}
          bps
        </span>
      </div>
    </div>
  );
}

function TreasuryYieldsChart() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="حركة عوائد سندات الخزانة الأمريكية"
        subtitle="8–14 ديسمبر 2026 | خمس جلسات تداول"
      >
        <ChartNoAxesCombined size={25} />
      </PanelHeader>

      <div className="grid grid-cols-1 gap-3 bg-[#f3f7fb] p-3 lg:grid-cols-2 lg:p-4">
        <YieldMiniChart type="nominal" />

        <YieldMiniChart type="real" />
      </div>

      <div className="p-3 sm:p-4">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {[
                "التاريخ",
                "الاسمي",
                "الحقيقي",
                "التضخم التعادلي",
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="border-b border-[#dce6ef] px-1 py-2.5 text-center text-[10px] font-black leading-5 text-[#102747] sm:px-2 sm:text-[12px]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {YIELD_DATA.map((row, index) => (
              <tr
                key={row.date}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <td className="px-1 py-3 text-center text-[11px] font-bold text-[#102747] sm:text-[13px]">
                  {row.date}
                </td>

                <td
                  dir="ltr"
                  className="px-1 py-3 text-center text-[12px] font-black text-[#176ac8] sm:text-[14px]"
                >
                  {formatPercent(
                    row.nominal
                  )}
                </td>

                <td
                  dir="ltr"
                  className="px-1 py-3 text-center text-[12px] font-black text-[#14876b] sm:text-[14px]"
                >
                  {formatPercent(
                    row.real
                  )}
                </td>

                <td
                  dir="ltr"
                  className="px-1 py-3 text-center text-[12px] font-black text-slate-700 sm:text-[14px]"
                >
                  {formatPercent(
                    row.nominal - row.real
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PanelFooter>
        المصدر: مجلس محافظي الاحتياطي الفيدرالي،
        بيانات H.15 عبر قاعدة FRED،
        سلسلتا DGS10 وDFII10.
        حسابات التغير والتضخم التعادلي وإعداد
        الرسم: بروكر العرب.
        يستخدم كل رسم نطاقاً رأسياً مستقلاً،
        وتوزع النقاط بحسب ترتيب جلسات التداول.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   FIRST COMMERCIAL PLACEMENT
   INTERNAL GOLD BROKER BANNER
========================================================= */

function GoldBrokersBanner() {
  return (
    <div className="!my-7 overflow-hidden rounded-2xl bg-gradient-to-l from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-16 sm:w-16">
            <Coins
              size={32}
              className="text-[#e8bd64] sm:h-10 sm:w-10"
            />
          </div>

          <div className="min-w-0">
            <div className="text-[16px] font-black leading-7 !text-white sm:text-[21px] sm:leading-9">
              قارن أفضل شركات تداول الذهب
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-200 sm:text-[13px]">
              تعرف على التراخيص وأنواع الحسابات
              وشروط تداول الذهب لدى شركات
              الوساطة المدرجة في بروكر العرب.
            </div>
          </div>
        </div>

        <Link
          href={LINKS.bestGoldBrokers}
          className="!flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e8bd64] px-4 py-3 text-center text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f1ce83] sm:text-[13px]"
        >
          أفضل شركات تداول الذهب

          <ArrowLeft
            size={17}
            className="shrink-0"
          />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   SIX-SCENARIO ANALYSIS MATRIX
========================================================= */

const SCENARIOS = [
  {
    name: "تشديد نقدي",

    realYield: "ارتفاع",

    dollar: "ارتفاع",

    condition:
      "تضخم مستمر وتوقعات فائدة أعلى",

    outcome:
      "ضغط هبوطي محتمل",

    explanation:
      "قد تجتمع زيادة تكلفة الفرصة البديلة مع قوة الدولار للضغط على الذهب.",

    tone: "negative",
  },
  {
    name: "تيسير نقدي",

    realYield: "انخفاض",

    dollar: "انخفاض",

    condition:
      "تراجع التضخم وتوقعات خفض الفائدة",

    outcome:
      "دعم صعودي محتمل",

    explanation:
      "قد يؤدي تراجع العوائد وضعف الدولار إلى تحسين الجاذبية النسبية للذهب.",

    tone: "positive",
  },
  {
    name: "مخاوف الديون",

    realYield: "ارتفاع",

    dollar: "انخفاض",

    condition:
      "قلق بشأن الاستدامة المالية الأمريكية",

    outcome:
      "إشارات متعارضة",

    explanation:
      "قد يتغلب الطلب على الملاذات البديلة على أثر ارتفاع العوائد.",

    tone: "mixed",
  },
  {
    name: "مخاوف الركود",

    realYield: "انخفاض",

    dollar: "ارتفاع",

    condition:
      "تباطؤ اقتصادي وطلب على السيولة",

    outcome:
      "إشارات متعارضة",

    explanation:
      "تراجع العوائد قد يدعم الذهب، بينما قد تؤثر قوة الدولار أو عمليات بيع الأصول للحصول على السيولة في الاتجاه المقابل.",

    tone: "mixed",
  },
  {
    name: "طلب رسمي قوي",

    realYield: "ارتفاع",

    dollar: "استقرار",

    condition:
      "مشتريات قوية من البنوك المركزية",

    outcome:
      "قد يصمد الذهب",

    explanation:
      "يمكن للطلب الرسمي أن يخفف أثر تكلفة الفرصة البديلة المرتفعة.",

    tone: "mixed",
  },
  {
    name: "مخاطر عالمية مرتفعة",

    realYield: "انخفاض",

    dollar: "انخفاض",

    condition:
      "زيادة الطلب على الملاذات الآمنة",

    outcome:
      "عوامل دعم متعددة",

    explanation:
      "قد تتزامن عوامل نقدية واستثمارية تدعم الطلب على الذهب.",

    tone: "positive",
  },
];

function getScenarioStyle(tone: string) {
  if (tone === "positive") {
    return {
      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",
    };
  }

  if (tone === "negative") {
    return {
      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",
    };
  }

  return {
    color: "text-amber-800",

    background:
      "border-amber-200 bg-amber-50",
  };
}

function ScenarioDirection({
  value,
}: {
  value: string;
}) {
  const Icon =
    value === "ارتفاع"
      ? TrendingUp
      : value === "انخفاض"
        ? TrendingDown
        : ArrowLeftRight;

  const color =
    value === "ارتفاع"
      ? "text-[#176ac8]"
      : value === "انخفاض"
        ? "text-slate-600"
        : "text-amber-700";

  return (
    <span className={`inline-flex items-center justify-center gap-1 text-[11px] font-black sm:text-[12px] ${color}`}>
      <Icon
        size={15}
        className="shrink-0"
      />

      {value}
    </span>
  );
}

function EconomicScenarioMatrix() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="مصفوفة بروكر العرب لتحليل الذهب"
        subtitle="6 سيناريوهات تجمع بين العوائد الحقيقية والدولار والظروف الاقتصادية"
      >
        <BarChart3 size={25} />
      </PanelHeader>

      {/* Desktop and tablet */}

      <div className="hidden lg:block">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {[
                "السيناريو",
                "العائد الحقيقي",
                "الدولار",
                "الظروف الاقتصادية",
                "الأثر المحتمل",
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="border-b border-[#dce6ef] px-2 py-3 text-center text-[11px] font-black leading-6 text-[#102747]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {SCENARIOS.map((scenario, index) => {
              const style =
                getScenarioStyle(
                  scenario.tone
                );

              return (
                <tr
                  key={scenario.name}
                  className={`border-b border-slate-200 ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f8fafc]"
                  }`}
                >
                  <td className="px-2 py-3.5 text-center text-[12px] font-black leading-6 text-[#102747]">
                    {scenario.name}
                  </td>

                  <td className="px-1 py-3.5 text-center">
                    <ScenarioDirection
                      value={
                        scenario.realYield
                      }
                    />
                  </td>

                  <td className="px-1 py-3.5 text-center">
                    <ScenarioDirection
                      value={scenario.dollar}
                    />
                  </td>

                  <td className="px-2 py-3.5 text-center text-[11px] font-medium leading-6 text-slate-700">
                    {scenario.condition}
                  </td>

                  <td className="p-2">
                    <div className={`rounded-lg border p-2 text-center text-[11px] font-black leading-5 ${style.color} ${style.background}`}>
                      {scenario.outcome}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile and smaller tablets */}

      <div className="grid grid-cols-1 gap-2.5 bg-[#f3f7fb] p-3 sm:grid-cols-2 lg:hidden">
        {SCENARIOS.map((scenario, index) => {
          const style =
            getScenarioStyle(
              scenario.tone
            );

          return (
            <div
              key={scenario.name}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#102747] text-[11px] font-black !text-white">
                  {index + 1}
                </span>

                <div className="text-[13px] font-black text-[#102747]">
                  {scenario.name}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-[#f3f7fb] p-2 text-center">
                  <div className="mb-1 text-[10px] text-slate-500">
                    العائد الحقيقي
                  </div>

                  <ScenarioDirection
                    value={
                      scenario.realYield
                    }
                  />
                </div>

                <div className="rounded-lg bg-[#f3f7fb] p-2 text-center">
                  <div className="mb-1 text-[10px] text-slate-500">
                    الدولار الأمريكي
                  </div>

                  <ScenarioDirection
                    value={
                      scenario.dollar
                    }
                  />
                </div>
              </div>

              <div className="mt-2.5 text-[11px] font-bold leading-6 text-[#102747]">
                {scenario.condition}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600">
                {scenario.explanation}
              </div>

              <div className="mt-auto pt-3">
                <div className={`rounded-lg border p-2.5 text-center text-[12px] font-black ${style.background} ${style.color}`}>
                  {scenario.outcome}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <PanelFooter>
        المصفوفة إطار تحليلي تعليمي من إعداد
        بروكر العرب، وليست نموذجاً إحصائياً
        للتنبؤ بالأسعار. لا تمثل السيناريوهات
        إشارات تداول أو ضمانات لاتجاه الذهب.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   INDICATORS DASHBOARD
========================================================= */

function GoldMonitoringIndicators() {
  const indicators = [
    {
      code: "XAU/USD",

      title: "سعر الذهب",

      description:
        "متابعة الاتجاه السعري للمعدن مقابل الدولار الأمريكي.",

      icon: Coins,

      color: "text-amber-700",

      background: "bg-amber-50",
    },
    {
      code: "US10Y",

      title: "العائد الاسمي لعشر سنوات",

      description:
        "متابعة اتجاه العوائد الاسمية لسندات الخزانة.",

      icon: Landmark,

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
    {
      code: "DFII10",

      title: "العائد الحقيقي لعشر سنوات",

      description:
        "متابعة تكلفة الفرصة البديلة الحقيقية لامتلاك الذهب.",

      icon: ChartNoAxesCombined,

      color: "text-[#14876b]",

      background: "bg-emerald-50",
    },
    {
      code: "DXY",

      title: "مؤشر الدولار الأمريكي",

      description:
        "متابعة قوة الدولار مقابل سلة من العملات الرئيسية.",

      icon: CircleDollarSign,

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
    {
      code: "T10YIE",

      title: "التضخم التعادلي",

      description:
        "تقدير تعويض التضخم المسعر في سوق السندات لعشر سنوات.",

      icon: BarChart3,

      color: "text-amber-700",

      background: "bg-amber-50",
    },
    {
      code: "US02Y",

      title: "عائد السندات لأجل عامين",

      description:
        "متابعة تغير توقعات الفائدة والسياسة النقدية القريبة.",

      icon: Clock3,

      color: "text-[#176ac8]",

      background: "bg-blue-50",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="6 مؤشرات لمتابعة الذهب والعوائد الأمريكية"
        subtitle="لوحة متابعة تحليلية للمتداول"
      >
        <Activity size={25} />
      </PanelHeader>

      <div className="grid grid-cols-2 gap-2.5 p-3 md:grid-cols-3 md:gap-3 md:p-4">
        {indicators.map((indicator) => {
          const Icon = indicator.icon;

          return (
            <div
              key={indicator.code}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${indicator.background} ${indicator.color}`}>
                  <Icon size={21} />
                </div>

                <span
                  dir="ltr"
                  className="rounded-md bg-[#102747] px-2 py-1 text-[10px] font-black !text-white"
                >
                  {indicator.code}
                </span>
              </div>

              <div className="mt-3 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {indicator.title}
              </div>

              <div className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {indicator.description}
              </div>
            </div>
          );
        })}
      </div>

      <PanelFooter>
        تعرض هذه اللوحة أسماء المؤشرات والرموز
        المرجعية، ولا تحتوي على أسعار لحظية.
        قد تختلف رموز العوائد بحسب مزود البيانات.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   ANALYSIS WORKFLOW
========================================================= */

function GoldAnalysisWorkflow() {
  const steps = [
    {
      title: "حدد الحدث الاقتصادي",

      text:
        "راجع موعد صدور البيانات والتوقعات السابقة قبل تفسير حركة السوق.",
    },
    {
      title: "راقب العائد الحقيقي",

      text:
        "حدد ما إذا كانت حركة العائد الاسمي مصحوبة بحركة مماثلة في العائد الحقيقي.",
    },
    {
      title: "راجع اتجاه الدولار",

      text:
        "تحقق مما إذا كان الدولار يدعم أو يعاكس التأثير المتوقع للعوائد على الذهب.",
    },
    {
      title: "افحص استجابة الذهب",

      text:
        "قارن حركة الذهب بالمؤشرات الاقتصادية وحدد ما إذا كانت عوامل أخرى تهيمن على السوق.",
    },
    {
      title: "قيّم المخاطر",

      text:
        "ضع في الاعتبار التقلبات والسيولة وفروق الأسعار واحتمالية تغير السيناريو الاقتصادي.",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="خطوات تحليل الذهب باستخدام عوائد السندات">
        <Target size={24} />
      </PanelHeader>

      <div className="space-y-2.5 p-3 sm:p-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[14px] font-black !text-white sm:h-10 sm:w-10">
              {index + 1}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {step.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                {step.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   BROKER ALARAB TOOLS
========================================================= */

function MarketToolsCTA() {
  const tools = [
    {
      title: "التقويم الاقتصادي",

      description:
        "تابع بيانات التضخم والوظائف والنمو الاقتصادي.",

      href: LINKS.economicCalendar,

      icon: CalendarDays,
    },
    {
      title: "الفائدة الأمريكية",

      description:
        "تابع اجتماعات الفيدرالي وقرارات السياسة النقدية.",

      href: LINKS.fedRate,

      icon: Landmark,
    },
    {
      title: "حاسبة إدارة المخاطر",

      description:
        "احسب حجم الصفقة والخسارة المخططة.",

      href: LINKS.riskCalculator,

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-[#102747] p-3 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e8bd64] sm:h-12 sm:w-12">
          <Activity size={27} />
        </div>

        <div className="min-w-0">
          <div className="text-[15px] font-black leading-7 !text-white sm:text-[20px]">
            تابع الأسواق باستخدام أدوات بروكر العرب
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
            أدوات اقتصادية وحسابية مجانية
            تساعدك على متابعة الأحداث وتقييم المخاطر.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="flex min-w-0 items-center gap-3 rounded-xl bg-white p-3 !no-underline transition hover:bg-blue-50 md:flex-col md:items-start"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={23} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                  {tool.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600">
                  {tool.description}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#176ac8] md:mt-auto">
                <span className="hidden md:inline">
                  عرض الأداة
                </span>

                <ArrowLeft size={16} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   BROKER LOGOS
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="flex h-[72px] w-full min-w-0 items-center justify-center overflow-hidden rounded-lg bg-white px-1 sm:h-[87px] sm:px-2">
      {broker.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={broker.logo}
          alt={`${broker.displayNameEn} logo`}
          loading="lazy"
          decoding="async"
          className="block h-full w-full max-w-[210px] object-contain"
        />
      ) : (
        <span
          dir="ltr"
          className="text-center text-[17px] font-black text-[#102747]"
        >
          {broker.displayNameEn}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   SECOND COMMERCIAL PLACEMENT
   SELECTED GOLD BROKERS
========================================================= */

function FeaturedGoldBrokers({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return null;
  }

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="قارن شركات تداول الذهب"
        subtitle="شركات مختارة من دليل بروكر العرب لتقييم الوسطاء"
      >
        <Coins size={27} />
      </PanelHeader>

      <div
        className={`grid grid-cols-1 gap-2.5 bg-[#f3f7fb] p-3 md:gap-3 md:p-4 ${
          brokers.length === 3
            ? "md:grid-cols-3"
            : brokers.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-1"
        }`}
      >
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3"
          >
            <div className="flex min-w-0 items-center gap-3 md:flex-col md:gap-2">
              <div className="w-[47%] min-w-0 shrink-0 md:w-full">
                <BrokerLogo
                  broker={broker}
                />
              </div>

              <div className="min-w-0 flex-1 text-center md:w-full">
                <div
                  dir="ltr"
                  className="text-[15px] font-black leading-6 text-[#102747] sm:text-[17px]"
                >
                  {broker.displayNameEn}
                </div>

                <div className="mt-1 text-[11px] text-slate-500">
                  تقييم بروكر العرب
                </div>

                <div className="mt-1.5 flex items-center justify-center gap-1.5">
                  <Star
                    size={19}
                    className="shrink-0 fill-[#e5aa37] text-[#e5aa37]"
                  />

                  <span
                    dir="ltr"
                    className="text-[25px] font-black leading-none text-[#102747] sm:text-[29px]"
                  >
                    {formatRating(
                      broker.rating
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-3">
              <div className="grid grid-cols-2 gap-2 md:grid-cols-1 xl:grid-cols-2">
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#cbdcec] px-2 py-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
                >
                  تقييم الشركة

                  <ArrowLeft
                    size={14}
                    className="shrink-0"
                  />
                </Link>

                {hasValidReferral(broker) ? (
                  <a
                    href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    aria-label={`فتح حساب مع ${broker.displayName}`}
                    className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 py-2 text-center text-[11px] font-black leading-5 !text-white !no-underline transition hover:bg-[#10735b] sm:text-[12px]"
                  >
                    فتح حساب

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-[42px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
                    الرابط غير متاح
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-3 sm:p-4">
        <Link
          href={LINKS.compare}
          className="!flex min-h-[43px] w-full items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 py-2.5 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9] sm:text-[14px]"
        >
          <Scale size={19} />

          مقارنة شركات التداول

          <ArrowLeft size={16} />
        </Link>

        <div className="mt-3 flex items-start gap-2">
          <Info
            size={15}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            عرض تجاري لشركات مختارة، وقد يحصل
            بروكر العرب على مقابل من روابط الإحالة.
            التقييمات المعروضة هي تقييمات عامة
            للشركات، وليست تصنيفاً مستقلاً لجودة
            تنفيذ صفقات الذهب. تختلف المنتجات
            والشروط حسب بلد الإقامة والكيان القانوني
            ونوع الحساب. ينطوي تداول عقود الفروقات
            على مخاطر مرتفعة.
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedGoldArticles() {
  const articles = [
    {
      title:
        "تأثير التضخم الأمريكي على أسعار الذهب",

      href:
        LINKS.inflationGold,

      icon: BarChart3,
    },
    {
      title:
        "العلاقة بين الذهب والدولار الأمريكي",

      href:
        LINKS.goldDollar,

      icon: CircleDollarSign,
    },
    {
      title:
        "تأثير قرارات الفيدرالي على الذهب",

      href:
        LINKS.fedGold,

      icon: Landmark,
    },
    {
      title:
        "توقعات أسعار الذهب 2027",

      href:
        LINKS.goldForecast,

      icon: TrendingUp,
    },
    {
      title:
        "أفضل أوقات تداول الذهب خلال اليوم",

      href:
        LINKS.goldTradingTimes,

      icon: Clock3,
    },
    {
      title:
        "كيفية تداول الذهب للمبتدئين",

      href:
        LINKS.goldBeginners,

      icon: Coins,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader title="دراسات وأدلة مرتبطة بتحليل الذهب">
        <Layers3 size={24} />
      </PanelHeader>

      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {articles.map((article) => {
          const Icon = article.icon;

          return (
            <Link
              key={article.href}
              href={article.href}
              className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:bg-blue-50"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={21} />
              </span>

              <span className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {article.title}
              </span>

              <ArrowLeft
                size={16}
                className="shrink-0 text-[#176ac8]"
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   ARTICLE SOURCES
   NO EXTRA MAIN SECTION
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <PanelHeader
        title="المصادر والبيانات"
        subtitle="المراجع المستخدمة في إعداد الدراسة"
      >
        <Landmark size={23} />
      </PanelHeader>

      <div className="space-y-2.5 p-3 sm:p-4">
        {SOURCES.map((source, index) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline hover:bg-blue-50"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[12px] font-black !text-white">
              0{index + 1}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-6 text-[#176ac8] sm:text-[14px]">
                {source.name}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {source.description}
              </div>

              <div
                dir="ltr"
                className="mt-1 break-words text-right text-[10px] text-slate-500"
              >
                {source.label}
              </div>
            </div>

            <ExternalLink
              size={16}
              className="mt-1 shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>

      <PanelFooter>
        تاريخ إعداد الدراسة: 15 ديسمبر 2026.
        بيانات العوائد اليومية مأخوذة من FRED،
        بينما تستند مناقشة تغير العلاقة منذ 2022
        إلى بحث مجلس الذهب العالمي المنشور
        في يونيو 2025. الأمثلة الافتراضية
        والرسومات والمصفوفة التحليلية من إعداد
        فريق تحرير بروكر العرب.
      </PanelFooter>
    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "ما تأثير ارتفاع عوائد السندات الأمريكية على الذهب؟",

    answer:
      "قد يؤدي ارتفاع عوائد السندات الحقيقية إلى زيادة تكلفة الفرصة البديلة لامتلاك الذهب، مما يضع ضغوطاً على سعره عند ثبات العوامل الأخرى. لكن الذهب قد يرتفع رغم ذلك إذا زاد الطلب الاستثماري أو ارتفعت المخاطر الاقتصادية أو ضعفت العملة الأمريكية.",
  },
  {
    question:
      "هل العلاقة بين الذهب وعوائد السندات الأمريكية عكسية دائماً؟",

    answer:
      "لا. توجد علاقة عكسية اقتصادية محتملة، خصوصاً بين الذهب والعوائد الحقيقية، لكنها تتغير حسب التضخم والدولار والطلب من البنوك المركزية والمخاطر المالية والجيوسياسية.",
  },
  {
    question:
      "أيهما أكثر أهمية للذهب: العائد الاسمي أم الحقيقي؟",

    answer:
      "يعد العائد الحقيقي مؤشراً مهماً لأنه يعكس العائد بعد مراعاة التضخم، وبالتالي يساعد على تقييم تكلفة الفرصة البديلة لامتلاك الذهب. ومع ذلك، يفضل تحليل العائد الاسمي والحقيقي وتوقعات التضخم بصورة مشتركة.",
  },
  {
    question:
      "لماذا ترتفع أسعار الذهب أحياناً مع ارتفاع عوائد السندات؟",

    answer:
      "قد يحدث ذلك عندما ترتفع العوائد بسبب مخاوف التضخم أو الديون الحكومية، أو عندما تدعم مشتريات البنوك المركزية والمخاطر العالمية الطلب على الذهب بدرجة تفوق الأثر السلبي للعوائد المرتفعة.",
  },
  {
    question:
      "ما أهمية عوائد السندات الأمريكية لأجل عشر سنوات للذهب؟",

    answer:
      "تستخدم عوائد سندات الخزانة الأمريكية لأجل عشر سنوات كمرجع مهم لتقييم الأوضاع المالية طويلة الأجل. وتساعد عوائد سندات TIPS للأجل نفسه على متابعة العائد الحقيقي وتقييم جاذبية الذهب مقارنة بالأصول المدرة للدخل.",
  },
  {
    question:
      "ما الفرق بين سعر السند وعائد السند؟",

    answer:
      "سعر السند هو القيمة التي يتداول عندها في السوق، أما العائد فيعبر عن العائد المرتبط بالاستثمار فيه. وبالنسبة إلى سند ثابت الكوبون، يتحرك سعر السند وعائده عادة في اتجاهين متعاكسين عند ثبات العوامل الأخرى.",
  },
  {
    question:
      "هل انخفاض أسعار الفائدة الأمريكية يؤدي دائماً إلى ارتفاع الذهب؟",

    answer:
      "ليس بالضرورة. قد يكون خفض الفائدة متوقعاً ومسعراً مسبقاً، أو قد تتغير عوائد السندات طويلة الأجل والدولار نتيجة عوامل أخرى. تعتمد حركة الذهب على الفرق بين توقعات السوق والقرار الفعلي وتطور العوائد الحقيقية.",
  },
  {
    question:
      "ما هي سندات TIPS الأمريكية؟",

    answer:
      "هي سندات خزانة أمريكية محمية من التضخم، ترتبط قيمتها الأساسية بمؤشر أسعار المستهلك وفق قواعد إصدارها. تستخدم عوائدها السوقية لمتابعة العوائد الحقيقية لأجل محدد، مع مراعاة تأثير السيولة والعوامل السوقية.",
  },
  {
    question:
      "أين يمكن متابعة عوائد السندات الأمريكية؟",

    answer:
      "يمكن متابعة العوائد عبر قاعدة FRED، باستخدام DGS10 للعائد الاسمي لأجل عشر سنوات وDFII10 للعائد الحقيقي للأجل نفسه، إضافة إلى مزودي بيانات الأسواق الذين يعرضون رموزاً مثل US10Y وUS02Y.",
  },
  {
    question:
      "هل يمكن توقع اتجاه الذهب بالاعتماد على عوائد السندات فقط؟",

    answer:
      "لا يمكن الاعتماد على عوائد السندات وحدها لتوقع حركة الذهب بدقة. من المهم تحليل العوائد الحقيقية والدولار وتوقعات التضخم والطلب الاستثماري والمخاطر العالمية مع دراسة حركة السعر، دون اعتبار العلاقة التاريخية ضماناً للنتائج المستقبلية.",
  },
];

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const schema = {
    "@context": "https://schema.org",

    "@type": "FAQPage",

    mainEntity: FAQs.map((faq) => ({
      "@type": "Question",

      name: faq.question,

      acceptedAnswer: {
        "@type": "Answer",

        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(
          schema
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function TreasuryYieldsGoldPage() {
  const brokers =
    await getSelectedBrokers();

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
        <>
          <ArticleStructuredData
            config={ARTICLE_SEO}
          />

          <FAQStructuredData />
        </>
      }
      introduction={
        <>
          <Paragraph>
            تعد عوائد سندات الخزانة الأمريكية
            من أهم المؤشرات الاقتصادية التي
            يراقبها المستثمرون والمتداولون عند
            تحليل أسعار الذهب. فعندما ترتفع
            العوائد الحقيقية، قد تصبح الأصول
            التي توفر دخلاً أكثر جاذبية مقارنة
            بالذهب، بينما قد يساعد انخفاضها
            على تعزيز الطلب على المعدن الأصفر.
          </Paragraph>

          <Paragraph>
            لكن العلاقة بين الذهب وعوائد السندات
            ليست بهذه البساطة دائماً. فقد يرتفع
            الذهب بالتزامن مع ارتفاع العوائد،
            خصوصاً عندما تكون المخاوف الاقتصادية
            أو توقعات التضخم أو مشتريات البنوك
            المركزية أكثر تأثيراً في قرارات
            المستثمرين.
          </Paragraph>

          <Paragraph>
            في هذه الدراسة من بروكر العرب،
            نوضح{" "}
            <Strong>
              تأثير عوائد السندات الأمريكية
              على الذهب
            </Strong>
            ، ونحلل الفرق بين العوائد الاسمية
            والحقيقية، وعلاقة العوائد بالدولار
            الأمريكي والتضخم وقرارات الفيدرالي،
            مع بيانات اقتصادية فعلية وأمثلة
            حسابية وسيناريوهات تساعد على فهم
            تحركات سوق الذهب.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="what-are-treasury-yields"
        eyebrow="سوق السندات الأمريكية"
        title="ما هي عوائد السندات الأمريكية وكيف يتم تحديدها؟"
      >
        <Paragraph>
          سندات الخزانة الأمريكية هي أدوات دين
          تصدرها الحكومة الأمريكية لتمويل
          التزاماتها ونفقاتها. يحصل المستثمر
          الذي يشتري هذه الأدوات على تدفقات
          نقدية وفق شروط الإصدار، إضافة إلى
          استرداد القيمة المستحقة عند حلول
          موعد الاستحقاق.
        </Paragraph>

        <Paragraph>
          يعبر عائد السند عن العائد المرتبط
          بالاستثمار فيه وفق سعره الحالي
          وتدفقاته النقدية ومدته. وتتغير
          العوائد في السوق نتيجة تغير أسعار
          السندات وتوقعات التضخم والنمو
          والسياسة النقدية والعرض والطلب.
        </Paragraph>

        <SubHeading>
          لماذا ترتفع عوائد السندات عندما تنخفض أسعارها؟
        </SubHeading>

        <Paragraph>
          إذا كان السند يدفع كوبوناً سنوياً
          ثابتاً، فإن انخفاض سعره في السوق
          يجعل هذا الكوبون يمثل نسبة أعلى
          من المبلغ الذي يدفعه المستثمر لشرائه.
          والعكس صحيح عند ارتفاع سعر السند.
        </Paragraph>

        <BondPriceYieldExample />

        <Paragraph>
          لذلك، عندما نقرأ خبراً عن ارتفاع
          عوائد سندات الخزانة الأمريكية، لا
          يعني ذلك بالضرورة ارتفاع أسعار
          السندات نفسها. ففي كثير من الحالات
          يكون ارتفاع العائد نتيجة تراجع
          أسعارها أو تغير توقعات المستثمرين
          بشأن الفائدة والتضخم.
        </Paragraph>

        <Note title="الفرق بين العائد والكوبون">
          الكوبون هو الدفعة المحددة وفق شروط
          السند، بينما يتغير العائد السوقي
          مع تغير سعر السند. ولا ينبغي الخلط
          بين عائد السند وسعر الفائدة الرسمي
          الذي يحدده الاحتياطي الفيدرالي.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="why-yields-affect-gold"
        eyebrow="تكلفة الفرصة البديلة"
        title="لماذا تؤثر عوائد السندات الأمريكية على أسعار الذهب؟"
      >
        <Paragraph>
          لا يوفر امتلاك الذهب المادي في حد
          ذاته دخلاً دورياً ثابتاً مثل كوبونات
          بعض السندات. ويعتمد العائد المالي
          للمستثمر في الذهب بصورة رئيسية على
          تغير سعره عند البيع، بعد مراعاة
          تكاليف الاحتفاظ والتخزين والتعاملات.
        </Paragraph>

        <Paragraph>
          عندما تصبح العوائد الحقيقية على
          سندات الخزانة أكثر ارتفاعاً، قد يرى
          بعض المستثمرين أن الاحتفاظ بأصول
          مدرة للدخل أصبح أكثر جاذبية مقارنة
          بامتلاك أصل لا يدفع فائدة دورية.
          ويعرف هذا المفهوم في الاقتصاد باسم
          تكلفة الفرصة البديلة.
        </Paragraph>

        <YieldGoldRelationship />

        <SubHeading>
          مثال مبسط على تكلفة الفرصة البديلة
        </SubHeading>

        <Paragraph>
          نفترض وجود مستثمر يملك 10,000 دولار
          ويقارن بين الاحتفاظ بالذهب واستثمار
          بديل يحقق عائداً سنوياً افتراضياً
          بنسبة 4%.
          في هذا المثال، يوفر الاستثمار البديل
          400 دولار خلال عام قبل الضرائب
          والتكاليف، بينما يحتاج الذهب إلى
          ارتفاع قيمته بالمقدار نفسه حتى
          يحقق عائداً اسمياً مماثلاً قبل تكاليفه.
        </Paragraph>

        <Paragraph>
          لا يعني المثال أن السندات أفضل من
          الذهب في جميع الظروف. فلكل أصل
          خصائص ومخاطر مختلفة، وقد يرغب
          المستثمر في الذهب لأغراض تنويع
          المحفظة أو التحوط من بعض المخاطر
          وليس للحصول على دخل دوري.
        </Paragraph>

        <Paragraph>
          ومن المهم التمييز بين امتلاك الذهب
          المادي وتداول عقود الفروقات على الذهب،
          إذ تختلف آليات التسعير والتكاليف
          والرافعة والمخاطر. ويمكن الاطلاع
          على المقارنة بين{" "}
          <InternalLink href={LINKS.goldPhysical}>
            تداول الذهب وشراء السبائك
          </InternalLink>{" "}
          لمعرفة هذه الاختلافات.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="nominal-vs-real-yields"
        eyebrow="العوائد الحقيقية والتضخم"
        title="ما الفرق بين العوائد الاسمية والعوائد الحقيقية للسندات؟"
      >
        <Paragraph>
          يعد التمييز بين العوائد الاسمية
          والعوائد الحقيقية من أهم الخطوات
          لفهم العلاقة بين السندات الأمريكية
          والذهب. فقد يرتفع العائد الاسمي
          دون أن تتحسن القوة الشرائية للعائد
          الاستثماري إذا ارتفع التضخم المتوقع
          بدرجة أكبر.
        </Paragraph>

        <SubHeading>
          العائد الاسمي Nominal Yield
        </SubHeading>

        <Paragraph>
          هو العائد المعبر عنه بوحدات نقدية
          دون تعديل مباشر للتضخم. وعندما
          يتحدث المتداولون عن عائد سندات
          الخزانة الأمريكية لأجل عشر سنوات،
          فإنهم يقصدون غالباً العائد الاسمي
          المرجعي المعروف بالرمز US10Y.
        </Paragraph>

        <SubHeading>
          العائد الحقيقي Real Yield
        </SubHeading>

        <Paragraph>
          يعبر العائد الحقيقي عن العائد بعد
          مراعاة أثر التضخم على القوة الشرائية.
          ويمكن تقدير العائد الحقيقي المتوقع
          بصورة مبسطة بطرح التضخم المتوقع
          من العائد الاسمي للفترة المقابلة.
        </Paragraph>

        <RealYieldFormula />

        <RealYieldScenarioTable />

        <Paragraph>
          نلاحظ في السيناريو الثاني أن
          العائد الاسمي ارتفع من 4.5% إلى 5%،
          لكن التضخم المتوقع ارتفع من 3%
          إلى 4%. ونتيجة لذلك، انخفض
          العائد الحقيقي التقريبي من 1.5%
          إلى 1%.
        </Paragraph>

        <Paragraph>
          في المقابل، قد ينخفض العائد الاسمي
          بينما يرتفع العائد الحقيقي إذا
          تراجعت توقعات التضخم بدرجة أكبر.
          وهذا يفسر لماذا لا تكون حركة
          الذهب منسجمة دائماً مع الاتجاه
          الظاهر للعوائد الاسمية.
        </Paragraph>

        <SubHeading>
          ما أهمية سندات TIPS عند تحليل الذهب؟
        </SubHeading>

        <Paragraph>
          سندات الخزانة الأمريكية المحمية
          من التضخم، والمعروفة باسم TIPS،
          هي أدوات دين ترتبط قيمتها الأساسية
          بتغير مؤشر أسعار المستهلك وفق
          شروط إصدارها.
          وتستخدم عوائدها السوقية لمتابعة
          العوائد الحقيقية لآجال مختلفة.
        </Paragraph>

        <Paragraph>
          يمكن متابعة العائد الحقيقي لأجل
          عشر سنوات من خلال السلسلة DFII10
          في قاعدة FRED. وتوفر هذه السلسلة
          مقياساً سوقياً مفيداً بدلاً من
          طرح معدل التضخم السنوي الحالي
          من عائد سند يمتد لعشر سنوات.
        </Paragraph>

        <Note title="التضخم التعادلي ليس توقعاً مضموناً للتضخم">
          يمثل الفرق بين العائد الاسمي وعائد
          سندات TIPS للأجل نفسه تعويض التضخم
          المسعر في السوق. ويتأثر هذا الفرق
          أيضاً بعلاوات مخاطر التضخم والسيولة،
          ولذلك لا يعد تنبؤاً مؤكداً بالتضخم
          المستقبلي.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="treasury-maturities"
        eyebrow="آجال سندات الخزانة"
        title="أيهما أكثر تأثيراً على الذهب: سندات عامين أم 10 سنوات أم 30 سنة؟"
      >
        <Paragraph>
          تصدر الحكومة الأمريكية أدوات دين
          بآجال استحقاق مختلفة، ولا تعكس
          جميع العوائد المعلومات الاقتصادية
          نفسها. فالعائد قصير الأجل قد
          يتأثر بدرجة أكبر بتوقعات السياسة
          النقدية القريبة، بينما تتأثر العوائد
          طويلة الأجل بعوامل إضافية تشمل
          التضخم والنمو وعلاوة الأجل.
        </Paragraph>

        <TreasuryMaturityCards />

        <SubHeading>
          لماذا يركز متداولو الذهب على عائد عشر سنوات؟
        </SubHeading>

        <Paragraph>
          يمثل عائد سندات الخزانة لأجل
          عشر سنوات مرجعاً واسع الاستخدام
          في الأسواق المالية. ويساعد
          العائد الحقيقي للأجل نفسه على
          تقييم تكلفة الفرصة البديلة لامتلاك
          الذهب من منظور متوسط وطويل الأجل.
        </Paragraph>

        <Paragraph>
          لكن ذلك لا يعني أن هذا العائد
          هو المؤشر الأكثر تأثيراً في كل
          جلسة تداول. فعند صدور بيانات
          مفاجئة أو تغير توقعات قرارات
          الفيدرالي، قد تصبح عوائد السندات
          قصيرة الأجل أكثر أهمية في تفسير
          تحركات السوق الفورية.
        </Paragraph>

        <SubHeading>
          ماذا يخبرنا منحنى العائد؟
        </SubHeading>

        <Paragraph>
          يمكن أن يقدم الفرق بين عائد
          عشر سنوات وعائد عامين معلومات
          إضافية حول توقعات النمو والفائدة.
          فعندما يتغير شكل منحنى العائد،
          قد يعكس ذلك إعادة تسعير للتوقعات
          الاقتصادية أو علاوات المخاطر.
        </Paragraph>

        <Paragraph>
          مع ذلك، لا يكفي معرفة أن منحنى
          العائد أصبح أكثر انحداراً أو
          انعكاساً لتحديد اتجاه الذهب.
          يجب دراسة ما إذا كان التغير ناتجاً
          عن ارتفاع العوائد الطويلة أو
          انخفاض العوائد القصيرة، لأن
          الدلالة الاقتصادية قد تختلف.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="gold-dollar-yields"
        eyebrow="الدولار والذهب والسندات"
        title="العلاقة بين عوائد السندات الأمريكية والدولار وأسعار الذهب"
      >
        <Paragraph>
          لا تعمل عوائد السندات الأمريكية
          بمعزل عن سوق العملات. فقد تدعم
          العوائد المرتفعة جاذبية بعض
          الأصول المقومة بالدولار، خصوصاً
          إذا ارتفع العائد النسبي عليها
          مقارنة بأصول مماثلة في اقتصادات
          أخرى.
        </Paragraph>

        <Paragraph>
          وقد يؤدي ذلك إلى زيادة الطلب
          على الدولار الأمريكي، مما يشكل
          قناة إضافية للتأثير في الذهب
          الذي يسعر عالمياً بالدولار.
          لكن قوة الدولار تعتمد أيضاً على
          المخاطر العالمية والسياسات النقدية
          في الاقتصادات الأخرى وتدفقات
          رؤوس الأموال.
        </Paragraph>

        <GoldDollarYieldDiagram />

        <Paragraph>
          عندما يرتفع الدولار بالتزامن
          مع ارتفاع العوائد الحقيقية،
          قد يتعرض الذهب لضغوط من عاملين
          اقتصاديين مختلفين. الأول يتعلق
          بتكلفة الفرصة البديلة، والثاني
          يتعلق بتغير تكلفة شراء الذهب
          بالنسبة لحائزي العملات الأخرى.
        </Paragraph>

        <Paragraph>
          أما إذا ارتفعت العوائد بينما
          انخفض الدولار، فإن التفسير
          يصبح أكثر تعقيداً. فقد يشير
          ذلك إلى أن ارتفاع العوائد
          يعكس مخاطر مالية أو تغيراً
          في الطلب على السندات، وليس
          مجرد زيادة توقعات النمو والفائدة.
        </Paragraph>

        <Paragraph>
          ويمكن التوسع في هذه القناة
          من خلال دراسة بروكر العرب حول{" "}
          <InternalLink href={LINKS.goldDollar}>
            العلاقة بين الذهب والدولار الأمريكي
            وتأثير مؤشر DXY
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="rising-falling-yields"
        eyebrow="اتجاه العوائد"
        title="ماذا يحدث للذهب عند ارتفاع أو انخفاض عوائد السندات الأمريكية؟"
      >
        <Paragraph>
          يعتمد تأثير تغير العوائد على
          السبب الذي يقف وراء هذا التغير.
          فارتفاع العوائد بسبب توقعات نمو
          قوي وسياسة نقدية متشددة قد
          يختلف في تأثيره على الذهب عن
          ارتفاع العوائد بسبب ضعف الطلب
          على الدين الحكومي.
        </Paragraph>

        <YieldDirectionCards />

        <SubHeading>
          متى يكون ارتفاع العوائد عاملاً سلبياً للذهب؟
        </SubHeading>

        <Paragraph>
          تزداد احتمالية تعرض الذهب
          للضغوط عندما يرتفع العائد الحقيقي
          نتيجة تراجع التضخم المتوقع أو
          زيادة توقعات الفائدة، خصوصاً
          إذا تزامن ذلك مع ارتفاع الدولار
          وانخفاض الطلب على الملاذات الآمنة.
        </Paragraph>

        <SubHeading>
          متى يكون انخفاض العوائد عاملاً داعماً للذهب؟
        </SubHeading>

        <Paragraph>
          قد يستفيد الذهب من انخفاض
          العوائد الحقيقية إذا أدى هذا
          الانخفاض إلى تراجع جاذبية
          الاحتفاظ بالأصول المدرة للدخل،
          بالتزامن مع ضعف الدولار أو
          زيادة الطلب الاستثماري على الذهب.
        </Paragraph>

        <WarningBox title="اتجاه العوائد وحده لا يكفي لتفسير الذهب">
          يمكن أن ينخفض الذهب مع انخفاض
          العوائد خلال فترات بيع الأصول
          للحصول على السيولة، كما يمكن
          أن يرتفع رغم ارتفاع العوائد
          عندما تهيمن عوامل طلب أو مخاطر
          أخرى. لذلك يجب تحديد سبب حركة
          العائد قبل استنتاج أثرها المحتمل.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="gold-rising-with-yields"
        eyebrow="تغير العلاقة التقليدية"
        title="لماذا يرتفع الذهب أحياناً رغم ارتفاع عوائد السندات الأمريكية؟"
      >
        <Paragraph>
          ربما تكون هذه النقطة الأكثر
          أهمية عند تحليل سوق الذهب.
          فالعلاقة التقليدية بين الذهب
          والعوائد الحقيقية تستند إلى
          منطق اقتصادي واضح، لكنها ليست
          العامل الوحيد الذي يحدد سعر
          المعدن الأصفر.
        </Paragraph>

        <Paragraph>
          أوضح بحث لمجلس الذهب العالمي
          في يونيو 2025 أن التأثير
          العكسي للعوائد الحقيقية أصبح
          يتوازن بدرجة أكبر مع عوامل
          أخرى منذ عام 2022، من أبرزها
          الطلب الرسمي على الذهب
          والمخاوف الاقتصادية والمالية.
        </Paragraph>

        <GoldResilienceFactors />

        <SubHeading>
          كيف يمكن أن تؤدي مخاوف الديون الأمريكية إلى ارتفاع الذهب والعوائد معاً؟
        </SubHeading>

        <Paragraph>
          قد يطالب المستثمرون بعائد
          أعلى مقابل الاحتفاظ بسندات
          طويلة الأجل عندما تزداد
          المخاوف المرتبطة بعرض الدين
          أو الاستدامة المالية أو
          علاوة المخاطر.
        </Paragraph>

        <Paragraph>
          وفي الوقت نفسه، قد يزداد
          الطلب على الذهب باعتباره
          أصلاً مادياً لا يمثل التزاماً
          مباشراً على حكومة أو شركة
          عند امتلاكه بصورة مباشرة.
          وهكذا قد يرتفع الذهب وعوائد
          السندات بالتزامن.
        </Paragraph>

        <Paragraph>
          لا يعني هذا أن ارتفاع الدين
          الحكومي يؤدي بالضرورة إلى
          ارتفاع الذهب، أو أن أزمة
          مالية أصبحت وشيكة.
          المقصود أن دوافع ارتفاع
          العوائد قد تكون مختلفة عن
          دوافع التشديد النقدي التقليدية.
        </Paragraph>

        <Note title="السؤال الأهم ليس هل ارتفعت العوائد، بل لماذا ارتفعت؟">
          قد تكون حركة العائد نفسها
          ناتجة عن تغير توقعات الفائدة
          أو التضخم أو علاوة الأجل أو
          المخاوف المالية. ولكل سبب
          دلالة مختلفة على الذهب.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="inflation-fed-yields"
        eyebrow="التضخم والسياسة النقدية"
        title="كيف يؤثر التضخم وقرارات الفيدرالي على عوائد السندات والذهب؟"
      >
        <Paragraph>
          يتأثر سوق السندات بتوقعات
          المستثمرين بشأن المسار المستقبلي
          للفائدة الأمريكية. وعندما تصدر
          بيانات اقتصادية جديدة، تعيد
          الأسواق تقييم هذه التوقعات،
          وقد تنعكس عملية إعادة التسعير
          على الدولار والذهب.
        </Paragraph>

        <EconomicImpactTable />

        <SubHeading>
          لماذا قد ينخفض الذهب بعد خفض الفائدة؟
        </SubHeading>

        <Paragraph>
          تتحرك الأسواق بناءً على التوقعات
          قبل صدور القرار الفعلي. فإذا
          كان خفض الفائدة متوقعاً بدرجة
          كبيرة، فقد يكون جزء كبير من
          تأثيره قد انعكس مسبقاً في
          أسعار الذهب والسندات.
        </Paragraph>

        <Paragraph>
          وقد يخفض الفيدرالي الفائدة،
          لكن يشير في الوقت نفسه إلى
          أن الخفض المستقبلي سيكون أقل
          مما توقعه المستثمرون.
          في هذه الحالة قد ترتفع بعض
          العوائد السوقية أو يقوى الدولار،
          رغم انخفاض الفائدة الرسمية.
        </Paragraph>

        <Paragraph>
          لذلك من المهم متابعة البيان
          المصاحب للقرار والتوقعات
          الاقتصادية والمؤتمر الصحفي،
          وليس الاكتفاء بقراءة مقدار
          الرفع أو الخفض.
        </Paragraph>

        <Paragraph>
          ويمكن الرجوع إلى{" "}
          <InternalLink href={LINKS.interestRates}>
            صفحة أسعار الفائدة للبنوك المركزية
          </InternalLink>{" "}
          ومراجعة دراسة{" "}
          <InternalLink href={LINKS.fedGold}>
            تأثير قرارات الفيدرالي الأمريكي
            على أسعار الذهب
          </InternalLink>{" "}
          لفهم استجابة المعدن للأحداث
          النقدية بصورة أوسع.
        </Paragraph>

        <Paragraph>
          كما يساعد فهم{" "}
          <InternalLink href={LINKS.inflationGold}>
            تأثير التضخم الأمريكي على الذهب
          </InternalLink>{" "}
          على التمييز بين التضخم بوصفه
          عاملاً يدعم الطلب على التحوط،
          وبين استجابة السياسة النقدية
          التي قد ترفع العوائد الحقيقية.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="historical-analysis"
        eyebrow="الدراسة التاريخية والبيانات"
        title="دراسة العلاقة التاريخية بين الذهب وعوائد السندات الأمريكية"
      >
        <Paragraph>
          مرت الأسواق المالية خلال السنوات
          الماضية بمراحل اقتصادية مختلفة،
          شملت التيسير النقدي والتضخم
          والتشديد النقدي وارتفاع المخاوف
          المرتبطة بالنمو والديون الحكومية.
        </Paragraph>

        <Paragraph>
          وتساعد مقارنة هذه المراحل على
          فهم سبب تغير أهمية العوائد في
          تفسير حركة الذهب من فترة إلى
          أخرى، بدلاً من افتراض ثبات
          العلاقة الإحصائية عبر الزمن.
        </Paragraph>

        <HistoricalAnalysis />

        <SubHeading>
          ماذا تخبرنا عوائد السندات الأمريكية في ديسمبر 2026؟
        </SubHeading>

        <Paragraph>
          تظهر بيانات الاحتياطي الفيدرالي
          المنشورة عبر قاعدة FRED لجلسة
          14 ديسمبر 2026 أن العائد الاسمي
          لسندات الخزانة لأجل عشر سنوات
          بلغ 4.86%، بينما بلغ العائد
          الحقيقي لسندات الأجل نفسه 2.78%.
        </Paragraph>

        <CurrentYieldSnapshot />

        <TreasuryYieldsChart />

        <SubHeading>
          قراءة بروكر العرب للبيانات
        </SubHeading>

        <Paragraph>
          خلال الفترة من 8 إلى 14 ديسمبر
          2026، انخفض العائد الاسمي لأجل
          عشر سنوات من 5.01% إلى 4.86%،
          أي بمقدار 15 نقطة أساس.
          وفي الفترة نفسها انخفض العائد
          الحقيقي من 2.88% إلى 2.78%،
          أي بمقدار 10 نقاط أساس.
        </Paragraph>

        <Paragraph>
          أما الفرق بين العائد الاسمي
          والحقيقي، فقد تراجع من 2.13%
          إلى 2.08%، بمقدار خمس نقاط
          أساس. وتشير هذه الحسابات إلى
          أن حركة العائد الاسمي لم تكن
          ناتجة عن تغير العائد الحقيقي
          وحده.
        </Paragraph>

        <Paragraph>
          من منظور تكلفة الفرصة البديلة،
          قد يمثل تراجع العائد الحقيقي
          عاملاً مساعداً للذهب، إذا بقيت
          العوامل الأخرى ثابتة. إلا أن
          هذه البيانات وحدها لا تثبت
          ارتفاع الذهب خلال الفترة نفسها،
          لأنها لا تتضمن سلسلة أسعار
          الذهب والدولار المقابلة.
        </Paragraph>

        <Note title="منهجية الدراسة وحدودها">
          تعرض الدراسة بيانات العوائد
          اليومية الفعلية وحسابات التغير
          خلال خمس جلسات، بالإضافة إلى
          قراءة تاريخية نوعية.
          لم يتم احتساب معامل ارتباط
          إحصائي بين الذهب والعوائد في
          هذه الدراسة، ولا ينبغي تفسير
          الرسومات على أنها اختبار
          لقدرة العوائد على توقع أسعار الذهب.
        </Note>

        <GoldBrokersBanner />
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="gold-economic-scenarios"
        eyebrow="مصفوفة التحليل الأساسي"
        title="6 سيناريوهات اقتصادية وتأثيرها المحتمل على أسعار الذهب"
      >
        <Paragraph>
          لفهم حركة الذهب بصورة عملية،
          يمكن الجمع بين اتجاه العوائد
          الحقيقية واتجاه الدولار وطبيعة
          الظروف الاقتصادية، بدلاً من
          تحليل كل مؤشر بمعزل عن الآخر.
        </Paragraph>

        <Paragraph>
          أعد فريق بروكر العرب المصفوفة
          التالية لتوضيح كيفية تفاعل
          المتغيرات الاقتصادية الرئيسية
          في ست بيئات سوقية مختلفة.
        </Paragraph>

        <EconomicScenarioMatrix />

        <SubHeading>
          مثال عملي: ارتفاع التضخم مع ارتفاع العوائد
        </SubHeading>

        <Paragraph>
          نفترض صدور بيانات تضخم أمريكية
          أعلى من توقعات السوق، مما أدى
          إلى ارتفاع العائد الاسمي لأجل
          عشر سنوات من 4.5% إلى 4.7%.
        </Paragraph>

        <Paragraph>
          إذا ارتفع معدل التضخم التعادلي
          من 2.3% إلى 2.6%، فإن العائد
          الحقيقي المحسوب ينخفض من 2.2%
          إلى 2.1%. ورغم ارتفاع العائد
          الاسمي بمقدار 20 نقطة أساس،
          يكون العائد الحقيقي قد تراجع
          بمقدار 10 نقاط أساس.
        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
          <PanelHeader
            title="مثال على تعارض العائد الاسمي والحقيقي"
            subtitle="أرقام افتراضية للتوضيح"
          >
            <Calculator size={24} />
          </PanelHeader>

          <div className="p-3 sm:p-4">
            <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
              <thead>
                <tr className="bg-[#edf3f9]">
                  {[
                    "المؤشر",
                    "قبل البيانات",
                    "بعد البيانات",
                    "التغير",
                  ].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="px-1 py-3 text-center text-[10px] font-black leading-5 text-[#102747] sm:text-[12px]"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {[
                  {
                    label: "العائد الاسمي",
                    before: "4.50%",
                    after: "4.70%",
                    change: "+20 bps",
                    color: "text-[#176ac8]",
                  },
                  {
                    label: "التضخم التعادلي",
                    before: "2.30%",
                    after: "2.60%",
                    change: "+30 bps",
                    color: "text-amber-700",
                  },
                  {
                    label: "العائد الحقيقي",
                    before: "2.20%",
                    after: "2.10%",
                    change: "-10 bps",
                    color: "text-[#14876b]",
                  },
                ].map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-slate-200"
                  >
                    <td className="px-1 py-3 text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                      {row.label}
                    </td>

                    <td
                      dir="ltr"
                      className="px-1 py-3 text-center text-[12px] font-bold text-[#102747] sm:text-[14px]"
                    >
                      {row.before}
                    </td>

                    <td
                      dir="ltr"
                      className="px-1 py-3 text-center text-[12px] font-bold text-[#102747] sm:text-[14px]"
                    >
                      {row.after}
                    </td>

                    <td
                      dir="ltr"
                      className={`px-1 py-3 text-center text-[11px] font-black sm:text-[13px] ${row.color}`}
                    >
                      {row.change}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-[12px] font-bold leading-7 text-emerald-900">
              النتيجة: ارتفاع العائد الاسمي
              لا يعني ارتفاع تكلفة الفرصة
              البديلة الحقيقية للذهب في
              هذا المثال.
            </div>
          </div>
        </div>

        <Paragraph>
          يوضح هذا المثال لماذا يحتاج
          متداول الذهب إلى مراقبة العوائد
          الحقيقية وتوقعات التضخم معاً.
          فالاعتماد على العائد الاسمي
          فقط قد يؤدي إلى تفسير ناقص
          أو معاكس لما يحدث في الأسواق.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 11
      ================================================= */}

      <ArticleSection
        id="monitoring-treasury-yields"
        eyebrow="المتابعة العملية للأسواق"
        title="كيف تتابع عوائد السندات الأمريكية وتحلل حركة الذهب؟"
      >
        <Paragraph>
          يمكن بناء إطار متكامل لمتابعة
          الذهب من خلال مجموعة محدودة
          من المؤشرات الاقتصادية والسوقية.
          ولا يتطلب ذلك متابعة عشرات
          البيانات في وقت واحد، وإنما
          التركيز على المتغيرات التي
          تساعد على تفسير الحركة السعرية.
        </Paragraph>

        <GoldMonitoringIndicators />

        <SubHeading>
          كيف تفسر تحركات الذهب بعد صدور الأخبار؟
        </SubHeading>

        <Paragraph>
          قبل صدور البيانات الاقتصادية،
          قد تكون الأسواق قد بنت توقعاتها
          حول النتيجة المحتملة.
          وعند الإعلان، يصبح الفرق
          بين الرقم الفعلي والمتوقع،
          بالإضافة إلى تفاصيل التقرير،
          أكثر أهمية من قراءة الرقم
          بصورة منفردة.
        </Paragraph>

        <GoldAnalysisWorkflow />

        <Paragraph>
          إذا تحركت العوائد الحقيقية
          والدولار في اتجاه من المفترض
          نظرياً أن يضغط على الذهب،
          لكن الذهب استمر في الارتفاع،
          فقد تكون هناك عوامل طلب أو
          مخاطر أو تدفقات استثمارية
          أخرى أكثر أهمية في تلك الفترة.
        </Paragraph>

        <SubHeading>
          أهمية اختيار الإطار الزمني المناسب
        </SubHeading>

        <Paragraph>
          قد تختلف العلاقة بين الذهب
          والعوائد خلال دقائق من صدور
          خبر اقتصادي عن العلاقة التي
          تظهر على مدى عدة أشهر.
          كما أن بيانات FRED اليومية
          لا تمثل بالضرورة حركة العوائد
          اللحظية وقت تنفيذ الصفقة.
        </Paragraph>

        <Paragraph>
          عند إجراء مقارنة تاريخية،
          من المهم توحيد توقيت البيانات
          والإطار الزمني ومراعاة العطلات
          وفترات توقف التداول. ويمكن
          أن يؤدي اختلاف توقيت تسجيل
          الأسعار والعوائد إلى استنتاجات
          غير دقيقة.
        </Paragraph>

        <MarketToolsCTA />

        <Paragraph>
          كما يمكن مراجعة دراسة{" "}
          <InternalLink href={LINKS.goldTradingTimes}>
            أفضل أوقات تداول الذهب خلال اليوم
          </InternalLink>{" "}
          للتعرف على اختلاف مستويات
          النشاط والتقلب بين جلسات
          التداول العالمية.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 12
      ================================================= */}

      <ArticleSection
        id="gold-trading-brokers"
        eyebrow="شركات تداول الذهب"
        title="مقارنة شركات تداول الذهب خلال فترات تغير عوائد السندات"
      >
        <Paragraph>
          يهتم كثير من متداولي الذهب
          بمتابعة الأخبار الاقتصادية
          والعوائد الأمريكية، لكن فهم
          التحليل الأساسي لا يلغي
          أهمية شروط التداول وتكاليف
          تنفيذ الصفقات.
        </Paragraph>

        <Paragraph>
          خلال الفترات التي تتسم بارتفاع
          التقلبات، قد تتغير فروق الأسعار
          والسيولة وسرعة التنفيذ ومتطلبات
          الهامش لدى بعض الوسطاء. ولهذا
          يجب مراجعة خصائص الحساب
          والكيان القانوني المسؤول عنه،
          بدلاً من الاعتماد على السبريد
          المعلن وحده.
        </Paragraph>

        <div className="!my-5 grid grid-cols-2 gap-2.5 sm:gap-3">
          {[
            {
              title: "فروق أسعار الذهب",
              text:
                "راجع السبريد والعمولات وتكاليف التنفيذ الفعلية.",
              icon: Scale,
            },
            {
              title: "الهامش والرافعة المالية",
              text:
                "تحقق من حجم العقود ومتطلبات الهامش والرافعة المتاحة.",
              icon: Layers3,
            },
            {
              title: "تنفيذ الصفقات",
              text:
                "راجع شروط التنفيذ والانزلاق السعري خلال التقلبات.",
              icon: Activity,
            },
            {
              title: "التراخيص وحماية العملاء",
              text:
                "تحقق من الكيان القانوني والقواعد المطبقة على حسابك.",
              icon: ShieldCheck,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="min-w-0 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
              >
                <Icon
                  size={23}
                  className="mb-2 text-[#176ac8]"
                />

                <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                  {item.text}
                </div>
              </div>
            );
          })}
        </div>

        <FeaturedGoldBrokers
          brokers={brokers}
        />

        <Paragraph>
          يمكن الاطلاع على التقييمات
          التفصيلية للشركات المدرجة،
          واستخدام أداة{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات شركات التداول
          </InternalLink>{" "}
          ودليل{" "}
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>{" "}
          لمراجعة المعلومات المتعلقة
          بالحسابات والجهات الرقابية.
        </Paragraph>

        <Paragraph>
          ويجب الانتباه إلى أن حركة
          الذهب السريعة عند صدور الأخبار
          قد تؤثر بصورة كبيرة على الحسابات
          ذات التعرض المرتفع للسوق.
          ويمكن مراجعة دليل{" "}
          <InternalLink href={LINKS.leverageRisk}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>{" "}
          لفهم العلاقة بين حجم الصفقة
          ورأس المال والخسائر المحتملة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 13
      ================================================= */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة الدراسة"
        title="خلاصة بروكر العرب حول تأثير عوائد السندات الأمريكية على الذهب"
      >
        <Paragraph>
          تمثل عوائد السندات الأمريكية
          عنصراً أساسياً في تحليل أسعار
          الذهب، لكنها ليست مؤشراً
          مستقلاً يمكن استخدامه لتحديد
          الاتجاه المستقبلي للمعدن الأصفر.
          وتكتسب العوائد الحقيقية أهمية
          خاصة لأنها تساعد على تقييم
          العائد بعد مراعاة التضخم.
        </Paragraph>

        <Paragraph>
          ويرى فريق تحرير بروكر العرب
          أن فهم الأسباب الاقتصادية
          التي تدفع العوائد إلى الارتفاع
          أو الانخفاض أكثر أهمية من
          الاعتماد على اتجاهها وحده.
          فقد يختلف أثر ارتفاع العوائد
          بسبب السياسة النقدية عن أثر
          ارتفاعها بسبب مخاوف الديون
          أو تغير علاوات المخاطر.
        </Paragraph>

        <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
          <PanelHeader title="أهم نتائج الدراسة">
            <CheckCircle2 size={25} />
          </PanelHeader>

          <div className="space-y-3 p-3.5 sm:p-5">
            {[
              "قد يشكل ارتفاع العوائد الحقيقية ضغطاً على الذهب بسبب زيادة تكلفة الفرصة البديلة.",
              "ارتفاع العوائد الاسمية لا يعني بالضرورة ارتفاع العوائد الحقيقية.",
              "يمكن أن يتزامن ارتفاع الذهب مع ارتفاع العوائد نتيجة المخاطر المالية أو الطلب الاستثماري.",
              "يعد عائد سندات الخزانة الحقيقي لأجل عشر سنوات من المؤشرات المهمة لتحليل الذهب.",
              "قد تكون حركة الدولار وتوقعات الفيدرالي أكثر تأثيراً خلال بعض الفترات.",
              "التحليل المتكامل يجب أن يراعي سبب حركة العوائد والإطار الزمني وعوامل الطلب الأخرى.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-lg bg-[#f3f7fb] p-3"
              >
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-[#14876b]"
                />

                <div className="text-[12px] font-bold leading-7 text-[#102747] sm:text-[13px]">
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>

        <Paragraph>
          وتبقى القيمة الحقيقية لمتابعة
          العوائد الأمريكية في قدرتها
          على مساعدة المتداول والمستثمر
          على فهم البيئة الاقتصادية،
          وليس في تقديم إشارات مضمونة
          حول حركة سعر الذهب المستقبلية.
        </Paragraph>

        <RelatedGoldArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 14
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول عوائد السندات الأمريكية وأسعار الذهب"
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

        <ArticleSources />

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <AlertTriangle
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px] sm:leading-7">
            <strong>
              تنويه المخاطر:
            </strong>{" "}

            المحتوى الوارد في هذه الدراسة
            لأغراض تعليمية وتحليلية، ولا
            يمثل توصية بشراء الذهب أو
            بيعه أو فتح صفقات تداول.
            لا تضمن العلاقات التاريخية
            تكرار النتائج مستقبلاً، وينطوي
            تداول الذهب باستخدام عقود
            الفروقات والرافعة المالية
            على مخاطر قد تؤدي إلى خسارة
            رأس المال.
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */