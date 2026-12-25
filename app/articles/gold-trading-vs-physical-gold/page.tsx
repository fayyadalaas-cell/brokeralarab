
import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Coins,
  ChartCandlestick,
  TrendingUp,
  TrendingDown,
  Scale,
  Wallet,
  ShieldCheck,
  Calculator,
  Clock3,
  Landmark,
  ArrowLeft,
  ArrowLeftRight,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  Layers3,
  LockKeyhole,
  Globe2,
  BarChart3,
  Info,
  Star,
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
   ARABIC ARTICLE — GOLD TRADING VS PHYSICAL GOLD
========================================================= */

export const revalidate = 3600;

const SLUG = "gold-trading-vs-physical-gold";

const HERO_IMAGE =
  "/articles/gold-trading-vs-physical-gold.webp";

const CATEGORY = "تعلم التداول";

const CATEGORY_HREF = "/learn-trading";

const ARTICLE = {
  title:
    "تداول الذهب أم شراء السبائك: أيهما أفضل للاستثمار؟",

  seoTitle:
    "تداول الذهب أم شراء السبائك: أيهما أفضل؟",

  shortTitle:
    "تداول الذهب أم شراء السبائك؟",

  titleMain:
    "تداول الذهب أم شراء السبائك:",

  titleHighlight:
    "أيهما أفضل للاستثمار؟",

  description:
    "قارن بين تداول الذهب وشراء السبائك من حيث الأرباح والخسائر والتكاليف والرافعة المالية والمخاطر، وتعرف على الطريقة المناسبة للاستثمار أو المضاربة في الذهب.",

  subcategory: CATEGORY,

  articleType:
    "دليل استثماري ومقارنة مالية",

  breadcrumb:
    "تداول الذهب أم شراء السبائك",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-14",

  modified:
    "2026-12-14",

  heroAlt:
    "مقارنة بين شراء سبائك الذهب الفعلية والاستثمار في الذهب وتداول الذهب XAUUSD عبر منصات التداول",

  heroCaption:
    "مقارنة تعليمية بين امتلاك الذهب الفعلي والتعرض لتحركات أسعاره عبر عقود الفروقات، مع توضيح التكاليف والمخاطر.",
};

/* =========================================================
   VERIFIED INTERNAL LINKS
========================================================= */

const LINKS = {
  goldBrokers:
    "/best-brokers/gold",

  commodities:
    "/best-brokers/commodities",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  goldProfit:
    "/articles/gold-trading-profit-loss-calculation",

  goldForecast:
    "/articles/gold-price-forecast-2027",

  goldTradingTime:
    "/articles/best-time-to-trade-gold",

  goldInflation:
    "/articles/us-inflation-impact-on-gold",

  goldInterestRates:
    "/articles/gold-reaction-fed-decisions",

  margin:
    "/tools/margin-calculator",

  leverage:
    "/tools/leverage-calculator",

  pip:
    "/tools/pip-calculator",

  risk:
    "/tools/risk-calculator",

  lotSize:
    "/tools/lot-size-calculator",

  economicCalendar:
    "/tools/economic-calendar",

  interestRates:
    "/interest-rates",

  compare:
    "/compare",

  licenses:
    "/licenses",

  verifyLicense:
    "/articles/how-to-verify-forex-broker-license",

  saudi:
    "/best-brokers/saudi-arabia",

  uae:
    "/best-brokers/uae",

  kuwait:
    "/best-brokers/kuwait",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "World Gold Council — طرق الاستثمار في الذهب",

    url:
      "https://www.gold.org/goldhub/how-to-invest",
  },
  {
    title:
      "Financial Conduct Authority (FCA) — عقود الفروقات ومخاطر التداول بالرافعة المالية",

    url:
      "https://www.fca.org.uk/firms/contract-for-differences",
  },
];

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const ARTICLE_KEYWORDS = [
  "تداول الذهب أم شراء السبائك",
  "شراء الذهب أم تداول الذهب",
  "الاستثمار في سبائك الذهب",
  "الفرق بين تداول الذهب والذهب الفعلي",
  "أيهما أفضل تداول الذهب أم شراؤه",
  "شراء سبائك الذهب للاستثمار",
  "تداول الذهب عبر الإنترنت",
  "تداول الذهب XAUUSD",
  "عقود فروقات الذهب",
  "مخاطر تداول الذهب",
  "مميزات وعيوب سبائك الذهب",
  "الاستثمار طويل الأجل في الذهب",
  "المضاربة على الذهب",
  "تكاليف شراء سبائك الذهب",
  "الرافعة المالية في تداول الذهب",
  "حساب أرباح تداول الذهب",
  "شراء الذهب في السعودية",
  "شراء الذهب في الإمارات",
  "شراء الذهب في الكويت",
  "أفضل شركات تداول الذهب",
  "صناديق الاستثمار في الذهب",
  "الفرق بين السبائك وصناديق الذهب",
];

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
    "الذهب",
    "سبائك الذهب",
    "تداول الذهب",
    "XAUUSD",
    "الاستثمار",
    "عقود الفروقات",
    "الرافعة المالية",
    "إدارة المخاطر",
  ],

  keywords: ARTICLE_KEYWORDS,

  about: [
    {
      "@type": "Thing",
      name: "Gold",
    },
    {
      "@type": "Thing",
      name: "Physical Gold",
    },
    {
      "@type": "Thing",
      name: "Gold Bullion",
    },
    {
      "@type": "Thing",
      name: "Gold Trading",
    },
    {
      "@type": "Thing",
      name: "XAU/USD",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "Financial Leverage",
    },
    {
      "@type": "Thing",
      name: "Gold Exchange Traded Funds",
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
    id: "gold-trading-vs-buying",
    label: "الفرق بين تداول الذهب وشراء السبائك",
  },
  {
    id: "physical-gold-investment",
    label: "كيف يعمل الاستثمار في سبائك الذهب؟",
  },
  {
    id: "gold-cfd-trading",
    label: "كيف يعمل تداول الذهب XAUUSD؟",
  },
  {
    id: "gold-comparison",
    label: "مقارنة شاملة بين التداول والسبائك",
  },
  {
    id: "profit-loss-comparison",
    label: "مقارنة الأرباح والخسائر بالأرقام",
  },
  {
    id: "gold-leverage",
    label: "تأثير الرافعة المالية والهامش",
  },
  {
    id: "gold-investment-costs",
    label: "مقارنة تكاليف الاستثمار والتداول",
  },
  {
    id: "long-term-gold-investment",
    label: "الاستثمار طويل الأجل في الذهب",
  },
  {
    id: "short-term-gold-trading",
    label: "المضاربة قصيرة الأجل على الذهب",
  },
  {
    id: "gold-bars-jewelry-etf",
    label: "السبائك والمجوهرات وصناديق الذهب",
  },
  {
    id: "gold-gcc",
    label: "شراء الذهب وتداوله في دول الخليج",
  },
  {
    id: "gold-trading-brokers",
    label: "شركات تداول الذهب",
  },
  {
    id: "choose-gold-investment",
    label: "كيف تختار الطريقة المناسبة؟",
  },
  {
    id: "conclusion",
    label: "الخلاصة",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "sources",
    label: "المصادر والمراجع",
  },
];

/* =========================================================
   SUPABASE — SELECTED GOLD BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    slug: "pu-prime",

    sponsored: true,

    description:
      "أحد الوسطاء الذين يمكن دراسة حساباتهم وشروط تداول الذهب لديهم، مع مراجعة مواصفات XAUUSD والسبريد والرافعة المالية والكيان القانوني قبل فتح الحساب.",
  },
  {
    slug: "icmarkets",

    sponsored: false,

    description:
      "يمكن مقارنة أنواع حسابات التداول وتكاليف تنفيذ صفقات الذهب والمنصات المتاحة، مع التحقق من مواصفات العقد وشروط التمويل والتبييت.",
  },
  {
    slug: "exness",

    sponsored: false,

    description:
      "يمكن دراسة أنواع الحسابات المتاحة وشروط تداول الذهب وأحجام الصفقات، مع الانتباه إلى الرافعة المالية والمخاطر المرتبطة باستخدامها.",
  },
];

type BrokerData = {
  id: number;
  slug: string | null;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type SelectedBrokerData = BrokerData & {
  sponsored: boolean;
  description: string;
};

async function getGoldBrokers(): Promise<SelectedBrokerData[]> {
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
        real_account_url
      `)
      .in(
        "slug",
        SELECTED_BROKERS.map((broker) => broker.slug)
      )
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[Gold Trading vs Physical Gold] Brokers:",
        error.message
      );

      return [];
    }

    const rows = (data ?? []) as BrokerData[];

    return SELECTED_BROKERS.flatMap((selected) => {
      const broker = rows.find(
        (row) => row.slug === selected.slug
      );

      if (!broker) return [];

      return [
        {
          ...broker,
          sponsored: selected.sponsored,
          description: selected.description,
        },
      ];
    });
  } catch (error) {
    console.error(
      "[Gold Trading vs Physical Gold] Request failed:",
      error
    );

    return [];
  }
}

/* =========================================================
   SHARED FORMATTING
========================================================= */

function usd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(value);
}

function signedUsd(value: number) {
  return `${value >= 0 ? "+" : "−"}${usd(
    Math.abs(value)
  )}`;
}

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

function Money({
  value,
  signed = false,
}: {
  value: number;
  signed?: boolean;
}) {
  return (
    <span
      dir="ltr"
      className="inline-block whitespace-nowrap tabular-nums"
    >
      {signed ? signedUsd(value) : usd(value)}
    </span>
  );
}

/* =========================================================
   QUICK ANSWER
========================================================= */

function QuickAnswer() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-2 bg-[#102747] px-4 py-3.5 text-white sm:px-5">
        <Scale
          size={22}
          className="shrink-0 text-[#e8bd64]"
        />

        <span className="text-[15px] font-black sm:text-[17px]">
          الإجابة المختصرة: أيهما أفضل؟
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-4">
        <div className="rounded-xl border border-[#ead9ad] bg-[#fffbf0] p-4">
          <div className="flex items-center gap-2 text-[16px] font-black text-[#8c621d]">
            <Coins size={23} className="shrink-0" />

            شراء سبائك الذهب
          </div>

          <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-[14px]">
            يتوافق عادةً مع هدف امتلاك الذهب
            والاحتفاظ به لسنوات، دون استخدام
            الرافعة المالية أو تحمل خطر الإغلاق
            الإجباري الناتج عن انخفاض الهامش.
          </p>

          <div className="mt-3 border-t border-[#ead9ad] pt-3 text-[12px] font-bold text-[#8c621d]">
            ملكية فعلية للمعدن
          </div>
        </div>

        <div className="rounded-xl border border-blue-200 bg-[#f1f7fd] p-4">
          <div className="flex items-center gap-2 text-[16px] font-black text-[#176ac8]">
            <ChartCandlestick
              size={23}
              className="shrink-0"
            />

            تداول الذهب
          </div>

          <p className="!mb-0 !mt-2 text-[13px] leading-7 text-slate-700 sm:text-[14px]">
            يتيح التعرض لتحركات أسعار الذهب
            صعوداً وهبوطاً دون امتلاك المعدن،
            لكنه يتطلب فهماً جيداً لأحجام العقود
            والتكاليف ومخاطر الرافعة المالية.
          </p>

          <div className="mt-3 border-t border-blue-200 pt-3 text-[12px] font-bold text-[#176ac8]">
            تعرض مالي لحركة السعر
          </div>
        </div>
      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
        لا توجد طريقة أفضل لجميع المستثمرين؛
        فالاختيار يعتمد على الهدف المالي،
        والأفق الزمني، ورأس المال، والقدرة
        على تحمل الخسائر.
      </div>
    </div>
  );
}

/* =========================================================
   INVESTMENT PROCESS CARDS
========================================================= */

function GoldInvestmentSteps() {
  const steps = [
    {
      title: "شراء السبيكة",
      description:
        "اختيار الوزن والنقاء والبائع، ثم دفع سعر الذهب مضافاً إليه هامش البيع والتكاليف.",
      icon: Coins,
    },
    {
      title: "الاحتفاظ بالذهب",
      description:
        "حفظ السبيكة في مكان آمن وتحمل تكاليف التخزين والتأمين عند الحاجة.",
      icon: LockKeyhole,
    },
    {
      title: "إعادة البيع",
      description:
        "بيع السبيكة وفق السعر المتاح لدى المشتري وقت البيع بعد احتساب الخصومات والرسوم.",
      icon: Wallet,
    },
  ];

  return (
    <div className="!my-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {steps.map((step, index) => {
        const Icon = step.icon;

        return (
          <div
            key={step.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-4"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff4dc] text-[#a6782b]">
                <Icon size={19} />
              </span>

              <span className="text-[14px] font-black text-[#102747]">
                {index + 1}. {step.title}
              </span>
            </div>

            <p className="!mb-0 !mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {step.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   RESPONSIVE COMPARISON TABLE
========================================================= */

type ComparisonRow = {
  label: string;
  physical: string;
  trading: string;
};

function ComparisonTable({
  rows,
  title,
}: {
  rows: ComparisonRow[];
  title: string;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-center gap-2 bg-[#102747] px-4 py-3.5 text-white">
        <Scale
          size={20}
          className="shrink-0 text-[#e8bd64]"
        />

        <span className="text-[14px] font-black sm:text-[16px]">
          {title}
        </span>
      </div>

      {/* Desktop */}

      <div className="hidden md:block">
        <table className="w-full table-fixed border-collapse text-right">
          <thead>
            <tr>
              <th className="w-[25%] bg-[#edf3f9] p-3.5 text-[13px] font-black text-[#102747]">
                معيار المقارنة
              </th>

              <th className="w-[37.5%] bg-[#fff4dc] p-3.5 text-[14px] font-black text-[#8c621d]">
                <span className="flex items-center gap-2">
                  <Coins size={19} />

                  شراء السبائك
                </span>
              </th>

              <th className="w-[37.5%] bg-[#eaf3fd] p-3.5 text-[14px] font-black text-[#176ac8]">
                <span className="flex items-center gap-2">
                  <ChartCandlestick size={19} />

                  تداول الذهب CFD
                </span>
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.label}
                className={`border-t border-slate-200 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="p-3.5 align-top text-[13px] font-black leading-7 text-[#102747]"
                >
                  {row.label}
                </th>

                <td className="border-r border-slate-100 p-3.5 align-top text-[13px] leading-7 text-slate-700">
                  {row.physical}
                </td>

                <td className="border-r border-slate-100 p-3.5 align-top text-[13px] leading-7 text-slate-700">
                  {row.trading}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="bg-[#edf3f9] px-3.5 py-2.5 text-[13px] font-black text-[#102747]">
              {row.label}
            </div>

            <div className="grid grid-cols-2 divide-x divide-x-reverse divide-slate-200">
              <div className="min-w-0 bg-[#fffcf5] p-3">
                <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black text-[#9a7029]">
                  <Coins size={15} className="shrink-0" />

                  السبائك
                </div>

                <div className="break-words text-[12px] leading-6 text-slate-700">
                  {row.physical}
                </div>
              </div>

              <div className="min-w-0 bg-[#f7fbff] p-3">
                <div className="mb-1 flex items-center gap-1.5 text-[11px] font-black text-[#176ac8]">
                  <ChartCandlestick
                    size={15}
                    className="shrink-0"
                  />

                  التداول
                </div>

                <div className="break-words text-[12px] leading-6 text-slate-700">
                  {row.trading}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const comparisonRows: ComparisonRow[] = [
  {
    label: "ملكية الذهب",
    physical: "امتلاك المعدن الفعلي.",
    trading: "امتلاك مركز تعاقدي يتبع السعر دون امتلاك المعدن.",
  },
  {
    label: "رأس المال",
    physical: "دفع القيمة الكاملة للذهب والتكاليف.",
    trading: "يعتمد على حجم الصفقة والهامش ورصيد الحساب.",
  },
  {
    label: "الرافعة المالية",
    physical: "غير موجودة عند الشراء النقدي.",
    trading: "قد تكون متاحة وفق شروط الحساب والجهة التنظيمية.",
  },
  {
    label: "الاستفادة من انخفاض السعر",
    physical: "لا تتحقق مباشرة من الاحتفاظ بالسبيكة.",
    trading: "يمكن فتح صفقات بيع، مع تحمل مخاطر ارتفاع السعر.",
  },
  {
    label: "التخزين",
    physical: "يتطلب حفظاً مادياً آمناً.",
    trading: "لا يتطلب تخزين الذهب.",
  },
  {
    label: "تكاليف الاحتفاظ",
    physical: "قد تشمل التخزين والتأمين.",
    trading: "قد تشمل رسوم التمويل والتبييت.",
  },
  {
    label: "السيولة",
    physical: "تعتمد على توفر مشترٍ وسعر إعادة البيع.",
    trading: "تعتمد على ساعات السوق والسيولة والتنفيذ.",
  },
  {
    label: "خطر التصفية",
    physical: "لا توجد تصفية مرتبطة بالهامش عند الشراء النقدي.",
    trading: "قد تغلق المراكز إجبارياً عند انخفاض حقوق الحساب.",
  },
  {
    label: "الأفق الزمني",
    physical: "غالباً الاحتفاظ المتوسط والطويل الأجل.",
    trading: "غالباً التداول القصير والمتوسط الأجل.",
  },
  {
    label: "مصدر المخاطر",
    physical: "انخفاض السعر والسرقة والتزييف وتكاليف البيع.",
    trading: "تقلب السعر والرافعة والتنفيذ والتكاليف والطرف المقابل.",
  },
  {
    label: "الدخل الدوري",
    physical: "لا يوزع الذهب دخلاً بمجرد امتلاكه.",
    trading: "لا يمثل مصدراً مضموناً للدخل الدوري.",
  },
];

/* =========================================================
   FINANCIAL SCENARIOS
========================================================= */

const EXAMPLE_PRICE = 3000;

const scenarios = [
  {
    id: "physical",
    title: "شراء سبيكة وزن أونصة",
    shortTitle: "أونصة فعلية",
    ounces: 1,
    notional: 3000,
    capital: 3060,
    margin: null,
    costs: 105,
    grossUp: 300,
    grossDown: -300,
    netUp: 195,
    netDown: -405,
    color: "#c18a32",
  },
  {
    id: "cfd-one",
    title: "تداول ما يعادل أونصة",
    shortTitle: "تداول أونصة",
    ounces: 1,
    notional: 3000,
    capital: 3060,
    margin: 300,
    costs: 5,
    grossUp: 300,
    grossDown: -300,
    netUp: 295,
    netDown: -305,
    color: "#176ac8",
  },
  {
    id: "cfd-ten",
    title: "تداول ما يعادل عشر أونصات",
    shortTitle: "تداول 10 أونصات",
    ounces: 10,
    notional: 30000,
    capital: 6000,
    margin: 3000,
    costs: 50,
    grossUp: 3000,
    grossDown: -3000,
    netUp: 2950,
    netDown: -3050,
    color: "#102747",
  },
];

/* =========================================================
   GOLD PRICE SCENARIO
========================================================= */

function GoldPriceScenario() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-[#f8fafc] p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[15px] font-black text-[#102747] sm:text-[17px]">
        <BarChart3 size={22} className="text-[#176ac8]" />

        سيناريو تحرك سعر أونصة الذهب
      </div>

      <div className="mt-1 text-[12px] leading-6 text-slate-500">
        مثال حسابي افتراضي وليس عرضاً لسعر الذهب الحالي.
      </div>

      <div className="mt-5 rounded-xl bg-white p-3 sm:p-5">
        <svg
          viewBox="0 0 360 175"
          className="h-auto w-full"
          role="img"
          aria-label="تحرك افتراضي لسعر الذهب من 3000 دولار إلى 3300 دولار أو 2700 دولار"
        >
          <line
            x1="52"
            y1="32"
            x2="322"
            y2="32"
            stroke="#e2e8f0"
            strokeDasharray="5 5"
          />

          <line
            x1="52"
            y1="84"
            x2="322"
            y2="84"
            stroke="#cbd5e1"
            strokeDasharray="5 5"
          />

          <line
            x1="52"
            y1="136"
            x2="322"
            y2="136"
            stroke="#e2e8f0"
            strokeDasharray="5 5"
          />

          <text
            x="6"
            y="36"
            fontSize="11"
            fill="#64748b"
          >
            $3,300
          </text>

          <text
            x="6"
            y="88"
            fontSize="11"
            fill="#64748b"
          >
            $3,000
          </text>

          <text
            x="6"
            y="140"
            fontSize="11"
            fill="#64748b"
          >
            $2,700
          </text>

          <path
            d="M 67 84 C 130 82, 196 49, 297 32"
            fill="none"
            stroke="#14876b"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <path
            d="M 67 84 C 135 86, 202 121, 297 136"
            fill="none"
            stroke="#c34b45"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <circle
            cx="67"
            cy="84"
            r="5"
            fill="#102747"
          />

          <circle
            cx="297"
            cy="32"
            r="5"
            fill="#14876b"
          />

          <circle
            cx="297"
            cy="136"
            r="5"
            fill="#c34b45"
          />

          <text
            x="309"
            y="21"
            fontSize="13"
            fontWeight="700"
            textAnchor="middle"
            fill="#14876b"
          >
            +10%
          </text>

          <text
            x="309"
            y="157"
            fontSize="13"
            fontWeight="700"
            textAnchor="middle"
            fill="#c34b45"
          >
            −10%
          </text>

          <text
            x="67"
            y="104"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
            fill="#102747"
          >
            START
          </text>
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          {
            label: "انخفاض 10%",
            value: 2700,
            style:
              "border-red-200 bg-red-50 text-red-700",
          },
          {
            label: "السعر الأساسي",
            value: EXAMPLE_PRICE,
            style:
              "border-slate-200 bg-white text-[#102747]",
          },
          {
            label: "ارتفاع 10%",
            value: 3300,
            style:
              "border-emerald-200 bg-emerald-50 text-emerald-700",
          },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-xl border px-2 py-3 text-center ${item.style}`}
          >
            <div className="text-[10px] font-bold sm:text-[12px]">
              {item.label}
            </div>

            <div className="mt-1 text-[17px] font-black sm:text-[24px]">
              <Money value={item.value} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   PROFIT AND LOSS COMPARISON
========================================================= */

function ProfitLossChart() {
  const maxValue = 3200;

  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="bg-[#102747] px-4 py-4 sm:px-5">
        <div className="flex items-center gap-2 text-[15px] font-black text-white sm:text-[17px]">
          <BarChart3
            size={22}
            className="text-[#e8bd64]"
          />

          صافي الأرباح والخسائر بعد التكاليف
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[12px]">
          مقارنة مالية بالدولار الأمريكي عند تغير السعر بنسبة 10%
        </div>
      </div>

      <div className="p-3 sm:p-5">
        <div className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-bold text-slate-600 sm:text-[12px]">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-[#14876b]" />

            ارتفاع الذهب
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-[#c34b45]" />

            انخفاض الذهب
          </span>
        </div>

        <div className="space-y-5">
          {scenarios.map((scenario) => (
            <div
              key={scenario.id}
              className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{
                    backgroundColor: scenario.color,
                  }}
                />

                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {scenario.title}
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-3 grid grid-cols-2 gap-3"
              >
                <div className="text-left">
                  <span className="text-[17px] font-black text-[#c34b45] sm:text-[22px]">
                    {signedUsd(scenario.netDown)}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[17px] font-black text-[#14876b] sm:text-[22px]">
                    {signedUsd(scenario.netUp)}
                  </span>
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-2 grid h-7 grid-cols-2 overflow-hidden rounded-md bg-slate-200"
              >
                <div className="flex items-stretch justify-end border-r border-white">
                  <div
                    className="rounded-l-md bg-[#c34b45]"
                    style={{
                      width: `${
                        (Math.abs(scenario.netDown) /
                          maxValue) *
                        100
                      }%`,
                    }}
                  />
                </div>

                <div className="flex items-stretch justify-start">
                  <div
                    className="rounded-r-md bg-[#14876b]"
                    style={{
                      width: `${
                        (scenario.netUp / maxValue) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-1 flex justify-between text-[10px] font-medium text-slate-500"
              >
                <span>−$3,200</span>
                <span>$0</span>
                <span>+$3,200</span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3 text-[11px] sm:text-[12px]">
                <div>
                  <div className="text-slate-500">
                    القيمة الاسمية
                  </div>

                  <div className="mt-1 font-black text-[#102747]">
                    <Money value={scenario.notional} />
                  </div>
                </div>

                <div>
                  <div className="text-slate-500">
                    التكاليف المفترضة
                  </div>

                  <div className="mt-1 font-black text-[#102747]">
                    <Money value={scenario.costs} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
          تستخدم جميع الأشرطة المقياس المالي نفسه.
          تفترض النتائج بقاء الصفقات مفتوحة حتى
          السعر النهائي، وعدم حدوث إغلاق إجباري
          أو انزلاق سعري إضافي.
        </div>
      </div>
    </div>
  );
}

function FinancialScenarioCards() {
  return (
    <div className="!my-5 grid grid-cols-1 gap-3">
      {scenarios.map((scenario, index) => (
        <div
          key={scenario.id}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >
          <div
            className="flex items-center gap-2 px-4 py-3 text-white"
            style={{
              backgroundColor: scenario.color,
            }}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20 text-[12px] font-black">
              {index + 1}
            </span>

            <span className="text-[13px] font-black sm:text-[15px]">
              {scenario.title}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 p-4 sm:grid-cols-3">
            {[
              {
                label: "عدد الأونصات",
                value: (
                  <span>{scenario.ounces}</span>
                ),
              },
              {
                label: "القيمة الاسمية",
                value: (
                  <Money value={scenario.notional} />
                ),
              },
              {
                label: "رأس المال المخصص",
                value: (
                  <Money value={scenario.capital} />
                ),
              },
              {
                label: "الهامش المطلوب",
                value:
                  scenario.margin === null ? (
                    <span>لا يوجد</span>
                  ) : (
                    <Money value={scenario.margin} />
                  ),
              },
              {
                label: "التكاليف الكلية",
                value: (
                  <Money value={scenario.costs} />
                ),
              },
              {
                label: "الرافعة المفترضة",
                value:
                  scenario.margin === null ? (
                    <span>بدون رافعة</span>
                  ) : (
                    <span dir="ltr">1:10</span>
                  ),
              },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-[11px] font-medium leading-6 text-slate-500 sm:text-[12px]">
                  {item.label}
                </div>

                <div className="text-[15px] font-black text-[#102747] sm:text-[17px]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-slate-200 p-3">
            <div className="rounded-lg bg-emerald-50 p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-emerald-700">
                <TrendingUp size={17} />

                صافي الربح
              </div>

              <div className="mt-1 text-[20px] font-black text-[#14876b] sm:text-[25px]">
                <Money
                  value={scenario.netUp}
                  signed
                />
              </div>
            </div>

            <div className="rounded-lg bg-red-50 p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-red-700">
                <TrendingDown size={17} />

                صافي الخسارة
              </div>

              <div className="mt-1 text-[20px] font-black text-[#c34b45] sm:text-[25px]">
                <Money
                  value={scenario.netDown}
                  signed
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   LEVERAGE VISUALIZATION
========================================================= */

function LeverageExposureChart() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[15px] font-black text-[#102747] sm:text-[17px]">
        <Layers3 size={22} className="text-[#176ac8]" />

        كيف يعمل الهامش عند تداول الذهب؟
      </div>

      <p className="!mb-0 !mt-1 text-[12px] leading-7 text-slate-500">
        صفقة افتراضية تعادل عشر أونصات بسعر
        3,000 دولار للأونصة ورافعة 1:10.
      </p>

      <div className="mt-5 rounded-xl bg-[#f3f7fb] p-4">
        <div className="text-[12px] font-bold text-slate-600">
          القيمة الاسمية الكاملة للصفقة
        </div>

        <div className="mt-1 text-[30px] font-black text-[#102747]">
          <Money value={30000} />
        </div>

        <div
          dir="ltr"
          className="mt-4 flex h-10 overflow-hidden rounded-lg"
          role="img"
          aria-label="الهامش يمثل عشرة بالمئة من القيمة الاسمية، بينما يمثل الجزء المتبقي تسعين بالمئة"
        >
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className={`flex-1 border-r border-white/40 ${
                index === 0
                  ? "bg-[#c18a32]"
                  : "bg-[#176ac8]"
              }`}
            />
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-[#ead9ad] bg-[#fffbf0] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#8c621d]">
              <span className="h-2.5 w-2.5 shrink-0 rounded-sm bg-[#c18a32]" />

              الهامش 10%
            </div>

            <div className="mt-1 text-[20px] font-black text-[#8c621d] sm:text-[25px]">
              <Money value={3000} />
            </div>
          </div>

          <div className="rounded-lg border border-blue-200 bg-white p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#176ac8]">
              <span className="h-2.5 w-2.5 shrink-0 rounded-sm bg-[#176ac8]" />

              بقية التعرض الاسمي
            </div>

            <div className="mt-1 text-[20px] font-black text-[#176ac8] sm:text-[25px]">
              <Money value={27000} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 text-[13px] font-black text-[#102747]">
            <Wallet size={19} className="text-[#176ac8]" />

            رصيد الحساب المفترض
          </div>

          <div className="mt-1 text-[25px] font-black text-[#102747]">
            <Money value={6000} />
          </div>

          <div className="mt-2 text-[12px] leading-6 text-slate-600">
            يتضمن الهامش المستخدم ومساحة إضافية
            لاستيعاب الخسائر والتكاليف.
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="flex items-center gap-2 text-[13px] font-black text-red-700">
            <AlertTriangle size={19} />

            انخفاض الذهب بنسبة 10%
          </div>

          <div className="mt-1 text-[25px] font-black text-[#c34b45]">
            −$3,050
          </div>

          <div className="mt-2 text-[12px] leading-6 text-red-800">
            خسارة تعادل نحو 50.8% من رصيد
            الحساب المفترض بعد التكاليف.
          </div>
        </div>
      </div>

      <div className="mt-3 text-[11px] leading-6 text-slate-500">
        الرسم يوضح العلاقة الحسابية بين الهامش
        والتعرض الاسمي، ولا يعني امتلاك الذهب
        أو استلام مبلغ نقدي من الوسيط.
      </div>
    </div>
  );
}

/* =========================================================
   COST COMPARISON
========================================================= */

const costRows: ComparisonRow[] = [
  {
    label: "تكلفة الدخول",
    physical: "هامش التاجر وتكاليف تصنيع السبيكة وتوزيعها.",
    trading: "السبريد والعمولة عند انطباقها.",
  },
  {
    label: "تكلفة الخروج",
    physical: "الفرق بين السعر المرجعي وسعر إعادة الشراء لدى التاجر.",
    trading: "تكلفة التنفيذ والعمولات والانزلاق السعري المحتمل.",
  },
  {
    label: "التكاليف اليومية",
    physical: "لا توجد عادةً رسوم تمويل يومية عند الشراء النقدي.",
    trading: "قد توجد رسوم تبييت أو تمويل للمراكز المفتوحة.",
  },
  {
    label: "التخزين والتأمين",
    physical: "قد تترتب تكاليف بحسب وسيلة الحفظ.",
    trading: "لا يوجد تخزين فعلي للمعدن.",
  },
  {
    label: "تحويل العملات",
    physical: "قد يؤثر سعر الصرف عند الشراء والبيع بالعملة المحلية.",
    trading: "قد توجد رسوم تحويل حسب عملة الحساب والإيداع والسحب.",
  },
  {
    label: "الضرائب والرسوم المحلية",
    physical: "تعتمد على الدولة ونقاء الذهب ونوع المنتج.",
    trading: "تعتمد على الإقامة الضريبية والقوانين ونوع الحساب.",
  },
];

function CostBreakdown() {
  const groups = [
    {
      title: "شراء أونصة فعلية",
      total: 105,
      color: "#c18a32",
      items: [
        {
          title: "هامش الشراء",
          amount: 60,
        },
        {
          title: "خصم إعادة البيع",
          amount: 30,
        },
        {
          title: "التخزين والتأمين",
          amount: 15,
        },
      ],
    },
    {
      title: "تداول أونصة واحدة",
      total: 5,
      color: "#176ac8",
      items: [
        {
          title: "السبريد",
          amount: 2,
        },
        {
          title: "العمولة الإجمالية",
          amount: 1,
        },
        {
          title: "التمويل والتبييت",
          amount: 2,
        },
      ],
    },
    {
      title: "تداول عشر أونصات",
      total: 50,
      color: "#102747",
      items: [
        {
          title: "السبريد",
          amount: 20,
        },
        {
          title: "العمولة الإجمالية",
          amount: 10,
        },
        {
          title: "التمويل والتبييت",
          amount: 20,
        },
      ],
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 xl:grid-cols-3">
      {groups.map((group) => (
        <div
          key={group.title}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >
          <div
            className="px-4 py-3 text-[13px] font-black text-white"
            style={{
              backgroundColor: group.color,
            }}
          >
            {group.title}
          </div>

          <div className="space-y-3 p-4">
            {group.items.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-2 text-[12px] text-slate-600"
              >
                <span>{item.title}</span>

                <span className="font-black text-[#102747]">
                  <Money value={item.amount} />
                </span>
              </div>
            ))}

            <div className="flex items-center justify-between border-t border-slate-200 pt-3">
              <span className="text-[12px] font-black text-[#102747]">
                الإجمالي
              </span>

              <span
                className="text-[23px] font-black"
                style={{
                  color: group.color,
                }}
              >
                <Money value={group.total} />
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   GOLD INVESTMENT PRODUCTS
========================================================= */

function GoldProductCards() {
  const products = [
    {
      title: "سبائك الذهب",

      icon: Coins,

      color: "#a6782b",

      background: "bg-[#fffbf0]",

      ownership:
        "امتلاك مباشر للمعدن عند الشراء والاستلام.",

      costs:
        "هامش التاجر والتخزين والتأمين.",

      suitability:
        "الاحتفاظ المادي والاستثمار طويل الأجل.",
    },
    {
      title: "المجوهرات الذهبية",

      icon: Star,

      color: "#a6782b",

      background: "bg-[#fffbf0]",

      ownership:
        "امتلاك قطعة ذهبية للاستخدام الشخصي.",

      costs:
        "المصنعية والتصميم وهوامش البيع.",

      suitability:
        "الجمع بين الاستخدام الشخصي وامتلاك الذهب.",
    },
    {
      title: "صناديق الذهب ETF",

      icon: Landmark,

      color: "#176ac8",

      background: "bg-[#f1f7fd]",

      ownership:
        "امتلاك وحدات في منتج استثماري يتبع الذهب.",

      costs:
        "رسوم الإدارة والتداول وفروق الأسعار.",

      suitability:
        "التعرض للذهب ضمن محفظة استثمارية.",
    },
    {
      title: "عقود فروقات الذهب",

      icon: ChartCandlestick,

      color: "#102747",

      background: "bg-[#f3f6fa]",

      ownership:
        "مركز مالي مرتبط بحركة السعر دون امتلاك المعدن.",

      costs:
        "السبريد والعمولات والتمويل المحتمل.",

      suitability:
        "التداول والمضاربة مع تحمل مخاطر مرتفعة.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {products.map((product) => {
        const Icon = product.icon;

        return (
          <div
            key={product.title}
            className={`rounded-xl border border-[#dce6ef] p-4 ${product.background}`}
          >
            <div
              className="flex items-center gap-2 text-[16px] font-black"
              style={{ color: product.color }}
            >
              <Icon size={23} className="shrink-0" />

              {product.title}
            </div>

            <div className="mt-3 space-y-2.5">
              {[
                {
                  label: "الملكية",
                  value: product.ownership,
                },
                {
                  label: "التكاليف",
                  value: product.costs,
                },
                {
                  label: "الاستخدام المعتاد",
                  value: product.suitability,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="text-[12px] leading-7 text-slate-700 sm:text-[13px]"
                >
                  <span className="font-black text-[#102747]">
                    {item.label}:{" "}
                  </span>

                  {item.value}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   GCC COUNTRY CARDS
========================================================= */

function GCCCountryCards() {
  const countries = [
    {
      flag: "🇸🇦",
      title: "المملكة العربية السعودية",
      currency: "الريال السعودي",
      code: "SAR",
      regulator: "هيئة السوق المالية السعودية",
      href: LINKS.saudi,

      description:
        "يمكن شراء السبائك من التجار المتخصصين، مع التحقق من النقاء والوزن والفاتورة وسياسة إعادة الشراء. أما التداول الإلكتروني فيتطلب التحقق من نظامية تقديم الخدمة والكيان المسؤول عن الحساب.",
    },
    {
      flag: "🇦🇪",
      title: "الإمارات العربية المتحدة",
      currency: "الدرهم الإماراتي",
      code: "AED",
      regulator: "الجهة الرقابية المختصة بالكيان والنشاط",
      href: LINKS.uae,

      description:
        "تتوفر في الإمارات أسواق ومتاجر متخصصة بالذهب الاستثماري. وعند استخدام منصات التداول، ينبغي تحديد ما إذا كان الحساب تابعاً لكيان محلي أو كيان دولي والتحقق من نطاق ترخيصه.",
    },
    {
      flag: "🇰🇼",
      title: "دولة الكويت",
      currency: "الدينار الكويتي",
      code: "KWD",
      regulator: "هيئة أسواق المال الكويتية ضمن اختصاصها",
      href: LINKS.kuwait,

      description:
        "يستطيع المستثمر مقارنة أسعار السبائك وسياسات إعادة البيع لدى التجار. وعند دراسة التداول عبر الإنترنت، يجب مراجعة التراخيص وأهلية تقديم الخدمات للعملاء المقيمين في الكويت.",
    },
  ];

  return (
    <div className="!my-6 space-y-3">
      {countries.map((country) => (
        <div
          key={country.code}
          className="rounded-xl border border-[#dce6ef] bg-white p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[26px]">
                {country.flag}
              </span>

              <span className="text-[15px] font-black text-[#102747]">
                {country.title}
              </span>
            </div>

            <span
              dir="ltr"
              className="rounded-md bg-[#edf3f9] px-2 py-1 text-[11px] font-black text-[#176ac8]"
            >
              {country.code}
            </span>
          </div>

          <p className="!mb-0 !mt-3 text-[13px] leading-7 text-slate-700">
            {country.description}
          </p>

          <div className="mt-3 grid grid-cols-1 gap-2 rounded-lg bg-[#f8fafc] p-3 sm:grid-cols-2">
            <div>
              <div className="text-[11px] text-slate-500">
                العملة المحلية
              </div>

              <div className="mt-1 text-[12px] font-black text-[#102747]">
                {country.currency}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-500">
                التحقق الرقابي
              </div>

              <div className="mt-1 text-[12px] font-black leading-6 text-[#102747]">
                {country.regulator}
              </div>
            </div>
          </div>

          <Link
            href={country.href}
            className="mt-3 flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#cbdcec] text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
          >
            مقارنة شركات التداول في الدولة

            <ArrowLeft size={16} />
          </Link>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   BROKER LOGO SCALING
========================================================= */

function getBrokerLogoScale(slug: string | null) {
  const key = (slug ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  switch (key) {
    case "capitalcom":
    case "capital":
      return "scale-[3.4]";

    case "xs":
    case "xscom":
      return "scale-[1.8]";

    case "activtrades":
      return "scale-[1.8]";

    case "multibank":
    case "multibankgroup":
      return "scale-[2.0]";

    default:
      return "scale-100";
  }
}

function isValidAccountUrl(
  url: string | null
): url is string {
  if (!url) return false;

  try {
    const parsed = new URL(url);

    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:"
    );
  } catch {
    return false;
  }
}

/* =========================================================
   GOLD BROKER CARDS
========================================================= */

function BrokerCard({
  broker,
}: {
  broker: SelectedBrokerData;
}) {
  const brokerName =
    broker.name_en ||
    broker.name ||
    broker.slug ||
    "شركة تداول";

  const rating =
    broker.rating !== null &&
    broker.rating !== ""
      ? Number(broker.rating)
      : null;

  const validRating =
    rating !== null &&
    Number.isFinite(rating) &&
    rating > 0 &&
    rating <= 5;

  const accountUrl = broker.real_account_url;

  if (!broker.slug) return null;

  return (
    <div
      className={`relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-white ${
        broker.sponsored
          ? "border-[#dfc68c]"
          : "border-[#dce6ef]"
      }`}
    >
      <div
        className={`flex min-h-[35px] items-center justify-center gap-1.5 px-3 py-2 text-center text-[11px] font-black ${
          broker.sponsored
            ? "bg-[#fff3d7] text-[#8c621d]"
            : "bg-[#edf3f9] text-[#102747]"
        }`}
      >
        {broker.sponsored ? (
          <>
            <Star size={14} className="shrink-0" />

            شريك إعلاني مميز لتداول الذهب
          </>
        ) : (
          <>
            <ChartCandlestick
              size={15}
              className="shrink-0"
            />

            شركة ضمن أمثلة المقارنة
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <Link
          href={`/brokers/${broker.slug}`}
          aria-label={`تقييم ${brokerName}`}
          className="flex min-h-[100px] items-center justify-center !no-underline sm:min-h-[115px]"
        >
          <div className="flex h-[82px] w-full max-w-[230px] items-center justify-center overflow-hidden sm:h-[94px] sm:max-w-[240px]">
            {broker.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={broker.logo}
                alt={`شعار ${brokerName}`}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-contain ${getBrokerLogoScale(
                  broker.slug
                )}`}
              />
            ) : (
              <span
                dir="ltr"
                className="text-center text-[22px] font-black text-[#102747]"
              >
                {brokerName}
              </span>
            )}
          </div>
        </Link>

        {validRating && rating !== null && (
          <div className="mx-auto mt-1 flex items-center justify-center gap-1.5 rounded-lg border border-[#ead9ad] bg-[#fffbf0] px-3 py-1.5">
            <Star
              size={16}
              fill="#c18a32"
              className="text-[#c18a32]"
            />

            <span
              dir="ltr"
              className="text-[15px] font-black text-[#102747]"
            >
              {rating.toFixed(2)}
              <span className="text-[11px] font-medium text-slate-500">
                {" "}/ 5
              </span>
            </span>
          </div>
        )}

        <p className="!mb-0 !mt-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
          {broker.description}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            href={`/brokers/${broker.slug}`}
            className="flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-[#cbdcec] px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
          >
            عرض التقييم

            <ArrowLeft size={15} />
          </Link>

          {isValidAccountUrl(accountUrl) ? (
            <a
              href={accountUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
            >
              فتح حساب

              <ExternalLink size={14} />
            </a>
          ) : (
            <span className="flex min-h-[43px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
              رابط التسجيل غير متاح
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function GoldBrokerCards({
  brokers,
}: {
  brokers: SelectedBrokerData[];
}) {
  const sponsoredBroker = brokers.find(
    (broker) => broker.sponsored
  );

  const otherBrokers = brokers.filter(
    (broker) => !broker.sponsored
  );

  return (
    <div className="!my-6 space-y-4">
      {sponsoredBroker && (
        <div className="rounded-2xl border border-[#ead9ad] bg-[#fffbf0] p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#8c621d]">
            <Info size={17} className="shrink-0" />

            ظهور ترويجي مدفوع
          </div>

          <div className="mx-auto w-full max-w-[540px]">
            <BrokerCard broker={sponsoredBroker} />
          </div>

          <p className="!mb-0 !mt-3 text-[11px] leading-6 text-[#8c621d]">
            PU Prime شريك إعلاني لبروكر العرب.
            هذا الظهور الترويجي منفصل عن الترتيب
            التحريري، ولا يعني أن الشركة تتصدر
            تقييمات تداول الذهب أو أنها الأنسب
            لجميع المتداولين.
          </p>
        </div>
      )}

      {otherBrokers.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {otherBrokers.map((broker) => (
            <BrokerCard
              key={broker.id}
              broker={broker}
            />
          ))}
        </div>
      )}

      {brokers.length === 0 && (
        <div className="rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4 text-[13px] leading-7 text-slate-600">
          تعذر تحميل بيانات الشركات حالياً.
          يمكنك الرجوع إلى دليل شركات تداول الذهب
          للاطلاع على التقييمات المتاحة.
        </div>
      )}

      <div className="rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4">
        <div className="flex items-start gap-2">
          <Info
            size={18}
            className="mt-1 shrink-0 text-[#176ac8]"
          />

          <div className="text-[12px] leading-7 text-slate-600">
            التقييمات المعروضة هي تقييمات الشركات
            العامة المسجلة في قاعدة بيانات بروكر
            العرب، وليست درجات خاصة بتداول الذهب.
            وقد يحصل الموقع على مقابل مالي من
            بعض الروابط أو الشراكات التجارية.
            لا يمثل إدراج الشركات توصية شخصية
            بفتح حساب أو ضماناً لسلامة الاستثمار.
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   RELATED TOOLS
========================================================= */

function RelatedGoldTools() {
  const tools = [
    {
      title: "حاسبة الهامش",
      description:
        "معرفة الهامش المطلوب بحسب حجم الصفقة والرافعة.",
      href: LINKS.margin,
      icon: Wallet,
    },
    {
      title: "حاسبة الرافعة المالية",
      description:
        "فهم العلاقة بين رأس المال والتعرض الاسمي.",
      href: LINKS.leverage,
      icon: Layers3,
    },
    {
      title: "حاسبة قيمة النقطة",
      description:
        "معرفة قيمة تحرك سعر الذهب بحسب حجم العقد.",
      href: LINKS.pip,
      icon: Calculator,
    },
    {
      title: "حاسبة إدارة المخاطر",
      description:
        "تقدير الخسارة المحتملة ونسبتها من رصيد الحساب.",
      href: LINKS.risk,
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {tools.map((tool) => {
        const Icon = tool.icon;

        return (
          <Link
            key={tool.href}
            href={tool.href}
            className="group flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[#176ac8]">
              <Icon size={22} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 text-[13px] font-black text-[#102747]">
                {tool.title}

                <ArrowLeft
                  size={14}
                  className="shrink-0 text-[#176ac8]"
                />
              </span>

              <span className="mt-1 block text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {tool.description}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   RELATED GOLD TOPIC CLUSTER
========================================================= */

function RelatedGoldGuides() {
  const guides = [
    {
      title: "كيفية تداول الذهب للمبتدئين",
      description:
        "تعرف على أساسيات XAUUSD وعقود الذهب وأحجام الصفقات.",
      href: LINKS.goldBeginners,
      icon: BookOpen,
    },
    {
      title: "حساب أرباح وخسائر الذهب",
      description:
        "أمثلة عملية وحساب قيمة اللوت وتحركات الأسعار.",
      href: LINKS.goldProfit,
      icon: Calculator,
    },
    {
      title: "توقعات أسعار الذهب 2027",
      description:
        "تحليل توقعات المؤسسات المالية والعوامل المؤثرة في الذهب.",
      href: LINKS.goldForecast,
      icon: TrendingUp,
    },
    {
      title: "أفضل وقت لتداول الذهب",
      description:
        "فهم جلسات التداول وأوقات السيولة والتقلبات.",
      href: LINKS.goldTradingTime,
      icon: Clock3,
    },
    {
      title: "تأثير التضخم على الذهب",
      description:
        "دراسة العلاقة بين التضخم والدولار والعوائد الحقيقية.",
      href: LINKS.goldInflation,
      icon: BarChart3,
    },
    {
      title: "تأثير قرارات الفيدرالي على الذهب",
      description:
        "فهم استجابة الذهب لقرارات السياسة النقدية.",
      href: LINKS.goldInterestRates,
      icon: Landmark,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {guides.map((guide) => {
        const Icon = guide.icon;

        return (
          <Link
            key={guide.href}
            href={guide.href}
            className="group flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-[#f8fbff]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf3f9] text-[#176ac8]">
              <Icon size={21} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-[#176ac8]">
                {guide.title}
              </span>

              <span className="mt-1 block text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {guide.description}
              </span>
            </span>

            <ArrowLeft
              size={15}
              className="mt-1 shrink-0 text-[#176ac8]"
            />
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================
   INVESTMENT DECISION FRAMEWORK
========================================================= */

function InvestmentDecisionCards() {
  const profiles = [
    {
      title: "الحفاظ على ملكية الذهب",

      icon: LockKeyhole,

      color: "#a6782b",

      answer: "دراسة السبائك الذهبية",

      description:
        "عندما يكون الهدف امتلاك المعدن مباشرة والاحتفاظ به لسنوات مع تجنب التداول بالهامش.",
    },
    {
      title: "التنويع الاستثماري",

      icon: Layers3,

      color: "#176ac8",

      answer: "دراسة السبائك أو صناديق الذهب",

      description:
        "عندما يكون الهدف تخصيص جزء من المحفظة للذهب دون الحاجة إلى إدارة صفقات يومية.",
    },
    {
      title: "المضاربة على الأسعار",

      icon: ChartCandlestick,

      color: "#102747",

      answer: "دراسة عقود التداول",

      description:
        "عندما يكون الهدف التعامل مع التحركات السعرية قصيرة الأجل، مع فهم المخاطر وإدارة حجم الصفقة.",
    },
    {
      title: "عدم تحمل خسائر مالية",

      icon: ShieldCheck,

      color: "#14876b",

      answer: "إعادة تقييم الاستثمار أولاً",

      description:
        "عندما تكون الأموال مخصصة للنفقات الأساسية أو الطوارئ، أو عندما لا يمكن تحمل انخفاض قيمتها.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {profiles.map((profile) => {
        const Icon = profile.icon;

        return (
          <div
            key={profile.title}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >
            <div className="flex items-center gap-2 bg-[#f8fafc] p-3.5">
              <Icon
                size={21}
                className="shrink-0"
                style={{
                  color: profile.color,
                }}
              />

              <span className="text-[14px] font-black text-[#102747]">
                {profile.title}
              </span>
            </div>

            <div className="p-4">
              <div
                className="text-[14px] font-black"
                style={{ color: profile.color }}
              >
                {profile.answer}
              </div>

              <div className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {profile.description}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   FINAL CTA
========================================================= */

function FinalCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-[#102747] p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e8bd64]">
          <Globe2 size={27} />
        </div>

        <div>
          <div className="text-[17px] font-black leading-8 !text-white sm:text-[21px]">
            قارن شركات تداول الذهب قبل فتح حسابك
          </div>

          <div className="mt-1 text-[12px] leading-6 text-slate-300">
            تعرف على التقييمات والتراخيص وتكاليف التداول.
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <Link
          href={LINKS.goldBrokers}
          className="flex min-h-[45px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-3 text-center text-[13px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
        >
          <Coins size={19} />

          أفضل شركات تداول الذهب

          <ArrowLeft size={16} />
        </Link>

        <Link
          href={LINKS.compare}
          className="flex min-h-[45px] items-center justify-center gap-2 rounded-lg bg-white px-3 text-center text-[13px] font-black !text-[#102747] !no-underline transition hover:bg-blue-50"
        >
          <ArrowLeftRight size={18} />

          مقارنة شركات التداول
        </Link>
      </div>

      <div className="mt-3 text-[11px] leading-6 text-slate-300">
        تحقق من شروط الحساب والكيان القانوني
        ومخاطر عقود الفروقات قبل اتخاذ أي قرار.
      </div>
    </div>
  );
}

/* =========================================================
   FAQ CONTENT
========================================================= */

const FAQs = [
  {
    question:
      "أيهما أفضل للاستثمار: تداول الذهب أم شراء السبائك؟",

    answer:
      "يعتمد ذلك على الهدف الاستثماري. يتوافق شراء السبائك عادةً مع الرغبة في امتلاك المعدن والاحتفاظ به لفترات طويلة، بينما يتيح تداول الذهب الاستفادة المحتملة من تحركات الأسعار دون امتلاك المعدن. وتضيف عقود الفروقات مخاطر الرافعة المالية والهامش والإغلاق الإجباري.",
  },
  {
    question:
      "هل تداول الذهب عبر الإنترنت يعني امتلاك ذهب حقيقي؟",

    answer:
      "ليس بالضرورة. عند تداول الذهب عبر عقود الفروقات XAUUSD، لا يمتلك المتداول عادةً سبائك فعلية، وإنما يتعامل مع عقد مالي يتبع تحركات السعر. توجد منتجات أخرى للاستثمار في الذهب الرقمي أو الذهب المحفوظ، وتختلف حقوق الملكية بحسب شروط كل منتج.",
  },
  {
    question:
      "هل شراء سبائك الذهب استثمار مضمون؟",

    answer:
      "لا. يمكن أن تنخفض أسعار الذهب لفترات طويلة، كما تؤثر تكاليف الشراء والبيع والتخزين في العائد النهائي. امتلاك الذهب دون رافعة مالية يزيل خطر التصفية المرتبط بالهامش، لكنه لا يلغي مخاطر انخفاض قيمة الاستثمار.",
  },
  {
    question:
      "كم أحتاج من المال لتداول الذهب؟",

    answer:
      "يعتمد المبلغ على حجم العقد وأقل حجم صفقة متاح والرافعة المالية والهامش والتكاليف. قبول الوسيط لإيداع صغير لا يعني أن المبلغ كافٍ لإدارة مخاطر تداول الذهب بصورة مناسبة.",
  },
  {
    question:
      "هل الرافعة المالية تزيد أرباح الذهب؟",

    answer:
      "الرافعة المالية لا تغير ربح أو خسارة الصفقة إذا بقي حجمها ثابتاً. لكنها تقلل الهامش المطلوب وقد تسمح بفتح مراكز أكبر، مما يزيد الأرباح المحتملة والخسائر المحتملة عند تغير السعر.",
  },
  {
    question:
      "هل يمكن الربح من انخفاض سعر الذهب؟",

    answer:
      "يمكن فتح مركز بيع على الذهب عبر بعض الأدوات المالية مثل عقود الفروقات، بحيث يتحقق ربح إجمالي إذا انخفض السعر. لكن ارتفاع السعر يؤدي إلى الخسارة، كما يجب احتساب تكاليف التداول ومخاطر الرافعة المالية.",
  },
  {
    question:
      "ما الفرق بين سبائك الذهب والمجوهرات للاستثمار؟",

    answer:
      "تتميز السبائك الاستثمارية عادةً بارتفاع النقاء والتركيز على قيمة المعدن، بينما تتضمن المجوهرات تكاليف تصنيع وتصميم قد لا يستردها المشتري عند إعادة البيع. وتختلف التكاليف الفعلية حسب المنتج والتاجر والسوق المحلي.",
  },
  {
    question:
      "هل صناديق الذهب ETF أفضل من شراء السبائك؟",

    answer:
      "قد توفر صناديق الذهب سهولة التداول والتعرض للسعر دون التخزين الشخصي للمعدن، لكنها تتضمن رسوماً ومخاطر مرتبطة بهيكل الصندوق والحفظ والسيولة. أما السبائك فتمنح المستثمر ملكية مباشرة عند شرائها واستلامها. يعتمد الاختيار على الهدف وطبيعة المنتج.",
  },
  {
    question:
      "هل توجد رسوم تبييت عند تداول الذهب؟",

    answer:
      "قد تفرض شركات التداول رسوم تمويل أو تبييت على صفقات الذهب التي تبقى مفتوحة بعد وقت التسوية اليومي. تختلف الرسوم حسب الوسيط ونوع الحساب واتجاه الصفقة وأيام الاحتفاظ، وقد توجد رسوم بديلة في بعض الحسابات الخالية من التبييت.",
  },
  {
    question:
      "هل يمكن الاحتفاظ بصفقة ذهب CFD لعدة سنوات؟",

    answer:
      "قد تسمح بعض المنتجات بذلك وفق شروط الوسيط، لكن تكاليف التمويل المتراكمة وتغير متطلبات الهامش ومخاطر الإغلاق الإجباري تجعل الاحتفاظ طويل الأجل مختلفاً عن امتلاك السبائك أو وحدات صندوق ذهب.",
  },
  {
    question:
      "هل يمكن أن أخسر كامل حساب التداول بسبب الذهب؟",

    answer:
      "نعم. قد تؤدي الصفقات الكبيرة والرافعة المالية والتقلبات الحادة إلى خسارة كامل الأموال المخصصة للتداول. وقد تتجاوز الخسائر الإيداع في بعض الحالات التي لا تنطبق فيها حماية الرصيد السلبي.",
  },
  {
    question:
      "كيف أختار شركة تداول الذهب؟",

    answer:
      "ابدأ بالتحقق من ترخيص الكيان الذي سيقدم لك الحساب وأهلية تقديم خدماته في بلدك، ثم قارن حجم عقد الذهب والسبريد والعمولات والتمويل والرافعة المالية ومستوى الإغلاق الإجباري وشروط الإيداع والسحب.",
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
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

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
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[12px] font-black text-[#176ac8]">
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

export default async function GoldTradingVsPhysicalGoldPage() {
  const brokers = await getGoldBrokers();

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
            <Strong>
              هل الأفضل شراء سبائك الذهب والاحتفاظ
              بها، أم تداول الذهب عبر الإنترنت؟
            </Strong>{" "}
            أصبح هذا السؤال أكثر أهمية مع انتشار
            منصات التداول الإلكترونية، التي أتاحت
            للأفراد التعرض لتحركات أسعار الذهب
            دون الحاجة إلى شراء المعدن أو تخزينه
            فعلياً.
          </Paragraph>

          <Paragraph>
            وعلى الرغم من أن الطريقتين ترتبطان
            بسعر الذهب العالمي، فإن طبيعة الاستثمار
            والمخاطر والتكاليف تختلف بصورة جوهرية.
            فشراء سبيكة يمنحك ملكية أصل مادي،
            بينما يتيح تداول الذهب عبر عقود الفروقات
            فتح مراكز مالية تعتمد نتائجها على حجم
            الصفقة وتحركات الأسعار وشروط الحساب.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نقارن
            بين الطريقتين بالأرقام، ونوضح تأثير
            ارتفاع الذهب وانخفاضه والرافعة المالية
            وتكاليف الاحتفاظ، بالإضافة إلى دراسة
            البدائل المناسبة للاستثمار طويل الأجل
            والمضاربة قصيرة الأجل، دون افتراض أن
            طريقة واحدة تناسب جميع المستثمرين.
          </Paragraph>

          <QuickAnswer />
        </>
      }
    >

      {/* =================================================
          SECTION 1 — MAIN DIFFERENCES
      ================================================= */}

      <ArticleSection
        id="gold-trading-vs-buying"
        eyebrow="فهم طبيعة الاستثمار"
        title="ما الفرق بين تداول الذهب وشراء سبائك الذهب؟"
      >
        <Paragraph>
          يتمثل الفرق الأساسي بين شراء الذهب
          وتداوله عبر عقود الفروقات في طبيعة
          الأصل الذي يمتلكه المستثمر. فعند شراء
          سبيكة واستلامها، يصبح الذهب ملكاً له،
          ويمكن الاحتفاظ به أو نقله أو بيعه لاحقاً.
          ولا يتطلب استمرار ملكيته وجود حساب
          تداول أو المحافظة على مستوى محدد من
          الهامش.
        </Paragraph>

        <Paragraph>
          أما تداول الذهب مقابل الدولار الأمريكي،
          المعروف بالرمز XAU/USD، فيتيح لدى كثير
          من شركات التداول التعامل مع عقود فروقات
          تتبع حركة السعر. لا يحصل المتداول في
          هذه الحالة على أونصات مادية، بل تتحدد
          نتيجة مركزه المالي من خلال الفرق بين
          سعر فتح الصفقة وسعر إغلاقها.
        </Paragraph>

        <Paragraph>
          لذلك قد يتعرض شخصان لتحرك السعر نفسه،
          لكن تختلف نتيجة استثمارهما بسبب حجم
          التعرض للذهب والتكاليف وطريقة التمويل.
          كما يستطيع مالك السبيكة الانتظار خلال
          فترات انخفاض الأسعار، بينما قد يغلق
          الوسيط مركز المتداول إجبارياً إذا لم
          يعد الحساب مستوفياً لشروط الهامش.
        </Paragraph>

        <Note title="هل تداول الذهب هو نفسه الاستثمار في الذهب؟">
          يمكن اعتبار شراء السبائك استثماراً
          مباشراً في المعدن، بينما يمثل تداول
          عقود الفروقات تعرضاً مالياً لسعره.
          ولا ينبغي الخلط بين عقد فروقات الذهب
          والمنتجات الاستثمارية الأخرى التي قد
          توفر ملكية مباشرة أو غير مباشرة للذهب.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 2 — PHYSICAL GOLD
      ================================================= */}

      <ArticleSection
        id="physical-gold-investment"
        eyebrow="الاستثمار في الذهب الفعلي"
        title="كيف يعمل الاستثمار في سبائك الذهب؟"
      >
        <Paragraph>
          يقوم الاستثمار في السبائك على شراء
          كمية محددة من الذهب، غالباً بدرجات
          نقاء مرتفعة مثل 999 أو 999.9، ثم
          الاحتفاظ بها بهدف الاستفادة من ارتفاع
          قيمتها مستقبلاً أو استخدامها ضمن
          استراتيجية لتنويع المدخرات.
        </Paragraph>

        <Paragraph>
          تتوفر السبائك بأوزان متعددة، تبدأ من
          أوزان صغيرة مثل غرام واحد أو خمسة
          غرامات، وصولاً إلى أونصة كاملة أو
          أوزان أكبر. وتساوي الأونصة الترويسية
          المستخدمة في تسعير الذهب عالمياً
          نحو 31.1035 غراماً.
        </Paragraph>

        <GoldInvestmentSteps />

        <SubHeading>
          لماذا يشتري المستثمرون سبائك الذهب؟
        </SubHeading>

        <Paragraph>
          يفضل بعض المستثمرين امتلاك الذهب
          باعتباره أصلاً مادياً لا يعتمد الاحتفاظ
          المباشر به على استمرار عمل منصة تداول.
          وقد يستخدمونه لتنويع الأصول أو مواجهة
          بعض المخاطر الاقتصادية والنقدية على
          المدى الطويل.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا يدفع الذهب دخلاً دورياً
          بمجرد الاحتفاظ به، ولا يضمن المحافظة
          على القوة الشرائية في كل فترة زمنية.
          فإذا انخفض السعر أو احتاج المستثمر
          إلى البيع سريعاً، فقد يضطر إلى قبول
          خسارة بالإضافة إلى تكاليف الشراء
          وإعادة البيع.
        </Paragraph>

        <SubHeading>
          ما الذي يجب التحقق منه قبل شراء السبيكة؟
        </SubHeading>

        <div className="!my-4 space-y-2.5">
          {[
            "نقاء الذهب والوزن الصافي للمعدن.",

            "سمعة التاجر وإمكانية التحقق من مصدر السبيكة.",

            "الفاتورة وشهادة الأصالة وبيانات المنتج.",

            "فرق السعر بين شراء السبيكة وإعادة بيعها.",

            "تكلفة التخزين والتأمين ومدى سهولة الوصول إلى الذهب.",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] p-3"
            >
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-[#14876b]"
              />

              <span className="text-[13px] leading-6 text-slate-700">
                {item}
              </span>
            </div>
          ))}
        </div>

        <Paragraph>
          وقد يكون هامش الشراء لكل غرام أعلى
          في السبائك الصغيرة مقارنة بالأوزان
          الكبيرة. لكن السبائك الصغيرة توفر
          مرونة عند بيع جزء من المدخرات، بدلاً
          من الاضطرار إلى بيع سبيكة كبيرة بالكامل.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 3 — GOLD CFD TRADING
      ================================================= */}

      <ArticleSection
        id="gold-cfd-trading"
        eyebrow="تداول الذهب عبر الإنترنت"
        title="كيف يعمل تداول الذهب XAU/USD عبر عقود الفروقات؟"
      >
        <Paragraph>
          تتيح عقود فروقات الذهب للمتداول فتح
          مركز شراء إذا توقع ارتفاع السعر، أو
          مركز بيع إذا توقع انخفاضه. وتحدد قيمة
          الصفقة من خلال عدد الأونصات التي يمثلها
          العقد، وليس عدد السبائك التي يمتلكها
          المتداول.
        </Paragraph>

        <Paragraph>
          إذا كان حجم العقد لدى الوسيط يساوي
          100 أونصة لكل لوت، فإن صفقة بحجم
          0.01 لوت تمثل أونصة واحدة، وصفقة بحجم
          0.10 لوت تمثل عشر أونصات. وقد تختلف
          هذه المواصفات بين الشركات والحسابات،
          لذلك يجب الرجوع إلى مواصفات الأداة
          الفعلية قبل إجراء الحسابات.
        </Paragraph>

        <div className="!my-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50">
            <div className="flex items-center gap-2 bg-[#14876b] px-4 py-3 text-[14px] font-black text-white">
              <TrendingUp size={22} />

              صفقة شراء BUY
            </div>

            <div className="p-4">
              <p className="!mb-0 text-[13px] leading-7 text-slate-700">
                تحقق الصفقة ربحاً إجمالياً عند
                ارتفاع سعر الذهب فوق سعر الدخول،
                وتتعرض للخسارة عند انخفاضه.
              </p>

              <div
                dir="ltr"
                className="mt-3 rounded-lg bg-white p-3 text-center text-[13px] font-black text-emerald-700"
              >
                (3,300 − 3,000) × 1 = $300
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-red-200 bg-red-50">
            <div className="flex items-center gap-2 bg-[#c34b45] px-4 py-3 text-[14px] font-black text-white">
              <TrendingDown size={22} />

              صفقة بيع SELL
            </div>

            <div className="p-4">
              <p className="!mb-0 text-[13px] leading-7 text-slate-700">
                تحقق الصفقة ربحاً إجمالياً عند
                انخفاض سعر الذهب تحت سعر الدخول،
                وتتعرض للخسارة عند ارتفاعه.
              </p>

              <div
                dir="ltr"
                className="mt-3 rounded-lg bg-white p-3 text-center text-[13px] font-black text-red-700"
              >
                (3,000 − 2,700) × 1 = $300
              </div>
            </div>
          </div>
        </div>

        <Paragraph>
          هذه النتائج تسبق احتساب السبريد
          والعمولات ورسوم التمويل المحتملة.
          كما أن الربح من انخفاض السعر ليس
          مضموناً؛ لأن صفقة البيع قد تتعرض
          لخسائر كبيرة إذا ارتفع الذهب بصورة
          معاكسة لتوقعات المتداول.
        </Paragraph>

        <Paragraph>
          يستطيع القارئ الذي لم يسبق له استخدام
          منصات التداول الرجوع إلى دليل{" "}
          <InternalLink href={LINKS.goldBeginners}>
            كيفية تداول الذهب للمبتدئين
          </InternalLink>{" "}
          لفهم آلية فتح المراكز ومواصفات العقود
          وأوامر التداول وإدارة المخاطر.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 4 — FULL COMPARISON
      ================================================= */}

      <ArticleSection
        id="gold-comparison"
        eyebrow="مقارنة الاستثمار والتداول"
        title="مقارنة شاملة بين شراء سبائك الذهب وتداول الذهب"
      >
        <Paragraph>
          لا تكفي مقارنة العائد المحتمل لتحديد
          الطريقة المناسبة للاستثمار في الذهب.
          فمن الضروري دراسة الملكية والسيولة
          والتكاليف والأفق الزمني، بالإضافة إلى
          احتمالية خسارة رأس المال.
        </Paragraph>

        <ComparisonTable
          title="أهم الفروقات بين السبائك وتداول الذهب"
          rows={comparisonRows}
        />

        <Paragraph>
          توضح المقارنة أن امتلاك الذهب الفعلي
          يزيل بعض المخاطر المرتبطة بعقود التداول،
          لكنه يضيف مسؤوليات أخرى تتعلق بالحفظ
          والأصالة وإعادة البيع. وفي المقابل،
          توفر منصات التداول مرونة في فتح وإغلاق
          المراكز، لكن هذه المرونة تأتي مع مخاطر
          مالية وتعاقدية يجب فهمها.
        </Paragraph>

        <Paragraph>
          كما أن استخدام مبلغ صغير كهامش لا يجعل
          الاستثمار أقل خطورة بالضرورة. فقد يمثل
          المركز المالي قيمة اسمية أكبر بكثير من
          المبلغ الذي خصصه المتداول للصفقة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 5 — FINANCIAL EXAMPLES
      ================================================= */}

      <ArticleSection
        id="profit-loss-comparison"
        eyebrow="مقارنة مالية بالأرقام"
        title="مقارنة أرباح وخسائر شراء الذهب وتداوله"
      >
        <Paragraph>
          لفهم الفرق بصورة عملية، نفترض أن
          سعر أونصة الذهب يبلغ 3,000 دولار.
          ونقارن بين شراء أونصة فعلية، وفتح
          صفقة شراء تعادل أونصة واحدة، وفتح
          صفقة شراء أكبر تعادل عشر أونصات.
          جميع الأرقام التالية افتراضية ولا
          تمثل سعر الذهب الحالي أو شروط وسيط
          معين.
        </Paragraph>

        <GoldPriceScenario />

        <SubHeading>
          المثال الأول: شراء أونصة ذهب فعلية
        </SubHeading>

        <Paragraph>
          لنفترض أن سعر الأونصة المرجعي يبلغ
          3,000 دولار، وأن التاجر يضيف 60 دولاراً
          عند الشراء. يدفع المستثمر بذلك 3,060
          دولاراً للحصول على السبيكة. ونفترض
          كذلك خصماً قدره 30 دولاراً عند إعادة
          البيع، وتكاليف حفظ وتأمين بقيمة 15
          دولاراً خلال فترة الاحتفاظ.
        </Paragraph>

        <Paragraph>
          إذا ارتفع الذهب إلى 3,300 دولار،
          يبلغ صافي الربح 195 دولاراً بعد خصم
          إجمالي التكاليف البالغ 105 دولارات.
          أما إذا انخفض إلى 2,700 دولار، فتبلغ
          الخسارة الصافية 405 دولارات. ولا
          يحتاج المستثمر إلى تقديم هامش إضافي
          للمحافظة على ملكية السبيكة.
        </Paragraph>

        <SubHeading>
          المثال الثاني: تداول ما يعادل أونصة واحدة
        </SubHeading>

        <Paragraph>
          عند فتح صفقة شراء تمثل أونصة واحدة،
          تكون القيمة الاسمية 3,000 دولار.
          وبافتراض رافعة مالية 1:10، يبلغ
          الهامش الأولي 300 دولار. وللمقارنة
          نخصص للحساب رصيداً قدره 3,060
          دولاراً، مساوياً لمبلغ شراء السبيكة.
        </Paragraph>

        <Paragraph>
          إذا بلغ مجموع السبريد والعمولات
          والتمويل خمسة دولارات، فإن ارتفاع
          الذهب بنسبة 10% ينتج عنه ربح صافٍ
          قدره 295 دولاراً، بينما يؤدي انخفاضه
          بالنسبة نفسها إلى خسارة قدرها 305
          دولارات، بافتراض بقاء المركز مفتوحاً
          حتى السعر النهائي.
        </Paragraph>

        <SubHeading>
          المثال الثالث: تداول ما يعادل عشر أونصات
        </SubHeading>

        <Paragraph>
          تبلغ القيمة الاسمية لصفقة تمثل عشر
          أونصات 30,000 دولار، ويبلغ الهامش
          الأولي عند استخدام رافعة 1:10 نحو
          3,000 دولار. ونفترض إيداع 6,000
          دولار في الحساب بدلاً من تمويله
          بمقدار الهامش فقط.
        </Paragraph>

        <Paragraph>
          مع تكاليف افتراضية قدرها 50 دولاراً،
          قد تحقق الصفقة ربحاً صافياً قدره
          2,950 دولاراً عند ارتفاع السعر بنسبة
          10%، أو خسارة قدرها 3,050 دولاراً
          عند انخفاضه بالنسبة نفسها. وتنتج
          هذه الزيادة في الربح والخسارة عن
          مضاعفة حجم التعرض للذهب عشر مرات.
        </Paragraph>

        <FinancialScenarioCards />

        <ProfitLossChart />

        <Note title="لماذا لا تمثل الأرباح الأكبر دليلاً على أن التداول أفضل؟">
          المقارنة الثالثة تتضمن تعرضاً اسمياً
          لعشر أونصات، بينما تتضمن المقارنتان
          الأوليان أونصة واحدة فقط. وبالتالي
          فإن ارتفاع الربح المحتمل يصاحبه ارتفاع
          مماثل في مخاطر تحرك السعر. ولا تمثل
          المقارنة توقعاً لعائد مستقبلي أو
          ضماناً لإمكانية إبقاء الصفقة مفتوحة.
        </Note>

        <Paragraph>
          يمكن الاطلاع على مزيد من الأمثلة
          المتعلقة بأحجام اللوت وحركة السعر
          من خلال دليل{" "}
          <InternalLink href={LINKS.goldProfit}>
            حساب أرباح وخسائر تداول الذهب
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 6 — LEVERAGE AND MARGIN
      ================================================= */}

      <ArticleSection
        id="gold-leverage"
        eyebrow="الرافعة المالية وإدارة رأس المال"
        title="كيف تؤثر الرافعة المالية في تداول الذهب؟"
      >
        <Paragraph>
          تسمح الرافعة المالية بفتح مراكز
          ذات قيمة اسمية تتجاوز الهامش المطلوب
          لفتحها. ويؤدي ذلك إلى تقليل المبلغ
          المحجوز كهامش، لكنه لا يقلل مقدار
          الخسارة الناتجة عن تحركات الذهب إذا
          بقي حجم الصفقة ثابتاً.
        </Paragraph>

        <Paragraph>
          فعند تداول عشر أونصات، تؤدي حركة
          الذهب بمقدار دولار واحد إلى تغير
          نتيجة المركز بعشرة دولارات قبل
          التكاليف، سواء كانت الرافعة المستخدمة
          1:10 أو أي نسبة أخرى تسمح بفتح
          حجم الصفقة نفسه.
        </Paragraph>

        <LeverageExposureChart />

        <SubHeading>
          الفرق بين رأس المال والهامش والقيمة الاسمية
        </SubHeading>

        <div className="!my-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              title: "رأس المال",
              value: 6000,
              icon: Wallet,
              description:
                "الرصيد الذي خصصه المتداول للحساب قبل فتح المركز.",
            },
            {
              title: "الهامش الأولي",
              value: 3000,
              icon: LockKeyhole,
              description:
                "المبلغ المطلوب لفتح المركز عند الرافعة المفترضة.",
            },
            {
              title: "القيمة الاسمية",
              value: 30000,
              icon: Layers3,
              description:
                "القيمة الكاملة للتعرض المالي لعشر أونصات.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#dce6ef] bg-white p-4"
              >
                <div className="flex items-center gap-2 text-[13px] font-black text-[#102747]">
                  <Icon
                    size={19}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {item.title}
                </div>

                <div className="mt-2 text-[24px] font-black text-[#102747]">
                  <Money value={item.value} />
                </div>

                <div className="mt-1 text-[12px] leading-6 text-slate-600">
                  {item.description}
                </div>
              </div>
            );
          })}
        </div>

        <SubHeading>
          متى يمكن أن يغلق الوسيط صفقة الذهب إجبارياً؟
        </SubHeading>

        <Paragraph>
          عندما تتراجع حقوق الحساب نتيجة
          الخسائر المفتوحة أو التكاليف، قد يصل
          الحساب إلى مستوى الإغلاق الإجباري
          المعروف باسم Stop Out. ويختلف هذا
          المستوى وطريقة احتسابه حسب الوسيط
          والكيان القانوني وشروط الحساب.
        </Paragraph>

        <Paragraph>
          على سبيل المثال، إذا بدأ المتداول
          برصيد 3,100 دولار وفتح مركزاً يتطلب
          هامشاً أولياً قدره 3,000 دولار،
          فلن تتوفر مساحة كبيرة لتحمل الخسائر.
          وعند افتراض مستوى إغلاق إجباري يبلغ
          50% من الهامش المستخدم، قد يغلق
          المركز قبل وصول الذهب إلى انخفاض
          قدره 10%.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-center gap-2 text-[14px] font-black text-amber-900">
            <AlertTriangle
              size={21}
              className="shrink-0"
            />

            الهامش ليس الحد الأقصى للخسارة
          </div>

          <div className="mt-2 text-[13px] leading-7 text-amber-900">
            قد تؤدي خسائر التداول إلى استنزاف
            الأموال المخصصة للحساب. كما يمكن
            أن تتجاوز الإيداع عندما لا تتوفر
            حماية الرصيد السلبي أو لا تنطبق على
            الحساب. وقد تؤثر الفجوات السعرية
            والانزلاقات في سعر الإغلاق الفعلي.
          </div>
        </div>

        <Paragraph>
          قبل دراسة أي صفقة ذهب، يمكن استخدام
          أدوات بروكر العرب لفهم العلاقة بين
          حجم العقد والهامش والمخاطر المالية.
        </Paragraph>

        <RelatedGoldTools />
      </ArticleSection>

      {/* =================================================
          SECTION 7 — COSTS
      ================================================= */}

      <ArticleSection
        id="gold-investment-costs"
        eyebrow="التكلفة الحقيقية للاستثمار"
        title="مقارنة تكاليف شراء الذهب وتداوله"
      >
        <Paragraph>
          تختلف تكلفة امتلاك الذهب عن تكلفة
          التعرض لسعره من خلال عقود الفروقات.
          وعند مقارنة الطريقتين، ينبغي حساب
          تكلفة دورة الاستثمار كاملة منذ الدخول
          وحتى الخروج، وليس التركيز على رسوم
          الشراء أو السبريد وحدهما.
        </Paragraph>

        <ComparisonTable
          title="تكاليف السبائك مقابل عقود الفروقات"
          rows={costRows}
        />

        <SubHeading>
          تفاصيل التكاليف المستخدمة في الأمثلة السابقة
        </SubHeading>

        <CostBreakdown />

        <Paragraph>
          تفترض هذه الحسابات هامش شراء ثابتاً
          بقيمة 60 دولاراً للسبيكة وخصماً
          قدره 30 دولاراً عند البيع، بالإضافة
          إلى 15 دولاراً للحفظ والتأمين.
          أما تكاليف عقود الفروقات فجرى احتسابها
          بمقدار خمسة دولارات لكل أونصة من
          التعرض الاسمي خلال فترة افتراضية
          واحدة.
        </Paragraph>

        <Paragraph>
          وقد تكون رسوم التخزين الفعلية أقل
          أو أعلى، كما يمكن أن ترتفع تكاليف
          تداول الذهب بسبب مدة الاحتفاظ وتغير
          أسعار التمويل والسبريد والانزلاق السعري.
          لذلك لا تثبت الأمثلة أن إحدى الطريقتين
          أرخص في جميع الحالات.
        </Paragraph>

        <SubHeading>
          عند أي سعر يبدأ الاستثمار بتحقيق الربح؟
        </SubHeading>

        <div className="!my-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#ead9ad] bg-[#fffbf0] p-4">
            <div className="flex items-center gap-2 text-[14px] font-black text-[#8c621d]">
              <Coins size={21} />

              نقطة تعادل السبائك
            </div>

            <div className="mt-2 text-[28px] font-black text-[#8c621d]">
              $3,105
            </div>

            <div className="mt-1 text-[12px] leading-7 text-slate-700">
              يجب أن يرتفع السعر المرجعي بنسبة
              3.5% لتغطية التكاليف الافتراضية
              البالغة 105 دولارات.
            </div>
          </div>

          <div className="rounded-xl border border-blue-200 bg-[#f1f7fd] p-4">
            <div className="flex items-center gap-2 text-[14px] font-black text-[#176ac8]">
              <ChartCandlestick size={21} />

              نقطة تعادل التداول
            </div>

            <div className="mt-2 text-[28px] font-black text-[#176ac8]">
              $3,005
            </div>

            <div className="mt-1 text-[12px] leading-7 text-slate-700">
              يحتاج المركز الذي يمثل أونصة
              واحدة إلى ارتفاع يقارب 0.17%
              لتغطية خمسة دولارات من التكاليف.
            </div>
          </div>
        </div>

        <Paragraph>
          تتغير نقطة التعادل إذا زادت فترة
          الاحتفاظ أو تغيرت الرسوم. وقد يؤدي
          تكرار عمليات التداول إلى تراكم تكاليف
          تفوق تكلفة شراء الذهب والاحتفاظ به
          دون إجراء معاملات متكررة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 8 — LONG TERM INVESTMENT
      ================================================= */}

      <ArticleSection
        id="long-term-gold-investment"
        eyebrow="الاستثمار طويل الأجل"
        title="هل شراء السبائك أفضل للاحتفاظ بالذهب لسنوات؟"
      >
        <Paragraph>
          عندما يكون الهدف الاحتفاظ بالذهب
          لعدة سنوات، تصبح طبيعة الملكية وتكاليف
          الحفظ أهم من سرعة تنفيذ عمليات البيع
          والشراء. فالذهب الفعلي المملوك دون
          تمويل أو رافعة مالية لا يتعرض للإغلاق
          الإجباري بسبب انخفاض السعر.
        </Paragraph>

        <Paragraph>
          وفي المقابل، قد يؤدي الاحتفاظ بمراكز
          عقود الفروقات لفترات طويلة إلى تراكم
          تكاليف التمويل والتبييت، بالإضافة
          إلى احتمال تغير متطلبات الهامش أو
          شروط التداول. وقد تؤثر هذه العوامل
          في النتيجة حتى إذا تحقق الاتجاه
          السعري المتوقع لاحقاً.
        </Paragraph>

        <Paragraph>
          ويستخدم بعض المستثمرين الذهب ضمن
          محافظ متنوعة، بدلاً من تخصيص كامل
          مدخراتهم له. فالذهب قد يستفيد من
          بعض فترات عدم اليقين الاقتصادي، لكنه
          قد يتراجع أيضاً عند ارتفاع العوائد
          الحقيقية أو تغير الطلب أو قوة الدولار.
        </Paragraph>

        <Paragraph>
          لفهم هذه العوامل يمكن مراجعة دراسة{" "}
          <InternalLink href={LINKS.goldInflation}>
            تأثير التضخم على أسعار الذهب
          </InternalLink>{" "}
          والاطلاع على{" "}
          <InternalLink href={LINKS.goldForecast}>
            توقعات أسعار الذهب لعام 2027
          </InternalLink>
          ، مع التعامل مع التوقعات باعتبارها
          تقديرات قابلة للتغير وليست ضمانات
          لارتفاع السعر.
        </Paragraph>

        <Note title="الذهب لا ينتج دخلاً دورياً">
          قد ترتفع قيمة الذهب بمرور الوقت،
          لكنه لا يدفع فائدة أو توزيعات أرباح
          بمجرد امتلاك المعدن. وينبغي أخذ تكلفة
          الفرصة البديلة في الحسبان عند
          مقارنته بأصول أخرى مدرة للدخل.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 9 — SHORT TERM TRADING
      ================================================= */}

      <ArticleSection
        id="short-term-gold-trading"
        eyebrow="المضاربة قصيرة الأجل"
        title="متى يكون تداول الذهب مناسباً للمضاربة؟"
      >
        <Paragraph>
          يبحث المتداول قصير الأجل عادةً عن
          الاستفادة من تحركات الأسعار خلال
          دقائق أو ساعات أو أيام. وفي هذه
          الحالة، توفر عقود الذهب الإلكترونية
          إمكانية فتح المراكز وإغلاقها دون
          استلام المعدن أو نقله إلى تاجر عند
          كل عملية بيع.
        </Paragraph>

        <Paragraph>
          لكن سرعة التنفيذ لا تعني سهولة تحقيق
          الأرباح. فقد تتحرك أسعار الذهب بصورة
          حادة عند صدور بيانات التضخم والتوظيف
          وقرارات أسعار الفائدة الأمريكية،
          وقد يتسع السبريد أو يختلف سعر التنفيذ
          خلال فترات التقلب المرتفع.
        </Paragraph>

        <Paragraph>
          ولهذا يهتم المتداولون بدراسة{" "}
          <InternalLink href={LINKS.goldTradingTime}>
            أفضل أوقات تداول الذهب
          </InternalLink>{" "}
          ومتابعة{" "}
          <InternalLink href={LINKS.economicCalendar}>
            التقويم الاقتصادي
          </InternalLink>{" "}
          وفهم{" "}
          <InternalLink href={LINKS.goldInterestRates}>
            تأثير قرارات الفيدرالي الأمريكي على الذهب
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          أهم المهارات المطلوبة قبل المضاربة على الذهب
        </SubHeading>

        <div className="!my-5 space-y-3">
          {[
            {
              title: "حساب حجم الصفقة",

              text:
                "معرفة عدد الأونصات التي يمثلها العقد ومقدار تغير الربح والخسارة مع كل حركة سعرية.",
            },
            {
              title: "تحديد المخاطرة",

              text:
                "تقدير الخسارة التي يمكن أن يتحملها الحساب عند تحرك السوق في الاتجاه المعاكس.",
            },
            {
              title: "مراقبة التكاليف",

              text:
                "احتساب السبريد والعمولات والتمويل بدلاً من الاعتماد على الربح الإجمالي فقط.",
            },
            {
              title: "فهم ظروف التنفيذ",

              text:
                "الانتباه إلى الأخبار الاقتصادية والسيولة والفجوات السعرية واحتمالية الانزلاق.",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf3fd] text-[13px] font-black text-[#176ac8]">
                {index + 1}
              </span>

              <div className="min-w-0">
                <div className="text-[14px] font-black text-[#102747]">
                  {item.title}
                </div>

                <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Paragraph>
          ويمكن استخدام حساب تجريبي لفهم
          طريقة عمل المنصة والعقود قبل المخاطرة
          بأموال حقيقية، مع تذكر أن ظروف
          التنفيذ والضغط النفسي في الحسابات
          الحقيقية قد تختلف عن الحسابات التجريبية.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 10 — OTHER GOLD PRODUCTS
      ================================================= */}

      <ArticleSection
        id="gold-bars-jewelry-etf"
        eyebrow="طرق الاستثمار المختلفة في الذهب"
        title="الفرق بين سبائك الذهب والمجوهرات وصناديق الذهب ETF"
      >
        <Paragraph>
          لا يقتصر الاستثمار في الذهب على
          شراء السبائك أو استخدام عقود الفروقات.
          فهناك منتجات متعددة تختلف في طبيعة
          الملكية والسيولة والتكاليف، ومن المهم
          معرفة هذه الفروقات قبل اختيار المنتج.
        </Paragraph>

        <GoldProductCards />

        <SubHeading>
          السبائك أم المجوهرات؟
        </SubHeading>

        <Paragraph>
          عند شراء المجوهرات يدفع المستهلك
          مقابل الذهب والتصميم والمصنعية،
          وقد لا يسترد كامل هذه التكاليف عند
          البيع. لذلك تركز السبائك الاستثمارية
          عادةً على قيمة المعدن بصورة أكبر،
          بينما توفر المجوهرات منفعة إضافية
          تتمثل في الاستخدام الشخصي.
        </Paragraph>

        <SubHeading>
          كيف تعمل صناديق الذهب ETF؟
        </SubHeading>

        <Paragraph>
          توفر بعض الصناديق المتداولة تعرضاً
          لسعر الذهب من خلال الاحتفاظ بالذهب
          الفعلي لدى جهات حفظ متخصصة. ويشتري
          المستثمر وحدات في الصندوق من خلال
          حساب استثماري، بدلاً من تخزين السبائك
          بنفسه.
        </Paragraph>

        <Paragraph>
          لكن ليست جميع المنتجات التي تحمل
          اسم الذهب مدعومة بسبائك فعلية.
          فقد تستخدم بعض المنتجات العقود
          المستقبلية أو تركز على أسهم شركات
          التعدين. كما لا يمنح شراء وحدات
          الصندوق بالضرورة حق استلام سبائك
          مباشرة، لذلك ينبغي مراجعة وثائق المنتج
          ورسومه وهيكل ملكيته.
        </Paragraph>

        <Paragraph>
          وتختلف صناديق الذهب غير الممولة
          بالرافعة عن عقود الفروقات ذات الهامش،
          إذ لا يتعرض المستثمر في الحالة الأولى
          عادةً لخطر الإغلاق المرتبط بالهامش
          عند شراء الوحدات نقداً، مع بقاء مخاطر
          انخفاض الأسعار وهيكل الصندوق.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 11 — GCC MARKETS
      ================================================= */}

      <ArticleSection
        id="gold-gcc"
        eyebrow="الذهب في الأسواق الخليجية"
        title="شراء الذهب وتداوله في السعودية والإمارات والكويت"
      >
        <Paragraph>
          يحظى الذهب باهتمام واسع في دول الخليج،
          سواء لغايات الادخار أو الاستخدام
          الشخصي أو الاستثمار. لكن سعر شراء
          السبيكة بالعملة المحلية قد يختلف عن
          التحويل المباشر لسعر الأونصة العالمي
          بسبب هوامش التجار وسعر الصرف والتكاليف
          والرسوم المطبقة على المنتج.
        </Paragraph>

        <GCCCountryCards />

        <SubHeading>
          كيف تحسب سعر غرام الذهب بالعملة المحلية؟
        </SubHeading>

        <Paragraph>
          يمكن الحصول على تقدير أولي لقيمة
          غرام الذهب الخالص من خلال قسمة سعر
          الأونصة بالدولار على 31.1035، ثم
          تحويل الناتج إلى العملة المحلية.
          ويجب تعديل القيمة حسب درجة النقاء
          وإضافة الرسوم وهوامش البيع عند
          مقارنة أسعار المنتجات الفعلية.
        </Paragraph>

        <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4">
          <div className="flex items-center gap-2 text-[14px] font-black text-[#102747]">
            <Calculator
              size={22}
              className="text-[#176ac8]"
            />

            مثال حسابي لقيمة غرام الذهب
          </div>

          <div
            dir="ltr"
            className="mt-4 rounded-lg bg-[#102747] p-4 text-center text-[17px] font-black text-white sm:text-[22px]"
          >
            $3,000 ÷ 31.1035 ≈ $96.45
          </div>

          <div className="mt-2 text-center text-[12px] leading-7 text-slate-600">
            القيمة النظرية التقريبية لغرام الذهب
            الخالص قبل التحويل إلى العملة المحلية
            وإضافة التكاليف.
          </div>
        </div>

        <Paragraph>
          أما بالنسبة للتداول الإلكتروني،
          فيجب التمييز بين توفر المنصة تقنياً
          وإمكانية تقديم خدماتها بصورة نظامية
          في بلد المستثمر. كما أن حصول المجموعة
          المالية على ترخيص دولي لا يعني أن
          جميع تراخيصها أو وسائل الحماية تنطبق
          على كل حساب.
        </Paragraph>

        <Paragraph>
          يمكن مراجعة{" "}
          <InternalLink href={LINKS.licenses}>
            دليل تراخيص شركات التداول
          </InternalLink>{" "}
          والاطلاع على شرح{" "}
          <InternalLink href={LINKS.verifyLicense}>
            كيفية التحقق من ترخيص شركة التداول
          </InternalLink>{" "}
          قبل التعامل مع أي وسيط. أما رسوم
          وضرائب الذهب المادي فينبغي التحقق
          منها محلياً بحسب نوع المنتج ونقائه
          والقواعد السارية وقت الشراء.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 12 — GOLD BROKERS
      ================================================= */}

      <ArticleSection
        id="gold-trading-brokers"
        eyebrow="مقارنة وسطاء تداول الذهب"
        title="شركات تداول الذهب عبر الإنترنت"
      >
        <Paragraph>
          إذا كان الهدف دراسة التداول على
          تحركات أسعار الذهب بدلاً من شراء
          السبائك، فمن المهم مقارنة شركات
          التداول وفق مجموعة من المعايير،
          تتجاوز شهرة الشركة أو الحد الأدنى
          للإيداع.
        </Paragraph>

        <Paragraph>
          وتشمل المعايير حجم عقد XAUUSD،
          وأقل حجم صفقة، والسبريد، والعمولات،
          وتكاليف التمويل، ومتطلبات الهامش،
          والكيان القانوني الذي سيقدم الخدمة
          للمستثمر في بلد إقامته.
        </Paragraph>

        <GoldBrokerCards brokers={brokers} />

        <Paragraph>
          لا تمثل الشركات المعروضة ترتيباً
          لأفضل ثلاثة وسطاء، ويمكن الاطلاع
          على المقارنة التحريرية المخصصة ضمن
          صفحة{" "}
          <InternalLink href={LINKS.goldBrokers}>
            أفضل شركات تداول الذهب
          </InternalLink>
          ، أو استكشاف الأسواق الأخرى عبر
          دليل{" "}
          <InternalLink href={LINKS.commodities}>
            أفضل شركات تداول السلع
          </InternalLink>
          .
        </Paragraph>

        <Paragraph>
          كما تتيح صفحة{" "}
          <InternalLink href={LINKS.compare}>
            مقارنة شركات التداول
          </InternalLink>{" "}
          دراسة الفروقات بين الوسطاء قبل
          اتخاذ القرار، مع ضرورة مراجعة
          مواصفات الذهب وشروط الحساب الفعلية
          لدى كل شركة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 13 — INVESTMENT DECISION
      ================================================= */}

      <ArticleSection
        id="choose-gold-investment"
        eyebrow="اتخاذ القرار الاستثماري"
        title="كيف تختار بين شراء الذهب وتداوله حسب هدفك؟"
      >
        <Paragraph>
          يبدأ الاختيار الصحيح بتحديد الهدف
          من التعرض للذهب. فالشخص الذي يرغب
          في الاحتفاظ بجزء من مدخراته على
          شكل أصل مادي يختلف عن المتداول
          الذي يسعى إلى التعامل مع التحركات
          السعرية خلال اليوم.
        </Paragraph>

        <InvestmentDecisionCards />

        <SubHeading>
          خمسة أسئلة قبل اتخاذ القرار
        </SubHeading>

        <div className="!my-5 space-y-2.5">
          {[
            "هل أريد امتلاك الذهب نفسه أم التعرض لتغير سعره؟",

            "هل أحتاج إلى الأموال خلال الأشهر المقبلة أم أستطيع الاحتفاظ بها لسنوات؟",

            "ما مقدار الخسارة الذي يمكن تحمله دون التأثير في الالتزامات الأساسية؟",

            "هل أفهم جميع تكاليف الشراء والبيع أو التداول والتمويل؟",

            "هل أمتلك المعرفة الكافية لإدارة مركز مالي يستخدم الرافعة المالية؟",
          ].map((question, index) => (
            <div
              key={question}
              className="flex items-center gap-3 rounded-lg border border-[#dce6ef] bg-white p-3.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[12px] font-black text-white">
                {index + 1}
              </span>

              <span className="text-[13px] font-bold leading-7 text-slate-700">
                {question}
              </span>
            </div>
          ))}
        </div>

        <Paragraph>
          ليس ضرورياً الاختيار بين الطريقتين
          بصورة مطلقة. فقد يستخدم بعض المستثمرين
          الذهب الفعلي أو صناديق الذهب ضمن
          استثمارات طويلة الأجل، ويخصصون بصورة
          منفصلة جزءاً آخر من الأموال للتداول
          قصير الأجل. لكن الجمع بين المنتجات
          لا يضمن التنويع إذا كانت جميع المراكز
          تتعرض للمخاطر السعرية نفسها.
        </Paragraph>

        <Paragraph>
          وينبغي كذلك عدم استخدام الأموال
          المخصصة للطوارئ أو النفقات الأساسية
          في التداول بالرافعة المالية، لأن
          الخسائر قد تحدث بسرعة تفوق قدرة
          المتداول على تعويضها.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 14 — CONCLUSION
      ================================================= */}

      <ArticleSection
        id="conclusion"
        eyebrow="الخلاصة النهائية"
        title="تداول الذهب أم شراء السبائك: أيهما أفضل؟"
      >
        <Paragraph>
          يمكن أن يكون شراء السبائك أكثر
          توافقاً مع هدف امتلاك الذهب الفعلي
          والاحتفاظ به لفترات طويلة، بينما
          يوفر تداول الذهب عبر عقود الفروقات
          مرونة أكبر في التعامل مع التحركات
          السعرية، لكنه يتضمن مخاطر إضافية
          تتعلق بالرافعة المالية والهامش والتنفيذ.
        </Paragraph>

        <Paragraph>
          أظهرت الأمثلة المالية أن الربح
          الإجمالي لتحرك سعر أونصة واحدة
          يمكن أن يكون متشابهاً سواء تم
          امتلاكها مادياً أو تداول عقد يمثلها،
          قبل احتساب التكاليف. أما زيادة
          حجم المركز إلى عشر أونصات فتؤدي
          إلى تضخيم الربح والخسارة المحتملين
          معاً.
        </Paragraph>

        <Paragraph>
          لذلك لا ينبغي اعتبار التداول بديلاً
          مباشراً عن الادخار في الذهب، ولا
          ينبغي اعتبار شراء السبائك ضماناً
          للربح. يعتمد القرار على الهدف
          والأفق الزمني والملكية المطلوبة
          والتكاليف والقدرة على تحمل المخاطر.
        </Paragraph>

        <RelatedGoldGuides />

        <FinalCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 15 — FAQ
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة المستثمرين والمتداولين"
        title="الأسئلة الشائعة حول تداول الذهب وشراء السبائك"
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
          SECTION 16 — OFFICIAL SOURCES
      ================================================= */}

      <ArticleSection
        id="sources"
        eyebrow="المراجع والمصادر الرسمية"
        title="المصادر المستخدمة في إعداد المقال"
      >
        <Paragraph>
          اعتمد فريق تحرير بروكر العرب على
          المعلومات المنشورة لدى مجلس الذهب
          العالمي بشأن طرق الاستثمار في الذهب،
          والمعلومات الرقابية المنشورة لدى
          هيئة الرقابة المالية البريطانية
          بشأن مخاطر عقود الفروقات والرافعة
          المالية.
        </Paragraph>

        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4">
          <div className="flex items-start gap-2.5">
            <Info
              size={19}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">
              جميع الأسعار والتكاليف والرافعة
              المالية المستخدمة في الأمثلة
              الحسابية افتراضية ولأغراض تعليمية.
              ولا تمثل أسعار السوق الحالية
              أو عروض شركات التداول. كما أن
              القواعد الرقابية البريطانية لا
              تنطبق بالضرورة على الحسابات
              المفتوحة لدى كيانات خاضعة لجهات
              تنظيمية أخرى.
            </p>
          </div>
        </div>

        <div className="!mt-3 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="text-[12px] leading-7 text-amber-900">
            <strong>تحذير المخاطر: </strong>
            ينطوي الاستثمار في الذهب وتداوله
            على مخاطر مالية. وقد تؤدي عقود
            الفروقات ذات الرافعة المالية إلى
            خسارة كامل الأموال المخصصة للتداول،
            أو أكثر في بعض الحالات. المحتوى
            تعليمي ولا يمثل استشارة مالية
            شخصية أو توصية بالشراء أو البيع
            أو ضماناً للعوائد المستقبلية.
          </div>
        </div>
      </ArticleSection>

    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */
