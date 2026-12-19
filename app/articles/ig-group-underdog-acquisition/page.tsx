
import Link from "next/link";

import ArticleLayout from "@/app/components/editorial/ArticleLayout";

import {
  ArticleSection,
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
   FOREX BROKER NEWS
   IG GROUP – UNDERDOG ACQUISITION
========================================================= */

const SLUG = "ig-group-underdog-acquisition";

const CATEGORY = "أخبار شركات الفوركس";

const CATEGORY_HREF = "/forex-broker-news";

const HERO_IMAGE =
  "/articles/ig-group-underdog-acquisition.webp";

const BROKER_HREF = "/brokers/ig";

const ARTICLE = {
  title:
    "مجموعة IG تستكمل الاستحواذ على Underdog",

  seoTitle:
    "مجموعة IG تستكمل الاستحواذ على Underdog",

  description:
    "أعلنت مجموعة IG إتمام الاستحواذ على شركة Underdog الأمريكية في صفقة تصل قيمتها المعلنة أولياً إلى 1.3 مليار دولار، لتعزيز حضورها في السوق الأمريكية وتنويع مصادر إيراداتها.",

  shortTitle:
    "مجموعة IG تستحوذ على Underdog",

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
    title:
      "IG Group – Underdog Acquisition Closing",

    url:
      "https://www.iggroup.com/investor-relations/press-releases/2026/underdog-acquisition-closing",
  },
  {
    title:
      "IG Group – Underdog Investor Seminar Presentation",

    url:
      "https://www.iggroup.com/~/media/Files/I/IG-Group/documents/investors/financial-results/results-reports-and-presentations/2026/ud-investor-seminar-deck.pdf",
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
    "استحواذ مجموعة IG البريطانية على شركة Underdog الأمريكية ضمن استراتيجية التوسع في الأسواق المالية العالمية",

  imageWidth: 1774,

  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "IG Group",
    "IG",
    "Underdog",
    "الاستحواذات",
    "أسواق التوقعات",
    "الولايات المتحدة",
    "شركات التداول",
    "أخبار شركات الفوركس",
  ],

  keywords: [
    "أخبار شركة IG",
    "استحواذ مجموعة IG",
    "استحواذ IG على Underdog",
    "شركة Underdog",
    "مجموعة IG البريطانية",
    "IG Group Acquisition",
    "تقييم شركة IG",
    "أسواق التوقعات",
    "استحواذات شركات التداول",
    "أخبار شركات الفوركس",
  ],

  about: [
    {
      "@type": "Organization",
      name: "IG Group Holdings plc",
      url: "https://www.iggroup.com",
    },
    {
      "@type": "Organization",
      name: "Underdog Sports Holdings Inc.",
    },
    {
      "@type": "Thing",
      name: "Corporate Acquisitions",
    },
    {
      "@type": "Thing",
      name: "Prediction Markets",
    },
    {
      "@type": "Thing",
      name: "Financial Technology",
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
    id: "acquisition-details",
    label: "تفاصيل استحواذ مجموعة IG على Underdog",
  },
  {
    id: "deal-value",
    label: "كم تبلغ قيمة صفقة الاستحواذ؟",
  },
  {
    id: "underdog-business",
    label: "ما هي شركة Underdog؟",
  },
  {
    id: "financial-performance",
    label: "نمو الإيرادات والنتائج المالية",
  },
  {
    id: "us-expansion",
    label: "أهمية الصفقة لتوسع IG في أمريكا",
  },
  {
    id: "editorial-analysis",
    label: "تحليل بروكر العرب",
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
   ACQUISITION KEY FACTS
========================================================= */

function AcquisitionKeyFacts() {
  const facts = [
    {
      label: "القيمة القصوى المعلنة",
      value: "$1.3B",
      description: "وفق الاتفاق الأولي",
    },
    {
      label: "نسبة الاستحواذ",
      value: "100%",
      description: "كامل أسهم الشركة",
    },
    {
      label: "الأسهم الجديدة",
      value: "24.1M",
      description: "سهم في مجموعة IG",
    },
    {
      label: "إتمام الصفقة",
      value: "9 ديسمبر",
      description: "2026",
    },
  ];

  return (
    <div className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="rounded-[15px] border border-[#dce6ef] bg-[#f7faff] px-3 py-5 text-center sm:px-4"
        >
          <div className="mb-3 text-[12px] font-bold text-[#64748b] sm:text-[13px]">
            {fact.label}
          </div>

          <div className="text-[23px] font-black leading-tight text-[#102747] sm:text-[28px]">
            {fact.value}
          </div>

          <div className="mt-2 text-[12px] font-medium leading-6 text-[#64748b] sm:text-[13px]">
            {fact.description}
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   ACQUISITION DETAILS TABLE
========================================================= */

const acquisitionDetails = [
  {
    label: "الشركة المستحوذة",
    value: "IG Group Holdings plc",
  },
  {
    label: "الشركة المستحوذ عليها",
    value: "Underdog Sports Holdings, Inc.",
  },
  {
    label: "السوق المستهدفة",
    value: "الولايات المتحدة الأمريكية",
  },
  {
    label: "نسبة الاستحواذ",
    value: "100%",
  },
  {
    label: "تاريخ الإعلان الأولي",
    value: "30 يوليو 2026",
  },
  {
    label: "تاريخ إتمام الصفقة",
    value: "9 ديسمبر 2026",
  },
  {
    label: "عدد الأسهم الجديدة",
    value: "24,097,423",
  },
  {
    label: "حالة الصفقة",
    value: "الاستحواذ مكتمل",
  },
];

function AcquisitionDetailsTable() {
  return (
    <div className="my-6 overflow-hidden rounded-[16px] border border-[#dce6ef]">
      <table className="w-full table-fixed border-collapse text-center">

        <thead className="bg-[#102747] text-white">
          <tr>
            <th className="w-[40%] px-3 py-4 text-[13px] font-bold sm:px-5 sm:text-[15px]">
              الخاصية
            </th>

            <th className="px-3 py-4 text-[13px] font-bold sm:px-5 sm:text-[15px]">
              التفاصيل
            </th>
          </tr>
        </thead>

        <tbody>
          {acquisitionDetails.map((item, index) => (
            <tr
              key={item.label}
              className={
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f6f9fc]"
              }
            >
              <td className="break-words border-t border-[#e3eaf1] px-3 py-4 text-[13px] font-bold leading-7 text-[#102747] sm:px-5 sm:text-[15px]">
                {item.label}
              </td>

              <td
                className={`break-words border-t border-[#e3eaf1] px-3 py-4 text-[13px] leading-7 sm:px-5 sm:text-[15px] ${
                  index === acquisitionDetails.length - 1
                    ? "font-bold text-[#15803d]"
                    : "text-[#475569]"
                }`}
              >
                {item.value}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

/* =========================================================
   DEAL VALUE BREAKDOWN
========================================================= */

function DealValueBreakdown() {
  return (
    <div className="my-6 rounded-[18px] border border-[#dce6ef] bg-[#f8fafc] p-5 sm:p-7">

      <div className="mb-2 text-[13px] font-bold text-[#64748b] sm:text-[15px]">
        القيمة القصوى المعلنة عند الاتفاق الأولي
      </div>

      <div
        dir="ltr"
        className="mb-2 text-[32px] font-black leading-tight text-[#102747] sm:text-[44px]"
      >
        $1.3 Billion
      </div>

      <div className="mb-6 text-[13px] text-[#64748b] sm:text-[14px]">
        1.3 مليار دولار أمريكي
      </div>

      <div className="mb-5 flex h-5 overflow-hidden rounded-full bg-[#e3eaf1]">
        <div
          className="bg-[#176ac8]"
          style={{ width: "84.62%" }}
        />

        <div
          className="bg-[#91b9e8]"
          style={{ width: "15.38%" }}
        />
      </div>

      <div className="space-y-4">

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 shrink-0 rounded-sm bg-[#176ac8]" />

            <span className="text-[13px] font-semibold text-[#475569] sm:text-[15px]">
              القيمة الأساسية المقدرة للمنشأة
            </span>
          </div>

          <strong className="text-[15px] text-[#102747] sm:text-[18px]">
            1.1 مليار دولار
          </strong>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 shrink-0 rounded-sm bg-[#91b9e8]" />

            <span className="text-[13px] font-semibold text-[#475569] sm:text-[15px]">
              دفعات إضافية مرتبطة بالأداء
            </span>
          </div>

          <strong className="text-[15px] text-[#102747] sm:text-[18px]">
            200 مليون دولار
          </strong>
        </div>

      </div>

      <div className="mt-5 border-t border-[#dce6ef] pt-4 text-[12px] leading-7 text-[#64748b] sm:text-[13px]">
        القيم وفق الهيكل المعلن للصفقة، ولا تمثل
        القيمة المحاسبية النهائية عند إتمام الاستحواذ.
      </div>

    </div>
  );
}

/* =========================================================
   UNDERDOG FINANCIAL PERFORMANCE
========================================================= */

const revenueData = [
  { year: "2023", revenue: 151 },
  { year: "2024", revenue: 271 },
  { year: "2025", revenue: 441 },
];

function RevenueGrowthChart() {
  const maxRevenue = Math.max(
    ...revenueData.map((item) => item.revenue)
  );

  return (
    <div className="my-6 rounded-[18px] border border-[#dce6ef] bg-white p-5 sm:p-7">

      <h3 className="mb-1 text-[17px] font-black text-[#102747] sm:text-[21px]">
        تطور صافي إيرادات Underdog
      </h3>

      <p className="mb-6 text-[12px] text-[#64748b] sm:text-[13px]">
        الأرقام بملايين الدولارات الأمريكية
      </p>

      <div className="space-y-5">
        {revenueData.map((item) => (
          <div key={item.year}>

            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-[14px] font-bold text-[#475569] sm:text-[16px]">
                {item.year}
              </span>

              <span
                dir="ltr"
                className="text-[15px] font-black tabular-nums text-[#102747] sm:text-[18px]"
              >
                ${item.revenue}M
              </span>
            </div>

            <div className="h-6 overflow-hidden rounded-md bg-[#edf2f7] sm:h-8">
              <div
                className={
                  item.year === "2025"
                    ? "h-full rounded-md bg-[#176ac8]"
                    : "h-full rounded-md bg-[#91b9e8]"
                }
                style={{
                  width: `${(item.revenue / maxRevenue) * 100}%`,
                }}
              />
            </div>

          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">

        <div className="rounded-[12px] bg-[#f0f6ff] p-3 text-center sm:p-5">

          <div
            dir="ltr"
            className="text-[24px] font-black text-[#102747] sm:text-[32px]"
          >
            $441M
          </div>

          <div className="mt-1 text-[12px] font-medium leading-6 text-[#64748b] sm:text-[13px]">
            صافي إيرادات 2025
          </div>

        </div>

        <div className="rounded-[12px] bg-[#f0f9f4] p-3 text-center sm:p-5">

          <div
            dir="ltr"
            className="text-[24px] font-black text-[#15803d] sm:text-[32px]"
          >
            +62.7%
          </div>

          <div className="mt-1 text-[12px] font-medium leading-6 text-[#64748b] sm:text-[13px]">
            النمو مقارنة بعام 2024
          </div>

        </div>

      </div>

      <div className="mt-5 border-t border-[#e3eaf1] pt-4 text-[11px] leading-6 text-[#64748b] sm:text-[12px]">
        المصدر: العرض الرسمي لمستثمري مجموعة IG
        بتاريخ 8 أكتوبر 2026. تستند إيرادات الأعوام
        2023 إلى 2025 إلى نتائج مالية مدققة.
        نسبة النمو من حسابات بروكر العرب بناءً
        على الأرقام المعلنة.
      </div>

    </div>
  );
}

/* =========================================================
   US MARKET EXPANSION
========================================================= */

function USRevenueComparison() {
  const items = [
    {
      title: "مجموعة IG قبل احتساب Underdog",
      value: 19,
      color: "bg-[#94a3b8]",
    },
    {
      title: "الإيرادات المجمعة الافتراضية",
      value: 41,
      color: "bg-[#176ac8]",
    },
  ];

  return (
    <div className="my-6 rounded-[18px] border border-[#dce6ef] bg-[#f8fafc] p-5 sm:p-7">

      <h3 className="mb-1 text-[17px] font-black text-[#102747] sm:text-[21px]">
        حصة السوق الأمريكية من الإيرادات
      </h3>

      <p className="mb-6 text-[12px] text-[#64748b] sm:text-[13px]">
        مقارنة وفق البيانات المجمعة الافتراضية للمجموعتين
      </p>

      <div className="space-y-5">

        {items.map((item) => (
          <div key={item.title}>

            <div className="mb-2 flex items-center justify-between gap-3">

              <span className="text-[13px] font-bold leading-6 text-[#475569] sm:text-[15px]">
                {item.title}
              </span>

              <span className="text-[21px] font-black text-[#102747] sm:text-[25px]">
                {item.value}%
              </span>

            </div>

            <div className="h-6 overflow-hidden rounded-md bg-[#e5ebf2] sm:h-8">

              <div
                className={`h-full rounded-md ${item.color}`}
                style={{ width: `${item.value}%` }}
              />

            </div>

          </div>
        ))}

      </div>

      <div className="mt-6 rounded-[12px] border border-[#dce6ef] bg-white p-4 text-center">

        <div className="text-[25px] font-black text-[#176ac8] sm:text-[32px]">
          +22 نقطة مئوية
        </div>

        <div className="mt-1 text-[12px] font-medium leading-7 text-[#64748b] sm:text-[13px]">
          الفرق في حصة الإيرادات الأمريكية
        </div>

      </div>

      <p className="mt-4 text-[11px] leading-6 text-[#64748b] sm:text-[12px]">
        تستند المقارنة إلى بيانات الاثني عشر شهراً
        المنتهية في 30 سبتمبر 2026، كما وردت
        في العرض الرسمي للمستثمرين. وهي ليست
        نتائج مالية فعلية لما بعد الاستحواذ.
      </p>

    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

function ArticleSources() {
  const sourceDescriptions = [
    "الإعلان الرسمي عن إتمام عملية الاستحواذ – 9 ديسمبر 2026",
    "العرض الرسمي للمستثمرين حول هيكل الصفقة والنتائج المالية – 8 أكتوبر 2026",
  ];

  return (
    <div className="my-5 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">

      {sources.map((source, index) => (
        <div
          key={source.url}
          className={`flex items-start gap-3 px-4 py-4 sm:px-5 ${
            index !== sources.length - 1
              ? "border-b border-[#e3eaf1]"
              : ""
          }`}
        >

          <span
            dir="ltr"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf3fa] text-[13px] font-black text-[#176ac8]"
          >
            {index + 1}
          </span>

          <div className="min-w-0">

            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="break-words text-[14px] font-bold leading-7 text-[#176ac8] hover:underline sm:text-[16px]"
            >
              {source.title}

              <span className="ms-2" aria-hidden="true">
                ↗
              </span>
            </a>

            <p className="mt-1 text-[12px] leading-6 text-[#64748b] sm:text-[13px]">
              {sourceDescriptions[index]}
            </p>

          </div>

        </div>
      ))}

    </div>
  );
}

/* =========================================================
   RELATED BROKER REVIEW
========================================================= */

function BrokerReviewCard() {
  return (
    <div className="my-8 overflow-hidden rounded-[18px] border border-[#dce6ef] bg-[#f7faff]">

      <div className="h-1 bg-[#176ac8]" />

      <div className="flex flex-col gap-5 p-5 sm:p-7 lg:flex-row lg:items-center lg:justify-between">

        <div className="min-w-0 flex-1">

          <div className="mb-2 text-[12px] font-bold text-[#176ac8] sm:text-[13px]">
            مراجعات شركات التداول
          </div>

          <h3 className="mb-2 text-[22px] font-black leading-relaxed text-[#102747] sm:text-[26px]">
            تقييم شركة IG
          </h3>

          <p className="text-[14px] leading-8 text-[#475569] sm:text-[15px]">
            اطلع على تقييم بروكر العرب لشركة IG،
            وتعرف على تراخيصها المالية وحسابات التداول
            والرسوم والمنصات المتاحة، بالإضافة إلى
            أبرز مزايا وعيوب الشركة.
          </p>

        </div>

        <Link
          href={BROKER_HREF}
          className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-3 rounded-[10px] bg-[#176ac8] px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#1058a9] sm:w-fit sm:text-[15px]"
        >
          اقرأ تقييم شركة IG الكامل

          <span aria-hidden="true">←</span>
        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default function IGGroupUnderdogAcquisitionPage() {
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
        ARTICLE_SEO.imageAlt || ARTICLE.title
      }

      heroImageCaption="صورة تعبيرية – بروكر العرب"

      contents={contents}

      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }

      introduction={
        <>

          <Paragraph>

            أعلنت مجموعة التداول البريطانية{" "}

            <Link
              href={BROKER_HREF}
              className="font-bold text-[#176ac8] hover:underline"
            >
              IG Group
            </Link>

            {" "}في 9 ديسمبر 2026 إتمام عملية
            الاستحواذ على شركة Underdog Sports
            Holdings الأمريكية، في خطوة استراتيجية
            تستهدف تعزيز حضور المجموعة في السوق
            الأمريكية وتنويع مصادر إيراداتها.

          </Paragraph>

          <Paragraph>

            ويأتي إتمام الصفقة بعد نحو أربعة أشهر
            من الإعلان عن الاتفاق الأولي في 30 يوليو
            2026، والذي حدد القيمة القصوى المعلنة
            للاستحواذ بنحو 1.3 مليار دولار أمريكي،
            بما يشمل دفعات إضافية مرتبطة بالأداء
            المالي للشركة المستحوذ عليها.

          </Paragraph>

        </>
      }

    >

      {/* =====================================================
          SECTION 1 – ACQUISITION DETAILS
      ====================================================== */}

      <ArticleSection

        id="acquisition-details"

        eyebrow="الاستحواذات والتوسع الدولي"

        title="تفاصيل استحواذ مجموعة IG على Underdog"

      >

        <Paragraph>

          أكدت مجموعة IG في إفصاحها الرسمي
          استكمال الاستحواذ على كامل أسهم شركة{" "}

          <Strong>
            Underdog Sports Holdings, Inc.
          </Strong>

          {" "}ضمن استراتيجية المجموعة لتوسيع نطاق
          منتجاتها الرقمية وحضورها في الولايات
          المتحدة الأمريكية.

        </Paragraph>

        <AcquisitionKeyFacts />

        <Paragraph>

          وكجزء من المقابل المالي للصفقة،
          أصدرت المجموعة 24,097,423 سهماً عادياً
          جديداً لصالح مساهمي Underdog، تم إدراجها
          للتداول في بورصة لندن بتاريخ 10 ديسمبر
          2026، لترتفع أسهم المجموعة ذات حقوق
          التصويت إلى 361,133,138 سهماً.

        </Paragraph>

        <AcquisitionDetailsTable />

      </ArticleSection>

      {/* =====================================================
          SECTION 2 – DEAL VALUE
      ====================================================== */}

      <ArticleSection

        id="deal-value"

        eyebrow="تفاصيل الصفقة المالية"

        title="كم تبلغ قيمة صفقة استحواذ IG على Underdog؟"

      >

        <Paragraph>

          بلغت القيمة الأساسية المقدرة للمنشأة
          عند الإعلان الأولي عن الصفقة نحو
          1.1 مليار دولار، مع إمكانية دفع مبلغ
          إضافي يصل إلى 200 مليون دولار إذا
          حققت Underdog أهداف الإيرادات والربحية
          المحددة في الاتفاق.

        </Paragraph>

        <DealValueBreakdown />

        <Paragraph>

          ويجمع هيكل التمويل بين المقابل النقدي
          وإصدار أسهم جديدة في مجموعة IG، فيما
          تعتمد القيمة النهائية للصفقة على تعديلات
          الإغلاق وتقييم المقابل المدفوع بالأسهم،
          إلى جانب استيفاء شروط الدفعات الإضافية.

        </Paragraph>

        <Note
          title="القيمة المعلنة ليست القيمة النهائية"
          tone="blue"
        >

          يمثل مبلغ 1.3 مليار دولار الحد الأقصى
          المعلن عند الاتفاق الأولي، ولا يعني
          أن المجموعة دفعت هذا المبلغ بالكامل
          عند إتمام الصفقة. ولم يتضمن إفصاح
          الإغلاق قيمة محاسبية نهائية للاستحواذ.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 3 – UNDERDOG BUSINESS
      ====================================================== */}

      <ArticleSection

        id="underdog-business"

        eyebrow="نبذة عن الشركة المستحوذ عليها"

        title="ما هي شركة Underdog الأمريكية؟"

      >

        <Paragraph>

          تأسست Underdog عام 2020، وهي شركة
          تكنولوجيا أمريكية تعمل في مجال
          المسابقات الرياضية الافتراضية
          (Daily Fantasy Sports)، وأسواق
          التوقعات (Prediction Markets)،
          وتطوير البنية التحتية المرتبطة
          بعقود الأحداث.

        </Paragraph>

        <Paragraph>

          وتتيح أسواق التوقعات للمشاركين
          التداول على نتائج أحداث مستقبلية
          وفق طبيعة العقود المتاحة والأطر
          التنظيمية المطبقة عليها. وتختلف
          هذه المنتجات عن تداول العملات
          الأجنبية وعقود الفروقات التقليدية.

        </Paragraph>

        <Paragraph>

          ويمنح الاستحواذ مجموعة IG حضوراً
          أكبر في قطاع جديد يختلف عن نشاط
          الوساطة المالية التقليدي، مع
          الاستفادة من قاعدة عملاء Underdog
          وبنيتها التكنولوجية القائمة.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4 – FINANCIAL PERFORMANCE
      ====================================================== */}

      <ArticleSection

        id="financial-performance"

        eyebrow="النتائج المالية"

        title="نمو إيرادات Underdog قبل الاستحواذ"

      >

        <Paragraph>

          أظهر العرض الرسمي لمستثمري مجموعة
          IG، المنشور في أكتوبر 2026، نمواً
          ملحوظاً في صافي إيرادات Underdog
          خلال السنوات الأخيرة، من 151 مليون
          دولار عام 2023 إلى 441 مليون دولار
          عام 2025.

        </Paragraph>

        <RevenueGrowthChart />

        <Paragraph>

          وبذلك ارتفعت إيرادات الشركة خلال
          عام 2025 بنحو 62.7% مقارنة بعام
          2024، وهو ما يوفر سياقاً لفهم
          اهتمام مجموعة IG بالاستحواذ عليها
          والاستفادة من فرص نموها المستقبلية،
          رغم استمرار المخاطر التجارية والتنظيمية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5 – US EXPANSION
      ====================================================== */}

      <ArticleSection

        id="us-expansion"

        eyebrow="استراتيجية التوسع"

        title="لماذا تستحوذ مجموعة IG على Underdog؟"

      >

        <Paragraph>

          تسعى مجموعة IG إلى تعزيز حضورها
          في الولايات المتحدة وتقليل الاعتماد
          على مصادر الإيرادات التقليدية في
          قطاع تداول المشتقات المالية، من
          خلال التوسع في منتجات وأسواق جديدة.

        </Paragraph>

        <Paragraph>

          وتشير البيانات المجمعة الافتراضية
          التي عرضتها المجموعة على المستثمرين
          إلى ارتفاع حصة السوق الأمريكية
          من الإيرادات من 19% إلى 41% عند
          احتساب أعمال الشركتين معاً.

        </Paragraph>

        <USRevenueComparison />

        <Paragraph>

          ويمثل هذا التوسع امتداداً لاستراتيجية
          المجموعة في تنويع أعمالها، والتي تشمل
          علامات تجارية متعددة تعمل في مجالات
          تداول المشتقات المالية والأسهم
          والاستثمار والأصول الرقمية، مثل
          tastytrade وFreetrade وIndependent Reserve.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 6 – EDITORIAL ANALYSIS
      ====================================================== */}

      <ArticleSection

        id="editorial-analysis"

        eyebrow="التحليل التحريري"

        title="تحليل بروكر العرب: أهمية الاستحواذ لصناعة التداول"

      >

        <Paragraph>

          تعكس صفقة استحواذ مجموعة IG على
          Underdog اتجاهاً متزايداً لدى شركات
          الوساطة العالمية نحو تنويع أنشطتها
          والاستثمار في مجالات تتجاوز تداول
          الفوركس وعقود الفروقات.

        </Paragraph>

        <Paragraph>

          وعلى الرغم من فرص النمو التي قد
          توفرها الصفقة، فإن دخول المجموعة
          إلى أسواق التوقعات والأنشطة
          المرتبطة بالمسابقات الرياضية يضيف
          مخاطر تنظيمية وتجارية تختلف عن
          تلك المرتبطة بأعمال الوساطة المالية
          التقليدية.

        </Paragraph>

        <Paragraph>

          وبالنسبة لعملاء IG الحاليين في
          الدول العربية والأسواق الدولية،
          فإن الاستحواذ لا يعني تلقائياً
          تغيير شروط حساباتهم أو تراخيص
          الكيانات التي تقدم لهم خدمات التداول،
          كما لا يؤكد إتاحة منتجات Underdog
          لهم مستقبلاً.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7 – FAQ
      ====================================================== */}

      <ArticleSection

        id="faq"

        eyebrow="أسئلة وأجوبة"

        title="الأسئلة الشائعة حول استحواذ IG على Underdog"

      >

        <div className="space-y-3">

          <FAQItem question="هل اكتمل استحواذ مجموعة IG على Underdog؟">

            نعم، أعلنت مجموعة IG رسمياً
            إتمام الاستحواذ في 9 ديسمبر 2026،
            بعد الإعلان الأولي عن الاتفاق
            في 30 يوليو من العام نفسه.

          </FAQItem>

          <FAQItem question="كم تبلغ قيمة استحواذ IG على Underdog؟">

            بلغت القيمة القصوى المعلنة عند
            الاتفاق الأولي نحو 1.3 مليار دولار،
            تشمل دفعات إضافية مشروطة بالأداء المالي.
            ولم تعلن المجموعة القيمة المحاسبية
            النهائية للصفقة في إفصاح الإغلاق.

          </FAQItem>

          <FAQItem question="هل شركة Underdog وسيط فوركس؟">

            لا، تعمل الشركة بشكل أساسي في
            أسواق التوقعات والمسابقات الرياضية
            الافتراضية، وهي أنشطة تختلف عن
            خدمات وساطة الفوركس التقليدية.

          </FAQItem>

          <FAQItem question="هل تؤثر الصفقة على حسابات عملاء IG؟">

            لا يؤدي الاستحواذ تلقائياً إلى
            تغيير شروط الحسابات أو الجهة
            الرقابية المشرفة عليها. ويخضع
            أي تغيير مستقبلي لإعلانات الشركة
            وشروط الكيان القانوني المختص.

          </FAQItem>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 8 – OFFICIAL SOURCES
      ====================================================== */}

      <ArticleSection

        id="sources"

        eyebrow="المراجع والتحقق"

        title="المصادر الرسمية"

      >

        <Paragraph>

          يستند هذا التقرير إلى الإفصاحات
          الرسمية لمجموعة IG بشأن إتمام
          الاستحواذ على Underdog، والعرض
          المالي المقدم للمستثمرين حول
          تفاصيل الصفقة وأداء الشركة
          واستراتيجية التوسع في السوق الأمريكية.

        </Paragraph>

        <ArticleSources />

      </ArticleSection>

      {/* =====================================================
          RELATED BROKER REVIEW
      ====================================================== */}

      <BrokerReviewCard />

      <div className="my-6 rounded-[12px] border border-[#e3eaf1] bg-[#f8fafc] p-4 sm:p-5">

        <p className="text-[12px] leading-7 text-[#64748b] sm:text-[13px]">

          <strong className="text-[#102747]">
            إخلاء المسؤولية:
          </strong>

          {" "}أعد فريق تحرير بروكر العرب هذا
          المحتوى لأغراض إخبارية وتثقيفية فقط،
          ولا يمثل توصية استثمارية أو ترويجاً
          للمنتجات والأنشطة المذكورة. وقد تتغير
          البيانات المالية والتنظيمية مستقبلاً.

        </p>

      </div>

    </ArticleLayout>
  );
}
