import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
  SubHeading,
  Paragraph,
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
   BROKER NEWS
   XS FOREX TRADERS SUMMIT DUBAI 2026
========================================================= */

const SLUG = "xs-forex-traders-summit-dubai-2026";

const CATEGORY = "أخبار شركات الفوركس";

const CATEGORY_HREF = "/forex-broker-news";

const HERO_IMAGE =
  "/articles/DSC08091.jpg";

const ARTICLE = {
  title:
    "شركة XS تحصد 3 جوائز في قمة دبي لمتداولي الفوركس 2026",

  seoTitle:
    "شركة XS تحصد 3 جوائز في قمة دبي لمتداولي الفوركس 2026",

  shortTitle:
    "XS تحصد 3 جوائز في دبي",

  description:
    "حصدت شركة XS.com ثلاث جوائز خلال قمة دبي لمتداولي الفوركس 2026، من بينها جائزة العلامة التجارية العالمية الأكثر موثوقية، خلال الحدث الذي نظمته سمارت فيجن يومي 24 و25 نوفمبر.",

  subcategory: "أخبار الشركات",

  author: "فريق تحرير بروكر العرب",

  published: "2026-11-30",

  modified: "2026-11-30",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  broker:
    "/brokers/xs",

  event:
    "/events/forex-traders-expo-summit-dubai-2026",

  events:
    "/events",

  licenses:
    "/licenses#license-search",

  compare:
    "/compare",

  brokers:
    "/brokers",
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
    "فريق شركة XS.com خلال حفل توزيع الجوائز في قمة دبي لمتداولي الفوركس 2026",

  hasTranslation: true,

  tags: [
    "XS",
    "أخبار شركات التداول",
    "معارض الفوركس",
    "دبي",
    "الإمارات",
    "جوائز شركات الفوركس",
    "Smart Vision",
  ],

  keywords: [
    "أخبار شركة XS",
    "شركة اكس اس",
    "شركة إكس أس",
    "جوائز شركة XS 2026",
    "معرض الفوركس دبي 2026",
    "قمة دبي لمتداولي الفوركس",
    "معارض الفوركس في الإمارات",
    "جوائز شركات التداول",
    "XS Dubai 2026",
    "Forex Traders Summit Dubai 2026",
  ],

  about: [
  {
    "@type": "Organization",
    name: "XS.com",
    url: "https://www.xs.com/",
  },
  {
    "@type": "Organization",
    name: "Smart Vision",
  },
  {
    "@type": "Thing",
    name: "Forex Traders Summit Dubai 2026",
  },
  {
    "@type": "Thing",
    name: "Forex Broker Awards",
  },
  {
    "@type": "Thing",
    name: "Dubai",
  },
],

  sources: [],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  {
    id: "xs-awards",
    label: "الجوائز الثلاث التي حصلت عليها XS",
  },
  {
    id: "xs-participation",
    label: "مشاركة XS في قمة دبي 2026",
  },
  {
    id: "official-statements",
    label: "تصريحات الشركة والجهة المنظمة",
  },
  {
    id: "dubai-forex-summit",
    label: "نبذة عن قمة دبي لمتداولي الفوركس",
  },
  {
    id: "about-xs",
    label: "نبذة عن شركة XS وتقييمها",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "sources",
    label: "مصادر الخبر",
  },
];

/* =========================================================
   AWARDS DATA
========================================================= */

const awards = [
  {
    number: "01",

    title:
      "العلامة التجارية العالمية الأكثر موثوقية",

    titleEn:
      "Most Trusted Global Brand",

    description:
      "جائزة ضمن فئة العلامات التجارية العالمية، منحتها الجهة المنظمة لشركة XS خلال حفل ختام القمة.",

    color: "#a47b26",

    background: "#fffcf4",

    border: "#e8d9ae",
  },
  {
    number: "02",

    title:
      "الوسيط الأكثر شعبية في الشرق الأوسط وشمال أفريقيا",

    titleEn:
      "Most Popular Broker in MENA",

    description:
      "تكريم إقليمي يرتبط بحضور العلامة التجارية للشركة في أسواق الشرق الأوسط وشمال أفريقيا.",

    color: "#176ac8",

    background: "#f1f6fc",

    border: "#cfdef0",
  },
  {
    number: "03",

    title:
      "وسيط التداول المفضل في آسيا",

    titleEn:
      "Preferred Broker in Asia",

    description:
      "جائزة ضمن الفئات المخصصة لحضور شركات الوساطة المالية في الأسواق الآسيوية.",

    color: "#13816e",

    background: "#f0faf7",

    border: "#cce8df",
  },
];

/* =========================================================
   TROPHY ICON
========================================================= */

function TrophyIcon({
  color = "currentColor",
}: {
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="38"
      height="38"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >

      <path d="M15 7h18v10c0 8-4 13-9 13s-9-5-9-13V7Z" />

      <path d="M15 11H7v5c0 7 5 10 10 10" />

      <path d="M33 11h8v5c0 7-5 10-10 10" />

      <path d="M24 30v10" />

      <path d="M16 40h16" />

      <path d="M13 44h22" />

      <path d="m24 12 1.8 3.7 4.1.6-3 2.9.7 4.1-3.6-1.9-3.6 1.9.7-4.1-3-2.9 4.1-.6L24 12Z" />

    </svg>
  );
}

/* =========================================================
   THREE AWARDS SHOWCASE
========================================================= */

function XSAwardsShowcase() {
  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white">

      {/* HEADER */}

      <div className="bg-gradient-to-l from-[#102747] to-[#314c66] px-4 py-6 text-center text-white sm:px-6">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">

          <TrophyIcon color="#e6c16f" />

        </div>

        <div className="mt-4 text-[12px] font-bold text-slate-300">

          Forex Traders Summit Dubai 2026

        </div>

        <h3 className="mt-2 text-[21px] font-black leading-9 sm:text-[27px]">

          ثلاث جوائز لشركة XS.com

        </h3>

        <p className="mt-2 text-[12px] leading-7 text-slate-200">

          تكريم ضمن الفئات العالمية والإقليمية
          والآسيوية في قمة دبي لمتداولي الفوركس

        </p>

      </div>

      {/* AWARDS */}

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 md:grid-cols-3 md:p-4">

        {awards.map((award) => (

          <div
            key={award.number}
            className="relative flex min-w-0 flex-col overflow-hidden rounded-[14px] border bg-white p-4 text-center sm:p-5"
            style={{
              borderColor: award.border,
            }}
          >

            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{
                backgroundColor: award.color,
              }}
            />

            {/* MOBILE AND DESKTOP AWARD HEADER */}

            <div className="flex items-center gap-4 text-right md:flex-col md:gap-3 md:text-center">

              <div
                className="flex h-[65px] w-[65px] shrink-0 items-center justify-center rounded-2xl border md:h-[80px] md:w-[80px]"
                style={{
                  backgroundColor: award.background,
                  borderColor: award.border,
                }}
              >

                <TrophyIcon color={award.color} />

              </div>

              <div className="min-w-0 flex-1">

                <h3
                  className="!m-0 text-[14px] font-black leading-7 sm:text-[16px] md:min-h-[85px]"
                  style={{
                    color: award.color,
                  }}
                >

                  {award.title}

                </h3>

                <div
                  dir="ltr"
                  className="mt-2 text-[10px] font-bold leading-5 text-slate-500 md:min-h-[40px]"
                >

                  {award.titleEn}

                </div>

              </div>

            </div>

            <div className="mt-4 border-t border-slate-100 pt-3">

              <p className="!m-0 text-[12px] leading-7 text-slate-600">

                {award.description}

              </p>

            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-center text-[11px] leading-6 text-slate-500">

        أسماء الجوائز وفق البيان الصحفي الصادر عن
        شركة XS.com. الجوائز مقدمة من الجهة المنظمة
        للحدث وليست تقييمات صادرة عن بروكر العرب.

      </div>

    </div>
  );
}

/* =========================================================
   EVENT INFORMATION
========================================================= */

const eventInformation = [
  {
    label: "اسم الحدث",

    value:
      "Forex Traders Summit Dubai 2026",
  },
  {
    label: "تاريخ الانعقاد",

    value:
      "24 – 25 نوفمبر 2026",
  },
  {
    label: "الدولة",

    value:
      "الإمارات العربية المتحدة",
  },
  {
    label: "المدينة",

    value:
      "دبي",
  },
  {
    label: "مكان الانعقاد",

    value:
      "Festival Arena Dubai",
  },
  {
    label: "الجهة المنظمة",

    value:
      "Smart Vision – سمارت فيجن",
  },
];

/* =========================================================
   EVENT SHOWCASE
========================================================= */

function DubaiEventCard() {
  return (
    <aside className="!my-7 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white">

      {/* EVENT HEADER */}

      <div className="bg-gradient-to-l from-[#102747] to-[#345470] p-4 text-white sm:p-6">

        <div className="flex items-center gap-3">

          <img
            src="https://flagcdn.com/ae.svg"
            alt="علم الإمارات العربية المتحدة"
            loading="lazy"
            className="!m-0 !h-9 !w-14 shrink-0 rounded-sm object-cover"
          />

          <div className="min-w-0">

            <div className="text-[11px] font-bold text-slate-300">

              دليل معارض ومؤتمرات الفوركس

            </div>

            <div className="mt-1 text-[12px] font-bold text-white">

              دبي – الإمارات العربية المتحدة

            </div>

          </div>

        </div>

        <h3 className="mt-4 text-[19px] font-black leading-9 sm:text-[25px]">

          قمة ومعرض دبي لمتداولي الفوركس 2026

        </h3>

        <div
          dir="ltr"
          className="mt-2 text-right text-[11px] font-medium text-slate-300 sm:text-[13px]"
        >

          Forex Traders Expo & Summit Dubai 2026

        </div>

      </div>

      {/* EVENT DETAILS */}

      <div className="grid grid-cols-1 gap-2.5 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-5">

        {eventInformation.map((item) => (

          <div
            key={item.label}
            className="flex min-w-0 flex-col justify-center rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            <span className="text-[11px] font-bold text-slate-500">

              {item.label}

            </span>

            <span className="mt-2 text-[13px] font-black leading-7 text-[#102747] sm:text-[14px]">

              {item.value}

            </span>

          </div>

        ))}

      </div>

      {/* EVENT DESCRIPTION AND LINKS */}

      <div className="border-t border-[#dce6ef] p-4 sm:p-6">

        <p className="!m-0 text-[13px] leading-8 text-slate-600">

          تعرف على تفاصيل الحدث والجهة المنظمة
          ومكان الانعقاد من خلال صفحة المعرض
          المخصصة ضمن دليل معارض ومؤتمرات
          الفوركس في بروكر العرب.

        </p>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">

          <Link
            href={LINKS.event}
            className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#176ac8] px-3 py-2 text-center text-[12px] font-black text-white transition hover:bg-[#1058a9]"
          >

            تفاصيل معرض دبي 2026 ←

          </Link>

          <Link
            href={LINKS.events}
            className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-3 py-2 text-center text-[12px] font-black text-[#176ac8] transition hover:bg-blue-50"
          >

            جميع معارض الفوركس ←

          </Link>

        </div>

      </div>

    </aside>
  );
}

/* =========================================================
   OFFICIAL STATEMENTS
========================================================= */

const officialStatements = [
  {
    name: "وائل حماد",

    position:
      "المدير التجاري الدولي في XS.com",

    organisation: "XS.com",

    initials: "XS",

    summary:
      "أوضح حماد أن حصول الشركة على الجوائز الثلاث يعكس، من وجهة نظره، حضور العلامة التجارية عالمياً وإقليمياً، مشيراً إلى أهمية دعم العملاء والشركاء ومواصلة الاستثمار في تطوير الخدمات التي تقدمها المجموعة.",

    color: "#139e83",

    background: "#edf9f5",
  },
  {
    name: "الدكتور محمد النظامي",

    position:
      "رئيس مجلس إدارة سمارت فيجن",

    organisation: "Smart Vision",

    initials: "SV",

    summary:
      "أشار النظامي إلى أن حصول XS على تكريم ضمن الفئات العالمية والإقليمية والآسيوية خلال الحدث نفسه يمثل إنجازاً لافتاً، وقدم تهنئته لفريق الشركة بمناسبة حصوله على الجوائز.",

    color: "#176ac8",

    background: "#edf4fc",
  },
];

function OfficialStatements() {
  return (
    <div className="!my-7 space-y-3">

      {officialStatements.map((statement) => (

        <div
          key={statement.name}
          className="overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center gap-3 border-b border-[#dce6ef] bg-[#f5f8fc] p-4 sm:p-5">

            <div
              dir="ltr"
              className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl text-[18px] font-black sm:h-[60px] sm:w-[60px] sm:text-[22px]"
              style={{
                color: statement.color,
                backgroundColor: statement.background,
              }}
            >

              {statement.initials}

            </div>

            <div className="min-w-0 flex-1">

              <h3 className="!m-0 text-[15px] font-black leading-7 text-[#102747] sm:text-[17px]">

                {statement.name}

              </h3>

              <div className="mt-1 text-[11px] font-medium leading-6 text-slate-500 sm:text-[12px]">

                {statement.position}

              </div>

            </div>

          </div>

          <div className="relative p-4 sm:p-5">

            <div className="mb-3 text-[11px] font-black text-[#176ac8]">

              ملخص التصريح

            </div>

            <p className="!m-0 text-[13px] leading-8 text-slate-600 sm:text-[14px]">

              {statement.summary}

            </p>

          </div>

        </div>

      ))}

      <p className="text-center text-[11px] leading-6 text-slate-500">

        ملخص تصريحات المسؤولين الواردة في البيان
        الصحفي الصادر عن شركة XS.com.

      </p>

    </div>
  );
}

/* =========================================================
   BROKER DATA — SUPABASE
========================================================= */

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

async function getXSBroker(): Promise<ArticleBroker | null> {
  try {

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("brokers")
      .select(
        "slug, name, name_en, logo, rating, real_account_url"
      )
      .eq("slug", "xs")
      .eq("publication_status", "published")
      .eq("is_full_review", true)
      .maybeSingle();

    if (error) {

      console.error(
        "XS news article broker:",
        error.message
      );

      return null;
    }

    return (data as ArticleBroker) || null;

  } catch (error) {

    console.error(
      "XS news article broker request failed:",
      error
    );

    return null;
  }
}

/* =========================================================
   SAFE ACCOUNT URL
========================================================= */

function getSafeAccountUrl(
  url: string | null
) {
  if (!url) return null;

  try {

    const parsed = new URL(url);

    if (parsed.protocol !== "https:") {

      return null;

    }

    return parsed.href;

  } catch {

    return null;

  }
}

/* =========================================================
   BROKER REVIEW CARD
========================================================= */

function XSBrokerReviewCard({
  broker,
}: {
  broker: ArticleBroker | null;
}) {
  if (!broker) {

    return (

      <aside className="!my-7 rounded-[16px] border border-[#dce6ef] bg-[#f1f6fc] p-5">

        <h3 className="text-[18px] font-black text-[#102747]">

          تقييم شركة XS على بروكر العرب

        </h3>

        <p className="mt-3 text-[13px] leading-7 text-slate-600">

          تعرف على تراخيص الشركة وأنواع الحسابات
          وتكاليف التداول ضمن التقييم المستقل.

        </p>

        <Link
          href={LINKS.broker}
          className="mt-4 flex min-h-[44px] items-center justify-center rounded-lg bg-[#176ac8] px-4 text-center text-[12px] font-black text-white hover:bg-[#1058a9]"
        >

          اقرأ تقييم شركة XS ←

        </Link>

      </aside>

    );
  }

  const name =
    broker.name_en ||
    broker.name ||
    "XS";

  const accountUrl =
    getSafeAccountUrl(
      broker.real_account_url
    );

  const rating =
    broker.rating != null &&
    Number.isFinite(Number(broker.rating))
      ? Number(broker.rating)
      : null;

  return (
    <aside className="!my-8 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-white shadow-sm">

      {/* HEADER */}

      <div className="bg-gradient-to-l from-[#102747] to-[#345470] px-4 py-5 text-white sm:px-6">

        <div className="text-[11px] font-black text-slate-300">

          تقييمات شركات التداول

        </div>

        <h3 className="mt-2 text-[19px] font-black leading-9 sm:text-[24px]">

          تعرف على تقييم شركة XS.com

        </h3>

        <p className="mt-2 text-[12px] leading-7 text-slate-200">

          تقييم مستقل يشمل التراخيص والحسابات
          وتكاليف التداول والخدمات المقدمة للعملاء.

        </p>

      </div>

      {/* ==========================================
          MOBILE BROKER CARD
      ========================================== */}

      <div className="bg-[#f5f8fc] p-3 sm:hidden">

        <div className="overflow-hidden rounded-[13px] border border-[#dce6ef] bg-white p-3">

          <div className="flex items-center justify-between gap-3">

            {/* MOBILE LOGO */}

            <Link
              href={LINKS.broker}
              className="flex h-[85px] min-w-0 flex-1 items-center justify-center overflow-hidden"
            >

              {broker.logo ? (

                <img
                  src={broker.logo}
                  alt={`شعار شركة ${name}`}
                  loading="lazy"
                  className="!m-0 !block !h-[74px] !w-[165px] !max-w-full !rounded-none object-contain"
                  style={{
                    transform: "scale(1.85)",
                  }}
                />

              ) : (

                <span
                  dir="ltr"
                  className="text-[24px] font-black text-[#102747]"
                >

                  {name}

                </span>

              )}

            </Link>

            {/* MOBILE RATING */}

            <div className="flex h-[65px] w-[85px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc]">

              <div
                dir="ltr"
                className="flex items-center justify-center gap-1"
              >

                <span className="text-[24px] font-black leading-none tabular-nums text-[#176ac8]">

                  {rating !== null
                    ? rating.toFixed(2)
                    : "—"}

                </span>

                <span className="text-[17px] text-amber-500">

                  ★

                </span>

              </div>

              <span className="mt-2 text-[10px] font-bold text-slate-500">

                التقييم من 5

              </span>

            </div>

          </div>

          {/* MOBILE BUTTONS */}

          <div className="mt-2 grid grid-cols-2 gap-2">

            {accountUrl && (

              <a
                href={accountUrl}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="flex min-h-[42px] items-center justify-center rounded-lg bg-[#176ac8] px-2 py-2 text-center text-[12px] font-black text-white transition hover:bg-[#1058a9]"
              >

                فتح حساب

              </a>

            )}

            <Link
              href={LINKS.broker}
              className={`flex min-h-[42px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-2 py-2 text-center text-[12px] font-black text-[#176ac8] transition hover:bg-blue-50 ${
                !accountUrl ? "col-span-2" : ""
              }`}
            >

              تقييم الشركة

            </Link>

          </div>

        </div>

      </div>

      {/* ==========================================
          DESKTOP AND TABLET BROKER CARD
      ========================================== */}

      <div className="hidden bg-[#f5f8fc] p-4 sm:block sm:p-5">

        <div className="flex items-stretch gap-5 rounded-[15px] border border-[#dce6ef] bg-white p-5 lg:gap-7">

          {/* LOGO AND RATING */}

          <div className="flex w-[185px] shrink-0 flex-col items-center justify-center border-l border-slate-200 pl-4 lg:w-[225px] lg:pl-6">

            <Link
              href={LINKS.broker}
              className="flex h-[100px] w-full items-center justify-center overflow-hidden lg:h-[115px]"
            >

              {broker.logo ? (

                <img
                  src={broker.logo}
                  alt={`شعار شركة ${name}`}
                  loading="lazy"
                  className="!m-0 !block !h-full !w-full !max-w-none !rounded-none object-contain"
                  style={{
                    transform: "scale(1.65)",
                  }}
                />

              ) : (

                <span
                  dir="ltr"
                  className="text-[26px] font-black text-[#102747]"
                >

                  {name}

                </span>

              )}

            </Link>

            <div className="mt-3 w-full rounded-xl border border-blue-100 bg-[#edf4fc] p-3 text-center">

              <div
                dir="ltr"
                className="flex items-center justify-center gap-2"
              >

                <span className="text-[29px] font-black leading-none tabular-nums text-[#176ac8]">

                  {rating !== null
                    ? rating.toFixed(2)
                    : "—"}

                </span>

                <span className="text-[22px] text-amber-500">

                  ★

                </span>

                <span className="text-[11px] font-bold text-slate-500">

                  / 5

                </span>

              </div>

              <div className="mt-2 text-[10px] font-bold text-slate-500">

                تقييم بروكر العرب

              </div>

            </div>

          </div>

          {/* BROKER INFORMATION */}

          <div className="flex min-w-0 flex-1 flex-col justify-center">

            <h3 className="!m-0 text-[19px] font-black leading-8 text-[#102747] lg:text-[23px]">

              تقييم شركة إكس أس XS.com

            </h3>

            <div className="mt-3 flex flex-wrap gap-2">

              {[
                "التراخيص المالية",
                "أنواع الحسابات",
                "منصات التداول",
                "الرسوم والسبريد",
              ].map((item) => (

                <span
                  key={item}
                  className="rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold text-[#176ac8]"
                >

                  {item}

                </span>

              ))}

            </div>

            <p className="my-4 text-[13px] leading-8 text-slate-600">

              اطلع على مراجعة بروكر العرب المستقلة
              لشركة XS، وتعرف على الكيانات القانونية
              والتراخيص المالية والحسابات المتاحة
              وتكاليف التداول ووسائل الإيداع والسحب.

            </p>

            {/* DESKTOP BUTTONS */}

            <div className="mt-auto grid grid-cols-2 gap-3">

              {accountUrl && (

                <a
                  href={accountUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="flex min-h-[45px] items-center justify-center rounded-lg bg-[#176ac8] px-3 py-2 text-center text-[13px] font-black text-white transition hover:bg-[#1058a9]"
                >

                  فتح حساب

                </a>

              )}

              <Link
                href={LINKS.broker}
                className={`flex min-h-[45px] items-center justify-center rounded-lg border border-[#176ac8] bg-white px-3 py-2 text-center text-[13px] font-black text-[#176ac8] transition hover:bg-blue-50 ${
                  !accountUrl ? "col-span-2" : ""
                }`}
              >

                اقرأ التقييم الكامل

              </Link>

            </div>

          </div>

        </div>

      </div>

      {/* EDITORIAL AND AFFILIATE DISCLOSURE */}

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-[10px] leading-6 text-slate-500 sm:text-[11px]">

        التقييم المعروض صادر عن بروكر العرب
        وفق منهجية تقييم شركات التداول، وهو
        مستقل عن الجوائز التي حصلت عليها الشركة.
        قد يحصل الموقع على عمولة من بعض روابط
        الإحالة. تداول عقود الفروقات ينطوي على
        مخاطر مرتفعة وقد يؤدي إلى خسارة رأس المال.

      </div>

    </aside>
  );
}

/* =========================================================
   EDITORIAL SOURCE
========================================================= */

function EditorialSource() {
  return (
    <div className="!my-7 rounded-[14px] border border-[#dce6ef] bg-[#f8fafc] p-4 sm:p-5">

      <div className="flex items-start gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#176ac8]">

          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >

            <path d="M6 2h9l5 5v15H6z" />

            <path d="M15 2v6h5" />

            <path d="M9 12h8M9 16h8" />

          </svg>

        </div>

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[14px] font-black leading-7 text-[#102747]">

            مصدر الخبر

          </h3>

          <p className="mt-2 text-[12px] leading-7 text-slate-600">

            البيان الصحفي الصادر عن مجموعة XS.com
            بتاريخ 30 نوفمبر 2026، بشأن نتائج
            مشاركتها في قمة دبي لمتداولي الفوركس
            2026.

          </p>

          <p className="mt-2 text-[11px] leading-7 text-slate-500">

            أعيدت صياغة الخبر لأغراض التغطية
            التحريرية، مع الحفاظ على المعلومات
            الأساسية ونسب التصريحات إلى أصحابها.

          </p>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function XSForexTradersSummitDubai2026Page() {

  const broker =
    await getXSBroker();

  return (

    <ArticleLayout

      language="ar"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.description}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="خبر وتحليل"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={
        ARTICLE_SEO.imageAlt ||
        ARTICLE.title
      }

      heroImageCaption="فريق شركة XS.com خلال حفل توزيع الجوائز في قمة دبي لمتداولي الفوركس 2026 – الصورة الصحفية للشركة"

      contents={contents}

      structuredData={
        <ArticleStructuredData
          config={ARTICLE_SEO}
        />
      }

      introduction={

        <>

          <Paragraph>

            أعلنت شركة

            {" "}

            <Link
              href={LINKS.broker}
              className="font-black text-[#176ac8] hover:underline"
            >

              إكس أس XS.com

            </Link>

            {" "}

            حصولها على ثلاث جوائز خلال فعاليات
            قمة دبي لمتداولي الفوركس 2026،
            التي أقيمت يومي 24 و25 نوفمبر
            في فيستيفال أرينا دبي، بتنظيم
            من شركة سمارت فيجن.

          </Paragraph>

          <Paragraph>

            وشمل التكريم ثلاث فئات مختلفة
            على المستويات العالمية والإقليمية
            والآسيوية، وذلك خلال حفل توزيع
            الجوائز الذي أقيم في ختام الحدث،
            وفقاً للبيان الصحفي الصادر عن
            الشركة بتاريخ 30 نوفمبر 2026.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          01. XS AWARDS
      ====================================================== */}

      <ArticleSection
        id="xs-awards"
        eyebrow="جوائز شركات التداول"
        title="الجوائز الثلاث التي حصلت عليها شركة XS"
      >

        <Paragraph>

          حصلت مجموعة XS.com خلال مشاركتها
          في القمة على ثلاث جوائز قدمتها
          الجهة المنظمة، وشملت فئات تتعلق
          بالعلامة التجارية وحضور الشركة
          في الأسواق الإقليمية والآسيوية.

        </Paragraph>

        <XSAwardsShowcase />

        <Paragraph>

          وجاء الإعلان عن الجوائز ضمن
          البيان الصحفي الذي أصدرته الشركة
          عقب انتهاء فعاليات المعرض، والذي
          سلط الضوء على مشاركتها في الحدث
          وتواصلها مع المتخصصين في قطاع
          الخدمات المالية والتداول.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          02. XS PARTICIPATION
      ====================================================== */}

      <ArticleSection
        id="xs-participation"
        eyebrow="مشاركة الشركات"
        title="مشاركة XS في قمة دبي لمتداولي الفوركس 2026"
      >

        <Paragraph>

          شهدت مشاركة XS في قمة دبي لقاءات
          مع عدد من المتخصصين في قطاع الوساطة
          المالية وممثلي الأسواق وشركاء الأعمال،
          بهدف تبادل الرؤى حول التطورات في
          صناعة التداول والخدمات المالية.

        </Paragraph>

        <Paragraph>

          ووفقاً للبيان الصادر عن الشركة،
          أتاحت الفعالية لممثلي XS فرصة
          استعراض حلول التداول متعددة الأصول
          والبنية التحتية التقنية التي تعتمد
          عليها المجموعة، إلى جانب بحث فرص
          التعاون والشراكات في الأسواق
          الإقليمية والدولية.

        </Paragraph>

        <SubHeading>

          أبرز محاور مشاركة الشركة

        </SubHeading>

        <ArticleList
          items={[
            "التواصل مع المتخصصين في قطاع التداول والخدمات المالية.",
            "استعراض حلول التداول متعددة الأصول.",
            "مناقشة التطورات التقنية في قطاع الوساطة المالية.",
            "بحث فرص التعاون والشراكات التجارية.",
            "المشاركة في حفل توزيع الجوائز في ختام القمة.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          03. OFFICIAL STATEMENTS
      ====================================================== */}

      <ArticleSection
        id="official-statements"
        eyebrow="تصريحات رسمية"
        title="تصريحات إدارة XS والجهة المنظمة للمعرض"
      >

        <Paragraph>

          تضمن البيان الصحفي تصريحات من
          الإدارة التجارية الدولية لشركة
          XS، إلى جانب تعليق من رئيس
          مجلس إدارة سمارت فيجن، الجهة
          المنظمة لقمة دبي لمتداولي الفوركس.

        </Paragraph>

        <OfficialStatements />

      </ArticleSection>

      {/* =====================================================
          04. DUBAI FOREX SUMMIT
      ====================================================== */}

      <ArticleSection
        id="dubai-forex-summit"
        eyebrow="معارض ومؤتمرات الفوركس"
        title="نبذة عن قمة دبي لمتداولي الفوركس 2026"
      >

        <Paragraph>

          أقيمت

          {" "}

          <Link
            href={LINKS.event}
            className="font-black text-[#176ac8] hover:underline"
          >

            قمة ومعرض دبي لمتداولي الفوركس 2026

          </Link>

          {" "}

          في فيستيفال أرينا دبي يومي
          24 و25 نوفمبر، بتنظيم من شركة
          سمارت فيجن المتخصصة في تنظيم
          المؤتمرات والفعاليات المرتبطة
          بالأسواق المالية.

        </Paragraph>

        <Paragraph>

          وتوفر مثل هذه المعارض مساحة
          للتواصل بين شركات الوساطة المالية
          ومقدمي التكنولوجيا والمتداولين
          والمتخصصين في القطاع، إلى جانب
          مناقشة التطورات في صناعة الفوركس
          والاستثمار والخدمات المالية.

        </Paragraph>

        <DubaiEventCard />

        <Paragraph>

          ويمكن متابعة المزيد من الفعاليات
          المالية والمؤتمرات المتخصصة من
          خلال قسم

          {" "}

          <Link
            href={LINKS.events}
            className="font-black text-[#176ac8] hover:underline"
          >

            معارض ومؤتمرات الفوركس

          </Link>

          {" "}

          على بروكر العرب، والذي يضم
          صفحات مخصصة للفعاليات في
          عدد من الأسواق الدولية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          05. ABOUT XS AND BROKER REVIEW
      ====================================================== */}

      <ArticleSection
        id="about-xs"
        eyebrow="عن شركة التداول"
        title="نبذة عن شركة XS.com وتقييمها على بروكر العرب"
      >

        <Paragraph>

          XS.com هي مجموعة تعمل في
          مجال الوساطة المالية متعددة
          الأصول، وتقدم خدمات التداول
          على مجموعة من الأسواق والأدوات
          المالية، تشمل العملات والمعادن
          والمؤشرات والأسهم والطاقة وغيرها
          من المنتجات، بحسب الكيان القانوني
          وشروط الخدمة في كل دولة.

        </Paragraph>

        <Paragraph>

          ويقدم بروكر العرب تقييماً
          مستقلاً للشركة يشمل تراخيصها
          المالية وأنواع حسابات التداول
          والمنصات المتاحة وتكاليف التداول
          ووسائل الإيداع والسحب.

        </Paragraph>

        <Note title="الجوائز والتقييم المستقل">

          الجوائز المذكورة في هذا الخبر
          صادرة عن الجهة المنظمة للمعرض،
          ولا تعد بديلاً عن التحقق من
          التراخيص المالية أو دراسة
          شروط التداول ومخاطره.

          ولا يعني الحصول على جائزة
          تغيير تقييم الشركة تلقائياً
          على بروكر العرب.

        </Note>

        <Paragraph>

          ويمكن للمتداولين استخدام

          {" "}

          <Link
            href={LINKS.licenses}
            className="font-bold text-[#176ac8] hover:underline"
          >

            أداة التحقق من تراخيص شركات التداول

          </Link>

          {" "}

          أو الاطلاع على

          {" "}

          <Link
            href={LINKS.compare}
            className="font-bold text-[#176ac8] hover:underline"
          >

            مقارنات شركات الوساطة المالية

          </Link>

          {" "}

          قبل اختيار الشركة المناسبة
          لاحتياجاتهم.

        </Paragraph>

                <XSBrokerReviewCard broker={broker} />

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول جوائز شركة XS في دبي"
      >

        <div className="space-y-3">

          <FAQItem
            question="كم جائزة حصلت عليها شركة XS في قمة دبي 2026؟"
          >

            حصلت شركة XS.com على ثلاث جوائز
            خلال قمة دبي لمتداولي الفوركس 2026،
            وفقاً للبيان الصحفي الصادر عن الشركة.

          </FAQItem>

          <FAQItem
            question="ما الجوائز التي حصلت عليها شركة XS؟"
          >

            حصلت الشركة على جائزة العلامة التجارية
            العالمية الأكثر موثوقية، وجائزة الوسيط
            الأكثر شعبية في الشرق الأوسط وشمال
            أفريقيا، وجائزة وسيط التداول المفضل
            في آسيا.

          </FAQItem>

          <FAQItem
            question="متى أقيمت قمة دبي لمتداولي الفوركس 2026؟"
          >

            أقيمت القمة يومي 24 و25 نوفمبر 2026
            في فيستيفال أرينا دبي، بتنظيم من
            شركة سمارت فيجن.

          </FAQItem>

          <FAQItem
            question="هل تؤثر جوائز XS على تقييمها في بروكر العرب؟"
          >

            لا، يعتمد تقييم بروكر العرب على
            منهجية مستقلة تشمل التراخيص المالية
            وشروط التداول والرسوم والخدمات
            المقدمة للعملاء، وليس على الجوائز
            التي تحصل عليها شركات التداول.

          </FAQItem>

          <FAQItem
            question="أين يمكن متابعة معارض الفوركس القادمة؟"
          >

            يمكن متابعة المعارض والمؤتمرات المالية
            من خلال قسم{" "}

            <Link
              href={LINKS.events}
              className="font-bold text-[#176ac8] hover:underline"
            >
              معارض ومؤتمرات الفوركس
            </Link>

            {" "}على بروكر العرب.

          </FAQItem>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          OFFICIAL SOURCES
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المراجع والتحقق"
        title="مصادر الخبر"
      >

        <Paragraph>

          يستند هذا الخبر إلى البيان الصحفي الصادر
          عن مجموعة XS.com بشأن مشاركتها في قمة
          دبي لمتداولي الفوركس 2026، وحصولها على
          ثلاث جوائز خلال حفل ختام الحدث.

        </Paragraph>

        <EditorialSource />

        <div className="mt-7 rounded-[12px] border border-[#e3eaf1] bg-[#f8fafc] p-4 sm:p-5">

          <p className="text-[12px] leading-7 text-[#64748b] sm:text-[13px]">

            <strong className="text-[#102747]">
              إخلاء المسؤولية:
            </strong>

            {" "}أعد فريق تحرير بروكر العرب هذا
            المحتوى لأغراض إخبارية وتثقيفية فقط،
            ولا يمثل توصية استثمارية أو دعوة
            لشراء أو بيع أي أداة مالية. ولا تعد
            الجوائز التي تحصل عليها شركات التداول
            ضماناً لأمان الأموال أو جودة الخدمات.
            ويخضع توفر المنتجات والخدمات للمتطلبات
            التنظيمية والجغرافية وشروط الكيان
            القانوني المعني.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */

/* ================= END ARTICLE ================= */