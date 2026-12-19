import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  Activity,
  LockKeyhole,
  BarChart3,
  Calculator,
  CalendarDays,
  Clock3,
  Wallet,
  AlertTriangle,
  CheckCircle2,
  Info,
  Layers3,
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
   TRADING GUIDES
   FIXED VS VARIABLE SPREAD
========================================================= */

const SLUG = "fixed-vs-variable-spread";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/trading-guides";

const HERO_IMAGE =
  "/articles/fixed-vs-variable-spread.webp";

const ARTICLE = {
  title:
    "الفرق بين السبريد الثابت والمتغير في الفوركس",

  seoTitle:
    "الفرق بين السبريد الثابت والمتغير في الفوركس",

  shortTitle:
    "السبريد الثابت مقابل المتغير",

  description:
    "تعرف على الفرق بين السبريد الثابت والمتغير في الفوركس، ومزايا وعيوب كل نوع، وتأثير الأخبار والسيولة على تكاليف التداول مع أمثلة عملية للمقارنة.",

  subcategory: CATEGORY,

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-19",

  modified: "2026-12-19",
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

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "مقارنة بين السبريد الثابت والمتغير في الفوركس وتأثير السيولة والأخبار الاقتصادية على تكاليف التداول",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "السبريد",
    "السبريد الثابت",
    "السبريد المتغير",
    "الفوركس",
    "تكاليف التداول",
    "حسابات التداول",
  ],

  keywords: [
    "الفرق بين السبريد الثابت والمتغير",
    "السبريد الثابت والمتغير في الفوركس",
    "أيهما أفضل السبريد الثابت أم المتغير",
    "تكلفة السبريد في التداول",
    "مميزات السبريد الثابت",
    "عيوب السبريد المتغير",
    "اتساع السبريد أثناء الأخبار",
    "شركات التداول بأقل سبريد",
    "السبريد العائم",
    "Fixed Spread",
    "Variable Spread",
    "Floating Spread",
    "Fixed vs Variable Spread",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Fixed Spread",
    },
    {
      "@type": "Thing",
      name: "Variable Spread",
    },
    {
      "@type": "Thing",
      name: "Forex Trading",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "fixed-spread",
    label: "ما هو السبريد الثابت؟",
  },
  {
    id: "variable-spread",
    label: "ما هو السبريد المتغير؟",
  },
  {
    id: "spread-comparison",
    label: "مقارنة السبريد الثابت والمتغير",
  },
  {
    id: "spread-cost-example",
    label: "مثال عملي لحساب تكلفة السبريد",
  },
  {
    id: "spread-market-conditions",
    label: "تأثير الأخبار والسيولة على السبريد",
  },
  {
    id: "which-spread-is-better",
    label: "أيهما أقل تكلفة؟",
  },
  {
    id: "spread-brokers",
    label: "مقارنة شركات التداول والسبريد",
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
  spreadGuide:
    "/learn-trading/spread",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  executionModels:
    "/articles/ecn-vs-stp-forex-brokers",

  lowestSpread:
    "/lowest-spread-brokers",

  economicCalendar:
    "/tools/economic-calendar",

  marketHours:
    "/tools/market-hours",

  swapFees:
    "/articles/forex-swap-fees-calculation",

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
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white sm:!my-6">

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

/* =========================================================
   FIXED VS VARIABLE SPREAD SUMMARY
========================================================= */

const spreadTypes = [
  {
    title: "السبريد الثابت",
    english: "Fixed Spread",
    icon: LockKeyhole,
    description:
      "فرق سعري محدد خلال الفترات والشروط التي يلتزم بها الوسيط.",
    points: [
      "تكلفة أكثر قابلية للتوقع",
      "لا يستفيد بالضرورة من تضيق السوق",
    ],
    style:
      "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
  },
  {
    title: "السبريد المتغير",
    english: "Variable Spread",
    icon: Activity,
    description:
      "فرق سعري يتغير وفق السيولة والتقلبات وأسعار السوق.",
    points: [
      "قد ينخفض مع ارتفاع السيولة",
      "قد يتسع أثناء الأخبار",
    ],
    style:
      "border-emerald-100 bg-emerald-50 text-emerald-700",
  },
];

function SpreadTypesSummary() {
  return (
    <Panel
      title="الفرق الأساسي بين نوعي السبريد"
      icon={<ArrowLeftRight size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        {spreadTypes.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.english}
              className={`min-w-0 rounded-xl border p-2.5 sm:p-5 ${item.style}`}
            >

              <div className="flex items-center gap-2 sm:gap-3">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">

                  <Icon size={22} />

                </div>

                <div className="min-w-0">

                  <div className="text-[12px] font-black leading-5 sm:text-[20px] sm:leading-7">
                    {item.title}
                  </div>

                  <div
                    dir="ltr"
                    className="text-right text-[9px] font-bold opacity-80 sm:text-[12px]"
                  >
                    {item.english}
                  </div>

                </div>

              </div>

              <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:mt-3 sm:text-[13px] sm:leading-7">

                {item.description}

              </div>

              <div className="mt-2 space-y-1.5 border-t border-current/10 pt-2 sm:mt-4 sm:pt-3">

                {item.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-1.5 text-[10px] font-bold leading-5 sm:text-[12px] sm:leading-6"
                  >

                    <CheckCircle2
                      size={14}
                      className="mt-0.5 shrink-0"
                    />

                    {point}

                  </div>
                ))}

              </div>

            </div>
          );
        })}

      </div>

    </Panel>
  );
}

/* =========================================================
   SPREAD COMPARISON TABLE
========================================================= */

const spreadComparison = [
  {
    title: "آلية التسعير",
    fixed: "محدد وفق الشروط",
    variable: "يتغير مع السوق",
  },
  {
    title: "قابلية توقع التكلفة",
    fixed: "أعلى",
    variable: "أقل",
  },
  {
    title: "السيولة المرتفعة",
    fixed: "يبقى عند المستوى المحدد",
    variable: "قد ينخفض",
  },
  {
    title: "الأخبار الاقتصادية",
    fixed: "قد توجد استثناءات",
    variable: "قد يتسع",
  },
  {
    title: "العمولات",
    fixed: "حسب الحساب",
    variable: "حسب الحساب",
  },
  {
    title: "تنفيذ الأوامر",
    fixed: "حسب سياسة التنفيذ",
    variable: "حسب سياسة التنفيذ",
  },
  {
    title: "التكلفة الإجمالية",
    fixed: "ليست دائماً الأقل",
    variable: "تعتمد على السوق",
  },
];

function SpreadComparisonTable() {
  return (
    <Panel
      title="مقارنة السبريد الثابت والمتغير"
      icon={<Layers3 size={21} />}
    >

      {/* Mobile */}

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:hidden">

        <div className="grid grid-cols-[0.95fr_1fr_1fr] items-center bg-[#e8f0f8] text-[11px] font-black text-[#102747]">

          <div className="p-2">
            المقارنة
          </div>

          <div className="p-2 text-center text-[#176ac8]">
            الثابت
          </div>

          <div className="p-2 text-center text-emerald-700">
            المتغير
          </div>

        </div>

        {spreadComparison.map((row, index) => (
          <div
            key={row.title}
            className={`grid grid-cols-[0.95fr_1fr_1fr] items-center border-t border-[#e5edf5] ${
              index % 2
                ? "bg-[#f8fafc]"
                : "bg-white"
            }`}
          >

            <div className="p-2 text-[10px] font-black leading-5 text-[#102747]">

              {row.title}

            </div>

            <div className="p-2 text-center text-[10px] font-bold leading-5 text-slate-600">

              {row.fixed}

            </div>

            <div className="p-2 text-center text-[10px] font-bold leading-5 text-slate-600">

              {row.variable}

            </div>

          </div>
        ))}

      </div>

      {/* Tablet & Desktop */}

      <div className="hidden overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:block">

        <table className="!m-0 w-full table-fixed border-collapse text-right">

          <thead>

            <tr className="bg-[#e8f0f8]">

              <th className="w-[30%] p-3 text-[13px] font-black text-[#102747] lg:text-[14px]">
                وجه المقارنة
              </th>

              <th className="w-[35%] p-3 !text-center text-[13px] font-black text-[#176ac8] lg:text-[14px]">
                السبريد الثابت
              </th>

              <th className="w-[35%] p-3 !text-center text-[13px] font-black text-emerald-700 lg:text-[14px]">
                السبريد المتغير
              </th>

            </tr>

          </thead>

          <tbody>

            {spreadComparison.map((row, index) => (
              <tr
                key={row.title}
                className={`border-t border-[#e5edf5] ${
                  index % 2
                    ? "bg-[#f8fafc]"
                    : "bg-white"
                }`}
              >

                <td className="p-3 text-[12px] font-black text-[#102747] lg:text-[13px]">

                  {row.title}

                </td>

                <td className="p-3 !text-center text-[12px] leading-6 text-slate-600 lg:text-[13px]">

                  {row.fixed}

                </td>

                <td className="p-3 !text-center text-[12px] leading-6 text-slate-600 lg:text-[13px]">

                  {row.variable}

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[12px]">

        تختلف شروط السبريد والعمولات والتنفيذ
        بحسب الوسيط والحساب والأداة المالية
        والكيان القانوني.

      </div>

    </Panel>
  );
}

/* =========================================================
   SPREAD COST EXAMPLES
========================================================= */

const EXAMPLE_FIXED_SPREAD = 2;

const EXAMPLE_PIP_VALUE = 10;

const costExamples = [
  {
    title: "سيولة مرتفعة",
    variable: 0.6,
  },
  {
    title: "سوق اعتيادية",
    variable: 1.2,
  },
  {
    title: "تقلبات قوية",
    variable: 4.5,
  },
];

function SpreadCostExample() {
  const fixedCost =
    EXAMPLE_FIXED_SPREAD * EXAMPLE_PIP_VALUE;

  return (
    <Panel
      title="مثال على تكلفة السبريد – EUR/USD"
      icon={<Calculator size={21} />}
    >

      <div className="mb-3 grid grid-cols-3 gap-2 sm:gap-3">

        <div className="rounded-lg border border-[#dce6ef] bg-white p-2 text-center sm:p-4">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            زوج العملات
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[15px] font-black text-[#102747] sm:text-[24px]"
          >
            EUR/USD
          </div>

        </div>

        <div className="rounded-lg border border-[#dce6ef] bg-white p-2 text-center sm:p-4">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            حجم الصفقة
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[15px] font-black text-[#176ac8] sm:text-[24px]"
          >
            1 Lot
          </div>

        </div>

        <div className="rounded-lg border border-[#dce6ef] bg-white p-2 text-center sm:p-4">

          <div className="text-[10px] text-slate-500 sm:text-[12px]">
            قيمة النقطة
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[15px] font-black text-emerald-700 sm:text-[24px]"
          >
            $10
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {costExamples.map((item) => {
          const variableCost =
            item.variable * EXAMPLE_PIP_VALUE;

          const cheaper =
            variableCost < fixedCost
              ? "المتغير"
              : "الثابت";

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >

              <div className="mb-2 text-[12px] font-black text-[#102747] sm:text-[15px]">

                {item.title}

              </div>

              <div className="grid grid-cols-2 gap-2">

                <div className="rounded-lg border border-blue-100 bg-[#edf5ff] p-2 text-center sm:p-3">

                  <div className="text-[10px] font-bold text-[#176ac8] sm:text-[12px]">
                    الثابت
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-[21px] font-black text-[#176ac8] sm:text-[28px]"
                  >
                    ${fixedCost}
                  </div>

                  <div
                    dir="ltr"
                    className="text-[10px] text-slate-500 sm:text-[11px]"
                  >
                    2.0 Pips
                  </div>

                </div>

                <div
                  className={`rounded-lg border p-2 text-center sm:p-3 ${
                    variableCost < fixedCost
                      ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                      : "border-red-100 bg-red-50 text-red-700"
                  }`}
                >

                  <div className="text-[10px] font-bold sm:text-[12px]">
                    المتغير
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-[21px] font-black sm:text-[28px]"
                  >
                    ${variableCost}
                  </div>

                  <div
                    dir="ltr"
                    className="text-[10px] text-slate-500 sm:text-[11px]"
                  >
                    {item.variable.toFixed(1)} Pips
                  </div>

                </div>

              </div>

              <div className="mt-2 rounded-md bg-slate-50 py-1.5 text-center text-[11px] font-bold text-slate-700 sm:text-[12px]">

                الأقل تكلفة في المثال: {cheaper}

              </div>

            </div>
          );
        })}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-[10px] leading-5 text-slate-500 sm:text-[12px] sm:leading-6">

        <Info
          size={16}
          className="mt-0.5 shrink-0 text-[#176ac8]"
        />

        المثال افتراضي للتوضيح، بافتراض حساب
        بالدولار الأمريكي ولوت قياسي يعادل
        100,000 وحدة، وعدم وجود عمولات أو
        انزلاق سعري أو استثناءات على السبريد الثابت.
        الأرقام تمثل تكلفة فرق السعر، وليست
        التكلفة الإجمالية المؤكدة للصفقة.

      </div>

    </Panel>
  );
}

/* =========================================================
   MARKET CONDITIONS
========================================================= */

const marketConditions = [
  {
    title: "السيولة المرتفعة",
    icon: BarChart3,
    description:
      "قد ينخفض السبريد المتغير عند توفر عروض شراء وبيع متقاربة.",
    style:
      "border-emerald-100 bg-emerald-50 text-emerald-700",
  },
  {
    title: "الأخبار الاقتصادية",
    icon: CalendarDays,
    description:
      "قد تؤدي المفاجآت الاقتصادية إلى اتساع فروق الأسعار.",
    style:
      "border-amber-200 bg-amber-50 text-amber-800",
  },
  {
    title: "فترات التبييت",
    icon: Clock3,
    description:
      "قد تنخفض السيولة عند الانتقال بين أيام التداول.",
    style:
      "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
  },
  {
    title: "افتتاح الأسواق",
    icon: Activity,
    description:
      "قد تتسع فروق الأسعار مع ظهور فجوات أو ارتفاع التقلبات.",
    style:
      "border-red-100 bg-red-50 text-red-700",
  },
];

function MarketConditionCards() {
  return (
    <Panel
      title="متى يتغير السبريد في سوق الفوركس؟"
      icon={<Activity size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 sm:gap-3">

        {marketConditions.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`rounded-xl border p-2.5 sm:p-4 ${item.style}`}
            >

              <div className="flex items-center gap-2">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white sm:h-10 sm:w-10">

                  <Icon size={20} />

                </div>

                <div className="text-[12px] font-black leading-5 sm:text-[14px]">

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
   TRADING COST COMPARISON CTA
========================================================= */

function LowestSpreadCTA() {
  return (
    <div className="!my-5 overflow-hidden rounded-[15px] border border-[#24486f] bg-gradient-to-l from-[#102747] to-[#20486f] p-3.5 sm:p-6">

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-5">

        <div className="flex min-w-0 items-center gap-3 sm:gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#dfb65a] sm:h-16 sm:w-16">

            <BarChart3 size={28} />

          </div>

          <div className="min-w-0">

            <h3 className="!m-0 text-[15px] font-black leading-6 !text-white sm:text-[21px]">

              قارن شركات التداول الأقل سبريد

            </h3>

            <p className="!mb-0 !mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">

              مقارنة متوسط السبريد والعمولات
              وأنواع حسابات الفوركس.

            </p>

          </div>

        </div>

        <Link
          href={LINKS.lowestSpread}
          className="flex min-h-[43px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#dfb65a] px-5 py-2 text-[12px] font-black !text-[#102747] !no-underline hover:bg-amber-300 sm:text-[13px]"
        >

          مقارنة السبريد

          <ArrowLeft size={16} />

        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   BROKER COMMERCIAL PLACEMENTS
========================================================= */

const BROKER_SLUGS = [
  "xm",
  "equiti",
  "tickmill",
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
  xm:
    "تعرف على حسابات إكس إم ومواصفات السبريد والعمولات وشروط تداول أزواج العملات.",

  equiti:
    "قارن أنواع حسابات إيكويتي وتكاليف التداول والسبريد والعمولات وفق شروط الحساب.",

  tickmill:
    "اطلع على حسابات تيك ميل وفروق الأسعار والعمولات ومواصفات تداول الفوركس.",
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
        "Spread article brokers:",
        error.message
      );

      return [];
    }

    const brokers =
      (data ?? []) as ArticleBroker[];

    return BROKER_SLUGS
      .map((slug) =>
        brokers.find(
          (broker) => broker.slug === slug
        )
      )
      .filter(
        (broker): broker is ArticleBroker =>
          broker !== undefined
      );
  } catch (error) {
    console.error(
      "Spread article broker request failed:",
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

function SpreadBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-l from-[#102747] to-[#284666] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <Wallet
            size={25}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">

            شركات تداول الفوركس وتكاليف السبريد

          </h3>

        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">

          تعرف على أنواع الحسابات والسبريد
          والعمولات لدى شركات التداول.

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
        لا يعني عرض الشركة أنها توفر حسابات بسبريد ثابت.
        قد يحصل الموقع على عمولة من روابط الإحالة.
        تختلف شروط التداول بحسب الحساب والكيان القانوني.

      </div>

    </aside>
  );
}

/* =========================================================
   TOTAL TRADING COST
========================================================= */

function TradingCostFactors() {
  const factors = [
    {
      title: "السبريد",
      description: "الفرق بين سعري البيع والشراء",
      icon: ArrowLeftRight,
    },
    {
      title: "العمولات",
      description: "رسوم تنفيذ الصفقات إن وجدت",
      icon: Wallet,
    },
    {
      title: "رسوم التبييت",
      description: "تكلفة أو عائد الاحتفاظ بالمركز",
      icon: Clock3,
    },
    {
      title: "الانزلاق السعري",
      description: "أثر اختلاف سعر التنفيذ",
      icon: Activity,
    },
  ];

  return (
    <Panel
      title="العناصر المؤثرة في تكلفة التداول"
      icon={<Calculator size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

        {factors.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-white p-2.5 sm:p-4"
            >

              <div className="flex items-center gap-2">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#176ac8] sm:h-10 sm:w-10">

                  <Icon size={19} />

                </div>

                <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">

                  {item.title}

                </div>

              </div>

              <div className="mt-1.5 text-[10px] leading-5 text-slate-500 sm:mt-2 sm:text-[12px] sm:leading-6">

                {item.description}

              </div>

            </div>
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
      "ما الفرق بين السبريد الثابت والمتغير؟",

    answer:
      "يبقى السبريد الثابت عند مستوى محدد خلال الفترات والشروط المعلنة، بينما يتغير السبريد المتغير وفق السيولة والتقلبات وأسعار السوق. وقد يكون المتغير أقل تكلفة في بعض الفترات وأعلى تكلفة في فترات أخرى.",
  },
  {
    question:
      "أيهما أقل تكلفة السبريد الثابت أم المتغير؟",

    answer:
      "لا يوجد نوع أقل تكلفة في جميع الظروف. قد يكون السبريد المتغير منخفضاً خلال فترات السيولة المرتفعة، بينما يمكن أن يوفر السبريد الثابت تكلفة أكثر قابلية للتوقع خلال الفترات التي يظل فيها ثابتاً.",
  },
  {
    question:
      "هل يمكن أن يتغير السبريد الثابت أثناء الأخبار؟",

    answer:
      "يعتمد ذلك على شروط الوسيط والأداة المالية. قد تتضمن بعض عروض السبريد الثابت استثناءات خلال ظروف السوق غير الاعتيادية أو تطبق مستويات ثابتة مختلفة خلال فترات محددة.",
  },
  {
    question:
      "هل السبريد المتغير هو نفسه السبريد الخام؟",

    answer:
      "لا. السبريد المتغير يصف تغير فرق السعر مع ظروف السوق، بينما يشير السبريد الخام عادة إلى نموذج تسعير يعتمد على فروق أسعار منخفضة مع احتمال فرض عمولة منفصلة. ويمكن أن يكون سبريد حساب Standard متغيراً أيضاً.",
  },
  {
    question:
      "هل السبريد الثابت يمنع الانزلاق السعري؟",

    answer:
      "لا. ثبات الفرق بين سعر البيع والشراء لا يعني ضمان سعر التنفيذ. قد يحدث انزلاق سعري نتيجة تغير الأسعار أو السيولة وفق سياسة تنفيذ الأوامر.",
  },
  {
    question:
      "لماذا يرتفع السبريد عند صدور الأخبار الاقتصادية؟",

    answer:
      "قد يؤدي ارتفاع التقلبات وتراجع السيولة المتاحة إلى تباعد أسعار الشراء والبيع، مما يتسبب في اتساع السبريد المتغير أثناء بعض الإعلانات الاقتصادية.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function FixedVsVariableSpreadPage() {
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

      articleType="دليل تكاليف التداول"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }

      heroImageCaption="مقارنة آلية التسعير وتكاليف السبريد الثابت والمتغير في سوق الفوركس – بروكر العرب"

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={
        <>
          <Paragraph>

            عند مقارنة حسابات تداول الفوركس،
            قد يواجه المتداول نوعين من فروق الأسعار:
            السبريد الثابت والسبريد المتغير،
            المعروف أيضاً بالسبريد العائم.

            ولا يقتصر الاختلاف بينهما على مقدار
            تكلفة الصفقة، بل يشمل الطريقة التي
            تتغير بها هذه التكلفة مع ظروف السوق.

          </Paragraph>

          <Paragraph>

            سبق أن شرحنا مفهوم{" "}

            <InternalLink href={LINKS.spreadGuide}>
              السبريد في التداول وكيفية حسابه
            </InternalLink>

            {" "}في قسم تعلم التداول.

            أما في هذا الدليل، فنركز على الفروق
            العملية بين النوعين، وتأثيرهما على
            تكلفة التداول خلال الظروف المختلفة.

          </Paragraph>

        </>
      }

    >

      {/* ===================================================
          01. FIXED SPREAD
      ==================================================== */}

      <ArticleSection
        id="fixed-spread"
        eyebrow="أنواع السبريد"
        title="ما هو السبريد الثابت في الفوركس؟"
      >

        <Paragraph>

          السبريد الثابت أو{" "}

          <Strong>Fixed Spread</Strong>

          {" "}هو فرق محدد بين سعري الشراء والبيع،
          يلتزم به الوسيط خلال الفترات
          ووفق الشروط المعلنة للحساب والأداة المالية.

          فإذا كان السبريد المحدد على زوج
          اليورو مقابل الدولار نقطتين،
          فإنه يظل عند هذا المستوى خلال
          الظروف التي يشملها شرط الثبات.

        </Paragraph>

        <SpreadTypesSummary />

        <Paragraph>

          تكمن ميزة هذا النوع في سهولة تقدير
          تكلفة فرق السعر مسبقاً، لكن السبريد الثابت
          قد يكون أعلى من السبريد المتغير
          خلال فترات السيولة المرتفعة.

          كما قد تتضمن شروط بعض الحسابات
          استثناءات أو فترات تسعير مختلفة.

        </Paragraph>

        <Note title="السبريد الثابت لا يعني ثبات سعر التنفيذ">

          يمكن أن يتغير سعر السوق بين لحظة
          إرسال الأمر ولحظة تنفيذه،
          حتى عندما يبقى فرق السعر ثابتاً.
          لذلك لا يضمن السبريد الثابت
          منع الانزلاق السعري.

        </Note>

      </ArticleSection>

      {/* ===================================================
          02. VARIABLE SPREAD
      ==================================================== */}

      <ArticleSection
        id="variable-spread"
        eyebrow="التسعير المتغير"
        title="ما هو السبريد المتغير في الفوركس؟"
      >

        <Paragraph>

          السبريد المتغير أو{" "}

          <Strong>Variable Spread</Strong>

          {" "}هو فرق السعر الذي يتغير وفق
          السيولة والتقلبات والأسعار المتاحة
          في السوق وآلية تسعير الحساب.

          وقد ينخفض إلى أجزاء من النقطة
          خلال بعض الفترات، ثم يرتفع بصورة
          ملحوظة خلال الأخبار أو انخفاض السيولة.

        </Paragraph>

        <Paragraph>

          لا يعني إعلان الوسيط عن سبريد يبدأ
          من صفر نقطة أن المتداول سيحصل
          دائماً على هذا المستوى.

          فالحد الأدنى المعلن يختلف عن متوسط
          السبريد الفعلي وعن فرق السعر المتاح
          عند تنفيذ الصفقة.

        </Paragraph>

        <Paragraph>

          كذلك لا يعني وجود سبريد متغير
          أن الحساب من نوع Raw Spread بالضرورة.

          ويمكن فهم هذا الاختلاف بمراجعة دليل{" "}

          <InternalLink href={LINKS.standardRaw}>
            الفرق بين حساب Standard وحساب Raw Spread
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          03. SPREAD COMPARISON
      ==================================================== */}

      <ArticleSection
        id="spread-comparison"
        eyebrow="مقارنة مباشرة"
        title="ما الفرق بين السبريد الثابت والمتغير؟"
      >

        <Paragraph>

          يتركز الاختلاف الرئيسي في قدرة المتداول
          على توقع فرق السعر، ومدى استفادة الحساب
          من تحسن السيولة أو تأثره بارتفاع التقلبات.

          ويوضح الجدول التالي أبرز الفروق
          بين نموذجي التسعير.

        </Paragraph>

        <SpreadComparisonTable />

        <Paragraph>

          لا يمكن تحديد نموذج تنفيذ الوسيط
          اعتماداً على نوع السبريد وحده،
          إذ قد تختلف آليات التسعير والتنفيذ
          حتى بين الحسابات التابعة للشركة نفسها.

          للمزيد، راجع مقال{" "}

          <InternalLink href={LINKS.executionModels}>
            الفرق بين شركات التداول ECN وSTP
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          04. PRACTICAL COST EXAMPLE
      ==================================================== */}

      <ArticleSection
        id="spread-cost-example"
        eyebrow="حساب تكلفة التداول"
        title="مثال عملي على تكلفة السبريد الثابت والمتغير"
      >

        <Paragraph>

          لنفترض وجود حساب بسبريد ثابت
          قدره نقطتان على زوج EUR/USD،
          وحساب آخر بسبريد متغير.

          وعند تداول لوت قياسي واحد في حساب
          بالدولار الأمريكي، تبلغ قيمة النقطة
          الواحدة على هذا الزوج 10 دولارات.

        </Paragraph>

        <SpreadCostExample />

        <Paragraph>

          يظهر المثال أن السبريد المتغير قد يوفر
          تكلفة أقل عندما تكون فروق الأسعار ضيقة،
          لكنه قد يصبح أعلى تكلفة عند اتساعها.

          أما الحساب الثابت فيبقى عند
          20 دولاراً كتكلفة فرق السعر في
          هذا المثال، طالما بقي السبريد
          عند المستوى المحدد.

        </Paragraph>

        <SubHeading>
          هل السبريد هو التكلفة الوحيدة للتداول؟
        </SubHeading>

        <Paragraph>

          لا، فقد تشمل التكلفة أيضاً العمولات
          ورسوم الاحتفاظ بالمراكز المفتوحة
          وتأثير اختلاف سعر التنفيذ.

          لذلك يجب التمييز بين انخفاض السبريد
          وانخفاض التكلفة الإجمالية للصفقة.

        </Paragraph>

        <TradingCostFactors />

        <Paragraph>

          تعرف أيضاً على{" "}

          <InternalLink href={LINKS.swapFees}>
            رسوم تبييت صفقات الفوركس وكيفية حسابها
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          05. MARKET CONDITIONS
      ==================================================== */}

      <ArticleSection
        id="spread-market-conditions"
        eyebrow="السيولة والأخبار"
        title="كيف تؤثر الأخبار والسيولة على السبريد؟"
      >

        <Paragraph>

          تتغير فروق أسعار الفوركس مع تغير
          السيولة المتاحة وحركة الأسواق.

          وقد يتسع السبريد بصورة ملحوظة أثناء
          بيانات التضخم والوظائف الأمريكية
          وقرارات أسعار الفائدة،
          خصوصاً عندما تأتي النتائج مفاجئة
          لتوقعات المستثمرين.

        </Paragraph>

        <MarketConditionCards />

        <Paragraph>

          يمكن متابعة مواعيد البيانات المؤثرة
          على العملات عبر{" "}

          <InternalLink href={LINKS.economicCalendar}>
            التقويم الاقتصادي
          </InternalLink>

          {" "}ومعرفة أوقات نشاط جلسات التداول
          باستخدام{" "}

          <InternalLink href={LINKS.marketHours}>
            أداة ساعات عمل الأسواق العالمية
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. WHICH SPREAD IS BETTER?
      ==================================================== */}

      <ArticleSection
        id="which-spread-is-better"
        eyebrow="تقييم تكاليف الحساب"
        title="أيهما أقل تكلفة: السبريد الثابت أم المتغير؟"
      >

        <Paragraph>

          لا توجد إجابة واحدة تنطبق على جميع
          الحسابات واستراتيجيات التداول.

          فالسبريد الثابت يقدم تكلفة أكثر
          قابلية للتوقع ضمن شروطه،
          بينما قد يكون السبريد المتغير أقل
          في بعض ظروف السوق، خاصة عند توفر
          سيولة مرتفعة.

        </Paragraph>

        <SubHeading>
          عناصر المقارنة بين الحسابات
        </SubHeading>

        <ArticleList
          items={[
            "متوسط السبريد الفعلي بدلاً من الحد الأدنى المعلن فقط.",
            "السبريد خلال ساعات التداول المستخدمة عادة.",
            "العمولات الإضافية لكل صفقة.",
            "استثناءات السبريد الثابت أثناء التقلبات.",
            "سياسة تنفيذ الأوامر والانزلاق السعري.",
          ]}
        />

        <Paragraph>

          تمثل تكلفة مجموعة من الصفقات عبر
          ظروف مختلفة مقياساً أكثر فائدة
          من مقارنة أقل سبريد معلن لكل حساب.

          فقد يكون الحساب منخفض السبريد
          أعلى تكلفة بعد إضافة العمولة،
          أو نتيجة اتساع فروق الأسعار
          خلال فترات التداول الفعلية.

        </Paragraph>

        <LowestSpreadCTA />

      </ArticleSection>

      {/* ===================================================
          07. FOREX BROKERS
      ==================================================== */}

      <ArticleSection
        id="spread-brokers"
        eyebrow="مقارنة شركات التداول"
        title="مقارنة السبريد لدى شركات تداول الفوركس"
      >

        <Paragraph>

          تختلف تكاليف التداول بين شركات الفوركس،
          بل قد تختلف بين حسابين لدى الوسيط نفسه.

          ويمكن من خلال تقييمات بروكر العرب
          الاطلاع على تفاصيل الحسابات والعمولات
          والسبريد وشروط التداول والتراخيص.

        </Paragraph>

        <SpreadBrokerShowcase brokers={brokers} />

        <div className="!my-5 flex items-center justify-between gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:p-4">

          <div className="flex min-w-0 items-center gap-2.5">

            <ArrowLeftRight
              size={23}
              className="shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0">

              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[15px]">
                قارن شركات التداول
              </div>

              <div className="hidden text-[11px] leading-6 text-slate-500 sm:block">
                التراخيص والرسوم وأنواع الحسابات.
              </div>

            </div>

          </div>

          <Link
            href={LINKS.compare}
            className="flex min-h-[39px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-3 py-2 text-[11px] font-black !text-white !no-underline hover:bg-[#1058a9] sm:px-5 sm:text-[13px]"
          >

            قارن الشركات

            <ArrowLeft size={15} />

          </Link>

        </div>

        <Note title="خلاصة بروكر العرب">

          لا يمثل نوع السبريد وحده معياراً
          كافياً لتقييم تكلفة الحساب.
          الأهم هو التكلفة الفعلية للتداول،
          بما يشمل فروق الأسعار والعمولات
          وجودة التنفيذ والشروط المطبقة
          على الأداة المالية.

        </Note>

      </ArticleSection>

      {/* ===================================================
          08. FAQ
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول السبريد الثابت والمتغير"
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

        <div className="!mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3 sm:p-4">

          <AlertTriangle
            size={20}
            className="mt-0.5 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-[#102747] sm:text-[14px]">
              تنبيه المخاطر
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              يقدم بروكر العرب معلومات تعليمية
              ومقارنات لشركات التداول.
              الأمثلة الحسابية افتراضية، ولا تمثل
              عروض أسعار فعلية أو توصيات استثمارية.
              ينطوي تداول الفوركس وعقود الفروقات
              باستخدام الرافعة المالية على مخاطر مرتفعة.

            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}