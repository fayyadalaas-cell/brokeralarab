import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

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
   MARKETS & ECONOMY
   TOKYO FOREX SESSION
========================================================= */

const SLUG = "tokyo-forex-session";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF =
  "/articles/category/financial-markets-economy";

const HERO_IMAGE =
  "/articles/tokyo-forex-session.webp";

const ARTICLE = {
  title:
    "جلسة طوكيو للفوركس – مواعيد التداول والعملات",

  seoTitle:
    "جلسة طوكيو للفوركس – مواعيد التداول والعملات",

  shortTitle:
    "جلسة طوكيو للفوركس",

  description:
    "تعرف على مواعيد جلسة طوكيو للفوركس بتوقيت الدول العربية، وأهم أزواج العملات في الجلسة الآسيوية، وتداخلها مع سيدني ولندن وتأثير بنك اليابان.",

  subcategory: CATEGORY,

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-18",

  modified: "2026-12-18",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title: "Bank of Japan – Monetary Policy Meetings",
    url: "https://www.boj.or.jp/en/mopo/mpmsche_minu/index.htm",
  },
  {
    title: "Japan Exchange Group – Trading Hours",
    url: "https://www.jpx.co.jp/english/equities/trading/domestic/01.html",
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

  categoryHref: CATEGORY_HREF,

  categoryName: CATEGORY,

  author: ARTICLE.author,

  published: ARTICLE.published,

  modified: ARTICLE.modified,

  image: HERO_IMAGE,

  imageAlt:
    "جلسة طوكيو للفوركس ومواعيد تداول السوق الآسيوي وأهم أزواج الين الياباني",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "جلسة طوكيو",
    "الجلسة الآسيوية",
    "جلسات الفوركس",
    "الين الياباني",
    "ساعات التداول",
    "USDJPY",
    "بنك اليابان",
  ],

  keywords: [
    "جلسة طوكيو للفوركس",
    "جلسة طوكيو",
    "متى تفتح جلسة طوكيو",
    "مواعيد جلسة طوكيو",
    "جلسة طوكيو بتوقيت السعودية",
    "جلسة طوكيو بتوقيت مصر",
    "جلسة طوكيو بتوقيت الإمارات",
    "الجلسة الآسيوية للفوركس",
    "مواعيد افتتاح السوق الآسيوي",
    "ساعات تداول السوق الآسيوي",
    "أفضل أزواج العملات في جلسة طوكيو",
    "تداول الين الياباني",
    "تداخل جلسة طوكيو ولندن",
    "تداخل جلسة سيدني وطوكيو",
    "Tokyo Forex Session",
    "Asian Forex Session",
    "Tokyo Trading Hours",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Tokyo Forex Session",
    },
    {
      "@type": "Thing",
      name: "Asian Trading Session",
    },
    {
      "@type": "Thing",
      name: "Japanese Yen",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Organization",
      name: "Bank of Japan",
      url: "https://www.boj.or.jp/en/",
    },
    {
      "@type": "Organization",
      name: "Japan Exchange Group",
      url: "https://www.jpx.co.jp/english/",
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
    id: "what-is-tokyo-session",
    label: "ما هي جلسة طوكيو للفوركس؟",
  },
  {
    id: "tokyo-session-hours",
    label: "مواعيد جلسة طوكيو بتوقيت الدول العربية",
  },
  {
    id: "session-overlaps",
    label: "تداخل جلسة طوكيو مع سيدني ولندن",
  },
  {
    id: "currency-pairs",
    label: "أهم أزواج العملات خلال جلسة طوكيو",
  },
  {
    id: "liquidity-and-volatility",
    label: "فترات النشاط والسيولة في الجلسة الآسيوية",
  },
  {
    id: "japan-economic-news",
    label: "تأثير بنك اليابان والأخبار الاقتصادية",
  },
  {
    id: "forex-brokers",
    label: "شركات التداول وتكاليف التداول",
  },
  {
    id: "tokyo-stock-exchange",
    label: "الفرق بين جلسة طوكيو وبورصة طوكيو",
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
  forexHours:
    "/articles/forex-market-hours",

  londonSession:
    "/articles/london-forex-session",

  newYorkSession:
    "/articles/new-york-forex-session",

  marketHours:
    "/tools/market-hours",

  interestRates:
    "/interest-rates",

  economicCalendar:
    "/economic-calendar",

  dollarForecast:
    "/articles/us-dollar-forecast-2027",

  standardRaw:
    "/articles/standard-vs-raw-spread",

  leverage:
    "/articles/high-leverage-trading-risks",

  compare:
    "/compare",

  compareAccounts:
    "/compare-accounts",

  lowestSpreads:
    "/lowest-spread-brokers",

  riskCalculator:
    "/tools/risk-calculator",

  lotSizeCalculator:
    "/tools/lot-size-calculator",
};

/* =========================================================
   COUNTRY TIME DATA

   Tokyo: 09:00–18:00 JST
   Universal time: 00:00–09:00 UTC
========================================================= */

const fixedTimeCountries = [
  { name: "السعودية", flag: "sa", offset: 3 },
  { name: "الإمارات", flag: "ae", offset: 4 },
  { name: "الكويت", flag: "kw", offset: 3 },
  { name: "قطر", flag: "qa", offset: 3 },
  { name: "سلطنة عمان", flag: "om", offset: 4 },
  { name: "البحرين", flag: "bh", offset: 3 },
  { name: "الأردن", flag: "jo", offset: 3 },
  { name: "العراق", flag: "iq", offset: 3 },
  { name: "سوريا", flag: "sy", offset: 3 },
  { name: "اليمن", flag: "ye", offset: 3 },
  { name: "الجزائر", flag: "dz", offset: 1 },
  { name: "ليبيا", flag: "ly", offset: 2 },
];

const seasonalCountries = [
  {
    name: "مصر",
    flag: "eg",
    standardOffset: 2,
    summerOffset: 3,
  },
  {
    name: "لبنان",
    flag: "lb",
    standardOffset: 2,
    summerOffset: 3,
  },
  {
    name: "فلسطين",
    flag: "ps",
    standardOffset: 2,
    summerOffset: 3,
  },
];

function formatHour(hour: number) {
  return `${String(hour).padStart(2, "0")}:00`;
}

function formatSession(offset: number) {
  return `${formatHour(offset)} – ${formatHour(9 + offset)}`;
}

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

function ArabicSessionClock({
  range,
  showLabels = true,
}: {
  range: string;
  showLabels?: boolean;
}) {
  const [opening, closing] = range
    .split(/\s*[–—-]\s*/)
    .map((time) => time.trim());

  if (!opening || !closing) {
    return <bdi dir="ltr">{range}</bdi>;
  }

  return (
    <div
      dir="rtl"
      className="grid w-full grid-cols-2 items-center"
    >

      <div className="flex min-w-0 flex-col items-center gap-1">

        {showLabels && (
          <span className="text-[9px] font-medium leading-none opacity-75 sm:text-[11px]">

            الافتتاح

          </span>
        )}

        <bdi
          dir="ltr"
          className="whitespace-nowrap text-[11px] font-black leading-tight tabular-nums sm:text-[17px]"
        >

          {opening}

        </bdi>

      </div>

      <div className="flex min-w-0 flex-col items-center gap-1 border-r border-black/10">

        {showLabels && (
          <span className="text-[9px] font-medium leading-none opacity-75 sm:text-[11px]">

            الإغلاق

          </span>
        )}

        <bdi
          dir="ltr"
          className="whitespace-nowrap text-[11px] font-black leading-tight tabular-nums sm:text-[17px]"
        >

          {closing}

        </bdi>

      </div>

    </div>
  );
}

/* =========================================================
   CURRENCY PAIRS
========================================================= */

const currencyPairs = [
  {
    pair: "USD/JPY",
    first: "us",
    second: "jp",
    name: "الدولار الأمريكي والين",
    description:
      "يتأثر بالعوائد الأمريكية والسياسة النقدية اليابانية وتحركات الدولار.",
  },
  {
    pair: "EUR/JPY",
    first: "eu",
    second: "jp",
    name: "اليورو والين الياباني",
    description:
      "يتفاعل مع التطورات اليابانية ويزداد اهتمام الأسواق به مع افتتاح أوروبا.",
  },
  {
    pair: "AUD/JPY",
    first: "au",
    second: "jp",
    name: "الدولار الأسترالي والين",
    description:
      "يرتبط بتطورات الاقتصاد الأسترالي والآسيوي وشهية المخاطرة.",
  },
  {
    pair: "GBP/JPY",
    first: "gb",
    second: "jp",
    name: "الإسترليني والين",
    description:
      "يتأثر بالسياسة النقدية اليابانية والبريطانية وانتقال النشاط إلى لندن.",
  },
  {
    pair: "AUD/USD",
    first: "au",
    second: "us",
    name: "الدولار الأسترالي والأمريكي",
    description:
      "يتأثر بالبيانات الأسترالية والصينية وتداخل نشاط سيدني وطوكيو.",
  },
  {
    pair: "NZD/USD",
    first: "nz",
    second: "us",
    name: "الدولار النيوزيلندي والأمريكي",
    description:
      "يتفاعل مع البيانات النيوزيلندية وتغيرات الطلب والمخاطر العالمية.",
  },
];

/* =========================================================
   REUSABLE UI COMPONENTS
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
      className="font-bold !text-[#176ac8] transition hover:underline"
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
      className="font-bold !text-[#176ac8] hover:underline"
    >
      {children}
      <span aria-hidden="true" className="mr-1 text-[10px]">
        ↗
      </span>
    </a>
  );
}

function Flag({
  code,
  country,
}: {
  code: string;
  country: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={`علم ${country}`}
      loading="lazy"
      className="!m-0 !h-[23px] !w-[34px] shrink-0 rounded-[3px] object-cover shadow-sm sm:!h-[27px] sm:!w-[40px]"
    />
  );
}

function Panel({
  title,
  children,
  caption,
}: {
  title: string;
  children: ReactNode;
  caption?: ReactNode;
}) {
  return (
    <div className="!my-6 min-w-0 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white sm:!my-8">

      <div className="bg-[#102747] px-3 py-3 sm:px-5 sm:py-4">

        <h3 className="!m-0 text-[14px] font-black leading-6 !text-white sm:text-[18px]">
          {title}
        </h3>

      </div>

      <div className="min-w-0 bg-[#f8fafc] p-2.5 sm:p-5">
        {children}
      </div>

      {caption && (

        <div className="border-t border-[#dce6ef] bg-white px-3 py-2.5 text-[10px] leading-6 text-slate-500 sm:px-5 sm:text-[12px]">
          {caption}
        </div>

      )}

    </div>
  );
}

/* =========================================================
   SESSION SUMMARY
========================================================= */

function TokyoSessionSummary() {
  const summary = [
    {
      label: "توقيت طوكيو",
      value: "09:00 – 18:00",
      flag: "jp",
      country: "اليابان",
    },
    {
      label: "التوقيت العالمي UTC",
      value: "00:00 – 09:00",
    },
    {
      label: "توقيت السعودية",
      value: "03:00 – 12:00",
      flag: "sa",
      country: "السعودية",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#102747]">

      <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6">

        <div>

          <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[23px]">

            جلسة طوكيو لتداول الفوركس

          </h3>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">

            Tokyo Forex Session

          </div>

        </div>

        <Flag code="jp" country="اليابان" />

      </div>

      <div
        dir="rtl"
        className="grid grid-cols-2 gap-2 px-3 pb-3 sm:grid-cols-3 sm:gap-3 sm:px-5 sm:pb-5"
      >

        {summary.map((item, index) => (
          <div
            key={item.label}
            className={`min-w-0 rounded-xl bg-white p-3 text-center sm:p-5 ${
              index === 2
                ? "col-span-2 sm:col-span-1"
                : ""
            }`}
          >

            <div className="flex min-h-[27px] items-center justify-center gap-1.5 sm:gap-2">

              {item.flag && item.country && (
                <Flag
                  code={item.flag}
                  country={item.country}
                />
              )}

              <span className="text-[10px] font-bold text-slate-500 sm:text-[12px]">

                {item.label}

              </span>

            </div>

            <div className="mt-3 rounded-lg bg-[#edf5ff] px-2 py-2.5 text-[#176ac8] sm:py-3">

              <ArabicSessionClock
                range={item.value}
              />

            </div>

          </div>
        ))}

      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-white/10 px-4 py-3 text-center sm:px-6">

        <div>

          <div className="text-[10px] text-slate-300 sm:text-[12px]">

            مدة الجلسة المرجعية

          </div>

          <div className="mt-1 text-[18px] font-black text-white sm:text-[24px]">

            9 ساعات

          </div>

        </div>

        <div className="border-r border-white/10">

          <div className="text-[10px] text-slate-300 sm:text-[12px]">

            العملة الرئيسية المرتبطة بالجلسة

          </div>

          <div className="mt-1 text-[18px] font-black text-white sm:text-[24px]">

            JPY

          </div>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   GLOBAL FOREX SESSION TIMELINE

   UTC reference during standard time in Sydney,
   London and New York.
========================================================= */

const globalSessions = [
  {
    name: "سيدني",
    flag: "au",
    local: "08:00 – 17:00",
    segments: [
      { start: 22, end: 24 },
      { start: 0, end: 7 },
    ],
    color: "#64748b",
  },
  {
    name: "طوكيو",
    flag: "jp",
    local: "09:00 – 18:00",
    segments: [
      { start: 0, end: 9 },
    ],
    color: "#09836f",
  },
  {
    name: "لندن",
    flag: "gb",
    local: "08:00 – 17:00",
    segments: [
      { start: 8, end: 17 },
    ],
    color: "#176ac8",
  },
  {
    name: "نيويورك",
    flag: "us",
    local: "08:00 – 17:00",
    segments: [
      { start: 13, end: 22 },
    ],
    color: "#b58a3d",
  },
];

function SessionTimeline() {
  return (
    <Panel
      title="موقع جلسة طوكيو ضمن جلسات الفوركس العالمية"
      caption="رسم مرجعي بتوقيت UTC عند استخدام التوقيت القياسي في سيدني ولندن ونيويورك. لا يمثل بالضرورة تزامن التوقيت القياسي في المدن الثلاث في تاريخ محدد."
    >

      <div
        dir="rtl"
        className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-4"
      >

        <div className="mb-3 grid grid-cols-[78px_minmax(0,1fr)] gap-2 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4">

          <div />

          <div className="flex justify-between text-[9px] font-bold text-slate-500 sm:text-[11px]">

            {["00", "06", "12", "18", "24"].map((hour) => (
              <bdi
                key={hour}
                dir="ltr"
                className="tabular-nums"
              >

                {hour}

              </bdi>
            ))}

          </div>

        </div>

        <div className="space-y-3">

          {globalSessions.map((session) => (
            <div
              key={session.name}
              className="grid grid-cols-[78px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4"
            >

              <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">

                <img
                  src={`https://flagcdn.com/${session.flag}.svg`}
                  alt={`علم ${session.name}`}
                  loading="lazy"
                  className="!m-0 !h-[17px] !w-[25px] shrink-0 rounded-[3px] object-cover sm:!h-[27px] sm:!w-[40px]"
                />

                <span className="min-w-0 text-[10px] font-black text-[#102747] sm:text-[13px]">

                  {session.name}

                </span>

              </div>

              <div className="relative h-8 overflow-hidden rounded-md bg-[#edf2f7] sm:h-10">

                {[6, 12, 18].map((hour) => (
                  <div
                    key={hour}
                    className="absolute inset-y-0 border-r border-white"
                    style={{
                      right: `${(hour / 24) * 100}%`,
                    }}
                  />
                ))}

                {session.segments.map((segment) => (
                  <div
                    key={`${segment.start}-${segment.end}`}
                    className="absolute inset-y-0 rounded-md"
                    style={{
                      right: `${(segment.start / 24) * 100}%`,
                      width: `${
                        ((segment.end - segment.start) / 24) * 100
                      }%`,
                      backgroundColor: session.color,
                    }}
                  />
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold text-[#09836f] sm:gap-2 sm:text-[13px]">

        <span className="h-3 w-3 shrink-0 rounded-sm bg-[#09836f]" />

        <span>جلسة طوكيو:</span>

        <ArabicTimeRange range="00:00 – 09:00" />

        <bdi dir="ltr">UTC</bdi>

      </div>

    </Panel>
  );
}

/* =========================================================
   COUNTRY HOURS
========================================================= */

function CountrySessionHours() {
  return (
    <>

      {/* Fixed Time Countries */}

      <Panel
        title="مواعيد جلسة طوكيو بتوقيت الدول العربية"
        caption="الأوقات بنظام 24 ساعة وفق التوقيت المحلي. لا تشمل العطلات أو أي توقفات خاصة بمنصات التداول."
      >

        <div
          dir="rtl"
          className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:grid-cols-4"
        >

          {fixedTimeCountries.map((country) => (
            <div
              key={country.flag}
              className="min-w-0 rounded-lg border border-[#dce6ef] bg-white p-1.5 sm:rounded-xl sm:p-3.5"
            >

              <div className="mb-1.5 flex min-h-[20px] items-center justify-center gap-1 sm:mb-3 sm:gap-2">

                <img
                  src={`https://flagcdn.com/${country.flag}.svg`}
                  alt={`علم ${country.name}`}
                  loading="lazy"
                  className="!m-0 !h-[14px] !w-[20px] shrink-0 rounded-[2px] object-cover sm:!h-[25px] sm:!w-[36px]"
                />

                <span className="min-w-0 text-center text-[10px] font-black leading-4 text-[#102747] sm:text-[13px] sm:leading-5">

                  {country.name}

                </span>

              </div>

              <div className="rounded-md bg-[#edf5ff] px-0.5 py-2 text-[#176ac8] sm:px-2 sm:py-3">

                <ArabicSessionClock
                  range={formatSession(country.offset)}
                />

              </div>

              <div className="mt-2 hidden text-center text-[10px] text-slate-500 sm:block">

                <bdi dir="ltr">
                  UTC+{country.offset}
                </bdi>

              </div>

            </div>
          ))}

        </div>

      </Panel>

      {/* Seasonal Time Countries */}

      <Panel
        title="الدول التي تطبق التوقيت الصيفي"
        caption="تختلف تواريخ تغيير الساعة بين مصر ولبنان وفلسطين. استخدم أداة ساعات الأسواق لمعرفة التوقيت المحلي الفعلي."
      >

        {/* Season Legend */}

        <div className="mb-2.5 flex flex-wrap items-center justify-center gap-3 rounded-lg border border-[#dce6ef] bg-white p-2 text-[10px] font-bold text-slate-600 sm:justify-start sm:text-[12px]">

          <div className="flex items-center gap-1.5">

            <span className="h-2.5 w-2.5 rounded-sm bg-[#176ac8]" />

            التوقيت القياسي

          </div>

          <div className="flex items-center gap-1.5">

            <span className="h-2.5 w-2.5 rounded-sm bg-[#09836f]" />

            التوقيت الصيفي

          </div>

        </div>

        <div
          dir="rtl"
          className="grid grid-cols-3 gap-1.5 sm:gap-3"
        >

          {seasonalCountries.map((country) => (
            <div
              key={country.flag}
              className="min-w-0 rounded-lg border border-[#dce6ef] bg-white p-1.5 sm:rounded-xl sm:p-3.5"
            >

              <div className="mb-1.5 flex items-center justify-center gap-1 sm:mb-3 sm:gap-2">

                <img
                  src={`https://flagcdn.com/${country.flag}.svg`}
                  alt={`علم ${country.name}`}
                  loading="lazy"
                  className="!m-0 !h-[14px] !w-[20px] shrink-0 rounded-[2px] object-cover sm:!h-[25px] sm:!w-[36px]"
                />

                <span className="text-center text-[10px] font-black leading-4 text-[#102747] sm:text-[14px]">

                  {country.name}

                </span>

              </div>

              {/* Mobile Opening and Closing Labels */}

              <div className="mb-1 grid grid-cols-2 text-center text-[9px] font-bold leading-3 text-slate-500 sm:hidden">

                <span>فتح</span>

                <span>إغلاق</span>

              </div>

              <div className="space-y-1 sm:space-y-2">

                {/* Standard Time */}

                <div className="rounded-md bg-[#edf5ff] px-0.5 py-1.5 text-[#176ac8] sm:px-3 sm:py-3">

                  <div className="mb-2 hidden text-center text-[11px] font-bold sm:block">

                    التوقيت القياسي

                  </div>

                  <div className="sm:hidden">

                    <ArabicSessionClock
                      range={formatSession(country.standardOffset)}
                      showLabels={false}
                    />

                  </div>

                  <div className="hidden sm:block">

                    <ArabicSessionClock
                      range={formatSession(country.standardOffset)}
                    />

                  </div>

                </div>

                {/* Summer Time */}

                <div className="rounded-md bg-[#eaf7f2] px-0.5 py-1.5 text-[#09836f] sm:px-3 sm:py-3">

                  <div className="mb-2 hidden text-center text-[11px] font-bold sm:block">

                    التوقيت الصيفي

                  </div>

                  <div className="sm:hidden">

                    <ArabicSessionClock
                      range={formatSession(country.summerOffset)}
                      showLabels={false}
                    />

                  </div>

                  <div className="hidden sm:block">

                    <ArabicSessionClock
                      range={formatSession(country.summerOffset)}
                    />

                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>

      </Panel>

    </>
  );
}

/* =========================================================
   MARKET HOURS CTA
========================================================= */

function MarketHoursCTA() {
  return (
    <aside className="!my-6 flex flex-col gap-3 rounded-[15px] border border-[#dce6ef] bg-[#edf4fc] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">

      <div className="min-w-0">

        <h3 className="!m-0 text-[15px] font-black text-[#102747] sm:text-[19px]">
          هل جلسة طوكيو مفتوحة الآن؟
        </h3>

        <p className="!mb-0 !mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
          تابع الجلسات النشطة ومواعيد الافتتاح والإغلاق حسب توقيتك المحلي.
        </p>

      </div>

      <Link
        href={LINKS.marketHours}
        className="flex min-h-[43px] shrink-0 items-center justify-center rounded-lg bg-[#176ac8] px-5 py-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
      >
        ساعات الأسواق الآن
      </Link>

    </aside>
  );
}

/* =========================================================
   SESSION OVERLAPS
========================================================= */

function SessionOverlaps() {
  const overlaps = [
    {
      name: "سيدني وطوكيو",
      flags: ["au", "jp"],
      duration: "6–7 ساعات",
      color: "#09836f",
      rows: [
        {
          label: "التوقيت الصيفي الأسترالي",
          utc: "00:00 – 06:00",
          saudi: "03:00 – 09:00",
        },
        {
          label: "التوقيت القياسي الأسترالي",
          utc: "00:00 – 07:00",
          saudi: "03:00 – 10:00",
        },
      ],
    },
    {
      name: "طوكيو ولندن",
      flags: ["jp", "gb"],
      duration: "ساعة إلى ساعتين",
      color: "#176ac8",
      rows: [
        {
          label: "التوقيت الصيفي البريطاني",
          utc: "07:00 – 09:00",
          saudi: "10:00 – 12:00",
        },
        {
          label: "التوقيت القياسي البريطاني",
          utc: "08:00 – 09:00",
          saudi: "11:00 – 12:00",
        },
      ],
    },
  ];

  return (
    <Panel
      title="ساعات تداخل جلسة طوكيو مع سيدني ولندن"
      caption="التداخل محسوب وفق مواعيد الجلسات المرجعية وتغير التوقيت الصيفي في أستراليا وبريطانيا."
    >

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

        {overlaps.map((overlap) => (
          <div
            key={overlap.name}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center justify-between gap-2 border-b border-[#dce6ef] bg-[#edf3fa] p-2.5 sm:p-4">

              <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">

                {overlap.flags.map((flag) => (
                  <img
                    key={flag}
                    src={`https://flagcdn.com/${flag}.svg`}
                    alt={`علم ${flag}`}
                    loading="lazy"
                    className="!m-0 !h-[17px] !w-[25px] shrink-0 rounded-[3px] object-cover sm:!h-[27px] sm:!w-[40px]"
                  />
                ))}

                <span className="text-[11px] font-black text-[#102747] sm:text-[15px]">

                  {overlap.name}

                </span>

              </div>

              <span
                className="shrink-0 rounded-lg px-2 py-1.5 text-[10px] font-black sm:text-[13px]"
                style={{
                  color: overlap.color,
                  backgroundColor: `${overlap.color}12`,
                }}
              >

                {overlap.duration}

              </span>

            </div>

            <div className="space-y-2 p-2.5 sm:p-3">

              {overlap.rows.map((row) => (
                <div
                  key={row.label}
                  className="rounded-lg bg-[#f8fafc] p-2.5 sm:p-3"
                >

                  <div className="mb-2 text-[11px] font-bold text-slate-600 sm:text-[12px]">

                    {row.label}

                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center">

                    <div className="min-w-0 border-l border-slate-200">

                      <div className="text-[10px] text-slate-500">

                        UTC

                      </div>

                      <div className="mt-1.5 text-[11px] font-black text-[#102747] sm:text-[16px]">

                        <ArabicTimeRange
                          range={row.utc}
                        />

                      </div>

                    </div>

                    <div className="min-w-0">

                      <div className="text-[10px] text-slate-500">

                        توقيت السعودية

                      </div>

                      <div className="mt-1.5 text-[11px] font-black text-[#176ac8] sm:text-[16px]">

                        <ArabicTimeRange
                          range={row.saudi}
                        />

                      </div>

                    </div>

                  </div>

                </div>
              ))}

            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   CURRENCY PAIR CARDS
========================================================= */

function CurrencyPairsGrid() {
  return (
    <div className="!my-6 grid grid-cols-2 gap-2 md:grid-cols-3 sm:gap-3">

      {currencyPairs.map((item) => (

        <div
          key={item.pair}
          className="flex min-w-0 flex-col rounded-[12px] border border-[#dce6ef] bg-white p-2.5 sm:p-4"
        >

          <div className="flex flex-wrap items-center justify-between gap-2">

            <div className="flex items-center gap-1">

              <Flag code={item.first} country={item.first} />

              <Flag code={item.second} country={item.second} />

            </div>

            <span
              dir="ltr"
              className="text-[13px] font-black text-[#176ac8] sm:text-[17px]"
            >
              {item.pair}
            </span>

          </div>

          <div className="mt-2 text-[11px] font-black leading-5 text-[#102747] sm:text-[13px]">
            {item.name}
          </div>

          <p className="!mb-0 !mt-1.5 text-[10px] leading-5 text-slate-600 sm:text-[12px] sm:leading-7">
            {item.description}
          </p>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   SESSION ACTIVITY PHASES
========================================================= */

const activityPhases = [
  {
    title: "بداية الجلسة",
    time: "00:00 – 02:00",
    saudi: "03:00 – 05:00",
    description:
      "بداية النشاط الياباني وتفاعل السوق مع الأخبار والتطورات القادمة من الجلسة الأمريكية.",
    color: "#176ac8",
    background: "#edf4fc",
  },
  {
    title: "منتصف الجلسة",
    time: "02:00 – 07:00",
    saudi: "05:00 – 10:00",
    description:
      "يتأثر النشاط بالبيانات اليابانية والصينية والأسترالية وتغير مستويات السيولة.",
    color: "#09836f",
    background: "#eaf9f3",
  },
  {
    title: "نهاية الجلسة",
    time: "07:00 – 09:00",
    saudi: "10:00 – 12:00",
    description:
      "يبدأ انتقال النشاط إلى أوروبا وقد تتغير السيولة والتقلبات مع افتتاح لندن.",
    color: "#b58a3d",
    background: "#fcf8ed",
  },
];

function SessionActivity() {
  return (
    <Panel
      title="مراحل النشاط خلال جلسة طوكيو"
      caption="تقسيم زمني توضيحي وليس قياساً إحصائياً ثابتاً للسيولة أو التقلبات."
    >

      <div className="grid grid-cols-1 gap-2 md:grid-cols-3 sm:gap-3">

        {activityPhases.map((phase) => (
          <div
            key={phase.title}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div
              className="flex items-center justify-between gap-2 p-2.5 md:block md:text-center sm:p-4"
              style={{
                backgroundColor: phase.background,
              }}
            >

              <span
                className="text-[12px] font-black sm:text-[15px]"
                style={{
                  color: phase.color,
                }}
              >

                {phase.title}

              </span>

              <div
                style={{
                  color: phase.color,
                }}
                className="text-[13px] font-black md:mt-2 sm:text-[20px]"
              >

                <ArabicTimeRange
                  range={phase.time}
                />

              </div>

            </div>

            <div className="p-2.5 sm:p-3">

              <div className="flex items-center justify-between gap-2 text-[10px] text-slate-500 md:justify-center sm:text-[11px]">

                <span>توقيت السعودية</span>

                <span className="font-black text-[#102747]">

                  <ArabicTimeRange
                    range={phase.saudi}
                  />

                </span>

              </div>

              <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                {phase.description}

              </p>

            </div>

          </div>
        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   ECONOMIC EVENTS
========================================================= */

const economicEvents = [
  {
    title: "قرارات بنك اليابان",
    flag: "jp",
    country: "اليابان",
    currencies: "JPY",
    description:
      "أسعار الفائدة والتوجيهات النقدية وتوقعات التضخم.",
  },
  {
    title: "التضخم والنمو الياباني",
    flag: "jp",
    country: "اليابان",
    currencies: "JPY",
    description:
      "مؤشرات أسعار المستهلك والناتج المحلي والأجور.",
  },
  {
    title: "البيانات الاقتصادية الصينية",
    flag: "cn",
    country: "الصين",
    currencies: "AUD / NZD / JPY",
    description:
      "النشاط الصناعي والتجارة والنمو وشهية المخاطرة.",
  },
  {
    title: "البيانات الأسترالية",
    flag: "au",
    country: "أستراليا",
    currencies: "AUD",
    description:
      "قرارات الفائدة والتضخم والتوظيف ومبيعات التجزئة.",
  },
  {
    title: "البيانات النيوزيلندية",
    flag: "nz",
    country: "نيوزيلندا",
    currencies: "NZD",
    description:
      "السياسة النقدية والنمو الاقتصادي والبيانات المحلية.",
  },
];

function EconomicEventsGrid() {
  return (
    <Panel title="الأحداث الاقتصادية المؤثرة في الجلسة الآسيوية">

      <div className="space-y-2">

        {economicEvents.map((event) => (

          <div
            key={event.title}
            className="flex items-center gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 sm:gap-3 sm:p-4"
          >

            <Flag code={event.flag} country={event.country} />

            <div className="min-w-0 flex-1">

              <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
                {event.title}
              </div>

              <div className="mt-1 hidden text-[11px] leading-6 text-slate-600 sm:block">
                {event.description}
              </div>

            </div>

            <span
              dir="ltr"
              className="shrink-0 rounded-md bg-[#edf4fc] px-2 py-1.5 text-[9px] font-black text-[#176ac8] sm:text-[12px]"
            >
              {event.currencies}
            </span>

          </div>

        ))}

      </div>

    </Panel>
  );
}

/* =========================================================
   BROKER DATA — SUPABASE
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "xs",
  "icmarkets",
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
    "راجع حسابات الفوركس والسبريد وشروط تداول أزواج الين الياباني.",

  xs:
    "تعرف على الحسابات المتاحة ومواصفات أزواج العملات وظروف التنفيذ.",

  icmarkets:
    "قارن حسابات السبريد الخام والعمولات وتكاليف تنفيذ صفقات الفوركس.",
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
      console.error("Tokyo session brokers:", error.message);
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
    console.error("Tokyo article broker request failed:", error);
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

/* =========================================================
   BROKER COMMERCIAL PLACEMENT
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {

  if (!brokers.length) return null;

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="bg-gradient-to-l from-[#102747] to-[#284666] p-4 sm:p-6">

        <h3 className="!m-0 text-[16px] font-black !text-white sm:text-[24px]">
          شركات تداول الفوركس خلال الجلسة الآسيوية
        </h3>

        <p className="!mb-0 !mt-2 text-[11px] leading-6 !text-slate-200 sm:text-[13px]">
          قارن السبريد وحسابات التداول وتكاليف تنفيذ صفقات أزواج العملات.
        </p>

      </div>

      <div className="grid grid-cols-1 gap-2 bg-[#f5f8fc] p-2 sm:grid-cols-3 sm:gap-3 sm:p-4">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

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
                        transform: "scale(1.55)",
                      }}
                    />

                  ) : (

                    <span
                      dir="ltr"
                      className="text-[21px] font-black text-[#102747]"
                    >
                      {name}
                    </span>

                  )}

                </Link>

                <div className="flex h-[52px] w-[80px] shrink-0 items-center justify-center gap-1 rounded-lg border border-blue-100 bg-[#edf4fc] sm:h-[58px] sm:w-full">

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
                    !accountUrl ? "col-span-2 sm:col-span-1" : ""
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
        الشركات المعروضة جزء من دليل بروكر العرب ولا تمثل ترتيباً لأفضل
        شركات التداول خلال جلسة طوكيو. قد يحصل الموقع على عمولة من روابط
        الإحالة. تختلف شروط التداول والتراخيص حسب الدولة والكيان القانوني.
        تداول عقود الفروقات ينطوي على مخاطر مرتفعة.
      </div>

    </aside>
  );
}

function TradingComparisonCTA() {
  return (
    <aside className="!my-6 rounded-[15px] border border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

      <h3 className="!m-0 text-[15px] font-black text-[#102747] sm:text-[20px]">
        قارن حسابات التداول وتكاليف السبريد
      </h3>

      <p className="!my-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
        تختلف تكاليف تداول العملات حسب الحساب والأداة المالية وفترة التداول.
      </p>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[42px] items-center justify-center rounded-lg bg-[#176ac8] px-3 py-2 text-center text-[12px] font-black !text-white !no-underline"
        >
          مقارنة حسابات التداول
        </Link>

        <Link
          href={LINKS.lowestSpreads}
          className="flex min-h-[42px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-3 py-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline"
        >
          شركات التداول الأقل سبريد
        </Link>

      </div>

    </aside>
  );
}

/* =========================================================
   TOKYO FOREX VS TOKYO STOCK EXCHANGE
========================================================= */

function StockExchangeComparison() {
  return (
    <Panel
      title="جلسة الفوركس وبورصة طوكيو للأسهم"
      caption="جميع الأوقات في الجدول بتوقيت طوكيو المحلي JST."
    >

      <div className="grid grid-cols-2 gap-2 sm:gap-3">

        {/* Tokyo Forex Session */}

        <div className="min-w-0 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

          <div className="flex min-h-[65px] flex-col justify-center bg-[#edf4fc] p-2.5 text-center sm:min-h-0 sm:p-4">

            <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[16px]">

              جلسة طوكيو للفوركس

            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">

              العملات الأجنبية

            </div>

          </div>

          <div className="p-2 text-center sm:p-4">

            <div className="rounded-lg bg-[#edf5ff] px-1 py-2.5 text-[#176ac8] sm:p-3">

              <ArabicSessionClock
                range="09:00 – 18:00"
              />

            </div>

            <div className="mt-2 text-[10px] leading-5 text-slate-600 sm:text-[12px]">

              فترة نشاط مرجعية

            </div>

            <div className="mt-2 rounded-lg bg-[#f1f5f9] p-2 text-[10px] font-bold leading-5 text-slate-600 sm:mt-3 sm:text-[12px]">

              سوق عالمي غير مركزي

            </div>

          </div>

        </div>

        {/* Tokyo Stock Exchange */}

        <div className="min-w-0 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

          <div className="flex min-h-[65px] flex-col justify-center bg-[#eaf9f3] p-2.5 text-center sm:min-h-0 sm:p-4">

            <div className="text-[11px] font-black leading-5 text-[#102747] sm:text-[16px]">

              بورصة طوكيو للأسهم

            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">

              تداول الأسهم اليابانية

            </div>

          </div>

          <div className="p-2 text-center sm:p-4">

            <div className="space-y-1.5">

              <div className="rounded-lg bg-[#eaf9f3] px-1 py-2 text-[#09836f] sm:p-3">

                <div className="mb-1 text-[9px] font-medium sm:text-[11px]">

                  الفترة الصباحية

                </div>

                <div className="text-[11px] font-black sm:text-[18px]">

                  <ArabicTimeRange
                    range="09:00 – 11:30"
                  />

                </div>

              </div>

              <div className="rounded-lg bg-[#eaf9f3] px-1 py-2 text-[#09836f] sm:p-3">

                <div className="mb-1 text-[9px] font-medium sm:text-[11px]">

                  الفترة المسائية

                </div>

                <div className="text-[11px] font-black sm:text-[18px]">

                  <ArabicTimeRange
                    range="12:30 – 15:30"
                  />

                </div>

              </div>

            </div>

            <div className="mt-2 rounded-lg bg-[#f1f5f9] p-2 text-[10px] font-bold leading-5 text-slate-600 sm:mt-3 sm:text-[12px]">

              استراحة ساعة بين الفترتين

            </div>

          </div>

        </div>

      </div>

      <div className="mt-3 text-center text-[11px] sm:text-[12px]">

        <SourceLink href={sources[1].url}>

          مواعيد بورصة طوكيو الرسمية

        </SourceLink>

      </div>

    </Panel>
  );
}

/* =========================================================
   RELATED TRADING SESSIONS
========================================================= */

function RelatedSessions() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">

      <Link
        href={LINKS.londonSession}
        className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
      >

        <Flag code="gb" country="المملكة المتحدة" />

        <div className="min-w-0 flex-1">

          <div className="text-[13px] font-black !text-[#102747] sm:text-[15px]">
            جلسة لندن للفوركس
          </div>

          <div className="mt-1 text-[10px] !text-slate-500 sm:text-[12px]">
            ساعات التداول والعملات الأوروبية
          </div>

        </div>

        <span className="font-black !text-[#176ac8]">
          ←
        </span>

      </Link>

      <Link
        href={LINKS.newYorkSession}
        className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline transition hover:border-blue-300 sm:p-4"
      >

        <Flag code="us" country="الولايات المتحدة" />

        <div className="min-w-0 flex-1">

          <div className="text-[13px] font-black !text-[#102747] sm:text-[15px]">
            جلسة نيويورك للفوركس
          </div>

          <div className="mt-1 text-[10px] !text-slate-500 sm:text-[12px]">
            ساعات الجلسة الأمريكية والعملات
          </div>

        </div>

        <span className="font-black !text-[#176ac8]">
          ←
        </span>

      </Link>

    </div>
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question: "متى تبدأ جلسة طوكيو للفوركس؟",

    answer:
      "تبدأ جلسة طوكيو وفق الساعات المرجعية عند الساعة التاسعة صباحاً وتنتهي السادسة مساءً بتوقيت اليابان، أي من منتصف الليل إلى التاسعة صباحاً بتوقيت UTC.",
  },
  {
    question: "متى تفتح جلسة طوكيو بتوقيت السعودية؟",

    answer:
      "تبدأ جلسة طوكيو عند الساعة الثالثة صباحاً وتنتهي الثانية عشرة ظهراً بتوقيت السعودية. ولا يتغير هذا التوقيت موسمياً وفق أنظمة التوقيت الحالية في السعودية واليابان.",
  },
  {
    question: "ما مواعيد الجلسة الآسيوية بتوقيت مصر؟",

    answer:
      "تبدأ جلسة طوكيو في الساعة الثانية صباحاً وتنتهي الحادية عشرة صباحاً خلال التوقيت القياسي المصري، ومن الثالثة صباحاً إلى الثانية عشرة ظهراً خلال التوقيت الصيفي.",
  },
  {
    question: "متى تفتح جلسة طوكيو بتوقيت الإمارات؟",

    answer:
      "تبدأ جلسة طوكيو عند الساعة الرابعة صباحاً وتنتهي الواحدة ظهراً بتوقيت الإمارات، وفق الساعات المرجعية للجلسة.",
  },
  {
    question: "ما أهم أزواج العملات خلال جلسة طوكيو؟",

    answer:
      "تعد أزواج USD/JPY وEUR/JPY وAUD/JPY وGBP/JPY من الأزواج المرتبطة بالين الياباني، بينما يتأثر AUD/USD وNZD/USD أيضاً بالبيانات الاقتصادية الآسيوية والأسترالية والنيوزيلندية.",
  },
  {
    question: "هل تتداخل جلسة طوكيو مع جلسة لندن؟",

    answer:
      "نعم. يتراوح التداخل المرجعي بين ساعة واحدة خلال التوقيت القياسي البريطاني وساعتين خلال التوقيت الصيفي البريطاني، وفق ساعات الجلسات المعتمدة في التقرير.",
  },
  {
    question: "هل الجلسة الآسيوية مناسبة لتداول الذهب؟",

    answer:
      "يمكن تداول الذهب خلال أجزاء الجلسة الآسيوية حسب ساعات التداول لدى الوسيط، لكن السيولة والتقلبات قد تختلف عن جلسات لندن ونيويورك. كما قد تؤثر الأخبار الآسيوية وحركة الدولار على سعر الذهب.",
  },
  {
    question: "هل تستخدم اليابان التوقيت الصيفي؟",

    answer:
      "لا تستخدم اليابان التوقيت الصيفي حالياً، وتعتمد توقيت JST بفارق تسع ساعات عن UTC طوال العام. لكن مواعيد الجلسة تتغير في الدول الأخرى التي تطبق التوقيت الصيفي.",
  },
];

/* =========================================================
   OFFICIAL RESEARCH SOURCES
========================================================= */

function ResearchSources() {
  return (
    <div className="!my-5 overflow-hidden rounded-[13px] border border-[#dce6ef] bg-white">

      {sources.map((source, index) => (

        <div
          key={source.url}
          className="flex items-center gap-3 border-b border-[#dce6ef] p-3 last:border-b-0 sm:p-4"
        >

          <span
            dir="ltr"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf3fa] text-[11px] font-black text-[#176ac8]"
          >
            {index + 1}
          </span>

          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="min-w-0 break-words text-left text-[11px] font-bold leading-6 !text-[#176ac8] hover:underline sm:text-[13px]"
          >
            {source.title} ↗
          </a>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function TokyoForexSessionPage() {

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

      heroImageAlt={
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }

      heroImageCaption="جلسة طوكيو للفوركس ومواعيد تداول العملات الأجنبية خلال الجلسة الآسيوية"

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={

        <>

          <Paragraph>

            تعد

            {" "}

            <Strong>جلسة طوكيو للفوركس</Strong>

            {" "}

            إحدى الجلسات الرئيسية في سوق تداول العملات الأجنبية،
            وتمثل فترة مهمة من النشاط المالي في آسيا.

            وتبدأ عند الساعة التاسعة صباحاً بتوقيت اليابان،
            أي الثالثة صباحاً بتوقيت السعودية.

          </Paragraph>

          <Paragraph>

            وترتبط الجلسة الآسيوية بصورة خاصة بتحركات الين الياباني
            والبيانات الاقتصادية الصادرة من اليابان والصين
            وأستراليا ونيوزيلندا.

          </Paragraph>

          <Paragraph>

            يوضح هذا الدليل مواعيد جلسة طوكيو بتوقيت الدول العربية،
            وأهم أزواج العملات خلالها، وفترات تداخلها مع سيدني ولندن،
            وتأثير الأخبار الاقتصادية والسيولة على حركة الأسعار.

          </Paragraph>

        </>

      }

    >

      {/* ===================================================
          01. WHAT IS THE TOKYO FOREX SESSION?
      ==================================================== */}

      <ArticleSection
        id="what-is-tokyo-session"
        eyebrow="جلسات تداول الفوركس"
        title="ما هي جلسة طوكيو للفوركس؟"
      >

        <Paragraph>

          جلسة طوكيو (Tokyo Forex Session) هي فترة تداول
          مرجعية تتميز بنشاط البنوك والمؤسسات المالية
          والمتعاملين في اليابان والأسواق الآسيوية.

          وتأتي بعد بداية النشاط في سيدني، قبل انتقال الجزء الأكبر
          من التداول اليومي إلى أوروبا والولايات المتحدة.

        </Paragraph>

        <TokyoSessionSummary />

        <Paragraph>

          ورغم ارتباط هذه الفترة باسم العاصمة اليابانية،
          فإن نشاطها لا يقتصر على اليابان، بل يتزامن مع
          نشاط عدد من المراكز المالية الأخرى في آسيا،
          مثل هونغ كونغ وسنغافورة والأسواق الصينية.

        </Paragraph>

        <SessionTimeline />

        <Note title="هل تفتح سوق الفوركس عند بداية جلسة طوكيو؟">

          لا. يعمل الفوركس كسوق عالمي غير مركزي على مدار
          24 ساعة تقريباً خلال خمسة أيام في الأسبوع.

          وتمثل بداية جلسة طوكيو انتقال النشاط إلى
          فترة التداول اليابانية، وليس افتتاح سوق الفوركس
          العالمي من جديد.

        </Note>

        <Paragraph>

          لمعرفة مواعيد افتتاح السوق الأسبوعية والجلسات المختلفة،
          يمكن مراجعة

          {" "}

          <InternalLink href={LINKS.marketHours}>
            ساعات تداول الفوركس والأسواق العالمية
          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          02. SESSION HOURS
      ==================================================== */}

      <ArticleSection
        id="tokyo-session-hours"
        eyebrow="مواعيد السوق الآسيوي"
        title="مواعيد جلسة طوكيو للفوركس بتوقيت الدول العربية"
      >

        <Paragraph>

          تبدأ جلسة طوكيو من الساعة 09:00 صباحاً
          حتى الساعة 18:00 مساءً بالتوقيت الياباني JST،
          وهو توقيت ثابت يسبق التوقيت العالمي بتسع ساعات.

          وتختلف مواعيدها في الدول العربية بحسب
          المنطقة الزمنية المحلية.

        </Paragraph>

        <CountrySessionHours />

        <SubHeading>
          هل تتغير ساعات جلسة طوكيو في الصيف والشتاء؟
        </SubHeading>

        <Paragraph>

          لا تطبق اليابان التوقيت الصيفي، وتظل ساعات
          الجلسة المرجعية ثابتة بتوقيت UTC طوال العام.

          ومع ذلك، تتغير ساعاتها المحلية في الدول التي
          تطبق التوقيت الصيفي، مثل مصر ولبنان وفلسطين،
          عند تغيير الساعة المحلية في كل دولة.

        </Paragraph>

        <MarketHoursCTA />

      </ArticleSection>

      {/* ===================================================
          03. SESSION OVERLAPS
      ==================================================== */}

      <ArticleSection
        id="session-overlaps"
        eyebrow="تداخل جلسات الفوركس"
        title="تداخل جلسة طوكيو مع سيدني ولندن"
      >

        <Paragraph>

          تمتد فترة مهمة من جلسة طوكيو بالتزامن مع
          جلسة سيدني، بينما يحدث تداخل أقصر مع
          جلسة لندن قبل انتهاء الفترة اليابانية.

          وتؤثر هذه الفترات على توزيع نشاط السوق
          ومستويات السيولة المتاحة لأزواج العملات المختلفة.

        </Paragraph>

        <SessionOverlaps />

        <SubHeading>
          تداخل جلسة طوكيو وسيدني
        </SubHeading>

        <Paragraph>

          يتراوح التداخل المرجعي بين الجلستين
          من ست إلى سبع ساعات، وفق التوقيت الصيفي
          المطبق في سيدني.

          وتكتسب أزواج الدولار الأسترالي
          والنيوزيلندي والين الياباني أهمية خاصة
          خلال هذه الفترة بسبب النشاط الاقتصادي الإقليمي.

        </Paragraph>

        <SubHeading>
          تداخل جلسة طوكيو ولندن
        </SubHeading>

        <Paragraph>

          يتراوح التداخل بين جلسة طوكيو ولندن عادة
          بين ساعة وساعتين وفق التوقيت البريطاني.

          وقد يتزامن انتقال النشاط إلى أوروبا
          مع تغير مستويات السيولة والتقلبات،
          خصوصاً في أزواج EUR/JPY وGBP/JPY.

        </Paragraph>

        <Paragraph>

          ولا يوجد تداخل مباشر بين جلسة طوكيو
          وجلسة نيويورك وفق المواعيد المرجعية المعتمدة،
          على الرغم من استمرار تأثير الأخبار الأمريكية
          في حركة العملات خلال اليوم التالي.

        </Paragraph>

        <RelatedSessions />

      </ArticleSection>

      {/* ===================================================
          04. CURRENCY PAIRS
      ==================================================== */}

      <ArticleSection
        id="currency-pairs"
        eyebrow="أزواج العملات الآسيوية"
        title="أهم أزواج العملات خلال جلسة طوكيو"
      >

        <Paragraph>

          لا تتأثر جميع العملات بالجلسة الآسيوية
          بالدرجة نفسها.

          وتبرز أزواج الين الياباني والدولار الأسترالي
          والدولار النيوزيلندي نتيجة ارتباطها المباشر
          بالاقتصادات النشطة خلال هذه الفترة.

        </Paragraph>

        <CurrencyPairsGrid />

        <SubHeading>
          لماذا يحظى زوج الدولار مقابل الين باهتمام خاص؟
        </SubHeading>

        <Paragraph>

          يجمع زوج USD/JPY بين تأثير السياسة النقدية
          الأمريكية واليابانية، ويعد من الأزواج التي
          تتفاعل مع تغير فروق العوائد بين البلدين.

          وقد تستمر تأثيرات القرارات الأمريكية
          والبيانات الصادرة خلال جلسة نيويورك
          إلى فترة التداول الآسيوية التالية.

        </Paragraph>

        <Note title="أهم العملات لا تعني الأكثر ربحية">

          لا توجد مجموعة من أزواج العملات تحقق نتائج أفضل
          بصورة مضمونة خلال جلسة طوكيو.

          ويختلف النشاط والسيولة وتكاليف التداول
          حسب الأداة وتوقيت الأخبار والظروف الفعلية للسوق.

        </Note>

      </ArticleSection>

      {/* ===================================================
          05. LIQUIDITY AND VOLATILITY
      ==================================================== */}

      <ArticleSection
        id="liquidity-and-volatility"
        eyebrow="نشاط الجلسة الآسيوية"
        title="فترات النشاط والسيولة خلال جلسة طوكيو"
      >

        <Paragraph>

          قد تكون تحركات بعض أزواج العملات خلال
          الجلسة الآسيوية أقل اتساعاً مقارنة بفترات
          تداخل لندن ونيويورك.

          لكن ذلك ليس قاعدة ثابتة، إذ يمكن أن تشهد
          أزواج الين الياباني والعملات الآسيوية
          تقلبات كبيرة خلال صدور الأخبار الاقتصادية
          أو تغير مستويات شهية المخاطرة.

        </Paragraph>

        <SessionActivity />

        <SubHeading>
          هل يكون السبريد أقل خلال جلسة طوكيو؟
        </SubHeading>

        <Paragraph>

          ليس بالضرورة. قد يتسع السبريد خلال
          بعض الفترات التي تنخفض فيها السيولة،
          خصوصاً عند بداية الأسبوع أو صدور
          أخبار مؤثرة أو حدوث اضطرابات في الأسواق.

          كما تختلف تكاليف تنفيذ الصفقات بين
          الوسطاء وأنواع حسابات التداول.

        </Paragraph>

        <Paragraph>

          ويمكن الاطلاع على دليل

          {" "}

          <InternalLink href={LINKS.standardRaw}>
            الفرق بين حساب Standard وحساب Raw Spread
          </InternalLink>

          {" "}

          لفهم العلاقة بين السبريد والعمولات
          والتكلفة الفعلية للتداول.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          06. JAPANESE ECONOMIC NEWS
      ==================================================== */}

      <ArticleSection
        id="japan-economic-news"
        eyebrow="الأخبار والسياسة النقدية"
        title="تأثير بنك اليابان والأخبار الاقتصادية على جلسة طوكيو"
      >

        <Paragraph>

          تمثل قرارات بنك اليابان إحدى أهم الأحداث
          المرتبطة بالين الياباني.

          وقد تؤثر التغييرات في أسعار الفائدة
          والتوقعات الاقتصادية وتصريحات صناع
          السياسة النقدية على حركة العملة.

        </Paragraph>

        <EconomicEventsGrid />

        <Paragraph>

          ولا يقتصر تأثير البيانات خلال الجلسة الآسيوية
          على الأخبار اليابانية، بل يمتد أيضاً إلى
          مؤشرات الاقتصاد الصيني والأسترالي والنيوزيلندي.

          ويختلف توقيت صدور هذه البيانات،
          كما لا ينبغي افتراض أن قرارات بنك اليابان
          تصدر دائماً في ساعة ثابتة.

        </Paragraph>

        <div className="!my-5 grid grid-cols-1 gap-2 sm:grid-cols-2">

          <Link
            href={LINKS.interestRates}
            className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#edf4fc] p-3 !no-underline sm:p-4"
          >

            <Flag code="jp" country="اليابان" />

            <div className="min-w-0">

              <div className="text-[13px] font-black !text-[#102747]">
                أسعار فائدة البنوك المركزية
              </div>

              <div className="mt-1 text-[11px] !text-slate-600">
                تابع سعر فائدة بنك اليابان
              </div>

            </div>

            <span className="mr-auto font-black !text-[#176ac8]">
              ←
            </span>

          </Link>

          <a
            href={sources[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3 !no-underline sm:p-4"
          >

            <Flag code="jp" country="اليابان" />

            <div className="min-w-0">

              <div className="text-[13px] font-black !text-[#102747]">
                اجتماعات بنك اليابان
              </div>

              <div className="mt-1 text-[11px] !text-slate-600">
                جدول الاجتماعات الرسمي
              </div>

            </div>

            <span className="mr-auto font-black !text-[#176ac8]">
              ↗
            </span>

          </a>

        </div>

        <Paragraph>

          كما أن متابعة

          {" "}

          <InternalLink href={LINKS.dollarForecast}>
            توقعات الدولار الأمريكي
          </InternalLink>

          {" "}

          تساعد على فهم العوامل العالمية المؤثرة في
          أزواج العملات التي يكون الدولار طرفاً فيها،
          مثل USD/JPY وAUD/USD.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          07. FOREX BROKERS
      ==================================================== */}

      <ArticleSection
        id="forex-brokers"
        eyebrow="شركات وحسابات التداول"
        title="شركات التداول وتكاليف التداول خلال جلسة طوكيو"
      >

        <Paragraph>

          عند مقارنة شركات الفوركس للتداول خلال
          الجلسة الآسيوية، ينبغي النظر إلى تكاليف
          تنفيذ الصفقات الفعلية، وليس السبريد المعلن
          وحده.

          وقد تختلف جودة التنفيذ وتوافر السيولة
          بين الحسابات والأدوات المالية والوسطاء.

        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <SubHeading>
          أهم المعايير التي يمكن مقارنتها
        </SubHeading>

        <ArticleList
          items={[
            "السبريد الفعلي لأزواج الين الياباني والعملات الآسيوية.",
            "العمولات المرتبطة بالحسابات ذات السبريد الخام.",
            "جودة تنفيذ الصفقات خلال فترات انخفاض السيولة.",
            "شروط التداول أثناء الأخبار الاقتصادية.",
            "التراخيص المالية والرافعة ومتطلبات الهامش.",
          ]}
        />

        <TradingComparisonCTA />

        <Paragraph>

          وقد يؤدي اتساع السبريد والانزلاق السعري
          إلى زيادة المخاطر عند استخدام رافعة مالية مرتفعة.

          ويوضح دليل

          {" "}

          <InternalLink href={LINKS.leverage}>
            مخاطر التداول بالرافعة المالية العالية
          </InternalLink>

          {" "}

          كيفية تأثير الرافعة على حجم التعرض المالي.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          08. TOKYO STOCK EXCHANGE
      ==================================================== */}

      <ArticleSection
        id="tokyo-stock-exchange"
        eyebrow="الفوركس والأسهم اليابانية"
        title="الفرق بين جلسة طوكيو للفوركس وبورصة طوكيو"
      >

        <Paragraph>

          يخلط بعض المتداولين بين مواعيد جلسة طوكيو
          للفوركس ومواعيد بورصة طوكيو للأسهم.

          ورغم بداية كل منهما عند الساعة التاسعة صباحاً
          وفق الساعات المرجعية، فإنهما سوقان مختلفان
          في طبيعة التداول وساعات العمل.

        </Paragraph>

        <StockExchangeComparison />

        <Paragraph>

          تخضع بورصة طوكيو لساعات تداول رسمية
          تتضمن فترة صباحية وأخرى مسائية واستراحة
          بينهما.

          أما جلسة طوكيو للفوركس فتمثل فترة نشاط
          ضمن سوق العملات العالمي، ولا يتوقف سوق
          الفوركس العالمي عند انتهاء الجلسة اليابانية.

        </Paragraph>

        <Paragraph>

          وتختلف أيضاً ساعات تداول عقود المؤشرات
          مثل Nikkei 225 وعقود الفروقات المرتبطة
          بالأسهم اليابانية حسب الأداة المالية
          وشروط شركة التداول.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          09. FAQ AND CONCLUSION
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول جلسة طوكيو للفوركس"
      >

        <div className="!my-6 rounded-[15px] border border-[#dce6ef] bg-[#fcfdff] p-3 sm:p-6">

          {FAQs.map((faq) => (

            <FAQItem
              key={faq.question}
              question={faq.question}
            >
              {faq.answer}
            </FAQItem>

          ))}

        </div>

        <SubHeading>
          خلاصة بروكر العرب
        </SubHeading>

        <Paragraph>

          تعد جلسة طوكيو فترة رئيسية لمتابعة
          تطورات الأسواق الآسيوية والين الياباني.

          وتبدأ من منتصف الليل حتى التاسعة صباحاً
          بتوقيت UTC، بينما يتغير توقيتها المحلي
          بحسب المنطقة الزمنية للمتداول.

          وتكتسب معرفة فترات التداخل والأخبار
          الاقتصادية ومستويات السيولة أهمية في
          فهم حركة أزواج العملات وتكاليف التداول.

        </Paragraph>

        <MarketHoursCTA />

        <SubHeading>
          المصادر الرسمية
        </SubHeading>

        <ResearchSources />

        <div className="!mt-5 rounded-[13px] border border-amber-200 bg-amber-50/60 p-3 sm:p-4">

          <div className="text-[13px] font-black text-[#102747]">
            تنبيه بشأن مخاطر التداول
          </div>

          <p className="!mb-0 !mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px] sm:leading-7">

            يقدم هذا المحتوى لأغراض تعليمية ومعلوماتية.
            ساعات الجلسات تقريبية ومرجعية،
            وقد تختلف ساعات التنفيذ الفعلية لدى شركات التداول.

            لا تمثل المعلومات توصية بفتح صفقات.
            وينطوي تداول الفوركس وعقود الفروقات
            باستخدام الرافعة المالية على مخاطر مرتفعة.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}