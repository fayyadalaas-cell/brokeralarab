import type { Metadata } from "next";
import Link from "next/link";

import EconomicCalendarTool from "../../components/EconomicCalendarTool";
import CentralBankRates from "../../components/CentralBankRates";

import { getEconomicCalendarEvents } from "./economic-calendar-data";

/* =========================================================
   BROKER ALARAB — ECONOMIC CALENDAR
   ARABIC PAGE
========================================================= */

export const revalidate = 300;

const SITE_URL = "https://brokeralarab.com";

const PAGE_URL = `${SITE_URL}/tools/economic-calendar`;

const EN_PAGE_URL = `${SITE_URL}/en/tools/economic-calendar`;

const PAGE_TITLE = "التقويم الاقتصادي اليوم وأخبار الفوركس";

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
    question: "ما هو التقويم الاقتصادي؟",

    answer:
      "التقويم الاقتصادي، أو المفكرة الاقتصادية، هو جدول يعرض مواعيد صدور البيانات والمؤشرات الاقتصادية وقرارات البنوك المركزية التي قد تؤثر على حركة العملات والذهب والأسهم والسلع في الأسواق المالية العالمية.",
  },

  {
    question: "ما أهم الأخبار الاقتصادية اليوم؟",

    answer:
"تختلف أهم الأخبار الاقتصادية من يوم إلى آخر. ويمكنك تحديد الأخبار مرتفعة الأهمية من خلال التقويم الاقتصادي لبروكر العرب باستخدام فلتر الأهمية، ومتابعة مواعيد صدور الأخبار القادمة حسب توقيت بلدك.",  },

  {
    question: "ما أهم الأخبار الاقتصادية المؤثرة على الفوركس؟",

    answer:
      "تشمل أبرز الأخبار المؤثرة على سوق الفوركس قرارات أسعار الفائدة، وتقرير الوظائف الأمريكية غير الزراعية NFP، ومؤشر أسعار المستهلكين CPI، وبيانات البطالة والناتج المحلي الإجمالي ومبيعات التجزئة ومؤشرات مديري المشتريات.",
  },

  {
    question: "ما أهم الأخبار الاقتصادية المؤثرة على الذهب؟",

    answer:
      "يتأثر الذهب بصورة خاصة بقرارات الاحتياطي الفيدرالي الأمريكي وبيانات التضخم والتوظيف وعوائد السندات الأمريكية. وقد تؤدي البيانات المخالفة لتوقعات الأسواق إلى تحركات سعرية ملحوظة في الذهب.",
  },

  {
    question: "كيف أقرأ التقويم الاقتصادي؟",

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
    question: "ماذا تعني الألوان في التقويم الاقتصادي؟",

    answer:
      "تشير الألوان المستخدمة في درجة الأهمية إلى التأثير المحتمل للخبر، حيث يمثل الأحمر الأخبار مرتفعة الأهمية، والبرتقالي المتوسطة، والأصفر المنخفضة. أما ألوان القراءات الرقمية فتوضح المقارنة بين الفعلي والمتوقع أو بين المتوقع والسابق، ولا تمثل بالضرورة اتجاه حركة السوق.",
  },

  {
    question: "هل يمكن متابعة التقويم الاقتصادي بتوقيت السعودية؟",

    answer:
      "نعم، يتعرف التقويم الاقتصادي تلقائياً على المنطقة الزمنية لجهازك، ويمكنك اختيار توقيت السعودية أو الإمارات أو الكويت أو مصر أو غيرها من المناطق الزمنية المتاحة.",
  },

  {
    question: "هل يتم تحديث نتائج الأخبار الاقتصادية تلقائياً؟",

    answer:
      "تُعرض النتائج الفعلية والتوقعات المحدثة عند توفرها لدى مزود البيانات. ويفحص التقويم البيانات المتاحة بصورة دورية دون الحاجة إلى إعادة تحميل الصفحة. وقد تتأخر بعض النتائج أو تخضع للمراجعة من الجهة المصدرة.",
  },

  {
    question: "هل يمكن الاطلاع على التقويم الاقتصادي للأسبوع القادم؟",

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

    href: "/articles/us-inflation-impact-on-gold",
  },

  {
    title: "كيف يتفاعل الذهب مع قرارات الفيدرالي؟",

    description:
      "تأثير السياسة النقدية الأمريكية وقرارات الفائدة على أسواق الذهب.",

    href: "/articles/gold-reaction-fed-decisions",
  },

  {
    title: "أفضل أوقات تداول الذهب",

    description:
      "تعرف على جلسات التداول وفترات النشاط والسيولة في سوق الذهب.",

    href: "/articles/best-time-to-trade-gold",
  },

  {
    title: "كيفية تداول الذهب للمبتدئين",

    description:
      "دليل لفهم تداول الذهب وإدارة المخاطر وحجم الصفقات.",

    href: "/articles/gold-trading-for-beginners",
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
   PAGE NAVIGATION
========================================================= */

const navigationItems = [
  {
    href: "#economic-calendar",
    label: "المفكرة الاقتصادية",
  },

  {
    href: "#central-bank-rates",
    label: "أسعار الفائدة العالمية",
  },

  {
    href: "#economic-indicators",
    label: "أهم المؤشرات الاقتصادية",
  },

  {
    href: "#calendar-guide",
    label: "كيفية قراءة الأخبار",
  },

  {
    href: "#faq",
    label: "الأسئلة الشائعة",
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

      name: "التقويم الاقتصادي لبروكر العرب",

      alternateName: "Broker Alarab Economic Calendar",

      url: PAGE_URL,

      description: PAGE_DESCRIPTION,

      applicationCategory: "FinanceApplication",

      operatingSystem: "Any",

      browserRequirements: "Requires a modern web browser",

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
        "تمييز الخبر الاقتصادي القادم داخل التقويم",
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
      lang="ar"
      className="min-h-screen bg-[#f4f7fb] text-[#0f172a]"
    >
      {/* STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* ===================================================
          01 — COMPACT NAVY HERO
      =================================================== */}

      <section className="relative isolate overflow-hidden border-b border-[#174373] bg-[#071a31]">

        {/* BACKGROUND */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute inset-0 bg-[linear-gradient(115deg,#061326_0%,#092746_55%,#0c4279_100%)]" />

          <div className="absolute -left-32 -top-52 h-[460px] w-[460px] rounded-full bg-blue-500/20 blur-[120px]" />

          <div className="absolute -bottom-72 right-[12%] h-[440px] w-[440px] rounded-full bg-cyan-400/10 blur-[120px]" />

          <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(147,197,253,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(147,197,253,0.55)_1px,transparent_1px)] [background-size:56px_56px]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1520px] px-4 py-4 sm:px-5 sm:py-5 lg:px-7 lg:py-6 xl:px-8">

          {/* BREADCRUMB */}

          <nav
            aria-label="مسار التنقل"
            className="hidden flex-wrap items-center gap-2 text-[10px] font-bold text-blue-200/75 sm:flex sm:text-[11px]"
          >
            <Link
              href="/"
              className="transition hover:text-white"
            >
              الرئيسية
            </Link>

            <span className="text-blue-300/40">/</span>

            <Link
              href="/tools"
              className="transition hover:text-white"
            >
              أدوات التداول
            </Link>

            <span className="text-blue-300/40">/</span>

            <span
              aria-current="page"
              className="text-white"
            >
              التقويم الاقتصادي
            </span>
          </nav>

          {/* HERO CONTENT */}

          <div className="mt-0 text-right sm:mt-3">

            {/* CALENDAR LABEL */}

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-[9px] font-extrabold text-blue-100 backdrop-blur-sm sm:text-[10px]">

              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

              المفكرة الاقتصادية العالمية

            </div>

            {/* MAIN HEADING */}

            <h1 className="mt-2 text-[28px] font-black leading-[1.35] tracking-[-0.025em] text-white min-[380px]:text-[31px] sm:text-[38px] lg:text-[48px] xl:text-[52px]">

              التقويم الاقتصادي

              <span className="text-[#59c0ff]">
                {" "}اليوم
              </span>

            </h1>

            {/* MOBILE DESCRIPTION */}

            <p className="mt-2 max-w-[600px] text-[12px] font-medium leading-6 text-slate-200 sm:hidden">

              تابع أهم أخبار الفوركس والذهب، ومواعيد صدور
              البيانات الاقتصادية والنتائج الفعلية والتوقعات
              حسب توقيت بلدك.

            </p>

            {/* DESKTOP DESCRIPTION */}

            <p className="mt-2 hidden max-w-[1180px] text-[14px] font-medium leading-7 text-slate-200 sm:block lg:text-[15px] lg:leading-8">

              تابع المفكرة الاقتصادية وأهم أخبار الفوركس والذهب،
              ومواعيد صدور البيانات الاقتصادية والنتائج الفعلية
              والتوقعات حسب توقيت بلدك.

            </p>

            {/* CALENDAR INFORMATION */}

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] font-bold text-blue-100/90 sm:gap-x-4 sm:text-[11px]">

              <span className="inline-flex items-center gap-1.5">

                <span className="relative flex h-2 w-2 shrink-0">

                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50 motion-reduce:animate-none" />

                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />

                </span>

                تحديث دوري للبيانات

              </span>

              <span className="h-3 w-px bg-white/20" />

              <span className="inline-flex items-center gap-1.5">

                <span className="text-cyan-300">✓</span>

                حسب توقيت بلدك

              </span>

              <span className="hidden h-3 w-px bg-white/20 sm:block" />

              <span className="hidden items-center gap-1.5 sm:inline-flex">

                <span className="text-cyan-300">✓</span>

                أخبار اليوم والأسبوع

              </span>

              <span className="hidden h-3 w-px bg-white/20 lg:block" />

              <span className="hidden items-center gap-1.5 lg:inline-flex">

                <span className="text-cyan-300">✓</span>

                بروكر العرب

              </span>

            </div>

          </div>

        </div>

      </section>

      {/* ===================================================
          PAGE NAVIGATION — DESKTOP & TABLET
      =================================================== */}

      <section className="hidden border-b border-slate-200 bg-white sm:block">

        <div className={`${containerClass} py-2`}>

          <nav
            aria-label="أقسام التقويم الاقتصادي"
            className="flex flex-wrap items-center gap-2"
          >

            {navigationItems.map((item) => (

              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-[10px] font-extrabold text-slate-700 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600 lg:text-[11px]"
              >
                {item.label}
              </a>

            ))}

          </nav>

        </div>

      </section>

      {/* ===================================================
          02 — ECONOMIC CALENDAR
      =================================================== */}

      <section
        id="economic-calendar"
        className={`${containerClass} scroll-mt-24 py-2.5 sm:py-4 lg:py-5`}
      >

        <div className="min-w-0 rounded-[16px] shadow-[0_10px_35px_rgba(15,23,42,0.055)] sm:rounded-[20px]">

          <EconomicCalendarTool
            language="ar"
            events={events}
          />

        </div>

      </section>

      {/* ===================================================
          GLOBAL CENTRAL BANK INTEREST RATES
      =================================================== */}

      <div className={`${containerClass} pb-4`}>

        <CentralBankRates language="ar" />

      </div>

            {/* ===================================================
          03 — ECONOMIC CALENDAR EDUCATIONAL GUIDE
      =================================================== */}

      <section
  id="economic-calendar-education"
  className={`${containerClass} pb-5 sm:pb-7`}
>

        <div className="overflow-hidden rounded-[18px] border border-[#d6e0ed] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.045)] sm:rounded-[22px]">

                              {/* GUIDE HEADER — MOBILE */}

          <header className="flex items-center gap-3 bg-[linear-gradient(115deg,#071a30_0%,#0b2d50_55%,#104579_100%)] px-3.5 py-3.5 md:hidden">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#8bceff]">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-6 w-6"
              >
                <path d="M12 7v14" />
                <path d="M3 5c3-1 6-1 9 2 3-3 6-3 9-2v14c-3-1-6-1-9 2-3-3-6-3-9-2Z" />
              </svg>

            </div>

            <div className="min-w-0 flex-1">

              <h2 className="text-[19px] font-black leading-7 text-white">

                دليل التقويم الاقتصادي

              </h2>

              <p className="mt-0.5 text-[12px] font-bold leading-5 text-[#69c4ff]">

                وفهم أخبار الفوركس

              </p>

            </div>

          </header>

          {/* GUIDE HEADER — DESKTOP & TABLET */}

          <header className="relative isolate hidden overflow-hidden bg-[linear-gradient(115deg,#071a30_0%,#0b2d50_55%,#104579_100%)] px-7 py-6 md:block">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(147,197,253,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(147,197,253,0.6)_1px,transparent_1px)] [background-size:42px_42px]"
            />

            <div className="relative">

              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold text-blue-100">

                دليل بروكر العرب

              </span>

              <h2 className="mt-2 text-[30px] font-black leading-[1.5] text-white lg:text-[34px]">

                دليل التقويم الاقتصادي

                <span className="text-[#69c4ff]">

                  {" "}وتداول الأخبار

                </span>

              </h2>

              <p className="mt-2 text-[14px] font-medium leading-7 text-blue-100">

                تعرف على كيفية قراءة البيانات الاقتصادية وفهم
                تأثيرها المحتمل على الفوركس والذهب والأسواق
                المالية العالمية.

              </p>

            </div>

          </header>

                             {/* ===============================================
              ABOUT THE ECONOMIC CALENDAR
          =============================================== */}

          <article className="px-3 py-4 md:px-7 md:py-8 lg:px-9">

            <h2 className="border-s-[3px] border-[#2875cc] ps-2.5 text-[18px] font-black leading-[1.6] text-[#102747] md:border-s-4 md:ps-3 md:text-[28px]">

              ما هو التقويم الاقتصادي للفوركس؟

            </h2>

            {/* INTRODUCTION WITH MOBILE EXPANSION */}

            <div className="mt-3 md:mt-4">

              <input
                type="checkbox"
                id="expand-economic-calendar-intro"
                className="peer sr-only md:hidden"
              />

              <div className="line-clamp-4 space-y-2.5 text-[14px] leading-[1.9] text-slate-700 peer-checked:line-clamp-none md:line-clamp-none md:space-y-3 md:text-[16px] md:leading-[2.1]">

                <p>

                  التقويم الاقتصادي، المعروف أيضاً باسم المفكرة
                  الاقتصادية أو الأجندة الاقتصادية، هو أداة تعرض
                  مواعيد صدور البيانات الاقتصادية وقرارات البنوك
                  المركزية والأحداث المالية التي قد تؤثر على حركة
                  العملات والذهب والنفط والأسهم في الأسواق العالمية.

                </p>

                <p>

                  يعتمد متداولو الفوركس على التقويم الاقتصادي
                  لمتابعة تطورات التضخم والنمو الاقتصادي وسوق
                  العمل والسياسة النقدية. وتساعد هذه المعلومات
                  على فهم الأسباب الأساسية وراء تحركات الأسعار،
                  إلى جانب التحليل الفني الذي يركز على الرسوم
                  البيانية ومستويات الأسعار.

                </p>

                <p>

                  يوفر التقويم الاقتصادي لبروكر العرب إمكانية
                  متابعة أخبار اليوم والأسبوع الحالي والأسبوع
                  القادم، مع عرض النتائج الفعلية والتوقعات
                  والقراءات السابقة عند توفرها، وتصنيف الأخبار
                  حسب درجة أهميتها والدولة والعملة المرتبطة بها.

                </p>

                <p>

                  لا تكمن أهمية التقويم في معرفة موعد صدور الخبر
                  فقط، بل في فهم الفرق بين توقعات الأسواق
                  والنتائج الفعلية. فقد تؤدي قراءة اقتصادية
                  مخالفة للتوقعات إلى إعادة تقييم المتداولين
                  لاحتمالات تغير أسعار الفائدة والنمو الاقتصادي.

                </p>

              </div>

              {/* SHOW MORE — MOBILE */}

              <label
                htmlFor="expand-economic-calendar-intro"
                className="mt-3 flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-blue-200 bg-[#edf4fc] px-3 py-2 text-[12px] font-black text-[#174b88] transition hover:bg-blue-100 peer-checked:hidden peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 md:hidden"
              >

                عرض المزيد

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>

              </label>

              {/* SHOW LESS — MOBILE */}

              <label
                htmlFor="expand-economic-calendar-intro"
                className="mt-3 hidden min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-blue-200 bg-[#edf4fc] px-3 py-2 text-[12px] font-black text-[#174b88] transition hover:bg-blue-100 peer-checked:flex peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 md:!hidden"
              >

                عرض أقل

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path d="m18 15-6-6-6 6" />
                </svg>

              </label>

            </div>

            {/* BENEFITS OF THE ECONOMIC CALENDAR */}

            <div className="mt-4 border-t border-slate-200 pt-3 md:mt-6 md:pt-5">

              <h3 className="text-[16px] font-black leading-7 text-[#102747] md:text-[22px]">

                كيف يستفيد المتداول من المفكرة الاقتصادية؟

              </h3>

              <ul className="mt-2.5 grid gap-x-8 gap-y-2 md:mt-3 md:grid-cols-2 md:gap-y-3">

                {[
                  "معرفة مواعيد الأخبار الاقتصادية قبل صدورها.",
                  "تحديد الفترات التي قد تشهد ارتفاعاً في تقلبات الأسواق.",
                  "متابعة قرارات أسعار الفائدة وتوجهات البنوك المركزية.",
                  "مقارنة النتائج الفعلية بتوقعات الأسواق.",
                  "تحديد الأخبار المرتبطة بالعملات والأصول المتداولة.",
                  "تنظيم إدارة المخاطر قبل صدور البيانات المهمة.",
                ].map((item) => (

                  <li
                    key={item}
                    className="flex items-start gap-2 text-[12px] font-medium leading-6 text-slate-700 md:gap-2.5 md:text-[14px] md:leading-7"
                  >

                    <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-black text-[#2059a4] md:mt-1 md:h-5 md:w-5 md:text-[12px]">

                      ✓

                    </span>

                    {item}

                  </li>

                ))}

              </ul>

            </div>

          </article>

          {/* ===============================================
              MAJOR ECONOMIC INDICATORS
          =============================================== */}

          <section
            id="economic-indicators"
            className="scroll-mt-24 border-t border-slate-200 px-4 py-6 sm:px-7 sm:py-8 lg:px-9"
          >

            <h2 className="border-s-4 border-[#2875cc] ps-3 text-[22px] font-black leading-[1.5] text-[#102747] sm:text-[28px]">

              أهم الأخبار الاقتصادية المؤثرة على الفوركس والذهب

            </h2>

            <p className="mt-4 text-[14px] leading-[2] text-slate-700 sm:text-[16px]">

              تختلف أهمية البيانات الاقتصادية وفقاً للعملة
              المتداولة والظروف السائدة في الأسواق. وتعد
              قرارات أسعار الفائدة وبيانات التضخم والتوظيف
              والنمو الاقتصادي من أبرز المؤشرات التي يتابعها
              المتداولون لفهم اتجاهات الاقتصاد العالمي.

            </p>

                                    {/* ===============================================
                MOBILE ECONOMIC INDICATORS
            =============================================== */}

            <div className="mt-3 overflow-hidden rounded-xl border border-[#d6e0ed] md:hidden">

              {/* MOBILE INDICATORS HEADER */}

              <div className="flex items-center justify-between gap-2 bg-[linear-gradient(270deg,#071c34_0%,#0d426f_100%)] px-3 py-2.5 text-white">

                <span className="text-[14px] font-black">

                  المؤشرات الاقتصادية

                </span>

                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-blue-100">

                  {indicators.length} مؤشرات

                </span>

              </div>

              {/* MOBILE INDICATORS LIST */}

              <div className="divide-y divide-[#dce4ee]">

                {indicators.map((item, index) => (

                  <details
                    key={item.code}
                    className={`group ${
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-[#f5f8fc]"
                    }`}
                  >

                    <summary className="flex min-h-[48px] cursor-pointer list-none items-center gap-2 px-2.5 py-2.5 [&::-webkit-details-marker]:hidden">

                      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-1">

                        <h3 className="min-w-0 text-[13px] font-extrabold leading-6 text-[#102747]">

                          {item.name}

                        </h3>

                        <span
                          dir="ltr"
                          className="inline-flex max-w-full items-center rounded bg-[#eaf2fc] px-1.5 py-0.5 text-[10px] font-extrabold leading-4 text-[#2059a4]"
                        >

                          {item.code}

                        </span>

                      </div>

                      {/* EXPAND ICON */}

                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-blue-100 bg-[#edf4fc] text-[#174b88] transition group-open:rotate-180 group-open:bg-blue-100">

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                        >

                          <path d="m6 9 6 6 6-6" />

                        </svg>

                      </span>

                    </summary>

                    {/* INDICATOR DESCRIPTION */}

                    <div className="border-t border-blue-100/70 bg-[#f8fbff] px-3 py-3">

                      <p className="text-[13px] leading-[1.9] text-slate-700">

                        {item.text}

                      </p>

                    </div>

                  </details>

                ))}

              </div>

            </div>

            {/* ===============================================
                DESKTOP & TABLET INDICATORS TABLE
            =============================================== */}

            <div className="mt-5 hidden overflow-hidden rounded-xl border border-[#d6e0ed] md:block">

              <div className="overflow-x-auto">

                <table className="w-full min-w-[620px] border-collapse text-start">

                  <thead className="bg-[linear-gradient(270deg,#071c34_0%,#0b3157_55%,#0d426f_100%)] text-white">

                    <tr>

                      <th
                        scope="col"
                        className="w-[25%] px-4 py-3.5 text-start text-[13px] font-black sm:text-[14px]"
                      >

                        المؤشر الاقتصادي

                      </th>

                      <th
                        scope="col"
                        className="w-[17%] border-s border-white/10 px-3 py-3.5 text-center text-[13px] font-black sm:text-[14px]"
                      >

                        الاسم والاختصار

                      </th>

                      <th
                        scope="col"
                        className="border-s border-white/10 px-4 py-3.5 text-start text-[13px] font-black sm:text-[14px]"
                      >

                        أهمية المؤشر وتأثيره المحتمل

                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {indicators.map((item, index) => (

                      <tr
                        key={item.code}
                        className={`border-b border-[#dce4ee] last:border-b-0 ${
                          index % 2 === 0
                            ? "bg-white"
                            : "bg-[#f5f8fc]"
                        }`}
                      >

                        <th
                          scope="row"
                          className="px-4 py-4 text-start text-[13px] font-extrabold leading-7 text-[#102747] sm:text-[15px]"
                        >

                          {item.name}

                        </th>

                        <td className="border-s border-slate-200/70 px-3 py-4 text-center">

                          <span
                            dir="ltr"
                            className="inline-flex rounded-md bg-blue-50 px-2 py-1.5 text-[11px] font-extrabold text-[#2059a4] sm:text-[12px]"
                          >

                            {item.code}

                          </span>

                        </td>

                        <td className="border-s border-slate-200/70 px-4 py-4 text-[12px] leading-7 text-slate-700 sm:text-[14px]">

                          {item.text}

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </div>

            <div className="mt-5 border-s-4 border-blue-300 bg-[#f0f5fc] px-4 py-4 text-[13px] leading-8 text-slate-700 sm:text-[14px]">

              <strong className="font-black text-[#174b88]">

                معلومة مهمة:

              </strong>

              {" "}

              لا تكون أهمية المؤشر ثابتة في جميع الظروف.
              فعندما تركز البنوك المركزية على مكافحة التضخم،
              قد تزداد حساسية الأسواق لمؤشرات الأسعار،
              بينما تحظى بيانات التوظيف والنمو باهتمام أكبر
              خلال فترات التباطؤ الاقتصادي.

            </div>

          </section>

          {/* ===============================================
              HOW TO READ THE ECONOMIC CALENDAR
          =============================================== */}

          <section
            id="calendar-guide"
            className="scroll-mt-24 border-t border-slate-200 bg-[#fbfcfe] px-4 py-6 sm:px-7 sm:py-8 lg:px-9"
          >

            <h2 className="border-s-4 border-[#2875cc] ps-3 text-[22px] font-black leading-[1.5] text-[#102747] sm:text-[28px]">

              كيفية قراءة التقويم الاقتصادي

            </h2>

            <p className="mt-4 text-[14px] leading-[2] text-slate-700 sm:text-[16px]">

              لقراءة الأخبار الاقتصادية بطريقة صحيحة، يجب
              فهم المعلومات التي يعرضها الجدول، بدءاً من
              موعد صدور الخبر والعملة ودرجة الأهمية، وصولاً
              إلى مقارنة النتائج الفعلية بالتوقعات والقراءات
              السابقة.

            </p>

                                    {/* READING GUIDE — MOBILE LAYOUT */}

            <div className="mt-3 grid grid-cols-2 items-stretch gap-2 md:hidden">

              {readingGuide.map((item, index) => (

                <div
                  key={item.title}
                  className="min-w-0 rounded-lg border border-[#dce4ee] bg-white p-2.5"
                >

                  {/* NUMBER AND TITLE */}

                  <div className="flex min-h-[28px] min-w-0 items-center gap-1.5">

                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-blue-100 bg-[#edf4fc] text-[10px] font-black tabular-nums text-[#174b88]">

                      {String(index + 1).padStart(2, "0")}

                    </span>

                    <h3 className="min-w-0 text-[12px] font-black leading-5 text-[#102747]">

                      {item.title}

                    </h3>

                  </div>

                  {/* DESCRIPTION */}

                  <p className="mt-2 text-[12px] leading-[1.85] text-slate-600">

                    {item.text}

                  </p>

                </div>

              ))}

            </div>

            {/* READING GUIDE — DESKTOP & TABLET */}

            <div className="mt-5 hidden divide-y divide-slate-200 md:block">

              {readingGuide.map((item, index) => (

                <div
                  key={item.title}
                  className="flex min-w-0 items-start gap-4 py-4"
                >

                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] text-[15px] font-black tabular-nums text-[#174b88]">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-[18px] font-black leading-7 text-[#102747]">

                      {item.title}

                    </h3>

                    <p className="mt-1 text-[15px] leading-7 text-slate-600">

                      {item.text}

                    </p>

                  </div>

                </div>

              ))}

            </div>

                                    {/* PRACTICAL EXAMPLE */}

            <div className="mt-4 overflow-hidden rounded-xl border border-blue-200 bg-white md:mt-6">

              {/* EXAMPLE HEADER */}

              <div className="border-b border-blue-200 bg-[#eaf2fc] px-3 py-3 md:px-5 md:py-3.5">

                <h3 className="text-[14px] font-black leading-6 text-[#102747] md:text-[19px]">

                  مثال عملي على قراءة بيانات التضخم الأمريكي

                </h3>

                <p className="mt-0.5 text-[11px] font-medium text-slate-500 md:mt-1 md:text-[12px]">

                  مثال افتراضي لأغراض الشرح والتعليم

                </p>

              </div>

              <div className="p-3 md:p-5">

                {/* EXAMPLE NUMBERS */}

                <div className="grid grid-cols-3 divide-x divide-x-reverse divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-[#f8fafc] md:rounded-xl">

                  {[
                    {
                      label: "الفعلي",
                      value: "3.0%",
                      color: "text-emerald-600",
                    },
                    {
                      label: "المتوقع",
                      value: "2.8%",
                      color: "text-[#174b88]",
                    },
                    {
                      label: "السابق",
                      value: "2.6%",
                      color: "text-slate-700",
                    },
                  ].map((item) => (

                    <div
                      key={item.label}
                      className="px-1.5 py-3 text-center md:px-2 md:py-6"
                    >

                      <div className="text-[11px] font-bold text-slate-500 md:text-[14px]">

                        {item.label}

                      </div>

                      <div
                        dir="ltr"
                        className={`mt-1 text-[22px] font-black tabular-nums md:mt-2 md:text-[36px] ${item.color}`}
                      >

                        {item.value}

                      </div>

                    </div>

                  ))}

                </div>

                {/* MAIN EXPLANATION */}

                <div className="mt-3 space-y-2.5 text-[13px] leading-[1.9] text-slate-700 md:mt-5 md:space-y-3 md:text-[15px] md:leading-[2]">

                  <p>

                    في هذا المثال، توقعت الأسواق ارتفاع
                    التضخم الأمريكي من 2.6% إلى 2.8%،
                    لكن القراءة الفعلية جاءت عند 3.0%،
                    أي أعلى من التوقعات بمقدار 0.2 نقطة مئوية.

                  </p>

                  {/* MOBILE EXPANDABLE EXPLANATION */}

                  <details className="group rounded-lg border border-blue-200 bg-[#f0f6fd] md:hidden">

                    <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-[12px] font-extrabold text-[#174b88] [&::-webkit-details-marker]:hidden">

                      <span className="group-open:hidden">

                        عرض تأثير النتيجة على الأسواق

                      </span>

                      <span className="hidden group-open:inline">

                        إخفاء شرح تأثير النتيجة

                      </span>

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 transition group-open:rotate-180"
                      >

                        <path d="m6 9 6 6 6-6" />

                      </svg>

                    </summary>

                    <div className="space-y-2.5 border-t border-blue-100 bg-white px-3 py-3 text-[13px] leading-[1.9] text-slate-700">

                      <p>

                        قد تدفع هذه النتيجة المتداولين إلى
                        إعادة تقييم توقعاتهم بشأن خفض أسعار
                        الفائدة الأمريكية، مما قد يؤثر على
                        الدولار وعوائد السندات وأسعار الذهب.

                      </p>

                      <p>

                        ومع ذلك، لا تعني القراءة الأعلى من
                        المتوقع أن الدولار سيرتفع أو أن الذهب
                        سينخفض بالضرورة، إذ تعتمد استجابة
                        الأسواق أيضاً على البيانات المصاحبة
                        وتوقعات المستثمرين السابقة.

                      </p>

                    </div>

                  </details>

                  {/* DESKTOP & TABLET EXPLANATION */}

                  <p className="hidden md:block">

                    قد تدفع هذه النتيجة المتداولين إلى
                    إعادة تقييم توقعاتهم بشأن خفض أسعار
                    الفائدة الأمريكية، مما قد يؤثر على
                    الدولار وعوائد السندات وأسعار الذهب.

                  </p>

                  <p className="hidden md:block">

                    ومع ذلك، لا تعني القراءة الأعلى من
                    المتوقع أن الدولار سيرتفع أو أن الذهب
                    سينخفض بالضرورة، إذ تعتمد استجابة
                    الأسواق أيضاً على البيانات المصاحبة
                    وتوقعات المستثمرين السابقة.

                  </p>

                </div>

              </div>

            </div>

                        {/* FORECAST AND ACTUAL EXPLANATION */}

            <h3 className="mt-5 text-[16px] font-black leading-7 text-[#102747] md:mt-7 md:text-[22px]">

              ما الفرق بين الفعلي والمتوقع والسابق؟

            </h3>

            {/* MOBILE VALUE EXPLANATION */}

            <div className="mt-3 overflow-hidden rounded-xl border border-[#dce4ee] md:hidden">

              {[
                {
                  title: "الفعلي",
                  code: "Actual",
                  color: "text-emerald-700",
                  background: "bg-emerald-50",
                  description:
                    "النتيجة التي تعلنها الجهة المصدرة للبيانات الاقتصادية بعد صدور الخبر.",
                },
                {
                  title: "المتوقع",
                  code: "Forecast",
                  color: "text-[#174b88]",
                  background: "bg-blue-50",
                  description:
                    "تقدير السوق للقراءة القادمة قبل الإعلان الرسمي عنها. وقد تتغير التوقعات مع اقتراب موعد صدور الخبر.",
                },
                {
                  title: "السابق",
                  code: "Previous",
                  color: "text-slate-700",
                  background: "bg-slate-100",
                  description:
                    "القراءة المسجلة للفترة الاقتصادية السابقة، والتي قد تتم مراجعتها عند نشر البيانات الجديدة.",
                },
              ].map((item, index) => (

                <div
                  key={item.code}
                  className={`px-3 py-3 ${
                    index > 0
                      ? "border-t border-[#dce4ee]"
                      : ""
                  } ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f8fafc]"
                  }`}
                >

                  {/* VALUE LABEL */}

                  <div className="flex items-center justify-between gap-2">

                    <h4 className="text-[14px] font-black text-[#102747]">

                      {item.title}

                    </h4>

                    <span
                      dir="ltr"
                      className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold ${item.color} ${item.background}`}
                    >

                      {item.code}

                    </span>

                  </div>

                  {/* VALUE DESCRIPTION */}

                  <p className="mt-1.5 text-[13px] leading-[1.85] text-slate-600">

                    {item.description}

                  </p>

                </div>

              ))}

              {/* MISSING DATA EXPLANATION */}

              <div className="border-t border-blue-100 bg-[#edf4fc] px-3 py-3">

                <details className="group">

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-[12px] font-extrabold leading-6 text-[#174b88] [&::-webkit-details-marker]:hidden">

                    لماذا تظهر بعض الخانات فارغة؟

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 transition group-open:rotate-180"
                    >

                      <path d="m6 9 6 6 6-6" />

                    </svg>

                  </summary>

                  <p className="mt-2 text-[13px] leading-[1.9] text-slate-700">

                    قد تظهر بعض الخانات فارغة في التقويم،
                    إما لأن النتيجة لم تصدر بعد، أو لأن
                    التوقعات غير متوفرة لدى مزود البيانات،
                    أو لأن الحدث لا يتضمن قراءة رقمية،
                    مثل بعض تصريحات مسؤولي البنوك المركزية.

                  </p>

                </details>

              </div>

            </div>

            {/* DESKTOP & TABLET VALUE EXPLANATION */}

            <div className="mt-3 hidden space-y-3 text-[15px] leading-[2] text-slate-700 md:block">

              <p>

                <strong className="text-[#102747]">

                  الفعلي (Actual):

                </strong>

                {" "}

                النتيجة التي تعلنها الجهة المصدرة للبيانات
                الاقتصادية بعد صدور الخبر.

              </p>

              <p>

                <strong className="text-[#102747]">

                  المتوقع (Forecast):

                </strong>

                {" "}

                تقدير السوق للقراءة القادمة قبل الإعلان
                الرسمي عنها. وقد تتغير التوقعات مع
                اقتراب موعد صدور الخبر.

              </p>

              <p>

                <strong className="text-[#102747]">

                  السابق (Previous):

                </strong>

                {" "}

                القراءة المسجلة للفترة الاقتصادية السابقة،
                والتي قد تتم مراجعتها عند نشر البيانات الجديدة.

              </p>

              <p>

                قد تظهر بعض الخانات فارغة في التقويم،
                إما لأن النتيجة لم تصدر بعد، أو لأن
                التوقعات غير متوفرة لدى مزود البيانات،
                أو لأن الحدث لا يتضمن قراءة رقمية،
                مثل بعض تصريحات مسؤولي البنوك المركزية.

              </p>

            </div>

          </section>

          {/* ===============================================
              ECONOMIC EVENT IMPORTANCE
          =============================================== */}

          <section className="border-t border-slate-200 px-4 py-6 sm:px-7 sm:py-8 lg:px-9">

            <h2 className="border-s-4 border-[#2875cc] ps-3 text-[22px] font-black leading-[1.5] text-[#102747] sm:text-[28px]">

              درجات أهمية الأخبار الاقتصادية

            </h2>

            <p className="mt-4 text-[14px] leading-[2] text-slate-700 sm:text-[16px]">

              يساعد تصنيف الأخبار الاقتصادية حسب درجة
              الأهمية على تحديد الأحداث التي قد يكون لها
              تأثير أكبر على حركة الأسعار. ويستخدم التقويم
              الاقتصادي ثلاثة مستويات رئيسية للأهمية.

            </p>

                        <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 md:mt-5">

              {[
                {
                  title: "أخبار مرتفعة الأهمية",
                  label: "تأثير مرتفع",
                  level: 3,
                  accent: "bg-rose-500",
                  background: "bg-[#fff1f3]",
                  textColor: "text-rose-700",
                  description:
                    "تشمل قرارات أسعار الفائدة الرئيسية وتقارير الوظائف الأمريكية وبيانات التضخم المهمة. وقد تشهد الأسواق تقلبات ملحوظة عند صدورها، خصوصاً إذا جاءت النتائج مخالفة للتوقعات.",
                },
                {
                  title: "أخبار متوسطة الأهمية",
                  label: "تأثير متوسط",
                  level: 2,
                  accent: "bg-orange-400",
                  background: "bg-[#fff7ed]",
                  textColor: "text-orange-700",
                  description:
                    "تشمل العديد من مؤشرات النشاط الصناعي والخدمي ومبيعات التجزئة وبعض بيانات سوق العمل. وقد ترتفع أهميتها بحسب ظروف الاقتصاد والسياسة النقدية.",
                },
                {
                  title: "أخبار منخفضة الأهمية",
                  label: "تأثير منخفض",
                  level: 1,
                  accent: "bg-amber-400",
                  background: "bg-[#fffbeb]",
                  textColor: "text-amber-700",
                  description:
                    "تشمل المؤشرات الثانوية والأحداث التي يكون تأثيرها المباشر محدوداً في الظروف المعتادة، مع إمكانية ازدياد تأثيرها عند حدوث مفاجآت اقتصادية.",
                },
              ].map((item, index) => (

                <div
                  key={item.title}
                  className={`relative flex flex-col gap-2 px-3 py-3 md:flex-row md:items-center md:gap-6 md:px-5 md:py-5 ${
                    index > 0
                      ? "border-t border-slate-200"
                      : ""
                  } ${item.background}`}
                >

                  <span
                    className={`absolute inset-y-0 start-0 w-[3px] md:w-1 ${item.accent}`}
                  />

                  {/* IMPORTANCE TITLE */}

                  <div className="flex min-w-0 shrink-0 items-center gap-2 md:block md:w-[200px]">

                    <div
                      dir="ltr"
                      className="flex shrink-0 items-end gap-[3px]"
                    >

                      {[1, 2, 3].map((bar) => (

                        <span
                          key={bar}
                          className={`w-[5px] rounded-sm ${
                            bar <= item.level
                              ? item.accent
                              : "bg-slate-200"
                          }`}
                          style={{
                            height: `${6 + bar * 5}px`,
                          }}
                        />

                      ))}

                    </div>

                    <h3 className={`text-[15px] font-black leading-6 md:mt-2 md:text-[17px] ${item.textColor} md:text-[#102747]`}>

                      {item.title}

                    </h3>

                    <span className={`mt-1 hidden text-[11px] font-bold md:inline-block ${item.textColor}`}>

                      {item.label}

                    </span>

                  </div>

                  {/* IMPORTANCE DESCRIPTION */}

                  <p className="text-[13px] leading-[1.85] text-slate-700 md:text-[15px] md:leading-8">

                    {item.description}

                  </p>

                </div>

              ))}

            </div>

            <p className="mt-4 text-[13px] leading-7 text-slate-500 sm:text-[14px]">

              تعبر درجة الأهمية عن التأثير المحتمل للحدث،
              ولا تمثل توقعاً مؤكداً لحجم حركة الأسعار
              أو اتجاهها.

            </p>

          </section>

                    {/* ===============================================
              ECONOMIC NEWS AND FINANCIAL MARKETS
          =============================================== */}

          <section
            id="economic-news-impact"
            className="scroll-mt-24 border-t border-slate-200 bg-[#fbfcfe] px-3 py-4 md:px-7 md:py-8 lg:px-9"
          >

            <h2 className="border-s-[3px] border-[#2875cc] ps-2.5 text-[18px] font-black leading-[1.65] text-[#102747] md:border-s-4 md:ps-3 md:text-[28px]">

              كيف تؤثر الأخبار الاقتصادية على الأسواق المالية؟

            </h2>

            <p className="mt-3 text-[14px] leading-[1.9] text-slate-700 md:mt-4 md:text-[16px] md:leading-[2]">

              لا تتفاعل جميع الأصول المالية مع البيانات
              الاقتصادية بالطريقة نفسها. ويعتمد تأثير الخبر
              على طبيعة المؤشر والاقتصاد المرتبط به،
              إلى جانب توقعات السوق ومستوى السيولة.

            </p>

            <div className="mt-3 overflow-hidden rounded-xl border border-[#dce4ee] md:mt-5 md:rounded-none md:border-0 md:divide-y md:divide-slate-200">

              {[
                {
                  number: "01",
                  title: "تأثير الأخبار الاقتصادية على الذهب",
                  paragraphs: [
                    "يتابع متداولو الذهب بيانات التضخم الأمريكية وقرارات الاحتياطي الفيدرالي وتقارير التوظيف، نظراً لتأثيرها المحتمل على الدولار الأمريكي وعوائد السندات وتوقعات أسعار الفائدة.",
                    "قد يؤدي ارتفاع توقعات أسعار الفائدة الحقيقية إلى زيادة تكلفة الفرصة البديلة للاحتفاظ بالذهب، بينما قد تدعم توقعات انخفاض الفائدة الطلب عليه. لكن عوامل المخاطر الجيوسياسية والسيولة والطلب على الملاذات الآمنة قد تغير هذه العلاقة.",
                  ],
                },
                {
                  number: "02",
                  title: "تأثير الأخبار الاقتصادية على الفوركس",
                  paragraphs: [
                    "تتأثر أسعار صرف العملات بالتغيرات في توقعات أسعار الفائدة والنمو الاقتصادي والتضخم بين الدول. وقد تؤدي البيانات الاقتصادية القوية إلى دعم عملة معينة إذا دفعت الأسواق إلى توقع سياسة نقدية أكثر تشدداً.",
                    "عند تداول أزواج العملات، ينبغي متابعة أخبار العملتين معاً، لأن حركة زوج مثل EUR/USD تعتمد على التطورات الاقتصادية في الولايات المتحدة ومنطقة اليورو وليس على اقتصاد واحد فقط.",
                  ],
                },
                {
                  number: "03",
                  title: "تأثير الأخبار الاقتصادية على النفط",
                  paragraphs: [
                    "تساعد بيانات مخزونات النفط الخام الأمريكية ومؤشرات النمو الصناعي والاقتصادي على تقييم توقعات العرض والطلب في أسواق الطاقة.",
                    "قد يؤدي انخفاض المخزونات أكثر من المتوقع إلى دعم أسعار النفط في بعض الظروف، لكن قرارات المنتجين والتطورات الجيوسياسية وتوقعات الطلب العالمي تظل عوامل مهمة في تحديد حركة الأسعار.",
                  ],
                },
                {
                  number: "04",
                  title: "تأثير الأخبار الاقتصادية على الأسهم والمؤشرات",
                  paragraphs: [
                    "تتأثر أسواق الأسهم بتوقعات النمو الاقتصادي وأرباح الشركات وتكاليف التمويل. ويمكن أن تؤثر قرارات أسعار الفائدة وبيانات التضخم على تقييمات الشركات والأسهم.",
                    "قد تدعم البيانات الاقتصادية القوية توقعات الأرباح، لكنها قد تضغط على بعض الأسهم إذا أدت في الوقت نفسه إلى ارتفاع توقعات أسعار الفائدة. ولذلك يعتمد تفسير الخبر على السياق الاقتصادي الكامل.",
                  ],
                },
              ].map((item, index) => (

                <div key={item.number}>

                  {/* MOBILE EXPANDABLE SECTION */}

                  <details className={`group md:hidden ${
                    index > 0
                      ? "border-t border-[#dce4ee]"
                      : ""
                  } ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f5f8fc]"
                  }`}>

                    <summary className="flex min-h-[52px] cursor-pointer list-none items-center gap-2 px-3 py-3 [&::-webkit-details-marker]:hidden">

                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#eaf2fc] text-[11px] font-black text-[#174b88]">

                        {item.number}

                      </span>

                      <h3 className="min-w-0 flex-1 text-[13px] font-black leading-6 text-[#102747]">

                        {item.title}

                      </h3>

                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-blue-100 bg-[#edf4fc] text-[#174b88] transition group-open:rotate-180">

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>

                      </span>

                    </summary>

                    <div className="space-y-2.5 border-t border-blue-100 bg-[#f8fbff] px-3 py-3 text-[13px] leading-[1.9] text-slate-700">

                      {item.paragraphs.map((paragraph) => (

                        <p key={paragraph}>

                          {paragraph}

                        </p>

                      ))}

                    </div>

                  </details>

                  {/* DESKTOP & TABLET */}

                  <article className="hidden py-5 md:block">

                    <div className="flex items-center gap-3">

                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fc] text-[13px] font-black text-[#174b88]">

                        {item.number}

                      </span>

                      <h3 className="text-[21px] font-black leading-8 text-[#102747]">

                        {item.title}

                      </h3>

                    </div>

                    <div className="mt-3 space-y-2.5 ps-12 text-[15px] leading-[2] text-slate-700">

                      {item.paragraphs.map((paragraph) => (

                        <p key={paragraph}>

                          {paragraph}

                        </p>

                      ))}

                    </div>

                  </article>

                </div>

              ))}

            </div>

          </section>

                    {/* ===============================================
              TRADING NEWS AND RISK MANAGEMENT
          =============================================== */}

          <section className="border-t border-slate-200 px-3 py-4 md:px-7 md:py-8 lg:px-9">

            <h2 className="border-s-[3px] border-[#2875cc] ps-2.5 text-[18px] font-black leading-[1.65] text-[#102747] md:border-s-4 md:ps-3 md:text-[28px]">

              كيفية استخدام التقويم الاقتصادي قبل التداول

            </h2>

            <p className="mt-3 text-[14px] leading-[1.9] text-slate-700 md:mt-4 md:text-[16px] md:leading-[2]">

              يمكن استخدام التقويم الاقتصادي كجزء من خطة
              متابعة الأسواق وإدارة المخاطر، سواء كان
              المتداول يعتمد على التحليل الأساسي أو
              التحليل الفني أو يجمع بينهما.

            </p>

            {/* TRADING STEPS */}

            <div className="mt-3 divide-y divide-slate-200 md:mt-5">

              {[
                {
                  title: "قبل صدور الخبر الاقتصادي",
                  text:
                    "راجع مواعيد الأخبار المرتبطة بالأصول التي تتداولها، وتحقق من التوقعات والقراءات السابقة، وحدد مسبقاً مستوى المخاطرة المقبول بالنسبة لك.",
                },
                {
                  title: "أثناء صدور البيانات الاقتصادية",
                  text:
                    "انتبه إلى احتمالات اتساع فروقات الأسعار والانزلاق السعري وارتفاع التقلبات. وقد تختلف الأسعار التي تنفذ عندها الأوامر عن الأسعار التي كانت متاحة قبل صدور الخبر.",
                },
                {
                  title: "بعد صدور الخبر الاقتصادي",
                  text:
                    "قارن القراءة الفعلية بالتوقعات، وراجع أي تعديلات على البيانات السابقة أو المؤشرات المصاحبة. ولا تعتمد على نتيجة رقمية واحدة لتفسير الاتجاه الكامل للسوق.",
                },
              ].map((item, index) => (

                <div
                  key={item.title}
                  className="flex min-w-0 items-start gap-2.5 py-3 md:gap-4 md:py-4"
                >

                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#174b88] text-[11px] font-black text-white md:mt-0 md:h-8 md:w-8 md:text-[13px]">

                    {index + 1}

                  </span>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-[15px] font-black leading-6 text-[#102747] md:text-[19px] md:leading-normal">

                      {item.title}

                    </h3>

                    <p className="mt-1 text-[13px] leading-[1.85] text-slate-700 md:mt-2 md:text-[15px] md:leading-8">

                      {item.text}

                    </p>

                  </div>

                </div>

              ))}

            </div>

            {/* RISK NOTICE */}

            <div className="mt-4 rounded-xl border border-amber-200 bg-[#fffbeb] p-3 md:mt-6 md:p-5">

              <div className="flex items-center gap-2">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-amber-600 md:h-6 md:w-6"
                >

                  <path d="M12 3 2 20h20L12 3Z" />

                  <path d="M12 9v5M12 17h.01" />

                </svg>

                <h3 className="text-[15px] font-black leading-6 text-[#854d0e] md:text-[21px] md:leading-normal">

                  مخاطر التداول وقت صدور الأخبار الاقتصادية

                </h3>

              </div>

              <p className="mt-2 text-[13px] leading-[1.85] text-amber-900 md:mt-3 md:text-[15px] md:leading-8">

                قد تؤدي الأخبار المهمة إلى تحركات سعرية
                سريعة وارتفاع فروقات الأسعار وانخفاض
                السيولة والانزلاق السعري. كما قد تضاعف
                الرافعة المالية أثر هذه التحركات على رأس
                المال، وقد لا يتم تنفيذ أوامر وقف الخسارة
                عند السعر المحدد في ظروف السوق المتقلبة.

              </p>

              <Link
                href="/tools/risk-calculator"
                className="mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#174b88] px-3 py-2.5 text-[13px] font-extrabold text-white transition hover:bg-[#2059a4] md:mt-4 md:inline-flex md:w-auto md:px-4"
              >

                حاسبة إدارة المخاطر

                <span aria-hidden="true">←</span>

              </Link>

            </div>

          </section>

                    {/* ===============================================
              TIMEZONE AND AUTOMATIC UPDATES
          =============================================== */}

          <section className="border-t border-slate-200 px-3 py-4 md:px-7 md:py-8 lg:px-9">

            <h2 className="border-s-[3px] border-[#2875cc] ps-2.5 text-[18px] font-black leading-[1.65] text-[#102747] md:border-s-4 md:ps-3 md:text-[28px] md:leading-[1.5]">

              التقويم الاقتصادي حسب توقيت بلدك

            </h2>

            <div className="mt-3 space-y-2.5 text-[14px] leading-[1.9] text-slate-700 md:mt-4 md:space-y-3 md:text-[16px] md:leading-[2]">

              <p>

                تختلف ساعات صدور الأخبار الاقتصادية من دولة
                إلى أخرى بسبب اختلاف المناطق الزمنية.
                ويتيح تقويم بروكر العرب عرض مواعيد الأخبار
                حسب التوقيت المحلي لجهاز الزائر، مع إمكانية
                اختيار منطقة زمنية أخرى يدوياً.

              </p>

              {/* MOBILE EXPANDABLE TIMEZONE GUIDE */}

              <details className="group rounded-lg border border-blue-200 bg-[#edf4fc] md:hidden">

                <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-[12px] font-extrabold text-[#174b88] [&::-webkit-details-marker]:hidden">

                  <span className="group-open:hidden">

                    عرض المزيد عن التوقيت المحلي

                  </span>

                  <span className="hidden group-open:inline">

                    عرض أقل

                  </span>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition group-open:rotate-180"
                  >

                    <path d="m6 9 6 6 6-6" />

                  </svg>

                </summary>

                <div className="space-y-2.5 border-t border-blue-100 bg-white px-3 py-3 text-[13px] leading-[1.9] text-slate-700">

                  <p>

                    يمكنك متابعة التقويم الاقتصادي بتوقيت
                    السعودية والإمارات والكويت وقطر ومصر
                    والأردن وغيرها من الدول، دون الحاجة إلى
                    تحويل مواعيد الأخبار من التوقيت العالمي
                    إلى التوقيت المحلي بصورة يدوية.

                  </p>

                  <p>

                    يتم احتساب نطاق الأسبوع المعروض بصورة
                    تلقائية وفق المنطقة الزمنية المختارة،
                    مع إمكانية التنقل بين الأسبوع الماضي
                    والحالي والقادم ومتابعة المواعيد والتوقعات
                    والنتائج المحدثة عند توفرها.

                  </p>

                </div>

              </details>

              {/* DESKTOP & TABLET */}

              <p className="hidden md:block">

                يمكنك متابعة التقويم الاقتصادي بتوقيت
                السعودية والإمارات والكويت وقطر ومصر
                والأردن وغيرها من الدول، دون الحاجة إلى
                تحويل مواعيد الأخبار من التوقيت العالمي
                إلى التوقيت المحلي بصورة يدوية.

              </p>

              <p className="hidden md:block">

                يتم احتساب نطاق الأسبوع المعروض بصورة
                تلقائية وفق المنطقة الزمنية المختارة،
                مع إمكانية التنقل بين الأسبوع الماضي
                والحالي والقادم ومتابعة المواعيد والتوقعات
                والنتائج المحدثة عند توفرها.

              </p>

            </div>

            {/* MOBILE RELATED LINK */}

            <Link
              href="/tools/market-hours"
              className="mt-3 flex min-h-11 items-center justify-between gap-2 rounded-lg border border-blue-100 bg-[#f0f6fd] px-3 py-2.5 text-[13px] font-extrabold text-[#2059a4] md:hidden"
            >

              <span>

                ساعات تداول الفوركس وجلسات الأسواق العالمية

              </span>

              <span
                aria-hidden="true"
                className="shrink-0"
              >

                ←

              </span>

            </Link>

            {/* DESKTOP & TABLET RELATED LINK */}

            <Link
              href="/tools/market-hours"
              className="mt-4 hidden items-center gap-2 text-[14px] font-extrabold text-[#2059a4] hover:underline md:inline-flex"
            >

              تعرف أيضاً على ساعات تداول الفوركس وجلسات الأسواق العالمية

              <span aria-hidden="true">←</span>

            </Link>

          </section>

        </div>

      </section>

            {/* ===================================================
          04 — RELATED ARTICLES AND TRADING TOOLS
      =================================================== */}

      <section className={`${containerClass} pb-4 md:pb-7`}>

        <div className="overflow-hidden rounded-[18px] border border-[#d6e0ed] bg-white shadow-sm md:rounded-[22px]">

          {/* MOBILE SECTION HEADER */}

          <div className="flex items-center gap-2.5 bg-[linear-gradient(115deg,#071a30_0%,#104579_100%)] px-3.5 py-3.5 md:hidden">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#8bceff]">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M12 7v14" />
                <path d="M3 5c3-1 6-1 9 2 3-3 6-3 9-2v14c-3-1-6-1-9 2-3-3-6-3-9-2Z" />
              </svg>

            </div>

            <h2 className="text-[18px] font-black leading-7 text-white">

              واصل التعلم مع بروكر العرب

            </h2>

          </div>

          {/* DESKTOP & TABLET SECTION HEADER */}

          <div className="hidden border-b border-slate-200 bg-[#edf4fc] px-6 py-5 md:block">

            <h2 className="text-[26px] font-black text-[#102747]">

              واصل التعلم مع بروكر العرب

            </h2>

            <p className="mt-1 text-[14px] leading-7 text-slate-600">

              مقالات وأدوات تساعدك على فهم الأخبار الاقتصادية
              وتحليل الأسواق وإدارة مخاطر التداول.

            </p>

          </div>

          <div className="grid divide-y divide-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-x-reverse lg:divide-y-0">

            {/* =============================================
                RELATED ARTICLES
            ============================================= */}

            <div className="px-3 py-4 md:px-6 md:py-5">

              <h3 className="flex items-center gap-2 text-[16px] font-black leading-7 text-[#102747] md:text-[20px]">

                <span className="h-5 w-[3px] shrink-0 rounded-full bg-[#2875cc] md:w-1" />

                مقالات عن الأخبار والأسواق المالية

              </h3>

              <div className="mt-2 divide-y divide-slate-200 md:mt-3">

                {relatedArticles.map((item) => (

                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex min-h-[48px] items-center justify-between gap-2 py-2.5 md:gap-3 md:py-4"
                  >

                    <div className="min-w-0 flex-1">

                      <h4 className="text-[13px] font-extrabold leading-6 text-[#102747] transition group-hover:text-[#2059a4] md:text-[15px] md:leading-7">

                        {item.title}

                      </h4>

                      <p className="sr-only md:not-sr-only md:mt-1 md:text-[13px] md:leading-6 md:text-slate-500">

                        {item.description}

                      </p>

                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#2059a4] transition group-hover:bg-blue-100 md:h-8 md:w-8 md:rounded-lg"
                    >

                      ←

                    </span>

                  </Link>

                ))}

              </div>

            </div>

            {/* =============================================
                RELATED TOOLS
            ============================================= */}

            <div className="px-3 py-4 md:px-6 md:py-5">

              <h3 className="flex items-center gap-2 text-[16px] font-black leading-7 text-[#102747] md:text-[20px]">

                <span className="h-5 w-[3px] shrink-0 rounded-full bg-[#2875cc] md:w-1" />

                أدوات تداول مجانية

              </h3>

              {/* MOBILE TOOLS GRID */}

              <div className="mt-3 grid grid-cols-2 gap-2 md:hidden">

                {relatedTools.map((item, index) => (

                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex min-h-[52px] min-w-0 items-center gap-2 rounded-lg border border-blue-100 bg-[#f0f6fd] px-2.5 py-2.5 transition hover:bg-blue-100"
                  >

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[#174b88]">

                      {index === 0 ? (

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-4 w-4"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" />
                        </svg>

                      ) : index === 1 ? (

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-4 w-4"
                        >
                          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>

                      ) : (

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-4 w-4"
                        >
                          <rect x="5" y="3" width="14" height="18" rx="2" />
                          <path d="M8 7h8M8 11h1M12 11h1M16 11h1M8 15h1M12 15h1M16 15h1M8 18h8" />
                        </svg>

                      )}

                    </span>

                    <div className="min-w-0 flex-1">

                      <h4 className="text-[12px] font-extrabold leading-5 text-[#174b88]">

                        {item.title}

                      </h4>

                      <span className="sr-only">

                        {item.description}

                      </span>

                    </div>

                  </Link>

                ))}

              </div>

              {/* DESKTOP & TABLET TOOLS */}

              <div className="mt-3 hidden divide-y divide-slate-200 md:block">

                {relatedTools.map((item) => (

                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between gap-3 py-4"
                  >

                    <div className="min-w-0">

                      <h4 className="text-[15px] font-extrabold leading-7 text-[#102747] transition group-hover:text-[#2059a4]">

                        {item.title}

                      </h4>

                      <p className="mt-1 text-[13px] leading-6 text-slate-500">

                        {item.description}

                      </p>

                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2059a4] transition group-hover:bg-blue-100">

                      ←

                    </span>

                  </Link>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

            {/* ===================================================
          05 — FREQUENTLY ASKED QUESTIONS
      =================================================== */}

      <section
        id="faq"
        className={`${containerClass} scroll-mt-24 pb-5 sm:pb-7`}
      >

        <div className="overflow-hidden rounded-[18px] border border-[#d6e0ed] bg-white shadow-sm sm:rounded-[22px]">

          {/* MOBILE FAQ HEADER */}

          <div className="flex items-center gap-2.5 bg-[linear-gradient(115deg,#071a30_0%,#0b2d50_55%,#104579_100%)] px-3.5 py-3.5 md:hidden">

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-[21px] font-black text-[#8bceff]">

              ؟

            </span>

            <h2 className="text-[18px] font-black leading-7 text-white">

              الأسئلة الشائعة

            </h2>

          </div>

          {/* DESKTOP & TABLET FAQ HEADER */}

          <div className="hidden bg-[linear-gradient(115deg,#071a30_0%,#0b2d50_55%,#104579_100%)] px-7 py-6 md:block">

            <div className="flex items-center gap-3">

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[23px] font-black text-[#8bceff]">

                ؟

              </span>

              <div>

                <h2 className="text-[28px] font-black leading-[1.5] text-white">

                  الأسئلة الشائعة حول التقويم الاقتصادي

                </h2>

                <p className="mt-1 text-[13px] leading-6 text-blue-100">

                  إجابات عن أبرز أسئلة المتداولين حول الأخبار الاقتصادية

                </p>

              </div>

            </div>

          </div>

          {/* FAQ ITEMS */}

          <div className="divide-y divide-slate-200 px-3 md:px-7">

            {faqItems.map((item) => (

              <details
                key={item.question}
                className="group"
              >

                <summary className="flex min-h-[46px] cursor-pointer list-none items-center justify-between gap-2.5 py-3 text-[14px] font-extrabold leading-[1.8] text-[#102747] transition hover:text-[#2059a4] md:gap-4 md:py-5 md:text-[16px] md:leading-7 [&::-webkit-details-marker]:hidden">

                  <span className="min-w-0 flex-1">

                    {item.question}

                  </span>

                  {/* MOBILE EXPAND ICON */}

                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#edf4fc] text-[#174b88] transition group-open:rotate-180 md:hidden">

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                    >

                      <path d="m6 9 6 6 6-6" />

                    </svg>

                  </span>

                  {/* DESKTOP & TABLET EXPAND ICON */}

                  <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-lg font-bold text-[#2059a4] transition group-open:rotate-45 group-open:bg-[#174b88] group-open:text-white md:flex">

                    +

                  </span>

                </summary>

                {/* FAQ ANSWER */}

                <div className="pb-3 text-[13px] leading-[1.9] text-slate-700 md:pb-5 md:pe-3 md:text-[15px] md:leading-[2]">

                  <p className="rounded-lg bg-[#f5f8fc] px-3 py-2.5 md:rounded-none md:bg-transparent md:p-0">

                    {item.answer}

                  </p>

                </div>

              </details>

            ))}

          </div>

        </div>

      </section>

            {/* ===================================================
          06 — DATA SOURCES AND METHODOLOGY
      =================================================== */}

      <section className={`${containerClass} pb-6 sm:pb-9`}>

        {/* ===============================================
            MOBILE DATA SOURCES
        =============================================== */}

        <div className="overflow-hidden rounded-[18px] border border-[#d6e0ed] bg-white md:hidden">

          {/* MOBILE HEADER */}

          <div className="flex items-center gap-2.5 border-b border-blue-100 bg-[#edf4fc] px-3.5 py-3">

            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#e0ebf9] text-[18px] font-black text-[#174b88]">

              i

            </span>

            <h2 className="min-w-0 text-[18px] font-black leading-7 text-[#102747]">

              مصادر البيانات والمنهجية

            </h2>

          </div>

          {/* MOBILE CONTENT */}

          <div className="p-3.5">

            <p className="text-[13px] leading-[1.9] text-slate-700">

              يعتمد التقويم الاقتصادي لبروكر العرب
              على البيانات الاقتصادية المتاحة من مزود
              البيانات، مع ترجمة أسماء الأحداث وإعداد
              شروحات المؤشرات الاقتصادية من خلال
              بروكر العرب.

            </p>

            {/* DATA PROVIDER */}

            <a
              href="https://www.financecalendar.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex min-h-11 items-center justify-between gap-2 rounded-lg border border-blue-100 bg-[#f5f8fc] px-3 py-2.5 transition hover:bg-blue-50"
            >

              <div className="flex min-w-0 items-center gap-1.5">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#174b88]"
                >

                  <ellipse cx="12" cy="5" rx="8" ry="3" />

                  <path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />

                  <path d="M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />

                </svg>

                <span className="text-[12px] font-bold text-slate-600">

                  مزود البيانات

                </span>

              </div>

              <div className="flex shrink-0 items-center gap-1.5">

                <span
                  dir="ltr"
                  className="text-[12px] font-black text-[#174b88]"
                >

                  Finance Calendar

                </span>

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#2059a4]"
                >

                  <path d="M13 5h6v6M19 5l-9 9" />

                  <path d="M19 13v6H5V5h6" />

                </svg>

              </div>

            </a>

            {/* EXPANDABLE METHODOLOGY */}

            <details className="group mt-3 overflow-hidden rounded-lg border border-blue-200 bg-[#edf4fc]">

              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-[12px] font-extrabold leading-6 text-[#174b88] [&::-webkit-details-marker]:hidden">

                <span className="group-open:hidden">

                  عرض تفاصيل منهجية البيانات

                </span>

                <span className="hidden group-open:inline">

                  إخفاء تفاصيل المنهجية

                </span>

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition group-open:rotate-180"
                >

                  <path d="m6 9 6 6 6-6" />

                </svg>

              </summary>

              <div className="space-y-2.5 border-t border-blue-100 bg-white px-3 py-3 text-[13px] leading-[1.9] text-slate-700">

                <p>

                  يتم تحديث البيانات بصورة دورية وفق
                  المعلومات المتاحة لدى مزود البيانات.
                  وقد تختلف التوقعات بين المصادر، كما
                  قد تتأخر بعض النتائج أو تخضع للمراجعة
                  بعد صدورها.

                </p>

                <p>

                  تصنف الأحداث حسب أهميتها المحتملة
                  للأسواق، وتعرض مواعيدها وفق المنطقة
                  الزمنية التي يختارها المستخدم.

                  ولا يعني عدم توفر قراءة رقمية أن
                  قيمة المؤشر تساوي صفراً.

                </p>

              </div>

            </details>

            {/* MOBILE RISK DISCLAIMER */}

            <div className="mt-4 border-t border-slate-200 pt-3">

              <div className="flex items-center gap-1.5">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-amber-600"
                >

                  <path d="M12 3 2 20h20L12 3Z" />

                  <path d="M12 9v5M12 17h.01" />

                </svg>

                <h3 className="text-[14px] font-black text-[#854d0e]">

                  تنبيه المخاطر

                </h3>

              </div>

              <p className="mt-2 text-[12px] leading-[1.9] text-slate-600">

                التقويم الاقتصادي أداة معلوماتية وتعليمية،
                ولا يمثل توصية بشراء أو بيع أي أصل مالي.
                ينبغي التحقق من البيانات لدى الجهات الرسمية
                وفهم مخاطر التداول قبل اتخاذ القرارات الاستثمارية.

              </p>

            </div>

          </div>

        </div>

        {/* ===============================================
            DESKTOP & TABLET DATA SOURCES
        =============================================== */}

        <div className="hidden rounded-[22px] border border-[#d6e0ed] bg-white p-6 md:block">

          <div className="flex items-start gap-3">

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] text-[18px] font-black text-[#174b88]">

              i

            </span>

            <div className="min-w-0 flex-1">

              <h2 className="text-[22px] font-black leading-8 text-[#102747]">

                مصادر البيانات ومنهجية التقويم الاقتصادي

              </h2>

              <div className="mt-3 space-y-3 text-[14px] leading-[2] text-slate-600">

                <p>

                  يعتمد التقويم الاقتصادي لبروكر العرب
                  على البيانات الاقتصادية المتاحة من

                  {" "}

                  <a
                    href="https://www.financecalendar.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-extrabold text-[#2059a4] hover:underline"
                  >

                    Finance Calendar

                  </a>

                  ، مع ترجمة أسماء الأحداث وإعداد
                  شروحات المؤشرات الاقتصادية من خلال
                  بروكر العرب.

                </p>

                <p>

                  يتم تحديث البيانات بصورة دورية وفق
                  المعلومات المتاحة لدى مزود البيانات.
                  وقد تختلف التوقعات بين المصادر، كما
                  قد تتأخر بعض النتائج أو تخضع للمراجعة
                  بعد صدورها.

                </p>

                <p>

                  تصنف الأحداث حسب أهميتها المحتملة
                  للأسواق، وتعرض مواعيدها وفق المنطقة
                  الزمنية التي يختارها المستخدم.

                  ولا يعني عدم توفر قراءة رقمية أن
                  قيمة المؤشر تساوي صفراً.

                </p>

              </div>

            </div>

          </div>

          <div className="mt-5 border-t border-slate-200 pt-4">

            <p className="text-[13px] leading-7 text-slate-500">

              <strong className="font-extrabold text-slate-700">

                تنبيه المخاطر:

              </strong>

              {" "}

              التقويم الاقتصادي أداة معلوماتية وتعليمية،
              ولا يمثل توصية بشراء أو بيع أي أصل مالي.
              ينبغي التحقق من البيانات لدى الجهات الرسمية
              وفهم مخاطر التداول قبل اتخاذ القرارات الاستثمارية.

            </p>

          </div>

        </div>

      </section>

          {/* ===============================================
          MOBILE EDUCATIONAL CONTENT STYLES
      =============================================== */}

      <style>{`

        @media (width < 768px) {

          #economic-calendar-education {
            min-width: 0;
            max-width: 100%;
          }

          /* SECTION SPACING */

          #economic-calendar-education > div > article,
          #economic-calendar-education > div > section {
            padding: 16px 12px;
          }

          /* MAIN SECTION HEADINGS */

          #economic-calendar-education > div > article > h2,
          #economic-calendar-education > div > section > h2 {
            font-size: 18px;
            line-height: 1.65;
            padding-inline-start: 9px;
            border-inline-start-width: 3px;
          }

          /* INTRODUCTORY PARAGRAPHS */

          #economic-calendar-education > div > section > p {
            margin-top: 10px;
            font-size: 14px;
            line-height: 1.9;
          }

          /* SUBHEADINGS */

          #economic-calendar-education > div > section > h3 {
            font-size: 16px;
            line-height: 1.7;
          }

          /* TEXT WRAPPING */

          #economic-calendar-education p {
            overflow-wrap: anywhere;
          }

          /* MARKET IMPACT */

          #economic-news-impact article {
            padding-top: 12px;
            padding-bottom: 12px;
          }

          #economic-news-impact article h3 {
            font-size: 15px;
            line-height: 1.7;
          }

          #economic-news-impact article p {
            font-size: 13px;
            line-height: 1.9;
          }

          #economic-news-impact article > div:last-child {
            margin-top: 8px;
          }

          /* FAQ SECTION */

          #faq h2 {
            font-size: 18px;
            line-height: 1.6;
          }

          #faq summary {
            font-size: 14px;
            line-height: 1.8;
            padding-top: 12px;
            padding-bottom: 12px;
          }

          #faq details > div {
            font-size: 13px;
            line-height: 1.9;
            padding-bottom: 12px;
          }

        }

      `}</style>

    </main>
  );
}