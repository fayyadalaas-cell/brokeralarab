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
   ARABIC ARTICLE — GOLD TRADING FOR BEGINNERS
   ========================================================= */

const SLUG = "gold-trading-for-beginners";

const HERO_IMAGE =
  "/articles/gold-trading-for-beginners.webp";

const ARTICLE = {
  title: "كيفية تداول الذهب للمبتدئين – دليل شامل",

  seoTitle: "كيفية تداول الذهب للمبتدئين – دليل شامل",

  titleMain: "كيفية تداول الذهب للمبتدئين",

  titleHighlight: "دليل شامل لتداول XAUUSD",

  description:
    "تعلم كيفية تداول الذهب للمبتدئين خطوة بخطوة، وفهم عقود XAUUSD وحساب اللوت والأرباح والخسائر والرافعة المالية، واختيار الوسيط وإدارة المخاطر.",

  heroDescription:
    "دليل تعليمي شامل يشرح كيفية تداول الذهب عبر الإنترنت من الصفر، وفهم آلية الشراء والبيع وعقود XAUUSD، وحساب أحجام الصفقات وتكاليف التداول والهامش، مع أمثلة عملية واستراتيجيات تعليمية وأسس إدارة المخاطر واختيار شركات تداول الذهب.",

  category: "أدلة التداول",

  subcategory: "أدلة التداول",

  articleType: "دليل تعليمي شامل",

  breadcrumb: "تداول الذهب للمبتدئين",

  publisher: "بروكر العرب",

  published: "2026-11-28",

  modified: "2026-11-28",

  heroAlt:
    "كيفية تداول الذهب للمبتدئين وفهم حركة أسعار XAUUSD وعقود تداول الذهب عبر الإنترنت",

  heroCaption:
    "دليل بروكر العرب لتعلم أساسيات تداول الذهب وفهم تكاليف الصفقات والمخاطر المرتبطة بها.",
};

/* =========================================================
   SEO METADATA
========================================================= */

const ARTICLE_KEYWORDS = [
  "كيفية تداول الذهب للمبتدئين",
  "تعلم تداول الذهب من الصفر",
  "تداول الذهب",
  "تداول الذهب خطوة بخطوة",
  "تداول XAUUSD",
  "شرح اللوت في الذهب",
  "حساب أرباح تداول الذهب",
  "تداول الذهب بالرافعة المالية",
  "تداول الذهب على MT5",
  "مخاطر تداول الذهب",
  "استراتيجيات تداول الذهب",
  "شركات تداول الذهب",
];

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "ar",

  slug: SLUG,

  title: ARTICLE.title,

  seoTitle: ARTICLE.seoTitle,

  description: ARTICLE.description,

  category: ARTICLE.subcategory,

  categoryName: ARTICLE.category,

  categoryHref: "/learn-trading",

  author: ARTICLE.publisher,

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
      name: "Gold Trading",
    },
    {
      "@type": "Thing",
      name: "XAUUSD",
    },
    {
      "@type": "Thing",
      name: "Contracts for Difference",
    },
    {
      "@type": "Thing",
      name: "Trading Risk Management",
    },
  ],
};

export const metadata =
  createArticleMetadata(ARTICLE_SEO);

export const revalidate = 3600;

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

const contents = [
  { id: "summary", label: "ملخص دليل تداول الذهب" },

  { id: "what-is-gold-trading", label: "ما هو تداول الذهب؟" },

  { id: "xauusd", label: "ما معنى XAUUSD؟" },

  { id: "investment-vs-trading", label: "التداول والاستثمار في الذهب" },

  { id: "how-it-works", label: "كيف يعمل تداول الذهب؟" },

  { id: "terminology", label: "مصطلحات تداول الذهب" },

  { id: "price-factors", label: "العوامل المؤثرة في أسعار الذهب" },

  { id: "getting-started", label: "كيفية تداول الذهب خطوة بخطوة" },

  { id: "profit-loss", label: "حساب الأرباح والخسائر" },

  { id: "leverage-margin", label: "الرافعة المالية والهامش" },

  { id: "trading-costs", label: "تكاليف تداول الذهب" },

  { id: "choose-broker", label: "اختيار شركة تداول الذهب" },

  { id: "trading-hours", label: "أفضل أوقات تداول الذهب" },

  { id: "gold-analysis", label: "كيفية تحليل الذهب" },

  { id: "strategies", label: "استراتيجيات تداول الذهب" },

  { id: "risk-management", label: "إدارة المخاطر ورأس المال" },

  { id: "starting-capital", label: "كم تحتاج من المال؟" },

  { id: "common-mistakes", label: "أخطاء المتداولين المبتدئين" },

  { id: "advantages-risks", label: "مزايا ومخاطر تداول الذهب" },

  { id: "conclusion", label: "خلاصة فريق بروكر العرب" },

  { id: "faq", label: "الأسئلة الشائعة" },

  { id: "sources", label: "المصادر والمراجع" },
];

/* =========================================================
   INTERNAL ARTICLE LINKS
========================================================= */

const relatedArticles = [
  {
    title: "أفضل أوقات تداول الذهب خلال اليوم",
    href: "/articles/best-time-to-trade-gold",
    description:
      "دراسة إحصائية عن نشاط الذهب خلال جلسات التداول العالمية.",
  },
  {
    title: "كيف يتفاعل الذهب مع قرارات الفيدرالي؟",
    href: "/articles/gold-reaction-fed-decisions",
    description:
      "تحليل تاريخي لحركة أسعار الذهب عقب قرارات السياسة النقدية الأمريكية.",
  },
  {
    title: "تأثير التضخم الأمريكي على أسعار الذهب",
    href: "/articles/us-inflation-impact-on-gold",
    description:
      "فهم العلاقة بين التضخم والدولار والعوائد الحقيقية وأسعار الذهب.",
  },
  {
    title: "أكبر انهيارات الذهب في التاريخ",
    href: "/articles/gold-price-crashes-history",
    description:
      "مقارنة تاريخية لأبرز موجات هبوط الذهب ومدد التعافي.",
  },
  {
    title: "توقعات أسعار الذهب في 2027",
    href: "/articles/gold-price-forecast-2027",
    description:
      "استعراض السيناريوهات والعوامل الاقتصادية المؤثرة في مستقبل الذهب.",
  },
];

/* =========================================================
   BROKER GROUPS
========================================================= */

const BROKER_GROUP_ONE = [
  "icmarkets",
  "exness",
  "xs",
];

const BROKER_GROUP_TWO = [
  "pepperstone",
  "capital-com",
  "xm",
];

const BROKER_SLUGS = [
  ...BROKER_GROUP_ONE,
  ...BROKER_GROUP_TWO,
];

type ArticleBroker = {
  id: number;
  name: string | null;
  slug: string;
  logo: string | null;
  rating: number | null;
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("brokers")
    .select("id, name, slug, logo, rating")
    .in("slug", BROKER_SLUGS)
    .eq("publication_status", "published")
    .eq("is_full_review", true);

  if (error) {
    console.error(
      "Gold beginner article brokers:",
      error.message
    );

    return [];
  }

  return (data ?? []) as ArticleBroker[];
}

function selectBrokers(
  brokers: ArticleBroker[],
  slugs: string[]
) {
  return slugs.flatMap((slug) => {
    const broker = brokers.find(
      (item) => item.slug === slug
    );

    return broker ? [broker] : [];
  });
}

/* =========================================================
   INTERNAL LINK COMPONENT
========================================================= */

function ArticleLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-bold text-[#1765b5] underline decoration-blue-200 underline-offset-4 transition-colors hover:text-blue-800 hover:decoration-blue-600"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   RESPONSIVE ARTICLE TABLE — CENTERED CONTENT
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

      <div className="w-full overflow-x-auto rounded-[16px] border border-slate-200 bg-white">

        <table
  dir="rtl"
  className={`w-full border-collapse text-center text-[12px] sm:text-[13px] ${
    headers.length === 2
      ? "min-w-0 table-fixed"
      : "min-w-[560px]"
  }`}
>

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className={`px-2 py-3.5 text-center align-middle font-black text-[#173c68] sm:px-4 ${
  headers.length === 2
    ? "whitespace-normal break-words"
    : "whitespace-nowrap"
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
                className="border-b border-slate-100 transition-colors last:border-b-0 odd:bg-white even:bg-[#f8fafc] hover:bg-blue-50/60"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`px-4 py-3.5 text-center align-middle leading-7 ${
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

        <figcaption className="mt-2 text-center text-[11px] leading-6 text-slate-500 sm:text-[12px]">

          {caption}

        </figcaption>

      )}

    </figure>

  );
}

/* =========================================================
   NUMERIC VALUE
========================================================= */

function NumberValue({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span
      dir="ltr"
      className="inline-block whitespace-nowrap font-bold tabular-nums text-[#173c68]"
    >
      {children}
    </span>
  );
}

/* =========================================================
   FORMULA BOX
========================================================= */

function FormulaBox({
  title,
  formula,
  example,
}: {
  title: string;
  formula: string;
  example?: string;
}) {
  return (

    <div className="!my-6 overflow-hidden rounded-[16px] border border-[#cfe0f5] bg-[#f3f7fd]">

      <div className="border-b border-[#dce7f6] px-4 py-3 sm:px-5">

        <div className="text-[13px] font-black text-[#173c68] sm:text-[15px]">

          {title}

        </div>

      </div>

      <div className="p-4 text-center sm:p-6">

        <div className="text-[14px] font-black leading-8 text-[#155da9] sm:text-[17px]">

          {formula}

        </div>

        {example && (

          <div
            dir="ltr"
            className="mt-3 break-words rounded-xl border border-blue-100 bg-white px-3 py-3 text-[14px] font-black leading-7 text-[#102747] sm:text-[19px]"
          >

            {example}

          </div>

        )}

      </div>

    </div>

  );
}

/* =========================================================
   BROKER CARDS
========================================================= */

function BrokerCards({
  title,
  description,
  brokers,
}: {
  title: string;
  description: string;
  brokers: ArticleBroker[];
}) {
  if (!brokers.length) return null;

  return (

    <div className="!my-8 overflow-hidden rounded-[20px] border border-[#d7e5f5] bg-[#f4f8fd]">

      <div className="border-b border-blue-100 px-4 py-4 sm:px-5">

        <div className="flex items-center gap-2">

          <span
            aria-hidden="true"
            className="h-6 w-1 shrink-0 rounded-full bg-brand-600"
          />

          <h3 className="text-[16px] font-black text-[#102747] sm:text-[19px]">

            {title}

          </h3>

        </div>

        <p className="mt-2 text-[12px] font-medium leading-7 text-slate-600">

          {description}

        </p>

      </div>

      <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-3 sm:p-4">

        {brokers.map((broker) => (

          <div
            key={broker.id}
            className="flex min-w-0 flex-col overflow-hidden rounded-[15px] border border-slate-200 bg-white p-3 shadow-sm transition duration-300 hover:border-blue-300 hover:shadow-md"
          >

            <div className="flex h-[82px] items-center justify-center overflow-hidden">

              {broker.logo ? (

                <img
                  src={broker.logo}
                  alt={`شعار ${broker.name}`}
                  loading="lazy"
                  className="h-[68px] w-[145px] max-w-full object-contain mix-blend-multiply"
                  style={{
                    transform:
                      broker.slug === "capital-com"
                        ? "scale(1.35)"
                        : "scale(1.45)",
                  }}
                />

              ) : (

                <span
                  dir="ltr"
                  className="text-[17px] font-black text-[#102747]"
                >

                  {broker.name}

                </span>

              )}

            </div>

            <div
              dir="ltr"
              className="mt-1 text-center text-[14px] font-black text-[#102747]"
            >

              {broker.name}

            </div>

            <div className="my-3 flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-[#f4f8fd] px-3 py-2">

              <span className="text-[17px] text-amber-500">

                ★

              </span>

              <span
                dir="ltr"
                className="text-[20px] font-black tabular-nums text-brand-600"
              >

                {broker.rating?.toFixed(2) ?? "—"}

              </span>

              <span className="text-[10px] font-bold text-slate-500">

                من 5

              </span>

            </div>

            <Link
              href={`/brokers/${broker.slug}`}
              className="mt-auto flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-2 text-center text-[12px] font-black text-white transition hover:bg-brand-700"
            >

              عرض تقييم الشركة

              <span aria-hidden="true">←</span>

            </Link>

          </div>

        ))}

      </div>

      <div className="border-t border-blue-100 px-4 py-3">

        <p className="text-[10px] leading-6 text-slate-500 sm:text-[11px]">

          التقييمات المعروضة هي التقييمات العامة للشركات
          لدى بروكر العرب وليست تقييماً مستقلاً لعقود الذهب.
          تختلف المنتجات وشروط التداول حسب الدولة والكيان
          القانوني ونوع الحساب. وقد تربط الموقع علاقات
          تجارية ببعض الشركات المعروضة.

        </p>

        <Link
          href="/best-brokers/gold"
          className="mt-3 inline-flex items-center gap-2 text-[13px] font-black text-brand-600 hover:underline"
        >

          مقارنة منصات تداول الذهب

          <span aria-hidden="true">←</span>

        </Link>

      </div>

    </div>

  );
}

/* =========================================================
   EDUCATIONAL TRADE DIAGRAM
========================================================= */

function TradeDiagram({
  side,
}: {
  side: "buy" | "sell";
}) {
  const isBuy = side === "buy";

  const profit = isBuy ? 4020 : 3980;

  const stop = isBuy ? 3990 : 4010;

  return (

    <figure className="!my-6 overflow-hidden rounded-[18px] border border-slate-200 bg-white">

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#f5f8fc] px-4 py-4 sm:px-5">

        <div>

          <div className="text-[15px] font-black text-[#102747]">

            {isBuy
              ? "مثال تعليمي لصفقة شراء الذهب"
              : "مثال تعليمي لصفقة بيع الذهب"}

          </div>

          <div className="mt-1 text-[11px] text-slate-500">

            حجم الصفقة: 0.01 لوت — أونصة واحدة في المثال

          </div>

        </div>

        <span
          dir="ltr"
          className={`rounded-lg px-3 py-1.5 text-[12px] font-black ${
            isBuy
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >

          {isBuy ? "BUY" : "SELL"}

        </span>

      </div>

      <div className="p-3 sm:p-5">

        <svg
          viewBox="0 0 640 290"
          role="img"
          aria-label={
            isBuy
              ? "رسم تعليمي يوضح سعر دخول صفقة شراء الذهب وهدف الربح ووقف الخسارة"
              : "رسم تعليمي يوضح سعر دخول صفقة بيع الذهب وهدف الربح ووقف الخسارة"
          }
          className="h-auto w-full"
        >

          <rect
            width="640"
            height="290"
            rx="12"
            fill="#f8fafc"
          />

          {[45, 95, 145, 195, 245].map((y) => (

            <line
              key={y}
              x1="25"
              y1={y}
              x2="615"
              y2={y}
              stroke="#e2e8f0"
              strokeDasharray="5 5"
            />

          ))}

          {isBuy ? (

            <>

              <rect
                x="35"
                y="45"
                width="410"
                height="140"
                fill="#16a34a"
                opacity="0.07"
              />

              <rect
                x="35"
                y="185"
                width="410"
                height="70"
                fill="#dc2626"
                opacity="0.07"
              />

              <path
                d="M40 200 L85 180 L125 198 L165 155 L210 169 L250 125 L290 140 L335 92 L375 105 L420 45"
                fill="none"
                stroke="#16a34a"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

            </>

          ) : (

            <>

              <rect
                x="35"
                y="35"
                width="410"
                height="70"
                fill="#dc2626"
                opacity="0.07"
              />

              <rect
                x="35"
                y="105"
                width="410"
                height="140"
                fill="#16a34a"
                opacity="0.07"
              />

              <path
                d="M40 88 L85 105 L125 94 L165 140 L210 124 L250 166 L290 151 L335 204 L375 190 L420 245"
                fill="none"
                stroke="#dc2626"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

            </>

          )}

          {/* TAKE PROFIT */}

          <line
            x1="25"
            y1={isBuy ? 45 : 245}
            x2="615"
            y2={isBuy ? 45 : 245}
            stroke="#16a34a"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />

          <rect
            x="456"
            y={isBuy ? 22 : 222}
            width="154"
            height="23"
            rx="5"
            fill="#dcfce7"
          />

          <text
            x="533"
            y={isBuy ? 38 : 238}
            textAnchor="middle"
            fontSize="12"
            fontWeight="bold"
            fill="#166534"
          >

            TP: ${profit.toLocaleString("en-US")}

          </text>

          {/* ENTRY PRICE */}

          <line
            x1="25"
            y1={isBuy ? 185 : 105}
            x2="615"
            y2={isBuy ? 185 : 105}
            stroke="#2563eb"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />

          <rect
            x="456"
            y={isBuy ? 162 : 82}
            width="154"
            height="23"
            rx="5"
            fill="#dbeafe"
          />

          <text
            x="533"
            y={isBuy ? 178 : 98}
            textAnchor="middle"
            fontSize="12"
            fontWeight="bold"
            fill="#1d4ed8"
          >

            Entry: $4,000

          </text>

          {/* STOP LOSS */}

          <line
            x1="25"
            y1={isBuy ? 255 : 35}
            x2="615"
            y2={isBuy ? 255 : 35}
            stroke="#dc2626"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />

          <rect
            x="456"
            y={isBuy ? 232 : 12}
            width="154"
            height="23"
            rx="5"
            fill="#fee2e2"
          />

          <text
            x="533"
            y={isBuy ? 248 : 28}
            textAnchor="middle"
            fontSize="12"
            fontWeight="bold"
            fill="#b91c1c"
          >

            SL: ${stop.toLocaleString("en-US")}

          </text>

          <text
            x="320"
            y="280"
            textAnchor="middle"
            fontSize="10"
            fill="#64748b"
          >

            Illustrative example — Not actual market data

          </text>

        </svg>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-2.5 text-center sm:p-4">

            <div className="text-[10px] font-bold text-emerald-700 sm:text-[12px]">

              الربح المحتمل

            </div>

            <div
              dir="ltr"
              className="mt-1 text-[18px] font-black text-emerald-700 sm:text-[25px]"
            >

              +$20

            </div>

          </div>

          <div className="rounded-xl border border-red-100 bg-red-50 p-2.5 text-center sm:p-4">

            <div className="text-[10px] font-bold text-red-700 sm:text-[12px]">

              الخسارة المخططة

            </div>

            <div
              dir="ltr"
              className="mt-1 text-[18px] font-black text-red-700 sm:text-[25px]"
            >

              -$10

            </div>

          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-2.5 text-center sm:p-4">

            <div className="text-[10px] font-bold text-brand-600 sm:text-[12px]">

              العائد إلى المخاطرة

            </div>

            <div
              dir="ltr"
              className="mt-1 text-[18px] font-black text-brand-600 sm:text-[25px]"
            >

              2:1

            </div>

          </div>

        </div>

      </div>

      <figcaption className="border-t border-slate-100 px-4 py-3 text-[11px] leading-6 text-slate-500">

        مثال افتراضي قبل احتساب السبريد والعمولات ورسوم
        التبييت والانزلاق السعري. لا يمثل الرسم حركة
        فعلية للسوق أو توصية بفتح صفقة. وقد يتجاوز
        مقدار الخسارة المستوى المخطط له عند حدوث فجوات سعرية.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   RISK COMPARISON CHART
========================================================= */

function RiskComparisonChart() {
  const items = [
    { lot: "0.01", loss: 10 },
    { lot: "0.05", loss: 50 },
    { lot: "0.10", loss: 100 },
    { lot: "0.50", loss: 500 },
    { lot: "1.00", loss: 1000 },
  ];

  return (

    <figure className="!my-6 rounded-[18px] border border-slate-200 bg-[#f8fafc] p-4 sm:p-6">

      <h3 className="text-[15px] font-black text-[#102747] sm:text-[17px]">

        أثر حجم العقد على الخسارة المحتملة

      </h3>

      <p className="mt-2 text-[12px] leading-7 text-slate-500">

        بافتراض تحرك الذهب بمقدار 10 دولارات للأونصة
        عكس اتجاه الصفقة، وحجم عقد قياسي يبلغ 100 أونصة.

      </p>

      <div className="mt-5 space-y-4">

        {items.map((item) => (

          <div
            key={item.lot}
            className="grid grid-cols-[65px_minmax(0,1fr)_65px] items-center gap-3 sm:grid-cols-[90px_minmax(0,1fr)_85px]"
          >

            <span
              dir="ltr"
              className="text-[11px] font-bold text-[#102747] sm:text-[13px]"
            >

              {item.lot} Lot

            </span>

            <div className="h-5 overflow-hidden rounded-md bg-slate-200">

              <div
                className="h-full rounded-md bg-gradient-to-l from-red-400 to-red-600"
                style={{
                  width: `${item.loss / 10}%`,
                }}
              />

            </div>

            <span
              dir="ltr"
              className="text-left text-[12px] font-black text-red-700 sm:text-[14px]"
            >

              ${item.loss.toLocaleString("en-US")}

            </span>

          </div>

        ))}

      </div>

      <figcaption className="mt-5 border-t border-slate-200 pt-3 text-[11px] leading-6 text-slate-500">

        يتضاعف أثر تغير السعر على رصيد المتداول بصورة
        خطية مع زيادة حجم الصفقة، قبل احتساب التكاليف.

      </figcaption>

    </figure>

  );
}

/* =========================================================
   RELATED GOLD ARTICLES
========================================================= */

function RelatedGoldArticles() {
  return (

    <div className="!my-7 overflow-hidden rounded-[18px] border border-blue-100 bg-[#f5f8fd]">

      <div className="border-b border-blue-100 px-4 py-4">

        <h3 className="text-[16px] font-black text-[#102747]">

          مكتبة بروكر العرب لأبحاث وتداول الذهب

        </h3>

        <p className="mt-1 text-[12px] leading-6 text-slate-500">

          وسّع معرفتك بالذهب من خلال الدراسات والأدلة المتخصصة.

        </p>

      </div>

      <div className="grid gap-2 p-3 sm:grid-cols-2">

        {relatedArticles.map((article) => (

          <Link
            key={article.href}
            href={article.href}
            className="group flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 hover:shadow-sm"
          >

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-brand-600">

              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >

                <path d="M4 19V5" />
                <path d="M4 19h16" />
                <path d="m7 14 4-4 3 3 5-7" />

              </svg>

            </div>

            <div className="min-w-0 flex-1">

              <div className="text-[12px] font-black leading-6 text-[#173c68] group-hover:text-brand-600">

                {article.title}

              </div>

              <p className="mt-1 text-[11px] leading-6 text-slate-500">

                {article.description}

              </p>

            </div>

            <span
              aria-hidden="true"
              className="text-brand-600 transition-transform group-hover:-translate-x-1"
            >

              ←

            </span>

          </Link>

        ))}

      </div>

    </div>

  );
}

/* =========================================================
   FAQ DATA
========================================================= */

const FAQs = [
  {
    question: "كيف أبدأ تداول الذهب من الصفر؟",
    answer:
      "ابدأ بتعلم كيفية عمل عقود الذهب وفهم حجم اللوت والسبريد والهامش والمخاطر، ثم اختر وسيطاً خاضعاً لرقابة مناسبة ومتاحة خدماته بصورة قانونية في بلد إقامتك. استخدم حساباً تجريبياً للتدرب على تنفيذ الأوامر وإدارة الصفقات قبل التفكير في استخدام الأموال الحقيقية.",
  },
  {
    question: "ما معنى XAUUSD في التداول؟",
    answer:
      "XAUUSD هو رمز يستخدم للتعبير عن سعر الذهب مقابل الدولار الأمريكي. يشير XAU إلى الذهب، بينما يشير USD إلى الدولار الأمريكي. ويعكس السعر عادة قيمة الأونصة الترويسية الواحدة من الذهب بالدولار.",
  },
  {
    question: "كم يساوي 0.01 لوت في الذهب؟",
    answer:
      "إذا كان العقد القياسي لدى شركة التداول يعادل 100 أونصة، فإن 0.01 لوت يعادل أونصة واحدة. لكن حجم العقد قد يختلف حسب الوسيط ونوع الحساب والرمز، لذلك يجب الرجوع إلى مواصفات الأداة المالية داخل المنصة.",
  },
  {
    question: "هل يمكن تداول الذهب بمبلغ 100 دولار؟",
    answer:
      "قد يسمح بعض الوسطاء بفتح صفقات ذهب باستخدام رصيد قدره 100 دولار، حسب الحد الأدنى للعقد والهامش والرافعة المالية. لكن القدرة التقنية على فتح الصفقة لا تعني أن المبلغ كافٍ لإدارة المخاطر بصورة مناسبة، وقد تؤدي حركة سعرية صغيرة إلى خسارة نسبة كبيرة من الحساب.",
  },
  {
    question: "هل تداول الذهب مناسب للمبتدئين؟",
    answer:
      "يمكن للمبتدئين تعلم خصائص الذهب وآليات تداوله باستخدام الحسابات التجريبية، لكن الذهب قد يشهد تقلبات حادة، خصوصاً عند صدور البيانات الاقتصادية. وتداول عقود الفروقات بالرافعة المالية ينطوي على مخاطر مرتفعة ولا يناسب جميع المستثمرين.",
  },
  {
    question: "ما الفرق بين تداول الذهب وشراء الذهب الحقيقي؟",
    answer:
      "شراء الذهب الحقيقي يعني امتلاك المعدن نفسه، مثل السبائك أو العملات الذهبية. أما تداول عقود الفروقات على الذهب فيعتمد على تغير السعر دون امتلاك المعدن، وقد يتضمن رافعة مالية ورسوم تمويل ومخاطر مرتبطة بالوسيط.",
  },
  {
    question: "هل يمكن الربح عندما ينخفض سعر الذهب؟",
    answer:
      "يمكن لبعض الأدوات المالية، ومنها عقود الفروقات، إتاحة فتح صفقات بيع تستفيد من انخفاض السعر. لكن ارتفاع الذهب بدلاً من انخفاضه يؤدي إلى خسائر، ولا توجد طريقة تضمن نجاح الصفقة.",
  },
  {
    question: "ما أفضل وقت لتداول الذهب؟",
    answer:
      "تزداد السيولة والنشاط عادة خلال جلسة لندن وفترة تداخلها مع جلسة نيويورك، كما قد ترتفع التقلبات وقت صدور البيانات الاقتصادية الأمريكية. ومع ذلك فإن ارتفاع النشاط لا يعني أن تلك الفترة أكثر ربحية أو مناسبة لكل متداول.",
  },
  {
    question: "هل يمكن تداول الذهب طوال اليوم؟",
    answer:
      "تتوفر أسعار الذهب عبر كثير من منصات التداول خلال معظم ساعات أيام العمل الأسبوعية، مع فترات توقف يومية وإغلاقات نهاية الأسبوع والعطلات. تختلف ساعات التداول الدقيقة حسب الأداة والوسيط والتوقيت الموسمي.",
  },
  {
    question: "كيف أحسب أرباح صفقة الذهب؟",
    answer:
      "تحسب النتيجة الإجمالية لصفقة الشراء بضرب الفرق بين سعر الخروج وسعر الدخول في عدد الأونصات المتداولة. وفي صفقة البيع يطرح سعر الخروج من سعر الدخول. بعد ذلك تخصم تكاليف التداول والتمويل وأي رسوم أخرى للوصول إلى النتيجة الصافية.",
  },
  {
    question: "هل الرافعة المالية تزيد أرباح الذهب؟",
    answer:
      "الرافعة المالية تتيح التحكم في قيمة اسمية أكبر باستخدام هامش أقل. وإذا بقي حجم الصفقة ثابتاً، فإن تغيير الرافعة وحده لا يغير قيمة الربح أو الخسارة الناتجة عن حركة السعر، لكنه يغير الهامش المطلوب. وقد تشجع الرافعة المرتفعة على فتح أحجام أكبر، مما يرفع المخاطر.",
  },
  {
    question: "هل توجد استراتيجية مضمونة لتداول الذهب؟",
    answer:
      "لا توجد استراتيجية تضمن الربح في جميع الظروف. تتغير الأسواق والسيولة والتقلبات، وقد تمر أي استراتيجية بفترات خسارة متتالية. لذلك ينبغي اختبار الاستراتيجيات وتقييم مخاطرها وعدم الاعتماد على الوعود بالأرباح المضمونة.",
  },
  {
    question: "هل تداول الذهب على MT4 أو MT5 أفضل؟",
    answer:
      "يعتمد الاختيار على خصائص المنصة التي يحتاجها المتداول وعلى المنتجات والتنفيذ المتاح لدى الوسيط. يمكن أن تدعم المنصتان تداول الذهب لدى بعض الشركات، لكن جودة التداول ترتبط أيضاً بالتكاليف ومواصفات العقد والتنفيذ وليس باسم المنصة وحده.",
  },
  {
    question: "هل وقف الخسارة يحمي الحساب بشكل كامل؟",
    answer:
      "يساعد أمر وقف الخسارة على تحديد مستوى خروج مخطط للصفقة، لكنه لا يضمن دائماً تنفيذ الأمر بالسعر المحدد. قد تؤدي الفجوات السعرية والانزلاقات وضعف السيولة إلى تنفيذ الصفقة بسعر مختلف، وبالتالي تجاوز مقدار الخسارة المتوقعة.",
  },
  {
    question: "كيف أختار شركة موثوقة لتداول الذهب؟",
    answer:
      "تحقق من الترخيص والكيان القانوني المسؤول عن حسابك عبر السجل الرسمي للجهة الرقابية، وتأكد من السماح بتقديم الخدمة في بلدك. قارن مواصفات عقد الذهب والسبريد والعمولات والتمويل والتنفيذ وشروط السحب وحماية أموال العملاء قبل اتخاذ القرار.",
  },
];

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title: "World Gold Council — How to Invest in Gold",
    url: "https://www.gold.org/goldhub/how-to-invest",
    description:
      "مرجع لفهم الأدوات المختلفة للاستثمار في الذهب وخصائص امتلاك المعدن.",
  },
  {
    title: "CME Group — Gold Futures",
    url: "https://www.cmegroup.com/markets/metals/precious/gold.html",
    description:
      "مرجع رسمي للعقود الآجلة على الذهب ومواصفات المنتجات المتداولة في البورصة.",
  },
  {
    title: "London Bullion Market Association — LBMA",
    url: "https://www.lbma.org.uk/",
    description:
      "مرجع لسوق المعادن النفيسة والتسعير المرجعي للذهب.",
  },
  {
    title: "Federal Reserve — Monetary Policy",
    url: "https://www.federalreserve.gov/monetarypolicy.htm",
    description:
      "مصدر رسمي لقرارات السياسة النقدية وأسعار الفائدة الأمريكية.",
  },
  {
    title: "U.S. Bureau of Labor Statistics — Consumer Price Index",
    url: "https://www.bls.gov/cpi/",
    description:
      "المصدر الرسمي لبيانات مؤشر أسعار المستهلكين في الولايات المتحدة.",
  },
  {
    title: "Financial Conduct Authority — FCA",
    url: "https://www.fca.org.uk/",
    description:
      "مرجع للضوابط الرقابية ومخاطر المنتجات المالية ذات الرافعة المالية.",
  },
  {
    title: "MetaTrader 5 — Trading Platform Help",
    url: "https://www.metatrader5.com/en/terminal/help",
    description:
      "الوثائق الرسمية لمواصفات الأدوات المالية وتنفيذ أوامر التداول.",
  },
];

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function GoldTradingForBeginnersPage() {

  const brokers = await getArticleBrokers();

  const firstBrokerGroup = selectBrokers(
    brokers,
    BROKER_GROUP_ONE
  );

  const secondBrokerGroup = selectBrokers(
    brokers,
    BROKER_GROUP_TWO
  );

  return (

    <ArticleLayout

      language="ar"

      title={ARTICLE.titleMain}

      titleHighlight={ARTICLE.titleHighlight}

      description={ARTICLE.heroDescription}

      category={ARTICLE.category}

      categoryHref="/learn-trading"

      subcategory={ARTICLE.subcategory}

      articleType={ARTICLE.articleType}

      breadcrumbTitle={ARTICLE.breadcrumb}

      author="فريق بروكر العرب"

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

            يُعد الذهب أحد أشهر الأصول المالية في
            العالم، ويحظى باهتمام المستثمرين والمتداولين
            بسبب ارتباطه بالتضخم وأسعار الفائدة
            والدولار الأمريكي والاضطرابات الاقتصادية.
            ومع انتشار منصات التداول الإلكترونية،
            أصبح الوصول إلى الأدوات المالية المرتبطة
            بسعر الذهب أسهل من أي وقت مضى.

          </Paragraph>

          <Paragraph>

            لكن تعلم كيفية تداول الذهب للمبتدئين
            لا يقتصر على معرفة متى تشتري ومتى تبيع.
            فمن الضروري فهم طبيعة الأداة المالية
            التي تتداولها، وكيفية حساب حجم العقد
            وتكاليف الصفقة والهامش المطلوب، ومدى
            تأثير تحركات الأسعار على رأس المال.

          </Paragraph>

          <Paragraph>

            ويختلف تداول الذهب عبر عقود الفروقات
            اختلافاً جوهرياً عن شراء السبائك أو
            الاستثمار طويل الأجل في المعدن. فالرافعة
            المالية قد تجعل حركة سعرية محدودة كافية
            لإحداث خسائر كبيرة في حساب التداول.

          </Paragraph>

          <Paragraph>

            في هذا الدليل من <Strong>بروكر العرب</Strong>{" "}
            نشرح أساسيات تداول الذهب خطوة بخطوة،
            بدءاً من فهم رمز XAUUSD وصولاً إلى
            حساب الأرباح والخسائر واختيار الوسيط
            وإدارة المخاطر، مع أمثلة حسابية ورسومات
            تعليمية تساعد القارئ على فهم آلية التداول
            بصورة عملية.

          </Paragraph>

        </>

      }

    >

      {/* ===================================================
          01 — ARTICLE SUMMARY
      ==================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="ملخص الدليل"
        title="أهم ما يجب معرفته قبل تداول الذهب"
      >

        <ArticleList
          items={[
            <>
              <Strong>رمز الذهب:</Strong>{" "}
              يستخدم XAUUSD عادة للتعبير عن سعر
              أونصة الذهب مقابل الدولار الأمريكي.
            </>,
            <>
              <Strong>طبيعة التداول:</Strong>{" "}
              تتيح عقود الفروقات المضاربة على تغير
              السعر دون امتلاك الذهب فعلياً.
            </>,
            <>
              <Strong>حجم الصفقة:</Strong>{" "}
              يحدد عدد الأونصات التي تتعرض لتحركات
              السوق، ويؤثر مباشرة في الأرباح والخسائر.
            </>,
            <>
              <Strong>الرافعة المالية:</Strong>{" "}
              تقلل الهامش المطلوب لفتح الصفقة،
              لكنها قد تشجع على تحمل تعرض مالي
              أكبر من قدرة الحساب.
            </>,
            <>
              <Strong>اختيار الوسيط:</Strong>{" "}
              يعتمد على الترخيص والكيان القانوني
              والتكاليف ومواصفات العقود والتنفيذ.
            </>,
            <>
              <Strong>إدارة المخاطر:</Strong>{" "}
              ينبغي فهم حجم الخسارة المحتملة
              قبل فتح الصفقة، وليس بعد تحرك السوق.
            </>,
          ]}
        />

        <Note title="للمبتدئين">

          يفضل البدء بالتعلم والحسابات التجريبية،
          وعدم اعتبار سهولة فتح حساب تداول أو
          انخفاض الحد الأدنى للإيداع مؤشراً
          على انخفاض المخاطر.

        </Note>

      </ArticleSection>

      {/* ===================================================
          02 — WHAT IS GOLD TRADING?
      ==================================================== */}

      <ArticleSection
        id="what-is-gold-trading"
        eyebrow="أساسيات الذهب"
        title="ما هو تداول الذهب؟"
      >

        <Paragraph>

          تداول الذهب هو استخدام أدوات مالية مرتبطة
          بسعر المعدن الأصفر بهدف الاستفادة من
          تغيرات قيمته في الأسواق. وقد يكون ذلك من
          خلال امتلاك الذهب نفسه، أو شراء وحدات في
          صناديق استثمارية، أو استخدام عقود آجلة،
          أو تداول مشتقات مالية مثل عقود الفروقات.

        </Paragraph>

        <Paragraph>

          وفي منصات الفوركس وعقود الفروقات، يشير
          تداول الذهب غالباً إلى فتح صفقات شراء أو
          بيع على أداة مالية يتغير سعرها تبعاً لسعر
          الذهب في السوق، دون انتقال ملكية سبيكة
          ذهبية إلى المتداول.

        </Paragraph>

        <Paragraph>

          فعندما يتوقع المتداول ارتفاع السعر قد
          يختار فتح صفقة شراء، وعندما يتوقع
          انخفاضه قد يختار فتح صفقة بيع، وفقاً
          للأداة المالية المتاحة وشروط الوسيط.

        </Paragraph>

        <SubHeading>

          لماذا يحظى الذهب باهتمام المتداولين؟

        </SubHeading>

        <ArticleList
          items={[
            "ارتباطه بالتغيرات في أسعار الفائدة والسياسة النقدية.",
            "حساسيته للتطورات الاقتصادية والجيوسياسية العالمية.",
            "توفر أدوات مالية متنوعة مرتبطة بسعره.",
            "وجود نشاط وسيولة في الأسواق العالمية.",
            "استخدامه كأصل استثماري ووسيلة لتنويع المحافظ المالية.",
          ]}
        />

        <Paragraph>

          ومع ذلك فإن اعتبار الذهب أحد أصول الملاذ
          الآمن لا يعني أن صفقات الذهب بالرافعة
          المالية آمنة. فقد ينخفض سعر المعدن
          بصورة كبيرة، كما يمكن أن تؤدي تحركات
          قصيرة الأجل إلى خسائر تتجاوز توقعات
          المتداول.

        </Paragraph>

        <Paragraph>

          ويمكن التعرف على حجم هذه المخاطر تاريخياً
          من خلال دراسة{" "}
          <ArticleLink href="/articles/gold-price-crashes-history">

            أكبر انهيارات الذهب في التاريخ

          </ArticleLink>
          ، التي تستعرض موجات هبوط المعدن وفترات
          التعافي من أبرز الأزمات.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          03 — XAUUSD
      ==================================================== */}

      <ArticleSection
        id="xauusd"
        eyebrow="رموز الأسواق المالية"
        title="ما معنى XAUUSD في تداول الذهب؟"
      >

        <Paragraph>

          عند فتح منصة تداول إلكترونية والبحث عن
          الذهب، يظهر الرمز XAUUSD لدى كثير من
          الوسطاء. ويتكون هذا الرمز من جزأين:
          XAU الذي يشير إلى الذهب، وUSD الذي
          يشير إلى الدولار الأمريكي.

        </Paragraph>

        <div className="!my-6 grid grid-cols-2 gap-3">

          <div className="rounded-[16px] border border-amber-200 bg-[#fffaf0] p-5 text-center">

            <div
              dir="ltr"
              className="text-[30px] font-black text-amber-700 sm:text-[38px]"
            >

              XAU

            </div>

            <div className="mt-2 text-[14px] font-black text-slate-800">

              الذهب

            </div>

            <div className="mt-1 text-[11px] text-slate-500">

              الأصل المالي

            </div>

          </div>

          <div className="rounded-[16px] border border-blue-200 bg-[#f2f7fd] p-5 text-center">

            <div
              dir="ltr"
              className="text-[30px] font-black text-brand-600 sm:text-[38px]"
            >

              USD

            </div>

            <div className="mt-2 text-[14px] font-black text-slate-800">

              الدولار الأمريكي

            </div>

            <div className="mt-1 text-[11px] text-slate-500">

              عملة التسعير

            </div>

          </div>

        </div>

        <Paragraph>

          إذا ظهر سعر الذهب عند 4,000 دولار
          في مثال افتراضي، فهذا يعني أن السعر
          المرجعي للأداة يعادل 4,000 دولار لكل
          أونصة ترويسية من الذهب.

        </Paragraph>

        <Paragraph>

          وتساوي الأونصة الترويسية نحو 31.1035
          غراماً، وهي تختلف عن الأونصة المستخدمة
          في بعض وحدات الوزن العامة.

        </Paragraph>

        <SubHeading>

          هل يختلف رمز الذهب من شركة إلى أخرى؟

        </SubHeading>

        <Paragraph>

          نعم، فقد يستخدم بعض الوسطاء الرمز GOLD
          أو XAUUSD أو رموزاً تتضمن لاحقات
          إضافية مرتبطة بنوع الحساب أو بيئة
          التداول.

        </Paragraph>

        <Paragraph>

          ولا يكفي تشابه الرمز لإثبات أن مواصفات
          العقد متطابقة. فقد تختلف أحجام العقود
          والحد الأدنى للصفقات وقيمة حركة السعر
          والرافعة المالية وساعات التداول.

        </Paragraph>

        <Note title="معلومة مهمة">

          تحقق دائماً من مواصفات الرمز داخل
          منصة التداول، ولا تعتمد على اسم
          XAUUSD وحده عند حساب حجم الصفقة
          أو قيمة النقطة.

        </Note>

      </ArticleSection>

      {/* ===================================================
          04 — INVESTING VS TRADING
      ==================================================== */}

      <ArticleSection
        id="investment-vs-trading"
        eyebrow="أنواع الاستثمار والتداول"
        title="ما الفرق بين تداول الذهب والاستثمار فيه؟"
      >

        <Paragraph>

          توجد عدة طرق للتعرض لأسعار الذهب،
          ولكل طريقة خصائص ومخاطر وتكاليف مختلفة.
          لذلك فإن اختيار الأداة المالية يجب أن
          يسبق اتخاذ قرار الشراء أو البيع.

        </Paragraph>

        <DataTable
          headers={[
            "الطريقة",
            "امتلاك الذهب",
            "الرافعة المالية",
            "أبرز الخصائص",
          ]}
          rows={[
            [
              "السبائك والعملات الذهبية",
              "امتلاك مباشر",
              "عادة دون رافعة",
              "تكاليف شراء وتخزين وتأمين محتملة",
            ],
            [
              "صناديق الذهب المتداولة ETF",
              "امتلاك وحدات في الصندوق",
              "حسب هيكل الصندوق والحساب",
              "تعرض لسعر الذهب مع رسوم إدارة",
            ],
            [
              "العقود الآجلة Futures",
              "حسب نوع العقد والتسوية",
              "متاحة عبر الهامش",
              "عقود موحدة وتواريخ استحقاق",
            ],
            [
              "عقود الفروقات CFD",
              "لا يوجد امتلاك مباشر",
              "متاحة وفق الشروط",
              "المضاربة على تغير السعر مع مخاطر الرافعة",
            ],
            [
              "أسهم شركات تعدين الذهب",
              "امتلاك أسهم",
              "حسب نوع الحساب",
              "تتأثر بالذهب وأداء الشركة وتكاليفها",
            ],
          ]}
          caption="مقارنة تعليمية عامة، وقد تختلف خصائص المنتجات باختلاف هيكل الأداة والأسواق التي تتداول فيها."
        />

        <SubHeading>

          الاستثمار في الذهب الحقيقي

        </SubHeading>

        <Paragraph>

          يعتمد هذا النوع على شراء المعدن نفسه
          والاحتفاظ به، وقد يكون الهدف تنويع
          الثروة أو التعرض طويل الأجل لأسعار
          الذهب. ويتحمل المستثمر تكاليف محتملة
          تشمل فرق سعر الشراء والبيع والتخزين
          والتأمين.

        </Paragraph>

        <SubHeading>

          تداول عقود الفروقات على الذهب

        </SubHeading>

        <Paragraph>

          يعتمد على تسوية الفرق بين سعر فتح
          الصفقة وسعر إغلاقها، وفق حجم العقد
          وشروط المنتج المالي. ولا يحصل
          المتداول على ملكية الذهب الحقيقي.

        </Paragraph>

        <Paragraph>

          ويجب الانتباه إلى أن وجود حساب
          يوصف بأنه إسلامي أو خالٍ من فوائد
          التبييت لا يحسم وحده الحكم الشرعي
          لجميع جوانب الأداة المالية، مثل
          الملكية والقبض والرافعة وطبيعة العقد.
          وينبغي الرجوع إلى جهة شرعية مؤهلة
          عند الحاجة.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          05 — HOW GOLD TRADING WORKS
      ==================================================== */}

      <ArticleSection
        id="how-it-works"
        eyebrow="آلية تنفيذ الصفقات"
        title="كيف يعمل تداول الذهب عبر الإنترنت؟"
      >

        <Paragraph>

          عند تداول الذهب عبر عقود الفروقات،
          يحدد المتداول حجم الصفقة واتجاهها،
          ثم ينفذ أمراً بالسعر المتاح أو يحدد
          أمراً معلقاً وفق شروط المنصة.

        </Paragraph>

        <Paragraph>

          وتتحرك القيمة العائمة للصفقة مع
          تغير سعر الذهب حتى يتم إغلاقها
          يدوياً أو نتيجة تنفيذ أمر خروج
          أو إغلاق إجباري مرتبط بالهامش.

        </Paragraph>

        <SubHeading>

          صفقة شراء الذهب — Buy

        </SubHeading>

        <Paragraph>

          في صفقة الشراء يستفيد المتداول من
          ارتفاع السعر بعد فتح الصفقة،
          ويتعرض لخسارة إذا انخفض السعر.

          فإذا فتح صفقة تعادل أونصة واحدة
          بسعر 4,000 دولار وأغلقها عند
          4,020 دولاراً، تكون النتيجة
          الإجمالية 20 دولاراً قبل التكاليف.

        </Paragraph>

        <TradeDiagram side="buy" />

        <SubHeading>

          صفقة بيع الذهب — Sell

        </SubHeading>

        <Paragraph>

          تتيح بعض المشتقات المالية فتح صفقات
          بيع دون امتلاك المعدن نفسه. وفي
          هذه الحالة تكون النتيجة إيجابية
          عند انخفاض سعر الخروج مقارنة بسعر
          الدخول، وسلبية عند ارتفاعه.

        </Paragraph>

        <TradeDiagram side="sell" />

        <Note title="الشراء والبيع ليسا توقعات مؤكدة">

          لا تعني إمكانية التداول في الاتجاهين
          أن تحقيق الأرباح أصبح أسهل. فقد
          يتحرك السوق عكس التوقعات في أي
          لحظة، وقد لا يتم تنفيذ أوامر الخروج
          عند الأسعار المحددة بسبب الانزلاق
          أو الفجوات السعرية.

        </Note>

      </ArticleSection>

      {/* ===================================================
          06 — GOLD TRADING TERMINOLOGY
      ==================================================== */}

      <ArticleSection
        id="terminology"
        eyebrow="قاموس المتداول"
        title="أهم مصطلحات تداول الذهب للمبتدئين"
      >

        <Paragraph>

          قبل استخدام منصة التداول، من الضروري
          فهم المصطلحات التي تظهر عند تنفيذ
          الصفقات. فالخطأ في تفسير أحد هذه
          المصطلحات قد يؤدي إلى فتح عقد أكبر
          من الحجم الذي يقصده المتداول.

        </Paragraph>

        <DataTable
          headers={[
            "المصطلح",
            "بالإنجليزية",
            "المعنى",
          ]}
          rows={[
            [
              "حجم العقد",
              "Contract Size",
              "عدد الأونصات التي يمثلها العقد القياسي.",
            ],
            [
              "اللوت",
              "Lot",
              "وحدة تحديد حجم صفقة التداول.",
            ],
            [
              "سعر الطلب",
              "Ask",
              "السعر الذي يتم الشراء عنده عادة.",
            ],
            [
              "سعر العرض",
              "Bid",
              "السعر الذي يتم البيع عنده عادة.",
            ],
            [
              "السبريد",
              "Spread",
              "الفرق بين سعر العرض وسعر الطلب.",
            ],
            [
              "الهامش",
              "Margin",
              "المبلغ المطلوب لتغطية فتح المركز المالي.",
            ],
            [
              "الرافعة المالية",
              "Leverage",
              "آلية للتحكم في قيمة اسمية أكبر من الهامش.",
            ],
            [
              "العمولة",
              "Commission",
              "رسوم قد يفرضها الوسيط عند تنفيذ الصفقة.",
            ],
            [
              "التمويل الليلي",
              "Swap / Financing",
              "تكلفة أو تسوية محتملة للاحتفاظ بالمركز.",
            ],
            [
              "وقف الخسارة",
              "Stop Loss",
              "أمر للخروج عند بلوغ مستوى خسارة محدد وفق شروط التنفيذ.",
            ],
            [
              "جني الأرباح",
              "Take Profit",
              "أمر لإغلاق الصفقة عند بلوغ مستوى سعري محدد.",
            ],
            [
              "الانزلاق السعري",
              "Slippage",
              "الفرق بين السعر المتوقع والسعر الفعلي للتنفيذ.",
            ],
            [
              "الإغلاق الإجباري",
              "Stop Out",
              "إغلاق مراكز وفق قواعد الهامش لدى الوسيط.",
            ],
          ]}
        />

        <SubHeading>

          ما الفرق بين اللوت والنقطة في الذهب؟

        </SubHeading>

        <Paragraph>

          اللوت يحدد حجم الصفقة، بينما تشير
          النقطة أو أصغر حركة سعرية إلى
          مقدار تغير السعر بحسب دقة التسعير
          ومواصفات الأداة.

        </Paragraph>

        <Paragraph>

          على سبيل المثال، إذا كان السعر
          يتحرك من 4,000.00 إلى 4,000.01،
          فإن التغير يبلغ سنتاً واحداً لكل
          أونصة. وإذا كانت الصفقة تعادل
          100 أونصة، يصبح الأثر الإجمالي
          لهذه الحركة دولاراً واحداً.

        </Paragraph>

        <Note title="تجنب الالتباس في قيمة النقطة">

          تختلف طريقة استخدام مصطلحي Pip
          وPoint بين شركات التداول. لذلك
          فإن حساب الفرق السعري بالدولار
          وضربه في عدد الأونصات يوفر
          أساساً واضحاً للحساب عندما
          تكون مواصفات العقد معروفة.

        </Note>

      </ArticleSection>

      {/* ===================================================
          07 — GOLD PRICE FACTORS
      ==================================================== */}

      <ArticleSection
        id="price-factors"
        eyebrow="فهم حركة السوق"
        title="ما العوامل التي تؤثر في أسعار الذهب؟"
      >

        <Paragraph>

          لا يتحرك الذهب اعتماداً على عامل
          اقتصادي واحد. بل تتداخل السياسة
          النقدية والعوائد الحقيقية والدولار
          الأمريكي والطلب الاستثماري والسيولة
          والأوضاع العالمية في تشكيل اتجاه
          السعر.

        </Paragraph>

        <SubHeading>

          1. أسعار الفائدة الأمريكية

        </SubHeading>

        <Paragraph>

          الذهب لا يوزع دخلاً دورياً بمجرد
          امتلاك المعدن، ولذلك قد تؤثر
          التغيرات في عوائد السندات وأسعار
          الفائدة على تكلفة الفرصة البديلة
          للاحتفاظ به.

        </Paragraph>

        <Paragraph>

          وقد يدعم انخفاض العوائد الحقيقية
          الطلب على الذهب في بعض الظروف،
          بينما قد يضغط ارتفاعها على السعر.
          لكن رد فعل السوق يتوقف أيضاً على
          توقعات المستثمرين والتغيرات التي
          سبق تسعيرها.

        </Paragraph>

        <Paragraph>

          للمزيد من التفاصيل، اطلع على دراسة{" "}

          <ArticleLink href="/articles/gold-reaction-fed-decisions">

            كيفية تفاعل الذهب مع قرارات الفيدرالي الأمريكي

          </ArticleLink>

          {" "}التي تتناول سلوك المعدن في فترات
          قرارات السياسة النقدية.

        </Paragraph>

        <SubHeading>

          2. الدولار الأمريكي

        </SubHeading>

        <Paragraph>

          يتم تسعير الذهب عالمياً بالدولار
          الأمريكي في كثير من الأسواق،
          وقد يؤدي ارتفاع الدولار إلى
          زيادة تكلفة شراء الذهب بالنسبة
          لحائزي العملات الأخرى.

        </Paragraph>

        <Paragraph>

          ومع ذلك، فإن العلاقة العكسية
          بين الذهب والدولار ليست ثابتة.
          فقد يرتفع الأصلان معاً خلال بعض
          الأزمات عندما يبحث المستثمرون
          عن السيولة والأصول الدفاعية.

        </Paragraph>

        <SubHeading>

          3. التضخم والعوائد الحقيقية

        </SubHeading>

        <Paragraph>

          قد يدفع ارتفاع التضخم المستثمرين
          إلى البحث عن أصول تساعد على
          حماية القوة الشرائية، لكن استجابة
          البنوك المركزية للتضخم قد تكون
          مؤثرة بالقدر نفسه.

        </Paragraph>

        <Paragraph>

          لذلك لا ينبغي التعامل مع ارتفاع
          التضخم بوصفه إشارة شراء مباشرة
          للذهب.

          ويمكن فهم هذه العلاقة بمزيد من
          التفصيل في تقرير{" "}

          <ArticleLink href="/articles/us-inflation-impact-on-gold">

            تأثير التضخم الأمريكي على أسعار الذهب

          </ArticleLink>

          .

        </Paragraph>

        <SubHeading>

          4. مشتريات البنوك المركزية

        </SubHeading>

        <Paragraph>

          يشكل الذهب جزءاً من الاحتياطيات
          الدولية لبعض البنوك المركزية.
          وقد تؤثر التغيرات الكبيرة في
          مشترياتها ومبيعاتها على توازن
          العرض والطلب، خصوصاً على
          المدى المتوسط والطويل.

        </Paragraph>

        <SubHeading>

          5. الأزمات والاضطرابات العالمية

        </SubHeading>

        <Paragraph>

          قد يرتفع الطلب على الذهب عند
          زيادة عدم اليقين الاقتصادي
          والجيوسياسي، لكن الأزمات لا
          تؤدي دائماً إلى ارتفاعه مباشرة.

          ففي فترات الحاجة الشديدة إلى
          السيولة، قد يبيع المستثمرون
          الذهب إلى جانب أصول أخرى
          لتغطية التزاماتهم.

        </Paragraph>

        <SubHeading>

          6. العرض والطلب والتدفقات الاستثمارية

        </SubHeading>

        <Paragraph>

          تتأثر السوق أيضاً بإنتاج المناجم
          وإعادة تدوير الذهب والطلب على
          المجوهرات وتدفقات الصناديق
          الاستثمارية ومراكز المتداولين
          في أسواق المشتقات.

        </Paragraph>

        <DataTable
          headers={[
            "العامل",
            "قد يدعم الذهب",
            "قد يضغط على الذهب",
          ]}
          rows={[
            [
              "العوائد الحقيقية",
              "انخفاض العوائد",
              "ارتفاع العوائد",
            ],
            [
              "الدولار الأمريكي",
              "ضعف الدولار",
              "قوة الدولار",
            ],
            [
              "السياسة النقدية",
              "تيسير يفوق التوقعات",
              "تشديد يفوق التوقعات",
            ],
            [
              "البنوك المركزية",
              "زيادة الطلب الصافي",
              "زيادة المبيعات الصافية",
            ],
            [
              "التدفقات الاستثمارية",
              "تدفقات شرائية",
              "خروج رؤوس الأموال",
            ],
          ]}
          caption="هذه علاقات اقتصادية محتملة وليست قواعد ثابتة أو إشارات تداول مضمونة."
        />

        <Paragraph>

          ويمكن متابعة السيناريوهات الاقتصادية
          طويلة الأجل من خلال تقرير{" "}

          <ArticleLink href="/articles/gold-price-forecast-2027">

            توقعات أسعار الذهب في 2027

          </ArticleLink>

          .

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          08 — GETTING STARTED
      ==================================================== */}

      <ArticleSection
        id="getting-started"
        eyebrow="دليل عملي للمبتدئين"
        title="كيفية تداول الذهب خطوة بخطوة"
      >

        <Paragraph>

          يتطلب البدء في تداول الذهب أكثر
          من تنزيل منصة وفتح حساب. ويبدأ
          المسار التعليمي بفهم المنتج المالي
          والمخاطر المرتبطة به قبل الانتقال
          إلى التدريب العملي.

        </Paragraph>

        {[
          {
            title: "تحديد نوع الأداة المالية",
            text:
              "حدد ما إذا كان هدفك امتلاك الذهب الحقيقي أو الاستثمار عبر صندوق متداول أو التعلم حول عقود الفروقات. وتأكد من فهم الفرق بين الاستثمار غير المرفوع مالياً والمضاربة باستخدام الهامش.",
          },
          {
            title: "التحقق من شركة التداول",
            text:
              "راجع الجهة التنظيمية والكيان القانوني الذي سيتولى حسابك، وتأكد من أن الخدمة متاحة بصورة قانونية في بلد إقامتك. ولا تعتمد على اسم العلامة التجارية وحده.",
          },
          {
            title: "فتح حساب تجريبي",
            text:
              "استخدم الحساب التجريبي لفهم كيفية تنفيذ الأوامر ومتابعة الصفقات واحتساب النتائج. وتذكر أن التنفيذ والسيولة والضغط النفسي قد تختلف في الحساب الحقيقي.",
          },
          {
            title: "التعرف على منصة التداول",
            text:
              "افتح قائمة الأدوات المالية وابحث عن الذهب. ثم راجع مواصفات الرمز وتأكد من حجم العقد والحد الأدنى للصفقة ودقة التسعير والعمولة وساعات التداول.",
          },
          {
            title: "تحليل السوق",
            text:
              "راجع اتجاه السعر والمستويات الفنية والأحداث الاقتصادية القريبة. ولا تتخذ قراراً اعتماداً على حركة قصيرة أو إشارة فنية واحدة دون فهم السياق.",
          },
          {
            title: "حساب حجم الصفقة والمخاطر",
            text:
              "حدد مقدار الخسارة التي يمكن تحملها، والمسافة السعرية إلى مستوى الخروج المخطط. ثم احسب حجم الصفقة بما يتناسب مع هذه الحدود ومواصفات العقد.",
          },
          {
            title: "التدرب على تنفيذ أوامر التداول",
            text:
              "تعلم الفرق بين أوامر السوق والأوامر المعلقة، وكيفية إدخال أوامر وقف الخسارة وجني الأرباح ومراجعة السعر الفعلي للتنفيذ.",
          },
          {
            title: "تقييم النتائج وتوثيق الصفقات",
            text:
              "احتفظ بسجل يوضح سبب فتح الصفقة وحجمها ومستوى المخاطرة والتكاليف والنتيجة. وراجع الأداء عبر عدد كافٍ من الصفقات بدلاً من الحكم على تجربة واحدة.",
          },
        ].map((step, index) => (

          <div
            key={step.title}
            className="!my-3 flex items-start gap-4 rounded-[15px] border border-slate-200 bg-[#f8fafc] p-4 sm:p-5"
          >

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-[14px] font-black text-white">

              {String(index + 1).padStart(2, "0")}

            </span>

            <div className="min-w-0 flex-1">

              <h3 className="text-[15px] font-black leading-7 text-[#102747]">

                {step.title}

              </h3>

              <p className="mt-2 text-[13px] leading-[2] text-slate-600 sm:text-[14px]">

                {step.text}

              </p>

            </div>

          </div>

        ))}

        <SubHeading>

          كيفية العثور على الذهب في MT5

        </SubHeading>

        <ArticleList
          items={[
            "افتح نافذة مراقبة السوق Market Watch.",
            "ابحث عن XAUUSD أو GOLD ضمن الأدوات المتاحة.",
            "اعرض مواصفات الرمز Specification.",
            "تحقق من حجم العقد والحد الأدنى والزيادة المسموح بها لحجم الصفقة.",
            "افتح الرسم البياني وتعرف على أنواع الأوامر داخل الحساب التجريبي.",
          ]}
        />

        <Note title="الحساب التجريبي ليس ضماناً للنجاح">

          توفر الحسابات التجريبية بيئة مناسبة
          لتعلم وظائف المنصة واختبار الحسابات،
          لكنها لا تعكس بالضرورة جميع ظروف
          تنفيذ الصفقات الحقيقية.

        </Note>

      </ArticleSection>

      {/* ===================================================
          09 — PROFIT AND LOSS
      ==================================================== */}

      <ArticleSection
        id="profit-loss"
        eyebrow="الأمثلة والحسابات"
        title="كيفية حساب أرباح وخسائر تداول الذهب"
      >

        <Paragraph>

          يعتمد حساب نتيجة الصفقة على
          الفرق بين سعر الدخول والخروج
          وعدد الأونصات التي يمثلها
          حجم العقد.

        </Paragraph>

        <Paragraph>

          سنستخدم في الأمثلة التالية
          عقداً قياسياً افتراضياً
          يعادل 100 أونصة من الذهب.
          ويجب عدم افتراض أن جميع
          شركات التداول تستخدم
          المواصفات نفسها.

        </Paragraph>

        <FormulaBox
          title="حساب عدد الأونصات"
          formula="عدد الأونصات = حجم اللوت × حجم العقد القياسي"
          example="0.10 × 100 = 10 oz"
        />

        <DataTable
          headers={[
            "حجم اللوت",
            "عدد الأونصات",
            "حركة $1",
            "حركة $10",
            "حركة $50",
          ]}
          rows={[
            [
              <NumberValue>0.01</NumberValue>,
              "1",
              <NumberValue>$1</NumberValue>,
              <NumberValue>$10</NumberValue>,
              <NumberValue>$50</NumberValue>,
            ],
            [
              <NumberValue>0.05</NumberValue>,
              "5",
              <NumberValue>$5</NumberValue>,
              <NumberValue>$50</NumberValue>,
              <NumberValue>$250</NumberValue>,
            ],
            [
              <NumberValue>0.10</NumberValue>,
              "10",
              <NumberValue>$10</NumberValue>,
              <NumberValue>$100</NumberValue>,
              <NumberValue>$500</NumberValue>,
            ],
            [
              <NumberValue>0.50</NumberValue>,
              "50",
              <NumberValue>$50</NumberValue>,
              <NumberValue>$500</NumberValue>,
              <NumberValue>$2,500</NumberValue>,
            ],
            [
              <NumberValue>1.00</NumberValue>,
              "100",
              <NumberValue>$100</NumberValue>,
              <NumberValue>$1,000</NumberValue>,
              <NumberValue>$5,000</NumberValue>,
            ],
          ]}
          caption="القيم المطلقة للربح أو الخسارة الإجمالية قبل الرسوم، وفق حجم عقد قياسي افتراضي يبلغ 100 أونصة."
        />

        <SubHeading>

          مثال على حساب ربح صفقة شراء

        </SubHeading>

        <Paragraph>

          نفترض أن المتداول اشترى الذهب
          عند 4,000 دولار وأغلق الصفقة
          عند 4,015 دولاراً، وكان حجم
          العقد 0.10 لوت، أي ما يعادل
          عشر أونصات وفق مواصفات
          المثال.

        </Paragraph>

        <FormulaBox
          title="معادلة نتيجة صفقة الشراء"
          formula="النتيجة الإجمالية = (سعر الخروج − سعر الدخول) × عدد الأونصات"
          example="(4,015 − 4,000) × 10 = $150"
        />

        <Paragraph>

          تكون النتيجة الإجمالية ربحاً
          قدره 150 دولاراً. ولو أغلق
          المتداول الصفقة عند 3,985
          دولاراً بدلاً من ذلك،
          لأصبحت النتيجة خسارة
          قدرها 150 دولاراً قبل التكاليف.

        </Paragraph>

        <SubHeading>

          مثال على حساب ربح صفقة بيع

        </SubHeading>

        <Paragraph>

          نفترض فتح صفقة بيع عند
          4,000 دولار بحجم 0.05 لوت،
          وإغلاقها عند 3,980 دولاراً.
          يعادل حجم الصفقة خمس أونصات.

        </Paragraph>

        <FormulaBox
          title="معادلة نتيجة صفقة البيع"
          formula="النتيجة الإجمالية = (سعر الدخول − سعر الخروج) × عدد الأونصات"
          example="(4,000 − 3,980) × 5 = $100"
        />

        <Paragraph>

          في هذا المثال يبلغ الربح
          الإجمالي 100 دولار. أما
          إذا ارتفع سعر الخروج إلى
          4,020 دولاراً، فتكون النتيجة
          خسارة إجمالية قدرها 100 دولار.

        </Paragraph>

        <Paragraph>

          تختلف النتيجة النهائية بحسب
          تكاليف الصفقة والتمويل وعملة
          الحساب. وإذا استخدمت أسعار
          الدخول والخروج الفعلية،
          فإن أثر السبريد يكون منعكساً
          في تلك الأسعار، ولا ينبغي
          احتسابه مرة ثانية.

        </Paragraph>

        <Note title="أدوات الحساب">

          يمكنك استخدام{" "}

          <ArticleLink href="/tools">

            حاسبات وأدوات التداول في بروكر العرب

          </ArticleLink>

          {" "}للتعرف على طرق حساب حجم الصفقة
          والهامش والمخاطر، بعد التأكد من
          مواصفات عقد الذهب ووحدة القياس
          التي تدعمها الحاسبة المستخدمة.

        </Note>

      </ArticleSection>

      {/* ===================================================
          10 — LEVERAGE AND MARGIN
      ==================================================== */}

      <ArticleSection
        id="leverage-margin"
        eyebrow="فهم التعرض المالي"
        title="الرافعة المالية والهامش في تداول الذهب"
      >

        <Paragraph>

          الرافعة المالية هي آلية تتيح
          فتح مركز مالي بقيمة اسمية
          أكبر من المبلغ المخصص كهامش
          لتغطية الصفقة.

          وهي لا تمثل مبلغاً نقدياً
          يمكن للمتداول سحبه من حسابه،
          وإنما ترتبط بمتطلبات فتح
          المراكز المالية.

        </Paragraph>

        <SubHeading>

          كيفية حساب القيمة الاسمية للصفقة

        </SubHeading>

        <FormulaBox
          title="القيمة الاسمية"
          formula="القيمة الاسمية = سعر الذهب × عدد الأونصات"
          example="$4,000 × 10 = $40,000"
        />

        <Paragraph>

          في المثال السابق، تمثل صفقة
          0.10 لوت تعرضاً اسمياً قدره
          40,000 دولار، إذا كان حجم
          العقد القياسي 100 أونصة
          وسعر الذهب 4,000 دولار.

        </Paragraph>

        <FormulaBox
          title="حساب الهامش المطلوب"
          formula="الهامش التقريبي = القيمة الاسمية ÷ معامل الرافعة"
          example="$40,000 ÷ 100 = $400"
        />

        <DataTable
          headers={[
            "الرافعة الافتراضية",
            "هامش 0.01 لوت",
            "هامش 0.10 لوت",
            "هامش 1.00 لوت",
          ]}
          rows={[
            [
              <NumberValue>1:20</NumberValue>,
              <NumberValue>$200</NumberValue>,
              <NumberValue>$2,000</NumberValue>,
              <NumberValue>$20,000</NumberValue>,
            ],
            [
              <NumberValue>1:50</NumberValue>,
              <NumberValue>$80</NumberValue>,
              <NumberValue>$800</NumberValue>,
              <NumberValue>$8,000</NumberValue>,
            ],
            [
              <NumberValue>1:100</NumberValue>,
              <NumberValue>$40</NumberValue>,
              <NumberValue>$400</NumberValue>,
              <NumberValue>$4,000</NumberValue>,
            ],
            [
              <NumberValue>1:200</NumberValue>,
              <NumberValue>$20</NumberValue>,
              <NumberValue>$200</NumberValue>,
              <NumberValue>$2,000</NumberValue>,
            ],
            [
              <NumberValue>1:500</NumberValue>,
              <NumberValue>$8</NumberValue>,
              <NumberValue>$80</NumberValue>,
              <NumberValue>$800</NumberValue>,
            ],
          ]}
          caption="مثال رياضي عند سعر افتراضي يبلغ 4,000 دولار للأونصة. نسب الرافعة ليست عروضاً متاحة بالضرورة، وقد تختلف متطلبات الهامش وفق الدولة والكيان والأداة وحجم المركز وظروف السوق."
        />

        <SubHeading>

          هل الرافعة المالية تغير قيمة الربح والخسارة؟

        </SubHeading>

        <Paragraph>

          إذا بقي حجم العقد ثابتاً،
          فإن قيمة الربح أو الخسارة
          الناتجة عن تغير السعر لا
          تتغير لمجرد اختلاف الرافعة
          المالية.

        </Paragraph>

        <Paragraph>

          فعند تداول أونصة واحدة،
          فإن تحرك الذهب بمقدار
          عشرة دولارات يؤثر في
          الصفقة بمقدار عشرة
          دولارات قبل التكاليف،
          سواء كانت الرافعة
          1:20 أو 1:100.

        </Paragraph>

        <Paragraph>

          لكن انخفاض الهامش المطلوب
          نتيجة استخدام رافعة أكبر
          قد يسمح للمتداول بفتح
          حجم صفقات أكبر، وهو
          ما يزيد تعرضه للخسائر.

        </Paragraph>

        <SubHeading>

          ما الفرق بين الرصيد والهامش الحر؟

        </SubHeading>

        <DataTable
          headers={[
            "المصطلح",
            "المعنى",
          ]}
          rows={[
            [
              "Balance — الرصيد",
              "رصيد الحساب بعد الصفقات المغلقة والتسويات.",
            ],
            [
              "Equity — حقوق الحساب",
              "الرصيد مضافاً إليه أو مطروحاً منه صافي النتائج العائمة والتسويات ذات الصلة.",
            ],
            [
              "Used Margin — الهامش المستخدم",
              "الهامش المطلوب للمراكز المفتوحة.",
            ],
            [
              "Free Margin — الهامش الحر",
              "حقوق الحساب مطروحاً منها الهامش المستخدم وفق آلية المنصة.",
            ],
            [
              "Margin Level — مستوى الهامش",
              "نسبة حقوق الحساب إلى الهامش المستخدم عندما يكون الهامش أكبر من صفر.",
            ],
          ]}
        />

        <Note title="الهامش ليس أقصى خسارة">

          إذا تطلب فتح صفقة هامشاً
          قدره 40 دولاراً، فهذا لا
          يعني أن أقصى خسارة محتملة
          للصفقة هي 40 دولاراً.
          فقد تكون الخسائر أكبر من
          الهامش، وقد يتعرض الحساب
          للإغلاق الإجباري أو خسارة
          جزء كبير من رصيده.

          تختلف حماية الرصيد السالب
          وشروط الإغلاق حسب الكيان
          القانوني ونوع العميل
          والجهة التنظيمية.

        </Note>

      </ArticleSection>

      {/* ===================================================
          11 — GOLD TRADING COSTS
      ==================================================== */}

      <ArticleSection
        id="trading-costs"
        eyebrow="الرسوم وتكاليف التنفيذ"
        title="ما تكاليف تداول الذهب لدى شركات التداول؟"
      >

        <Paragraph>

          لا تعتمد تكلفة تداول الذهب
          على السبريد وحده. فقد تتضمن
          التكلفة عمولات تنفيذ ورسوم
          تمويل وتكاليف تحويل العملات،
          بالإضافة إلى تأثير الانزلاق
          السعري.

        </Paragraph>

        <SubHeading>

          تكلفة السبريد

        </SubHeading>

        <Paragraph>

          إذا كان سعر العرض للذهب
          4,000.00 دولار وسعر
          الطلب 4,000.30 دولار،
          فإن الفرق السعري يبلغ
          0.30 دولار لكل أونصة.

        </Paragraph>

        <DataTable
          headers={[
            "حجم اللوت",
            "عدد الأونصات",
            "فرق السعر",
            "تكلفة السبريد التقريبية",
          ]}
          rows={[
            [
              "0.01",
              "1",
              <NumberValue>$0.30</NumberValue>,
              <NumberValue>$0.30</NumberValue>,
            ],
            [
              "0.10",
              "10",
              <NumberValue>$0.30</NumberValue>,
              <NumberValue>$3.00</NumberValue>,
            ],
            [
              "0.50",
              "50",
              <NumberValue>$0.30</NumberValue>,
              <NumberValue>$15.00</NumberValue>,
            ],
            [
              "1.00",
              "100",
              <NumberValue>$0.30</NumberValue>,
              <NumberValue>$30.00</NumberValue>,
            ],
          ]}
          caption="مثال افتراضي لتكلفة فرق السعر عند فتح وإغلاق مركز دون تغير السعر المرجعي. السبريد الفعلي قد يتغير خلال مدة الصفقة."
        />

        <SubHeading>

          عمولات التداول

        </SubHeading>

        <Paragraph>

          قد يفرض الوسيط عمولة منفصلة
          عن السبريد، خصوصاً في بعض
          الحسابات التي تعتمد تسعيراً
          منخفض الفارق السعري.

          وقد تُحتسب العمولة لكل جانب
          من الصفقة أو لدورة الفتح
          والإغلاق الكاملة، ولذلك
          يجب قراءة جدول الرسوم
          قبل المقارنة بين الحسابات.

        </Paragraph>

        <SubHeading>

          رسوم التبييت والتمويل

        </SubHeading>

        <Paragraph>

          قد يؤدي الاحتفاظ بعقد الذهب
          بعد وقت التسوية اليومية
          إلى رسوم تمويل أو تسويات
          تختلف بحسب اتجاه الصفقة
          ومواصفات المنتج والحساب.

          وقد توفر بعض الحسابات
          إعفاءات أو ترتيبات بديلة،
          لكنها قد تخضع لشروط أو
          مدد محددة.

        </Paragraph>

        <SubHeading>

          الانزلاق السعري وتحويل العملات

        </SubHeading>

        <Paragraph>

          خلال فترات التقلبات الحادة
          قد يختلف سعر تنفيذ الأمر
          عن السعر المتوقع. كما قد
          تؤدي اختلافات عملة الحساب
          عن عملة تسعير الذهب إلى
          تكاليف تحويل إضافية.

        </Paragraph>

        <SubHeading>

          مثال على حساب التكلفة الإجمالية

        </SubHeading>

        <DataTable
          headers={[
            "البند",
            "القيمة الافتراضية",
          ]}
          rows={[
            ["حجم الصفقة", "0.10 لوت"],
            ["النتيجة قبل التكاليف", <NumberValue>$100.00</NumberValue>],
            ["تكلفة السبريد", <NumberValue>$3.00</NumberValue>],
            ["العمولة الكاملة", <NumberValue>$0.70</NumberValue>],
            ["التمويل", <NumberValue>$1.20</NumberValue>],
            ["انزلاق غير مواتٍ", <NumberValue>$0.50</NumberValue>],
            [
              "صافي النتيجة",
              <span
                dir="ltr"
                className="font-black text-emerald-700"
              >
                $94.60
              </span>,
            ],
          ]}
          caption="مثال تعليمي يفترض أن الربح الأولي محسوب قبل جميع التكاليف. لا تمثل الرسوم أسعار أي شركة تداول محددة."
        />

        <Paragraph>

          ومن أجل مقارنة هياكل التسعير
          بين الوسطاء، يمكن الرجوع
          إلى صفحة{" "}

          <ArticleLink href="/lowest-spread-brokers">

            شركات التداول بأقل سبريد

          </ArticleLink>

          ، مع الانتباه إلى أن المقارنة
          الخاصة بأزواج العملات لا
          تعني بالضرورة أن الشركة
          تقدم أقل تكلفة لتداول الذهب.

        </Paragraph>

        <BrokerCards
          title="شركات تداول يمكن مراجعة تكاليف حساباتها"
          description="اطلع على التقييمات العامة وأنواع الحسابات والتراخيص والمنصات، ثم تحقق من شروط عقد الذهب المتاح لدى الكيان المسؤول عن حسابك."
          brokers={firstBrokerGroup}
        />

      </ArticleSection>

      {/* ===================================================
          12 — CHOOSE A GOLD BROKER
      ==================================================== */}

      <ArticleSection
        id="choose-broker"
        eyebrow="مقارنة شركات التداول"
        title="كيفية اختيار شركة تداول الذهب للمبتدئين"
      >

        <Paragraph>

          يمثل اختيار شركة التداول
          أحد القرارات المهمة قبل
          استخدام الأموال الحقيقية،
          لأن الوسيط يحدد شروط
          المنتج المالي والتسعير
          والتنفيذ وآلية إدارة الهامش.

        </Paragraph>

        <Paragraph>

          ولا ينبغي اختيار الشركة
          اعتماداً على انخفاض
          الإيداع أو ارتفاع الرافعة
          أو العروض الترويجية فقط.

        </Paragraph>

        <DataTable
          headers={[
            "معيار المقارنة",
            "ما الذي يجب التحقق منه؟",
          ]}
          rows={[
            [
              "التراخيص",
              "الكيان القانوني الفعلي والسجل الرقابي ونطاق تقديم الخدمات.",
            ],
            [
              "حجم عقد الذهب",
              "عدد الأونصات لكل لوت والحد الأدنى لحجم الصفقة.",
            ],
            [
              "السبريد",
              "متوسط الفارق السعري وتغيره أثناء الأخبار والتقلبات.",
            ],
            [
              "العمولات",
              "تكلفة فتح الصفقة وإغلاقها وأي رسوم إضافية.",
            ],
            [
              "الهامش والرافعة",
              "متطلبات الهامش وشروط تغيرها وحدود الإغلاق الإجباري.",
            ],
            [
              "التمويل",
              "رسوم الاحتفاظ بالمراكز وشروط الحسابات الخالية من السواب.",
            ],
            [
              "تنفيذ الأوامر",
              "سياسة التنفيذ والانزلاق السعري وأوامر وقف الخسارة.",
            ],
            [
              "الإيداع والسحب",
              "الوسائل والرسوم والقيود المتاحة في بلد إقامة العميل.",
            ],
            [
              "حماية الأموال",
              "آلية فصل أموال العملاء والحماية المطبقة وفق الكيان.",
            ],
            [
              "الحساب التجريبي",
              "إمكانية التعرف على المنصة ومواصفات عقود الذهب.",
            ],
          ]}
        />

        <Paragraph>

          ويمكن استخدام{" "}

          <ArticleLink href="/licenses">

            دليل التراخيص والجهات الرقابية

          </ArticleLink>

          {" "}للتعرف على الجهات المشرفة
          على شركات التداول، والرجوع
          إلى دليل{" "}

          <ArticleLink href="/articles/how-to-detect-scam-brokers">

            كيفية اكتشاف شركات التداول النصابة

          </ArticleLink>

          {" "}لفهم العلامات التحذيرية
          المرتبطة بالوسطاء غير الموثوقين.

        </Paragraph>

        <Note title="الترخيص الدولي لا يساوي الترخيص المحلي">

          قد تمتلك الشركة أكثر من
          ترخيص دولي، بينما يخضع
          حساب العميل لكيان مختلف
          بحسب بلد إقامته.

          تحقق من السماح بتقديم
          الخدمة داخل دولتك ومن
          الحماية القانونية الفعلية
          التي تنطبق على حسابك.

        </Note>

        <BrokerCards
          title="منصات وشركات يمكن مقارنتها لتداول الذهب"
          description="مجموعة إضافية من الشركات التي يغطيها بروكر العرب. توفر التقييمات معلومات عن الخدمات والحسابات والتراخيص، ولا يمثل عرضها ضماناً لملاءمتها لكل متداول."
          brokers={secondBrokerGroup}
        />

        <Paragraph>

          وللمقارنة بصورة أوسع،
          خصص فريق بروكر العرب
          صفحة مستقلة حول{" "}

          <ArticleLink href="/best-brokers/gold">

            أفضل منصات تداول الذهب

          </ArticleLink>

          ، يمكن الرجوع إليها عند
          دراسة خيارات الوسطاء،
          إلى جانب{" "}

          <ArticleLink href="/how-we-review-brokers">

            منهجية تقييم شركات التداول

          </ArticleLink>

          {" "}المعتمدة لدى الموقع.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          13 — GOLD TRADING HOURS
      ==================================================== */}

      <ArticleSection
        id="trading-hours"
        eyebrow="جلسات الأسواق العالمية"
        title="ما أفضل أوقات تداول الذهب خلال اليوم؟"
      >

        <Paragraph>

          تتأثر حركة الذهب بساعات
          نشاط الأسواق المالية
          العالمية، وتختلف مستويات
          السيولة والتقلبات بين
          الجلسة الآسيوية وجلسة
          لندن وجلسة نيويورك.

        </Paragraph>

        <DataTable
          headers={[
            "الفترة",
            "الخصائص العامة",
            "اعتبارات المخاطر",
          ]}
          rows={[
            [
              "الجلسة الآسيوية",
              "نشاط يتأثر بالطلب الآسيوي والأحداث الإقليمية",
              "قد تختلف السيولة بين الساعات",
            ],
            [
              "جلسة لندن",
              "زيادة مشاركة المؤسسات والأسواق الأوروبية",
              "تحركات محتملة عند افتتاح الأسواق",
            ],
            [
              "جلسة نيويورك",
              "تأثر واضح بالبيانات الأمريكية والعوائد",
              "تقلبات محتملة عند صدور الأخبار",
            ],
            [
              "تداخل لندن ونيويورك",
              "مشاركة واسعة ونشاط مرتفع في ظروف كثيرة",
              "السرعة والتقلب لا يضمنان جودة الصفقة",
            ],
            [
              "فترات الإغلاق والصيانة",
              "انخفاض السيولة أو توقف التسعير",
              "اتساع السبريد وفجوات محتملة",
            ],
          ]}
        />

        <Paragraph>

          ويجب الانتباه إلى تغير
          مواعيد الجلسات حسب
          التوقيت الصيفي، فضلاً
          عن اختلاف ساعات تداول
          الذهب من شركة إلى أخرى.

        </Paragraph>

        <Paragraph>

          لا يعني ارتفاع حجم الحركة
          أن الفترة أكثر ربحية،
          فقد تزداد خلالها سرعة
          تغير السعر واحتمالات
          الانزلاق السعري والخسارة.

        </Paragraph>

        <div className="!my-6 rounded-[18px] border border-[#cfe0f5] bg-[#f1f7ff] p-5">

          <div className="text-[11px] font-black text-brand-600">

            دراسة متخصصة من بروكر العرب

          </div>

          <h3 className="mt-2 text-[17px] font-black text-[#102747]">

            أفضل أوقات تداول الذهب

          </h3>

          <p className="mt-2 text-[13px] leading-7 text-slate-600">

            تعرف على نتائج الدراسة التاريخية
            لحركة الذهب خلال ساعات اليوم
            وجلسات التداول وأيام الأسبوع،
            مع أداة لمقارنة التوقيت المحلي
            للمتداولين في مختلف الدول.

          </p>

          <Link
            href="/articles/best-time-to-trade-gold"
            className="mt-4 inline-flex min-h-[42px] items-center justify-center gap-3 rounded-xl bg-brand-600 px-5 text-[12px] font-black text-white transition hover:bg-brand-700"
          >

            قراءة الدراسة الكاملة

            <span aria-hidden="true">←</span>

          </Link>

        </div>

      </ArticleSection>

      {/* ===================================================
          14 — GOLD ANALYSIS
      ==================================================== */}

      <ArticleSection
        id="gold-analysis"
        eyebrow="تحليل الأسواق"
        title="كيف يمكن تحليل الذهب قبل التداول؟"
      >

        <Paragraph>

          يستخدم المتداولون عادة
          التحليل الفني والأساسي
          لفهم ظروف السوق وتحديد
          السيناريوهات المحتملة.

          ولا يضمن أي منهما معرفة
          الحركة المستقبلية بدقة.

        </Paragraph>

        <SubHeading>

          التحليل الفني للذهب

        </SubHeading>

        <Paragraph>

          يعتمد التحليل الفني على
          دراسة حركة الأسعار
          السابقة والأنماط والمستويات
          والمؤشرات الفنية.

          ومن الأدوات المستخدمة:

        </Paragraph>

        <ArticleList
          items={[
            <>
              <Strong>الاتجاه العام:</Strong>{" "}
              دراسة تسلسل القمم والقيعان
              لمعرفة اتجاه الحركة السائدة.
            </>,
            <>
              <Strong>الدعم والمقاومة:</Strong>{" "}
              مستويات أو مناطق قد يتغير
              عندها توازن العرض والطلب.
            </>,
            <>
              <Strong>المتوسطات المتحركة:</Strong>{" "}
              أدوات تساعد على تنعيم
              حركة السعر ودراسة الاتجاه.
            </>,
            <>
              <Strong>مؤشر RSI:</Strong>{" "}
              أداة لدراسة زخم الحركة،
              ولا يمثل وحده أمراً
              بالشراء أو البيع.
            </>,
            <>
              <Strong>مؤشر ATR:</Strong>{" "}
              يساعد على تقدير التقلبات
              التاريخية وحجم الحركة.
            </>,
          ]}
        />

        <Paragraph>

          ويمكن متابعة{" "}

          <ArticleLink href="/technical-analysis">

            التحليل الفني للأسواق المالية

          </ArticleLink>

          {" "}للتعرف على المؤشرات والإشارات
          الفنية ونقاط الدعم والمقاومة،
          دون اعتبارها توصيات مؤكدة.

        </Paragraph>

        <SubHeading>

          التحليل الأساسي للذهب

        </SubHeading>

        <Paragraph>

          يركز التحليل الأساسي على
          الظروف الاقتصادية التي
          تؤثر في الطلب على الذهب
          وتكلفة الاحتفاظ به.

        </Paragraph>

        <ArticleList
          items={[
            "قرارات أسعار الفائدة والمؤتمرات الصحفية للبنوك المركزية.",
            "بيانات التضخم الأمريكية ومؤشر أسعار المستهلكين.",
            "تقارير سوق العمل والبطالة والأجور.",
            "العوائد الحقيقية وعوائد السندات الحكومية.",
            "قوة الدولار الأمريكي والتطورات الاقتصادية العالمية.",
            "التدفقات الاستثمارية والطلب على المعدن النفيس.",
          ]}
        />

        <SubHeading>

          الجمع بين التحليل الفني والأساسي

        </SubHeading>

        <Paragraph>

          قد يساعد التحليل الأساسي
          في فهم سبب تغير توقعات
          السوق، بينما يساعد التحليل
          الفني على تنظيم مستويات
          الدخول والخروج المحتملة
          ودراسة حجم الحركة.

          ومع ذلك قد تفشل الإشارات
          الفنية عند ظهور معلومات
          اقتصادية جديدة أو حدوث
          تقلبات غير متوقعة.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          15 — GOLD TRADING STRATEGIES
      ==================================================== */}

      <ArticleSection
        id="strategies"
        eyebrow="أساليب التداول"
        title="استراتيجيات تداول الذهب للمبتدئين"
      >

        <Paragraph>

          توجد أساليب عديدة لتداول
          الذهب تختلف في الإطار
          الزمني وطريقة تحديد
          فرص الدخول والخروج.

          ونستعرض هنا أشهر
          الأساليب لأغراض تعليمية،
          دون افتراض أنها تضمن
          تحقيق أرباح مستقبلية.

        </Paragraph>

        <SubHeading>

          1. استراتيجية متابعة الاتجاه

        </SubHeading>

        <Paragraph>

          تقوم على دراسة الاتجاه
          السائد ومحاولة تحديد فرص
          تتوافق معه بدلاً من محاولة
          التنبؤ المستمر بنقاط
          القمم والقيعان.

          وقد يستخدم المتداول
          المتوسطات المتحركة
          أو تسلسل القمم والقيعان
          لدراسة الاتجاه.

        </Paragraph>

        <Paragraph>

          ومن أبرز مخاطرها أن
          الاتجاه قد ينتهي أو
          يتحول إلى حركة عرضية،
          مما يؤدي إلى إشارات
          متأخرة أو خسائر متكررة.

        </Paragraph>

        <SubHeading>

          2. استراتيجية الدعم والمقاومة

        </SubHeading>

        <Paragraph>

          تركز على مناطق سعرية
          شهدت سابقاً تغيرات
          في اتجاه الحركة أو
          زيادة النشاط.

          ويبحث المتداول عن
          كيفية تفاعل السعر
          مع هذه المناطق
          قبل اتخاذ القرار.

        </Paragraph>

        <Paragraph>

          ليست مستويات الدعم
          والمقاومة حواجز مضمونة،
          فقد يخترقها السعر
          بصورة حادة عند تغير
          توقعات السوق أو
          صدور الأخبار.

        </Paragraph>

        <SubHeading>

          3. استراتيجية الاختراق السعري

        </SubHeading>

        <Paragraph>

          تعتمد على مراقبة خروج
          السعر من نطاق تداول
          أو مستوى فني مهم،
          بحثاً عن احتمال استمرار
          الحركة في اتجاه الاختراق.

          لكن الاختراقات الكاذبة
          قد تؤدي إلى عودة السعر
          سريعاً داخل النطاق.

        </Paragraph>

        <SubHeading>

          4. التداول قصير الأجل والسكالبينج

        </SubHeading>

        <Paragraph>

          يعتمد السكالبينج على
          صفقات قصيرة تستهدف
          تغيرات سعرية محدودة،
          ولذلك تكون تكاليف
          السبريد والعمولات
          والتنفيذ مؤثرة بصورة
          كبيرة في النتيجة.

          ولا ينبغي اعتبار
          السكالبينج أسلوباً سهلاً
          للمبتدئين بسبب سرعة
          القرارات وارتفاع حساسية
          النتائج للتكاليف.

        </Paragraph>

        <SubHeading>

          5. التداول حول الأخبار الاقتصادية

        </SubHeading>

        <Paragraph>

          يركز هذا الأسلوب على
          الأحداث الاقتصادية
          المؤثرة في الدولار
          والعوائد وأسعار الذهب.

          وقد تتسبب المفاجآت
          في البيانات في تحركات
          حادة ومتعاكسة خلال
          فترات زمنية قصيرة.

          ويزداد خطر الانزلاق
          واتساع السبريد في
          هذه الظروف، ما يجعل
          التداول أثناء الأخبار
          غير مناسب لكثير
          من المتداولين المبتدئين.

        </Paragraph>

        <DataTable
          headers={[
            "الأسلوب",
            "الفكرة",
            "أبرز المخاطر",
          ]}
          rows={[
            [
              "متابعة الاتجاه",
              "دراسة استمرار الحركة السائدة",
              "انعكاس الاتجاه",
            ],
            [
              "الدعم والمقاومة",
              "دراسة تفاعل السعر مع المستويات",
              "كسر المستويات",
            ],
            [
              "الاختراق",
              "دراسة الخروج من نطاق سعري",
              "الاختراقات الكاذبة",
            ],
            [
              "السكالبينج",
              "التداول قصير الأجل",
              "التكاليف وسرعة التنفيذ",
            ],
            [
              "تداول الأخبار",
              "دراسة رد فعل السوق على البيانات",
              "التقلبات والانزلاق",
            ],
          ]}
        />

        <Paragraph>

          ويمكن التعرف على أساليب
          إضافية من خلال قسم{" "}

          <ArticleLink href="/strategies">

            استراتيجيات التداول

          </ArticleLink>

          {" "}في بروكر العرب.

          وينبغي اختبار كل أسلوب
          عبر ظروف سوق مختلفة
          قبل الحكم على نتائجه.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          16 — RISK MANAGEMENT
      ==================================================== */}

      <ArticleSection
        id="risk-management"
        eyebrow="حماية رأس المال"
        title="إدارة المخاطر ورأس المال عند تداول الذهب"
      >

        <Paragraph>

          يبدأ التحكم في المخاطر
          قبل فتح الصفقة وليس
          بعد تحرك السوق.

          ويجب الفصل بين تحديد
          اتجاه الصفقة وتحديد
          حجم التعرض المالي،
          لأن صحة التحليل لا
          تمنع حدوث خسائر.

        </Paragraph>

        <SubHeading>

          تحديد ميزانية المخاطرة

        </SubHeading>

        <Paragraph>

          تتمثل إحدى الطرق
          التعليمية لفهم المخاطر
          في تحديد مبلغ نقدي
          يمكن خسارته ضمن صفقة
          افتراضية، ثم حساب
          حجم المركز بما يتناسب
          مع هذا المبلغ والمسافة
          إلى مستوى وقف الخسارة.

        </Paragraph>

        <FormulaBox
          title="ميزانية المخاطرة"
          formula="ميزانية المخاطرة = حقوق الحساب × نسبة المخاطرة"
          example="$2,000 × 1% = $20"
        />

        <Paragraph>

          نسبة 1% في هذا المثال
          مجرد افتراض حسابي
          وليست نسبة موصى بها
          لكل متداول أو حساب.

          ولا يمكن تحديد نسبة
          مناسبة دون مراعاة
          الوضع المالي والمراكز
          المفتوحة وقدرة الشخص
          على تحمل الخسارة.

        </Paragraph>

        <SubHeading>

          حساب حجم عقد الذهب وفق المخاطرة

        </SubHeading>

        <Paragraph>

          نفترض أن ميزانية المخاطرة
          لصفقة تعليمية تبلغ 20 دولاراً،
          وأن المسافة بين سعر الدخول
          ومستوى وقف الخسارة عشرة
          دولارات للأونصة، وأن حجم
          العقد القياسي 100 أونصة.

        </Paragraph>

        <FormulaBox
          title="حجم الصفقة وفق ميزانية المخاطرة"
          formula="اللوت = ميزانية المخاطرة ÷ (مسافة وقف الخسارة × حجم العقد)"
          example="20 ÷ (10 × 100) = 0.02 Lot"
        />

        <Paragraph>

          تكون النتيجة النظرية
          0.02 لوت قبل احتساب
          تكاليف التداول والانزلاق.

          وفي التطبيق الفعلي
          يجب مراعاة هذه التكاليف
          والحد الأدنى للعقد
          والزيادة المسموح بها
          لحجم الصفقة.

          وإذا لم يكن الحجم المتاح
          متوافقاً مع حدود المخاطرة،
          فلا يلزم فتح الصفقة.

        </Paragraph>

        <RiskComparisonChart />

        <SubHeading>

          نسبة العائد إلى المخاطرة

        </SubHeading>

        <Paragraph>

          تقارن هذه النسبة بين
          مقدار الربح المخطط
          ومقدار الخسارة المخططة.

          فإذا كان الهدف الافتراضي
          40 دولاراً والخسارة المخططة
          20 دولاراً، فإن النسبة
          النظرية تبلغ 2 إلى 1.

        </Paragraph>

        <FormulaBox
          title="العائد إلى المخاطرة"
          formula="نسبة العائد إلى المخاطرة = الربح المخطط ÷ الخسارة المخططة"
          example="$40 ÷ $20 = 2:1"
        />

        <Paragraph>

          لا تضمن هذه النسبة
          ربحية الاستراتيجية.
          إذ تعتمد النتائج
          أيضاً على معدل نجاح
          الصفقات والتكاليف
          الفعلية وحجم الخسائر
          والانحراف عن قواعد
          التنفيذ.

        </Paragraph>

        <DataTable
          headers={[
            "العائد إلى المخاطرة",
            "نسبة النجاح النظرية للتعادل",
          ]}
          rows={[
            ["1:1", "50%"],
            ["1.5:1", "40%"],
            ["2:1", "33.33% تقريباً"],
            ["3:1", "25%"],
          ]}
          caption="حساب نظري يفترض ثبات متوسط الربح والخسارة وعدم وجود تكاليف أو انزلاقات. ترتفع نسبة التعادل المطلوبة عند إضافة التكاليف."
        />

        <SubHeading>

          تأثير الخسائر المتراكمة

        </SubHeading>

        <Paragraph>

          لا يساوي العائد المطلوب
          لتعويض الخسارة نسبة
          الخسارة نفسها. فكلما
          زادت الخسائر، ارتفع
          العائد اللازم للعودة
          إلى القيمة الأصلية
          للحساب.

        </Paragraph>

        <DataTable
          headers={[
            "نسبة خسارة الحساب",
            "العائد المطلوب للتعافي",
          ]}
          rows={[
            ["5%", "5.26%"],
            ["10%", "11.11%"],
            ["20%", "25%"],
            ["30%", "42.86%"],
            ["40%", "66.67%"],
            ["50%", "100%"],
            ["70%", "233.33%"],
          ]}
          caption="حساب رياضي للتعافي إلى القيمة الأصلية للحساب دون إيداعات أو سحوبات جديدة."
        />

        <Note title="إدارة المخاطر لا تلغي الخسارة">

          يساعد تحديد حجم الصفقة
          وأوامر الخروج في تنظيم
          التعرض المالي، لكنه لا
          يضمن حداً أقصى للخسارة
          في جميع ظروف السوق.

          ولا ينبغي استخدام أموال
          المعيشة أو المدخرات
          الضرورية أو الأموال
          المقترضة في المضاربات
          المالية مرتفعة المخاطر.

        </Note>

      </ArticleSection>

      {/* ===================================================
          17 — STARTING CAPITAL
      ==================================================== */}

      <ArticleSection
        id="starting-capital"
        eyebrow="متطلبات الحساب"
        title="كم تحتاج من المال لتداول الذهب؟"
      >

        <Paragraph>

          لا يوجد مبلغ موحد
          يناسب جميع المتداولين.

          ويجب التمييز بين
          الحد الأدنى للإيداع
          الذي تسمح به الشركة،
          والهامش اللازم لفتح
          الصفقة، ورأس المال
          الذي يمكن أن يتحمل
          المخاطر الناتجة عنها.

        </Paragraph>

        <Paragraph>

          فقد يسمح حساب صغير
          بفتح عقد ذهب بسبب
          انخفاض متطلبات الهامش،
          لكن حركة سعرية طبيعية
          قد تمثل نسبة كبيرة
          من قيمة الحساب.

        </Paragraph>

        <DataTable
          headers={[
            "حقوق الحساب الافتراضية",
            "حجم الصفقة",
            "حركة معاكسة بقيمة $10",
            "الخسارة من الحساب",
          ]}
          rows={[
            [
              <NumberValue>$100</NumberValue>,
              "0.01",
              <NumberValue>$10</NumberValue>,
              "10%",
            ],
            [
              <NumberValue>$250</NumberValue>,
              "0.01",
              <NumberValue>$10</NumberValue>,
              "4%",
            ],
            [
              <NumberValue>$500</NumberValue>,
              "0.01",
              <NumberValue>$10</NumberValue>,
              "2%",
            ],
            [
              <NumberValue>$1,000</NumberValue>,
              "0.01",
              <NumberValue>$10</NumberValue>,
              "1%",
            ],
            [
              <NumberValue>$2,000</NumberValue>,
              "0.01",
              <NumberValue>$10</NumberValue>,
              "0.5%",
            ],
          ]}
          caption="مثال تعليمي لعقد يعادل أونصة واحدة، قبل الرسوم والانزلاق. لا يمثل الجدول توصية بمبلغ إيداع معين، ولا يضمن إمكانية فتح الصفقة في جميع الحسابات."
        />

        <Paragraph>

          يوضح الجدول أن الخسارة
          النقدية نفسها يمكن أن
          تؤثر بصورة مختلفة
          تماماً في حسابين،
          تبعاً لقيمة حقوق
          كل حساب.

        </Paragraph>

        <Paragraph>

          لذلك فإن انخفاض
          الحد الأدنى للإيداع
          ليس مؤشراً كافياً
          على ملاءمة الوسيط
          للمبتدئين، كما أن
          زيادة رأس المال لا
          تمنع الخسارة أو
          تضمن الربحية.

        </Paragraph>

        <Note title="لا يوجد رأس مال يضمن الربح">

          يتوقف قرار استخدام
          الأموال الحقيقية على
          القدرة المالية وتحمل
          المخاطر وفهم المنتج.
          ويمكن مواصلة التعلم
          باستخدام الحسابات
          التجريبية دون إيداع
          أي أموال.

        </Note>

      </ArticleSection>

      {/* ===================================================
          18 — COMMON MISTAKES
      ==================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="أخطاء شائعة"
        title="10 أخطاء يجب تجنبها عند تداول الذهب"
      >

        <Paragraph>

          يرتبط جزء مهم من
          مخاطر تداول الذهب
          بالأخطاء المتعلقة
          بحجم الصفقات وفهم
          التكاليف والتعامل
          مع التقلبات، وليس
          بتوقع الاتجاه فقط.

        </Paragraph>

        {[
          [
            "فتح صفقات أكبر من قدرة الحساب",
            "قد يؤدي حجم العقد المرتفع إلى تضخيم خسائر الحركة السعرية بصورة لا يستطيع الحساب تحملها.",
          ],
          [
            "الخلط بين الهامش والمخاطرة",
            "الهامش المستخدم لفتح الصفقة ليس مقدار الخسارة القصوى التي يمكن أن تنتج عنها.",
          ],
          [
            "عدم مراجعة مواصفات عقد الذهب",
            "اختلاف حجم العقد أو دقة التسعير بين الوسطاء قد يؤدي إلى حسابات خاطئة.",
          ],
          [
            "تجاهل السبريد والعمولات",
            "تؤثر التكاليف بصورة مباشرة في الربحية، خصوصاً عند تنفيذ عدد كبير من الصفقات.",
          ],
          [
            "التداول أثناء الأخبار دون فهم المخاطر",
            "قد تتسع فروق الأسعار ويحدث انزلاق سعري أو تغير حاد في اتجاه السوق.",
          ],
          [
            "الاعتماد على توصيات مجهولة المصدر",
            "قد تكون التوصيات غير موثقة أو مرتبطة بمصالح تجارية أو وعود غير واقعية.",
          ],
          [
            "زيادة المخاطرة لتعويض الخسائر",
            "محاولة استرداد الخسائر بسرعة قد تؤدي إلى فتح صفقات غير مدروسة وتفاقم الخسائر.",
          ],
          [
            "تغيير قواعد الخروج بعد فتح الصفقة",
            "توسيع حدود الخسارة دون إعادة تقييم التعرض قد يجعل الخسارة أكبر من الميزانية الأصلية.",
          ],
          [
            "اختيار شركة بسبب الرافعة أو المكافآت فقط",
            "تجاهل التراخيص والكيان القانوني والتنفيذ وشروط السحب قد يعرض الأموال لمخاطر إضافية.",
          ],
          [
            "اعتبار الذهب آمناً في جميع الظروف",
            "تختلف مخاطر امتلاك الذهب عن مخاطر تداوله باستخدام المشتقات والرافعة المالية.",
          ],
        ].map(([title, description], index) => (

          <div
            key={title}
            className="!my-3 flex items-start gap-3 rounded-[14px] border border-slate-200 bg-white p-4"
          >

            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-[13px] font-black text-brand-600">

              {index + 1}

            </span>

            <div>

              <h3 className="text-[14px] font-black leading-7 text-[#102747]">

                {title}

              </h3>

              <p className="mt-1 text-[13px] leading-[2] text-slate-600">

                {description}

              </p>

            </div>

          </div>

        ))}

      </ArticleSection>

      {/* ===================================================
          19 — ADVANTAGES AND RISKS
      ==================================================== */}

      <ArticleSection
        id="advantages-risks"
        eyebrow="مقارنة متوازنة"
        title="مزايا ومخاطر تداول الذهب عبر الإنترنت"
      >

        <Paragraph>

          توفر الأدوات المالية
          المرتبطة بالذهب طرقاً
          متنوعة للوصول إلى
          السوق، لكنها تنطوي
          على مخاطر تختلف
          بحسب طبيعة المنتج
          المالي.

        </Paragraph>

        <div className="!my-6 grid gap-4 sm:grid-cols-2">

          <div className="rounded-[16px] border border-emerald-200 bg-[#f3fbf7] p-4 sm:p-5">

            <h3 className="text-[16px] font-black text-emerald-800">

              الخصائص والمزايا المحتملة

            </h3>

            <ul className="mt-4 space-y-3 text-[13px] leading-7 text-slate-700">

              {[
                "إمكانية الوصول إلى أدوات متنوعة مرتبطة بالذهب.",
                "توفر حسابات تجريبية لدى عدد من الوسطاء.",
                "إمكانية التداول في اتجاهين عبر بعض المشتقات.",
                "توفر بيانات اقتصادية ومصادر تحليلية متعددة.",
                "نشاط السوق خلال فترات واسعة من أيام العمل.",
                "إمكانية تحديد أحجام مختلفة للصفقات وفق مواصفات العقد.",
              ].map((item) => (

                <li
                  key={item}
                  className="flex items-start gap-2"
                >

                  <span className="font-black text-emerald-600">

                    ✓

                  </span>

                  <span>{item}</span>

                </li>

              ))}

            </ul>

          </div>

          <div className="rounded-[16px] border border-red-200 bg-[#fff7f7] p-4 sm:p-5">

            <h3 className="text-[16px] font-black text-red-800">

              المخاطر والتحديات

            </h3>

            <ul className="mt-4 space-y-3 text-[13px] leading-7 text-slate-700">

              {[
                "تقلبات سعرية قد تكون حادة ومفاجئة.",
                "خسائر كبيرة عند استخدام الرافعة المالية.",
                "تأثير السبريد والعمولات والتمويل.",
                "احتمال حدوث فجوات وانزلاقات سعرية.",
                "مخاطر الإغلاق الإجباري ونقص الهامش.",
                "مخاطر الوسيط والقيود القانونية المرتبطة بالمنتج.",
              ].map((item) => (

                <li
                  key={item}
                  className="flex items-start gap-2"
                >

                  <span className="font-black text-red-600">

                    !

                  </span>

                  <span>{item}</span>

                </li>

              ))}

            </ul>

          </div>

        </div>

        <Paragraph>

          ويجب التمييز بصورة
          واضحة بين مزايا
          الوصول إلى السوق
          واحتمالات النجاح
          المالي. فسهولة
          فتح الصفقات أو
          إمكانية استخدام
          الرافعة لا تجعل
          التداول أكثر أماناً.

        </Paragraph>

      </ArticleSection>

      {/* ===================================================
          20 — CONCLUSION
      ==================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة فريق بروكر العرب"
        title="كيف تبدأ تعلم تداول الذهب بطريقة مدروسة؟"
      >

        <Paragraph>

          يبدأ تعلم تداول الذهب
          بفهم طبيعة المعدن
          والأداة المالية المرتبطة
          به، ثم التعرف على
          العوامل الاقتصادية
          التي تؤثر في السعر
          وكيفية حساب التعرض
          المالي والتكاليف.

        </Paragraph>

        <Paragraph>

          ويرى فريق بروكر العرب
          أن فهم مواصفات العقود
          والهامش وحجم الخسارة
          المحتملة أهم للمبتدئ
          من البحث عن استراتيجية
          تقدم إشارات شراء
          وبيع سريعة.

        </Paragraph>

        <Paragraph>

          كما ينبغي أن يخضع
          اختيار شركة التداول
          لمراجعة الترخيص والكيان
          القانوني وشروط المنتج
          المالي والتنفيذ وحماية
          أموال العملاء، بدلاً
          من الاعتماد على الوعود
          بالأرباح أو المزايا
          التسويقية.

        </Paragraph>

        <Paragraph>

          ولا يمثل التداول
          بالرافعة المالية
          بديلاً آمناً عن
          الاستثمار طويل الأجل،
          ولا توجد استراتيجية
          تضمن تحقيق الأرباح
          أو تعويض الخسائر.

          وقد يكون الاستمرار
          في التعلم والتدرب
          دون استخدام أموال
          حقيقية الخيار الأنسب
          لمن لم يفهم بعد
          طبيعة المخاطر.

        </Paragraph>

        <RelatedGoldArticles />

      </ArticleSection>

      {/* ===================================================
          21 — FAQ
      ==================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة يطرحها المتداولون"
        title="الأسئلة الشائعة حول تداول الذهب للمبتدئين"
      >

        <div className="!mt-6 rounded-[16px] border border-slate-200 bg-[#fcfdff] p-4 sm:p-6">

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

      {/* ===================================================
          22 — SOURCES AND METHODOLOGY
      ==================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="الشفافية والمراجع"
        title="منهجية إعداد الدليل والمصادر"
      >

        <Paragraph>

          يهدف هذا الدليل إلى
          شرح المفاهيم الأساسية
          المرتبطة بتداول الذهب
          والأدوات المالية ذات
          الصلة، باستخدام أمثلة
          حسابية مبسطة ومراجع
          متخصصة في الأسواق
          والمعادن النفيسة
          والسياسة النقدية
          ومخاطر المنتجات
          المالية.

        </Paragraph>

        <Paragraph>

          جميع الأسعار وأحجام
          العقود ونسب الرافعة
          والرسوم المستخدمة
          في الأمثلة افتراضية
          لأغراض التعليم، ولا
          تمثل أسعار السوق
          اللحظية أو عروضاً
          مؤكدة من شركات
          التداول المعروضة.

        </Paragraph>

        <Paragraph>

          استُخدم حجم عقد
          افتراضي يبلغ 100
          أونصة لتوحيد الحسابات،
          ويجب على القارئ
          التحقق من مواصفات
          الأداة المالية التي
          يستخدمها لدى الوسيط
          المعني.

        </Paragraph>

        <Paragraph>

          أما تقييمات شركات
          التداول، فتُعرض من
          قاعدة بيانات بروكر
          العرب، وتمثل تقييمات
          الشركات العامة، ولا
          تدل وحدها على جودة
          أو تكلفة تداول الذهب
          في حساب معين.

        </Paragraph>

        <SubHeading>

          المصادر والمراجع الرسمية

        </SubHeading>

        <div className="!mt-5 space-y-3">

          {sources.map((source, index) => (

            <div
              key={source.url}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >

              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-[11px] font-black text-blue-700">

                {index + 1}

              </span>

              <div className="min-w-0 flex-1">

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words text-[13px] font-black leading-7 text-[#1765b5] hover:underline"
                >

                  {source.title}

                </a>

                <p className="mt-1 text-[12px] leading-7 text-slate-600">

                  {source.description}

                </p>

              </div>

            </div>

          ))}

        </div>

      </ArticleSection>

      {/* ===================================================
          RISK DISCLAIMER
      ==================================================== */}

      <div className="mt-8 rounded-[16px] border border-amber-200 bg-[#fffbef] p-4 sm:p-6">

        <h2 className="text-[15px] font-black text-amber-900">

          تحذير المخاطر وإخلاء المسؤولية

        </h2>

        <p className="mt-3 text-[12px] leading-[2] text-slate-700 sm:text-[14px]">

          هذا المحتوى مخصص للأغراض
          التعليمية والمعلوماتية فقط،
          ولا يمثل توصية استثمارية
          أو دعوة إلى شراء الذهب
          أو بيعه أو فتح حساب تداول.

          تنطوي عقود الفروقات
          والمنتجات المالية ذات
          الرافعة المالية على
          مخاطر مرتفعة، وقد
          تؤدي إلى خسارة رأس
          المال المخصص للتداول،
          أو خسائر إضافية حيث
          لا تنطبق حماية الرصيد
          السالب.

          لا تضمن الأمثلة الحسابية
          أو البيانات التاريخية
          نتائج مستقبلية، وقد تختلف
          الأسعار والرسوم وشروط
          التداول والقيود التنظيمية
          بحسب الدولة والوسيط
          ونوع الحساب.

        </p>

        <p className="mt-3 text-[12px] leading-[2] text-slate-700 sm:text-[14px]">

          قد تربط بروكر العرب
          علاقات تجارية ببعض
          الشركات المذكورة.
          ولا ينبغي تفسير ظهور
          الشركة أو تقييمها
          على أنه ضمان لأموال
          العملاء أو ملاءمة
          خدماتها لجميع المستخدمين.

        </p>

      </div>

      {/* ===================================================
          ARTICLE FOOTER
      ==================================================== */}

      <footer className="mt-7 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <div className="text-[13px] font-black text-[#102747]">

            بروكر العرب | Broker Alarab

          </div>

          <p className="mt-1 text-[11px] leading-6 text-slate-500">

            تقييمات الوسطاء وأدلة التداول
            والدراسات المالية المتخصصة.

          </p>

        </div>

        <Link
          href="/learn-trading"
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-[#f1f7ff] px-5 py-2 text-[12px] font-black text-[#155da9] transition hover:bg-blue-100"
        >

          استعرض أدلة التداول

          <span aria-hidden="true">

            ←

          </span>

        </Link>

      </footer>

    </ArticleLayout>

  );
}