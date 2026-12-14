
import Link from "next/link";
import Image from "next/image";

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
   FOREX BROKER NEWS
   ADMIRALS – FCA LICENCE CANCELLATION
========================================================= */

const SLUG = "admirals-fca-license-cancellation";

const CATEGORY = "أخبار شركات التداول";

const CATEGORY_HREF = "/forex-broker-news";

const HERO_IMAGE =
  "/articles/admirals-fca-license-cancellation.webp";

const BROKER_HREF = "/brokers/admirals";

const FCA_URL =
  "https://register.fca.org.uk/s/firm?id=001b000000NMdhxAAD";

const ARTICLE = {
  title:
    "شركة Admirals تطلب إلغاء ترخيصها وتتجه للانسحاب من بريطانيا",

  seoTitle:
    "شركة Admirals تطلب إلغاء ترخيص FCA",

  description:
    "تتجه شركة Admirals للانسحاب من السوق البريطانية بعد تقديم طلب إلغاء ترخيص FCA. تعرف على تفاصيل القرار وإعادة هيكلة المجموعة ونتائجها المالية وتأثير ذلك على المتداولين العرب.",

  shortTitle:
    "شركة Admirals تتجه لإلغاء ترخيصها البريطاني",

  subcategory: CATEGORY,

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-14",

  modified: "2026-12-14",
};

/* =========================================================
   OFFICIAL SOURCE
========================================================= */

const sources = [
  {
    title:
      "FCA – Financial Services Register: Admiral Markets UK Ltd",
    url: FCA_URL,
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
    "شركة Admirals تطلب إلغاء ترخيص هيئة الرقابة المالية البريطانية FCA وتتجه للانسحاب من السوق البريطانية",

  imageWidth: 1774,
  imageHeight: 887,

  hasTranslation: true,

  tags: [
    "Admirals",
    "Admiral Markets",
    "أدميرالز",
    "FCA",
    "التراخيص المالية",
    "شركات التداول",
    "الرقابة المالية",
    "أخبار شركات التداول",
  ],

  keywords: [
    "أخبار Admirals",
    "أخبار شركة Admirals",
    "إلغاء ترخيص Admirals",
    "ترخيص Admirals البريطاني",
    "انسحاب Admirals من بريطانيا",
    "Admirals FCA",
    "Admiral Markets UK",
    "تقييم شركة Admirals",
    "تراخيص شركة Admirals",
    "هل شركة Admirals مرخصة",
    "خسائر شركة Admirals",
    "هيئة الرقابة المالية البريطانية",
    "حماية أموال المتداولين",
    "أخبار شركات الفوركس",
  ],

  about: [
    {
      "@type": "Organization",
      name: "Admirals",
      url: "https://admirals.com",
    },
    {
      "@type": "Organization",
      name: "Financial Conduct Authority",
      url: "https://www.fca.org.uk",
    },
    {
      "@type": "Thing",
      name: "Financial Regulation",
    },
    {
      "@type": "Thing",
      name: "FCA Authorisation Cancellation",
    },
    {
      "@type": "Thing",
      name: "Investor Protection",
    },
    {
      "@type": "Thing",
      name: "Financial Services Compensation Scheme",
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
    id: "fca-cancellation",
    label: "تفاصيل طلب إلغاء الترخيص البريطاني",
  },
  {
    id: "regulatory-status",
    label: "هل فقدت Admirals ترخيصها البريطاني؟",
  },
  {
    id: "cancellation-process",
    label: "كيف تتم إجراءات إلغاء ترخيص FCA؟",
  },
  {
    id: "global-restructuring",
    label: "إعادة هيكلة عمليات Admirals عالمياً",
  },
  {
    id: "financial-performance",
    label: "الأداء المالي لمجموعة Admirals",
  },
  {
    id: "impact-on-clients",
    label: "تأثير القرار على العملاء والمتداولين العرب",
  },
  {
    id: "client-protection",
    label: "ماذا عن حماية أموال العملاء؟",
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
    label: "المصادر والتحقق",
  },
];

/* =========================================================
   REGULATORY KEY FACTS
========================================================= */

function RegulatoryKeyFacts() {
  const facts = [
    {
      label: "الجهة الرقابية",
      value: "FCA",
      description: "المملكة المتحدة",
    },
    {
      label: "الرقم المرجعي",
      value: "595450",
      description: "Firm Reference Number",
    },
    {
      label: "الترخيص منذ",
      value: "2013",
      description: "أكثر من 13 عاماً",
    },
    {
      label: "الحالة التنظيمية",
      value: "طلب إلغاء",
      description: "Applied to Cancel",
    },
  ];

  return (
    <div className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {facts.map((fact, index) => (
        <div
          key={fact.label}
          className="rounded-[15px] border border-[#dce6ef] bg-[#f7faff] px-3 py-5 text-center sm:px-4"
        >
          <div className="mb-3 text-[12px] font-bold text-[#64748b] sm:text-[13px]">
            {fact.label}
          </div>

          <div
            className={`text-[21px] font-black leading-tight sm:text-[27px] ${
              index === 3
                ? "text-[#b45309]"
                : "text-[#102747]"
            }`}
          >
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
   REGULATORY DETAILS TABLE
========================================================= */

const regulatoryDetails = [
  {
    label: "العلامة التجارية",
    value: "Admirals",
  },
  {
    label: "الكيان القانوني",
    value: "Admiral Markets UK Ltd",
  },
  {
    label: "الدولة",
    value: "المملكة المتحدة",
  },
  {
    label: "الجهة الرقابية",
    value: "هيئة الرقابة المالية البريطانية FCA",
  },
  {
    label: "الرقم المرجعي",
    value: "595450",
  },
  {
    label: "سنة الحصول على الترخيص",
    value: "2013",
  },
  {
    label: "الحالة التنظيمية",
    value: "Applied to Cancel – طلب إلغاء",
  },
  {
    label: "طبيعة الإجراء",
    value: "طلب مقدم من الشركة",
  },
  {
    label: "موعد الإلغاء النهائي",
    value: "غير محدد في السجل المرصود",
  },
  {
    label: "تاريخ التحقق",
    value: "13 ديسمبر 2026",
  },
];

function RegulatoryDetailsTable() {
  return (
    <div className="my-6 overflow-hidden rounded-[16px] border border-[#dce6ef]">
      <table className="w-full table-fixed border-collapse">
        <thead className="bg-[#102747] text-white">
          <tr>
            <th className="w-[40%] px-3 py-4 text-center text-[13px] font-bold sm:px-5 sm:text-[15px]">
              البيانات التنظيمية
            </th>

            <th className="px-3 py-4 text-center text-[13px] font-bold sm:px-5 sm:text-[15px]">
              التفاصيل
            </th>
          </tr>
        </thead>

        <tbody>
          {regulatoryDetails.map((item, index) => (
            <tr
              key={item.label}
              className={
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f6f9fc]"
              }
            >
              <td className="break-words border-t border-[#e3eaf1] px-3 py-4 text-center text-[13px] font-bold leading-7 text-[#102747] sm:px-5 sm:text-[15px]">
                {item.label}
              </td>

              <td className="break-words border-t border-[#e3eaf1] px-3 py-4 text-center text-[13px] leading-7 text-[#475569] sm:px-5 sm:text-[15px]">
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
   REGULATORY PROCESS
========================================================= */

function CancellationProcess() {
  const steps = [
    {
      title: "تقديم طلب الإلغاء",
      description:
        "يتقدم الكيان القانوني بطلب رسمي لإنهاء صلاحياته التنظيمية لدى الهيئة.",
      status: "مؤكد لشركة Admirals",
    },
    {
      title: "مراجعة الطلب وترتيبات العملاء",
      description:
        "تدرس الهيئة الطلب والمستندات والالتزامات القائمة وترتيبات إنهاء الأنشطة وحماية مصالح العملاء.",
      status: "مرحلة تنظيمية",
    },
    {
      title: "صدور القرار النهائي",
      description:
        "في حال الموافقة على الطلب، تصدر الهيئة قرارها وتحدث حالة الترخيص في السجل الرسمي.",
      status: "لم يتأكد بعد",
    },
  ];

  return (
    <div className="my-6 space-y-3">
      {steps.map((step, index) => (
        <div
          key={step.title}
          className="flex items-start gap-3 rounded-[14px] border border-[#dce6ef] bg-[#f8fafc] p-4 sm:gap-4 sm:p-5"
        >
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] font-black ${
              index === 0
                ? "bg-[#176ac8] text-white"
                : "bg-[#e8eef5] text-[#64748b]"
            }`}
          >
            {index + 1}
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h3 className="text-[15px] font-bold text-[#102747] sm:text-[17px]">
                {step.title}
              </h3>

              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  index === 0
                    ? "bg-[#e5effc] text-[#176ac8]"
                    : "bg-[#edf1f5] text-[#64748b]"
                }`}
              >
                {step.status}
              </span>
            </div>

            <p className="text-[13px] leading-7 text-[#475569] sm:text-[15px]">
              {step.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   GLOBAL RESTRUCTURING TIMELINE
========================================================= */

const restructuringEvents = [
  {
    date: "نوفمبر 2025",
    country: "الإمارات العربية المتحدة",
    entity: "Admirals MENA Limited",
    title: "إلغاء تصريح الخدمات المالية في أبوظبي",
    description:
      "أعلنت المجموعة حصول كيانها في أبوظبي على موافقة سلطة تنظيم الخدمات المالية FSRA لإلغاء تصريح مزاولة نشاط التعامل في الاستثمارات بصفة أصيل، اعتباراً من 4 نوفمبر 2025 بحسب إفصاح المجموعة.",
    status: "إلغاء مؤكد",
  },
  {
    date: "أبريل 2026",
    country: "إستونيا",
    entity: "Admiral Markets AS",
    title: "إنهاء الترخيص الإستوني",
    description:
      "اتخذت هيئة الرقابة المالية الإستونية قرار إلغاء ترخيص شركة الاستثمار بناءً على طلب الشركة في 27 أبريل، ودخل القرار حيز التنفيذ في 28 أبريل 2026 وفق إفصاح الشركة.",
    status: "إلغاء مؤكد",
  },
  {
    date: "نوفمبر – ديسمبر 2026",
    country: "المملكة المتحدة",
    entity: "Admiral Markets UK Ltd",
    title: "طلب إلغاء الترخيص البريطاني",
    description:
      "ظهر طلب إلغاء الترخيص البريطاني في التغطية المتخصصة أواخر نوفمبر، وأكد السجل الرسمي للهيئة حالة Applied to Cancel عند التحقق في 13 ديسمبر 2026.",
    status: "طلب إلغاء",
  },
];

function RestructuringTimeline() {
  return (
    <div className="my-7 space-y-4">
      {restructuringEvents.map((event, index) => (
        <div
          key={event.entity}
          className="relative overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white"
        >
          <div
            className={`absolute inset-y-0 start-0 w-1 ${
              index === 2
                ? "bg-[#d97706]"
                : "bg-[#176ac8]"
            }`}
          />

          <div className="p-4 ps-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#edf3fa] px-3 py-1.5 text-[12px] font-bold text-[#176ac8]">
                {event.date}
              </span>

              <span
                className={`rounded-full px-3 py-1.5 text-[11px] font-bold sm:text-[12px] ${
                  index === 2
                    ? "bg-[#fff3df] text-[#b45309]"
                    : "bg-[#edf3fa] text-[#475569]"
                }`}
              >
                {event.status}
              </span>
            </div>

            <div className="mb-1 text-[12px] font-bold text-[#64748b] sm:text-[13px]">
              {event.country}
            </div>

            <h3 className="mb-2 text-[17px] font-black leading-relaxed text-[#102747] sm:text-[20px]">
              {event.title}
            </h3>

            <div
              dir="ltr"
              className="mb-3 text-start text-[12px] font-semibold text-[#64748b] sm:text-[13px]"
            >
              {event.entity}
            </div>

            <p className="text-[13px] leading-7 text-[#475569] sm:text-[15px] sm:leading-8">
              {event.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   FINANCIAL PERFORMANCE
   ADMIRALS GROUP AS – CONSOLIDATED ANNUAL RESULTS
========================================================= */

const financialData = [
  {
    label: "صافي دخل التداول",
    previous: "38.4",
    current: "17.4",
  },
  {
    label: "صافي الربح / الخسارة",
    previous: "-1.6",
    current: "-18.5",
  },
  {
    label: "المصاريف التشغيلية",
    previous: "42.4",
    current: "34.8",
  },
  {
    label: "إجمالي الأصول",
    previous: "79.8",
    current: "58.3",
  },
  {
    label: "حقوق الملكية",
    previous: "69.3",
    current: "49.7",
  },
];

function FinancialHighlights() {
  return (
    <div className="my-6 grid grid-cols-2 gap-3">
      <div className="rounded-[16px] border border-[#dce6ef] bg-[#f7faff] p-4 text-center sm:p-6">
        <div className="mb-3 text-[12px] font-bold text-[#64748b] sm:text-[14px]">
          صافي دخل التداول 2025
        </div>

        <div
          dir="ltr"
          className="text-[26px] font-black text-[#102747] sm:text-[36px]"
        >
          €17.4M
        </div>

        <div className="mt-2 text-[12px] font-bold text-[#b91c1c] sm:text-[13px]">
          انخفاض بنحو 55%
        </div>
      </div>

      <div className="rounded-[16px] border border-[#f0d9d9] bg-[#fff8f8] p-4 text-center sm:p-6">
        <div className="mb-3 text-[12px] font-bold text-[#64748b] sm:text-[14px]">
          صافي خسائر 2025
        </div>

        <div
          dir="ltr"
          className="text-[26px] font-black text-[#b91c1c] sm:text-[36px]"
        >
          €18.5M
        </div>

        <div className="mt-2 text-[12px] font-medium text-[#64748b] sm:text-[13px]">
          مقابل 1.6 مليون يورو في 2024
        </div>
      </div>
    </div>
  );
}

function FinancialComparisonTable() {
  return (
    <div className="my-6 overflow-hidden rounded-[16px] border border-[#dce6ef]">
      <div className="border-b border-[#dce6ef] bg-[#f8fafc] px-4 py-4 text-center sm:px-5">
        <div className="text-[14px] font-bold text-[#102747] sm:text-[16px]">
          مقارنة النتائج المالية السنوية
        </div>

        <div className="mt-1 text-[12px] text-[#64748b]">
          الأرقام بملايين اليورو
        </div>
      </div>

      <table className="w-full table-fixed border-collapse text-center">
        <thead className="bg-[#102747] text-white">
          <tr>
            <th className="w-[46%] px-2 py-4 text-[12px] font-bold sm:px-4 sm:text-[15px]">
              المؤشر المالي
            </th>

            <th className="px-2 py-4 text-[13px] font-bold sm:text-[15px]">
              2024
            </th>

            <th className="px-2 py-4 text-[13px] font-bold sm:text-[15px]">
              2025
            </th>
          </tr>
        </thead>

        <tbody>
          {financialData.map((item, index) => (
            <tr
              key={item.label}
              className={
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f6f9fc]"
              }
            >
              <td className="break-words border-t border-[#e3eaf1] px-2 py-4 text-[12px] font-bold leading-6 text-[#102747] sm:px-4 sm:text-[14px]">
                {item.label}
              </td>

              <td
                dir="ltr"
                className="border-t border-[#e3eaf1] px-2 py-4 text-[13px] font-semibold tabular-nums text-[#475569] sm:text-[15px]"
              >
                {item.previous}
              </td>

              <td
                dir="ltr"
                className={`border-t border-[#e3eaf1] px-2 py-4 text-[13px] font-bold tabular-nums sm:text-[15px] ${
                  index === 1
                    ? "text-[#b91c1c]"
                    : "text-[#102747]"
                }`}
              >
                {item.current}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border-t border-[#e3eaf1] bg-[#f8fafc] p-3 text-center text-[11px] leading-6 text-[#64748b] sm:text-[12px]">
        المصدر: التقرير المالي السنوي المدقق لمجموعة
        Admirals Group AS لعام 2025، المنشور في
        30 أبريل 2026.
      </div>
    </div>
  );
}

/* =========================================================
   CLIENT IMPACT
========================================================= */

function ClientImpactCards() {
  const items = [
    {
      title: "عملاء الكيان البريطاني",
      description:
        "يحتاج هؤلاء العملاء إلى متابعة الإشعارات الرسمية المتعلقة بمصير الحسابات والأرصدة والمراكز المفتوحة وأي مواعيد تحددها الشركة لإنهاء الخدمات.",
    },
    {
      title: "عملاء الدول العربية",
      description:
        "يعتمد التأثير على الكيان القانوني الذي يدير حساب العميل، وليس جنسيته أو الدولة التي يقيم فيها أو الاسم التجاري للوسيط وحده.",
    },
    {
      title: "العملاء المسجلون لدى كيانات أخرى",
      description:
        "لا يؤدي طلب إلغاء الترخيص البريطاني تلقائياً إلى إلغاء تراخيص الكيانات الأخرى التابعة للمجموعة.",
    },
    {
      title: "نقل الحسابات بين الكيانات",
      description:
        "إذا اقترحت الشركة نقل الحساب إلى كيان آخر، ينبغي مراجعة اتفاقية العميل الجديدة والجهة الرقابية ونطاق الحماية وشروط التداول قبل الموافقة.",
    },
  ];

  return (
    <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.title}
          className="rounded-[14px] border border-[#dce6ef] bg-[#f8fafc] p-4 sm:p-5"
        >
          <h3 className="mb-2 text-[15px] font-bold leading-7 text-[#102747] sm:text-[17px]">
            {item.title}
          </h3>

          <p className="text-[13px] leading-7 text-[#475569] sm:text-[15px]">
            {item.description}
          </p>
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
    <div className="my-8 overflow-hidden rounded-[20px] border border-[#dce6ef] bg-gradient-to-bl from-[#f0f6ff] to-white">
      <div className="h-1 bg-[#176ac8]" />

      <div className="p-5 sm:p-7">
        <div className="mb-5 flex flex-col items-center gap-5 text-center sm:flex-row sm:text-start">
          <div className="flex h-[100px] w-[180px] shrink-0 items-center justify-center rounded-[14px] border border-[#e3eaf1] bg-white p-3 sm:h-[100px] sm:w-[170px]">
            <Image
              src="/brokers/admiral.png"
              alt="شعار شركة Admirals"
              width={220}
              height={100}
              className="h-auto max-h-[76px] w-full object-contain"
            />
          </div>

          <div className="min-w-0">
            <div className="mb-2 text-[12px] font-bold text-[#176ac8] sm:text-[13px]">
              مراجعات شركات التداول
            </div>

            <h3 className="text-[22px] font-black leading-relaxed text-[#102747] sm:text-[26px]">
              تقييم شركة Admirals
            </h3>

            <p className="mt-1 text-[13px] leading-7 text-[#64748b] sm:text-[14px]">
              مراجعة مستقلة وشاملة من بروكر العرب
            </p>
          </div>
        </div>

        <p className="mb-5 text-[14px] leading-8 text-[#475569] sm:text-[16px]">
          تعرف على شركة Admirals من خلال مراجعة
          بروكر العرب الشاملة، التي تتناول تراخيص
          الشركة وكياناتها القانونية وحسابات
          التداول والرسوم والسبريد والمنصات
          المتاحة، بالإضافة إلى أبرز المزايا
          والعيوب التي ينبغي للمتداول معرفتها.
        </p>

        <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            "التراخيص والرقابة",
            "حسابات التداول",
            "الرسوم والسبريد",
            "المزايا والعيوب",
          ].map((item) => (
            <div
              key={item}
              className="rounded-[9px] border border-[#dce6ef] bg-white px-2 py-3 text-center text-[12px] font-bold leading-6 text-[#475569] sm:text-[13px]"
            >
              {item}
            </div>
          ))}
        </div>

        <Link
          href={BROKER_HREF}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-[10px] bg-[#176ac8] px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#1058a9] sm:w-auto sm:text-[15px]"
        >
          اقرأ تقييم Admirals الكامل

          <span aria-hidden="true">←</span>
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   CLIENT CHECKLIST
========================================================= */

function ClientChecklist() {
  const items = [
    {
      title: "التحقق من الكيان القانوني",
      description:
        "راجع اتفاقية فتح الحساب لمعرفة الاسم القانوني للشركة التي تقدم لك خدمات التداول.",
    },
    {
      title: "مراجعة الحالة التنظيمية",
      description:
        "تحقق من رقم الترخيص وحالته مباشرة في السجل الرسمي للجهة الرقابية المختصة.",
    },
    {
      title: "مراجعة إشعارات الحساب",
      description:
        "تابع رسائل الشركة المتعلقة بالمراكز المفتوحة والسحب وأي تغييرات في شروط تقديم الخدمات.",
    },
    {
      title: "الاحتفاظ بالمستندات",
      description:
        "احتفظ بكشوف الحساب وسجلات الإيداع والسحب والاتفاقيات والمراسلات الرسمية.",
    },
    {
      title: "التحقق من الحماية التنظيمية",
      description:
        "تعرف على آليات الشكاوى والتعويضات المتاحة للكيان الذي يدير حسابك.",
    },
  ];

  return (
    <div className="my-6 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-white">
      <div className="bg-[#102747] px-4 py-4 text-[14px] font-bold text-white sm:px-5 sm:text-[16px]">
        ما الذي ينبغي لعملاء Admirals التحقق منه؟
      </div>

      {items.map((item, index) => (
        <div
          key={item.title}
          className={`flex items-start gap-3 px-4 py-4 sm:gap-4 sm:px-5 ${
            index !== items.length - 1
              ? "border-b border-[#e3eaf1]"
              : ""
          }`}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf3fa] text-[13px] font-black text-[#176ac8]">
            {index + 1}
          </span>

          <div className="min-w-0">
            <h3 className="mb-1 text-[14px] font-bold text-[#102747] sm:text-[16px]">
              {item.title}
            </h3>

            <p className="text-[13px] leading-7 text-[#475569] sm:text-[14px]">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCE
========================================================= */

function ArticleSources() {
  return (
    <div className="my-5 overflow-hidden rounded-[16px] border border-[#dce6ef] bg-[#f8fafc]">
      <div className="flex items-start gap-3 p-4 sm:gap-4 sm:p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#102747] text-[12px] font-black text-white">
          FCA
        </div>

        <div className="min-w-0">
          <div className="mb-1 text-[12px] font-bold text-[#176ac8]">
            المصدر التنظيمي الرسمي
          </div>

          <a
            href={FCA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="break-words text-[14px] font-bold leading-7 text-[#102747] transition-colors hover:text-[#176ac8] hover:underline sm:text-[16px]"
          >
            هيئة الرقابة المالية البريطانية – FCA

            <span className="ms-2" aria-hidden="true">
              ↗
            </span>
          </a>

          <p className="mt-2 text-[12px] leading-7 text-[#64748b] sm:text-[13px]">
            السجل الرسمي لشركة Admiral Markets UK Ltd،
            بالرقم المرجعي 595450، والذي يعرض الحالة
            التنظيمية الحالية والإشعارات المرتبطة بالكيان.
          </p>

          <div className="mt-3 inline-flex rounded-full bg-[#edf3fa] px-3 py-1.5 text-[11px] font-bold text-[#176ac8] sm:text-[12px]">
            تاريخ التحقق: 13 ديسمبر 2026
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default function AdmiralsFCACancellationPage() {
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
      heroImageAlt={ARTICLE_SEO.imageAlt || ARTICLE.title}
      heroImageCaption="صورة تعبيرية – بروكر العرب"
      contents={contents}
      structuredData={
        <ArticleStructuredData config={ARTICLE_SEO} />
      }
      introduction={
        <>
          <Paragraph>
            في تطور جديد يشهده قطاع الوساطة المالية
            وتداول الفوركس وعقود الفروقات، تقدمت شركة{" "}
            <Link
              href={BROKER_HREF}
              className="font-bold text-[#176ac8] hover:underline"
            >
              Admirals
            </Link>
            {" "}بطلب إلغاء ترخيص كيانها البريطاني
            لدى هيئة الرقابة المالية البريطانية
            (FCA)، بعد أكثر من 13 عاماً من حصولها
            على الترخيص في المملكة المتحدة.
          </Paragraph>

          <Paragraph>
            وبرزت أخبار طلب الإلغاء في أواخر
            نوفمبر 2026، فيما أكد السجل الرسمي
            للهيئة، عند التحقق منه في 13 ديسمبر،
            أن الحالة التنظيمية للشركة أصبحت
            Applied to Cancel، أي أنها تقدمت
            بطلب لإلغاء الترخيص، دون تأكيد
            اكتمال الإجراء حتى تاريخ التحقق.
          </Paragraph>

          <Paragraph>
            ويأتي هذا التطور بعد سلسلة من
            التغييرات التنظيمية التي شهدتها
            المجموعة في عدد من الأسواق الدولية،
            من بينها الإمارات وإستونيا، بالتزامن
            مع تراجع نتائجها المالية خلال عام 2025.
            فما تفاصيل القرار البريطاني، وما
            انعكاساته المحتملة على العملاء في
            المنطقة العربية والأسواق العالمية؟
          </Paragraph>
        </>
      }
    >

      {/* =====================================================
          SECTION 1 – FCA CANCELLATION
      ====================================================== */}

      <ArticleSection
        id="fca-cancellation"
        eyebrow="التراخيص والتنظيمات المالية"
        title="تفاصيل طلب إلغاء الترخيص البريطاني لشركة Admirals"
      >

        <Paragraph>
          أظهر السجل الرسمي لهيئة الرقابة المالية
          البريطانية أن الكيان القانوني{" "}
          <Strong>Admiral Markets UK Ltd</Strong>
          ، الذي يحمل الرقم المرجعي{" "}
          <Strong>595450</Strong>، تقدم بطلب
          إلغاء ترخيصه التنظيمي في المملكة المتحدة.
        </Paragraph>

        <RegulatoryKeyFacts />

        <Paragraph>
          وكانت الشركة قد حصلت على ترخيصها
          البريطاني في يونيو 2013، لتصبح المملكة
          المتحدة إحدى الأسواق التي ساهمت في
          بناء حضور المجموعة التنظيمي الدولي.
        </Paragraph>

        <Paragraph>
          وتنبع أهمية القرار من مكانة هيئة FCA
          بين الجهات الرقابية المالية، ومن الدور
          الذي يلعبه الترخيص البريطاني في تقييم
          شركات الفوركس وعقود الفروقات، خصوصاً
          فيما يتعلق بالإشراف التنظيمي والتعامل
          مع شكاوى العملاء وحماية أموالهم ضمن
          نطاق القواعد المطبقة.
        </Paragraph>

        <RegulatoryDetailsTable />

      </ArticleSection>

      {/* =====================================================
          SECTION 2 – REGULATORY STATUS
      ====================================================== */}

      <ArticleSection
        id="regulatory-status"
        eyebrow="الوضع التنظيمي الحالي"
        title="هل فقدت شركة Admirals ترخيص FCA بالفعل؟"
      >

        <Paragraph>
          لا تعني الحالة التنظيمية الظاهرة في
          السجل البريطاني أن الشركة فقدت
          ترخيصها نهائياً. فهناك فرق جوهري
          بين تقديم طلب إلغاء الترخيص وبين
          صدور قرار نهائي بالموافقة على الإلغاء.
        </Paragraph>

        <div className="my-6 rounded-[16px] border border-[#ead8b7] bg-[#fffbf2] p-5 sm:p-6">
          <div className="mb-3 text-[12px] font-bold text-[#92702d] sm:text-[13px]">
            الحالة الظاهرة في سجل هيئة FCA
          </div>

          <div
            dir="ltr"
            className="mb-3 text-[23px] font-black text-[#92400e] sm:text-[30px]"
          >
            Applied to Cancel
          </div>

          <p className="text-[14px] leading-8 text-[#475569] sm:text-[16px]">
            تقدمت الشركة بطلب إلغاء ترخيصها،
            لكنها لا تزال ملزمة بمعايير الهيئة
            في تعاملاتها مع العملاء. وتوصي
            الهيئة العملاء بالتواصل مع الشركة
            لمعرفة تأثير الطلب على تعاملاتهم معها.
          </p>
        </div>

        <Paragraph>
          ومن الناحية التنظيمية، لا يشكل تقديم
          الطلب بحد ذاته دليلاً على ارتكاب مخالفة
          مالية أو تعرض الشركة لعقوبة رقابية.
          كما لا يثبت أن الشركة توقفت عن العمل
          في جميع الأسواق التي تقدم فيها خدماتها.
        </Paragraph>

        <Note title="طلب إلغاء وليس سحباً عقابياً" tone="blue">
          ينبغي التمييز بين الطلب الذي تقدمه
          الشركة لإنهاء ترخيصها وبين قرار سحب
          الترخيص الذي قد تتخذه جهة رقابية
          ضمن إجراءات الإنفاذ. ولا يوضح سجل
          Admirals المعروض سبب الطلب البريطاني
          أو موعد الموافقة النهائية عليه.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 3 – CANCELLATION PROCESS
      ====================================================== */}

      <ArticleSection
        id="cancellation-process"
        eyebrow="الإجراءات الرقابية"
        title="كيف تتم إجراءات إلغاء ترخيص FCA؟"
      >

        <Paragraph>
          وفق الإجراءات العامة المنشورة لدى
          هيئة الرقابة المالية البريطانية،
          يتعين على الشركات الراغبة في إلغاء
          تراخيصها تقديم طلب رسمي، وبيان كيفية
          إنهاء الأنشطة المنظمة والتعامل مع
          الالتزامات القائمة تجاه العملاء.
        </Paragraph>

        <CancellationProcess />

        <Paragraph>
          وتشمل عملية المراجعة النظر في
          ترتيبات إبلاغ العملاء، والشكاوى
          القائمة والمحتملة، والالتزامات المالية
          التي قد تستمر بعد إنهاء النشاط.
          ويمكن للهيئة رفض الطلب إذا رأت أن
          الإلغاء لا يخدم مصالح العملاء.
        </Paragraph>

        <Paragraph>
          وتشير إرشادات FCA العامة إلى أن
          اتخاذ القرار بشأن الطلب المكتمل
          يتم خلال مدة تصل إلى ستة أشهر،
          وقد تصل المدة إلى 12 شهراً إذا
          كان الطلب غير مكتمل. ولا تمثل
          هذه المدد جدولاً زمنياً مؤكداً
          لإلغاء ترخيص Admirals تحديداً.
        </Paragraph>

        <Paragraph>
          ويمكن الاطلاع على مزيد من المعلومات
          حول الجهات الرقابية وأهمية التحقق
          من التراخيص من خلال قسم{" "}
          <Link
            href="/licenses"
            className="font-bold text-[#176ac8] hover:underline"
          >
            تراخيص شركات التداول
          </Link>
          {" "}على بروكر العرب.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4 – GLOBAL RESTRUCTURING
      ====================================================== */}

      <ArticleSection
        id="global-restructuring"
        eyebrow="استراتيجية المجموعة الدولية"
        title="إلغاء الترخيص البريطاني ضمن سلسلة تغييرات تنظيمية عالمية"
      >

        <Paragraph>
          لا يعد طلب إلغاء الترخيص البريطاني
          أول تغيير تشهده البنية التنظيمية
          لمجموعة Admirals خلال الفترة الأخيرة.
          فقد اتخذت المجموعة خطوات سابقة
          لتقليص عدد بعض كياناتها المرخصة
          وإعادة تنظيم حضورها في الأسواق الدولية.
        </Paragraph>

        <RestructuringTimeline />

        <SubHeading>
          إعادة تنظيم الأعمال الأوروبية
        </SubHeading>

        <Paragraph>
          عقب إلغاء ترخيص الكيان الإستوني،
          أوضحت هيئة الرقابة المالية الإستونية
          في بيانها الصادر بتاريخ 6 مايو 2026
          أن تقديم الخدمات الاستثمارية في
          أوروبا سيستمر تحت العلامة التجارية
          نفسها من خلال شركة{" "}
          <Strong>Admirals Europe Ltd</Strong>
          {" "}المسجلة في قبرص والخاضعة للرقابة
          المالية القبرصية.
        </Paragraph>

        <Paragraph>
          ويوضح هذا التطور أن إنهاء ترخيص
          أحد الكيانات لا يعني بالضرورة
          إنهاء جميع عمليات المجموعة، إذ
          قد تعيد شركات الوساطة توزيع أنشطتها
          بين كيانات قانونية مختلفة ضمن
          الحدود التنظيمية المسموح بها.
        </Paragraph>

        <Note title="أسباب القرار البريطاني" tone="blue">
          تتسق الخطوة البريطانية مع اتجاه
          المجموعة السابق لإعادة هيكلة أعمالها
          الدولية، لكن سجل FCA لا يقدم سبباً
          تفصيلياً للطلب البريطاني، ولا يجوز
          اعتبار الأسباب المعلنة لإلغاء تراخيص
          أخرى تفسيراً مؤكداً لهذا القرار.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 5 – FINANCIAL PERFORMANCE
      ====================================================== */}

      <ArticleSection
        id="financial-performance"
        eyebrow="نتائج الأعمال"
        title="الأداء المالي لمجموعة Admirals قبل طلب إلغاء الترخيص"
      >

        <Paragraph>
          يأتي التغير التنظيمي في أعقاب
          عام مالي صعب بالنسبة لمجموعة
          Admirals Group AS، بحسب نتائجها
          المالية السنوية المدققة لعام 2025
          التي نشرتها في 30 أبريل 2026.
        </Paragraph>

        <Paragraph>
          وسجلت المجموعة صافي خسائر بلغ
          18.5 مليون يورو خلال 2025،
          مقارنة بخسائر بلغت 1.6 مليون
          يورو خلال العام السابق، فيما
          تراجع صافي دخل التداول من
          38.4 مليون يورو إلى 17.4
          مليون يورو.
        </Paragraph>

        <FinancialHighlights />

        <FinancialComparisonTable />

        <Paragraph>
          وعلى الرغم من انخفاض المصاريف
          التشغيلية خلال الفترة نفسها،
          فإن تراجع دخل التداول كان أكبر
          من الوفورات المحققة في التكاليف،
          مما انعكس سلباً على النتائج السنوية
          للمجموعة.
        </Paragraph>

        <Paragraph>
          وتشير هذه الأرقام إلى أهمية إعادة
          هيكلة التكاليف والعمليات بالنسبة
          للمجموعة، لكنها تمثل النتائج
          المجمعة لعام 2025، وليست نتائج
          الكيان البريطاني منفرداً، كما
          أنها لا تثبت وجود علاقة سببية
          مباشرة بين الخسائر وطلب إلغاء
          ترخيص FCA.
        </Paragraph>

        <Note title="ماذا تعني الخسائر المالية؟" tone="blue">
          تسجيل الشركة خسائر سنوية لا يعني
          تلقائياً إفلاسها أو تعثرها في
          سداد أموال العملاء. ويتطلب تقييم
          الملاءة المالية دراسة أحدث
          البيانات المالية والسيولة ورأس
          المال التنظيمي والتزامات كل
          كيان قانوني بصورة مستقلة.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 6 – IMPACT ON CLIENTS
      ====================================================== */}

      <ArticleSection
        id="impact-on-clients"
        eyebrow="تأثير القرار على المتداولين"
        title="كيف يؤثر القرار على عملاء Admirals في الدول العربية؟"
      >

        <Paragraph>
          بالنسبة للمتداولين في السعودية
          والإمارات والكويت وقطر وبقية
          الدول العربية، فإن العامل الأهم
          في تحديد تأثير طلب إلغاء الترخيص
          البريطاني هو الكيان القانوني الذي
          تم تسجيل حساب التداول لديه.
        </Paragraph>

        <Paragraph>
          تستخدم شركات التداول الدولية
          عادة عدة كيانات قانونية تعمل
          تحت علامة تجارية واحدة، وقد
          تختلف الجهة الرقابية وشروط
          الحساب والحماية المتاحة بين
          كيان وآخر.
        </Paragraph>

        <ClientImpactCards />

        <SubHeading>
          هل يمكن استمرار التداول والسحب؟
        </SubHeading>

        <Paragraph>
          لا يوفر سجل FCA المعروض تفاصيل
          تشغيلية حول المواعيد النهائية
          لإغلاق المراكز أو سحب الأرصدة
          أو إنهاء حسابات العملاء لدى
          الكيان البريطاني.
        </Paragraph>

        <Paragraph>
          ولهذا ينبغي الرجوع إلى إشعارات
          الشركة المباشرة الخاصة بكل حساب،
          وعدم افتراض أن استمرار ظهور
          الترخيص في السجل يعني استمرار
          إتاحة جميع خدمات التداول دون
          قيود أو تغييرات.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          RELATED BROKER REVIEW
      ====================================================== */}

      <BrokerReviewCard />

      {/* =====================================================
          SECTION 7 – CLIENT PROTECTION
      ====================================================== */}

      <ArticleSection
        id="client-protection"
        eyebrow="حماية المستثمرين"
        title="ماذا عن حماية أموال العملاء بعد طلب إلغاء الترخيص البريطاني؟"
      >

        <Paragraph>
          تعد الحماية التنظيمية إحدى
          أهم المسائل التي ينبغي للمتداول
          مراجعتها عند حدوث تغيير في
          ترخيص شركة التداول التي يحتفظ
          بحسابه لديها.
        </Paragraph>

        <Paragraph>
          وفي المملكة المتحدة، قد تتاح
          للعملاء المؤهلين لدى الشركات
          الخاضعة للرقابة آليات لتقديم
          الشكاوى من خلال خدمة أمين
          المظالم المالية{" "}
          <Strong>Financial Ombudsman Service</Strong>
          ، أو المطالبة بالتعويض في حالات
          محددة من خلال نظام تعويضات
          الخدمات المالية{" "}
          <Strong>FSCS</Strong>.
        </Paragraph>

        <Paragraph>
          إلا أن هذه الحماية ليست شاملة
          لجميع العملاء أو المنتجات أو
          الخسائر، ويعتمد نطاقها على
          طبيعة المطالبة وأهلية العميل
          والكيان القانوني والخدمات التي
          حصل عليها.
        </Paragraph>

        <Paragraph>
          كذلك فإن إلغاء الترخيص لا يعني
          بالضرورة زوال حقوق العملاء
          المتعلقة بمعاملات سابقة بصورة
          تلقائية، كما أن وجود ترخيص
          بريطاني لا يمنح الحماية نفسها
          لحسابات مسجلة لدى كيانات أخرى
          خارج المملكة المتحدة.
        </Paragraph>

        <ClientChecklist />

        <Note title="التحذيرات من الشركات المنتحلة" tone="blue">
          يتضمن سجل FCA الخاص بشركة Admirals
          أيضاً إشعارات بشأن جهات تنتحل
          اسم الشركة أو بياناتها. وتتعلق
          هذه التحذيرات بالجهات المنتحلة،
          ولا ينبغي تفسيرها على أنها
          اتهامات للشركة الأصلية أو أسباب
          لطلب إلغاء ترخيصها.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8 – EDITORIAL ANALYSIS
      ====================================================== */}

      <ArticleSection
        id="editorial-analysis"
        eyebrow="التحليل التحريري"
        title="تحليل بروكر العرب: ماذا يعني الانسحاب المحتمل من بريطانيا؟"
      >

        <Paragraph>
          من منظور صناعة الوساطة المالية،
          يمثل طلب إلغاء ترخيص بريطاني
          استمر لأكثر من 13 عاماً تغيراً
          مهماً في الهيكل التنظيمي لشركة
          Admirals، خصوصاً بعد التغييرات
          التي طرأت على بعض تراخيصها
          الدولية خلال عامي 2025 و2026.
        </Paragraph>

        <Paragraph>
          وتواجه شركات الفوركس وعقود
          الفروقات تحدياً مستمراً يتمثل
          في تحقيق التوازن بين تكاليف
          الامتثال التنظيمي ومتطلبات رأس
          المال والقدرة على تحقيق عوائد
          مستدامة في الأسواق التي تعمل
          فيها.
        </Paragraph>

        <Paragraph>
          وفي حالة Admirals، تبرز أهمية
          متابعة قدرة المجموعة على تنفيذ
          إعادة الهيكلة، والمحافظة على
          استمرارية خدماتها، والوفاء
          بالتزاماتها تجاه العملاء خلال
          أي مرحلة انتقالية.
        </Paragraph>

        <Paragraph>
          ويرى فريق تحرير بروكر العرب أن
          تقييم الوضع التنظيمي لأي شركة
          تداول يجب أن يعتمد على تراخيصها
          الفعلية والمحدثة، والكيان القانوني
          الذي يقدم الخدمات، وليس فقط
          على تاريخ الشركة أو شهرة علامتها
          التجارية.
        </Paragraph>

        <Paragraph>
          ويبقى صدور قرار نهائي من هيئة
          FCA، إلى جانب أي إفصاحات رسمية
          جديدة من المجموعة بشأن ترتيبات
          العملاء البريطانيين، من أبرز
          التطورات التي تستحق المتابعة
          خلال الفترة المقبلة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9 – FAQ
      ====================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وأجوبة"
        title="الأسئلة الشائعة حول إلغاء ترخيص Admirals البريطاني"
      >

        <div className="space-y-3">

          <FAQItem question="هل ألغت هيئة FCA ترخيص شركة Admirals؟">
            لم يظهر الإلغاء النهائي في السجل
            الرسمي عند التحقق في 13 ديسمبر
            2026. وكانت حالة الشركة حينها
            Applied to Cancel، أي أنها
            تقدمت بطلب إلغاء الترخيص.
          </FAQItem>

          <FAQItem question="لماذا تتجه شركة Admirals للانسحاب من بريطانيا؟">
            يأتي الطلب بعد تغييرات سابقة
            في هيكل تراخيص المجموعة وعملياتها
            الدولية، لكن السجل التنظيمي
            البريطاني لا يحدد السبب التفصيلي
            لتقديم الطلب.
          </FAQItem>

          <FAQItem question="منذ متى تحمل Admirals الترخيص البريطاني؟">
            حصل الكيان البريطاني Admiral
            Markets UK Ltd على ترخيص FCA
            في يونيو 2013، ويحمل الرقم
            المرجعي 595450.
          </FAQItem>

          <FAQItem question="هل ألغت Admirals تراخيصها في دول أخرى؟">
            نعم، أعلنت المجموعة إلغاء
            تصريح كيانها في أبوظبي خلال
            نوفمبر 2025، كما دخل إلغاء
            ترخيص كيانها الإستوني حيز
            التنفيذ في 28 أبريل 2026.
            ولا يعني ذلك إلغاء جميع تراخيص
            المجموعة الدولية.
          </FAQItem>

          <FAQItem question="هل يعني إلغاء الترخيص إفلاس شركة Admirals؟">
            لا. تقديم طلب إلغاء الترخيص
            ليس إعلان إفلاس. كما أن تسجيل
            خسائر مالية لا يكفي وحده لإثبات
            تعثر الشركة أو عدم قدرتها على
            الوفاء بالتزاماتها المالية.
          </FAQItem>

          <FAQItem question="هل يتأثر عملاء Admirals في السعودية والإمارات؟">
            يعتمد التأثير على الكيان
            القانوني الذي تم تسجيل حساب
            التداول لديه. فإذا كان الحساب
            مسجلاً لدى كيان آخر، فلا يؤدي
            الطلب البريطاني تلقائياً إلى
            تغيير وضعه التنظيمي.
          </FAQItem>

          <FAQItem question="هل تبقى أموال العملاء محمية بعد طلب إلغاء الترخيص؟">
            تظل الشركة مطالبة بالالتزام
            بمعايير FCA في التعامل مع
            عملائها خلال مرحلة الطلب.
            ويعتمد نطاق أي حماية أو تعويض
            على الكيان القانوني وأهلية
            العميل وطبيعة المطالبة.
          </FAQItem>

          <FAQItem question="كم تستغرق إجراءات إلغاء ترخيص FCA؟">
            تشير الإجراءات العامة للهيئة
            إلى مدة تصل إلى ستة أشهر
            للطلبات المكتملة، وقد تصل إلى
            12 شهراً للطلبات غير المكتملة.
            ولم يتأكد موعد نهائي محدد
            لإلغاء ترخيص Admirals.
          </FAQItem>

          <FAQItem question="كيف يمكن التحقق من ترخيص Admirals البريطاني؟">
            يمكن البحث عن Admiral Markets
            UK Ltd في السجل الرسمي لهيئة
            الرقابة المالية البريطانية FCA
            باستخدام الرقم المرجعي 595450،
            ومراجعة أحدث حالة تنظيمية للشركة.
          </FAQItem>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 10 – SOURCES
      ====================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المراجع والتحقق"
        title="المصادر الرسمية والتحقق من المعلومات"
      >

        <Paragraph>
          يستند الخبر الأساسي إلى السجل
          الرسمي لهيئة الرقابة المالية
          البريطانية، والذي تحقق منه
          فريق تحرير بروكر العرب بتاريخ
          13 ديسمبر 2026.
        </Paragraph>

        <ArticleSources />

        <div className="my-5 rounded-[14px] border border-[#dce6ef] bg-white p-4 sm:p-5">

          <h3 className="mb-3 text-[15px] font-bold text-[#102747] sm:text-[17px]">
            وثائق رسمية استُخدمت للتحقق من خلفية الخبر
          </h3>

          <div className="space-y-3 text-[13px] leading-7 text-[#475569] sm:text-[14px]">

            <div className="border-b border-[#e3eaf1] pb-3">
              إفصاح Admirals Group AS بشأن
              إلغاء تصريح الخدمات المالية
              لكيانها في الإمارات، المنشور
              في نوفمبر 2025.
            </div>

            <div className="border-b border-[#e3eaf1] pb-3">
              إفصاح Admiral Markets AS بشأن
              إلغاء الترخيص الإستوني اعتباراً
              من 28 أبريل 2026.
            </div>

            <div className="border-b border-[#e3eaf1] pb-3">
              بيان هيئة الرقابة المالية
              الإستونية Finantsinspektsioon
              الصادر في 6 مايو 2026.
            </div>

            <div className="border-b border-[#e3eaf1] pb-3">
              التقرير المالي السنوي المدقق
              لمجموعة Admirals Group AS لعام
              2025، المنشور في 30 أبريل 2026.
            </div>

            <div>
              إرشادات هيئة FCA العامة الخاصة
              بإلغاء التراخيص والتسجيلات
              التنظيمية للشركات المالية.
            </div>

          </div>

        </div>

        <div className="mt-7 rounded-[12px] border border-[#e3eaf1] bg-[#f8fafc] p-4 sm:p-5">

          <p className="text-[12px] leading-7 text-[#64748b] sm:text-[13px]">

            <strong className="text-[#102747]">
              إخلاء المسؤولية:
            </strong>

            {" "}أعد فريق تحرير بروكر العرب
            هذا المحتوى لأغراض إخبارية
            وتثقيفية فقط. ولا يمثل توصية
            استثمارية أو حكماً على الملاءة
            المالية للشركة. وقد تتغير
            البيانات التنظيمية بعد تاريخ
            النشر، لذلك ينصح بالرجوع إلى
            السجلات الرسمية للجهات الرقابية
            للتحقق من أحدث المعلومات.

          </p>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}
