
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowUp,
  ArrowDown,
  ExternalLink,
  CalendarDays,
  CalendarCheck,
  Landmark,
  Droplets,
  Fuel,
  Globe2,
  TrendingUp,
  TrendingDown,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Info,
  Clock,
  DollarSign,
  Factory,
  Layers3,
  ChartNoAxesCombined,
} from "lucide-react";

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
   ARABIC ARTICLE — OPEC AND OIL PRICES
========================================================= */

export const revalidate = 3600;

const SLUG = "how-opec-decisions-affect-oil-prices";

const HERO_IMAGE =
  "/articles/how-opec-decisions-affect-oil-prices.webp";

const CATEGORY = "الأسواق والاقتصاد";
const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title: "كيف تؤثر قرارات أوبك على أسعار النفط؟",

  seoTitle:
  "كيف تؤثر قرارات أوبك على أسعار النفط؟",

  titleMain: "كيف تؤثر قرارات أوبك",

  titleHighlight: "على أسعار النفط؟",

  description:
    "تعرف على تأثير قرارات أوبك وأوبك بلس على أسعار النفط، ودور تخفيض الإنتاج والمخزونات الأمريكية والفائدة والدولار في حركة أسعار خام برنت والنفط الأمريكي WTI.",

  subcategory: "الأسواق والاقتصاد",

  articleType: "دليل تحليل أسواق النفط والطاقة",

  breadcrumb: "تأثير قرارات أوبك على النفط",

  author: "فريق تحرير بروكر العرب",

  published: "2026-12-10",

  modified: "2026-12-10",

  heroAlt:
    "تأثير قرارات منظمة أوبك وأوبك بلس على أسعار النفط الخام وخام برنت والنفط الأمريكي WTI",

  heroCaption:
    "تؤثر قرارات إنتاج النفط وتوقعات العرض والطلب والمخزونات العالمية والسياسة النقدية في حركة أسواق الطاقة.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  bestBrokers: "/best-brokers",

  lowestSpread: "/lowest-spread-brokers",

  licenses: "/licenses",

  tools: "/tools",

  learnTrading: "/learn-trading",

  economicCalendar:
    "/tools/economic-calendar",

  fed: "/interest-rates/fed",

  interestRates: "/interest-rates",

  marketHours: "/tools/market-hours",

  startingCapital:
    "/articles/how-much-money-to-start-forex-trading",

  goldProfit:
    "/articles/gold-trading-profit-loss-calculation",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title: "OPEC – Official Website",
    url: "https://www.opec.org/",
  },
  {
    title: "OPEC – April 2020 Production Agreement",
    url: "https://www.opec.org/pr-detail/310-12-apr-2020.html",
  },
  {
    title: "OPEC – October 2022 Production Decision",
    url: "https://opec.org/pr-detail/73-05-oct-2022.html",
  },
  {
    title: "EIA – What Drives Crude Oil Prices",
    url: "https://www.eia.gov/finance/markets/crudeoil/",
  },
  {
    title: "EIA – Weekly Petroleum Status Report",
    url: "https://www.eia.gov/petroleum/supply/weekly/",
  },
  {
    title: "International Energy Agency – Oil Market Report",
    url: "https://www.iea.org/reports/oil-market-report",
  },
  {
    title: "Federal Reserve – Monetary Policy",
    url: "https://www.federalreserve.gov/monetarypolicy.htm",
  },
];

/* =========================================================
   SELECTED BROKERS
========================================================= */

const SELECTED_BROKERS = [
  {
    name: "إكسنس",
    nameEn: "Exness",
    aliases: ["exness"],
  },
  {
    name: "إكس إس",
    nameEn: "XS",
    aliases: ["xs", "xs-com", "xscom"],
  },
  {
    name: "ون رويال",
    nameEn: "OneRoyal",
    aliases: [
      "oneroyal",
      "one-royal",
      "royal",
    ],
  },
  {
    name: "ألتيما ماركتس",
    nameEn: "Ultima Markets",
    aliases: [
      "ultima",
      "ultima-markets",
      "ultimamarkets",
    ],
  },
  {
    name: "كابيتال دوت كوم",
    nameEn: "Capital.com",
    aliases: [
      "capital",
      "capital-com",
      "capital.com",
      "capitalcom",
    ],
  },
  {
    name: "آي سي ماركتس",
    nameEn: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
];

/* =========================================================
   TYPES
========================================================= */

type BrokerData = {
  id: number;
  name: string | null;
  name_en: string | null;
  slug: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type PreparedBroker = BrokerData & {
  displayName: string;
  displayNameEn: string;
};

/* =========================================================
   DATA HELPERS
========================================================= */

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function formatRating(
  value: number | string | null
) {
  if (
    value === null ||
    String(value).trim() === "" ||
    !Number.isFinite(Number(value))
  ) {
    return "—";
  }

  return Number(value).toFixed(2);
}

function hasValidReferral(
  broker: PreparedBroker
) {
  return Boolean(
    broker.slug &&
    broker.real_account_url?.trim()
  );
}

/* =========================================================
   FETCH SELECTED BROKERS
========================================================= */

async function getSelectedBrokers():
  Promise<PreparedBroker[]> {

  const supabase = await createClient();

  const result = await supabase
    .from("brokers")
    .select(`
      id,
      name,
      name_en,
      slug,
      logo,
      rating,
      real_account_url
    `);

  if (result.error) {
    console.error(
      "OPEC article: brokers query failed",
      result.error.message
    );

    return [];
  }

  const brokers =
    (result.data || []) as BrokerData[];

  return SELECTED_BROKERS.map((item) => {

    const broker = brokers.find((broker) => {

      const slug =
        normalizeName(broker.slug);

      const nameEn =
        normalizeName(broker.name_en);

      const name =
        normalizeName(broker.name);

      return (
        Boolean(broker.slug) &&
        (
          item.aliases.some(
            (alias) =>
              normalizeName(alias) === slug
          ) ||
          nameEn === normalizeName(item.nameEn) ||
          name === normalizeName(item.nameEn)
        )
      );
    });

    if (!broker) return null;

    return {
      ...broker,
      displayName: item.name,
      displayNameEn: item.nameEn,
    };

  }).filter(
    (broker): broker is PreparedBroker =>
      broker !== null
  );
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "كيف تؤثر قرارات أوبك على أسعار النفط؟",

    answer:
      "تؤثر قرارات أوبك وأوبك بلس على توقعات المعروض العالمي من النفط. فعندما ينخفض الإنتاج الفعلي مع استقرار الطلب، قد تتعرض الأسعار لضغوط صعودية. أما زيادة المعروض فقد تضغط على الأسعار، لكن الاستجابة النهائية تعتمد على توقعات السوق والمخزونات والطلب العالمي والعوامل الجيوسياسية.",
  },
  {
    question:
      "هل يؤدي خفض إنتاج النفط دائماً إلى ارتفاع الأسعار؟",

    answer:
      "لا. قد تنخفض أسعار النفط رغم خفض الإنتاج إذا كانت التخفيضات أقل من توقعات المستثمرين، أو إذا تراجع الطلب العالمي بصورة أكبر من انخفاض المعروض، أو إذا زاد إنتاج الدول الأخرى.",
  },
  {
    question:
      "ما الفرق بين أوبك وأوبك بلس؟",

    answer:
      "أوبك هي منظمة الدول المصدرة للنفط، بينما يشير أوبك بلس إلى إطار التعاون بين دول أوبك وعدد من الدول المنتجة للنفط من خارج المنظمة، ومنها روسيا. يهدف التعاون إلى تنسيق السياسات الإنتاجية والمساهمة في استقرار سوق النفط.",
  },
  {
    question:
      "لماذا تعد السعودية مؤثرة في قرارات أوبك؟",

    answer:
      "تعد السعودية من أبرز منتجي ومصدري النفط عالمياً، وتمتلك قدرات إنتاجية واحتياطية تمنحها دوراً مهماً في إدارة المعروض النفطي. ومع ذلك، تتأثر الأسعار أيضاً بقرارات بقية المنتجين والطلب العالمي وظروف السوق.",
  },
  {
    question:
      "متى تعقد اجتماعات أوبك وأوبك بلس؟",

    answer:
      "تعقد الاجتماعات وفق جداول تعلنها المنظمة، وقد تشمل اجتماعات وزارية دورية واجتماعات استثنائية واجتماعات لجان مراقبة الإنتاج. ينبغي الرجوع إلى الموقع الرسمي لأوبك لمعرفة المواعيد المؤكدة.",
  },
  {
    question:
      "ما تأثير زيادة إنتاج أوبك على أسعار النفط؟",

    answer:
      "قد تؤدي زيادة الإنتاج الفعلي إلى ارتفاع المعروض والضغط على الأسعار إذا لم يرتفع الطلب بالمقدار نفسه. لكن الأسعار قد ترتفع رغم زيادة الإنتاج إذا كانت الزيادة أقل من توقعات السوق أو إذا كان الطلب ينمو بوتيرة أسرع.",
  },
  {
    question:
      "كيف تؤثر مخزونات النفط الأمريكية على أسعار النفط؟",

    answer:
      "قد يشير ارتفاع مخزونات النفط إلى وفرة المعروض أو ضعف الاستهلاك أو تغيرات في الواردات والصادرات ونشاط المصافي، بينما قد يشير انخفاضها إلى ظروف أكثر تشدداً في السوق. ويقارن المستثمرون القراءة الفعلية بتوقعاتهم وبقية مكونات التقرير.",
  },
  {
    question:
      "ما الفرق بين تقرير EIA وتقرير API لمخزونات النفط؟",

    answer:
      "يصدر تقرير EIA عن إدارة معلومات الطاقة الأمريكية، وهي جهة حكومية، بينما يصدر تقرير API عن معهد البترول الأمريكي، وهو جهة صناعية. وقد تختلف تقديرات المخزونات بين التقريرين بسبب اختلاف البيانات والمنهجيات.",
  },
  {
    question:
      "ما الفرق بين خام برنت والنفط الأمريكي WTI؟",

    answer:
      "خام برنت معيار مرجعي لتسعير جزء كبير من تجارة النفط العالمية، بينما يعد خام غرب تكساس الوسيط WTI معياراً رئيسياً للنفط الأمريكي. تتأثر أسعارهما بالعوامل العالمية والمحلية، وقد يتغير الفارق السعري بينهما بمرور الوقت.",
  },
  {
    question:
      "كيف تؤثر أسعار الفائدة الأمريكية على النفط؟",

    answer:
      "تؤثر أسعار الفائدة بصورة غير مباشرة من خلال الدولار الأمريكي وتكاليف التمويل وتوقعات النمو الاقتصادي والطلب على الطاقة. وقد يؤدي تشديد السياسة النقدية إلى ضغوط على الطلب، لكن العلاقة ليست ثابتة وتعتمد على ظروف الاقتصاد والسوق.",
  },
  {
    question:
      "هل ارتفاع الدولار الأمريكي يؤدي إلى انخفاض النفط؟",

    answer:
      "قد يؤدي ارتفاع الدولار إلى زيادة تكلفة النفط المقوم بالدولار بالنسبة إلى المشترين الذين يستخدمون عملات أخرى. لكن النفط والدولار قد يتحركان في الاتجاه نفسه أحياناً نتيجة عوامل مثل الأزمات الجيوسياسية أو تغيرات العرض والطلب.",
  },
  {
    question:
      "كيف تؤثر أسعار النفط على الدولار الكندي؟",

    answer:
      "تعد كندا من الدول المنتجة والمصدرة للنفط، ولذلك قد يؤثر ارتفاع أسعار الطاقة إيجابياً على إيرادات قطاع التصدير وبعض العوامل الداعمة للدولار الكندي. إلا أن أسعار الفائدة والدولار الأمريكي والبيانات الاقتصادية الأخرى قد تغير هذه العلاقة.",
  },
  {
    question:
      "هل ارتفاع أسعار النفط يؤدي إلى ارتفاع التضخم؟",

    answer:
      "قد يؤدي ارتفاع النفط إلى زيادة تكاليف الوقود والنقل والإنتاج، مما يساهم في ارتفاع بعض مكونات التضخم. ويعتمد حجم التأثير على استمرارية ارتفاع الأسعار والضرائب وأسعار الصرف وطريقة انتقال التكاليف إلى المستهلكين.",
  },
  {
    question:
      "ما مخاطر تداول النفط أثناء اجتماعات أوبك؟",

    answer:
      "قد تشهد أسعار النفط تقلبات حادة واتساعاً في السبريد وانزلاقاً سعرياً وفجوات سعرية أثناء صدور القرارات المهمة. وقد يتم تنفيذ أوامر وقف الخسارة بأسعار تختلف عن المستويات المحددة، وفق ظروف السوق وشروط الوسيط.",
  },
  {
    question:
      "كيف أتابع الأخبار الاقتصادية المؤثرة على النفط؟",

    answer:
      "يمكن متابعة الموقع الرسمي لأوبك وتقارير إدارة معلومات الطاقة الأمريكية ووكالة الطاقة الدولية، بالإضافة إلى التقويم الاقتصادي لبروكر العرب لمتابعة مواعيد ونتائج البيانات المتاحة مثل مخزونات النفط والتضخم والفائدة والنمو الاقتصادي.",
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

  tags: [
    "أسعار النفط",
    "منظمة أوبك",
    "أوبك بلس",
    "تداول النفط",
    "مخزونات النفط الأمريكية",
    "خام برنت",
    "النفط الأمريكي",
    "التقويم الاقتصادي",
    "أسعار الفائدة الأمريكية",
  ],

  keywords: [
    "كيف تؤثر قرارات أوبك على أسعار النفط",
    "تأثير قرارات أوبك على النفط",
    "تأثير أوبك بلس على أسعار النفط",
    "قرارات أوبك",
    "اجتماعات أوبك",
    "اجتماع أوبك بلس",
    "خفض إنتاج النفط",
    "زيادة إنتاج النفط",
    "تأثير تخفيض إنتاج النفط على الأسعار",
    "لماذا ترتفع أسعار النفط",
    "أسباب انخفاض أسعار النفط",
    "العوامل المؤثرة على أسعار النفط",
    "مخزونات النفط الأمريكية",
    "تأثير مخزونات النفط على الأسعار",
    "تقرير مخزونات النفط EIA",
    "تقرير مخزونات النفط API",
    "الفرق بين خام برنت و WTI",
    "تأثير الفائدة الأمريكية على النفط",
    "تأثير الدولار على أسعار النفط",
    "تأثير النفط على التضخم",
    "تأثير النفط على الدولار الكندي",
    "تداول النفط وقت الأخبار",
    "شركات تداول النفط",
    "تداول النفط الخام",
    "التقويم الاقتصادي للنفط",
    "تحليل أسعار النفط",
    "OPEC",
    "OPEC+",
    "Brent Crude Oil",
    "WTI Crude Oil",
  ],

  about: [
    {
      "@type": "Organization",
      name: "Organization of the Petroleum Exporting Countries",
      url: "https://www.opec.org/",
    },
    {
      "@type": "Thing",
      name: "أوبك بلس",
    },
    {
      "@type": "Thing",
      name: "أسعار النفط الخام",
    },
    {
      "@type": "Thing",
      name: "خام برنت",
    },
    {
      "@type": "Thing",
      name: "خام غرب تكساس الوسيط",
    },
    {
      "@type": "Thing",
      name: "مخزونات النفط الأمريكية",
    },
    {
      "@type": "Thing",
      name: "السياسة النقدية الأمريكية",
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
    id: "what-is-opec",
    label: "ما هي منظمة أوبك؟",
  },
  {
    id: "opec-vs-opec-plus",
    label: "الفرق بين أوبك وأوبك بلس",
  },
  {
    id: "opec-oil-price-impact",
    label: "كيف تؤثر قرارات أوبك على أسعار النفط؟",
  },
  {
    id: "oil-trading-brokers",
    label: "شركات تداول النفط والطاقة",
  },
  {
    id: "oil-production-decisions",
    label: "تأثير خفض وزيادة إنتاج النفط",
  },
  {
    id: "market-expectations",
    label: "لماذا ينخفض النفط رغم خفض الإنتاج؟",
  },
  {
    id: "economic-events",
    label: "الأخبار الاقتصادية المؤثرة على النفط",
  },
  {
    id: "crude-oil-inventories",
    label: "كيفية قراءة مخزونات النفط الأمريكية",
  },
  {
    id: "historical-opec-decisions",
    label: "أمثلة تاريخية على قرارات أوبك",
  },
  {
    id: "fed-interest-rates",
    label: "تأثير الفائدة الأمريكية على النفط",
  },
  {
    id: "oil-us-dollar",
    label: "العلاقة بين النفط والدولار الأمريكي",
  },
  {
    id: "oil-currencies-inflation",
    label: "تأثير النفط على العملات والتضخم",
  },
  {
    id: "brent-vs-wti",
    label: "الفرق بين خام برنت وWTI",
  },
  {
    id: "compare-oil-brokers",
    label: "مقارنة شركات تداول النفط",
  },
  {
    id: "opec-meeting-checklist",
    label: "ماذا تراقب قبل اجتماع أوبك؟",
  },
  {
    id: "oil-trading-risks",
    label: "مخاطر تداول النفط وقت الأخبار",
  },
  {
    id: "official-oil-sources",
    label: "المصادر الرسمية لمتابعة النفط",
  },
  {
    id: "opec-faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "conclusion",
    label: "الخلاصة",
  },
];

/* =========================================================
   INTERNAL LINK
========================================================= */

function InternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   BROKER LOGO
========================================================= */

function BrokerLogo({
  broker,
  compact = false,
}: {
  broker: PreparedBroker;
  compact?: boolean;
}) {
  return (
    <Link
      href={`/brokers/${broker.slug}`}
      aria-label={`تقييم شركة ${broker.displayName}`}
      className="!flex w-full items-center justify-center !no-underline"
    >

      {broker.logo ? (

        <img
          src={broker.logo}
          alt={`شعار ${broker.displayName}`}
          loading="lazy"
          className={
            compact
              ? "!m-0 !h-[65px] !w-[145px] !max-w-full !max-h-none !rounded-none object-contain sm:!h-[55px] sm:!w-[160px]"
              : "!m-0 !h-[55px] !w-[140px] !max-w-full !max-h-none !rounded-none object-contain md:!h-[75px] md:!w-[220px] lg:!h-[85px] lg:!w-[240px]"
          }
        />

      ) : (

        <span
          dir="ltr"
          className="text-[14px] font-black text-[#102747] sm:text-[17px]"
        >
          {broker.displayNameEn}
        </span>

      )}

    </Link>
  );
}

/* =========================================================
   BROKER RATING
========================================================= */

function BrokerRating({
  broker,
  compact = false,
}: {
  broker: PreparedBroker;
  compact?: boolean;
}) {
  return (
    <div
      dir="ltr"
      className="inline-flex items-center justify-center gap-1.5"
    >

      <span
        className={`font-black text-[#176ac8] ${
          compact
            ? "text-[21px]"
            : "text-[25px]"
        }`}
      >
        {formatRating(broker.rating)}
      </span>

      {formatRating(broker.rating) !== "—" && (

        <span className="text-[16px] text-amber-500">
          ★
        </span>

      )}

    </div>
  );
}

/* =========================================================
   BROKER REVIEW BUTTON
========================================================= */

function BrokerReviewButton({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <Link
      href={`/brokers/${broker.slug}`}
      className="!flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
    >

      تقييم الشركة

      <ArrowLeft
        size={15}
        className="shrink-0"
      />

    </Link>
  );
}

/* =========================================================
   OPEN ACCOUNT BUTTON
========================================================= */

function OpenAccountButton({
  broker,
}: {
  broker: PreparedBroker;
}) {
  if (!hasValidReferral(broker)) {
    return (
      <span className="flex min-h-[40px] w-full items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[11px] font-bold text-slate-500">
        الرابط غير متاح
      </span>
    );
  }

  return (
    <a
      href={`/go/${broker.slug}?type=real&source=${SLUG}`}
      target="_blank"
      rel="noopener noreferrer sponsored"
      aria-label={`فتح حساب مع ${broker.displayName}`}
      className="!flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline transition hover:bg-[#10735b] sm:text-[13px]"
    >

      فتح حساب

      <ExternalLink
        size={14}
        className="shrink-0"
      />

    </a>
  );
}

/* =========================================================
   BROKER ACTIONS
========================================================= */

function BrokerActions({
  broker,
}: {
  broker: PreparedBroker;
}) {
  return (
    <div className="grid w-full grid-cols-2 gap-2">

      <BrokerReviewButton broker={broker} />

      <OpenAccountButton broker={broker} />

    </div>
  );
}

/* =========================================================
   COMMERCIAL DISCLOSURE
========================================================= */

function BrokerDisclosure() {
  return (
    <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

      <Info
        size={15}
        className="mt-1 shrink-0 text-[#176ac8]"
      />

      <span>
        الشركات معروضة دون ترتيب تفضيلي.
        يرجى التحقق من توفر أدوات تداول النفط
        ومواصفات العقود وشروط التداول لدى
        الكيان التنظيمي المسؤول عن حسابك.
        قد يحصل بروكر العرب على مقابل مالي
        من بعض روابط الإحالة التجارية.
        تداول النفط باستخدام الرافعة المالية
        ينطوي على مخاطر مرتفعة.
      </span>

    </div>
  );
}

/* =========================================================
   BROKER COMPARISON LINKS
========================================================= */

function BrokerComparisonLinks() {
  return (
    <div className="grid grid-cols-2 gap-2 border-t border-[#dce6ef] bg-[#edf4fc] p-3 sm:gap-3">

      <Link
        href={LINKS.compare}
        className="!flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
      >

        <ArrowLeftRight
          size={16}
          className="shrink-0"
        />

        مقارنة شركات التداول

      </Link>

      <Link
        href={LINKS.compareAccounts}
        className="!flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
      >

        مقارنة حسابات التداول

        <ArrowLeft
          size={16}
          className="shrink-0"
        />

      </Link>

    </div>
  );
}

/* =========================================================
   FIRST BROKER SHOWCASE
   DESKTOP TABLE + MOBILE CARDS
========================================================= */

function OilBrokerShowcase({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside
      dir="rtl"
      className="!my-6 w-full overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
    >

      {/* HEADER */}

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Fuel
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            شركات تداول النفط والطاقة
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            اطلع على تقييمات الشركات وشروط التداول
            قبل اختيار حسابك
          </div>

        </div>

      </div>

      {/* DESKTOP AND TABLET */}

      <div className="hidden md:block">

        <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse">

          <thead>

            <tr className="bg-[#183858]">

              {[
                "شركة التداول",
                "التقييم",
                "تقييم الشركة",
                "فتح حساب",
              ].map((heading) => (

                <th
                  key={heading}
                  scope="col"
                  className="!w-1/4 !border-0 px-2 py-3 !text-center text-[13px] font-bold !text-white"
                >
                  {heading}
                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {brokers.map((broker, index) => (

              <tr
                key={broker.id}
                className={`border-b border-[#dce6ef] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >

                <td className="!border-0 px-2 py-3 !text-center align-middle">

                  <BrokerLogo broker={broker} />

                </td>

                <td className="!border-0 px-2 py-3 !text-center align-middle">

                  <BrokerRating broker={broker} />

                </td>

                <td className="!border-0 px-2 py-3 !text-center align-middle">

                  <div className="mx-auto w-full max-w-[160px]">

                    <BrokerReviewButton broker={broker} />

                  </div>

                </td>

                <td className="!border-0 px-2 py-3 !text-center align-middle">

                  <div className="mx-auto w-full max-w-[160px]">

                    <OpenAccountButton broker={broker} />

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* MOBILE CARDS */}

      <div className="divide-y divide-[#dce6ef] md:hidden">

        {brokers.map((broker, index) => (

          <div
            key={broker.id}
            className={`p-3 ${
              index % 2 === 0
                ? "bg-white"
                : "bg-[#f5f8fc]"
            }`}
          >

            <div className="grid grid-cols-2 items-center gap-3">

              <BrokerLogo
                broker={broker}
                compact
              />

              <div className="text-center">

                <div className="mb-1 text-[10px] text-slate-500">
                  تقييم الشركة
                </div>

                <BrokerRating
                  broker={broker}
                  compact
                />

              </div>

            </div>

            <div className="mt-2">

              <BrokerActions broker={broker} />

            </div>

          </div>

        ))}

      </div>

      <BrokerComparisonLinks />

      <BrokerDisclosure />

    </aside>
  );
}

/* =========================================================
   SECOND BROKER SHOWCASE
   SIX BROKER COMPARISON CARDS
========================================================= */

function OilBrokerCards({
  brokers,
}: {
  brokers: PreparedBroker[];
}) {
  if (!brokers.length) return null;

  return (
    <aside
      dir="rtl"
      className="!my-6 w-full overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Layers3
          size={24}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            قارن شركات تداول النفط
          </div>

          <div className="mt-1 text-[11px] text-slate-300 sm:text-[13px]">
            تعرف على أدوات التداول والحسابات
            والتكاليف قبل فتح حسابك
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 md:grid-cols-3 md:p-4">

        {brokers.map((broker) => (

          <div
            key={broker.id}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            {/* BROKER LOGO AND RATING */}

            <div className="flex min-h-[110px] flex-col items-center justify-center border-b border-[#dce6ef] px-2 py-3 sm:min-h-[125px] sm:px-3">

              <Link
                href={`/brokers/${broker.slug}`}
                aria-label={`تقييم شركة ${broker.displayName}`}
                className="!flex h-[65px] w-full items-center justify-center !no-underline sm:!h-[80px] lg:!h-[90px]"
              >

                {broker.logo ? (

                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.displayName}`}
                    loading="lazy"
                    className="!m-0 !h-[65px] !w-[160px] !max-w-full !max-h-none !rounded-none object-contain sm:!h-[80px] sm:!w-[200px] lg:!h-[90px] lg:!w-[220px]"
                  />

                ) : (

                  <span
                    dir="ltr"
                    className="text-center text-[15px] font-black text-[#102747]"
                  >
                    {broker.displayNameEn}
                  </span>

                )}

              </Link>

              <div className="mt-2">

                <BrokerRating
                  broker={broker}
                  compact
                />

              </div>

            </div>

            {/* COMPARISON FEATURES */}

            <div className="flex-1 space-y-2.5 p-3 sm:p-4">

              {[
                {
                  title: "أدوات تداول النفط",
                  icon: Fuel,
                },
                {
                  title: "شروط الحسابات",
                  icon: Layers3,
                },
                {
                  title: "تكاليف التداول",
                  icon: BarChart3,
                },
                {
                  title: "التراخيص والرقابة",
                  icon: ShieldCheck,
                },
              ].map((item) => {

                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-1.5 text-[10px] font-medium leading-5 text-slate-600 sm:gap-2 sm:text-[12px]"
                  >

                    <Icon
                      size={16}
                      className="shrink-0 text-[#176ac8]"
                    />

                    <span>
                      {item.title}
                    </span>

                  </div>
                );
              })}

            </div>

            {/* ACTIONS */}

            <div className="mt-auto space-y-2 border-t border-[#dce6ef] bg-white p-2.5 sm:p-3">

              <BrokerReviewButton broker={broker} />

              <OpenAccountButton broker={broker} />

            </div>

          </div>

        ))}

      </div>

      <BrokerComparisonLinks />

      <BrokerDisclosure />

    </aside>
  );
}

/* =========================================================
   GENERIC ARTICLE TABLE
========================================================= */

type TableColumn = {
  label: string;
  width?: string;
};

function ArticleTable({
  columns,
  rows,
  caption,
}: {
  columns: TableColumn[];
  rows: React.ReactNode[][];
  caption?: string;
}) {
  return (
    <div className="!my-6 w-full overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse">

        <thead>

          <tr className="bg-[#102747]">

            {columns.map((column) => (

              <th
                key={column.label}
                scope="col"
                style={{
                  width: column.width,
                }}
                className="!border-0 px-2 py-3 !text-center align-middle text-[11px] font-bold !text-white sm:px-3 sm:text-[13px]"
              >
                {column.label}
              </th>

            ))}

          </tr>

        </thead>

        <tbody>

          {rows.map((row, index) => (

            <tr
              key={index}
              className={`border-b border-[#dce6ef] ${
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f5f8fc]"
              }`}
            >

              {row.map((cell, cellIndex) => (

                <td
                  key={cellIndex}
                  className="!border-0 break-words px-2 py-3 !text-center align-middle text-[11px] leading-6 text-[#102747] sm:px-3 sm:text-[13px]"
                >
                  {cell}
                </td>

              ))}

            </tr>

          ))}

        </tbody>

      </table>

      {caption && (

        <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 text-center text-[11px] leading-6 text-slate-500">
          {caption}
        </div>

      )}

    </div>
  );
}

/* =========================================================
   OPEC VS OPEC PLUS
========================================================= */

function OpecComparisonCards() {
  const items = [
    {
      name: "OPEC",
      title: "منظمة أوبك",
      description:
        "منظمة تأسست عام 1960 لتنسيق السياسات النفطية بين الدول الأعضاء والمساهمة في استقرار أسواق النفط.",

      features: [
        "تضم مجموعة من الدول المصدرة للنفط",
        "تنسيق السياسات النفطية بين الأعضاء",
        "متابعة تطورات العرض والطلب",
        "إصدار تقارير دورية عن سوق النفط",
      ],
    },
    {
      name: "OPEC+",
      title: "تحالف أوبك بلس",
      description:
        "إطار تعاون بين دول أوبك ودول منتجة من خارج المنظمة، بدأ بموجب إعلان التعاون في عام 2016.",

      features: [
        "يشمل دول أوبك ومنتجين من خارجها",
        "تنسيق مستهدفات الإنتاج",
        "مراقبة الالتزام بالاتفاقات الإنتاجية",
        "التعامل مع اختلالات سوق النفط",
      ],
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {items.map((item) => (

        <div
          key={item.name}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div
            dir="ltr"
            className="flex items-center justify-between gap-2 bg-[#102747] px-4 py-4"
          >

            <div className="text-[23px] font-black text-[#e8bd64] sm:text-[27px]">
              {item.name}
            </div>

            <div
              dir="rtl"
              className="text-right text-[13px] font-bold !text-white sm:text-[15px]"
            >
              {item.title}
            </div>

          </div>

          <div className="p-4">

            <p className="!m-0 text-[13px] leading-7 text-slate-600">
              {item.description}
            </p>

            <div className="mt-4 space-y-3">

              {item.features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-start gap-2 text-[12px] font-medium leading-6 text-[#102747] sm:text-[13px]"
                >

                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-[#14876b]"
                  />

                  {feature}

                </div>

              ))}

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   OPEC PRODUCTION IMPACT DIAGRAM
========================================================= */

function OilProductionImpact() {
  const scenarios = [
    {
      title: "خفض إنتاج النفط",
      subtitle: "Production Cut",
      supply: "انخفاض المعروض المتوقع",
      balance: "احتمال تشدد توازن السوق",
      result: "ضغط صعودي محتمل",
      direction: "up",
    },
    {
      title: "زيادة إنتاج النفط",
      subtitle: "Production Increase",
      supply: "ارتفاع المعروض المتوقع",
      balance: "احتمال زيادة وفرة النفط",
      result: "ضغط هبوطي محتمل",
      direction: "down",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] px-4 py-4 text-center">

        <div className="text-[15px] font-black !text-white sm:text-[19px]">
          كيف تنتقل قرارات الإنتاج إلى أسعار النفط؟
        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:gap-5 sm:p-5">

        {scenarios.map((item) => {

          const isUp =
            item.direction === "up";

          const Icon =
            isUp ? TrendingUp : TrendingDown;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col items-center"
            >

              <div className="flex min-h-[72px] w-full flex-col items-center justify-center rounded-lg bg-[#183858] px-2 py-3 text-center">

                <div className="text-[12px] font-black !text-white sm:text-[16px]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[9px] text-slate-300 sm:text-[12px]"
                >
                  {item.subtitle}
                </div>

              </div>

              <ArrowDown
                size={23}
                className="my-2 text-slate-400"
              />

              <div className="flex min-h-[65px] w-full items-center justify-center rounded-lg border border-[#dce6ef] bg-white px-2 py-3 text-center text-[11px] font-bold leading-6 text-[#102747] sm:text-[14px]">
                {item.supply}
              </div>

              <ArrowDown
                size={23}
                className="my-2 text-slate-400"
              />

              <div className="flex min-h-[65px] w-full items-center justify-center rounded-lg border border-[#dce6ef] bg-white px-2 py-3 text-center text-[11px] font-bold leading-6 text-[#102747] sm:text-[14px]">
                {item.balance}
              </div>

              <ArrowDown
                size={23}
                className="my-2 text-slate-400"
              />

              <div
                className={`flex min-h-[75px] w-full flex-col items-center justify-center gap-2 rounded-lg px-2 py-3 text-center ${
                  isUp
                    ? "bg-[#14876b]"
                    : "bg-[#b94c4c]"
                }`}
              >

                <Icon
                  size={26}
                  className="text-white"
                />

                <div className="text-[12px] font-black !text-white sm:text-[16px]">
                  {item.result}
                </div>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-center text-[11px] leading-6 text-slate-500">
        يفترض هذا المخطط ثبات العوامل الأخرى
        وتنفيذ التغييرات الإنتاجية فعلياً.
        قد تختلف الاستجابة بسبب الطلب العالمي
        وتوقعات السوق والمخزونات وإنتاج الدول الأخرى.
      </div>

    </div>
  );
}

/* =========================================================
   EXPECTED MARKET IMPACT
========================================================= */

function MarketImpactLabel({
  direction,
}: {
  direction: "up" | "down" | "neutral";
}) {
  if (direction === "up") {
    return (
      <span className="inline-flex items-center justify-center gap-1 font-black text-[#14876b]">

        <ArrowUp
          size={15}
          className="shrink-0"
        />

        صعودي محتمل

      </span>
    );
  }

  if (direction === "down") {
    return (
      <span className="inline-flex items-center justify-center gap-1 font-black text-[#b94c4c]">

        <ArrowDown
          size={15}
          className="shrink-0"
        />

        هبوطي محتمل

      </span>
    );
  }

  return (
    <span className="font-bold text-slate-500">
      تأثير محدود محتمل
    </span>
  );
}

/* =========================================================
   PRODUCTION DECISION TABLE
========================================================= */

function ProductionDecisionTable() {
  return (
    <ArticleTable
      columns={[
        {
          label: "قرار أوبك بلس",
          width: "30%",
        },
        {
          label: "التأثير على المعروض",
          width: "37%",
        },
        {
          label: "الأثر المحتمل على النفط",
          width: "33%",
        },
      ]}
      rows={[
        [
          <strong key="cut">خفض الإنتاج</strong>,
          "انخفاض المعروض عند تنفيذ التخفيضات",
          <MarketImpactLabel
            key="up"
            direction="up"
          />,
        ],
        [
          <strong key="increase">زيادة الإنتاج</strong>,
          "زيادة المعروض المتاح للسوق",
          <MarketImpactLabel
            key="down"
            direction="down"
          />,
        ],
        [
          <strong key="hold">تثبيت الإنتاج</strong>,
          "عدم تغيير المستهدفات الإنتاجية",
          "يعتمد على توقعات السوق",
        ],
        [
          <strong key="extend">تمديد التخفيضات</strong>,
          "استمرار القيود الإنتاجية لفترة أطول",
          "قد يدعم الأسعار",
        ],
        [
          <strong key="restore">إلغاء التخفيضات تدريجياً</strong>,
          "احتمال عودة إمدادات إضافية",
          "قد يضغط على الأسعار",
        ],
      ]}
      caption="التأثيرات الواردة في الجدول احتمالية وليست توقعات سعرية مؤكدة."
    />
  );
}

/* =========================================================
   EXPECTATIONS TABLE
========================================================= */

function MarketExpectationsTable() {
  return (
    <ArticleTable
      columns={[
        {
          label: "توقعات السوق",
          width: "32%",
        },
        {
          label: "القرار الفعلي",
          width: "35%",
        },
        {
          label: "رد الفعل المحتمل",
          width: "33%",
        },
      ]}
      rows={[
        [
          "خفض مليون برميل",
          "خفض مليوني برميل",
          <MarketImpactLabel
            key="up-1"
            direction="up"
          />,
        ],
        [
          "خفض مليون برميل",
          "خفض 500 ألف برميل",
          <MarketImpactLabel
            key="down-1"
            direction="down"
          />,
        ],
        [
          "تثبيت الإنتاج",
          "خفض الإنتاج",
          <MarketImpactLabel
            key="up-2"
            direction="up"
          />,
        ],
        [
          "خفض الإنتاج",
          "تثبيت الإنتاج",
          <MarketImpactLabel
            key="down-2"
            direction="down"
          />,
        ],
        [
          "تثبيت الإنتاج",
          "تثبيت الإنتاج",
          <MarketImpactLabel
            key="neutral"
            direction="neutral"
          />,
        ],
        [
          "زيادة كبيرة في الإنتاج",
          "زيادة أقل من المتوقع",
          <MarketImpactLabel
            key="up-3"
            direction="up"
          />,
        ],
      ]}
      caption="سيناريوهات تعليمية افتراضية. جميع أرقام الإنتاج المذكورة هنا تشير إلى البراميل يومياً، مع افتراض ثبات العوامل الأخرى."
    />
  );
}

/* =========================================================
   ECONOMIC CALENDAR PROMOTION
========================================================= */

function EconomicCalendarShowcase() {
  const events = [
    {
      title: "مخزونات النفط الأمريكية",
      name: "Crude Oil Inventories",
      icon: Droplets,
    },
    {
      title: "قرار الفائدة الأمريكية",
      name: "Federal Reserve Rate Decision",
      icon: Landmark,
    },
    {
      title: "مؤشر أسعار المستهلكين",
      name: "Consumer Price Index — CPI",
      icon: TrendingUp,
    },
    {
      title: "الناتج المحلي الإجمالي",
      name: "Gross Domestic Product — GDP",
      icon: BarChart3,
    },
    {
      title: "مؤشرات مديري المشتريات",
      name: "Purchasing Managers' Index — PMI",
      icon: Factory,
    },
    {
      title: "بيانات سوق العمل الأمريكي",
      name: "US Employment Data",
      icon: Globe2,
    },
  ];

  return (
    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white shadow-sm"
    >

      {/* MAIN HEADER */}

      <div className="relative overflow-hidden bg-gradient-to-l from-[#102747] via-[#183858] to-[#176ac8] px-4 py-5 sm:px-6 sm:py-7">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 -top-14 h-48 w-48 rounded-full border-[30px] border-white/5"
        />

        <div className="relative flex items-center gap-3 sm:gap-5">

          <div className="flex h-[55px] w-[55px] shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 sm:h-[75px] sm:w-[75px]">

            <CalendarDays
              size={34}
              className="text-[#e8bd64]"
            />

          </div>

          <div className="min-w-0 flex-1">

            <div className="mb-1 text-[10px] font-bold text-[#e8bd64] sm:text-[12px]">
              أدوات بروكر العرب
            </div>

            <div className="text-[17px] font-black leading-8 !text-white sm:text-[24px]">
              التقويم الاقتصادي
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-200 sm:text-[14px]">
              تابع الأخبار والبيانات الاقتصادية
              المؤثرة على النفط والأسواق العالمية
            </div>

          </div>

        </div>

      </div>

      {/* CALENDAR FEATURES */}

      <div className="grid grid-cols-3 divide-x divide-x-reverse divide-[#dce6ef] border-b border-[#dce6ef] bg-[#edf4fc]">

        {[
          {
            title: "النتائج الفعلية",
            name: "Actual",
          },
          {
            title: "توقعات الأسواق",
            name: "Forecast",
          },
          {
            title: "القراءات السابقة",
            name: "Previous",
          },
        ].map((item) => (

          <div
            key={item.name}
            className="px-1 py-3 text-center sm:py-4"
          >

            <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
              {item.title}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-[10px] font-semibold text-[#176ac8] sm:text-[12px]"
            >
              {item.name}
            </div>

          </div>

        ))}

      </div>

      {/* ECONOMIC EVENTS */}

      <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5">

        {events.map((event) => {

          const Icon = event.icon;

          return (
            <div
              key={event.name}
              className="flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
            >

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e4eefb] text-[#176ac8]">

                <Icon size={21} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[12px] font-black leading-6 text-[#102747] sm:text-[13px]">
                  {event.title}
                </div>

                <div
                  dir="ltr"
                  className="mt-0.5 text-right text-[10px] leading-5 text-slate-500 sm:text-[11px]"
                >
                  {event.name}
                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* MARKET IMPACT FEATURE */}

      <div className="mx-4 mb-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 sm:mx-5 sm:p-4">

        <div className="flex items-start gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#176ac8] text-white sm:h-12 sm:w-12">

            <ChartNoAxesCombined size={23} />

          </div>

          <div className="min-w-0 flex-1">

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              تحليل أثر الأخبار على الأسواق
            </div>

            <p className="!mb-0 !mt-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
              استكشف تحليل حركة الأسواق بعد صدور
              الأحداث الاقتصادية المختارة، وقارن
              تغير الأسعار والتقلبات عند توفر
              البيانات الخاصة بالحدث.
            </p>

          </div>

        </div>

      </div>

      {/* CTA BUTTON */}

      <div className="px-4 pb-4 sm:px-5 sm:pb-5">

        <Link
          href={LINKS.economicCalendar}
          className="!flex min-h-[50px] w-full items-center justify-center gap-3 rounded-xl bg-[#176ac8] px-3 text-center text-[13px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[16px]"
        >

          <CalendarDays
            size={20}
            className="shrink-0"
          />

          عرض التقويم الاقتصادي

          <ArrowLeft
            size={19}
            className="shrink-0"
          />

        </Link>

        <div className="mt-3 flex items-center justify-center gap-1.5 text-center text-[10px] text-slate-500 sm:text-[11px]">

          <Clock
            size={14}
            className="shrink-0"
          />

          تابع الأحداث حسب المنطقة الزمنية
          التي تختارها

        </div>

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        يعتمد توفر الأحداث والنتائج وتحليل أثر
        الأخبار على البيانات المسجلة لدى مزود
        التقويم. راجع موقع أوبك الرسمي للتأكد
        من مواعيد اجتماعات المنظمة.
      </div>

    </aside>
  );
}

/* =========================================================
   ECONOMIC EVENTS IMPACT TABLE
========================================================= */

function EconomicEventsTable() {
  return (
    <ArticleTable
      columns={[
        {
          label: "الحدث الاقتصادي",
          width: "37%",
        },
        {
          label: "العامل المتأثر",
          width: "28%",
        },
        {
          label: "الأهمية للنفط",
          width: "35%",
        },
      ]}
      rows={[
        [
          <strong key="opec">قرارات أوبك بلس</strong>,
          "المعروض العالمي",
          "توقعات الإنتاج والإمدادات",
        ],
        [
          <strong key="eia">مخزونات النفط EIA</strong>,
          "المخزونات الأمريكية",
          "مؤشرات توازن السوق",
        ],
        [
          <strong key="api">مخزونات النفط API</strong>,
          "المخزونات الأمريكية",
          "تقديرات صناعية أولية",
        ],
        [
          <strong key="fed">الفائدة الأمريكية</strong>,
          "الدولار والنمو",
          "تكلفة التمويل والطلب",
        ],
        [
          <strong key="china">بيانات الاقتصاد الصيني</strong>,
          "الطلب العالمي",
          "استهلاك الطاقة",
        ],
        [
          <strong key="pmi">مؤشرات PMI</strong>,
          "النشاط الاقتصادي",
          "توقعات الطلب الصناعي",
        ],
        [
          <strong key="gdp">الناتج المحلي GDP</strong>,
          "النمو الاقتصادي",
          "توقعات استهلاك الوقود",
        ],
        [
          <strong key="cpi">التضخم CPI</strong>,
          "السياسة النقدية",
          "تأثير غير مباشر على النفط",
        ],
      ]}
    />
  );
}

/* =========================================================
   CRUDE OIL INVENTORY EXAMPLE
========================================================= */

function InventoryReportExample() {
  return (
    <div
      dir="rtl"
      className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <span
          aria-label="الولايات المتحدة"
          className="shrink-0 text-[32px]"
        >
          🇺🇸
        </span>

        <div>

          <div className="text-[14px] font-black !text-white sm:text-[18px]">
            مخزونات النفط الخام الأمريكية
          </div>

          <div
            dir="ltr"
            className="mt-1 text-right text-[10px] text-slate-300 sm:text-[12px]"
          >
            EIA Crude Oil Inventories
          </div>

        </div>

      </div>

      <div className="grid grid-cols-3 divide-x divide-x-reverse divide-[#dce6ef]">

        {[
          {
            label: "الفعلي",
            value: "-4.5M",
            color: "text-[#14876b]",
          },
          {
            label: "المتوقع",
            value: "-1.2M",
            color: "text-[#102747]",
          },
          {
            label: "السابق",
            value: "+2.1M",
            color: "text-slate-600",
          },
        ].map((item) => (

          <div
            key={item.label}
            className="px-2 py-4 text-center sm:py-6"
          >

            <div className="text-[11px] font-bold text-slate-500 sm:text-[14px]">
              {item.label}
            </div>

            <div
              dir="ltr"
              className={`mt-2 text-[22px] font-black sm:text-[33px] ${item.color}`}
            >
              {item.value}
            </div>

            <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
              مليون برميل
            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#edf4fc] p-4 sm:p-5">

        <div className="flex items-center gap-2">

          <TrendingUp
            size={22}
            className="shrink-0 text-[#14876b]"
          />

          <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
            كيف نقرأ هذه النتيجة؟
          </div>

        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center">

            <div className="text-[11px] font-bold text-slate-500">
              الانخفاض الإضافي عن المتوقع
            </div>

            <div
              dir="ltr"
              className="mt-2 text-[24px] font-black text-[#176ac8]"
            >
              3.3M
            </div>

            <div className="mt-1 text-[11px] text-slate-500">
              مليون برميل
            </div>

          </div>

          <div className="flex flex-col items-center justify-center rounded-lg border border-[#dce6ef] bg-white p-3 text-center">

            <div className="text-[11px] font-bold text-slate-500">
              التأثير المحتمل
            </div>

            <div className="mt-2 flex items-center justify-center gap-2 text-[17px] font-black text-[#14876b]">

              <ArrowUp size={21} />

              دعم أسعار النفط

            </div>

          </div>

        </div>

        <p className="!mb-0 !mt-4 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
          انخفضت المخزونات بمقدار أكبر من
          توقعات السوق بنحو 3.3 مليون برميل.
          قد يدعم ذلك أسعار النفط، لكن يجب
          أيضاً مراجعة بيانات الإنتاج والواردات
          والصادرات ومخزونات المنتجات النفطية
          ونشاط المصافي.
        </p>

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-center text-[11px] leading-6 text-slate-500">
        مثال افتراضي لأغراض الشرح فقط،
        وليس نتيجة فعلية لتقرير مخزونات النفط.
      </div>

    </div>
  );
}

/* =========================================================
   HISTORICAL OPEC DECISIONS
========================================================= */

const HISTORICAL_EVENTS = [
  {
    date: "12 أبريل 2020",

    title: "اتفاق التخفيض التاريخي للإنتاج",

    amount: "9.7",

    unit: "مليون برميل يومياً",

    description:
      "اتفقت الدول المشاركة في أوبك بلس على تخفيضات إنتاجية بمقدار 9.7 مليون برميل يومياً خلال مايو ويونيو 2020، في ظل الانهيار الحاد للطلب العالمي على النفط أثناء جائحة كورونا.",

    lesson:
      "أوضح هذا الحدث أن تخفيضات الإنتاج الكبيرة قد تكون استجابة لانهيار الطلب، وأن خفض المعروض لا يضمن وحده تعافياً فورياً للأسعار.",

    url: "https://www.opec.org/pr-detail/310-12-apr-2020.html",
  },
  {
    date: "5 أكتوبر 2022",

    title: "خفض مستهدفات الإنتاج",

    amount: "2.0",

    unit: "مليون برميل يومياً",

    description:
      "أعلنت أوبك بلس خفض مستويات الإنتاج المستهدفة بمقدار مليوني برميل يومياً اعتباراً من نوفمبر 2022 مقارنة بالمستويات المطلوبة لشهر أغسطس 2022.",

    lesson:
      "من المهم التمييز بين خفض مستهدفات الإنتاج وخفض الإنتاج الفعلي، لأن بعض الدول قد تنتج أصلاً أقل من الحصص المقررة لها.",

    url: "https://opec.org/pr-detail/73-05-oct-2022.html",
  },
];

function HistoricalOpecTimeline() {
  return (
    <div className="!my-6 space-y-4">

      {HISTORICAL_EVENTS.map((event) => (

        <div
          key={event.date}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center justify-between gap-2 bg-[#102747] px-4 py-3">

            <div className="flex items-center gap-2 text-[12px] font-bold !text-white sm:text-[14px]">

              <CalendarDays
                size={17}
                className="shrink-0 text-[#e8bd64]"
              />

              {event.date}

            </div>

            <span className="text-[10px] font-bold text-[#e8bd64] sm:text-[12px]">
              قرار تاريخي
            </span>

          </div>

          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-[150px_minmax(0,1fr)] sm:p-5">

            <div className="flex flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] px-3 py-4 text-center">

              <div className="text-[11px] font-bold text-[#102747]">
                حجم التخفيض المعلن
              </div>

              <div
                dir="ltr"
                className="mt-2 text-[35px] font-black text-[#176ac8] sm:text-[42px]"
              >
                {event.amount}
              </div>

              <div className="mt-1 text-[11px] font-medium text-slate-600">
                {event.unit}
              </div>

            </div>

            <div>

              <div className="text-[15px] font-black text-[#102747] sm:text-[18px]">
                {event.title}
              </div>

              <p className="!mb-0 !mt-2 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {event.description}
              </p>

              <div className="mt-3 rounded-lg bg-[#f5f8fc] p-3 text-[11px] leading-6 text-slate-700 sm:text-[12px]">

                <strong className="text-[#102747]">
                  ماذا نتعلم من القرار؟
                </strong>

                <div className="mt-1">
                  {event.lesson}
                </div>

              </div>

              <a
                href={event.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 !inline-flex items-center gap-1.5 text-[11px] font-bold !text-[#176ac8] !no-underline hover:!underline"
              >

                البيان الرسمي لمنظمة أوبك

                <ExternalLink size={13} />

              </a>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   FED INTEREST RATE SHOWCASE
========================================================= */

function FedInterestRateShowcase() {
  const features = [
    {
      title: "سعر الفائدة الأمريكية الحالي",
      icon: Landmark,
    },
    {
      title: "موعد اجتماع الفيدرالي القادم",
      icon: CalendarCheck,
    },
    {
      title: "سجل قرارات أسعار الفائدة",
      icon: Clock,
    },
    {
      title: "الرسم البياني التاريخي للفائدة",
      icon: ChartNoAxesCombined,
    },
  ];

  return (
    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-2xl border border-[#dce6ef] bg-white shadow-sm"
    >

      <div className="relative overflow-hidden bg-gradient-to-l from-[#102747] to-[#24486c] p-4 sm:p-6">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 -top-12 opacity-10"
        >

          <Landmark
            size={190}
            className="text-white"
          />

        </div>

        <div className="relative flex items-center gap-3 sm:gap-5">

          <div className="flex h-[55px] w-[55px] shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 sm:h-[75px] sm:w-[75px]">

            <span className="text-[35px] sm:text-[45px]">
              🇺🇸
            </span>

          </div>

          <div className="min-w-0 flex-1">

            <div className="text-[17px] font-black leading-8 !text-white sm:text-[23px]">
              أسعار الفائدة الأمريكية
            </div>

            <div
              dir="ltr"
              className="mt-1 text-right text-[12px] font-bold text-[#e8bd64] sm:text-[14px]"
            >
              Federal Reserve — FOMC
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-200 sm:text-[13px]">
              تابع قرارات الفيدرالي الأمريكي
              وتطورات السياسة النقدية
            </div>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5">

        {features.map((feature) => {

          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="flex min-h-[62px] items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3"
            >

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e4eefb] text-[#176ac8]">

                <Icon size={21} />

              </div>

              <span className="text-[12px] font-bold leading-6 text-[#102747] sm:text-[13px]">
                {feature.title}
              </span>

            </div>
          );
        })}

      </div>

      <div className="mx-4 mb-4 rounded-xl border border-blue-100 bg-[#edf4fc] p-3.5 sm:mx-5">

        <div className="flex items-start gap-2">

          <Info
            size={19}
            className="mt-1 shrink-0 text-[#176ac8]"
          />

          <p className="!m-0 text-[12px] leading-7 text-slate-700 sm:text-[13px]">
            تساعد متابعة أسعار الفائدة الأمريكية
            على فهم تغيرات الدولار وتوقعات النمو
            الاقتصادي وتكاليف التمويل، وهي عوامل
            قد تؤثر بصورة غير مباشرة على الطلب
            العالمي على النفط وأسعار الطاقة.
          </p>

        </div>

      </div>

      <div className="px-4 pb-4 sm:px-5 sm:pb-5">

        <Link
          href={LINKS.fed}
          className="!flex min-h-[50px] w-full items-center justify-center gap-3 rounded-xl bg-[#176ac8] px-3 text-center text-[13px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[16px]"
        >

          <Landmark
            size={20}
            className="shrink-0"
          />

          متابعة سعر الفائدة الأمريكية

          <ArrowLeft
            size={19}
            className="shrink-0"
          />

        </Link>

        <Link
          href={LINKS.interestRates}
          className="mt-3 !flex items-center justify-center gap-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:!underline sm:text-[13px]"
        >

          عرض أسعار الفائدة العالمية

          <ArrowLeft size={15} />

        </Link>

      </div>

    </aside>
  );
}

/* =========================================================
   INTEREST RATE SCENARIOS
========================================================= */

function InterestRateImpactTable() {
  return (
    <ArticleTable
      columns={[
        {
          label: "السياسة النقدية",
          width: "30%",
        },
        {
          label: "التأثير الاقتصادي المحتمل",
          width: "40%",
        },
        {
          label: "تأثير النفط المحتمل",
          width: "30%",
        },
      ]}
      rows={[
        [
          <strong key="hike">رفع الفائدة</strong>,
          "ارتفاع تكلفة الاقتراض واحتمال تباطؤ النشاط الاقتصادي",
          "ضغط على الطلب",
        ],
        [
          <strong key="cut">خفض الفائدة</strong>,
          "انخفاض تكلفة التمويل واحتمال تحسن النشاط الاقتصادي",
          "دعم محتمل للطلب",
        ],
        [
          <strong key="hold">تثبيت الفائدة</strong>,
          "تركيز الأسواق على التوجيهات المستقبلية",
          "يعتمد على التوقعات",
        ],
        [
          <strong key="hawkish">خطاب متشدد</strong>,
          "توقع استمرار السياسة النقدية التقييدية",
          "ضغط محتمل",
        ],
        [
          <strong key="dovish">خطاب تيسيري</strong>,
          "توقع تخفيف القيود النقدية",
          "دعم محتمل",
        ],
      ]}
      caption="العلاقة بين الفائدة والنفط غير مباشرة، وقد تختلف حركة الأسعار عن هذه السيناريوهات."
    />
  );
}

/* =========================================================
   OIL AND US DOLLAR DIAGRAM
========================================================= */

function DollarOilRelationship() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="bg-[#102747] p-4 text-center">

        <div className="text-[14px] font-black !text-white sm:text-[18px]">
          العلاقة المحتملة بين الدولار والنفط
        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:gap-4 sm:p-5">

        {/* STRONGER US DOLLAR */}

        <div className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:block sm:p-5">

          <div className="flex items-center justify-center gap-1 text-[#14876b]">

            <DollarSign size={28} />

            <ArrowUp size={22} />

          </div>

          <div className="mt-2 flex min-h-[35px] items-center justify-center text-[13px] font-black !leading-5 text-[#102747] sm:block sm:min-h-0 sm:text-[16px] sm:!leading-normal">
            ارتفاع الدولار
          </div>

          <ArrowDown
            size={22}
            className="mx-auto my-2 shrink-0 text-slate-400 sm:my-3"
          />

          <div className="flex-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">
            ارتفاع تكلفة النفط على المشترين
            الذين يستخدمون عملات أخرى
          </div>

          <div className="mt-3 flex min-h-[65px] items-center justify-center rounded-lg bg-red-50 p-2 text-[12px] font-black !leading-5 text-[#b94c4c] sm:mt-4 sm:block sm:min-h-0 sm:p-2.5 sm:text-[14px] sm:!leading-normal">
            ضغط محتمل على النفط
          </div>

        </div>

        {/* WEAKER US DOLLAR */}

        <div className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-2.5 text-center sm:block sm:p-5">

          <div className="flex items-center justify-center gap-1 text-[#b94c4c]">

            <DollarSign size={28} />

            <ArrowDown size={22} />

          </div>

          <div className="mt-2 flex min-h-[35px] items-center justify-center text-[13px] font-black !leading-5 text-[#102747] sm:block sm:min-h-0 sm:text-[16px] sm:!leading-normal">
            انخفاض الدولار
          </div>

          <ArrowDown
            size={22}
            className="mx-auto my-2 shrink-0 text-slate-400 sm:my-3"
          />

          <div className="flex-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">
            انخفاض تكلفة النفط بالعملات الأخرى
            عند ثبات سعره بالدولار
          </div>

          <div className="mt-3 flex min-h-[65px] items-center justify-center rounded-lg bg-emerald-50 p-2 text-[12px] font-black !leading-5 text-[#14876b] sm:mt-4 sm:block sm:min-h-0 sm:p-2.5 sm:text-[14px] sm:!leading-normal">
            دعم محتمل للنفط
          </div>

        </div>

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-center text-[11px] leading-6 text-slate-500">
        ليست العلاقة العكسية بين الدولار والنفط
        قاعدة ثابتة، فقد يتحرك الأصلان في
        الاتجاه نفسه تبعاً للظروف الاقتصادية
        والجيوسياسية.
      </div>

    </div>
  );
}

/* =========================================================
   OIL CURRENCIES AND INFLATION
========================================================= */

function OilCurrenciesTable() {
  const items = [
    {
      code: "CAD",
      name: "الدولار الكندي",
      description:
        "قد يتأثر بإيرادات صادرات الطاقة وتوقعات الاقتصاد الكندي.",
    },
    {
      code: "USD",
      name: "الدولار الأمريكي",
      description:
        "علاقة متغيرة نتيجة التسعير بالدولار والسياسة النقدية.",
    },
    {
      code: "NOK",
      name: "الكرونة النرويجية",
      description:
        "قد تتأثر بإيرادات قطاع النفط والغاز النرويجي.",
    },
    {
      code: "CPI",
      name: "التضخم",
      description:
        "قد ترتفع تكاليف الوقود والنقل وبعض السلع والخدمات.",
    },
    {
      code: "RATES",
      name: "أسعار الفائدة",
      description:
        "قد تتأثر بتغير توقعات التضخم والنمو الاقتصادي.",
    },
    {
      code: "XAU/USD",
      name: "الذهب",
      description:
        "يتأثر بصورة غير مباشرة من خلال الدولار والفائدة والتضخم والمخاطر.",
    },
  ];

  return (
    <>

      {/* DESKTOP AND TABLET — ORIGINAL TABLE */}

      <div className="hidden sm:block">

        <ArticleTable
          columns={[
            {
              label: "العملة أو المؤشر",
              width: "34%",
            },
            {
              label: "العلاقة بالنفط",
              width: "66%",
            },
          ]}
          rows={[
            [
              <div
                key="cad"
                className="flex items-center justify-center gap-2 font-black"
              >
                <span className="text-[21px]">🇨🇦</span>
                CAD
              </div>,
              items[0].description,
            ],
            [
              <div
                key="usd"
                className="flex items-center justify-center gap-2 font-black"
              >
                <span className="text-[21px]">🇺🇸</span>
                USD
              </div>,
              items[1].description,
            ],
            [
              <div
                key="nok"
                className="flex items-center justify-center gap-2 font-black"
              >
                <span className="text-[21px]">🇳🇴</span>
                NOK
              </div>,
              items[2].description,
            ],
            [
              <strong key="inflation">
                التضخم CPI
              </strong>,
              items[3].description,
            ],
            [
              <strong key="rates">
                أسعار الفائدة
              </strong>,
              items[4].description,
            ],
            [
              <strong key="gold">
                الذهب XAU/USD
              </strong>,
              items[5].description,
            ],
          ]}
        />

      </div>

      {/* MOBILE VERSION */}

      <div
        dir="rtl"
        className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef] bg-white sm:hidden"
      >

        <div className="bg-[#102747] px-4 py-3.5 text-center">

          <div className="text-[14px] font-black !text-white">
            تأثير النفط على العملات والتضخم
          </div>

        </div>

        <div className="divide-y divide-[#dce6ef]">

          {items.map((item, index) => (

            <div
              key={item.code}
              className={`px-3 py-3.5 ${
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f5f8fc]"
              }`}
            >

              <div className="flex items-center gap-3">

                <div
                  dir="ltr"
                  className="flex min-h-[34px] min-w-[65px] shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-[#edf4fc] px-2 text-[11px] font-black text-[#176ac8]"
                >
                  {item.code}
                </div>

                <div className="min-w-0 text-[13px] font-black !leading-5 text-[#102747]">
                  {item.name}
                </div>

              </div>

              <div className="mt-2.5 text-right text-[12px] !leading-7 text-slate-600">
                {item.description}
              </div>

            </div>

          ))}

        </div>

      </div>

    </>
  );
}

/* =========================================================
   BRENT VS WTI CARDS
========================================================= */

function BrentWtiCards() {
  const items = [
    {
      name: "Brent",
      title: "خام برنت",
      color: "text-[#e8bd64]",
      description:
        "معيار مرجعي رئيسي لتسعير النفط في الأسواق العالمية، ويعكس بصورة مهمة تطورات تجارة النفط الدولية.",

      features: [
        "معيار تسعير عالمي",
        "يتأثر بتطورات الإمدادات الدولية",
        "يتفاعل مع قرارات أوبك بلس",
        "تؤثر عليه ظروف النقل والتجارة",
      ],
    },
    {
      name: "WTI",
      title: "النفط الأمريكي",
      color: "text-[#e8bd64]",
      description:
        "خام غرب تكساس الوسيط، وهو معيار مرجعي مهم لسوق النفط الأمريكي ويتأثر بالعوامل العالمية وظروف السوق المحلية.",

      features: [
        "معيار رئيسي للنفط الأمريكي",
        "يتأثر بالإنتاج الأمريكي",
        "يتفاعل مع بيانات المخزونات",
        "يتأثر بمرافق التخزين والنقل",
      ],
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {items.map((item) => (

        <div
          key={item.name}
          className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center justify-between gap-3 bg-[#102747] px-4 py-4">

            <div className="flex items-center gap-2">

              <Fuel
                size={22}
                className="shrink-0 text-[#e8bd64]"
              />

              <span className="text-[14px] font-bold !text-white">
                {item.title}
              </span>

            </div>

            <div
              dir="ltr"
              className={`text-[25px] font-black ${item.color}`}
            >
              {item.name}
            </div>

          </div>

          <div className="p-4">

            <p className="!m-0 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </p>

            <div className="mt-4 space-y-3">

              {item.features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-start gap-2 text-[12px] font-medium leading-6 text-[#102747]"
                >

                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#14876b]"
                  />

                  {feature}

                </div>

              ))}

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   BRENT AND WTI TABLE
========================================================= */

function BrentWtiTable() {
  return (
    <ArticleTable
      columns={[
        {
          label: "المقارنة",
          width: "34%",
        },
        {
          label: "خام برنت",
          width: "33%",
        },
        {
          label: "النفط الأمريكي WTI",
          width: "33%",
        },
      ]}
      rows={[
        [
          "السوق المرجعي",
          "الأسواق العالمية",
          "السوق الأمريكي",
        ],
        [
          "رموز تداول شائعة",
          <strong
            key="brent-symbol"
            dir="ltr"
          >
            UKOIL / BRENT
          </strong>,
          <strong
            key="wti-symbol"
            dir="ltr"
          >
            USOIL / WTI
          </strong>,
        ],
        [
          "قرارات أوبك بلس",
          "تأثير مهم",
          "تأثير مهم",
        ],
        [
          "المخزونات الأمريكية",
          "تأثير محتمل",
          "أهمية مباشرة أكبر",
        ],
        [
          "الإنتاج الأمريكي",
          "يؤثر في التوازن العالمي",
          "أهمية مباشرة أكبر",
        ],
        [
          "التوترات الدولية",
          "تؤثر في الإمدادات العالمية",
          "تؤثر في السوق العالمي أيضاً",
        ],
      ]}
      caption="رموز التداول ومواصفات العقود تختلف بين الشركات والمنصات. وقد تختلف أسعار عقود الفروقات عن العقود الآجلة المرجعية."
    />
  );
}

/* =========================================================
   OPEC MEETING CHECKLIST
========================================================= */

const MEETING_CHECKLIST = [
  {
    title: "موعد الاجتماع والبيان الرسمي",
    description:
      "تحقق من موعد الاجتماع المعلن من المنظمة، وميز بين التصريحات غير الرسمية والقرار النهائي.",
    icon: CalendarDays,
  },
  {
    title: "توقعات المحللين قبل الاجتماع",
    description:
      "قارن القرار المحتمل مع التوقعات السائدة في السوق، لأن الأسعار قد تعكس جزءاً من هذه التوقعات مسبقاً.",
    icon: BarChart3,
  },
  {
    title: "حجم التغيير في الإنتاج",
    description:
      "حدد مقدار التخفيض أو الزيادة ومدتها والفترة التي يبدأ خلالها تطبيق القرار.",
    icon: Fuel,
  },
  {
    title: "الإنتاج الفعلي مقابل الحصص",
    description:
      "راجع مدى التزام الدول بمستهدفاتها الإنتاجية، ولا تفترض أن تغيير الحصص يساوي التغير الفعلي في الإمدادات.",
    icon: CheckCircle2,
  },
  {
    title: "الطلب العالمي على النفط",
    description:
      "تابع مؤشرات النمو والاستهلاك والنشاط الصناعي، خصوصاً في الاقتصادات الكبرى المستهلكة للطاقة.",
    icon: Factory,
  },
  {
    title: "مخزونات النفط والإنتاج الأمريكي",
    description:
      "راجع اتجاه المخزونات والإنتاج والواردات والصادرات لفهم الظروف الحالية للسوق.",
    icon: Droplets,
  },
  {
    title: "الدولار والفائدة الأمريكية",
    description:
      "راقب تغير توقعات السياسة النقدية والدولار، خاصة عند تزامن اجتماع أوبك مع بيانات أمريكية مهمة.",
    icon: Landmark,
  },
  {
    title: "السيولة ومواصفات عقد النفط",
    description:
      "تحقق من ساعات التداول والسبريد وحجم العقد ومتطلبات الهامش ومخاطر الانزلاق السعري.",
    icon: Clock,
  },
];

function OpecMeetingChecklist() {
  return (
    <div className="!my-6 space-y-3">

      {MEETING_CHECKLIST.map((item, index) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-4"
          >

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">

              <Icon size={22} />

            </div>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                {index + 1}. {item.title}
              </div>

              <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   NEWS TRADING RISKS
========================================================= */

const TRADING_RISKS = [
  {
    title: "اتساع السبريد",
    description:
      "قد يرتفع الفرق بين سعري الشراء والبيع خلال الأخبار المهمة بسبب تغير السيولة وظروف التنفيذ.",
  },
  {
    title: "الانزلاق السعري",
    description:
      "قد يتم تنفيذ أمر التداول أو وقف الخسارة بسعر مختلف عن السعر المطلوب عند حدوث تحركات سريعة.",
  },
  {
    title: "التقلبات الحادة",
    description:
      "قد تتغير اتجاهات الأسعار بسرعة مع صدور البيان الرسمي وتصريحات المسؤولين وتفسير المستثمرين للقرار.",
  },
  {
    title: "الرافعة المالية والهامش",
    description:
      "قد تؤدي تحركات سعرية محدودة نسبياً إلى خسائر كبيرة عند استخدام أحجام صفقات مرتفعة مقارنة بالرصيد.",
  },
  {
    title: "اختلاف مواصفات العقود",
    description:
      "قد تختلف قيمة حركة السعر وحجم اللوت ومواعيد انتهاء العقد والتمويل الليلي حسب الوسيط والأداة.",
  },
  {
    title: "الفجوات السعرية",
    description:
      "قد تحدث فجوات عند استئناف التداول بعد الإغلاق أو صدور أخبار مفاجئة، وقد تتجاوز مستويات وقف الخسارة.",
  },
];

function OilTradingRiskCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {TRADING_RISKS.map((risk) => (

        <div
          key={risk.title}
          className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4"
        >

          <AlertTriangle
            size={21}
            className="mt-1 shrink-0 text-[#b9852e]"
          />

          <div className="min-w-0 flex-1">

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              {risk.title}
            </div>

            <div className="mt-1 text-[12px] leading-7 text-slate-600">
              {risk.description}
            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCE CARDS
========================================================= */

const OFFICIAL_RESOURCES = [
  {
    name: "OPEC",
    title: "منظمة الدول المصدرة للنفط",
    description:
      "البيانات الرسمية للاجتماعات والقرارات الإنتاجية وتقارير سوق النفط.",
    url: "https://www.opec.org/",
  },
  {
    name: "EIA",
    title: "إدارة معلومات الطاقة الأمريكية",
    description:
      "تقارير مخزونات النفط والإنتاج والاستهلاك وتحليل أسواق الطاقة.",
    url: "https://www.eia.gov/petroleum/supply/weekly/",
  },
  {
    name: "IEA",
    title: "وكالة الطاقة الدولية",
    description:
      "تقارير العرض والطلب العالمي على النفط وتوقعات سوق الطاقة.",
    url: "https://www.iea.org/",
  },
  {
    name: "FED",
    title: "الاحتياطي الفيدرالي الأمريكي",
    description:
      "قرارات السياسة النقدية والبيانات الرسمية المتعلقة بأسعار الفائدة.",
    url: "https://www.federalreserve.gov/monetarypolicy.htm",
  },
];

function OfficialSourceCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {OFFICIAL_RESOURCES.map((source) => (

        <a
          key={source.name}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="!flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-4 !no-underline transition hover:border-blue-300 hover:bg-blue-50"
        >

          <div
            dir="ltr"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102747] text-[12px] font-black text-[#e8bd64]"
          >
            {source.name}
          </div>

          <div className="min-w-0 flex-1">

            <div className="text-[13px] font-black !text-[#102747] sm:text-[14px]">
              {source.title}
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              {source.description}
            </div>

          </div>

          <ExternalLink
            size={16}
            className="mt-1 shrink-0 text-[#176ac8]"
          />

        </a>

      ))}

    </div>
  );
}

/* =========================================================
   RELATED ARTICLE CARD
========================================================= */

function RelatedArticle({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="!my-5 !flex items-center gap-3 rounded-xl border border-blue-100 bg-[#f5f8fc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:gap-4 sm:p-5"
    >

      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e5effb] text-[#176ac8] sm:h-14 sm:w-14">

        <BookOpen size={24} />

      </span>

      <div className="min-w-0 flex-1">

        <div className="mb-1 text-[10px] font-bold text-[#176ac8]">
          اقرأ أيضاً
        </div>

        <div className="text-[13px] font-black leading-6 !text-[#102747] sm:text-[16px]">
          {title}
        </div>

        <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
          {description}
        </div>

      </div>

      <ArrowLeft
        size={19}
        className="shrink-0 text-[#176ac8]"
      />

    </Link>
  );
}

/* =========================================================
   FINAL PLATFORM NAVIGATION
========================================================= */

const PLATFORM_SECTIONS = [
  {
    title: "التقويم الاقتصادي",
    description:
      "تابع مواعيد ونتائج الأخبار الاقتصادية المؤثرة على الأسواق.",
    href: LINKS.economicCalendar,
    icon: CalendarDays,
  },
  {
    title: "أسعار الفائدة العالمية",
    description:
      "تابع قرارات البنوك المركزية وتطورات السياسة النقدية.",
    href: LINKS.interestRates,
    icon: Landmark,
  },
  {
    title: "تقييمات شركات التداول",
    description:
      "اطلع على تقييمات الشركات وتراخيصها وحساباتها.",
    href: LINKS.brokers,
    icon: ShieldCheck,
  },
  {
    title: "مقارنة حسابات التداول",
    description:
      "قارن مواصفات الحسابات والسبريد والعمولات وشروط التداول.",
    href: LINKS.compareAccounts,
    icon: Layers3,
  },
  {
    title: "ساعات عمل الأسواق المالية",
    description:
      "تعرف على جلسات التداول ومواعيد عمل الأسواق.",
    href: LINKS.marketHours,
    icon: Clock,
  },
  {
    title: "أدوات وحاسبات التداول",
    description:
      "استكشف الأدوات والبيانات الاقتصادية المتاحة على الموقع.",
    href: LINKS.tools,
    icon: BarChart3,
  },
];

function PlatformNavigation() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {PLATFORM_SECTIONS.map((item) => {

        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="!flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
          >

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">

              <Icon size={22} />

            </span>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !text-[#102747] sm:text-[14px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500">
                {item.description}
              </div>

            </div>

            <ArrowLeft
              size={16}
              className="shrink-0 text-[#176ac8]"
            />

          </Link>
        );
      })}

    </div>
  );
}

/* =========================================================
   FINAL ECONOMIC TOOLS CTA
========================================================= */

function FinalCTA() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl bg-[#102747] p-5 text-center sm:p-7">

      <ChartNoAxesCombined
        size={34}
        className="mx-auto text-[#e8bd64]"
      />

      <div className="mt-3 text-[18px] font-black leading-8 !text-white sm:text-[24px]">
        تابع الأسواق واتخذ قراراتك بناءً على المعلومات
      </div>

      <p className="!mb-0 !mt-2 text-[12px] leading-7 !text-slate-300 sm:text-[14px]">
        تابع الأخبار الاقتصادية وقرارات أسعار
        الفائدة وتطورات الأسواق، وتعرف على
        شركات التداول والحسابات من خلال
        أدوات بروكر العرب.
      </p>

      <div className="mx-auto mt-5 grid max-w-[650px] grid-cols-2 gap-3">

        <Link
          href={LINKS.economicCalendar}
          className="!flex min-h-[45px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[11px] font-bold !text-white !no-underline hover:bg-[#1058a9] sm:text-[14px]"
        >

          <CalendarDays
            size={17}
            className="shrink-0"
          />

          التقويم الاقتصادي

        </Link>

        <Link
          href={LINKS.fed}
          className="!flex min-h-[45px] items-center justify-center gap-2 rounded-lg bg-white px-2 text-center text-[11px] font-bold !text-[#102747] !no-underline hover:bg-blue-50 sm:text-[14px]"
        >

          <Landmark
            size={17}
            className="shrink-0"
          />

          الفائدة الأمريكية

        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData() {
  const schema = {
    "@context": "https://schema.org",

    "@type": "FAQPage",

    mainEntity: FAQs.map((faq) => ({
      "@type": "Question",

      name: faq.question,

      acceptedAnswer: {
        "@type": "Answer",

        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

/* =========================================================
   ARTICLE PAGE
========================================================= */

export default async function OpecOilPricesPage() {

  const brokers = await getSelectedBrokers();

  return (
    <ArticleLayout
      language="ar"
      slug={SLUG}
      title={ARTICLE.titleMain}
      titleHighlight={ARTICLE.titleHighlight}
      description={ARTICLE.description}
      category={CATEGORY}
      categoryHref={CATEGORY_HREF}
      subcategory={ARTICLE.subcategory}
      articleType={ARTICLE.articleType}
      breadcrumbTitle={ARTICLE.breadcrumb}
      author={ARTICLE.author}
      published={ARTICLE.published}
      modified={ARTICLE.modified}
      heroImage={HERO_IMAGE}
      heroImageAlt={ARTICLE.heroAlt}
      heroImageCaption={ARTICLE.heroCaption}
      contents={contents}
      structuredData={
        <>

          <ArticleStructuredData
            config={ARTICLE_SEO}
          />

          <FAQStructuredData />

        </>
      }
      introduction={
        <>

          <Paragraph>
            <Strong>
              كيف تؤثر قرارات أوبك على أسعار النفط؟
            </Strong>{" "}
            ولماذا يترقب المستثمرون والمتداولون
            اجتماعات أوبك بلس وقرارات تخفيض
            أو زيادة الإنتاج؟ تعد سياسات
            الإنتاج النفطي من العوامل المهمة
            التي تؤثر في حركة أسعار خام برنت
            والنفط الأمريكي WTI.
          </Paragraph>

          <Paragraph>
            عندما تتغير توقعات المعروض العالمي
            من النفط، قد تتغير معها الأسعار
            في الأسواق المالية والعقود الآجلة.
            لكن قرارات أوبك ليست العامل الوحيد،
            إذ تلعب المخزونات الأمريكية والطلب
            العالمي والدولار وأسعار الفائدة
            والتطورات الجيوسياسية دوراً مهماً
            في تحديد اتجاه الأسعار.
          </Paragraph>

          <Paragraph>
            في هذا الدليل من بروكر العرب،
            نشرح آلية تأثير قرارات أوبك
            وأوبك بلس على النفط، وكيفية قراءة
            الأخبار والبيانات الاقتصادية،
            مع أمثلة عملية تساعد على استخدام{" "}
            <InternalLink href={LINKS.economicCalendar}>
              التقويم الاقتصادي
            </InternalLink>
            {" "}وفهم العلاقة بين أسواق الطاقة
            والسياسة النقدية وأسواق العملات.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
      ===================================================== */}

      <ArticleSection
        id="what-is-opec"
        eyebrow="منظمة الدول المصدرة للنفط"
        title="ما هي منظمة أوبك وما دورها في سوق النفط؟"
      >

        <Paragraph>
          أوبك OPEC هي اختصار لاسم منظمة
          الدول المصدرة للنفط، وهي منظمة
          حكومية دولية تأسست في بغداد
          عام 1960 بمشاركة السعودية
          والعراق والكويت وإيران وفنزويلا.
          ويقع مقر المنظمة في العاصمة
          النمساوية فيينا.
        </Paragraph>

        <Paragraph>
          تهدف المنظمة إلى تنسيق السياسات
          النفطية بين الدول الأعضاء
          والمساهمة في استقرار أسواق النفط،
          بما يراعي مصالح الدول المنتجة
          واحتياجات المستهلكين وظروف
          الاستثمار في قطاع الطاقة.
        </Paragraph>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-3">

          {[
            {
              title: "تنسيق الإنتاج",
              description:
                "مناقشة السياسات الإنتاجية بين الدول المشاركة.",
              icon: Fuel,
            },
            {
              title: "متابعة الأسواق",
              description:
                "تحليل العرض والطلب والمخزونات وتوقعات النمو.",
              icon: BarChart3,
            },
            {
              title: "استقرار السوق",
              description:
                "التعامل مع اختلالات الإمدادات والطلب على النفط.",
              icon: Globe2,
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#dce6ef] bg-white p-4 text-center"
              >

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={25} />

                </div>

                <div className="mt-3 text-[14px] font-black text-[#102747]">
                  {item.title}
                </div>

                <p className="!mb-0 !mt-2 text-[12px] leading-7 text-slate-600">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

        <Paragraph>
          لا تحدد أوبك سعراً ثابتاً للنفط
          في الأسواق العالمية، لكنها تستطيع
          التأثير على جانب مهم من المعروض
          من خلال تنسيق السياسات الإنتاجية.
          وتبقى الأسعار الفعلية نتيجة
          التفاعل بين العرض والطلب وتوقعات
          المشاركين في الأسواق.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
      ===================================================== */}

      <ArticleSection
        id="opec-vs-opec-plus"
        eyebrow="أوبك وأوبك بلس"
        title="ما الفرق بين منظمة أوبك وتحالف أوبك بلس؟"
      >

        <Paragraph>
          يختلف مفهوم أوبك بلس عن منظمة
          أوبك نفسها. ففي حين تضم أوبك
          الدول الأعضاء في المنظمة، يشمل
          أوبك بلس إطاراً أوسع للتعاون مع
          دول منتجة للنفط من خارج المنظمة،
          ومن أبرزها روسيا.
        </Paragraph>

        <OpecComparisonCards />

        <SubHeading>
          لماذا تلعب السعودية دوراً مهماً في سوق النفط؟
        </SubHeading>

        <Paragraph>
          تعد السعودية من أبرز منتجي
          ومصدري النفط عالمياً، وتمتلك
          قدرات إنتاجية واحتياطية مهمة.
          وتمنح الطاقة الإنتاجية الاحتياطية
          بعض المنتجين القدرة على زيادة
          الإمدادات أو تعديلها استجابة
          لتغير الظروف السوقية.
        </Paragraph>

        <Paragraph>
          ولهذا السبب تراقب أسواق النفط
          تصريحات المسؤولين السعوديين
          ومواقف المنتجين الرئيسيين داخل
          أوبك بلس. ومع ذلك، يعتمد التأثير
          النهائي على قرارات بقية الدول
          ومدى تنفيذ الاتفاقات وتطورات
          العرض والطلب العالميين.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 3
      ===================================================== */}

      <ArticleSection
        id="opec-oil-price-impact"
        eyebrow="آلية تسعير النفط"
        title="كيف تؤثر قرارات أوبك وأوبك بلس على أسعار النفط؟"
      >

        <Paragraph>
          يعتمد سعر النفط على التوازن
          بين الكميات المتاحة للبيع
          والكميات التي يرغب المستهلكون
          والمصافي في شرائها. وعندما
          تتغير توقعات الإنتاج، يعيد
          المستثمرون تقييم توقعاتهم
          بشأن المعروض والمخزونات
          والأسعار المستقبلية.
        </Paragraph>

        <OilProductionImpact />

        <SubHeading>
          تأثير خفض إنتاج النفط
        </SubHeading>

        <Paragraph>
          عندما تقرر أوبك بلس خفض
          الإنتاج وتنفذ الدول المشاركة
          هذه التخفيضات فعلياً، قد
          ينخفض المعروض المتاح للأسواق.
          وإذا بقي الطلب مستقراً أو
          ارتفع، فقد تتعرض الأسعار
          لضغوط صعودية.
        </Paragraph>

        <SubHeading>
          تأثير زيادة إنتاج النفط
        </SubHeading>

        <Paragraph>
          عندما تزداد الإمدادات بمعدل
          يتجاوز نمو الطلب، قد ترتفع
          المخزونات وتتراجع الحاجة
          إلى شراء كميات إضافية،
          مما قد يشكل ضغطاً هبوطياً
          على أسعار النفط.
        </Paragraph>

        <Note title="هل تتحكم أوبك بأسعار النفط بشكل كامل؟">
          لا تتحكم أوبك أو أوبك بلس
          بجميع إمدادات النفط العالمية.
          تؤثر أيضاً سياسات المنتجين
          الآخرين والطلب العالمي والمخزونات
          والعوامل المالية والجيوسياسية
          على الأسعار.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          FIRST BROKER SHOWCASE
      ===================================================== */}

      <ArticleSection
        id="oil-trading-brokers"
        eyebrow="شركات تداول النفط"
        title="شركات تداول النفط والطاقة في الأسواق المالية"
      >

        <Paragraph>
          يمكن التعرض لحركة أسعار النفط
          في الأسواق المالية من خلال
          أدوات مختلفة، منها العقود
          الآجلة وعقود الفروقات والمنتجات
          المالية المرتبطة بالطاقة.
          وتختلف الأدوات المتاحة ومواصفات
          العقود حسب شركة التداول والكيان
          التنظيمي.
        </Paragraph>

        <Paragraph>
          يعرض الجدول التالي مجموعة
          من شركات التداول التي يمكن
          مراجعة تقييماتها وشروط حساباتها
          للتحقق من أدوات النفط والطاقة
          المتاحة لديها.
        </Paragraph>

        <OilBrokerShowcase brokers={brokers} />

        <Paragraph>
          قبل فتح حساب، تحقق من توفر
          خام برنت أو النفط الأمريكي
          لدى الوسيط، وحجم العقد
          والحد الأدنى للصفقة والهامش
          وتكاليف التداول. ويمكنك
          الاستفادة من قسم{" "}
          <InternalLink href={LINKS.compare}>
            مقارنة شركات التداول
          </InternalLink>
          {" "}للتعرف على الاختلافات
          بين الشركات.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
      ===================================================== */}

      <ArticleSection
        id="oil-production-decisions"
        eyebrow="العرض العالمي للنفط"
        title="ما تأثير خفض وزيادة وتثبيت إنتاج النفط؟"
      >

        <Paragraph>
          لا تقتصر قرارات أوبك بلس
          على خفض الإنتاج أو زيادته،
          فقد تتضمن تثبيت المستهدفات
          الإنتاجية أو تمديد التخفيضات
          الطوعية أو الإعلان عن إعادة
          بعض الإمدادات تدريجياً.
        </Paragraph>

        <ProductionDecisionTable />

        <SubHeading>
          الفرق بين التخفيض المعلن والتخفيض الفعلي
        </SubHeading>

        <Paragraph>
          قد تكون الحصص الإنتاجية
          المعلنة أعلى من الإنتاج
          الفعلي لبعض الدول. وبالتالي
          فإن خفض الحصة لا يعني
          بالضرورة انخفاض الإنتاج
          الفعلي بالمقدار نفسه.
        </Paragraph>

        <Paragraph>
          على سبيل المثال، إذا كانت
          حصة دولة معينة مليون برميل
          يومياً، لكنها تنتج فعلياً
          800 ألف برميل، فإن خفض
          حصتها إلى 900 ألف برميل
          لا يفرض عليها بالضرورة
          تقليل إنتاجها الحالي.
        </Paragraph>

        <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

          <div className="bg-[#102747] p-3 text-center text-[14px] font-black !text-white">
            مثال على الفرق بين الحصة والإنتاج الفعلي
          </div>

          <div className="grid grid-cols-3 divide-x divide-x-reverse divide-[#dce6ef]">

            {[
              {
                label: "الحصة القديمة",
                value: "1,000,000",
              },
              {
                label: "الحصة الجديدة",
                value: "900,000",
              },
              {
                label: "الإنتاج الفعلي",
                value: "800,000",
              },
            ].map((item) => (

              <div
                key={item.label}
                className="px-1 py-4 text-center sm:px-3 sm:py-5"
              >

                <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
                  {item.label}
                </div>

                <div
                  dir="ltr"
                  className="mt-2 text-[15px] font-black text-[#176ac8] sm:text-[23px]"
                >
                  {item.value}
                </div>

                <div className="mt-1 text-[9px] text-slate-500 sm:text-[11px]">
                  برميل يومياً
                </div>

              </div>

            ))}

          </div>

          <div className="border-t border-[#dce6ef] bg-[#edf4fc] p-3 text-center text-[12px] font-bold leading-7 text-[#102747]">
            انخفضت الحصة المعلنة، لكن الإنتاج
            الفعلي في هذا المثال لم يتغير.
          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 6
      ===================================================== */}

      <ArticleSection
        id="market-expectations"
        eyebrow="توقعات المستثمرين"
        title="لماذا ينخفض النفط أحياناً رغم قرار أوبك بخفض الإنتاج؟"
      >

        <Paragraph>
          قد يتوقع المستثمرون صدور
          قرار معين قبل الاجتماع
          بأسابيع أو أيام، وقد تنعكس
          هذه التوقعات على أسعار
          النفط قبل الإعلان الرسمي.
          ولذلك فإن رد فعل السوق
          يعتمد بدرجة مهمة على الفرق
          بين التوقعات والقرار الفعلي.
        </Paragraph>

        <MarketExpectationsTable />

        <Paragraph>
          إذا كانت الأسواق تتوقع
          تخفيضاً بمقدار مليون برميل
          يومياً، ثم أعلنت أوبك بلس
          تخفيضاً بمقدار نصف مليون
          برميل فقط، فقد تنخفض
          الأسعار رغم الإعلان عن
          خفض الإنتاج.
        </Paragraph>

        <Paragraph>
          وقد يحدث الانخفاض أيضاً
          بسبب تراجع توقعات الطلب
          العالمي أو ارتفاع المخزونات
          أو زيادة إنتاج الدول غير
          المشاركة في الاتفاق.
        </Paragraph>

        <Note title="القرار الفعلي مقارنة بتوقعات السوق">
          لا يكفي معرفة ما إذا كان
          القرار يتضمن خفضاً أو زيادة
          في الإنتاج. من المهم أيضاً
          معرفة ما كان السوق يتوقعه
          قبل الإعلان، وما إذا كان
          القرار يمثل مفاجأة للمستثمرين.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          ECONOMIC CALENDAR
      ===================================================== */}

      <ArticleSection
        id="economic-events"
        eyebrow="الأخبار والبيانات الاقتصادية"
        title="ما أهم الأخبار الاقتصادية التي تؤثر على أسعار النفط؟"
      >

        <Paragraph>
          تمثل اجتماعات أوبك بلس
          جزءاً مهماً من الأحداث
          المؤثرة على سوق النفط،
          لكنها ليست الأحداث الوحيدة.
          فقد تتغير توقعات أسعار
          الطاقة نتيجة بيانات الإنتاج
          والمخزونات والتضخم وأسعار
          الفائدة ومؤشرات النمو
          الاقتصادي العالمي.
        </Paragraph>

        <EconomicEventsTable />

        <Paragraph>
          تساعد متابعة البيانات الاقتصادية
          في فهم العوامل التي قد تؤثر
          على العرض والطلب على النفط،
          خصوصاً عند صدور عدة مؤشرات
          اقتصادية خلال الأسبوع نفسه.
        </Paragraph>

        <EconomicCalendarShowcase />

        <Paragraph>
          يوفر{" "}
          <InternalLink href={LINKS.economicCalendar}>
            التقويم الاقتصادي لبروكر العرب
          </InternalLink>
          {" "}إمكانية متابعة الأحداث
          الاقتصادية المتاحة ومقارنة النتائج
          الفعلية مع توقعات الأسواق
          والقراءات السابقة، بالإضافة
          إلى الاطلاع على تحليل أثر
          أحداث اقتصادية مختارة عند
          توفر بياناتها.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
      ===================================================== */}

      <ArticleSection
        id="crude-oil-inventories"
        eyebrow="مخزونات النفط الأمريكية"
        title="كيف تقرأ بيانات مخزونات النفط الخام الأمريكية؟"
      >

        <Paragraph>
          تعد بيانات مخزونات النفط
          الأمريكية من المؤشرات المهمة
          لمتابعة ظروف سوق الطاقة.
          وتصدر إدارة معلومات الطاقة
          الأمريكية EIA تقريراً دورياً
          يتضمن بيانات المخزونات والإنتاج
          والواردات والصادرات ونشاط
          المصافي.
        </Paragraph>

        <Paragraph>
          عند قراءة بيانات المخزونات،
          من المهم التمييز بين التغير
          الفعلي في حجم المخزونات
          والتغير الذي كانت الأسواق
          تتوقعه قبل صدور التقرير.
        </Paragraph>

        <InventoryReportExample />

        <SubHeading>
          ماذا يعني الرقم السالب في مخزونات النفط؟
        </SubHeading>

        <Paragraph>
          يشير الرقم السالب في خانة
          التغير الأسبوعي إلى انخفاض
          المخزونات خلال فترة القياس.
          ولا يعني ذلك أن إجمالي
          المخزون أصبح سالباً، بل
          يعني أن كميته انخفضت
          مقارنة بالفترة السابقة.
        </Paragraph>

        <SubHeading>
          ماذا يعني ارتفاع مخزونات النفط؟
        </SubHeading>

        <Paragraph>
          قد ينتج ارتفاع المخزونات
          عن زيادة الإنتاج أو الواردات
          أو انخفاض الصادرات أو تراجع
          استهلاك المصافي. ولذلك
          لا ينبغي تفسير ارتفاع المخزون
          باعتباره دليلاً قاطعاً على
          ضعف الطلب دون مراجعة بقية
          البيانات.
        </Paragraph>

        <SubHeading>
          الفرق بين مخزونات EIA وAPI
        </SubHeading>

        <ArticleTable
          columns={[
            {
              label: "المقارنة",
              width: "30%",
            },
            {
              label: "EIA",
              width: "35%",
            },
            {
              label: "API",
              width: "35%",
            },
          ]}
          rows={[
            [
              "الجهة المصدرة",
              "إدارة معلومات الطاقة الأمريكية",
              "معهد البترول الأمريكي",
            ],
            [
              "نوع الجهة",
              "حكومية",
              "صناعية",
            ],
            [
              "طبيعة البيانات",
              "تقرير رسمي لقطاع الطاقة",
              "تقديرات مبنية على بيانات القطاع",
            ],
            [
              "المواعيد",
              "وفق الجدول الرسمي",
              "وفق جدول إصدار المعهد",
            ],
            [
              "النتائج",
              "قد تختلف عن تقديرات API",
              "قد تختلف عن النتائج الحكومية",
            ],
          ]}
        />

        <Paragraph>
          يمكنك متابعة مواعيد بيانات النفط
          المتوفرة من خلال{" "}
          <InternalLink href={LINKS.economicCalendar}>
            التقويم الاقتصادي
          </InternalLink>
          {" "}ومراجعة تقرير إدارة معلومات
          الطاقة للحصول على التفاصيل
          الكاملة المتعلقة بالمخزونات.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9
      ===================================================== */}

      <ArticleSection
        id="historical-opec-decisions"
        eyebrow="قرارات أوبك التاريخية"
        title="أمثلة تاريخية على تأثير قرارات أوبك في سوق النفط"
      >

        <Paragraph>
          تساعد دراسة القرارات التاريخية
          لأوبك بلس على فهم الظروف
          التي تدفع المنتجين إلى تغيير
          مستويات الإنتاج، وكيف يمكن
          أن يختلف تأثير هذه القرارات
          حسب وضع الاقتصاد العالمي.
        </Paragraph>

        <HistoricalOpecTimeline />

        <SubHeading>
          ماذا نتعلم من القرارات التاريخية لأوبك؟
        </SubHeading>

        <Paragraph>
          توضح القرارات التاريخية
          أن فهم حجم التخفيض أو
          الزيادة المعلنة ليس كافياً
          لتحديد اتجاه أسعار النفط.
          فالظروف التي أدت إلى اتخاذ
          القرار ومدى التزام المنتجين
          وتغير الطلب العالمي عوامل
          أساسية في تحليل أثره.
        </Paragraph>

        <Paragraph>
          ففي عام 2020 واجه سوق النفط
          انهياراً استثنائياً في الطلب،
          بينما كان قرار أكتوبر 2022
          متعلقاً بتغيير مستهدفات
          الإنتاج. ولذلك لا يمكن
          مقارنة الحدثين اعتماداً
          على حجم التخفيض وحده.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          FED INTEREST RATES
      ===================================================== */}

      <ArticleSection
        id="fed-interest-rates"
        eyebrow="السياسة النقدية وأسواق الطاقة"
        title="كيف تؤثر قرارات الفائدة الأمريكية على أسعار النفط؟"
      >

        <Paragraph>
          لا يحدد الاحتياطي الفيدرالي
          الأمريكي أسعار النفط بصورة
          مباشرة، لكن قرارات أسعار
          الفائدة تؤثر على النشاط
          الاقتصادي وتكاليف التمويل
          وقيمة الدولار الأمريكي،
          وهي عوامل مهمة في أسواق
          الطاقة العالمية.
        </Paragraph>

        <Paragraph>
          قد يؤدي رفع أسعار الفائدة
          إلى زيادة تكاليف الاقتراض
          وتباطؤ بعض الأنشطة الاقتصادية،
          مما قد يقلل توقعات الطلب
          على الوقود والطاقة. وفي المقابل،
          قد يساعد خفض الفائدة على
          دعم النشاط الاقتصادي في
          بعض الظروف.
        </Paragraph>

        <InterestRateImpactTable />

        <FedInterestRateShowcase />

        <Paragraph>
          من المهم عدم تفسير كل
          خفض للفائدة باعتباره إشارة
          صعودية للنفط. فإذا خفض
          الفيدرالي الفائدة نتيجة
          مخاوف من ركود اقتصادي،
          فقد تتراجع توقعات الطلب
          على النفط رغم انخفاض
          تكاليف التمويل.
        </Paragraph>

        <Paragraph>
          تابع{" "}
          <InternalLink href={LINKS.fed}>
            سعر الفائدة الأمريكية وقرارات الفيدرالي
          </InternalLink>
          {" "}للاطلاع على مستويات الفائدة
          ومواعيد الاجتماعات وسجل
          القرارات السابقة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 11
      ===================================================== */}

      <ArticleSection
        id="oil-us-dollar"
        eyebrow="الدولار وأسعار النفط"
        title="ما العلاقة بين الدولار الأمريكي وأسعار النفط؟"
      >

        <Paragraph>
          تسعر معاملات النفط العالمية
          في كثير من الحالات بالدولار
          الأمريكي. ولذلك فإن تغير
          قيمة الدولار قد يؤثر على
          تكلفة شراء النفط بالنسبة
          إلى المستوردين الذين يستخدمون
          عملات أخرى.
        </Paragraph>

        <DollarOilRelationship />

        <Paragraph>
          عند ارتفاع الدولار، قد ترتفع
          تكلفة النفط بالعملات الأخرى
          حتى إذا بقي سعر البرميل
          بالدولار دون تغيير.
          وقد يؤثر ذلك على القدرة
          الشرائية والطلب في بعض
          الأسواق.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد يرتفع النفط
          والدولار معاً خلال بعض
          الأزمات، خصوصاً إذا تعرضت
          الإمدادات النفطية لمخاطر
          متزامنة مع ارتفاع الطلب
          على الدولار باعتباره أصلاً
          عالي السيولة.
        </Paragraph>

        <Note title="العلاقة العكسية ليست قاعدة ثابتة">
          لا يمكن الاعتماد على حركة
          الدولار وحدها لتوقع اتجاه
          النفط. يجب الجمع بين
          تحليل الإمدادات والمخزونات
          والطلب العالمي والسياسة
          النقدية وظروف السوق.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 12
      ===================================================== */}

      <ArticleSection
        id="oil-currencies-inflation"
        eyebrow="النفط وسوق الفوركس"
        title="كيف تؤثر أسعار النفط على العملات والتضخم؟"
      >

        <Paragraph>
          يمتد تأثير النفط إلى أسواق
          أخرى تتجاوز قطاع الطاقة.
          فارتفاع أسعار النفط قد
          يزيد إيرادات الدول المصدرة،
          بينما قد يرفع تكاليف الاستيراد
          والنقل والإنتاج لدى الدول
          المستوردة.
        </Paragraph>

        <OilCurrenciesTable />

        <SubHeading>
          تأثير النفط على الدولار الكندي CAD
        </SubHeading>

        <Paragraph>
          تعد كندا من المنتجين
          والمصدرين المهمين للنفط،
          وقد تؤثر تغيرات أسعار الطاقة
          على إيرادات الصادرات وتوقعات
          النمو والاستثمار داخل
          الاقتصاد الكندي.
        </Paragraph>

        <Paragraph>
          لكن حركة زوج الدولار الأمريكي
          مقابل الدولار الكندي USD/CAD
          تعتمد أيضاً على فرق أسعار
          الفائدة بين البلدين وقوة
          الدولار الأمريكي والبيانات
          الاقتصادية المحلية والعالمية.
        </Paragraph>

        <SubHeading>
          تأثير ارتفاع النفط على التضخم
        </SubHeading>

        <Paragraph>
          عندما ترتفع أسعار الطاقة
          لفترات طويلة، قد ترتفع تكاليف
          الوقود والنقل والتصنيع، وقد
          تنتقل بعض هذه التكاليف إلى
          أسعار السلع والخدمات التي
          يدفعها المستهلكون.
        </Paragraph>

        <Paragraph>
          وتراقب البنوك المركزية
          هذه التطورات عند تقييم
          التضخم وتوقعات النمو،
          إلا أن قرارات الفائدة
          تعتمد على مجموعة أوسع
          من المؤشرات الاقتصادية،
          وليس على أسعار النفط وحدها.
        </Paragraph>

        <Paragraph>
          يمكنك متابعة تطورات السياسة
          النقدية عبر قسم{" "}
          <InternalLink href={LINKS.interestRates}>
            أسعار الفائدة العالمية
          </InternalLink>
          {" "}للمقارنة بين قرارات
          البنوك المركزية الرئيسية.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 13
      ===================================================== */}

      <ArticleSection
        id="brent-vs-wti"
        eyebrow="أنواع النفط الخام"
        title="ما الفرق بين خام برنت والنفط الأمريكي WTI؟"
      >

        <Paragraph>
          يعد خام برنت وخام غرب
          تكساس الوسيط WTI من أهم
          المعايير المرجعية لتسعير
          النفط. ويتأثر كلاهما
          بالعوامل العالمية المشتركة،
          لكنهما قد يستجيبان بدرجات
          مختلفة لبعض التطورات
          المحلية والإقليمية.
        </Paragraph>

        <BrentWtiCards />

        <BrentWtiTable />

        <SubHeading>
          هل تؤثر قرارات أوبك على برنت أكثر من WTI؟
        </SubHeading>

        <Paragraph>
          تؤثر قرارات أوبك بلس
          على توقعات العرض العالمي،
          ولذلك يمكن أن تنعكس على
          أسعار برنت وWTI معاً.
          وقد تختلف درجة التأثير
          بسبب عوامل مثل الإمدادات
          الأمريكية والطاقة التخزينية
          وتكاليف الشحن والنقل.
        </Paragraph>

        <Paragraph>
          ويعرف الفرق بين سعري
          خام برنت والنفط الأمريكي
          باسم الفارق السعري بين
          الخامين. وقد يتغير هذا
          الفارق وفق الظروف الاقتصادية
          والإنتاجية واللوجستية.
        </Paragraph>

        <Note title="انتبه إلى مواصفات عقود النفط">
          قد تختلف رموز النفط وأحجام
          العقود ومواعيد انتهاء الصلاحية
          بين منصات التداول. وقد يتتبع
          عقد الفروقات سعراً فورياً
          اصطناعياً أو عقداً آجلاً،
          وفق طريقة التسعير التي
          يستخدمها الوسيط.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 14
          SECOND BROKER SHOWCASE
      ===================================================== */}

      <ArticleSection
        id="compare-oil-brokers"
        eyebrow="مقارنة شركات وحسابات التداول"
        title="كيفية مقارنة شركات تداول النفط قبل فتح حساب"
      >

        <Paragraph>
          تختلف شروط تداول النفط
          بين الوسطاء من حيث حجم
          العقد والحد الأدنى للصفقة
          والسبريد والعمولات والرافعة
          المالية وتكاليف الاحتفاظ
          بالصفقات.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على تقييمات
          الشركات التالية ومراجعة
          الحسابات المتوفرة ومواصفات
          الأدوات المالية والتراخيص
          قبل اختيار شركة التداول.
        </Paragraph>

        <OilBrokerCards brokers={brokers} />

        <SubHeading>
          ما أهم العوامل عند مقارنة حسابات تداول النفط؟
        </SubHeading>

        <Paragraph>
          تحقق من حجم العقد وقيمة
          حركة السعر ومتطلبات الهامش
          وتكاليف التداول والتمويل
          الليلي، بالإضافة إلى توفر
          الأدوات لدى الكيان القانوني
          المسؤول عن الحساب.
        </Paragraph>

        <Paragraph>
          قد تساعدك صفحات{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات التداول
          </InternalLink>
          {" "}و{" "}
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>
          {" "}على مراجعة هذه العوامل
          بصورة أكثر تنظيماً.
        </Paragraph>

        <RelatedArticle
          href={LINKS.startingCapital}
          title="كم تحتاج من المال لبدء تداول الفوركس؟"
          description="تعرف على العلاقة بين رأس المال وحجم الصفقات والهامش والحد الأدنى للإيداع لدى شركات التداول."
        />

      </ArticleSection>

      {/* =====================================================
          SECTION 15
      ===================================================== */}

      <ArticleSection
        id="opec-meeting-checklist"
        eyebrow="دليل متابعة اجتماعات أوبك"
        title="ماذا يجب أن تراقب قبل اجتماع أوبك بلس؟"
      >

        <Paragraph>
          يمكن تنظيم متابعة اجتماعات
          أوبك بلس من خلال مجموعة
          من المؤشرات والعوامل المهمة
          التي تساعد على فهم القرار
          المحتمل والسياق الاقتصادي
          الذي يصدر فيه.
        </Paragraph>

        <OpecMeetingChecklist />

        <Paragraph>
          لا تنتهي عملية متابعة الاجتماع
          بمجرد صدور القرار، فقد تتغير
          تقديرات الأسواق بعد نشر
          تفاصيل الاتفاق والتصريحات
          المتعلقة بآلية التنفيذ
          ومدته ومستويات الالتزام.
        </Paragraph>

        <div className="!my-6 flex flex-col items-center gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center sm:flex-row sm:text-right">

          <CalendarDays
            size={32}
            className="shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0 flex-1">

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              هل توجد أخبار اقتصادية أخرى اليوم؟
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-600 sm:text-[12px]">
              تحقق من مواعيد البيانات الاقتصادية
              المتاحة قبل متابعة تحركات سوق النفط.
            </div>

          </div>

          <Link
            href={LINKS.economicCalendar}
            className="!flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-4 text-[12px] font-bold !text-white !no-underline hover:bg-[#1058a9] sm:w-auto"
          >

            التقويم الاقتصادي

            <ArrowLeft size={16} />

          </Link>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 16
      ===================================================== */}

      <ArticleSection
        id="oil-trading-risks"
        eyebrow="إدارة مخاطر تداول النفط"
        title="ما مخاطر تداول النفط أثناء صدور قرارات أوبك والأخبار الاقتصادية؟"
      >

        <Paragraph>
          قد تؤدي القرارات المفاجئة
          والأخبار الاقتصادية المهمة
          إلى تغيرات سريعة في أسعار
          النفط والسيولة المتاحة
          في الأسواق، وقد تختلف
          ظروف التنفيذ عن الظروف
          المعتادة.
        </Paragraph>

        <OilTradingRiskCards />

        <Paragraph>
          إن وضع أمر وقف خسارة
          لا يضمن دائماً تنفيذ الأمر
          عند السعر المحدد. فقد
          تتجاوز الأسعار ذلك المستوى
          عند حدوث فجوة سعرية أو
          تغيرات سريعة في السيولة،
          وفق نوع الأمر وشروط الوسيط.
        </Paragraph>

        <Paragraph>
          ومن المهم أيضاً معرفة
          ساعات التداول الخاصة بالأداة
          المالية ومواعيد إغلاقها،
          لأن ساعات تداول عقود النفط
          قد تختلف عن جلسات الفوركس
          العامة.
        </Paragraph>

        <Paragraph>
          يمكنك الاطلاع على قسم{" "}
          <InternalLink href={LINKS.marketHours}>
            ساعات عمل الأسواق المالية
          </InternalLink>
          {" "}لفهم جلسات التداول،
          مع مراجعة المواصفات الفعلية
          لعقد النفط لدى الوسيط
          لتأكيد مواعيد تداوله.
        </Paragraph>

        <Note title="تداول النفط بالرافعة المالية">
          قد تؤدي الرافعة المالية إلى
          تضخيم الخسائر عند استخدامها
          لفتح صفقات كبيرة مقارنة
          برصيد الحساب. لا توجد
          ضمانات للاستفادة من حركة
          النفط أثناء الأخبار، حتى
          عندما يكون الاتجاه المتوقع
          للقرار صحيحاً.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 17
      ===================================================== */}

      <ArticleSection
        id="official-oil-sources"
        eyebrow="مصادر المعلومات الاقتصادية"
        title="أفضل المصادر الرسمية لمتابعة قرارات أوبك وأخبار النفط"
      >

        <Paragraph>
          يعتمد فهم سوق النفط على
          الوصول إلى بيانات موثوقة
          والتمييز بين الأخبار الرسمية
          والتوقعات والتحليلات.
          وتعد المواقع التالية من
          المصادر الأساسية لمتابعة
          تطورات أسواق الطاقة
          والسياسة النقدية.
        </Paragraph>

        <OfficialSourceCards />

        <Paragraph>
          يمكن استخدام التقويم الاقتصادي
          كوسيلة لتنظيم متابعة البيانات
          ومواعيد صدورها، مع الرجوع
          إلى المصادر الأصلية للحصول
          على التفاصيل والمنهجيات
          والبيانات الرسمية الكاملة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 18
      ===================================================== */}

      <ArticleSection
        id="opec-faq"
        eyebrow="أسئلة وإجابات"
        title="الأسئلة الشائعة حول أوبك وأسعار النفط"
      >

        <div className="space-y-3">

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
          SECTION 19
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="الخلاصة"
        title="كيف تفهم تأثير قرارات أوبك على اتجاه أسعار النفط؟"
      >

        <Paragraph>
          تعد قرارات أوبك وأوبك بلس
          من العوامل المهمة التي
          تؤثر على توقعات المعروض
          العالمي وأسعار النفط،
          لكن تحليل أثرها يتطلب
          النظر إلى عوامل أخرى
          تشمل الطلب العالمي
          والمخزونات والإنتاج الفعلي
          وتوقعات المستثمرين.
        </Paragraph>

        <Paragraph>
          وقد يكون القرار الذي يبدو
          داعماً للأسعار سبباً في
          انخفاضها إذا جاء أقل من
          توقعات السوق، أو إذا
          تزامن مع تطورات اقتصادية
          سلبية تؤثر على الطلب.
        </Paragraph>

        <Paragraph>
          لذلك يساعد الجمع بين
          البيانات الرسمية لأوبك
          وتقارير المخزونات ومتابعة
          أسعار الفائدة الأمريكية
          والتقويم الاقتصادي على
          بناء صورة أكثر شمولاً
          عن سوق النفط، دون الاعتماد
          على مؤشر أو خبر واحد.
        </Paragraph>

        <PlatformNavigation />

        <FinalCTA />

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={21}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div className="text-[12px] leading-7 text-amber-900 sm:text-[13px]">

            <strong>
              تحذير المخاطر:
            </strong>{" "}

            ينطوي تداول النفط وعقود
            الفروقات باستخدام الرافعة
            المالية على مخاطر مرتفعة،
            وقد يؤدي إلى خسارة كامل
            رأس المال المخصص للتداول.
            المعلومات والأمثلة والتحليلات
            الواردة في هذه المقالة
            لأغراض تعليمية، ولا تمثل
            توصيات استثمارية أو ضمانات
            لاتجاه الأسعار أو تحقيق
            الأرباح. تختلف شروط التداول
            والحماية التنظيمية حسب
            الدولة وشركة الوساطة.

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}
