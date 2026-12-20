import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  Clock3,
  CalendarDays,
  Globe2,
  Landmark,
  TrendingUp,
  BarChart3,
  Activity,
  AlertTriangle,
  Info,
  ExternalLink,
  BookOpen,
  Coins,
  Layers3,
  Sun,
  Moon,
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
   SYDNEY FOREX SESSION
========================================================= */

const SLUG = "sydney-forex-session";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE =
  "/articles/sydney-forex-session.webp";

const ARTICLE = {
  title: "جلسة سيدني للفوركس – ساعات التداول والعملات",

  seoTitle: "جلسة سيدني للفوركس – ساعات التداول والعملات",

  shortTitle: "جلسة سيدني للفوركس",

  description:
    "تعرف على ساعات جلسة سيدني للفوركس بتوقيت الدول العربية، وأهم أزواج الدولار الأسترالي والنيوزيلندي، وافتتاح أسبوع التداول وتداخل سيدني مع طوكيو.",

  subcategory: CATEGORY,

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-20",

  modified: "2026-12-20",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title: "NSW Government – Daylight Saving",
    url: "https://www.nsw.gov.au/about-nsw/daylight-saving",
  },
  {
    title: "Reserve Bank of Australia – Monetary Policy Board",
    url: "https://www.rba.gov.au/about-rba/boards/monetary-policy-board/",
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

  imageAlt:
    "جلسة سيدني للفوركس وساعات افتتاح سوق العملات الأسترالي وأزواج الدولار الأسترالي والنيوزيلندي",

  imageWidth: 1774,
  imageHeight: 887,
  hasTranslation: true,

  tags: [
    "جلسة سيدني",
    "جلسات الفوركس",
    "الدولار الأسترالي",
    "الدولار النيوزيلندي",
    "ساعات التداول",
    "افتتاح سوق الفوركس",
  ],

  keywords: [
    "جلسة سيدني للفوركس",
    "ساعات تداول جلسة سيدني",
    "مواعيد جلسة سيدني",
    "جلسة سيدني بتوقيت السعودية",
    "جلسة سيدني بتوقيت الإمارات",
    "جلسة سيدني بتوقيت مصر",
    "متى تفتح جلسة سيدني",
    "متى تغلق جلسة سيدني",
    "أفضل العملات في جلسة سيدني",
    "تداخل جلسة سيدني وطوكيو",
    "افتتاح سوق الفوركس يوم الاثنين",
    "التوقيت الصيفي في أستراليا",
    "تداول الدولار الأسترالي",
    "Sydney Forex Session",
    "Sydney Session Trading Hours",
    "Sydney Tokyo Overlap",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Sydney Forex Session",
    },
    {
      "@type": "Thing",
      name: "Australian Dollar",
    },
    {
      "@type": "Thing",
      name: "New Zealand Dollar",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Organization",
      name: "Reserve Bank of Australia",
      url: "https://www.rba.gov.au/",
    },
    {
      "@type": "Organization",
      name: "Reserve Bank of New Zealand",
      url: "https://www.rbnz.govt.nz/",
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
    id: "sydney-session",
    label: "ما هي جلسة سيدني للفوركس؟",
  },
  {
    id: "sydney-session-hours",
    label: "ساعات جلسة سيدني بتوقيت الدول العربية",
  },
  {
    id: "australian-daylight-saving",
    label: "التوقيت الصيفي والشتوي في أستراليا",
  },
  {
    id: "forex-weekly-opening",
    label: "جلسة سيدني وافتتاح أسبوع الفوركس",
  },
  {
    id: "sydney-tokyo-overlap",
    label: "تداخل جلسة سيدني وطوكيو",
  },
  {
    id: "sydney-currency-pairs",
    label: "أهم أزواج العملات خلال جلسة سيدني",
  },
  {
    id: "australian-economic-news",
    label: "الأخبار الاقتصادية المؤثرة على الجلسة",
  },
  {
    id: "sydney-forex-brokers",
    label: "شركات التداول والسيولة وتكاليف التنفيذ",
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
  marketHours: "/tools/market-hours",
  forexHours: "/articles/forex-market-hours",
  tokyoSession: "/articles/tokyo-forex-session",
  londonSession: "/articles/london-forex-session",
  newYorkSession: "/articles/new-york-forex-session",
  economicCalendar: "/tools/economic-calendar",
  rba: "/interest-rates/rba",
  rbnz: "/interest-rates/rbnz",
  spread: "/learn-trading/spread",
  fixedVariable: "/articles/fixed-vs-variable-spread",
  lowestSpread: "/lowest-spread-brokers",
  leverage: "/articles/high-leverage-trading-risks",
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
      className="!m-0 !h-[20px] !w-[29px] shrink-0 rounded-[3px] border border-slate-200 object-cover sm:!h-[25px] sm:!w-[36px]"
    />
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

/* =========================================================
   SYDNEY SESSION SUMMARY
========================================================= */

function SessionSummary() {
  const metrics = [
    {
      title: "افتتاح الجلسة",
      value: "08:00",
      description: "بتوقيت سيدني",
      style: "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
    },
    {
      title: "إغلاق الجلسة",
      value: "17:00",
      description: "بتوقيت سيدني",
      style: "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
    },
    {
      title: "مدة الجلسة",
      value: "9 ساعات",
      description: "ساعات مرجعية",
      style: "border-amber-200 bg-amber-50 text-amber-800",
    },
    {
      title: "التداخل مع طوكيو",
      value: "6–7 ساعات",
      description: "حسب الموسم",
      style: "border-emerald-100 bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <Panel
      title="جلسة سيدني للفوركس في لمحة"
      icon={<Clock3 size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

        {metrics.map((item) => (
          <div
            key={item.title}
            className={`min-w-0 rounded-xl border p-3 text-center sm:p-4 ${item.style}`}
          >

            <div className="text-[11px] font-bold leading-5 sm:text-[13px]">
              {item.title}
            </div>

            <div className="my-2 text-[20px] font-black leading-tight sm:text-[26px]">

              {item.value}

            </div>

            <div className="text-[10px] text-slate-500 sm:text-[12px]">
              {item.description}
            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-[11px] leading-6 text-slate-600 sm:text-[13px]">

        <Info size={17} className="mt-0.5 shrink-0 text-[#176ac8]" />

        ساعات جلسة سيدني فترات نشاط مرجعية في سوق الفوركس
        اللامركزي، وليست ساعات عمل بورصة مستقلة أو موعداً
        موحداً لافتتاح التداول لدى جميع الوسطاء.

      </div>

    </Panel>
  );
}

/* =========================================================
   ARAB COUNTRIES & TIME ZONES
========================================================= */

const arabMarkets = [
  {
    name: "السعودية",
    flag: "sa",
    timezone: "Asia/Riyadh",
  },
  {
    name: "الإمارات",
    flag: "ae",
    timezone: "Asia/Dubai",
  },
  {
    name: "الكويت",
    flag: "kw",
    timezone: "Asia/Kuwait",
  },
  {
    name: "قطر",
    flag: "qa",
    timezone: "Asia/Qatar",
  },
  {
    name: "مصر",
    flag: "eg",
    timezone: "Africa/Cairo",
  },
  {
    name: "الأردن",
    flag: "jo",
    timezone: "Asia/Amman",
  },
  {
    name: "البحرين",
    flag: "bh",
    timezone: "Asia/Bahrain",
  },
  {
    name: "سلطنة عمان",
    flag: "om",
    timezone: "Asia/Muscat",
  },
  {
    name: "العراق",
    flag: "iq",
    timezone: "Asia/Baghdad",
  },
  {
    name: "فلسطين",
    flag: "ps",
    timezone: "Asia/Gaza",
  },
  {
    name: "لبنان",
    flag: "lb",
    timezone: "Asia/Beirut",
  },
  {
    name: "الجزائر",
    flag: "dz",
    timezone: "Africa/Algiers",
  },
  {
    name: "ليبيا",
    flag: "ly",
    timezone: "Africa/Tripoli",
  },
  {
    name: "سوريا",
    flag: "sy",
    timezone: "Asia/Damascus",
  },
  {
    name: "اليمن",
    flag: "ye",
    timezone: "Asia/Aden",
  },
];

/*
  Reference weekdays:
  Monday, January 18, 2027 — Sydney AEDT
  Monday, July 19, 2027 — Sydney AEST

  The examples convert the reference session hours,
  not broker-specific weekly execution hours.
*/

const SUMMER_SESSION = {
  start: "2027-01-17T21:00:00Z",
  end: "2027-01-18T06:00:00Z",
  sydneyDay: "18",
};

const WINTER_SESSION = {
  start: "2027-07-18T22:00:00Z",
  end: "2027-07-19T07:00:00Z",
  sydneyDay: "19",
};

function formatLocalSession(
  timezone: string,
  period: typeof SUMMER_SESSION
) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  function getParts(date: string) {
    const parts = formatter.formatToParts(new Date(date));

    const get = (type: string) =>
      parts.find((part) => part.type === type)?.value || "";

    return {
      day: get("day"),
      time: `${get("hour")}:${get("minute")}`,
    };
  }

  const start = getParts(period.start);
  const end = getParts(period.end);

  return `${start.time}${
    start.day !== period.sydneyDay ? "*" : ""
  } – ${end.time}`;
}

function ArabSessionHours() {
  function renderHours(range: string) {
    const [opening, closing] = range.split(" – ");

    return (
      <div
        dir="rtl"
        className="grid w-full grid-cols-2 items-center"
      >

        {/* Opening */}

        <div className="flex min-w-0 flex-col items-center gap-1">

          <span className="hidden text-[11px] font-medium leading-none opacity-80 sm:block">
            الافتتاح
          </span>

          <span
            dir="ltr"
            className="whitespace-nowrap text-[10px] font-black leading-none tracking-tight tabular-nums sm:text-[14px]"
          >
            {opening}
          </span>

        </div>

        {/* Closing */}

        <div className="flex min-w-0 flex-col items-center gap-1 border-r border-black/10">

          <span className="hidden text-[11px] font-medium leading-none opacity-80 sm:block">
            الإغلاق
          </span>

          <span
            dir="ltr"
            className="whitespace-nowrap text-[10px] font-black leading-none tracking-tight tabular-nums sm:text-[14px]"
          >
            {closing}
          </span>

        </div>

      </div>
    );
  }

  return (
    <Panel
      title="مواعيد جلسة سيدني في الدول العربية"
      icon={<Globe2 size={21} />}
    >

      {/* Season Legend */}

      <div className="mb-2.5 flex flex-wrap items-center justify-center gap-3 rounded-lg border border-[#dce6ef] bg-white p-2 text-[10px] font-bold text-slate-600 sm:justify-start sm:text-[12px]">

        <div className="flex items-center gap-1.5">

          <Sun
            size={16}
            className="shrink-0 text-amber-600"
          />

          صيف أستراليا

        </div>

        <div className="flex items-center gap-1.5">

          <Moon
            size={15}
            className="shrink-0 text-[#176ac8]"
          />

          شتاء أستراليا

        </div>

      </div>

      {/* Country Cards */}

      <div
        dir="rtl"
        className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:grid-cols-5"
      >

        {arabMarkets.map((market) => (
          <div
            key={market.flag}
            className="min-w-0 rounded-lg border border-[#dce6ef] bg-white p-1.5 sm:rounded-xl sm:p-3"
          >

            {/* Country Header */}

            <div className="mb-1.5 flex items-center justify-center gap-1 sm:mb-3 sm:gap-2">

              <img
                src={`https://flagcdn.com/w80/${market.flag}.png`}
                alt={`علم ${market.name}`}
                loading="lazy"
                width={36}
                height={25}
                className="!m-0 !h-[14px] !w-[20px] shrink-0 rounded-[2px] border border-slate-200 object-cover sm:!h-[25px] sm:!w-[36px]"
              />

              <div className="min-w-0 text-center text-[9px] font-black leading-4 text-[#102747] sm:text-[13px] sm:leading-5">

                {market.name}

              </div>

            </div>

            {/* Compact Mobile Labels */}

            <div
              dir="rtl"
              className="mb-1 grid grid-cols-2 text-center text-[9px] font-bold leading-3 text-slate-500 sm:hidden"
            >

              <span>فتح</span>

              <span>إغلاق</span>

            </div>

            {/* Trading Hours */}

            <div className="space-y-1 sm:space-y-1.5">

              {/* Australian Summer */}

              <div className="rounded-md bg-amber-50 px-0.5 py-1.5 text-amber-800 sm:px-2 sm:py-2.5">

                {renderHours(
                  formatLocalSession(
                    market.timezone,
                    SUMMER_SESSION
                  )
                )}

              </div>

              {/* Australian Winter */}

              <div className="rounded-md bg-[#edf5ff] px-0.5 py-1.5 text-[#176ac8] sm:px-2 sm:py-2.5">

                {renderHours(
                  formatLocalSession(
                    market.timezone,
                    WINTER_SESSION
                  )
                )}

              </div>

            </div>

          </div>
        ))}

      </div>

      {/* Time Zone Notice */}

      <div className="mt-2.5 text-[10px] leading-5 text-slate-500 sm:mt-3 sm:text-[12px] sm:leading-6">

        (*) يشير إلى بداية الجلسة مساء اليوم السابق
        بالتوقيت المحلي مقارنة بتاريخ سيدني.
        حُسبت المواعيد باستخدام المناطق الزمنية للمدن
        في 18 يناير و19 يوليو 2027.
        قد تختلف المواعيد في الفترات الانتقالية للدول
        التي تطبق التوقيت الصيفي أو تعدل قوانينه.

      </div>

    </Panel>
  );
}

/* =========================================================
   AUSTRALIAN DAYLIGHT SAVING
========================================================= */

function SeasonalHours() {
  const seasons = [
    {
      title: "التوقيت الصيفي الأسترالي",
      code: "AEDT • UTC+11",
      utc: "21:00 – 06:00",
      saudi: "00:00 – 09:00",
      uae: "01:00 – 10:00",
      icon: Sun,
      style: "border-amber-200 bg-amber-50 text-amber-800",
    },
    {
      title: "التوقيت القياسي الأسترالي",
      code: "AEST • UTC+10",
      utc: "22:00 – 07:00",
      saudi: "01:00 – 10:00",
      uae: "02:00 – 11:00",
      icon: Moon,
      style: "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
    },
  ];

  return (
    <Panel
      title="تغير ساعات الجلسة بين الصيف والشتاء"
      icon={<CalendarDays size={21} />}
    >

      <div
        dir="rtl"
        className="grid grid-cols-2 gap-2 sm:gap-3"
      >

        {seasons.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.code}
              className={`min-w-0 rounded-xl border p-2 sm:p-5 ${item.style}`}
            >

              {/* Season Header */}

              <div className="flex items-center gap-1.5 sm:gap-2">

                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">

                  <Icon className="h-4 w-4 sm:h-[22px] sm:w-[22px]" />

                </div>

                <div className="min-w-0">

                  <div className="text-[10px] font-black leading-4 sm:text-[16px] sm:leading-7">

                    {item.title}

                  </div>

                  <div
                    dir="ltr"
                    className="text-right text-[9px] font-bold sm:text-[12px]"
                  >

                    {item.code}

                  </div>

                </div>

              </div>

              {/* Trading Hours */}

              <div className="mt-2 space-y-1.5 sm:mt-3 sm:space-y-2">

                {[
                  {
                    label: "UTC",
                    time: item.utc,
                  },
                  {
                    label: "السعودية",
                    time: item.saudi,
                  },
                  {
                    label: "الإمارات",
                    time: item.uae,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex min-w-0 flex-col items-center gap-1 rounded-md bg-white px-1 py-2 text-center sm:flex-row sm:justify-between sm:p-3"
                  >

                    <span className="text-[10px] font-bold text-slate-500 sm:text-[12px]">

                      {row.label}

                    </span>

                    <span className="text-[11px] font-black sm:text-[17px]">

                      <ArabicTimeRange range={row.time} />

                    </span>

                  </div>
                ))}

              </div>

            </div>
          );
        })}

      </div>

      <div className="mt-3 text-[10px] leading-5 text-slate-500 sm:text-[12px] sm:leading-6">

        تبدأ الجلسة مساء اليوم السابق بتوقيت UTC،
        وتنتهي صباح اليوم التالي بالنسبة إلى توقيت بدايتها.

      </div>

    </Panel>
  );
}

/* =========================================================
   FOREX WEEKLY OPENING
========================================================= */

function WeeklyOpeningComparison() {
  return (
    <Panel
      title="الفرق بين افتتاح أسبوع الفوركس وبداية جلسة سيدني"
      icon={<ArrowLeftRight size={21} />}
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        {/* Forex Weekly Opening */}

        <div className="min-w-0 rounded-xl border border-blue-100 bg-[#edf5ff] p-2.5 sm:p-5">

          <div className="flex min-h-[34px] items-center gap-1.5 sm:min-h-0 sm:gap-2">

            <CountryFlag
              country="us"
              name="الولايات المتحدة"
            />

            <div className="text-[10px] font-black leading-4 text-[#176ac8] sm:text-[16px] sm:leading-normal">

              افتتاح أسبوع الفوركس

            </div>

          </div>

          <div
            dir="ltr"
            className="my-1.5 text-center text-[24px] font-black leading-tight text-[#102747] sm:my-2 sm:text-left sm:text-[38px]"
          >

            17:00

          </div>

          <div className="text-center text-[10px] leading-5 text-slate-600 sm:text-right sm:text-[13px] sm:leading-6">

            <span className="sm:hidden">
              مساء الأحد بتوقيت نيويورك.
            </span>

            <span className="hidden sm:inline">
              مساء الأحد بتوقيت نيويورك، وفق الموعد
              الأسبوعي المرجعي المتعارف عليه.
            </span>

          </div>

        </div>

        {/* Sydney Session Opening */}

        <div className="min-w-0 rounded-xl border border-amber-200 bg-amber-50 p-2.5 sm:p-5">

          <div className="flex min-h-[34px] items-center gap-1.5 sm:min-h-0 sm:gap-2">

            <CountryFlag
              country="au"
              name="أستراليا"
            />

            <div className="text-[10px] font-black leading-4 text-amber-800 sm:text-[16px] sm:leading-normal">

              بداية جلسة سيدني

            </div>

          </div>

          <div
            dir="ltr"
            className="my-1.5 text-center text-[24px] font-black leading-tight text-[#102747] sm:my-2 sm:text-left sm:text-[38px]"
          >

            08:00

          </div>

          <div className="text-center text-[10px] leading-5 text-slate-600 sm:text-right sm:text-[13px] sm:leading-6">

            <span className="sm:hidden">
              صباح يوم العمل بتوقيت سيدني.
            </span>

            <span className="hidden sm:inline">
              صباح يوم العمل بتوقيت سيدني، وفق
              الساعات المرجعية للجلسة.
            </span>

          </div>

        </div>

      </div>

      {/* Seasonal Weekly Opening */}

      <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-3 sm:gap-3">

        {[
          {
            month: "مثال يناير",
            time: "09:00",
            description: "الافتتاح الأسبوعي بتوقيت سيدني",
          },
          {
            month: "مثال يوليو",
            time: "07:00",
            description: "الافتتاح الأسبوعي بتوقيت سيدني",
          },
        ].map((item) => (
          <div
            key={item.month}
            className="rounded-lg border border-[#dce6ef] bg-white p-2 text-center sm:p-4"
          >

            <div className="text-[10px] font-bold text-slate-600 sm:text-[13px]">

              {item.month}

            </div>

            <div
              dir="ltr"
              className="my-1 text-[22px] font-black leading-tight text-[#176ac8] sm:text-[32px]"
            >

              {item.time}

            </div>

            <div className="text-[9px] leading-4 text-slate-500 sm:text-[12px] sm:leading-5">

              {item.description}

            </div>

          </div>
        ))}

      </div>

      {/* Notice */}

      <div className="mt-2 text-[10px] leading-5 text-slate-500 sm:mt-3 sm:text-[12px] sm:leading-6">

        الأمثلة توضح أثر اختلاف التوقيت الصيفي بين
        نيويورك وسيدني. قد تتغير ساعات التداول الفعلية
        حسب الوسيط والعطلات والأداة المالية.

      </div>

    </Panel>
  );
}

/* =========================================================
   WEEKLY OPENING RISKS
========================================================= */

const openingFactors = [
  {
    title: "الفجوات السعرية",
    description:
      "قد تختلف أسعار افتتاح الأسبوع عن آخر أسعار يوم الجمعة بسبب التطورات خلال العطلة.",
    icon: TrendingUp,
    style: "border-blue-100 bg-[#edf5ff] text-[#176ac8]",
  },
  {
    title: "انخفاض السيولة",
    description:
      "قد يكون عدد عروض الأسعار والمشاركين أقل خلال بعض ساعات بداية الأسبوع.",
    icon: BarChart3,
    style: "border-amber-200 bg-amber-50 text-amber-800",
  },
  {
    title: "اتساع السبريد",
    description:
      "قد تتباعد أسعار الشراء والبيع مؤقتاً، مما يزيد تكلفة فرق السعر.",
    icon: ArrowLeftRight,
    style: "border-red-100 bg-red-50 text-red-700",
  },
];

function WeeklyOpeningFactors() {
  return (
    <div className="!my-5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

      {openingFactors.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className={`rounded-xl border p-3 sm:p-4 ${item.style}`}
          >

            <div className="flex items-center gap-2.5">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white sm:h-11 sm:w-11">
                <Icon size={22} />
              </div>

              <div className="text-[13px] font-black sm:text-[15px]">
                {item.title}
              </div>

            </div>

            <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {item.description}
            </p>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   SYDNEY & TOKYO OVERLAP
========================================================= */

function SessionOverlap() {
  const periods = [
    {
      title: "صيف أستراليا",
      code: "AEDT",
      sydney: "08:00 – 17:00",
      tokyoOpen: "11:00",
      overlap: "6 ساعات",
      utc: "00:00 – 06:00",
      saudi: "03:00 – 09:00",
      start: 3,
      style: "bg-amber-50 border-amber-200",
    },
    {
      title: "شتاء أستراليا",
      code: "AEST",
      sydney: "08:00 – 17:00",
      tokyoOpen: "10:00",
      overlap: "7 ساعات",
      utc: "00:00 – 07:00",
      saudi: "03:00 – 10:00",
      start: 2,
      style: "bg-[#edf5ff] border-blue-100",
    },
  ];

  return (
    <Panel
      title="تداخل جلسة سيدني مع جلسة طوكيو"
      icon={<Layers3 size={21} />}
    >

      {/* Session Header */}

      <div className="mb-3 flex items-center justify-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-2.5">

        <div className="flex items-center gap-2">

          <CountryFlag
            country="au"
            name="أستراليا"
          />

          <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">
            سيدني
          </span>

        </div>

        <ArrowLeftRight
          size={20}
          className="text-[#176ac8]"
        />

        <div className="flex items-center gap-2">

          <CountryFlag
            country="jp"
            name="اليابان"
          />

          <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">
            طوكيو
          </span>

        </div>

      </div>

      {/* Seasonal Overlap Cards */}

      <div
        dir="rtl"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3"
      >

        {periods.map((period) => (
          <div
            key={period.code}
            className={`rounded-xl border p-3 sm:p-5 ${period.style}`}
          >

            <div className="flex items-center justify-between gap-2">

              <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">

                {period.title}

              </div>

              <div className="rounded-lg bg-white px-2 py-1 text-[13px] font-black text-emerald-700 sm:text-[18px]">

                {period.overlap}

              </div>

            </div>

            {/* RTL Session Timeline */}

            <div
              dir="rtl"
              className="mt-3 flex h-7 overflow-hidden rounded-lg bg-white sm:mt-4 sm:h-9"
            >

              <div
                className="flex items-center justify-center bg-[#176ac8] text-[10px] font-bold text-white sm:text-[12px]"
                style={{
                  width: `${(period.start / 9) * 100}%`,
                }}
              >

                سيدني

              </div>

              <div
                className="flex items-center justify-center bg-emerald-600 text-[10px] font-bold text-white sm:text-[12px]"
                style={{
                  width: `${((9 - period.start) / 9) * 100}%`,
                }}
              >

                سيدني + طوكيو

              </div>

            </div>

            {/* Timeline Opening and Closing */}

            <div
              dir="rtl"
              className="mt-1 flex justify-between text-[10px] font-bold text-slate-600 sm:text-[12px]"
            >

              <span className="flex items-center gap-1">

                <span>فتح</span>

                <bdi dir="ltr">08:00</bdi>

              </span>

              <span className="flex items-center gap-1">

                <span>إغلاق</span>

                <bdi dir="ltr">17:00</bdi>

              </span>

            </div>

            <div className="mt-1 text-center text-[10px] text-slate-500 sm:text-[12px]">

              تبدأ طوكيو الساعة{" "}

              <bdi dir="ltr">
                {period.tokyoOpen}
              </bdi>

              {" "}بتوقيت سيدني

            </div>

            {/* Overlap Hours */}

            <div className="mt-3 grid grid-cols-2 gap-2">

              <div className="min-w-0 rounded-lg bg-white px-1 py-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">

                  التداخل UTC

                </div>

                <div className="mt-1 text-[11px] font-black text-[#176ac8] sm:text-[17px]">

                  <ArabicTimeRange
                    range={period.utc}
                  />

                </div>

              </div>

              <div className="min-w-0 rounded-lg bg-white px-1 py-2 text-center sm:p-3">

                <div className="text-[10px] text-slate-500 sm:text-[12px]">

                  توقيت السعودية

                </div>

                <div className="mt-1 text-[11px] font-black text-emerald-700 sm:text-[17px]">

                  <ArabicTimeRange
                    range={period.saudi}
                  />

                </div>

              </div>

            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   CURRENCY PAIRS
========================================================= */

const currencyPairs = [
  {
    pair: "AUD/USD",
    flags: ["au", "us"],
    description:
      "البيانات الأسترالية وتحركات الدولار الأمريكي.",
  },
  {
    pair: "NZD/USD",
    flags: ["nz", "us"],
    description:
      "الاقتصاد النيوزيلندي وتوقعات السياسة النقدية.",
  },
  {
    pair: "AUD/NZD",
    flags: ["au", "nz"],
    description:
      "الفروق الاقتصادية والنقدية بين أستراليا ونيوزيلندا.",
  },
  {
    pair: "AUD/JPY",
    flags: ["au", "jp"],
    description:
      "شهية المخاطرة وتغير توقعات الفائدة اليابانية.",
  },
  {
    pair: "NZD/JPY",
    flags: ["nz", "jp"],
    description:
      "فروق العوائد والمخاطر في الأسواق الآسيوية.",
  },
  {
    pair: "AUD/CAD",
    flags: ["au", "ca"],
    description:
      "أسواق السلع والفروق بين الاقتصادين.",
  },
];

function CurrencyPairs() {
  return (
    <Panel
      title="أزواج العملات المرتبطة بجلسة سيدني"
      icon={<Coins size={21} />}
    >

      <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">

        {currencyPairs.map((item) => (
          <div
            key={item.pair}
            className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-2 text-center sm:p-3"
          >

            <div
              dir="ltr"
              className="mb-2 flex items-center justify-center gap-1"
            >

              {item.flags.map((flag) => (
                <CountryFlag
                  key={flag}
                  country={flag}
                  name={flag}
                />
              ))}

            </div>

            <div
              dir="ltr"
              className="text-[12px] font-black text-[#176ac8] sm:text-[16px]"
            >
              {item.pair}
            </div>

            <div className="mt-1 hidden text-[11px] leading-6 text-slate-500 sm:block">
              {item.description}
            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
        الأزواج المعروضة مرتبطة اقتصادياً بالمنطقة،
        ولا تمثل ترتيباً للأزواج الأكثر ربحية أو
        ضماناً لارتفاع سيولتها خلال جميع ساعات الجلسة.
      </div>

    </Panel>
  );
}

/* =========================================================
   ECONOMIC DRIVERS
========================================================= */

const regionalMarkets = [
  {
    title: "أستراليا",
    code: "AUD",
    flag: "au",
    description:
      "قرارات المركزي الأسترالي والتضخم والتوظيف ومبيعات التجزئة.",
    href: LINKS.rba,
  },
  {
    title: "نيوزيلندا",
    code: "NZD",
    flag: "nz",
    description:
      "قرارات المركزي النيوزيلندي والتضخم والنمو الاقتصادي.",
    href: LINKS.rbnz,
  },
  {
    title: "الصين",
    code: "CNY",
    flag: "cn",
    description:
      "النشاط الصناعي والتجارة الخارجية والطلب على المواد الخام.",
    href: LINKS.economicCalendar,
  },
];

function RegionalEconomicDrivers() {
  return (
    <Panel
      title="أبرز الاقتصادات المؤثرة على جلسة سيدني"
      icon={<Landmark size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">

        {regionalMarkets.map((item) => (
          <div
            key={item.code}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            <div className="flex items-center gap-2.5">

              <CountryFlag
                country={item.flag}
                name={item.title}
              />

              <div className="text-[13px] font-black text-[#102747] sm:text-[16px]">
                {item.title}
              </div>

              <span
                dir="ltr"
                className="mr-auto rounded-md bg-[#edf5ff] px-2 py-1 text-[10px] font-black text-[#176ac8] sm:text-[12px]"
              >
                {item.code}
              </span>

            </div>

            <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
              {item.description}
            </p>

            <Link
              href={item.href}
              className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#edf5ff] px-3 py-2 text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-100 sm:text-[12px]"
            >
              {item.flag === "cn"
                ? "متابعة البيانات"
                : "قرارات أسعار الفائدة"}

              <ArrowLeft size={15} />

            </Link>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   MARKET HOURS CTA
========================================================= */

function MarketHoursCTA() {
  return (
    <div className="!my-5 rounded-[15px] border border-[#24486f] bg-gradient-to-l from-[#102747] to-[#20486f] p-3.5 sm:!my-7 sm:p-6">

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

        <div className="flex min-w-0 items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#dfb65a] sm:h-16 sm:w-16">
            <Clock3 size={28} />
          </div>

          <div className="min-w-0">

            <h3 className="!m-0 text-[15px] font-black leading-6 !text-white sm:text-[21px]">
              تابع جلسات الفوركس حسب توقيتك المحلي
            </h3>

            <p className="!mb-0 !mt-1 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
              مواعيد الافتتاح والإغلاق وحالة الأسواق
              وفترات التداخل بين الجلسات.
            </p>

          </div>

        </div>

        <Link
          href={LINKS.marketHours}
          className="flex min-h-[43px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#dfb65a] px-5 py-2 text-[12px] font-black !text-[#102747] !no-underline hover:bg-amber-300 sm:text-[13px]"
        >
          عرض ساعات الأسواق
          <ArrowLeft size={16} />
        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   AUSTRALIAN-ORIGIN FOREX BROKERS
========================================================= */

const BROKER_SLUGS = [
  "icmarkets",
  "pepperstone",
  "fp-markets",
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
  icmarkets:
    "اطلع على حسابات الفوركس والسبريد الخام والعمولات ومواصفات أزواج العملات الأسترالية.",

  pepperstone:
    "تعرف على حسابات التداول والسبريد والعمولات وشروط التنفيذ عبر المنصات المتاحة.",

  "fp-markets":
    "قارن حسابات الفوركس وتكاليف التداول ومواصفات أزواج الدولار الأسترالي والنيوزيلندي.",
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
        "Sydney session brokers:",
        error.message
      );
      return [];
    }

    const brokers = (data ?? []) as ArticleBroker[];

    return BROKER_SLUGS
      .map((slug) =>
        brokers.find((broker) => broker.slug === slug)
      )
      .filter(
        (broker): broker is ArticleBroker =>
          broker !== undefined
      );

  } catch (error) {
    console.error("Sydney session broker request failed:", error);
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

function ForexBrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-l from-[#102747] to-[#284666] p-4 sm:p-6">

        <div className="flex items-center gap-3">

          <Globe2
            size={25}
            className="shrink-0 text-[#dfb65a]"
          />

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">
            شركات تداول الفوركس وأزواج العملات الأسترالية
          </h3>

        </div>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
          قارن حسابات التداول والسبريد والعمولات
          ومواصفات أزواج العملات.
        </p>

      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">

        {brokers.map((broker) => {
          const name =
            broker.name_en || broker.name || broker.slug;

          const accountUrl =
            getSafeAccountUrl(broker.real_account_url);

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
        الشركات المعروضة جزء من دليل بروكر العرب وليست
        ترتيباً لأفضل شركات التداول خلال جلسة سيدني.
        قد يحصل الموقع على عمولة من روابط الإحالة.
        تختلف شروط التداول والحماية التنظيمية بحسب
        الكيان القانوني وبلد إقامة العميل.
      </div>

    </aside>
  );
}

/* =========================================================
   RELATED FOREX SESSIONS
========================================================= */

const relatedSessions = [
  {
    title: "جلسة طوكيو",
    flag: "jp",
    href: LINKS.tokyoSession,
  },
  {
    title: "جلسة لندن",
    flag: "gb",
    href: LINKS.londonSession,
  },
  {
    title: "جلسة نيويورك",
    flag: "us",
    href: LINKS.newYorkSession,
  },
];

function RelatedSessions() {
  return (
    <Panel
      title="تعرف على جلسات الفوركس الأخرى"
      icon={<Globe2 size={21} />}
    >

      <div className="grid grid-cols-3 gap-2 sm:gap-3">

        {relatedSessions.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-[#dce6ef] bg-white p-2 text-center !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:flex-row sm:gap-3 sm:p-4"
          >

            <CountryFlag
              country={item.flag}
              name={item.title}
            />

            <div className="text-[11px] font-black text-[#102747] sm:text-[15px]">
              {item.title}
            </div>

            <ArrowLeft
              size={16}
              className="hidden shrink-0 text-[#176ac8] transition group-hover:-translate-x-1 sm:block"
            />

          </Link>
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
    question: "متى تبدأ جلسة سيدني للفوركس؟",
    answer:
      "تبدأ جلسة سيدني عند الساعة الثامنة صباحاً وتنتهي عند الخامسة مساءً بتوقيت سيدني المحلي، وفق الساعات المرجعية المستخدمة لتقسيم جلسات الفوركس.",
  },
  {
    question: "متى تفتح جلسة سيدني بتوقيت السعودية؟",
    answer:
      "تبدأ جلسة سيدني عند منتصف الليل بتوقيت السعودية خلال التوقيت الصيفي الأسترالي، وعند الساعة الواحدة صباحاً خلال التوقيت القياسي الأسترالي. وتنتهي عند التاسعة أو العاشرة صباحاً على التوالي.",
  },
  {
    question: "متى تفتح جلسة سيدني بتوقيت الإمارات؟",
    answer:
      "تبدأ الساعة الواحدة صباحاً بتوقيت الإمارات خلال الصيف الأسترالي، والساعة الثانية صباحاً خلال الشتاء الأسترالي.",
  },
  {
    question: "هل جلسة سيدني هي أول جلسات الفوركس؟",
    answer:
      "تعد سيدني أول الجلسات ضمن التقسيم المرجعي الشائع للجلسات الأربع، لكن نشاط أسواق أوقيانوسيا قد يبدأ قبلها. ولا يتطابق موعد بداية جلسة سيدني بالضرورة مع افتتاح أسبوع التداول الفعلي لدى الوسيط.",
  },
  {
    question: "ما أهم أزواج العملات خلال جلسة سيدني؟",
    answer:
      "ترتبط الجلسة بصورة خاصة بأزواج الدولار الأسترالي والنيوزيلندي مثل AUD/USD وNZD/USD وAUD/NZD، إضافة إلى أزواج AUD/JPY وNZD/JPY خلال تداخلها مع طوكيو.",
  },
  {
    question: "كم يستمر تداخل جلسة سيدني مع طوكيو؟",
    answer:
      "يستمر التداخل المرجعي ست ساعات خلال التوقيت الصيفي الأسترالي، وسبع ساعات خلال التوقيت القياسي الأسترالي، وفق ساعات الجلستين المعتمدة في دليل بروكر العرب.",
  },
  {
    question: "هل يرتفع السبريد خلال جلسة سيدني؟",
    answer:
      "قد يتسع السبريد في بعض ساعات الجلسة، خصوصاً عند افتتاح الأسبوع أو انخفاض السيولة أو صدور أخبار اقتصادية مهمة. ويختلف ذلك حسب زوج العملات والحساب والوسيط وظروف السوق.",
  },
];

/* =========================================================
   OFFICIAL REFERENCES
========================================================= */

function OfficialSources() {
  return (
    <Panel
      title="المصادر الرسمية"
      icon={<BookOpen size={21} />}
    >

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-lg border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300"
          >

            <span
              dir="ltr"
              className="text-left text-[11px] font-bold leading-5 text-[#102747] sm:text-[13px]"
            >
              {source.title}
            </span>

            <ExternalLink
              size={15}
              className="shrink-0 text-[#176ac8]"
            />

          </a>
        ))}

      </div>

      <div className="mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
        تم اعتماد معلومات التوقيت الصيفي والسياسة
        النقدية من المصادر الرسمية أعلاه. أما ساعات
        الجلسات والتداخل فهي ساعات مرجعية معتمدة
        في أداة ساعات الأسواق لدى بروكر العرب،
        مع تحويل التوقيت المحلي حسابياً.
      </div>

    </Panel>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

function ArabicTimeRange({
  range,
}: {
  range: string;
}) {
  const [opening, closing] = range
    .split(/\s*[–—-]\s*/)
    .map((time) => time.trim());

  if (!opening || !closing) {
    return <bdi dir="ltr">{range}</bdi>;
  }

  return (
    <span
      dir="rtl"
      className="inline-flex flex-nowrap items-center justify-center gap-1 whitespace-nowrap tabular-nums sm:gap-1.5"
    >

      <span className="text-[10px] font-medium opacity-75 sm:text-[12px]">
        من
      </span>

      <bdi dir="ltr" className="font-black">
        {opening}
      </bdi>

      <span className="text-[10px] font-medium opacity-75 sm:text-[12px]">
        إلى
      </span>

      <bdi dir="ltr" className="font-black">
        {closing}
      </bdi>

    </span>
  );
}

export default async function SydneyForexSessionPage() {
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
      articleType="دليل جلسات التداول"
      breadcrumbTitle={ARTICLE.shortTitle}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE_SEO.imageAlt || ARTICLE.title}

      heroImageCaption="جلسة سيدني للفوركس وبداية النشاط اليومي في أسواق العملات الأسترالية والنيوزيلندية"

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={
        <>
          <Paragraph>

            عندما ينتهي المتداولون في نيويورك من
            أسبوع التداول، تبدأ الأسواق المالية في
            منطقة أوقيانوسيا الاستعداد لاستقبال
            الأسبوع الجديد.

            وتكتسب جلسة سيدني للفوركس أهمية خاصة
            باعتبارها أولى الجلسات الأربع ضمن التقسيم
            المرجعي الشائع لسوق العملات الأجنبية.

          </Paragraph>

          <Paragraph>

            وتختلف طبيعة جلسة سيدني عن الجلسات
            الأوروبية والأمريكية، إذ تتأثر بصورة
            أكبر بالتطورات الاقتصادية في أستراليا
            ونيوزيلندا، إلى جانب البيانات الصينية
            وتغير مستويات السيولة في بداية النشاط الآسيوي.

          </Paragraph>

          <Paragraph>

            يوضح هذا الدليل من بروكر العرب ساعات
            جلسة سيدني بتوقيت الدول العربية، وأهم
            أزواج العملات خلالها، والفرق بين
            بداية الجلسة وافتتاح أسبوع الفوركس،
            وتأثير تداخلها مع جلسة طوكيو.

          </Paragraph>
        </>
      }

    >

      {/* ===================================================
          01. SYDNEY FOREX SESSION
      ==================================================== */}

      <ArticleSection
        id="sydney-session"
        eyebrow="جلسات تداول الفوركس"
        title="ما هي جلسة سيدني للفوركس؟"
      >

        <Paragraph>

          تمثل جلسة سيدني أو{" "}

          <Strong>Sydney Forex Session</Strong>

          {" "}فترة النشاط المرتبطة بعمل المؤسسات
          المالية والبنوك والمشاركين في سوق العملات
          بمنطقة أوقيانوسيا.

          وتبدأ وفق الساعات المرجعية عند الثامنة
          صباحاً وتنتهي عند الخامسة مساءً بتوقيت
          سيدني المحلي.

        </Paragraph>

        <SessionSummary />

        <Paragraph>

          لا تعمل سوق الفوركس من خلال بورصة
          مركزية واحدة. ولذلك فإن أسماء الجلسات
          تشير إلى فترات النشاط الرئيسية المرتبطة
          بالمراكز المالية العالمية، ولا تعني
          أن تداول العملات يتوقف خارج ساعاتها.

        </Paragraph>

        <Paragraph>

          وتبرز أهمية سيدني في بداية اليوم الآسيوي
          وفي انتقال النشاط المالي بعد انتهاء
          الجلسة الأمريكية السابقة.

          كما تمثل نقطة مرجعية مهمة لفهم
          إعادة تسعير العملات بعد عطلة نهاية الأسبوع.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          02. SYDNEY SESSION HOURS
      ==================================================== */}

      <ArticleSection
        id="sydney-session-hours"
        eyebrow="ساعات التداول المحلية"
        title="ساعات جلسة سيدني للفوركس بتوقيت الدول العربية"
      >

        <Paragraph>

          تبدأ جلسة سيدني في ساعات الليل
          والصباح الباكر بالنسبة إلى المتداولين
          في معظم الدول العربية.

          ويتغير موعدها خلال العام لأن أستراليا
          تطبق التوقيت الصيفي في بعض الولايات،
          بما فيها نيو ساوث ويلز التي تقع فيها
          مدينة سيدني.

        </Paragraph>

        <ArabSessionHours />

        <SubHeading>
          متى تبدأ جلسة سيدني بتوقيت السعودية والإمارات؟
        </SubHeading>

        <Paragraph>

          تبدأ جلسة سيدني عند منتصف الليل
          بتوقيت السعودية خلال الصيف الأسترالي،
          وعند الساعة الواحدة صباحاً خلال
          التوقيت القياسي الأسترالي.

          وفي الإمارات تبدأ الجلسة بعد ذلك بساعة،
          أي عند الواحدة أو الثانية صباحاً،
          بحسب التوقيت المعمول به في سيدني.

        </Paragraph>

        <MarketHoursCTA />

      </ArticleSection>

      {/* ===================================================
          03. AUSTRALIAN DAYLIGHT SAVING
      ==================================================== */}

      <ArticleSection
        id="australian-daylight-saving"
        eyebrow="التوقيت الصيفي والشتوي"
        title="كيف يؤثر التوقيت الصيفي الأسترالي على جلسة سيدني؟"
      >

        <Paragraph>

          على خلاف اليابان التي لا تطبق
          التوقيت الصيفي، تنتقل سيدني بين
          التوقيت القياسي الأسترالي AEST،
          والتوقيت الصيفي AEDT.

          ويؤدي ذلك إلى تغير بداية الجلسة
          ونهايتها بمقدار ساعة واحدة بالتوقيت
          العالمي UTC.

        </Paragraph>

        <SeasonalHours />

        <Paragraph>

          وفق حكومة نيو ساوث ويلز، بدأ
          التوقيت الصيفي الحالي في 4 أكتوبر 2026،
          ومن المقرر انتهاؤه في 4 أبريل 2027.

          وتتميز أستراليا بأن فصولها معاكسة
          لفصول معظم دول نصف الكرة الشمالي،
          ولذلك لا تتزامن مواعيد تغيير ساعاتها
          دائماً مع بريطانيا والولايات المتحدة.

        </Paragraph>

        <Note title="ليست جميع الولايات الأسترالية على التوقيت نفسه">

          تختلف المناطق الزمنية داخل أستراليا،
          كما أن بعض الولايات لا تطبق
          التوقيت الصيفي. وتعتمد ساعات جلسة
          سيدني هنا على التوقيت المحلي للمدينة،
          وليس توقيت جميع أنحاء أستراليا.

        </Note>

      </ArticleSection>

      {/* ===================================================
          04. WEEKLY FOREX OPENING
      ==================================================== */}

      <ArticleSection
        id="forex-weekly-opening"
        eyebrow="بداية أسبوع التداول"
        title="جلسة سيدني وافتتاح سوق الفوركس يوم الاثنين"
      >

        <Paragraph>

          يربط كثير من المتداولين بين جلسة سيدني
          وبداية أسبوع الفوركس، إلا أن موعد
          افتتاح التداول الأسبوعي لا يطابق
          بالضرورة بداية الجلسة المرجعية.

          يُستخدم عادة توقيت الخامسة مساء الأحد
          في نيويورك للدلالة على افتتاح أسبوع
          الفوركس، بينما تبدأ جلسة سيدني عند
          الثامنة صباحاً بالتوقيت الأسترالي المحلي.

        </Paragraph>

        <WeeklyOpeningComparison />

        <SubHeading>
          لماذا تظهر فجوات سعرية عند افتتاح الأسبوع؟
        </SubHeading>

        <Paragraph>

          تستمر التطورات السياسية والاقتصادية
          خلال عطلة نهاية الأسبوع، حتى عندما
          تكون معظم حسابات الفوركس Retail مغلقة
          أمام التداول المعتاد.

          وعند عودة التسعير، قد تعكس الأسعار
          المعلومات الجديدة بصورة مفاجئة،
          مما يؤدي إلى ظهور فرق بين آخر سعر
          متاح يوم الجمعة وأول سعر في الأسبوع الجديد.

        </Paragraph>

        <WeeklyOpeningFactors />

        <Paragraph>

          تختلف فجوات الأسعار عن السبريد،
          لكنها قد تتزامن مع اتساع فروق الأسعار
          وارتفاع مخاطر الانزلاق السعري.

          وقد تناولنا طريقة حساب فروق الأسعار
          بالتفصيل في دليل{" "}

          <InternalLink href={LINKS.spread}>
            ما هو السبريد في التداول؟
          </InternalLink>.

        </Paragraph>

        <Paragraph>

          لمعرفة المواعيد الأسبوعية بصورة أشمل،
          يمكنك مراجعة مقال{" "}

          <InternalLink href={LINKS.forexHours}>
            متى يفتح ويغلق سوق الفوركس؟
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          05. SYDNEY TOKYO OVERLAP
      ==================================================== */}

      <ArticleSection
        id="sydney-tokyo-overlap"
        eyebrow="تداخل جلسات التداول"
        title="متى تتداخل جلسة سيدني مع جلسة طوكيو؟"
      >

        <Paragraph>

          تبدأ جلسة طوكيو عند الساعة التاسعة
          صباحاً بتوقيت اليابان، الموافق
          منتصف الليل بالتوقيت العالمي UTC.

          وبما أن اليابان لا تغير توقيتها
          موسمياً، فإن مدة التداخل بين
          طوكيو وسيدني تتغير تبعاً للتوقيت
          الصيفي الأسترالي.

        </Paragraph>

        <SessionOverlap />

        <Paragraph>

          خلال الساعات الأولى من سيدني يكون
          النشاط المرتبط بأستراليا ونيوزيلندا
          أكثر أهمية لبعض أزواج العملات.

          وعند انضمام المشاركين في السوق الياباني،
          تتوسع دائرة النشاط الإقليمي وقد
          تتحسن السيولة في عدد من الأزواج،
          خصوصاً تلك التي تضم الين الياباني.

        </Paragraph>

        <Paragraph>

          ويمكن الاطلاع على المزيد في دليل{" "}

          <InternalLink href={LINKS.tokyoSession}>
            جلسة طوكيو للفوركس ومواعيد التداول
          </InternalLink>

          {" "}لفهم خصائص النشاط المالي الآسيوي.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. IMPORTANT CURRENCY PAIRS
      ==================================================== */}

      <ArticleSection
        id="sydney-currency-pairs"
        eyebrow="عملات أوقيانوسيا"
        title="أهم أزواج العملات خلال جلسة سيدني"
      >

        <Paragraph>

          ترتبط جلسة سيدني بصورة خاصة
          بالدولار الأسترالي AUD والدولار
          النيوزيلندي NZD، نظراً لتزامنها
          مع ساعات العمل والنشاط الاقتصادي
          في أستراليا ونيوزيلندا.

        </Paragraph>

        <CurrencyPairs />

        <SubHeading>
          الدولار الأسترالي مقابل الدولار النيوزيلندي
        </SubHeading>

        <Paragraph>

          يتميز زوج AUD/NZD بأنه يجمع عملتين
          من المنطقة نفسها، ولذلك قد يتأثر
          بالفروق بين توقعات الفائدة والنمو
          والتضخم في الاقتصادين.

          ولا يعني ذلك أن الزوج يحقق دائماً
          تحركات أكبر من الأزواج الرئيسية،
          إذ تعتمد حركة السعر على المعلومات
          الاقتصادية الجديدة والسيولة المتاحة.

        </Paragraph>

        <SubHeading>
          هل يتم تداول الذهب خلال جلسة سيدني؟
        </SubHeading>

        <Paragraph>

          يتوفر تداول الذهب خلال أجزاء من
          ساعات الجلسة وفق مواصفات الأداة
          المالية لدى الوسيط.

          لكن نشاط الذهب لا يكون بالضرورة
          مماثلاً لفترات تداخل لندن ونيويورك،
          وقد تتأثر حركة أسعاره بالتطورات
          العالمية ومستويات السيولة والدولار الأمريكي.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          07. ECONOMIC NEWS
      ==================================================== */}

      <ArticleSection
        id="australian-economic-news"
        eyebrow="التحليل الأساسي"
        title="ما الأخبار الاقتصادية المؤثرة على جلسة سيدني؟"
      >

        <Paragraph>

          تختلف الأخبار التي تميز جلسة سيدني
          عن تلك التي تحرك الأسواق الأوروبية
          والأمريكية، إذ تتصدر البيانات الاقتصادية
          الأسترالية والنيوزيلندية جانباً مهماً
          من الأحداث الإقليمية خلال هذه الفترة.

        </Paragraph>

        <RegionalEconomicDrivers />

        <SubHeading>
          قرارات البنك المركزي الأسترالي RBA
        </SubHeading>

        <Paragraph>

          تؤثر توقعات أسعار الفائدة الأسترالية
          في تقييم الدولار الأسترالي مقارنة
          بالعملات الأخرى.

          ويعلن البنك المركزي الأسترالي عادة
          نتيجة اجتماع السياسة النقدية عند
          الساعة الثانية والنصف ظهراً بتوقيت سيدني
          في اليوم الثاني من الاجتماع.

          ويمكن متابعة القرارات ومواعيدها عبر{" "}

          <InternalLink href={LINKS.rba}>
            صفحة أسعار الفائدة الأسترالية
          </InternalLink>.

        </Paragraph>

        <SubHeading>
          البنك المركزي النيوزيلندي RBNZ
        </SubHeading>

        <Paragraph>

          تمثل قرارات بنك الاحتياطي النيوزيلندي
          عاملاً مؤثراً على توقعات العوائد
          والدولار النيوزيلندي.

          وقد تنعكس الاختلافات بين السياسة
          النقدية الأسترالية والنيوزيلندية
          على حركة زوج AUD/NZD.

        </Paragraph>

        <SubHeading>
          تأثير الاقتصاد الصيني وأسعار السلع
        </SubHeading>

        <Paragraph>

          نظراً لأهمية الصين في التجارة الخارجية
          الأسترالية، قد تؤثر البيانات الصينية
          وتوقعات الطلب على المواد الخام،
          بما فيها خام الحديد، على تقييم
          آفاق النمو الأسترالي والدولار الأسترالي.

          غير أن قوة هذه العلاقة واتجاهها
          يمكن أن يتغيرا بحسب الظروف
          الاقتصادية والمالية العالمية.

        </Paragraph>

        <div className="!my-5 flex flex-col gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:flex-row sm:items-center sm:justify-between sm:p-5">

          <div className="flex items-center gap-3">

            <CalendarDays
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <div>

              <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
                تابع الأخبار الاقتصادية المؤثرة
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                قرارات الفائدة والتضخم والتوظيف والبيانات الاقتصادية.
              </div>

            </div>

          </div>

          <Link
            href={LINKS.economicCalendar}
            className="flex min-h-[41px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-5 py-2 text-[12px] font-black !text-white !no-underline hover:bg-[#1058a9]"
          >
            التقويم الاقتصادي
            <ArrowLeft size={16} />
          </Link>

        </div>

      </ArticleSection>

      {/* ===================================================
          08. FOREX BROKERS
      ==================================================== */}

      <ArticleSection
        id="sydney-forex-brokers"
        eyebrow="السيولة وتكاليف التداول"
        title="شركات التداول وتكاليف التنفيذ خلال جلسة سيدني"
      >

        <Paragraph>

          لا تكون السيولة ثابتة خلال جميع ساعات
          جلسة سيدني، كما قد تختلف فروق الأسعار
          ومواصفات العقود وسياسات التنفيذ
          بين شركات التداول والحسابات المختلفة.

          لهذا السبب فإن انخفاض التقلبات
          لا يعني بالضرورة انخفاض تكلفة التداول،
          خصوصاً عندما تكون السيولة المتاحة محدودة.

        </Paragraph>

        <ForexBrokerShowcase brokers={brokers} />

        <SubHeading>
          عناصر تقييم تكاليف التداول خلال الجلسة
        </SubHeading>

        <ArticleList
          items={[
            "متوسط السبريد الفعلي على أزواج AUD وNZD.",
            "ساعات التداول المتاحة لكل أداة مالية.",
            "العمولات ومتطلبات الهامش على الحساب.",
            "شروط تنفيذ الأوامر خلال افتتاح الأسبوع.",
            "احتمال اتساع السبريد والانزلاق السعري.",
          ]}
        />

        <Paragraph>

          وتزداد أهمية الفرق بين التسعير الثابت
          والمتغير خلال ساعات انخفاض السيولة.

          يمكنك الاطلاع على دليل{" "}

          <InternalLink href={LINKS.fixedVariable}>
            الفرق بين السبريد الثابت والمتغير
          </InternalLink>

          {" "}أو استخدام صفحة{" "}

          <InternalLink href={LINKS.lowestSpread}>
            مقارنة شركات التداول الأقل سبريد
          </InternalLink>.

        </Paragraph>

        <Note title="خلاصة بروكر العرب">

          تتميز جلسة سيدني بموقعها في بداية
          النشاط المالي الآسيوي، وبأهمية العملات
          الأسترالية والنيوزيلندية والتطورات
          الاقتصادية الإقليمية خلالها.

          ولا توجد جلسة تضمن تحقيق عوائد معينة،
          فظروف التداول تعتمد على السيولة والأخبار
          والأداة المالية وشروط التنفيذ.

        </Note>

        <RelatedSessions />

      </ArticleSection>

      {/* ===================================================
          09. FREQUENTLY ASKED QUESTIONS
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول جلسة سيدني للفوركس"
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

        <OfficialSources />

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
              يقدم بروكر العرب معلومات تعليمية ومقارنات
              لشركات التداول. ساعات الجلسات مرجعية وقد
              تختلف عن مواعيد التنفيذ الفعلية لدى الوسطاء.
              ينطوي تداول الفوركس وعقود الفروقات باستخدام
              الرافعة المالية على مخاطر مرتفعة.
            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}