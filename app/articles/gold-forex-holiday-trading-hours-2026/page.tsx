import type { ReactNode } from "react";
import Link from "next/link";

import {
  CalendarDays,
  Clock3,
  Globe2,
  Coins,
  ArrowLeftRight,
  ArrowLeft,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Wallet,
  BookOpen,
  Info,
  Building2,
  CalendarClock,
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
   GOLD AND FOREX HOLIDAY TRADING HOURS 2026
   ARABIC ARTICLE
========================================================= */

export const revalidate = 3600;

const SLUG = "gold-forex-holiday-trading-hours-2026";

const HERO_IMAGE = `/articles/${SLUG}.webp`;

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles/category/markets-economy";

const ARTICLE = {
  title: "مواعيد تداول الذهب والفوركس في أعياد 2026",

  seoTitle: "مواعيد تداول الذهب والفوركس في أعياد 2026",

  shortTitle: "مواعيد تداول الذهب والفوركس في الأعياد",

  titleMain: "مواعيد تداول الذهب والفوركس",

  titleHighlight: "في أعياد 2026",

  description:
    "تعرف على مواعيد إغلاق وافتتاح سوق الذهب والفوركس خلال عطلات عيد الميلاد 2026 ورأس السنة 2027، وساعات التداول بتوقيت السعودية والإمارات والدول العربية.",

  subcategory: CATEGORY,

  articleType: "مواعيد الأسواق المالية",

  breadcrumb: "مواعيد التداول في أعياد 2026",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-17",

  modified: "2026-12-17",

  heroAlt:
    "مواعيد تداول الذهب والفوركس خلال عطلات عيد الميلاد 2026 ورأس السنة 2027",

  heroCaption:
    "تتغير ساعات تداول الذهب والعملات خلال عطلات نهاية العام بسبب إغلاق المؤسسات المالية وتراجع السيولة العالمية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  marketHours: "/tools/market-hours",

  economicCalendar: "/tools/economic-calendar",

  londonForex: "/articles/london-forex-session",

  newYorkForex: "/articles/new-york-forex-session",

  londonStockExchange: "/articles/london-stock-exchange-hours",

  usStockMarket: "/articles/us-stock-market-hours",

  swapFees: "/articles/forex-swap-fees-calculation",

  leverageRisk: "/articles/high-leverage-trading-risks",

  brokers: "/brokers",

  bestBrokers: "/best-brokers",

  compareAccounts: "/compare-accounts",

  xs: "/brokers/xs",

  pepperstone: "/brokers/pepperstone",
};

const SOURCES = {
  xs: "https://www.xs.com/en/accounts/trading-hours/normal/",

  pepperstone:
    "https://pepperstone.com/en-gb/about-us/trading-hours/",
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
    "تداول الذهب",
    "سوق الفوركس",
    "عطلات الأسواق المالية",
    "عيد الميلاد 2026",
    "رأس السنة 2027",
    "ساعات التداول",
  ],

  keywords: [
    "مواعيد تداول الذهب والفوركس في أعياد 2026",
    "مواعيد إغلاق سوق الذهب 2026",
    "متى يفتح سوق الذهب بعد الكريسماس",
    "متى يغلق سوق الذهب في عيد الميلاد",
    "عطلات سوق الفوركس 2026",
    "إغلاق سوق الفوركس في الكريسماس",
    "مواعيد تداول الذهب في رأس السنة 2027",
    "متى يفتح سوق الفوركس بعد رأس السنة",
    "متى يفتح سوق الذهب بعد رأس السنة",
    "مواعيد تداول الذهب بتوقيت السعودية",
    "مواعيد تداول الذهب بتوقيت الإمارات",
    "هل سوق الذهب مغلق يوم 25 ديسمبر",
    "هل الفوركس مغلق يوم 1 يناير",
    "إجازات سوق الفوركس ديسمبر 2026",
    "عطلات تداول الذهب 2026",
    "ساعات تداول XAUUSD",
    "Christmas Forex Trading Hours 2026",
    "New Year Gold Trading Hours 2027",
  ],

  about: [
    {
      "@type": "Thing",
      name: "سوق الفوركس",
    },
    {
      "@type": "Thing",
      name: "تداول الذهب XAUUSD",
    },
    {
      "@type": "Thing",
      name: "عطلات الأسواق المالية",
    },
    {
      "@type": "Thing",
      name: "ساعات تداول العملات",
    },
    {
      "@type": "Thing",
      name: "عيد الميلاد ورأس السنة",
    },
  ],
};

export const metadata = createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "holiday-trading-summary",
    label: "ملخص مواعيد تداول الذهب والفوركس",
  },
  {
    id: "december-2026-holiday-calendar",
    label: "جدول عطلات الأسواق المالية",
  },
  {
    id: "gold-christmas-trading-hours",
    label: "مواعيد تداول الذهب في عيد الميلاد",
  },
  {
    id: "forex-christmas-trading-hours",
    label: "مواعيد تداول الفوركس في عيد الميلاد",
  },
  {
    id: "new-year-trading-hours",
    label: "مواعيد التداول في رأس السنة 2027",
  },
  {
    id: "arab-countries-trading-hours",
    label: "مواعيد التداول بتوقيت الدول العربية",
  },
  {
    id: "broker-holiday-trading-hours",
    label: "مواعيد التداول لدى شركات الفوركس",
  },
  {
    id: "holiday-liquidity-and-spreads",
    label: "تأثير العطلات على السيولة والسبريد",
  },
  {
    id: "open-positions-during-holidays",
    label: "التعامل مع الصفقات المفتوحة",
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
      <div className="flex items-center gap-3 bg-[#102747] px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div className="shrink-0 text-[#e8bd64]">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-black leading-6 !text-white sm:text-[17px]">
            {title}
          </div>

          {subtitle && (
            <div className="mt-1 text-[10px] leading-5 !text-slate-300 sm:text-[12px]">
              {subtitle}
            </div>
          )}
        </div>
      </div>

      {children}

      {footer && (
        <div className="border-t border-slate-200 bg-[#f8fafc] px-3 py-2.5 text-[10px] leading-6 text-slate-600 sm:px-4 sm:text-[12px]">
          {footer}
        </div>
      )}
    </div>
  );
}

function CountryFlag({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w80/${code}.png`}
      alt={`علم ${name}`}
      width={34}
      height={23}
      loading="lazy"
      decoding="async"
      className="!m-0 h-[18px] w-[27px] shrink-0 rounded-sm object-contain sm:h-[23px] sm:w-[34px]"
    />
  );
}

type Status = "closed" | "normal" | "early" | "expected";

function TradingStatus({
  status,
  children,
}: {
  status: Status;
  children: ReactNode;
}) {
  const colors = {
    closed: "bg-red-50 text-red-700",
    normal: "bg-emerald-50 text-emerald-700",
    early: "bg-amber-50 text-amber-700",
    expected: "bg-blue-50 text-blue-700",
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md px-1.5 py-1 text-center text-[10px] font-black leading-5 sm:px-2.5 sm:text-[12px] ${colors[status]}`}
    >
      {children}
    </span>
  );
}

/* =========================================================
   LAST VERIFIED DATE
========================================================= */

function LastVerifiedNotice() {
  return (
    <div className="!my-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-3 sm:px-4">
      <CheckCircle2
        size={22}
        className="mt-0.5 shrink-0 text-emerald-700"
      />

      <div className="min-w-0">
        <div className="text-[12px] font-black text-emerald-800 sm:text-[14px]">
          آخر تحقق من المواعيد: 17 ديسمبر 2026
        </div>

        <div className="mt-1 text-[11px] leading-6 text-emerald-800 sm:text-[12px]">
          المعلومات مبنية على جداول العطلات المنشورة لدى
          شركات التداول المذكورة في المقالة. قد تعلن الشركات
          تعديلات إضافية قبل موعد العطلة.
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   HOLIDAY QUICK SUMMARY
========================================================= */

function HolidayQuickSummary() {
  const items = [
    {
      date: "24 ديسمبر",
      title: "ليلة عيد الميلاد",
      value: "إغلاق مبكر للذهب",
      description: "وفق جدولي XS وPepperstone",
      icon: Clock3,
      color: "border-amber-200 bg-amber-50",
      text: "text-amber-700",
    },
    {
      date: "25 ديسمبر",
      title: "عيد الميلاد",
      value: "الذهب والفوركس مغلقان",
      description: "وفق جدول XS",
      icon: CalendarDays,
      color: "border-red-200 bg-red-50",
      text: "text-red-700",
    },
    {
      date: "31 ديسمبر",
      title: "ليلة رأس السنة",
      value: "المواعيد تختلف",
      description: "بحسب شركة التداول",
      icon: CalendarClock,
      color: "border-blue-200 bg-blue-50",
      text: "text-[#176ac8]",
    },
    {
      date: "1 يناير 2027",
      title: "رأس السنة",
      value: "الذهب والفوركس مغلقان",
      description: "وفق جدول XS",
      icon: CalendarDays,
      color: "border-red-200 bg-red-50",
      text: "text-red-700",
    },
  ];

  return (
    <Panel
      title="أهم مواعيد التداول خلال عطلات نهاية العام"
      icon={<CalendarDays size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2 p-2.5 sm:gap-3 sm:p-4 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.date}
              className={`flex min-w-0 flex-col rounded-xl border p-2.5 sm:p-4 ${item.color}`}
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={19}
                  className={`shrink-0 ${item.text}`}
                />

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>
              </div>

              <div
                className={`mt-3 text-[19px] font-black leading-7 sm:text-[24px] ${item.text}`}
              >
                {item.date}
              </div>

              <div className="mt-1 text-[11px] font-bold leading-5 text-[#102747] sm:text-[13px]">
                {item.value}
              </div>

              <div className="mt-auto pt-1.5 text-[10px] leading-5 text-slate-600 sm:text-[11px]">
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
   HOLIDAY CALENDAR
========================================================= */

const HOLIDAY_DATES = [
  {
    day: "الخميس",
    date: "24 ديسمبر",
    gold: "إغلاق 20:45",
    goldStatus: "early",
    forex: "اعتيادي",
    forexStatus: "normal",
  },
  {
    day: "الجمعة",
    date: "25 ديسمبر",
    gold: "مغلق",
    goldStatus: "closed",
    forex: "مغلق",
    forexStatus: "closed",
  },
  {
    day: "السبت والأحد",
    date: "26–27 ديسمبر",
    gold: "عطلة أسبوعية",
    goldStatus: "closed",
    forex: "عطلة أسبوعية",
    forexStatus: "closed",
  },
  {
    day: "الاثنين",
    date: "28 ديسمبر",
    gold: "اعتيادي",
    goldStatus: "normal",
    forex: "اعتيادي",
    forexStatus: "normal",
  },
  {
    day: "الثلاثاء",
    date: "29 ديسمبر",
    gold: "اعتيادي",
    goldStatus: "normal",
    forex: "اعتيادي",
    forexStatus: "normal",
  },
  {
    day: "الأربعاء",
    date: "30 ديسمبر",
    gold: "اعتيادي متوقع",
    goldStatus: "expected",
    forex: "اعتيادي متوقع",
    forexStatus: "expected",
  },
  {
    day: "الخميس",
    date: "31 ديسمبر",
    gold: "اعتيادي",
    goldStatus: "normal",
    forex: "اعتيادي",
    forexStatus: "normal",
  },
  {
    day: "الجمعة",
    date: "1 يناير 2027",
    gold: "مغلق",
    goldStatus: "closed",
    forex: "مغلق",
    forexStatus: "closed",
  },
  {
    day: "السبت والأحد",
    date: "2–3 يناير",
    gold: "عطلة أسبوعية",
    goldStatus: "closed",
    forex: "عطلة أسبوعية",
    forexStatus: "closed",
  },
  {
    day: "الاثنين",
    date: "4 يناير",
    gold: "افتتاح متوقع",
    goldStatus: "expected",
    forex: "افتتاح متوقع",
    forexStatus: "expected",
  },
] as const;

function HolidayCalendar() {
  return (
    <Panel
      title="جدول تداول الذهب والفوركس خلال الأعياد"
      subtitle="وفق جدول XS — توقيت الخادم GMT+2"
      icon={<CalendarDays size={25} />}
      footer={
        <>
          التواريخ غير المدرجة في جدول العطلات الخاص بالشركة
          موضحة بحسب الجدول الأسبوعي الاعتيادي المتوقع.
          وقد يبدأ التداول مساء الأحد في بعض المناطق الزمنية.
          المواعيد تخص XS ولا تمثل جميع الوسطاء.
        </>
      }
    >
      <div dir="rtl" className="overflow-hidden">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              <th
                scope="col"
                className="w-[36%] px-1.5 py-3 text-center text-[11px] font-black text-[#102747] sm:text-[13px]"
              >
                التاريخ
              </th>

              <th
                scope="col"
                className="w-[32%] px-1.5 py-3 text-center text-[11px] font-black text-[#102747] sm:text-[13px]"
              >
                الذهب
              </th>

              <th
                scope="col"
                className="w-[32%] px-1.5 py-3 text-center text-[11px] font-black text-[#102747] sm:text-[13px]"
              >
                الفوركس
              </th>
            </tr>
          </thead>

          <tbody>
            {HOLIDAY_DATES.map((row, index) => (
              <tr
                key={row.date}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="px-1 py-2.5 text-center sm:py-3.5"
                >
                  <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                    {row.date}
                  </div>

                  <div className="text-[9px] font-medium leading-4 text-slate-500 sm:text-[11px]">
                    {row.day}
                  </div>
                </th>

                <td className="px-1 py-2 text-center">
                  <TradingStatus status={row.goldStatus}>
                    {row.gold}
                  </TradingStatus>
                </td>

                <td className="px-1 py-2 text-center">
                  <TradingStatus status={row.forexStatus}>
                    {row.forex}
                  </TradingStatus>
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
   CHRISTMAS GOLD CLOSING HOURS
========================================================= */

function ChristmasGoldHours() {
  const hours = [
    {
      title: "التوقيت العالمي UTC",
      value: "18:45",
      code: null,
    },
    {
      title: "مصر",
      value: "20:45",
      code: "eg",
    },
    {
      title: "السعودية",
      value: "21:45",
      code: "sa",
    },
    {
      title: "الإمارات",
      value: "22:45",
      code: "ae",
    },
  ];

  return (
    <Panel
      title="موعد إغلاق الذهب يوم 24 ديسمبر 2026"
      subtitle="وفق الموعد المعلن لدى XS وPepperstone"
      icon={<Coins size={25} />}
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4 sm:p-4">
        {hours.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl border border-amber-100 bg-[#fffbeb] p-3 text-center sm:p-4"
          >
            <div className="flex min-h-[23px] items-center justify-center gap-1.5">
              {item.code ? (
                <CountryFlag
                  code={item.code}
                  name={item.title}
                />
              ) : (
                <Globe2
                  size={22}
                  className="shrink-0 text-[#a56d16]"
                />
              )}

              <div className="text-[11px] font-black text-[#102747] sm:text-[13px]">
                {item.title}
              </div>
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[25px] font-black text-[#ae761e] sm:text-[32px]"
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   EXPECTED MARKET REOPENING
========================================================= */

function MarketReopening({
  date,
  confirmed,
}: {
  date: string;
  confirmed: boolean;
}) {
  const markets = [
    {
      icon: ArrowLeftRight,
      title: "الفوركس",
      server: "00:05",
      utc: "22:05",
      saudi: "01:05",
      emirates: "02:05",
    },
    {
      icon: Coins,
      title: "الذهب XAUUSD",
      server: "01:05",
      utc: "23:05",
      saudi: "02:05",
      emirates: "03:05",
    },
  ];

  return (
    <Panel
      title={`مواعيد الافتتاح المتوقعة يوم ${date}`}
      subtitle={
        confirmed
          ? "أوقات الافتتاح وفق العودة للساعات الاعتيادية لدى XS"
          : "تقدير مبني على الجدول الأسبوعي الاعتيادي لدى XS"
      }
      icon={<Clock3 size={25} />}
      footer={
        <>
          أوقات UTC المذكورة تقع مساء الأحد السابق،
          بينما تقع أوقات السعودية والإمارات صباح
          الاثنين. تبقى أي تعديلات لاحقة من الوسيط
          مقدمة على هذه المواعيد.
        </>
      }
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 sm:gap-4 sm:p-4">
        {markets.map((market) => {
          const Icon = market.icon;

          return (
            <div
              key={market.title}
              className="min-w-0 rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={22}
                  className="shrink-0 text-[#14876b]"
                />

                <div className="text-[12px] font-black text-[#102747] sm:text-[16px]">
                  {market.title}
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-3 text-center text-[28px] font-black text-[#14876b] sm:text-[38px]"
              >
                {market.server}
              </div>

              <div className="text-center text-[10px] text-slate-600 sm:text-[12px]">
                توقيت الخادم GMT+2
              </div>

              <div className="mt-3 space-y-2 border-t border-emerald-200 pt-3">
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <Globe2
                      size={16}
                      className="shrink-0 text-slate-600"
                    />

                    <span className="text-[10px] font-bold text-slate-700 sm:text-[12px]">
                      UTC الأحد
                    </span>
                  </div>

                  <span
                    dir="ltr"
                    className="text-[12px] font-black text-[#102747] sm:text-[15px]"
                  >
                    {market.utc}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <CountryFlag code="sa" name="السعودية" />

                    <span className="text-[10px] font-bold text-slate-700 sm:text-[12px]">
                      السعودية
                    </span>
                  </div>

                  <span
                    dir="ltr"
                    className="text-[12px] font-black text-[#102747] sm:text-[15px]"
                  >
                    {market.saudi}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <CountryFlag code="ae" name="الإمارات" />

                    <span className="text-[10px] font-bold text-slate-700 sm:text-[12px]">
                      الإمارات
                    </span>
                  </div>

                  <span
                    dir="ltr"
                    className="text-[12px] font-black text-[#102747] sm:text-[15px]"
                  >
                    {market.emirates}
                  </span>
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
   NEW YEAR GOLD HOURS
========================================================= */

function NewYearGoldHours() {
  const brokers = [
    {
      name: "XS",
      status: "ساعات اعتيادية",
      statusColor: "text-[#14876b]",
      description:
        "لم يحدد جدول العطلات إغلاقاً مبكراً إضافياً للذهب يوم 31 ديسمبر.",
    },
    {
      name: "Pepperstone",
      status: "21:55 GMT+2",
      statusColor: "text-amber-700",
      description:
        "إغلاق مبكر للذهب، الموافق 22:55 في السعودية و23:55 في الإمارات.",
    },
  ];

  return (
    <Panel
      title="الفرق في مواعيد تداول الذهب يوم 31 ديسمبر"
      icon={<CalendarClock size={25} />}
      footer={
        <>
          يوضح هذا المثال سبب ضرورة الرجوع إلى جدول
          الوسيط الذي تستخدمه، بدلاً من الاعتماد على
          موعد إغلاق موحد لجميع الشركات.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-4">
        {brokers.map((broker) => (
          <div
            key={broker.name}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 sm:p-5"
          >
            <div
              dir="ltr"
              className="text-center text-[16px] font-black text-[#102747] sm:text-[23px]"
            >
              {broker.name}
            </div>

            <div
              className={`mt-3 text-center text-[14px] font-black leading-6 sm:text-[20px] ${broker.statusColor}`}
            >
              {broker.status}
            </div>

            <div className="mt-2 text-center text-[10px] leading-6 text-slate-600 sm:text-[12px]">
              {broker.description}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   ARAB COUNTRIES
========================================================= */

const ARAB_COUNTRIES = [
  {
    name: "السعودية",
    code: "sa",
    offset: "UTC+3",
    christmas: "21:45",
    newYear: "22:55",
  },
  {
    name: "الإمارات",
    code: "ae",
    offset: "UTC+4",
    christmas: "22:45",
    newYear: "23:55",
  },
  {
    name: "الكويت",
    code: "kw",
    offset: "UTC+3",
    christmas: "21:45",
    newYear: "22:55",
  },
  {
    name: "قطر",
    code: "qa",
    offset: "UTC+3",
    christmas: "21:45",
    newYear: "22:55",
  },
  {
    name: "البحرين",
    code: "bh",
    offset: "UTC+3",
    christmas: "21:45",
    newYear: "22:55",
  },
  {
    name: "سلطنة عمان",
    code: "om",
    offset: "UTC+4",
    christmas: "22:45",
    newYear: "23:55",
  },
  {
    name: "الأردن",
    code: "jo",
    offset: "UTC+3",
    christmas: "21:45",
    newYear: "22:55",
  },
  {
    name: "العراق",
    code: "iq",
    offset: "UTC+3",
    christmas: "21:45",
    newYear: "22:55",
  },
  {
    name: "مصر",
    code: "eg",
    offset: "UTC+2",
    christmas: "20:45",
    newYear: "21:55",
  },
  {
    name: "المغرب",
    code: "ma",
    offset: "UTC+1",
    christmas: "19:45",
    newYear: "20:55",
  },
  {
    name: "الجزائر",
    code: "dz",
    offset: "UTC+1",
    christmas: "19:45",
    newYear: "20:55",
  },
  {
    name: "تونس",
    code: "tn",
    offset: "UTC+1",
    christmas: "19:45",
    newYear: "20:55",
  },
];

function ArabCountriesTradingHours() {
  return (
    <Panel
      title="مواعيد إغلاق الذهب بتوقيت الدول العربية"
      subtitle="جميع الأوقات بالتوقيت المحلي لكل دولة"
      icon={<Globe2 size={25} />}
      footer={
        <>
          موعد 24 ديسمبر مبني على جدولي XS وPepperstone.
          أما موعد 31 ديسمبر فهو الموعد المعلن لدى
          Pepperstone فقط، وليس موعداً عاماً لإغلاق الذهب.
          تستخدم الأوقات نظام 24 ساعة.
        </>
      }
    >
      <div dir="rtl" className="overflow-hidden">
        <table className="!m-0 !w-full !min-w-0 table-fixed border-collapse">
          <thead>
            <tr className="bg-[#edf3f9]">
              <th
                scope="col"
                className="w-[43%] px-2 py-3 text-right text-[11px] font-black text-[#102747] sm:px-4 sm:text-[13px]"
              >
                الدولة
              </th>

              <th
                scope="col"
                className="w-[28.5%] px-1 py-3 text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]"
              >
                24 ديسمبر

                <span className="block text-[9px] font-medium text-slate-500 sm:text-[11px]">
                  الشركتان
                </span>
              </th>

              <th
                scope="col"
                className="w-[28.5%] px-1 py-3 text-center text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]"
              >
                31 ديسمبر

                <span className="block text-[9px] font-medium text-slate-500 sm:text-[11px]">
                  Pepperstone
                </span>
              </th>
            </tr>
          </thead>

          <tbody>
            {ARAB_COUNTRIES.map((country, index) => (
              <tr
                key={country.code}
                className={`border-b border-slate-100 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                }`}
              >
                <th
                  scope="row"
                  className="px-2 py-2.5 text-right sm:px-4 sm:py-3"
                >
                  <div className="flex items-center gap-2">
                    <CountryFlag
                      code={country.code}
                      name={country.name}
                    />

                    <div className="min-w-0">
                      <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
                        {country.name}
                      </div>

                      <div
                        dir="ltr"
                        className="hidden text-right text-[10px] font-medium text-slate-500 sm:block"
                      >
                        {country.offset}
                      </div>
                    </div>
                  </div>
                </th>

                <td
                  dir="ltr"
                  className="px-1 py-2.5 text-center text-[14px] font-black text-[#176ac8] sm:text-[17px]"
                >
                  {country.christmas}
                </td>

                <td
                  dir="ltr"
                  className="px-1 py-2.5 text-center text-[14px] font-black text-amber-700 sm:text-[17px]"
                >
                  {country.newYear}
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
   BROKER HOLIDAY SCHEDULE COMPARISON
========================================================= */

const BROKER_SCHEDULE = [
  {
    name: "XS",
    review: LINKS.xs,
    source: SOURCES.xs,
    christmasEve: "20:45",
    christmas: "مغلق",
    newYearEve: "اعتيادي",
    newYear: "مغلق",
  },
  {
    name: "Pepperstone",
    review: LINKS.pepperstone,
    source: SOURCES.pepperstone,
    christmasEve: "20:45",
    christmas: "مغلق",
    newYearEve: "21:55",
    newYear: "مغلق",
  },
];

function BrokerHolidaySchedules() {
  return (
    <Panel
      title="مقارنة مواعيد تداول الذهب لدى الوسطاء"
      subtitle="XAUUSD — توقيت GMT+2"
      icon={<Building2 size={25} />}
    >
      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f3f7fb] p-3 md:grid-cols-2 sm:p-4">
        {BROKER_SCHEDULE.map((broker) => (
          <div
            key={broker.name}
            className="min-w-0 overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-3.5 py-3.5">
              <div
                dir="ltr"
                className="text-[20px] font-black text-[#102747] sm:text-[24px]"
              >
                {broker.name}
              </div>

              <div className="flex items-center gap-1 text-[10px] font-black text-emerald-700 sm:text-[11px]">
                <CheckCircle2 size={15} />
                جدول منشور
              </div>
            </div>

            <div className="divide-y divide-slate-100 px-3.5">
              {[
                {
                  date: "24 ديسمبر",
                  value: broker.christmasEve,
                },
                {
                  date: "25 ديسمبر",
                  value: broker.christmas,
                },
                {
                  date: "31 ديسمبر",
                  value: broker.newYearEve,
                },
                {
                  date: "1 يناير",
                  value: broker.newYear,
                },
              ].map((item) => (
                <div
                  key={item.date}
                  className="flex items-center justify-between gap-2 py-2.5 sm:py-3"
                >
                  <span className="text-[12px] font-bold text-slate-600 sm:text-[13px]">
                    {item.date}
                  </span>

                  <span
                    className={`text-[12px] font-black sm:text-[14px] ${
                      item.value === "مغلق"
                        ? "text-red-700"
                        : item.value === "اعتيادي"
                          ? "text-emerald-700"
                          : "text-[#176ac8]"
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 p-3">
              <Link
                href={broker.review}
                className="!flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[12px]"
              >
                تقييم الشركة

                <ArrowLeft size={14} className="shrink-0" />
              </Link>

              <a
                href={broker.source}
                target="_blank"
                rel="noopener noreferrer"
                className="!flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#dce6ef] bg-[#f8fafc] px-2 text-center text-[11px] font-black !text-[#102747] !no-underline hover:bg-slate-100 sm:text-[12px]"
              >
                الجدول الرسمي

                <ExternalLink size={14} className="shrink-0" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* =========================================================
   HOLIDAY TRADING RISKS
========================================================= */

function HolidayTradingRisks() {
  const risks = [
    {
      icon: ArrowLeftRight,
      title: "اتساع السبريد",
      description:
        "قد يتسع الفرق بين سعري الشراء والبيع نتيجة انخفاض السيولة المتاحة.",
    },
    {
      icon: TrendingUp,
      title: "الفجوات السعرية",
      description:
        "قد يختلف سعر الافتتاح الجديد عن آخر سعر قبل إغلاق السوق.",
    },
    {
      icon: AlertTriangle,
      title: "الانزلاق السعري",
      description:
        "قد تنفذ بعض الأوامر بسعر مختلف عن السعر المطلوب عند ضعف السيولة.",
    },
    {
      icon: Wallet,
      title: "تغير شروط الهامش",
      description:
        "قد يعدل الوسيط متطلبات الهامش وفق شروطه وظروف السوق.",
    },
  ];

  return (
    <Panel
      title="أبرز مخاطر التداول خلال عطلات الأسواق"
      icon={<AlertTriangle size={25} />}
    >
      <div className="grid grid-cols-2 items-stretch gap-2.5 p-3 lg:grid-cols-4 sm:p-4">
        {risks.map((risk) => {
          const Icon = risk.icon;

          return (
            <div
              key={risk.title}
              className="min-w-0 rounded-xl border border-amber-200 bg-[#fffbeb] p-3 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 sm:h-10 sm:w-10">
                  <Icon size={19} />
                </div>

                <div className="min-w-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[14px]">
                  {risk.title}
                </div>
              </div>

              <div className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                {risk.description}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* =========================================================
   OPEN POSITION CHECKLIST
========================================================= */

function HolidayChecklist() {
  const items = [
    {
      title: "راجع موعد إغلاق الأداة المالية",
      description:
        "تأكد من ساعات تداول الرمز نفسه، مثل XAUUSD أو EURUSD.",
    },
    {
      title: "تحقق من الهامش المتاح",
      description:
        "انتبه إلى أثر تغير متطلبات الهامش على الصفقات المفتوحة.",
    },
    {
      title: "راجع أوامر وقف الخسارة",
      description:
        "تذكر أن وقف الخسارة التقليدي لا يضمن سعر التنفيذ عند حدوث فجوة.",
    },
    {
      title: "تحقق من رسوم التبييت",
      description:
        "قد يتغير جدول احتساب رسوم التمويل بسبب العطلات.",
    },
    {
      title: "راجع توقيت إعادة الافتتاح",
      description:
        "انتبه لاحتمال اتساع السبريد خلال الدقائق الأولى من التداول.",
    },
    {
      title: "تابع تحديثات شركة التداول",
      description:
        "راجع إشعارات المنصة والبريد الإلكتروني قبل موعد الإغلاق.",
    },
  ];

  return (
    <Panel
      title="قائمة مراجعة قبل عطلة عيد الميلاد ورأس السنة"
      icon={<ShieldCheck size={25} />}
    >
      <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2 sm:gap-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex min-w-0 items-start gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
          >
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0 text-[#14876b]"
            />

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[14px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px] sm:leading-6">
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
   MARKET TOOLS AND COMMERCIAL LINKS
========================================================= */

function MarketToolsCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-2xl bg-gradient-to-l from-[#102747] via-[#173b60] to-[#165787] p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 sm:h-14 sm:w-14">
          <CalendarClock
            size={28}
            className="text-[#e8bd64]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-black leading-7 !text-white sm:text-[22px]">
            تابع مواعيد الأسواق المالية
          </div>

          <div className="mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
            تعرف على ساعات جلسات التداول العالمية
            وتابع الأحداث الاقتصادية المؤثرة في الأسواق.
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.marketHours}
          className="!flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg bg-[#e8bd64] px-2 py-2 text-center text-[11px] font-black !text-[#102747] !no-underline hover:bg-[#f1ce83] sm:text-[13px]"
        >
          <Clock3 size={18} className="shrink-0" />

          مواعيد الأسواق
        </Link>

        <Link
          href={LINKS.economicCalendar}
          className="!flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-2 py-2 text-center text-[11px] font-black !text-white !no-underline hover:bg-white/20 sm:text-[13px]"
        >
          <CalendarDays size={18} className="shrink-0" />

          التقويم الاقتصادي
        </Link>
      </div>

      <div className="mt-3 text-[10px] leading-5 !text-slate-300 sm:text-[11px]">
        للتأكد من ساعات العطلات الاستثنائية، راجع أيضاً
        الجدول الرسمي لشركة التداول.
      </div>
    </div>
  );
}

function BrokerComparisonCTA() {
  return (
    <div className="!my-6 rounded-xl border border-blue-200 bg-blue-50 p-3.5 sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-12 sm:w-12">
          <Building2 size={25} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-black text-[#102747] sm:text-[17px]">
            قارن شركات تداول الذهب والفوركس
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
            تعرف على تراخيص الوسطاء وحساباتهم وشروط
            التداول وتكاليف تنفيذ الصفقات.
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Link
          href={LINKS.brokers}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-black !text-white !no-underline sm:text-[13px]"
        >
          تقييمات الشركات

          <ArrowLeft size={15} className="shrink-0" />
        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-black !text-[#102747] !no-underline sm:text-[13px]"
        >
          مقارنة الحسابات

          <ArrowLeftRight size={15} className="shrink-0" />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function ArticleReferences() {
  const references = [
    {
      name: "XS",
      title: "جدول ساعات التداول والعطلات الرسمية",
      href: SOURCES.xs,
    },
    {
      name: "Pepperstone",
      title: "ساعات التداول وعطلات ديسمبر 2026",
      href: SOURCES.pepperstone,
    },
  ];

  return (
    <Panel
      title="المصادر الرسمية للمواعيد"
      subtitle="تاريخ الاطلاع: 17 ديسمبر 2026"
      icon={<BookOpen size={24} />}
      footer={
        <>
          اعتمدنا على جداول ساعات التداول المنشورة
          لدى الشركات المذكورة. قد يتم تحديث هذه
          الصفحات أو استبدال جداول العطلات فيها لاحقاً.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4">
        {references.map((reference) => (
          <a
            key={reference.name}
            href={reference.href}
            target="_blank"
            rel="noopener noreferrer"
            className="!flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 !no-underline transition hover:border-blue-200 hover:bg-blue-50 sm:p-4"
          >
            <div className="min-w-0 flex-1">
              <div
                dir="ltr"
                className="text-right text-[14px] font-black text-[#102747]"
              >
                {reference.name}
              </div>

              <div className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-[12px]">
                {reference.title}
              </div>
            </div>

            <ExternalLink
              size={19}
              className="shrink-0 text-[#176ac8]"
            />
          </a>
        ))}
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
      "متى يغلق سوق الذهب في عيد الميلاد 2026؟",

    answer:
      "وفق الجدولين المنشورين لدى XS وPepperstone، يغلق تداول الذهب XAUUSD مبكراً يوم الخميس 24 ديسمبر 2026 الساعة 18:45 بالتوقيت العالمي، الموافق 21:45 بتوقيت السعودية و22:45 بتوقيت الإمارات. وقد تختلف المواعيد لدى الشركات الأخرى.",
  },
  {
    question:
      "هل سوق الذهب مغلق يوم 25 ديسمبر 2026؟",

    answer:
      "نعم، أعلنت XS وPepperstone إغلاق تداول الذهب يوم الجمعة 25 ديسمبر 2026 بمناسبة عيد الميلاد، ويلي ذلك عطلة نهاية الأسبوع.",
  },
  {
    question:
      "هل سوق الفوركس مفتوح يوم 24 ديسمبر 2026؟",

    answer:
      "وفق جدول XS، تعمل أزواج الفوركس خلال ساعاتها الاعتيادية يوم الخميس 24 ديسمبر. ومع ذلك، قد تطبق شركات أخرى ساعات مختصرة، كما قد تتراجع السيولة بسبب عطلات المؤسسات المالية.",
  },
  {
    question:
      "متى يفتح سوق الذهب بعد الكريسماس 2026؟",

    answer:
      "من المقرر استئناف ساعات التداول الاعتيادية لدى XS يوم الاثنين 28 ديسمبر. وبحسب جدول التداول الأسبوعي للشركة، يكون افتتاح الذهب المتوقع الساعة 01:05 بتوقيت خادم التداول GMT+2، الموافق 02:05 صباحاً بتوقيت السعودية.",
  },
  {
    question:
      "هل يمكن تداول الذهب والفوركس يوم 31 ديسمبر 2026؟",

    answer:
      "نعم، لكن المواعيد تختلف حسب الوسيط. أعلنت XS ساعات تداول اعتيادية للذهب والفوركس، في حين أعلنت Pepperstone إغلاق الذهب مبكراً عند الساعة 21:55 بتوقيت GMT+2.",
  },
  {
    question:
      "هل سوق الفوركس مغلق يوم رأس السنة 2027؟",

    answer:
      "أعلنت XS توقف تسعير أزواج الفوركس يوم الجمعة 1 يناير 2027 بمناسبة رأس السنة. وينبغي للمتداول مراجعة الجدول الخاص بشركة التداول التي يستخدمها.",
  },
  {
    question:
      "متى يفتح سوق الذهب والفوركس بعد رأس السنة 2027؟",

    answer:
      "من المتوقع استئناف التداول بعد عطلة رأس السنة وعطلة نهاية الأسبوع يوم الاثنين 4 يناير 2027 بتوقيت خوادم عدد من الوسطاء، أو مساء الأحد 3 يناير بالتوقيت العالمي، ما لم يتم الإعلان عن تعديلات إضافية.",
  },
  {
    question:
      "هل يمكن إغلاق صفقة الذهب أثناء عطلة عيد الميلاد؟",

    answer:
      "لا يمكن عادة تنفيذ إغلاق الصفقة عندما يكون تداول الأداة متوقفاً ولا تتوفر أسعار قابلة للتنفيذ. وتبقى الصفقة المفتوحة خاضعة لشروط الوسيط حتى استئناف التداول.",
  },
  {
    question:
      "هل يرتفع السبريد خلال عطلات نهاية السنة؟",

    answer:
      "قد يتسع السبريد بسبب انخفاض مشاركة المؤسسات المالية وتراجع السيولة، خصوصاً قبل إغلاق السوق وعند إعادة افتتاحه. ولا يمكن ضمان مقدار هذا الاتساع مسبقاً.",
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

export default function GoldForexHolidayTradingHoursPage() {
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
            مع اقتراب عطلات عيد الميلاد ورأس السنة،
            تتغير ساعات تداول الذهب والفوركس لدى العديد
            من شركات التداول، نتيجة إغلاق المؤسسات
            المالية والبنوك وتراجع نشاط الأسواق العالمية.
          </Paragraph>

          <Paragraph>
            وتكتسب عطلات نهاية عام 2026 أهمية خاصة،
            إذ يصادف عيد الميلاد يوم الجمعة 25 ديسمبر،
            بينما يصادف رأس السنة يوم الجمعة 1 يناير
            2027، ما يجعل العطلتين متصلتين بعطلة
            نهاية الأسبوع.
          </Paragraph>

          <Paragraph>
            نستعرض في بروكر العرب{" "}
            <Strong>
              مواعيد تداول الذهب والفوركس في أعياد 2026
            </Strong>
            ، استناداً إلى جداول العطلات المنشورة لدى
            شركات التداول، مع تحويل مواعيد الإغلاق
            إلى التوقيت المحلي للدول العربية.
          </Paragraph>

          <LastVerifiedNotice />
        </>
      }
    >

      {/* =================================================
          SECTION 01
      ================================================= */}

      <ArticleSection
        id="holiday-trading-summary"
        eyebrow="مواعيد التداول"
        title="ملخص مواعيد تداول الذهب والفوركس في أعياد 2026"
      >
        <Paragraph>
          تتركز أبرز التغيرات في ساعات التداول خلال
          الفترة الممتدة من الخميس 24 ديسمبر 2026
          وحتى الاثنين 4 يناير 2027.
        </Paragraph>

        <HolidayQuickSummary />

        <Paragraph>
          وفق الجدولين المنشورين لدى XS وPepperstone،
          يغلق تداول الذهب مبكراً يوم 24 ديسمبر، ويتوقف
          يوم 25 ديسمبر. أما ساعات التداول في ليلة رأس
          السنة فتختلف بين الشركتين.
        </Paragraph>

        <Note title="هل يوجد موعد موحد لإغلاق سوق الذهب والفوركس؟">
          لا يوجد جدول عطلات موحد لجميع وسطاء الفوركس
          وعقود الفروقات. تعتمد المواعيد الفعلية على
          الوسيط والأداة المالية والمنصة والكيان الذي
          يقدم الخدمة للمتداول.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 02
      ================================================= */}

      <ArticleSection
        id="december-2026-holiday-calendar"
        eyebrow="عطلات الأسواق المالية"
        title="جدول عطلات الأسواق المالية في ديسمبر 2026 ويناير 2027"
      >
        <Paragraph>
          يوضح الجدول التالي حالة تداول الذهب وأزواج
          الفوركس خلال فترة عيد الميلاد ورأس السنة،
          وفق جدول شركة XS المنشور، مع الإشارة إلى
          المواعيد المتوقعة بناءً على جدولها الأسبوعي
          الاعتيادي.
        </Paragraph>

        <HolidayCalendar />

        <SubHeading>
          هل يتوقف التداول يوم الاثنين 28 ديسمبر؟
        </SubHeading>

        <Paragraph>
          يصادف الاثنين 28 ديسمبر 2026 العطلة البديلة
          ليوم Boxing Day في المملكة المتحدة وبعض
          الأسواق الأخرى. ومع ذلك، يشير جدول XS إلى
          تداول الذهب وأزواج الفوركس خلال الساعات
          الاعتيادية في ذلك اليوم.
        </Paragraph>

        <Paragraph>
          ولا يعني ذلك أن جميع البورصات والأسواق
          ستعمل بصورة طبيعية، فقد تبقى بعض أسواق
          الأسهم والمؤشرات مغلقة بسبب العطلات المحلية.
          ويمكن معرفة المزيد من خلال دليل{" "}
          <InternalLink href={LINKS.londonStockExchange}>
            بورصة لندن وساعات التداول
          </InternalLink>
          .
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 03
      ================================================= */}

      <ArticleSection
        id="gold-christmas-trading-hours"
        eyebrow="تداول الذهب XAUUSD"
        title="متى يغلق سوق الذهب في عيد الميلاد 2026؟"
      >
        <Paragraph>
          أعلنت كل من XS وPepperstone إغلاق تداول
          الذهب مقابل الدولار الأمريكي XAUUSD يوم
          الخميس 24 ديسمبر 2026 عند الساعة 20:45
          بتوقيت GMT+2، الموافق 18:45 بالتوقيت
          العالمي UTC.
        </Paragraph>

        <ChristmasGoldHours />

        <Paragraph>
          يتوقف تداول الذهب لدى الشركتين يوم الجمعة
          25 ديسمبر، وتليه عطلة نهاية الأسبوع.
          ويجب الانتباه إلى أن هذه المواعيد تخص تداول
          الذهب عبر عقود الفروقات لدى الوسطاء المذكورين،
          ولا تمثل بالضرورة ساعات تداول عقود الذهب
          الآجلة أو الأسواق المحلية للذهب الفعلي.
        </Paragraph>

        <SubHeading>
          متى يفتح سوق الذهب بعد عطلة الكريسماس؟
        </SubHeading>

        <Paragraph>
          يشير جدول عطلات XS إلى العودة لساعات
          التداول الاعتيادية يوم الاثنين 28 ديسمبر.
          وبحسب جدولها الأسبوعي، يبدأ تداول الذهب
          عند الساعة 01:05 بتوقيت الخادم، ما لم
          تعلن الشركة عن تعديل إضافي.
        </Paragraph>

        <MarketReopening
          date="28 ديسمبر"
          confirmed={true}
        />

        <Note title="انتبه إلى التاريخ المحلي">
          قد يظهر افتتاح سوق الذهب مساء الأحد 27 ديسمبر
          عند متابعة التوقيت العالمي، بينما يكون الافتتاح
          صباح الاثنين 28 ديسمبر في السعودية والإمارات.
          يتعلق الاختلاف بالمنطقة الزمنية وليس بيوم تداول
          إضافي.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 04
      ================================================= */}

      <ArticleSection
        id="forex-christmas-trading-hours"
        eyebrow="سوق العملات"
        title="مواعيد تداول الفوركس في عيد الميلاد 2026"
      >
        <Paragraph>
          يعمل سوق الفوركس عادة على مدار 24 ساعة
          خلال خمسة أيام في الأسبوع، إلا أن ذلك
          لا يعني استمرار توفر التداول أثناء جميع
          العطلات العالمية.
        </Paragraph>

        <Paragraph>
          وفق جدول XS، تعمل أزواج الفوركس خلال
          ساعاتها الاعتيادية يوم الخميس 24 ديسمبر
          2026، بينما يتوقف تسعير الأزواج يوم الجمعة
          25 ديسمبر بمناسبة عيد الميلاد.
        </Paragraph>

        <SubHeading>
          هل التداول خلال الساعات الاعتيادية يعني توفر سيولة طبيعية؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. قد يبقى التداول متاحاً رغم
          انخفاض نشاط البنوك ومزودي السيولة والمؤسسات
          المالية، ما قد يؤثر على السبريد وجودة تنفيذ
          الأوامر.
        </Paragraph>

        <Paragraph>
          ويظهر هذا الأثر بصورة خاصة عندما تتراجع
          المشاركة خلال{" "}
          <InternalLink href={LINKS.londonForex}>
            جلسة لندن للفوركس
          </InternalLink>
          {" "}و{" "}
          <InternalLink href={LINKS.newYorkForex}>
            جلسة نيويورك
          </InternalLink>
          ، وهما من أهم فترات نشاط العملات الرئيسية.
        </Paragraph>

        <Paragraph>
          أما الأوقات الدقيقة لفتح وإغلاق أزواج
          العملات خلال العطلات، فتحددها كل شركة
          تداول بحسب جدولها وظروف توفير الأسعار.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 05
      ================================================= */}

      <ArticleSection
        id="new-year-trading-hours"
        eyebrow="رأس السنة 2027"
        title="مواعيد تداول الذهب والفوركس في رأس السنة 2027"
      >
        <Paragraph>
          يصادف الخميس 31 ديسمبر 2026 آخر يوم
          من السنة، وتختلف ساعات تداول الأدوات
          المالية خلاله بين الشركات والأسواق.
        </Paragraph>

        <Paragraph>
          على سبيل المثال، لا يتضمن جدول XS تعديل
          إغلاق مبكر إضافياً للذهب والفوركس في ذلك
          اليوم، بينما أعلنت Pepperstone إغلاق تداول
          الذهب مبكراً عند الساعة 21:55 بتوقيت GMT+2.
        </Paragraph>

        <NewYearGoldHours />

        <SubHeading>
          هل تتوقف الأسواق يوم 1 يناير 2027؟
        </SubHeading>

        <Paragraph>
          أعلنت XS توقف تداول الذهب وأزواج الفوركس
          يوم الجمعة 1 يناير 2027، كما أعلنت
          Pepperstone إغلاق تداول الذهب في اليوم نفسه.
        </Paragraph>

        <SubHeading>
          متى يفتح سوق الذهب والفوركس بعد رأس السنة؟
        </SubHeading>

        <Paragraph>
          من المتوقع أن يعود التداول بعد عطلة رأس
          السنة وعطلة نهاية الأسبوع يوم الاثنين
          4 يناير 2027 بتوقيت الخادم، أو مساء الأحد
          3 يناير بالتوقيت العالمي.
        </Paragraph>

        <MarketReopening
          date="4 يناير 2027"
          confirmed={false}
        />

        <Note title="مواعيد افتتاح 4 يناير تقديرية">
          هذه الساعات مبنية على الجدول الأسبوعي
          الاعتيادي لدى XS، وليست إعلاناً منفصلاً
          يؤكد ساعات افتتاح 4 يناير. يجب مراجعة
          آخر تحديث يصدر عن الشركة قبل العطلة.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 06
      ================================================= */}

      <ArticleSection
        id="arab-countries-trading-hours"
        eyebrow="التوقيت المحلي"
        title="مواعيد إغلاق الذهب في الأعياد بتوقيت الدول العربية"
      >
        <Paragraph>
          تعتمد العديد من شركات التداول على توقيت
          خوادم يختلف عن التوقيت المحلي للمتداول.
          ومن الأخطاء الشائعة التعامل مع توقيت
          المنصة باعتباره توقيت الدولة التي يقيم فيها.
        </Paragraph>

        <Paragraph>
          يوضح الجدول التالي موعد إغلاق الذهب يوم
          24 ديسمبر، بالإضافة إلى موعد الإغلاق المبكر
          الذي أعلنته Pepperstone ليوم 31 ديسمبر،
          بعد تحويلهما إلى التوقيت المحلي لكل دولة.
        </Paragraph>

        <ArabCountriesTradingHours />

        <Paragraph>
          وفق هذه المواعيد، يغلق الذهب يوم الخميس
          24 ديسمبر لدى الشركتين المذكورتين الساعة
          9:45 مساءً بتوقيت السعودية والكويت وقطر
          والبحرين والأردن والعراق، والساعة 10:45
          مساءً بتوقيت الإمارات وسلطنة عمان.
        </Paragraph>

        <MarketToolsCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 07
      ================================================= */}

      <ArticleSection
        id="broker-holiday-trading-hours"
        eyebrow="شركات التداول"
        title="مواعيد تداول الذهب والفوركس لدى شركات التداول"
      >
        <Paragraph>
          تنشر شركات التداول عادة جداول خاصة
          بالعطلات تتضمن التغيرات المؤقتة في ساعات
          تداول العملات والمعادن والمؤشرات والأسهم
          وغيرها من الأدوات المالية.
        </Paragraph>

        <Paragraph>
          فيما يلي مقارنة المواعيد المنشورة لدى
          شركتين مدرجتين في بروكر العرب، بعد مراجعة
          جداول العطلات الرسمية المتاحة في 17
          ديسمبر 2026.
        </Paragraph>

        <BrokerHolidaySchedules />

        <SubHeading>
          كيف تتأكد من موعد إغلاق السوق لدى وسيطك؟
        </SubHeading>

        <Paragraph>
          إذا كنت تستخدم شركة أخرى، يمكنك مراجعة
          قسم ساعات التداول في موقعها الرسمي، أو
          الإشعارات داخل منصة التداول، أو الرسائل
          الإلكترونية التي ترسلها الشركة قبل العطلات.
        </Paragraph>

        <Paragraph>
          احرص على مراجعة الرمز المالي المحدد،
          لأن ساعات تداول الذهب XAUUSD قد تختلف
          عن الفضة والنفط والمؤشرات وأزواج العملات،
          حتى لدى شركة التداول نفسها.
        </Paragraph>

        <BrokerComparisonCTA />
      </ArticleSection>

      {/* =================================================
          SECTION 08
      ================================================= */}

      <ArticleSection
        id="holiday-liquidity-and-spreads"
        eyebrow="السيولة ومخاطر التداول"
        title="كيف تؤثر عطلات نهاية السنة على الذهب والفوركس؟"
      >
        <Paragraph>
          لا يقتصر تأثير عطلات عيد الميلاد ورأس
          السنة على ساعات فتح وإغلاق السوق.
          فقد يتغير مستوى السيولة وجودة تنفيذ
          الأوامر نتيجة تراجع نشاط المؤسسات
          المالية خلال فترة العطلات.
        </Paragraph>

        <HolidayTradingRisks />

        <SubHeading>
          هل يتحرك الذهب بقوة خلال فترة الأعياد؟
        </SubHeading>

        <Paragraph>
          انخفاض أحجام التداول لا يعني بالضرورة
          انخفاض تقلبات الأسعار. فقد تصبح السوق
          أكثر حساسية لبعض الأوامر الكبيرة أو
          الأخبار المفاجئة عندما تكون السيولة
          محدودة.
        </Paragraph>

        <Paragraph>
          كما لا توجد قاعدة مؤكدة تنص على أن
          الذهب سيرتفع أو ينخفض خلال عطلات نهاية
          السنة، إذ يعتمد اتجاه الأسعار على
          عوامل اقتصادية ومالية متعددة.
        </Paragraph>

        <Paragraph>
          وقد تزيد صعوبة إدارة المخاطر عند استخدام
          رافعة مالية مرتفعة، لذلك يمكن الاطلاع
          على دليل{" "}
          <InternalLink href={LINKS.leverageRisk}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>
          {" "}لفهم أثر الرافعة على رأس المال.
        </Paragraph>
      </ArticleSection>

      {/* =================================================
          SECTION 09
      ================================================= */}

      <ArticleSection
        id="open-positions-during-holidays"
        eyebrow="إدارة الصفقات"
        title="كيف تتعامل مع الصفقات المفتوحة خلال عطلات الأعياد؟"
      >
        <Paragraph>
          لا يتم إغلاق جميع صفقات الذهب والفوركس
          تلقائياً لمجرد حلول عطلة عيد الميلاد أو
          رأس السنة. فقد تبقى الصفقة مفتوحة حتى
          استئناف التداول، وفق شروط الوسيط وحالة
          الحساب ومتطلبات الهامش.
        </Paragraph>

        <Paragraph>
          لكن أثناء توقف التداول، لا يستطيع
          المتداول عادة تنفيذ إغلاق الصفقة أو
          فتح صفقة جديدة على الأداة المغلقة،
          كما قد تبقى الأوامر المعلقة دون تنفيذ
          حتى عودة الأسعار.
        </Paragraph>

        <HolidayChecklist />

        <SubHeading>
          هل يتم احتساب رسوم التبييت خلال العطلات؟
        </SubHeading>

        <Paragraph>
          قد تتغير أيام احتساب رسوم التمويل أو
          مضاعفات السواب بسبب العطلات المصرفية
          وتغير مواعيد تسوية العملات، وذلك بحسب
          نوع الأداة المالية والحساب وسياسة الوسيط.
        </Paragraph>

        <Paragraph>
          ولا يعني إغلاق السوق خلال العطلة بالضرورة
          توقف جميع الرسوم المرتبطة بالاحتفاظ
          بالصفقات المفتوحة.
        </Paragraph>

        <Paragraph>
          لمزيد من التفاصيل، اقرأ دليلنا حول{" "}
          <InternalLink href={LINKS.swapFees}>
            رسوم تبييت صفقات الفوركس وكيفية حسابها
          </InternalLink>
          .
        </Paragraph>

        <Note title="الفجوات السعرية عند إعادة الافتتاح">
          قد تعود الأسعار بعد العطلة عند مستوى مختلف
          عن آخر سعر قبل الإغلاق. وفي هذه الحالة،
          قد تنفذ أوامر وقف الخسارة التقليدية عند
          أول سعر متاح للتنفيذ، وليس بالضرورة عند
          المستوى الذي حدده المتداول.
        </Note>
      </ArticleSection>

      {/* =================================================
          SECTION 10
      ================================================= */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول تداول الذهب والفوركس في أعياد 2026"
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

        <div className="!mt-6 flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3.5 sm:p-4">
          <Info
            size={22}
            className="mt-0.5 shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0">
            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              تنبيه حول مواعيد التداول
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              هذه المقالة لأغراض المعلومات العامة،
              ولا تمثل توصية بالتداول. قد تتغير ساعات
              التداول نتيجة تحديثات شركات الوساطة
              أو ظروف الأسواق. يرجى التأكد من أحدث
              جدول رسمي لدى وسيطك قبل تنفيذ الصفقات
              أو الاحتفاظ بها خلال العطلات.
            </div>
          </div>
        </div>
      </ArticleSection>
    </ArticleLayout>
  );
}