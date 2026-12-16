import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowDown,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  Wallet,
  Calculator,
  CalendarDays,
  Clock3,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  CircleDollarSign,
  BarChart3,
  Monitor,
  ExternalLink,
  Scale,
  Star,
  Info,
  Layers3,
  Moon,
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
   FOREX SWAP FEES AND CALCULATION
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "forex-swap-fees-calculation";

const HERO_IMAGE =
  "/articles/forex-swap-fees-calculation.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/trading-guides";

const ARTICLE = {
  title:
    "رسوم تبييت صفقات الفوركس وكيفية حسابها",

  seoTitle:
    "رسوم تبييت صفقات الفوركس وكيفية حسابها",

  shortTitle:
    "رسوم تبييت صفقات الفوركس",

  titleMain:
    "رسوم تبييت صفقات الفوركس",

  titleHighlight:
    "وكيفية حسابها",

  description:
    "تعرف على رسوم تبييت صفقات الفوركس والسواب الإيجابي والسلبي والتبييت الثلاثي، وكيفية حساب تكاليف الاحتفاظ بالصفقات وتجنبها باستخدام الحسابات الإسلامية.",

  subcategory: CATEGORY,

  articleType:
    "دليل تعليمي",

  breadcrumb:
    "رسوم تبييت صفقات الفوركس",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-15",

  modified:
    "2026-12-15",

  heroAlt:
    "رسوم تبييت صفقات الفوركس والسواب وتكاليف الاحتفاظ بالصفقات المفتوحة طوال الليل",

  heroCaption:
    "تمثل رسوم التبييت إحدى تكاليف التداول التي يجب مراعاتها عند الاحتفاظ بصفقات الفوركس مفتوحة بعد موعد التبييت اليومي لدى الوسيط.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  bestBrokers: "/best-brokers",

  lowestSpread: "/lowest-spread-brokers",

  licenses: "/licenses",

  interestRates: "/interest-rates",

  learnTrading: "/learn-trading",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  leverageRisk:
    "/articles/high-leverage-trading-risks",

  startingCapital:
    "/articles/how-much-money-to-start-forex-trading",

  saudiArabia:
    "/best-brokers/saudi-arabia",

  uae:
    "/best-brokers/uae",

  qatar:
    "/best-brokers/qatar",

  egypt:
    "/best-brokers/egypt",
};

/* =========================================================
   SELECTED COMMERCIAL BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "إكسنس",

    nameEn: "Exness",

    aliases: [
      "exness",
    ],

    description:
      "توفر خيارات للإعفاء من رسوم التبييت وفق أهلية العميل وشروط الحساب.",
  },
  {
    name: "إكس إس",

    nameEn: "XS",

    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],

    description:
      "توفر حسابات خالية من السواب وفق شروط وفترات إعفاء تختلف بحسب الأداة المالية.",
  },
  {
    name: "ألتيما ماركتس",

    nameEn: "Ultima Markets",

    aliases: [
      "ultima",
      "ultimamarkets",
      "ultima-markets",
    ],

    description:
      "يمكن الاستفسار عن الحساب الإسلامي وشروط الإعفاء والرسوم الإدارية المحتملة.",
  },
  {
    name: "إيكويتي",

    nameEn: "Equiti",

    aliases: [
      "equiti",
      "equitigroup",
      "equiti-group",
    ],

    description:
      "توفر خيارات حسابات دون رسوم تبييت ضمن عروض وكيانات محددة.",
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
  description: string;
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

function formatMoney(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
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
        "Forex swap article AR: broker query failed",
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

        displayName: item.name,

        displayNameEn: item.nameEn,

        description: item.description,
      };
    }).filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
  } catch (error) {
    console.error(
      "Forex swap article AR: broker data error",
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
    "رسوم التبييت",
    "السواب",
    "تكاليف التداول",
    "الحساب الإسلامي",
    "تداول الفوركس",
    "ميتاتريدر",
  ],

  keywords: [
    "رسوم تبييت صفقات الفوركس",
    "كيفية حساب رسوم التبييت",
    "ما هي رسوم التبييت",
    "ما هو السواب في الفوركس",
    "حساب السواب في الفوركس",
    "رسوم السواب في التداول",
    "رسوم التبييت في الفوركس",
    "فوائد تبييت صفقات التداول",
    "السواب الإيجابي والسلبي",
    "السواب الثلاثي يوم الأربعاء",
    "متى يتم خصم رسوم التبييت",
    "رسوم التبييت في MT4",
    "رسوم التبييت في MT5",
    "التداول بدون رسوم تبييت",
    "شركات تداول بدون سواب",
    "حساب فوركس بدون فوائد تبييت",
    "الحساب الإسلامي في الفوركس",
    "أفضل حساب تداول إسلامي",
    "الفرق بين الحساب الإسلامي والعادي",
    "كيفية تجنب رسوم التبييت",
    "حساب تكلفة صفقة الفوركس",
    "الفرق بين Pip وPoint",
    "Forex Swap",
    "Swap Long",
    "Swap Short",
    "Triple Swap",
    "Swap Free",
  ],

  about: [
    {
      "@type": "Thing",
      name: "تداول الفوركس",
    },
    {
      "@type": "Thing",
      name: "رسوم التبييت",
    },
    {
      "@type": "Thing",
      name: "تكاليف التمويل الليلي",
    },
    {
      "@type": "Thing",
      name: "الحسابات الإسلامية",
    },
    {
      "@type": "Thing",
      name: "منصات ميتاتريدر",
    },
    {
      "@type": "Thing",
      name: "تكاليف التداول",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS — 10 SECTIONS
========================================================= */

const contents = [
  {
    id: "what-is-forex-swap",
    label: "ما هي رسوم تبييت صفقات الفوركس؟",
  },
  {
    id: "why-swap-is-charged",
    label: "لماذا تفرض الشركات رسوم التبييت؟",
  },
  {
    id: "positive-negative-swap",
    label: "السواب الإيجابي والسلبي",
  },
  {
    id: "swap-time-triple-swap",
    label: "موعد التبييت والسواب الثلاثي",
  },
  {
    id: "how-to-calculate-swap",
    label: "كيفية حساب رسوم التبييت",
  },
  {
    id: "swap-impact-on-profits",
    label: "تأثير رسوم التبييت على الأرباح",
  },
  {
    id: "swap-mt4-mt5",
    label: "معرفة السواب على MT4 وMT5",
  },
  {
    id: "islamic-swap-free-accounts",
    label: "الحساب الإسلامي بدلاً من رسوم التبييت",
  },
  {
    id: "compare-forex-brokers",
    label: "مقارنة الشركات وتقليل التكاليف",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
];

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

function Panel({
  title,
  subtitle,
  icon,
  footer,
  children,
}: {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white">
      <div className="flex items-start gap-3 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="mt-0.5 shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
            {title}
          </div>

          {subtitle && (
            <div className="mt-1 text-[11px] leading-5 !text-slate-300 sm:text-[12px] sm:leading-6">
              {subtitle}
            </div>
          )}
        </div>
      </div>

      {children}

      {footer && (
        <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[11px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
          {footer}
        </div>
      )}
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
   RESPONSIVE COMPARISON TABLE
========================================================= */

type ComparisonRow = {
  label: string;
  values: ReactNode[];
};

function ComparisonTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ComparisonRow[];
}) {
  return (
    <>
      {/* Desktop and tablets */}

      <div className="hidden overflow-x-auto md:block">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="border-b border-[#dce6ef] px-2 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.label}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <td className="px-2 py-3.5 text-center text-[12px] font-black leading-6 text-[#102747]">
                  {row.label}
                </td>

                {row.values.map((value, i) => (
                  <td
                    key={i}
                    className="px-2 py-3.5 text-center text-[12px] leading-6 text-slate-700"
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}

      <div className="space-y-2.5 bg-[#f3f7fb] p-3 md:hidden">
        {rows.map((row) => (
          <div
            key={row.label}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3"
          >
            <div className="mb-2 text-[13px] font-black leading-6 text-[#102747]">
              {row.label}
            </div>

            <div className="divide-y divide-slate-100">
              {row.values.map((value, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-2 py-2"
                >
                  <div className="text-[11px] font-bold leading-6 text-slate-500">
                    {headers[i + 1]}
                  </div>

                  <div className="min-w-0 break-words text-[12px] font-bold leading-6 text-[#102747]">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* =========================================================
   WHAT IS SWAP — TIMELINE
========================================================= */

function SwapTimeline() {
  const steps = [
    {
      icon: TrendingUp,

      title: "فتح الصفقة",

      text:
        "شراء أو بيع زوج عملات خلال يوم التداول.",
    },
    {
      icon: Moon,

      title: "موعد التبييت",

      text:
        "تبقى الصفقة مفتوحة عند موعد الترحيل اليومي للوسيط.",
    },
    {
      icon: Wallet,

      title: "احتساب السواب",

      text:
        "تضاف أو تخصم قيمة التمويل وفق شروط الحساب.",
    },
  ];

  return (
    <Panel
      title="متى تنشأ رسوم تبييت صفقة الفوركس؟"
      subtitle="آلية احتساب التمويل على الصفقات المفتوحة"
      icon={<Clock3 size={24} />}
      footer={
        <>
          لا يرتبط التبييت بمرور 24 ساعة كاملة
          على فتح الصفقة، بل بتجاوز موعد
          التبييت المحدد لدى الوسيط.
        </>
      }
    >
      <div className="grid grid-cols-3 items-stretch gap-2 p-3 sm:gap-3 sm:p-4">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-2.5 text-center sm:p-4"
            >
              <span className="mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#102747] text-[10px] font-black !text-white sm:h-8 sm:w-8 sm:text-[12px]">
                {index + 1}
              </span>

              <Icon
                size={28}
                className="text-[#176ac8]"
              />

              <div className="mt-2 text-[11px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {step.title}
              </div>

              <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
                {step.text}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   POSITIVE AND NEGATIVE SWAP
   SHARED GRID ROWS FOR MOBILE ALIGNMENT
========================================================= */

function SwapTypesComparison() {
  const types = [
    {
      title: "السواب الإيجابي",

      value: "+$4.50",

      icon: TrendingUp,

      description:
        "قيمة تضاف إلى الحساب نتيجة تبييت الصفقة.",

      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",
    },
    {
      title: "السواب السلبي",

      value: "−$8.20",

      icon: TrendingDown,

      description:
        "قيمة تخصم من الحساب نتيجة تبييت الصفقة.",

      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",
    },
  ];

  return (
    <Panel
      title="الفرق بين السواب الإيجابي والسلبي"
      icon={<ArrowLeftRight size={24} />}
      footer={
        <>
          القيم افتراضية للتوضيح. قد تكون معدلات
          السواب لصفقات الشراء والبيع سالبة معاً،
          أو قد تكون صفراً وفق شروط الحساب.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {types.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`flex min-w-0 flex-col items-center rounded-xl border p-3 text-center sm:p-5 ${item.background}`}
            >
              <Icon
                size={31}
                className={item.color}
              />

              <div className="mt-2 text-[12px] font-black leading-6 text-[#102747] sm:text-[16px]">
                {item.title}
              </div>

              <div
                dir="ltr"
                className={`mt-3 text-[25px] font-black leading-none sm:text-[36px] ${item.color}`}
              >
                {item.value}
              </div>

              <div className="mt-auto pt-3 text-[11px] leading-6 text-slate-700 sm:text-[13px]">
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
   SWAP LONG AND SWAP SHORT
========================================================= */

function SwapDirectionTable() {
  return (
    <Panel
      title="مقارنة السواب لصفقات الشراء والبيع"
      subtitle="مثال افتراضي لمعدلات التمويل بالنقاط Pips"
      icon={<Scale size={24} />}
      footer={
        <>
          هذه المعدلات ليست أسعاراً حالية أو
          بيانات تخص وسيطاً بعينه.
          قد تتغير معدلات السواب بصورة دورية.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "زوج العملات",
          "Swap Long — شراء",
          "Swap Short — بيع",
        ]}
        rows={[
          {
            label: "EUR/USD",
            values: [
              <span
                key="long"
                dir="ltr"
                className="font-black text-[#c34b45]"
              >
                −0.65 Pip
              </span>,
              <span
                key="short"
                dir="ltr"
                className="font-black text-[#14876b]"
              >
                +0.20 Pip
              </span>,
            ],
          },
          {
            label: "GBP/USD",
            values: [
              <span
                key="long"
                dir="ltr"
                className="font-black text-[#c34b45]"
              >
                −0.42 Pip
              </span>,
              <span
                key="short"
                dir="ltr"
                className="font-black text-[#c34b45]"
              >
                −0.18 Pip
              </span>,
            ],
          },
          {
            label: "USD/JPY",
            values: [
              <span
                key="long"
                dir="ltr"
                className="font-black text-[#14876b]"
              >
                +0.45 Pip
              </span>,
              <span
                key="short"
                dir="ltr"
                className="font-black text-[#c34b45]"
              >
                −0.90 Pip
              </span>,
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   SWAP CHARGING SCHEDULE
========================================================= */

const SWAP_WEEK = [
  {
    name: "الاثنين",
    short: "اثنين",
    multiplier: 1,
  },
  {
    name: "الثلاثاء",
    short: "ثلاثاء",
    multiplier: 1,
  },
  {
    name: "الأربعاء",
    short: "أربعاء",
    multiplier: 3,
  },
  {
    name: "الخميس",
    short: "خميس",
    multiplier: 1,
  },
  {
    name: "الجمعة",
    short: "جمعة",
    multiplier: 1,
  },
  {
    name: "السبت",
    short: "سبت",
    multiplier: 0,
  },
  {
    name: "الأحد",
    short: "أحد",
    multiplier: 0,
  },
];

const DAILY_SWAP_COST = 6.5;

const WEEKLY_MULTIPLIER =
  SWAP_WEEK.reduce(
    (total, day) =>
      total + day.multiplier,
    0
  );

/* =========================================================
   TRIPLE SWAP CHART
========================================================= */

function TripleSwapChart() {
  return (
    <Panel
      title="جدول احتساب رسوم التبييت خلال الأسبوع"
      subtitle="مثال شائع لأزواج الفوركس التي تطبق السواب الثلاثي يوم الأربعاء"
      icon={<CalendarDays size={25} />}
      footer={
        <>
          يختلف جدول التبييت بحسب الوسيط
          والأداة المالية ومواعيد التسوية
          والعطلات الرسمية. لا يمثل هذا
          الجدول جميع أدوات التداول.
        </>
      }
    >
      <div className="p-3 sm:p-5">
        <div className="grid grid-cols-7 items-end gap-1 sm:gap-3">
          {SWAP_WEEK.map((day) => (
            <div
              key={day.name}
              className="min-w-0 text-center"
            >
              <div
                dir="ltr"
                className={`mb-1.5 text-[13px] font-black sm:text-[18px] ${
                  day.multiplier === 3
                    ? "text-amber-700"
                    : day.multiplier === 0
                      ? "text-slate-400"
                      : "text-[#176ac8]"
                }`}
              >
                {day.multiplier}×
              </div>

              <div className="relative flex h-[100px] items-end justify-center overflow-hidden rounded-md bg-[#edf3f9] sm:h-[145px]">
                <div
                  className={`w-full rounded-t-md ${
                    day.multiplier === 3
                      ? "bg-[#d9a23b]"
                      : day.multiplier === 0
                        ? "bg-slate-300"
                        : "bg-[#176ac8]"
                  }`}
                  style={{
                    height: `${
                      day.multiplier === 0
                        ? 3
                        : day.multiplier / 3 * 100
                    }%`,
                  }}
                />
              </div>

              <div className="mt-2 whitespace-nowrap text-[9px] font-bold leading-5 text-[#102747] sm:text-[11px]">
                <span className="sm:hidden">
                  {day.short}
                </span>

                <span className="hidden sm:inline">
                  {day.name}
                </span>
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[9px] font-black text-slate-600 sm:text-[12px]"
              >
                {formatMoney(
                  day.multiplier *
                    DAILY_SWAP_COST
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-4 sm:gap-4">
          <div className="flex min-w-0 flex-col items-center justify-center rounded-xl bg-[#edf3f9] p-3 text-center sm:p-4">
            <div className="text-[11px] font-bold leading-5 text-slate-600 sm:text-[13px]">
              إجمالي وحدات التبييت
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[25px] font-black text-[#176ac8] sm:text-[34px]"
            >
              {WEEKLY_MULTIPLIER}×
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-3 text-center sm:p-4">
            <div className="text-[11px] font-bold leading-5 text-slate-600 sm:text-[13px]">
              إجمالي التكلفة الأسبوعية
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[25px] font-black text-[#c34b45] sm:text-[34px]"
            >
              {formatMoney(
                WEEKLY_MULTIPLIER *
                  DAILY_SWAP_COST
              )}
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   SWAP CALCULATION FORMULA
========================================================= */

function SwapFormula() {
  const items = [
    {
      title: "حجم الصفقة",

      value: "1 Lot",

      text: "100,000 وحدة",
    },
    {
      title: "قيمة النقطة",

      value: "$10",

      text: "لكل Pip",
    },
    {
      title: "معدل السواب",

      value: "−0.65",

      text: "Pip لكل تبييت",
    },
  ];

  return (
    <Panel
      title="معادلة حساب رسوم تبييت الفوركس"
      subtitle="عندما يكون معدل السواب معروضاً بوحدة Pip"
      icon={<Calculator size={25} />}
      footer={
        <>
          المثال لزوج EUR/USD بحساب مقوم
          بالدولار الأمريكي، وبحجم عقد
          قياسي يبلغ 100,000 وحدة لكل لوت.
          جميع المعدلات افتراضية.
        </>
      }
    >
      <div className="grid grid-cols-3 items-stretch gap-2 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-[#f3f7fb] p-2.5 text-center sm:p-4"
          >
            <div className="text-[10px] font-black leading-5 text-slate-600 sm:text-[13px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[20px] font-black text-[#102747] sm:text-[30px]"
            >
              {item.value}
            </div>

            <div className="mt-auto pt-2 text-[10px] leading-5 text-slate-500 sm:text-[12px]">
              {item.text}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#102747] p-3.5 text-center sm:mx-4 sm:mb-4 sm:p-5">
        <div className="text-[12px] font-bold leading-7 !text-white sm:text-[15px]">
          قيمة السواب = معدل السواب × قيمة
          النقطة للصفقة × وحدات التبييت
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[21px] font-black tracking-wide text-[#e8bd64] sm:text-[32px]"
        >
          −0.65 × $10 × 1
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[32px] font-black !text-white sm:text-[44px]"
        >
          −$6.50
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 px-3 pb-3 sm:gap-3 sm:px-4 sm:pb-4">
        {[
          {
            title: "التبييت العادي",
            formula: "−0.65 × 10 × 1",
            result: "−$6.50",
          },
          {
            title: "التبييت الثلاثي",
            formula: "−0.65 × 10 × 3",
            result: "−$19.50",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 flex-col items-center rounded-xl border border-red-200 bg-red-50 p-3 text-center sm:p-4"
          >
            <div className="text-[11px] font-black leading-6 text-[#102747] sm:text-[14px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[11px] font-bold text-slate-600 sm:text-[13px]"
            >
              {item.formula}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[25px] font-black text-[#c34b45] sm:text-[34px]"
            >
              {item.result}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   PIP VS POINT
========================================================= */

function PipPointComparison() {
  return (
    <Panel
      title="الفرق بين Pip وPoint عند حساب السواب"
      subtitle="مثال لتسعير EUR/USD بخمس خانات عشرية"
      icon={<Layers3 size={24} />}
      footer={
        <>
          في هذا المثال، كل Pip يعادل 10 Points.
          قد تختلف دقة التسعير وحجم النقطة
          بحسب الأداة والوسيط.
        </>
      }
    >
      <div
        dir="ltr"
        className="mx-3 mt-3 rounded-xl bg-[#102747] p-4 text-center sm:mx-4 sm:mt-4 sm:p-6"
      >
        <div className="font-mono text-[35px] font-black tracking-wide !text-white sm:text-[48px]">
          1.08
          <span className="text-[#e8bd64]">
            5
          </span>
          <span className="text-[#e8bd64]">
            2
          </span>
          <span className="text-[#64b5f6]">
            6
          </span>
        </div>

        <div className="mt-2 flex items-center justify-center gap-4 text-[12px] font-bold sm:text-[14px]">
          <span className="text-[#e8bd64]">
            Pip: 0.0001
          </span>

          <span className="text-[#64b5f6]">
            Point: 0.00001
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        <div className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4">
          <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
            الحساب باستخدام Pip
          </div>

          <div
            dir="ltr"
            className="mt-3 text-[18px] font-black text-[#176ac8] sm:text-[24px]"
          >
            −0.65 × $10
          </div>

          <div
            dir="ltr"
            className="mt-auto pt-3 text-[27px] font-black text-[#c34b45] sm:text-[35px]"
          >
            −$6.50
          </div>
        </div>

        <div className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4">
          <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
            الحساب باستخدام Point
          </div>

          <div
            dir="ltr"
            className="mt-3 text-[18px] font-black text-[#176ac8] sm:text-[24px]"
          >
            −6.5 × $1
          </div>

          <div
            dir="ltr"
            className="mt-auto pt-3 text-[27px] font-black text-[#c34b45] sm:text-[35px]"
          >
            −$6.50
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   SWAP BY POSITION SIZE
========================================================= */

function SwapPositionSizeTable() {
  const sizes = [
    {
      label: "0.01 Lot",
      lots: 0.01,
    },
    {
      label: "0.10 Lot",
      lots: 0.1,
    },
    {
      label: "0.50 Lot",
      lots: 0.5,
    },
    {
      label: "1.00 Lot",
      lots: 1,
    },
    {
      label: "2.00 Lot",
      lots: 2,
    },
  ];

  return (
    <Panel
      title="تكلفة التبييت بحسب حجم صفقة الفوركس"
      subtitle="EUR/USD بمعدل سواب افتراضي يبلغ −0.65 Pip"
      icon={<Calculator size={24} />}
      footer={
        <>
          تفترض الحسابات ثبات معدل السواب
          وقيمة النقطة. قد تختلف المبالغ
          الفعلية قليلاً بسبب التقريب وتحويل
          العملات وتغير المعدلات.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "حجم الصفقة",
          "تبييت عادي",
          "تبييت ثلاثي",
          "7 وحدات تبييت",
        ]}
        rows={sizes.map((size) => ({
          label: size.label,

          values: [
            <span
              key="one"
              dir="ltr"
              className="font-black text-[#c34b45]"
            >
              {formatMoney(
                size.lots *
                  DAILY_SWAP_COST
              )}
            </span>,

            <span
              key="three"
              dir="ltr"
              className="font-black text-[#c34b45]"
            >
              {formatMoney(
                size.lots *
                  DAILY_SWAP_COST *
                  3
              )}
            </span>,

            <span
              key="seven"
              dir="ltr"
              className="font-black text-[#c34b45]"
            >
              {formatMoney(
                size.lots *
                  DAILY_SWAP_COST *
                  7
              )}
            </span>,
          ],
        }))}
      />
    </Panel>
  );
}

/* =========================================================
   ACCUMULATED SWAP COST
========================================================= */

function SwapAccumulationChart() {
  const periods = [
    {
      label: "وحدة تبييت واحدة",
      days: 1,
    },
    {
      label: "7 وحدات تبييت",
      days: 7,
    },
    {
      label: "14 وحدة تبييت",
      days: 14,
    },
    {
      label: "30 وحدة تبييت",
      days: 30,
    },
    {
      label: "90 وحدة تبييت",
      days: 90,
    },
  ];

  const maxCost =
    periods[periods.length - 1].days *
    DAILY_SWAP_COST;

  return (
    <Panel
      title="كيف تتراكم رسوم التبييت بمرور الوقت؟"
      subtitle="صفقة بحجم لوت واحد ورسوم افتراضية تبلغ 6.50 دولار لكل وحدة تبييت"
      icon={<BarChart3 size={25} />}
      footer={
        <>
          تفترض الأمثلة ثبات معدل السواب.
          وحدات التبييت لا تعني بالضرورة
          عدد أيام التداول، لأن بعض الأيام
          قد تتضمن رسوماً مضاعفة أو ثلاثية.
        </>
      }
    >
      <div className="space-y-4 p-3.5 sm:space-y-5 sm:p-5">
        {periods.map((period) => {
          const cost =
            period.days *
            DAILY_SWAP_COST;

          return (
            <div key={period.days}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold text-[#102747] sm:text-[14px]">
                  {period.label}
                </span>

                <span
                  dir="ltr"
                  className="text-[15px] font-black text-[#c34b45] sm:text-[18px]"
                >
                  {formatMoney(cost)}
                </span>
              </div>

              <div className="h-3.5 overflow-hidden rounded-md bg-[#edf3f9] sm:h-5">
                <div
                  className="h-full min-w-[3px] rounded-md bg-gradient-to-l from-[#b83e3e] to-[#e88176]"
                  style={{
                    width: `${
                      cost / maxCost * 100
                    }%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   NET PROFIT EXAMPLE
========================================================= */

function NetProfitComparison() {
  const grossProfit = 200;

  const spread = 10;

  const commission = 7;

  const swap = 91;

  const netProfit =
    grossProfit -
    spread -
    commission -
    swap;

  const totalCost =
    spread +
    commission +
    swap;

  const rows = [
    {
      title: "الربح الإجمالي قبل التكاليف",

      value: grossProfit,

      color: "text-[#14876b]",
    },
    {
      title: "تكلفة السبريد",

      value: -spread,

      color: "text-[#c34b45]",
    },
    {
      title: "عمولة فتح وإغلاق الصفقة",

      value: -commission,

      color: "text-[#c34b45]",
    },
    {
      title: "رسوم 14 وحدة تبييت",

      value: -swap,

      color: "text-[#c34b45]",
    },
  ];

  return (
    <Panel
      title="الفرق بين الربح الإجمالي والربح الصافي"
      subtitle="مثال افتراضي لصفقة احتُسبت عليها 14 وحدة تبييت"
      icon={<Wallet size={25} />}
      footer={
        <>
          يفترض المثال أن الربح الإجمالي
          محسوب قبل السبريد. إذا كان الربح
          محسوباً من أسعار التنفيذ الفعلية،
          فلا تخصم السبريد مرة ثانية.
        </>
      }
    >
      <div className="p-3.5 sm:p-5">
        <div className="divide-y divide-slate-200">
          {rows.map((row) => (
            <div
              key={row.title}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[14px]">
                {row.title}
              </div>

              <div
                dir="ltr"
                className={`shrink-0 text-[17px] font-black sm:text-[21px] ${row.color}`}
              >
                {formatMoney(row.value)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 items-stretch gap-2.5 sm:gap-3">
          <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-center sm:p-5">
            <div className="text-[11px] font-black leading-6 text-slate-600 sm:text-[14px]">
              إجمالي التكاليف
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[27px] font-black text-[#c34b45] sm:text-[38px]"
            >
              {formatMoney(totalCost)}
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-center sm:p-5">
            <div className="text-[11px] font-black leading-6 text-slate-600 sm:text-[14px]">
              الربح الصافي
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[27px] font-black text-[#14876b] sm:text-[38px]"
            >
              {formatMoney(netProfit)}
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-bold text-slate-600 sm:text-[13px]">
            <span>نسبة الربح المتبقية</span>

            <span dir="ltr">
              {(netProfit /
                grossProfit *
                100).toFixed(0)}%
            </span>
          </div>

          <div
            dir="ltr"
            className="flex h-5 overflow-hidden rounded-lg bg-[#edf3f9] sm:h-6"
          >
            <div
              className="bg-[#14876b]"
              style={{
                width: `${
                  netProfit /
                    grossProfit *
                    100
                }%`,
              }}
            />

            <div
              className="bg-[#c34b45]"
              style={{
                width: `${
                  totalCost /
                    grossProfit *
                    100
                }%`,
              }}
            />
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
            <span className="text-[#14876b]">
              الربح الصافي: 46%
            </span>

            <span className="text-[#c34b45]">
              التكاليف: 54%
            </span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   METATRADER SWAP SPECIFICATION
========================================================= */

function MetaTraderSwapExample() {
  const specifications = [
    {
      label: "Symbol",
      description: "زوج العملات",
      value: "EURUSD",
      color: "text-[#102747]",
    },
    {
      label: "Contract Size",
      description: "حجم العقد",
      value: "100,000",
      color: "text-[#102747]",
    },
    {
      label: "Digits",
      description: "الخانات العشرية",
      value: "5",
      color: "text-[#102747]",
    },
    {
      label: "Swap Type",
      description: "طريقة الحساب",
      value: "Points",
      color: "text-[#176ac8]",
    },
    {
      label: "Swap Long",
      description: "سواب الشراء",
      value: "−6.50",
      color: "text-[#c34b45]",
    },
    {
      label: "Swap Short",
      description: "سواب البيع",
      value: "+2.00",
      color: "text-[#14876b]",
    },
    {
      label: "3-Days Swap",
      description: "التبييت الثلاثي",
      value: "Wednesday",
      color: "text-amber-700",
    },
  ];

  return (
    <Panel
      title="كيف تظهر بيانات السواب داخل مواصفات العقد؟"
      subtitle="محاكاة توضيحية لنافذة Specification في ميتاتريدر"
      icon={<Monitor size={24} />}
      footer={
        <>
          هذه محاكاة تعليمية وليست لقطة شاشة
          فعلية لمنصة تداول أو معدلات وسيط.
          قد تختلف أسماء الحقول وطريقة عرضها
          بحسب إصدار المنصة.
        </>
      }
    >
      <div className="bg-[#f3f7fb] p-3 sm:p-6">
        <div
          dir="ltr"
          className="mx-auto w-full max-w-[760px] overflow-hidden rounded-xl border border-[#cbd5e1] bg-white shadow-sm"
        >
          {/* Window Header */}

          <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#e6edf5] px-3.5 py-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-2">
              <Monitor
                size={17}
                className="shrink-0 text-[#176ac8]"
              />

              <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                EURUSD — Specification
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#c34b45]" />
            </div>
          </div>

          {/* Specification Rows */}

          {specifications.map((item, index) => (
            <div
              key={item.label}
              className={`grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-center gap-3 border-b border-slate-100 px-3.5 py-2.5 sm:px-5 sm:py-3 ${
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f8fafc]"
              }`}
            >
              <div className="min-w-0 text-left">
                <div className="text-[12px] font-bold leading-5 text-[#102747] sm:text-[14px]">
                  {item.label}
                </div>

                <div
                  dir="rtl"
                  className="mt-0.5 text-left text-[10px] leading-5 text-slate-500 sm:text-[12px]"
                >
                  {item.description}
                </div>
              </div>

              <div
                className={`min-w-0 break-words text-right text-[13px] font-black leading-6 tabular-nums sm:text-[16px] ${item.color}`}
              >
                {item.value}
              </div>
            </div>
          ))}

          {/* Window Footer */}

          <div className="flex items-center justify-end bg-[#edf3f9] px-3.5 py-3 sm:px-4">
            <span className="inline-flex min-h-[32px] min-w-[75px] items-center justify-center rounded-md border border-[#b8c9dd] bg-white px-5 text-[11px] font-bold text-[#102747] sm:text-[12px]">
              OK
            </span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   METATRADER STEPS
========================================================= */

function MetaTraderSteps() {
  const steps = [
    {
      title: "افتح نافذة أسعار السوق",

      description:
        "انتقل إلى Market Watch داخل منصة MT4 أو MT5 على الكمبيوتر.",
    },
    {
      title: "اختر زوج العملات",

      description:
        "اضغط بزر الفأرة الأيمن على زوج العملات الذي ترغب في معرفة تكاليفه.",
    },
    {
      title: "افتح مواصفات العقد",

      description:
        "اختر Specification للاطلاع على خصائص الأداة المالية.",
    },
    {
      title: "تحقق من نوع السواب وقيمته",

      description:
        "راجع Swap Long وSwap Short وطريقة الاحتساب ويوم السواب الثلاثي إن كان معروضاً.",
    },
  ];

  return (
    <Panel
      title="خطوات معرفة رسوم التبييت قبل فتح الصفقة"
      icon={<Monitor size={24} />}
    >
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
                {step.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ISLAMIC VS REGULAR ACCOUNT
========================================================= */

function IslamicAccountComparison() {
  return (
    <Panel
      title="الفرق بين حساب الفوركس التقليدي والحساب الإسلامي"
      icon={<Scale size={25} />}
      footer={
        <>
          تختلف شروط الحساب الإسلامي من
          وسيط إلى آخر. الجدول يوضح الفروق
          العامة ولا يضمن توفر إعفاء دائم
          أو شامل لجميع أدوات التداول.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "عنصر المقارنة",
          "الحساب التقليدي",
          "الحساب الإسلامي",
        ]}
        rows={[
          {
            label: "رسوم التبييت",
            values: [
              "تطبق وفق معدل السواب",
              <span
                key="free"
                className="font-bold text-[#14876b]"
              >
                إعفاء وفق شروط الحساب
              </span>,
            ],
          },
          {
            label: "السواب الإيجابي",
            values: [
              "قد يضاف إلى الحساب",
              "لا يضاف عادة على الصفقات المعفاة",
            ],
          },
          {
            label: "السبريد",
            values: [
              "حسب نوع الحساب",
              "حسب نوع الحساب وشروط الوسيط",
            ],
          },
          {
            label: "عمولة التداول",
            values: [
              "قد تطبق",
              "قد تطبق",
            ],
          },
          {
            label: "الرسوم الإدارية",
            values: [
              "حسب سياسة الوسيط",
              "قد تحل محل رسوم التبييت",
            ],
          },
          {
            label: "مدة الإعفاء",
            values: [
              "لا يوجد إعفاء بالضرورة",
              "قد تكون محددة أو ممتدة وفق الشروط",
            ],
          },
          {
            label: "الأدوات المشمولة",
            values: [
              "وفق مواصفات كل عقد",
              "تختلف بحسب سياسة الإعفاء",
            ],
          },
          {
            label: "الأهلية",
            values: [
              "شروط فتح الحساب المعتادة",
              "قد تعتمد على الدولة أو طلب العميل",
            ],
          },
        ]}
      />
    </Panel>
  );
}

/* =========================================================
   ISLAMIC ACCOUNT COST EXAMPLE
========================================================= */

function IslamicAccountCostExample() {
  const accounts = [
    {
      name: "حساب تقليدي",

      cost: "$195",

      note:
        "30 وحدة تبييت × 6.50 دولار",

      color: "text-[#c34b45]",

      background:
        "border-red-200 bg-red-50",
    },
    {
      name: "حساب إسلامي مع إعفاء كامل",

      cost: "$0",

      note:
        "دون رسوم تبييت أو رسوم بديلة في هذا المثال",

      color: "text-[#14876b]",

      background:
        "border-emerald-200 bg-emerald-50",
    },
    {
      name: "حساب إسلامي برسوم إدارية",

      cost: "$75",

      note:
        "30 وحدة × 2.50 دولار رسوماً إدارية",

      color: "text-amber-700",

      background:
        "border-amber-200 bg-amber-50",
    },
  ];

  return (
    <Panel
      title="كم يمكن أن تختلف تكلفة الاحتفاظ بالصفقة؟"
      subtitle="مقارنة افتراضية بين ثلاثة نماذج للحسابات"
      icon={<Wallet size={25} />}
      footer={
        <>
          جميع المبالغ افتراضية ولا تخص
          شركة بعينها. المقارنة تخص تكلفة
          الاحتفاظ بالصفقة فقط ولا تشمل
          السبريد أو العمولات أو تكاليف
          التنفيذ الأخرى.
        </>
      }
    >
      <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-3 sm:gap-3 sm:p-4">
        {accounts.map((account) => (
          <div
            key={account.name}
            className={`flex min-w-0 flex-col rounded-xl border p-3.5 sm:p-4 ${account.background}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 sm:flex-col sm:items-center sm:text-center">
              <div className="min-w-0 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {account.name}
              </div>

              <div
                dir="ltr"
                className={`shrink-0 text-[30px] font-black sm:mt-2 sm:text-[36px] ${account.color}`}
              >
                {account.cost}
              </div>
            </div>

            <div className="mt-auto pt-2 text-[11px] leading-6 text-slate-600 sm:text-center sm:text-[12px]">
              {account.note}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER LOGO
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="flex h-[85px] w-full min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white px-1 sm:h-[100px] sm:px-2">
      {broker.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={broker.logo}
          alt={`${broker.displayNameEn} logo`}
          loading="lazy"
          decoding="async"
          className="block h-full w-full max-w-[235px] object-contain"
        />
      ) : (
        <span
          dir="ltr"
          className="text-center text-[19px] font-black text-[#102747]"
        >
          {broker.displayNameEn}
        </span>
      )}
    </div>
  );
}

/* =========================================================
   COMMERCIAL PLACEMENT
   ISLAMIC ACCOUNT BROKERS
========================================================= */

function IslamicAccountBrokers({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (brokers.length === 0) {
    return null;
  }

  return (
    <Panel
      title="شركات تداول توفر خيارات الحساب الإسلامي"
      subtitle="شركات مختارة من دليل بروكر العرب لتقييم الوسطاء"
      icon={<ShieldCheck size={26} />}
    >
      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f3f7fb] p-3 md:grid-cols-2 md:p-4">
        {brokers.map((broker) => (
          <div
            key={broker.id}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="w-[51%] min-w-0 shrink-0">
                <BrokerLogo
                  broker={broker}
                />
              </div>

              <div className="min-w-0 flex-1 text-center">
                <div
                  dir="ltr"
                  className="break-words text-[15px] font-black leading-6 text-[#102747] sm:text-[17px]"
                >
                  {broker.displayNameEn}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                  تقييم بروكر العرب
                </div>

                <div className="mt-2 flex items-center justify-center gap-1.5">
                  <Star
                    size={20}
                    className="shrink-0 fill-[#e5aa37] text-[#e5aa37]"
                  />

                  <span
                    dir="ltr"
                    className="text-[27px] font-black leading-none text-[#102747] sm:text-[30px]"
                  >
                    {formatRating(
                      broker.rating
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-center gap-1.5 rounded-lg border border-emerald-100 bg-emerald-50 px-2.5 py-2 text-center text-[11px] font-black leading-5 text-[#14876b] sm:text-[12px]">
              <CheckCircle2
                size={16}
                className="shrink-0"
              />

              خيار الإعفاء وفق الشروط
            </div>

            <div className="mt-3 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {broker.description}
            </div>

            <div className="mt-auto pt-3">
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={`/brokers/${broker.slug}`}
                  className="!flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#cbdcec] px-2 py-2 text-center text-[11px] font-black leading-5 !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[12px]"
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
                    className="!flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 py-2 text-center text-[11px] font-black leading-5 !text-white !no-underline transition hover:bg-[#10735b] sm:text-[12px]"
                  >
                    فتح حساب

                    <ExternalLink
                      size={13}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-[44px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
                    الرابط غير متاح
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-3 sm:p-4">
        <div className="flex items-start gap-2">
          <Info
            size={16}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            عرض تجاري لشركات مختارة، وقد يحصل
            بروكر العرب على مقابل من روابط الإحالة.
            التقييمات المعروضة هي التقييمات العامة
            للشركات وليست ترتيباً خاصاً بالحسابات
            الإسلامية. قد يفتح رابط التسجيل حساباً
            تقليدياً أولاً، لذلك يجب التأكد من تفعيل
            الإعفاء قبل التداول. تختلف الأهلية والرسوم
            والأدوات المشمولة وفق بلد الإقامة والكيان
            القانوني ونوع الحساب.
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   COUNTRY LINKS
========================================================= */

function RegionalBrokerLinks() {
  const countries = [
    {
      name: "السعودية",
      code: "SA",
      flag: "https://flagcdn.com/w160/sa.png",
      href: LINKS.saudiArabia,
    },
    {
      name: "الإمارات",
      code: "AE",
      flag: "https://flagcdn.com/w160/ae.png",
      href: LINKS.uae,
    },
    {
      name: "قطر",
      code: "QA",
      flag: "https://flagcdn.com/w160/qa.png",
      href: LINKS.qatar,
    },
    {
      name: "مصر",
      code: "EG",
      flag: "https://flagcdn.com/w160/eg.png",
      href: LINKS.egypt,
    },
  ];

  return (
    <Panel
      title="قارن شركات التداول المتاحة في بلدك"
      subtitle="راجع الحسابات الإسلامية والتراخيص وشروط التداول حسب الدولة"
      icon={<Landmark size={24} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:grid-cols-4 sm:gap-3 sm:p-4">
        {countries.map((country) => (
          <Link
            key={country.code}
            href={country.href}
            className="group flex min-w-0 flex-col items-center justify-center gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] px-3 py-4 !no-underline transition hover:border-[#176ac8] hover:bg-blue-50 sm:gap-3 sm:py-5"
          >
            <div className="flex h-[38px] w-[60px] shrink-0 items-center justify-center sm:h-[44px] sm:w-[70px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={country.flag}
                alt={`علم ${country.name}`}
                width={70}
                height={44}
                loading="lazy"
                decoding="async"
                className="!m-0 block h-full w-full object-contain"
              />
            </div>

            <span className="text-center text-[13px] font-black leading-6 text-[#102747] transition group-hover:text-[#176ac8] sm:text-[15px]">
              {country.name}
            </span>
          </Link>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   SWAP COST REDUCTION CHECKLIST
========================================================= */

function SwapCostChecklist() {
  const items = [
    {
      icon: Calculator,
      title: "احسب تكلفة الاحتفاظ مقدماً",
      description:
        "اضرب معدل السواب في قيمة النقطة ووحدات التبييت المتوقعة.",
    },
    {
      icon: CalendarDays,
      title: "راجع أيام التبييت المضاعف",
      description:
        "تحقق من يوم السواب الثلاثي وأي تغييرات مرتبطة بالعطلات.",
    },
    {
      icon: Scale,
      title: "قارن معدلات الشراء والبيع",
      description:
        "قد تختلف تكلفة الصفقة نفسها بين الوسطاء وأنواع الحسابات.",
    },
    {
      icon: ShieldCheck,
      title: "تحقق من أهلية الحساب الإسلامي",
      description:
        "راجع الإعفاء والأدوات المشمولة والمدة والرسوم الإدارية.",
    },
    {
      icon: Wallet,
      title: "احسب التكلفة الإجمالية",
      description:
        "لا تعتمد على رسوم التبييت فقط، بل راجع السبريد والعمولة والتمويل.",
    },
    {
      icon: Layers3,
      title: "انتبه إلى حجم الصفقة",
      description:
        "ارتفاع الحجم يزيد عادة تكلفة التبييت عند ثبات بقية العوامل.",
    },
  ];

  return (
    <Panel
      title="6 خطوات لمراجعة وتقليل تكاليف التبييت"
      icon={<CheckCircle2 size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon
                    size={21}
                    className="sm:h-6 sm:w-6"
                  />
                </div>

                <div className="min-w-0 flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px] sm:leading-6">
                  {item.title}
                </div>
              </div>

              <div className="mt-2.5 text-[11px] leading-6 text-slate-600 sm:mt-3 sm:text-[13px] sm:leading-7">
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
   SECOND COMMERCIAL PLACEMENT
   ACCOUNT COMPARISON CTA
========================================================= */

function CompareAccountsCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-gradient-to-l from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-16 sm:w-16">
            <Scale
              size={30}
              className="text-[#e8bd64] sm:h-10 sm:w-10"
            />
          </div>

          <div className="min-w-0">
            <div className="text-[16px] font-black leading-7 !text-white sm:text-[21px] sm:leading-9">
              قارن حسابات شركات التداول
              قبل فتح حسابك
            </div>

            <div className="mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
              استكشف أنواع الحسابات والسبريد
              والعمولات والحد الأدنى للإيداع
              وخصائص الحسابات الإسلامية لدى
              شركات الوساطة المدرجة في بروكر العرب.
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Link
            href={LINKS.compareAccounts}
            className="!flex min-h-[45px] min-w-0 items-center justify-center gap-2 rounded-lg bg-[#e8bd64] px-3 py-3 text-center text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f1ce83] sm:text-[13px]"
          >
            <Scale
              size={18}
              className="shrink-0"
            />

            مقارنة حسابات التداول

            <ArrowLeft
              size={16}
              className="shrink-0"
            />
          </Link>

          <Link
            href={LINKS.lowestSpread}
            className="!flex min-h-[45px] min-w-0 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-3 py-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-white/20 sm:text-[13px]"
          >
            <BarChart3
              size={18}
              className="shrink-0"
            />

            أقل شركات التداول سبريد

            <ArrowLeft
              size={16}
              className="shrink-0"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title:
        "كيف تختار أفضل وسيط فوركس؟",

      href: LINKS.chooseBroker,

      icon: ShieldCheck,
    },
    {
      title:
        "مخاطر التداول بالرافعة المالية العالية",

      href: LINKS.leverageRisk,

      icon: AlertTriangle,
    },
    {
      title:
        "كم تحتاج من المال لبدء تداول الفوركس؟",

      href: LINKS.startingCapital,

      icon: Wallet,
    },
    {
      title:
        "أسعار الفائدة للبنوك المركزية",

      href: LINKS.interestRates,

      icon: Landmark,
    },
  ];

  return (
    <Panel
      title="أدلة وأدوات تساعدك على فهم تكاليف التداول"
      icon={<Layers3 size={24} />}
    >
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
    </Panel>
  );
}

/* =========================================================
   TECHNICAL REFERENCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name: "MetaTrader 5 — مواصفات أدوات التداول",

      description:
        "شرح أنواع احتساب السواب وخصائص الأدوات المالية.",

      url:
        "https://www.metatrader5.com/en/terminal/help/trading/market_watch",
    },
    {
      name: "Exness — شرح رسوم المبادلة",

      description:
        "شرح طريقة حساب السواب والتبييت الثلاثي ومواعيد الاحتساب وفق مواصفات الوسيط.",

      url:
        "https://get.exness.help/hc/en-us/articles/360014709151-About-swap",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info
          size={19}
          className="text-[#176ac8]"
        />

        مراجع فنية
      </div>

      <div className="space-y-3">
        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-start gap-2 !no-underline"
          >
            <ExternalLink
              size={15}
              className="mt-1 shrink-0 text-[#176ac8]"
            />

            <div className="min-w-0">
              <div className="text-[12px] font-black leading-6 text-[#176ac8]">
                {source.name}
              </div>

              <div className="text-[11px] leading-6 text-slate-600">
                {source.description}
              </div>
            </div>
          </a>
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
      "ما هي رسوم تبييت صفقات الفوركس؟",

    answer:
      "رسوم التبييت أو السواب هي مبالغ تمويل تضاف إلى حساب التداول أو تخصم منه عندما تبقى صفقة الفوركس مفتوحة بعد موعد الترحيل اليومي لدى الوسيط. وتختلف قيمتها حسب زوج العملات واتجاه الصفقة وحجمها ونوع الحساب.",
  },
  {
    question:
      "كيف أحسب رسوم التبييت في الفوركس؟",

    answer:
      "إذا كان معدل السواب معروضاً بالنقاط Pips، يتم ضرب المعدل في قيمة النقطة لحجم الصفقة وفي عدد وحدات التبييت. أما إذا كان المعدل معروضاً بوحدة Points أو بمبلغ نقدي أو بنسبة مئوية، فيجب استخدام طريقة الحساب المحددة في مواصفات العقد.",
  },
  {
    question:
      "لماذا تكون رسوم التبييت ثلاثة أضعاف يوم الأربعاء؟",

    answer:
      "تطبق العديد من شركات الفوركس السواب الثلاثي يوم الأربعاء لتغطية أيام التمويل المرتبطة بتسوية الصفقات وعطلة نهاية الأسبوع، خصوصاً في أزواج العملات التي تتبع تسوية T+2. وقد يختلف اليوم أو المضاعف حسب الأداة والوسيط والعطلات الرسمية.",
  },
  {
    question:
      "هل يتم خصم رسوم التبييت إذا أغلقت الصفقة في اليوم نفسه؟",

    answer:
      "عادة لا تطبق رسوم السواب التقليدية إذا تم إغلاق الصفقة قبل موعد التبييت اليومي. لكن العبرة بموعد الترحيل المحدد لدى الوسيط وليس بانتهاء اليوم وفق التوقيت المحلي للمتداول.",
  },
  {
    question:
      "هل الحساب الإسلامي يلغي جميع رسوم التداول؟",

    answer:
      "لا. الحساب الإسلامي يهدف إلى الإعفاء من السواب التقليدي وفق شروط محددة، لكنه قد يظل خاضعاً للسبريد وعمولات التداول ورسوم إدارية أو رسوم احتفاظ بديلة. يجب مراجعة الأدوات المشمولة ومدة الإعفاء وشروط الأهلية.",
  },
  {
    question:
      "هل يمكن أن تكون رسوم السواب موجبة للشراء أو البيع؟",

    answer:
      "نعم، قد يكون معدل السواب إيجابياً في اتجاه معين فتضاف قيمة التمويل إلى الحساب. وقد يكون سالباً في الاتجاهين بسبب ظروف التمويل وتسعير الوسيط. لا يمكن تحديد قيمة السواب الفعلية من فرق أسعار الفائدة الرسمية وحده.",
  },
  {
    question:
      "أين أجد رسوم التبييت على منصتي MT4 وMT5؟",

    answer:
      "يمكن الاطلاع على مواصفات الأداة المالية من نافذة Market Watch ثم Specification على الكمبيوتر. راجع Swap Long لصفقات الشراء وSwap Short لصفقات البيع وطريقة احتساب السواب وجدول المضاعفات إن كان معروضاً، ويمكن الرجوع إلى جدول الرسوم لدى الوسيط للتأكيد.",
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

export default async function ForexSwapFeesPage() {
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
            لا تقتصر تكاليف تداول الفوركس
            على السبريد وعمولات فتح وإغلاق
            الصفقات، بل توجد تكلفة إضافية
            قد يواجهها المتداول عند الاحتفاظ
            بصفقاته مفتوحة بعد موعد التبييت
            اليومي، وتعرف باسم رسوم التبييت
            أو السواب Swap.
          </Paragraph>

          <Paragraph>
            قد تبدو هذه الرسوم منخفضة عند
            النظر إلى تكلفة ليلة واحدة،
            لكنها يمكن أن تستهلك جزءاً
            كبيراً من أرباح الصفقة عندما
            تستمر لأسابيع أو أشهر، خصوصاً
            عند التداول بأحجام كبيرة.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نشرح{" "}
            <Strong>
              رسوم تبييت صفقات الفوركس
              وكيفية حسابها
            </Strong>
            ، والفرق بين السواب الإيجابي
            والسلبي، وأسباب التبييت الثلاثي،
            وكيف يمكن للمتداولين في الدول
            العربية الاستفادة من الحسابات
            الإسلامية كبديل عن الحسابات
            التقليدية التي تفرض رسوم السواب،
            وفق شروط كل وسيط.
          </Paragraph>
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="what-is-forex-swap"
        eyebrow="تكاليف تداول الفوركس"
        title="ما هي رسوم تبييت صفقات الفوركس (Swap)؟"
      >
        <Paragraph>
          رسوم التبييت هي مبالغ التمويل
          التي قد تضاف إلى حساب التداول
          أو تخصم منه عندما تبقى صفقة
          الفوركس مفتوحة بعد موعد الترحيل
          اليومي الذي يحدده الوسيط.
        </Paragraph>

        <Paragraph>
          وتعرف هذه الرسوم بعدة أسماء،
          منها Swap وRollover وOvernight
          Financing. وقد تختلف آلية احتسابها
          بين الفوركس وعقود الفروقات على
          الأسهم والمؤشرات والسلع.
        </Paragraph>

        <SwapTimeline />

        <SubHeading>
          هل يجب أن تبقى الصفقة مفتوحة لمدة 24 ساعة؟
        </SubHeading>

        <Paragraph>
          لا يشترط مرور 24 ساعة كاملة
          حتى يتم احتساب رسوم التبييت.
          فقد يفتح المتداول صفقة قبل
          موعد التبييت بدقائق، ثم يحتفظ
          بها بعد تجاوز ذلك الموعد،
          فتطبق عليها رسوم التمويل وفق
          جدول الوسيط.
        </Paragraph>

        <Paragraph>
          وفي المقابل، يمكن الاحتفاظ
          بصفقة لساعات عديدة دون رسوم
          تبييت تقليدية إذا تم إغلاقها
          قبل الموعد المحدد للترحيل.
        </Paragraph>

        <Note title="رسوم التبييت تختلف عن السبريد والعمولة">
          السبريد يمثل الفرق بين سعري
          الشراء والبيع، والعمولة تكلفة
          منفصلة قد تطبق عند التنفيذ،
          بينما يرتبط السواب بالاحتفاظ
          بالصفقة بعد موعد التبييت.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="why-swap-is-charged"
        eyebrow="أسباب رسوم التمويل"
        title="لماذا تفرض شركات الفوركس رسوم التبييت؟"
      >
        <Paragraph>
          يعتمد تداول الفوركس على شراء
          عملة مقابل بيع عملة أخرى.
          وعند الاحتفاظ بالمركز المالي
          لفترة تتجاوز موعد التسوية أو
          الترحيل اليومي، تنشأ تكاليف
          تمويل مرتبطة بالعملتين وظروف
          سوق النقد.
        </Paragraph>

        <Paragraph>
          ويتأثر السواب بفارق أسعار
          الفائدة بين العملتين، وتكاليف
          التمويل الفعلية، وظروف السيولة،
          وطريقة تسعير الوسيط وهوامش
          الرسوم التي يطبقها.
        </Paragraph>

        <div className="!my-5 grid grid-cols-2 items-stretch gap-2.5 sm:gap-3">
          {[
            {
              icon: Landmark,

              title: "فروق أسعار الفائدة",

              text:
                "اختلاف تكاليف التمويل والعوائد بين العملات.",
            },
            {
              icon: Wallet,

              title: "حجم الصفقة",

              text:
                "زيادة حجم المركز ترفع عادة مبلغ السواب.",
            },
            {
              icon: ArrowLeftRight,

              title: "اتجاه الصفقة",

              text:
                "يختلف معدل السواب بين الشراء والبيع.",
            },
            {
              icon: Scale,

              title: "تسعير الوسيط",

              text:
                "قد تختلف معدلات التمويل والرسوم بين الشركات.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
              >
                <Icon
                  size={25}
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

        <Paragraph>
          يمكن أن تؤثر قرارات البنوك
          المركزية المتعلقة برفع أو خفض
          الفائدة على تكاليف التمويل
          ومعدلات السواب بمرور الوقت.
          ويمكن متابعة هذه القرارات من
          خلال صفحة{" "}
          <InternalLink href={LINKS.interestRates}>
            أسعار الفائدة للبنوك المركزية
          </InternalLink>{" "}
          على بروكر العرب.
        </Paragraph>

        <Paragraph>
          مع ذلك، لا يمكن حساب السواب
          الفعلي بمجرد طرح سعر الفائدة
          الرسمي لعملة من سعر الفائدة
          لعملة أخرى، لأن الوسيط قد
          يعتمد على أسعار التمويل السوقية
          ويضيف تكاليف أخرى.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="positive-negative-swap"
        eyebrow="أنواع السواب"
        title="الفرق بين السواب الإيجابي والسلبي وصفقات الشراء والبيع"
      >
        <Paragraph>
          ليست جميع رسوم التبييت مبالغ
          تخصم من الحساب بالضرورة.
          ففي بعض الحالات قد يكون معدل
          السواب إيجابياً، مما يؤدي إلى
          إضافة قيمة التمويل إلى الحساب
          بدلاً من خصمها.
        </Paragraph>

        <SwapTypesComparison />

        <SubHeading>
          ما الفرق بين Swap Long وSwap Short؟
        </SubHeading>

        <Paragraph>
          يشير Swap Long إلى معدل السواب
          المطبق على صفقات شراء زوج العملات،
          بينما يشير Swap Short إلى المعدل
          المطبق على صفقات البيع.
          وقد يختلف المعدلان بصورة كبيرة
          للزوج نفسه.
        </Paragraph>

        <SwapDirectionTable />

        <Paragraph>
          فعلى سبيل المثال، قد يكون
          الاحتفاظ بصفقة شراء EUR/USD
          مرتبطاً بسواب سلبي، بينما تكون
          صفقة البيع خاضعة لسواب إيجابي
          لدى وسيط معين وفي فترة محددة.
          وقد يفرض وسيط آخر معدلاً سالباً
          على الاتجاهين.
        </Paragraph>

        <WarningBox title="السواب الإيجابي لا يضمن ربح الصفقة">
          قد تكون قيمة التمويل الإيجابي
          صغيرة مقارنة بالخسائر الناتجة
          عن تحرك سعر زوج العملات.
          كما يمكن أن تتغير معدلات السواب
          أثناء بقاء الصفقة مفتوحة.
        </WarningBox>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="swap-time-triple-swap"
        eyebrow="موعد احتساب الرسوم"
        title="متى يتم احتساب رسوم التبييت وما هو السواب الثلاثي؟"
      >
        <Paragraph>
          تحتسب العديد من شركات الفوركس
          رسوم التبييت بالقرب من الساعة
          الخامسة مساءً بتوقيت نيويورك،
          أي نحو الساعة 21:00 أو 22:00
          بالتوقيت العالمي UTC، بحسب
          تطبيق التوقيت الصيفي.
        </Paragraph>

        <Paragraph>
          لكن الموعد ليس موحداً لجميع
          الوسطاء، وقد يختلف باختلاف
          الأداة المالية وتوقيت خادم
          التداول وسياسة التمويل.
        </Paragraph>

        <SubHeading>
          لماذا يتم احتساب السواب ثلاث مرات يوم الأربعاء؟
        </SubHeading>

        <Paragraph>
          تتبع العديد من أزواج الفوركس
          نظام تسوية T+2، أي يومي عمل
          بعد تاريخ المعاملة. وعند ترحيل
          مركز خاضع لهذا النظام يوم
          الأربعاء، قد ينتقل تاريخ التسوية
          من الجمعة إلى الاثنين بسبب
          عطلة نهاية الأسبوع.
        </Paragraph>

        <Paragraph>
          ولهذا تطبق شركات كثيرة ثلاثة
          أضعاف معدل السواب في موعد
          التبييت المحدد يوم الأربعاء،
          وهو ما يعرف باسم Triple Swap.
        </Paragraph>

        <TripleSwapChart />

        <Paragraph>
          إذا كانت تكلفة التبييت العادي
          6.50 دولار، فإن تكلفة التبييت
          الثلاثي تكون 19.50 دولار عند
          ثبات المعدل.
        </Paragraph>

        <Note title="هل السواب الثلاثي دائماً يوم الأربعاء؟">
          لا. الأربعاء هو اليوم الشائع
          لكثير من أزواج الفوركس، لكن
          قد تستخدم أدوات أخرى يوم
          الخميس أو الجمعة أو جداول
          مختلفة. وقد تؤدي العطلات
          المصرفية إلى تغيير المضاعفات.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="how-to-calculate-swap"
        eyebrow="أمثلة حسابية عملية"
        title="كيفية حساب رسوم تبييت صفقات الفوركس"
      >
        <Paragraph>
          تعتمد طريقة حساب السواب على
          وحدة القياس التي يستخدمها
          الوسيط. فقد يعرض معدل التمويل
          بوحدة Pip أو Point، أو بمبلغ
          نقدي لكل لوت، أو بنسبة مئوية
          سنوية من قيمة المركز.
        </Paragraph>

        <SubHeading>
          المثال الأول: حساب السواب بوحدة Pip
        </SubHeading>

        <Paragraph>
          نفترض فتح صفقة EUR/USD بحجم
          لوت قياسي واحد، أي 100,000 وحدة،
          على حساب بالدولار الأمريكي.
          وتبلغ قيمة Pip الواحدة في
          هذا المثال 10 دولارات، بينما
          يبلغ معدل السواب الافتراضي
          للصفقة سالب 0.65 Pip.
        </Paragraph>

        <SwapFormula />

        <Paragraph>
          في هذه الحالة، تخصم رسوم
          تبييت قدرها 6.50 دولار لكل
          وحدة تبييت، وترتفع إلى 19.50
          دولار في يوم السواب الثلاثي.
        </Paragraph>

        <SubHeading>
          المثال الثاني: حساب السواب بوحدة Point
        </SubHeading>

        <Paragraph>
          تعرض منصات ميتاتريدر كثيراً من
          معدلات السواب بوحدة Points.
          وفي زوج EUR/USD المسعر بخمس
          خانات عشرية، يعادل حجم Point
          الواحدة 0.00001، بينما يعادل
          حجم Pip الواحدة 0.0001.
        </Paragraph>

        <Paragraph>
          لذلك، تبلغ قيمة Point الواحدة
          دولاراً واحداً للوت القياسي
          في هذا المثال، بدلاً من عشرة
          دولارات لقيمة Pip.
        </Paragraph>

        <PipPointComparison />

        <Paragraph>
          ومن ثم، فإن معدل سواب سالب
          6.5 Points يعادل معدل سالب
          0.65 Pip، وتكون التكلفة في
          الحالتين 6.50 دولار.
        </Paragraph>

        <WarningBox title="انتبه إلى وحدة السواب قبل إجراء الحساب">
          إذا ضربت معدل سالب 6.5 Points
          في قيمة Pip البالغة عشرة
          دولارات بدلاً من قيمة Point،
          فسوف تظهر تكلفة خاطئة تبلغ
          65 دولاراً، أي عشرة أضعاف
          التكلفة الفعلية المفترضة.
        </WarningBox>

        <SubHeading>
          المثال الثالث: تأثير حجم الصفقة على السواب
        </SubHeading>

        <Paragraph>
          تتغير قيمة السواب بصورة تناسبية
          مع حجم الصفقة عندما يبقى معدل
          التمويل ومواصفات العقد ثابتين.
          ويبين الجدول التالي الفرق
          بين أحجام اللوت المختلفة.
        </Paragraph>

        <SwapPositionSizeTable />

        <SubHeading>
          ماذا إذا كانت عملة الحساب مختلفة؟
        </SubHeading>

        <Paragraph>
          عند تداول زوج EUR/JPY مثلاً،
          تكون قيمة النقطة المحسوبة
          وفق حجم العقد مقومة بالين
          الياباني، بينما قد يكون حساب
          المتداول بالدولار الأمريكي.
          وعندها يجب تحويل قيمة التمويل
          إلى عملة الحساب وفق سعر
          التحويل المعتمد لدى الوسيط.
        </Paragraph>

        <Paragraph>
          وإذا كانت طريقة السواب تعتمد
          مبلغاً نقدياً لكل لوت أو نسبة
          تمويل سنوية، فلا تستخدم معادلة
          النقاط مباشرة. يجب الرجوع إلى
          نوع السواب وأساس الاحتساب
          وعدد الأيام المعتمد لدى الشركة.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="swap-impact-on-profits"
        eyebrow="التكلفة الفعلية للصفقة"
        title="كيف تؤثر رسوم التبييت على أرباح التداول طويلة الأجل؟"
      >
        <Paragraph>
          قد تكون رسوم التبييت محدودة
          مقارنة بحركة الأسعار خلال
          يوم واحد، لكنها تصبح أكثر
          أهمية لدى متداولي السوينغ
          والمتداولين الذين يحتفظون
          بالمراكز لأسابيع أو أشهر.
        </Paragraph>

        <SwapAccumulationChart />

        <Paragraph>
          في المثال السابق، ترتفع تكلفة
          التمويل من 6.50 دولار لوحدة
          تبييت واحدة إلى 195 دولاراً
          عند احتساب 30 وحدة تبييت،
          بافتراض ثبات معدل السواب.
        </Paragraph>

        <SubHeading>
          هل يمكن أن تكون الصفقة رابحة سعرياً لكنها خاسرة فعلياً؟
        </SubHeading>

        <Paragraph>
          نعم. يمكن أن يتحرك السوق
          لمصلحة الصفقة، لكن تكون
          الأرباح الناتجة عن حركة السعر
          أقل من مجموع السبريد والعمولات
          ورسوم التمويل، مما يجعل النتيجة
          الصافية أقل من المتوقع أو سالبة.
        </Paragraph>

        <NetProfitComparison />

        <Paragraph>
          يوضح المثال كيف يمكن أن
          تنخفض أرباح صفقة من 200
          دولار قبل التكاليف إلى 92
          دولاراً بعد خصم الرسوم.
          لهذا السبب، يجب تقييم تكلفة
          الصفقة بناءً على حجمها ومدة
          الاحتفاظ المتوقعة، وليس بناءً
          على السبريد وحده.
        </Paragraph>

        <Paragraph>
          وتزداد أهمية هذه التكاليف عند
          استخدام أحجام صفقات مرتفعة
          مقارنة برأس المال، وهو ما
          نوضحه بالتفصيل في دليل{" "}
          <InternalLink href={LINKS.leverageRisk}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="swap-mt4-mt5"
        eyebrow="منصات التداول"
        title="كيفية معرفة رسوم التبييت على منصتي MT4 وMT5"
      >
        <Paragraph>
          يمكن للمتداول معرفة معدل السواب
          الخاص بكل زوج عملات من مواصفات
          العقد داخل منصة ميتاتريدر،
          دون الحاجة إلى فتح الصفقة
          أو الانتظار حتى يتم خصم الرسوم.
        </Paragraph>

        <MetaTraderSteps />

        <MetaTraderSwapExample />

        <SubHeading>
          كيف تعرف رسوم التبييت التي تم احتسابها بالفعل؟
        </SubHeading>

        <Paragraph>
          يمكن مراجعة خانة Swap ضمن
          بيانات الصفقات المفتوحة أو
          سجل عمليات التداول، بحسب
          المنصة وطريقة تسجيل الوسيط
          لرسوم التمويل.
        </Paragraph>

        <Paragraph>
          وفي نسخة الموبايل، يمكن
          الاطلاع على خصائص الأداة
          المالية من قائمة الأسعار
          واختيار التفاصيل أو المواصفات،
          مع اختلاف أسماء الخيارات
          حسب نظام التشغيل والإصدار.
        </Paragraph>

        <Note title="راجع المعدلات بصورة دورية">
          قد تتغير معدلات السواب نتيجة
          ظروف التمويل أو تحديث شروط
          الوسيط، لذلك لا تفترض أن
          المعدل الظاهر عند فتح الصفقة
          سيبقى ثابتاً طوال فترة الاحتفاظ.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="islamic-swap-free-accounts"
        eyebrow="الحسابات الإسلامية"
        title="الحساب الإسلامي كبديل عن رسوم تبييت صفقات الفوركس"
      >
        <Paragraph>
          توفر العديد من شركات الفوركس
          التي تخدم المتداولين في السعودية
          والإمارات والكويت وقطر والأردن
          ومصر وغيرها من الدول العربية
          خيارات حسابات تعرف باسم
          الحسابات الإسلامية أو الحسابات
          الخالية من رسوم التبييت Swap-Free.
        </Paragraph>

        <Paragraph>
          تهدف هذه الحسابات إلى إعفاء
          الصفقات المؤهلة من السواب
          التقليدي المرتبط بالاحتفاظ
          بالمراكز بعد موعد التبييت،
          سواء كان السواب إيجابياً
          أو سلبياً، وفق سياسة الشركة.
        </Paragraph>

        <IslamicAccountComparison />

        <SubHeading>
          هل الحساب الإسلامي مجاني بالكامل؟
        </SubHeading>

        <Paragraph>
          لا يعني اختيار الحساب الإسلامي
          بالضرورة إلغاء جميع تكاليف
          التداول. فقد تستمر عمولات فتح
          وإغلاق الصفقات والسبريد، كما
          قد تفرض بعض الشركات رسوماً
          إدارية أو رسوم احتفاظ بديلة،
          أو تطبق الإعفاء لفترة محددة
          وعلى أدوات مالية معينة فقط.
        </Paragraph>

        <IslamicAccountCostExample />

        <Paragraph>
          لذلك، يجب التأكد من نوع
          الحساب وشروط الإعفاء ومدته
          قبل فتح الصفقة، خصوصاً إذا
          كنت تخطط للاحتفاظ بمراكز
          الفوركس لفترات طويلة.
        </Paragraph>

        <SubHeading>
          شركات فوركس توفر خيارات الحساب الإسلامي
        </SubHeading>

        <Paragraph>
          تتضمن قائمة الشركات المدرجة
          في بروكر العرب عدداً من الوسطاء
          الذين يقدمون خيارات للإعفاء
          من رسوم السواب، وفق أهلية
          العميل وشروط الجهة التي
          يتبع لها حساب التداول.
        </Paragraph>

        <IslamicAccountBrokers
          brokers={brokers}
        />

        <SubHeading>
          كيف تحصل على حساب تداول إسلامي؟
        </SubHeading>

        <Paragraph>
          قد يفعّل الوسيط الإعفاء بصورة
          تلقائية للعملاء المقيمين في
          بعض الدول المؤهلة، بينما تطلب
          شركات أخرى تقديم طلب لتحويل
          الحساب التقليدي إلى حساب
          إسلامي من خلال منطقة العميل
          أو التواصل مع الدعم.
        </Paragraph>

        <Paragraph>
          من المهم الحصول على تأكيد
          واضح من الوسيط بتفعيل حالة
          الإعفاء، ومراجعة الأدوات
          المشمولة وأي رسوم بديلة
          قبل تنفيذ صفقات حقيقية.
        </Paragraph>

        <RegionalBrokerLinks />

        <Note title="الحساب الإسلامي والإعفاء من السواب">
          تسمية الحساب بالإسلامي أو
          Swap-Free تعبر عن خصائص
          التمويل المعلنة لدى الوسيط،
          ولا تكفي وحدها للحكم على
          التوافق الشرعي لجميع معاملات
          التداول. ينبغي مراجعة بنية
          العقود وشروط الحساب واستشارة
          مختص مؤهل عند الحاجة.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="compare-forex-brokers"
        eyebrow="مقارنة تكاليف التداول"
        title="كيفية مقارنة شركات الفوركس وتقليل رسوم التبييت"
      >
        <Paragraph>
          لا يكفي اختيار شركة فوركس
          تقدم سبريداً منخفضاً للحكم
          على أن تكاليف التداول لديها
          هي الأقل. فقد توفر الشركة
          فروق أسعار تنافسية، بينما
          تكون رسوم الاحتفاظ بالصفقات
          المفتوحة مرتفعة مقارنة
          بوسطاء آخرين.
        </Paragraph>

        <SwapCostChecklist />

        <SubHeading>
          لماذا تختلف الشركة الأقل تكلفة حسب مدة الصفقة؟
        </SubHeading>

        <Paragraph>
          قد يكون أحد الحسابات أقل
          تكلفة للمتداول الذي يفتح
          ويغلق صفقاته خلال اليوم،
          بينما يكون حساب آخر أقل
          تكلفة للمتداول الذي يحتفظ
          بصفقاته لمدة أسبوع أو أكثر.
        </Paragraph>

        <Panel
          title="مقارنة التكلفة حسب مدة الاحتفاظ بالصفقة"
          subtitle="مثال افتراضي لحسابين مختلفين بحجم لوت واحد"
          icon={<Scale size={24} />}
          footer={
            <>
              الأرقام افتراضية، وتشمل
              التكلفة الأولية للصفقة
              والتمويل المفترض.
              لا تمثل حسابات شركات محددة.
            </>
          }
        >
          <ComparisonTable
            headers={[
              "عنصر المقارنة",
              "الحساب A",
              "الحساب B",
            ]}
            rows={[
              {
                label:
                  "السبريد والعمولة الإجمالية",
                values: [
                  <b key="a" dir="ltr">
                    $8
                  </b>,
                  <b key="b" dir="ltr">
                    $14
                  </b>,
                ],
              },
              {
                label:
                  "تكلفة وحدة التبييت",
                values: [
                  <b key="a" dir="ltr">
                    $7
                  </b>,
                  <b key="b" dir="ltr">
                    $2
                  </b>,
                ],
              },
              {
                label:
                  "صفقة دون تبييت",
                values: [
                  <b
                    key="a"
                    dir="ltr"
                    className="text-[#14876b]"
                  >
                    $8
                  </b>,
                  <b key="b" dir="ltr">
                    $14
                  </b>,
                ],
              },
              {
                label:
                  "بعد وحدة تبييت واحدة",
                values: [
                  <b
                    key="a"
                    dir="ltr"
                    className="text-[#14876b]"
                  >
                    $15
                  </b>,
                  <b key="b" dir="ltr">
                    $16
                  </b>,
                ],
              },
              {
                label:
                  "بعد 7 وحدات تبييت",
                values: [
                  <b key="a" dir="ltr">
                    $57
                  </b>,
                  <b
                    key="b"
                    dir="ltr"
                    className="text-[#14876b]"
                  >
                    $28
                  </b>,
                ],
              },
              {
                label:
                  "بعد 30 وحدة تبييت",
                values: [
                  <b key="a" dir="ltr">
                    $218
                  </b>,
                  <b
                    key="b"
                    dir="ltr"
                    className="text-[#14876b]"
                  >
                    $74
                  </b>,
                ],
              },
            ]}
          />
        </Panel>

        <Paragraph>
          يبين المثال أن الحساب A
          أقل تكلفة عند إغلاق الصفقة
          قبل التبييت، لكن الحساب B
          يصبح أقل تكلفة ابتداءً من
          وحدتي تبييت في ظل الافتراضات
          الموضحة.
        </Paragraph>

        <CompareAccountsCTA />

        <SubHeading>
          خلاصة بروكر العرب
        </SubHeading>

        <Paragraph>
          تعتبر رسوم التبييت جزءاً
          مهماً من التكلفة الفعلية
          لتداول الفوركس، خصوصاً لدى
          المتداولين الذين يحتفظون
          بصفقاتهم لفترات طويلة.
          وقد يؤدي تجاهلها إلى انخفاض
          الأرباح الصافية أو زيادة
          الخسائر.
        </Paragraph>

        <Paragraph>
          ويمكن أن يمثل الحساب الإسلامي
          بديلاً مناسباً من ناحية تكاليف
          السواب للمتداولين المؤهلين،
          بشرط التأكد من طبيعة الإعفاء
          والرسوم البديلة وشروط التداول
          لدى الوسيط، إلى جانب التحقق
          من{" "}
          <InternalLink href={LINKS.licenses}>
            التراخيص والجهات الرقابية
          </InternalLink>{" "}
          والكيان القانوني المسؤول عن الحساب.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول رسوم تبييت صفقات الفوركس"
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

        <ArticleReferences />

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <AlertTriangle
            size={22}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px] sm:leading-7">
            <strong>
              تنويه المخاطر:
            </strong>{" "}

            جميع الأمثلة الحسابية الواردة
            في المقالة افتراضية ولأغراض
            تعليمية، ولا تمثل معدلات
            السواب الحالية لدى شركات
            التداول. تختلف تكاليف التمويل
            وشروط الحسابات بحسب الوسيط
            والأداة المالية والكيان
            القانوني. ينطوي تداول الفوركس
            وعقود الفروقات باستخدام
            الرافعة المالية على مخاطر
            مرتفعة قد تؤدي إلى خسارة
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