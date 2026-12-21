import type { ReactNode } from "react";
import Link from "next/link";
import {
  Landmark,
  Globe2,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Coins,
  Banknote,
  Scale,
  ChartNoAxesCombined,
  ChartColumnIncreasing,
  ArrowLeft,
  ExternalLink,
  Vault,
  Layers3,
  Wallet,
  CircleDollarSign,
  CalendarDays,
  Info,
  CheckCircle2,
  Star,
  BookOpen,
  Building2,
  Target,
  ArrowDownUp,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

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

const SLUG = "why-central-banks-buy-gold";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const ARTICLE = {
  title: "لماذا تشتري البنوك المركزية الذهب؟",

  seoTitle: "لماذا تشتري البنوك المركزية الذهب؟",

  shortTitle: "مشتريات البنوك المركزية للذهب",

  description:
    "تعرف على أسباب شراء البنوك المركزية للذهب، وأكبر احتياطيات الذهب في العالم والدول العربية، وتطور المشتريات وتأثيرها على أسعار الذهب والدولار.",

  subcategory: "الأسواق والاقتصاد",

  author: "فريق بروكر العرب",

  published: "2026-12-21",

  modified: "2026-12-21",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  goldForecast:
    "/articles/gold-price-forecast-2027",

  goldDollar:
    "/articles/gold-us-dollar-relationship",

  goldYields:
    "/articles/us-treasury-yields-impact-on-gold",

  goldFed:
    "/articles/gold-reaction-fed-decisions",

  goldInflation:
    "/articles/us-inflation-impact-on-gold",

  physicalGold:
    "/articles/gold-trading-vs-physical-gold",

  bestGoldTime:
    "/articles/best-time-to-trade-gold",

  goldJobs:
    "/articles/us-jobs-report-impact-on-gold",

  bestGoldBrokers:
    "/best-brokers/gold",

  economicCalendar:
    "/tools/economic-calendar",
};

/* =========================================================
   SOURCES
========================================================= */

const SOURCES = [
  {
    title: "مجلس الذهب العالمي – الطلب على الذهب في الربع الثالث 2026",
    url: "https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-q3-2026/central-banks",
    description:
      "تقديرات صافي مشتريات البنوك المركزية العالمية خلال الأشهر التسعة الأولى من 2026.",
  },
  {
    title: "مجلس الذهب العالمي – مشتريات البنوك المركزية في أكتوبر 2026",
    url: "https://www.gold.org/goldhub/gold-focus/2026/12/central-bank-gold-buying-marches-october",
    description:
      "المشتريات والمبيعات المعلنة حسب الدولة خلال أكتوبر ومنذ بداية العام.",
  },
  {
    title: "مجلس الذهب العالمي – تقرير الطلب السنوي 2025",
    url: "https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-full-year-2025/central-banks",
    description:
      "المقارنة السنوية بين مشتريات 2024 و2025.",
  },
  {
    title: "مجلس الذهب العالمي – تقرير الطلب السنوي 2024",
    url: "https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-full-year-2024/central-banks",
    description:
      "المتوسط التاريخي لمشتريات البنوك المركزية خلال الفترة 2010–2021.",
  },
  {
    title: "مجلس الذهب العالمي – مسح احتياطيات البنوك المركزية 2026",
    url: "https://www.gold.org/goldhub/research/central-bank-gold-reserves-survey-2026",
    description:
      "اتجاهات إدارة احتياطيات الذهب وتوقعات البنوك المركزية.",
  },
  {
    title: "احتياطيات الذهب الرسمية حسب الدولة",
    url: "https://www.gold.org/goldhub/data/gold-reserves-by-country",
    description:
      "قاعدة بيانات مجلس الذهب العالمي لاحتياطيات الذهب الرسمية.",
  },
  {
    title: "جدول احتياطيات الذهب – إصدار نوفمبر 2026",
    url: "https://www.goldreporter.de/wp-content/uploads/2026/11/Weltweite-Goldreserven-11-2026.pdf",
    description:
      "نسخة منشورة من جدول احتياطيات الذهب، مع تواريخ البيانات الخاصة بكل دولة.",
  },
  {
    title: "رويترز – تطورات احتياطيات الذهب الصينية",
    url: "https://www.reuters.com/markets/asia/china-set-become-third-largest-country-holder-official-gold-reserves-2026-12-07/",
    description:
      "تحديث احتياطيات الصين خلال نوفمبر 2026.",
  },
];

/* =========================================================
   SEO
========================================================= */

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "ar",

  slug: SLUG,

  title: ARTICLE.title,

  seoTitle: ARTICLE.seoTitle,

  description: ARTICLE.description,

  category: CATEGORY,

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "احتياطيات الذهب لدى البنوك المركزية وتأثير مشتريات الذهب على الأسواق العالمية",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "الذهب",
    "البنوك المركزية",
    "احتياطيات الذهب",
    "أسعار الذهب",
    "الاقتصاد العالمي",
    "الدولار الأمريكي",
  ],

  keywords: [
    "لماذا تشتري البنوك المركزية الذهب",
    "مشتريات البنوك المركزية من الذهب",
    "احتياطيات الذهب في العالم",
    "احتياطيات الذهب في الدول العربية",
    "أكبر الدول امتلاكا للذهب",
    "مشتريات الصين من الذهب",
    "احتياطيات الذهب 2026",
    "البنوك المركزية والذهب 2027",
    "تأثير شراء الذهب على الأسعار",
    "احتياطي الذهب والدولار",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Central Bank Gold Reserves",
    },
    {
      "@type": "Thing",
      name: "Gold",
    },
    {
      "@type": "Thing",
      name: "Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "International Reserves",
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
    id: "gold-reserves",
    label: "ما هي احتياطيات الذهب؟",
  },
  {
    id: "why-central-banks-buy-gold",
    label: "أسباب شراء البنوك المركزية للذهب",
  },
  {
    id: "historical-purchases",
    label: "تطور مشتريات الذهب عالمياً",
  },
  {
    id: "central-bank-buyers-2026",
    label: "أكبر مشتري الذهب في 2026",
  },
  {
    id: "largest-gold-reserves",
    label: "أكبر احتياطيات الذهب في العالم",
  },
  {
    id: "arab-gold-reserves",
    label: "احتياطيات الذهب في الدول العربية",
  },
  {
    id: "china-gold-reserves",
    label: "لماذا تشتري الصين الذهب؟",
  },
  {
    id: "gold-dollar-bonds",
    label: "الذهب والدولار والسندات",
  },
  {
    id: "gold-buying-storage",
    label: "كيفية شراء الذهب وتخزينه",
  },
  {
    id: "gold-price-impact",
    label: "تأثير المشتريات على أسعار الذهب",
  },
  {
    id: "central-bank-gold-outlook-2027",
    label: "توقعات مشتريات الذهب في 2027",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   GOLD RESERVES DATA
   November 2026 published snapshot
========================================================= */

type GoldReserve = {
  name: string;
  flag: string;
  tonnes: number;
  date: string;
};

const WORLD_RESERVES: GoldReserve[] = [
  {
    name: "الولايات المتحدة",
    flag: "us",
    tonnes: 8133.5,
    date: "إصدار نوفمبر 2026",
  },
  {
    name: "ألمانيا",
    flag: "de",
    tonnes: 3349.1,
    date: "إصدار نوفمبر 2026",
  },
  {
    name: "إيطاليا",
    flag: "it",
    tonnes: 2451.8,
    date: "إصدار نوفمبر 2026",
  },
  {
    name: "فرنسا",
    flag: "fr",
    tonnes: 2437.0,
    date: "إصدار نوفمبر 2026",
  },
  {
    name: "الصين",
    flag: "cn",
    tonnes: 2409.6,
    date: "سبتمبر 2026",
  },
  {
    name: "روسيا",
    flag: "ru",
    tonnes: 2264.3,
    date: "سبتمبر 2026",
  },
  {
    name: "سويسرا",
    flag: "ch",
    tonnes: 1039.9,
    date: "أغسطس 2026",
  },
  {
    name: "الهند",
    flag: "in",
    tonnes: 880.5,
    date: "سبتمبر 2026",
  },
  {
    name: "اليابان",
    flag: "jp",
    tonnes: 846,
    date: "سبتمبر 2026",
  },
  {
    name: "بولندا",
    flag: "pl",
    tonnes: 672.9,
    date: "سبتمبر 2026",
  },
];

const ARAB_RESERVES: GoldReserve[] = [
  {
    name: "السعودية",
    flag: "sa",
    tonnes: 323.1,
    date: "أغسطس 2026",
  },
  {
    name: "لبنان",
    flag: "lb",
    tonnes: 286.8,
    date: "مارس 2025",
  },
  {
    name: "العراق",
    flag: "iq",
    tonnes: 175.6,
    date: "أغسطس 2026",
  },
  {
    name: "الجزائر",
    flag: "dz",
    tonnes: 173.6,
    date: "أغسطس 2026",
  },
  {
    name: "ليبيا",
    flag: "ly",
    tonnes: 146.7,
    date: "أبريل 2026",
  },
  {
    name: "مصر",
    flag: "eg",
    tonnes: 130,
    date: "سبتمبر 2026",
  },
  {
    name: "قطر",
    flag: "qa",
    tonnes: 115.2,
    date: "أغسطس 2026",
  },
  {
    name: "الأردن",
    flag: "jo",
    tonnes: 79.8,
    date: "سبتمبر 2026",
  },
  {
    name: "الكويت",
    flag: "kw",
    tonnes: 79,
    date: "أغسطس 2026",
  },
  {
    name: "الإمارات",
    flag: "ae",
    tonnes: 72.8,
    date: "أغسطس 2026",
  },
  {
    name: "المغرب",
    flag: "ma",
    tonnes: 22.1,
    date: "أغسطس 2026",
  },
  {
    name: "تونس",
    flag: "tn",
    tonnes: 6.8,
    date: "سبتمبر 2026",
  },
  {
    name: "سلطنة عمان",
    flag: "om",
    tonnes: 6.7,
    date: "مارس 2025",
  },
  {
    name: "البحرين",
    flag: "bh",
    tonnes: 4.7,
    date: "أغسطس 2026",
  },
];

/* =========================================================
   REPORTED GOLD PURCHASES
   January–October 2026
========================================================= */

const GOLD_BUYERS = [
  {
    name: "بولندا",
    flag: "pl",
    tonnes: 140,
  },
  {
    name: "الصين",
    flag: "cn",
    tonnes: 129,
  },
  {
    name: "أوزبكستان",
    flag: "uz",
    tonnes: 63,
  },
  {
    name: "كازاخستان",
    flag: "kz",
    tonnes: 35,
  },
  {
    name: "التشيك",
    flag: "cz",
    tonnes: 18,
  },
  {
    name: "الأردن",
    flag: "jo",
    tonnes: 8,
  },
  {
    name: "ماليزيا",
    flag: "my",
    tonnes: 7,
  },
];

const GOLD_SELLERS = [
  {
    name: "تركيا",
    flag: "tr",
    tonnes: 83,
  },
  {
    name: "روسيا",
    flag: "ru",
    tonnes: 72,
  },
];

/* =========================================================
   REASONS
========================================================= */

const GOLD_REASONS = [
  {
    icon: Layers3,
    title: "تنويع الاحتياطيات",
    description:
      "تقليل الاعتماد على عملة أو أصل مالي واحد وتوزيع المخاطر بين الذهب والعملات والسندات.",
    color: "blue",
  },
  {
    icon: ShieldCheck,
    title: "الحماية خلال الأزمات",
    description:
      "الاحتفاظ بأصل عالمي يمكن استخدامه ضمن إدارة الاحتياطيات في فترات الاضطراب الاقتصادي.",
    color: "green",
  },
  {
    icon: Coins,
    title: "الحفاظ على القيمة",
    description:
      "السعي للمحافظة على القوة الشرائية للاحتياطيات على المدى الطويل، رغم تقلبات الذهب قصيرة الأجل.",
    color: "gold",
  },
  {
    icon: Landmark,
    title: "تقليل مخاطر الطرف المقابل",
    description:
      "الذهب المملوك فعلياً لا يعتمد على التزام جهة مصدرة بسداد قيمته كما هي الحال في السندات.",
    color: "blue",
  },
  {
    icon: Globe2,
    title: "المخاطر الجيوسياسية",
    description:
      "تعزيز مرونة الاحتياطيات وتقليل بعض أوجه التعرض المالي الخارجي.",
    color: "green",
  },
  {
    icon: CircleDollarSign,
    title: "تنويع التعرض للدولار",
    description:
      "زيادة حصة أصول الاحتياطيات التي لا تمثل التزاماً مالياً مقوماً بالدولار.",
    color: "gold",
  },
  {
    icon: Vault,
    title: "السيولة الاستراتيجية",
    description:
      "الاحتفاظ بأصل يمكن بيعه أو استخدامه في بعض عمليات التمويل وإدارة الاحتياطيات.",
    color: "blue",
  },
];

/* =========================================================
   BROKERS
========================================================= */

type BrokerRow = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

const FEATURED_BROKERS = [
  {
    slug: "exness",
    aliases: ["exness"],
    description:
      "اطلع على حسابات تداول الذهب ومواصفات العقود والسبريد ومتطلبات الهامش.",
  },
  {
    slug: "xs",
    aliases: ["xs"],
    description:
      "قارن شروط تداول المعادن الثمينة وأنواع الحسابات وتكاليف التداول.",
  },
  {
    slug: "icmarkets",
    aliases: ["icmarkets", "ic-markets"],
    description:
      "تعرف على حسابات تداول الذهب وظروف التسعير والتنفيذ وتكاليف العقود.",
  },
];

async function getFeaturedBrokers() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("brokers")
    .select(
      "slug,name,name_en,logo,rating,real_account_url"
    )
    .in(
      "slug",
      FEATURED_BROKERS.flatMap((item) => item.aliases)
    )
    .eq("publication_status", "published")
    .eq("is_full_review", true);

  if (error || !data) {
    return [];
  }

  const rows = data as BrokerRow[];

  return FEATURED_BROKERS.flatMap((item) => {
    const broker = rows.find((row) =>
      item.aliases.includes(row.slug)
    );

    if (!broker) {
      return [];
    }

    return [
      {
        ...broker,
        description: item.description,
      },
    ];
  });
}

/* =========================================================
   SHARED UI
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
      className="font-bold text-[#176ac8] underline decoration-[#176ac8]/25 underline-offset-4 transition hover:text-[#102747]"
    >
      {children}
    </Link>
  );
}

function NumberValue({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <bdi
      dir="ltr"
      className={`inline-block tabular-nums ${className}`}
    >
      {children}
    </bdi>
  );
}

function formatTonnes(value: number) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

function CountryFlag({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={`علم ${name}`}
      width={36}
      height={24}
      loading="lazy"
      className="!m-0 !h-[20px] !w-[30px] shrink-0 rounded-[3px] object-cover shadow-sm ring-1 ring-black/5 sm:!h-[24px] sm:!w-[36px]"
    />
  );
}

function Panel({
  title,
  icon,
  children,
  footnote,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-[#f4f7fa] sm:my-7 sm:rounded-2xl">
      <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5 text-white sm:px-5 sm:py-4">
        {icon && (
          <span className="flex shrink-0 items-center justify-center text-[#e1b95c]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[13px] font-black leading-6 !text-white sm:text-base lg:text-[17px]">
          {title}
        </h3>
      </div>

      <div className="p-2.5 sm:p-4">
        {children}
      </div>

      {footnote && (
        <div className="border-t border-slate-200 bg-white/50 px-3.5 py-2.5 text-[10px] leading-5 text-slate-500 sm:px-5 sm:text-[11px]">
          {footnote}
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  description,
  color = "blue",
}: {
  label: string;
  value: string;
  description: string;
  color?: "blue" | "gold" | "green";
}) {
  const colors = {
    blue:
      "border-blue-100 bg-[#edf4fc] text-[#176ac8]",
    gold:
      "border-amber-100 bg-[#fffbec] text-amber-700",
    green:
      "border-emerald-100 bg-[#ecfaf5] text-emerald-700",
  };

  return (
    <div
      className={`rounded-xl border px-2.5 py-3 text-center sm:px-4 sm:py-5 ${colors[color]}`}
    >
      <div className="text-[10px] font-bold leading-5 sm:text-xs">
        {label}
      </div>

      <div className="my-1 text-[22px] font-black leading-tight sm:my-2 sm:text-3xl">
        <NumberValue>{value}</NumberValue>
      </div>

      <div className="text-[10px] leading-5 text-slate-600 sm:text-xs">
        {description}
      </div>
    </div>
  );
}

/* =========================================================
   REASONS GRID
========================================================= */

function ReasonsGrid() {
  const colors: Record<string, string> = {
    blue: "bg-[#edf4fc] text-[#176ac8]",
    green: "bg-emerald-50 text-emerald-700",
    gold: "bg-amber-50 text-amber-700",
  };

  return (
    <Panel
      title="أهم أسباب الاحتفاظ بالذهب لدى البنوك المركزية"
      icon={<Landmark size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {GOLD_REASONS.map(
          ({ icon: Icon, title, description, color }, index) => (
            <div
              key={title}
              className={`rounded-xl border border-slate-200 bg-white p-3 sm:p-4 ${
                index === GOLD_REASONS.length - 1
                  ? "lg:col-span-2"
                  : ""
              }`}
            >
              <div className="mb-1.5 flex items-center gap-2.5 sm:mb-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-11 sm:w-11 ${colors[color]}`}
                >
                  <Icon size={21} />
                </span>

                <h4 className="!m-0 text-[12px] font-black leading-5 text-[#102747] sm:text-sm">
                  {title}
                </h4>
              </div>

              <div className="text-[11px] leading-6 text-slate-600 sm:text-[12px] sm:leading-7">
                {description}
              </div>
            </div>
          )
        )}
      </div>
    </Panel>
  );
}

/* =========================================================
   HISTORICAL PURCHASES
========================================================= */

function HistoricalPurchases() {
  const history = [
    {
      year: "2010–2021",
      value: "473",
      label: "متوسط سنوي",
      color: "bg-slate-400",
      width: 43.3,
    },
    {
      year: "2022",
      value: "+1,000",
      label: "أكثر من ألف طن",
      color: "bg-[#176ac8]",
      width: 91.5,
    },
    {
      year: "2023",
      value: "+1,000",
      label: "أكثر من ألف طن",
      color: "bg-[#176ac8]",
      width: 91.5,
    },
    {
      year: "2024",
      value: "1,092.4",
      label: "إجمالي العام",
      color: "bg-[#176ac8]",
      width: 100,
    },
    {
      year: "2025",
      value: "863.3",
      label: "إجمالي العام",
      color: "bg-amber-500",
      width: 79,
    },
    {
      year: "2026",
      value: "675",
      label: "يناير – سبتمبر",
      color: "bg-emerald-500",
      width: 61.8,
    },
  ];

  return (
    <Panel
      title="صافي مشتريات البنوك المركزية من الذهب"
      icon={<ChartColumnIncreasing size={22} />}
      footnote={
        <>
          الأرقام بالطن المتري. قيمتا 2022 و2023 تمثلان
          حداً أدنى تقريبياً وليستا إجماليين دقيقين.
          بيانات 2026 تغطي تسعة أشهر فقط. المصدر:
          تقارير مجلس الذهب العالمي، وقد تخضع التقديرات للمراجعة.
        </>
      }
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-semibold text-slate-600 sm:text-xs">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#176ac8]" />
            سنوات كاملة
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
            بيانات جزئية
          </span>

          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-400" />
            متوسط تاريخي
          </span>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {history.map((item) => (
            <div
              key={item.year}
              className="grid grid-cols-[76px_minmax(0,1fr)_65px] items-center gap-2 sm:grid-cols-[125px_minmax(0,1fr)_105px] sm:gap-4"
            >
              <div>
                <NumberValue className="text-[12px] font-black text-[#102747] sm:text-sm">
                  {item.year}
                </NumberValue>

                <div className="text-[9px] text-slate-500 sm:text-[11px]">
                  {item.label}
                </div>
              </div>

              <div className="h-4 overflow-hidden rounded-md bg-slate-100 sm:h-7">
                <div
                  className={`h-full rounded-md ${item.color}`}
                  style={{ width: `${item.width}%` }}
                />
              </div>

              <div className="text-left">
                <NumberValue className="text-[12px] font-black text-[#102747] sm:text-base">
                  {item.value}
                </NumberValue>

                <span className="mr-1 hidden text-[10px] text-slate-500 sm:inline">
                  طن
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        <StatCard
          label="الربع الثالث 2025"
          value="226.3"
          description="طن"
        />

        <StatCard
          label="الربع الثالث 2026"
          value="321.2"
          description="طن"
          color="green"
        />

        <StatCard
          label="النمو السنوي"
          value="+42%"
          description="الربع الثالث"
          color="gold"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   CENTRAL BANK BUYERS
========================================================= */

function BuyersChart() {
  return (
    <Panel
      title="أبرز البنوك المركزية المشترية للذهب في 2026"
      icon={<TrendingUp size={22} />}
      footnote="صافي المشتريات المعلنة خلال يناير–أكتوبر 2026، وفق البيانات المتاحة في تقرير مجلس الذهب العالمي المنشور في 3 ديسمبر 2026. لا يشمل جميع المشتريات العالمية المقدرة."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {GOLD_BUYERS.map((item, index) => (
          <div
            key={item.flag}
            className={`grid grid-cols-[105px_minmax(0,1fr)_57px] items-center gap-2 px-2.5 py-3 sm:grid-cols-[170px_minmax(0,1fr)_100px] sm:gap-4 sm:px-4 sm:py-3.5 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f6f8fb]"
            }`}
          >
            <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
              <CountryFlag
                code={item.flag}
                name={item.name}
              />

              <span className="text-[11px] font-black text-[#102747] sm:text-[13px]">
                {item.name}
              </span>
            </div>

            <div className="h-3.5 overflow-hidden rounded-full bg-slate-100 sm:h-5">
              <div
                className="h-full rounded-full bg-gradient-to-l from-[#176ac8] to-[#55a5e7]"
                style={{
                  width: `${(item.tonnes / 140) * 100}%`,
                }}
              />
            </div>

            <div className="text-left text-[11px] font-black text-[#176ac8] sm:text-sm">
              <NumberValue>
                {`+${item.tonnes}`}
              </NumberValue>

              <span className="mr-1 text-[10px]">
                طن
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        {GOLD_SELLERS.map((item) => (
          <div
            key={item.flag}
            className="flex items-center justify-between gap-2 rounded-xl border border-red-100 bg-red-50/70 p-2.5 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <CountryFlag
                code={item.flag}
                name={item.name}
              />

              <div className="text-[11px] font-bold text-[#102747] sm:text-sm">
                {item.name}
              </div>
            </div>

            <div className="text-left">
              <div className="text-[12px] font-black text-red-700 sm:text-lg">
                <NumberValue>
                  {`-${item.tonnes}`}
                </NumberValue>
                <span className="mr-1 text-[10px]">
                  طن
                </span>
              </div>

              <div className="text-[9px] text-red-600 sm:text-[10px]">
                صافي مبيعات
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   REPORTED VS ESTIMATED DEMAND
========================================================= */

function ReportedDemandPanel() {
  return (
    <Panel
      title="المشتريات المعلنة مقابل الطلب العالمي المقدر"
      icon={<Scale size={22} />}
      footnote="الربع الثالث من 2026. قد تنتج الفجوة عن تأخر الإفصاح أو عدم إعلان بعض المؤسسات عن معاملاتها، إلى جانب منهجية التقدير."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-600 sm:text-sm">
            الطلب العالمي المقدر
          </span>

          <span className="text-lg font-black text-[#102747] sm:text-2xl">
            <NumberValue>321.2</NumberValue>
            <span className="mr-1 text-xs">طن</span>
          </span>
        </div>

        <div
          dir="ltr"
          className="flex h-8 overflow-hidden rounded-lg sm:h-12"
        >
          <div className="flex w-[37.4%] items-center justify-center bg-[#176ac8] text-[11px] font-black text-white sm:text-sm">
            37%
          </div>

          <div className="flex flex-1 items-center justify-center bg-[#d6e2ef] text-[11px] font-black text-[#102747] sm:text-sm">
            63%
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-4">
          <div className="rounded-lg bg-[#edf4fc] p-3 text-center">
            <div className="text-[10px] font-bold text-[#176ac8] sm:text-xs">
              المشتريات المعلنة
            </div>

            <div className="mt-1 text-lg font-black text-[#176ac8] sm:text-2xl">
              <NumberValue>120</NumberValue>
              <span className="mr-1 text-xs">طن</span>
            </div>
          </div>

          <div className="rounded-lg bg-slate-100 p-3 text-center">
            <div className="text-[10px] font-bold text-slate-600 sm:text-xs">
              الفجوة التقديرية
            </div>

            <div className="mt-1 text-lg font-black text-[#102747] sm:text-2xl">
              <NumberValue>201.2</NumberValue>
              <span className="mr-1 text-xs">طن</span>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   WORLD RESERVES TABLE
========================================================= */

function WorldReservesTable() {
  return (
    <Panel
      title="أكبر الدول امتلاكاً لاحتياطيات الذهب"
      icon={<Globe2 size={22} />}
      footnote="ترتيب مستند إلى نسخة بيانات نوفمبر 2026، وليس ترتيباً لحظياً. تستبعد القائمة المؤسسات الدولية مثل صندوق النقد الدولي والبنك المركزي الأوروبي."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full table-fixed border-collapse text-right">
          <thead className="bg-[#e8f0f9] text-[#102747]">
            <tr>
              <th className="w-[10%] px-1 py-3 text-center text-[10px] font-black sm:w-[7%] sm:text-xs">
                #
              </th>

              <th className="w-[37%] px-1.5 py-3 text-[11px] font-black sm:w-[30%] sm:px-4 sm:text-xs">
                الدولة
              </th>

              <th className="w-[28%] px-1 py-3 text-center text-[10px] font-black sm:w-[23%] sm:text-xs">
                الاحتياطي (طن)
              </th>

              <th className="hidden w-[20%] py-3 text-center text-xs font-black lg:table-cell">
                الحجم النسبي
              </th>

              <th className="px-1 py-3 text-center text-[10px] font-black sm:text-xs">
                تاريخ البيانات
              </th>
            </tr>
          </thead>

          <tbody>
            {WORLD_RESERVES.map((item, index) => (
              <tr
                key={item.flag}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fb]"
                }`}
              >
                <td className="px-1 py-3 text-center text-[11px] font-bold text-slate-500 sm:py-4 sm:text-xs">
                  {index + 1}
                </td>

                <td className="px-1.5 py-3 sm:px-4">
                  <div className="flex items-center gap-1.5 sm:gap-3">
                    <CountryFlag
                      code={item.flag}
                      name={item.name}
                    />

                    <span className="text-[10px] font-black leading-5 text-[#102747] sm:text-[13px]">
                      {item.name}
                    </span>
                  </div>
                </td>

                <td className="px-1 py-3 text-center text-[11px] font-black text-[#176ac8] sm:text-sm">
                  <NumberValue>
                    {formatTonnes(item.tonnes)}
                  </NumberValue>
                </td>

                <td className="hidden px-3 lg:table-cell">
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#176ac8]"
                      style={{
                        width: `${
                          (item.tonnes / 8133.5) * 100
                        }%`,
                      }}
                    />
                  </div>
                </td>

                <td className="px-1 py-3 text-center text-[9px] leading-4 text-slate-500 sm:px-3 sm:text-[11px]">
                  {item.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 rounded-xl border border-amber-100 bg-[#fffbeb] px-3 py-3 sm:px-4">
        <div className="flex items-start gap-2.5">
          <Info
            size={18}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px]">
            <strong className="font-black">
              تحديث نوفمبر 2026:
            </strong>{" "}
            ارتفعت احتياطيات الصين إلى نحو{" "}
            <NumberValue>2,455.3</NumberValue> طن، وهو
            مستوى يتجاوز القيم المسجلة لإيطاليا وفرنسا
            في الجدول أعلاه. ومع ذلك، تتطلب المقارنة
            النهائية بين الدول بيانات متزامنة.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   ARAB GOLD RESERVES
========================================================= */

function ArabReservesGrid() {
  return (
    <Panel
      title="احتياطيات الذهب الرسمية في الدول العربية"
      icon={<Coins size={22} />}
      footnote="المصدر: جدول احتياطيات الذهب في إصدار نوفمبر 2026. تختلف تواريخ البيانات بين الدول. لم تدرج الدول التي لا تتوافر لها في هذه المقارنة بيانات حديثة وقابلة للمقارنة."
    >
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
        {ARAB_RESERVES.map((item) => (
          <div
            key={item.flag}
            className="flex min-w-0 flex-col items-center rounded-xl border border-slate-200 bg-white px-1.5 py-2.5 text-center sm:px-3 sm:py-4"
          >
            <div className="flex min-h-[23px] items-center justify-center gap-1.5 sm:flex-wrap sm:gap-2">
              <CountryFlag
                code={item.flag}
                name={item.name}
              />

              <span className="text-[10px] font-black leading-4 text-[#102747] sm:text-[12px]">
                {item.name}
              </span>
            </div>

            <div className="mt-2 text-lg font-black leading-tight text-[#176ac8] sm:mt-3 sm:text-2xl">
              <NumberValue>
                {formatTonnes(item.tonnes)}
              </NumberValue>
            </div>

            <div className="mt-0.5 text-[9px] text-slate-500 sm:text-[10px]">
              طن
            </div>

            <div className="mt-1 text-[9px] leading-4 text-slate-500 sm:mt-2 sm:text-[10px]">
              {item.date}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   CHINA PANEL
========================================================= */

function ChinaGoldPanel() {
  return (
    <Panel
      title="احتياطيات الذهب لدى الصين – نوفمبر 2026"
      icon={<Globe2 size={22} />}
      footnote="المصدر: رويترز، 7 ديسمبر 2026، استناداً إلى البيانات الرسمية الصينية. النسب تقريبية وتتأثر بتغير أسعار الأصول."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 px-3 py-3 sm:px-5 sm:py-4">
          <CountryFlag code="cn" name="الصين" />

          <div>
            <div className="text-[13px] font-black text-[#102747] sm:text-base">
              بنك الشعب الصيني
            </div>

            <div className="text-[10px] text-slate-500 sm:text-xs">
              People's Bank of China – PBoC
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 p-2.5 sm:grid-cols-4 sm:gap-3 sm:p-4">
          <StatCard
            label="احتياطيات الذهب"
            value="2,455.3"
            description="طن"
            color="gold"
          />

          <StatCard
            label="مشتريات نوفمبر"
            value="+19.9"
            description="طن تقريباً"
            color="green"
          />

          <StatCard
            label="الشراء المتواصل"
            value="25"
            description="شهراً متتالياً"
          />

          <StatCard
            label="حصة الذهب"
            value="≈8%"
            description="من إجمالي الاحتياطيات"
          />
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   RESERVE ASSETS COMPARISON
========================================================= */

const RESERVE_ASSETS = [
  {
    title: "الذهب الفعلي",
    icon: Coins,
    className:
      "border-amber-100 bg-[#fffbec]",
    iconColor:
      "bg-amber-100 text-amber-700",
    values: [
      {
        label: "العائد الدوري",
        value: "لا يدفع فائدة بذاته",
      },
      {
        label: "مخاطر الطرف المقابل",
        value: "أقل عند الملكية المباشرة",
      },
      {
        label: "الاستخدام الرئيسي",
        value: "التنويع وحفظ القيمة",
      },
      {
        label: "أبرز المخاطر",
        value: "السعر والتخزين",
      },
    ],
  },
  {
    title: "احتياطيات العملات",
    icon: Banknote,
    className:
      "border-blue-100 bg-[#edf4fc]",
    iconColor:
      "bg-blue-100 text-[#176ac8]",
    values: [
      {
        label: "العائد الدوري",
        value: "بحسب نوع الوديعة",
      },
      {
        label: "مخاطر الطرف المقابل",
        value: "بحسب جهة الاحتفاظ",
      },
      {
        label: "الاستخدام الرئيسي",
        value: "السيولة والتدخل في الصرف",
      },
      {
        label: "أبرز المخاطر",
        value: "الصرف والائتمان",
      },
    ],
  },
  {
    title: "السندات الحكومية",
    icon: Landmark,
    className:
      "border-emerald-100 bg-emerald-50/70",
    iconColor:
      "bg-emerald-100 text-emerald-700",
    values: [
      {
        label: "العائد الدوري",
        value: "عائد بحسب نوع السند",
      },
      {
        label: "مخاطر الطرف المقابل",
        value: "مرتبطة بجهة الإصدار",
      },
      {
        label: "الاستخدام الرئيسي",
        value: "العائد وإدارة السيولة",
      },
      {
        label: "أبرز المخاطر",
        value: "الفائدة والائتمان",
      },
    ],
  },
];

function ReserveAssetsComparison() {
  return (
    <Panel
      title="مقارنة الذهب والعملات الأجنبية والسندات"
      icon={<Scale size={22} />}
    >
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {RESERVE_ASSETS.map(
          ({ title, icon: Icon, className, iconColor, values }) => (
            <div
              key={title}
              className={`overflow-hidden rounded-xl border ${className}`}
            >
              <div className="flex items-center gap-2.5 px-3 py-3 sm:px-4 sm:py-4">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-11 sm:w-11 ${iconColor}`}
                >
                  <Icon size={21} />
                </span>

                <h4 className="!m-0 text-[13px] font-black text-[#102747] sm:text-base">
                  {title}
                </h4>
              </div>

              <div className="divide-y divide-slate-200/70 bg-white/75">
                {values.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-2 px-3 py-2 text-[11px] sm:block sm:px-4 sm:py-3"
                  >
                    <span className="shrink-0 text-slate-500">
                      {row.label}
                    </span>

                    <span className="text-left font-bold text-[#102747] sm:mt-1 sm:block sm:text-right sm:text-[12px]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD STORAGE
========================================================= */

function GoldStoragePanel() {
  const storage = [
    {
      icon: Vault,
      title: "داخل الدولة",
      description:
        "الاحتفاظ بالسبائك داخل خزائن محلية تحت إدارة السلطات النقدية.",
      advantage:
        "تحكم مباشر في الوصول إلى الأصول.",
      limitation:
        "تكاليف الحفظ والأمن والنقل.",
    },
    {
      icon: Landmark,
      title: "خارج الدولة",
      description:
        "الاحتفاظ بالذهب لدى مؤسسات دولية أو بنوك مركزية أخرى.",
      advantage:
        "سهولة الوصول إلى بعض الأسواق الدولية.",
      limitation:
        "التعرض للأطر القانونية الخارجية.",
    },
  ];

  return (
    <Panel
      title="أين تخزن البنوك المركزية الذهب؟"
      icon={<Vault size={22} />}
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {storage.map(
          ({ icon: Icon, title, description, advantage, limitation }) => (
            <div
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-5"
            >
              <div className="mb-2 flex items-center gap-2 sm:mb-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon size={20} />
                </span>

                <h4 className="!m-0 text-[12px] font-black text-[#102747] sm:text-sm">
                  {title}
                </h4>
              </div>

              <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                {description}
              </div>

              <div className="mt-2.5 rounded-lg bg-emerald-50 p-2 text-[10px] leading-5 text-emerald-800 sm:mt-4 sm:p-3 sm:text-xs">
                <strong>الميزة:</strong>{" "}
                {advantage}
              </div>

              <div className="mt-2 rounded-lg bg-amber-50 p-2 text-[10px] leading-5 text-amber-900 sm:p-3 sm:text-xs">
                <strong>التحدي:</strong>{" "}
                {limitation}
              </div>
            </div>
          )
        )}
      </div>
    </Panel>
  );
}

/* =========================================================
   PRICE IMPACT SCENARIOS
========================================================= */

const PRICE_SCENARIOS = [
  {
    buying: "ارتفاع المشتريات",
    economy: "انخفاض العوائد الحقيقية",
    impact: "دعم محتمل للذهب",
    color: "green",
  },
  {
    buying: "ارتفاع المشتريات",
    economy: "صعود الدولار والعوائد",
    impact: "تأثير متعارض",
    color: "gold",
  },
  {
    buying: "تراجع المشتريات",
    economy: "ارتفاع الطلب الاستثماري",
    impact: "قد يستمر الصعود",
    color: "gold",
  },
  {
    buying: "تراجع المشتريات",
    economy: "ضعف الطلب الاستثماري",
    impact: "ضغط محتمل",
    color: "red",
  },
  {
    buying: "استقرار المشتريات",
    economy: "تصاعد المخاطر العالمية",
    impact: "دعم محتمل للذهب",
    color: "green",
  },
];

function PriceImpactTable() {
  const colors: Record<string, string> = {
    green:
      "border-emerald-100 bg-emerald-50 text-emerald-700",
    red:
      "border-red-100 bg-red-50 text-red-700",
    gold:
      "border-amber-100 bg-amber-50 text-amber-700",
  };

  return (
    <Panel
      title="كيف تتفاعل أسعار الذهب مع مشتريات البنوك المركزية؟"
      icon={<ChartNoAxesCombined size={22} />}
      footnote="سيناريوهات توضيحية وليست توقعات مؤكدة أو إشارات تداول."
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full table-fixed border-collapse">
          <thead className="bg-[#e8f0f9] text-[#102747]">
            <tr>
              <th className="w-[32%] px-2 py-3 text-right text-[10px] font-black sm:px-4 sm:text-[13px]">
                مشتريات الذهب
              </th>

              <th className="w-[35%] px-2 py-3 text-center text-[10px] font-black sm:px-4 sm:text-[13px]">
                عوامل السوق
              </th>

              <th className="w-[33%] px-2 py-3 text-center text-[10px] font-black sm:px-4 sm:text-[13px]">
                التأثير المحتمل
              </th>
            </tr>
          </thead>

          <tbody>
            {PRICE_SCENARIOS.map((item, index) => (
              <tr
                key={index}
                className={`border-t border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f6f8fb]"
                }`}
              >
                <td className="px-2 py-3 text-right text-[10px] font-black leading-5 text-[#102747] sm:px-4 sm:py-4 sm:text-[13px]">
                  {item.buying}
                </td>

                <td className="px-2 py-3 text-center text-[10px] leading-5 text-slate-600 sm:px-4 sm:py-4 sm:text-[12px]">
                  {item.economy}
                </td>

                <td className="px-1.5 py-3 text-center sm:px-4 sm:py-4">
                  <span
                    className={`inline-flex items-center justify-center rounded-md border px-1.5 py-1.5 text-[9px] font-black leading-4 sm:gap-1.5 sm:px-3 sm:text-[12px] ${colors[item.color]}`}
                  >
                    {item.color === "green" && (
                      <TrendingUp
                        size={14}
                        className="hidden shrink-0 sm:block"
                      />
                    )}

                    {item.color === "red" && (
                      <TrendingDown
                        size={14}
                        className="hidden shrink-0 sm:block"
                      />
                    )}

                    {item.color === "gold" && (
                      <ArrowDownUp
                        size={14}
                        className="hidden shrink-0 sm:block"
                      />
                    )}

                    {item.impact}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/* =========================================================
   GOLD VALUATION EXAMPLE
========================================================= */

function GoldValuationExample() {
  return (
    <Panel
      title="كيف ترتفع قيمة احتياطي الذهب دون شراء ذهب جديد؟"
      icon={<Wallet size={22} />}
      footnote="مثال افتراضي للتوضيح باستخدام 100 طن متري، واحتساب القيمة وفق السعر السوقي للأونصة الترويسية."
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        <div className="col-span-2 rounded-xl border border-slate-200 bg-white p-3 text-center sm:col-span-1 sm:p-5">
          <div className="text-[11px] font-bold text-slate-500 sm:text-xs">
            كمية الذهب المحتفظ بها
          </div>

          <div className="my-1 text-2xl font-black text-[#102747] sm:my-2 sm:text-3xl">
            <NumberValue>100</NumberValue>
            <span className="mr-1 text-sm">
              طن
            </span>
          </div>

          <div className="text-[10px] text-slate-500 sm:text-xs">
            الكمية ثابتة في الحالتين
          </div>
        </div>

        <StatCard
          label="عند سعر أونصة 3,000$"
          value="$9.65B"
          description="القيمة السوقية التقريبية"
        />

        <StatCard
          label="عند سعر أونصة 4,000$"
          value="$12.86B"
          description="القيمة السوقية التقريبية"
          color="gold"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3 sm:p-4">
        <div className="flex items-center gap-2 text-[11px] font-black text-emerald-800 sm:text-sm">
          <TrendingUp
            size={20}
            className="shrink-0"
          />
          ارتفاع القيمة دون زيادة كمية الذهب
        </div>

        <NumberValue className="text-lg font-black text-emerald-700 sm:text-2xl">
          +33.3%
        </NumberValue>
      </div>
    </Panel>
  );
}

/* =========================================================
   SURVEY RESULTS
========================================================= */

function SurveyPanel() {
  return (
    <Panel
      title="توقعات البنوك المركزية بشأن احتياطيات الذهب"
      icon={<Target size={22} />}
      footnote="المصدر: مسح مجلس الذهب العالمي لاحتياطيات البنوك المركزية، يونيو 2026. شارك في المسح 76 بنكاً مركزياً، وقد يختلف عدد الإجابات حسب السؤال."
    >
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <StatCard
          label="ارتفاع الاحتياطيات العالمية"
          value="89%"
          description="خلال 12 شهراً"
          color="gold"
        />

        <StatCard
          label="زيادة الاحتياطي الخاص"
          value="45%"
          description="خلال 12 شهراً"
          color="green"
        />

        <StatCard
          label="انخفاض حصة الدولار العالمية"
          value="74%"
          description="خلال خمس سنوات"
        />
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER CARDS
========================================================= */

function getLogoScale(slug: string) {
  const normalized = slug.toLowerCase();

  if (normalized === "exness") {
    return "scale(0.95)";
  }

  if (
    normalized === "ultimamarkets" ||
    normalized === "ultima-markets"
  ) {
    return "scale(0.8)";
  }

  return "scale(1.4)";
}

function getSafeAccountUrl(url: string | null) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
}

function BrokerCards({
  brokers,
}: {
  brokers: (BrokerRow & {
    description: string;
  })[];
}) {
  if (!brokers.length) {
    return null;
  }

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-[#f4f7fa]">
      <div className="bg-gradient-to-l from-[#102747] to-[#24445f] px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex items-center gap-2.5">
          <Coins
            size={23}
            className="shrink-0 text-[#e1b95c]"
          />

          <h3 className="!m-0 text-[15px] font-black !text-white sm:text-xl">
            شركات تداول الذهب والفوركس
          </h3>
        </div>

        <div className="mt-2 hidden text-[12px] leading-6 text-white/80 sm:block">
          قارن حسابات تداول الذهب ومواصفات العقود
          والسبريد وشروط التنفيذ.
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 p-2 sm:gap-3 sm:p-4">
        {brokers.map((broker) => {
          const accountUrl =
            getSafeAccountUrl(
              broker.real_account_url
            );

          const rating =
            broker.rating == null ||
            broker.rating === ""
              ? null
              : Number(broker.rating);

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm sm:p-4"
            >
              <div className="flex h-[63px] items-center justify-center overflow-hidden sm:h-[110px]">
                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`شعار ${name}`}
                    loading="lazy"
                    className="!m-0 !h-full !w-full object-contain"
                    style={{
                      transform:
                        getLogoScale(broker.slug),
                      transformOrigin: "center",
                    }}
                  />
                ) : (
                  <span className="break-words text-center text-[11px] font-black text-[#102747] sm:text-base">
                    {name}
                  </span>
                )}
              </div>

              {rating !== null &&
                Number.isFinite(rating) && (
                  <div
                    dir="ltr"
                    className="flex items-center justify-center gap-1 rounded-md border border-blue-100 bg-[#edf4fc] px-1 py-2 sm:rounded-lg sm:py-3"
                  >
                    <Star
                      size={13}
                      className="shrink-0 fill-amber-400 text-amber-400"
                    />

                    <span className="text-[13px] font-black text-[#176ac8] sm:text-xl">
                      {rating.toFixed(2)}
                    </span>

                    <span className="text-[9px] text-slate-500 sm:text-xs">
                      / 5
                    </span>
                  </div>
                )}

              <div className="hidden text-center sm:block">
                <div className="mt-3 text-sm font-black text-[#102747]">
                  {name}
                </div>

                <div className="mt-2 text-[12px] leading-7 text-slate-600">
                  {broker.description}
                </div>
              </div>

              <div className="mt-auto space-y-1.5 pt-2 sm:space-y-2 sm:pt-4">
                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="flex min-h-[32px] items-center justify-center rounded-md bg-[#176ac8] px-1 text-center text-[10px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:min-h-[43px] sm:rounded-lg sm:px-3 sm:text-[12px]"
                  >
                    فتح حساب
                  </a>
                )}

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex min-h-[32px] items-center justify-center rounded-md border border-[#176ac8] bg-white px-1 text-center text-[10px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:min-h-[43px] sm:rounded-lg sm:px-3 sm:text-[12px]"
                >
                  تقييم الشركة
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-200 px-3 py-2.5 text-[9px] leading-5 text-slate-500 sm:px-5 sm:py-3 sm:text-[11px]">
        الشركات المعروضة جزء من دليل بروكر العرب
        وليست ترتيباً لأفضل شركات تداول الذهب. قد يحصل
        الموقع على عمولة من روابط الإحالة. تختلف الخدمات
        والتراخيص والشروط حسب الدولة والكيان القانوني.
        تداول عقود الفروقات ينطوي على مخاطر مرتفعة.
      </div>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

const RELATED_ARTICLES = [
  {
    href: LINKS.goldForecast,
    title: "توقعات أسعار الذهب 2027",
    icon: TrendingUp,
  },
  {
    href: LINKS.goldDollar,
    title: "العلاقة بين الذهب والدولار الأمريكي",
    icon: CircleDollarSign,
  },
  {
    href: LINKS.goldYields,
    title: "تأثير عوائد السندات الأمريكية على الذهب",
    icon: ChartNoAxesCombined,
  },
  {
    href: LINKS.goldFed,
    title: "تأثير قرارات الفيدرالي على الذهب",
    icon: Landmark,
  },
  {
    href: LINKS.goldJobs,
    title: "تأثير تقرير الوظائف الأمريكي على الذهب",
    icon: ChartColumnIncreasing,
  },
  {
    href: LINKS.physicalGold,
    title: "الفرق بين تداول الذهب وشراء السبائك",
    icon: Coins,
  },
];

function RelatedArticles() {
  return (
    <Panel
      title="مقالات تساعدك على فهم سوق الذهب"
      icon={<BookOpen size={22} />}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {RELATED_ARTICLES.map(
          ({ href, title, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50/50 sm:rounded-xl sm:p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
                <Icon size={19} />
              </span>

              <span className="flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[12px]">
                {title}
              </span>

              <ArrowLeft
                size={15}
                className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
              />
            </Link>
          )
        )}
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
      title="المصادر والمراجع"
      icon={<BookOpen size={21} />}
    >
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
        {SOURCES.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">
              <BookOpen size={18} />
            </span>

            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[12px]">
                {source.title}
              </div>

              <div className="mt-1 hidden text-[11px] leading-6 text-slate-500 sm:block">
                {source.description}
              </div>
            </div>

            <ExternalLink
              size={15}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default async function WhyCentralBanksBuyGoldPage() {
  const brokers = await getFeaturedBrokers();

  return (
    <ArticleLayout
      language="ar"
      slug={SLUG}
      title={ARTICLE.title}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType="تقرير اقتصادي"
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }
      heroImageCaption="تحتفظ البنوك المركزية بالذهب باعتباره أحد الأصول الاستراتيجية ضمن احتياطياتها الدولية."
      contents={contents}
      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }
      introduction={
        <>
          <Paragraph>
            تشتري البنوك المركزية الذهب لتنويع
            احتياطياتها الدولية، وتقليل بعض المخاطر
            المرتبطة بالعملات الأجنبية، والمحافظة على
            قيمة أصولها في مواجهة التحولات الاقتصادية
            والجيوسياسية طويلة الأجل.
          </Paragraph>

          <Paragraph>
            ورغم أن الذهب لا يدفع فوائد دورية مثل
            السندات الحكومية، فإنه يحتفظ بمكانة خاصة
            في النظام المالي العالمي باعتباره أصلاً
            مادياً لا يمثل التزاماً مالياً على جهة
            مصدرة.
          </Paragraph>

          <Paragraph>
            وقد اكتسبت مشتريات البنوك المركزية أهمية
            متزايدة في سوق الذهب العالمي خلال السنوات
            الأخيرة، خاصة مع استمرار الصين وبولندا
            وعدد من الاقتصادات الناشئة في زيادة
            احتياطياتها. فهل أصبحت هذه المشتريات أحد
            أهم محركات أسعار الذهب؟
          </Paragraph>

          <div className="my-5 rounded-2xl border border-slate-200 bg-[#f4f7fa] p-2.5 sm:p-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              <StatCard
                label="المشتريات العالمية 2025"
                value="863.3"
                description="طن"
                color="gold"
              />

              <StatCard
                label="مشتريات 2026"
                value="675"
                description="يناير – سبتمبر"
              />

              <StatCard
                label="المشتريات المعلنة في أكتوبر"
                value="40"
                description="طن"
                color="green"
              />

              <StatCard
                label="توقع زيادة الاحتياطيات"
                value="89%"
                description="من المشاركين في المسح"
              />
            </div>

            <div className="mt-2 text-center text-[9px] leading-5 text-slate-500 sm:mt-3 sm:text-[11px]">
              بيانات مجلس الذهب العالمي المتاحة حتى
              تاريخ إعداد المقالة في 21 ديسمبر 2026.
              المؤشرات تغطي فترات ومناهج مختلفة.
            </div>
          </div>
        </>
      }
    >
      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="gold-reserves"
        eyebrow="احتياطيات البنوك المركزية"
        title="ما هي احتياطيات الذهب لدى البنوك المركزية؟"
      >
        <Paragraph>
          احتياطيات الذهب هي كميات الذهب النقدي التي
          تحتفظ بها السلطات النقدية ضمن أصولها
          الاحتياطية الدولية. وغالباً ما تكون على شكل
          سبائك ذهب محفوظة في خزائن مؤمنة، إلى جانب
          أشكال أخرى من الحيازات الذهبية الرسمية.
        </Paragraph>

        <Paragraph>
          ولا تقتصر الاحتياطيات الدولية لأي دولة على
          الذهب، بل قد تشمل العملات الأجنبية والسندات
          الحكومية وحقوق السحب الخاصة ومركز الاحتياطي
          لدى صندوق النقد الدولي.
        </Paragraph>

        <Panel
          title="مكونات الاحتياطيات الدولية"
          icon={<Landmark size={22} />}
          footnote="تختلف نسب توزيع الاحتياطيات بين الدول بحسب أهداف السياسة النقدية واحتياجات السيولة."
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {[
              {
                icon: Coins,
                title: "الذهب",
                text: "احتياطيات الذهب النقدي",
                color:
                  "bg-amber-50 text-amber-700",
              },
              {
                icon: Banknote,
                title: "العملات الأجنبية",
                text: "أرصدة وودائع أجنبية",
                color:
                  "bg-blue-50 text-[#176ac8]",
              },
              {
                icon: Landmark,
                title: "السندات",
                text: "الأوراق المالية الأجنبية",
                color:
                  "bg-emerald-50 text-emerald-700",
              },
              {
                icon: Globe2,
                title: "أصول احتياطية أخرى",
                text: "حقوق السحب ومراكز الاحتياطي",
                color:
                  "bg-violet-50 text-violet-700",
              },
            ].map(
              ({ icon: Icon, title, text, color }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10 ${color}`}
                    >
                      <Icon size={20} />
                    </span>

                    <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                      {title}
                    </div>
                  </div>

                  <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:text-xs">
                    {text}
                  </div>
                </div>
              )
            )}
          </div>
        </Panel>

        <Paragraph>
          ويختلف الهدف من امتلاك هذه الاحتياطيات عن
          هدف المستثمر الفردي. فالبنك المركزي لا يسعى
          بالضرورة إلى تحقيق أرباح قصيرة الأجل من
          ارتفاع الذهب، وإنما يدير محفظة احتياطيات قد
          تمتد أهدافها لعقود.
        </Paragraph>

        <Note title="هل احتياطي الذهب يعني أن العملة مدعومة بالذهب؟">
          لا. امتلاك الدولة احتياطياً كبيراً من الذهب
          لا يعني أن عملتها قابلة للتحويل إلى الذهب
          بسعر ثابت، ولا يعني أنها تعمل وفق نظام قاعدة
          الذهب. معظم العملات الحديثة تصدر ضمن أنظمة
          نقدية لا تعتمد على قابلية التحويل المباشر
          إلى الذهب.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="why-central-banks-buy-gold"
        eyebrow="دوافع شراء الذهب"
        title="أهم 7 أسباب تدفع البنوك المركزية لشراء الذهب"
      >
        <Paragraph>
          تتنوع دوافع شراء الذهب بين البنوك المركزية
          بحسب حجم الاقتصاد وهيكل الاحتياطيات والسياسة
          النقدية والمخاطر التي تواجه الدولة. إلا أن
          هناك مجموعة من الأسباب المشتركة التي تفسر
          أهمية الذهب لدى السلطات النقدية.
        </Paragraph>

        <ReasonsGrid />

        <SubHeading>
          أولاً: تنويع الاحتياطيات وتقليل الاعتماد على أصل واحد
        </SubHeading>

        <Paragraph>
          عندما تحتفظ دولة بجزء كبير من احتياطياتها
          في عملة أجنبية واحدة، تصبح قيمة تلك
          الاحتياطيات أكثر تأثراً بتقلبات العملة
          وسياسات البنك المركزي الذي يصدرها.
          ويساعد الذهب على توزيع هذا التعرض بين أنواع
          مختلفة من الأصول.
        </Paragraph>

        <SubHeading>
          ثانياً: مواجهة الأزمات الاقتصادية والجيوسياسية
        </SubHeading>

        <Paragraph>
          قد تتعرض الأسواق المالية لأزمات مصرفية أو
          تقلبات حادة أو اضطرابات جيوسياسية. ويمنح
          الاحتفاظ بالذهب السلطات النقدية مصدراً
          إضافياً للمرونة، خصوصاً عندما يكون الذهب
          مملوكاً مباشرة ومحفوظاً ضمن ترتيبات قانونية
          وتشغيلية مناسبة.
        </Paragraph>

        <SubHeading>
          ثالثاً: الحفاظ على القيمة على المدى الطويل
        </SubHeading>

        <Paragraph>
          يعد الذهب أحد الأصول المستخدمة في تنويع
          المخاطر المرتبطة بتراجع القوة الشرائية
          للعملات. ومع ذلك، فإن العلاقة بين الذهب
          والتضخم ليست ثابتة خلال كل فترة زمنية، وقد
          يتراجع سعره حتى في بعض بيئات التضخم المرتفع.
        </Paragraph>

        <Paragraph>
          ويمكن فهم هذه العلاقة بصورة أوسع من خلال
          مقالنا حول{" "}
          <InternalLink href={LINKS.goldInflation}>
            تأثير التضخم الأمريكي على أسعار الذهب
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          رابعاً: تقليل مخاطر الطرف المقابل
        </SubHeading>

        <Paragraph>
          يمثل السند التزاماً مالياً على الجهة التي
          أصدرته، بينما لا تحتاج سبيكة الذهب المملوكة
          مباشرة إلى جهة مصدرة تدفع قيمتها عند
          الاستحقاق. وهذه الخاصية تجعل الذهب مختلفاً
          عن العديد من الأصول المالية، لكنها لا تلغي
          مخاطر الحفظ والتخزين والتسوية.
        </Paragraph>

        <SubHeading>
          خامساً: تقليل بعض المخاطر المالية الخارجية
        </SubHeading>

        <Paragraph>
          تدفع التحولات الجيوسياسية بعض السلطات
          النقدية إلى إعادة تقييم أماكن الاحتفاظ
          بالأصول الأجنبية ومخاطر الاعتماد على الأنظمة
          المالية الخارجية. وقد يكون الذهب جزءاً من
          هذه الاستراتيجية، دون أن يعني ذلك أنه يوفر
          حصانة كاملة من القيود القانونية أو العقوبات.
        </Paragraph>

        <SubHeading>
          سادساً: تنويع التعرض للدولار الأمريكي
        </SubHeading>

        <Paragraph>
          لا يعني شراء الذهب بالضرورة أن البنك المركزي
          يتخلى عن الدولار. فقد يزيد البنك المركزي
          احتياطياته من الذهب والدولار معاً عندما تنمو
          احتياطياته الدولية. المهم هو التغير في توزيع
          الأصول ومستوى المخاطر، وليس شراء أحد الأصلين
          وحده.
        </Paragraph>

        <SubHeading>
          سابعاً: توفير أصل استراتيجي طويل الأجل
        </SubHeading>

        <Paragraph>
          يمكن استخدام الذهب في بعض عمليات البيع
          والتمويل والمبادلة، مما يمنح البنوك المركزية
          خيارات إضافية عند إدارة احتياطياتها. ولذلك
          يحتفظ عدد من الدول بكميات كبيرة من الذهب
          رغم غياب العائد الدوري المباشر.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="historical-purchases"
        eyebrow="تطور الطلب العالمي"
        title="كيف تطورت مشتريات البنوك المركزية للذهب منذ 2010؟"
      >
        <Paragraph>
          شهدت سوق الذهب تحولاً ملحوظاً بعد الأزمة
          المالية العالمية، إذ أصبحت البنوك المركزية
          منذ عام 2010 مشترياً صافياً للذهب على المستوى
          العالمي، بعد فترات سابقة اتسمت بعمليات بيع
          رسمية واسعة.
        </Paragraph>

        <Paragraph>
          وتسارع الطلب خلال السنوات الأخيرة، حيث
          تجاوزت صافي المشتريات العالمية ألف طن سنوياً
          خلال الأعوام 2022 و2023 و2024، قبل أن تتراجع
          إلى نحو{" "}
          <Strong>863.3 طن في 2025</Strong>
          ، وهو مستوى ظل أعلى من المتوسط التاريخي
          للفترة 2010–2021 الوارد في تقارير مجلس الذهب
          العالمي.
        </Paragraph>

        <HistoricalPurchases />

        <SubHeading>
          ماذا حدث خلال عام 2026؟
        </SubHeading>

        <Paragraph>
          بلغت صافي مشتريات البنوك المركزية والمؤسسات
          الرسمية الأخرى نحو 675 طناً خلال الأشهر
          التسعة الأولى من 2026، بزيادة تقارب 6% مقارنة
          بالفترة نفسها من العام السابق.
        </Paragraph>

        <Paragraph>
          وكان الربع الثالث قوياً نسبياً، إذ ارتفع
          الطلب المقدر إلى 321.2 طن مقابل 226.3 طن في
          الربع الثالث من 2025. ويشير ذلك إلى استمرار
          أهمية الطلب الرسمي، رغم التغيرات التي تشهدها
          أسعار الذهب العالمية.
        </Paragraph>

        <Note title="بيانات عام 2026 ليست نهائية">
          لا ينبغي مقارنة مشتريات تسعة أشهر من 2026
          مباشرة بإجمالي عام كامل دون الإشارة إلى
          اختلاف الفترة الزمنية. كما قد تخضع أرقام
          المشتريات المقدرة للمراجعة عند صدور بيانات
          رسمية إضافية.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 4
      ===================================================== */}

      <ArticleSection
        id="central-bank-buyers-2026"
        eyebrow="المشتريات حسب الدولة"
        title="ما هي أكثر البنوك المركزية شراءً للذهب في 2026؟"
      >
        <Paragraph>
          جاءت بولندا والصين ضمن أبرز المشترين
          المعلنين للذهب خلال الأشهر العشرة الأولى من
          2026، إلى جانب أوزبكستان وكازاخستان والتشيك
          وعدد من البنوك المركزية الأخرى.
        </Paragraph>

        <Paragraph>
          وفي أكتوبر وحده، بلغت صافي المشتريات
          المعلنة عالمياً نحو 40 طناً، تصدرتها الصين
          بنحو 26 طناً وبولندا بنحو 17 طناً، بينما
          سجلت بعض الدول صافي مبيعات خلال الشهر.
        </Paragraph>

        <BuyersChart />

        <SubHeading>
          لماذا تختلف بيانات المشتريات المعلنة عن التقديرات العالمية؟
        </SubHeading>

        <Paragraph>
          لا تعلن جميع البنوك المركزية عن عمليات شراء
          الذهب بصورة فورية أو شهرية. وقد تتأخر بعض
          التحديثات الرسمية، بينما تعتمد المؤسسات
          المتخصصة على مصادر وطرق تقدير متعددة لقياس
          إجمالي الطلب الرسمي.
        </Paragraph>

        <ReportedDemandPanel />

        <Paragraph>
          خلال الربع الثالث من 2026، بلغت المشتريات
          المعلنة نحو 120 طناً، في حين قدر مجلس الذهب
          العالمي إجمالي الطلب الرسمي بنحو 321.2 طن.
          ولذلك يجب التمييز بين الأرقام المستخدمة في
          ترتيب الدول والطلب العالمي المقدر.
        </Paragraph>

        <Paragraph>
          كما لا يعني استمرار عمليات الشراء العالمية
          أن جميع البنوك المركزية تزيد احتياطياتها.
          فقد تبيع بعض الدول جزءاً من الذهب لأغراض
          تتعلق بالسيولة أو إعادة توزيع الأصول أو
          احتياجاتها المالية المحلية.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="largest-gold-reserves"
        eyebrow="احتياطيات الذهب العالمية"
        title="أكبر الدول امتلاكاً لاحتياطيات الذهب في العالم"
      >
        <Paragraph>
          لا تزال الولايات المتحدة تمتلك أكبر احتياطي
          رسمي من الذهب عالمياً، بفارق كبير عن الدول
          الأخرى، تليها ألمانيا. وتضم قائمة الدول
          صاحبة الاحتياطيات الأكبر عدداً من الاقتصادات
          الأوروبية والآسيوية.
        </Paragraph>

        <Paragraph>
          ويعرض الجدول التالي ترتيب الدول استناداً
          إلى إصدار نوفمبر 2026 من بيانات الاحتياطيات،
          مع ملاحظة أن بعض الدول تصدر بياناتها بتأخر
          زمني متفاوت.
        </Paragraph>

        <WorldReservesTable />

        <SubHeading>
          هل الدولة الأكثر امتلاكاً للذهب هي الأكثر شراءً له؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. هناك فرق بين إجمالي كمية الذهب
          المتراكمة لدى دولة عبر عشرات السنين، وصافي
          الكميات التي اشترتها خلال شهر أو عام محدد.
        </Paragraph>

        <Paragraph>
          فقد تحتفظ دولة باحتياطي ضخم دون تسجيل
          مشتريات جديدة تذكر، بينما يشتري بنك مركزي
          آخر كميات كبيرة سنوياً رغم أن احتياطياته
          الإجمالية ما زالت أقل بكثير.
        </Paragraph>

        <div className="my-5 grid grid-cols-2 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-3 sm:p-5">
            <div className="flex items-center gap-2">
              <Vault
                size={22}
                className="shrink-0 text-[#176ac8]"
              />

              <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                الاحتياطي Gold Reserves
              </div>
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              إجمالي الذهب المملوك في تاريخ محدد.
            </div>
          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 sm:p-5">
            <div className="flex items-center gap-2">
              <TrendingUp
                size={22}
                className="shrink-0 text-emerald-700"
              />

              <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                المشتريات Gold Purchases
              </div>
            </div>

            <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              صافي التغير الناتج عن عمليات الشراء
              والبيع خلال فترة زمنية.
            </div>
          </div>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="arab-gold-reserves"
        eyebrow="الذهب في الاقتصادات العربية"
        title="احتياطيات الذهب لدى البنوك المركزية في الدول العربية"
      >
        <Paragraph>
          تحتفظ العديد من الدول العربية بالذهب ضمن
          احتياطياتها الرسمية، إلا أن كميات الذهب
          تختلف بصورة كبيرة بين الدول، بحسب تراكم
          الاحتياطيات التاريخية وحجم الاقتصاد
          واستراتيجيات إدارة الأصول.
        </Paragraph>

        <Paragraph>
          وتأتي السعودية في مقدمة الدول العربية من
          حيث كمية الذهب الرسمية وفق البيانات
          المستخدمة في هذه المقارنة، تليها لبنان
          والعراق والجزائر وليبيا.
        </Paragraph>

        <ArabReservesGrid />

        <SubHeading>
          هل تمتلك الدول العربية احتياطيات ذهب كافية؟
        </SubHeading>

        <Paragraph>
          لا يمكن تقييم قوة احتياطيات الدولة من خلال
          كمية الذهب وحدها. فقد تمتلك دولة كميات أقل
          من الذهب، لكنها تحتفظ بأصول أجنبية سائلة
          كبيرة أو تتمتع بقدرة أعلى على الحصول على
          التمويل الخارجي.
        </Paragraph>

        <Paragraph>
          كما أن أصول صناديق الثروة السيادية لا تدخل
          تلقائياً ضمن احتياطيات الذهب الرسمية للبنوك
          المركزية. ولذلك يجب النظر إلى الاحتياطيات
          الدولية والديون الخارجية واحتياجات الاستيراد
          واستقرار العملة عند تقييم الوضع المالي لأي
          اقتصاد.
        </Paragraph>

        <Note title="احتياطيات الذهب ليست ذهب المواطنين">
          تشمل هذه البيانات الاحتياطيات الرسمية
          النقدية، ولا تشمل المجوهرات والسبائك
          المملوكة للأفراد أو المخزون التجاري لدى
          محلات الذهب أو جميع الأصول الذهبية الموجودة
          داخل الدولة.
        </Note>
      </ArticleSection>

      {/* =====================================================
          SECTION 7
      ===================================================== */}

      <ArticleSection
        id="china-gold-reserves"
        eyebrow="السياسة النقدية الصينية"
        title="لماذا تشتري الصين الذهب بكميات كبيرة؟"
      >
        <Paragraph>
          أصبحت الصين من أكثر الدول التي تحظى
          مشترياتها الرسمية للذهب باهتمام الأسواق
          العالمية، نظراً إلى حجم اقتصادها وضخامة
          احتياطياتها الدولية واستمرار عمليات شراء
          الذهب المعلنة.
        </Paragraph>

        <ChinaGoldPanel />

        <Paragraph>
          ومن أبرز التفسيرات المحتملة لاستمرار
          مشتريات الصين، الرغبة في تنويع الاحتياطيات
          الدولية وتقليل بعض المخاطر المرتبطة بالعملات
          الأجنبية، وزيادة حصة الذهب ضمن محفظة أصولها
          الرسمية.
        </Paragraph>

        <Paragraph>
          وعلى الرغم من حجم احتياطيات الصين من الذهب،
          فإن الذهب لا يزال يمثل نسبة محدودة نسبياً
          من إجمالي احتياطياتها، وهو ما يختلف عن بعض
          الدول الأوروبية التي يشكل الذهب حصة كبيرة
          من أصولها الاحتياطية.
        </Paragraph>

        <SubHeading>
          هل شراء الصين للذهب يعني أنها تتخلى عن الدولار؟
        </SubHeading>

        <Paragraph>
          لا يكفي ارتفاع احتياطيات الذهب الصينية
          لإثبات وجود خطة للتخلي الكامل عن الدولار
          الأمريكي. فما زال الدولار يلعب دوراً محورياً
          في التجارة الدولية والأسواق المالية وتسوية
          العديد من المعاملات العالمية.
        </Paragraph>

        <Paragraph>
          ومن الأدق النظر إلى مشتريات الذهب باعتبارها
          جزءاً محتملاً من إدارة مخاطر الاحتياطيات
          وتنويعها، دون افتراض معرفة جميع أهداف
          السياسة النقدية الصينية غير المعلنة.
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="gold-dollar-bonds"
        eyebrow="إدارة الأصول الاحتياطية"
        title="ما الفرق بين احتفاظ البنوك المركزية بالذهب والدولار والسندات؟"
      >
        <Paragraph>
          تختلف خصائص الذهب عن العملات الأجنبية
          والسندات الحكومية، ولذلك لا يمكن القول إن
          الذهب بديل كامل عن جميع الأصول الاحتياطية
          الأخرى.
        </Paragraph>

        <ReserveAssetsComparison />

        <SubHeading>
          لماذا لا تحول البنوك المركزية جميع احتياطياتها إلى ذهب؟
        </SubHeading>

        <Paragraph>
          تحتاج البنوك المركزية إلى أصول أجنبية سائلة
          لاستخدامها في المعاملات الدولية والتدخل في
          أسواق الصرف والوفاء ببعض الالتزامات
          الخارجية. وقد تكون الأرصدة الأجنبية
          والسندات قصيرة الأجل أكثر ملاءمة لبعض هذه
          الوظائف.
        </Paragraph>

        <Paragraph>
          كما أن الذهب لا يحقق عائداً دورياً بمجرد
          الاحتفاظ به، بينما يمكن للأوراق المالية
          وبعض الودائع تحقيق دخل من الفوائد. وعندما
          ترتفع العوائد الحقيقية على السندات، قد
          ترتفع تكلفة الفرصة البديلة للاحتفاظ بالذهب.
        </Paragraph>

        <Paragraph>
          ويمكن الاطلاع على تحليل أكثر تفصيلاً لهذه
          العلاقة من خلال مقال{" "}
          <InternalLink href={LINKS.goldYields}>
            تأثير عوائد السندات الأمريكية على الذهب
          </InternalLink>
          ، وكذلك{" "}
          <InternalLink href={LINKS.goldDollar}>
            العلاقة بين الذهب والدولار الأمريكي
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="gold-buying-storage"
        eyebrow="شراء الذهب وحفظه"
        title="كيف تشتري البنوك المركزية الذهب وأين تخزنه؟"
      >
        <Paragraph>
          لا تشتري البنوك المركزية الذهب بالطريقة
          نفسها التي يتداول بها المستثمر الفردي عقود
          الذهب عبر منصات الفوركس. فالهدف الأساسي من
          عمليات الشراء الرسمية هو زيادة الأصول
          الاحتياطية، وليس المضاربة على حركة الأسعار
          باستخدام الرافعة المالية.
        </Paragraph>

        <Panel
          title="طرق شراء الذهب لدى البنوك المركزية"
          icon={<Building2 size={22} />}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
            {[
              {
                icon: Globe2,
                title: "الأسواق الدولية",
                text: "شراء الذهب من خلال المؤسسات المتخصصة وأسواق الذهب الدولية.",
              },
              {
                icon: Landmark,
                title: "المؤسسات الرسمية",
                text: "معاملات واتفاقيات مع جهات مالية أو رسمية أخرى بحسب القواعد المعمول بها.",
              },
              {
                icon: Coins,
                title: "الإنتاج المحلي",
                text: "برامج شراء الذهب من السوق أو المنتجين المحليين لدى بعض الدول المنتجة.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8]">
                    <Icon size={21} />
                  </span>

                  <h4 className="!m-0 text-[12px] font-black text-[#102747] sm:text-sm">
                    {title}
                  </h4>
                </div>

                <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                  {text}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <SubHeading>
          تخزين الذهب داخل الدولة أم خارجها؟
        </SubHeading>

        <Paragraph>
          قد تحتفظ السلطات النقدية بالذهب داخل خزائن
          محلية، أو لدى بنوك مركزية ومؤسسات حفظ خارج
          الدولة، بما يتناسب مع متطلبات الأمان
          والسيولة والوصول إلى الأسواق العالمية.
        </Paragraph>

        <GoldStoragePanel />

        <Paragraph>
          كما تستخدم بعض البنوك المركزية أكثر من موقع
          جغرافي لحفظ احتياطياتها، بهدف توزيع المخاطر
          التشغيلية وتحقيق توازن بين إمكانية الوصول
          إلى الذهب والاحتفاظ بالسيطرة المناسبة عليه.
        </Paragraph>

        <Paragraph>
          وتختلف الملكية الفعلية للذهب عن تداول عقود
          الفروقات المرتبطة بسعره، وهو ما شرحناه في
          دليل{" "}
          <InternalLink href={LINKS.physicalGold}>
            الفرق بين تداول الذهب وشراء السبائك
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =====================================================
          SECTION 10
      ===================================================== */}

      <ArticleSection
        id="gold-price-impact"
        eyebrow="تحليل أسعار الذهب"
        title="كيف تؤثر مشتريات البنوك المركزية على أسعار الذهب؟"
      >
        <Paragraph>
          تشكل مشتريات البنوك المركزية أحد مصادر
          الطلب الرئيسية في سوق الذهب العالمي.
          وعندما ترتفع صافي المشتريات بصورة مستمرة،
          فإن ذلك قد يدعم الأسعار، خصوصاً عندما
          يتزامن مع ارتفاع الطلب الاستثماري أو محدودية
          نمو المعروض.
        </Paragraph>

        <Paragraph>
          لكن تأثير هذه المشتريات لا يحدث بمعزل عن
          بقية العوامل الاقتصادية. فقد تتعرض أسعار
          الذهب لضغوط نتيجة ارتفاع الدولار أو العوائد
          الحقيقية، حتى خلال الفترات التي تواصل فيها
          البنوك المركزية شراء المعدن الأصفر.
        </Paragraph>

        <PriceImpactTable />

        <SubHeading>
          هل يؤدي إعلان شراء الذهب إلى ارتفاع فوري في سعره؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. فقد تنفذ عمليات الشراء قبل
          الإعلان عنها بأسابيع، وبالتالي قد يكون جزء
          من تأثيرها انعكس بالفعل على السوق. كما أن
          حجم المشتريات وتوقعات المستثمرين والظروف
          المالية السائدة تؤثر جميعها في استجابة
          الأسعار.
        </Paragraph>

        <SubHeading>
          الفرق بين ارتفاع كمية الذهب وارتفاع قيمة الاحتياطيات
        </SubHeading>

        <Paragraph>
          قد ترتفع القيمة الإجمالية لاحتياطيات الذهب
          بالدولار نتيجة ارتفاع سعر الأونصة، حتى لو
          لم يشتر البنك المركزي أي كمية إضافية.
          ولذلك فإن ارتفاع القيمة النقدية للاحتياطي
          لا يعني بالضرورة وجود عمليات شراء جديدة.
        </Paragraph>

        <GoldValuationExample />

        <Paragraph>
          ولهذا السبب يفضل عند دراسة مشتريات البنوك
          المركزية متابعة التغير في عدد الأطنان
          المملوكة، بدلاً من الاعتماد على القيمة
          الإجمالية بالدولار فقط.
        </Paragraph>

        <SubHeading>
          أهم العوامل الأخرى التي يجب متابعتها عند تحليل الذهب
        </SubHeading>

        <div className="my-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Landmark,
              title: "قرارات الفائدة الأمريكية",
              href: LINKS.goldFed,
            },
            {
              icon: CircleDollarSign,
              title: "حركة الدولار الأمريكي",
              href: LINKS.goldDollar,
            },
            {
              icon: ChartNoAxesCombined,
              title: "عوائد السندات الأمريكية",
              href: LINKS.goldYields,
            },
            {
              icon: CalendarDays,
              title: "بيانات الوظائف الأمريكية",
              href: LINKS.goldJobs,
            },
          ].map(({ icon: Icon, title, href }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#f6f8fb] p-3 !no-underline transition hover:border-blue-300"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
                <Icon size={20} />
              </span>

              <span className="flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[12px]">
                {title}
              </span>

              <ArrowLeft
                size={14}
                className="shrink-0 text-[#176ac8]"
              />
            </Link>
          ))}
        </div>

        <Paragraph>
          ويمكن متابعة مواعيد القرارات النقدية والبيانات
          المؤثرة على الذهب من خلال{" "}
          <InternalLink href={LINKS.economicCalendar}>
            التقويم الاقتصادي
          </InternalLink>
          .
        </Paragraph>

        <SubHeading>
          تداول الذهب لدى شركات الفوركس
        </SubHeading>

        <Paragraph>
          توفر العديد من شركات التداول إمكانية
          المضاربة على حركة أسعار الذهب مقابل الدولار
          الأمريكي من خلال عقود الفروقات المرتبطة
          بالمعدن الأصفر، والتي تظهر غالباً بالرمز{" "}
          <NumberValue className="font-black text-[#102747]">
            XAUUSD
          </NumberValue>
          .
        </Paragraph>

        <Paragraph>
          ويختلف هذا النوع من التداول عن امتلاك
          السبائك والاحتفاظ بها، كما تختلف تكاليفه
          والرافعة المالية ومواصفات العقود بين الشركات
          والحسابات. ومن المهم مراجعة هذه الشروط قبل
          اتخاذ أي قرار تداول.
        </Paragraph>

        <BrokerCards brokers={brokers} />

        <div className="my-5 flex flex-col gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-3 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-12 sm:w-12">
              <Coins size={25} />
            </span>

            <div>
              <div className="text-[13px] font-black text-[#102747] sm:text-base">
                قارن شركات تداول الذهب
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-xs">
                التراخيص والتقييمات والحسابات وتكاليف التداول.
              </div>
            </div>
          </div>

          <Link
            href={LINKS.bestGoldBrokers}
            className="flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
          >
            أفضل شركات تداول الذهب
            <ArrowLeft size={17} />
          </Link>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="central-bank-gold-outlook-2027"
        eyebrow="مستقبل الطلب الرسمي"
        title="هل ستواصل البنوك المركزية شراء الذهب في 2027؟"
      >
        <Paragraph>
          تشير نتائج مسح مجلس الذهب العالمي لعام
          2026 إلى استمرار النظرة الإيجابية تجاه دور
          الذهب في الاحتياطيات الدولية لدى نسبة كبيرة
          من البنوك المركزية المشاركة.
        </Paragraph>

        <SurveyPanel />

        <Paragraph>
          وأشار نحو 89% من المشاركين الذين أجابوا عن
          السؤال المتعلق بالاحتياطيات العالمية إلى
          توقع ارتفاعها خلال الاثني عشر شهراً التالية،
          بينما توقع 45% زيادة احتياطيات مؤسساتهم
          الخاصة من الذهب خلال الفترة نفسها.
        </Paragraph>

        <Paragraph>
          ولا تعني هذه النتائج وجود التزام بشراء
          كميات محددة خلال 2027، وإنما تعكس توقعات
          المشاركين وقت إجراء المسح في يونيو 2026.
          وقد تتغير خطط الشراء تبعاً لأسعار الذهب
          والظروف المالية والاقتصادية.
        </Paragraph>

        <Panel
          title="عوامل قد تحدد مشتريات الذهب خلال 2027"
          icon={<CalendarDays size={22} />}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {[
              {
                icon: Globe2,
                title: "المخاطر الجيوسياسية",
                text: "الطلب على التنويع والحماية.",
              },
              {
                icon: Landmark,
                title: "السياسة النقدية",
                text: "مسار الفائدة والعوائد العالمية.",
              },
              {
                icon: CircleDollarSign,
                title: "قيمة الدولار",
                text: "إعادة توزيع الأصول الاحتياطية.",
              },
              {
                icon: Coins,
                title: "مستويات أسعار الذهب",
                text: "تكلفة الشراء وتوقيت العمليات.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#176ac8] sm:h-10 sm:w-10">
                    <Icon size={19} />
                  </span>

                  <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[12px]">
                    {title}
                  </div>
                </div>

                <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-xs">
                  {text}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Paragraph>
          ومن المحتمل أن يظل الطلب الرسمي على الذهب
          عاملاً مهماً في الأسواق خلال 2027، إلا أن
          تحديد الاتجاه المستقبلي للأسعار يتطلب دراسة
          عوامل أخرى، بما فيها سياسة الاحتياطي
          الفيدرالي والطلب الاستثماري والعوائد الحقيقية
          وحركة الدولار.
        </Paragraph>

        <div className="my-5 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-l from-[#102747] to-[#24445f] p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#e1b95c] sm:h-14 sm:w-14">
                <TrendingUp size={27} />
              </span>

              <div>
                <div className="text-[15px] font-black text-white sm:text-xl">
                  توقعات أسعار الذهب 2027
                </div>

                <div className="mt-2 text-[11px] leading-6 text-white/80 sm:text-[13px]">
                  تعرف على توقعات البنوك العالمية
                  والسيناريوهات المحتملة لأسعار الذهب
                  خلال العام المقبل.
                </div>
              </div>
            </div>

            <Link
              href={LINKS.goldForecast}
              className="flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e1b95c] px-4 text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f0cf80]"
            >
              اقرأ التقرير الكامل
              <ArrowLeft size={17} />
            </Link>
          </div>
        </div>
      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وإجابات"
        title="الأسئلة الشائعة حول مشتريات البنوك المركزية للذهب"
      >
        <FAQItem question="لماذا تشتري البنوك المركزية الذهب؟">
          تشتري البنوك المركزية الذهب لتنويع
          الاحتياطيات الدولية وتقليل بعض المخاطر
          المتعلقة بالعملات والأصول المالية، وتعزيز
          مرونة الاحتياطيات خلال الأزمات الاقتصادية
          والجيوسياسية.
        </FAQItem>

        <FAQItem question="ما هي الدولة التي تمتلك أكبر احتياطي ذهب في العالم؟">
          تمتلك الولايات المتحدة أكبر احتياطي رسمي
          من الذهب بين الدول، ويبلغ نحو 8,133.5 طن،
          تليها ألمانيا وفق البيانات الرسمية المستخدمة
          في هذا التقرير.
        </FAQItem>

        <FAQItem question="ما هي أكبر دولة عربية امتلاكاً لاحتياطيات الذهب؟">
          تتصدر السعودية الدول العربية في المقارنة
          المستخدمة في هذا التقرير باحتياطي يبلغ نحو
          323.1 طن، استناداً إلى بيانات أغسطس 2026
          الواردة في إصدار نوفمبر 2026.
        </FAQItem>

        <FAQItem question="هل تستمر الصين في شراء الذهب؟">
          أظهرت البيانات الرسمية الصينية استمرار
          مشتريات الذهب حتى نوفمبر 2026 للشهر الخامس
          والعشرين على التوالي، ووصول الاحتياطيات إلى
          نحو 2,455.3 طن. ولا تضمن هذه البيانات استمرار
          الشراء بالمعدل نفسه مستقبلاً.
        </FAQItem>

        <FAQItem question="هل يؤدي شراء البنوك المركزية للذهب إلى ارتفاع سعره؟">
          قد تدعم زيادة المشتريات أسعار الذهب لأنها
          ترفع الطلب، لكن الاتجاه النهائي يتأثر أيضاً
          بالدولار والعوائد الحقيقية والسياسة النقدية
          والطلب الاستثماري والمعروض العالمي.
        </FAQItem>

        <FAQItem question="هل تشتري البنوك المركزية الذهب بصورة يومية؟">
          تختلف وتيرة الشراء بحسب استراتيجية كل بنك
          مركزي والظروف السوقية. وقد تظهر التغيرات في
          الاحتياطيات عند صدور التقارير الشهرية أو
          الدورية، دون أن تكشف تلك التقارير جميع
          تفاصيل تنفيذ العمليات.
        </FAQItem>

        <FAQItem question="لماذا تبيع بعض البنوك المركزية الذهب؟">
          قد تلجأ بعض السلطات النقدية إلى بيع جزء من
          احتياطيات الذهب لتوفير السيولة أو إعادة
          توزيع الأصول أو تلبية احتياجات مالية
          واقتصادية محددة.
        </FAQItem>

        <FAQItem question="هل يمكن للذهب أن يحل محل الدولار الأمريكي؟">
          يعتبر الذهب أصلاً مهماً لتنويع الاحتياطيات،
          لكنه لا يؤدي جميع الوظائف التي تؤديها
          العملات الأجنبية. فما زال الدولار يستخدم
          على نطاق واسع في التجارة الدولية والمدفوعات
          والأسواق المالية.
        </FAQItem>

        <FAQItem question="هل تدفع احتياطيات الذهب فوائد للبنوك المركزية؟">
          الذهب الفعلي لا يدفع فائدة دورية بمجرد
          الاحتفاظ به، بخلاف بعض السندات والودائع.
          وقد تحقق المؤسسات عوائد إضافية من ترتيبات
          مالية محددة مرتبطة بأصولها الذهبية، وفقاً
          لسياستها وظروف تلك المعاملات.
        </FAQItem>

        <FAQItem question="هل ارتفاع قيمة احتياطيات الذهب يعني أن البنك المركزي اشترى ذهباً جديداً؟">
          لا. قد ترتفع القيمة السوقية للاحتياطيات
          بسبب ارتفاع سعر الذهب مع بقاء الوزن
          الإجمالي ثابتاً. ولقياس تغير الكمية، يجب
          متابعة الاحتياطيات المعلنة بالأطنان.
        </FAQItem>

        <SubHeading>
          الخلاصة
        </SubHeading>

        <Paragraph>
          يمثل الذهب أحد الأصول الاستراتيجية المهمة
          في إدارة الاحتياطيات الدولية. وقد أدى
          استمرار مشتريات البنوك المركزية خلال
          السنوات الأخيرة إلى تعزيز أهمية الطلب
          الرسمي ضمن العوامل المؤثرة على سوق الذهب
          العالمية.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا ينبغي تفسير شراء الذهب باعتباره
          دليلاً مؤكداً على قرب التخلي عن الدولار،
          أو ضماناً لاستمرار ارتفاع أسعار المعدن
          الأصفر. فالبنوك المركزية تدير احتياطياتها
          وفق أهداف طويلة الأجل تختلف عن الأهداف
          اليومية للمستثمرين والمتداولين.
        </Paragraph>

        <Paragraph>
          ولذلك فإن فهم تحركات الذهب يتطلب الجمع بين
          متابعة المشتريات الرسمية وتحليل السياسة
          النقدية والعوائد الحقيقية والدولار والطلب
          الاستثماري.
        </Paragraph>

        <RelatedArticles />

        <SourcesPanel />

        <div className="my-5 rounded-xl border border-slate-200 bg-[#f6f8fb] p-3 sm:p-5">
          <div className="flex items-start gap-3">
            <Info
              size={20}
              className="mt-0.5 shrink-0 text-[#176ac8]"
            />

            <div>
              <div className="text-[12px] font-black text-[#102747] sm:text-sm">
                منهجية البيانات والتنويه بالمخاطر
              </div>

              <div className="mt-1 text-[10px] leading-6 text-slate-600 sm:text-[12px]">
                تعتمد المقالة على البيانات والتقارير
                المتاحة حتى تاريخ إعدادها. وقد تختلف
                تواريخ الإفصاح وطرق تقييم الاحتياطيات
                بين الدول، كما قد تخضع أرقام الطلب
                العالمي للمراجعة. يقدم بروكر العرب هذا
                المحتوى لأغراض تعليمية وتحليلية، ولا
                يمثل توصية بشراء الذهب أو بيعه.
                ينطوي تداول عقود الفروقات والمنتجات
                ذات الرافعة المالية على مخاطر مرتفعة.
              </div>
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}