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
  "إكس أس دوت كوم تحصد 3 جوائز في قمة دبي للفوركس 2026",

seoTitle:
  "إكس أس دوت كوم تحصد 3 جوائز في قمة دبي للفوركس 2026",

shortTitle:
  "إكس أس دوت كوم تحصد 3 جوائز في دبي",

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
      "نحن فخورون للغاية بحصولنا على هذه الجوائز الثلاث المرموقة خلال قمة دبي لمتداولي الفوركس 2026. ما يجعل هذا الإنجاز مميزاً بشكل خاص هو أنه يعكس مكانة إكس أس دوت كوم من ثلاث زوايا مختلفة، وهي الثقة المرتبطة بعلامتنا التجارية العالمية، وشعبيتنا في منطقة الشرق الأوسط وشمال أفريقيا، وتفضيل خدماتنا في آسيا. إن كل جائزة تمثل قيمة كبيرة بحد ذاتها، ويعد الحصول عليها جميعاً معاً شرفاً عظيماً. ويعود هذا النجاح إلى فريقنا المميز وعملائنا وشركائنا الذين يواصلون منحنا ثقتهم. وسنواصل الاستثمار في المجالات الأكثر أهمية بالنسبة لهم، والعمل على ضمان تقديم خدمات تلبي تطلعاتهم باستمرار.",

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
      "يسعدنا تكريم إكس أس دوت كوم بثلاث جوائز مرموقة خلال قمة دبي لمتداولي الفوركس 2026. إن حصول إكس أس دوت كوم على تقدير ضمن فئات عالمية وإقليمية وآسيوية خلال الحدث نفسه يعد إنجازاً لافتاً يعكس مكانتها في قطاع الوساطة المالية الدولي. نهنئ فريق عمل إكس أس دوت كوم على هذه الجوائز المستحقة، ونتطلع إلى مواصلة مساهمتها في تطوير قطاع التداول.",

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

             التصريح الرسمي

            </div>

            <p className="!m-0 text-[13px] leading-8 text-slate-600 sm:text-[14px]">

              {statement.summary}

            </p>

          </div>

        </div>

      ))}

      <p className="text-center text-[11px] leading-6 text-slate-500">

       تصريحات المسؤولين وفق البيان الصحفي الرسمي
المرسل من شركة XS.com، مع تعديلات تحريرية طفيفة.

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

            أعلنت مجموعة إكس أس العالمية{" "}

            <Link
              href={LINKS.broker}
              className="font-black text-[#176ac8] hover:underline"
            >
              XS.com
            </Link>

            {" "}عن حصولها على ثلاث جوائز خلال
            فعاليات قمة دبي لمتداولي الفوركس 2026
            (Forex Traders Summit Dubai 2026)،
            التي نظمتها شركة سمارت فيجن يومي
            24 و25 نوفمبر في فيستيفال أرينا دبي
            بالإمارات العربية المتحدة.

          </Paragraph>

          <Paragraph>

            واختتمت القمة بحفل لتوزيع الجوائز شهد
            تتويج الشركة بلقب العلامة التجارية
            العالمية الأكثر موثوقية، إلى جانب جائزتي
            الوسيط الأكثر شعبية في منطقة الشرق الأوسط
            وشمال أفريقيا، ووسيط التداول المفضل في آسيا،
            لتضيف بذلك ثلاث جوائز جديدة إلى سجل
            مشاركاتها في الفعاليات المالية الدولية.

          </Paragraph>

          <Paragraph>

            ويأتي هذا التكريم ضمن مشاركة الشركة
            في أحد الفعاليات المتخصصة في صناعة
            الفوركس والخدمات المالية في المنطقة،
            حيث التقى ممثلو XS بعدد من المتخصصين
            في القطاع المالي وشركاء الأعمال، وناقشوا
            التطورات التقنية وفرص التعاون في أسواق
            التداول العالمية.

          </Paragraph>

          <Paragraph>

            ويستعرض بروكر العرب في هذا التقرير
            تفاصيل الجوائز الثلاث، وأبرز محطات مشاركة
            الشركة في المعرض، وتصريحات إدارتها والجهة
            المنظمة، إلى جانب قراءة في أهمية هذا
            الحضور بالنسبة لصناعة الوساطة المالية
            في الشرق الأوسط والأسواق الدولية.

          </Paragraph>

        </>

      }

    >

            {/* =====================================================
          SECTION 1
          XS AWARDS
      ====================================================== */}

      <ArticleSection
        id="xs-awards"
        eyebrow="جوائز شركات التداول"
        title="الجوائز الثلاث التي حصلت عليها شركة XS"
      >

        <Paragraph>

          شهد حفل ختام قمة دبي لمتداولي الفوركس
          2026 حصول مجموعة XS.com على ثلاث جوائز
          ضمن فئات مختلفة، شملت حضور العلامة
          التجارية على المستوى العالمي، ومكانتها
          في أسواق الشرق الأوسط وشمال أفريقيا،
          بالإضافة إلى حضورها في الأسواق الآسيوية.

          ووفقاً للبيان الصحفي الصادر عن الشركة،
          يمثل هذا التكريم إحدى أبرز محطات
          مشاركتها في فعاليات القمة.

        </Paragraph>

        <XSAwardsShowcase />

        <SubHeading>

          جائزة العلامة التجارية العالمية الأكثر موثوقية

        </SubHeading>

        <Paragraph>

          حصلت شركة XS على جائزة
          Most Trusted Global Brand، وهي إحدى
          الجوائز التي قدمتها الجهة المنظمة ضمن
          الفئات المتعلقة بالعلامات التجارية العالمية
          العاملة في قطاع الخدمات المالية والتداول
          عبر الإنترنت.

        </Paragraph>

        <Paragraph>

          وأشارت الشركة في بيانها إلى أن هذه
          الجائزة تعكس الجهود التي تبذلها في
          مجالات الموثوقية والشفافية والالتزام
          بالمعايير المهنية، ضمن استراتيجيتها
          الرامية إلى تعزيز حضور علامتها التجارية
          في الأسواق الدولية.

        </Paragraph>

        <SubHeading>

          جائزة الوسيط الأكثر شعبية في الشرق الأوسط وشمال أفريقيا

        </SubHeading>

        <Paragraph>

          كما حصلت XS على جائزة الوسيط الأكثر
          شعبية في منطقة الشرق الأوسط وشمال
          أفريقيا، وهي منطقة تحظى بأهمية خاصة
          ضمن استراتيجية التوسع لدى العديد من
          شركات الوساطة المالية الدولية.

        </Paragraph>

        <Paragraph>

          وبحسب البيان الصحفي، يسلط هذا التكريم
          الضوء على حضور الشركة في الأسواق
          الإقليمية وعلاقاتها مع مجتمعات التداول
          والعملاء وشركاء الأعمال في المنطقة.

          وتعد المشاركة في الفعاليات المالية
          المتخصصة إحدى الوسائل التي تعتمد عليها
          شركات التداول لتعزيز التواصل المباشر
          مع هذه المجتمعات.

        </Paragraph>

        <SubHeading>

          جائزة وسيط التداول المفضل في آسيا

        </SubHeading>

        <Paragraph>

          جاءت الجائزة الثالثة ضمن الفئات المتعلقة
          بالأسواق الآسيوية، حيث حصلت XS على لقب
          وسيط التداول المفضل في آسيا، ليكتمل
          بذلك التكريم الذي شمل ثلاث فئات ذات
          نطاقات جغرافية مختلفة.

        </Paragraph>

        <Paragraph>

          وترى الشركة أن هذا التكريم يعكس تطور
          حضورها في الأسواق الآسيوية، ويدعم
          توجهاتها نحو تطوير الخدمات وتوسيع
          الشراكات واستكشاف فرص جديدة في
          الأسواق الدولية.

        </Paragraph>

        <Note
          title="كيف ينبغي قراءة جوائز شركات التداول؟"
          tone="blue"
        >

          تمثل هذه الجوائز تكريماً صادراً عن
          الجهة المنظمة للمعرض، ولا تعادل ترخيصاً
          مالياً أو ضماناً لحماية أموال العملاء.
          ويظل التحقق من الكيان القانوني والجهة
          الرقابية وشروط التداول من أهم الخطوات
          التي ينبغي للمتداول القيام بها عند
          اختيار شركة الوساطة المالية.

        </Note>

      </ArticleSection>

            {/* =====================================================
          SECTION 2
          XS PARTICIPATION
      ====================================================== */}

      <ArticleSection
        id="xs-participation"
        eyebrow="مشاركة الشركات"
        title="مشاركة XS في قمة دبي لمتداولي الفوركس 2026"
      >

        <Paragraph>

          لم تقتصر مشاركة شركة XS في قمة دبي
          لمتداولي الفوركس 2026 على حفل توزيع
          الجوائز، بل شملت أيضاً سلسلة من اللقاءات
          والمناقشات مع المتخصصين في القطاع المالي
          وممثلي شركات الوساطة ومقدمي الخدمات
          وشركاء الأعمال.

        </Paragraph>

        <Paragraph>

          ووفقاً للبيان الصحفي الصادر عن الشركة،
          شكل المعرض فرصة لتبادل وجهات النظر
          حول التطورات التي يشهدها قطاع التداول
          العالمي، واستعراض الخدمات والحلول
          التقنية التي تقدمها المجموعة للعملاء
          والمؤسسات المالية وشركاء الأعمال.

        </Paragraph>

        <SubHeading>

          أبرز محاور مشاركة الشركة في المعرض

        </SubHeading>

        <ArticleList
          items={[
            "استعراض حلول التداول متعددة الأصول التي تقدمها الشركة.",

            "التعريف بالبنية التحتية التقنية المستخدمة في تقديم خدمات التداول.",

            "مناقشة التطورات الحديثة في التكنولوجيا المالية وتنفيذ أوامر التداول.",

            "تعزيز التواصل مع المتداولين والمتخصصين في الأسواق الإقليمية والدولية.",

            "بحث فرص التعاون التجاري وتطوير العلاقات مع شركاء الأعمال.",

            "استكشاف المتطلبات المتغيرة للعملاء في أسواق التداول العالمية.",

            "المشاركة في حفل توزيع الجوائز في ختام فعاليات القمة.",
          ]}
        />

        <SubHeading>

          التكنولوجيا المالية وتطوير خدمات التداول

        </SubHeading>

        <Paragraph>

          تأتي مشاركة XS في وقت يشهد فيه قطاع
          الوساطة المالية تطورات متسارعة في
          التكنولوجيا المستخدمة لتقديم خدمات
          التداول، مع تزايد اهتمام المتداولين
          بجودة التنفيذ وتكاليف التداول واستقرار
          المنصات وتنوع الأدوات المالية المتاحة.

        </Paragraph>

        <Paragraph>

          وفي هذا السياق، أوضحت الشركة أنها
          تواصل التركيز على تطوير بيئة التداول
          التي تقدمها، من خلال الجمع بين التكنولوجيا
          والسيولة المؤسسية وظروف التداول والدعم
          المتخصص للعملاء.

          وتمثل هذه العناصر مجالات رئيسية
          للمنافسة بين شركات الوساطة المالية
          العاملة في الأسواق الدولية.

        </Paragraph>

        <SubHeading>

          تعزيز الشراكات في الأسواق الإقليمية والدولية

        </SubHeading>

        <Paragraph>

          أتاحت القمة كذلك فرصة للشركة لتعزيز
          التواصل مع الجهات الفاعلة في الأسواق
          الإقليمية، والتعرف على احتياجات المتداولين
          ومناقشة فرص التعاون مع المؤسسات
          والمتخصصين في صناعة الخدمات المالية.

        </Paragraph>

        <Paragraph>

          وبحسب بيان XS، فإن المشاركة في هذه
          الفعاليات تندرج ضمن جهودها لتطوير
          خدماتها وتوسيع شراكاتها الاستراتيجية
          واستكشاف فرص جديدة في الأسواق الدولية،
          بما يتماشى مع المتطلبات المتغيرة
          لقطاع التداول عبر الإنترنت.

        </Paragraph>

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
          SECTION 5
          ABOUT XS AND EDITORIAL ANALYSIS
      ====================================================== */}

      <ArticleSection
        id="about-xs"
        eyebrow="عن الشركة وتحليل بروكر العرب"
        title="نبذة عن شركة XS.com وأهمية حضورها في المعارض الدولية"
      >

        <Paragraph>

          مجموعة إكس أس العالمية XS.com هي
          مجموعة متخصصة في الوساطة المالية
          وخدمات التداول متعددة الأصول.

          ووفقاً للمعلومات الواردة في البيان
          الصحفي للشركة، تأسست المجموعة في
          أستراليا عام 2010، وعملت منذ ذلك
          الحين على تطوير حضورها في قطاع
          التكنولوجيا المالية والتداول عبر
          الإنترنت في عدد من الأسواق الدولية.

        </Paragraph>

        <Paragraph>

          وتقدم المجموعة خدماتها للمتداولين
          والمستثمرين والمؤسسات المالية وشركات
          الوساطة، مع إمكانية الوصول إلى مجموعة
          متنوعة من الأسواق المالية، وفقاً
          للكيان القانوني الذي يقدم الخدمة
          ومكان إقامة العميل.

        </Paragraph>

        <SubHeading>

          الأسواق والأدوات المالية التي توفرها XS

        </SubHeading>

        <ArticleList
          items={[
            "سوق العملات الأجنبية – الفوركس.",

            "المعادن الثمينة، بما فيها الذهب والفضة.",

            "مؤشرات أسواق الأسهم العالمية.",

            "الأسهم والأدوات المالية المرتبطة بها.",

            "الطاقة، بما فيها النفط والغاز الطبيعي.",

            "السلع المختلفة.",

            "الأدوات المرتبطة بالعملات المشفرة، حيثما تتوفر.",
          ]}
        />

        <Paragraph>

          وقد تختلف الأدوات المالية والحسابات
          وشروط التداول المتاحة من دولة إلى
          أخرى، تبعاً للمتطلبات التنظيمية والكيان
          القانوني الذي يتعامل معه العميل.

        </Paragraph>

        <SubHeading>

          ماذا يعني هذا التكريم بالنسبة لشركة XS؟

        </SubHeading>

        <Paragraph>

          من منظور بروكر العرب، فإن حصول
          شركة تداول على جوائز ضمن ثلاث فئات
          جغرافية مختلفة خلال فعالية واحدة
          يمثل مناسبة لتسليط الضوء على حضور
          علامتها التجارية واستراتيجيتها في
          التواصل مع الأسواق الدولية.

        </Paragraph>

        <Paragraph>

          وتكتسب جائزة الشرق الأوسط وشمال
          أفريقيا أهمية خاصة من الناحية
          الإقليمية، نظراً للمنافسة بين شركات
          الوساطة المالية على تطوير خدماتها
          للمتداولين في الأسواق العربية،
          سواء من حيث دعم اللغة العربية أو
          وسائل الدفع أو الخدمات المقدمة
          للعملاء وشركاء الأعمال.

        </Paragraph>

        <Paragraph>

          ومع ذلك، فإن قياس مدى نجاح أي
          شركة تداول لا ينبغي أن يعتمد على
          الجوائز أو المشاركات في المعارض
          وحدها، بل على مجموعة أوسع من
          المعايير، تشمل الوضع التنظيمي
          وتكاليف التداول وجودة التنفيذ
          وشفافية الشروط وآليات الإيداع
          والسحب وخدمة العملاء.

        </Paragraph>

        <SubHeading>

          حول شركة سمارت فيجن المنظمة للمعرض

        </SubHeading>

        <Paragraph>

          سمارت فيجن Smart Vision هي شركة
          متخصصة في تنظيم المؤتمرات والمعارض
          المالية وبرامج التدريب وتنمية المهارات
          المرتبطة بالأسواق المالية المحلية
          والعالمية.

        </Paragraph>

        <Paragraph>

          وتنظم الشركة فعاليات تجمع شركات
          الوساطة المالية ومقدمي التكنولوجيا
          والمتخصصين في أسواق المال، بهدف
          توفير فرص للتواصل وتبادل الخبرات
          ومناقشة التطورات في القطاع المالي.

        </Paragraph>

        <Paragraph>

          ويمكن الاطلاع على معلومات إضافية
          حول الحدث من خلال صفحة{" "}

          <Link
            href={LINKS.event}
            className="font-bold text-[#176ac8] hover:underline"
          >
            قمة ومعرض دبي لمتداولي الفوركس 2026
          </Link>

          {" "}ضمن دليل المعارض في بروكر العرب.

        </Paragraph>

        <SubHeading>

          تقييم شركة XS على بروكر العرب

        </SubHeading>

        <Paragraph>

          يقدم بروكر العرب تقييماً مستقلاً
          لشركة XS.com يتناول مجموعة من
          الجوانب التي تهم المتداولين عند
          اختيار شركة الوساطة، بما في ذلك
          التراخيص المالية وأنواع الحسابات
          ومنصات التداول والرسوم والسبريد
          ووسائل الإيداع والسحب.

        </Paragraph>

        <Paragraph>

          ويمكن للمتداولين الراغبين في
          التحقق من الوضع التنظيمي للشركة
          استخدام{" "}

          <Link
            href={LINKS.licenses}
            className="font-bold text-[#176ac8] hover:underline"
          >
            أداة التحقق من تراخيص شركات التداول
          </Link>

          {" "}أو الاستفادة من قسم{" "}

          <Link
            href={LINKS.compare}
            className="font-bold text-[#176ac8] hover:underline"
          >
            مقارنات شركات التداول
          </Link>

          {" "}للتعرف على الاختلافات بين شركات
          الوساطة من حيث الخدمات والحسابات
          وتكاليف التداول.

        </Paragraph>

        <XSBrokerReviewCard broker={broker} />

        <Note
          title="تحذير من مخاطر التداول"
          tone="amber"
        >

          ينطوي التداول بالهامش وعقود الفروقات
          على درجة مرتفعة من المخاطر، وقد يؤدي
          إلى خسارة كامل رأس المال المستثمر.

          وقد لا تكون هذه المنتجات مناسبة
          لجميع المتداولين، لذلك ينبغي فهم
          المخاطر المرتبطة بها والتحقق من
          الشروط والتراخيص المالية قبل اتخاذ
          أي قرار يتعلق بفتح حساب تداول.

        </Note>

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