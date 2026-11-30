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
   ARABIC ARTICLE — FOREX LEGALITY IN SAUDI ARABIA
========================================================= */

const SLUG = "is-forex-trading-legal-in-saudi-arabia";

const HERO_IMAGE =
  "/articles/is-forex-trading-legal-in-saudi-arabia.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/forex-trading-guides-by-country";

const ARTICLE = {
  title:
    "هل تداول الفوركس قانوني في السعودية؟ دليل الأنظمة والتراخيص",

  seoTitle:
    "هل تداول الفوركس قانوني في السعودية؟",

  shortTitle:
    "هل تداول الفوركس قانوني في السعودية؟",

  description:
    "تعرف على الوضع القانوني لتداول الفوركس في السعودية، ودور هيئة السوق المالية والبنك المركزي السعودي، والفرق بين التراخيص المحلية والدولية وكيفية التحقق من شركات التداول.",

  heroDescription:
    "دليل يوضح الوضع التنظيمي لتداول الفوركس في المملكة العربية السعودية، والتعامل مع شركات التداول الدولية، وأهمية التراخيص المالية والتحقق منها قبل فتح حساب التداول.",

  category: CATEGORY,

  subcategory: CATEGORY,

  author: "فريق بروكر العرب",

  published: "2026-11-29",

  modified: "2026-11-29",

  heroAlt:
    "قانونية تداول الفوركس في السعودية والأنظمة والتراخيص المالية المنظمة لشركات تداول العملات الأجنبية",

  heroCaption:
    "دليل بروكر العرب لفهم الوضع التنظيمي لتداول الفوركس والتراخيص المالية في المملكة العربية السعودية.",
};

/* =========================================================
   SEO METADATA
========================================================= */

const ARTICLE_KEYWORDS = [
  "هل تداول الفوركس قانوني في السعودية",
  "هل الفوركس ممنوع في السعودية",
  "هل الفوركس مسموح في السعودية",
  "قانون الفوركس في السعودية",
  "تداول العملات في السعودية",
  "تداول الفوركس في السعودية",
  "تراخيص شركات التداول في السعودية",
  "شركات الفوركس في السعودية",
  "هيئة السوق المالية السعودية",
  "البنك المركزي السعودي والفوركس",
  "شركات التداول الدولية في السعودية",
  "التداول مع شركات أجنبية في السعودية",
  "هل تداول عقود الفروقات قانوني في السعودية",
  "التحقق من تراخيص شركات التداول",
  "أفضل شركات التداول في السعودية",
  "Forex Trading Saudi Arabia",
  "Is Forex Trading Legal in Saudi Arabia",
];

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

  tags: ARTICLE_KEYWORDS,
  keywords: ARTICLE_KEYWORDS,

  about: [
    {
      "@type": "Thing",
      name: "Foreign Exchange Trading",
    },
    {
      "@type": "Thing",
      name: "Saudi Arabian Financial Regulation",
    },
    {
      "@type": "Organization",
      name: "Saudi Central Bank",
      url: "https://www.sama.gov.sa",
    },
    {
      "@type": "Organization",
      name: "Capital Market Authority Saudi Arabia",
      url: "https://cma.gov.sa",
    },
    {
      "@type": "Thing",
      name: "Forex Broker Regulation",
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
    id: "forex-legality",
    label: "هل تداول الفوركس قانوني في السعودية؟",
  },
  {
    id: "regulation",
    label: "كيف يتم تنظيم الفوركس في السعودية؟",
  },
  {
    id: "international-brokers",
    label: "التداول مع شركات الفوركس العالمية",
  },
  {
    id: "local-international-licenses",
    label: "الفرق بين التراخيص المحلية والدولية",
  },
  {
    id: "choose-broker",
    label: "كيف تختار شركة فوركس موثوقة؟",
  },
  {
    id: "broker-examples",
    label: "أمثلة على شركات التداول الدولية",
  },
  {
    id: "verify-license",
    label: "كيفية التحقق من ترخيص شركة التداول",
  },
  {
    id: "conclusion",
    label: "الخلاصة",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "sources",
    label: "المصادر الرسمية",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  saudiBrokers:
    "/best-brokers/saudi-arabia",

  saudiOpenAccount:
    "/articles/open-forex-account-saudi-arabia",

  licenses:
    "/licenses#license-search",

  brokers:
    "/brokers",

  compare:
    "/compare",

  scamBrokers:
    "/articles/how-to-detect-scam-brokers",

  fca:
    "/licenses/fca",

  asic:
    "/licenses/asic",

  cysec:
    "/licenses/cysec",

  sca:
    "/licenses/sca",
};

/* =========================================================
   OFFICIAL REGULATORY LINKS
========================================================= */

const OFFICIAL = {
  cma:
    "https://cma.gov.sa",

  sama:
    "https://www.sama.gov.sa",

  samaCircular:
    "https://rulebook.sama.gov.sa/ar/شركات-تجارة-العملات-forex-غير-المقيمة-في-المملكة",

  samaInstructions:
    "https://rulebook.sama.gov.sa/ar/مزاولة-شركات-تجارة-العملات-غير-المقيمة-أعمال-مصرفية-في-المملكة-دون-ترخيص",

  cmaWarning:
    "https://cma.gov.sa/MediaCenter/PR/Pages/FOREX.aspx",

  cmaUnauthorized:
    "https://cma.gov.sa/Awareness/Pages/ForexN.aspx",
};

/* =========================================================
   FEATURED BROKERS
========================================================= */

const BROKER_SLUGS = [
  "capital-com",
  "xs",
  "oneroyal",
];

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("brokers")
    .select(
      "slug, name, name_en, logo, rating"
    )
    .in("slug", BROKER_SLUGS)
    .eq("publication_status", "published")
    .eq("is_full_review", true);

  if (error) {
    console.error(
      "Saudi forex legality article brokers:",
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
}

/* =========================================================
   INTERNAL ARTICLE LINK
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
      className="font-bold text-[#176ac8] transition hover:text-[#124c93] hover:underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   OFFICIAL EXTERNAL LINK
========================================================= */

function OfficialLink({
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
      className="font-bold text-[#176ac8] transition hover:underline"
    >
      {children}
      <span
        aria-hidden="true"
        className="mr-1 text-[11px]"
      >
        ↗
      </span>
    </a>
  );
}

/* =========================================================
   QUICK ANSWER
========================================================= */

function QuickAnswer() {
  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#cedff5] bg-[#f4f8fd]">

      <div className="flex items-center gap-3 border-b border-blue-100 bg-[#edf4fc] px-4 py-4 sm:px-5">

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#174c96] shadow-sm">

          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5M12 8h.01" />
          </svg>

        </span>

        <div>

          <span className="text-[10px] font-black text-brand-600">
            الإجابة المختصرة
          </span>

          <h3 className="mt-1 text-[16px] font-black leading-7 text-[#102747] sm:text-[19px]">
            ما الذي ينبغي أن يعرفه المتداول السعودي؟
          </h3>

        </div>

      </div>

      <div className="divide-y divide-blue-100 px-4 sm:px-5">

        {[
          {
            number: "01",
            title: "التداول والترخيص مسألتان مختلفتان",
            text:
              "يجب التمييز بين تداول الفرد لحسابه الشخصي وممارسة شركة الوساطة لنشاط مالي داخل المملكة.",
          },
          {
            number: "02",
            title: "التراخيص الدولية",
            text:
              "توجد شركات فوركس تخضع لجهات رقابية أجنبية، لكن ترخيصها الدولي لا يعد موافقة سعودية تلقائية.",
          },
          {
            number: "03",
            title: "التحقق من أهلية تقديم الخدمة",
            text:
              "تعتمد إمكانية التعامل مع الوسيط على وضعه التنظيمي والكيان القانوني والمنتج المالي والضوابط المطبقة.",
          },
        ].map((item) => (

          <div
            key={item.number}
            className="flex items-start gap-3 py-4"
          >

            <span
              dir="ltr"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-[11px] font-black text-brand-600"
            >
              {item.number}
            </span>

            <div>

              <h4 className="text-[13px] font-black leading-6 text-[#102747] sm:text-[14px]">
                {item.title}
              </h4>

              <p className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.text}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

/* =========================================================
   SAUDI REGULATORY AUTHORITIES
========================================================= */

function RegulatoryAuthorities() {
  const authorities = [
    {
      abbreviation: "CMA",
      name: "هيئة السوق المالية",
      english: "Capital Market Authority",
      description:
        "تتولى تنظيم السوق المالية وأعمال الأوراق المالية ومؤسسات السوق المالية الخاضعة لإشرافها.",
      href: OFFICIAL.cma,
    },
    {
      abbreviation: "SAMA",
      name: "البنك المركزي السعودي",
      english: "Saudi Central Bank",
      description:
        "يتولى الإشراف على القطاعات المصرفية والمالية الخاضعة لاختصاصه، بما يشمل البنوك والصرافة وأنظمة المدفوعات.",
      href: OFFICIAL.sama,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {authorities.map((authority) => (

        <div
          key={authority.abbreviation}
          className="flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-slate-200 bg-white shadow-sm"
        >

          <div className="border-b border-slate-200 bg-[#f2f7fd] px-4 py-5 text-center">

            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#174c96] shadow-sm">

              <svg
                width="27"
                height="27"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m3 9 9-6 9 6" />
                <path d="M4 10h16M3 21h18" />
                <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
                <path d="M5 18h14" />
              </svg>

            </span>

            <div
              dir="ltr"
              className="mt-3 text-[25px] font-black text-[#174c96]"
            >
              {authority.abbreviation}
            </div>

            <h3 className="mt-1 text-[15px] font-black text-[#102747]">
              {authority.name}
            </h3>

            <div
              dir="ltr"
              className="mt-1 text-[10px] font-bold text-slate-500"
            >
              {authority.english}
            </div>

          </div>

          <div className="flex flex-1 flex-col p-4">

            <p className="mb-4 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {authority.description}
            </p>

            <a
              href={authority.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-blue-100 bg-[#f2f7fd] px-3 text-center text-[12px] font-black text-brand-600 transition hover:bg-blue-100"
            >
              الموقع الرسمي
              <span aria-hidden="true">↗</span>
            </a>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   SAMA CIRCULAR HIGHLIGHT
========================================================= */

function SamaCircular() {
  return (
    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#d4e2f2] bg-white">

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-100 bg-[#edf4fc] px-4 py-4 sm:px-5">

        <div>

          <span className="text-[10px] font-black text-brand-600">
            مرجع تنظيمي رسمي
          </span>

          <h3 className="mt-1 text-[15px] font-black leading-7 text-[#102747] sm:text-[17px]">
            تعميم البنك المركزي السعودي
          </h3>

        </div>

        <span className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-[11px] font-bold text-slate-600">
          18 ديسمبر 2019
        </span>

      </div>

      <div className="p-4 sm:p-5">

        <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

          <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3 text-center">

            <span className="text-[10px] font-bold text-slate-500">
              رقم التعميم
            </span>

            <div
              dir="ltr"
              className="mt-2 text-[21px] font-black tabular-nums text-brand-600"
            >
              41027772
            </div>

          </div>

          <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3 text-center">

            <span className="text-[10px] font-bold text-slate-500">
              موضوع التعميم
            </span>

            <div className="mt-2 text-[13px] font-black leading-6 text-[#102747]">
              شركات الفوركس غير المقيمة في المملكة
            </div>

          </div>

        </div>

        <p className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">

          تناول التعميم وجود شركات استثمارية دولية
          تمارس نشاط الفوركس وتخضع لجهات رقابية
          في بلدانها، وأرفق قائمة بمواقع هيئات
          الرقابة للاستعانة بسجلاتها عند تحديد
          الشركات التي يمكن استبعادها من قوائم الحظر.

        </p>

        <div className="mt-4 rounded-xl border border-blue-100 bg-[#f3f7fd] p-3">

          <p className="text-[12px] leading-7 text-[#173c68]">

            <strong>ماذا يعني ذلك؟</strong>

            {" "}

            يوضح التعميم أهمية التحقق من الوضع
            التنظيمي للشركات الدولية، لكنه لا يمنح
            جميع الشركات الأجنبية ترخيصاً محلياً
            ولا يمثل إذناً عاماً بتقديم خدمات
            الفوركس داخل المملكة.

          </p>

        </div>

        <a
          href={OFFICIAL.samaCircular}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 text-center text-[12px] font-black text-white transition hover:bg-brand-700"
        >
          الاطلاع على التعميم الرسمي
          <span aria-hidden="true">↗</span>
        </a>

      </div>

    </div>
  );
}

/* =========================================================
   RESPONSIVE ARTICLE TABLE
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

      <div className="w-full overflow-x-auto rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="rtl"
          className="!m-0 !min-w-0 w-full table-fixed border-collapse text-center text-[11px] sm:text-[13px]"
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className="break-words px-1.5 py-3 !text-center align-middle font-black leading-6 text-[#173c68] sm:px-4 sm:py-3.5"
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
                className="border-b border-slate-100 transition-colors last:border-b-0 odd:bg-white even:bg-[#f5f8fb] hover:bg-blue-50/60"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-1.5 py-3 !text-center align-middle leading-6 sm:px-4 sm:py-3.5 sm:leading-7 ${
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

        <figcaption className="mt-2 text-center text-[10px] leading-6 text-slate-500 sm:text-[12px]">
          {caption}
        </figcaption>

      )}

    </figure>
  );
}

/* =========================================================
   SAUDI BROKERS CTA
========================================================= */

function SaudiBrokersCTA() {
  return (
    <aside className="!my-6 overflow-hidden rounded-[17px] border border-[#d4e2f2] bg-[#f3f7fd]">

      <div className="p-4 sm:p-5">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">

            <img
              src="https://flagcdn.com/sa.svg"
              alt="علم المملكة العربية السعودية"
              width={48}
              height={32}
              loading="lazy"
              className="!m-0 !h-8 !w-12 rounded-sm object-contain"
            />

          </div>

          <div className="min-w-0">

            <span className="text-[10px] font-black text-brand-600">
              دليل بروكر العرب
            </span>

            <h3 className="mt-1 text-[16px] font-black leading-7 text-[#102747] sm:text-[19px]">
              قارن شركات التداول في السعودية
            </h3>

          </div>

        </div>

        <p className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

          تعرف على تراخيص شركات التداول الدولية
          وخصائص حساباتها وخدماتها، وقارن بينها
          قبل اتخاذ قرارك، مع التحقق من أهليتها
          لتقديم الخدمة في المملكة.

        </p>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">

          <Link
            href={LINKS.saudiBrokers}
            className="flex min-h-[43px] items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 py-2 text-center text-[12px] font-black text-white transition hover:bg-brand-700"
          >
            شركات التداول في السعودية
            <span aria-hidden="true">←</span>
          </Link>

          <Link
            href={LINKS.compare}
            className="flex min-h-[43px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-2 text-center text-[12px] font-black text-[#173c68] transition hover:bg-blue-50"
          >
            مقارنة شركات التداول
            <span aria-hidden="true">←</span>
          </Link>

        </div>

      </div>

      <div className="border-t border-blue-100 bg-white/60 px-4 py-2.5 text-[10px] leading-6 text-slate-500">

        المقارنة لأغراض معلوماتية، ولا تعني أن
        جميع الشركات المعروضة حاصلة على ترخيص
        سعودي أو موافقة محلية.

      </div>

    </aside>
  );
}

/* =========================================================
   INTERNATIONAL BROKER CARDS
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3.5">

        <h3 className="text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">
          شركات تداول دولية تستحق الدراسة والمقارنة
        </h3>

        <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-slate-500">
          تقييمات بروكر العرب
        </span>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-2.5 p-3 sm:grid-cols-3">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          return (

            <div
              key={broker.slug}
              className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-3 shadow-sm"
            >

              <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-stretch">

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex h-[64px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:h-[100px] sm:w-full sm:flex-none"
                >

                  {broker.logo ? (

                    <img
                      src={broker.logo}
                      alt={`شعار ${name}`}
                      loading="lazy"
                      className="!m-0 !h-[56px] !w-[150px] max-w-full object-contain sm:!h-[76px] sm:!w-[190px]"
                    />

                  ) : (

                    <span
                      dir="ltr"
                      className="text-center text-[17px] font-black text-[#102747]"
                    >
                      {name}
                    </span>

                  )}

                </Link>

                <div className="shrink-0 rounded-xl border border-blue-100 bg-[#edf4fc] px-3 py-2 text-center sm:w-full">

                  <div
                    dir="ltr"
                    className="text-[23px] font-black leading-none tabular-nums text-brand-600"
                  >

                    {broker.rating != null
                      ? Number(broker.rating).toFixed(2)
                      : "—"}

                  </div>

                  <div className="mt-1 text-[10px] font-bold text-slate-500">

                    <span className="text-amber-500">
                      ★
                    </span>

                    {" "}من 5

                  </div>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-2 text-center text-[14px] font-black text-[#102747]"
              >
                {name}
              </div>

              <div className="mt-3 grid grid-cols-1 gap-1.5">

                <div className="rounded-lg border border-slate-200 bg-[#f8fafc] px-2 py-2 text-center text-[10px] font-bold text-slate-500">
                  شركة تداول دولية
                </div>

                <div className="rounded-lg border border-blue-100 bg-[#edf4fc] px-2 py-2 text-center text-[10px] font-bold text-brand-600">
                  راجع الكيان القانوني والتراخيص
                </div>

              </div>

              <div className="mt-auto pt-3">

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex min-h-[40px] items-center justify-center gap-2 rounded-[9px] bg-brand-600 px-3 text-center text-[12px] font-black text-white transition hover:bg-brand-700"
                >
                  قراءة تقييم الشركة
                  <span aria-hidden="true">←</span>
                </Link>

              </div>

            </div>

          );
        })}

      </div>

      <div className="border-t border-slate-200 px-4 py-3 text-[10px] leading-6 text-slate-500">

        الشركات المعروضة أمثلة لأغراض البحث
        والمقارنة، ولا يشكل إدراجها تأكيداً
        على حصولها على ترخيص سعودي أو موافقة
        لتقديم خدماتها داخل المملكة. وقد تتضمن
        صفحات تقييم الشركات روابط إحالة تجارية.

      </div>

    </aside>
  );
}

/* =========================================================
   BROKER SELECTION CHECKLIST
========================================================= */

function BrokerChecklist() {
  const items = [
    {
      title: "الوضع التنظيمي",
      description:
        "تحقق من الترخيص والموافقات اللازمة لتقديم الخدمة في بلد إقامتك.",
    },
    {
      title: "الكيان القانوني",
      description:
        "اعرف اسم الشركة الفعلية التي ستوقع معها اتفاقية فتح الحساب.",
    },
    {
      title: "حماية أموال العملاء",
      description:
        "راجع كيفية التعامل مع أموال العملاء وآلية تقديم الشكاوى وتسوية النزاعات.",
    },
    {
      title: "شروط التداول",
      description:
        "قارن السبريد والعمولات والرافعة المالية وشروط تنفيذ الصفقات.",
    },
    {
      title: "الإيداع والسحب",
      description:
        "تأكد من وسائل الدفع والرسوم والقيود المصرفية المطبقة.",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2.5">

      {items.map((item, index) => (

        <div
          key={item.title}
          className="flex items-start gap-3 rounded-[12px] border border-slate-200 bg-[#f8fafc] p-3 sm:p-4"
        >

          <span
            dir="ltr"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fd] text-[12px] font-black text-brand-600"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div>

            <h3 className="text-[13px] font-black leading-6 text-[#102747] sm:text-[14px]">
              {item.title}
            </h3>

            <p className="mt-1 text-[12px] leading-7 text-slate-600">
              {item.description}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   LICENSE SEARCH CTA
========================================================= */

function LicenseSearchCTA() {
  return (
    <aside className="!my-7 rounded-[17px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-6">

      <div className="flex items-start gap-3">

        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#174c96] shadow-sm">

          <svg
            width="27"
            height="27"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>

        </span>

        <div>

          <span className="text-[10px] font-black text-brand-600">
            أداة مجانية من بروكر العرب
          </span>

          <h3 className="mt-1 text-[16px] font-black leading-7 text-[#102747] sm:text-[20px]">
            تحقق من تراخيص شركات التداول
          </h3>

          <p className="mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            ابحث عن شركة التداول وتعرف على الهيئات
            الرقابية المسجلة لديها، ثم انتقل إلى
            السجلات الرسمية للتحقق من صلاحية
            الترخيص ونطاقه.

          </p>

        </div>

      </div>

      <Link
        href={LINKS.licenses}
        className="mt-4 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-3 text-center text-[12px] font-black text-white transition hover:bg-brand-700 sm:text-[13px]"
      >
        البحث عن تراخيص شركات التداول
        <span aria-hidden="true">←</span>
      </Link>

      <p className="mt-3 text-center text-[10px] leading-6 text-slate-500">

        بيانات بروكر العرب مرجع مساعد، ولا تغني
        عن التحقق من السجلات الرسمية للجهات الرقابية.

      </p>

    </aside>
  );
}

/* =========================================================
   RELATED ARTICLE LINKS
========================================================= */

function RelatedArticleLinks() {
  const articles = [
    {
      title: "كيفية فتح حساب فوركس في السعودية",
      href: LINKS.saudiOpenAccount,
      image: "/articles/open-forex-account-saudi-arabia.webp",
    },
    {
      title: "كيف تعرف أن شركة التداول نصابة؟",
      href: LINKS.scamBrokers,
      image: "/articles/how-to-detect-scam-brokers.webp",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-2 sm:grid-cols-2">

      {articles.map((article) => (

        <Link
          key={article.href}
          href={article.href}
          className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-[#fbfdff] p-2.5 transition hover:border-brand-300 hover:bg-blue-50/40"
        >

          <div className="h-[65px] w-[95px] shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-[#edf4fc]">

            <img
              src={article.image}
              alt=""
              loading="lazy"
              width={190}
              height={130}
              className="!m-0 !h-full !w-full object-cover"
            />

          </div>

          <div className="min-w-0 flex-1">

            <span className="text-[10px] font-bold text-brand-600">
              أدلة التداول
            </span>

            <h4 className="mt-1 text-[12px] font-black leading-6 text-[#102747] group-hover:text-brand-600">
              {article.title}
            </h4>

          </div>

          <span
            aria-hidden="true"
            className="shrink-0 text-brand-600"
          >
            ←
          </span>

        </Link>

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
      "هل تداول الفوركس ممنوع في السعودية؟",

    answer:
      "لا يصح اختصار الوضع التنظيمي للفوركس في السعودية بكلمة ممنوع أو مسموح بصورة مطلقة. تخضع ممارسة الأنشطة المالية داخل المملكة للتراخيص والموافقات اللازمة، وتحذر الجهات السعودية من التعامل مع مقدمي الخدمات غير المرخصين. لذلك يجب التحقق من الوضع النظامي للوسيط وطبيعة الخدمة قبل التداول.",
  },
  {
    question:
      "هل يمكن للسعوديين فتح حساب لدى شركة فوركس أجنبية؟",

    answer:
      "قد تتيح بعض شركات التداول الدولية التسجيل للمقيمين في السعودية، لكن إمكانية التسجيل عبر الإنترنت لا تثبت وحدها نظامية تقديم الخدمة. ينبغي التحقق من التراخيص والموافقات اللازمة والكيان القانوني الذي سيقدم الخدمة للعميل.",
  },
  {
    question:
      "هل ترخيص FCA أو ASIC يعادل الترخيص السعودي؟",

    answer:
      "لا. تعكس هذه التراخيص خضوع كيان قانوني محدد لجهة رقابية أجنبية ضمن نطاق أنشطته المرخصة، لكنها لا تمنح الشركة تلقائياً الحق في تقديم خدمات مالية داخل المملكة العربية السعودية.",
  },
  {
    question:
      "ما الجهة المسؤولة عن تنظيم التداول في السعودية؟",

    answer:
      "تتولى هيئة السوق المالية تنظيم أعمال الأوراق المالية والجهات الخاضعة لإشرافها، بينما يتولى البنك المركزي السعودي الإشراف على القطاعات المصرفية والمالية الداخلة ضمن اختصاصه. وتتعاون الجهات الحكومية في التوعية والتحذير من أنشطة الفوركس غير المرخص.",
  },
  {
    question:
      "هل يمكن الإيداع لدى شركات الفوركس الدولية من السعودية؟",

    answer:
      "تعتمد إمكانية التحويل والإيداع على ضوابط البنك ومقدم خدمة الدفع والوضع التنظيمي للشركة المستفيدة. وقد تخضع بعض الحوالات للرفض أو المراجعة. ولا تعني معالجة الحوالة البنكية أن نشاط الشركة مرخص محلياً.",
  },
  {
    question:
      "كيف أعرف أن شركة الفوركس موثوقة؟",

    answer:
      "تحقق من اسم الكيان القانوني ورقم الترخيص ونطاق الأنشطة المرخصة من خلال السجل الرسمي للجهة الرقابية، وراجع أهلية الشركة لتقديم خدماتها في السعودية وشروط السحب وحماية أموال العملاء. ولا تعتمد على الإعلانات أو التقييمات وحدها.",
  },
];

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    name: "البنك المركزي السعودي — SAMA",

    title:
      "شركات تجارة العملات FOREX غير المقيمة في المملكة",

    description:
      "التعميم رقم 41027772 الصادر في 18 ديسمبر 2019 بشأن الشركات الدولية الخاضعة للجهات الرقابية الأجنبية وقوائم الحظر.",

    url: OFFICIAL.samaCircular,
  },
  {
    name: "البنك المركزي السعودي — SAMA",

    title:
      "مزاولة شركات تجارة العملات غير المقيمة أعمال مصرفية دون ترخيص",

    description:
      "التعليمات المتعلقة بالأنشطة المالية غير المرخصة والتعاملات المصرفية ذات الصلة.",

    url: OFFICIAL.samaInstructions,
  },
  {
    name: "هيئة السوق المالية — CMA",

    title:
      "التوعية والتحذير من نشاط الفوركس غير المرخص",

    description:
      "بيان رسمي بشأن أهمية التحقق من التراخيص والموافقات اللازمة لتقديم الخدمات المالية.",

    url: OFFICIAL.cmaWarning,
  },
  {
    name: "هيئة السوق المالية — CMA",

    title:
      "قائمة الشركات غير المرخص لها",

    description:
      "قائمة تحذيرية رسمية للشركات والمواقع غير المرخص لها بممارسة أعمال الأوراق المالية في المملكة.",

    url: OFFICIAL.cmaUnauthorized,
  },
];

function ArticleSources() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-2">

      {sources.map((source, index) => (

        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 items-start gap-3 rounded-[12px] border border-slate-200 bg-[#fbfdff] p-3 transition hover:border-blue-300 hover:bg-blue-50/40 sm:p-4"
        >

          <span
            dir="ltr"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc] text-[11px] font-black text-brand-600"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0 flex-1">

            <div className="text-[11px] font-black leading-6 text-brand-600 sm:text-[12px]">
              {source.name}
            </div>

            <div className="mt-1 text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
              {source.title}
            </div>

            <p className="mt-1 text-[11px] leading-6 text-slate-500">
              {source.description}
            </p>

          </div>

          <span
            aria-hidden="true"
            className="shrink-0 text-brand-600"
          >
            ↗
          </span>

        </a>

      ))}

    </div>
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function ForexLegalitySaudiArabiaPage() {
  const brokers = await getArticleBrokers();

  return (

    <ArticleLayout

      language="ar"

      slug={SLUG}

      title={ARTICLE.title}

      description={ARTICLE.heroDescription}

      category={CATEGORY}

      categoryHref={CATEGORY_HREF}

      subcategory={ARTICLE.subcategory}

      articleType="دليل التداول"

      breadcrumbTitle={ARTICLE.shortTitle}

      author={ARTICLE.author}

      published={ARTICLE.published}

      modified={ARTICLE.modified}

      heroImage={HERO_IMAGE}

      heroImageAlt={ARTICLE.heroAlt}

      heroImageCaption={ARTICLE.heroCaption}

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={

        <>

          <Paragraph>

            يعتبر تداول العملات الأجنبية
            (الفوركس) من الأنشطة المالية التي
            تحظى باهتمام العديد من المتداولين
            في المملكة العربية السعودية، خصوصاً
            مع انتشار منصات التداول الإلكترونية
            وشركات الوساطة المالية الدولية.

          </Paragraph>

          <Paragraph>

            ومن أكثر الأسئلة التي يطرحها
            الراغبون في دخول هذا السوق:

            {" "}

            <Strong>
              هل تداول الفوركس قانوني في السعودية؟
            </Strong>

            {" "}

            وهل يمكن التعامل مع شركات التداول
            المرخصة خارج المملكة؟

          </Paragraph>

          <Paragraph>

            للإجابة عن هذا السؤال، من المهم
            فهم الفرق بين تداول الفرد لحسابه
            الشخصي وممارسة شركات الوساطة
            للأنشطة المالية داخل المملكة،
            إلى جانب التمييز بين التراخيص
            السعودية والتراخيص الدولية.

          </Paragraph>

          <Paragraph>

            يقدم بروكر العرب في هذا الدليل
            شرحاً مبسطاً للوضع التنظيمي للفوركس
            في السعودية، استناداً إلى المصادر
            الرسمية، مع توضيح كيفية تقييم
            شركات التداول والتحقق من تراخيصها.

          </Paragraph>

        </>

      }

    >

      {/* =====================================================
          01. FOREX LEGALITY
      ====================================================== */}

      <ArticleSection

        id="forex-legality"

        eyebrow="الوضع القانوني"

        title="هل تداول الفوركس قانوني في السعودية؟"

      >

        <Paragraph>

          لا يمكن اختصار الوضع التنظيمي لتداول
          الفوركس في المملكة العربية السعودية
          بإجابة مطلقة بنعم أو لا، لأن الأنظمة
          تميز بين طبيعة النشاط المالي والجهة
          التي تقدمه والتراخيص اللازمة لممارسته.

        </Paragraph>

        <Paragraph>

          فتبادل العملات لدى البنوك ومحلات الصرافة
          المرخصة يختلف عن المضاربة على أسعار
          العملات باستخدام الرافعة المالية أو
          عقود الفروقات عبر منصات التداول الدولية.

        </Paragraph>

        <Paragraph>

          وتركز التحذيرات الرسمية السعودية
          بصورة واضحة على أنشطة الفوركس غير
          المرخصة والجهات التي تقدم الخدمات
          المالية أو تروج لها دون الحصول على
          الموافقات النظامية اللازمة.

        </Paragraph>

        <QuickAnswer />

        <Paragraph>

          لذلك فإن السؤال الأهم ليس مجرد
          إمكانية الوصول إلى منصة تداول أجنبية،
          وإنما مدى نظامية تقديم الخدمة والجهة
          القانونية التي سيكون المتداول طرفاً
          معها في اتفاقية الحساب.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          02. SAUDI FINANCIAL REGULATION
      ====================================================== */}

      <ArticleSection

        id="regulation"

        eyebrow="الجهات التنظيمية"

        title="كيف يتم تنظيم تداول الفوركس في السعودية؟"

      >

        <Paragraph>

          يخضع القطاع المالي في المملكة
          لإشراف عدد من الجهات الحكومية،
          وتختلف مسؤولياتها بحسب طبيعة
          النشاط المالي والخدمات المقدمة.

          ومن أبرز الجهات ذات العلاقة
          هيئة السوق المالية والبنك المركزي السعودي.

        </Paragraph>

        <RegulatoryAuthorities />

        <Paragraph>

          وتعمل الجهات الحكومية المختصة
          على التوعية بمخاطر التعامل مع الجهات
          المالية غير المرخصة، والحد من
          الممارسات الاحتيالية والإعلانات
          الاستثمارية المضللة.

        </Paragraph>

        <Paragraph>

          ويمكن متابعة البيانات الرسمية
          المتعلقة بهذا الموضوع عبر

          {" "}

          <OfficialLink href={OFFICIAL.cmaWarning}>

            هيئة السوق المالية السعودية

          </OfficialLink>

          {" "}

          والرجوع إلى تعليمات البنك المركزي
          المتعلقة بالشركات غير المقيمة
          في المملكة.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          03. INTERNATIONAL FOREX BROKERS
      ====================================================== */}

      <ArticleSection

        id="international-brokers"

        eyebrow="شركات التداول العالمية"

        title="هل يمكن للسعوديين التداول مع شركات الفوركس العالمية؟"

      >

        <Paragraph>

          تعمل العديد من شركات الفوركس وعقود
          الفروقات على مستوى دولي من خلال
          كيانات قانونية تحمل تراخيص مالية
          صادرة عن جهات رقابية مختلفة.

          وقد تتيح بعض هذه الشركات التسجيل
          للعملاء المقيمين في المملكة.

        </Paragraph>

        <Paragraph>

          ومن الوثائق الرسمية المهمة لفهم
          هذا الموضوع تعميم البنك المركزي
          السعودي الصادر في ديسمبر 2019
          والمتعلق بشركات تجارة العملات
          الأجنبية غير المقيمة في المملكة.

        </Paragraph>

        <SamaCircular />

        <Paragraph>

          ويشير هذا التعميم إلى وجود شركات
          فوركس عالمية مسجلة لدى الجهات
          الرقابية المختصة في بلدانها، ويحدد
          مراجع تنظيمية يمكن الاستعانة بها
          عند مراجعة قوائم الحظر.

        </Paragraph>

        <Paragraph>

          ومع ذلك، يجب التمييز بين وجود ترخيص
          دولي للشركة وبين حصولها على الموافقات
          المطلوبة لتقديم خدماتها داخل السعودية.

          كما أن قبول الشركة لطلبات التسجيل
          من المملكة لا يمثل بحد ذاته إثباتاً
          على نظامية جميع خدماتها.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          04. LOCAL VS INTERNATIONAL LICENSES
      ====================================================== */}

      <ArticleSection

        id="local-international-licenses"

        eyebrow="التراخيص المالية"

        title="ما الفرق بين التراخيص السعودية والتراخيص الدولية؟"

      >

        <Paragraph>

          عندما تبحث عن شركة تداول، قد تجد
          أنها تحمل ترخيصاً من بريطانيا أو
          أستراليا أو إحدى الهيئات الرقابية
          في دولة الإمارات العربية المتحدة.

          وتساعد هذه التراخيص على فهم الإطار
          الرقابي الذي يعمل ضمنه الوسيط،
          ولكن لكل ترخيص نطاق قانوني محدد.

        </Paragraph>

        <DataTable
          headers={[
            "الجهة الرقابية",
            "الدولة",
            "نوع الإشراف",
          ]}
          rows={[
            [
              <span className="font-black text-[#173c68]">
                CMA
              </span>,
              "السعودية",
              "تنظيم محلي لأعمال السوق المالية",
            ],
            [
              <span className="font-black text-[#173c68]">
                SAMA
              </span>,
              "السعودية",
              "إشراف مصرفي ومالي محلي",
            ],
            [
              <InternalLink href={LINKS.fca}>
                FCA
              </InternalLink>,
              "بريطانيا",
              "رقابة مالية بريطانية",
            ],
            [
              <InternalLink href={LINKS.asic}>
                ASIC
              </InternalLink>,
              "أستراليا",
              "رقابة مالية أسترالية",
            ],
            [
              <InternalLink href={LINKS.sca}>
                SCA
              </InternalLink>,
              "الإمارات",
              "تنظيم الأوراق المالية ضمن الاختصاص المعني",
            ],
            [
              <InternalLink href={LINKS.cysec}>
                CySEC
              </InternalLink>,
              "قبرص",
              "رقابة مالية قبرصية",
            ],
          ]}
          caption="يوضح الجدول نطاق الجهات التنظيمية بصورة عامة. لا يعادل الترخيص الأجنبي ترخيصاً سعودياً أو موافقة على تقديم الخدمات داخل المملكة."
        />

        <Paragraph>

          ومن المهم الانتباه إلى أن شركة
          التداول العالمية قد تعمل من خلال
          أكثر من كيان قانوني، وقد لا يكون
          الترخيص الرئيسي الذي تعلن عنه
          المجموعة هو الترخيص الذي يخضع
          له حساب العميل السعودي.

        </Paragraph>

        <Note title="الترخيص الفعلي لحسابك">

          عند مراجعة تراخيص أي شركة تداول،
          ابحث عن اسم الكيان القانوني الوارد
          في اتفاقية العميل، وتحقق من الترخيص
          المرتبط بهذا الكيان ونطاق الخدمات
          التي يسمح له بتقديمها.

        </Note>

      </ArticleSection>

      {/* =====================================================
          05. CHOOSING A FOREX BROKER
      ====================================================== */}

      <ArticleSection

        id="choose-broker"

        eyebrow="اختيار شركة التداول"

        title="كيف تختار شركة فوركس موثوقة في السعودية؟"

      >

        <Paragraph>

          لا يعتمد اختيار شركة تداول على
          شهرتها أو حجم الإعلانات التي
          تنشرها أو انخفاض السبريد فقط.

          بل ينبغي دراسة مجموعة من المعايير
          التنظيمية والمالية والتشغيلية التي
          تساعدك على تقييم الوسيط بصورة أفضل.

        </Paragraph>

        <BrokerChecklist />

        <Paragraph>

          ومن المهم كذلك مراجعة شروط الحساب
          وإجراءات توثيق الهوية وطرق السحب
          قبل تحويل الأموال.

          وتناولنا هذه الجوانب بصورة عملية
          في دليل

          {" "}

          <InternalLink href={LINKS.saudiOpenAccount}>

            كيفية فتح حساب فوركس في السعودية

          </InternalLink>.

        </Paragraph>

        <SaudiBrokersCTA />

      </ArticleSection>

      {/* =====================================================
          06. INTERNATIONAL BROKER EXAMPLES
      ====================================================== */}

      <ArticleSection

        id="broker-examples"

        eyebrow="تقييمات شركات التداول"

        title="أمثلة على شركات تداول الفوركس الدولية"

      >

        <Paragraph>

          عند دراسة سوق الفوركس، يمكن
          الاطلاع على تقييمات عدد من شركات
          التداول العالمية لفهم الاختلافات
          بينها من حيث الهيكل القانوني
          والتراخيص والخدمات والأدوات المالية.

        </Paragraph>

        <Paragraph>

          ومن الشركات الدولية التي يغطيها
          قسم تقييمات الوسطاء في بروكر العرب
          Capital.com وXS وOneRoyal، حيث
          تتوفر لكل شركة صفحة مستقلة تتناول
          بياناتها التنظيمية وشروط التداول
          والحسابات.

        </Paragraph>

        <BrokerShowcase brokers={brokers} />

        <Paragraph>

          ولا ينبغي الاعتماد على التقييم العام
          للشركة باعتباره دليلاً على حصولها
          على الموافقات المحلية اللازمة.

          فالهدف من المقارنة هو التعرف على
          خصائص الشركات، بينما يظل التحقق
          من أهلية تقديم الخدمة خطوة مستقلة
          وأساسية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          07. VERIFY BROKER LICENSE
      ====================================================== */}

      <ArticleSection

        id="verify-license"

        eyebrow="التحقق من التراخيص"

        title="كيف تتحقق من ترخيص شركة التداول؟"

      >

        <Paragraph>

          أصبح التحقق من تراخيص شركات
          التداول أكثر سهولة بفضل السجلات
          الإلكترونية التي توفرها العديد
          من الهيئات الرقابية حول العالم.

          ويمكن إجراء التحقق من خلال
          الخطوات التالية:

        </Paragraph>

        <ArticleList
          items={[
            "ابحث عن الاسم القانوني الكامل للشركة التي ستقدم لك الخدمة.",
            "تعرف على رقم الترخيص والجهة الرقابية التي أصدرته.",
            "ابحث عن الشركة في السجل الرسمي للجهة الرقابية.",
            "طابق اسم الشركة وموقعها الإلكتروني وبيانات الترخيص.",
            "تحقق من حالة الترخيص والأنشطة التي يغطيها.",
            "راجع الموافقات المطلوبة لتقديم الخدمة داخل السعودية.",
          ]}
        />

        <LicenseSearchCTA />

        <Paragraph>

          ويمكن أيضاً مراجعة

          {" "}

          <OfficialLink href={OFFICIAL.cmaUnauthorized}>

            قائمة الشركات غير المرخص لها

          </OfficialLink>

          {" "}

          المنشورة لدى هيئة السوق المالية
          السعودية.

          ويجب الانتباه إلى أن عدم وجود
          شركة معينة في القائمة التحذيرية
          لا يعني تلقائياً أنها مرخصة.

        </Paragraph>

        <Paragraph>

          ومن الأفضل الابتعاد عن الجهات
          التي تقدم وعوداً بأرباح مضمونة
          أو تطلب تحويل الأموال إلى حسابات
          شخصية غير مرتبطة بالوسيط.

          ولمزيد من المعلومات، يمكنك
          الاطلاع على دليل

          {" "}

          <InternalLink href={LINKS.scamBrokers}>

            كيفية كشف شركات التداول النصابة

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          08. CONCLUSION
      ====================================================== */}

      <ArticleSection

        id="conclusion"

        eyebrow="خلاصة بروكر العرب"

        title="الخلاصة: هل الفوركس مسموح في السعودية؟"

      >

        <Paragraph>

          يتطلب فهم الوضع القانوني للفوركس
          في السعودية التمييز بين نشاط
          المتداول الفردي ونشاط شركات
          الوساطة المالية، وبين التراخيص
          المحلية والدولية.

        </Paragraph>

        <Paragraph>

          وتوجد شركات تداول عالمية تعمل
          ضمن أطر رقابية مختلفة، إلا أن
          الحصول على ترخيص في دولة أجنبية
          لا يمنحها تلقائياً الحق في تقديم
          خدماتها داخل المملكة.

        </Paragraph>

        <Paragraph>

          لذلك فإن الخطوة الأساسية لأي
          شخص مهتم بتداول الفوركس هي
          فهم طبيعة المنتج المالي، والتحقق
          من الوضع التنظيمي للشركة والكيان
          القانوني الذي يقدم الخدمة، ثم
          تقييم شروط التداول والمخاطر
          قبل اتخاذ القرار.

        </Paragraph>

        <div className="!my-6 rounded-[15px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-5">

          <h3 className="mb-3 text-[15px] font-black text-[#102747]">
            أهم ما ينبغي تذكره
          </h3>

          <ArticleList
            items={[
              "الترخيص الدولي لا يعادل ترخيصاً سعودياً.",
              "تحقق من الكيان القانوني الذي يقدم الخدمة فعلياً.",
              "اعتمد على السجلات والمصادر التنظيمية الرسمية.",
              "قارن شروط الشركات دون تجاهل المخاطر المالية.",
            ]}
          />

        </div>

        <SubHeading>

          مقالات مرتبطة بالتداول في السعودية

        </SubHeading>

        <RelatedArticleLinks />

      </ArticleSection>

      {/* =====================================================
          09. FREQUENTLY ASKED QUESTIONS
      ====================================================== */}

      <ArticleSection

        id="faq"

        eyebrow="الأسئلة الشائعة"

        title="أسئلة شائعة حول قانونية الفوركس في السعودية"

      >

        <div className="!my-6 rounded-[16px] border border-slate-200 bg-[#fcfdff] p-3 sm:p-6">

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
          10. OFFICIAL SOURCES
      ====================================================== */}

      <ArticleSection

        id="sources"

        eyebrow="المصادر والشفافية"

        title="المصادر الرسمية والمراجع التنظيمية"

      >

        <Paragraph>

          أعد فريق بروكر العرب هذا الدليل
          بالاستناد إلى التعليمات والبيانات
          المنشورة لدى الجهات التنظيمية
          السعودية، بهدف توضيح الفروق
          بين التراخيص المحلية والدولية
          ومساعدة القارئ على فهم الوضع
          التنظيمي لتداول الفوركس.

        </Paragraph>

        <ArticleSources />

        <div className="!mt-6 rounded-[13px] border border-amber-100 bg-amber-50/60 p-4 sm:p-5">

          <p className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            <strong className="text-[#102747]">
              إخلاء المسؤولية:
            </strong>

            {" "}

            هذه المقالة لأغراض تعليمية
            ومعلوماتية فقط، ولا تمثل
            استشارة قانونية أو توصية
            استثمارية أو دعوة للتعامل
            مع وسيط معين.

            وقد تتغير الأنظمة والتعليمات
            المالية بمرور الوقت، لذلك
            ينبغي الرجوع إلى الجهات
            الرسمية أو مستشار قانوني
            مختص للتحقق من الوضع النظامي
            للحالات الفردية.

            وينطوي تداول الفوركس وعقود
            الفروقات باستخدام الرافعة
            المالية على مخاطر مرتفعة
            وقد يؤدي إلى خسائر مالية كبيرة.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */