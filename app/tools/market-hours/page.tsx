import type { Metadata } from "next";
import Link from "next/link";
import MarketHoursTool from "../../components/MarketHoursTool";

/* =========================================================
   BROKER ALARAB
   GLOBAL FOREX & STOCK MARKET HOURS — ARABIC
========================================================= */

const SITE_URL = "https://brokeralarab.com";

const PAGE_URL = `${SITE_URL}/tools/market-hours`;

const PAGE_TITLE =
  "ساعات تداول الفوركس والأسواق العالمية حسب توقيتك";

const PAGE_DESCRIPTION =
  "تابع ساعات تداول الفوركس والبورصات العالمية حسب توقيت بلدك، ومواعيد فتح وإغلاق الأسواق وجلسات سيدني وطوكيو ولندن ونيويورك وفترات تداخلها.";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
  title: PAGE_TITLE,

  description: PAGE_DESCRIPTION,

  keywords: [
    "ساعات تداول الفوركس",
    "متى يفتح سوق الفوركس",
    "متى يغلق سوق الفوركس",
    "مواعيد فتح سوق الفوركس",
    "ساعات تداول الأسواق العالمية",
    "مواعيد جلسات التداول",
    "جلسات الفوركس",
    "جلسة لندن",
    "جلسة نيويورك",
    "جلسة طوكيو",
    "جلسة سيدني",
    "تداخل جلسات الفوركس",
    "ساعات تداول الفوركس بتوقيت السعودية",
    "ساعات تداول الفوركس بتوقيت الكويت",
    "ساعات تداول الفوركس بتوقيت الإمارات",
    "ساعات تداول الفوركس بتوقيت مصر",
    "متى يفتح السوق الأمريكي",
    "متى يغلق السوق الأمريكي",
    "مواعيد بورصة نيويورك",
    "مواعيد سوق لندن",
    "مواعيد سوق طوكيو",
    "مواعيد سوق سيدني",
    "forex market hours",
    "forex trading sessions",
    "global market hours",
  ],

  alternates: {
    canonical: PAGE_URL,

    languages: {
      ar: PAGE_URL,
      en: `${SITE_URL}/en/tools/market-hours`,
      "x-default": `${SITE_URL}/en/tools/market-hours`,
    },
  },

  openGraph: {
    title: PAGE_TITLE,

    description: PAGE_DESCRIPTION,

    url: PAGE_URL,

    siteName: "بروكر العرب",

    locale: "ar_AR",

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
   FOREX SESSION DATA
========================================================= */

const forexSessions = [
  {
    id: "sydney",

    flag: "🇦🇺",

    name: "جلسة سيدني",

    english: "Sydney Session",

    region: "أوقيانوسيا",

    open: "08:00",

    close: "17:00",

    timezone: "بتوقيت سيدني",

    color: "#0891b2",

    pairs: ["AUD/USD", "NZD/USD", "AUD/JPY"],

    description:
      "تمثل جلسة سيدني بداية النشاط اليومي في منطقة أوقيانوسيا، وتتأثر بالبيانات الاقتصادية الأسترالية والنيوزيلندية وتطورات الأسواق الآسيوية.",

    characteristics:
      "قد تكون السيولة أقل في بعض ساعات الجلسة مقارنة بالفترات التي تتداخل فيها الأسواق الأوروبية والأمريكية.",
  },

  {
    id: "tokyo",

    flag: "🇯🇵",

    name: "جلسة طوكيو",

    english: "Tokyo Session",

    region: "آسيا",

    open: "09:00",

    close: "18:00",

    timezone: "بتوقيت طوكيو",

    color: "#d97706",

    pairs: ["USD/JPY", "EUR/JPY", "AUD/JPY"],

    description:
      "تمثل جلسة طوكيو إحدى أهم فترات النشاط الآسيوي، وتتأثر بالبيانات اليابانية وقرارات بنك اليابان وتحركات الأسواق الإقليمية.",

    characteristics:
      "تختلف مستويات النشاط حسب الأحداث الاقتصادية والسيولة المتاحة، وقد تتأثر أزواج الين بصورة خاصة بالتطورات اليابانية.",
  },

  {
    id: "london",

    flag: "🇬🇧",

    name: "جلسة لندن",

    english: "London Session",

    region: "أوروبا",

    open: "08:00",

    close: "17:00",

    timezone: "بتوقيت لندن",

    color: "#2563eb",

    pairs: ["EUR/USD", "GBP/USD", "EUR/GBP"],

    description:
      "تعد لندن من أهم المراكز العالمية لتداول العملات الأجنبية، ويزداد خلالها نشاط المؤسسات المالية الأوروبية والمشاركين الدوليين.",

    characteristics:
      "قد ترتفع السيولة في أزواج العملات الرئيسية، خصوصاً أثناء تداخل الجلسة الأوروبية مع جلسة نيويورك.",
  },

  {
    id: "new-york",

    flag: "🇺🇸",

    name: "جلسة نيويورك",

    english: "New York Session",

    region: "أمريكا الشمالية",

    open: "08:00",

    close: "17:00",

    timezone: "بتوقيت نيويورك",

    color: "#6366f1",

    pairs: ["EUR/USD", "USD/CAD", "GBP/USD"],

    description:
      "تتأثر جلسة نيويورك بالبيانات الاقتصادية الأمريكية وقرارات الاحتياطي الفيدرالي وعوائد السندات وحركة الدولار الأمريكي.",

    characteristics:
      "قد تشهد الجلسة تحركات سعرية حادة عند صدور بيانات التضخم والتوظيف وقرارات السياسة النقدية.",
  },
];

/* =========================================================
   STOCK EXCHANGE REGULAR HOURS
========================================================= */

const stockExchanges = [
  {
    flag: "🇺🇸",
    name: "السوق الأمريكي",
    english: "NYSE / Nasdaq",
    timezone: "نيويورك",
    open: "09:30",
    close: "16:00",
    note: "جلسة التداول العادية للأسهم",
    source: "https://www.nyse.com/markets/hours-calendars",

    articleHref: "/articles/us-stock-market-hours",
    articleLabel: "دليل البورصة الأمريكية",
  },
  {
    flag: "🇬🇧",
    name: "بورصة لندن",
    english: "London Stock Exchange",
    timezone: "لندن",
    open: "08:00",
    close: "16:30",
    note: "ساعات التداول الاعتيادية",
    source: "https://www.londonstockexchange.com/",

    articleHref: "/articles/london-stock-exchange-hours",
    articleLabel: "دليل بورصة لندن",
  },
  {
    flag: "🇯🇵",
    name: "بورصة طوكيو",
    english: "Tokyo Stock Exchange",
    timezone: "طوكيو",
    open: "09:00",
    close: "15:30",
    note: "استراحة من 11:30 إلى 12:30",
    source:
      "https://www.jpx.co.jp/english/equities/trading/domestic/01.html",

    articleHref: null,
    articleLabel: null,
  },
  {
    flag: "🇦🇺",
    name: "بورصة سيدني",
    english: "Australian Securities Exchange",
    timezone: "سيدني",
    open: "10:00",
    close: "16:00",
    note: "ساعات التداول المستمر تقريباً",
    source: "https://www.asx.com.au/",

    articleHref: null,
    articleLabel: null,
  },
];

/* =========================================================
   RELATED ARTICLES — PUBLISHED CONTENT
========================================================= */

const relatedArticles = [
  {
    title: "أفضل أوقات تداول الذهب خلال اليوم",

    description:
      "تعرف على حركة الذهب خلال جلسات التداول العالمية وفترات النشاط والتقلبات السعرية.",

    href: "/articles/best-time-to-trade-gold",

    label: "الأسواق والاقتصاد",

    icon: "chart",
  },

  {
    title: "كيفية تداول الذهب للمبتدئين",

    description:
      "دليل شامل لفهم عقود الذهب وحساب حجم الصفقة والرافعة المالية وإدارة المخاطر.",

    href: "/articles/gold-trading-for-beginners",

    label: "أدلة التداول",

    icon: "book",
  },

  {
    title: "كيف يتفاعل الذهب مع قرارات الفيدرالي؟",

    description:
      "دراسة حول حركة الذهب وتأثره بقرارات أسعار الفائدة الأمريكية والسياسة النقدية.",

    href: "/articles/gold-reaction-fed-decisions",

    label: "الأسواق والاقتصاد",

    icon: "chart",
  },

  {
    title: "تأثير التضخم الأمريكي على أسعار الذهب",

    description:
      "تعرف على العلاقة بين بيانات التضخم والدولار والعوائد الحقيقية وحركة الذهب.",

    href: "/articles/us-inflation-impact-on-gold",

    label: "الأسواق والاقتصاد",

    icon: "chart",
  },
];

/* =========================================================
   RELATED TOOLS
========================================================= */

const relatedTools = [
  {
    title: "حاسبة إدارة المخاطر",

    description:
      "احسب قيمة المخاطرة قبل فتح الصفقة وحدد تعرضك المالي.",

    href: "/tools/risk-calculator",

    icon: "shield",
  },

  {
    title: "حاسبة الهامش",

    description:
      "تعرف على الهامش المطلوب وفق حجم العقد والرافعة المالية.",

    href: "/tools/margin-calculator",

    icon: "calculator",
  },

  {
    title: "حاسبة قيمة النقطة",

    description:
      "احسب قيمة تحركات الأسعار وفق زوج العملات وحجم العقد.",

    href: "/tools/pip-calculator",

    icon: "chart",
  },

  {
    title: "استراتيجية البرايس أكشن",

    description:
      "تعلم قراءة الاتجاهات وحركة السعر ومستويات الدعم والمقاومة.",

    href: "/strategies/price-action",

    icon: "chart",
  },
];

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const faqItems = [
  {
    question: "متى يفتح سوق الفوركس؟",

    answer:
      "يفتح سوق الفوركس الأسبوعي عادة يوم الأحد عند الساعة الخامسة مساءً بتوقيت نيويورك. ويوافق ذلك بداية يوم الاثنين في عدد من الدول العربية. تختلف مواعيد التنفيذ الدقيقة بين شركات التداول، وقد تتأثر بالعطلات الرسمية.",
  },

  {
    question: "متى يغلق سوق الفوركس يوم الجمعة؟",

    answer:
      "يغلق سوق الفوركس الأسبوعي عادة يوم الجمعة عند الساعة الخامسة مساءً بتوقيت نيويورك. قد يكون موعد الإغلاق في بعض الدول العربية عند منتصف الليل أو خلال الساعات الأولى من يوم السبت، بحسب المنطقة الزمنية والتوقيت الصيفي.",
  },

  {
    question: "متى يفتح سوق الفوركس بتوقيت السعودية؟",

    answer:
      "وفق الافتتاح الأسبوعي المرجعي عند الساعة 17:00 بتوقيت نيويورك، يفتح الفوركس عادة عند منتصف ليلة الأحد على الاثنين خلال التوقيت الصيفي الأمريكي، وعند الساعة الواحدة صباح الاثنين خلال التوقيت الشتوي الأمريكي. تعرض الأداة المواعيد المحسوبة تلقائياً حسب الأسبوع الحالي.",
  },

  {
    question: "متى يفتح سوق الفوركس بتوقيت الإمارات؟",

    answer:
      "يفتح الفوركس عادة عند الساعة الواحدة صباح الاثنين بتوقيت الإمارات خلال التوقيت الصيفي الأمريكي، وعند الساعة الثانية صباحاً خلال التوقيت الشتوي الأمريكي، وفق الموعد الأسبوعي المرجعي. قد تختلف مواعيد شركات التداول قليلاً عن هذه الساعات.",
  },

  {
    question: "هل سوق الفوركس مفتوح الآن؟",

    answer:
      "تعرض الأداة أعلى الصفحة حالة سوق الفوركس محسوبة وفق مواعيد التداول الأسبوعية المعتادة، إلى جانب الجلسات النشطة والوقت المتبقي حتى الافتتاح أو الإغلاق. لا تمثل هذه الحالة تغذية مباشرة من وسيط تداول.",
  },

  {
    question: "هل سوق الفوركس يعمل 24 ساعة يومياً؟",

    answer:
      "يعمل سوق العملات الأجنبية على مدار 24 ساعة تقريباً خلال خمسة أيام في الأسبوع نتيجة انتقال النشاط بين المراكز المالية العالمية. قد تفرض شركات التداول فترات توقف يومية أو ساعات مختلفة لبعض الأدوات المالية.",
  },

  {
    question: "هل سوق الفوركس مفتوح يوم السبت والأحد؟",

    answer:
      "يكون تداول الفوركس المعتاد مغلقاً خلال الجزء الأكبر من عطلة نهاية الأسبوع، ويستأنف النشاط عادة مساء الأحد بتوقيت نيويورك. تختلف الساعة واليوم المحليان للعودة إلى التداول باختلاف المنطقة الزمنية.",
  },

  {
    question: "ما هي جلسات الفوركس الرئيسية؟",

    answer:
      "تشمل فترات النشاط الرئيسية المتعارف عليها في سوق الفوركس جلسة سيدني وجلسة طوكيو وجلسة لندن وجلسة نيويورك. تمثل هذه الجلسات فترات نشاط في المراكز المالية المختلفة وليست بورصات مركزية مستقلة لسوق العملات.",
  },

  {
    question: "ما أفضل وقت لتداول الفوركس؟",

    answer:
      "لا توجد فترة تداول مثالية لجميع المتداولين. قد يرتفع النشاط والسيولة خلال تداخل لندن ونيويورك، لكن التقلبات والتكاليف ومخاطر التنفيذ قد ترتفع أيضاً. يعتمد اختيار الوقت على الأداة المالية والاستراتيجية والظروف الاقتصادية.",
  },

  {
    question: "متى تتداخل جلسة لندن مع جلسة نيويورك؟",

    answer:
      "تتداخل الجلستان عادة لمدة تقارب أربع ساعات خلال أيام التداول، وقد تتغير المدة والمواعيد عند اختلاف تواريخ الانتقال إلى التوقيت الصيفي بين بريطانيا والولايات المتحدة. تعرض الأداة فترة التداخل المحسوبة لليوم الحالي.",
  },

  {
    question: "هل تتغير جلسات الفوركس بسبب التوقيت الصيفي؟",

    answer:
      "نعم. تستخدم الولايات المتحدة وبريطانيا وأستراليا التوقيت الصيفي في فترات مختلفة، بينما لا تستخدمه اليابان. تعتمد الأداة على المناطق الزمنية الفعلية والتواريخ المحددة لاحتساب فروقات التوقيت.",
  },

  {
    question: "متى يفتح السوق الأمريكي للأسهم؟",

    answer:
      "تبدأ جلسة التداول العادية في بورصتي نيويورك وناسداك عادة عند الساعة 9:30 صباحاً وتنتهي الساعة 16:00 بتوقيت نيويورك خلال أيام العمل. قد تختلف المواعيد في العطلات والإغلاقات المبكرة.",
  },

  {
    question: "ما الفرق بين جلسة نيويورك للفوركس والسوق الأمريكي؟",

    answer:
      "جلسة نيويورك للفوركس تصف فترة النشاط المعتادة في سوق العملات الأجنبية خلال ساعات العمل الأمريكية، بينما السوق الأمريكي للأسهم يشير إلى ساعات التداول المحددة في بورصات مثل NYSE وNasdaq. لا تتطابق ساعات الاثنين بالضرورة.",
  },

  {
    question: "هل ساعات تداول الذهب هي نفسها ساعات الفوركس؟",

    answer:
      "تختلف ساعات تداول الذهب حسب الأداة المالية والوسيط. قد تتشابه مع ساعات الفوركس خلال أيام العمل، لكنها قد تتضمن فترات توقف يومية ومواعيد افتتاح وإغلاق مختلفة. يجب مراجعة مواصفات عقد الذهب لدى شركة التداول.",
  },

  {
    question: "هل تعرض الأداة المواعيد حسب توقيت بلدي تلقائياً؟",

    answer:
      "نعم. تستخدم الأداة المنطقة الزمنية المحددة في جهازك أو متصفحك لتحويل ساعات التداول تلقائياً. يمكنك أيضاً اختيار منطقة زمنية أخرى من القائمة دون الحاجة إلى تغيير إعدادات جهازك.",
  },

  {
    question: "هل تشمل الأداة العطلات الرسمية للبورصات؟",

    answer:
      "تعتمد النسخة الحالية على ساعات التداول المعتادة وأيام العمل الأسبوعية، ولا تتضمن تقاويم العطلات الرسمية والإغلاقات المبكرة والتوقفات الاستثنائية. يرجى الرجوع إلى البورصة أو شركة التداول للتحقق من المواعيد الخاصة بهذه الأيام.",
  },
];

/* =========================================================
   REFERENCE SOURCES
========================================================= */

const sources = [
  {
    name: "OANDA",

    description:
      "مرجع لساعات تداول العملات الأجنبية ومواعيد الافتتاح والإغلاق لدى الوسيط.",

    url: "https://www.oanda.com/",
  },

  {
    name: "New York Stock Exchange — NYSE",

    description:
      "ساعات التداول الرسمية وتقاويم العطلات والإغلاقات المبكرة.",

    url: "https://www.nyse.com/markets/hours-calendars",
  },

  {
    name: "Nasdaq",

    description:
      "مواعيد التداول والمعلومات المتعلقة بالأسواق الأمريكية.",

    url: "https://www.nasdaq.com/",
  },

  {
    name: "London Stock Exchange",

    description:
      "المعلومات الرسمية المتعلقة ببورصة لندن وساعات التداول.",

    url: "https://www.londonstockexchange.com/",
  },

  {
    name: "Japan Exchange Group — JPX",

    description:
      "ساعات جلسات التداول الصباحية والمسائية في بورصة طوكيو.",

    url: "https://www.jpx.co.jp/english/equities/trading/domestic/01.html",
  },

  {
    name: "Australian Securities Exchange — ASX",

    description:
      "المعلومات الرسمية حول مراحل التداول في السوق الأسترالي.",

    url: "https://www.asx.com.au/",
  },

  {
    name: "IANA Time Zone Database",

    description:
      "المرجع التقني للمناطق الزمنية والتغييرات المرتبطة بالتوقيت الصيفي.",

    url: "https://www.iana.org/time-zones",
  },
];

/* =========================================================
   REUSABLE STYLE CLASSES
========================================================= */

const containerClass =
  "mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8 xl:px-10";

const panelClass =
  "min-w-0 overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_14px_42px_rgba(15,23,42,0.045)]";

const headingClass =
  "text-[22px] font-black leading-[1.35] text-[#102747] sm:text-[28px] lg:text-[32px]";

const paragraphClass =
  "text-[13px] font-medium leading-[2] text-slate-600 sm:text-[14px]";

  /* =========================================================
   COUNTRY FLAG — SVG IMAGE
========================================================= */

function CountryFlag({
  flag,
  className = "",
}: {
  flag: string;
  className?: string;
}) {
  const code = Array.from(flag)
    .map((character) =>
      String.fromCharCode(
        (character.codePointAt(0) ?? 0) -
          0x1f1e6 +
          65
      )
    )
    .join("")
    .toLowerCase();

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[5px] border border-slate-200 bg-white shadow-sm ${className}`}
    >
      <img
        src={`https://flagcdn.com/${code}.svg`}
        alt=""
        aria-hidden="true"
        width={48}
        height={32}
        className="h-full w-full object-cover"
        draggable={false}
      />
    </span>
  );
}

/* =========================================================
   REUSABLE ICONS
========================================================= */

function SmallIcon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-5 w-5 ${className}`}
    >

      {name === "clock" ? (

        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>

      ) : name === "globe" ? (

        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
        </>

      ) : name === "shield" ? (

        <>
          <path d="m12 3 8 3v6c0 4-3.5 7-8 9-4.5-2-8-5-8-9V6z" />
          <path d="m9 12 2 2 4-4" />
        </>

      ) : name === "book" ? (

        <>
          <path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1z" />
          <path d="M12 6v14" />
        </>

      ) : name === "calculator" ? (

        <>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 3h2m4 0h2" />
        </>

      ) : name === "arrow" ? (

        <>
          <path d="M19 12H5m7 7-7-7 7-7" />
        </>

      ) : name === "layers" ? (

        <>
          <path d="m12 3 9 5-9 5-9-5z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </>

      ) : (

        <>
          <path d="M4 4v16h16" />
          <path d="m7 14 4-4 3 3 6-7" />
        </>

      )}

    </svg>
  );
}

/* =========================================================
   SHARED SECTION HEADER
========================================================= */

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-slate-100 bg-[linear-gradient(135deg,#f8fbff_0%,#ffffff_100%)] px-4 py-5 sm:px-6 sm:py-6">

      {eyebrow && (

        <span className="mb-2 inline-flex items-center gap-2 text-[11px] font-black text-brand-600">

          <span className="h-4 w-[3px] rounded-full bg-brand-500" />

          {eyebrow}

        </span>

      )}

      <h2 className={headingClass}>

        {title}

      </h2>

      {description && (

        <p className="mt-2 max-w-[1000px] text-[12px] font-medium leading-7 text-slate-500 sm:text-[14px]">

          {description}

        </p>

      )}

    </div>
  );
}

/* =========================================================
   RELATED LINK CARD
========================================================= */

function ResourceCard({
  title,
  description,
  href,
  icon,
  label,
  action = "عرض التفاصيل",
}: {
  title: string;
  description: string;
  href: string;
  icon: string;
  label?: string;
  action?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-w-0 flex-col rounded-[17px] border border-slate-200 bg-[#fbfdff] p-4 transition duration-300 hover:border-brand-300 hover:bg-brand-50/30 hover:shadow-[0_8px_24px_rgba(30,91,184,0.07)] sm:p-5"
    >

      <div className="flex items-center justify-between gap-2">

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-600">

          <SmallIcon name={icon} />

        </span>

        {label && (

          <span className="rounded-md bg-[#edf4fc] px-2 py-1 text-[9px] font-black text-brand-600">

            {label}

          </span>

        )}

      </div>

      <h3 className="mt-3 text-[14px] font-black leading-7 text-[#102747] transition group-hover:text-brand-600 sm:text-[16px]">

        {title}

      </h3>

      <p className="mb-4 mt-2 flex-1 text-[11px] font-medium leading-6 text-slate-500 sm:text-[12px] sm:leading-7">

        {description}

      </p>

      <span className="flex items-center gap-2 border-t border-slate-100 pt-3 text-[11px] font-black text-brand-600">

        {action}

        <SmallIcon
          name="arrow"
          className="!h-4 !w-4 transition-transform group-hover:-translate-x-1"
        />

      </span>

    </Link>
  );
}

/* =========================================================
   STRUCTURED DATA
========================================================= */

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "WebSite",

      "@id": `${SITE_URL}/#website`,

      url: SITE_URL,

      name: "بروكر العرب",

      alternateName: "Broker Alarab",

      inLanguage: ["ar", "en"],

      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },

    {
      "@type": "Organization",

      "@id": `${SITE_URL}/#organization`,

      name: "بروكر العرب",

      alternateName: "Broker Alarab",

      url: SITE_URL,
    },

    {
      "@type": "WebPage",

      "@id": `${PAGE_URL}#webpage`,

      url: PAGE_URL,

      name: PAGE_TITLE,

      headline: PAGE_TITLE,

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
        "@id": `${PAGE_URL}#market-hours-tool`,
      },

      hasPart: [
        {
          "@id": `${PAGE_URL}#faq`,
        },
      ],

      about: [
        {
          "@type": "Thing",
          name: "ساعات تداول الفوركس",
        },

        {
          "@type": "Thing",
          name: "Forex Market Hours",
        },

        {
          "@type": "Thing",
          name: "Forex Trading Sessions",
        },

        {
          "@type": "Thing",
          name: "Global Stock Exchanges",
        },

        {
          "@type": "Thing",
          name: "NYSE",
        },

        {
          "@type": "Thing",
          name: "London Stock Exchange",
        },

        {
          "@type": "Thing",
          name: "Tokyo Stock Exchange",
        },

        {
          "@type": "Thing",
          name: "Australian Securities Exchange",
        },
      ],
    },

    {
      "@type": "WebApplication",

      "@id": `${PAGE_URL}#market-hours-tool`,

      name: "أداة ساعات تداول الفوركس والأسواق العالمية",

      alternateName: "Broker Alarab Market Hours Tool",

      url: PAGE_URL,

      description: PAGE_DESCRIPTION,

      applicationCategory: "FinanceApplication",

      applicationSubCategory: "Forex Market Hours Tool",

      operatingSystem: "Any",

      browserRequirements: "Requires JavaScript",

      isAccessibleForFree: true,

      inLanguage: "ar",

      provider: {
        "@id": `${SITE_URL}/#organization`,
      },

      mainEntityOfPage: {
        "@id": `${PAGE_URL}#webpage`,
      },

      offers: {
        "@type": "Offer",

        price: "0",

        priceCurrency: "USD",
      },

      featureList: [
        "احتساب حالة سوق الفوركس وفق الجدول الأسبوعي المعتاد",
        "عرض جلسات الفوركس الأربع",
        "عرض ساعات البورصات العالمية",
        "تحويل ساعات التداول إلى توقيت المستخدم",
        "اختيار المنطقة الزمنية يدوياً",
        "حساب الوقت المتبقي حتى الافتتاح والإغلاق",
        "عرض فترات تداخل جلسات التداول",
        "معالجة تغييرات التوقيت الصيفي",
        "عرض خريطة ساعات التداول اليومية",
        "عرض مواعيد الفوركس حسب الدول العربية",
      ],

      audience: {
        "@type": "Audience",

        audienceType:
          "Forex traders, financial market participants and investors",
      },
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

          name: "ساعات الأسواق",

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
   MAIN PAGE
========================================================= */

export default function MarketHoursPage() {
  return (

    <main
      dir="rtl"
      className="min-h-screen bg-[#f4f7fb] text-[#0f172a]"
    >

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            structuredData
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* =====================================================
          01 — COMPACT PREMIUM HERO
      ====================================================== */}

      <section className="relative overflow-hidden border-b border-slate-200 bg-[linear-gradient(135deg,#edf4ff_0%,#f9fbff_60%,#e9f2ff_100%)]">

        {/* BACKGROUND GRID */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(30,91,184,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(30,91,184,0.055)_1px,transparent_1px)] [background-size:45px_45px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-36 h-[340px] w-[340px] rounded-full bg-brand-200/40 blur-[90px]"
        />

        <div className={`${containerClass} relative py-4 sm:py-6 lg:py-7`}>

          {/* BREADCRUMB */}

          <nav
            aria-label="مسار التنقل"
            className="mb-4 flex flex-wrap items-center gap-2 text-[10px] font-bold text-slate-500 sm:mb-5 sm:text-[11px]"
          >

            <Link
              href="/"
              className="transition hover:text-brand-600"
            >

              الرئيسية

            </Link>

            <span className="text-slate-300">/</span>

            <Link
              href="/tools"
              className="transition hover:text-brand-600"
            >

              أدوات التداول

            </Link>

            <span className="text-slate-300">/</span>

            <span
              aria-current="page"
              className="text-slate-700"
            >

              ساعات الأسواق

            </span>

          </nav>

          {/* HERO CONTENT */}

          <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-10">

            <div className="min-w-0">

              <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-[10px] font-black text-brand-600 shadow-sm">

                <SmallIcon
                  name="clock"
                  className="!h-3.5 !w-3.5"
                />

                مركز ساعات التداول العالمية

              </div>

              <h1 className="mt-3 text-[28px] font-black leading-[1.25] tracking-[-0.025em] text-[#07111f] sm:text-[38px] lg:text-[43px] xl:text-[49px]">

                ساعات تداول الفوركس

                <span className="block text-brand-600 sm:inline">

                  {" "}والأسواق العالمية

                </span>

              </h1>

              <p className="mt-3 max-w-[970px] text-[12px] font-medium leading-7 text-slate-600 sm:text-[14px] lg:text-[15px] lg:leading-8">

                تابع مواعيد فتح وإغلاق سوق الفوركس
                والبورصات العالمية، وتعرف على جلسات
                سيدني وطوكيو ولندن ونيويورك وفترات
                تداخلها، مع تحويل ساعات التداول
                تلقائياً إلى توقيت جهازك أو الدولة
                التي تختارها.

              </p>

              {/* DESKTOP FEATURES */}

              <div className="mt-4 hidden flex-wrap gap-2 lg:flex">

                {[
                  {
                    title: "توقيت محلي تلقائي",
                    icon: "globe",
                  },
                  {
                    title: "عدادات بالثواني",
                    icon: "clock",
                  },
                  {
                    title: "دعم التوقيت الصيفي",
                    icon: "layers",
                  },
                  {
                    title: "جلسات وبورصات عالمية",
                    icon: "chart",
                  },
                ].map((item) => (

                  <span
                    key={item.title}
                    className="inline-flex items-center gap-2 rounded-lg border border-white bg-white/90 px-3 py-2 text-[10px] font-bold text-slate-600 shadow-sm"
                  >

                    <SmallIcon
                      name={item.icon}
                      className="!h-3.5 !w-3.5 text-brand-600"
                    />

                    {item.title}

                  </span>

                ))}

              </div>

            </div>

            {/* COMPACT DESKTOP INFORMATION PANEL */}

            <div className="hidden grid-cols-2 gap-2 rounded-[20px] border border-brand-100 bg-white/80 p-3 shadow-[0_10px_30px_rgba(30,91,184,0.07)] lg:grid">

              {[
                {
                  value: "24/5",
                  label: "سوق الفوركس تقريباً",
                },
                {
                  value: "04",
                  label: "جلسات الفوركس",
                },
                {
                  value: "04",
                  label: "بورصات عالمية",
                },
                {
                  value: "16",
                  label: "توقيتات دول عربية",
                },
              ].map((item) => (

                <div
                  key={item.label}
                  className="rounded-[13px] border border-slate-200/80 bg-[#f7faff] px-2 py-3 text-center"
                >

                  <div
                    dir="ltr"
                    className="text-[26px] font-black leading-none tabular-nums text-brand-600 xl:text-[30px]"
                  >

                    {item.value}

                  </div>

                  <div className="mt-2 text-[10px] font-bold leading-5 text-slate-600">

                    {item.label}

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          02 — INTERACTIVE MARKET HOURS TOOL
      ====================================================== */}

      <section
        id="market-hours-tool"
        className={`${containerClass} scroll-mt-24 py-4 sm:py-6`}
      >

        <MarketHoursTool />

      </section>

      {/* =====================================================
          03 — QUICK FOREX ANSWER
      ====================================================== */}

      <section className={`${containerClass} pb-4 sm:pb-6`}>

        <div className={panelClass}>

          <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">

            {/* EXPLANATION */}

            <div className="p-5 sm:p-7 lg:p-8">

              <span className="inline-flex items-center gap-2 text-[11px] font-black text-brand-600">

                <span className="h-4 w-[3px] rounded-full bg-brand-500" />

                ساعات التداول الأسبوعية

              </span>

              <h2 className={`mt-2 ${headingClass}`}>

                متى يفتح ويغلق سوق الفوركس؟

              </h2>

              <p className={`mt-3 ${paragraphClass}`}>

                يعمل سوق العملات الأجنبية على مدار
                24 ساعة تقريباً خلال خمسة أيام في
                الأسبوع. ويبدأ التداول الأسبوعي
                عادة مساء يوم الأحد بتوقيت نيويورك،
                ثم يستمر النشاط عبر المراكز المالية
                العالمية حتى مساء يوم الجمعة.

              </p>

              <p className={`mt-3 ${paragraphClass}`}>

                تختلف مواعيد الافتتاح والإغلاق
                بالنسبة للمتداولين في الدول الأخرى
                نتيجة اختلاف المناطق الزمنية
                والتوقيت الصيفي. ولهذا تعرض الأداة
                أعلاه المواعيد المحسوبة تلقائياً
                وفق التوقيت الذي تختاره.

              </p>

              <a
                href="#market-hours-tool"
                className="mt-4 inline-flex items-center gap-2 text-[12px] font-black text-brand-600 hover:underline"
              >

                معرفة حالة سوق الفوركس الآن

                <SmallIcon
                  name="arrow"
                  className="!h-4 !w-4"
                />

              </a>

            </div>

            {/* REFERENCE WEEKLY HOURS */}

            <div className="border-t border-brand-100 bg-[#f2f7fd] p-4 sm:p-6 lg:border-r lg:border-t-0">

              <div className="mb-3 text-[11px] font-black text-slate-500">

                المواعيد المرجعية بتوقيت نيويورك

              </div>

              <div className="grid grid-cols-2 gap-3">

                <div className="rounded-[17px] border border-emerald-200 bg-white p-3 text-center sm:p-5">

                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-black text-emerald-700">

                    <span className="h-2 w-2 rounded-full bg-emerald-500" />

                    افتتاح السوق

                  </div>

                  <div
                    dir="ltr"
                    className="mt-3 text-[27px] font-black tabular-nums text-emerald-700 sm:text-[34px]"
                  >

                    17:00

                  </div>

                  <div className="mt-2 text-[12px] font-black text-[#102747]">

                    الأحد

                  </div>

                </div>

                <div className="rounded-[17px] border border-slate-200 bg-white p-3 text-center sm:p-5">

                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-black text-slate-600">

                    <span className="h-2 w-2 rounded-full bg-slate-400" />

                    إغلاق السوق

                  </div>

                  <div
                    dir="ltr"
                    className="mt-3 text-[27px] font-black tabular-nums text-brand-600 sm:text-[34px]"
                  >

                    17:00

                  </div>

                  <div className="mt-2 text-[12px] font-black text-[#102747]">

                    الجمعة

                  </div>

                </div>

              </div>

              <div className="mt-3 rounded-xl border border-blue-100 bg-white/80 px-3 py-3 text-[11px] font-medium leading-6 text-slate-500">

                المواعيد مرجعية لسوق العملات وليست
                مواعيد تنفيذ موحدة لدى جميع الوسطاء.
                قد تختلف بسبب العطلات أو توقفات
                التداول أو شروط الأداة المالية.

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          04 — FOREX TRADING SESSIONS
      ====================================================== */}

      {/* =====================================================
    04 — FOREX TRADING SESSIONS
====================================================== */}

<section
  id="forex-sessions"
  className={`${containerClass} scroll-mt-24 py-4 sm:py-6`}
>

  <div className={panelClass}>

    <SectionHeader
      eyebrow="سوق العملات الأجنبية"
      title="جلسات تداول الفوركس العالمية"
      description="ينتقل النشاط في سوق العملات بين أربعة مراكز مالية رئيسية. تعرف على مواعيد افتتاح وإغلاق كل جلسة، وأهم العملات وخصائص التداول."
    />

    <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">

      {forexSessions.map((session) => (

        <Link
          key={session.id}
          href={`/articles/${session.id}-forex-session`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`اقرأ دليل ${session.name} للفوركس — يفتح في تبويب جديد`}
          className="group relative flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-[#fbfdff] p-3.5 !no-underline transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600 sm:p-5"
        >

          {/* Session Accent */}

          <div
            className="absolute inset-x-0 top-0 h-[4px]"
            style={{
              backgroundColor: session.color,
            }}
          />

          {/* Session Header */}

          <div className="flex min-w-0 items-center gap-3">

            <div className="flex h-[43px] w-[58px] shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm sm:h-[54px] sm:w-[76px]">

              <CountryFlag
                flag={session.flag}
                className="h-[27px] w-[41px] sm:h-[34px] sm:w-[51px]"
              />

            </div>

            <div className="min-w-0 flex-1">

              <h3 className="!m-0 text-[16px] font-black leading-6 text-[#102747] transition group-hover:text-brand-600 sm:text-[18px]">

                {session.name}

              </h3>

              <div className="mt-1 text-[10px] font-bold leading-4 text-slate-500">

                {session.english} · {session.region}

              </div>

            </div>

          </div>

          {/* Opening & Closing Hours */}

          <div className="mt-3 rounded-[13px] border border-slate-200 bg-white p-3 text-center sm:mt-4">

            <div
              dir="rtl"
              className="grid grid-cols-2 items-center"
              style={{
                color: session.color,
              }}
            >

              <div className="min-w-0">

                <div className="text-[10px] font-medium opacity-80 sm:text-[11px]">

                  الافتتاح

                </div>

                <bdi
                  dir="ltr"
                  className="mt-1 block text-[21px] font-black leading-tight tabular-nums sm:text-[24px]"
                >

                  {session.open}

                </bdi>

              </div>

              <div className="min-w-0 border-r border-slate-200">

                <div className="text-[10px] font-medium opacity-80 sm:text-[11px]">

                  الإغلاق

                </div>

                <bdi
                  dir="ltr"
                  className="mt-1 block text-[21px] font-black leading-tight tabular-nums sm:text-[24px]"
                >

                  {session.close}

                </bdi>

              </div>

            </div>

            <div className="mt-2 text-[10px] font-bold text-slate-500">

              {session.timezone}

            </div>

          </div>

          {/* Session Description */}

          <p className="mb-0 mt-3 text-[11px] font-medium leading-6 text-slate-600 sm:mt-4 sm:text-[12px] sm:leading-7">

            {session.description}

          </p>

          <p className="mb-3 mt-2 hidden flex-1 text-[11px] leading-7 text-slate-500 sm:block">

            {session.characteristics}

          </p>

          {/* Currency Pairs */}

          <div className="mt-3 border-t border-slate-200 pt-3 sm:mt-auto">

            <div className="mb-2 text-[10px] font-bold text-slate-500">

              أزواج عملات مرتبطة بالجلسة

            </div>

            <div
              dir="ltr"
              className="flex flex-wrap gap-1.5"
            >

              {session.pairs.map((pair) => (
                <span
                  key={pair}
                  className="rounded-md border border-blue-100 bg-[#edf4fc] px-2 py-1 text-[10px] font-black text-brand-600"
                >

                  {pair}

                </span>
              ))}

            </div>

          </div>

          {/* Article Link */}

          <div
            className="mt-3 flex min-h-[40px] items-center justify-between gap-2 rounded-lg border bg-white px-3 py-2 text-[11px] font-black transition group-hover:bg-slate-50 sm:text-[12px]"
            style={{
              color: session.color,
              borderColor: `${session.color}35`,
            }}
          >

            <span>

              اقرأ دليل {session.name}

            </span>

            <span
              aria-hidden="true"
              className="shrink-0 text-[17px] leading-none"
            >

              ↗

            </span>

          </div>

        </Link>

      ))}

    </div>

    <div className="border-t border-slate-100 bg-[#f8fafc] px-4 py-3 text-[11px] font-medium leading-6 text-slate-500 sm:px-6">

      ساعات الجلسات تمثل فترات نشاط مرجعية
      متعارفاً عليها، وليست ساعات تداول رسمية
      لبورصات مستقلة. لا تعني أزواج العملات
      المذكورة أنها الأكثر ربحية خلال الجلسة.

    </div>

  </div>

</section>

      {/* =====================================================
          05 — SESSION OVERLAPS & MARKET LIQUIDITY
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">

          {/* SESSION OVERLAP */}

          <article className={`${panelClass} p-5 sm:p-7`}>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-brand-50 text-brand-600">

              <SmallIcon name="layers" />

            </div>

            <h2 className={`mt-4 ${headingClass}`}>

              ما المقصود بتداخل جلسات الفوركس؟

            </h2>

            <p className={`mt-3 ${paragraphClass}`}>

              يحدث تداخل الجلسات عندما تكون
              فترتان من فترات النشاط الرئيسية
              في سوق العملات مفتوحتين في الوقت
              نفسه. وقد يساهم ذلك في زيادة
              مشاركة المؤسسات المالية والمتداولين
              من مناطق جغرافية متعددة.

            </p>

            <div className="mt-5 rounded-[17px] border border-blue-100 bg-[#f3f7fd] p-4">

              <div className="flex flex-wrap items-center gap-2">

                <span className="text-[23px]">

                  🇬🇧

                </span>

                <span className="text-[13px] font-black text-[#102747]">

                  لندن

                </span>

                <span className="text-slate-400">+</span>

                <span className="text-[23px]">

                  🇺🇸

                </span>

                <span className="text-[13px] font-black text-[#102747]">

                  نيويورك

                </span>

              </div>

              <div className="mt-4 space-y-2.5">

                <div className="relative h-6 rounded-lg bg-white">

                  <div className="absolute right-0 top-0 flex h-full w-[70%] items-center justify-center rounded-lg bg-[#2563eb] text-[10px] font-black text-white">

                    London Session

                  </div>

                </div>

                <div className="relative h-6 rounded-lg bg-white">

                  <div className="absolute left-0 top-0 flex h-full w-[65%] items-center justify-center rounded-lg bg-[#6366f1] text-[10px] font-black text-white">

                    New York Session

                  </div>

                </div>

              </div>

              <div className="mt-3 text-center text-[11px] font-black text-brand-600">

                تداخل الجلستين — رسم توضيحي غير مقيّد بتوقيت

              </div>

            </div>

            <p className={`mt-4 ${paragraphClass}`}>

              يعد تداخل لندن ونيويورك من الفترات
              المهمة في سوق الفوركس نتيجة النشاط
              المشترك للمراكز المالية الأوروبية
              والأمريكية. وتعرض الأداة الفترة
              المحسوبة لليوم الحالي وفق المنطقة
              الزمنية المختارة.

            </p>

          </article>

          {/* LIQUIDITY FACTORS */}

          <article className={`${panelClass} p-5 sm:p-7`}>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-brand-50 text-brand-600">

              <SmallIcon name="chart" />

            </div>

            <h2 className="mt-4 text-[23px] font-black leading-[1.35] text-[#102747] sm:text-[28px]">

              كيف يؤثر وقت التداول على السوق؟

            </h2>

            <div className="mt-5 space-y-3">

              {[
                {
                  title: "السيولة",

                  text:
                    "قد ترتفع السيولة عند زيادة مشاركة المؤسسات المالية وتداخل الجلسات الرئيسية.",
                },

                {
                  title: "التذبذب السعري",

                  text:
                    "يمكن أن تزداد سرعة حركة الأسعار أثناء الفترات النشطة أو عند صدور البيانات الاقتصادية.",
                },

                {
                  title: "السبريد وتكاليف التداول",

                  text:
                    "تتغير فروقات الأسعار حسب السيولة والوسيط والأداة المالية وظروف التنفيذ.",
                },

                {
                  title: "الانزلاق السعري",

                  text:
                    "قد يرتفع خطر اختلاف سعر التنفيذ عن السعر المتوقع خلال الأخبار والتقلبات الحادة.",
                },

                {
                  title: "الاحتفاظ بالصفقات",

                  text:
                    "قد تنشأ فجوات سعرية عند إعادة افتتاح الأسواق بعد عطلة نهاية الأسبوع.",
                },
              ].map((item, index) => (

                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-[13px] border border-slate-100 bg-[#f8fafc] p-3"
                >

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fd] text-[11px] font-black text-brand-600">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <div className="min-w-0">

                    <h3 className="text-[13px] font-black text-[#102747]">

                      {item.title}

                    </h3>

                    <p className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">

                      {item.text}

                    </p>

                  </div>

                </div>

              ))}

            </div>

          </article>

        </div>

      </section>

      {/* =====================================================
          06 — STOCK EXCHANGE HOURS
      ====================================================== */}

      {/* =====================================================
    06 — STOCK EXCHANGE HOURS
====================================================== */}

<section
  id="stock-exchanges"
  className={`${containerClass} scroll-mt-24 py-4 sm:py-6`}
>

  <div className={panelClass}>

    <SectionHeader
      eyebrow="أسواق الأسهم العالمية"
      title="ساعات تداول البورصات العالمية"
      description="تختلف ساعات البورصات الرسمية عن جلسات الفوركس. فيما يلي مواعيد التداول المعتادة بالتوقيت المحلي لكل سوق."
    />

    <div className="grid grid-cols-2 gap-2 p-3 sm:gap-3 sm:p-5 xl:grid-cols-4">

      {stockExchanges.map((market) => (

        <article
          key={market.name}
          className="flex min-w-0 flex-col rounded-[16px] border border-slate-200 bg-[#fbfdff] p-2.5 sm:p-5"
        >

          {/* Exchange Header */}

          <div className="flex min-h-[50px] min-w-0 items-center gap-2 sm:min-h-[60px] sm:gap-3">

            <div className="flex h-[32px] w-[43px] shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm sm:h-[48px] sm:w-[65px]">

              <CountryFlag
                flag={market.flag}
                className="h-[20px] w-[30px] sm:h-[29px] sm:w-[44px]"
              />

            </div>

            <div className="min-w-0 flex-1">

              <h3 className="!m-0 text-[11px] font-black leading-5 text-[#102747] sm:text-[17px] sm:leading-6">

                {market.name}

              </h3>

              <p className="!mb-0 !mt-1 text-[9px] font-semibold leading-[1.5] text-slate-500 sm:text-[11px] sm:leading-5">

                {market.english}

              </p>

            </div>

          </div>

          {/* Opening & Closing Hours */}

          <div
            dir="rtl"
            className="mt-3 grid grid-cols-2 gap-1.5 sm:mt-4 sm:gap-2"
          >

            {/* Opening */}

            <div className="rounded-lg border border-emerald-100 bg-emerald-50/70 px-1 py-2 text-center sm:p-3">

              <div className="text-[9px] font-bold text-emerald-700 sm:text-[11px]">

                الافتتاح

              </div>

              <div
                dir="ltr"
                className="mt-1 whitespace-nowrap text-[15px] font-black tabular-nums text-emerald-700 sm:text-[22px]"
              >

                {market.open}

              </div>

            </div>

            {/* Closing */}

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-1 py-2 text-center sm:p-3">

              <div className="text-[9px] font-bold text-slate-600 sm:text-[11px]">

                الإغلاق

              </div>

              <div
                dir="ltr"
                className="mt-1 whitespace-nowrap text-[15px] font-black tabular-nums text-brand-600 sm:text-[22px]"
              >

                {market.close}

              </div>

            </div>

          </div>

          {/* Market Time Zone */}

          <div className="mt-2.5 text-center text-[10px] font-bold text-slate-500 sm:mt-3">

            بتوقيت {market.timezone}

          </div>

          {/* Market Note */}

          <p className="mb-3 mt-1.5 flex-1 text-center text-[10px] leading-5 text-slate-500 sm:mt-2 sm:text-[11px]">

            {market.note}

          </p>

          {/* Exchange Article & Official Source */}

          <div className="mt-auto flex flex-col gap-2 border-t border-slate-200 pt-2.5 sm:pt-3">

            {market.articleHref && market.articleLabel && (

              <Link
                href={market.articleHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-[#edf5ff] px-1.5 py-2 text-center text-[10px] font-black text-brand-600 !no-underline transition hover:border-blue-300 hover:bg-blue-100 sm:min-h-[40px] sm:px-3 sm:text-[12px]"
              >

                {market.articleLabel}

                <span
                  aria-hidden="true"
                  className="shrink-0 text-[13px]"
                >

                  ↗

                </span>

              </Link>

            )}

            <a
              href={market.source}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-[10px] font-bold text-slate-500 transition hover:text-brand-600 hover:underline sm:text-[11px]"
            >

              المصدر الرسمي ↗

            </a>

          </div>

        </article>

      ))}

    </div>

    {/* Exchange Hours Notice */}

    <div className="border-t border-amber-100 bg-amber-50/70 px-4 py-3 text-[11px] font-medium leading-6 text-amber-900 sm:px-6">

      لا تشمل هذه المواعيد جلسات ما قبل
      الافتتاح وما بعد الإغلاق والمزادات
      والعطلات الرسمية والإغلاقات المبكرة.

    </div>

  </div>

</section>

      {/* =====================================================
          07 — FOREX VS STOCKS VS GOLD
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <SectionHeader
            eyebrow="فهم اختلاف الأسواق"
            title="الفرق بين ساعات تداول الفوركس والأسهم والذهب"
            description="لا تعمل جميع الأدوات المالية وفق جدول تداول موحد، حتى إذا كانت متاحة داخل منصة التداول نفسها."
          />

          <div className="grid gap-3 p-3 sm:p-5 lg:grid-cols-3">

            {[
              {
                name: "سوق الفوركس",

                english: "Forex",

                hours: "24/5 تقريباً",

                icon: "globe",

                text:
                  "سوق لا مركزي تتوزع فيه أنشطة تداول العملات بين المراكز المالية العالمية، مع افتتاح وإغلاق أسبوعي وفترات توقف قد يحددها الوسيط.",

                href: "#market-hours-tool",

                action: "عرض ساعات الفوركس",
              },

              {
                name: "أسواق الأسهم",

                english: "Stock Exchanges",

                hours: "جلسات محددة",

                icon: "chart",

                text:
                  "تعمل البورصات وفق مواعيد رسمية محلية تختلف من دولة إلى أخرى، وتتأثر بالعطلات والإغلاقات المبكرة ومراحل التداول المختلفة.",

                href: "#stock-exchanges",

                action: "عرض ساعات البورصات",
              },

              {
                name: "سوق الذهب",

                english: "Gold / XAUUSD",

                hours: "حسب الأداة المالية",

                icon: "clock",

                text:
                  "تختلف ساعات تداول الذهب بين العقود الآجلة وعقود الفروقات والأسواق الأخرى، وقد تشمل توقفات يومية تختلف عن ساعات الفوركس.",

                href: "/articles/best-time-to-trade-gold",

                action: "أفضل أوقات تداول الذهب",
              },
            ].map((item) => (

              <article
                key={item.name}
                className="flex min-w-0 flex-col rounded-[17px] border border-slate-200 bg-[#fbfdff] p-4 sm:p-5"
              >

                <div className="flex items-center gap-3">

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-brand-50 text-brand-600">

                    <SmallIcon name={item.icon} />

                  </span>

                  <div>

                    <h3 className="text-[17px] font-black text-[#102747]">

                      {item.name}

                    </h3>

                    <p className="mt-0.5 text-[10px] font-bold text-slate-500">

                      {item.english}

                    </p>

                  </div>

                </div>

                <div className="mt-4 rounded-xl bg-[#edf4fc] px-3 py-3 text-center text-[15px] font-black text-brand-600">

                  {item.hours}

                </div>

                <p className="mb-4 mt-3 flex-1 text-[12px] leading-7 text-slate-600">

                  {item.text}

                </p>

                <Link
                  href={item.href}
                  className="flex items-center justify-between gap-2 border-t border-slate-200 pt-3 text-[11px] font-black text-brand-600 hover:underline"
                >

                  {item.action}

                  <SmallIcon
                    name="arrow"
                    className="!h-4 !w-4"
                  />

                </Link>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          08 — US STOCK MARKET
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <div className="grid lg:grid-cols-[minmax(0,1fr)_350px]">

            <article className="p-5 sm:p-7 lg:p-8">

              <span className="inline-flex items-center gap-2 text-[11px] font-black text-brand-600">

                <span className="text-[19px]">

                  🇺🇸

                </span>

                الأسواق الأمريكية

              </span>

              <h2 className={`mt-3 ${headingClass}`}>

                متى يفتح السوق الأمريكي حسب توقيت بلدي؟

              </h2>

              <p className={`mt-4 ${paragraphClass}`}>

                تبدأ جلسة التداول العادية في بورصتي
                نيويورك وناسداك عند الساعة التاسعة
                والنصف صباحاً وتنتهي عند الرابعة
                مساءً بتوقيت نيويورك خلال أيام
                التداول المعتادة.

              </p>

              <p className={`mt-3 ${paragraphClass}`}>

                يتغير موعد افتتاح السوق الأمريكي
                بالنسبة للمتداولين في الدول العربية
                عند انتقال الولايات المتحدة بين
                التوقيت الصيفي والشتوي.

                ولأن الدول لا تغير ساعاتها في
                التواريخ نفسها، فإن استخدام فرق
                ثابت بالساعات قد يؤدي إلى حساب
                مواعيد غير دقيقة.

              </p>

              <p className={`mt-3 ${paragraphClass}`}>

                اختر تبويب البورصات العالمية في
                الأداة أعلاه، ثم حدد توقيت بلدك
                لمعرفة المواعيد المحلية وموعد
                الافتتاح أو الإغلاق التالي.

              </p>

              <a
                href="#market-hours-tool"
                className="mt-5 inline-flex min-h-[43px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 text-[12px] font-black text-white transition hover:bg-brand-700"
              >

                معرفة ساعات السوق الأمريكي

                <SmallIcon
                  name="arrow"
                  className="!h-4 !w-4"
                />

              </a>

            </article>

            <aside className="border-t border-blue-100 bg-[#f1f6fd] p-4 sm:p-6 lg:border-r lg:border-t-0">

              <div className="text-[12px] font-black text-[#102747]">

                مثال بتوقيت السعودية والكويت

              </div>

              <p className="mt-1 text-[11px] leading-6 text-slate-500">

                ساعات التداول العادية للأسهم الأمريكية

              </p>

              <div className="mt-4 space-y-3">

                <div className="rounded-[15px] border border-slate-200 bg-white p-4">

                  <div className="text-[11px] font-black text-brand-600">

                    التوقيت الصيفي الأمريكي

                  </div>

                  <div
                    dir="ltr"
                    className="mt-3 text-center text-[24px] font-black tabular-nums text-[#102747]"
                  >

                    16:30 – 23:00

                  </div>

                </div>

                <div className="rounded-[15px] border border-slate-200 bg-white p-4">

                  <div className="text-[11px] font-black text-brand-600">

                    التوقيت الشتوي الأمريكي

                  </div>

                  <div
                    dir="ltr"
                    className="mt-3 text-center text-[24px] font-black tabular-nums text-[#102747]"
                  >

                    17:30 – 00:00

                  </div>

                </div>

              </div>

              <p className="mt-3 text-[10px] leading-6 text-slate-500">

                يشير 00:00 إلى منتصف الليل وبداية
                اليوم التالي. الأمثلة لا تشمل
                العطلات والإغلاق المبكر.

              </p>

            </aside>

          </div>

        </div>

      </section>

      {/* =====================================================
          09 — DAYLIGHT SAVING TIME
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <SectionHeader
            eyebrow="المناطق الزمنية"
            title="كيف يؤثر التوقيت الصيفي على ساعات التداول؟"
            description="لا تتغير ساعات التداول المحلية للسوق بالضرورة عند انتقال الدولة إلى التوقيت الصيفي، ولكن يتغير الموعد بالنسبة للمتداول في منطقة زمنية أخرى."
          />

          <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">

            {[
              {
                flag: "🇺🇸",

                name: "الولايات المتحدة",

                summer: "UTC−4",

                winter: "UTC−5",

                text:
                  "تعتمد نيويورك التوقيت الصيفي والشتوي وفق الجدول الأمريكي.",
              },

              {
                flag: "🇬🇧",

                name: "المملكة المتحدة",

                summer: "UTC+1",

                winter: "UTC+0",

                text:
                  "تختلف تواريخ تغيير الساعة البريطانية عن التواريخ الأمريكية.",
              },

              {
                flag: "🇯🇵",

                name: "اليابان",

                summer: "UTC+9",

                winter: "UTC+9",

                text:
                  "لا تستخدم اليابان التوقيت الصيفي حالياً.",
              },

              {
                flag: "🇦🇺",

                name: "أستراليا — سيدني",

                summer: "UTC+11",

                winter: "UTC+10",

                text:
                  "يختلف الموسم الصيفي في سيدني عن الموسم في نصف الكرة الشمالي.",
              },
            ].map((item) => (

              <article
                key={item.name}
                className="rounded-[15px] border border-slate-200 bg-[#fbfdff] p-4"
              >

                <div className="flex items-center gap-2">

                  <span className="text-[23px]">

                    {item.flag}

                  </span>

                  <h3 className="text-[13px] font-black text-[#102747]">

                    {item.name}

                  </h3>

                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">

                  <div className="rounded-lg bg-amber-50 p-3 text-center">

                    <div className="text-[10px] font-bold text-amber-700">

                      الصيف

                    </div>

                    <div
                      dir="ltr"
                      className="mt-1.5 text-[15px] font-black text-amber-800"
                    >

                      {item.summer}

                    </div>

                  </div>

                  <div className="rounded-lg bg-blue-50 p-3 text-center">

                    <div className="text-[10px] font-bold text-blue-700">

                      الشتاء

                    </div>

                    <div
                      dir="ltr"
                      className="mt-1.5 text-[15px] font-black text-brand-600"
                    >

                      {item.winter}

                    </div>

                  </div>

                </div>

                <p className="mt-3 text-[11px] leading-6 text-slate-500">

                  {item.text}

                </p>

              </article>

            ))}

          </div>

          <div className="border-t border-blue-100 bg-[#f3f7fd] px-4 py-4 sm:px-6">

            <p className="text-[12px] font-medium leading-7 text-slate-600">

              تستخدم أداة بروكر العرب معرفات المناطق
              الزمنية المعتمدة في المتصفح مثل{" "}

              <bdi className="font-bold text-brand-600">

                America/New_York

              </bdi>

              {" "}و{" "}

              <bdi className="font-bold text-brand-600">

                Europe/London

              </bdi>

              {" "}بدلاً من الاعتماد على فرق ساعات
              ثابت طوال العام. لذلك يتم احتساب
              موعد كل جلسة وفق التاريخ والمنطقة
              الزمنية المحددة.

            </p>

          </div>

        </div>

      </section>

      {/* =====================================================
          10 — BROKER COMPARISON LINKS
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className="relative overflow-hidden rounded-[24px] border border-brand-100 bg-[linear-gradient(135deg,#eef5ff_0%,#ffffff_100%)] shadow-[0_12px_35px_rgba(30,91,184,0.05)]">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-brand-100/70 blur-[75px]"
          />

          <div className="relative grid items-center gap-5 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:p-8">

            <div>

              <span className="inline-flex items-center gap-2 text-[11px] font-black text-brand-600">

                <SmallIcon
                  name="shield"
                  className="!h-4 !w-4"
                />

                مقارنة الوسطاء

              </span>

              <h2 className={`mt-3 ${headingClass}`}>

                اختر شركة التداول وفق شروط حسابك

              </h2>

              <p className={`mt-3 ${paragraphClass}`}>

                قد تختلف ساعات التداول والسبريد
                وتنفيذ الأوامر وفترات التوقف
                اليومية بين شركات التداول.

                لذلك يجب مراجعة مواصفات الأدوات
                المالية والتراخيص وتكاليف التداول
                وشروط الحساب قبل اختيار الوسيط.

              </p>

            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              {[
                {
                  title: "تقييمات شركات التداول",

                  href: "/brokers",

                  icon: "chart",
                },

                {
                  title: "مقارنة شركات التداول",

                  href: "/compare",

                  icon: "layers",
                },

                {
                  title: "شركات التداول بأقل سبريد",

                  href: "/lowest-spread-brokers",

                  icon: "calculator",
                },

                {
                  title: "التحقق من تراخيص الشركات",

                  href: "/licenses#license-search",

                  icon: "shield",
                },
              ].map((item) => (

                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-h-[65px] min-w-0 items-center justify-between gap-3 rounded-[13px] border border-blue-100 bg-white p-3 text-[12px] font-black text-[#102747] shadow-sm transition hover:border-brand-300 hover:text-brand-600"
                >

                  <span className="flex min-w-0 items-center gap-2">

                    <SmallIcon
                      name={item.icon}
                      className="shrink-0 text-brand-600"
                    />

                    {item.title}

                  </span>

                  <SmallIcon
                    name="arrow"
                    className="!h-4 !w-4 shrink-0 text-brand-600 transition-transform group-hover:-translate-x-1"
                  />

                </Link>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
    11 — RELATED ARTICLES — RESPONSIVE COMPACT
====================================================== */}

<section className={`${containerClass} py-4 sm:py-6`}>

  <div className={panelClass}>

    {/* SECTION HEADER */}

    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#f8fbff] px-3 py-4 sm:px-6 sm:py-6">

      <div>

        <span className="text-[10px] font-black text-brand-600 sm:text-[11px]">

          أبحاث وأدلة بروكر العرب

        </span>

        <h2 className="mt-1.5 text-[19px] font-black leading-7 text-[#102747] sm:text-[28px] lg:text-[32px]">

          مقالات تساعدك على فهم حركة الأسواق

        </h2>

        <p className="mt-2 hidden text-[12px] leading-6 text-slate-500 sm:block">

          تعرف على العلاقة بين ساعات التداول
          والأحداث الاقتصادية والسيولة وتحركات الأسعار.

        </p>

      </div>

      {/* DESKTOP LINK */}

      <Link
        href="/articles"
        className="hidden items-center gap-2 text-[12px] font-black text-brand-600 hover:underline sm:inline-flex"
      >

        جميع المقالات والتقارير

        <SmallIcon
          name="arrow"
          className="!h-4 !w-4"
        />

      </Link>

    </div>

    {/* ===============================================
        MOBILE — COMPACT ARTICLE LIST WITH IMAGES
    ================================================ */}

    <div className="p-2.5 sm:hidden">

      <div className="divide-y divide-slate-100">

        {relatedArticles.map((article) => (

          <Link
            key={article.href}
            href={article.href}
            className="group flex min-w-0 items-center gap-3 rounded-lg px-1 py-3 transition hover:bg-brand-50/40"
          >

            {/* ARTICLE THUMBNAIL */}

            <div className="h-[65px] w-[91px] shrink-0 overflow-hidden rounded-[9px] border border-slate-200 bg-[#edf4fc]">

              <img
                src={`${article.href}.webp`}
                alt=""
                loading="lazy"
                width={182}
                height={130}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

            </div>

            {/* ARTICLE TITLE AND CATEGORY */}

            <div className="min-w-0 flex-1">

              <span className="inline-block rounded bg-[#edf4fc] px-1.5 py-0.5 text-[9px] font-bold text-brand-600">

                {article.label}

              </span>

              <h3 className="mt-1.5 text-[12px] font-black leading-[1.7] text-[#102747] transition group-hover:text-brand-600">

                {article.title}

              </h3>

            </div>

            {/* ARROW */}

            <SmallIcon
              name="arrow"
              className="!h-3.5 !w-3.5 shrink-0 text-brand-600 transition-transform group-hover:-translate-x-1"
            />

          </Link>

        ))}

      </div>

      {/* VIEW ALL ARTICLES BUTTON */}

      <Link
        href="/articles"
        className="mt-2 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[11px] border border-brand-200 bg-brand-50 px-3 text-[12px] font-black text-brand-600 transition hover:bg-blue-100"
      >

        جميع المقالات والتقارير

        <SmallIcon
          name="arrow"
          className="!h-4 !w-4"
        />

      </Link>

    </div>

    {/* ===============================================
        TABLET & DESKTOP — ORIGINAL ARTICLE CARDS
    ================================================ */}

    <div className="hidden gap-3 p-5 sm:grid sm:grid-cols-2 xl:grid-cols-4">

      {relatedArticles.map((article) => (

        <ResourceCard
          key={article.href}
          title={article.title}
          description={article.description}
          href={article.href}
          icon={article.icon}
          label={article.label}
          action="اقرأ المقال"
        />

      ))}

    </div>

  </div>

</section>

      {/* =====================================================
          12 — RELATED TRADING TOOLS
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#f8fbff] px-4 py-5 sm:px-6">

            <div>

              <span className="text-[11px] font-black text-brand-600">

                أدوات المتداول

              </span>

              <h2 className={`mt-2 ${headingClass}`}>

                أدوات تداول تساعدك على إدارة صفقاتك

              </h2>

            </div>

            <Link
              href="/tools"
              className="inline-flex items-center gap-2 text-[12px] font-black text-brand-600 hover:underline"
            >

              استعرض جميع الأدوات

              <SmallIcon
                name="arrow"
                className="!h-4 !w-4"
              />

            </Link>

          </div>

          <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">

            {relatedTools.map((tool) => (

              <ResourceCard
                key={tool.href}
                title={tool.title}
                description={tool.description}
                href={tool.href}
                icon={tool.icon}
                action="عرض التفاصيل"
              />

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          13 — FAQ
      ====================================================== */}

      <section
        id="faq"
        className={`${containerClass} scroll-mt-24 py-4 sm:py-6`}
      >

        <div className={panelClass}>

          <SectionHeader
            eyebrow="الأسئلة الشائعة"
            title="أسئلة شائعة حول ساعات تداول الفوركس والأسواق"
            description="إجابات عن مواعيد الافتتاح والإغلاق وجلسات التداول العالمية والتوقيت الصيفي."
          />

          <div className="grid items-start gap-3 p-3 sm:p-5 lg:grid-cols-2">

            {faqItems.map((item) => (

              <details
                key={item.question}
                className="group min-w-0 overflow-hidden rounded-[14px] border border-slate-200 bg-[#fbfdff] transition hover:border-blue-200"
              >

                <summary className="flex min-h-[65px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[13px] font-black leading-6 text-[#102747] [&::-webkit-details-marker]:hidden sm:text-[14px]">

                  <span>

                    {item.question}

                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-[18px] font-bold text-brand-600 transition-transform group-open:rotate-45">

                    +

                  </span>

                </summary>

                <div className="border-t border-slate-100 bg-white px-4 py-4 text-[12px] font-medium leading-[2] text-slate-600 sm:text-[13px]">

                  {item.answer}

                </div>

              </details>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          14 — METHODOLOGY & SOURCES
      ====================================================== */}

      <section className={`${containerClass} py-4 sm:py-6`}>

        <div className={panelClass}>

          <SectionHeader
            eyebrow="الدقة والشفافية"
            title="منهجية احتساب ساعات التداول والمصادر"
            description="تعرف على كيفية احتساب المواعيد والعدادات والمراجع المستخدمة لفهم ساعات الأسواق المالية."
          />

          <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:p-7">

            {/* METHODOLOGY */}

            <div>

              <h3 className="text-[17px] font-black text-[#102747]">

                كيف تعمل أداة ساعات الأسواق؟

              </h3>

              <div className="mt-4 space-y-3">

                {[
                  {
                    title: "تحديد المنطقة الزمنية",

                    text:
                      "تقرأ الأداة إعدادات المنطقة الزمنية في المتصفح، مع إمكانية اختيار توقيت آخر يدوياً.",
                  },

                  {
                    title: "تحويل المواعيد",

                    text:
                      "يتم تحويل مواعيد كل جلسة وسوق باستخدام التاريخ الفعلي والمنطقة الزمنية المرجعية.",
                  },

                  {
                    title: "احتساب حالة السوق",

                    text:
                      "تتم مقارنة الوقت الحالي بمواعيد التداول الأسبوعية واليومية المعتادة.",
                  },

                  {
                    title: "العداد التنازلي",

                    text:
                      "يحسب الفرق الزمني بين الوقت الحالي وموعد الافتتاح أو الإغلاق المجدول التالي.",
                  },

                  {
                    title: "تغيرات التوقيت الصيفي",

                    text:
                      "تعتمد الحسابات على بيانات المناطق الزمنية المتوفرة في بيئة تشغيل المتصفح.",
                  },
                ].map((item, index) => (

                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-[12px] bg-[#f5f8fc] p-3"
                  >

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand-100 bg-white text-[10px] font-black text-brand-600">

                      {index + 1}

                    </span>

                    <div>

                      <h4 className="text-[12px] font-black text-[#102747]">

                        {item.title}

                      </h4>

                      <p className="mt-1 text-[11px] leading-6 text-slate-600">

                        {item.text}

                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* SOURCE LINKS */}

            <div>

              <h3 className="text-[17px] font-black text-[#102747]">

                المصادر والمراجع الرسمية

              </h3>

              <div className="mt-4 space-y-2">

                {sources.map((source) => (

                  <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-w-0 items-center justify-between gap-3 rounded-[12px] border border-slate-200 bg-white p-3 transition hover:border-brand-300 hover:bg-[#f8fbff]"
                  >

                    <div className="min-w-0">

                      <div
                        dir="ltr"
                        className="break-words text-right text-[12px] font-black leading-6 text-brand-600"
                      >

                        {source.name}

                      </div>

                      <p className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[11px]">

                        {source.description}

                      </p>

                    </div>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-[16px] text-brand-600"
                    >

                      ↗

                    </span>

                  </a>

                ))}

              </div>

            </div>

          </div>

          <div className="border-t border-amber-100 bg-amber-50/60 px-4 py-4 sm:px-6">

            <h3 className="text-[12px] font-black text-amber-900">

              حدود الأداة ودقة المواعيد

            </h3>

            <p className="mt-2 text-[11px] font-medium leading-6 text-amber-900/80 sm:text-[12px]">

              تعتمد هذه الأداة على المواعيد المعتادة
              وليست مرتبطة بتغذية مباشرة من البورصات
              أو شركات التداول. لا تشمل النسخة الحالية
              تقاويم العطلات الرسمية والإغلاقات المبكرة
              والتوقفات الاستثنائية، كما قد تختلف
              ساعات التنفيذ حسب الوسيط والأداة
              المالية. تحقق دائماً من المواعيد
              الرسمية لدى مزود الخدمة قبل التداول.

            </p>

          </div>

        </div>

      </section>

      {/* =====================================================
          15 — BOTTOM NAVIGATION
      ====================================================== */}

      <section className={`${containerClass} pb-8 pt-4 sm:pb-12`}>

        <div className="flex flex-col gap-4 rounded-[20px] border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">

          <div>

            <div className="text-[15px] font-black text-[#102747]">

              بروكر العرب | Broker Alarab

            </div>

            <p className="mt-1 text-[11px] leading-6 text-slate-500">

              أدوات التداول وتقييمات الوسطاء
              والأبحاث المالية المتخصصة.

            </p>

          </div>

          <div className="flex flex-wrap gap-2">

            <Link
              href="/learn-trading"
              className="flex min-h-[42px] flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-[12px] font-black text-[#102747] transition hover:bg-slate-50"
            >

              تعلم التداول

            </Link>

            <a
              href="#market-hours-tool"
              className="flex min-h-[42px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-600 px-4 text-[12px] font-black text-white transition hover:bg-brand-700"
            >

              العودة إلى ساعات الأسواق

              <SmallIcon
                name="clock"
                className="!h-4 !w-4"
              />

            </a>

          </div>

        </div>

      </section>

    </main>
  );
}