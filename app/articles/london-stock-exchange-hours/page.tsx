import type { ReactNode } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowLeftRight,
  Clock3,
  CalendarDays,
  Landmark,
  Globe2,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Building2,
  ShieldCheck,
  AlertTriangle,
  Info,
  ExternalLink,
  Layers3,
  Wallet,
  Calculator,
  CheckCircle2,
  BookOpen,
  Coins,
  ChartNoAxesCombined,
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
   LONDON STOCK EXCHANGE
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "london-stock-exchange-hours";

const HERO_IMAGE =
  "/articles/london-stock-exchange-hours.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/markets-economy";

const ARTICLE = {
  title:
    "بورصة لندن – ساعات التداول وأهم المؤشرات",

  seoTitle:
    "بورصة لندن: ساعات التداول وأهم المؤشرات",

  shortTitle:
    "بورصة لندن وساعات التداول",

  titleMain:
    "بورصة لندن",

  titleHighlight:
    "ساعات التداول وأهم المؤشرات",

  description:
    "تعرف على مواعيد فتح وإغلاق بورصة لندن بتوقيت الدول العربية، وعطلات السوق البريطاني، وأهم مؤشرات FTSE والأسهم المدرجة، والفرق بين بورصة لندن وجلسة الفوركس.",

  subcategory: CATEGORY,

  articleType:
    "دليل البورصات العالمية",

  breadcrumb:
    "بورصة لندن",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-16",

  modified:
    "2026-12-16",

  heroAlt:
    "بورصة لندن للأوراق المالية وساعات تداول الأسهم البريطانية ومؤشرات فوتسي في السوق المالي البريطاني",

  heroCaption:
    "تعد بورصة لندن إحدى أبرز أسواق الأوراق المالية العالمية، وتضم شركات بريطانية ودولية تعمل في قطاعات اقتصادية متنوعة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  londonForex:
    "/articles/london-forex-session",

  newYorkForex:
    "/articles/new-york-forex-session",

  usStockMarket:
    "/articles/us-stock-market-hours",

  forexMarketHours:
    "/articles/forex-market-hours",

  marketHours:
    "/tools/market-hours",

  economicCalendar:
    "/tools/economic-calendar",

  interestRates:
    "/interest-rates",

  indicesBrokers:
    "/best-brokers/indices",

  brokers:
    "/brokers",

  compareAccounts:
    "/compare-accounts",

  licenses:
    "/licenses",

  swapFees:
    "/articles/forex-swap-fees-calculation",

  leverageRisk:
    "/articles/high-leverage-trading-risks",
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
    "بورصة لندن",
    "السوق البريطاني",
    "FTSE 100",
    "FTSE 250",
    "ساعات التداول",
    "البورصات العالمية",
  ],

  keywords: [
    "بورصة لندن",
    "ساعات تداول بورصة لندن",
    "متى تفتح بورصة لندن",
    "متى تغلق بورصة لندن",
    "مواعيد بورصة لندن",
    "بورصة لندن بتوقيت السعودية",
    "بورصة لندن بتوقيت الإمارات",
    "بورصة لندن بتوقيت الكويت",
    "بورصة لندن بتوقيت مصر",
    "عطلات بورصة لندن 2027",
    "السوق البريطاني للأسهم",
    "مؤشر فوتسي 100",
    "مؤشر فوتسي 250",
    "مؤشر FTSE 100",
    "مؤشر FTSE 350",
    "تداول المؤشرات البريطانية",
    "الأسهم البريطانية",
    "London Stock Exchange",
    "London Stock Exchange trading hours",
    "الفرق بين بورصة لندن وجلسة لندن",
    "ساعات تداول السوق البريطاني",
    "تداول مؤشر UK100",
  ],

  about: [
    {
      "@type": "Thing",
      name: "بورصة لندن للأوراق المالية",
    },
    {
      "@type": "Thing",
      name: "مؤشر FTSE 100",
    },
    {
      "@type": "Thing",
      name: "مؤشر FTSE 250",
    },
    {
      "@type": "Thing",
      name: "سوق الأسهم البريطانية",
    },
    {
      "@type": "Thing",
      name: "ساعات تداول الأسواق المالية",
    },
    {
      "@type": "Thing",
      name: "بنك إنجلترا",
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
    id: "what-is-london-stock-exchange",
    label: "ما هي بورصة لندن للأوراق المالية؟",
  },
  {
    id: "london-stock-exchange-hours",
    label: "مواعيد فتح وإغلاق بورصة لندن",
  },
  {
    id: "london-stock-exchange-arab-times",
    label: "ساعات بورصة لندن بتوقيت الدول العربية",
  },
  {
    id: "london-stock-exchange-holidays",
    label: "التوقيت الصيفي وعطلات بورصة لندن 2027",
  },
  {
    id: "london-stock-exchange-indices",
    label: "أهم مؤشرات بورصة لندن",
  },
  {
    id: "major-british-stocks",
    label: "أبرز الأسهم والشركات المدرجة",
  },
  {
    id: "lse-vs-forex-session",
    label: "الفرق بين بورصة لندن وجلسات الفوركس",
  },
  {
    id: "how-to-trade-uk-indices",
    label: "كيفية تداول المؤشرات والأسهم البريطانية",
  },
  {
    id: "economic-factors",
    label: "العوامل الاقتصادية المؤثرة في بورصة لندن",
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

function CountryFlag({
  code,
  name,
  small = false,
}: {
  code: string;
  name: string;
  small?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w80/${code}.png`}
      alt={`علم ${name}`}
      width={small ? 26 : 42}
      height={small ? 18 : 28}
      loading="lazy"
      decoding="async"
      className={`!m-0 block shrink-0 object-contain ${
        small
          ? "h-[18px] w-[26px]"
          : "h-[28px] w-[42px]"
      }`}
    />
  );
}

/* =========================================================
   RESPONSIVE TABLE
========================================================= */

type ComparisonRow = {
  label: ReactNode;
  values: ReactNode[];
};

function ComparisonTable({
  headers,
  rows,
  compactMobile,
}: {
  headers: string[];
  rows: ComparisonRow[];
  compactMobile?: "hours" | "holidays" | "stocks";
}) {
  const mobileHeaders =
    compactMobile === "hours"
      ? ["الدولة", "صيف لندن", "شتاء لندن"]
      : compactMobile === "holidays"
        ? ["التاريخ", "المناسبة", "حالة السوق"]
        : ["الشركة", "الرمز", "القطاع"];

  const mobileColumns =
    compactMobile === "hours"
      ? "grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_minmax(0,1fr)]"
      : compactMobile === "holidays"
        ? "grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.9fr)]"
        : "grid-cols-[minmax(0,1.15fr)_minmax(0,0.7fr)_minmax(0,1.15fr)]";

  return (
    <>
      {/* DESKTOP — UNCHANGED */}

      <div
        dir="rtl"
        className="hidden overflow-x-auto md:block"
      >
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="break-words border-b border-[#dce6ef] px-2.5 py-3 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={index}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="break-words px-2.5 py-3.5 text-center text-[12px] font-black leading-6 text-[#102747]"
                >
                  {row.label}
                </th>

                {row.values.map((value, i) => (
                  <td
                    key={i}
                    className="break-words px-2 py-3.5 text-center text-[12px] leading-6 text-slate-700"
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* COMPACT MOBILE TABLE */}

      {compactMobile ? (
        <div
          dir="rtl"
          role="table"
          className="w-full overflow-hidden md:hidden"
        >
          {/* MOBILE HEADERS */}

          <div
            role="row"
            className={`grid ${mobileColumns} items-center gap-1 border-b border-[#dce6ef] bg-[#edf3f9] px-2 py-2.5`}
          >
            {mobileHeaders.map((header, index) => (
              <div
                key={header}
                role="columnheader"
                className={`min-w-0 text-[11px] font-black leading-5 text-[#102747] ${
                  index === 0
                    ? "text-right"
                    : "text-center"
                }`}
              >
                {header}
              </div>
            ))}
          </div>

          {/* MOBILE ROWS */}

          {rows.map((row, index) => {
            const values =
              compactMobile === "hours" ||
              compactMobile === "holidays"
                ? row.values.slice(1)
                : row.values;

            return (
              <div
                key={index}
                role="row"
                className={`grid ${mobileColumns} items-center gap-1 border-b border-slate-200 px-2 py-3 last:border-b-0 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                {/* FIRST COLUMN */}

                <div
                  role="rowheader"
                  className="min-w-0 break-words text-right text-[11px] font-black leading-5 text-[#102747]"
                >
                  {row.label}

                  {(compactMobile === "hours" ||
                    compactMobile === "holidays") && (
                    <div className="mt-1 text-[10px] font-medium leading-4 text-slate-500">
                      {row.values[0]}
                    </div>
                  )}
                </div>

                {/* SECOND AND THIRD COLUMNS */}

                {values.map((value, i) => (
                  <div
                    key={i}
                    role="cell"
                    className={`min-w-0 text-center text-[11px] font-bold leading-5 text-[#102747] ${
                      compactMobile === "hours"
                        ? "whitespace-nowrap tabular-nums"
                        : "break-words"
                    }`}
                  >
                    {value}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      ) : (
        /* ORIGINAL MOBILE CARDS — OTHER TABLES */

        <div
          dir="rtl"
          className="space-y-2.5 bg-[#f3f7fb] p-3 md:hidden"
        >
          {rows.map((row, index) => (
            <div
              key={index}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3"
            >
              <div className="mb-2 text-[13px] font-black leading-6 text-[#102747]">
                {row.label}
              </div>

              <div className="divide-y divide-slate-100">
                {row.values.map((value, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-center gap-2 py-2.5"
                  >
                    <div className="break-words text-[11px] font-bold leading-6 text-slate-500">
                      {headers[i + 1]}
                    </div>

                    <div className="min-w-0 break-words text-left text-[12px] font-bold leading-6 text-[#102747]">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/* =========================================================
   LONDON STOCK EXCHANGE OVERVIEW
========================================================= */

function ExchangeOverview() {
  const items = [
    {
      icon: Clock3,
      title: "افتتاح السوق",
      value: "08:00",
      description: "بتوقيت لندن المحلي",
    },
    {
      icon: Clock3,
      title: "إغلاق التداول المستمر",
      value: "16:30",
      description: "بتوقيت لندن المحلي",
    },
    {
      icon: CalendarDays,
      title: "أيام التداول",
      value: "5 أيام",
      description: "الاثنين إلى الجمعة",
    },
    {
      icon: BarChart3,
      title: "مدة التداول المستمر",
      value: "8.5 ساعات",
      description: "في يوم التداول الاعتيادي",
    },
  ];

  return (
    <Panel
      title="بورصة لندن في سطور"
      subtitle="London Stock Exchange — LSE"
      icon={<Landmark size={26} />}
      footer={
        <>
          تشمل البيانات ساعات التداول
          المستمر الاعتيادية للأسهم في
          السوق الرئيسية. وقد تختلف
          ساعات المزادات وبعض الأدوات
          المالية وأنظمة التداول الأخرى.
        </>
      }
    >
      <div className="mx-3 mt-3 flex items-center justify-center gap-3 rounded-xl bg-[#edf3f9] p-4 sm:mx-4 sm:mt-4 sm:p-5">
        <CountryFlag
          code="gb"
          name="المملكة المتحدة"
        />

        <div>
          <div className="text-[15px] font-black text-[#102747] sm:text-[20px]">
            بورصة لندن للأوراق المالية
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[11px] font-bold text-slate-500 sm:text-[13px]"
          >
            London Stock Exchange
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div className="mt-3 text-center text-[24px] font-black text-[#176ac8] sm:text-[34px]">
                {item.value}
              </div>

              <div className="mt-auto pt-2 text-center text-[10px] leading-5 text-slate-500 sm:text-[12px]">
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
   LONDON STOCK EXCHANGE TRADING DAY
========================================================= */

function TradingDayTimeline() {
  const stages = [
    {
      title: "مزاد الافتتاح",

      time: "07:50 – 08:00",

      description:
        "تجميع أوامر الشراء والبيع لتحديد سعر افتتاح الأسهم المؤهلة.",

      color: "bg-[#d9a23b]",

      icon: Clock3,
    },
    {
      title: "التداول المستمر",

      time: "08:00 – 16:30",

      description:
        "تنفيذ الصفقات وتحديث الأسعار بصورة مستمرة خلال الجلسة الرئيسية.",

      color: "bg-[#176ac8]",

      icon: ChartNoAxesCombined,
    },
    {
      title: "مزاد الإغلاق",

      time: "16:30 – 16:35 تقريباً",

      description:
        "تجميع الأوامر لتحديد سعر الإغلاق الرسمي وفق آلية التداول المعتمدة.",

      color: "bg-[#14876b]",

      icon: Landmark,
    },
  ];

  return (
    <Panel
      title="مراحل يوم التداول في بورصة لندن"
      subtitle="نموذج اعتيادي للأسهم المتداولة بنظام SETS"
      icon={<Clock3 size={25} />}
      footer={
        <>
          قد تمتد المزادات لفترات إضافية
          وفق آليات مراقبة الأسعار.
          تختلف تفاصيل التداول حسب
          الورقة المالية ونظام التداول.
        </>
      }
    >
      <div className="space-y-3 p-3 sm:p-4">
        {stages.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <div
              key={stage.title}
              className="overflow-hidden rounded-xl border border-[#dce6ef] bg-[#f8fafc]"
            >
              <div className={`h-1.5 ${stage.color}`} />

              <div className="flex min-w-0 items-start gap-3 p-3 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#102747] text-[#e8bd64] sm:h-12 sm:w-12">
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                      {index + 1}. {stage.title}
                    </div>
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-right text-[19px] font-black text-[#176ac8] sm:text-[24px]"
                  >
                    {stage.time}
                  </div>

                  <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                    {stage.description}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   ARAB COUNTRIES TRADING HOURS
========================================================= */

const ARAB_COUNTRIES = [
  {
    name: "السعودية",
    code: "sa",
    offset: "UTC+3",
    summer: "10:00 – 18:30",
    winter: "11:00 – 19:30",
  },
  {
    name: "الإمارات",
    code: "ae",
    offset: "UTC+4",
    summer: "11:00 – 19:30",
    winter: "12:00 – 20:30",
  },
  {
    name: "الكويت",
    code: "kw",
    offset: "UTC+3",
    summer: "10:00 – 18:30",
    winter: "11:00 – 19:30",
  },
  {
    name: "قطر",
    code: "qa",
    offset: "UTC+3",
    summer: "10:00 – 18:30",
    winter: "11:00 – 19:30",
  },
  {
    name: "البحرين",
    code: "bh",
    offset: "UTC+3",
    summer: "10:00 – 18:30",
    winter: "11:00 – 19:30",
  },
  {
    name: "سلطنة عمان",
    code: "om",
    offset: "UTC+4",
    summer: "11:00 – 19:30",
    winter: "12:00 – 20:30",
  },
  {
    name: "الأردن",
    code: "jo",
    offset: "UTC+3",
    summer: "10:00 – 18:30",
    winter: "11:00 – 19:30",
  },
  {
    name: "العراق",
    code: "iq",
    offset: "UTC+3",
    summer: "10:00 – 18:30",
    winter: "11:00 – 19:30",
  },
  {
    name: "مصر — UTC+2",
    code: "eg",
    offset: "UTC+2",
    summer: "09:00 – 17:30",
    winter: "10:00 – 18:30",
  },
  {
    name: "مصر — UTC+3",
    code: "eg",
    offset: "UTC+3",
    summer: "10:00 – 18:30",
    winter: "11:00 – 19:30",
  },
  {
    name: "الجزائر",
    code: "dz",
    offset: "UTC+1",
    summer: "08:00 – 16:30",
    winter: "09:00 – 17:30",
  },
  {
    name: "تونس",
    code: "tn",
    offset: "UTC+1",
    summer: "08:00 – 16:30",
    winter: "09:00 – 17:30",
  },
  {
    name: "المغرب — UTC+1",
    code: "ma",
    offset: "UTC+1",
    summer: "08:00 – 16:30",
    winter: "09:00 – 17:30",
  },
  {
    name: "المغرب — UTC+0",
    code: "ma",
    offset: "UTC+0",
    summer: "07:00 – 15:30",
    winter: "08:00 – 16:30",
  },
];

function ArabTradingHoursTable() {
  return (
    <Panel
      title="مواعيد بورصة لندن بتوقيت الدول العربية"
      subtitle="ساعات التداول المستمر في السوق الرئيسية"
      icon={<Globe2 size={25} />}
      footer={
        <>
          يشير الصيف والشتاء إلى التوقيت
          البريطاني وليس إلى الموسم
          المحلي في الدولة العربية.
          أدرجنا حالتي التوقيت في مصر
          والمغرب لتغطية الاختلافات
          الناتجة عن تغيير الساعة محلياً.
          لا تشمل المواعيد عطلات السوق
          وأيام الإغلاق المبكر.
        </>
      }
    >
      <ComparisonTable
  compactMobile="hours"
  headers={[
    "الدولة",
    "التوقيت المحلي",
    "صيف لندن BST",
    "شتاء لندن GMT",
  ]}
        rows={ARAB_COUNTRIES.map((country) => ({
          label: (
            <div className="flex min-w-0 items-center gap-2">
              <CountryFlag
                code={country.code}
                                name={country.name}
                small
              />

              <span className="min-w-0 text-[12px] font-black leading-6 text-[#102747]">
                {country.name}
              </span>
            </div>
          ),

          values: [
            <span
              key="offset"
              dir="ltr"
              className="font-bold"
            >
              {country.offset}
            </span>,

            <span
              key="summer"
              dir="ltr"
              className="font-black text-[#176ac8]"
            >
              {country.summer}
            </span>,

            <span
              key="winter"
              dir="ltr"
              className="font-black text-[#102747]"
            >
              {country.winter}
            </span>,
          ],
        }))}
      />
    </Panel>
  );
}

/* =========================================================
   UK DAYLIGHT SAVING TIME
========================================================= */

function BritishDaylightSaving() {
  const seasons = [
    {
      title: "التوقيت الصيفي البريطاني",

      abbreviation: "BST",

      offset: "UTC+1",

      date: "28 مارس 2027",

      description:
        "تقديم الساعة في المملكة المتحدة بمقدار ساعة واحدة.",

      saudi: "10:00 – 18:30",

      uae: "11:00 – 19:30",

      color: "text-[#176ac8]",
    },
    {
      title: "التوقيت الشتوي البريطاني",

      abbreviation: "GMT",

      offset: "UTC+0",

      date: "31 أكتوبر 2027",

      description:
        "العودة إلى توقيت غرينتش وتأخير الساعة بمقدار ساعة واحدة.",

      saudi: "11:00 – 19:30",

      uae: "12:00 – 20:30",

      color: "text-[#102747]",
    },
  ];

  return (
    <Panel
      title="مواعيد تغيير التوقيت في بريطانيا 2027"
      icon={<Clock3 size={25} />}
      footer={
        <>
          تبقى ساعات السوق الرئيسية ثابتة
          بالتوقيت المحلي للندن، بينما تتغير
          الساعة المقابلة في الدول التي لا
          تعتمد التوقيت الصيفي.
        </>
      }
    >
      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:grid-cols-2 sm:p-4">
        {seasons.map((season) => (
          <div
            key={season.abbreviation}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4"
          >
            <div className="flex items-center gap-3">
              <CountryFlag
                code="gb"
                name="المملكة المتحدة"
              />

              <div className="min-w-0 flex-1 text-[13px] font-black text-[#102747] sm:text-[15px]">
                {season.title}
              </div>
            </div>

            <div
              dir="ltr"
              className={`mt-3 text-center text-[25px] font-black sm:text-[34px] ${season.color}`}
            >
              {season.abbreviation}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-center text-[13px] font-bold text-slate-500"
            >
              {season.offset}
            </div>

            <div className="mt-3 rounded-lg bg-[#edf3f9] p-3 text-center text-[15px] font-black text-[#102747]">
              {season.date}
            </div>

            <div className="mt-3 flex-1 text-[12px] leading-6 text-slate-600">
              {season.description}
            </div>

            <div className="mt-4 divide-y divide-slate-200">
              <div className="flex items-center justify-between gap-2 py-2.5">
                <div className="flex items-center gap-2">
                  <CountryFlag
                    code="sa"
                    name="السعودية"
                    small
                  />

                  <span className="text-[12px] font-bold text-[#102747]">
                    السعودية
                  </span>
                </div>

                <span
                  dir="ltr"
                  className="text-[12px] font-black text-[#176ac8]"
                >
                  {season.saudi}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 py-2.5">
                <div className="flex items-center gap-2">
                  <CountryFlag
                    code="ae"
                    name="الإمارات"
                    small
                  />

                  <span className="text-[12px] font-bold text-[#102747]">
                    الإمارات
                  </span>
                </div>

                <span
                  dir="ltr"
                  className="text-[12px] font-black text-[#176ac8]"
                >
                  {season.uae}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   LONDON STOCK EXCHANGE HOLIDAYS 2027
========================================================= */

const LSE_HOLIDAYS_2027 = [
  {
    date: "1 يناير 2027",
    day: "الجمعة",
    name: "رأس السنة الميلادية",
    earlyClose: false,
  },
  {
    date: "26 مارس 2027",
    day: "الجمعة",
    name: "الجمعة العظيمة",
    earlyClose: false,
  },
  {
    date: "29 مارس 2027",
    day: "الاثنين",
    name: "اثنين الفصح",
    earlyClose: false,
  },
  {
    date: "3 مايو 2027",
    day: "الاثنين",
    name: "عطلة بداية مايو",
    earlyClose: false,
  },
  {
    date: "31 مايو 2027",
    day: "الاثنين",
    name: "العطلة المصرفية الربيعية",
    earlyClose: false,
  },
  {
    date: "30 أغسطس 2027",
    day: "الاثنين",
    name: "العطلة المصرفية الصيفية",
    earlyClose: false,
  },
  {
    date: "24 ديسمبر 2027",
    day: "الجمعة",
    name: "عشية عيد الميلاد",
    earlyClose: true,
  },
  {
    date: "27 ديسمبر 2027",
    day: "الاثنين",
    name: "عطلة عيد الميلاد البديلة",
    earlyClose: false,
  },
  {
    date: "28 ديسمبر 2027",
    day: "الثلاثاء",
    name: "عطلة Boxing Day البديلة",
    earlyClose: false,
  },
  {
    date: "31 ديسمبر 2027",
    day: "الجمعة",
    name: "عشية رأس السنة الميلادية",
    earlyClose: true,
  },
];

function LondonHolidaysTable() {
  const closedDays = LSE_HOLIDAYS_2027.filter(
    (holiday) => !holiday.earlyClose
  ).length;

  const shortDays = LSE_HOLIDAYS_2027.filter(
    (holiday) => holiday.earlyClose
  ).length;

  return (
    <Panel
      title="جدول عطلات بورصة لندن لعام 2027"
      subtitle="وفق تقويم أيام العمل المنشور رسمياً من بورصة لندن"
      icon={<CalendarDays size={25} />}
      footer={
        <>
          في أيام التداول المختصرة تبدأ
          إجراءات إغلاق السوق عند الساعة
          12:30 ظهراً بتوقيت لندن.
          قد تخضع المواعيد للتحديث،
          وقد تختلف ساعات عقود الفروقات
          لدى شركات التداول.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-4">
        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-center sm:p-5">
          <div className="text-[12px] font-bold text-[#c34b45] sm:text-[14px]">
            أيام الإغلاق الكامل
          </div>

          <div className="mt-2 text-[32px] font-black text-[#c34b45] sm:text-[42px]">
            {closedDays}
          </div>

          <div className="mt-1 text-[11px] text-slate-600">
            دون احتساب عطلات نهاية الأسبوع
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-center sm:p-5">
          <div className="text-[12px] font-bold text-amber-800 sm:text-[14px]">
            أيام التداول المختصرة
          </div>

          <div className="mt-2 text-[32px] font-black text-amber-700 sm:text-[42px]">
            {shortDays}
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[11px] font-bold text-amber-800"
          >
            08:00 – 12:30
          </div>
        </div>
      </div>

      <ComparisonTable
  compactMobile="holidays"
  headers={[
    "التاريخ",
    "اليوم",
    "المناسبة",
    "حالة السوق",
  ]}
        rows={LSE_HOLIDAYS_2027.map((holiday) => ({
          label: holiday.date,

          values: [
            holiday.day,

            holiday.name,

            <span
              key="status"
              className={`inline-flex items-center justify-center rounded-md px-2.5 py-1 text-center text-[11px] font-black leading-5 ${
                holiday.earlyClose
                  ? "bg-amber-100 text-amber-800"
                  : "bg-red-100 text-[#c34b45]"
              }`}
            >
              {holiday.earlyClose
                ? "إغلاق مبكر 12:30"
                : "مغلق"}
            </span>,
          ],
        }))}
      />
    </Panel>
  );
}

/* =========================================================
   EARLY CLOSING HOURS
========================================================= */

function EarlyClosingHours() {
  const countries = [
    {
      name: "المملكة المتحدة",
      code: "gb",
      time: "12:30",
    },
    {
      name: "السعودية",
      code: "sa",
      time: "15:30",
    },
    {
      name: "الإمارات",
      code: "ae",
      time: "16:30",
    },
    {
      name: "الكويت",
      code: "kw",
      time: "15:30",
    },
    {
      name: "قطر",
      code: "qa",
      time: "15:30",
    },
    {
      name: "مصر",
      code: "eg",
      time: "14:30",
    },
  ];

  return (
    <Panel
      title="مواعيد الإغلاق المبكر في ديسمبر بتوقيت الدول العربية"
      subtitle="24 و31 ديسمبر 2027"
      icon={<Clock3 size={25} />}
      footer={
        <>
          هذه مواعيد بدء إجراءات إغلاق
          السوق، وليست بالضرورة نهاية
          جميع مراحل المزاد والتسوية.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:grid-cols-3 sm:p-4">
        {countries.map((country) => (
          <div
            key={country.code}
            className="flex min-w-0 flex-col items-center rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center sm:p-4"
          >
            <CountryFlag
              code={country.code}
              name={country.name}
            />

            <div className="mt-2 text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">
              {country.name}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[24px] font-black text-amber-700 sm:text-[32px]"
            >
              {country.time}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   MAJOR FTSE INDICES
========================================================= */

function BritishIndicesOverview() {
  const indices = [
    {
      symbol: "FTSE 100",

      title: "الشركات الكبرى",

      value: "100",

      description:
        "يتابع أداء أكبر 100 شركة مؤهلة ضمن السوق البريطانية وفق منهجية FTSE Russell.",

      icon: Landmark,

      color: "text-[#176ac8]",
    },
    {
      symbol: "FTSE 250",

      title: "الشركات المتوسطة",

      value: "250",

      description:
        "يضم الشركات المؤهلة التالية بعد الشركات المكونة لمؤشر FTSE 100.",

      icon: Building2,

      color: "text-[#14876b]",
    },
    {
      symbol: "FTSE 350",

      title: "الشركات الكبرى والمتوسطة",

      value: "350",

      description:
        "يجمع مكونات مؤشري FTSE 100 وFTSE 250 في مؤشر واحد.",

      icon: BarChart3,

      color: "text-[#176ac8]",
    },
    {
      symbol: "FTSE All-Share",

      title: "تغطية واسعة للسوق",

      value: "98–99%",

      description:
        "يجمع مؤشرات FTSE 100 وFTSE 250 وFTSE SmallCap لتغطية معظم القيمة السوقية البريطانية المؤهلة.",

      icon: Globe2,

      color: "text-amber-700",
    },
  ];

  return (
    <Panel
      title="أهم مؤشرات الأسهم البريطانية"
      subtitle="FTSE UK Index Series"
      icon={<BarChart3 size={25} />}
      footer={
        <>
          الأعداد تشير إلى مكونات المؤشرات
          المحددة وفق منهجية FTSE Russell،
          وليست عدد جميع الشركات المدرجة
          في بورصة لندن.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {indices.map((index) => {
          const Icon = index.icon;

          return (
            <div
              key={index.symbol}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon size={22} />
                </div>

                <div
                  dir="ltr"
                  className="min-w-0 flex-1 break-words text-right text-[12px] font-black leading-5 text-[#102747] sm:text-[16px]"
                >
                  {index.symbol}
                </div>
              </div>

              <div
                dir="ltr"
                className={`mt-3 text-center text-[28px] font-black sm:text-[40px] ${index.color}`}
              >
                {index.value}
              </div>

              <div className="mt-2 text-center text-[11px] font-black text-[#102747] sm:text-[13px]">
                {index.title}
              </div>

              <div className="mt-3 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {index.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   FTSE INDEX STRUCTURE
========================================================= */

function FTSEIndexStructure() {
  return (
    <Panel
      title="كيف ترتبط مؤشرات فوتسي ببعضها؟"
      icon={<Layers3 size={25} />}
      footer={
        <>
          يمثل الرسم العلاقة بين مكونات
          المؤشرات، وليس توزيع أوزانها
          أو قيمتها السوقية.
        </>
      }
    >
      <div className="mx-auto max-w-[850px] p-3 sm:p-5">
        <div className="rounded-xl bg-[#102747] p-4 text-center sm:p-5">
          <div
            dir="ltr"
            className="text-[22px] font-black text-[#e8bd64] sm:text-[30px]"
          >
            FTSE All-Share
          </div>

          <div className="mt-1 text-[11px] !text-slate-300 sm:text-[13px]">
            تغطية واسعة لسوق الأسهم البريطانية
          </div>
        </div>

        <div className="flex h-8 justify-center">
          <div className="h-full w-px bg-slate-300" />
        </div>

        <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-stretch gap-2.5 sm:gap-4">
          <div className="min-w-0 rounded-xl border border-blue-200 bg-blue-50 p-3 text-center sm:p-4">
            <div
              dir="ltr"
              className="text-[19px] font-black text-[#176ac8] sm:text-[26px]"
            >
              FTSE 350
            </div>

            <div className="mt-1 text-[10px] text-slate-600 sm:text-[12px]">
              الشركات الكبرى والمتوسطة
            </div>

            <div className="flex h-6 justify-center">
              <div className="h-full w-px bg-blue-300" />
            </div>

            <div className="grid grid-cols-2 items-stretch gap-2">
              <div className="min-w-0 rounded-lg border border-blue-200 bg-white p-2.5 sm:p-3">
                <div
                  dir="ltr"
                  className="text-[11px] font-black text-[#102747] sm:text-[15px]"
                >
                  FTSE 100
                </div>

                <div className="mt-2 text-[24px] font-black text-[#176ac8] sm:text-[32px]">
                  100
                </div>
              </div>

              <div className="min-w-0 rounded-lg border border-emerald-200 bg-white p-2.5 sm:p-3">
                <div
                  dir="ltr"
                  className="text-[11px] font-black text-[#102747] sm:text-[15px]"
                >
                  FTSE 250
                </div>

                <div className="mt-2 text-[24px] font-black text-[#14876b] sm:text-[32px]">
                  250
                </div>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-center sm:p-4">
            <Building2
              size={30}
              className="text-amber-700"
            />

            <div
              dir="ltr"
              className="mt-3 break-words text-[12px] font-black text-amber-900 sm:text-[18px]"
            >
              FTSE SmallCap
            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px]">
              الشركات الصغيرة المؤهلة
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   MAJOR BRITISH STOCKS
========================================================= */

function BritishStocksTable() {
  const companies = [
    {
      name: "HSBC Holdings",
      nameAr: "إتش إس بي سي",
      symbol: "HSBA",
      sector: "البنوك والخدمات المالية",
    },
    {
      name: "Shell",
      nameAr: "شل",
      symbol: "SHEL",
      sector: "النفط والغاز والطاقة",
    },
    {
      name: "AstraZeneca",
      nameAr: "أسترازينيكا",
      symbol: "AZN",
      sector: "الأدوية والرعاية الصحية",
    },
    {
      name: "Unilever",
      nameAr: "يونيليفر",
      symbol: "ULVR",
      sector: "السلع الاستهلاكية",
    },
    {
      name: "BP",
      nameAr: "بي بي",
      symbol: "BP.",
      sector: "النفط والطاقة",
    },
    {
      name: "Barclays",
      nameAr: "باركليز",
      symbol: "BARC",
      sector: "البنوك والخدمات المالية",
    },
    {
      name: "Rio Tinto",
      nameAr: "ريو تينتو",
      symbol: "RIO",
      sector: "التعدين والمواد الخام",
    },
    {
      name: "GSK",
      nameAr: "جي إس كيه",
      symbol: "GSK",
      sector: "الأدوية والرعاية الصحية",
    },
  ];

  return (
    <Panel
      title="أمثلة على شركات مدرجة في بورصة لندن"
      subtitle="شركات من قطاعات اقتصادية متنوعة"
      icon={<Building2 size={25} />}
      footer={
        <>
          القائمة أمثلة تعليمية وليست
          ترتيباً حسب القيمة السوقية
          أو توصية بشراء الأسهم.
          قد تختلف رموز عقود الفروقات
          لدى شركات التداول عن رموز
          الإدراج الرسمية.
        </>
      }
    >
      <ComparisonTable
  compactMobile="stocks"
  headers={[
    "الشركة",
    "رمز السهم",
    "القطاع",
  ]}
        rows={companies.map((company) => ({
          label: (
            <div className="min-w-0 text-right">
              <div
                dir="ltr"
                className="text-right text-[12px] font-black text-[#102747] sm:text-[14px]"
              >
                {company.name}
              </div>

              <div className="mt-1 text-[10px] font-medium text-slate-500">
                {company.nameAr}
              </div>
            </div>
          ),

          values: [
            <span
              key="symbol"
              dir="ltr"
              className="inline-flex rounded-md bg-[#eaf2fb] px-2.5 py-1 text-[12px] font-black text-[#176ac8]"
            >
              {company.symbol}
            </span>,

            company.sector,
          ],
        }))}
      />
    </Panel>
  );
}

/* =========================================================
   LONDON STOCK EXCHANGE VS LONDON FOREX SESSION
========================================================= */

function LondonMarketHoursComparison() {
  return (
    <Panel
      title="مقارنة ساعات بورصة لندن وجلسة لندن للفوركس"
      subtitle="جميع الأوقات بالتوقيت المحلي للندن"
      icon={<ArrowLeftRight size={25} />}
      footer={
        <>
          جلسة لندن للفوركس فترة نشاط
          متعارف عليها في سوق العملات
          العالمي، وليست جلسة تداول
          رسمية تابعة لبورصة لندن.
        </>
      }
    >
      <div
        dir="ltr"
        className="space-y-5 p-3.5 sm:p-5"
      >
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              London Forex Session
            </span>

            <span className="text-[12px] font-bold text-[#176ac8]">
              08:00 – 17:00
            </span>
          </div>

          <div className="flex h-11 items-center overflow-hidden rounded-lg bg-[#edf3f9]">
            <div className="flex h-full w-full items-center justify-center bg-[#176ac8] text-[12px] font-black !text-white">
              9 Hours
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              London Stock Exchange
            </span>

            <span className="text-[12px] font-bold text-amber-700">
              08:00 – 16:30
            </span>
          </div>

          <div className="flex h-11 items-center overflow-hidden rounded-lg bg-[#edf3f9]">
                        <div
              className="flex h-full items-center justify-center rounded-r-lg bg-[#d9a23b] text-[12px] font-black !text-white"
              style={{ width: `${8.5 / 9 * 100}%` }}
            >
              8.5 Hours
            </div>
          </div>
        </div>

        <div className="flex justify-between gap-1 border-t border-slate-200 pt-3 text-[9px] font-bold text-slate-500 sm:text-[12px]">
          {[
            "08:00",
            "10:00",
            "12:00",
            "14:00",
            "16:00",
            "17:00",
          ].map((time) => (
            <span key={time}>{time}</span>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   STOCK EXCHANGE VS FOREX MARKET
========================================================= */

function StockExchangeForexComparison() {
  return (
    <Panel
      title="الفرق بين بورصة لندن وسوق الفوركس"
      icon={<ScaleIcon />}
    >
      <ComparisonTable
        headers={[
          "عنصر المقارنة",
          "بورصة لندن",
          "جلسة لندن للفوركس",
        ]}
        rows={[
          {
            label: "طبيعة السوق",
            values: [
              "بورصة أوراق مالية منظمة",
              "سوق عملات عالمي لا مركزي",
            ],
          },
          {
            label: "ساعات التداول",
            values: [
              <span key="lse" dir="ltr">
                08:00 – 16:30
              </span>,
              <span key="forex" dir="ltr">
                08:00 – 17:00
              </span>,
            ],
          },
          {
            label: "الأدوات الرئيسية",
            values: [
              "الأسهم والأوراق المالية",
              "أزواج العملات الأجنبية",
            ],
          },
          {
            label: "المؤشرات والأزواج",
            values: [
              "FTSE 100 / FTSE 250",
              "GBP/USD / EUR/USD / EUR/GBP",
            ],
          },
          {
            label: "أيام التداول",
            values: [
              "الاثنين إلى الجمعة باستثناء العطلات",
              "سوق عالمي يعمل عادة خمسة أيام أسبوعياً",
            ],
          },
          {
            label: "آلية تحديد الأسعار",
            values: [
              "أوامر السوق وأنظمة التداول",
              "البنوك ومزودو السيولة والأسواق العالمية",
            ],
          },
          {
            label: "العوامل المؤثرة",
            values: [
              "أرباح الشركات والفائدة والاقتصاد",
              "الفائدة والتضخم والسياسات النقدية",
            ],
          },
        ]}
      />
    </Panel>
  );
}

function ScaleIcon() {
  return <ArrowLeftRight size={25} />;
}

/* =========================================================
   GLOBAL MARKET COMPARISON
========================================================= */

function GlobalStockExchangesComparison() {
  const exchanges = [
    {
      name: "بورصة لندن",
      code: "gb",
      country: "المملكة المتحدة",
      symbol: "LSE",
      localTime: "08:00 – 16:30",
      index: "FTSE 100",
    },
    {
      name: "بورصة نيويورك",
      code: "us",
      country: "الولايات المتحدة",
      symbol: "NYSE",
      localTime: "09:30 – 16:00",
      index: "Dow Jones / S&P 500",
    },
    {
      name: "بورصة ناسداك",
      code: "us",
      country: "الولايات المتحدة",
      symbol: "NASDAQ",
      localTime: "09:30 – 16:00",
      index: "Nasdaq Composite",
    },
    {
      name: "بورصة طوكيو",
      code: "jp",
      country: "اليابان",
      symbol: "TSE",
      localTime: "09:00 – 15:30",
      index: "Nikkei 225 / TOPIX",
    },
  ];

  return (
    <Panel
      title="مقارنة بورصة لندن بأهم البورصات العالمية"
      subtitle="ساعات التداول الرئيسية بالتوقيت المحلي لكل بورصة"
      icon={<Globe2 size={25} />}
      footer={
        <>
          لا تشمل المواعيد جلسات التداول
          الممتدة أو المزادات. تتوقف بورصة
          طوكيو للاستراحة بين 11:30 و12:30
          ظهراً بالتوقيت المحلي.
          المؤشرات أمثلة على مؤشرات مرتبطة
          بالأسواق المعنية.
        </>
      }
    >
      <ComparisonTable
        headers={[
          "البورصة",
          "ساعات التداول",
          "أبرز المؤشرات المرتبطة",
        ]}
        rows={exchanges.map((exchange) => ({
          label: (
            <div className="flex min-w-0 items-center gap-2">
              <CountryFlag
                code={exchange.code}
                name={exchange.country}
                small
              />

              <div className="min-w-0 text-right">
                <div className="text-[12px] font-black leading-6 text-[#102747]">
                  {exchange.name}
                </div>

                <div className="text-[10px] font-bold text-slate-500">
                  {exchange.symbol}
                </div>
              </div>
            </div>
          ),

          values: [
            <span
              key="time"
              dir="ltr"
              className="font-black text-[#176ac8]"
            >
              {exchange.localTime}
            </span>,

            <span
              key="index"
              dir="ltr"
              className="font-bold text-[#102747]"
            >
              {exchange.index}
            </span>,
          ],
        }))}
      />

      <div className="p-3 sm:p-4">
        <Link
          href={LINKS.marketHours}
          className="!flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#cbdcec] bg-[#f8fafc] px-3 py-3 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
        >
          <Clock3 size={19} className="shrink-0" />

          متابعة ساعات تداول البورصات العالمية

          <ArrowLeft
            size={16}
            className="shrink-0"
          />
        </Link>
      </div>
    </Panel>
  );
}

/* =========================================================
   UK STOCKS VS INDEX CFDS
========================================================= */

function BritishTradingMethods() {
  const methods = [
    {
      icon: Building2,

      title: "شراء الأسهم البريطانية",

      english: "Stock Trading",

      description:
        "شراء أسهم شركات مدرجة في بورصة لندن عبر وسيط يوفر الوصول إلى سوق الأسهم.",

      features: [
        "امتلاك الأسهم وفق ترتيبات الحفظ",
        "إمكانية استحقاق توزيعات الأرباح",
        "التعرض لأداء الشركة نفسها",
        "رسوم تداول وحفظ محتملة",
      ],

      color: "text-[#176ac8]",

      background: "bg-blue-50 border-blue-200",
    },
    {
      icon: BarChart3,

      title: "تداول عقود المؤشرات",

      english: "Index CFDs",

      description:
        "المضاربة على حركة مؤشر مثل FTSE 100 عبر عقد فروقات دون امتلاك الأسهم المكونة له.",

      features: [
        "عدم امتلاك الأسهم الأساسية",
        "إمكانية فتح صفقات شراء وبيع",
        "إمكانية استخدام الرافعة المالية",
        "رسوم تبييت وتمويل محتملة",
      ],

      color: "text-[#14876b]",

      background:
        "bg-emerald-50 border-emerald-200",
    },
  ];

  return (
    <Panel
      title="طرق الوصول إلى سوق الأسهم البريطانية"
      icon={<Layers3 size={25} />}
      footer={
        <>
          المؤشر نفسه ليس سهماً يمكن
          امتلاكه مباشرة. تختلف الحقوق
          والتكاليف والمخاطر بحسب الأداة
          المالية ونوع الحساب والوسيط.
        </>
      }
    >
      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:grid-cols-2 sm:p-4">
        {methods.map((method) => {
          const Icon = method.icon;

          return (
            <div
              key={method.english}
              className={`flex min-w-0 flex-col rounded-xl border p-3.5 sm:p-4 ${method.background}`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">
                  <Icon
                    size={25}
                    className={method.color}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                    {method.title}
                  </div>

                  <div
                    dir="ltr"
                    className="text-right text-[10px] font-bold text-slate-500 sm:text-[12px]"
                  >
                    {method.english}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {method.description}
              </div>

              <div className="mt-4 flex-1 space-y-2.5">
                {method.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle2
                      size={17}
                      className={`mt-1 shrink-0 ${method.color}`}
                    />

                    <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]">
                      {feature}
                    </div>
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
   FTSE 100 CFD CALCULATION
========================================================= */

function FTSETradingExample() {
  const examples = [
    {
      title: "سعر دخول الصفقة",
      value: "9,000",
      color: "text-[#102747]",
    },
    {
      title: "سعر خروج الصفقة",
      value: "9,050",
      color: "text-[#102747]",
    },
    {
      title: "فرق حركة المؤشر",
      value: "50 Points",
      color: "text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="مثال على حساب ربح وخسارة مؤشر FTSE 100"
      subtitle="مثال افتراضي بقيمة جنيه إسترليني واحد لكل نقطة"
      icon={<Calculator size={25} />}
      footer={
        <>
          مستوى المؤشر وقيمة النقطة افتراضيان
          لأغراض الشرح، وليسا سعراً لحظياً
          أو مواصفات عقد لدى شركة معينة.
          النتائج قبل السبريد والعمولة
          والتمويل وتحويل العملات.
        </>
      }
    >
      <div className="grid grid-cols-3 items-stretch gap-2 p-3 sm:gap-3 sm:p-4">
        {examples.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-2.5 text-center sm:p-4"
          >
            <div className="flex min-h-[40px] items-center justify-center text-[10px] font-bold leading-5 text-slate-600 sm:text-[13px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className={`mt-2 break-words text-[17px] font-black sm:text-[27px] ${item.color}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-[#102747] p-4 text-center sm:mx-4 sm:mb-4 sm:p-5">
        <div className="text-[12px] font-bold leading-7 !text-white sm:text-[15px]">
          الربح أو الخسارة = فرق نقاط المؤشر × قيمة النقطة
        </div>

        <div
          dir="ltr"
          className="mt-3 text-[27px] font-black text-[#e8bd64] sm:text-[38px]"
        >
          50 × £1 = £50
        </div>
      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 px-3 pb-3 sm:gap-4 sm:px-4 sm:pb-4">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2">
            <TrendingUp
              size={23}
              className="shrink-0 text-[#14876b]"
            />

            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              صفقة شراء
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-3 text-[29px] font-black text-[#14876b] sm:text-[38px]"
          >
            +£50
          </div>
        </div>

        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-center sm:p-5">
          <div className="flex items-center justify-center gap-2">
            <TrendingDown
              size={23}
              className="shrink-0 text-[#c34b45]"
            />

            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              صفقة بيع
            </div>
          </div>

          <div
            dir="ltr"
            className="mt-3 text-[29px] font-black text-[#c34b45] sm:text-[38px]"
          >
            −£50
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =========================================================
   INDEX TRADING COSTS
========================================================= */

function IndexTradingCosts() {
  const costs = [
    {
      icon: ArrowLeftRight,

      title: "السبريد",

      description:
        "الفرق بين سعر الشراء والبيع، ويحتسب عادة بعدد نقاط المؤشر.",
    },
    {
      icon: Wallet,

      title: "عمولات التداول",

      description:
        "رسوم منفصلة قد تطبق عند تنفيذ صفقات المؤشرات أو الأسهم.",
    },
    {
      icon: Clock3,

      title: "رسوم التبييت",

      description:
        "تكاليف تمويل محتملة عند الاحتفاظ بعقود المؤشرات النقدية بعد موعد الترحيل.",
    },
    {
      icon: Coins,

      title: "تحويل العملات",

      description:
        "تكاليف محتملة عند تحويل الأرباح والخسائر من الجنيه الإسترليني إلى عملة الحساب.",
    },
  ];

  return (
    <Panel
      title="أهم تكاليف تداول المؤشرات البريطانية"
      icon={<Wallet size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {costs.map((cost) => {
          const Icon = cost.icon;

          return (
            <div
              key={cost.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1 break-words text-[12px] font-black leading-5 text-[#102747] sm:text-[14px] sm:leading-6">
                  {cost.title}
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {cost.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   COMMERCIAL BROKER CTA
========================================================= */

function IndexBrokersCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-gradient-to-l from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-16 sm:w-16">
          <ChartNoAxesCombined
            size={30}
            className="text-[#e8bd64] sm:h-10 sm:w-10"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[16px] font-black leading-7 !text-white sm:text-[22px] sm:leading-9">
            قارن شركات تداول المؤشرات العالمية
          </div>

          <div className="mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px] sm:leading-7">
            تعرف على شركات التداول التي توفر
            المؤشرات البريطانية والعالمية،
            وقارن بين الحسابات والتراخيص
            وتكاليف التداول وشروط الرافعة المالية.
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2">
        <Link
          href={LINKS.indicesBrokers}
          className="!flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-lg bg-[#e8bd64] px-3 py-3 text-center text-[12px] font-black !text-[#102747] !no-underline transition hover:bg-[#f1ce83] sm:text-[13px]"
        >
          <BarChart3
            size={19}
            className="shrink-0"
          />

          أفضل شركات تداول المؤشرات

          <ArrowLeft
            size={16}
            className="shrink-0"
          />
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-3 py-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-white/20 sm:text-[13px]"
        >
          <ArrowLeftRight
            size={19}
            className="shrink-0"
          />

          مقارنة حسابات التداول

          <ArrowLeft
            size={16}
            className="shrink-0"
          />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   ECONOMIC FACTORS AFFECTING LONDON STOCKS
========================================================= */

function BritishMarketFactors() {
  const factors = [
    {
      icon: Landmark,

      title: "قرارات بنك إنجلترا",

      description:
        "تؤثر تغيرات أسعار الفائدة على تكلفة التمويل وتقييم الأسهم وتوقعات النمو الاقتصادي.",
    },
    {
      icon: BarChart3,

      title: "التضخم البريطاني",

      description:
        "تؤثر بيانات أسعار المستهلكين على توقعات السياسة النقدية وتكاليف الشركات.",
    },
    {
      icon: Globe2,

      title: "الجنيه الإسترليني",

      description:
        "قد تؤثر حركة الجنيه على قيمة الإيرادات الخارجية للشركات البريطانية متعددة الجنسيات.",
    },
    {
      icon: Building2,

      title: "نتائج أعمال الشركات",

      description:
        "تؤثر الأرباح والإيرادات والتوقعات المستقبلية على أسعار الأسهم وأداء المؤشرات.",
    },
    {
      icon: Coins,

      title: "أسعار السلع والطاقة",

      description:
        "قد تؤثر أسعار النفط والمعادن على شركات الطاقة والتعدين المدرجة في السوق البريطاني.",
    },
    {
      icon: TrendingUp,

      title: "الأسواق الأمريكية والعالمية",

      description:
        "يمكن أن تنتقل آثار الأخبار والتغيرات في شهية المخاطرة إلى مؤشرات الأسهم البريطانية.",
    },
  ];

  return (
    <Panel
      title="أهم ستة عوامل تؤثر على مؤشرات بورصة لندن"
      icon={<ChartNoAxesCombined size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-3 sm:p-4">
        {factors.map((factor) => {
          const Icon = factor.icon;

          return (
            <div
              key={factor.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8] sm:h-11 sm:w-11">
                  <Icon
                    size={22}
                    className="sm:h-6 sm:w-6"
                  />
                </div>

                <div className="min-w-0 flex-1 break-words text-[11px] font-black leading-5 text-[#102747] sm:text-[14px] sm:leading-6">
                  {factor.title}
                </div>
              </div>

              <div className="mt-3 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {factor.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   GBP AND FTSE RELATIONSHIP
========================================================= */

function SterlingMarketRelationship() {
  const scenarios = [
    {
      icon: TrendingDown,

      title: "انخفاض الجنيه الإسترليني",

      symbol: "GBP ↓",

      description:
        "قد ترتفع القيمة المحولة إلى الجنيه للإيرادات الأجنبية لدى بعض الشركات العالمية.",

      background: "border-blue-200 bg-blue-50",

      color: "text-[#176ac8]",
    },
    {
      icon: TrendingUp,

      title: "ارتفاع الجنيه الإسترليني",

      symbol: "GBP ↑",

      description:
        "قد تنخفض القيمة المحولة إلى الجنيه للإيرادات المحققة بعملات أجنبية لدى تلك الشركات.",

      background:
        "border-emerald-200 bg-emerald-50",

      color: "text-[#14876b]",
    },
  ];

  return (
    <Panel
      title="كيف يمكن أن تؤثر حركة الجنيه على الأسهم البريطانية؟"
      subtitle="أثر محتمل لتحويل الإيرادات الخارجية"
      icon={<ArrowLeftRight size={25} />}
      footer={
        <>
          العلاقة ليست ثابتة أو مضمونة.
          تتأثر النتائج بمصادر إيرادات
          الشركات وتكاليفها وتحوطاتها
          المالية وظروف الاقتصاد العالمي.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {scenarios.map((scenario) => {
          const Icon = scenario.icon;

          return (
            <div
              key={scenario.title}
              className={`flex min-w-0 flex-col rounded-xl border p-3 sm:p-4 ${scenario.background}`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <Icon
                  size={23}
                  className={`shrink-0 ${scenario.color}`}
                />

                <div className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[15px]">
                  {scenario.title}
                </div>
              </div>

              <div
                dir="ltr"
                className={`mt-3 text-center text-[26px] font-black sm:text-[36px] ${scenario.color}`}
              >
                {scenario.symbol}
              </div>

              <div className="mt-3 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
                {scenario.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   BROKER ALARAB MARKET TOOLS
========================================================= */

function BritishMarketTools() {
  const tools = [
    {
      icon: Landmark,

      title: "أسعار الفائدة العالمية",

      description:
        "متابعة سعر الفائدة لدى بنك إنجلترا ومواعيد اجتماعات البنوك المركزية.",

      href: LINKS.interestRates,
    },
    {
      icon: CalendarDays,

      title: "التقويم الاقتصادي",

      description:
        "متابعة بيانات التضخم والوظائف والنمو الاقتصادي في المملكة المتحدة.",

      href: LINKS.economicCalendar,
    },
        {
      icon: Clock3,
      title: "ساعات تداول الأسواق العالمية",
      description:
        "متابعة مواعيد افتتاح وإغلاق الأسواق المالية حسب التوقيت المحلي.",
      href: LINKS.marketHours,
    },
    {
      icon: ShieldCheck,
      title: "تراخيص شركات التداول",
      description:
        "التعرف على الجهات الرقابية المالية والتحقق من تراخيص الوسطاء.",
      href: LINKS.licenses,
    },
  ];

  return (
    <Panel
      title="أدوات بروكر العرب لمتابعة السوق البريطاني"
      icon={<Layers3 size={25} />}
    >
      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:grid-cols-2 sm:p-4">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 !no-underline transition hover:border-[#176ac8] hover:bg-blue-50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={24} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                  {tool.title}
                </div>
                <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                  {tool.description}
                </div>
              </div>
              <ArrowLeft size={17} className="shrink-0 text-[#176ac8]" />
            </Link>
          );
        })}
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
      icon: Clock3,
      title: "جلسة لندن للفوركس – ساعات التداول وأهم العملات",
      href: LINKS.londonForex,
    },
    {
      icon: Globe2,
      title: "جلسة نيويورك في الفوركس وأوقات التداول",
      href: LINKS.newYorkForex,
    },
    {
      icon: Landmark,
      title: "مواعيد فتح وإغلاق البورصة الأمريكية",
      href: LINKS.usStockMarket,
    },
    {
      icon: CalendarDays,
      title: "متى يفتح ويغلق سوق الفوركس؟",
      href: LINKS.forexMarketHours,
    },
    {
      icon: Wallet,
      title: "رسوم تبييت صفقات الفوركس وكيفية حسابها",
      href: LINKS.swapFees,
    },
    {
      icon: AlertTriangle,
      title: "مخاطر التداول بالرافعة المالية العالية",
      href: LINKS.leverageRisk,
    },
  ];

  return (
    <Panel title="مقالات وأدلة مرتبطة بالأسواق العالمية" icon={<BookOpen size={25} />}>
      <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {articles.map((article) => {
          const Icon = article.icon;

          return (
            <Link
              key={article.href}
              href={article.href}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:border-[#176ac8] hover:bg-blue-50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#176ac8]">
                <Icon size={22} />
              </div>
              <div className="min-w-0 flex-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                {article.title}
              </div>
              <ArrowLeft size={16} className="shrink-0 text-[#176ac8]" />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function ArticleReferences() {
  const sources = [
    {
      name: "London Stock Exchange",
      description:
        "التقويم الرسمي لأيام التداول والعطلات ومواعيد الإغلاق المبكر في بورصة لندن.",
      url: "https://www.londonstockexchange.com/en/resources/markets-products/business-days",
    },
    {
      name: "FTSE Russell — LSEG",
      description:
        "المعلومات الرسمية حول مؤشرات الأسهم البريطانية ومكوناتها ومنهجية تغطية السوق.",
      url: "https://www.lseg.com/en/ftse-russell/indices/uk",
    },
  ];

  return (
    <div className="!my-5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#102747] sm:text-[15px]">
        <Info size={20} className="shrink-0 text-[#176ac8]" />
        المصادر الرسمية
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
            <ExternalLink size={16} className="mt-1 shrink-0 text-[#176ac8]" />
            <div className="min-w-0">
              <div dir="ltr" className="text-right text-[12px] font-black leading-6 text-[#176ac8] sm:text-[13px]">
                {source.name}
              </div>
              <div className="mt-1 text-[11px] leading-6 text-slate-600">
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
    question: "متى تفتح وتغلق بورصة لندن؟",
    answer:
      "تبدأ جلسة التداول المستمر الاعتيادية في السوق الرئيسية لبورصة لندن عند الساعة الثامنة صباحاً وتنتهي عند الرابعة والنصف مساءً بتوقيت لندن المحلي، من الاثنين إلى الجمعة، باستثناء العطلات الرسمية وأيام التداول المختصرة. وقد تستمر إجراءات مزاد الإغلاق بعد الساعة 16:30.",
  },
  {
    question: "متى تفتح بورصة لندن بتوقيت السعودية؟",
    answer:
      "تفتح بورصة لندن عند الساعة العاشرة صباحاً وتغلق جلسة التداول المستمر عند السادسة والنصف مساءً بتوقيت السعودية خلال التوقيت الصيفي البريطاني. أما خلال التوقيت الشتوي فتفتح عند الحادية عشرة صباحاً وتغلق عند السابعة والنصف مساءً.",
  },
  {
    question: "متى تفتح بورصة لندن بتوقيت الإمارات؟",
    answer:
      "تفتح بورصة لندن عند الساعة الحادية عشرة صباحاً وتغلق جلسة التداول المستمر عند السابعة والنصف مساءً بتوقيت الإمارات خلال الصيف البريطاني. وخلال الشتاء البريطاني تفتح عند الثانية عشرة ظهراً وتغلق عند الثامنة والنصف مساءً.",
  },
  {
    question: "هل تعمل بورصة لندن يوم السبت والأحد؟",
    answer:
      "لا تعمل جلسة التداول الاعتيادية للأسهم في بورصة لندن يومي السبت والأحد. وتعمل عادة من الاثنين إلى الجمعة باستثناء العطلات الرسمية. وقد تختلف ساعات بعض المنتجات وعقود الفروقات المتاحة لدى شركات الوساطة.",
  },
  {
    question: "ما الفرق بين بورصة لندن وجلسة لندن للفوركس؟",
    answer:
      "بورصة لندن سوق منظمة لتداول الأسهم والأوراق المالية، وتعمل وفق ساعات رسمية محددة. أما جلسة لندن للفوركس فهي فترة نشاط في سوق العملات الأجنبية العالمي غير المركزي، وتمتد وفق التعريف الشائع من الثامنة صباحاً إلى الخامسة مساءً بتوقيت لندن.",
  },
  {
    question: "ما هو مؤشر فوتسي 100 FTSE 100؟",
    answer:
      "مؤشر FTSE 100 هو مؤشر يقيس أداء أكبر 100 شركة مؤهلة ضمن سلسلة مؤشرات السوق البريطانية وفق منهجية FTSE Russell. وتتأثر حركته بأداء الشركات المكونة له وأوزانها السوقية والعوامل الاقتصادية والمالية العالمية.",
  },
  {
    question: "هل يمكن تداول مؤشر بورصة لندن عبر شركات الفوركس؟",
    answer:
      "توفر بعض شركات الفوركس عقود فروقات مرتبطة بمؤشر FTSE 100 تحت رموز مثل UK100 أو FTSE100، بحسب المنصة والوسيط. ولا يمنح عقد الفروقات ملكية الأسهم المكونة للمؤشر. وتختلف ساعات التداول وقيمة النقطة والهامش والتكاليف حسب مواصفات العقد والكيان القانوني.",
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
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default function LondonStockExchangePage() {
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
          <ArticleStructuredData config={ARTICLE_SEO} />
          <FAQStructuredData />
        </>
      }
      introduction={
        <>
          <Paragraph>
            تعد بورصة لندن للأوراق المالية واحدة من أبرز الأسواق المالية العالمية، وتضم شركات بريطانية ودولية تعمل في قطاعات البنوك والطاقة والتعدين والأدوية والتكنولوجيا والخدمات المالية.
          </Paragraph>

          <Paragraph>
            وتحظى السوق البريطانية باهتمام المتداولين في الدول العربية، سواء من خلال تداول الأسهم البريطانية أو المضاربة على حركة المؤشرات الرئيسية مثل مؤشر فوتسي 100.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب، نستعرض{" "}
            <Strong>ساعات تداول بورصة لندن بتوقيت الدول العربية</Strong>
            ، وعطلات السوق لعام 2027، وأهم المؤشرات والشركات المدرجة، والفرق بين بورصة لندن وجلسة لندن في سوق الفوركس.
          </Paragraph>
        </>
      }
    >

      {/* SECTION 01 */}

      <ArticleSection
        id="what-is-london-stock-exchange"
        eyebrow="السوق المالي البريطاني"
        title="ما هي بورصة لندن للأوراق المالية؟"
      >
        <Paragraph>
          بورصة لندن London Stock Exchange، المعروفة اختصاراً باسم LSE، هي سوق منظمة للأوراق المالية تتيح للشركات جمع رؤوس الأموال من خلال إدراج أسهمها وأوراقها المالية، وتوفر للمستثمرين إمكانية تداول الأدوات المدرجة وفق الأنظمة المعتمدة.
        </Paragraph>

        <Paragraph>
          وتعود الجذور التاريخية لتداول الأوراق المالية في لندن إلى القرن السابع عشر، بينما تأسست البورصة رسمياً عام 1801. وتعد اليوم جزءاً من مجموعة London Stock Exchange Group المعروفة باسم LSEG.
        </Paragraph>

        <ExchangeOverview />

        <SubHeading>ما الأدوات المالية المتداولة في بورصة لندن؟</SubHeading>

        <Paragraph>
          تشمل الأدوات المدرجة الأسهم وصناديق الاستثمار المتداولة والسندات وغيرها من الأوراق المالية. وتضم البورصة السوق الرئيسية Main Market وسوق AIM المخصصة بصورة أساسية للشركات النامية، وفق متطلبات إدراج مختلفة.
        </Paragraph>

        <Note title="بورصة لندن ليست سوق الفوركس">
          بورصة لندن سوق منظمة للأوراق المالية، بينما يشير مصطلح جلسة لندن للفوركس إلى فترة نشاط في سوق العملات العالمية. وسنوضح الفرق بينهما بالتفصيل في القسم السابع.
        </Note>
      </ArticleSection>

      {/* SECTION 02 */}

      <ArticleSection
        id="london-stock-exchange-hours"
        eyebrow="ساعات التداول الرسمية"
        title="متى تفتح وتغلق بورصة لندن؟"
      >
        <Paragraph>
          تبدأ جلسة التداول المستمر الاعتيادية في السوق الرئيسية لبورصة لندن عند الساعة 08:00 صباحاً وتنتهي عند الساعة 16:30 مساءً بالتوقيت المحلي للندن، من الاثنين إلى الجمعة، باستثناء العطلات الرسمية وأيام الإغلاق المبكر.
        </Paragraph>

        <Paragraph>
          وتبلغ مدة جلسة التداول المستمر ثماني ساعات ونصف، دون احتساب مراحل المزادات التي تسبق افتتاح السوق أو تتبع انتهاء الجلسة الرئيسية.
        </Paragraph>

        <TradingDayTimeline />

        <SubHeading>ما الفرق بين مزاد الافتتاح والتداول المستمر؟</SubHeading>

        <Paragraph>
          يهدف مزاد الافتتاح إلى تجميع أوامر السوق وتحديد سعر افتتاح الأوراق المالية المؤهلة. وبعد ذلك تبدأ مرحلة التداول المستمر، التي تتغير فيها الأسعار وفق أوامر الشراء والبيع المنفذة.
        </Paragraph>

        <Paragraph>
          وعند انتهاء الجلسة الرئيسية تبدأ إجراءات مزاد الإغلاق لبعض الأوراق المالية لتحديد أسعار الإغلاق الرسمية وفق القواعد المعتمدة. وقد تمتد هذه الإجراءات بعد الساعة 16:30.
        </Paragraph>

        <Note title="ساعات تداول المؤشرات لدى الوسطاء">
          قد توفر شركات عقود الفروقات ساعات تداول أطول على المؤشرات البريطانية مقارنة بساعات بورصة لندن الرسمية. لذلك يجب التمييز بين ساعات السوق الأساسية وساعات العقد المتاح لدى شركة التداول.
        </Note>
      </ArticleSection>

      {/* SECTION 03 */}

      <ArticleSection
        id="london-stock-exchange-arab-times"
        eyebrow="توقيت الدول العربية"
        title="ساعات تداول بورصة لندن بتوقيت الدول العربية"
      >
        <Paragraph>
          تختلف مواعيد فتح وإغلاق السوق البريطاني بالنسبة للمتداولين العرب حسب المنطقة الزمنية لكل دولة، وكذلك بحسب تطبيق التوقيت الصيفي أو الشتوي في المملكة المتحدة.
        </Paragraph>

        <ArabTradingHoursTable />

        <SubHeading>ساعات بورصة لندن بتوقيت السعودية والكويت وقطر</SubHeading>

        <Paragraph>
          تعمل هذه الدول وفق توقيت UTC+3 طوال العام. وتبدأ جلسة بورصة لندن الرئيسية عند العاشرة صباحاً خلال الصيف البريطاني والحادية عشرة صباحاً خلال الشتاء البريطاني.
        </Paragraph>

        <SubHeading>ساعات بورصة لندن بتوقيت الإمارات</SubHeading>

        <Paragraph>
          تبدأ الجلسة الرئيسية عند الحادية عشرة صباحاً خلال الصيف البريطاني، وعند الثانية عشرة ظهراً خلال الشتاء البريطاني، بتوقيت الإمارات المحلي.
        </Paragraph>

        <SubHeading>ساعات بورصة لندن بتوقيت مصر والمغرب</SubHeading>

        <Paragraph>
          تتغير فروقات التوقيت في مصر والمغرب نتيجة قواعد تغيير الساعة المحلية، التي لا تتزامن دائماً مع التوقيت الصيفي البريطاني. لذلك يعرض الجدول حالتي التوقيت لكل منهما.
        </Paragraph>

        <Paragraph>
          ويمكن استخدام أداة{" "}
          <InternalLink href={LINKS.marketHours}>
            ساعات تداول الأسواق العالمية حسب توقيتك
          </InternalLink>{" "}
          لمتابعة مواعيد الأسواق دون الحاجة إلى حساب فروقات التوقيت يدوياً.
        </Paragraph>
      </ArticleSection>

      {/* SECTION 04 */}

      <ArticleSection
        id="london-stock-exchange-holidays"
        eyebrow="التقويم السنوي للسوق"
        title="التوقيت الصيفي والشتوي وعطلات بورصة لندن 2027"
      >
        <Paragraph>
          تعتمد المملكة المتحدة توقيت غرينتش GMT خلال الشتاء، وتنتقل إلى التوقيت الصيفي البريطاني BST خلال جزء من العام، ما يؤدي إلى تغير ساعات بورصة لندن بالنسبة للدول التي تعتمد توقيتاً ثابتاً.
        </Paragraph>

        <BritishDaylightSaving />

        <SubHeading>عطلات بورصة لندن لعام 2027</SubHeading>

        <Paragraph>
          وفق التقويم المنشور رسمياً من بورصة لندن، يتضمن عام 2027 ثمانية أيام إغلاق كاملة للسوق، بالإضافة إلى يومين مختصرين تبدأ فيهما إجراءات الإغلاق عند الساعة 12:30 ظهراً بتوقيت لندن.
        </Paragraph>

        <LondonHolidaysTable />

        <EarlyClosingHours />

        <Note title="انتبه إلى اختلاف عطلات الأسواق">
          لا تتطابق عطلات بورصة لندن بالضرورة مع عطلات البورصات الأمريكية أو الأسواق العربية. وقد تظل بعض أدوات الفوركس متاحة للتداول خلال عطلة السوق البريطاني، وفق ساعات الوسيط وظروف السيولة.
        </Note>
      </ArticleSection>

      {/* SECTION 05 */}

      <ArticleSection
        id="london-stock-exchange-indices"
        eyebrow="مؤشرات الأسهم البريطانية"
        title="ما هي أهم مؤشرات بورصة لندن؟"
      >
        <Paragraph>
          تستخدم مؤشرات FTSE لقياس أداء مجموعات مختلفة من الشركات البريطانية المؤهلة، وتوفر صورة عن اتجاهات السوق وأداء الشركات الكبرى والمتوسطة والصغيرة.
        </Paragraph>

        <BritishIndicesOverview />

        <SubHeading>مؤشر فوتسي 100 — FTSE 100</SubHeading>

        <Paragraph>
          يعد مؤشر فوتسي 100 من أشهر مؤشرات الأسهم البريطانية. ويتابع أداء أكبر 100 شركة مؤهلة وفق القيمة السوقية وقواعد الإدراج المعتمدة لدى FTSE Russell، مع تطبيق أوزان المؤشر وفق منهجيته.
        </Paragraph>

        <Paragraph>
          وتحقق العديد من الشركات المكونة له إيرادات من خارج المملكة المتحدة، ولذلك لا يعتمد أداؤه على الاقتصاد البريطاني وحده، بل يتأثر أيضاً بالاقتصاد العالمي وأسعار العملات والسلع.
        </Paragraph>

        <SubHeading>مؤشر فوتسي 250 — FTSE 250</SubHeading>

        <Paragraph>
          يضم مؤشر فوتسي 250 الشركات المؤهلة التالية بعد مكونات فوتسي 100. ويستخدم لمتابعة قطاع الشركات متوسطة القيمة السوقية، الذي يكون في كثير من الحالات أكثر ارتباطاً بالاقتصاد البريطاني المحلي.
        </Paragraph>

        <SubHeading>مؤشرات FTSE 350 وFTSE All-Share</SubHeading>

        <Paragraph>
          يجمع مؤشر FTSE 350 مكونات فوتسي 100 وفوتسي 250، بينما يضيف مؤشر FTSE All-Share الشركات المؤهلة ضمن FTSE SmallCap، ليغطي نحو 98 إلى 99% من القيمة السوقية البريطانية وفق تعريف سلسلة المؤشرات.
        </Paragraph>

        <FTSEIndexStructure />

        <Note title="المؤشر ليس البورصة نفسها">
          مؤشر FTSE 100 يقيس أداء مجموعة محددة من الأسهم، بينما تضم بورصة لندن أوراقاً مالية وشركات إضافية لا تدخل بالضرورة ضمن مكونات المؤشر.
        </Note>
      </ArticleSection>

      {/* SECTION 06 */}

      <ArticleSection
        id="major-british-stocks"
        eyebrow="الشركات والقطاعات الاقتصادية"
        title="أبرز الأسهم والشركات المدرجة في بورصة لندن"
      >
        <Paragraph>
          تضم السوق البريطانية شركات عالمية معروفة في قطاعات اقتصادية متنوعة، من بينها البنوك والخدمات المالية والطاقة والأدوية والتعدين والسلع الاستهلاكية.
        </Paragraph>

        <BritishStocksTable />

        <Paragraph>
          ويؤدي اختلاف القطاعات وأحجام الشركات وأوزانها داخل المؤشرات إلى تفاوت تأثير تحركات الأسهم الفردية على أداء السوق البريطانية.
        </Paragraph>

        <Paragraph>
          كما تخضع مكونات مؤشرات فوتسي لمراجعات دورية، وقد تتغير نتيجة تحركات القيمة السوقية والإدراجات الجديدة والتغيرات في أهلية الشركات.
        </Paragraph>

        <Note title="تسعير الأسهم البريطانية">
          يتم تسعير العديد من الأسهم المدرجة في بورصة لندن بالبنس البريطاني GBX. وكل 100 بنس تعادل جنيهاً إسترلينياً واحداً GBP. لذلك من المهم الانتباه إلى وحدة تسعير السهم عند حساب القيمة والأرباح والخسائر.
        </Note>
      </ArticleSection>

      {/* SECTION 07 */}

      <ArticleSection
        id="lse-vs-forex-session"
        eyebrow="الفرق بين أسواق الأسهم والعملات"
        title="الفرق بين بورصة لندن وجلسة لندن للفوركس"
      >
        <Paragraph>
          يخلط بعض المتداولين بين افتتاح بورصة لندن وافتتاح جلسة لندن للفوركس، لأن كلاهما يبدأ عادة عند الساعة الثامنة صباحاً بتوقيت لندن. لكنهما يمثلان سوقين مختلفين من حيث طبيعة الأصول وآليات التداول.
        </Paragraph>

        <LondonMarketHoursComparison />

        <StockExchangeForexComparison />

        <Paragraph>
          تركز{" "}
          <InternalLink href={LINKS.londonForex}>
            جلسة لندن للفوركس
          </InternalLink>{" "}
          على نشاط تداول العملات العالمية، ولا يقتصر التداول خلالها على مؤسسة أو بورصة واحدة.
        </Paragraph>

        <Paragraph>
          وينطبق الفرق نفسه على{" "}
          <InternalLink href={LINKS.newYorkForex}>
            جلسة نيويورك في الفوركس
          </InternalLink>{" "}
          مقارنة بساعات بورصة نيويورك وناسداك.
        </Paragraph>

        <SubHeading>مقارنة بورصة لندن بالبورصات العالمية</SubHeading>

        <GlobalStockExchangesComparison />

        <Paragraph>
          وللتعرف على مواعيد تداول الأسهم الأمريكية والتوقيت الصيفي والعطلات، يمكنك الرجوع إلى دليل{" "}
          <InternalLink href={LINKS.usStockMarket}>
            مواعيد فتح وإغلاق البورصة الأمريكية بتوقيت الدول العربية
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* SECTION 08 */}

      <ArticleSection
        id="how-to-trade-uk-indices"
        eyebrow="تداول الأسهم والمؤشرات"
        title="كيفية تداول الأسهم والمؤشرات البريطانية عبر شركات التداول"
      >
        <Paragraph>
          يمكن الوصول إلى السوق البريطانية عبر وسطاء يوفرون شراء الأسهم الفعلية، أو عبر أدوات مالية مشتقة تتيح التعرض لحركة أسعار الأسهم والمؤشرات دون امتلاك الأصول الأساسية.
        </Paragraph>

        <BritishTradingMethods />

        <SubHeading>تداول مؤشر UK100 عبر شركات الفوركس</SubHeading>

        <Paragraph>
          توفر بعض شركات الفوركس وعقود الفروقات أدوات مرتبطة بمؤشر FTSE 100 تحت رموز مثل UK100 أو FTSE100. وتختلف تسمية الأداة وساعات تداولها وحجم العقد وقيمة النقطة بحسب الوسيط.
        </Paragraph>

        <FTSETradingExample />

        <SubHeading>ما هي تكاليف تداول المؤشرات البريطانية؟</SubHeading>

        <Paragraph>
          تعتمد التكلفة الإجمالية على السبريد والعمولات ورسوم التمويل المحتملة وتحويل العملات، إضافة إلى ظروف تنفيذ الأوامر. وقد تختلف شروط العقود النقدية للمؤشرات عن العقود المرتبطة بأسعار العقود الآجلة.
        </Paragraph>

        <IndexTradingCosts />

        <Paragraph>
          ويمكن التعرف على آلية التمويل من خلال دليل{" "}
          <InternalLink href={LINKS.swapFees}>
            رسوم تبييت صفقات الفوركس وكيفية حسابها
          </InternalLink>
          ، مع مراعاة اختلاف مواصفات التمويل بين العملات والمؤشرات.
        </Paragraph>

        <IndexBrokersCTA />

        <Paragraph>
          عند تقييم{" "}
          <InternalLink href={LINKS.brokers}>
            شركات التداول
          </InternalLink>
          ، من المهم التحقق من الترخيص والكيان القانوني ومواصفات عقد المؤشر والتكاليف الفعلية والحماية المتاحة للعملاء.
        </Paragraph>

        <Note title="مخاطر تداول المؤشرات بالرافعة المالية">
          قد تؤدي الرافعة المالية إلى تضخيم الأرباح والخسائر، وقد تحدث تحركات سعرية سريعة أو فجوات سعرية خارج ساعات السوق الأساسية. اقرأ المزيد في دليل{" "}
          <InternalLink href={LINKS.leverageRisk}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>
          .
        </Note>
      </ArticleSection>

      {/* SECTION 09 */}

      <ArticleSection
        id="economic-factors"
        eyebrow="الاقتصاد والسياسة النقدية"
        title="ما العوامل الاقتصادية المؤثرة في بورصة لندن؟"
      >
        <Paragraph>
          تتأثر الأسهم البريطانية ومؤشرات فوتسي بمجموعة من العوامل المحلية والعالمية، أبرزها قرارات السياسة النقدية والتضخم والنمو الاقتصادي ونتائج أعمال الشركات وأسعار العملات والسلع.
        </Paragraph>

        <BritishMarketFactors />

        <SubHeading>تأثير قرارات بنك إنجلترا على السوق البريطاني</SubHeading>

        <Paragraph>
          تؤثر أسعار الفائدة على تكلفة الاقتراض والتمويل وتقييم الأصول المالية. وقد تتفاعل الأسهم مع قرارات بنك إنجلترا بصورة مختلفة بحسب توقعات المستثمرين والقطاعات الاقتصادية وظروف السوق.
        </Paragraph>

        <Paragraph>
          ولا يعتمد تأثير قرار الفائدة على الرفع أو الخفض فقط، بل على مدى اختلاف القرار والتوجيهات المستقبلية عن توقعات السوق قبل الإعلان.
        </Paragraph>

        <SubHeading>العلاقة بين الجنيه الإسترليني ومؤشر فوتسي</SubHeading>

        <Paragraph>
          نظراً إلى اعتماد عدد من الشركات الكبرى المدرجة في السوق البريطانية على الإيرادات الخارجية، يمكن أن يؤثر تغير سعر الجنيه الإسترليني على القيمة المحولة لهذه الإيرادات عند إعداد النتائج المالية.
        </Paragraph>

        <SterlingMarketRelationship />

        <Paragraph>
          ويمكن متابعة قرارات بنك إنجلترا والبيانات الاقتصادية البريطانية من خلال أدوات بروكر العرب التالية.
        </Paragraph>

        <BritishMarketTools />

        <SubHeading>خلاصة بروكر العرب</SubHeading>

        <Paragraph>
          تمثل بورصة لندن جزءاً مهماً من منظومة الأسواق المالية العالمية، وتوفر مؤشراتها الرئيسية وسيلة لمتابعة أداء مجموعات متنوعة من الشركات البريطانية.
        </Paragraph>

        <Paragraph>
          ويساعد فهم ساعات التداول والعطلات وفروقات التوقيت على متابعة حركة السوق بصورة أفضل، بينما يظل التمييز بين الأسهم الفعلية وعقود المؤشرات وبين بورصة لندن وجلسات الفوركس أساسياً لفهم طبيعة التداول وتكاليفه ومخاطره.
        </Paragraph>

        <RelatedArticles />
      </ArticleSection>

      {/* SECTION 10 */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول بورصة لندن وساعات التداول"
      >
        <div className="space-y-3">
          {FAQs.map((faq) => (
            <FAQItem key={faq.question} question={faq.question}>
              {faq.answer}
            </FAQItem>
          ))}
        </div>

        <ArticleReferences />

        <div className="!my-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <AlertTriangle size={22} className="mt-1 shrink-0 text-amber-700" />
          <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px] sm:leading-7">
            <strong>تنويه المخاطر:</strong>{" "}
            المعلومات الواردة في هذه المقالة لأغراض تعليمية وإعلامية، ولا تمثل توصية بشراء أو بيع أي أصل مالي. وقد تتغير ساعات التداول والعطلات ومكونات المؤشرات. كما أن تداول عقود الفروقات والمنتجات ذات الرافعة المالية ينطوي على مخاطر مرتفعة وقد يؤدي إلى خسارة رأس المال. يجب التحقق من مواصفات الأدوات المالية والتراخيص وشروط التداول قبل التعامل مع أي وسيط.
          </div>
        </div>
      </ArticleSection>

    </ArticleLayout>
  );
}

/* =========================================================
   END ARTICLE
========================================================= */