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
   ARABIC ARTICLE — STANDARD VS RAW SPREAD
========================================================= */

const SLUG = "standard-vs-raw-spread";

const HERO_IMAGE = "/articles/standard-vs-raw-spread.webp";

const CATEGORY = "أدلة التداول";

const CATEGORY_HREF =
  "/articles/category/forex-trading-guides-by-country";

const ARTICLE = {
  title:
    "الفرق بين حساب Standard وحساب Raw Spread: أيهما أفضل لك؟",

  seoTitle:
    "الفرق بين حساب Standard وحساب Raw Spread",

  shortTitle:
    "الفرق بين Standard وRaw Spread",

  description:
    "تعرف على الفرق بين حساب Standard وحساب Raw Spread من حيث السبريد والعمولات وتكاليف التداول، مع أمثلة عملية تساعدك على اختيار الحساب المناسب لاستراتيجيتك.",

  heroDescription:
    "دليل شامل لمقارنة الحساب القياسي Standard وحساب Raw Spread، يتناول آلية التسعير والعمولات وفروق الأسعار والتكاليف الفعلية للتداول، مع أمثلة حسابية ومقارنات عملية بين أنواع الحسابات.",

  category: CATEGORY,

  subcategory: "حسابات التداول وتكاليفه",

  author: "فريق بروكر العرب",

  published: "2026-11-29",

  modified: "2026-11-29",

  heroAlt:
    "مقارنة بين حساب التداول Standard وحساب Raw Spread من حيث السبريد والعمولات وتكاليف تداول الفوركس",

  heroCaption:
    "دليل بروكر العرب لفهم الاختلاف بين نماذج تسعير حسابات التداول وحساب التكلفة الفعلية للصفقات.",
};

/* =========================================================
   SEO METADATA
========================================================= */

const ARTICLE_KEYWORDS = [
  "الفرق بين حساب Standard وRaw Spread",
  "حساب Standard",
  "حساب Raw Spread",
  "الحساب القياسي",
  "حساب السبريد الخام",
  "أفضل أنواع حسابات التداول",
  "حسابات تداول الفوركس",
  "حساب بدون عمولة",
  "حساب سبريد منخفض",
  "حساب سبريد صفر",
  "عمولات تداول الفوركس",
  "تكاليف التداول",
  "الفرق بين السبريد والعمولة",
  "أفضل حساب للسكالبينج",
  "أفضل حساب لتداول الذهب",
  "حساب Standard Exness",
  "حساب Raw Spread Exness",
  "حساب Razor Pepperstone",
  "حساب Raw Spread IC Markets",
  "Standard vs Raw Spread",
  "Raw Spread Account",
  "Standard Trading Account",
];

const ARTICLE_SEO: ArticleSEOConfig = {
  language: "ar",
  slug: SLUG,

  title: ARTICLE.title,
  seoTitle: ARTICLE.seoTitle,
  description: ARTICLE.description,

  category: ARTICLE.subcategory,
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
      name: "Standard Trading Account",
    },
    {
      "@type": "Thing",
      name: "Raw Spread Trading Account",
    },
    {
      "@type": "Thing",
      name: "Foreign Exchange Market",
    },
    {
      "@type": "Thing",
      name: "Trading Costs",
    },
    {
      "@type": "Thing",
      name: "Bid Ask Spread",
    },
    {
      "@type": "Thing",
      name: "Trading Commission",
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
    id: "summary",
    label: "الفرق بين الحسابين في سطور",
  },
  {
    id: "standard-account",
    label: "ما هو حساب Standard؟",
  },
  {
    id: "raw-spread-account",
    label: "ما هو حساب Raw Spread؟",
  },
  {
    id: "comparison",
    label: "جدول مقارنة الحسابين",
  },
  {
    id: "spread-commission",
    label: "الفرق بين السبريد والعمولة",
  },
  {
    id: "trading-cost",
    label: "حساب تكلفة التداول الفعلية",
  },
  {
    id: "cost-examples",
    label: "أمثلة عملية على تكاليف التداول",
  },
  {
    id: "break-even",
    label: "متى يصبح Raw Spread أقل تكلفة؟",
  },
  {
    id: "standard-pros-cons",
    label: "مزايا وعيوب حساب Standard",
  },
  {
    id: "raw-pros-cons",
    label: "مزايا وعيوب حساب Raw Spread",
  },
  {
    id: "beginners",
    label: "أفضل حساب للمتداول المبتدئ",
  },
  {
    id: "scalping",
    label: "أفضل حساب للسكالبينج والتداول اليومي",
  },
  {
    id: "gold-trading",
    label: "Standard أم Raw Spread لتداول الذهب؟",
  },
  {
    id: "brokers",
    label: "شركات تقدم كلا النوعين من الحسابات",
  },
  {
    id: "liquidity-news",
    label: "تأثير السيولة والأخبار على السبريد",
  },
  {
    id: "execution",
    label: "التنفيذ والانزلاق السعري",
  },
  {
    id: "common-mistakes",
    label: "أخطاء شائعة عند اختيار الحساب",
  },
  {
    id: "choose-account",
    label: "كيف تختار الحساب المناسب؟",
  },
  {
    id: "countries",
    label: "اختيار حساب التداول حسب الدولة",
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
    id: "methodology",
    label: "المنهجية والمصادر",
  },
];

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  standard:
    "/best-brokers/accounts/standard",

  rawSpread:
    "/best-brokers/accounts/raw-spread",

  compareAccounts:
    "/compare-accounts",

  compare:
    "/compare",

  brokers:
    "/brokers",

  lowestSpread:
    "/lowest-spread-brokers",

  licenses:
    "/licenses#license-search",

  tools:
    "/tools",

  pipCalculator:
    "/tools/pip-calculator",

  marginCalculator:
    "/tools/margin-calculator",

  riskCalculator:
    "/tools/risk-calculator",

  strategies:
    "/strategies",

  marketHours:
    "/tools/market-hours",

  forexHours:
    "/articles/forex-market-hours",

  goldBeginners:
    "/articles/gold-trading-for-beginners",

  goldHours:
    "/articles/best-time-to-trade-gold",

  goldInflation:
    "/articles/us-inflation-impact-on-gold",

  goldFed:
    "/articles/gold-reaction-fed-decisions",

  scamBrokers:
    "/articles/how-to-detect-scam-brokers",

  saudiAccount:
    "/articles/open-forex-account-saudi-arabia",

  kuwaitAccount:
    "/articles/open-forex-account-kuwait",
};

/* =========================================================
   FEATURED BROKERS
========================================================= */

const BROKER_SLUGS = [
  "exness",
  "pepperstone",
  "icmarkets",
];

const BROKER_ACCOUNT_DETAILS: Record<
  string,
  {
    standard: string;
    raw: string;
    description: string;
  }
> = {
  exness: {
    standard: "Standard",
    raw: "Raw Spread",
    description:
      "توفر نموذج الحساب القياسي إلى جانب حساب Raw Spread ضمن فئة الحسابات الاحترافية.",
  },

  pepperstone: {
    standard: "Standard",
    raw: "Razor",
    description:
      "توفر نموذج التسعير بالسبريد في الحساب القياسي، ونموذج السبريد الخام والعمولة في حساب Razor للفوركس.",
  },

  icmarkets: {
    standard: "Standard",
    raw: "Raw Spread",
    description:
      "توفر حسابات Standard وRaw Spread، مع اختلاف آلية احتساب التكاليف حسب الحساب والمنصة.",
  },
};

type ArticleBroker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | null;
  real_account_url: string | null;
};

async function getArticleBrokers(): Promise<ArticleBroker[]> {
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
      "Standard vs Raw Spread article brokers:",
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
   SHARED INTERNAL LINK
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
      className="font-bold text-brand-600 underline decoration-blue-200 underline-offset-4 transition hover:text-brand-700 hover:decoration-brand-600"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   NUMERIC VALUES
========================================================= */

function Value({
  children,
  green = false,
}: {
  children: ReactNode;
  green?: boolean;
}) {
  return (
    <bdi
      dir="ltr"
      className={`font-black tabular-nums ${
        green
          ? "text-emerald-700"
          : "text-[#173c68]"
      }`}
    >
      {children}
    </bdi>
  );
}

/* =========================================================
   RESPONSIVE ARTICLE TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  caption,
  compact = false,
}: {
  headers: string[];
  rows: ReactNode[][];
  caption?: string;
  compact?: boolean;
}) {
  const fitMobile =
    compact || headers.length <= 3;

  return (
    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="w-full overflow-x-auto rounded-[14px] border border-slate-200 bg-white">

        <table
          dir="rtl"
          className={`w-full border-collapse text-center text-[11px] sm:text-[13px] ${
            fitMobile
              ? "min-w-0 table-fixed"
              : "min-w-[580px]"
          }`}
        >

          <thead>

            <tr className="border-b border-slate-200 bg-[#edf4fc]">

              {headers.map((header, index) => (

                <th
                  key={index}
                  scope="col"
                  className="break-words px-2 py-3 text-center align-middle font-black leading-6 text-[#173c68] sm:px-4 sm:py-3.5"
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
                className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-[#f5f8fb] hover:bg-blue-50/60"
              >

                {row.map((cell, cellIndex) => (

                  <td
                    key={cellIndex}
                    className={`break-words px-2 py-3 text-center align-middle leading-6 sm:px-4 sm:py-3.5 sm:leading-7 ${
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
   ACCOUNT COMPARISON CTA
========================================================= */

function AccountComparisonCTA() {
  const accounts = [
    {
      name: "Standard",
      label: "الحساب القياسي",
      description:
        "قارن الحسابات القياسية من حيث السبريد والإيداع وشروط التداول.",
      href: LINKS.standard,
      button: "أفضل حسابات Standard",
      number: "01",
    },
    {
      name: "Raw Spread",
      label: "حساب السبريد الخام",
      description:
        "استكشف حسابات السبريد المنخفض وقارن العمولات وتكاليف التداول.",
      href: LINKS.rawSpread,
      button: "أفضل حسابات Raw Spread",
      number: "02",
    },
  ];

  return (
    <div className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="border-b border-blue-100 px-4 py-4 sm:px-5">

        <span className="text-[11px] font-black text-brand-600">
          مقارنات بروكر العرب
        </span>

        <h3 className="mt-1 text-[17px] font-black leading-7 text-[#102747] sm:text-[20px]">
          اكتشف أفضل حسابات التداول
        </h3>

      </div>

      <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-4">

        {accounts.map((account) => (

          <div
            key={account.name}
            className="flex min-w-0 flex-col rounded-[14px] border border-slate-200 bg-white p-4 shadow-sm"
          >

            <div className="flex items-center justify-between gap-2">

              <div>

                <span
                  dir="ltr"
                  className="block text-[20px] font-black text-[#102747]"
                >
                  {account.name}
                </span>

                <span className="text-[11px] font-bold text-slate-500">
                  {account.label}
                </span>

              </div>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf2fd] text-[13px] font-black text-brand-600">
                {account.number}
              </span>

            </div>

            <p className="mt-3 text-[12px] leading-7 text-slate-600">
              {account.description}
            </p>

            <Link
              href={account.href}
              className="mt-auto flex min-h-[42px] items-center justify-center rounded-[9px] bg-brand-600 px-3 py-2 text-center text-[12px] font-black text-white transition hover:bg-brand-700"
            >
              {account.button}
              <span className="mr-2">←</span>
            </Link>

          </div>

        ))}

      </div>

      <div className="border-t border-blue-100 px-4 py-3 text-center">

        <Link
          href={LINKS.compareAccounts}
          className="text-[12px] font-black text-brand-600 hover:underline"
        >
          تصفح جميع مقارنات حسابات التداول ←
        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   QUICK ACCOUNT SUMMARY
========================================================= */

function QuickComparison() {
  return (
    <div className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-3">

      {[
        {
          name: "Standard",
          label: "الحساب القياسي",
          value: "Spread",
          description:
            "تعتمد تكلفة تداول الفوركس عادة على السبريد دون عمولة منفصلة.",
        },
        {
          name: "Raw Spread",
          label: "حساب السبريد الخام",
          value: "Spread + Fee",
          description:
            "سبريد أقل عادة مع عمولة تداول منفصلة.",
        },
      ].map((item) => (

        <div
          key={item.name}
          className="rounded-[14px] border border-blue-100 bg-[#f3f7fd] p-3 text-center sm:p-5"
        >

          <div
            dir="ltr"
            className="text-[17px] font-black text-[#102747] sm:text-[23px]"
          >
            {item.name}
          </div>

          <div className="mt-1 text-[11px] font-bold text-slate-500">
            {item.label}
          </div>

          <div
            dir="ltr"
            className="my-4 rounded-lg bg-white px-2 py-3 text-[14px] font-black text-brand-600 sm:text-[22px]"
          >
            {item.value}
          </div>

          <p className="text-[11px] leading-6 text-slate-600 sm:text-[13px] sm:leading-7">
            {item.description}
          </p>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   TRADING COST FORMULA
========================================================= */

function CostFormula() {
  return (
    <div className="!my-6 rounded-[15px] border border-blue-100 bg-[#f1f6fd] p-4 text-center sm:p-6">

      <div className="text-[12px] font-black text-brand-600">
        معادلة التكلفة المباشرة للتداول
      </div>

      <div className="mt-3 text-[15px] font-black leading-8 text-[#102747] sm:text-[19px]">

        تكلفة السبريد + عمولة الفتح والإغلاق

      </div>

      <div
        dir="ltr"
        className="mt-4 break-words rounded-[10px] border border-blue-100 bg-white p-3 text-[12px] font-black text-[#173c68] sm:text-[17px]"
      >
        Total Cost = Spread Cost + Commission
      </div>

      <p className="mt-3 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
        تضاف رسوم التبييت والانزلاق السعري ورسوم تحويل
        العملات وغيرها عند انطباقها على الصفقة.
      </p>

    </div>
  );
}

/* =========================================================
   COST EXAMPLE CARDS
========================================================= */

function CostExampleCards() {
  const cards = [
    {
      name: "Standard",
      spread: "1.2 Pips",
      spreadCost: "$12",
      commission: "$0",
      total: "$12",
      featured: false,
    },
    {
      name: "Raw Spread",
      spread: "0.1 Pip",
      spreadCost: "$1",
      commission: "$7",
      total: "$8",
      featured: true,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-2 gap-2.5 sm:gap-4">

      {cards.map((card) => (

        <div
          key={card.name}
          className={`overflow-hidden rounded-[15px] border bg-white ${
            card.featured
              ? "border-blue-300 shadow-sm"
              : "border-slate-200"
          }`}
        >

          <div
            className={`px-3 py-4 text-center ${
              card.featured
                ? "bg-[#eaf2fd]"
                : "bg-[#f4f6f9]"
            }`}
          >

            <div
              dir="ltr"
              className="text-[15px] font-black text-[#102747] sm:text-[20px]"
            >
              {card.name}
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[29px] font-black leading-none text-brand-600 sm:text-[40px]"
            >
              {card.total}
            </div>

            <div className="mt-2 text-[10px] font-bold text-slate-500">
              التكلفة المباشرة المفترضة
            </div>

          </div>

          <div className="divide-y divide-slate-100 px-3 sm:px-4">

            {[
              ["السبريد", card.spread],
              ["تكلفة السبريد", card.spreadCost],
              ["العمولة الكاملة", card.commission],
            ].map(([label, value]) => (

              <div
                key={label}
                className="flex flex-wrap items-center justify-between gap-1 py-3"
              >

                <span className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  {label}
                </span>

                <span
                  dir="ltr"
                  className="text-[12px] font-black text-[#102747] sm:text-[14px]"
                >
                  {value}
                </span>

              </div>

            ))}

          </div>

          <div className="border-t border-slate-100 px-3 py-3 text-center text-[10px] font-bold text-slate-500">
            زوج EUR/USD — عقد قياسي واحد
          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   COST COMPARISON CHART
========================================================= */

function CostComparisonChart() {
  const values = [
    {
      trades: "10 صفقات",
      standard: 120,
      raw: 80,
    },
    {
      trades: "50 صفقة",
      standard: 600,
      raw: 400,
    },
    {
      trades: "100 صفقة",
      standard: 1200,
      raw: 800,
    },
  ];

  return (
    <figure className="!my-7 rounded-[16px] border border-slate-200 bg-white p-4 sm:p-6">

      <h3 className="text-center text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">
        مقارنة التكلفة التراكمية للتداول
      </h3>

      <p className="mt-1 text-center text-[11px] leading-6 text-slate-500">
        تكلفة مفترضة بالدولار الأمريكي عند ثبات شروط التداول
      </p>

      <div className="my-5 flex flex-wrap justify-center gap-4">

        <div className="flex items-center gap-2">

          <span className="h-3 w-3 rounded-sm bg-[#164c95]" />

          <span
            dir="ltr"
            className="text-[11px] font-bold text-slate-600"
          >
            Standard
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span className="h-3 w-3 rounded-sm bg-[#82b5e9]" />

          <span
            dir="ltr"
            className="text-[11px] font-bold text-slate-600"
          >
            Raw Spread
          </span>

        </div>

      </div>

      <div className="space-y-6">

        {values.map((item) => (

          <div key={item.trades}>

            <div className="mb-2 text-[12px] font-black text-[#102747]">
              {item.trades}
            </div>

            {[
              {
                name: "Standard",
                value: item.standard,
                color: "#164c95",
              },
              {
                name: "Raw Spread",
                value: item.raw,
                color: "#82b5e9",
              },
            ].map((bar) => (

              <div
                key={bar.name}
                className="mb-2 flex items-center gap-2"
              >

                <div className="h-6 min-w-0 flex-1 overflow-hidden rounded-md bg-slate-100 sm:h-8">

                  <div
                    className="h-full rounded-md"
                    style={{
                      width: `${(bar.value / 1200) * 100}%`,
                      backgroundColor: bar.color,
                    }}
                  />

                </div>

                <span
                  dir="ltr"
                  className="w-[55px] shrink-0 text-center text-[11px] font-black text-[#102747] sm:w-[75px] sm:text-[13px]"
                >
                  ${bar.value.toLocaleString("en-US")}
                </span>

              </div>

            ))}

          </div>

        ))}

      </div>

      <div className="mt-6 rounded-xl border border-blue-100 bg-[#f1f6fd] p-4 text-center">

        <div className="text-[11px] font-bold text-slate-500">
          الفرق الافتراضي بعد 100 صفقة
        </div>

        <div
          dir="ltr"
          className="mt-2 text-[30px] font-black text-brand-600 sm:text-[36px]"
        >
          $400
        </div>

      </div>

      <figcaption className="mt-4 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        مثال حسابي تعليمي يفترض عقداً قياسياً واحداً
        لكل صفقة مكتملة، وتكلفة مباشرة قدرها 12 دولاراً
        لحساب Standard و8 دولارات لحساب Raw Spread.
        لا تمثل الأرقام نتائج تداول فعلية.
      </figcaption>

    </figure>
  );
}

/* =========================================================
   ADVANTAGES AND DISADVANTAGES
========================================================= */

function ProsCons({
  pros,
  cons,
}: {
  pros: string[];
  cons: string[];
}) {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      <div className="rounded-[14px] border border-emerald-100 bg-emerald-50/40 p-4">

        <h3 className="mb-4 flex items-center gap-2 text-[15px] font-black text-emerald-800">

          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-[15px]">
            ✓
          </span>

          المزايا

        </h3>

        <ul className="!m-0 !list-none space-y-3 !p-0">

          {pros.map((item) => (

            <li
              key={item}
              className="flex items-start gap-2 text-[12px] leading-7 text-slate-700 sm:text-[13px]"
            >

              <span className="mt-0.5 shrink-0 font-black text-emerald-600">
                ✓
              </span>

              <span>{item}</span>

            </li>

          ))}

        </ul>

      </div>

      <div className="rounded-[14px] border border-rose-100 bg-rose-50/40 p-4">

        <h3 className="mb-4 flex items-center gap-2 text-[15px] font-black text-rose-800">

          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-100 text-[16px]">
            −
          </span>

          العيوب

        </h3>

        <ul className="!m-0 !list-none space-y-3 !p-0">

          {cons.map((item) => (

            <li
              key={item}
              className="flex items-start gap-2 text-[12px] leading-7 text-slate-700 sm:text-[13px]"
            >

              <span className="mt-0.5 shrink-0 font-black text-rose-600">
                −
              </span>

              <span>{item}</span>

            </li>

          ))}

        </ul>

      </div>

    </div>
  );
}

/* =========================================================
   BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
  title,
}: {
  brokers: ArticleBroker[];
  title: string;
}) {
  if (!brokers.length) return null;

  return (
    <aside className="!my-7 overflow-hidden rounded-[18px] border border-[#d9e5f3] bg-[#f5f8fc]">

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3.5">

        <h3 className="text-[15px] font-black leading-7 text-[#102747] sm:text-[18px]">
          {title}
        </h3>

        <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-slate-500">
          شركات مختارة — روابط تجارية
        </span>

      </div>

      <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-3">

        {brokers.map((broker) => {

          const name =
            broker.name_en ||
            broker.name ||
            broker.slug;

          const details =
            BROKER_ACCOUNT_DETAILS[broker.slug];

          const accountUrl =
            broker.real_account_url?.startsWith("https://") ||
            broker.real_account_url?.startsWith("http://")
              ? broker.real_account_url
              : null;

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

              {details && (

                <div className="my-3 grid grid-cols-2 gap-1.5">

                  <span
                    dir="ltr"
                    className="rounded-lg border border-slate-200 bg-slate-50 px-1 py-2 text-center text-[10px] font-black text-slate-600"
                  >
                    {details.standard}
                  </span>

                  <span
                    dir="ltr"
                    className="rounded-lg border border-blue-100 bg-[#edf4fc] px-1 py-2 text-center text-[10px] font-black text-brand-600"
                  >
                    {details.raw}
                  </span>

                </div>

              )}

              {details && (

                <p className="mb-3 text-[11px] leading-6 text-slate-500">
                  {details.description}
                </p>

              )}

              <div className="mt-auto grid grid-cols-2 gap-2 pt-3 sm:grid-cols-1 lg:grid-cols-2">

                <Link
                  href={`/brokers/${broker.slug}`}
                  className="flex min-h-[38px] items-center justify-center rounded-[9px] border border-slate-200 bg-white px-2 text-center text-[11px] font-black text-[#102747] transition hover:bg-slate-50"
                >
                  اقرأ التقييم
                </Link>

                {accountUrl ? (

                  <a
                    href={accountUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] bg-brand-600 px-2 text-center text-[11px] font-black text-white transition hover:bg-brand-700"
                  >
                    فتح حساب
                  </a>

                ) : (

                  <Link
                    href={`/brokers/${broker.slug}`}
                    className="flex min-h-[38px] items-center justify-center rounded-[9px] bg-brand-600 px-2 text-center text-[11px] font-black text-white"
                  >
                    تفاصيل الشركة
                  </Link>

                )}

              </div>

            </div>

          );
        })}

      </div>

      <div className="border-t border-slate-200 px-4 py-2.5 text-[10px] leading-5 text-slate-500">

        الشركات معروضة كأمثلة على نماذج الحسابات
        المختلفة وليست ترتيباً لأقل تكلفة تداول.
        قد يحصل بروكر العرب على مقابل من بعض روابط
        الإحالة. تحقق من شروط الحساب والترخيص
        ومدى توفر الخدمة في دولتك.

      </div>

    </aside>
  );
}

/* =========================================================
   TRADING TOOLS CTA
========================================================= */

function TradingToolsCTA() {
  const tools = [
    {
      title: "حاسبة قيمة النقطة",
      description:
        "احسب القيمة المالية لتحرك السعر حسب حجم العقد.",
      href: LINKS.pipCalculator,
      icon: "01",
    },
    {
      title: "حاسبة الهامش",
      description:
        "تعرف على الهامش المطلوب لفتح الصفقة.",
      href: LINKS.marginCalculator,
      icon: "02",
    },
    {
      title: "حاسبة المخاطر",
      description:
        "قدّر حجم الصفقة والمخاطر المرتبطة بها.",
      href: LINKS.riskCalculator,
      icon: "03",
    },
    {
      title: "مقارنة حسابات التداول",
      description:
        "قارن شروط التداول والتكاليف بين الحسابات.",
      href: LINKS.compareAccounts,
      icon: "04",
    },
  ];

  return (
    <div className="!my-6 rounded-[16px] border border-blue-100 bg-[#f3f7fd] p-3 sm:p-5">

      <h3 className="mb-4 text-[16px] font-black text-[#102747]">
        أدوات تساعدك على اختيار حساب التداول
      </h3>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

        {tools.map((tool) => (

          <Link
            key={tool.href}
            href={tool.href}
            className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 hover:bg-blue-50/30"
          >

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fd] text-[11px] font-black text-brand-600">
              {tool.icon}
            </span>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black text-[#102747] group-hover:text-brand-600">
                {tool.title}
              </div>

              <p className="mt-1 text-[11px] leading-6 text-slate-500">
                {tool.description}
              </p>

            </div>

            <span className="shrink-0 text-brand-600">
              ←
            </span>

          </Link>

        ))}

      </div>

    </div>
  );
}

/* =========================================================
   COUNTRY LINKS
========================================================= */

const COUNTRIES = [
  {
    code: "sa",
    name: "السعودية",
    href: "/articles/open-forex-account-saudi-arabia",
  },
  {
    code: "kw",
    name: "الكويت",
    href: "/articles/open-forex-account-kuwait",
  },
  {
    code: "ae",
    name: "الإمارات",
    href: "/brokers?country=AE",
  },
  {
    code: "qa",
    name: "قطر",
    href: "/brokers?country=QA",
  },
  {
    code: "om",
    name: "عُمان",
    href: "/brokers?country=OM",
  },
];

function CountryLinks() {
  return (
    <div className="!my-6 rounded-[16px] border border-slate-200 bg-[#f5f8fc] p-3 sm:p-4">

      <h3 className="mb-4 text-[15px] font-black text-[#102747]">
        أدلة التداول حسب الدولة
      </h3>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">

        {COUNTRIES.map((country, index) => (

          <Link
            key={country.code}
            href={country.href}
            className={`flex min-w-0 flex-col items-center justify-center gap-2 rounded-[11px] border border-slate-200 bg-white px-2 py-4 text-center transition hover:border-blue-300 hover:bg-blue-50/30 ${
              index === COUNTRIES.length - 1
                ? "col-span-2 sm:col-span-1"
                : ""
            }`}
          >

            <img
              src={`https://flagcdn.com/w80/${country.code}.png`}
              alt={`علم ${country.name}`}
              loading="lazy"
              width={40}
              height={28}
              className="!m-0 !h-7 !w-10 rounded-sm object-cover shadow-sm"
            />

            <span className="text-[12px] font-black text-[#102747]">
              {country.name}
            </span>

            <span className="text-[10px] font-bold text-brand-600">
              استكشف التداول ←
            </span>

          </Link>

        ))}

      </div>

    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticleLinks() {
  const articles = [
    {
      title:
        "متى يفتح ويغلق سوق الفوركس؟",
      href: LINKS.forexHours,
      image: "/articles/forex-market-hours.webp",
      category: "الأسواق والاقتصاد",
    },
    {
      title:
        "كيفية تداول الذهب للمبتدئين",
      href: LINKS.goldBeginners,
      image: "/articles/gold-trading-for-beginners.webp",
      category: "أدلة التداول",
    },
    {
      title:
        "أفضل أوقات تداول الذهب خلال اليوم",
      href: LINKS.goldHours,
      image: "/articles/best-time-to-trade-gold.webp",
      category: "الأسواق والاقتصاد",
    },
    {
      title:
        "كيف تعرف أن شركة التداول نصابة؟",
      href: LINKS.scamBrokers,
      image: "/articles/how-to-detect-scam-brokers.webp",
      category: "أدلة التداول",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {articles.map((article) => (

        <Link
          key={article.href}
          href={article.href}
          className="group flex min-w-0 gap-3 overflow-hidden rounded-[12px] border border-slate-200 bg-white p-2 transition hover:border-blue-300 hover:shadow-sm"
        >

          <div className="h-[76px] w-[100px] shrink-0 overflow-hidden rounded-lg bg-slate-100">

            <img
              src={article.image}
              alt={article.title}
              loading="lazy"
              className="!m-0 !h-full !w-full object-cover transition group-hover:scale-105"
            />

          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center">

            <span className="text-[10px] font-bold text-brand-600">
              {article.category}
            </span>

            <h4 className="mt-1 text-[12px] font-black leading-6 text-[#102747] group-hover:text-brand-600">
              {article.title}
            </h4>

            <span className="mt-1 text-[10px] font-bold text-slate-500">
              اقرأ المقال ←
            </span>

          </div>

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
      "ما الفرق بين حساب Standard وحساب Raw Spread؟",

    answer:
      "يعتمد حساب Standard عادة على سبريد يتضمن تكلفة الوسيط دون عمولة منفصلة على تداول الفوركس، بينما يقدم حساب Raw Spread فروق أسعار أقل عادة مع عمولة منفصلة. وتعتمد أفضلية أحدهما على التكلفة الإجمالية الفعلية للصفقة.",
  },
  {
    question:
      "هل حساب Raw Spread أفضل من حساب Standard؟",

    answer:
      "ليس بالضرورة. قد يكون Raw Spread أقل تكلفة للمتداول النشط عندما يكون فرق السبريد أكبر من قيمة العمولة. وفي حالات أخرى قد يكون Standard أقل تكلفة أو أبسط في احتساب الرسوم.",
  },
  {
    question:
      "هل حساب Raw Spread بدون سبريد؟",

    answer:
      "لا. قد يصل السبريد إلى صفر في بعض الأدوات والأوقات، لكنه قد يتسع وفق ظروف السوق والسيولة. كما قد تفرض عمولة منفصلة حتى عندما يكون السبريد صفراً.",
  },
  {
    question:
      "ما أفضل حساب تداول للمبتدئين؟",

    answer:
      "قد يكون حساب Standard أسهل للمبتدئين بسبب بساطة نموذج التسعير، لكن ينبغي مراعاة الحد الأدنى للإيداع والمخاطر وحجم العقود والتكلفة الفعلية وشروط التنفيذ.",
  },
  {
    question:
      "هل حساب Raw Spread مناسب للسكالبينج؟",

    answer:
      "قد يكون مناسباً لاستراتيجيات السكالبينج إذا كانت تكلفته الإجمالية منخفضة، وكانت جودة التنفيذ وشروط الوسيط مناسبة للاستراتيجية. ولا يضمن السبريد المنخفض نجاح التداول.",
  },
  {
    question:
      "ما أفضل حساب لتداول الذهب؟",

    answer:
      "يعتمد ذلك على متوسط سبريد الذهب والعمولة وحجم العقد والانزلاق السعري ورسوم التبييت. ولا يمكن تحديد الحساب الأفضل للذهب اعتماداً على اسمه فقط.",
  },
  {
    question:
      "هل حساب Razor هو نفسه Raw Spread؟",

    answer:
      "Razor هو الاسم التجاري الذي تستخدمه Pepperstone لأحد حساباتها. ويعمل وفق نموذج سبريد منخفض وعمولة منفصلة على تداول الفوركس، وهو مشابه من حيث المبدأ لنموذج Raw Spread.",
  },
  {
    question:
      "هل عمولة Raw Spread تحتسب عند فتح الصفقة فقط؟",

    answer:
      "قد يحدد الوسيط العمولة لكل جانب من الصفقة أو للصفقة المكتملة ذهاباً وإياباً. لذلك يجب معرفة طريقة عرض العمولة واحتساب التكلفة الكاملة عند المقارنة.",
  },
  {
    question:
      "هل حساب Standard مناسب للتداول الآلي؟",

    answer:
      "نعم، إذا كانت منصة التداول والوسيط يسمحان بتشغيل برامج التداول الآلي. ولا يشترط استخدام Raw Spread لتشغيل المستشارين الخبراء، لكن يجب دراسة أثر تكاليف التنفيذ على نتائج الاستراتيجية.",
  },
  {
    question:
      "هل يمكن أن يكون Standard أقل تكلفة من Raw Spread؟",

    answer:
      "نعم. إذا كانت عمولة Raw Spread أكبر من التوفير المحقق من انخفاض السبريد، فقد تكون التكلفة المباشرة لحساب Standard أقل.",
  },
  {
    question:
      "هل حساب Raw Spread حساب ECN بالضرورة؟",

    answer:
      "لا. يشير Raw Spread بصورة أساسية إلى نموذج تسعير الحساب، ولا يثبت الاسم وحده أن الأوامر تنفذ وفق نموذج ECN أو أنها ترسل مباشرة إلى سوق محدد.",
  },
  {
    question:
      "هل حساب Raw Spread يعتبر حساباً إسلامياً؟",

    answer:
      "نوع التسعير لا يحدد ما إذا كان الحساب إسلامياً. يجب التحقق بصورة مستقلة من شروط الحساب الخالي من رسوم التبييت وأي رسوم إدارية بديلة.",
  },
];

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    name: "Exness",
    title: "Standard Trading Accounts",
    description:
      "المواصفات الرسمية للحسابات القياسية ونموذج التسعير وشروط التداول.",
    url: "https://www.exness.com/standard-accounts/",
  },
  {
    name: "Exness",
    title: "Professional Trading Accounts",
    description:
      "المواصفات الرسمية لحساب Raw Spread والحسابات الاحترافية الأخرى.",
    url: "https://www.exness.com/pro-accounts/",
  },
  {
    name: "Pepperstone",
    title: "Standard and Razor Trading Accounts",
    description:
      "شرح الفرق بين الحساب القياسي وحساب Razor ونماذج احتساب الرسوم.",
    url: "https://pepperstone.com/ara/trading/trading-accounts",
  },
  {
    name: "IC Markets Global",
    title: "Forex Trading Accounts",
    description:
      "أنواع حسابات الفوركس القياسية وحسابات Raw Spread وآلية التسعير.",
    url: "https://www.icmarkets.com/global/ar/introduction/forex-trading",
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
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc] text-[10px] font-black text-brand-600"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0 flex-1">

            <div
              dir="ltr"
              className="break-words text-right text-[12px] font-black leading-6 text-brand-600 sm:text-[13px]"
            >
              {source.name}
            </div>

            <div
              dir="ltr"
              className="mt-0.5 break-words text-right text-[11px] font-bold leading-5 text-[#102747]"
            >
              {source.title}
            </div>

            <p className="mt-1 text-[11px] leading-6 text-slate-500">
              {source.description}
            </p>

          </div>

          <span className="shrink-0 text-brand-600">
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

export default async function StandardVsRawSpreadPage() {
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
      articleType="دليل حسابات التداول"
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

            عند فتح حساب لدى إحدى شركات تداول الفوركس،
            قد يجد المتداول نفسه أمام مجموعة من أنواع
            الحسابات المختلفة، من أبرزها حساب
            {" "}<Strong>Standard</Strong>{" "}
            وحساب
            {" "}<Strong>Raw Spread</Strong>.

            وعلى الرغم من إمكانية تداول الأدوات المالية
            نفسها في كثير من الحالات، فإن طريقة احتساب
            تكاليف التداول قد تختلف بصورة واضحة بين
            الحسابين.

          </Paragraph>

          <Paragraph>

            يقدم الحساب القياسي عادة نموذج تسعير
            يعتمد على فروق الأسعار دون عمولة منفصلة
            على صفقات الفوركس، بينما يعتمد حساب
            Raw Spread على فروق أسعار أقل عادة
            مع احتساب عمولة تداول منفصلة.

            وقد يبدو الحساب الثاني أقل تكلفة عند
            النظر إلى السبريد فقط، لكن النتيجة
            قد تختلف بعد احتساب العمولة الكاملة.

          </Paragraph>

          <Paragraph>

            وفي هذا الدليل، يستعرض فريق بروكر العرب
            الفرق بين حساب Standard وحساب Raw Spread،
            وكيفية حساب التكلفة الفعلية للصفقات،
            ومدى ملاءمة كل حساب لاستراتيجيات التداول
            المختلفة، مع أمثلة عملية ومقارنات تساعد
            المتداول على اتخاذ قرار أكثر وعياً.

          </Paragraph>

          <AccountComparisonCTA />

        </>

      }
    >

      {/* =====================================================
          01. QUICK SUMMARY
      ====================================================== */}

      <ArticleSection
        id="summary"
        eyebrow="ملخص الدليل"
        title="الفرق بين حساب Standard وحساب Raw Spread في سطور"
      >

        <QuickComparison />

        <ArticleList
          items={[
            "حساب Standard يعتمد عادة على سبريد يتضمن تكلفة الوسيط دون عمولة منفصلة على الفوركس.",
            "حساب Raw Spread يقدم عادة فروق أسعار أقل مقابل عمولة منفصلة.",
            "السبريد الصفري لا يعني أن التداول مجاني.",
            "حساب Raw Spread ليس بالضرورة أقل تكلفة في جميع الحالات.",
            "المقارنة الصحيحة تعتمد على السبريد الفعلي والعمولة وجودة التنفيذ.",
            "قد تختلف شروط الحساب الواحد حسب الدولة والمنصة والجهة التنظيمية.",
            "اختيار الحساب لا يلغي مخاطر التداول باستخدام الرافعة المالية.",
          ]}
        />

        <Note title="الخلاصة السريعة">

          إذا كان هدفك تبسيط طريقة احتساب الرسوم،
          فقد يكون الحساب القياسي مناسباً لذلك.
          أما إذا كنت تهتم بالتكلفة الدقيقة لكل صفقة،
          فمن المهم مقارنة حساب Raw Spread بعد
          إضافة العمولة، وليس الاعتماد على السبريد وحده.

        </Note>

      </ArticleSection>

      {/* =====================================================
          02. STANDARD ACCOUNT
      ====================================================== */}

      <ArticleSection
        id="standard-account"
        eyebrow="الحساب القياسي"
        title="ما هو حساب Standard في الفوركس؟"
      >

        <Paragraph>

          حساب Standard هو أحد أكثر أنواع حسابات
          التداول شيوعاً لدى شركات الفوركس وعقود الفروقات.
          ويعرف أيضاً باسم الحساب القياسي، ويتميز
          عادة ببساطة نموذج احتساب تكاليف تداول العملات.

        </Paragraph>

        <Paragraph>

          في هذا النوع من الحسابات، تكون تكلفة
          الوسيط على صفقات الفوركس مدمجة غالباً
          ضمن الفرق بين سعر الشراء وسعر البيع،
          والمعروف باسم السبريد.

          ولذلك قد لا تظهر عمولة تداول منفصلة
          عند فتح الصفقة أو إغلاقها.

        </Paragraph>

        <SubHeading>

          كيف يعمل الحساب القياسي؟

        </SubHeading>

        <DataTable
          headers={["العنصر", "مثال افتراضي"]}
          rows={[
            [
              "زوج العملات",
              <Value>EUR/USD</Value>,
            ],
            [
              "سعر البيع Bid",
              <Value>1.10000</Value>,
            ],
            [
              "سعر الشراء Ask",
              <Value>1.10012</Value>,
            ],
            [
              "السبريد",
              <Value>1.2 Pips</Value>,
            ],
            [
              "العمولة المنفصلة",
              <Value>$0</Value>,
            ],
            [
              "تكلفة عقد قياسي واحد",
              <Value>$12</Value>,
            ],
          ]}
          caption="مثال تعليمي لحساب بالدولار الأمريكي دون احتساب رسوم التبييت أو الانزلاق السعري."
        />

        <Paragraph>

          لا يعني عدم وجود عمولة منفصلة أن الوسيط
          لا يحصل على مقابل من تنفيذ الصفقة.
          فقد تكون تكلفة الخدمة مدرجة ضمن السبريد
          الذي يدفعه المتداول بصورة غير مباشرة.

        </Paragraph>

        <Paragraph>

          كما أن وصف الحساب بأنه Standard لا يعني
          أن جميع الوسطاء يقدمون شروطاً متطابقة.
          فقد تختلف الحدود الدنيا للإيداع والرافعة
          المالية والمنصات والأدوات المتاحة وفروق الأسعار.

        </Paragraph>

        <Paragraph>

          ويمكنك الاطلاع على قائمة
          {" "}

          <InternalLink href={LINKS.standard}>

            أفضل شركات التداول التي تقدم حساب Standard

          </InternalLink>

          {" "}
          لمقارنة الحسابات القياسية المتاحة لدى
          شركات التداول المختلفة.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          03. RAW SPREAD ACCOUNT
      ====================================================== */}

      <ArticleSection
        id="raw-spread-account"
        eyebrow="حساب السبريد الخام"
        title="ما هو حساب Raw Spread؟"
      >

        <Paragraph>

          حساب Raw Spread هو نوع من حسابات التداول
          يركز على تقديم فروق أسعار منخفضة، مع
          احتساب عمولة منفصلة على حجم التداول
          في العديد من الأدوات المالية.

        </Paragraph>

        <Paragraph>

          وقد يستخدم الوسطاء أسماء تجارية مختلفة
          لهذا النموذج، مثل Raw Spread أو Raw أو Razor.
          ولا يعني اختلاف الاسم بالضرورة اختلافاً
          جوهرياً في آلية التسعير، لكن شروط التنفيذ
          والعمولات قد تختلف بين هذه الحسابات.

        </Paragraph>

        <SubHeading>

          كيف يتم احتساب تكلفة حساب Raw Spread؟

        </SubHeading>

        <DataTable
          headers={["العنصر", "مثال افتراضي"]}
          rows={[
            [
              "زوج العملات",
              <Value>EUR/USD</Value>,
            ],
            [
              "سعر البيع Bid",
              <Value>1.10000</Value>,
            ],
            [
              "سعر الشراء Ask",
              <Value>1.10001</Value>,
            ],
            [
              "السبريد",
              <Value>0.1 Pip</Value>,
            ],
            [
              "عمولة فتح الصفقة",
              <Value>$3.50</Value>,
            ],
            [
              "عمولة إغلاق الصفقة",
              <Value>$3.50</Value>,
            ],
            [
              "إجمالي التكلفة المباشرة",
              <Value green>$8</Value>,
            ],
          ]}
          caption="مثال افتراضي لعقد قياسي واحد، وليس عرض أسعار خاصاً بإحدى الشركات."
        />

        <Paragraph>

          قد يصل السبريد في بعض حسابات Raw Spread
          إلى صفر نقطة خلال فترات معينة، لكن ذلك
          لا يعني بقاء السبريد صفراً طوال ساعات
          التداول أو على جميع الأدوات المالية.

        </Paragraph>

        <Paragraph>

          كما يمكن أن تختلف العمولة حسب منصة التداول
          وعملة الحساب ونوع الأداة المالية والجهة
          القانونية التي يقدم الوسيط خدماته من خلالها.

        </Paragraph>

        <Paragraph>

          ولمقارنة الحسابات التي تتبع هذا النموذج،
          يمكنك زيارة صفحة
          {" "}

          <InternalLink href={LINKS.rawSpread}>

            أفضل شركات التداول التي تقدم حساب Raw Spread

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          04. FULL ACCOUNT COMPARISON
      ====================================================== */}

      <ArticleSection
        id="comparison"
        eyebrow="مقارنة الحسابات"
        title="جدول مقارنة حساب Standard وحساب Raw Spread"
      >

        <Paragraph>

          يوضح الجدول التالي الاختلافات العامة بين
          نموذجَي الحسابات، مع الأخذ في الاعتبار
          أن هذه الخصائص ليست شروطاً موحدة لدى
          جميع شركات التداول.

        </Paragraph>

        <DataTable
          headers={[
            "عنصر المقارنة",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            [
              "نموذج التسعير",
              "السبريد غالباً",
              "السبريد والعمولة غالباً",
            ],
            [
              "فروق الأسعار",
              "أعلى عادة",
              "أقل عادة",
            ],
            [
              "عمولة الفوركس",
              "غالباً لا توجد",
              "غالباً توجد",
            ],
            [
              "بساطة احتساب التكلفة",
              "أبسط",
              "تتطلب جمع الرسوم",
            ],
            [
              "الحد الأدنى للإيداع",
              "حسب الوسيط",
              "حسب الوسيط",
            ],
            [
              "الرافعة المالية",
              "حسب شروط الحساب",
              "حسب شروط الحساب",
            ],
            [
              "التنفيذ",
              "حسب الوسيط",
              "حسب الوسيط",
            ],
            [
              "التداول الآلي",
              "قد يكون متاحاً",
              "قد يكون متاحاً",
            ],
            [
              "السكالبينج",
              "حسب الشروط والتكلفة",
              "حسب الشروط والتكلفة",
            ],
            [
              "التداول الإسلامي",
              "حسب توفر الخيار",
              "حسب توفر الخيار",
            ],
            [
              "رسوم التبييت",
              "حسب الأداة والوسيط",
              "حسب الأداة والوسيط",
            ],
            [
              "التكلفة الإجمالية",
              "تعتمد على السبريد والرسوم",
              "تعتمد على السبريد والعمولة والرسوم",
            ],
          ]}
          compact
          caption="مقارنة عامة لنماذج تسعير حسابات الفوركس. تختلف الشروط الفعلية حسب الشركة والكيان التنظيمي والأداة المتداولة."
        />

        <Paragraph>

          لا توجد قاعدة تضمن أن حساب Raw Spread
          أفضل من Standard أو العكس.
          وقد تختلف نتيجة المقارنة بصورة كبيرة
          حتى بين حسابات الشركة نفسها.

          ولذلك يوفر بروكر العرب قسماً متخصصاً
          في

          {" "}

          <InternalLink href={LINKS.compareAccounts}>

            مقارنة حسابات التداول

          </InternalLink>

          {" "}
          لمساعدة المتداول على دراسة شروط الحسابات
          بصورة أكثر تفصيلاً.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          05. SPREAD AND COMMISSION
      ====================================================== */}

      <ArticleSection
        id="spread-commission"
        eyebrow="فهم تكاليف التداول"
        title="ما الفرق بين السبريد والعمولة في حسابات التداول؟"
      >

        <SubHeading>

          أولاً: السبريد Spread

        </SubHeading>

        <Paragraph>

          السبريد هو الفرق بين السعر الذي يستطيع
          المتداول الشراء عنده والسعر الذي يستطيع
          البيع عنده في اللحظة نفسها.

          ويمثل إحدى التكاليف المباشرة لتنفيذ
          الصفقات في أسواق الفوركس وعقود الفروقات.

        </Paragraph>

        <div className="!my-6 grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-rose-100 bg-rose-50 p-4 text-center">

            <span className="text-[11px] font-black text-rose-700">
              سعر البيع — Bid
            </span>

            <div
              dir="ltr"
              className="mt-2 text-[23px] font-black text-rose-700 sm:text-[30px]"
            >
              1.10000
            </div>

          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">

            <span className="text-[11px] font-black text-emerald-700">
              سعر الشراء — Ask
            </span>

            <div
              dir="ltr"
              className="mt-2 text-[23px] font-black text-emerald-700 sm:text-[30px]"
            >
              1.10012
            </div>

          </div>

          <div className="col-span-2 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">

            <span className="text-[11px] font-bold text-slate-500">
              الفرق بين السعرين
            </span>

            <div
              dir="ltr"
              className="mt-2 text-[27px] font-black text-brand-600"
            >
              1.2 Pips
            </div>

          </div>

        </div>

        <SubHeading>

          ثانياً: عمولة التداول Commission

        </SubHeading>

        <Paragraph>

          العمولة هي رسم منفصل قد يفرضه الوسيط
          مقابل تنفيذ الصفقة، ويمكن أن تحتسب
          بناءً على حجم العقد أو القيمة الاسمية
          للصفقة أو عدد الوحدات المتداولة.

        </Paragraph>

        <Paragraph>

          ومن أكثر النقاط التي تسبب الالتباس
          لدى المتداولين طريقة الإعلان عن العمولة.
          فقد يعلن الوسيط عن عمولة قدرها 3.50 دولار
          لكل جانب من الصفقة، بينما تبلغ العمولة
          الكاملة 7 دولارات بعد احتساب الفتح والإغلاق.

        </Paragraph>

        <DataTable
          headers={["نوع العمولة", "مثال"]}
          rows={[
            [
              "عمولة كل جانب",
              <Value>$3.50</Value>,
            ],
            [
              "عمولة فتح الصفقة",
              <Value>$3.50</Value>,
            ],
            [
              "عمولة إغلاق الصفقة",
              <Value>$3.50</Value>,
            ],
            [
              "العمولة ذهاباً وإياباً",
              <Value>$7.00</Value>,
            ],
          ]}
          caption="مثال تعليمي على مفهوم Per Side وRound Turn."
        />

      </ArticleSection>

      {/* =====================================================
          06. TOTAL TRADING COST
      ====================================================== */}

      <ArticleSection
        id="trading-cost"
        eyebrow="التكلفة الإجمالية"
        title="كيف تحسب تكلفة التداول الفعلية في الحسابين؟"
      >

        <Paragraph>

          عند مقارنة حسابات التداول، يجب تحويل
          السبريد والعمولة إلى وحدة مالية واحدة.
          فلا يمكن تحديد الحساب الأقل تكلفة
          بمجرد مقارنة عدد نقاط السبريد.

        </Paragraph>

        <CostFormula />

        <SubHeading>

          كيفية تحويل السبريد إلى تكلفة بالدولار

        </SubHeading>

        <div className="!my-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 text-center">

          <div className="text-[14px] font-black leading-7 text-[#102747]">
            تكلفة السبريد = عدد نقاط السبريد × قيمة النقطة
          </div>

          <div
            dir="ltr"
            className="mt-3 text-[18px] font-black text-brand-600"
          >
            1.2 × $10 = $12
          </div>

        </div>

        <Paragraph>

          في زوج EUR/USD، تبلغ قيمة النقطة الواحدة
          10 دولارات عند تداول عقد قياسي حجمه
          100 ألف يورو في حساب مقوم بالدولار الأمريكي.

          أما عند تداول عقود أصغر، فتتناسب قيمة
          النقطة عادة مع حجم العقد.

        </Paragraph>

        <DataTable
          headers={[
            "حجم العقد",
            "قيمة النقطة",
          ]}
          rows={[
            [
              <Value>1.00 Lot</Value>,
              <Value>$10.00</Value>,
            ],
            [
              <Value>0.50 Lot</Value>,
              <Value>$5.00</Value>,
            ],
            [
              <Value>0.10 Lot</Value>,
              <Value>$1.00</Value>,
            ],
            [
              <Value>0.01 Lot</Value>,
              <Value>$0.10</Value>,
            ],
          ]}
          caption="القيم الخاصة بزوج EUR/USD وحساب بالدولار الأمريكي، وفق حجم العقد القياسي المعتاد."
        />

        <Paragraph>

          وتختلف قيمة النقطة في بعض أزواج العملات
          الأخرى وفق عملة التسعير وسعر الصرف
          وعملة الحساب.

          ويمكن استخدام

          {" "}

          <InternalLink href={LINKS.pipCalculator}>

            حاسبة قيمة النقطة

          </InternalLink>

          {" "}
          لمعرفة القيمة المالية المناسبة لحجم العقد
          وزوج العملات الذي يرغب المتداول في تداوله.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          07. PRACTICAL COST EXAMPLES
      ====================================================== */}

      <ArticleSection
        id="cost-examples"
        eyebrow="أمثلة عملية"
        title="مقارنة تكاليف التداول بالدولار بين Standard وRaw Spread"
      >

        <Paragraph>

          لنفترض أن متداولاً يريد تنفيذ صفقة على
          زوج اليورو مقابل الدولار بحجم عقد قياسي واحد.
          ونفترض أن قيمة النقطة 10 دولارات، وأن
          فروق الأسعار والعمولات كما يلي.

        </Paragraph>

        <CostExampleCards />

        <Paragraph>

          في هذا المثال، تبلغ تكلفة الحساب القياسي
          12 دولاراً، بينما تبلغ تكلفة حساب Raw Spread
          ثمانية دولارات بعد إضافة العمولة.

          ويبلغ الفرق أربعة دولارات لكل صفقة
          مكتملة وفق الافتراضات المستخدمة.

        </Paragraph>

        <CostComparisonChart />

        <SubHeading>

          مقارنة التكلفة حسب حجم العقد

        </SubHeading>

        <DataTable
          headers={[
            "حجم العقد",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            [
              <Value>1.00 Lot</Value>,
              <Value>$12.00</Value>,
              <Value>$8.00</Value>,
            ],
            [
              <Value>0.50 Lot</Value>,
              <Value>$6.00</Value>,
              <Value>$4.00</Value>,
            ],
            [
              <Value>0.10 Lot</Value>,
              <Value>$1.20</Value>,
              <Value>$0.80</Value>,
            ],
            [
              <Value>0.01 Lot</Value>,
              <Value>$0.12</Value>,
              <Value>$0.08</Value>,
            ],
          ]}
          compact
          caption="يفترض المثال تناسب العمولة خطياً مع حجم العقد وعدم وجود حد أدنى للعمولة أو رسوم إضافية."
        />

        <Note title="هذه الأرقام ليست أسعاراً فعلية للوسطاء">

          جميع الأرقام الواردة في الأمثلة الحسابية
          افتراضية لأغراض الشرح. وقد تكون تكلفة
          حساب Standard أقل من Raw Spread عند
          اختلاف السبريد أو العمولة أو ظروف التنفيذ.

        </Note>

      </ArticleSection>

      {/* =====================================================
          08. BREAK EVEN
      ====================================================== */}

      <ArticleSection
        id="break-even"
        eyebrow="نقطة التعادل"
        title="متى يكون حساب Raw Spread أقل تكلفة من Standard؟"
      >

        <Paragraph>

          من الطرق العملية للمقارنة بين الحسابين
          تحويل عمولة Raw Spread إلى ما يعادلها
          من نقاط السبريد.

          ويتيح ذلك معرفة مقدار الانخفاض المطلوب
          في السبريد حتى يعوض العمولة الإضافية.

        </Paragraph>

        <div className="!my-6 rounded-[15px] border border-blue-100 bg-[#edf4fc] p-4 text-center sm:p-6">

          <div className="text-[13px] font-black leading-7 text-[#102747]">
            العمولة المكافئة بالنقاط =
            العمولة الكاملة ÷ قيمة النقطة
          </div>

          <div
            dir="ltr"
            className="my-4 text-[26px] font-black text-brand-600 sm:text-[34px]"
          >
            $7 ÷ $10 = 0.7
          </div>

          <div className="text-[12px] font-bold text-slate-500">
            نقطة واحدة جزئية — 0.7 Pip
          </div>

        </div>

        <Paragraph>

          إذا كانت عمولة الحساب تعادل 0.7 نقطة،
          وكان السبريد الفعلي في Raw Spread يبلغ
          0.1 نقطة، فإن التكلفة المكافئة
          تبلغ 0.8 نقطة.

          فإذا كان متوسط السبريد في الحساب القياسي
          أعلى من 0.8 نقطة، يكون Raw Spread أقل
          تكلفة مباشرة وفق هذه الافتراضات.

        </Paragraph>

        <DataTable
          headers={[
            "Standard",
            "Raw Spread شامل العمولة",
            "الأقل تكلفة",
          ]}
          rows={[
            [
              <Value>0.6 Pip</Value>,
              <Value>0.8 Pip</Value>,
              "Standard",
            ],
            [
              <Value>0.8 Pip</Value>,
              <Value>0.8 Pip</Value>,
              "متساويان",
            ],
            [
              <Value>1.0 Pip</Value>,
              <Value>0.8 Pip</Value>,
              "Raw Spread",
            ],
            [
              <Value>1.2 Pips</Value>,
              <Value>0.8 Pip</Value>,
              "Raw Spread",
            ],
          ]}
          compact
          caption="مقارنة افتراضية لا تتضمن الانزلاق السعري أو رسوم التبييت."
        />

        <Paragraph>

          وتعد هذه الطريقة أكثر دقة من الاعتماد
          على أقل سبريد معلن، لأنها تأخذ في
          الاعتبار تكلفة العمولة بصورة مباشرة.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          09. STANDARD PROS AND CONS
      ====================================================== */}

      <ArticleSection
        id="standard-pros-cons"
        eyebrow="مزايا وعيوب"
        title="مزايا وعيوب حساب Standard"
      >

        <Paragraph>

          يتميز الحساب القياسي ببساطة نموذج التسعير،
          لكنه قد لا يكون الأقل تكلفة في جميع
          استراتيجيات التداول، خصوصاً عندما يتكرر
          تنفيذ الصفقات بصورة كبيرة.

        </Paragraph>

        <ProsCons
          pros={[
            "سهولة فهم نموذج التسعير واحتساب التكلفة.",
            "عدم وجود عمولة منفصلة على تداول الفوركس في كثير من الحسابات القياسية.",
            "توفر الحساب لدى عدد كبير من الوسطاء.",
            "قد يكون مناسباً للمتداولين ذوي النشاط المحدود.",
            "قد يوفر شروط إيداع أولي مرنة حسب الوسيط.",
          ]}
          cons={[
            "قد يكون السبريد أعلى من الحسابات ذات التسعير الخام.",
            "قد تتراكم التكلفة عند تنفيذ عدد كبير من الصفقات.",
            "قد يكون أقل ملاءمة لبعض استراتيجيات الأهداف السعرية الصغيرة.",
            "صعوبة معرفة مقدار هامش التسعير المضاف ضمن السبريد.",
            "إمكانية اتساع السبريد خلال الأخبار وفترات انخفاض السيولة.",
          ]}
        />

      </ArticleSection>

      {/* =====================================================
          10. RAW SPREAD PROS AND CONS
      ====================================================== */}

      <ArticleSection
        id="raw-pros-cons"
        eyebrow="مزايا وعيوب"
        title="مزايا وعيوب حساب Raw Spread"
      >

        <Paragraph>

          يتيح حساب Raw Spread نموذجاً مختلفاً
          لاحتساب تكاليف التداول، ويساعد على
          فصل فروق الأسعار عن العمولة في الأدوات
          التي تخضع لهذا النموذج.

        </Paragraph>

        <ProsCons
          pros={[
            "فروق أسعار منخفضة عادة على أدوات الفوركس الرئيسية.",
            "إمكانية معرفة العمولة بصورة منفصلة عن السبريد.",
            "قد يوفر تكلفة إجمالية أقل في بعض استراتيجيات التداول النشط.",
            "يسهل مقارنة التكلفة المباشرة عند توفر بيانات السبريد والعمولة.",
            "قد يكون مناسباً لبعض استراتيجيات السكالبينج والتداول الآلي.",
          ]}
          cons={[
            "وجود عمولة منفصلة على حجم التداول.",
            "الحاجة إلى احتساب التكلفة الإجمالية بدلاً من السبريد وحده.",
            "قد يتطلب إيداعاً أولياً أعلى لدى بعض الوسطاء.",
            "لا يضمن بقاء السبريد منخفضاً خلال جميع ظروف السوق.",
            "قد يكون أعلى تكلفة من الحساب القياسي في بعض الحالات.",
          ]}
        />

        <Paragraph>

          ويمكنك مقارنة الوسطاء الذين يقدمون
          فروق أسعار منخفضة من خلال صفحة

          {" "}

          <InternalLink href={LINKS.lowestSpread}>

            أفضل شركات التداول بأقل سبريد

          </InternalLink>،

          {" "}
          مع ضرورة مراجعة طريقة احتساب العمولات
          لكل حساب قبل إجراء المقارنة النهائية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          11. BEGINNER TRADERS
      ====================================================== */}

      <ArticleSection
        id="beginners"
        eyebrow="المتداولون المبتدئون"
        title="أيهما أفضل للمبتدئين: Standard أم Raw Spread؟"
      >

        <Paragraph>

          بالنسبة للمتداول الذي يبدأ في تعلم الفوركس،
          قد يكون الحساب القياسي أسهل من ناحية
          فهم طريقة احتساب رسوم التداول.

          كما أن بعض الحسابات القياسية توفر
          متطلبات إيداع أولي منخفضة أو مرنة.

        </Paragraph>

        <Paragraph>

          ومع ذلك، ينبغي ألا يكون نوع الحساب هو
          العامل الرئيسي في قرار بدء التداول.
          فمن المهم تعلم إدارة المخاطر وفهم
          الرافعة المالية وحجم العقد وآلية
          تنفيذ أوامر وقف الخسارة.

        </Paragraph>

        <ArticleList
          items={[
            "ابدأ بفهم آلية التداول من خلال حساب تجريبي.",
            "تعرف على قيمة النقطة وحجم العقد قبل فتح الصفقات.",
            "تحقق من متطلبات الإيداع وشروط السحب.",
            "قارن التكلفة الإجمالية وليس أقل سبريد معلن فقط.",
            "تحقق من الجهة القانونية والتنظيمية للوسيط.",
            "لا تستخدم رافعة مالية مرتفعة لمجرد توفرها في الحساب.",
          ]}
        />

        <TradingToolsCTA />

      </ArticleSection>

      {/* =====================================================
          12. SCALPING AND DAY TRADING
      ====================================================== */}

      <ArticleSection
        id="scalping"
        eyebrow="استراتيجيات التداول"
        title="أفضل حساب للسكالبينج والتداول اليومي والتداول الآلي"
      >

        <Paragraph>

          تعتمد بعض استراتيجيات السكالبينج على
          الاستفادة من تحركات سعرية محدودة،
          ولهذا قد يكون لتكلفة التداول أثر كبير
          على النتيجة النهائية للاستراتيجية.

        </Paragraph>

        <Paragraph>

          وعندما تستهدف الاستراتيجية عدداً صغيراً
          من النقاط في كل صفقة، فإن ارتفاع
          السبريد أو العمولة أو الانزلاق السعري
          قد يقلل العائد الصافي بصورة ملحوظة.

        </Paragraph>

        <SubHeading>

          مثال على تأثير التكلفة في صفقة سكالبينج

        </SubHeading>

        <DataTable
          headers={[
            "العنصر",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            [
              "الهدف الإجمالي المفترض قبل الرسوم",
              <Value>5 Pips</Value>,
              <Value>5 Pips</Value>,
            ],
            [
              "التكلفة المكافئة",
              <Value>1.2 Pips</Value>,
              <Value>0.8 Pip</Value>,
            ],
            [
              "العائد بعد التكلفة",
              <Value>3.8 Pips</Value>,
              <Value>4.2 Pips</Value>,
            ],
            [
              "نسبة التكلفة إلى الهدف",
              <Value>24%</Value>,
              <Value>16%</Value>,
            ],
          ]}
          compact
          caption="مثال حسابي يفترض تحقق حركة سعرية قدرها خمس نقاط قبل جميع تكاليف الصفقة. لا يمثل نتائج استراتيجية مختبرة."
        />

        <Paragraph>

          وقد يكون Raw Spread أقل تكلفة لبعض
          استراتيجيات التداول اليومي أو الآلي،
          إلا أن هذا يعتمد أيضاً على سرعة التنفيذ
          والانزلاق السعري وسياسة الوسيط تجاه
          التداول الآلي والسكالبينج.

        </Paragraph>

        <Paragraph>

          لذلك ينبغي اختبار الاستراتيجية وفق
          شروط الحساب الفعلية، مع الاطلاع على

          {" "}

          <InternalLink href={LINKS.strategies}>

            استراتيجيات التداول وإدارة المخاطر

          </InternalLink>

          {" "}
          قبل الاعتماد على أي نموذج تداول.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          13. GOLD TRADING
      ====================================================== */}

      <ArticleSection
        id="gold-trading"
        eyebrow="تداول الذهب"
        title="أيهما أفضل لتداول الذهب: Standard أم Raw Spread؟"
      >

        <Paragraph>

          يعد الذهب من الأدوات المالية التي قد
          تشهد تغيرات واضحة في فروق الأسعار،
          خصوصاً عند صدور البيانات الاقتصادية
          الأمريكية وقرارات أسعار الفائدة.

        </Paragraph>

        <Paragraph>

          وعند اختيار حساب لتداول الذهب، لا
          تكفي مقارنة سبريد أزواج العملات الرئيسية،
          لأن شروط تداول XAU/USD قد تختلف عن
          شروط تداول الفوركس في الحساب نفسه.

        </Paragraph>

        <SubHeading>

          مثال افتراضي على تكلفة تداول الذهب

        </SubHeading>

        <Paragraph>

          لنفترض أن حجم عقد الذهب القياسي لدى
          الوسيط يبلغ 100 أونصة، وأن المتداول
          يريد تنفيذ صفقة بحجم عقد واحد.

        </Paragraph>

        <DataTable
          headers={[
            "العنصر",
            "Standard",
            "Raw Spread",
          ]}
          rows={[
            [
              "حجم العقد",
              "100 أونصة",
              "100 أونصة",
            ],
            [
              "فرق السعر للأونصة",
              <Value>$0.30</Value>,
              <Value>$0.10</Value>,
            ],
            [
              "تكلفة السبريد",
              <Value>$30</Value>,
              <Value>$10</Value>,
            ],
            [
              "العمولة الكاملة",
              <Value>$0</Value>,
              <Value>$7</Value>,
            ],
            [
              "التكلفة المباشرة",
              <Value>$30</Value>,
              <Value green>$17</Value>,
            ],
          ]}
          compact
          caption="مثال افتراضي بالدولار. قد تختلف أحجام العقود وطريقة احتساب عمولات الذهب بين الوسطاء والمنصات."
        />

        <Paragraph>

          وتوضح المقارنة أن انخفاض السبريد
          قد يعوض العمولة في بعض الحالات.
          لكن ينبغي الاعتماد على مواصفات
          عقد الذهب الفعلية، وليس افتراض
          أن شروط الفوركس تطبق عليه تلقائياً.

        </Paragraph>

        <Paragraph>

          ويمكن للمهتمين بالذهب الاطلاع على

          {" "}

          <InternalLink href={LINKS.goldBeginners}>

            دليل كيفية تداول الذهب للمبتدئين

          </InternalLink>

          {" "}
          وكذلك دراسة

          {" "}

          <InternalLink href={LINKS.goldHours}>

            أفضل أوقات تداول الذهب خلال اليوم

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          14. FEATURED BROKERS
      ====================================================== */}

      <ArticleSection
        id="brokers"
        eyebrow="حسابات شركات التداول"
        title="شركات تداول تقدم حساب Standard وحساب Raw Spread"
      >

        <Paragraph>

          تقدم مجموعة من شركات الفوركس أكثر من
          نموذج لتسعير الحسابات، ما يتيح للمتداول
          اختيار طريقة احتساب التكاليف التي تناسب
          احتياجاته بعد مقارنة الشروط.

        </Paragraph>

        <Paragraph>

          وفيما يلي ثلاثة أمثلة لشركات توفر
          حساباً قياسياً إلى جانب حساب يعتمد على
          السبريد الخام والعمولة في الفوركس.

        </Paragraph>

        <BrokerShowcase
          brokers={brokers}
          title="شركات توفر الحسابات القياسية وحسابات السبريد الخام"
        />

        <DataTable
          headers={[
            "شركة التداول",
            "الحساب القياسي",
            "الحساب منخفض السبريد",
          ]}
          rows={[
            [
              <InternalLink href="/brokers/exness">
                Exness
              </InternalLink>,
              "Standard",
              "Raw Spread",
            ],
            [
              <InternalLink href="/brokers/pepperstone">
                Pepperstone
              </InternalLink>,
              "Standard",
              "Razor",
            ],
            [
              <InternalLink href="/brokers/icmarkets">
                IC Markets
              </InternalLink>,
              "Standard",
              "Raw Spread",
            ],
          ]}
          compact
          caption="أسماء الحسابات وفق التسميات التجارية للشركات. قد يختلف توفر الحسابات باختلاف بلد الإقامة والكيان التنظيمي."
        />

        <SubHeading>

          حسابات Exness

        </SubHeading>

        <Paragraph>

          تقدم Exness حساب Standard ضمن الحسابات
          القياسية، وحساب Raw Spread ضمن الحسابات
          الاحترافية، إلى جانب أنواع حسابات أخرى.

          ويختلف نموذج احتساب تكلفة الفوركس بين
          الحساب القياسي وحساب السبريد الخام.

          ويمكن مراجعة

          {" "}

          <InternalLink href="/brokers/exness">

            تقييم شركة Exness

          </InternalLink>

          {" "}
          للتعرف على الشركة والحسابات المتاحة.

        </Paragraph>

        <SubHeading>

          حسابات Pepperstone

        </SubHeading>

        <Paragraph>

          تستخدم Pepperstone اسم Razor لحساب
          التسعير الخام في الفوركس، وتوفر
          أيضاً حساب Standard الذي تعتمد
          تكلفة الفوركس فيه عادة على السبريد.

          وقد تختلف طريقة احتساب العمولة
          بين منصات التداول والأدوات المالية.

          ويمكن الاطلاع على

          {" "}

          <InternalLink href="/brokers/pepperstone">

            تقييم شركة Pepperstone

          </InternalLink>.

        </Paragraph>

        <SubHeading>

          حسابات IC Markets

        </SubHeading>

        <Paragraph>

          توفر IC Markets حسابات Standard
          وRaw Spread، مع اختلاف بعض تفاصيل
          التسعير والعمولات وفق الحساب والمنصة
          والكيان الذي يقدم الخدمة.

          ويمكن مراجعة

          {" "}

          <InternalLink href="/brokers/icmarkets">

            تقييم شركة IC Markets

          </InternalLink>

          {" "}
          ودراسة شروط الحسابات المتاحة لديها.

        </Paragraph>

        <Note title="مقارنة أنواع الحسابات وليست ترتيباً للوسطاء">

          إدراج هذه الشركات في المقالة لا يعني
          أنها الأقل تكلفة دائماً أو أنها مناسبة
          لجميع المتداولين. الهدف هو توضيح
          الاختلاف بين نماذج تسعير الحسابات.

        </Note>

        <AccountComparisonCTA />

      </ArticleSection>

      {/* =====================================================
          15. LIQUIDITY AND NEWS
      ====================================================== */}

      <ArticleSection
        id="liquidity-news"
        eyebrow="ظروف السوق"
        title="تأثير السيولة والأخبار الاقتصادية على السبريد"
      >

        <Paragraph>

          لا يبقى السبريد ثابتاً في معظم حسابات
          التداول ذات التسعير المتغير.

          فقد تضيق فروق الأسعار عندما تتوفر
          عروض شراء وبيع متقاربة، وقد تتسع
          عندما تنخفض السيولة أو ترتفع
          التقلبات السعرية.

        </Paragraph>

        <DataTable
          headers={[
            "ظروف السوق",
            "التأثير المحتمل على السبريد",
          ]}
          rows={[
            [
              "فترات السيولة المرتفعة",
              "قد يضيق السبريد",
            ],
            [
              "انخفاض السيولة",
              "قد يتسع السبريد",
            ],
            [
              "صدور بيانات التضخم",
              "تقلبات واتساع محتمل",
            ],
            [
              "قرارات أسعار الفائدة",
              "تغيرات سريعة في الأسعار",
            ],
            [
              "افتتاح الأسبوع",
              "قد تظهر فجوات وفروق أسعار أوسع",
            ],
            [
              "فترات التبييت اليومية",
              "قد تنخفض السيولة وتتسع الفروق",
            ],
          ]}
        />

        <Paragraph>

          وقد تتغير ظروف التنفيذ خلال جلسات
          التداول العالمية، وخاصة عند انتقال
          النشاط بين المراكز المالية.

          ويمكن معرفة المزيد من خلال دليل

          {" "}

          <InternalLink href={LINKS.forexHours}>

            متى يفتح ويغلق سوق الفوركس؟

          </InternalLink>

          {" "}
          أو استخدام

          {" "}

          <InternalLink href={LINKS.marketHours}>

            أداة ساعات تداول الأسواق المالية

          </InternalLink>.

        </Paragraph>

        <Paragraph>

          ومن الأحداث التي تستحق الانتباه أيضاً
          بيانات التضخم الأمريكية وقرارات
          الاحتياطي الفيدرالي، والتي تناولناها
          في دراستي

          {" "}

          <InternalLink href={LINKS.goldInflation}>

            تأثير التضخم الأمريكي على الذهب

          </InternalLink>

          {" "}
          و

          <InternalLink href={LINKS.goldFed}>

            كيفية تفاعل الذهب مع قرارات الفيدرالي

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          16. EXECUTION AND SLIPPAGE
      ====================================================== */}

      <ArticleSection
        id="execution"
        eyebrow="جودة تنفيذ الأوامر"
        title="هل يضمن حساب Raw Spread تنفيذ الصفقات بصورة أفضل؟"
      >

        <Paragraph>

          يشير اسم Raw Spread إلى نموذج
          تسعير الحساب، لكنه لا يضمن بمفرده
          سرعة تنفيذ أعلى أو انزلاقاً سعرياً أقل.

          وتتأثر جودة تنفيذ الصفقة بعوامل متعددة،
          من بينها ظروف السوق والبنية التقنية
          للوسيط ونوع الأمر وحجم الصفقة.

        </Paragraph>

        <SubHeading>

          ما هو الانزلاق السعري؟

        </SubHeading>

        <Paragraph>

          الانزلاق السعري هو الفرق بين السعر
          المتوقع لتنفيذ الأمر والسعر الذي
          تم التنفيذ عنده فعلياً.

          وقد يكون الانزلاق في صالح المتداول
          أو ضده حسب حركة السعر وظروف التنفيذ.

        </Paragraph>

        <DataTable
          headers={["العنصر", "مثال افتراضي"]}
          rows={[
            [
              "سعر الشراء المتوقع",
              <Value>1.10000</Value>,
            ],
            [
              "سعر التنفيذ الفعلي",
              <Value>1.10005</Value>,
            ],
            [
              "الانزلاق غير الملائم",
              <Value>0.5 Pip</Value>,
            ],
            [
              "الأثر لعقد قياسي على EUR/USD",
              <Value>$5</Value>,
            ],
          ]}
        />

        <Paragraph>

          يوضح هذا المثال كيف يمكن أن يؤدي
          الانزلاق السعري إلى زيادة التكلفة
          الفعلية بصورة تتجاوز الفرق بين
          السبريد المعلن في الحسابين.

        </Paragraph>

        <Note title="السبريد المنخفض لا يكفي وحده">

          ينبغي تقييم جودة تنفيذ الأوامر
          والتكاليف الكاملة وسياسات التداول
          إلى جانب السبريد والعمولة، خصوصاً
          عند استخدام استراتيجيات حساسة للسعر.

        </Note>

      </ArticleSection>

      {/* =====================================================
          17. COMMON MISTAKES
      ====================================================== */}

      <ArticleSection
        id="common-mistakes"
        eyebrow="أخطاء المتداولين"
        title="أخطاء شائعة عند اختيار حساب Standard أو Raw Spread"
      >

        <div className="!my-6 space-y-3">

          {[
            {
              title: "الاعتماد على السبريد الذي يبدأ من صفر",
              text:
                "الحد الأدنى المعلن لا يمثل بالضرورة متوسط السبريد خلال ساعات التداول.",
            },
            {
              title: "نسيان عمولة إغلاق الصفقة",
              text:
                "قد تكون العمولة المعلنة خاصة بجانب واحد فقط، ولذلك ينبغي احتساب العمولة الكاملة.",
            },
            {
              title: "مقارنة حسابين على أدوات مختلفة",
              text:
                "يجب مقارنة تكلفة الأداة نفسها وحجم العقد نفسه وفي ظروف سوق متقاربة.",
            },
            {
              title: "تجاهل الانزلاق السعري",
              text:
                "قد يؤدي اختلاف سعر التنفيذ إلى تغيير نتيجة المقارنة بصورة كبيرة.",
            },
            {
              title: "افتراض أن Raw Spread يعني ECN",
              text:
                "الاسم التجاري للحساب لا يثبت وحده نموذج تنفيذ الأوامر أو طريقة توجيهها.",
            },
            {
              title: "عدم مراجعة رسوم التبييت",
              text:
                "قد تصبح تكاليف الاحتفاظ بالصفقات أكثر أهمية من السبريد لدى بعض المتداولين.",
            },
            {
              title: "تجاهل الترخيص المالي",
              text:
                "يجب التحقق من الجهة القانونية المنظمة للحساب وعدم اختيار الوسيط بناءً على الرسوم وحدها.",
            },
          ].map((item, index) => (

            <div
              key={item.title}
              className="flex items-start gap-3 rounded-[12px] border border-slate-200 bg-[#f8fafc] p-4"
            >

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fd] text-[11px] font-black text-brand-600">

                {String(index + 1).padStart(2, "0")}

              </span>

              <div>

                <h3 className="text-[14px] font-black leading-7 text-[#102747]">
                  {item.title}
                </h3>

                <p className="mt-1 text-[12px] leading-7 text-slate-600">
                  {item.text}
                </p>

              </div>

            </div>

          ))}

        </div>

        <Paragraph>

          ومن المهم الحذر من العروض التي تستخدم
          عبارات مثل التداول المجاني أو الأرباح
          المضمونة أو انعدام المخاطر.

          ويمكن الاطلاع على دليل

          {" "}

          <InternalLink href={LINKS.scamBrokers}>

            كيفية كشف شركات التداول النصابة

          </InternalLink>

          {" "}
          لمعرفة أبرز العلامات التحذيرية قبل
          فتح الحساب أو إيداع الأموال.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          18. CHOOSE AN ACCOUNT
      ====================================================== */}

      <ArticleSection
        id="choose-account"
        eyebrow="دليل الاختيار"
        title="كيف تختار حساب التداول المناسب لاستراتيجيتك؟"
      >

        <Paragraph>

          يعتمد اختيار نوع الحساب على احتياجات
          المتداول وطبيعة الصفقات والأدوات التي
          يتداولها، وليس على تسمية الحساب وحدها.

        </Paragraph>

        <DataTable
          headers={[
            "أسلوب التداول",
            "ما ينبغي مقارنته",
          ]}
          rows={[
            [
              "المتداول المبتدئ",
              "بساطة التكلفة ومتطلبات الإيداع والمخاطر",
            ],
            [
              "السكالبينج",
              "التكلفة الكاملة والانزلاق السعري والتنفيذ",
            ],
            [
              "التداول اليومي",
              "متوسط السبريد والعمولة وعدد الصفقات",
            ],
            [
              "التداول طويل الأجل",
              "رسوم التبييت وتكاليف الاحتفاظ",
            ],
            [
              "التداول الآلي",
              "التكلفة الفعلية وشروط تشغيل البرامج",
            ],
            [
              "تداول الذهب",
              "مواصفات العقد والسبريد والعمولات",
            ],
          ]}
        />

        <SubHeading>

          خطوات عملية قبل فتح الحساب

        </SubHeading>

        <ArticleList
          items={[
            "حدد الأدوات المالية التي تتداولها بصورة متكررة.",
            "تعرف على متوسط حجم العقد المستخدم.",
            "احسب متوسط عدد الصفقات المكتملة خلال الشهر.",
            "قارن السبريد الفعلي في فترات تداول متقاربة.",
            "أضف عمولة الفتح والإغلاق وأي رسوم إضافية.",
            "راجع رسوم التبييت إذا كنت تحتفظ بالصفقات.",
            "تحقق من سياسات التنفيذ والقيود المحتملة على الاستراتيجيات.",
            "راجع الترخيص المالي والكيان الذي سيفتح الحساب لديه.",
          ]}
        />

        <Paragraph>

          وتتيح لك منصة بروكر العرب الانتقال إلى

          {" "}

          <InternalLink href={LINKS.compareAccounts}>

            مقارنة حسابات التداول

          </InternalLink>

          {" "}
          أو

          {" "}

          <InternalLink href={LINKS.compare}>

            مقارنة شركات التداول

          </InternalLink>

          {" "}
          لدراسة عناصر أخرى إلى جانب
          التكلفة، مثل التراخيص والمنصات
          والأدوات المالية وشروط الحساب.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          19. COUNTRIES
      ====================================================== */}

      <ArticleSection
        id="countries"
        eyebrow="التداول حسب الدولة"
        title="اختيار حساب Standard أو Raw Spread في الدول العربية"
      >

        <Paragraph>

          قد تختلف أنواع الحسابات المتاحة لدى
          شركة التداول نفسها وفق بلد إقامة
          العميل والكيان القانوني الذي يقدم
          له الخدمات.

          كما قد تختلف متطلبات فتح الحساب
          والرافعة المالية ووسائل الإيداع
          والسحب والحد الأدنى للإيداع.

        </Paragraph>

        <Paragraph>

          ولذلك ينبغي للمتداول التأكد من أن
          شروط الحساب التي يعتمد عليها في
          المقارنة تخص الجهة التي سيفتح
          حسابه لديها فعلياً.

        </Paragraph>

        <CountryLinks />

        <Paragraph>

          ويمكن للمتداولين في السعودية والكويت
          الاطلاع على أدلة

          {" "}

          <InternalLink href={LINKS.saudiAccount}>

            كيفية فتح حساب فوركس في السعودية

          </InternalLink>

          {" "}
          و

          {" "}

          <InternalLink href={LINKS.kuwaitAccount}>

            كيفية فتح حساب فوركس في الكويت

          </InternalLink>

          {" "}
          لمعرفة الاعتبارات الأساسية عند
          اختيار شركة التداول.

        </Paragraph>

        <Note title="تحقق من الترخيص المالي قبل الإيداع">

          استخدم

          {" "}

          <InternalLink href={LINKS.licenses}>

            أداة البحث عن تراخيص شركات التداول

          </InternalLink>

          {" "}
          للتعرف على الجهة التنظيمية، ثم تحقق
          من حالة الترخيص واسم الكيان القانوني
          مباشرة عبر السجل الرسمي للجهة الرقابية.

        </Note>

      </ArticleSection>

      {/* =====================================================
          20. CONCLUSION
      ====================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة بروكر العرب"
        title="الخلاصة: Standard أم Raw Spread؟"
      >

        <Paragraph>

          يكمن الفرق الأساسي بين حساب Standard
          وحساب Raw Spread في طريقة احتساب
          تكاليف تداول الفوركس.

          فالحساب القياسي يعتمد غالباً على
          تكلفة مدمجة ضمن السبريد، بينما
          يجمع حساب Raw Spread عادة بين
          فروق أسعار أقل وعمولة منفصلة.

        </Paragraph>

        <Paragraph>

          وقد يكون الحساب القياسي أبسط
          للمتداولين الذين يفضلون نموذج
          تسعير مباشر، في حين قد يوفر
          Raw Spread تكلفة أقل لبعض
          استراتيجيات التداول النشط.

          إلا أن انخفاض السبريد لا يضمن
          انخفاض التكلفة الكاملة أو تحسين
          نتائج التداول.

        </Paragraph>

        <div className="!my-6 rounded-[16px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-5">

          <h3 className="mb-3 text-[16px] font-black text-[#102747]">
            أهم ما ينبغي تذكره
          </h3>

          <ArticleList
            items={[
              "لا يوجد نوع حساب أفضل لجميع المتداولين.",
              "احسب تكلفة السبريد والعمولة معاً.",
              "استخدم متوسط السبريد بدلاً من الحد الأدنى المعلن.",
              "تحقق من طريقة احتساب عمولة فتح الصفقة وإغلاقها.",
              "ضع الانزلاق السعري ورسوم التبييت ضمن المقارنة.",
              "قارن شروط الأداة التي تتداولها فعلياً.",
              "لا تجعل تكلفة التداول بديلاً عن التحقق من الترخيص وإدارة المخاطر.",
            ]}
          />

        </div>

        <SubHeading>

          مقالات وأدلة مرتبطة بحسابات التداول

        </SubHeading>

        <RelatedArticleLinks />

      </ArticleSection>

      {/* =====================================================
          21. FAQ
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="الأسئلة الشائعة"
        title="الأسئلة الشائعة حول حساب Standard وحساب Raw Spread"
      >

        <Paragraph>

          فيما يلي إجابات عن أبرز الأسئلة
          المتعلقة بالفرق بين الحساب القياسي
          وحساب السبريد الخام وطرق احتساب
          تكاليف التداول.

        </Paragraph>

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
          22. METHODOLOGY AND SOURCES
      ====================================================== */}

      <ArticleSection
        id="methodology"
        eyebrow="الشفافية والمصادر"
        title="منهجية إعداد الدليل والمصادر الرسمية"
      >

        <Paragraph>

          أعد فريق بروكر العرب هذا الدليل
          بهدف شرح الاختلافات الأساسية بين
          نماذج تسعير حسابات التداول وتوضيح
          كيفية مقارنة التكاليف بطريقة
          مالية قابلة للفهم والحساب.

        </Paragraph>

        <ArticleList
          items={[
            "مراجعة الوصف الرسمي للحسابات القياسية وحسابات السبريد الخام لدى الشركات المذكورة.",
            "استخدام أمثلة حسابية افتراضية لتوضيح أثر السبريد والعمولات.",
            "احتساب العمولة الكاملة للصفقة ذهاباً وإياباً.",
            "اعتماد عقد قياسي بحجم 100 ألف وحدة في أمثلة EUR/USD.",
            "توضيح الافتراضات الخاصة بأحجام عقود الذهب.",
            "عدم تقديم الأمثلة على أنها متوسطات سبريد فعلية أو نتائج تداول مختبرة.",
            "الفصل بين تقييم تكلفة الحساب وتقييم سلامة الوسيط وجودة التنفيذ.",
          ]}
        />

        <SubHeading>

          المصادر والمراجع الرسمية

        </SubHeading>

        <ArticleSources />

        <div className="!mt-7 rounded-[13px] border border-amber-100 bg-amber-50/60 p-4 sm:p-5">

          <p className="text-[12px] leading-7 text-slate-600 sm:text-[13px]">

            <strong className="text-[#102747]">
              إخلاء المسؤولية:
            </strong>

            {" "}

            أعد هذا التقرير لأغراض تعليمية
            ومعلوماتية فقط، ولا يمثل توصية
            استثمارية أو دعوة لشراء أو بيع
            أي أداة مالية.

            ينطوي تداول الفوركس وعقود الفروقات
            باستخدام الرافعة المالية على
            مخاطر مرتفعة وقد يؤدي إلى خسائر كبيرة.

            تختلف شروط الحسابات وفروق الأسعار
            والعمولات بين شركات التداول
            والجهات التنظيمية والمنصات.

            وقد يحصل بروكر العرب على مقابل
            من بعض روابط الإحالة التجارية
            الواردة في الموقع.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>

  );
}

/* ================= END ARTICLE ================= */