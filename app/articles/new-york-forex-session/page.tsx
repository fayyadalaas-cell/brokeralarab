import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Clock,
  Globe2,
  Sun,
  Snowflake,
  ArrowLeftRight,
  ArrowLeft,
  ExternalLink,
  DollarSign,
  TrendingUp,
  CalendarDays,
  Landmark,
  Activity,
  ChartCandlestick,
  Info,
  ShieldCheck,
  CheckCircle2,
  Coins,
  Timer,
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
   ARABIC ARTICLE — NEW YORK FOREX SESSION
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "new-york-forex-session";

const HERO_IMAGE =
  "/articles/new-york-forex-session.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "جلسة نيويورك في الفوركس – ساعات التداول وأهم العملات",

  seoTitle:
    "جلسة نيويورك في الفوركس وأوقات التداول",

  titleMain:
    "جلسة نيويورك في الفوركس",

  titleHighlight:
    "ساعات التداول وأهم العملات",

  description:
    "تعرف على ساعات جلسة نيويورك في الفوركس بتوقيت السعودية والإمارات والدول العربية، وأهم أزواج العملات وفترة تداخل لندن ونيويورك وتأثير الأخبار الأمريكية.",

  subcategory:
    "جلسات التداول والأسواق العالمية",

  articleType:
    "دليل جلسات التداول",

  breadcrumb:
    "جلسة نيويورك في الفوركس",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-13",

  modified:
    "2026-12-13",

  heroAlt:
    "جلسة نيويورك في سوق الفوركس وساعات تداول العملات الأجنبية وتداخل الأسواق الأوروبية والأمريكية",

  heroCaption:
    "تتميز جلسة نيويورك بتأثير البيانات الاقتصادية الأمريكية وتداخل نشاط الأسواق الأوروبية والأمريكية.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  licenses: "/licenses",

  marketHours: "/tools/market-hours",

  economicCalendar: "/tools/economic-calendar",

  interestRates: "/interest-rates",

  lowestSpread: "/lowest-spread-brokers",

  usStockMarket:
    "/articles/us-stock-market-hours",

  usdForecast:
    "/articles/us-dollar-forecast-2027",

  tradingCommissions:
    "/articles/trading-commissions",

  standardRaw:
    "/articles/standard-vs-raw-spread",
};

/* =========================================================
   OFFICIAL SOURCES — TWO SOURCES ONLY
========================================================= */

const sources = [
  {
    title:
      "OANDA — ساعات جلسات الفوركس وفترات التداخل",

    url:
      "https://www.oanda.com/us-en/skills-and-insights/education/trading-asset-classes/forex/when-is-the-best-time-for-forex-trading/",
  },
  {
    title:
      "NIST — قواعد التوقيت الصيفي في الولايات المتحدة",

    url:
      "https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst",
  },
];

/* =========================================================
   BROKER SELECTION
========================================================= */

const BROKER_SELECTION = [
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: ["xs", "xs-com", "xscom"],
  },
  {
    name: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
];

/* =========================================================
   BROKER TYPES
========================================================= */

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = Broker & {
  displayName: string;
};

/* =========================================================
   BROKER HELPERS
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
  if (!broker.real_account_url) {
    return false;
  }

  try {
    const url = new URL(broker.real_account_url);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

/* =========================================================
   FETCH BROKERS — SINGLE DATABASE REQUEST
========================================================= */

async function getBrokers(): Promise<PreparedBroker[]> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(`
        slug,
        name,
        name_en,
        logo,
        rating,
        real_account_url
      `)
      .eq("publication_status", "published")
      .eq("is_full_review", true);

    if (error) {
      console.error(
        "[New York Forex Session AR] Broker query:",
        error.message
      );

      return [];
    }

    const brokers = (data ?? []) as Broker[];

    const selected: PreparedBroker[] = [];

    for (const item of BROKER_SELECTION) {
      const broker = brokers.find((broker) => {
        const slug = normalizeName(broker.slug);
        const nameEn = normalizeName(broker.name_en);
        const name = normalizeName(broker.name);

        return (
          Boolean(broker.slug) &&
          (
            item.aliases.some(
              (alias) =>
                normalizeName(alias) === slug
            ) ||
            nameEn === normalizeName(item.name) ||
            name === normalizeName(item.name)
          )
        );
      });

      if (
        broker &&
        !selected.some(
          (existing) =>
            existing.slug === broker.slug
        )
      ) {
        selected.push({
          ...broker,
          displayName: item.name,
        });
      }
    }

    return selected;

  } catch (error) {
    console.error(
      "[New York Forex Session AR] Request:",
      error
    );

    return [];
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "متى تبدأ جلسة نيويورك في الفوركس؟",

    answer:
      "تبدأ جلسة نيويورك في سوق الفوركس عادة عند الساعة الثامنة صباحاً وتنتهي عند الخامسة مساءً بتوقيت نيويورك المحلي، من الاثنين إلى الجمعة. وتمثل هذه الساعات الفترة المرجعية لنشاط السوق الأمريكي، وليست ساعات بورصة مركزية للفوركس.",
  },
  {
    question:
      "متى تفتح جلسة نيويورك بتوقيت السعودية؟",

    answer:
      "تبدأ جلسة نيويورك في السعودية عند الثالثة عصراً خلال التوقيت الصيفي الأمريكي، وعند الرابعة عصراً خلال التوقيت الشتوي الأمريكي. وتنتهي عند منتصف الليل صيفاً أو الواحدة صباحاً من اليوم التالي شتاءً.",
  },
  {
    question:
      "متى تبدأ جلسة نيويورك بتوقيت الإمارات؟",

    answer:
      "تبدأ جلسة نيويورك عند الرابعة عصراً بتوقيت الإمارات خلال الصيف الأمريكي، وعند الخامسة مساءً خلال الشتاء الأمريكي. وتنتهي عند الواحدة صباحاً صيفاً أو الثانية صباحاً شتاءً من اليوم التالي.",
  },
  {
    question:
      "متى تتداخل جلسة لندن مع جلسة نيويورك؟",

    answer:
      "يحدث التداخل عادة بين الساعة الثامنة صباحاً والثانية عشرة ظهراً بتوقيت نيويورك. وقد يمتد حتى الواحدة ظهراً خلال الفترات الانتقالية التي تختلف فيها مواعيد تغيير الساعة بين الولايات المتحدة وبريطانيا.",
  },
  {
    question:
      "ما أهم أزواج العملات في جلسة نيويورك؟",

    answer:
      "من الأزواج التي تحظى باهتمام المتداولين خلال الجلسة الأمريكية EUR/USD وGBP/USD وUSD/CAD وUSD/JPY وUSD/CHF وAUD/USD. ويختلف نشاط كل زوج حسب الأخبار الاقتصادية والسيولة وظروف السوق.",
  },
  {
    question:
      "هل جلسة نيويورك مناسبة لتداول الذهب؟",

    answer:
      "تعد جلسة نيويورك فترة مهمة لمتابعة الذهب مقابل الدولار، خصوصاً عند صدور بيانات التضخم والتوظيف وقرارات الفائدة الأمريكية. إلا أن ارتفاع التقلبات قد يزيد مخاطر التداول والانزلاق السعري، ولا يضمن تحقيق الأرباح.",
  },
  {
    question:
      "هل جلسة نيويورك هي نفسها جلسة البورصة الأمريكية؟",

    answer:
      "لا. تمتد جلسة الفوركس المرجعية من الثامنة صباحاً إلى الخامسة مساءً بتوقيت نيويورك، بينما تمتد جلسة التداول الأساسية للأسهم الأمريكية من التاسعة والنصف صباحاً إلى الرابعة مساءً في أيام التداول العادية.",
  },
  {
    question:
      "هل يتوقف تداول الفوركس بعد انتهاء جلسة نيويورك؟",

    answer:
      "لا يتوقف سوق الفوركس بالضرورة بعد نهاية جلسة نيويورك خلال أيام الأسبوع، إذ يستمر التداول عبر المراكز المالية الأخرى. لكن انتهاء الجلسة يوم الجمعة يتزامن تقريباً مع الإغلاق الأسبوعي التقليدي للسوق، وفق ساعات الوسيط والأداة المالية.",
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
    "جلسة نيويورك",
    "جلسات الفوركس",
    "ساعات التداول",
    "تداول العملات",
    "الجلسة الأمريكية",
    "جلسة لندن ونيويورك",
  ],

  keywords: [
    "جلسة نيويورك",
    "جلسة نيويورك في الفوركس",
    "ساعات جلسة نيويورك",
    "متى تفتح جلسة نيويورك",
    "متى تبدأ جلسة نيويورك",
    "جلسة نيويورك بتوقيت السعودية",
    "جلسة نيويورك بتوقيت الإمارات",
    "جلسة نيويورك بتوقيت الكويت",
    "تداخل جلسة لندن ونيويورك",
    "الجلسة الأمريكية للفوركس",
    "أهم العملات في جلسة نيويورك",
    "تداول الذهب في جلسة نيويورك",
    "ساعات عمل سوق الفوركس",
    "مواعيد جلسات التداول",
    "New York Forex Session",
  ],

  about: [
    {
      "@type": "Thing",
      name: "New York Forex Session",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Forex Trading Sessions",
    },
    {
      "@type": "Thing",
      name: "London New York Session Overlap",
    },
    {
      "@type": "Thing",
      name: "Currency Pairs",
    },
    {
      "@type": "Thing",
      name: "Daylight Saving Time",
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
    id: "new-york-session",
    label: "ما هي جلسة نيويورك في الفوركس؟",
  },
  {
    id: "arab-countries-hours",
    label: "ساعات جلسة نيويورك بتوقيت الدول العربية",
  },
  {
    id: "daylight-saving-time",
    label: "التوقيت الصيفي والشتوي",
  },
  {
    id: "london-new-york-overlap",
    label: "تداخل جلسة لندن ونيويورك",
  },
  {
    id: "currency-pairs",
    label: "أهم أزواج العملات خلال الجلسة",
  },
  {
    id: "session-activity",
    label: "مراحل نشاط جلسة نيويورك",
  },
  {
    id: "gold-trading",
    label: "تداول الذهب خلال جلسة نيويورك",
  },
  {
    id: "economic-events",
    label: "الأخبار الاقتصادية المؤثرة",
  },
  {
    id: "forex-vs-stock-market",
    label: "الفرق بين جلسة الفوركس والبورصة الأمريكية",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "conclusion",
    label: "الخلاصة والمصادر",
  },
];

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
      className="font-bold !text-[#176ac8] !no-underline transition hover:!underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   EXTERNAL SOURCE LINK
========================================================= */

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
      className="!inline-flex items-center gap-1.5 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink
        size={13}
        className="shrink-0"
      />
    </a>
  );
}

/* =========================================================
   TIME VALUE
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

  function toMinutes(time: string) {
    const [hours, minutes] = time
      .split(":")
      .map(Number);

    return hours * 60 + minutes;
  }

  const nextDay =
    toMinutes(closing) < toMinutes(opening);

  return (
    <span
      dir="rtl"
      className="inline-grid max-w-full grid-cols-2 items-center gap-1 whitespace-nowrap tabular-nums sm:inline-flex sm:gap-2"
    >

      {/* Opening */}

      <span className="inline-flex min-w-0 flex-col items-center gap-0.5 sm:flex-row sm:gap-1">

        <span className="text-[9px] font-medium leading-3 opacity-75 sm:text-[11px]">

          من

        </span>

        <bdi
          dir="ltr"
          className="font-black"
        >

          {opening}

        </bdi>

      </span>

      {/* Closing */}

      <span className="inline-flex min-w-0 flex-col items-center gap-0.5 sm:flex-row sm:gap-1">

        <span className="text-[9px] font-medium leading-3 opacity-75 sm:text-[11px]">

          إلى

        </span>

        <bdi
          dir="ltr"
          title={
            nextDay
              ? "الإغلاق في اليوم التالي"
              : undefined
          }
          className="font-black"
        >

          {closing}

          {nextDay && (
            <sup className="ml-0.5 text-[9px]">
              *
            </sup>
          )}

        </bdi>

      </span>

    </span>
  );
}

function TimeValue({
  children,
}: {
  children: ReactNode;
}) {
  if (
    typeof children === "string" &&
    /^\s*\d{1,2}:\d{2}\s*[–—-]\s*\d{1,2}:\d{2}\s*$/.test(
      children
    )
  ) {
    return (
      <span className="inline-block text-[11px] font-black text-[#176ac8] sm:text-[13px]">

        <ArabicTimeRange
          range={children}
        />

      </span>
    );
  }

  return (
    <bdi
      dir="ltr"
      className="font-black tabular-nums text-[#176ac8]"
    >

      {children}

    </bdi>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  widths,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  widths?: string[];
  caption?: ReactNode;
}) {
  return (
    <figure
      dir="rtl"
      className="!my-6 w-full min-w-0"
    >

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        {/* DESKTOP AND TABLET */}

        <div className="hidden sm:block">

          <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse !text-center">

            <thead>

              <tr className="bg-[#102747]">

                {headers.map((header, index) => (

                  <th
                    key={index}
                    scope="col"
                    style={{
                      width: widths?.[index],
                    }}
                    className={`!border-0 break-words px-2 py-3.5 text-[12px] font-black !leading-6 !text-white lg:px-3 lg:text-[14px] ${
  index === 0 && header === "الدولة"
    ? "!text-right !pr-6"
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
                  className="border-b border-[#dce6ef] odd:bg-white even:bg-[#f5f8fc] last:border-b-0"
                >

                  {row.map((cell, cellIndex) => (

                    <td
                      key={cellIndex}
                      className={`!border-0 break-words px-2 py-3.5 !text-center align-middle text-[12px] !leading-6 lg:px-3 lg:text-[14px] ${
                        cellIndex === 0
                          ? "font-black text-[#102747]"
                          : "text-slate-600"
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

        {/* MOBILE CARDS */}

        <div className="divide-y divide-[#dce6ef] sm:hidden">

          <div className="bg-[#102747] px-3 py-3 text-center text-[14px] font-black !text-white">

            {headers[0]}

          </div>

          {rows.map((row, rowIndex) => (

            <div
              key={rowIndex}
              className={`p-3 ${
                rowIndex % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <div className="mb-2 text-[15px] font-black !leading-6 text-[#102747]">
                {row[0]}
              </div>

              <div
                className={`grid gap-2 ${
                  row.length === 2
                    ? "grid-cols-1"
                    : "grid-cols-2"
                }`}
              >

                {row.slice(1).map((cell, index) => (

                  <div
                    key={index}
                    className={`min-w-0 rounded-lg border border-[#dce6ef] bg-white p-2.5 ${
                      row.length > 2 &&
                      row.length % 2 === 0 &&
                      index === row.length - 2
                        ? "col-span-2"
                        : ""
                    }`}
                  >

                    <div className="mb-1 text-[11px] font-bold !leading-5 text-slate-500">
                      {headers[index + 1]}
                    </div>

                    <div className="break-words text-[13px] !leading-6 text-[#102747]">
                      {cell}
                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

        {caption && (

          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[11px] leading-6 text-slate-500">
            {caption}
          </figcaption>

        )}

      </div>

    </figure>
  );
}

/* =========================================================
   NEW YORK SESSION SUMMARY
========================================================= */

function SessionSummary() {

  const items = [
    {
      title: "افتتاح الجلسة",
      value: "08:00",
      note: "صباحاً بتوقيت نيويورك",
      icon: Sun,
    },
    {
      title: "إغلاق الجلسة",
      value: "17:00",
      note: "الخامسة مساءً",
      icon: Clock,
    },
    {
      title: "مدة الجلسة",
      value: "9",
      note: "ساعات تداول مرجعية",
      icon: Timer,
    },
    {
      title: "التداخل مع لندن",
      value: "4–5",
      note: "ساعات حسب الموسم",
      icon: ArrowLeftRight,
    },
  ];

  return (
    <aside
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-gradient-to-l from-[#102747] to-[#24486c] px-4 py-4 sm:px-5">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">

          <Globe2
            size={28}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[16px] font-black !leading-7 !text-white sm:text-[22px]">
            جلسة نيويورك في سطور
          </div>

          <div className="text-[11px] leading-5 text-slate-300 sm:text-[13px]">
            New York Forex Session
          </div>

        </div>

        <span
          role="img"
          aria-label="الولايات المتحدة"
          className="shrink-0 text-[29px] sm:text-[38px]"
        >
          🇺🇸
        </span>

      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 bg-[#f5f8fc] p-3 sm:gap-3 sm:p-4 lg:grid-cols-4">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >

              <div className="flex min-h-[42px] min-w-0 items-center gap-2">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">

                  <Icon
                    className="h-5 w-5 sm:h-6 sm:w-6"
                  />

                </div>

                <div className="min-w-0 flex-1 text-[12px] font-black !leading-5 text-[#102747] sm:text-[14px]">
                  {item.title}
                </div>

              </div>

              <div
                dir="ltr"
                className="mt-3 text-center text-[27px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[34px]"
              >
                {item.value}
              </div>

              <div className="mt-2 text-center text-[10px] !leading-5 text-slate-500 sm:text-[12px]">
                {item.note}
              </div>

            </div>
          );
        })}

      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-[#edf4fc] px-3 py-3 sm:px-4">

        <Info
          size={17}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">
          جميع الساعات أعلاه بتوقيت نيويورك المحلي.
          وتمثل ساعات النشاط المرجعية للجلسة، وليس
          افتتاحاً أو إغلاقاً رسمياً لبورصة فوركس مركزية.
        </div>

      </div>

    </aside>
  );
}

/* =========================================================
   COUNTRY TRADING HOURS
========================================================= */

const COUNTRY_HOURS = [
  {
    country: "السعودية",
    flag: "sa",
    zone: "UTC+3",
    summer: "15:00 – 00:00",
    winter: "16:00 – 01:00",
  },
  {
    country: "الإمارات",
    flag: "ae",
    zone: "UTC+4",
    summer: "16:00 – 01:00",
    winter: "17:00 – 02:00",
  },
  {
    country: "الكويت",
    flag: "kw",
    zone: "UTC+3",
    summer: "15:00 – 00:00",
    winter: "16:00 – 01:00",
  },
  {
    country: "قطر",
    flag: "qa",
    zone: "UTC+3",
    summer: "15:00 – 00:00",
    winter: "16:00 – 01:00",
  },
  {
    country: "سلطنة عُمان",
    flag: "om",
    zone: "UTC+4",
    summer: "16:00 – 01:00",
    winter: "17:00 – 02:00",
  },
  {
    country: "البحرين",
    flag: "bh",
    zone: "UTC+3",
    summer: "15:00 – 00:00",
    winter: "16:00 – 01:00",
  },
  {
    country: "الأردن",
    flag: "jo",
    zone: "UTC+3",
    summer: "15:00 – 00:00",
    winter: "16:00 – 01:00",
  },
  {
    country: "العراق",
    flag: "iq",
    zone: "UTC+3",
    summer: "15:00 – 00:00",
    winter: "16:00 – 01:00",
  },
];

function CountryHoursTable() {
  const caption =
    "الأوقات محسوبة وفق التوقيت المحلي للدول المذكورة. تشير النجمة (*) إلى أن الإغلاق يقع في اليوم التالي.";

  function renderMobileHours(range: string) {
    const [opening, closing] = range.split(" – ");

    function toMinutes(time: string) {
      const [hours, minutes] = time
        .split(":")
        .map(Number);

      return hours * 60 + minutes;
    }

    const nextDay =
      toMinutes(closing) < toMinutes(opening);

    return (
      <div
        dir="rtl"
        className="grid grid-cols-2 items-center text-center tabular-nums"
      >

        <div className="min-w-0">

          <bdi
            dir="ltr"
            className="whitespace-nowrap text-[12px] font-black"
          >

            {opening}

          </bdi>

        </div>

        <div className="min-w-0 border-r border-black/10">

          <bdi
            dir="ltr"
            className="whitespace-nowrap text-[12px] font-black"
          >

            {closing}

            {nextDay && (
              <sup className="ml-0.5 text-[9px]">
                *
              </sup>
            )}

          </bdi>

        </div>

      </div>
    );
  }

  return (
    <>

      {/* Desktop & Tablet */}

      <div className="hidden sm:block">

        <DataTable
          headers={[
            "الدولة",
            "التوقيت المحلي",
            "الصيف الأمريكي",
            "الشتاء الأمريكي",
          ]}

          widths={[
            "24%",
            "18%",
            "29%",
            "29%",
          ]}

          rows={COUNTRY_HOURS.map((item) => [

            <div
              key="country"
              className="flex w-full min-w-0 items-center justify-start gap-3 px-1 text-right sm:px-4"
              dir="rtl"
            >

              <img
                src={`https://flagcdn.com/${item.flag}.svg`}
                alt={`علم ${item.country}`}
                width={30}
                height={22}
                loading="lazy"
                className="!m-0 !block !h-[22px] !w-[30px] !max-w-none shrink-0 !rounded-[3px] border border-slate-200 object-cover"
              />

              <span className="text-[13px] font-black text-[#102747] lg:text-[15px]">

                {item.country}

              </span>

            </div>,

            <bdi
              key="zone"
              dir="ltr"
              className="font-semibold text-slate-600"
            >

              {item.zone}

            </bdi>,

            <TimeValue key="summer">

              {item.summer}

            </TimeValue>,

            <TimeValue key="winter">

              {item.winter}

            </TimeValue>,

          ])}

          caption={caption}
        />

      </div>

      {/* Compact Mobile Country Cards */}

      <figure
        dir="rtl"
        className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white sm:hidden"
      >

        <div className="bg-[#102747] px-3 py-3">

          <h3 className="!m-0 text-[13px] font-black !text-white">

            مواعيد جلسة نيويورك في الدول العربية

          </h3>

        </div>

        <div className="bg-[#f5f8fc] p-2">

          {/* Season Legend */}

          <div className="mb-2 flex flex-wrap items-center justify-center gap-3 rounded-lg border border-[#dce6ef] bg-white px-2 py-2 text-[10px] font-bold text-slate-600">

            <div className="flex items-center gap-1.5">

              <Sun
                size={14}
                className="shrink-0 text-amber-600"
              />

              الصيف الأمريكي

            </div>

            <div className="flex items-center gap-1.5">

              <Snowflake
                size={14}
                className="shrink-0 text-[#176ac8]"
              />

              الشتاء الأمريكي

            </div>

          </div>

          <div className="grid grid-cols-2 gap-2">

            {COUNTRY_HOURS.map((item) => (
              <div
                key={item.flag}
                className="min-w-0 rounded-lg border border-[#dce6ef] bg-white p-2"
              >

                {/* Country Header */}

                <div className="mb-1.5 flex items-center justify-center gap-1.5">

                  <img
                    src={`https://flagcdn.com/${item.flag}.svg`}
                    alt={`علم ${item.country}`}
                    loading="lazy"
                    width={24}
                    height={17}
                    className="!m-0 !h-[17px] !w-[24px] shrink-0 rounded-[2px] object-cover"
                  />

                  <span className="text-[11px] font-black leading-4 text-[#102747]">

                    {item.country}

                  </span>

                </div>

                <div className="mb-1.5 text-center text-[9px] text-slate-400">

                  <bdi dir="ltr">
                    {item.zone}
                  </bdi>

                </div>

                {/* Opening and Closing Labels */}

                <div className="mb-1 grid grid-cols-2 text-center text-[10px] font-bold leading-3 text-slate-500">

                  <span>الافتتاح</span>

                  <span>الإغلاق</span>

                </div>

                <div className="space-y-1">

                  {/* American Summer */}

                  <div className="rounded-md bg-amber-50 px-1 py-1.5 text-amber-800">

                    {renderMobileHours(item.summer)}

                  </div>

                  {/* American Winter */}

                  <div className="rounded-md bg-[#edf5ff] px-1 py-1.5 text-[#176ac8]">

                    {renderMobileHours(item.winter)}

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

        <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-2 text-center text-[10px] leading-5 text-slate-500">

          {caption}

        </figcaption>

      </figure>

    </>
  );
}

/* =========================================================
   MARKET HOURS INTERNAL CTA
========================================================= */

function MarketHoursCTA() {

  return (
    <Link
      href={LINKS.marketHours}
      className="group !my-5 !flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#edf4fc] p-3.5 !no-underline transition hover:border-[#176ac8] sm:p-4"
    >

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-13 sm:w-13">

        <Clock size={25} />

      </div>

      <div className="min-w-0 flex-1">

        <div className="text-[14px] font-black !leading-6 !text-[#102747] sm:text-[17px]">
          ساعات عمل سوق الفوركس
        </div>

        <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">
          تابع جلسات سيدني وطوكيو ولندن ونيويورك
          حسب منطقتك الزمنية.
        </div>

      </div>

      <ArrowLeft
        size={21}
        className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
      />

    </Link>
  );
}

/* =========================================================
   DAYLIGHT SAVING TIME
========================================================= */

function DaylightSavingCards() {

  const items = [
    {
      title: "التوقيت الصيفي الأمريكي",
      subtitle: "EDT — UTC-4",
      date: "14 مارس 2027",
      description:
        "تقديم الساعة بمقدار ساعة واحدة، لتبدأ جلسة نيويورك عند الساعة 12:00 بالتوقيت العالمي UTC.",
      localTime: "08:00 – 17:00",
      utcTime: "12:00 – 21:00",
      icon: Sun,
      accent: "#b98629",
      background: "#fff7e6",
    },
    {
      title: "التوقيت الشتوي الأمريكي",
      subtitle: "EST — UTC-5",
      date: "7 نوفمبر 2027",
      description:
        "إعادة الساعة إلى التوقيت القياسي، لتبدأ جلسة نيويورك عند الساعة 13:00 بالتوقيت العالمي UTC.",
      localTime: "08:00 – 17:00",
      utcTime: "13:00 – 22:00",
      icon: Snowflake,
      accent: "#176ac8",
      background: "#edf4fc",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex min-h-[48px] items-center gap-3">

              <div
                style={{
                  color: item.accent,
                  backgroundColor: item.background,
                }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              >

                <Icon size={25} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[17px]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="text-right text-[11px] font-bold text-slate-500"
                >
                  {item.subtitle}
                </div>

              </div>

            </div>

            <div className="mt-3 rounded-lg bg-[#f5f8fc] p-3 text-center">

              <div className="text-[11px] font-bold text-slate-500">
                موعد تغيير الساعة خلال 2027
              </div>

              <div className="mt-1 text-[18px] font-black text-[#102747] sm:text-[21px]">
                {item.date}
              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

            <div className="mt-3 space-y-2">

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dce6ef] pb-2">

                <span className="text-[11px] font-bold text-slate-500">
                  نيويورك
                </span>

                <TimeValue>
                  {item.localTime}
                </TimeValue>

              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">

                <span className="text-[11px] font-bold text-slate-500">
                  التوقيت العالمي UTC
                </span>

                <TimeValue>
                  {item.utcTime}
                </TimeValue>

              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   LONDON — NEW YORK OVERLAP CHART
   STATIC CSS — NO EXTRA LIBRARIES
========================================================= */

function SessionOverlapChart() {
  const sessions = [
    {
      name: "جلسة لندن",
      flag: "gb",
      start: 3,
      end: 12,
      color: "#14876b",
      time: "03:00 – 12:00",
    },
    {
      name: "جلسة نيويورك",
      flag: "us",
      start: 8,
      end: 17,
      color: "#176ac8",
      time: "08:00 – 17:00",
    },
    {
      name: "فترة التداخل",
      flag: null,
      start: 8,
      end: 12,
      color: "#d0a34e",
      time: "08:00 – 12:00",
    },
  ];

  const ticks = [
    0, 4, 8, 12, 16, 20, 24,
  ];

  return (
    <figure
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
    >

      {/* Header */}

      <div className="flex items-center gap-3 bg-[#102747] px-3 py-3.5 sm:px-5 sm:py-4">

        <ArrowLeftRight
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">

            تداخل جلسة لندن ونيويورك

          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">

            الساعات المرجعية بتوقيت نيويورك المحلي

          </div>

        </div>

      </div>

      {/* Timeline Rows */}

      <div className="space-y-4 p-3 sm:space-y-6 sm:p-5">

        {sessions.map((session) => (
          <div key={session.name}>

            <div className="mb-2 flex items-center justify-between gap-2">

              <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">

                {session.flag ? (
                  <img
                    src={`https://flagcdn.com/${session.flag}.svg`}
                    alt={`علم ${session.name}`}
                    loading="lazy"
                    width={34}
                    height={23}
                    className="!m-0 !h-[18px] !w-[27px] shrink-0 rounded-[3px] object-cover sm:!h-[23px] sm:!w-[34px]"
                  />
                ) : (
                  <Globe2
                    size={22}
                    className="shrink-0 text-amber-600"
                  />
                )}

                <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">

                  {session.name}

                </span>

              </div>

              <span className="shrink-0 text-[11px] font-black text-slate-600 sm:text-[13px]">

                <ArabicTimeRange
                  range={session.time}
                />

              </span>

            </div>

            {/* RTL Timeline Bar */}

            <div
              dir="rtl"
              className="relative h-8 overflow-hidden rounded-lg bg-[#edf2f7] sm:h-11"
            >

              {ticks.slice(1, -1).map((tick) => (
                <div
                  key={tick}
                  style={{
                    right: `${(tick / 24) * 100}%`,
                  }}
                  className="absolute inset-y-0 w-px bg-[#dce6ef]"
                />
              ))}

              <div
                style={{
                  right: `${(session.start / 24) * 100}%`,
                  width: `${
                    ((session.end - session.start) / 24) * 100
                  }%`,
                  backgroundColor: session.color,
                }}
                className="absolute inset-y-0 flex items-center justify-center rounded-md"
              >

                <span className="text-[10px] font-black !text-white sm:text-[14px]">

                  {session.end - session.start} ساعات

                </span>

              </div>

            </div>

          </div>
        ))}

        {/* RTL Time Axis */}

        <div
          dir="rtl"
          className="relative h-5"
        >

          {ticks.map((tick) => (
            <bdi
              key={tick}
              dir="ltr"
              style={{
                right: `${(tick / 24) * 100}%`,
                transform:
                  tick === 0
                    ? "none"
                    : tick === 24
                      ? "translateX(100%)"
                      : "translateX(50%)",
              }}
              className="absolute top-0 whitespace-nowrap text-[9px] font-bold tabular-nums text-slate-500 sm:text-[11px]"
            >

              {String(tick).padStart(2, "0")}:00

            </bdi>
          ))}

        </div>

        {/* Overlap Summary */}

        <div className="flex items-center gap-2.5 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:gap-3 sm:p-3.5">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-12 sm:w-12">

            <Activity size={25} />

          </div>

          <div className="min-w-0 flex-1">

            <div className="text-[13px] font-black !leading-6 text-[#102747] sm:text-[17px]">

              أربع ساعات من النشاط المتزامن

            </div>

            <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">

              تتزامن خلالها ساعات نشاط المؤسسات
              المالية في أوروبا وأمريكا الشمالية.

            </div>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 text-center text-[10px] leading-5 text-slate-500 sm:text-[11px] sm:leading-6">

        الرسم توضيحي لفترة التداخل المعتادة.
        قد يمتد التداخل حتى الساعة 13:00 بتوقيت
        نيويورك عند اختلاف مواعيد الانتقال
        الموسمي بين بريطانيا والولايات المتحدة.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   CURRENCY PAIRS
========================================================= */

const CURRENCY_PAIRS = [
  {
    pair: "EUR/USD",
    flags: ["🇪🇺", "🇺🇸"],
    name: "اليورو مقابل الدولار",
    description:
      "يتأثر بتزامن نشاط السوقين الأوروبي والأمريكي وبيانات الاقتصاد الأمريكي والأوروبي.",
    drivers:
      "التضخم والفائدة وبيانات النمو",
  },
  {
    pair: "GBP/USD",
    flags: ["🇬🇧", "🇺🇸"],
    name: "الجنيه الإسترليني مقابل الدولار",
    description:
      "يحظى باهتمام خلال تداخل لندن ونيويورك نتيجة نشاط المؤسسات في السوقين.",
    drivers:
      "بيانات بريطانيا والولايات المتحدة",
  },
  {
    pair: "USD/CAD",
    flags: ["🇺🇸", "🇨🇦"],
    name: "الدولار الأمريكي مقابل الكندي",
    description:
      "يتأثر بالنشاط الاقتصادي في أمريكا الشمالية، وقد تتداخل معه تحركات أسعار النفط.",
    drivers:
      "التوظيف والنفط وأسعار الفائدة",
  },
  {
    pair: "USD/JPY",
    flags: ["🇺🇸", "🇯🇵"],
    name: "الدولار الأمريكي مقابل الين",
    description:
      "يتفاعل مع تغير عوائد السندات الأمريكية وتوقعات السياسة النقدية.",
    drivers:
      "عوائد السندات والفيدرالي",
  },
  {
    pair: "USD/CHF",
    flags: ["🇺🇸", "🇨🇭"],
    name: "الدولار الأمريكي مقابل الفرنك",
    description:
      "يتأثر بتحركات الدولار وتغير شهية المستثمرين للمخاطر والطلب على الملاذات الآمنة.",
    drivers:
      "الدولار والمخاطر العالمية",
  },
  {
    pair: "AUD/USD",
    flags: ["🇦🇺", "🇺🇸"],
    name: "الدولار الأسترالي مقابل الأمريكي",
    description:
      "يتأثر خلال الجلسة الأمريكية بالبيانات الاقتصادية الأمريكية واتجاه الدولار وشهية المخاطر.",
    drivers:
      "النمو العالمي والبيانات الأمريكية",
  },
];

function CurrencyPairsCards() {
  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">

      {CURRENCY_PAIRS.map((item) => (

        <div
          key={item.pair}
          className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-4"
        >

          <div className="min-h-[52px] border-b border-[#e4ebf2] pb-3">

            <div
              dir="ltr"
              className="text-right text-[23px] font-black !leading-7 text-[#102747] sm:text-[25px]"
            >
              {item.pair}
            </div>

            <div className="mt-1 text-[12px] font-semibold !leading-5 text-slate-500 sm:text-[13px]">
              {item.name}
            </div>

          </div>

          <div className="mt-3 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">
            {item.description}
          </div>

          <div className="mt-3 rounded-lg bg-[#edf4fc] px-3 py-2.5">

            <div className="text-[11px] font-bold text-slate-500">
              أبرز المؤثرات
            </div>

            <div className="mt-1 text-[12px] font-black !leading-6 text-[#176ac8] sm:text-[13px]">
              {item.drivers}
            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   BROKER SHOWCASE
   LARGE MOBILE LOGOS FROM INITIAL IMPLEMENTATION
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {

  if (!brokers.length) {
    return null;
  }

  return (
    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <ArrowLeftRight
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[20px]">
            قارن شركات تداول الفوركس
          </div>

          <div className="text-[11px] leading-5 text-slate-300 sm:text-[12px]">
            التقييمات والسبريد والعمولات وشروط التنفيذ
          </div>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "lg:grid-cols-2"
              : ""
        }`}
      >

        {brokers.map((broker) => (

          <div
            key={broker.slug}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            {/* LARGE MOBILE AND TABLET LOGOS */}

            <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/brokers/${broker.slug}`}
                aria-label={`تقييم شركة ${broker.displayName}`}
                className="!flex h-[105px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline sm:!h-[115px] lg:!h-[95px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (

                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.displayName}`}
                    loading="lazy"
                    className="!m-0 !block !h-[100px] !w-[240px] !max-w-full !max-h-none !rounded-none object-contain sm:!h-[110px] sm:!w-[270px] lg:!h-[90px] lg:!w-[230px]"
                  />

                ) : (

                  <span
                    dir="ltr"
                    className="text-center text-[19px] font-black text-[#102747]"
                  >
                    {broker.displayName}
                  </span>

                )}

              </Link>

              {/* COMPACT RATING */}

              <div className="flex min-h-[72px] w-[82px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center sm:w-[110px] lg:w-full">

                <div
                  dir="ltr"
                  className="flex items-center justify-center gap-1 text-[25px] font-black !leading-none text-[#176ac8]"
                >

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !== "—" && (

                    <span className="text-[15px] text-amber-500">
                      ★
                    </span>

                  )}

                </div>

                <div className="mt-1.5 text-[9px] font-bold !leading-4 text-slate-500 sm:text-[11px]">
                  تقييم بروكر العرب
                </div>

              </div>

            </div>

            {/* LINKED BROKER NAME — DESKTOP ONLY */}

            <Link
              href={`/brokers/${broker.slug}`}
              dir="ltr"
              className="mt-3 hidden items-center justify-center gap-1.5 text-center text-[17px] font-black !text-[#176ac8] !no-underline hover:!underline lg:!flex"
            >

              {broker.displayName}

              <ArrowLeft
                size={14}
                className="shrink-0"
              />

            </Link>

            {/* REVIEW INFORMATION */}

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                "أزواج العملات المتاحة للتداول",
                "السبريد والعمولات وأنواع الحسابات",
                "التراخيص وشروط تنفيذ الصفقات",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-2 text-[12px] font-medium !leading-6 text-slate-600"
                >

                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {feature}

                </div>

              ))}

            </div>

            {/* ACTION BUTTONS */}

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">

              <Link
                href={`/brokers/${broker.slug}`}
                className="!flex min-h-[44px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[12px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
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
                  aria-label={`فتح حساب لدى ${broker.displayName}`}
                  className="!flex min-h-[44px] min-w-0 items-center justify-center gap-1 rounded-lg bg-[#14876b] px-2 text-center text-[12px] font-bold !text-white !no-underline hover:bg-[#10735b]"
                >

                  فتح حساب

                  <ExternalLink
                    size={14}
                    className="shrink-0"
                  />

                </a>

              ) : (

                <span className="flex min-h-[44px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500">
                  الرابط غير متاح
                </span>

              )}

            </div>

          </div>

        ))}

      </div>

      {/* COMPARISON LINKS */}

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          مقارنة الشركات

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          مقارنة الحسابات

          <ArrowLeft
            size={15}
            className="shrink-0"
          />

        </Link>

      </div>

      {/* DISCLOSURE */}

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>
          الشركات معروضة دون ترتيب تفضيلي.
          قد يحصل بروكر العرب على مقابل من بعض
          روابط الإحالة التجارية. تختلف شروط التداول
          والخدمات حسب الدولة والكيان التنظيمي.
          ينطوي تداول الفوركس وعقود الفروقات
          على مخاطر مالية مرتفعة.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   SESSION ACTIVITY TIMELINE
========================================================= */

function SessionActivityTimeline() {

  const events = [
    {
      time: "08:00",
      title: "بداية جلسة نيويورك",
      description:
        "بدء النشاط الأمريكي بالتزامن مع استمرار جلسة لندن.",
      icon: Sun,
      color: "#176ac8",
    },
    {
      time: "08:30",
      title: "البيانات الاقتصادية الأمريكية",
      description:
        "موعد معتاد لصدور مؤشرات مهمة مثل التضخم والتوظيف في الأيام المقررة.",
      icon: CalendarDays,
      color: "#b98629",
    },
    {
      time: "09:30",
      title: "افتتاح البورصة الأمريكية",
      description:
        "بدء التداول الأساسي للأسهم، وقد تتأثر العملات بتغير شهية المخاطر.",
      icon: Landmark,
      color: "#176ac8",
    },
    {
      time: "10:00",
      title: "مؤشرات اقتصادية إضافية",
      description:
        "موعد لبعض بيانات النشاط الاقتصادي وثقة المستهلك وغيرها.",
      icon: Activity,
      color: "#b98629",
    },
    {
      time: "12:00",
      title: "نهاية التداخل المعتاد مع لندن",
      description:
        "يتراجع النشاط الأوروبي تدريجياً، مع استمرار السوق الأمريكي.",
      icon: Globe2,
      color: "#14876b",
    },
    {
      time: "14:00",
      title: "قرارات السياسة النقدية",
      description:
        "موعد معتاد لبيانات قرارات الفيدرالي في أيام الاجتماعات المقررة.",
      icon: Landmark,
      color: "#b94c4c",
    },
    {
      time: "16:00",
      title: "إغلاق جلسة الأسهم الأساسية",
      description:
        "تنتهي ساعات الأسهم العادية، بينما يستمر نشاط الفوركس.",
      icon: ChartCandlestick,
      color: "#176ac8",
    },
    {
      time: "17:00",
      title: "نهاية جلسة نيويورك المرجعية",
      description:
        "فترة انتقال بين أيام التداول، وقد تتغير السيولة وشروط التنفيذ.",
      icon: Clock,
      color: "#64748b",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <Clock
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !text-white sm:text-[20px]">
            كيف تتطور جلسة نيويورك؟
          </div>

          <div className="mt-1 text-[11px] text-slate-300">
            الجدول الزمني بتوقيت نيويورك المحلي
          </div>

        </div>

      </div>

      <div className="divide-y divide-[#dce6ef]">

        {events.map((event, index) => {

          const Icon = event.icon;

          return (
            <div
              key={event.time}
              className={`flex min-w-0 items-start gap-2.5 p-3 sm:items-center sm:gap-4 sm:p-4 ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <div
                dir="ltr"
                className="flex min-h-[43px] w-[54px] shrink-0 items-center justify-center rounded-lg border border-[#dce6ef] bg-white text-[14px] font-black tabular-nums text-[#102747] sm:w-[75px] sm:text-[18px]"
              >
                {event.time}
              </div>

              <div
                style={{
                  color: event.color,
                }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] sm:h-11 sm:w-11"
              >

                <Icon size={21} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[12px] font-black !leading-6 text-[#102747] sm:text-[15px]">
                  {event.title}
                </div>

                <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">
                  {event.description}
                </div>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#edf4fc] px-3 py-3 text-center text-[11px] leading-6 text-slate-600">
        المواعيد الخاصة بالبيانات الاقتصادية ليست أحداثاً
        يومية ثابتة. يجب مراجعة التقويم الاقتصادي لمعرفة
        موعد كل إصدار وتحديثاته.
      </div>

    </div>
  );
}

/* =========================================================
   GOLD TRADING FACTORS
========================================================= */

function GoldTradingFactors() {

  const items = [
    {
      title: "اتجاه الدولار الأمريكي",
      description:
        "قد يؤدي ضعف الدولار إلى دعم الذهب، والعكس، لكن العلاقة ليست ثابتة في جميع ظروف السوق.",
      icon: DollarSign,
    },
    {
      title: "عوائد السندات الأمريكية",
      description:
        "قد يؤثر تغير العوائد الحقيقية وتوقعات الفائدة على جاذبية الاحتفاظ بالذهب.",
      icon: TrendingUp,
    },
    {
      title: "التضخم والسياسة النقدية",
      description:
        "تتفاعل أسعار الذهب مع تغير توقعات التضخم وقرارات البنوك المركزية.",
      icon: Landmark,
    },
    {
      title: "السيولة والمخاطر العالمية",
      description:
        "يمكن أن تؤدي الأخبار المفاجئة وارتفاع الطلب على الملاذات الآمنة إلى تحركات سعرية سريعة.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#e6d5a8] bg-white">

      <div className="flex items-center gap-3 bg-gradient-to-l from-[#102747] to-[#30455f] px-4 py-4">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e8bd64]/30 bg-[#e8bd64]/10">

          <Coins
            size={27}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !text-white sm:text-[20px]">
            الذهب خلال جلسة نيويورك
          </div>

          <div
            dir="ltr"
            className="text-right text-[12px] font-bold text-[#e8bd64]"
          >
            XAU/USD
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#fffdf8] p-3 sm:grid-cols-2 sm:p-4">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#e6d5a8] bg-white p-3.5"
            >

              <div className="flex items-center gap-2.5">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff5dd] text-[#a77b25]">

                  <Icon size={21} />

                </div>

                <div className="text-[13px] font-black !leading-6 text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

              </div>

              <div className="mt-2.5 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

/* =========================================================
   ECONOMIC EVENTS TABLE
========================================================= */

function EconomicEventsTable() {

  const events = [
    {
      name: "الوظائف غير الزراعية",
      code: "NFP",
      time: "08:30",
      description:
        "تقييم قوة سوق العمل الأمريكي وتوقعات السياسة النقدية.",
    },
    {
      name: "مؤشر أسعار المستهلك",
      code: "CPI",
      time: "08:30",
      description:
        "قياس التضخم وتأثيره المحتمل على مسار الفائدة.",
    },
    {
      name: "مؤشر نفقات الاستهلاك الشخصي",
      code: "PCE",
      time: "08:30",
      description:
        "متابعة ضغوط الأسعار ومؤشرات التضخم التي يراقبها الفيدرالي.",
    },
    {
      name: "الناتج المحلي الإجمالي",
      code: "GDP",
      time: "08:30",
      description:
        "تقييم نمو الاقتصاد الأمريكي خلال الفترة المعلنة.",
    },
    {
      name: "مؤشرات معهد إدارة التوريد",
      code: "ISM",
      time: "10:00",
      description:
        "متابعة النشاط الصناعي والخدمي في الولايات المتحدة.",
    },
    {
      name: "قرار الفائدة الأمريكية",
      code: "FOMC",
      time: "14:00",
      description:
        "تغير توقعات الفائدة وتأثيرها المحتمل على الدولار والأسواق.",
    },
  ];

  return (
    <DataTable
      headers={[
        "المؤشر الاقتصادي",
        "الموعد المعتاد",
        "أهمية المؤشر",
      ]}
      widths={[
        "33%",
        "19%",
        "48%",
      ]}
      rows={events.map((event) => [

        <div key="event">

          <div className="text-[13px] font-black text-[#102747]">
            {event.name}
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[12px] font-bold text-[#176ac8]"
          >
            {event.code}
          </div>

        </div>,

        <TimeValue key="time">
          {event.time}
        </TimeValue>,

        event.description,

      ])}
      caption="المواعيد بتوقيت نيويورك المحلي، وهي أوقات إصدار معتادة وليست ضماناً لجدول جميع الإصدارات. راجع التقويم الاقتصادي في يوم التداول."
    />
  );
}

/* =========================================================
   ECONOMIC CALENDAR CTA
========================================================= */

function EconomicCalendarCTA() {

  return (
    <Link
      href={LINKS.economicCalendar}
      className="group !my-5 !flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#edf4fc] p-3.5 !no-underline transition hover:border-[#176ac8] sm:p-4"
    >

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-13 sm:w-13">

        <CalendarDays size={25} />

      </div>

      <div className="min-w-0 flex-1">

        <div className="text-[14px] font-black !leading-6 !text-[#102747] sm:text-[17px]">
          تابع التقويم الاقتصادي
        </div>

        <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">
          مواعيد الأخبار الاقتصادية الأمريكية والعالمية
          ودرجات أهميتها والقراءات السابقة والمتوقعة.
        </div>

      </div>

      <ArrowLeft
        size={21}
        className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
      />

    </Link>
  );
}

/* =========================================================
   FOREX VS US STOCK MARKET
========================================================= */

function ForexVsStockMarket() {

  return (
    <DataTable
      headers={[
        "عنصر المقارنة",
        "جلسة نيويورك للفوركس",
        "البورصة الأمريكية",
      ]}
      widths={[
        "28%",
        "36%",
        "36%",
      ]}
      rows={[
        [
          "السوق",
          "العملات الأجنبية",
          "الأسهم الأمريكية",
        ],
        [
          "ساعات التداول",
          <TimeValue key="forex">
            08:00 – 17:00
          </TimeValue>,
          <TimeValue key="stocks">
            09:30 – 16:00
          </TimeValue>,
        ],
        [
          "مدة الجلسة",
          "9 ساعات مرجعية",
          "6 ساعات ونصف",
        ],
        [
          "طبيعة السوق",
          "سوق لامركزي",
          "بورصات منظمة",
        ],
        [
          "نهاية الجلسة",
          "يستمر الفوركس خلال الأسبوع",
          "تنتهي الجلسة الأساسية للأسهم",
        ],
      ]}
      caption="الساعات بتوقيت نيويورك المحلي خلال أيام التداول العادية. لا تشمل ساعات الأسهم الممتدة قبل الافتتاح وبعد الإغلاق."
    />
  );
}

/* =========================================================
   OFFICIAL SOURCES — TWO ONLY
========================================================= */

function ArticleSources() {

  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="divide-y divide-[#dce6ef]">

        {sources.map((source, index) => (

          <div
            key={source.url}
            className="flex items-center gap-3 px-3 py-3 sm:px-4"
          >

            <div
              dir="ltr"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[12px] font-black text-[#176ac8]"
            >
              {index + 1}
            </div>

            <div className="min-w-0 flex-1 text-[12px] !leading-6 sm:text-[14px]">

              <SourceLink href={source.url}>
                {source.title}
              </SourceLink>

            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3 text-center text-[11px] leading-6 text-slate-500">
        تمت مراجعة المصادر في 13 ديسمبر 2026.
        تحويلات التوقيت والجداول التوضيحية من إعداد
        فريق تحرير بروكر العرب.
      </div>

    </div>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {

  const structuredData = {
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
          structuredData
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function NewYorkForexSessionPage() {

  const brokers = await getBrokers();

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
            تبدأ{" "}
            <Strong>
              جلسة نيويورك في سوق الفوركس
            </Strong>{" "}
            عند الساعة الثامنة صباحاً وتنتهي عند
            الخامسة مساءً بتوقيت نيويورك المحلي،
            وتعد من أبرز جلسات تداول العملات
            الأجنبية خلال اليوم، خصوصاً خلال
            فترة تداخلها مع جلسة لندن.
          </Paragraph>

          <Paragraph>
            وتبدأ الجلسة بتوقيت السعودية والكويت
            وقطر عند الثالثة عصراً خلال الصيف
            الأمريكي والرابعة عصراً خلال الشتاء،
            بينما تتأخر ساعة إضافية بتوقيت
            الإمارات وسلطنة عمان.
          </Paragraph>

          <Paragraph>
            يستعرض هذا الدليل ساعات الجلسة
            الأمريكية بتوقيت الدول العربية،
            وأهم أزواج العملات خلالها، وفترات
            النشاط المرتبطة بالأخبار الاقتصادية
            الأمريكية وحركة الدولار والذهب.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
          WHAT IS THE NEW YORK FOREX SESSION?
      ===================================================== */}

      <ArticleSection
        id="new-york-session"
        title="ما هي جلسة نيويورك في الفوركس؟"
      >

        <Paragraph>
          جلسة نيويورك، أو الجلسة الأمريكية،
          هي الفترة التي يتركز خلالها نشاط
          البنوك والمؤسسات المالية والمتداولين
          في أمريكا الشمالية داخل سوق العملات
          الأجنبية.
        </Paragraph>

        <SessionSummary />

        <Paragraph>
          وعلى خلاف البورصات التقليدية،
          يعمل الفوركس كسوق لامركزي تنتقل
          فيه السيولة والنشاط بين المراكز
          المالية الرئيسية على مدار الأسبوع.
          لذلك لا يعني افتتاح جلسة نيويورك
          أن سوق العملات كان مغلقاً قبلها.
        </Paragraph>

        <Paragraph>
          وتنبع أهمية الجلسة الأمريكية من
          الدور العالمي للدولار، وتزامنها
          مع صدور مؤشرات الاقتصاد الأمريكي،
          بالإضافة إلى نشاط الأسواق الأوروبية
          خلال الساعات الأولى منها.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
          ARAB COUNTRIES TRADING HOURS
      ===================================================== */}

      <ArticleSection
        id="arab-countries-hours"
        title="ساعات جلسة نيويورك بتوقيت الدول العربية"
      >

        <Paragraph>
          تختلف مواعيد افتتاح وإغلاق الجلسة
          بالنسبة للمتداول العربي حسب المنطقة
          الزمنية التي يقيم فيها، وكذلك حسب
          تطبيق التوقيت الصيفي في الولايات المتحدة.
        </Paragraph>

        <CountryHoursTable />

        <Paragraph>
          بالنسبة للمتداولين في السعودية
          والكويت والإمارات، تتزامن الجلسة
          الأمريكية مع ساعات المساء، وهو
          ما يجعل متابعتها ممكنة بعد انتهاء
          ساعات العمل التقليدية لدى كثير
          من المتداولين.
        </Paragraph>

        <MarketHoursCTA />

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          DAYLIGHT SAVING TIME
      ===================================================== */}

      <ArticleSection
        id="daylight-saving-time"
        title="التوقيت الصيفي والشتوي لجلسة نيويورك"
      >

        <Paragraph>
          تظل ساعات الجلسة المرجعية ثابتة
          بتوقيت نيويورك المحلي، لكن الفارق
          الزمني بينها وبين معظم دول الخليج
          يتغير بمقدار ساعة عند الانتقال
          بين التوقيت الصيفي والشتوي.
        </Paragraph>

        <DaylightSavingCards />

        <Paragraph>
          وفق القواعد الأمريكية الحالية،
          يبدأ التوقيت الصيفي في الأحد الثاني
          من شهر مارس، وينتهي في الأحد الأول
          من نوفمبر. وبناءً على هذه القواعد،
          يوافق الانتقالان في عام 2027 يومي
          14 مارس و7 نوفمبر.
        </Paragraph>

        <Note title="انتبه إلى توقيت منصة التداول">
          قد تستخدم منصة التداول توقيت خادم
          مختلفاً عن توقيت نيويورك أو توقيت
          بلدك. لذلك يجب التمييز بين توقيت
          الخادم والتوقيت المحلي عند مراجعة
          الرسوم البيانية ومواعيد الأخبار.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          LONDON AND NEW YORK OVERLAP
      ===================================================== */}

      <ArticleSection
        id="london-new-york-overlap"
        title="متى تتداخل جلسة لندن مع جلسة نيويورك؟"
      >

        <Paragraph>
          يحدث تداخل الجلستين عادة بين
          الثامنة صباحاً والثانية عشرة ظهراً
          بتوقيت نيويورك، عندما تكون الأسواق
          الأوروبية والأمريكية نشطة في الوقت نفسه.
        </Paragraph>

        <SessionOverlapChart />

        <SubHeading>
          فترة التداخل بتوقيت السعودية والإمارات
        </SubHeading>

        <DataTable
          headers={[
            "الدولة",
            "الصيف الأمريكي",
            "الشتاء الأمريكي",
          ]}
          widths={[
            "30%",
            "35%",
            "35%",
          ]}
          rows={[
            [
              "🇸🇦 السعودية",
              <TimeValue key="ksa-summer">
                15:00 – 19:00
              </TimeValue>,
              <TimeValue key="ksa-winter">
                16:00 – 20:00
              </TimeValue>,
            ],
            [
              "🇦🇪 الإمارات",
              <TimeValue key="uae-summer">
                16:00 – 20:00
              </TimeValue>,
              <TimeValue key="uae-winter">
                17:00 – 21:00
              </TimeValue>,
            ],
            [
              "🇰🇼 الكويت",
              <TimeValue key="kw-summer">
                15:00 – 19:00
              </TimeValue>,
              <TimeValue key="kw-winter">
                16:00 – 20:00
              </TimeValue>,
            ],
          ]}
          caption="فترات التداخل المعتادة عندما تكون الولايات المتحدة وبريطانيا في النظام الموسمي نفسه."
        />

        <SubHeading>
          لماذا قد تمتد فترة التداخل إلى خمس ساعات؟
        </SubHeading>

        <Paragraph>
          لا تغير الولايات المتحدة وبريطانيا
          التوقيت الصيفي في اليوم نفسه دائماً.
          وخلال بعض الفترات الانتقالية يصبح
          الفارق الزمني بين لندن ونيويورك أربع
          ساعات بدلاً من خمس، مما قد يمدد
          فترة التداخل المرجعية حتى الواحدة
          ظهراً بتوقيت نيويورك.
        </Paragraph>

        <Paragraph>
          وعادة ما يكون توفر السيولة أفضل
          خلال تزامن نشاط السوقين، لكن ذلك
          لا يضمن ثبات السبريد أو سهولة
          التنفيذ عند صدور الأخبار المهمة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
          IMPORTANT CURRENCY PAIRS
      ===================================================== */}

      <ArticleSection
        id="currency-pairs"
        title="أهم أزواج العملات خلال جلسة نيويورك"
      >

        <Paragraph>
          تستقطب أزواج العملات المرتبطة
          بالدولار الأمريكي اهتماماً ملحوظاً
          خلال الجلسة الأمريكية، ويختلف
          مستوى النشاط من زوج إلى آخر حسب
          التطورات الاقتصادية وحركة السيولة.
        </Paragraph>

        <CurrencyPairsCards />

        <Paragraph>
          ولا يعني نشاط زوج معين أنه يقدم
          فرصاً مضمونة أو أنه مناسب لجميع
          المتداولين. ينبغي النظر إلى تكاليف
          التنفيذ وحجم التقلبات والاستراتيجية
          المستخدمة، بالإضافة إلى مخاطر الصفقة.
        </Paragraph>

        <Paragraph>
          لمتابعة العوامل المؤثرة على العملة
          الأمريكية بصورة أوسع، يمكنك الاطلاع
          على تحليل{" "}
          <InternalLink href={LINKS.usdForecast}>
            توقعات الدولار الأمريكي لعام 2027
          </InternalLink>.
        </Paragraph>

        <BrokerShowcase brokers={brokers} />

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          SESSION ACTIVITY
      ===================================================== */}

      <ArticleSection
        id="session-activity"
        title="مراحل نشاط السوق خلال جلسة نيويورك"
      >

        <Paragraph>
          لا تبقى ظروف التداول على المستوى
          نفسه طوال الجلسة الأمريكية. فقد
          تتغير حركة الأسعار عند صدور البيانات،
          وافتتاح أسواق الأسهم، وانتهاء النشاط
          الأوروبي، واقتراب نهاية يوم التداول.
        </Paragraph>

        <SessionActivityTimeline />

        <Paragraph>
          قد تساعد زيادة السيولة في الظروف
          الطبيعية على تحسين تنفيذ الأوامر،
          بينما قد تؤدي الأخبار المفاجئة
          إلى اتساع السبريد والانزلاق السعري،
          حتى خلال أكثر ساعات الجلسة نشاطاً.
        </Paragraph>

        <Paragraph>
          لذلك من المهم مراجعة{" "}
          <InternalLink href={LINKS.compareAccounts}>
            تكاليف حسابات التداول
          </InternalLink>{" "}
          وفهم{" "}
          <InternalLink href={LINKS.tradingCommissions}>
            كيفية احتساب عمولات التداول
          </InternalLink>{" "}
          بدلاً من الاعتماد على توقيت
          الجلسة وحده.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          GOLD TRADING
      ===================================================== */}

      <ArticleSection
        id="gold-trading"
        title="تداول الذهب خلال جلسة نيويورك"
      >

        <Paragraph>
          تعد الجلسة الأمريكية فترة مهمة
          لمتابعة أسعار الذهب مقابل الدولار
          الأمريكي، إذ تتزامن مع نشاط أسواق
          المعادن الأمريكية وصدور مؤشرات
          الاقتصاد والسياسة النقدية.
        </Paragraph>

        <GoldTradingFactors />

        <Paragraph>
          وقد تشهد أسعار الذهب تحركات
          حادة عند اختلاف بيانات التضخم
          أو التوظيف عن توقعات الأسواق،
          أو عند صدور تصريحات مفاجئة
          من مسؤولي الاحتياطي الفيدرالي.
        </Paragraph>

        <Note title="ساعات تداول الذهب ليست مطابقة للفوركس">
          قد تختلف ساعات تداول الذهب وعقود
          الفروقات المرتبطة به عن الساعات
          المرجعية لجلسات الفوركس. كما قد
          يطبق الوسيط فترات توقف يومية
          أو جداول خاصة بالعطلات.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
          ECONOMIC NEWS
      ===================================================== */}

      <ArticleSection
        id="economic-events"
        title="أهم الأخبار الاقتصادية المؤثرة على جلسة نيويورك"
      >

        <Paragraph>
          تتأثر الجلسة الأمريكية بصورة خاصة
          بالبيانات التي تغير توقعات المستثمرين
          تجاه الاقتصاد الأمريكي ومسار أسعار
          الفائدة. ويوضح الجدول أبرز المؤشرات
          التي تستحق المتابعة.
        </Paragraph>

        <EconomicEventsTable />

        <Paragraph>
          لا تقتصر أهمية الخبر الاقتصادي
          على القراءة الفعلية وحدها، بل تشمل
          الفرق بينها وبين توقعات السوق
          والقراءة السابقة، بالإضافة إلى
          التفاصيل والتعديلات المصاحبة للإصدار.
        </Paragraph>

        <EconomicCalendarCTA />

        <Paragraph>
          ويمكن أيضاً متابعة{" "}
          <InternalLink href={LINKS.interestRates}>
            أسعار الفائدة العالمية
          </InternalLink>{" "}
          لفهم الفروقات بين السياسات النقدية
          وتأثيرها المحتمل على أزواج العملات.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9
          FOREX SESSION VS STOCK EXCHANGE
      ===================================================== */}

      <ArticleSection
        id="forex-vs-stock-market"
        title="ما الفرق بين جلسة نيويورك للفوركس والبورصة الأمريكية؟"
      >

        <Paragraph>
          يخلط بعض المتداولين بين الجلسة
          الأمريكية في سوق الفوركس وساعات
          عمل بورصة نيويورك وناسداك، رغم
          اختلاف طبيعة الأسواق ومواعيد
          التداول الرئيسية.
        </Paragraph>

        <ForexVsStockMarket />

        <Paragraph>
          إذا كنت ترغب في معرفة ساعات
          تداول الأسهم الأمريكية والعطلات
          الرسمية والتداول قبل افتتاح
          السوق وبعد إغلاقه، يمكنك الرجوع
          إلى دليل{" "}
          <InternalLink href={LINKS.usStockMarket}>
            مواعيد فتح وإغلاق البورصة الأمريكية
          </InternalLink>.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="الأسئلة الشائعة حول جلسة نيويورك"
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

      {/* =====================================================
          SECTION 11
          CONCLUSION AND SOURCES
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        title="الخلاصة"
      >

        <Paragraph>
          تمتد جلسة نيويورك في الفوركس
          من الثامنة صباحاً إلى الخامسة
          مساءً بتوقيت نيويورك، وتتميز
          بتداخلها مع جلسة لندن وتأثرها
          بالبيانات الاقتصادية الأمريكية
          وتحركات الدولار.
        </Paragraph>

        <Paragraph>
          بالنسبة للمتداول العربي، يساعد
          فهم تغير التوقيت الصيفي والشتوي
          ومواعيد الأخبار على تنظيم متابعة
          الأسواق بصورة أفضل، مع مراعاة
          أن زيادة النشاط والسيولة لا تعني
          بالضرورة انخفاض مخاطر التداول.
        </Paragraph>

        <SubHeading>
          المصادر الرسمية
        </SubHeading>

        <ArticleSources />

        <Note title="تنبيه بشأن مخاطر التداول">
          هذه المقالة لأغراض تعليمية ومعلوماتية،
          ولا تمثل توصية استثمارية أو توصية
          بالتداول خلال ساعات معينة. ينطوي
          تداول الفوركس وعقود الفروقات على
          مخاطر مرتفعة وقد يؤدي إلى خسارة
          رأس المال.
        </Note>

      </ArticleSection>

    </ArticleLayout>
  );
}