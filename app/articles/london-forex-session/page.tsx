import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Clock3,
  Globe2,
  ArrowLeft,
  ExternalLink,
  ChartNoAxesCombined,
  Landmark,
  CalendarDays,
  Coins,
  Timer,
  ArrowLeftRight,
  ShieldCheck,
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

export const dynamic = "force-dynamic";

/* =========================================================
   BROKER ALARAB
   ARABIC ARTICLE — LONDON FOREX SESSION
========================================================= */

const SLUG = "london-forex-session";

const HERO_IMAGE =
  "/articles/london-forex-session.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles";

const ARTICLE = {
  title:
    "جلسة لندن للفوركس – ساعات التداول وأهم العملات",

  seoTitle:
    "جلسة لندن للفوركس: أوقات التداول وأهم أزواج العملات",

  titleMain:
    "جلسة لندن للفوركس –",

  titleHighlight:
    "ساعات التداول وأهم العملات",

  description:
    "تعرف على مواعيد افتتاح وإغلاق جلسة لندن للفوركس بتوقيت الدول العربية، وأهم أزواج العملات، وفترة التداخل مع جلسة نيويورك، وتأثير السيولة والأخبار الاقتصادية على التداول.",

  subcategory:
    "الأسواق والاقتصاد",

  articleType:
    "دليل جلسات التداول",

  breadcrumb:
    "جلسة لندن للفوركس",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-05",

  modified:
    "2026-12-05",

  heroAlt:
    "جلسة لندن لتداول الفوركس وساعات عمل السوق البريطاني وأزواج العملات الرئيسية",

  heroCaption:
    "جلسة لندن إحدى الجلسات الرئيسية في سوق العملات الأجنبية العالمي.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  marketHours:
    "/tools/market-hours",

  forexMarketHours:
    "/articles/forex-market-hours",

  lowestSpread:
    "/lowest-spread-brokers",

  compareAccounts:
    "/compare-accounts",

  goldBrokers:
    "/best-brokers/gold",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  brokers:
    "/brokers",

  boe:
    "/interest-rates/boe",

  ecb:
    "/interest-rates/ecb",
};

/* =========================================================
   SOURCES
========================================================= */

const sources = [
  {
    title:
      "BabyPips – ساعات جلسة لندن للفوركس",

    url:
      "https://www.babypips.com/learn/forex/london-session",
  },
  {
    title:
      "الحكومة البريطانية – مواعيد تغيير التوقيت الصيفي",

    url:
      "https://www.gov.uk/when-do-the-clocks-change",
  },
  {
    title:
      "بنك إنجلترا – مسح حجم تداول العملات الأجنبية أبريل 2025",

    url:
      "https://www.bankofengland.co.uk/markets/london-foreign-exchange-joint-standing-committee/results-of-the-semi-annual-fx-turnover-surveys-in-april-2025",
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

  imageAlt: ARTICLE.heroAlt,

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  indexable: true,

  tags: [
    "جلسة لندن",
    "ساعات تداول الفوركس",
    "جلسات التداول",
    "أزواج العملات",
    "السيولة",
    "تداول الذهب",
  ],

  keywords: [
    "جلسة لندن للفوركس",
    "متى تفتح جلسة لندن",
    "متى تغلق جلسة لندن",
    "ساعات تداول جلسة لندن",
    "جلسة لندن بتوقيت السعودية",
    "جلسة لندن بتوقيت الكويت",
    "جلسة لندن بتوقيت الإمارات",
    "جلسة لندن بتوقيت الأردن",
    "جلسة لندن بتوقيت العراق",
    "أفضل أزواج العملات في جلسة لندن",
    "تداخل جلسة لندن ونيويورك",
    "تداول الذهب في جلسة لندن",
    "London Forex Session",
  ],

  about: [
    {
      "@type": "Thing",
      name: "London Forex Trading Session",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Forex Market Hours",
    },
    {
      "@type": "Thing",
      name: "Currency Pairs",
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
    id: "london-session",
    label: "ما هي جلسة لندن للفوركس؟",
  },
  {
    id: "trading-hours",
    label: "ساعات جلسة لندن بتوقيت الدول العربية",
  },
  {
    id: "new-york-overlap",
    label: "تداخل جلسة لندن ونيويورك",
  },
  {
    id: "currency-pairs",
    label: "أهم أزواج العملات خلال الجلسة",
  },
  {
    id: "gold-trading",
    label: "تداول الذهب خلال جلسة لندن",
  },
  {
    id: "economic-news",
    label: "الأخبار الاقتصادية والسيولة",
  },
  {
    id: "trading-brokers",
    label: "شركات التداول وتكاليف التنفيذ",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "conclusion",
    label: "خلاصة بروكر العرب",
  },
  {
    id: "sources",
    label: "المصادر",
  },
];

/* =========================================================
   SUPABASE — FEATURED BROKERS
========================================================= */

const BROKER_SLUGS = [
  "ic-markets",
  "pepperstone",
  "xs",
];

type Broker = {
  slug: string;

  name: string | null;

  name_en: string | null;

  logo: string | null;

  rating: number | null;

  real_account_url: string | null;
};

async function getBrokers(): Promise<Broker[]> {

  try {

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug,name,name_en,logo,rating,real_account_url"
      )
      .in("slug", BROKER_SLUGS)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {

      console.error(
        "[London Session Article] Brokers:",
        error.message
      );

      return [];
    }

    const brokers =
      (data ?? []) as Broker[];

    return BROKER_SLUGS
      .map((slug) =>
        brokers.find(
          (broker) => broker.slug === slug
        )
      )
      .filter(
        (broker): broker is Broker =>
          Boolean(broker)
      );

  } catch (error) {

    console.error(
      "[London Session Article] Request failed:",
      error
    );

    return [];

  }
}

/* =========================================================
   DATA HELPERS
========================================================= */

function safeExternalUrl(
  value?: string | null
) {

  if (!value) return null;

  try {

    const url = new URL(value);

    return url.protocol === "https:" ||
      url.protocol === "http:"
      ? url.toString()
      : null;

  } catch {

    return null;

  }
}

/* =========================================================
   INTERNAL LINK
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
      className="font-bold text-[#176ac8] transition hover:text-[#1058a9] hover:underline"
    >

      {children}

    </Link>

  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  caption,
}: {
  headers: string[];

  rows: ReactNode[][];

  caption?: string;
}) {

  return (

    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="w-full overflow-hidden rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="rtl"
          className="!m-0 !w-full !min-w-0 table-fixed border-collapse !text-center text-[11px] sm:text-[13px]"
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className={`break-words px-2 py-3 align-middle font-black leading-6 text-[#173c68] sm:px-4 sm:py-3.5 ${
  index === 0
    ? "!text-right !pr-4 sm:!pr-8"
    : "!text-center"
}`}
                >

                  {header}

                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {rows.map((row, rowIndex) => (

              <tr
                key={rowIndex}
                className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fb]"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-2 py-3 !text-center align-middle leading-6 sm:px-4 sm:py-3.5 sm:leading-7 ${
                      cellIndex === 0
                        ? "font-bold text-[#102747]"
                        : "font-medium text-slate-600"
                    }`}
                  >

                    {cell}

                  </td>

                ))}

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {caption && (

        <figcaption className="mt-2 !text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">

          {caption}

        </figcaption>

      )}

    </figure>

  );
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
      className="inline-grid max-w-full grid-cols-2 items-center gap-1 whitespace-nowrap tabular-nums sm:inline-flex sm:gap-2"
    >

      <span className="inline-flex min-w-0 flex-col items-center gap-0.5 sm:flex-row sm:gap-1">

        <span className="text-[9px] font-medium leading-3 opacity-80 sm:text-[12px]">

          من

        </span>

        <bdi
          dir="ltr"
          className="font-black"
        >

          {opening}

        </bdi>

      </span>

      <span className="inline-flex min-w-0 flex-col items-center gap-0.5 sm:flex-row sm:gap-1">

        <span className="text-[9px] font-medium leading-3 opacity-80 sm:text-[12px]">

          إلى

        </span>

        <bdi
          dir="ltr"
          className="font-black"
        >

          {closing}

        </bdi>

      </span>

    </span>
  );
}

function Value({
  children,
}: {
  children: ReactNode;
}) {
  const isTimeRange =
    typeof children === "string" &&
    /^\s*\d{1,2}:\d{2}\s*[–—-]\s*\d{1,2}:\d{2}\s*$/.test(
      children
    );

  if (isTimeRange) {
    return (
      <span className="inline-block text-[11px] font-black text-[#176ac8] sm:text-[13px]">

        <ArabicTimeRange range={children} />

      </span>
    );
  }

  return (
    <bdi
      dir="ltr"
      className="whitespace-nowrap font-black tabular-nums text-[#176ac8]"
    >

      {children}

    </bdi>
  );
}

/* =========================================================
   COUNTRY FLAG
========================================================= */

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
      width={30}
      height={20}
      loading="lazy"
      className="!m-0 !inline-block !h-[18px] !w-[27px] shrink-0 rounded-[3px] object-contain shadow-sm sm:!h-[21px] sm:!w-[32px]"
    />

  );
}

/* =========================================================
   LONDON SESSION OVERVIEW
========================================================= */

function LondonSessionOverview() {

  return (

    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <img
          src="https://flagcdn.com/gb.svg"
          alt="علم المملكة المتحدة"
          width={52}
          height={35}
          className="!m-0 !h-[31px] !w-[48px] shrink-0 rounded-md object-cover"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[18px] font-black !text-white sm:text-[23px]">

            جلسة لندن للفوركس

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 !text-slate-300 sm:text-[12px]">

            London Forex Trading Session

          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        <div className="rounded-xl border border-blue-100 bg-white p-4 text-center sm:p-5">

          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">

            <Clock3 size={23} />

          </div>

          <div className="mt-3 text-[12px] font-bold text-slate-500">

            افتتاح الجلسة

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[34px] font-black leading-none text-[#176ac8] sm:text-[46px]"
          >

            08:00

          </div>

          <div className="mt-2 text-[11px] font-bold text-[#102747]">

            صباحاً بتوقيت لندن

          </div>

        </div>

        <div className="rounded-xl border border-blue-100 bg-white p-4 text-center sm:p-5">

          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

            <Timer size={23} />

          </div>

          <div className="mt-3 text-[12px] font-bold text-slate-500">

            إغلاق الجلسة

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[34px] font-black leading-none text-[#176ac8] sm:text-[46px]"
          >

            17:00

          </div>

          <div className="mt-2 text-[11px] font-bold text-[#102747]">

            مساءً بتوقيت لندن

          </div>

        </div>

      </div>

      <div className="grid grid-cols-3 divide-x divide-x-reverse divide-slate-200 border-t border-[#dce6ef] bg-white">

        {[
          {
            label: "مدة الجلسة",

            value: "9 ساعات",
          },
          {
            label: "أيام التداول",

            value: "الاثنين – الجمعة",
          },
          {
            label: "التوقيت المرجعي",

            value: "GMT / BST",
          },
        ].map((item) => (

          <div
            key={item.label}
            className="px-2 py-3 text-center sm:px-4 sm:py-4"
          >

            <div className="text-[10px] font-bold text-slate-500 sm:text-[11px]">

              {item.label}

            </div>

            <div className="mt-1 text-[11px] font-black leading-6 text-[#102747] sm:text-[14px]">

              {item.value}

            </div>

          </div>

        ))}

      </div>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        تمثل الساعات المعروضة التوقيت المرجعي المتعارف
        عليه لجلسة لندن في سوق الفوركس، وليست ساعات
        عمل بورصة لندن للأوراق المالية.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   LONDON SESSION — ARAB COUNTRY HOURS
========================================================= */

const countryHours = [
  {
    country: "السعودية",
    code: "sa",
    summer: "10:00 – 19:00",
    winter: "11:00 – 20:00",
  },
  {
    country: "الكويت",
    code: "kw",
    summer: "10:00 – 19:00",
    winter: "11:00 – 20:00",
  },
  {
    country: "الإمارات",
    code: "ae",
    summer: "11:00 – 20:00",
    winter: "12:00 – 21:00",
  },
  {
    country: "قطر",
    code: "qa",
    summer: "10:00 – 19:00",
    winter: "11:00 – 20:00",
  },
  {
    country: "الأردن",
    code: "jo",
    summer: "10:00 – 19:00",
    winter: "11:00 – 20:00",
  },
  {
    country: "البحرين",
    code: "bh",
    summer: "10:00 – 19:00",
    winter: "11:00 – 20:00",
  },
  {
    country: "عُمان",
    code: "om",
    summer: "11:00 – 20:00",
    winter: "12:00 – 21:00",
  },
  {
    country: "العراق",
    code: "iq",
    summer: "10:00 – 19:00",
    winter: "11:00 – 20:00",
  },
];

function LondonHoursTable() {
  return (
    <DataTable
      headers={[
        "الدولة",
        "صيف لندن (BST)",
        "شتاء لندن (GMT)",
      ]}

      rows={countryHours.map((item) => [

        <div
          key={item.code}
          className="flex min-w-0 items-center justify-start gap-1.5 text-right sm:gap-3 sm:pr-4"
        >

          <CountryFlag
            code={item.code}
            name={item.country}
          />

          <span className="min-w-0 text-[10px] font-black leading-4 sm:text-[13px] sm:leading-6">

            {item.country}

          </span>

        </div>,

        <Value key={`${item.code}-summer`}>

          {item.summer}

        </Value>,

        <Value key={`${item.code}-winter`}>

          {item.winter}

        </Value>,

      ])}

      caption="جميع الساعات بنظام 24 ساعة وبالتوقيت المحلي لكل دولة. يشير الصيف والشتاء هنا إلى التوقيت البريطاني."
    />
  );
}

/* =========================================================
   MARKET HOURS TOOL — INTERNAL CTA
========================================================= */

function MarketHoursCard() {

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]">

      <div className="flex items-center gap-3 p-4 sm:p-5">

        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8] sm:h-14 sm:w-14">

          <Globe2 size={28} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            تابع أوقات افتتاح وإغلاق أسواق الفوركس

          </h3>

          <p className="!mb-0 mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[13px]">

            تعرف على الجلسات المفتوحة والمغلقة الآن
            ومواعيد التداول حسب توقيت دولتك، من خلال
            أداة ساعات الأسواق العالمية في بروكر العرب.

          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 px-4 sm:grid-cols-4 sm:px-5">

        {[
          {
            name: "سيدني",
            code: "au",
          },
          {
            name: "طوكيو",
            code: "jp",
          },
          {
            name: "لندن",
            code: "gb",
          },
          {
            name: "نيويورك",
            code: "us",
          },
        ].map((session) => (

          <div
            key={session.code}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#dce6ef] bg-white p-2.5 text-center"
          >

            <CountryFlag
              code={session.code}
              name={session.name}
            />

            <span className="text-[11px] font-black text-[#102747] sm:text-[12px]">

              {session.name}

            </span>

          </div>

        ))}

      </div>

      <div className="p-4 sm:p-5">

        <Link
          href={LINKS.marketHours}
          className="flex min-h-[45px] items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
        >

          عرض ساعات التداول حسب توقيت دولتك

          <ArrowLeft size={16} />

        </Link>

      </div>

    </aside>

  );
}

/* =========================================================
   LONDON — NEW YORK OVERLAP CHART
   UTC — WINTER REFERENCE
========================================================= */

function SessionOverlapChart() {
  const ticks = [
    0, 4, 8, 12, 16, 20, 24,
  ];

  const sessions = [
    {
      name: "لندن",
      flag: "gb",
      country: "المملكة المتحدة",
      start: 8,
      duration: 9,
      range: "08:00 – 17:00",
      color: "#176ac8",
    },
    {
      name: "نيويورك",
      flag: "us",
      country: "الولايات المتحدة",
      start: 13,
      duration: 9,
      range: "13:00 – 22:00",
      color: "#0d9488",
    },
  ];

  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      {/* Header */}

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-3 sm:p-5">

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8] sm:h-11 sm:w-11">

          <ArrowLeftRight size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[15px] font-black leading-6 text-[#102747] sm:text-[21px] sm:leading-7">

            تداخل جلستي لندن ونيويورك

          </h3>

          <p className="!mb-0 mt-1 text-[10px] leading-5 text-slate-500 sm:text-[12px] sm:leading-6">

            التوقيت العالمي UTC خلال الشتاء البريطاني والأمريكي

          </p>

        </div>

      </div>

      {/* Timeline */}

      <div className="p-3 sm:p-5">

        <div
          dir="rtl"
          className="w-full"
        >

          {/* Time Axis */}

          <div className="relative h-6 sm:h-8">

            {ticks.map((hour) => (
              <bdi
                key={hour}
                dir="ltr"
                style={{
                  right: `${(hour / 24) * 100}%`,
                }}
                className={`absolute top-0 whitespace-nowrap text-[9px] font-bold tabular-nums text-slate-500 sm:text-[11px] ${
                  hour === 0
                    ? ""
                    : hour === 24
                      ? "translate-x-full"
                      : "translate-x-1/2"
                }`}
              >

                {String(hour).padStart(2, "0")}:00

              </bdi>
            ))}

          </div>

          {/* Trading Sessions */}

          <div className="relative space-y-3 rounded-xl border border-slate-200 bg-[#f8fafc] px-0 py-3 sm:space-y-5 sm:py-4">

            {/* Vertical Time Markers */}

            {ticks.slice(1, -1).map((hour) => (
              <div
                key={hour}
                style={{
                  right: `${(hour / 24) * 100}%`,
                }}
                className="pointer-events-none absolute inset-y-0 border-r border-dashed border-slate-200"
              />
            ))}

            {/* Overlap Background */}

            <div
              style={{
                right: `${(13 / 24) * 100}%`,
                width: `${(4 / 24) * 100}%`,
              }}
              className="pointer-events-none absolute inset-y-0 border-x border-amber-300 bg-amber-100/70"
            />

            {/* Session Rows */}

            {sessions.map((session) => (
              <div
                key={session.name}
                className="relative"
              >

                <div className="mb-2 flex items-center gap-2 px-3">

                  <CountryFlag
                    code={session.flag}
                    name={session.country}
                  />

                  <span className="text-[12px] font-black text-[#102747]">

                    {session.name}

                  </span>

                </div>

                <div className="relative h-10 sm:h-12">

                  <div
                    style={{
                      right: `${(session.start / 24) * 100}%`,
                      width: `${(session.duration / 24) * 100}%`,
                      backgroundColor: session.color,
                    }}
                    className="absolute inset-y-0 flex items-center justify-center rounded-md px-1 text-[10px] font-black text-white sm:text-[13px]"
                  >

                    <ArabicTimeRange
                      range={session.range}
                    />

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* Chart Legend */}

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:mt-4 sm:gap-x-5">

          {[
            {
              name: "جلسة لندن",
              color: "bg-[#176ac8]",
            },
            {
              name: "جلسة نيويورك",
              color: "bg-[#0d9488]",
            },
            {
              name: "فترة التداخل",
              color: "bg-amber-400",
            },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-1.5"
            >

              <span
                className={`h-3 w-3 rounded-sm ${item.color}`}
              />

              <span className="text-[10px] font-bold text-slate-600 sm:text-[12px]">

                {item.name}

              </span>

            </div>
          ))}

        </div>

        {/* Overlap Duration */}

        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-center sm:mt-5 sm:p-4">

          <div className="text-[11px] font-bold text-amber-800">

            مدة التداخل المعتادة

          </div>

          <div className="mt-1 text-[26px] font-black leading-tight text-[#102747] sm:text-[36px]">

            4 ساعات

          </div>

          <div
            dir="rtl"
            className="mt-2 flex items-center justify-center gap-1.5 text-[13px] font-black text-amber-700"
          >

            <ArabicTimeRange
              range="13:00 – 17:00"
            />

            <bdi
              dir="ltr"
              className="text-[10px] sm:text-[12px]"
            >

              UTC

            </bdi>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-200 bg-[#f8fafc] px-4 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        يتغير توقيت التداخل وفق التوقيت الصيفي.
        وقد تمتد فترة التداخل إلى خمس ساعات خلال
        الفترات التي تختلف فيها مواعيد تغيير الساعة
        بين بريطانيا والولايات المتحدة.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   CURRENCY PAIRS
========================================================= */

const currencyPairs = [
  {
    symbol: "EUR/USD",

    flags: ["eu", "us"],

    name: "اليورو / الدولار",

    description:
      "نشاط الأسواق الأوروبية والسيولة المرتفعة، خصوصاً عند تداخل لندن ونيويورك.",
  },
  {
    symbol: "GBP/USD",

    flags: ["gb", "us"],

    name: "الإسترليني / الدولار",

    description:
      "يتأثر بالبيانات الاقتصادية البريطانية والأمريكية وتوقعات أسعار الفائدة.",
  },
  {
    symbol: "EUR/GBP",

    flags: ["eu", "gb"],

    name: "اليورو / الإسترليني",

    description:
      "يعكس الاختلافات الاقتصادية والسياسات النقدية بين بريطانيا ومنطقة اليورو.",
  },
  {
    symbol: "GBP/JPY",

    flags: ["gb", "jp"],

    name: "الإسترليني / الين",

    description:
      "قد يشهد تحركات سعرية واسعة، ما يستدعي الانتباه إلى حجم الصفقة والمخاطر.",
  },
  {
    symbol: "USD/CHF",

    flags: ["us", "ch"],

    name: "الدولار / الفرنك",

    description:
      "يتأثر بالنشاط الأوروبي والأمريكي وتغير الطلب على العملات المرتبطة بالملاذات الآمنة.",
  },
  {
    symbol: "EUR/JPY",

    flags: ["eu", "jp"],

    name: "اليورو / الين",

    description:
      "يتأثر بالانتقال من الجلسة الآسيوية إلى الأوروبية والبيانات الصادرة في المنطقتين.",
  },
];

function CurrencyPairsTable() {

  return (

    <DataTable
      headers={[
        "زوج العملات",
        "سبب الاهتمام به خلال جلسة لندن",
      ]}
      rows={currencyPairs.map((pair) => [

        <div
          key={pair.symbol}
          className="flex flex-col items-start gap-1.5 pr-2 text-right sm:pr-4"
        >

          <div
            dir="ltr"
            className="flex items-center gap-1.5"
          >

            {pair.flags.map((code) => (

              <img
                key={code}
                src={`https://flagcdn.com/${code}.svg`}
                alt=""
                width={28}
                height={19}
                loading="lazy"
                className="!m-0 !h-[17px] !w-[25px] rounded-[3px] object-contain shadow-sm sm:!h-[20px] sm:!w-[30px]"
              />

            ))}

          </div>

          <Value>

            {pair.symbol}

          </Value>

          <span className="text-[10px] font-medium text-slate-500 sm:text-[11px]">

            {pair.name}

          </span>

        </div>,

        pair.description,

      ])}
      caption="أمثلة على أزواج العملات التي يمكن متابعتها خلال الجلسة، وليست ترتيباً للربحية أو توصيات بفتح صفقات."
    />

  );
}

/* =========================================================
   LONDON FX MARKET STATISTIC
========================================================= */

function LondonMarketStatistic() {

  return (

    <aside className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-[#f5f8fc]">

      <div className="flex items-center gap-3 p-4 sm:p-5">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <ChartNoAxesCombined size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[19px]">

            لماذا تحظى لندن بأهمية في سوق العملات؟

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

            بيانات مسح سوق العملات البريطاني – أبريل 2025

          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 px-4 pb-4 sm:px-5 sm:pb-5">

        <div className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5">

          <div
            dir="ltr"
            className="text-[26px] font-black leading-tight text-[#176ac8] sm:text-[38px]"
          >

            $1.01T

          </div>

          <div className="mt-2 text-[11px] font-bold leading-6 text-slate-600 sm:text-[12px]">

            متوسط التداول اليومي لزوج EUR/USD في المسح

          </div>

        </div>

        <div className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-5">

          <div
            dir="ltr"
            className="text-[26px] font-black leading-tight text-[#176ac8] sm:text-[38px]"
          >

            25%

          </div>

          <div className="mt-2 text-[11px] font-bold leading-6 text-slate-600 sm:text-[12px]">

            حصة EUR/USD من إجمالي التداول في المسح

          </div>

        </div>

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        المصدر: مسح لجنة النقد الأجنبي في لندن المنشور لدى
        بنك إنجلترا. شاركت فيه 25 مؤسسة مالية خلال أبريل
        2025. تشمل البيانات نشاط سوق العملات لدى المؤسسات
        المشاركة، ولا تقتصر على ساعات جلسة لندن وحدها.

      </div>

    </aside>

  );
}

const economicEvents = [
  {
    title: "بنك إنجلترا",

    description:
      "تابع أسعار الفائدة البريطانية وقرارات السياسة النقدية وتأثيرها على الجنيه الإسترليني.",

    href: LINKS.boe,

    icon: Landmark,
  },
  {
    title: "التضخم والنمو",

    description:
      "بيانات أسعار المستهلك والناتج المحلي البريطاني والأوروبي.",

    href: null,

    icon: ChartNoAxesCombined,
  },
  {
    title: "البنك المركزي الأوروبي",

    description:
      "تابع أسعار الفائدة في منطقة اليورو وقرارات السياسة النقدية المؤثرة على العملة الأوروبية.",

    href: LINKS.ecb,

    icon: Globe2,
  },
  {
    title: "البيانات الأمريكية",

    description:
      "التوظيف والتضخم والبيانات الصادرة خلال فترة التداخل.",

    href: null,

    icon: CalendarDays,
  },
];

function EconomicEvents() {

  return (

    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {economicEvents.map((item) => {

        const Icon = item.icon;

        const content = (

          <>

            <div className="flex items-center gap-3">

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

                <Icon size={22} />

              </span>

              <h3 className="!m-0 min-w-0 flex-1 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

                {item.title}

              </h3>

              {item.href && (

                <ArrowLeft
                  size={17}
                  className="shrink-0 text-[#176ac8]"
                />

              )}

            </div>

            <p className="!mb-0 mt-3 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

              {item.description}

            </p>

            {item.href && (

              <div className="mt-auto pt-3">

                <span className="flex min-h-[35px] items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white px-2 text-[11px] font-black text-[#176ac8]">

                  أسعار الفائدة وقرارات البنك

                  <ArrowLeft size={13} />

                </span>

              </div>

            )}

          </>

        );

        const cardClass =
          "flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3.5 sm:p-4";

        return item.href ? (

          <Link
            key={item.title}
            href={item.href}
            className={`${cardClass} group !no-underline transition hover:border-blue-300 hover:bg-blue-50 hover:shadow-sm`}
          >

            {content}

          </Link>

        ) : (

          <div
            key={item.title}
            className={cardClass}
          >

            {content}

          </div>

        );

      })}

    </div>

  );
}

/* =========================================================
   BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: Broker[];
}) {

  if (!brokers.length) {

    return null;

  }

  return (

    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <ArrowLeftRight size={24} />

        </span>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[16px] font-black leading-7 text-[#102747] sm:text-[21px]">

            شركات تداول يمكنك مقارنة حساباتها

          </h3>

          <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

            استعرض تقييمات الوسطاء وشروط الحسابات
            وتكاليف التداول قبل اختيار الوسيط.

          </p>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "sm:grid-cols-2"
              : "sm:grid-cols-1"
        }`}
      >

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const reviewUrl =
            `/brokers/${broker.slug}`;

          const accountUrl =
            safeExternalUrl(
              broker.real_account_url
            );

          const rating =
            Number(broker.rating);

          const ratingText =
            broker.rating != null &&
            Number.isFinite(rating)
              ? rating.toFixed(2)
              : "—";

          return (

            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm sm:p-4"
            >

              <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

                <Link
                  href={reviewUrl}
                  className="flex h-[80px] min-w-0 flex-1 items-center justify-center overflow-hidden lg:h-[100px] lg:w-full lg:flex-none"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`شعار ${name}`}
                      loading="lazy"
                      className="!m-0 !block !h-[60px] !w-[155px] !max-w-full !rounded-none object-contain scale-[1.6] lg:!h-[75px] lg:!w-[175px]"
                    />

                  ) : (

                    <span
                      dir="ltr"
                      className="text-center text-[18px] font-black text-[#102747]"
                    >

                      {name}

                    </span>

                  )}

                </Link>

                <div className="flex min-h-[64px] w-[86px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                  <div
                    dir="ltr"
                    className="flex items-center gap-1 text-[24px] font-black leading-none text-[#176ac8]"
                  >

                    {ratingText}

                    <span className="text-[15px] text-amber-500">

                      ★

                    </span>

                  </div>

                  <div className="mt-2 text-[10px] font-bold leading-5 text-slate-500">

                    تقييم بروكر العرب

                  </div>

                </div>

              </div>

              <Link
                href={reviewUrl}
                dir="ltr"
                className="mt-3 block text-center text-[15px] font-black text-[#102747] !no-underline hover:text-[#176ac8]"
              >

                {name}

              </Link>

              <div
                className={`mt-auto grid gap-2 pt-4 ${
                  accountUrl
                    ? "grid-cols-2"
                    : "grid-cols-1"
                }`}
              >

                <Link
                  href={reviewUrl}
                  className="flex min-h-[42px] items-center justify-center rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline transition hover:bg-blue-50"
                >

                  عرض التقييم

                </Link>

                {accountUrl && (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9]"
                  >

                    فتح حساب

                    <ArrowLeft size={14} />

                  </a>

                )}

              </div>

            </div>

          );

        })}

      </div>

      <div className="grid grid-cols-1 gap-2 px-3 pb-3 sm:grid-cols-2 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.lowestSpread}
          className="flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
        >

          أقل شركات التداول سبريداً

          <ArrowLeft size={15} />

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[11px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
        >

          مقارنة حسابات التداول

          <ArrowLeft size={15} />

        </Link>

      </div>

      <div className="border-t border-[#dce6ef] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        الشركات المعروضة أمثلة للمقارنة، وليست
        تصنيفاً لأفضل أداء خلال جلسة لندن.
        تختلف تكاليف التداول والتنفيذ بحسب الحساب
        والكيان القانوني وظروف السوق.
        قد يحصل بروكر العرب على مقابل من روابط الإحالة.

      </div>

    </aside>

  );
}

/* =========================================================
   GOLD TRADING CARD
========================================================= */

function GoldTradingCard() {

  return (

    <Link
      href={LINKS.goldBrokers}
      className="group !my-5 flex min-w-0 items-center gap-3 rounded-[14px] border border-[#dce6ef] bg-[#f5f8fc] p-4 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
    >

      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-100 bg-amber-50 text-amber-600">

        <Coins size={26} />

      </span>

      <div className="min-w-0 flex-1">

        <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747] sm:text-[17px]">

          أفضل شركات تداول الذهب

        </h3>

        <p className="!mb-0 mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

          قارن السبريد ومواصفات عقود الذهب
          وشروط التداول لدى شركات الوساطة.

        </p>

      </div>

      <ArrowLeft
        size={19}
        className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
      />

    </Link>

  );
}

/* =========================================================
   COMPACT SOURCES
========================================================= */

function ArticleSources() {

  return (

    <div className="!my-4 rounded-xl border border-slate-200 bg-[#f8fafc] px-3 sm:px-4">

      {sources.map((source, index) => (

        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group flex items-center gap-2.5 py-2.5 !no-underline ${
            index !== sources.length - 1
              ? "border-b border-slate-200"
              : ""
          }`}
        >

          <span
            dir="ltr"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#e7effb] text-[10px] font-black text-[#176ac8]"
          >

            {String(index + 1).padStart(2, "0")}

          </span>

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 text-[#176ac8] group-hover:underline sm:text-[12px]">

            {source.title}

          </span>

          <ExternalLink
            size={13}
            className="shrink-0 text-slate-400"
          />

        </a>

      ))}

    </div>

  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "متى تفتح وتغلق جلسة لندن للفوركس؟",

    answer:
      "تبدأ جلسة لندن وفق التوقيت المرجعي المتعارف عليه في الساعة الثامنة صباحاً وتنتهي في الساعة الخامسة مساءً بتوقيت لندن المحلي، من الاثنين إلى الجمعة. ويتغير توقيتها بالنسبة للدول الأخرى مع الانتقال بين التوقيت الصيفي والشتوي البريطاني.",
  },
  {
    question:
      "متى تفتح جلسة لندن بتوقيت السعودية والكويت؟",

    answer:
      "تفتح جلسة لندن في الساعة العاشرة صباحاً بتوقيت السعودية والكويت خلال التوقيت الصيفي البريطاني، وفي الساعة الحادية عشرة صباحاً خلال التوقيت الشتوي البريطاني.",
  },
  {
    question:
      "ما أهم أزواج العملات خلال جلسة لندن؟",

    answer:
      "من أبرز الأزواج التي يمكن متابعتها خلال الجلسة EUR/USD وGBP/USD وEUR/GBP وGBP/JPY. يعتمد اختيار الزوج المناسب على استراتيجية التداول والسيولة والتكاليف والأخبار الاقتصادية.",
  },
  {
    question:
      "متى تتداخل جلسة لندن مع جلسة نيويورك؟",

    answer:
      "تتداخل الجلستان عادة لمدة أربع ساعات، من الواحدة ظهراً إلى الخامسة مساءً بتوقيت لندن عندما يكون فرق التوقيت بين المدينتين خمس ساعات. وقد تمتد فترة التداخل إلى خمس ساعات خلال اختلاف مواعيد تغيير التوقيت الصيفي.",
  },
  {
    question:
      "هل جلسة لندن مناسبة لتداول الذهب؟",

    answer:
      "تعد جلسة لندن من الفترات المهمة لمتابعة الذهب بسبب نشاط الأسواق الأوروبية وتداخلها مع الأسواق الأمريكية. لكن ارتفاع السيولة لا يضمن تحقيق الأرباح، وقد تزداد التقلبات والانزلاقات السعرية خلال الأخبار الاقتصادية.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function LondonForexSessionPage() {

  const brokers =
    await getBrokers();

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
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={

        <>

          <Paragraph>

            تعد جلسة لندن للفوركس
            (London Session) إحدى أهم فترات
            التداول في سوق العملات الأجنبية،
            نظراً إلى نشاط المؤسسات المالية
            الأوروبية وارتفاع السيولة في
            العديد من أزواج العملات الرئيسية.

            وتزداد أهمية الجلسة خلال فترة
            تداخلها مع جلسة نيويورك.

          </Paragraph>

          <Paragraph>

            تبدأ جلسة لندن في الساعة الثامنة
            صباحاً وتنتهي في الخامسة مساءً
            بالتوقيت المحلي البريطاني، إلا
            أن مواعيدها بالنسبة للمتداولين
            في الدول العربية تتغير مع
            التوقيت الصيفي والشتوي في بريطانيا.

          </Paragraph>

          <Paragraph>

            يوضح{" "}

            <Strong>بروكر العرب</Strong>

            {" "}في هذا الدليل ساعات جلسة لندن،
            وأبرز العملات التي يمكن متابعتها،
            وتأثير السيولة والأخبار الاقتصادية
            على تكاليف التداول وحركة الأسعار.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          LONDON FOREX SESSION
      ====================================================== */}

      <ArticleSection
        id="london-session"
        eyebrow="جلسات تداول الفوركس"
        title="ما هي جلسة لندن للفوركس؟"
      >

        <Paragraph>

          جلسة لندن هي الفترة التي يتركز
          خلالها نشاط البنوك والمؤسسات المالية
          ومزودي السيولة في لندن والأسواق الأوروبية.

          ويتميز سوق الفوركس بأنه سوق عالمي
          لا مركزي، ولذلك لا يعني افتتاح جلسة
          لندن بدء التداول من الصفر، بل انتقال
          جزء كبير من النشاط إلى المراكز
          المالية الأوروبية.

        </Paragraph>

        <LondonSessionOverview />

        <Paragraph>

          ويمكنك الاطلاع على دليلنا الشامل{" "}

          <InternalLink href={LINKS.forexMarketHours}>

            متى يفتح ويغلق سوق الفوركس؟

          </InternalLink>

          {" "}للتعرف على مواعيد الجلسات العالمية
          الأربع وآلية انتقال السيولة بينها.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          TRADING HOURS
      ====================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="مواعيد افتتاح وإغلاق الجلسة"
        title="ساعات جلسة لندن بتوقيت الدول العربية"
      >

        <Paragraph>

          تعتمد بريطانيا توقيت غرينتش GMT
          خلال الشتاء، والتوقيت الصيفي BST
          الذي يتقدم عنه بساعة واحدة.

          ولهذا السبب تختلف ساعة افتتاح
          جلسة لندن بالنسبة للدول العربية
          التي تعتمد توقيتاً ثابتاً طوال العام.

        </Paragraph>

        <LondonHoursTable />

        <Paragraph>

          يبدأ التوقيت الصيفي البريطاني عادة
          في الأحد الأخير من مارس، وينتهي
          في الأحد الأخير من أكتوبر.

          لذلك لا ينبغي الاعتماد على موعد
          واحد لافتتاح الجلسة طوال العام
          إذا كنت تتداول من خارج بريطانيا.

        </Paragraph>

        <MarketHoursCard />

      </ArticleSection>

      {/* =====================================================
          NEW YORK OVERLAP
      ====================================================== */}

      <ArticleSection
        id="new-york-overlap"
        eyebrow="فترة تداخل الجلسات"
        title="متى تتداخل جلسة لندن مع جلسة نيويورك؟"
      >

        <Paragraph>

          تتزامن الساعات الأخيرة من جلسة
          لندن مع الساعات الأولى من جلسة
          نيويورك، وهي فترة يشارك خلالها
          عدد كبير من المؤسسات المالية
          الأوروبية والأمريكية في السوق.

          وقد يؤدي هذا التداخل إلى ارتفاع
          السيولة وزيادة فرص تنفيذ الصفقات
          بفروق أسعار أقل في ظروف السوق العادية.

        </Paragraph>

        <SessionOverlapChart />

        <DataTable
          headers={[
            "الدولة",
            "التداخل صيفاً",
            "التداخل شتاءً",
          ]}
          rows={[
            [
              "السعودية والكويت",
              <Value key="sa-s">15:00–19:00</Value>,
              <Value key="sa-w">16:00–20:00</Value>,
            ],
            [
              "الإمارات وعُمان",
              <Value key="ae-s">16:00–20:00</Value>,
              <Value key="ae-w">17:00–21:00</Value>,
            ],
            [
              "الأردن وقطر والعراق",
              <Value key="jo-s">15:00–19:00</Value>,
              <Value key="jo-w">16:00–20:00</Value>,
            ],
          ]}
          caption="المواعيد المعتادة عندما تعمل بريطانيا والولايات المتحدة بالتوقيت الموسمي المتوافق. قد تبدأ فترة التداخل قبل ساعة خلال الأسابيع الانتقالية."
        />

        <Note title="السيولة المرتفعة لا تعني انخفاض المخاطر">

          قد تشهد فترة التداخل تحركات سعرية
          سريعة، خصوصاً عند صدور البيانات
          الاقتصادية الأمريكية.

          ورغم ارتفاع السيولة عادة، قد تتسع
          فروق الأسعار أو تحدث انزلاقات سعرية
          في ظروف السوق الاستثنائية.

        </Note>

      </ArticleSection>

      {/* =====================================================
          CURRENCY PAIRS
      ====================================================== */}

      <ArticleSection
        id="currency-pairs"
        eyebrow="العملات الأكثر ارتباطاً بالجلسة"
        title="أهم أزواج العملات خلال جلسة لندن"
      >

        <Paragraph>

          تحظى أزواج اليورو والجنيه الإسترليني
          باهتمام خاص خلال جلسة لندن بسبب
          نشاط الأسواق الأوروبية.

          كما يزداد الاهتمام بأزواج الدولار
          الأمريكي مع اقتراب افتتاح جلسة
          نيويورك.

        </Paragraph>

        <CurrencyPairsTable />

        <LondonMarketStatistic />

        <Paragraph>

          لا يوجد زوج عملات يحقق نتائج
          أفضل بصورة ثابتة خلال جلسة لندن.

          يعتمد اختيار الزوج على استراتيجية
          التداول، ومدى تقبّل المخاطر،
          والسبريد والعمولات والظروف
          الاقتصادية المؤثرة فيه.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          GOLD TRADING
      ====================================================== */}

      <ArticleSection
        id="gold-trading"
        eyebrow="الذهب والمعادن"
        title="هل جلسة لندن مناسبة لتداول الذهب؟"
      >

        <Paragraph>

          تمثل جلسة لندن فترة مهمة لمتابعة
          تحركات الذهب مقابل الدولار الأمريكي
          (XAU/USD)، مع نشاط المؤسسات
          الأوروبية وبدء التداخل لاحقاً
          مع الأسواق الأمريكية.

          ويتأثر الذهب خلال هذه الفترة
          بتحركات الدولار وعوائد السندات
          وتوقعات أسعار الفائدة والأخبار
          الاقتصادية العالمية.

        </Paragraph>

        <Paragraph>

          تختلف ساعات تداول عقود الذهب
          عن ساعات جلسات الفوركس المرجعية
          لدى بعض الوسطاء.

          لذلك ينبغي مراجعة ساعات عمل
          الأداة المالية وفترات توقف التداول
          ومواصفات العقد لدى الشركة.

          ويمكن للمتداول المبتدئ الرجوع إلى
          دليل{" "}

          <InternalLink href={LINKS.goldBeginners}>

            كيفية تداول الذهب للمبتدئين

          </InternalLink>

          {" "}لفهم طبيعة هذه العقود ومخاطرها.

        </Paragraph>

        <GoldTradingCard />

      </ArticleSection>

      {/* =====================================================
          ECONOMIC NEWS AND LIQUIDITY
      ====================================================== */}

      <ArticleSection
        id="economic-news"
        eyebrow="العوامل المؤثرة على حركة السوق"
        title="تأثير الأخبار الاقتصادية والسيولة خلال جلسة لندن"
      >

        <Paragraph>

          قد تتغير حركة الأسعار خلال جلسة
          لندن بشكل ملحوظ عند صدور بيانات
          اقتصادية بريطانية أو أوروبية،
          كما تصبح البيانات الأمريكية
          مؤثرة بصورة خاصة خلال فترة
          التداخل مع نيويورك.

        </Paragraph>

        <EconomicEvents />

        <SubHeading>

          هل ينخفض السبريد خلال جلسة لندن؟

        </SubHeading>

        <Paragraph>

          قد يؤدي ارتفاع السيولة إلى تضييق
          فروق الأسعار على أزواج العملات
          الرئيسية، لكن السبريد الفعلي
          يعتمد أيضاً على نموذج تسعير
          الوسيط ونوع الحساب وظروف السوق.

          وخلال الأخبار المهمة قد يتسع
          السبريد رغم ارتفاع نشاط التداول.

        </Paragraph>

        <Paragraph>

          لهذا السبب يمكن الاستفادة من{" "}

          <InternalLink href={LINKS.lowestSpread}>

            مقارنة أقل شركات التداول سبريداً

          </InternalLink>

          {" "}مع مراجعة العمولة وتكاليف
          التنفيذ، بدلاً من الاعتماد
          على قيمة السبريد المعلن وحدها.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FOREX BROKERS
      ====================================================== */}

      <ArticleSection
        id="trading-brokers"
        eyebrow="الوسطاء وتكاليف التداول"
        title="ما الذي يجب مقارنته عند التداول خلال جلسة لندن؟"
      >

        <Paragraph>

          عند التداول خلال فترات النشاط
          المرتفع، لا يكفي الاعتماد على
          انخفاض السبريد المعلن من الوسيط.

          من المهم مقارنة التكلفة الإجمالية
          للصفقة وسياسات التنفيذ ومواصفات
          العقود وشروط الحساب.

        </Paragraph>

        <ArticleList
          items={[
            "متوسط السبريد على زوج العملات الذي تتداوله.",
            "عمولة فتح وإغلاق الصفقات.",
            "سياسات التنفيذ والانزلاق السعري.",
            "الحد الأدنى لحجم الصفقة ومتطلبات الهامش.",
            "شروط التداول خلال الأخبار الاقتصادية.",
          ]}
        />

        <BrokerShowcase
          brokers={brokers}
        />

        <Paragraph>

          تبقى التراخيص المالية والكيان
          القانوني وشروط حماية الأموال
          عوامل أساسية عند اختيار الوسيط.

          ويمكنك الرجوع إلى دليل{" "}

          <InternalLink href={LINKS.chooseBroker}>

            كيفية اختيار أفضل وسيط فوركس

          </InternalLink>

          {" "}لمراجعة معايير المقارنة قبل
          فتح حساب تداول حقيقي.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول جلسة لندن للفوركس"
      >

        <div className="!my-5 space-y-2.5">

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

      {/* =====================================================
          CONCLUSION
      ====================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة بروكر العرب"
        title="ما أهمية جلسة لندن للمتداول؟"
      >

        <Paragraph>

          تتميز جلسة لندن بنشاط الأسواق
          الأوروبية وارتفاع السيولة في
          العديد من أزواج العملات، وتزداد
          أهمية هذه الفترة عند تداخلها
          مع جلسة نيويورك.

          لكن اختيار وقت التداول ينبغي
          أن يعتمد على استراتيجية المتداول
          وطبيعة الأداة المالية والأخبار
          الاقتصادية، وليس على نشاط الجلسة وحده.

        </Paragraph>

        <Paragraph>

          يمكنك متابعة{" "}

          <InternalLink href={LINKS.marketHours}>

            ساعات التداول وحالة أسواق الفوركس الآن

          </InternalLink>

          {" "}من خلال أداة بروكر العرب،
          لمعرفة مواعيد الجلسات العالمية
          حسب توقيت دولتك.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          OFFICIAL SOURCES
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المراجع"
        title="المصادر"
      >

        <ArticleSources />

        <div className="!mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 sm:p-4">

          <div className="flex items-start gap-2.5">

            <ShieldCheck
              size={18}
              className="mt-1 shrink-0 text-slate-500"
            />

            <p className="!mb-0 text-[11px] leading-7 text-slate-500 sm:text-[12px]">

              <strong className="text-[#102747]">

                إخلاء المسؤولية:

              </strong>

              {" "}المحتوى لأغراض تعليمية ومعلوماتية
              ولا يمثل توصية بفتح صفقات تداول.
              تختلف السيولة والسبريد وساعات تداول
              الأدوات المالية بحسب الوسيط وظروف السوق.
              ينطوي تداول الفوركس وعقود الفروقات
              باستخدام الرافعة المالية على مخاطر مرتفعة.
              قد يحصل بروكر العرب على مقابل من بعض
              روابط الإحالة التجارية.

            </p>

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          RELATED ARTICLES
          Automatically rendered by ArticleLayout
      ====================================================== */}

    </ArticleLayout>

  );

}

/* ================= END ARTICLE ================= */