
import type { Metadata } from "next";
import Link from "next/link";

import EconomicCalendarTool from "../../components/EconomicCalendarTool";
import CentralBankRates from "../../components/CentralBankRates";

import {
  getEconomicCalendarEvents,
} from "./economic-calendar-data";

/* =========================================================
   BROKER ALARAB — ECONOMIC CALENDAR
   ARABIC PAGE
========================================================= */

export const revalidate = 300;

const SITE_URL = "https://brokeralarab.com";

const PAGE_URL =
  `${SITE_URL}/tools/economic-calendar`;

const EN_PAGE_URL =
  `${SITE_URL}/en/tools/economic-calendar`;

const PAGE_TITLE =
  "التقويم الاقتصادي اليوم وأخبار الفوركس";

const PAGE_DESCRIPTION =
  "تابع التقويم الاقتصادي اليوم وأهم أخبار الفوركس والذهب، ومواعيد صدور البيانات الاقتصادية والنتائج الفعلية والتوقعات حسب توقيت بلدك.";


/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {

  title: PAGE_TITLE,

  description: PAGE_DESCRIPTION,

  alternates: {

    canonical: PAGE_URL,

    languages: {
      ar: PAGE_URL,
      en: EN_PAGE_URL,
      "x-default": EN_PAGE_URL,
    },

  },

  openGraph: {

    title: PAGE_TITLE,

    description: PAGE_DESCRIPTION,

    url: PAGE_URL,

    siteName: "بروكر العرب",

    locale: "ar_AR",

    alternateLocale: ["en_US"],

    type: "website",

  },

  twitter: {

    card: "summary",

    title: PAGE_TITLE,

    description: PAGE_DESCRIPTION,

  },

  robots: {

    index: true,

    follow: true,

    googleBot: {

      index: true,

      follow: true,

      "max-image-preview": "large",

      "max-snippet": -1,

      "max-video-preview": -1,

    },

  },

};


/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const faqItems = [

  {

    question:
      "ما هو التقويم الاقتصادي؟",

    answer:
      "التقويم الاقتصادي، أو المفكرة الاقتصادية، هو جدول يعرض مواعيد صدور البيانات والمؤشرات الاقتصادية وقرارات البنوك المركزية التي قد تؤثر على حركة العملات والذهب والأسهم والسلع في الأسواق المالية العالمية.",

  },

  {

    question:
      "ما أهم الأخبار الاقتصادية اليوم؟",

    answer:
      "تختلف أهم الأخبار الاقتصادية من يوم إلى آخر. ويمكنك تحديد الأخبار مرتفعة الأهمية من خلال التقويم الاقتصادي لبروكر العرب باستخدام فلتر الأهمية، ومتابعة الخبر المهم القادم والوقت المتبقي على صدوره.",

  },

  {

    question:
      "ما أهم الأخبار الاقتصادية المؤثرة على الفوركس؟",

    answer:
      "تشمل أبرز الأخبار المؤثرة على سوق الفوركس قرارات أسعار الفائدة، وتقرير الوظائف الأمريكية غير الزراعية NFP، ومؤشر أسعار المستهلكين CPI، وبيانات البطالة والناتج المحلي الإجمالي ومبيعات التجزئة ومؤشرات مديري المشتريات.",

  },

  {

    question:
      "ما أهم الأخبار الاقتصادية المؤثرة على الذهب؟",

    answer:
      "يتأثر الذهب بصورة خاصة بقرارات الاحتياطي الفيدرالي الأمريكي وبيانات التضخم والتوظيف وعوائد السندات الأمريكية. وقد تؤدي البيانات المخالفة لتوقعات الأسواق إلى تحركات سعرية ملحوظة في الذهب.",

  },

  {

    question:
      "كيف أقرأ التقويم الاقتصادي؟",

    answer:
      "ابدأ بمراجعة موعد صدور الخبر والعملة المرتبطة به ودرجة أهميته، ثم قارن القراءة الفعلية بالتوقعات والقراءة السابقة. ويمكنك الاطلاع على شرح المؤشرات الاقتصادية المتاح داخل الجدول لفهم تأثيرها المحتمل على الأسواق.",

  },

  {

    question:
      "ما الفرق بين الفعلي والمتوقع والسابق في التقويم الاقتصادي؟",

    answer:
      "الفعلي هو القيمة المنشورة للمؤشر بعد صدوره، والمتوقع هو تقدير السوق للنتيجة القادمة، أما السابق فهو القراءة المنشورة للفترة السابقة. وقد تتم مراجعة القراءات السابقة أو تعديل التوقعات قبل صدور الخبر.",

  },

  {

    question:
      "ماذا تعني الألوان في التقويم الاقتصادي؟",

    answer:
      "تشير الألوان المستخدمة في درجة الأهمية إلى التأثير المحتمل للخبر، حيث يمثل الأحمر الأخبار مرتفعة الأهمية، والبرتقالي المتوسطة، والأصفر المنخفضة. أما ألوان القراءات الرقمية فتوضح المقارنة بين الفعلي والمتوقع أو بين المتوقع والسابق، ولا تمثل بالضرورة اتجاه حركة السوق.",

  },

  {

    question:
      "هل يمكن متابعة التقويم الاقتصادي بتوقيت السعودية؟",

    answer:
      "نعم، يتعرف التقويم الاقتصادي تلقائياً على المنطقة الزمنية لجهازك، ويمكنك اختيار توقيت السعودية أو الإمارات أو الكويت أو مصر أو غيرها من المناطق الزمنية المتاحة.",

  },

  {

    question:
      "هل يتم تحديث نتائج الأخبار الاقتصادية تلقائياً؟",

    answer:
      "تُعرض النتائج الفعلية والتوقعات المحدثة عند توفرها لدى مزود البيانات. ويفحص التقويم البيانات المتاحة بصورة دورية دون الحاجة إلى إعادة تحميل الصفحة. وقد تتأخر بعض النتائج أو تخضع للمراجعة من الجهة المصدرة.",

  },

  {

    question:
      "هل يمكن الاطلاع على التقويم الاقتصادي للأسبوع القادم؟",

    answer:
  "نعم، يمكنك التنقل بين الأسبوع الماضي والأسبوع الحالي والأسبوع القادم، واختيار أي يوم من أيام الأسبوع لعرض الأخبار الاقتصادية الخاصة به، وفق البيانات والمواعيد المتاحة.",

  },

  {

    question:
      "هل تؤثر الأخبار الاقتصادية دائماً على العملات بالطريقة نفسها؟",

    answer:
      "لا، تختلف استجابة الأسواق بحسب توقعات المتداولين والظروف الاقتصادية والسياسة النقدية والسيولة والبيانات المصاحبة للخبر. لذلك لا يمكن اعتبار نتيجة أي مؤشر اقتصادي ضماناً لاتجاه سعري محدد.",

  },

];


/* =========================================================
   ECONOMIC INDICATORS
========================================================= */

const indicators = [

  {

    name: "قرارات أسعار الفائدة",

    code: "Interest Rates",

    text:
      "تؤثر قرارات البنوك المركزية وتوقعات السياسة النقدية المستقبلية على عوائد السندات وتدفقات رؤوس الأموال وأسعار صرف العملات. وتعد اجتماعات الاحتياطي الفيدرالي من أبرز الأحداث التي يتابعها متداولو الذهب والدولار.",

  },

  {

    name: "الوظائف الأمريكية غير الزراعية",

    code: "NFP",

    text:
      "يقيس التقرير التغير في عدد الوظائف بالقطاعات غير الزراعية في الولايات المتحدة، ويساعد على تقييم قوة سوق العمل وتوقعات السياسة النقدية الأمريكية.",

  },

  {

    name: "مؤشر أسعار المستهلكين",

    code: "CPI",

    text:
      "يقيس التغير في أسعار السلع والخدمات التي تستهلكها الأسر، ويعد من أبرز مؤشرات التضخم التي تؤثر على توقعات أسعار الفائدة وحركة العملات.",

  },

  {

    name: "مؤشر أسعار نفقات الاستهلاك الشخصي",

    code: "PCE",

    text:
      "يعد من المقاييس الرئيسية للتضخم التي يتابعها الاحتياطي الفيدرالي عند تقييم السياسة النقدية، وقد تؤثر نتائجه على توقعات الفائدة والدولار والذهب.",

  },

  {

    name: "معدل البطالة",

    code: "Unemployment Rate",

    text:
      "يقيس نسبة العاطلين عن العمل من إجمالي القوى العاملة وفق التعريف الإحصائي المعتمد، ويساعد على تقييم أوضاع سوق العمل والنشاط الاقتصادي.",

  },

  {

    name: "الناتج المحلي الإجمالي",

    code: "GDP",

    text:
      "يقيس قيمة السلع والخدمات النهائية المنتجة داخل الاقتصاد خلال فترة محددة، ويساعد المتداولين على تقييم قوة النمو ومخاطر التباطؤ الاقتصادي.",

  },

  {

    name: "مؤشر مديري المشتريات",

    code: "PMI",

    text:
      "يعكس أوضاع النشاط الاقتصادي في القطاعات الصناعية والخدمية. وتشير القراءة الأعلى من 50 عادة إلى توسع النشاط، بينما تشير القراءة الأقل من 50 إلى انكماشه.",

  },

  {

    name: "مبيعات التجزئة",

    code: "Retail Sales",

    text:
      "تساعد بيانات مبيعات التجزئة على تقييم قوة الإنفاق الاستهلاكي والطلب المحلي، وقد تؤثر على توقعات النمو والسياسة النقدية.",

  },

  {

    name: "مخزونات النفط الخام الأمريكية",

    code: "Crude Oil Inventories",

    text:
      "تساعد بيانات المخزونات على تقييم التوازن بين العرض والطلب في سوق الطاقة، وقد تؤثر على أسعار النفط والعملات المرتبطة باقتصادات الدول المصدرة للطاقة.",

  },

];


/* =========================================================
   CALENDAR READING GUIDE
========================================================= */

const readingGuide = [

  {

    title: "موعد صدور الخبر",

    text:
      "وقت نشر البيانات الاقتصادية حسب المنطقة الزمنية التي يحددها المتداول.",

  },

  {

    title: "الدولة والعملة",

    text:
      "الدولة التي يصدر عنها المؤشر الاقتصادي والعملة المرتبطة باقتصادها.",

  },

  {

    title: "درجة الأهمية",

    text:
      "تصنيف التأثير المحتمل للخبر على الأسواق إلى مرتفع ومتوسط ومنخفض.",

  },

  {

    title: "القراءة الفعلية",

    text:
      "النتيجة المنشورة للمؤشر الاقتصادي بعد صدوره، عند توفرها لدى مزود البيانات.",

  },

  {

    title: "التوقعات",

    text:
      "تقديرات السوق للقراءة القادمة، والتي يمكن مقارنتها بالنتيجة الفعلية.",

  },

  {

    title: "القراءة السابقة",

    text:
      "النتيجة المنشورة للفترة السابقة، والتي قد تخضع للمراجعة لاحقاً.",

  },

];


/* =========================================================
   RELATED ARTICLES
========================================================= */

const relatedArticles = [

  {

    title: "تأثير التضخم الأمريكي على أسعار الذهب",

    description:
      "العلاقة بين بيانات التضخم والفائدة والدولار الأمريكي وأسعار الذهب.",

    href:
      "/articles/us-inflation-impact-on-gold",

  },

  {

    title: "كيف يتفاعل الذهب مع قرارات الفيدرالي؟",

    description:
      "تأثير السياسة النقدية الأمريكية وقرارات الفائدة على أسواق الذهب.",

    href:
      "/articles/gold-reaction-fed-decisions",

  },

  {

    title: "أفضل أوقات تداول الذهب",

    description:
      "تعرف على جلسات التداول وفترات النشاط والسيولة في سوق الذهب.",

    href:
      "/articles/best-time-to-trade-gold",

  },

  {

    title: "كيفية تداول الذهب للمبتدئين",

    description:
      "دليل لفهم تداول الذهب وإدارة المخاطر وحجم الصفقات.",

    href:
      "/articles/gold-trading-for-beginners",

  },

];


/* =========================================================
   RELATED TOOLS
========================================================= */

const relatedTools = [

  {

    title: "ساعات تداول الفوركس",

    description:
      "مواعيد فتح وإغلاق الأسواق وجلسات التداول العالمية.",

    href: "/tools/market-hours",

  },

  {

    title: "حاسبة إدارة المخاطر",

    description:
      "احسب قيمة المخاطرة المالية قبل فتح صفقات التداول.",

    href: "/tools/risk-calculator",

  },

  {

    title: "حاسبة حجم الصفقة",

    description:
      "احسب حجم عقد التداول وفق رأس المال ومستوى المخاطرة.",

    href: "/tools/lot-size-calculator",

  },

  {

    title: "حاسبة قيمة النقطة",

    description:
      "احسب قيمة النقطة لأزواج العملات المختلفة.",

    href: "/tools/pip-calculator",

  },

];





/* =========================================================
   STRUCTURED DATA
========================================================= */

const structuredData = {

  "@context": "https://schema.org",

  "@graph": [

    {

      "@type": "WebPage",

      "@id": `${PAGE_URL}#webpage`,

      url: PAGE_URL,

      name: PAGE_TITLE,

      description: PAGE_DESCRIPTION,

      inLanguage: "ar",

      isPartOf: {

        "@id": `${SITE_URL}/#website`,

      },

      publisher: {

        "@id": `${SITE_URL}/#organization`,

      },

      breadcrumb: {

        "@id": `${PAGE_URL}#breadcrumb`,

      },

      mainEntity: {

        "@id": `${PAGE_URL}#economic-calendar`,

      },

      about: [

        {

          "@type": "Thing",

          name: "التقويم الاقتصادي",

        },

        {

          "@type": "Thing",

          name: "المفكرة الاقتصادية",

        },

        {

          "@type": "Thing",

          name: "Economic Indicators",

        },

        {

          "@type": "Thing",

          name: "Foreign Exchange Market",

        },

        {

          "@type": "Thing",

          name: "Monetary Policy",

        },

      ],

    },

    {

      "@type": "WebApplication",

      "@id": `${PAGE_URL}#economic-calendar`,

      name:
        "التقويم الاقتصادي لبروكر العرب",

      alternateName:
        "Broker Alarab Economic Calendar",

      url: PAGE_URL,

      description: PAGE_DESCRIPTION,

      applicationCategory:
        "FinanceApplication",

      operatingSystem: "Any",

      browserRequirements:
        "Requires a modern web browser",

      isAccessibleForFree: true,

      inLanguage: "ar",

      provider: {

        "@id": `${SITE_URL}/#organization`,

      },

      offers: {

        "@type": "Offer",

        price: "0",

        priceCurrency: "USD",

      },

      featureList: [

        "التقويم الاقتصادي اليومي والأسبوعي",

        "عرض النتائج الفعلية للأخبار الاقتصادية",

        "عرض التوقعات والقراءات السابقة",

        "التحديث الدوري للبيانات",

        "عرض الأخبار حسب التوقيت المحلي",

        "فلترة الأخبار حسب الدولة والعملة",

        "فلترة الأحداث حسب درجة الأهمية",

        "عرض أحداث الأسبوع الماضي والقادم",

        "العد التنازلي للخبر المهم القادم",

        "شرح المؤشرات الاقتصادية وتأثيرها المحتمل",

      ],

    },

    {

      "@type": "BreadcrumbList",

      "@id": `${PAGE_URL}#breadcrumb`,

      itemListElement: [

        {

          "@type": "ListItem",

          position: 1,

          name: "بروكر العرب",

          item: SITE_URL,

        },

        {

          "@type": "ListItem",

          position: 2,

          name: "أدوات التداول",

          item: `${SITE_URL}/tools`,

        },

        {

          "@type": "ListItem",

          position: 3,

          name: "التقويم الاقتصادي",

          item: PAGE_URL,

        },

      ],

    },

    {

      "@type": "FAQPage",

      "@id": `${PAGE_URL}#faq`,

      inLanguage: "ar",

      mainEntity: faqItems.map((item) => ({

        "@type": "Question",

        name: item.question,

        acceptedAnswer: {

          "@type": "Answer",

          text: item.answer,

        },

      })),

    },

  ],

};


/* =========================================================
   SHARED STYLE CLASSES
========================================================= */

const containerClass =
  "mx-auto w-full max-w-[1520px] px-1.5 sm:px-5 lg:px-7 xl:px-8";

const panelClass =
  "min-w-0 overflow-hidden rounded-[16px] border border-slate-200 bg-white sm:rounded-[20px]";

const headingClass =
  "text-[19px] font-black leading-[1.5] text-[#102747] sm:text-[25px]";

const paragraphClass =
  "text-[13px] font-medium leading-[1.95] text-slate-600 sm:text-[14px]";


/* =========================================================
   MAIN PAGE
========================================================= */

export default async function EconomicCalendarPage() {

  const events = await getEconomicCalendarEvents();

  return (

    <main
      dir="rtl"
      className="min-h-screen bg-[#f4f7fb] text-[#0f172a]"
    >

      {/* STRUCTURED DATA */}

      <script

        type="application/ld+json"

        dangerouslySetInnerHTML={{

          __html: JSON.stringify(
            structuredData
          ).replace(/</g, "\\u003c"),

        }}

      />


      {/* ===================================================
          01 — COMPACT PAGE HEADER
      =================================================== */}

      <section className="border-b border-slate-200 bg-white">

        <div className={`${containerClass} py-3 sm:py-4`}>

          {/* BREADCRUMB */}

          <nav

            aria-label="مسار التنقل"

            className="mb-2 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold text-slate-500 sm:text-[11px]"

          >

            <Link
              href="/"
              className="hover:text-brand-600"
            >
              الرئيسية
            </Link>

            <span className="text-slate-300">
              /
            </span>

            <Link
              href="/tools"
              className="hover:text-brand-600"
            >
              أدوات التداول
            </Link>

            <span className="text-slate-300">
              /
            </span>

            <span
              aria-current="page"
              className="text-slate-700"
            >
              التقويم الاقتصادي
            </span>

          </nav>


          {/* MAIN HEADING */}

          <h1 className="text-[30px] font-black leading-[1.3] tracking-tight text-[#091b32] sm:text-[33px] lg:text-[52px] lg:leading-[1.2]">

            التقويم الاقتصادي

            <span className="text-brand-600">
              {" "}اليوم
            </span>

          </h1>


          {/* SHORT INTRODUCTION */}

          <p className="mt-2.5 max-w-[1100px] text-[13px] font-medium leading-[1.9] text-slate-600 sm:mt-1.5 sm:text-[13px] sm:leading-7 lg:mt-4 lg:text-[16px] lg:leading-8">

         تابع المفكرة الاقتصادية وأهم أخبار الفوركس والذهب،
ومواعيد صدور البيانات الاقتصادية والنتائج الفعلية
والتوقعات حسب توقيت بلدك.

          </p>


          {/* QUICK NAVIGATION — DESKTOP */}

          <nav

            aria-label="أقسام التقويم الاقتصادي"

            className="mt-3 hidden flex-wrap items-center gap-4 border-t border-slate-100 pt-2 text-[11px] font-bold text-brand-600 sm:flex"

          >

            <a
              href="#economic-calendar"
              className="hover:underline"
            >
              المفكرة الاقتصادية
            </a>

<a
  href="#central-bank-rates"
  className="hover:underline"
>
  أسعار الفائدة العالمية
</a>
            <a
              href="#economic-indicators"
              className="hover:underline"
            >
              أهم المؤشرات الاقتصادية
            </a>

            <a
              href="#calendar-guide"
              className="hover:underline"
            >
              كيفية قراءة الأخبار
            </a>

            <a
              href="#faq"
              className="hover:underline"
            >
              الأسئلة الشائعة
            </a>

          </nav>

        </div>

      </section>


      {/* ===================================================
          02 — ECONOMIC CALENDAR
      =================================================== */}

      <section

        id="economic-calendar"

        className={`${containerClass} scroll-mt-24 py-2.5 sm:py-4`}

      >

        <EconomicCalendarTool
  language="ar"
  events={events}
/>

</section>


{/* ===================================================
    GLOBAL CENTRAL BANK INTEREST RATES
=================================================== */}

<div className={`${containerClass} pb-4`}>

  <CentralBankRates language="ar" />

</div>


      {/* ===================================================
          03 — ABOUT THE ECONOMIC CALENDAR
      =================================================== */}

      <section className={`${containerClass} pb-4`}>

        <div className={`${panelClass} p-4 sm:p-6`}>

          <h2 className={headingClass}>

            ما هو التقويم الاقتصادي للفوركس؟

          </h2>

          <p className={`mt-3 ${paragraphClass}`}>

            التقويم الاقتصادي، المعروف أيضاً باسم
            المفكرة الاقتصادية أو الأجندة الاقتصادية،
            هو أداة تساعد المتداولين على متابعة
            مواعيد صدور البيانات الاقتصادية وقرارات
            البنوك المركزية حول العالم، والتي قد تؤثر
            على أسعار العملات والذهب والأسهم والنفط
            وغيرها من الأصول المالية.

          </p>

          <p className={`mt-3 ${paragraphClass}`}>

            يتيح التقويم الاقتصادي لبروكر العرب متابعة
            أخبار اليوم والأسبوع، والاطلاع على النتائج
            الفعلية والتوقعات والقراءات السابقة عند
            توفرها، إلى جانب تصنيف الأحداث حسب درجة
            أهميتها وشرح تأثير أبرز المؤشرات الاقتصادية.

          </p>

          <p className={`mt-3 ${paragraphClass}`}>

            يستفيد متداولو التحليل الأساسي والفني من
            المفكرة الاقتصادية في معرفة الفترات التي
            قد تشهد ارتفاعاً في التقلبات وتغيراً في
            مستويات السيولة وفروقات الأسعار، خصوصاً
            عند صدور البيانات الاقتصادية المهمة.

          </p>

        </div>

      </section>


      {/* ===================================================
          04 — ECONOMIC INDICATORS
      =================================================== */}

      <section

        id="economic-indicators"

        className={`${containerClass} scroll-mt-24 pb-4`}

      >

        <div className={panelClass}>

          <div className="border-b border-slate-100 bg-[#f8fafc] p-4 sm:p-6">

            <h2 className={headingClass}>

              أهم الأخبار الاقتصادية المؤثرة على الفوركس والذهب

            </h2>

            <p className={`mt-2 ${paragraphClass}`}>

              تعرف على المؤشرات الاقتصادية الرئيسية
              التي يراقبها المتداولون لتقييم حالة الاقتصاد
              وتوقعات أسعار الفائدة والسياسة النقدية.

            </p>

          </div>

          
<div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:gap-3 sm:p-5 xl:grid-cols-3">

  {indicators.map((item) => (

    <article
      key={item.code}
      className="min-w-0 rounded-xl border border-slate-200 bg-[#fbfdff] p-3 sm:p-4"
    >

      {/* INDICATOR CODE AND TITLE */}

      <div className="flex min-w-0 items-center gap-2.5">

        <span
          dir="ltr"
          className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-blue-50 px-2 py-1.5 text-[10px] font-black leading-4 text-brand-600"
        >

          {item.code}

        </span>

        <h3 className="min-w-0 text-[13px] font-black leading-6 text-[#102747] sm:text-[15px] sm:leading-7">

          {item.name}

        </h3>

      </div>

      {/* INDICATOR DESCRIPTION */}

      <p className="mt-2 text-[12px] font-medium leading-7 text-slate-600">

        {item.text}

      </p>

    </article>

  ))}

</div>


        </div>

      </section>


      {/* ===================================================
          05 — HOW TO READ THE CALENDAR
      =================================================== */}

      <section

        id="calendar-guide"

        className={`${containerClass} scroll-mt-24 pb-4`}

      >

        <div className={panelClass}>

          <div className="border-b border-slate-100 bg-[#f8fafc] p-4 sm:p-6">

            <h2 className={headingClass}>

              كيفية قراءة التقويم الاقتصادي

            </h2>

            <p className={`mt-2 ${paragraphClass}`}>

              يتضمن جدول الأخبار الاقتصادية مجموعة من
              المعلومات التي تساعدك على متابعة البيانات
              ومقارنتها بتوقعات الأسواق.

            </p>

          </div>

          <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-3 sm:p-5 lg:grid-cols-3">

            {readingGuide.map((item, index) => (

              <article

                key={item.title}

                className="rounded-xl border border-slate-200 bg-[#fbfdff] p-3 sm:p-4"

              >

                <div className="flex items-center gap-2.5">

  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[12px] font-black text-brand-600">

    {String(index + 1).padStart(2, "0")}

  </span>

  <h3 className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">

    {item.title}

  </h3>

</div>

                <p className="mt-1.5 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                  {item.text}

                </p>

              </article>

            ))}

          </div>


          {/* PRACTICAL EXAMPLE */}

          <div className="mx-3 mb-3 rounded-xl border border-blue-100 bg-[#f1f6fd] p-4 sm:mx-5 sm:mb-5">

            <h3 className="text-[14px] font-black text-[#102747]">

              مثال على قراءة خبر اقتصادي

            </h3>

            <p className="mt-2 text-[12px] leading-7 text-slate-600">

              إذا كانت توقعات السوق لمؤشر التضخم
              الأمريكي 2.8%، وكانت القراءة السابقة
              2.6%، ثم صدرت النتيجة الفعلية عند 3.0%،
              فإن التضخم يكون قد تجاوز التوقعات.

              وقد يؤثر ذلك على توقعات أسعار الفائدة،
              لكن اتجاه الدولار والذهب يعتمد أيضاً
              على ظروف السوق والبيانات المصاحبة.

            </p>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">

              <div className="rounded-lg border border-blue-100 bg-white p-3">

                <div className="text-[10px] font-bold text-slate-500">

                  الفعلي

                </div>

                <div

                  dir="ltr"

                  className="mt-1 text-[20px] font-black text-emerald-600"

                >

                  3.0%

                </div>

              </div>

              <div className="rounded-lg border border-blue-100 bg-white p-3">

                <div className="text-[10px] font-bold text-slate-500">

                  المتوقع

                </div>

                <div

                  dir="ltr"

                  className="mt-1 text-[20px] font-black text-[#102747]"

                >

                  2.8%

                </div>

              </div>

              <div className="rounded-lg border border-blue-100 bg-white p-3">

                <div className="text-[10px] font-bold text-slate-500">

                  السابق

                </div>

                <div

                  dir="ltr"

                  className="mt-1 text-[20px] font-black text-[#102747]"

                >

                  2.6%

                </div>

              </div>

            </div>

            <p className="mt-2 text-[10px] text-slate-500">

              مثال تعليمي افتراضي وليس بيانات اقتصادية حالية.

            </p>

          </div>

        </div>

      </section>


      {/* ===================================================
          06 — IMPORTANCE LEVELS
      =================================================== */}

      <section className={`${containerClass} pb-4`}>

        <div className={`${panelClass} p-4 sm:p-6`}>

          <h2 className={headingClass}>

            درجات أهمية الأخبار الاقتصادية

          </h2>

          <p className={`mt-2 ${paragraphClass}`}>

            يساعد تصنيف الأخبار على تحديد الأحداث
            التي تستحق المتابعة وفق طبيعة الأصول
            والأسواق التي يتداولها المستثمر.

          </p>

          <div className="mt-4 grid gap-2.5 md:grid-cols-3">

            {[

              {

                title: "أخبار مرتفعة الأهمية",

                color: "border-red-100 bg-red-50/60",

                dot: "bg-red-500",

                text:
                  "مثل قرارات الفائدة وبيانات التضخم الرئيسية والوظائف الأمريكية، وقد تؤدي إلى ارتفاع ملحوظ في تقلبات الأسواق.",

              },

              {

                title: "أخبار متوسطة الأهمية",

                color: "border-orange-100 bg-orange-50/60",

                dot: "bg-orange-400",

                text:
                  "تشمل بعض مؤشرات النشاط الاقتصادي وسوق العمل وتصريحات المسؤولين في البنوك المركزية.",

              },

              {

                title: "أخبار منخفضة الأهمية",

                color: "border-amber-100 bg-amber-50/60",

                dot: "bg-amber-400",

                text:
                  "تشمل بعض المؤشرات الثانوية والبيانات التي يكون تأثيرها المباشر محدوداً في الظروف المعتادة.",

              },

            ].map((item) => (

              <article

                key={item.title}

                className={`rounded-xl border p-4 ${item.color}`}

              >

                <h3 className="flex items-center gap-2 text-[13px] font-black text-[#102747]">

                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`} />

                  {item.title}

                </h3>

                <p className="mt-2 text-[12px] leading-7 text-slate-600">

                  {item.text}

                </p>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================
          07 — TRADING RISKS
      =================================================== */}

      <section className={`${containerClass} pb-4`}>

        <div className={`${panelClass} p-4 sm:p-6`}>

          <h2 className={headingClass}>

            مخاطر التداول وقت صدور الأخبار الاقتصادية

          </h2>

          <p className={`mt-3 ${paragraphClass}`}>

            قد ترتفع تقلبات الأسواق المالية عند
            صدور البيانات الاقتصادية المهمة، خصوصاً
            عندما تختلف النتائج الفعلية بشكل ملحوظ
            عن توقعات السوق.

            ومن المهم فهم مخاطر التداول خلال هذه
            الفترات قبل اتخاذ أي قرار استثماري.

          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">

            {[

              {

                title: "اتساع فروقات الأسعار",

                text:
                  "قد ترتفع فروقات أسعار البيع والشراء خلال فترات التقلبات وانخفاض السيولة.",

              },

              {

                title: "الانزلاق السعري",

                text:
                  "قد يتم تنفيذ أوامر التداول بأسعار تختلف عن الأسعار المطلوبة.",

              },

              {

                title: "التحركات المفاجئة",

                text:
                  "قد تتغير اتجاهات الأسعار بسرعة نتيجة صدور بيانات غير متوقعة.",

              },

              {

                title: "الرافعة المالية",

                text:
                  "يمكن للرافعة المالية مضاعفة أثر التحركات السعرية على رأس المال.",

              },

            ].map((item) => (

              <article

                key={item.title}

                className="rounded-xl border border-slate-100 bg-[#f8fafc] p-3 sm:p-4"

              >

                <h3 className="text-[12px] font-black leading-6 text-[#102747] sm:text-[14px]">

                  {item.title}

                </h3>

                <p className="mt-2 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                  {item.text}

                </p>

              </article>

            ))}

          </div>

          <Link

            href="/tools/risk-calculator"

            className="mt-4 inline-flex rounded-lg bg-brand-600 px-4 py-2.5 text-[12px] font-black text-white transition hover:opacity-90"

          >

            حاسبة إدارة المخاطر

          </Link>

        </div>

      </section>


      {/* ===================================================
          08 — RELATED ARTICLES
      =================================================== */}

      <section className={`${containerClass} pb-4`}>

        <div className={panelClass}>

          <div className="border-b border-slate-100 p-4 sm:p-5">

            <h2 className={headingClass}>

              مقالات عن الأخبار الاقتصادية والأسواق

            </h2>

          </div>

          <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">

            {relatedArticles.map((item) => (

              <Link

                key={item.href}

                href={item.href}

                className="group flex flex-col rounded-xl border border-slate-200 bg-[#fbfdff] p-4 transition hover:border-brand-300 hover:bg-blue-50/30"

              >

                <h3 className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-brand-600">

                  {item.title}

                </h3>

                <p className="mb-3 mt-2 flex-1 text-[12px] leading-6 text-slate-500">

                  {item.description}

                </p>

                <span className="border-t border-slate-100 pt-2 text-[11px] font-black text-brand-600">

                  اقرأ المزيد ←

                </span>

              </Link>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================
          09 — RELATED TOOLS
      =================================================== */}

      <section className={`${containerClass} pb-4`}>

        <div className={panelClass}>

          <div className="border-b border-slate-100 p-4 sm:p-5">

            <h2 className={headingClass}>

              أدوات تداول قد تهمك

            </h2>

          </div>

          <div className="grid grid-cols-2 gap-2.5 p-3 sm:p-5 xl:grid-cols-4">

            {relatedTools.map((item) => (

              <Link

                key={item.href}

                href={item.href}

                className="group rounded-xl border border-slate-200 bg-[#fbfdff] p-3 transition hover:border-brand-300 sm:p-4"

              >

                <h3 className="text-[13px] font-black leading-6 text-[#102747] group-hover:text-brand-600">

                  {item.title}

                </h3>

                <p className="mt-2 text-[11px] leading-6 text-slate-500 sm:text-[12px]">

                  {item.description}

                </p>

                <span className="mt-3 block text-[11px] font-black text-brand-600">

                  استخدام الأداة ←

                </span>

              </Link>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================
          10 — FAQ
      =================================================== */}

      <section

        id="faq"

        className={`${containerClass} scroll-mt-24 pb-4`}

      >

        <div className={panelClass}>

          <div className="border-b border-slate-100 bg-[#f8fafc] p-4 sm:p-5">

            <h2 className={headingClass}>

              الأسئلة الشائعة حول التقويم الاقتصادي

            </h2>

          </div>

          <div className="space-y-2 p-3 sm:p-5">

            {faqItems.map((item) => (

              <details

                key={item.question}

                className="group rounded-xl border border-slate-200 bg-white"

              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-3 text-[13px] font-black leading-6 text-[#102747] sm:p-4 [&::-webkit-details-marker]:hidden">

                  {item.question}

                  <span className="shrink-0 text-lg text-brand-600 transition group-open:rotate-45">

                    +

                  </span>

                </summary>

                <p className="border-t border-slate-100 px-3 py-3 text-[12px] leading-7 text-slate-600 sm:px-4 sm:text-[13px]">

                  {item.answer}

                </p>

              </details>

            ))}

          </div>

        </div>

      </section>


      
      {/* ===================================================
          11 — SOURCES AND METHODOLOGY
      =================================================== */}

      <section className={`${containerClass} pb-5 sm:pb-8`}>

        <div className={`${panelClass} p-4 sm:p-5`}>

          <h2 className="text-[17px] font-black leading-7 text-[#102747] sm:text-[22px]">

            مصادر البيانات ومنهجية التقويم الاقتصادي

          </h2>

          <p className="mt-2 text-[12px] font-medium leading-7 text-slate-600 sm:text-[13px]">

            يعتمد التقويم الاقتصادي لبروكر العرب على بيانات

            {" "}

            <a
              href="https://www.financecalendar.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand-600 hover:underline"
            >

              Finance Calendar

            </a>

            ، مع ترجمة الأخبار وإعداد شروحات المؤشرات
            الاقتصادية من خلال بروكر العرب.
            يتم تحديث البيانات بصورة دورية، وقد تتأخر
            بعض النتائج أو تخضع للمراجعة.

          </p>

          <div className="mt-3 border-t border-slate-200 pt-3">

            <p className="text-[11px] leading-6 text-slate-500 sm:text-[12px]">

              التقويم الاقتصادي أداة معلوماتية وتعليمية،
              ولا يمثل توصيات بالشراء أو البيع.
              يجب التحقق من البيانات لدى الجهات الرسمية
              قبل اتخاذ قرارات التداول.

            </p>

          </div>

        </div>

      </section>


    </main>

  );

}
