import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowDown,
  BriefcaseBusiness,
  Users,
  Wallet,
  Landmark,
  CalendarDays,
  Clock3,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  CircleDollarSign,
  BarChart3,
  AlertTriangle,
  ExternalLink,
  BookOpen,
  ChartCandlestick,
  ShieldCheck,
  Info,
  Coins,
  Activity,
} from "lucide-react";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
  Strong,
  ArticleList,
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
   FINANCIAL MARKETS & ECONOMY
   US JOBS REPORT IMPACT ON GOLD
========================================================= */

const SLUG = "us-jobs-report-impact-on-gold";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE =
  "/articles/us-jobs-report-impact-on-gold.webp";

const ARTICLE = {
  title: "كيف يؤثر تقرير الوظائف الأمريكي على الذهب؟",

  seoTitle: "تأثير تقرير الوظائف الأمريكي NFP على الذهب",

  shortTitle: "تأثير الوظائف على الذهب",

  description:
    "تعرف على تأثير تقرير الوظائف الأمريكي NFP ومعدل البطالة والأجور على أسعار الذهب، مع دراسة حالة حقيقية ومواعيد صدور بيانات الوظائف الأمريكية خلال 2027.",

  subcategory: CATEGORY,

  author: "فريق أبحاث بروكر العرب",

  published: "2026-12-19",

  modified: "2026-12-19",
};

/* =========================================================
   OFFICIAL SOURCES & MARKET RESEARCH
========================================================= */

const RESEARCH = {
  employment: {
    title:
      "BLS – The Employment Situation, November 2026",
    url:
      "https://www.bls.gov/news.release/archives/empsit_12042026.pdf",
  },

  calendar: {
    title:
      "BLS – Employment Situation Release Schedule",
    url:
      "https://www.bls.gov/schedule/news_release/empsit.htm",
  },

  goldReaction: {
    title:
      "Reuters – Gold Market Reaction, December 4, 2026",
    url:
      "https://ca.marketscreener.com/news/gold-heads-for-second-weekly-gain-as-weak-us-jobs-data-eases-higher-rate-worries-ce7851d2dc89f122",
  },
};

const sources = Object.values(RESEARCH);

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

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "تأثير تقرير الوظائف الأمريكية غير الزراعية NFP ومعدل البطالة والأجور على أسعار الذهب والدولار الأمريكي",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "الذهب",
    "الوظائف الأمريكية",
    "NFP",
    "معدل البطالة",
    "الدولار الأمريكي",
    "الفيدرالي الأمريكي",
    "التحليل الأساسي",
    "XAU/USD",
  ],

  keywords: [
    "تأثير تقرير الوظائف الأمريكي على الذهب",
    "تأثير خبر NFP على الذهب",
    "الوظائف الأمريكية غير الزراعية",
    "تأثير البطالة الأمريكية على الذهب",
    "تأثير الأجور الأمريكية على الذهب",
    "تأثير بيانات التوظيف على الذهب",
    "متى يصدر تقرير الوظائف الأمريكية",
    "مواعيد تقرير الوظائف الأمريكية 2027",
    "هل يرتفع الذهب عند ارتفاع البطالة",
    "تأثير الوظائف الأمريكية على الدولار",
    "تداول الذهب وقت الأخبار",
    "NFP Gold",
    "NFP Impact on Gold",
    "XAUUSD NFP",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Gold",
    },
    {
      "@type": "Thing",
      name: "Nonfarm Payrolls",
    },
    {
      "@type": "Thing",
      name: "Unemployment Rate",
    },
    {
      "@type": "Thing",
      name: "Average Hourly Earnings",
    },
    {
      "@type": "Thing",
      name: "XAU/USD",
    },
    {
      "@type": "Organization",
      name: "Federal Reserve",
      url: "https://www.federalreserve.gov/",
    },
    {
      "@type": "Organization",
      name: "U.S. Bureau of Labor Statistics",
      url: "https://www.bls.gov/",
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
    id: "what-is-nfp",
    label: "ما هو تقرير الوظائف الأمريكية NFP؟",
  },
  {
    id: "employment-indicators",
    label: "أهم مؤشرات تقرير الوظائف الأمريكية",
  },
  {
    id: "why-nfp-affects-gold",
    label: "لماذا يؤثر تقرير الوظائف على الذهب؟",
  },
  {
    id: "gold-reaction-scenarios",
    label: "سيناريوهات تأثير الوظائف على الذهب",
  },
  {
    id: "unexpected-gold-reactions",
    label: "لماذا يخالف الذهب توقعات المتداولين؟",
  },
  {
    id: "nfp-historical-case",
    label: "دراسة حالة لحركة الذهب بعد تقرير الوظائف",
  },
  {
    id: "latest-us-jobs-report",
    label: "تحليل تقرير الوظائف الأخير",
  },
  {
    id: "nfp-release-dates-2027",
    label: "مواعيد تقرير الوظائف الأمريكية 2027",
  },
  {
    id: "gold-news-trading-risks",
    label: "مخاطر تداول الذهب أثناء الأخبار",
  },
  {
    id: "gold-trading-brokers",
    label: "شركات تداول الذهب",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  economicCalendar:
    "/tools/economic-calendar",

  inflationGold:
    "/articles/us-inflation-impact-on-gold",

  treasuryGold:
    "/articles/us-treasury-yields-impact-on-gold",

  fedGold:
    "/articles/gold-reaction-fed-decisions",

  interestRateForecast:
    "/articles/us-interest-rate-forecast-2027",

  dollarForecast:
    "/articles/us-dollar-forecast-2027",

  goldForecast:
    "/articles/gold-price-forecast-2027",

  bestGoldTime:
    "/articles/best-time-to-trade-gold",

  newYorkSession:
    "/articles/new-york-forex-session",

  leverageRisks:
    "/articles/high-leverage-trading-risks",

  fedRates:
    "/interest-rates/fed",

  marketHours:
    "/tools/market-hours",

  brokers: "/brokers",

  compare: "/compare",
};

/* =========================================================
   SHARED COMPONENTS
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
      className="font-bold !text-[#176ac8] underline decoration-blue-200 underline-offset-4 transition hover:!text-[#1058a9]"
    >
      {children}
    </Link>
  );
}

function SourceLink({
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
      className="inline-flex items-center gap-1 font-bold !text-[#176ac8] hover:underline"
    >
      {children}

      <ExternalLink size={12} className="shrink-0" />
    </a>
  );
}

function Panel({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white sm:!my-7">

      <div className="flex items-center gap-2.5 bg-[#102747] px-3 py-3 sm:px-5 sm:py-4">

        {icon && (
          <span className="shrink-0 text-[#dfb65a]">
            {icon}
          </span>
        )}

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">
          {title}
        </h3>

      </div>

      <div className="bg-[#f5f8fc] p-2.5 sm:p-4">
        {children}
      </div>

    </div>
  );
}

function MetricCard({
  label,
  value,
  description,
  tone = "blue",
}: {
  label: string;
  value: string;
  description?: string;
  tone?: "blue" | "green" | "red" | "gold";
}) {
  const colors = {
    blue:
      "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
    green:
      "border-emerald-100 bg-emerald-50 text-emerald-700",
    red:
      "border-red-100 bg-red-50 text-red-700",
    gold:
      "border-amber-200 bg-amber-50 text-amber-800",
  };

  return (
    <div
      className={`flex min-w-0 flex-col justify-between rounded-xl border p-3 sm:p-4 ${colors[tone]}`}
    >
      <div className="text-[11px] font-bold leading-5 text-slate-600 sm:text-[13px]">
        {label}
      </div>

      <div
        dir="ltr"
        className="my-1.5 text-right text-[23px] font-black leading-tight tracking-tight sm:my-2 sm:text-[30px] lg:text-[34px]"
      >
        {value}
      </div>

      {description && (
        <div className="text-[10px] leading-5 text-slate-500 sm:text-[12px]">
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
  return (
    <Panel
      title="ملخص تأثير تقرير الوظائف على الذهب"
      icon={<Activity size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

        <MetricCard
          label="موعد صدور التقرير"
          value="08:30"
          description="بتوقيت نيويورك"
        />

        <MetricCard
          label="رمز تداول الذهب"
          value="XAU/USD"
          description="الذهب مقابل الدولار"
          tone="gold"
        />

        <MetricCard
          label="وظائف أقوى من المتوقع"
          value="NFP ↑"
          description="ضغط محتمل على الذهب"
          tone="red"
        />

        <MetricCard
          label="وظائف أضعف من المتوقع"
          value="NFP ↓"
          description="دعم محتمل للذهب"
          tone="green"
        />

      </div>

      <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-[11px] leading-6 text-slate-600 sm:p-3 sm:text-[13px]">

        <Info
          size={17}
          className="mt-0.5 shrink-0 text-[#176ac8]"
        />

        يعتمد اتجاه الذهب على نتيجة التقرير كاملة
        ومقارنتها بتوقعات السوق، وليس على ارتفاع
        أو انخفاض عدد الوظائف وحده.

      </div>

    </Panel>
  );
}

/* =========================================================
   EMPLOYMENT INDICATORS
========================================================= */

const employmentIndicators = [
  {
    title: "الوظائف غير الزراعية",
    code: "NFP",
    icon: BriefcaseBusiness,
    description:
      "التغير الشهري في عدد الوظائف داخل المؤسسات غير الزراعية في الولايات المتحدة.",
    classes:
      "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
  },
  {
    title: "معدل البطالة",
    code: "Unemployment Rate",
    icon: Users,
    description:
      "نسبة العاطلين عن العمل من إجمالي القوى العاملة، وليس من إجمالي عدد السكان.",
    classes:
      "border-emerald-100 bg-emerald-50 text-emerald-700",
  },
  {
    title: "متوسط الأجور بالساعة",
    code: "Hourly Earnings",
    icon: Wallet,
    description:
      "التغير في متوسط أجور العاملين بالقطاع الخاص غير الزراعي، وأحد مؤشرات ضغوط الأجور.",
    classes:
      "border-amber-200 bg-amber-50 text-amber-800",
  },
];

function EmploymentIndicators() {
  return (
    <Panel
      title="المؤشرات الرئيسية داخل تقرير الوظائف"
      icon={<BarChart3 size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {employmentIndicators.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.code}
              className={`rounded-xl border p-3 sm:p-4 ${item.classes}`}
            >

              <div className="flex items-center gap-2.5">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/80 sm:h-12 sm:w-12">

                  <Icon size={22} />

                </div>

                <div className="min-w-0">

                  <div className="text-[13px] font-black leading-6 sm:text-[15px]">
                    {item.title}
                  </div>

                  <div
                    dir="ltr"
                    className="text-right text-[10px] font-bold opacity-80 sm:text-[12px]"
                  >
                    {item.code}
                  </div>

                </div>

              </div>

              <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:!mt-3 sm:text-[13px] sm:leading-7">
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
   ECONOMIC TRANSMISSION
========================================================= */

function EconomicTransmission() {
  return (
    <Panel
      title="كيف تنتقل آثار بيانات الوظائف إلى الذهب؟"
      icon={<ArrowLeftRight size={21} />}
    >

      <div className="grid grid-cols-1 items-stretch gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1.25fr_auto_1fr] lg:gap-2.5">

        <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-[#edf5ff] p-3 lg:flex-col lg:justify-center lg:p-4 lg:text-center">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8]">
            <BriefcaseBusiness size={23} />
          </div>

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              تقرير الوظائف
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600">
              نتائج فعلية مقابل التوقعات
            </div>

          </div>

        </div>

        <div className="flex justify-center text-slate-400 lg:items-center">
          <ArrowDown size={19} className="lg:hidden" />
          <ArrowLeft size={21} className="hidden lg:block" />
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 lg:flex-col lg:justify-center lg:p-4 lg:text-center">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#102747]">
            <Landmark size={23} />
          </div>

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              توقعات الفائدة
            </div>

            <div className="mt-1 text-[11px] leading-5 text-slate-600">
              إعادة تقييم مسار الفيدرالي
            </div>

          </div>

        </div>

        <div className="flex justify-center text-slate-400 lg:items-center">
          <ArrowDown size={19} className="lg:hidden" />
          <ArrowLeft size={21} className="hidden lg:block" />
        </div>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">

          <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3">

            <CircleDollarSign
              size={21}
              className="shrink-0 text-emerald-700"
            />

            <div className="min-w-0 text-[12px] font-black text-emerald-800 sm:text-[13px]">
              الدولار الأمريكي
            </div>

          </div>

          <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-[#edf5ff] p-3">

            <BarChart3
              size={21}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0 text-[12px] font-black text-[#176ac8] sm:text-[13px]">
              عوائد السندات
            </div>

          </div>

        </div>

        <div className="flex justify-center text-slate-400 lg:items-center">
          <ArrowDown size={19} className="lg:hidden" />
          <ArrowLeft size={21} className="hidden lg:block" />
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 lg:flex-col lg:justify-center lg:p-4 lg:text-center">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700">
            <Coins size={24} />
          </div>

          <div>

            <div className="text-[13px] font-black text-amber-900 sm:text-[15px]">
              أسعار الذهب
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[12px] font-black text-amber-700"
            >
              XAU/USD
            </div>

          </div>

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   SCENARIO TABLE
========================================================= */

type Direction = "up" | "down" | "neutral";

const goldScenarios: {
  title: string;
  dollar: Direction;
  gold: Direction;
  description: string;
}[] = [
  {
    title: "وظائف أعلى من المتوقع",
    dollar: "up",
    gold: "down",
    description:
      "قد تتراجع توقعات خفض الفائدة ويرتفع الدولار.",
  },
  {
    title: "وظائف أقل من المتوقع",
    dollar: "down",
    gold: "up",
    description:
      "قد ترتفع توقعات التيسير النقدي وتنخفض العوائد.",
  },
  {
    title: "بطالة أعلى من المتوقع",
    dollar: "down",
    gold: "up",
    description:
      "قد تزداد المخاوف من ضعف سوق العمل.",
  },
  {
    title: "نمو أجور أعلى من المتوقع",
    dollar: "up",
    gold: "down",
    description:
      "قد تزداد المخاوف المتعلقة بضغوط التضخم.",
  },
  {
    title: "نتائج متضاربة",
    dollar: "neutral",
    gold: "neutral",
    description:
      "قد تظهر تقلبات حادة وتحركات في الاتجاهين.",
  },
  {
    title: "نتائج مطابقة للتوقعات",
    dollar: "neutral",
    gold: "neutral",
    description:
      "قد يكون التأثير محدوداً إذا غابت المفاجآت الأخرى.",
  },
];

function DirectionBadge({
  direction,
}: {
  direction: Direction;
}) {
  const config = {
    up: {
      label: "صعود",
      icon: TrendingUp,
      style:
        "border-emerald-100 bg-emerald-50 text-emerald-700",
    },
    down: {
      label: "هبوط",
      icon: TrendingDown,
      style:
        "border-red-100 bg-red-50 text-red-700",
    },
    neutral: {
      label: "متغير",
      icon: ArrowLeftRight,
      style:
        "border-amber-100 bg-amber-50 text-amber-700",
    },
  };

  const item = config[direction];

  const Icon = item.icon;

  return (
    <span
      className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md border px-1.5 py-1 text-[10px] font-black sm:gap-1.5 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-[12px] ${item.style}`}
    >
      <Icon size={13} className="shrink-0" />

      {item.label}
    </span>
  );
}

function GoldScenarioTable() {
  return (
    <Panel
      title="تأثير نتائج الوظائف على الدولار والذهب"
      icon={<ChartCandlestick size={21} />}
    >

      {/* Mobile */}

      <div className="space-y-2 md:hidden">

        {goldScenarios.map((row) => (
          <div
            key={row.title}
            className="rounded-lg border border-[#dce6ef] bg-white p-2.5"
          >

            <div className="mb-2 text-[12px] font-black text-[#102747]">
              {row.title}
            </div>

            <div className="grid grid-cols-2 gap-2">

              <div className="flex items-center justify-between gap-1 rounded-md bg-slate-50 px-2 py-1.5">

                <span className="text-[10px] font-bold text-slate-600">
                  الدولار
                </span>

                <DirectionBadge direction={row.dollar} />

              </div>

              <div className="flex items-center justify-between gap-1 rounded-md bg-slate-50 px-2 py-1.5">

                <span className="text-[10px] font-bold text-slate-600">
                  الذهب
                </span>

                <DirectionBadge direction={row.gold} />

              </div>

            </div>

            <div className="mt-1.5 text-[10px] leading-5 text-slate-500">
              {row.description}
            </div>

          </div>
        ))}

      </div>

      {/* Tablet & Desktop */}

<div className="hidden overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:block">

  <table className="!m-0 w-full table-fixed border-collapse text-right">

    <thead>

      <tr className="bg-[#e8f0f8] text-[#102747]">

        <th className="w-[27%] p-3 text-[12px] font-black lg:text-[14px]">
          نتيجة التقرير
        </th>

        <th className="w-[15%] p-3 !text-center text-[12px] font-black lg:text-[14px]">
          الدولار
        </th>

        <th className="w-[15%] p-3 !text-center text-[12px] font-black lg:text-[14px]">
          الذهب
        </th>

        <th className="w-[43%] p-3 !text-center text-[12px] font-black lg:text-[14px]">
          التفسير المحتمل
        </th>

      </tr>

    </thead>

    <tbody>

      {goldScenarios.map((row, index) => (
        <tr
          key={row.title}
          className={`border-t border-[#e5edf5] ${
            index % 2 ? "bg-[#f8fafc]" : "bg-white"
          }`}
        >

          <td className="p-3 text-[12px] font-bold leading-6 text-[#102747] lg:text-[13px]">
            {row.title}
          </td>

          <td className="p-3 !text-center">
            <DirectionBadge direction={row.dollar} />
          </td>

          <td className="p-3 !text-center">
            <DirectionBadge direction={row.gold} />
          </td>

          <td className="px-4 py-3 !text-center text-[11px] leading-6 text-slate-600 lg:text-[13px]">
            {row.description}
          </td>

        </tr>
      ))}

    </tbody>

  </table>

</div>

        

      <div className="mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
        السيناريوهات تفترض بقاء العوامل الأخرى ثابتة،
        ولا تمثل توقعات مؤكدة أو إشارات تداول.
      </div>

    </Panel>
  );
}

/* =========================================================
   SURPRISE VS HEADLINE
========================================================= */

function ExpectationsExample() {
  const examples = [
    {
      title: "المثال الأول",
      expected: "+100K",
      actual: "+180K",
      difference: "+80K",
      result: "مفاجأة إيجابية للوظائف",
      style:
        "border-blue-100 bg-[#edf5ff]",
      resultStyle: "text-[#176ac8]",
    },
    {
      title: "المثال الثاني",
      expected: "+250K",
      actual: "+180K",
      difference: "-70K",
      result: "مفاجأة سلبية للوظائف",
      style:
        "border-amber-200 bg-amber-50",
      resultStyle: "text-amber-800",
    },
  ];

  return (
    <Panel
      title="الرقم نفسه قد يؤدي إلى رد فعل مختلف"
      icon={<ArrowLeftRight size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

        {examples.map((example) => (
          <div
            key={example.title}
            className={`rounded-xl border p-3 sm:p-4 ${example.style}`}
          >

            <div className="mb-2 text-[13px] font-black text-[#102747]">
              {example.title}
            </div>

            <div className="grid grid-cols-3 gap-2">

              <div className="rounded-lg bg-white p-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  المتوقع
                </div>

                <div dir="ltr" className="mt-1 text-[17px] font-black text-[#102747] sm:text-[23px]">
                  {example.expected}
                </div>

              </div>

              <div className="rounded-lg bg-white p-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  الفعلي
                </div>

                <div dir="ltr" className="mt-1 text-[17px] font-black text-[#102747] sm:text-[23px]">
                  {example.actual}
                </div>

              </div>

              <div className="rounded-lg bg-white p-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  المفاجأة
                </div>

                <div
                  dir="ltr"
                  className={`mt-1 text-[17px] font-black sm:text-[23px] ${example.resultStyle}`}
                >
                  {example.difference}
                </div>

              </div>

            </div>

            <div className={`mt-2.5 text-center text-[12px] font-black sm:text-[14px] ${example.resultStyle}`}>
              {example.result}
            </div>

          </div>
        ))}

      </div>

      <div className="mt-2.5 text-[11px] leading-5 text-slate-500">
        أمثلة افتراضية للتوضيح. الحرف K يشير إلى ألف وظيفة.
      </div>

    </Panel>
  );
}

/* =========================================================
   HISTORICAL CASE STUDY
   DECEMBER 4, 2026
========================================================= */

const CASE_STUDY = {
  date: "4 ديسمبر 2026",

  referenceMonth: "نوفمبر 2026",

  expectedNfp: 90000,

  actualNfp: -6000,

  previousOctober: 165000,

  revisedOctober: 144000,

  previousSeptember: 60000,

  revisedSeptember: 3000,

  unemployment: 4.0,

  earningsMonthly: 0.2,

  earningsAnnual: 3.0,

  goldPrice: 3766.92,

  goldSessionChange: 1.4,

  goldObservationTime: "14:15",
};

const surprise =
  CASE_STUDY.actualNfp -
  CASE_STUDY.expectedNfp;

const totalRevisions =
  CASE_STUDY.revisedSeptember -
  CASE_STUDY.previousSeptember +
  CASE_STUDY.revisedOctober -
  CASE_STUDY.previousOctober;

function GoldCaseStudy() {
  return (
    <Panel
      title="دراسة حالة – تقرير الوظائف الصادر في 4 ديسمبر 2026"
      icon={<BarChart3 size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

        <MetricCard
          label="توقعات الوظائف"
          value="+90K"
          description="استطلاع رويترز"
        />

        <MetricCard
          label="الوظائف الفعلية"
          value="-6K"
          description="القراءة الأولية"
          tone="red"
        />

        <MetricCard
          label="المفاجأة عن التوقعات"
          value={`${surprise / 1000}K`}
          description="الفعلي ناقص المتوقع"
          tone="red"
        />

        <MetricCard
          label="سعر الذهب الفوري"
          value={`$${CASE_STUDY.goldPrice.toLocaleString("en-US")}`}
          description="الساعة 14:15 بتوقيت نيويورك"
          tone="gold"
        />

      </div>

      <div className="mt-3 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-5">

        <div className="mb-3 flex items-center justify-between gap-2">

          <div>

            <h4 className="!m-0 text-[13px] font-black text-[#102747] sm:text-[16px]">
              مقارنة نتائج الوظائف بالتوقعات
            </h4>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
              عدد الوظائف بالألف
            </div>

          </div>

          <span
            dir="ltr"
            className="shrink-0 rounded-lg bg-red-50 px-2 py-1 text-[14px] font-black text-red-700 sm:text-[18px]"
          >
            -96K
          </span>

        </div>

        <div className="space-y-4">

          <div>

            <div className="mb-1.5 flex justify-between gap-2 text-[11px] sm:text-[13px]">

              <span className="font-bold text-slate-600">
                توقعات السوق
              </span>

              <span
                dir="ltr"
                className="font-black text-[#176ac8]"
              >
                +90,000
              </span>

            </div>

            <div
              dir="ltr"
              className="relative h-4 overflow-hidden rounded-md bg-slate-100 sm:h-6"
            >

              <div className="absolute bottom-0 left-[12%] top-0 w-[79.2%] rounded-r-md bg-[#176ac8]" />

              <div className="absolute bottom-0 left-[12%] top-0 w-px bg-slate-500" />

            </div>

          </div>

          <div>

            <div className="mb-1.5 flex justify-between gap-2 text-[11px] sm:text-[13px]">

              <span className="font-bold text-slate-600">
                النتيجة الفعلية
              </span>

              <span
                dir="ltr"
                className="font-black text-red-700"
              >
                -6,000
              </span>

            </div>

            <div
              dir="ltr"
              className="relative h-4 overflow-hidden rounded-md bg-slate-100 sm:h-6"
            >

              <div className="absolute bottom-0 left-[6.72%] top-0 w-[5.28%] rounded-l-md bg-red-500" />

              <div className="absolute bottom-0 left-[12%] top-0 w-px bg-slate-500" />

            </div>

          </div>

        </div>

        <div
          dir="ltr"
          className="relative mt-1.5 h-5 text-[10px] text-slate-400"
        >

          <span className="absolute left-[12%] -translate-x-1/2">
            0
          </span>

          <span className="absolute right-0">
            +100K
          </span>

        </div>

      </div>

      <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-5">

        <div className="flex items-center justify-between gap-3">

          <div className="flex items-center gap-2.5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700 sm:h-12 sm:w-12">
              <Coins size={24} />
            </div>

            <div>

              <div className="text-[13px] font-black text-amber-900 sm:text-[16px]">
                حركة الذهب خلال الجلسة
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
                سعر الذهب الفوري عند نقطة الرصد
              </div>

            </div>

          </div>

          <div
            dir="ltr"
            className="shrink-0 text-[28px] font-black text-emerald-700 sm:text-[38px]"
          >
            +{CASE_STUDY.goldSessionChange.toFixed(1)}%
          </div>

        </div>

        <p className="!mb-0 !mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
          وفق تقرير رويترز، تعافى الذهب من انخفاض
          تجاوز 2% في وقت سابق من الجلسة، ووصل
          إلى 3,766.92 دولار للأونصة، مرتفعاً بنسبة
          1.4% عند الساعة 14:15 بتوقيت نيويورك.
        </p>

      </div>

      <div className="mt-3 text-[10px] leading-6 text-slate-500 sm:text-[12px]">

        المصادر:{" "}

        <SourceLink href={RESEARCH.employment.url}>
          مكتب إحصاءات العمل الأمريكي
        </SourceLink>

        {" – "}

        <SourceLink href={RESEARCH.goldReaction.url}>
          رويترز
        </SourceLink>

        . نسبة تغير الذهب تخص الجلسة عند وقت الرصد،
        وليست العائد المحسوب من لحظة صدور التقرير.

      </div>

    </Panel>
  );
}

/* =========================================================
   EMPLOYMENT REPORT DETAILS
========================================================= */

function LatestEmploymentReport() {
  return (
    <Panel
      title="نتائج تقرير الوظائف لشهر نوفمبر 2026"
      icon={<BriefcaseBusiness size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

        <MetricCard
          label="الوظائف غير الزراعية"
          value="-6,000"
          description="NFP"
          tone="red"
        />

        <MetricCard
          label="معدل البطالة"
          value={`${CASE_STUDY.unemployment.toFixed(1)}%`}
          description="Unemployment Rate"
        />

        <MetricCard
          label="نمو الأجور الشهري"
          value={`+${CASE_STUDY.earningsMonthly.toFixed(1)}%`}
          description="Monthly Earnings"
          tone="green"
        />

        <MetricCard
          label="نمو الأجور السنوي"
          value={`+${CASE_STUDY.earningsAnnual.toFixed(1)}%`}
          description="Annual Earnings"
          tone="gold"
        />

      </div>

    </Panel>
  );
}

const revisions = [
  {
    month: "سبتمبر 2026",
    previous: "+60,000",
    revised: "+3,000",
    change: "-57,000",
  },
  {
    month: "أكتوبر 2026",
    previous: "+165,000",
    revised: "+144,000",
    change: "-21,000",
  },
];

function EmploymentRevisions() {
  return (
    <Panel
      title="مراجعات بيانات الوظائف السابقة"
      icon={<BarChart3 size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

        {revisions.map((item) => (
          <div
            key={item.month}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            <div className="mb-2.5 flex items-center justify-between gap-2">

              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {item.month}
              </div>

              <CalendarDays size={19} className="text-[#176ac8]" />

            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">

              <div className="rounded-lg bg-slate-50 p-1.5 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  السابق
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[13px] font-black text-[#102747] sm:text-[19px]"
                >
                  {item.previous}
                </div>

              </div>

              <div className="rounded-lg bg-blue-50 p-1.5 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  المعدّل
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[13px] font-black text-[#176ac8] sm:text-[19px]"
                >
                  {item.revised}
                </div>

              </div>

              <div className="rounded-lg bg-red-50 p-1.5 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">
                  الفرق
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[13px] font-black text-red-700 sm:text-[19px]"
                >
                  {item.change}
                </div>

              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 p-3 sm:mt-3 sm:p-4">

        <div>

          <div className="text-[12px] font-black text-red-800 sm:text-[14px]">
            إجمالي المراجعات السلبية
          </div>

          <div className="mt-1 text-[10px] text-slate-600 sm:text-[12px]">
            سبتمبر وأكتوبر 2026
          </div>

        </div>

        <div
          dir="ltr"
          className="shrink-0 text-[23px] font-black text-red-700 sm:text-[32px]"
        >
          {totalRevisions.toLocaleString("en-US")}
        </div>

      </div>

      <div className="mt-2.5 text-[11px] text-slate-500">
        المصدر:{" "}

        <SourceLink href={RESEARCH.employment.url}>
          تقرير BLS الصادر في 4 ديسمبر 2026
        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   NFP RELEASE DATES 2027
========================================================= */

const releaseDates = [
  {
    month: "يناير",
    day: "08",
    period: "ديسمبر 2026",
  },
  {
    month: "فبراير",
    day: "05",
    period: "يناير 2027",
  },
  {
    month: "مارس",
    day: "05",
    period: "فبراير 2027",
  },
  {
    month: "أبريل",
    day: "02",
    period: "مارس 2027",
  },
  {
    month: "مايو",
    day: "07",
    period: "أبريل 2027",
  },
  {
    month: "يونيو",
    day: "04",
    period: "مايو 2027",
  },
  {
    month: "يوليو",
    day: "02",
    period: "يونيو 2027",
  },
  {
    month: "أغسطس",
    day: "06",
    period: "يوليو 2027",
  },
  {
    month: "سبتمبر",
    day: "03",
    period: "أغسطس 2027",
  },
  {
    month: "أكتوبر",
    day: "08",
    period: "سبتمبر 2027",
  },
  {
    month: "نوفمبر",
    day: "05",
    period: "أكتوبر 2027",
  },
  {
    month: "ديسمبر",
    day: "03",
    period: "نوفمبر 2027",
  },
];

function ReleaseCalendar() {
  return (
    <Panel
      title="جدول صدور بيانات الوظائف الأمريكية 2027"
      icon={<CalendarDays size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 sm:gap-3">

        {releaseDates.map((item) => (
          <div
            key={item.month}
            className="flex min-w-0 items-center gap-2 rounded-lg border border-[#dce6ef] bg-white p-2 sm:gap-3 sm:rounded-xl sm:p-3"
          >

            <div className="flex h-[48px] w-[40px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-lg border border-blue-100 bg-[#edf5ff] sm:h-[60px] sm:w-[49px]">

              <div className="text-[9px] font-bold text-[#176ac8] sm:text-[10px]">
                الجمعة
              </div>

              <div
                dir="ltr"
                className="text-[23px] font-black leading-tight text-[#102747] sm:text-[28px]"
              >
                {item.day}
              </div>

            </div>

            <div className="min-w-0">

              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.month} 2027
              </div>

              <div className="mt-0.5 text-[9px] leading-5 text-slate-500 sm:text-[11px]">
                بيانات {item.period}
              </div>

              <div
                dir="ltr"
                className="text-right text-[10px] font-bold text-[#176ac8] sm:text-[12px]"
              >
                08:30 ET
              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-[11px] leading-6 text-slate-600 sm:p-3 sm:text-[12px]">

        <Info size={17} className="mt-0.5 shrink-0 text-[#176ac8]" />

        <div>

          المواعيد وفق الجدول الرسمي المتاح بتاريخ
          19 ديسمبر 2026، وقد تتغير بسبب تحديثات
          الجدول أو الظروف الاستثنائية.{" "}

          <SourceLink href={RESEARCH.calendar.url}>
            جدول BLS الرسمي
          </SourceLink>

        </div>

      </div>

    </Panel>
  );
}

/* =========================================================
   ARAB TIME ZONES
========================================================= */

const arabTimeZones = [
  {
    name: "السعودية",
    flag: "sa",
    winter: "16:30",
    summer: "15:30",
  },
  {
    name: "الكويت",
    flag: "kw",
    winter: "16:30",
    summer: "15:30",
  },
  {
    name: "قطر",
    flag: "qa",
    winter: "16:30",
    summer: "15:30",
  },
  {
    name: "الإمارات",
    flag: "ae",
    winter: "17:30",
    summer: "16:30",
  },
  {
    name: "سلطنة عمان",
    flag: "om",
    winter: "17:30",
    summer: "16:30",
  },
  {
    name: "البحرين",
    flag: "bh",
    winter: "16:30",
    summer: "15:30",
  },
];

function CountryFlag({
  country,
  name,
}: {
  country: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/w80/${country}.png`}
      alt={`علم ${name}`}
      loading="lazy"
      width={36}
      height={25}
      className="!m-0 !h-[21px] !w-[30px] shrink-0 rounded-[3px] border border-slate-200 object-cover sm:!h-[25px] sm:!w-[36px]"
    />
  );
}

function ArabTimeZones() {
  return (
    <Panel
      title="موعد خبر الوظائف بتوقيت الدول العربية"
      icon={<Clock3 size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">

        {arabTimeZones.map((item) => (
          <div
            key={item.flag}
            className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
          >

            <div className="mb-2 flex items-center gap-2 sm:mb-3">

              <CountryFlag
                country={item.flag}
                name={item.name}
              />

              <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
                {item.name}
              </div>

            </div>

            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">

              <div className="rounded-md bg-[#edf5ff] p-1.5 text-center sm:p-3">

                <div className="text-[9px] text-slate-600 sm:text-[11px]">
                  شتاء أمريكا
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[15px] font-black text-[#176ac8] sm:text-[22px]"
                >
                  {item.winter}
                </div>

              </div>

              <div className="rounded-md bg-amber-50 p-1.5 text-center sm:p-3">

                <div className="text-[9px] text-slate-600 sm:text-[11px]">
                  صيف أمريكا
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[15px] font-black text-amber-700 sm:text-[22px]"
                >
                  {item.summer}
                </div>

              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
        يتغير موعد صدور التقرير بالتوقيت المحلي عند
        انتقال الولايات المتحدة بين التوقيت الشتوي
        والصيفي، حتى لو بقي موعد النشر ثابتاً عند
        الساعة 08:30 صباحاً بتوقيت نيويورك.
      </div>

    </Panel>
  );
}

/* =========================================================
   ECONOMIC CALENDAR CTA
========================================================= */

function EconomicCalendarCTA() {
  return (
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#24486f] bg-gradient-to-l from-[#102747] to-[#20486f] p-3.5 sm:!my-7 sm:p-6">

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-5">

        <div className="flex min-w-0 items-center gap-3 sm:gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#dfb65a] sm:h-16 sm:w-16">

            <CalendarDays size={29} />

          </div>

          <div className="min-w-0">

            <h3 className="!m-0 text-[15px] font-black leading-6 !text-white sm:text-[21px]">
              تابع تقرير الوظائف عبر التقويم الاقتصادي
            </h3>

            <p className="!mb-0 !mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
              المواعيد والقراءات الفعلية والتوقعات
              السابقة وأبرز الأحداث المؤثرة على الذهب.
            </p>

          </div>

        </div>

        <Link
          href={LINKS.economicCalendar}
          className="flex min-h-[43px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#dfb65a] px-5 py-2 text-[12px] font-black !text-[#102747] !no-underline hover:bg-amber-300 sm:text-[13px]"
        >

          عرض التقويم الاقتصادي

          <ArrowLeft size={16} />

        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   TRADING RISKS
========================================================= */

const newsRisks = [
  {
    title: "اتساع السبريد",
    icon: ArrowLeftRight,
    description:
      "قد يرتفع الفرق بين سعري الشراء والبيع عند انخفاض السيولة أو ارتفاع التقلبات.",
  },
  {
    title: "الانزلاق السعري",
    icon: Activity,
    description:
      "قد يختلف سعر تنفيذ الأمر عن السعر المطلوب، إيجابياً أو سلبياً.",
  },
  {
    title: "انعكاس الاتجاه",
    icon: TrendingDown,
    description:
      "قد يتغير اتجاه الذهب الأولي مع استيعاب الأسواق لباقي تفاصيل التقرير.",
  },
  {
    title: "خطر الرافعة المالية",
    icon: AlertTriangle,
    description:
      "يمكن أن تؤدي التحركات السريعة إلى خسائر كبيرة وإغلاق إجباري للمراكز.",
  },
];

function NewsRiskCards() {
  return (
    <Panel
      title="المخاطر الرئيسية وقت صدور البيانات"
      icon={<AlertTriangle size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 sm:gap-3">

        {newsRisks.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-amber-200 bg-amber-50 p-2.5 sm:p-4"
            >

              <div className="flex items-center gap-2">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700 sm:h-10 sm:w-10">

                  <Icon size={19} />

                </div>

                <div className="text-[12px] font-black leading-5 text-amber-900 sm:text-[14px]">
                  {item.title}
                </div>

              </div>

              <p className="!mb-0 !mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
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
   BROKER COMMERCIAL PLACEMENTS
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "equiti",
  "multibank",
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

const brokerDescriptions: Record<string, string> = {
  exness:
    "اطلع على أنواع حسابات التداول ومواصفات عقود الذهب والسبريد وسياسات تنفيذ الأوامر.",

  equiti:
    "تعرف على حسابات تداول الذهب والفوركس وتكاليف التداول وشروط الهامش والتنفيذ.",

  multibank:
    "قارن الحسابات المتاحة لدى ملتي بانك جروب ومواصفات عقود المعادن والعمولات.",
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug, name, name_en, logo, rating, real_account_url"
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "NFP gold article brokers:",
        error.message
      );

      return [];
    }

    const brokers =
      (data ?? []) as ArticleBroker[];

    return BROKER_SLUGS
      .map((slug) =>
        brokers.find((broker) => broker.slug === slug)
      )
      .filter(
        (broker): broker is ArticleBroker =>
          broker !== undefined
      );
  } catch (error) {
    console.error(
      "NFP gold broker request failed:",
      error
    );

    return [];
  }
}

function getSafeAccountUrl(url: string | null) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    return parsed.protocol === "https:"
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}

function GoldBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-l from-[#102747] to-[#284666] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <Coins
            size={25}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">
            شركات تداول الذهب والفوركس
          </h3>

        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
          قارن حسابات تداول الذهب ومواصفات العقود
          والسبريد وشروط التنفيذ لدى شركات التداول.
        </p>

      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">

        {brokers.map((broker) => {
          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const accountUrl =
            getSafeAccountUrl(
              broker.real_account_url
            );

          return (
            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[13px] border border-[#dce6ef] bg-white p-2.5 shadow-sm sm:p-4"
            >

              <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col">

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex h-[70px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[110px] sm:w-full sm:flex-none lg:h-[125px]"
                >

                  {broker.logo ? (
  <img
    src={broker.logo}
    alt={`شعار شركة ${name}`}
    loading="lazy"
    className="!m-0 !block !h-[70px] !w-[155px] !max-w-full !rounded-none object-contain sm:!h-full sm:!w-full"
    style={{
      transform:
        broker.slug === "exness"
          ? "scale(0.95)"
          : "scale(1.4)",
    }}
  />
) : (
  <span
    dir="ltr"
    className="text-center text-[19px] font-black text-[#102747]"
  >
    {name}
  </span>
)}

                </Link>

                <div className="flex h-[49px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[55px] sm:w-full">

                  <span className="text-[17px] text-amber-500">
                    ★
                  </span>

                  <span
                    dir="ltr"
                    className="text-[19px] font-black text-[#176ac8] sm:text-[24px]"
                  >
                    {broker.rating !== null
                      ? Number(broker.rating).toFixed(2)
                      : "—"}
                  </span>

                  <span className="text-[10px] text-slate-500">
                    / 5
                  </span>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-3 hidden text-center text-[16px] font-black text-[#102747] sm:block"
              >
                {name}
              </div>

              <p className="!my-3 hidden flex-1 text-center text-[11px] leading-6 text-slate-600 sm:block sm:text-[12px]">
                {brokerDescriptions[broker.slug]}
              </p>

              <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-auto sm:grid-cols-1">

                {accountUrl && (
                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="flex min-h-[39px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
                  >
                    فتح حساب
                  </a>
                )}

                <Link
                  href={`/brokers/${broker.slug}`}
                  className={`flex min-h-[39px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 ${
                    !accountUrl
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
                >
                  تقييم الشركة
                </Link>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[11px]">

        الشركات المعروضة جزء من دليل بروكر العرب
        وليست ترتيباً لأفضل شركات التداول.
        قد يحصل الموقع على عمولة من روابط الإحالة.
        تختلف شروط التداول والتراخيص وتوافر الخدمات
        بحسب الدولة والكيان القانوني.
        ينطوي تداول عقود الفروقات على مخاطر مرتفعة.

      </div>

    </aside>
  );
}

/* =========================================================
   RELATED RESEARCH
========================================================= */

const relatedArticles = [
  {
    title: "تأثير التضخم الأمريكي على الذهب",
    description: "العلاقة بين التضخم والفائدة وأسعار الذهب.",
    href: LINKS.inflationGold,
    icon: TrendingUp,
  },
  {
    title: "تأثير عوائد السندات على الذهب",
    description: "العوائد الحقيقية وتكلفة الفرصة البديلة.",
    href: LINKS.treasuryGold,
    icon: BarChart3,
  },
  {
    title: "تأثير قرارات الفيدرالي على الذهب",
    description: "فهم تفاعل الذهب مع السياسة النقدية.",
    href: LINKS.fedGold,
    icon: Landmark,
  },
  {
    title: "أفضل أوقات تداول الذهب",
    description: "ساعات النشاط والسيولة وتقلبات الأسعار.",
    href: LINKS.bestGoldTime,
    icon: Clock3,
  },
];

function RelatedResearch() {
  return (
    <Panel
      title="أكمل فهمك للعوامل المؤثرة على الذهب"
      icon={<BookOpen size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

        {relatedArticles.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
            >

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#176ac8] sm:h-12 sm:w-12">

                <Icon size={22} />

              </span>

              <div className="min-w-0 flex-1">

                <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>

                <div className="hidden text-[11px] leading-5 text-slate-500 sm:block">
                  {item.description}
                </div>

              </div>

              <ArrowLeft
                size={17}
                className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
              />

            </Link>
          );
        })}

      </div>

    </Panel>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "ما هو تأثير تقرير الوظائف الأمريكي على الذهب؟",

    answer:
      "يؤثر تقرير الوظائف الأمريكي على الذهب من خلال تغيير توقعات أسعار الفائدة الأمريكية والدولار وعوائد السندات. وقد تدعم البيانات الأضعف من المتوقع أسعار الذهب إذا أدت إلى توقعات بسياسة نقدية أكثر تيسيراً، بينما قد تضغط البيانات القوية عليه. ولا تعتبر هذه العلاقة قاعدة ثابتة.",
  },
  {
    question:
      "هل يرتفع الذهب عندما ترتفع البطالة الأمريكية؟",

    answer:
      "قد يرتفع الذهب إذا جاء ارتفاع البطالة أكبر من المتوقع وتسبب في زيادة توقعات خفض الفائدة أو انخفاض الدولار والعوائد الحقيقية. لكن تأثير البطالة يعتمد أيضاً على نتائج الوظائف والأجور والظروف الاقتصادية الأخرى.",
  },
  {
    question:
      "متى يصدر تقرير الوظائف الأمريكية NFP؟",

    answer:
      "يصدر تقرير الوظائف الأمريكية عادة في بداية كل شهر، وغالباً يوم الجمعة، عند الساعة 8:30 صباحاً بتوقيت نيويورك. وقد تختلف المواعيد بسبب العطلات أو الظروف الاستثنائية، لذلك يجب الرجوع إلى الجدول الرسمي أو التقويم الاقتصادي.",
  },
  {
    question:
      "متى يصدر خبر الوظائف بتوقيت السعودية؟",

    answer:
      "يصدر التقرير عادة عند الساعة 4:30 مساءً بتوقيت السعودية خلال التوقيت الشتوي الأمريكي، وعند الساعة 3:30 مساءً خلال التوقيت الصيفي الأمريكي.",
  },
  {
    question:
      "لماذا يهبط الذهب رغم ضعف بيانات الوظائف؟",

    answer:
      "قد تكون الأسواق قد استوعبت ضعف الوظائف مسبقاً، أو قد تظهر بيانات أجور أقوى من المتوقع، أو ترتفع عوائد السندات لأسباب أخرى. كما يمكن أن تؤثر المراكز الاستثمارية والسيولة والطلب على الدولار في رد الفعل النهائي.",
  },
  {
    question:
      "ما الفرق بين تقرير NFP وتقرير ADP؟",

    answer:
      "تقرير NFP جزء من تقرير التوظيف الرسمي الصادر عن مكتب إحصاءات العمل الأمريكي، ويشمل وظائف القطاعين الخاص والحكومي ضمن القطاعات غير الزراعية. أما تقرير ADP فهو تقرير مستقل يركز على التوظيف في القطاع الخاص ويستخدم منهجية ومصادر بيانات مختلفة، ولذلك لا تتطابق نتائجه بالضرورة مع التقرير الحكومي.",
  },
  {
    question:
      "كم يستمر تأثير خبر الوظائف الأمريكية على الذهب؟",

    answer:
      "لا توجد مدة ثابتة، فقد تظهر تقلبات قوية خلال الدقائق الأولى ثم تتغير الحركة خلال الساعات التالية. وقد يمتد تأثير التقرير إلى جلسات لاحقة إذا غيّر بصورة ملموسة توقعات السياسة النقدية.",
  },
  {
    question:
      "هل يمكن معرفة اتجاه الذهب قبل صدور NFP؟",

    answer:
      "يمكن تحديد سيناريوهات محتملة بناء على توقعات السوق والبيانات الاقتصادية السابقة، لكن لا يمكن معرفة النتيجة الفعلية أو اتجاه الذهب بصورة مؤكدة قبل صدور التقرير. وقد يخالف رد فعل السوق العلاقات الاقتصادية المعتادة.",
  },
];

/* =========================================================
   RESEARCH SOURCES
========================================================= */

function ResearchSources() {
  return (
    <Panel
      title="المصادر ومنهجية الدراسة"
      icon={<BookOpen size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300"
          >

            <span
              dir="ltr"
              className="min-w-0 text-left text-[10px] font-bold leading-5 text-[#102747] sm:text-[12px]"
            >
              {source.title}
            </span>

            <ExternalLink
              size={14}
              className="shrink-0 text-[#176ac8]"
            />

          </a>
        ))}

      </div>

      <p className="!mb-0 !mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

        تستند أرقام التوظيف إلى النسخة الأصلية
        من التقرير الرسمي، بينما تستند توقعات الوظائف
        وسعر الذهب إلى تقرير رويترز بتاريخ
        4 ديسمبر 2026. وتم حساب المفاجأة ومراجعات
        البيانات بواسطة فريق أبحاث بروكر العرب.
        تعرض الدراسة حالة سوقية واحدة،
        ولا تمثل اختباراً إحصائياً لجميع تقارير الوظائف.

      </p>

    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function USJobsReportImpactOnGoldPage() {
  const brokers = await getArticleBrokers();

  return (
    <ArticleLayout

      language="ar"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="تحليل اقتصادي"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }

      heroImageCaption="تأثير بيانات سوق العمل الأمريكية على أسعار الذهب والدولار وتوقعات السياسة النقدية – بروكر العرب"

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={
        <>
          <Paragraph>

            يُعد تقرير الوظائف الأمريكية غير الزراعية
            {" "}

            <Strong>NFP</Strong>

            {" "}واحداً من أبرز البيانات الاقتصادية التي
            تتسبب في تحركات وتقلبات أسعار الذهب،
            نظراً لأهميته في تقييم قوة الاقتصاد الأمريكي
            وتوقعات أسعار الفائدة خلال الأشهر التالية.

          </Paragraph>

          <Paragraph>

            وعلى الرغم من أن ضعف بيانات الوظائف
            قد يدعم أسعار الذهب، بينما قد يؤدي تحسنها
            إلى زيادة الضغوط عليه، فإن العلاقة بين
            التقرير والذهب ليست بهذه البساطة دائماً.

            فقد يرتفع الذهب رغم صدور بيانات قوية،
            أو ينخفض رغم تسجيل وظائف أقل من المتوقع.

          </Paragraph>

          <Paragraph>

            في هذا التحليل من بروكر العرب، نستعرض
            كيفية قراءة تقرير الوظائف الأمريكي،
            وتأثير الأجور والبطالة ومراجعات البيانات
            على الذهب، مع دراسة حالة حقيقية لحركة
            الأسعار ومواعيد صدور التقارير خلال عام 2027.

          </Paragraph>

        </>
      }

    >

      {/* ===================================================
          01. WHAT IS NFP?
      ==================================================== */}

      <ArticleSection
        id="what-is-nfp"
        eyebrow="فهم البيانات الاقتصادية"
        title="ما هو تقرير الوظائف الأمريكية NFP؟"
      >

        <Paragraph>

          يشير مصطلح الوظائف الأمريكية غير الزراعية،
          أو{" "}

          <Strong>Nonfarm Payrolls</Strong>

          ، إلى التغير الشهري في عدد الوظائف
          لدى المؤسسات غير الزراعية في الولايات المتحدة.

          ويتم نشر هذه البيانات ضمن تقرير حالة التوظيف
          الصادر عن مكتب إحصاءات العمل الأمريكي BLS.

        </Paragraph>

        <Paragraph>

          تشمل البيانات قطاعات اقتصادية مثل الصناعة
          والتجارة والخدمات والتعليم والرعاية الصحية
          والقطاع الحكومي، بينما تستثني فئات محددة
          مثل العمال الزراعيين والعاملين في المنازل الخاصة
          وأصحاب الأعمال العاملين لحسابهم الخاص.

        </Paragraph>

        <QuickSummary />

        <Paragraph>

          لا يقيس التقرير عدد الأشخاص الذين حصلوا
          على وظائف جديدة بصورة مباشرة، وإنما صافي
          التغير في عدد الوظائف المشمولة بالمسح.

          ولذلك يمكن أن يسجل الاقتصاد قراءة سلبية
          عندما يفوق عدد الوظائف المفقودة عدد الوظائف المضافة.

        </Paragraph>

        <Note title="لماذا يعتبر NFP من الأخبار عالية التأثير؟">

          يمثل سوق العمل أحد المحاور الرئيسية للسياسة
          النقدية الأمريكية، ولذلك قد تؤدي المفاجآت
          في بيانات التوظيف إلى تغير سريع في توقعات
          المستثمرين بشأن قرارات الفيدرالي وأسعار الفائدة.

        </Note>

      </ArticleSection>

      {/* ===================================================
          02. MAIN EMPLOYMENT INDICATORS
      ==================================================== */}

      <ArticleSection
        id="employment-indicators"
        eyebrow="قراءة تقرير الوظائف"
        title="أهم مؤشرات تقرير الوظائف الأمريكية"
      >

        <Paragraph>

          يركز كثير من المتداولين على رقم الوظائف
          غير الزراعية وحده، لكن تقرير التوظيف الأمريكي
          يتضمن مجموعة من البيانات التي يجب فهمها
          معاً لتقييم الصورة الاقتصادية بشكل أكثر دقة.

        </Paragraph>

        <EmploymentIndicators />

        <SubHeading>
          الوظائف غير الزراعية
        </SubHeading>

        <Paragraph>

          تساعد بيانات الوظائف على تقييم وتيرة نمو
          التوظيف ومدى قدرة الاقتصاد على استيعاب
          القوى العاملة. لكن الأهم بالنسبة للأسواق
          ليس الرقم الفعلي بمعزل عن غيره، بل الفرق
          بينه وبين التوقعات التي سبقت صدور التقرير.

        </Paragraph>

        <SubHeading>
          معدل البطالة
        </SubHeading>

        <Paragraph>

          يوضح معدل البطالة نسبة الأشخاص العاطلين
          الذين يدخلون ضمن القوى العاملة.

          وقد تنخفض البطالة نتيجة تحسن فرص العمل،
          أو نتيجة خروج بعض الأشخاص من القوى العاملة،
          ولذلك ينبغي النظر أيضاً إلى معدل المشاركة
          في سوق العمل.

        </Paragraph>

        <SubHeading>
          متوسط الأجور بالساعة
        </SubHeading>

        <Paragraph>

          يساعد نمو الأجور على تقييم الضغوط
          التضخمية المحتملة والقدرة الشرائية.

          وقد يؤدي استمرار ارتفاع الأجور بوتيرة قوية
          إلى زيادة المخاوف من استدامة التضخم،
          خصوصاً إذا لم يصاحبه تحسن ملائم في الإنتاجية.

        </Paragraph>

        <SubHeading>
          مراجعات بيانات الأشهر السابقة
        </SubHeading>

        <Paragraph>

          يمكن أن تتغير تقديرات الوظائف السابقة
          عند وصول بيانات إضافية أو تحديث
          عوامل التعديل الموسمي.

          وقد تؤدي المراجعات السلبية الكبيرة إلى إضعاف
          أثر قراءة شهرية إيجابية، حتى لو تجاوزت
          الوظائف الجديدة توقعات السوق.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          03. WHY NFP AFFECTS GOLD
      ==================================================== */}

      <ArticleSection
        id="why-nfp-affects-gold"
        eyebrow="العوامل الأساسية"
        title="لماذا يؤثر تقرير الوظائف الأمريكي على الذهب؟"
      >

        <Paragraph>

          لا يرتبط تأثير تقرير الوظائف على الذهب
          بالتغير في عدد العاملين بصورة مباشرة،
          وإنما بالطريقة التي تعيد بها الأسواق تقييم
          حالة الاقتصاد وتوقعات السياسة النقدية.

          وينتقل هذا التأثير بصورة رئيسية من خلال
          أسعار الفائدة والدولار وعوائد السندات.

        </Paragraph>

        <EconomicTransmission />

        <SubHeading>
          تأثير الوظائف على توقعات الفيدرالي
        </SubHeading>

        <Paragraph>

          عندما يظهر سوق العمل قوة تفوق التوقعات،
          قد تتراجع احتمالات خفض الفائدة،
          خصوصاً إذا ترافق ذلك مع استمرار التضخم.

          وفي المقابل، قد يدفع تباطؤ التوظيف بصورة
          واضحة الأسواق إلى توقع سياسة نقدية أكثر تيسيراً،
          إذا سمحت ظروف التضخم بذلك.

        </Paragraph>

        <Paragraph>

          ويمكن فهم العلاقة بين هذه المتغيرات بصورة
          أوسع من خلال تحليلنا حول{" "}

          <InternalLink href={LINKS.fedGold}>
            تأثير قرارات الفيدرالي الأمريكي على الذهب
          </InternalLink>

          {" "}وصفحة{" "}

          <InternalLink href={LINKS.fedRates}>
            أسعار الفائدة الأمريكية
          </InternalLink>

          .

        </Paragraph>

        <SubHeading>
          تأثير الوظائف على الدولار الأمريكي
        </SubHeading>

        <Paragraph>

          يمثل الدولار العملة الرئيسية لتسعير الذهب
          في الأسواق العالمية.

          وقد يؤدي ارتفاع الدولار إلى زيادة تكلفة شراء
          الذهب بالنسبة لحاملي العملات الأخرى،
          بينما يمكن أن يدعم تراجع الدولار جاذبية
          المعدن النفيس.

          ومع ذلك، قد يرتفع الذهب والدولار معاً
          خلال بعض فترات الاضطراب المالي.

        </Paragraph>

        <SubHeading>
          تأثير الوظائف على عوائد السندات
        </SubHeading>

        <Paragraph>

          الذهب أصل لا يوفر دخلاً دورياً في صورة فائدة.

          ولذلك قد يؤدي ارتفاع عوائد السندات الحقيقية
          إلى زيادة تكلفة الفرصة البديلة للاحتفاظ به.

          أما انخفاضها فقد يدعم جاذبية الذهب،
          إذا بقيت العوامل الأخرى ثابتة.

        </Paragraph>

        <Paragraph>

          خصصنا دراسة مستقلة لفهم{" "}

          <InternalLink href={LINKS.treasuryGold}>
            تأثير عوائد السندات الأمريكية على الذهب
          </InternalLink>

          {" "}والفرق بين العوائد الاسمية والحقيقية
          وأهميتها في التحليل الأساسي.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          04. GOLD REACTION SCENARIOS
      ==================================================== */}

      <ArticleSection
        id="gold-reaction-scenarios"
        eyebrow="قراءة السيناريوهات"
        title="كيف تؤثر نتائج الوظائف المختلفة على أسعار الذهب؟"
      >

        <Paragraph>

          تتفاعل الأسواق مع المفاجآت الاقتصادية
          مقارنة بالتوقعات المسبقة.

          ولذلك قد يؤدي صدور رقم إيجابي إلى انخفاض
          الدولار إذا جاء أضعف مما كان المستثمرون
          ينتظرونه، بينما قد تؤدي قراءة سلبية أقل حدة
          من المتوقع إلى رد فعل معاكس.

        </Paragraph>

        <GoldScenarioTable />

        <SubHeading>
          لماذا تعتبر التوقعات أهم من الرقم المجرد؟
        </SubHeading>

        <Paragraph>

          لنفترض أن الاقتصاد الأمريكي أضاف
          180 ألف وظيفة خلال شهر معين.

          قد تمثل هذه القراءة نتيجة قوية عندما تشير
          التوقعات إلى إضافة 100 ألف وظيفة فقط،
          لكنها تمثل نتيجة مخيبة للتوقعات إذا كانت
          الأسواق تنتظر إضافة 250 ألف وظيفة.

        </Paragraph>

        <ExpectationsExample />

        <Paragraph>

          رغم أن العدد الفعلي للوظائف لم يتغير
          بين المثالين، فإن المعلومات الجديدة
          التي تلقاها السوق تختلف بصورة واضحة.

          وهذا يفسر جانباً من الاختلاف بين ردود
          فعل الذهب بعد تقارير الوظائف المختلفة.

        </Paragraph>

        <Note title="المفاجأة الاقتصادية لا تكفي وحدها">

          قد تكون مفاجأة الوظائف إيجابية بينما تأتي
          الأجور ضعيفة أو ترتفع البطالة بصورة غير متوقعة.
          وفي هذه الحالة قد تصبح حركة الذهب أقل وضوحاً،
          ولا يمكن استنتاج اتجاهه من الرقم الرئيسي وحده.

        </Note>

      </ArticleSection>

      {/* ===================================================
          05. UNEXPECTED MARKET REACTIONS
      ==================================================== */}

      <ArticleSection
        id="unexpected-gold-reactions"
        eyebrow="فهم سلوك السوق"
        title="لماذا يرتفع الذهب أحياناً رغم قوة تقرير الوظائف؟"
      >

        <Paragraph>

          من الأخطاء الشائعة افتراض أن صدور
          بيانات قوية للوظائف يعني بالضرورة هبوط
          الذهب، وأن ضعفها يعني بالضرورة ارتفاعه.

          فالأسواق قد تكون قد سعّرت جانباً كبيراً
          من النتيجة قبل صدورها، كما قد تؤثر عناصر
          أخرى داخل التقرير على التقييم النهائي.

        </Paragraph>

        <div className="!my-5 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

          {[
            {
              title: "التسعير المسبق",
              description:
                "قد تكون توقعات قوة التوظيف قد انعكست في الأسعار قبل صدور التقرير.",
              icon: Clock3,
            },
            {
              title: "ضعف بيانات الأجور",
              description:
                "قد تحد الأجور الضعيفة من المخاوف التضخمية رغم قوة التوظيف.",
              icon: Wallet,
            },
            {
              title: "مراجعات الوظائف السابقة",
              description:
                "تعديل القراءات الماضية نحو الأسفل قد يغير تقييم قوة سوق العمل.",
              icon: BarChart3,
            },
            {
              title: "المخاطر والطلب الاستثماري",
              description:
                "قد تدعم المخاطر الجيوسياسية والمالية الذهب رغم ارتفاع الدولار أو العوائد.",
              icon: ShieldCheck,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex min-w-0 items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f7faff] p-3 sm:p-4"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#176ac8] sm:h-12 sm:w-12">
                  <Icon size={23} />
                </div>

                <div className="min-w-0">

                  <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                    {item.description}
                  </div>

                </div>

              </div>
            );
          })}

        </div>

        <SubHeading>
          الفرق بين قوة الوظائف وارتفاع التضخم
        </SubHeading>

        <Paragraph>

          لا يعني ارتفاع التوظيف بالضرورة تسارع
          التضخم، إذ يمكن أن ينمو الاقتصاد وسوق العمل
          مع تحسن الإنتاجية وزيادة المعروض من العمالة.

          ولذلك فإن بيانات الوظائف لا تغني عن متابعة
          مؤشرات الأسعار والأجور والنشاط الاقتصادي.

        </Paragraph>

        <Paragraph>

          يمكن مراجعة تحليل{" "}

          <InternalLink href={LINKS.inflationGold}>
            تأثير التضخم الأمريكي CPI على أسعار الذهب
          </InternalLink>

          {" "}لفهم كيفية دمج بيانات الأسعار
          مع قراءة سوق العمل.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. HISTORICAL CASE STUDY
      ==================================================== */}

      <ArticleSection
        id="nfp-historical-case"
        eyebrow="دراسة حالة موثقة"
        title="كيف تفاعل الذهب مع تقرير الوظائف الصادر في ديسمبر 2026؟"
      >

        <Paragraph>

          يمثل تقرير الوظائف الأمريكي الصادر يوم
          الجمعة 4 ديسمبر 2026 مثالاً عملياً
          على أهمية مقارنة البيانات الفعلية
          بتوقعات الأسواق.

          فقد توقع الاقتصاديون الذين شملهم استطلاع
          رويترز إضافة 90 ألف وظيفة خلال نوفمبر،
          لكن التقرير أظهر فقدان 6 آلاف وظيفة.

        </Paragraph>

        <GoldCaseStudy />

        <SubHeading>
          قراءة فريق أبحاث بروكر العرب
        </SubHeading>

        <Paragraph>

          بلغت المفاجأة السلبية في بيانات الوظائف
          96 ألف وظيفة مقارنة بالتوقعات.

          كما جاءت مراجعات الشهرين السابقين
          سلبية بإجمالي 78 ألف وظيفة،
          مما أعطى صورة عن سوق العمل أضعف
          من بعض التقديرات السابقة.

        </Paragraph>

        <Paragraph>

          وبحسب التغطية السوقية ليوم صدور التقرير،
          ساهمت البيانات الأضعف من المتوقع في تخفيف
          المخاوف من استمرار أسعار الفائدة المرتفعة،
          بالتزامن مع تعافي أسعار الذهب من خسائر
          سجلها في وقت سابق من الجلسة.

        </Paragraph>

        <Paragraph>

          توضح هذه الحالة أهمية المفاجأة الاقتصادية
          في إعادة تشكيل توقعات السوق.
          لكنها لا تعني أن الذهب سيكرر الحركة نفسها
          بعد كل تقرير ضعيف للوظائف.

        </Paragraph>

        <Note title="حدود دراسة الحالة">

          نسبة ارتفاع الذهب المعروضة تمثل تغير سعره
          خلال الجلسة عند نقطة الرصد المنشورة،
          وليست نسبة الحركة خلال أول خمس دقائق
          أو أول ساعة بعد التقرير.

          ولا تتضمن الدراسة قياساً مستقلاً
          لمقدار تأثير الوظائف مقارنة بالعوامل الأخرى.

        </Note>

      </ArticleSection>

      {/* ===================================================
          07. LATEST EMPLOYMENT REPORT
      ==================================================== */}

      <ArticleSection
        id="latest-us-jobs-report"
        eyebrow="تحليل أحدث البيانات"
        title="ماذا كشف تقرير الوظائف الأمريكي الأخير؟"
      >

        <Paragraph>

          وفق تقرير مكتب إحصاءات العمل الأمريكي
          المتاح بتاريخ إعداد المقالة،
          سجل الاقتصاد الأمريكي انخفاضاً في الوظائف
          غير الزراعية بمقدار 6 آلاف وظيفة خلال
          نوفمبر 2026، بينما بلغ معدل البطالة 4%.

        </Paragraph>

        <LatestEmploymentReport />

        <Paragraph>

          ارتفع متوسط الأجور بالساعة في القطاع
          الخاص غير الزراعي بنسبة 0.2% على أساس شهري،
          وبنسبة 3% مقارنة بالشهر نفسه من العام السابق.

          ولذلك لا تقتصر أهمية التقرير على تراجع
          عدد الوظائف، بل تشمل أيضاً اتجاه نمو
          الأجور والضغوط التضخمية المحتملة.

        </Paragraph>

        <SubHeading>
          أهمية مراجعة بيانات سبتمبر وأكتوبر 2026
        </SubHeading>

        <EmploymentRevisions />

        <Paragraph>

          خفض مكتب إحصاءات العمل تقدير نمو الوظائف
          في سبتمبر من 60 ألف وظيفة إلى 3 آلاف،
          وفي أكتوبر من 165 ألف وظيفة إلى
          144 ألف وظيفة.

          وتوضح هذه التعديلات لماذا ينبغي عدم اتخاذ
          القراءة الأولية لأي شهر باعتبارها نتيجة نهائية.

        </Paragraph>

        <SubHeading>
          ماذا تعني هذه البيانات لتوقعات الذهب؟
        </SubHeading>

        <Paragraph>

          قد يمثل تباطؤ سوق العمل عاملاً مؤثراً
          في توقعات السياسة النقدية،
          لكن اتجاه الذهب خلال الفترة المقبلة
          سيعتمد أيضاً على تغير التضخم
          والعوائد الحقيقية والدولار
          والطلب الاستثماري العالمي.

        </Paragraph>

        <Paragraph>

          للاطلاع على السيناريوهات الاقتصادية
          الأوسع خلال العام المقبل، يمكن مراجعة{" "}

          <InternalLink href={LINKS.interestRateForecast}>
            توقعات أسعار الفائدة الأمريكية 2027
          </InternalLink>

          {" "}وتقرير{" "}

          <InternalLink href={LINKS.goldForecast}>
            توقعات أسعار الذهب 2027
          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          08. NFP RELEASE DATES
      ==================================================== */}

      <ArticleSection
        id="nfp-release-dates-2027"
        eyebrow="المواعيد الاقتصادية"
        title="مواعيد صدور تقرير الوظائف الأمريكية خلال 2027"
      >

        <Paragraph>

          يصدر تقرير الوظائف الأمريكية مرة واحدة
          شهرياً، وعادة خلال الأيام الأولى من الشهر
          التالي للفترة التي يغطيها التقرير.

          ويكون موعد النشر المعتاد عند الساعة
          8:30 صباحاً بتوقيت نيويورك.

        </Paragraph>

        <ReleaseCalendar />

        <Paragraph>

          لا يصدر التقرير بالضرورة في أول جمعة
          من كل شهر دون استثناء، فقد تتغير مواعيده
          نتيجة العطلات أو تحديثات الجدول الرسمي.

          فعلى سبيل المثال، من المقرر صدور
          بيانات ديسمبر 2026 يوم الجمعة
          8 يناير 2027.

        </Paragraph>

        <SubHeading>
          متى يصدر خبر الوظائف الأمريكية بتوقيت الدول العربية؟
        </SubHeading>

        <ArabTimeZones />

        <Paragraph>

          يوافق توقيت النشر الساعة 13:30 بالتوقيت
          العالمي UTC عندما تعمل نيويورك بالتوقيت
          الشتوي، والساعة 12:30 UTC خلال
          التوقيت الصيفي الأمريكي.

          ويمكن متابعة توقيت جلسات الأسواق
          باستخدام{" "}

          <InternalLink href={LINKS.marketHours}>
            أداة ساعات عمل الأسواق العالمية
          </InternalLink>

          .

        </Paragraph>

        <EconomicCalendarCTA />

        <Paragraph>

          يتزامن صدور التقرير مع ساعات النشاط
          في الأسواق الأمريكية،
          ولذلك يمكن أن يؤثر في الذهب
          وأزواج العملات الرئيسية والمؤشرات الأمريكية.

          تعرف على مزيد من التفاصيل في دليل{" "}

          <InternalLink href={LINKS.newYorkSession}>
            جلسة نيويورك للفوركس
          </InternalLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          09. GOLD NEWS TRADING RISKS
      ==================================================== */}

      <ArticleSection
        id="gold-news-trading-risks"
        eyebrow="مخاطر الأسواق"
        title="مخاطر تداول الذهب أثناء صدور تقرير الوظائف"
      >

        <Paragraph>

          قد ترتفع وتيرة تحركات الذهب بصورة
          واضحة أثناء صدور البيانات الاقتصادية المهمة.

          ولا تقتصر المخاطر على توقع اتجاه السعر،
          بل تشمل أيضاً تغير السيولة وتكاليف التنفيذ
          واحتمال تحرك السعر لمسافات كبيرة
          خلال فترة زمنية قصيرة.

        </Paragraph>

        <NewsRiskCards />

        <SubHeading>
          لماذا قد تختلف نتائج التداول عن حركة الذهب؟
        </SubHeading>

        <Paragraph>

          قد يتوقع المتداول اتجاه الذهب بصورة صحيحة،
          لكن اتساع السبريد أو الانزلاق السعري
          أو انعكاس الحركة خلال الدقائق الأولى
          قد يؤثر على نتيجة الصفقة بصورة مختلفة.

          كما أن أوامر وقف الخسارة العادية
          لا تضمن دائماً تنفيذ الأمر عند السعر المحدد
          في ظروف السوق سريعة الحركة.

        </Paragraph>

        <SubHeading>
          عناصر تقييم المخاطر قبل صدور البيانات
        </SubHeading>

        <ArticleList
          items={[
            "حجم التعرض الفعلي لسعر الذهب مقارنة برأس المال.",
            "شروط الهامش والرافعة المالية أثناء الأخبار.",
            "السبريد والعمولات ومواصفات عقد الذهب.",
            "سياسة تنفيذ أوامر السوق والأوامر المعلقة.",
            "احتمال اختلاف سعر التنفيذ عن السعر المطلوب.",
            "احتمال ظهور نتائج متضاربة داخل التقرير.",
          ]}
        />

        <Paragraph>

          تزداد أهمية هذه العوامل في الحسابات
          التي تستخدم رافعة مالية كبيرة،
          ويمكن الاطلاع على دليل{" "}

          <InternalLink href={LINKS.leverageRisks}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>

          {" "}لفهم أثر حجم المراكز المالية
          على الخسائر والهامش المتاح.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          10. GOLD TRADING BROKERS
      ==================================================== */}

      <ArticleSection
        id="gold-trading-brokers"
        eyebrow="مقارنة شركات التداول"
        title="شركات تداول الذهب ومتابعة الأخبار الاقتصادية"
      >

        <Paragraph>

          تختلف شروط تداول الذهب بين الشركات
          والحسابات والكيانات القانونية.

          وتشمل هذه الاختلافات حجم العقد والسبريد
          والعمولات ومتطلبات الهامش
          وسياسات تنفيذ الأوامر خلال فترات
          التقلبات المرتفعة.

        </Paragraph>

        <Paragraph>

          ومن خلال دليل شركات التداول في بروكر العرب،
          يمكن الاطلاع على أنواع الحسابات
          والتراخيص وتكاليف التداول ومواصفات
          الأدوات المالية لكل شركة.

        </Paragraph>

        <GoldBrokerShowcase brokers={brokers} />

        <SubHeading>
          ما الذي يختلف بين حسابات تداول الذهب؟
        </SubHeading>

        <Paragraph>

          لا تعكس قيمة السبريد المعلن وحدها
          إجمالي تكلفة التداول أو جودة التنفيذ،
          خصوصاً أثناء صدور الأخبار.

          ويمكن أن تختلف الشروط حتى بين
          حسابين لدى الشركة نفسها، فضلاً عن
          الاختلاف بين الكيانات القانونية
          التي تخدم دولاً مختلفة.

        </Paragraph>

        <div className="!my-5 flex flex-col gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:p-5 md:flex-row md:items-center md:justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#176ac8] sm:h-13 sm:w-13">

              <ArrowLeftRight size={24} />

            </div>

            <div className="min-w-0">

              <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
                قارن شركات وحسابات التداول
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                التراخيص والتكاليف وأنواع الحسابات
                ومواصفات الأدوات المالية.
              </div>

            </div>

          </div>

          <Link
            href={LINKS.compare}
            className="flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-5 py-2 text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
          >

            مقارنة شركات التداول

            <ArrowLeft size={16} />

          </Link>

        </div>

        <div className="!my-6 rounded-[15px] border border-[#dce6ef] bg-white p-4 sm:p-6">

          <div className="flex items-center gap-2.5">

            <Landmark
              size={23}
              className="shrink-0 text-[#176ac8]"
            />

            <h3 className="!m-0 text-[16px] font-black text-[#102747] sm:text-[20px]">
              رؤية فريق أبحاث بروكر العرب
            </h3>

          </div>

          <p className="!mb-0 !mt-3 text-[12px] leading-7 text-slate-600 sm:text-[14px] sm:leading-8">

            تكمن أهمية تقرير الوظائف الأمريكي
            في قدرته على تغيير الطريقة التي
            يقيم بها المستثمرون مستقبل الاقتصاد
            والسياسة النقدية الأمريكية.

            إلا أن بناء فهم متكامل لحركة الذهب
            يتطلب قراءة المفاجآت الاقتصادية
            إلى جانب بيانات البطالة والأجور
            والمراجعات السابقة، ومتابعة استجابة
            الدولار وعوائد السندات.

            فالتقرير عنصر مهم في التحليل الأساسي،
            لكنه لا يمثل مؤشراً مستقلاً قادراً
            على تحديد اتجاه الذهب في جميع
            ظروف السوق.

          </p>

        </div>

        <RelatedResearch />

      </ArticleSection>

      {/* ===================================================
          11. FAQ
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول تأثير الوظائف الأمريكية على الذهب"
      >

        <div className="!my-5 rounded-[15px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

          {FAQs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
            >

              {faq.answer}

            </FAQItem>
          ))}

        </div>

        <ResearchSources />

        <div className="!mt-6 rounded-[14px] border border-amber-200 bg-amber-50/60 p-3 sm:p-5">

          <div className="flex items-center gap-2.5">

            <AlertTriangle
              size={21}
              className="shrink-0 text-amber-700"
            />

            <h3 className="!m-0 text-[14px] font-black text-[#102747] sm:text-[16px]">
              إخلاء المسؤولية
            </h3>

          </div>

          <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:!mt-3 sm:text-[13px] sm:leading-7">

            يقدم بروكر العرب معلومات وتحليلات
            اقتصادية لأغراض تعليمية وبحثية،
            ولا تمثل السيناريوهات المعروضة
            توصيات شخصية بالشراء أو البيع.

            لا تضمن النتائج التاريخية تكرار
            الأداء مستقبلاً.

            ينطوي تداول الذهب والفوركس باستخدام
            عقود الفروقات والرافعة المالية على
            مخاطر مرتفعة، وقد يؤدي إلى خسارة
            رأس المال.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}