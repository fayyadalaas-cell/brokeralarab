import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  ArrowLeft,
  ExternalLink,
  DollarSign,
  Landmark,
  CalendarDays,
  Globe2,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldCheck,
  Droplets,
  Building2,
  BookOpen,
  Target,
  Activity,
  Scale,
  Fuel,
  Factory,
  Ship,
  Database,
  ChartLine,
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
   ARABIC ARTICLE — OIL PRICE FORECAST 2027
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "oil-price-forecast-2027";

const HERO_IMAGE =
  "/articles/oil-price-forecast-2027.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "توقعات أسعار النفط 2027 – برنت وغرب تكساس",

  seoTitle:
    "توقعات أسعار النفط 2027 – برنت وغرب تكساس",

  shortTitle:
    "توقعات أسعار النفط 2027",

  titleMain:
    "توقعات أسعار النفط 2027",

  titleHighlight:
    "برنت وغرب تكساس",

  description:
    "تعرف على توقعات أسعار النفط لعام 2027، وأسعار خام برنت وغرب تكساس المتوقعة، وتحليلات البنوك العالمية، وتأثير أوبك+ والعرض والطلب على مستقبل النفط.",

  subcategory:
    "الأسواق والاقتصاد",

  articleType:
    "توقعات وتحليل اقتصادي",

  breadcrumb:
    "توقعات أسعار النفط 2027",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-11",

  modified:
    "2026-12-11",

  heroAlt:
    "توقعات أسعار النفط 2027 وتحليل أسعار خام برنت وغرب تكساس والإنتاج العالمي وأسواق الطاقة",

  heroCaption:
    "تعتمد توقعات أسعار النفط في عام 2027 على تعافي الإنتاج العالمي، ومستويات المخزونات، والطلب على الطاقة، وقرارات تحالف أوبك+.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  bestBrokers: "/best-brokers",

  licenses: "/licenses",

  economicCalendar:
    "/tools/economic-calendar",

  marketHours:
    "/tools/market-hours",

  interestRates:
    "/interest-rates",

  fed:
    "/interest-rates/fed",

  opec:
    "/articles/how-opec-decisions-affect-oil-prices",

  dollarForecast:
    "/articles/us-dollar-forecast-2027",

  articles:
    "/articles",
};

/* =========================================================
   OFFICIAL RESEARCH AND DATA SOURCES
========================================================= */

const RESEARCH = {
  eia:
    "https://www.eia.gov/outlooks/steo/archives/dec26.pdf",

  iea:
    "https://www.iea.org/reports/oil-market-report-december-2026",

  ieaNovember:
    "https://www.iea.org/reports/oil-market-report-november-2026",

  opec:
    "https://opec.org/pr-detail/628-29-november-2026.html",

  goldman:
    "https://www.goldmansachs.com/insights/articles/oil-is-estimated-to-ease-in-2027-as-suppliers-adapt-to-hormuz-disruption",

  goldmanWTI:
    "https://ca.investing.com/news/commodities-news/goldman-hikes-oil-prices-forecast-on-high-supply-disruption-risks-4920742",

  morgan:
    "https://bloomberg.com/news/articles/2026-12-09/morgan-stanley-cuts-brent-crude-forecast-as-2027-surplus-looms",

  morganQuarterly:
    "https://finance.yahoo.com/energy/articles/morgan-stanley-cuts-brent-crude-025415919.html",

  reuters:
    "https://www.reuters.com/business/energy/oil-edges-lower-us-crude-fuel-inventories-rise-2026-12-09/",

  reutersIEA:
    "https://www.reuters.com/business/energy/world-oil-market-see-smaller-surplus-2027-iea-says-2026-12-11/",
};

const sources = [
  {
    title:
      "إدارة معلومات الطاقة الأمريكية EIA – تقرير توقعات الطاقة قصير الأجل، ديسمبر 2026 – الجدول الثاني",
    url: RESEARCH.eia,
  },
  {
    title:
      "وكالة الطاقة الدولية IEA – تقرير سوق النفط، 11 ديسمبر 2026",
    url: RESEARCH.iea,
  },
  {
    title:
      "وكالة الطاقة الدولية IEA – تقرير سوق النفط، نوفمبر 2026",
    url: RESEARCH.ieaNovember,
  },
  {
    title:
      "Goldman Sachs Research – توقعات أسعار النفط لعام 2027، نوفمبر 2026",
    url: RESEARCH.goldman,
  },
  {
    title:
      "Investing.com – توقعات Goldman Sachs لخام برنت وغرب تكساس، 2 نوفمبر 2026",
    url: RESEARCH.goldmanWTI,
  },
  {
    title:
      "Bloomberg – تحديث توقعات Morgan Stanley لخام برنت، 8–9 ديسمبر 2026",
    url: RESEARCH.morgan,
  },
  {
    title:
      "Bloomberg عبر Yahoo Finance – توقعات Morgan Stanley الفصلية لعام 2027",
    url: RESEARCH.morganQuarterly,
  },
  {
    title:
      "منظمة أوبك – البيان الرسمي للاجتماع الوزاري الثاني والأربعين لأوبك+، 29 نوفمبر 2026",
    url: RESEARCH.opec,
  },
  {
    title:
      "Reuters – أسعار النفط والمخزونات الأمريكية، 9 ديسمبر 2026",
    url: RESEARCH.reuters,
  },
  {
    title:
      "Reuters – مراجعة توقعات فائض المعروض العالمي، 11 ديسمبر 2026",
    url: RESEARCH.reutersIEA,
  },
];

/* =========================================================
   VERIFIED OIL PRICE DATA
   EIA — DECEMBER 2026 — TABLE 2
========================================================= */

const ANNUAL_PRICES = [
  {
    year: "2025",
    brent: 69.04,
    wti: 65.4,
    type: "متوسط تاريخي",
  },
  {
    year: "2026",
    brent: 96.44,
    wti: 87,
    type: "متوسط سنوي مقدّر",
  },
  {
    year: "2027",
    brent: 85,
    wti: 78.85,
    type: "متوسط سنوي متوقع",
  },
];

const QUARTERLY_PRICES = [
  {
    quarter: "Q1",
    label: "الربع الأول",
    period: "يناير – مارس",
    brent: 91.95,
    wti: 85.32,
    morgan: 95,
  },
  {
    quarter: "Q2",
    label: "الربع الثاني",
    period: "أبريل – يونيو",
    brent: 88.66,
    wti: 82.66,
    morgan: 88,
  },
  {
    quarter: "Q3",
    label: "الربع الثالث",
    period: "يوليو – سبتمبر",
    brent: 83.03,
    wti: 77.03,
    morgan: 82,
  },
  {
    quarter: "Q4",
    label: "الربع الرابع",
    period: "أكتوبر – ديسمبر",
    brent: 76.94,
    wti: 70.94,
    morgan: 75,
  },
];

const BRENT_ANNUAL_CHANGE =
  ((85 - 96.44) / 96.44) * 100;

const WTI_ANNUAL_CHANGE =
  ((78.85 - 87) / 87) * 100;

const BRENT_QUARTERLY_CHANGE =
  ((76.94 - 91.95) / 91.95) * 100;

const WTI_QUARTERLY_CHANGE =
  ((70.94 - 85.32) / 85.32) * 100;

/* =========================================================
   IEA — DECEMBER 2026 OIL MARKET REPORT
   MILLION BARRELS PER DAY
========================================================= */

const GLOBAL_BALANCE = {
  supply: 106.9,

  demand: 104.4,

  supplyGrowth: 5.6,

  demandGrowth: 2.2,

  surplus: 2.5,

  previousSurplus: 3.8,
};

const SURPLUS_REVISION =
  (
    (
      GLOBAL_BALANCE.previousSurplus -
      GLOBAL_BALANCE.surplus
    ) /
    GLOBAL_BALANCE.previousSurplus
  ) * 100;

/* =========================================================
   BROKER GROUPS
========================================================= */

const BROKER_GROUP_ONE = [
  {
    name: "Capital.com",
    aliases: [
      "capital",
      "capital-com",
      "capitalcom",
      "capital.com",
    ],
  },
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: [
      "xs",
      "xs-com",
      "xscom",
    ],
  },
];

const BROKER_GROUP_TWO = [
  {
    name: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
  {
    name: "Pepperstone",
    aliases: [
      "pepperstone",
    ],
  },
  {
    name: "OneRoyal",
    aliases: [
      "oneroyal",
      "one-royal",
      "royal",
    ],
  },
];

/* =========================================================
   TYPES
========================================================= */

type Broker = {
  slug: string;
  name: string | null;
  name_en: string | null;
  logo: string | null;
  rating: number | string | null;
  real_account_url: string | null;
};

type BrokerSelection = {
  name: string;
  aliases: string[];
};

type PreparedBroker = Broker & {
  displayName: string;
};

/* =========================================================
   BROKER HELPERS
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
  if (!broker.real_account_url) {
    return false;
  }

  try {
    const url = new URL(
      broker.real_account_url
    );

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

function selectBrokerGroup(
  brokers: Broker[],
  group: BrokerSelection[]
): PreparedBroker[] {
  return group
    .map((item) => {
      const broker = brokers.find(
        (broker) => {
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
              nameEn ===
                normalizeName(item.name) ||
              name ===
                normalizeName(item.name)
            )
          );
        }
      );

      if (!broker) {
        return null;
      }

      return {
        ...broker,
        displayName: item.name,
      };
    })
    .filter(
      (broker): broker is PreparedBroker =>
        broker !== null
    );
}

/* =========================================================
   SINGLE SUPABASE REQUEST
========================================================= */

async function getBrokerGroups(): Promise<{
  firstGroup: PreparedBroker[];
  secondGroup: PreparedBroker[];
}> {
  try {
    const supabase =
      await createClient();

    const { data, error } =
      await supabase
        .from("brokers")
        .select(`
          slug,
          name,
          name_en,
          logo,
          rating,
          real_account_url
        `)
        .eq("publication_status", "published")
        .eq("is_full_review", true);

    if (error) {
      console.error(
        "[Oil Forecast 2027 AR] Broker query:",
        error.message
      );

      return {
        firstGroup: [],
        secondGroup: [],
      };
    }

    const brokers =
      (data ?? []) as Broker[];

    const firstGroup =
      selectBrokerGroup(
        brokers,
        BROKER_GROUP_ONE
      );

    const usedSlugs = new Set(
      firstGroup.map(
        (broker) => broker.slug
      )
    );

    const secondGroup =
      selectBrokerGroup(
        brokers,
        BROKER_GROUP_TWO
      ).filter(
        (broker) =>
          !usedSlugs.has(broker.slug)
      );

    return {
      firstGroup,
      secondGroup,
    };
  } catch (error) {
    console.error(
      "[Oil Forecast 2027 AR] Request:",
      error
    );

    return {
      firstGroup: [],
      secondGroup: [],
    };
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

const FAQs = [
  {
    question:
      "ما هي توقعات أسعار النفط لعام 2027؟",

    answer:
      "وفقاً لتقرير إدارة معلومات الطاقة الأمريكية الصادر في ديسمبر 2026، من المتوقع أن يبلغ متوسط سعر خام برنت 85 دولاراً للبرميل خلال عام 2027، مقابل 78.85 دولاراً لخام غرب تكساس الوسيط. وتعتمد هذه التوقعات على تعافي الإمدادات العالمية وارتفاع المخزونات، وقد تتغير نتيجة التطورات الاقتصادية والجيوسياسية.",
  },
  {
    question:
      "هل سترتفع أم تنخفض أسعار النفط في عام 2027؟",

    answer:
      "تشير التوقعات الأساسية لإدارة معلومات الطاقة الأمريكية وGoldman Sachs وMorgan Stanley إلى احتمال تراجع أسعار النفط تدريجياً خلال عام 2027 مع تحسن المعروض. إلا أن استمرار اضطرابات الإنتاج أو الشحن، أو اتخاذ أوبك+ قرارات جديدة بخفض الإنتاج، قد يدعم ارتفاع الأسعار.",
  },
  {
    question:
      "كم سيبلغ سعر خام برنت في نهاية عام 2027؟",

    answer:
      "تتوقع إدارة معلومات الطاقة الأمريكية أن يبلغ متوسط سعر خام برنت خلال الربع الرابع من عام 2027 نحو 76.94 دولاراً للبرميل، بينما تشير توقعات Goldman Sachs إلى نحو 78 دولاراً بحلول أوائل ديسمبر 2027. وهذه توقعات مستقبلية وليست أسعار إغلاق مضمونة.",
  },
  {
    question:
      "ما هي توقعات أسعار النفط الأمريكي WTI في 2027؟",

    answer:
      "تتوقع إدارة معلومات الطاقة الأمريكية متوسطاً سنوياً يبلغ 78.85 دولاراً للبرميل لخام غرب تكساس الوسيط في 2027، مع متوسط متوقع يبلغ 85.32 دولاراً خلال الربع الأول و70.94 دولاراً خلال الربع الرابع.",
  },
  {
    question:
      "هل يمكن أن يصل سعر النفط إلى 100 دولار في 2027؟",

    answer:
      "يمكن أن يتجاوز النفط مستوى 100 دولار للبرميل إذا تعرضت الإمدادات العالمية لاضطرابات كبيرة أو ارتفعت المخاطر الجيوسياسية أو تراجعت المخزونات بصورة غير متوقعة. لكن ذلك ليس السيناريو الأساسي للمتوسط السنوي في توقعات إدارة معلومات الطاقة الأمريكية الصادرة في ديسمبر 2026.",
  },
  {
    question:
      "ما الفرق بين خام برنت وخام غرب تكساس WTI؟",

    answer:
      "خام برنت معيار رئيسي لتسعير النفط المتداول دولياً، بينما يمثل خام غرب تكساس الوسيط معياراً رئيسياً للنفط الأمريكي. ويختلف الخامان من حيث الخصائص الفيزيائية ومراكز التسليم وتكاليف النقل والتعرض لاضطرابات الشحن والمخزونات الإقليمية.",
  },
  {
    question:
      "كيف تؤثر قرارات أوبك+ على أسعار النفط في 2027؟",

    answer:
      "يمكن أن تؤدي تخفيضات الإنتاج الفعلية إلى تقليل المعروض ودعم الأسعار، بينما قد تضع زيادات الإنتاج ضغوطاً هبوطية عليها. ويتوقف حجم التأثير على التزام الدول بالحصص وحالة الطلب والمخزونات ومدى توقع الأسواق للقرار قبل الإعلان عنه.",
  },
  {
    question:
      "كيف تؤثر أسعار النفط على السعودية ودول الخليج؟",

    answer:
      "تؤثر أسعار النفط على إيرادات الصادرات والمالية العامة والحسابات الخارجية للدول المنتجة. إلا أن حجم التأثير يختلف بين الدول بحسب إنتاجها الفعلي، وتنوع اقتصادها، وسياساتها المالية، وحجم صادرات الغاز والمنتجات البترولية، ولا يعتمد على سعر برنت وحده.",
  },
  {
    question:
      "ما تأثير ارتفاع الدولار الأمريكي على أسعار النفط؟",

    answer:
      "قد يؤدي ارتفاع الدولار الأمريكي إلى زيادة تكلفة النفط بالنسبة للمشترين الذين يستخدمون عملات أخرى، مما قد يضغط على الطلب والأسعار. إلا أن العلاقة ليست ثابتة، ويمكن أن يرتفع النفط والدولار معاً في بعض الظروف، خصوصاً عند حدوث اضطرابات كبيرة في الإمدادات.",
  },
  {
    question:
      "كيف يمكن متابعة توقعات النفط وأخبار المخزونات؟",

    answer:
      "يمكن متابعة التقارير الشهرية لإدارة معلومات الطاقة الأمريكية ووكالة الطاقة الدولية، والبيانات الأسبوعية للمخزونات الأمريكية، واجتماعات أوبك+، بالإضافة إلى بيانات التضخم وأسعار الفائدة والنمو الاقتصادي من خلال التقويم الاقتصادي.",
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
    "توقعات النفط 2027",
    "خام برنت",
    "خام غرب تكساس",
    "أوبك بلس",
    "أسواق الطاقة",
    "الاقتصاد العالمي",
    "تداول النفط",
  ],

  keywords: [
    "توقعات أسعار النفط 2027",
    "توقعات النفط 2027",
    "توقعات سعر النفط 2027",
    "توقعات أسعار البترول 2027",
    "توقعات سعر خام برنت",
    "توقعات النفط الأمريكي",
    "توقعات خام غرب تكساس",
    "توقعات أسعار النفط الخام",
    "سعر برميل النفط 2027",
    "هل سيرتفع النفط في 2027",
    "هل سينخفض النفط في 2027",
    "مستقبل أسعار النفط",
    "توقعات أسعار الطاقة 2027",
    "أسعار خام برنت 2027",
    "أسعار خام WTI 2027",
    "توقعات أوبك 2027",
    "الطلب العالمي على النفط",
    "المعروض العالمي من النفط",
    "مخزونات النفط الأمريكية",
    "تأثير النفط على الاقتصاد السعودي",
    "تداول النفط الخام",
    "Oil Price Forecast 2027",
    "Brent Oil Forecast 2027",
    "WTI Oil Forecast 2027",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Crude Oil",
    },
    {
      "@type": "Thing",
      name: "Brent Crude Oil",
    },
    {
      "@type": "Thing",
      name: "West Texas Intermediate",
    },
    {
      "@type": "Organization",
      name: "U.S. Energy Information Administration",
      url: "https://www.eia.gov/",
    },
    {
      "@type": "Organization",
      name: "International Energy Agency",
      url: "https://www.iea.org/",
    },
    {
      "@type": "Organization",
      name: "OPEC",
      url: "https://www.opec.org/",
    },
    {
      "@type": "Thing",
      name: "Global Oil Supply and Demand",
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
    id: "oil-outlook",
    label: "ملخص توقعات أسعار النفط 2027",
  },
  {
    id: "oil-market-2026",
    label: "وضع سوق النفط مع نهاية 2026",
  },
  {
    id: "institutional-forecasts",
    label: "توقعات البنوك والمؤسسات المالية",
  },
  {
    id: "quarterly-forecast",
    label: "توقعات برنت وغرب تكساس لكل ربع",
  },
  {
    id: "oil-brokers",
    label: "شركات تداول النفط",
  },
  {
    id: "supply-demand",
    label: "العرض والطلب والمخزونات العالمية",
  },
  {
    id: "brent-vs-wti",
    label: "الفرق بين خام برنت وغرب تكساس",
  },
  {
    id: "opec-outlook",
    label: "تأثير قرارات أوبك+ على النفط",
  },
  {
    id: "oil-scenarios",
    label: "السيناريوهات المحتملة لأسعار النفط",
  },
  {
    id: "oil-price-drivers",
    label: "أهم العوامل المؤثرة على أسعار النفط",
  },
  {
    id: "arab-economies",
    label: "تأثير النفط على الاقتصادات العربية",
  },
  {
    id: "oil-market-monitor",
    label: "متابعة أخبار النفط ومقارنة الشركات",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "conclusion",
    label: "الخلاصة",
  },
  {
    id: "sources",
    label: "المصادر والمراجع",
  },
];

/* =========================================================
   SHARED LOCAL UI HELPERS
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
      className="font-bold !text-[#176ac8] !no-underline transition hover:!underline"
    >
      {children}
    </Link>
  );
}

function ExternalSource({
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
      className="inline-flex items-center gap-1 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink
        size={12}
        className="shrink-0"
      />
    </a>
  );
}

function SourceCaption({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mt-3 flex items-start gap-2 text-[10px] !leading-5 text-slate-500 sm:text-[12px]">

      <Info
        size={15}
        className="mt-0.5 shrink-0 text-[#176ac8]"
      />

      <div className="min-w-0 flex-1">
        {children}
      </div>

    </div>
  );
}

function Value({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={`inline-block whitespace-nowrap font-black tabular-nums ${className}`}
    >
      {children}
    </span>
  );
}

function CountryFlag({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={`علم ${name}`}
      width={32}
      height={22}
      loading="lazy"
      className="!m-0 !inline-block !h-[18px] !w-[26px] !max-w-none shrink-0 !rounded-[3px] object-contain sm:!h-[23px] sm:!w-[34px]"
    />
  );
}

/* =========================================================
   SECTION 1 — OIL OUTLOOK SUMMARY
========================================================= */

function OilOutlookSummary() {
  const cards = [
    {
      title: "خام برنت",

      subtitle:
        "المتوسط المتوقع لعام 2027",

      value: "$85.00",

      change:
        `${BRENT_ANNUAL_CHANGE.toFixed(2)}%`,

      previous: "$96.44",

      icon: Droplets,

      color: "#176ac8",
    },
    {
      title: "خام غرب تكساس",

      subtitle:
        "المتوسط المتوقع لعام 2027",

      value: "$78.85",

      change:
        `${WTI_ANNUAL_CHANGE.toFixed(2)}%`,

      previous: "$87.00",

      icon: Fuel,

      color: "#14876b",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[18px] border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Target
          size={29}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0">

          <div className="text-[17px] font-black !leading-7 !text-white sm:text-[21px]">
            توقعات أسعار النفط الخام 2027
          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            إدارة معلومات الطاقة الأمريكية – ديسمبر 2026
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:gap-4 sm:p-4">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="min-w-0 rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-5"
            >

              <div className="flex items-center gap-2 sm:gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] sm:h-12 sm:w-12">

                  <Icon
                    size={23}
                    style={{
                      color: card.color,
                    }}
                  />

                </div>

                <div className="min-w-0">

                  <div className="text-[12px] font-black leading-5 text-[#102747] sm:text-[17px]">
                    {card.title}
                  </div>

                  <div className="mt-1 text-[9px] leading-4 text-slate-500 sm:text-[11px]">
                    {card.subtitle}
                  </div>

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-5 text-center text-[29px] font-black !leading-none tabular-nums sm:text-[43px]"
                style={{
                  color: card.color,
                }}
              >
                {card.value}
              </div>

              <div className="mt-2 text-center text-[10px] text-slate-500 sm:text-[12px]">
                دولار أمريكي للبرميل
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 rounded-lg bg-red-50 px-2 py-2.5 text-[#b94c4c]">

                <TrendingDown
                  size={17}
                  className="shrink-0"
                />

                <Value className="text-[13px] sm:text-[17px]">
                  {card.change}
                </Value>

                <span className="text-[9px] sm:text-[11px]">
                  مقارنة بعام 2026
                </span>

              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-1 border-t border-[#dce6ef] pt-3 text-[10px] text-slate-500 sm:text-[12px]">

                <span>
                  متوسط 2026 المقدّر
                </span>

                <Value className="text-[#102747]">
                  {card.previous}
                </Value>

              </div>

            </div>
          );
        })}

      </div>

      <div className="grid grid-cols-1 gap-2 border-t border-[#dce6ef] bg-white p-3 sm:grid-cols-3 sm:p-4">

        {[
          {
            label: "الاتجاه الأساسي",
            value: "تراجع تدريجي",
            icon: TrendingDown,
          },
          {
            label: "العامل الرئيسي",
            value: "تعافي المعروض",
            icon: Factory,
          },
          {
            label: "أبرز المخاطر",
            value: "اضطرابات الإمدادات",
            icon: AlertTriangle,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-lg bg-[#f5f8fc] px-3 py-3"
            >

              <Icon
                size={22}
                className="shrink-0 text-[#176ac8]"
              />

              <div className="min-w-0">

                <div className="text-[10px] text-slate-500">
                  {item.label}
                </div>

                <div className="mt-1 text-[12px] font-black text-[#102747] sm:text-[13px]">
                  {item.value}
                </div>

              </div>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3 sm:px-4">

        <SourceCaption>
          المصدر:{" "}

          <ExternalSource href={RESEARCH.eia}>
            EIA Short-Term Energy Outlook
          </ExternalSource>

          {" "}– 8 ديسمبر 2026، الجدول الثاني.
          النسب محسوبة من المتوسطات السنوية.
        </SourceCaption>

      </div>

    </div>
  );
}

/* =========================================================
   SECTION 2 — ANNUAL OIL PRICE TABLE
========================================================= */

function AnnualPriceTable() {
  return (
    <div className="!my-6">

      <div className="overflow-hidden rounded-xl border border-[#dce6ef]">

        <div className="flex items-center gap-3 bg-[#102747] px-4 py-3.5">

          <BarChart3
            size={24}
            className="shrink-0 text-[#e8bd64]"
          />

          <div>

            <div className="text-[14px] font-black !text-white sm:text-[18px]">
              أسعار النفط السنوية 2025–2027
            </div>

            <div className="mt-1 text-[10px] text-slate-300 sm:text-[11px]">
              الدولار الأمريكي لكل برميل
            </div>

          </div>

        </div>

        <div className="hidden sm:block">

          <table className="!m-0 w-full border-collapse text-center">

            <thead className="bg-[#edf4fc]">

              <tr className="text-[12px] text-[#102747]">

                <th className="px-3 py-3">
                  السنة
                </th>

                <th className="px-3 py-3">
                  خام برنت
                </th>

                <th className="px-3 py-3">
                  خام WTI
                </th>

                <th className="px-3 py-3">
                  نوع البيانات
                </th>

              </tr>

            </thead>

            <tbody>

              {ANNUAL_PRICES.map((item) => (
                <tr
                  key={item.year}
                  className={`border-t border-[#dce6ef] ${
                    item.year === "2027"
                      ? "bg-[#edf4fc]"
                      : "bg-white"
                  }`}
                >

                  <td className="px-3 py-4 text-[14px] font-black text-[#102747]">
                    {item.year}
                  </td>

                  <td className="px-3 py-4">

                    <Value className="text-[16px] text-[#176ac8]">
                      ${item.brent.toFixed(2)}
                    </Value>

                  </td>

                  <td className="px-3 py-4">

                    <Value className="text-[16px] text-[#14876b]">
                      ${item.wti.toFixed(2)}
                    </Value>

                  </td>

                  <td className="px-3 py-4 text-[12px] text-slate-600">
                    {item.type}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

        <div className="grid gap-2 bg-[#f5f8fc] p-3 sm:hidden">

          {ANNUAL_PRICES.map((item) => (
            <div
              key={item.year}
              className="rounded-lg border border-[#dce6ef] bg-white p-3"
            >

              <div className="flex items-center justify-between border-b border-[#dce6ef] pb-2">

                <span className="font-black text-[#102747]">
                  {item.year}
                </span>

                <span className="text-[10px] text-slate-500">
                  {item.type}
                </span>

              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-center">

                <div>

                  <div className="text-[11px] text-slate-500">
                    خام برنت
                  </div>

                  <Value className="mt-1 text-[20px] text-[#176ac8]">
                    ${item.brent.toFixed(2)}
                  </Value>

                </div>

                <div>

                  <div className="text-[11px] text-slate-500">
                    خام WTI
                  </div>

                  <Value className="mt-1 text-[20px] text-[#14876b]">
                    ${item.wti.toFixed(2)}
                  </Value>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

      <SourceCaption>
        المصدر:{" "}

        <ExternalSource href={RESEARCH.eia}>
          تقرير EIA – ديسمبر 2026
        </ExternalSource>

        . بيانات 2025 تاريخية، ومتوسط 2026
        يتضمن تقديرات، وجميع أرقام 2027 توقعات.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   MARKET SNAPSHOT — DECEMBER 9, 2026
========================================================= */

function MarketSnapshot() {
  return (
    <div className="!my-6 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:p-5">

      <div className="mb-4 flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102747]">

          <Activity
            size={24}
            className="text-[#e8bd64]"
          />

        </div>

        <div>

          <div className="text-[15px] font-black text-[#102747] sm:text-[18px]">
            لقطة من سوق النفط
          </div>

          <div className="mt-1 text-[11px] text-slate-500">
            تسوية العقود الآجلة – 9 ديسمبر 2026
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3">

        {[
          {
            name: "Brent",
            title: "خام برنت",
            price: "$89.70",
            change: "-1.16%",
          },
          {
            name: "WTI",
            title: "خام غرب تكساس",
            price: "$82.01",
            change: "-0.34%",
          },
        ].map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center sm:p-4"
          >

            <div
              dir="ltr"
              className="text-[11px] font-bold text-slate-400"
            >
              {item.name}
            </div>

            <div className="mt-1 text-[12px] font-bold text-[#102747] sm:text-[14px]">
              {item.title}
            </div>

            <Value className="mt-3 text-[26px] text-[#102747] sm:text-[34px]">
              {item.price}
            </Value>

            <div className="mt-2 flex items-center justify-center gap-2 text-[#b94c4c]">

              <TrendingDown size={16} />

              <Value className="text-[13px]">
                {item.change}
              </Value>

            </div>

          </div>
        ))}

      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">

        {[
          {
            label: "مخزونات الخام",
            value: "+2.4",
          },
          {
            label: "مخزونات البنزين",
            value: "+4.4",
          },
          {
            label: "مخزونات المقطرات",
            value: "+5.9",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-2 rounded-lg border border-[#dce6ef] bg-white p-3 sm:flex-col sm:items-center"
          >

            <span className="text-[11px] font-bold text-slate-600">
              {item.label}
            </span>

            <div className="text-left sm:text-center">

              <Value className="text-[19px] text-[#176ac8]">
                {item.value}
              </Value>

              <div className="text-[9px] text-slate-500">
                مليون برميل
              </div>

            </div>

          </div>
        ))}

      </div>

      <SourceCaption>
        المصدر:{" "}

        <ExternalSource href={RESEARCH.reuters}>
          Reuters، 9 ديسمبر 2026
        </ExternalSource>

        . المخزونات للأسبوع المنتهي في
        4 ديسمبر. الأسعار المعروضة تاريخية
        وليست أسعاراً لحظية أو أسعاراً فورية.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   SECTION 3 — INSTITUTIONAL FORECASTS
========================================================= */

function InstitutionalForecasts() {
  return (
    <div className="!my-6 space-y-3">

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <div className="flex items-center gap-3 bg-[#edf4fc] px-4 py-4">

          <Landmark
            size={28}
            className="shrink-0 text-[#176ac8]"
          />

          <div>

            <div className="text-[15px] font-black text-[#102747] sm:text-[18px]">
              إدارة معلومات الطاقة الأمريكية
            </div>

            <div
              dir="ltr"
              className="mt-1 text-right text-[10px] text-slate-500 sm:text-[12px]"
            >
              EIA — December 2026
            </div>

          </div>

        </div>

        <div className="grid grid-cols-2 divide-x divide-x-reverse divide-[#dce6ef] px-3 py-5 text-center">

          <div>

            <div className="text-[11px] text-slate-500">
              متوسط برنت 2027
            </div>

            <Value className="mt-2 text-[28px] text-[#176ac8] sm:text-[36px]">
              $85.00
            </Value>

          </div>

          <div>

            <div className="text-[11px] text-slate-500">
              متوسط WTI 2027
            </div>

            <Value className="mt-2 text-[28px] text-[#14876b] sm:text-[36px]">
              $78.85
            </Value>

          </div>

        </div>

        <div className="border-t border-[#dce6ef] px-4 py-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
          يستند السيناريو الأساسي إلى تحسن
          تدفقات النفط وتراكم المخزونات
          تدريجياً خلال عام 2027.

          <div className="mt-2">

            <ExternalSource href={RESEARCH.eia}>
              التقرير الرسمي
            </ExternalSource>

          </div>

        </div>

      </div>

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

          <Building2
            size={28}
            className="shrink-0 text-[#e8bd64]"
          />

          <div>

            <div
              dir="ltr"
              className="text-right text-[17px] font-black !text-white sm:text-[21px]"
            >
              Goldman Sachs
            </div>

            <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
              توقعات نوفمبر 2026
            </div>

          </div>

        </div>

        <div className="grid grid-cols-2 divide-x divide-x-reverse divide-[#dce6ef] px-3 py-5 text-center">

          <div>

            <div className="text-[11px] text-slate-500">
              متوسط برنت 2027
            </div>

            <Value className="mt-2 text-[28px] text-[#176ac8] sm:text-[36px]">
              $88
            </Value>

          </div>

          <div>

            <div className="text-[11px] text-slate-500">
              متوسط WTI 2027
            </div>

            <Value className="mt-2 text-[28px] text-[#14876b] sm:text-[36px]">
              $78
            </Value>

          </div>

        </div>

        <div className="mx-3 mb-3 flex items-center justify-between gap-3 rounded-lg bg-[#f5f8fc] px-3 py-3">

          <span className="text-[11px] font-bold text-[#102747] sm:text-[13px]">
            برنت بحلول أوائل ديسمبر 2027
          </span>

          <Value className="text-[23px] text-[#176ac8]">
            $78
          </Value>

        </div>

        <div className="border-t border-[#dce6ef] px-4 py-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

          يتوقع البنك تراجع أسعار النفط مع
          تكيف الإمدادات وعودة الفائض، بشرط
          عدم حدوث تصعيد جديد يؤدي إلى
          خسائر كبيرة وطويلة الأمد في
          البنية التحتية النفطية.

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">

            <ExternalSource href={RESEARCH.goldman}>
              تقرير Goldman Sachs
            </ExternalSource>

            <ExternalSource href={RESEARCH.goldmanWTI}>
              توقعات خام WTI
            </ExternalSource>

          </div>

        </div>

      </div>

      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

          <ChartLine
            size={28}
            className="shrink-0 text-[#e8bd64]"
          />

          <div>

            <div
              dir="ltr"
              className="text-right text-[17px] font-black !text-white sm:text-[21px]"
            >
              Morgan Stanley
            </div>

            <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
              تحديث توقعات 8–9 ديسمبر 2026
            </div>

          </div>

        </div>

        <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:grid-cols-4">

          {QUARTERLY_PRICES.map((item) => (
            <div
              key={item.quarter}
              className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
            >

              <div className="text-[10px] font-bold text-slate-500">
                {item.label}
              </div>

              <Value className="mt-2 text-[26px] text-[#176ac8]">
                ${item.morgan}
              </Value>

              <div className="mt-1 text-[10px] text-slate-500">
                خام برنت
              </div>

            </div>
          ))}

        </div>

        <div className="border-t border-[#dce6ef] px-4 py-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">

          خفّض البنك توقعات خام برنت المؤرخ
          للربع الأول من 100 إلى 95 دولاراً،
          مع توقع انخفاض تدريجي إلى 75 دولاراً
          خلال الربع الرابع.

          <div className="mt-2">

            <ExternalSource href={RESEARCH.morganQuarterly}>
              التوقعات المنشورة عبر Bloomberg
            </ExternalSource>

          </div>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   CHART 1 — QUARTERLY BRENT AND WTI FORECAST
========================================================= */

function QuarterlyForecastChart() {
  const width = 640;
  const height = 330;

  const plot = {
    left: 58,
    right: 610,
    top: 28,
    bottom: 278,
  };

  const minimum = 60;
  const maximum = 100;

  const x = (index: number) =>
    plot.left +
    (
      (plot.right - plot.left) /
      (QUARTERLY_PRICES.length - 1)
    ) * index;

  const y = (value: number) =>
    plot.bottom -
    (
      (value - minimum) /
      (maximum - minimum)
    ) *
    (plot.bottom - plot.top);

  const brentPoints =
    QUARTERLY_PRICES.map(
      (item, index) =>
        `${x(index)},${y(item.brent)}`
    ).join(" ");

  const wtiPoints =
    QUARTERLY_PRICES.map(
      (item, index) =>
        `${x(index)},${y(item.wti)}`
    ).join(" ");

  const ticks = [60, 70, 80, 90, 100];

  return (
    <div className="!my-6 rounded-[17px] border border-[#dce6ef] bg-white p-3 sm:p-5">

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">

          <ChartLine
            size={25}
            className="text-[#176ac8]"
          />

        </div>

        <div>

          <div className="text-[15px] font-black text-[#102747] sm:text-[19px]">
            المسار المتوقع لأسعار النفط في 2027
          </div>

          <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
            متوسط الأسعار الفصلية بالدولار للبرميل
          </div>

        </div>

      </div>

      <div className="my-4 flex flex-wrap items-center justify-center gap-4 text-[11px] font-bold sm:text-[13px]">

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-6 rounded-full bg-[#176ac8]" />

          <span>
            خام برنت
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-6 rounded-full bg-[#14876b]" />

          <span>
            خام غرب تكساس
          </span>

        </div>

      </div>

      <div
        dir="ltr"
        className="w-full overflow-hidden"
      >

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="رسم بياني لتوقعات أسعار خام برنت وغرب تكساس خلال الأرباع الأربعة لعام 2027"
          className="block h-auto w-full"
        >

          <defs>

            <linearGradient
              id="oilBrentGradient2027"
              x1="0"
              x2="0"
              y1="0"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#176ac8"
                stopOpacity="0.12"
              />

              <stop
                offset="100%"
                stopColor="#176ac8"
                stopOpacity="0"
              />

            </linearGradient>

          </defs>

          {ticks.map((tick) => (
            <g key={tick}>

              <line
                x1={plot.left}
                y1={y(tick)}
                x2={plot.right}
                y2={y(tick)}
                stroke="#dce6ef"
                strokeDasharray="5 5"
              />

              <text
                x={plot.left - 10}
                y={y(tick) + 5}
                textAnchor="end"
                fontSize="15"
                fill="#64748b"
              >
                ${tick}
              </text>

            </g>
          ))}

          {QUARTERLY_PRICES.map(
            (item, index) => (
              <g key={item.quarter}>

                <line
                  x1={x(index)}
                  y1={plot.top}
                  x2={x(index)}
                  y2={plot.bottom}
                  stroke="#edf2f7"
                />

                <text
                  x={x(index)}
                  y={plot.bottom + 30}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#102747"
                >
                  {item.quarter}
                </text>

              </g>
            )
          )}

          <polygon
            points={`
              ${plot.left},${plot.bottom}
              ${brentPoints}
              ${plot.right},${plot.bottom}
            `}
            fill="url(#oilBrentGradient2027)"
          />

          <polyline
            points={brentPoints}
            fill="none"
            stroke="#176ac8"
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <polyline
            points={wtiPoints}
            fill="none"
            stroke="#14876b"
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {QUARTERLY_PRICES.map(
            (item, index) => {
              const anchor =
                index === 0
                  ? "start"
                  : index === 3
                    ? "end"
                    : "middle";

              return (
                <g key={item.quarter}>

                  <circle
                    cx={x(index)}
                    cy={y(item.brent)}
                    r="5.5"
                    fill="#176ac8"
                    stroke="white"
                    strokeWidth="2"
                  />

                  <text
                    x={x(index)}
                    y={y(item.brent) - 14}
                    textAnchor={anchor}
                    fontSize="15"
                    fontWeight="800"
                    fill="#176ac8"
                  >
                    ${item.brent.toFixed(2)}
                  </text>

                  <circle
                    cx={x(index)}
                    cy={y(item.wti)}
                    r="5.5"
                    fill="#14876b"
                    stroke="white"
                    strokeWidth="2"
                  />

                  <text
                    x={x(index)}
                    y={y(item.wti) + 23}
                    textAnchor={anchor}
                    fontSize="15"
                    fontWeight="800"
                    fill="#14876b"
                  >
                    ${item.wti.toFixed(2)}
                  </text>

                </g>
              );
            }
          )}

          <line
            x1={plot.left}
            y1={plot.bottom}
            x2={plot.right}
            y2={plot.bottom}
            stroke="#94a3b8"
          />

        </svg>

      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">

        <div className="rounded-lg bg-[#edf4fc] p-3 text-center">

          <div className="text-[10px] font-bold text-slate-600 sm:text-[12px]">
            تغير برنت بين الربعين الأول والرابع
          </div>

          <Value className="mt-2 text-[23px] text-[#176ac8] sm:text-[28px]">
            {BRENT_QUARTERLY_CHANGE.toFixed(2)}%
          </Value>

        </div>

        <div className="rounded-lg bg-[#edf8f4] p-3 text-center">

          <div className="text-[10px] font-bold text-slate-600 sm:text-[12px]">
            تغير WTI بين الربعين الأول والرابع
          </div>

          <Value className="mt-2 text-[23px] text-[#14876b] sm:text-[28px]">
            {WTI_QUARTERLY_CHANGE.toFixed(2)}%
          </Value>

        </div>

      </div>

      <SourceCaption>
        المصدر:{" "}

        <ExternalSource href={RESEARCH.eia}>
          EIA – ديسمبر 2026
        </ExternalSource>

        . تمثل القيم متوسطات فصلية متوقعة
        وليست أسعار إغلاق في نهاية كل ربع.
        يبدأ المحور الرأسي من 60 دولاراً
        لإظهار الفروق بين التوقعات.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   QUARTERLY FORECAST TABLE
========================================================= */

function QuarterlyForecastTable() {
  return (
    <div className="!my-5">

      <div className="overflow-hidden rounded-xl border border-[#dce6ef]">

        <div className="hidden sm:block">

          <table className="!m-0 w-full border-collapse text-center">

            <thead className="bg-[#102747] text-white">

              <tr>

                <th className="px-3 py-4 text-[12px] !text-white">
                  الفترة
                </th>

                <th className="px-3 py-4 text-[12px] !text-white">
                  برنت – EIA
                </th>

                <th className="px-3 py-4 text-[12px] !text-white">
                  WTI – EIA
                </th>

                <th className="px-3 py-4 text-[12px] !text-white">
                  برنت – Morgan Stanley
                </th>

              </tr>

            </thead>

            <tbody>

              {QUARTERLY_PRICES.map(
                (item, index) => (
                  <tr
                    key={item.quarter}
                    className={`border-b border-[#dce6ef] ${
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-[#f5f8fc]"
                    }`}
                  >

                    <td className="px-3 py-4">

                      <div className="text-[13px] font-black text-[#102747]">
                        {item.label}
                      </div>

                      <div className="mt-1 text-[10px] text-slate-500">
                        {item.period}
                      </div>

                    </td>

                    <td className="px-3 py-4">

                      <Value className="text-[16px] text-[#176ac8]">
                        ${item.brent.toFixed(2)}
                      </Value>

                    </td>

                    <td className="px-3 py-4">

                      <Value className="text-[16px] text-[#14876b]">
                        ${item.wti.toFixed(2)}
                      </Value>

                    </td>

                    <td className="px-3 py-4">

                      <Value className="text-[16px] text-[#102747]">
                        ${item.morgan}
                      </Value>

                    </td>

                  </tr>
                )
              )}

              <tr className="bg-[#edf4fc]">

                <td className="px-3 py-4 text-[13px] font-black text-[#102747]">
                  المتوسط السنوي
                </td>

                <td className="px-3 py-4">

                  <Value className="text-[18px] text-[#176ac8]">
                    $85.00
                  </Value>

                </td>

                <td className="px-3 py-4">

                  <Value className="text-[18px] text-[#14876b]">
                    $78.85
                  </Value>

                </td>

                <td className="px-3 py-4 text-[12px] text-slate-500">
                  —
                </td>

              </tr>

            </tbody>

          </table>

        </div>

        <div className="space-y-3 bg-[#f5f8fc] p-3 sm:hidden">

          {QUARTERLY_PRICES.map((item) => (
            <div
              key={item.quarter}
              className="overflow-hidden rounded-lg border border-[#dce6ef] bg-white"
            >

              <div className="flex items-center justify-between bg-[#edf4fc] px-3 py-2.5">

                <span className="text-[12px] font-black text-[#102747]">
                  {item.label}
                </span>

                <span className="text-[10px] text-slate-500">
                  {item.period}
                </span>

              </div>

              <div className="grid grid-cols-2 gap-2 p-3 text-center">

                <div>

                  <div className="text-[10px] text-slate-500">
                    برنت – EIA
                  </div>

                  <Value className="mt-1 text-[23px] text-[#176ac8]">
                    ${item.brent.toFixed(2)}
                  </Value>

                </div>

                <div>

                  <div className="text-[10px] text-slate-500">
                    WTI – EIA
                  </div>

                  <Value className="mt-1 text-[23px] text-[#14876b]">
                    ${item.wti.toFixed(2)}
                  </Value>

                </div>

              </div>

              <div className="flex items-center justify-between border-t border-[#dce6ef] px-3 py-2.5">

                <span className="text-[11px] font-bold text-slate-600">
                  برنت – Morgan Stanley
                </span>

                <Value className="text-[17px] text-[#102747]">
                  ${item.morgan}
                </Value>

              </div>

            </div>
          ))}

          <div className="rounded-lg border border-blue-200 bg-[#edf4fc] p-3">

            <div className="mb-2 text-center text-[12px] font-black text-[#102747]">
              المتوسط السنوي المتوقع
            </div>

            <div className="grid grid-cols-2 text-center">

              <div>

                <div className="text-[10px] text-slate-500">
                  خام برنت
                </div>

                <Value className="text-[22px] text-[#176ac8]">
                  $85.00
                </Value>

              </div>

              <div>

                <div className="text-[10px] text-slate-500">
                  خام WTI
                </div>

                <Value className="text-[22px] text-[#14876b]">
                  $78.85
                </Value>

              </div>

            </div>

          </div>

        </div>

      </div>

      <SourceCaption>
        المصادر:{" "}

        <ExternalSource href={RESEARCH.eia}>
          EIA
        </ExternalSource>

        {" "}و{" "}

        <ExternalSource href={RESEARCH.morganQuarterly}>
          Morgan Stanley عبر Bloomberg
        </ExternalSource>

        . لم يتم إدراج متوسط سنوي جديد
        للبنك دون توثيقه من التحديث نفسه.
        وقد تختلف تعريفات مؤشرات أسعار
        برنت بين المؤسسات.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   BROKER SHOWCASE
========================================================= */

function BrokerShowcase({
  brokers,
  variant = "oil",
}: {
  brokers: PreparedBroker[];
  variant?: "oil" | "compare";
}) {
  if (!brokers.length) {
    return null;
  }

  return (
    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Droplets
          size={29}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[20px]">

            {variant === "oil"
              ? "شركات تداول النفط والطاقة"
              : "قارن شركات تداول النفط الخام"}

          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">
            تداول برنت وغرب تكساس ومقارنة شروط الحسابات
          </div>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "sm:grid-cols-2"
              : ""
        }`}
      >

        {brokers.map((broker) => (
          <div
            key={broker.slug}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/brokers/${broker.slug}`}
                aria-label={`تقييم شركة ${broker.displayName}`}
                className="!flex h-[70px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline lg:!h-[100px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (
                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.displayName}`}
                    loading="lazy"
                    className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !max-h-none !rounded-none object-contain max-sm:scale-[1.55] sm:!h-[75px] sm:!w-[190px] lg:!h-[90px] lg:!w-[220px]"
                  />
                ) : (
                  <span
                    dir="ltr"
                    className="text-center text-[16px] font-black text-[#102747]"
                  >
                    {broker.displayName}
                  </span>
                )}

              </Link>

              <div className="flex min-h-[65px] w-[87px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                <div
                  dir="ltr"
                  className="flex items-center justify-center gap-1 text-[24px] font-black !leading-none text-[#176ac8]"
                >

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !==
                    "—" && (
                    <span className="text-[16px] text-amber-500">
                      ★
                    </span>
                  )}

                </div>

                <div className="mt-2 text-[9px] font-bold !leading-4 text-slate-500 sm:text-[11px]">
                  تقييم بروكر العرب
                </div>

              </div>

            </div>

            <Link
              href={`/brokers/${broker.slug}`}
              dir="ltr"
              className="mt-3 hidden text-center text-[15px] font-black !text-[#102747] !no-underline transition hover:!text-[#176ac8] sm:block"
            >
              {broker.displayName}
            </Link>

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                "أدوات تداول النفط والطاقة",
                "مراجعة شروط عقود الفروقات",
                variant === "oil"
                  ? "التراخيص والرقابة المالية"
                  : "مقارنة السبريد وتكاليف التداول",
              ].map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-[11px] font-medium !leading-5 text-slate-600 sm:text-[12px]"
                >

                  <CheckCircle2
                    size={15}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {feature}

                </div>
              ))}

            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">

              <Link
                href={`/brokers/${broker.slug}`}
                className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[12px]"
              >

                تقييم الشركة

                <ArrowLeft
                  size={14}
                  className="shrink-0"
                />

              </Link>

              {hasValidReferral(broker) ? (
                <a
                  href={`/go/${broker.slug}?type=real&source=${SLUG}`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`فتح حساب لدى ${broker.displayName}`}
                  className="!flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline hover:bg-[#10735b] sm:text-[12px]"
                >

                  فتح حساب

                  <ExternalLink
                    size={14}
                    className="shrink-0"
                  />

                </a>
              ) : (
                <span className="flex min-h-[42px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500">
                  الرابط غير متاح
                </span>
              )}

            </div>

          </div>
        ))}

      </div>

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          مقارنة الشركات

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          مقارنة الحسابات

          <ArrowLeft
            size={15}
            className="shrink-0"
          />

        </Link>

      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>
          الشركات معروضة دون ترتيب تفضيلي.
          قد يحصل بروكر العرب على مقابل من
          بعض روابط الإحالة التجارية.
          تختلف أدوات النفط وشروط التداول
          حسب الدولة والكيان التنظيمي ونوع الحساب.
          ينطوي تداول عقود الفروقات باستخدام
          الرافعة المالية على مخاطر مالية مرتفعة.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   CHART 2 — GLOBAL SUPPLY AND DEMAND GROWTH
========================================================= */

function GlobalSupplyDemandChart() {
  const bars = [
    {
      label: "نمو المعروض العالمي",
      value: GLOBAL_BALANCE.supplyGrowth,
      color: "#176ac8",
      description:
        "الزيادة السنوية المتوقعة في الإمدادات",
    },
    {
      label: "نمو الطلب العالمي",
      value: GLOBAL_BALANCE.demandGrowth,
      color: "#14876b",
      description:
        "الزيادة السنوية المتوقعة في الاستهلاك",
    },
  ];

  const chartMaximum = 6;

  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <Globe2
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            نمو العرض والطلب العالمي على النفط
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            توقعات عام 2027 مقارنة بعام 2026
          </div>

        </div>

      </div>

      <div className="space-y-6 p-4 sm:p-6">

        {bars.map((item) => (
          <div key={item.label}>

            <div className="flex items-center justify-between gap-3">

              <span className="text-[12px] font-black text-[#102747] sm:text-[15px]">
                {item.label}
              </span>

              <Value
                className="text-[23px] text-[#102747] sm:text-[30px]"
              >
                +{item.value.toFixed(1)}
              </Value>

            </div>

            <div className="mt-2 h-8 overflow-hidden rounded-lg bg-[#edf2f7] sm:h-11">

              <div
                className="flex h-full items-center justify-end rounded-lg px-2.5"
                style={{
                  width:
                    `${(item.value / chartMaximum) * 100}%`,
                  backgroundColor:
                    item.color,
                }}
              >

                <span
                  dir="ltr"
                  className="text-[12px] font-black !text-white sm:text-[15px]"
                >
                  +{item.value.toFixed(1)}
                </span>

              </div>

            </div>

            <div className="mt-2 text-[10px] text-slate-500 sm:text-[12px]">
              {item.description}
            </div>

          </div>
        ))}

        <div
          dir="rtl"
          className="flex justify-between border-t border-[#dce6ef] pt-2 text-[10px] text-slate-500"
        >

          {[0, 1, 2, 3, 4, 5, 6].map(
            (tick) => (
              <span key={tick}>
                {tick}
              </span>
            )
          )}

        </div>

        <div className="text-center text-[11px] text-slate-500">
          مليون برميل يومياً
        </div>

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-3 text-center">

            <Factory
              size={24}
              className="mx-auto text-[#176ac8]"
            />

            <div className="mt-2 text-[11px] font-bold text-[#102747]">
              إجمالي المعروض
            </div>

            <Value className="mt-2 text-[29px] text-[#176ac8] sm:text-[38px]">
              106.9
            </Value>

            <div className="mt-1 text-[10px] text-slate-500">
              مليون برميل يومياً
            </div>

          </div>

          <div className="rounded-xl border border-emerald-100 bg-[#edf8f4] p-3 text-center">

            <Fuel
              size={24}
              className="mx-auto text-[#14876b]"
            />

            <div className="mt-2 text-[11px] font-bold text-[#102747]">
              إجمالي الطلب
            </div>

            <Value className="mt-2 text-[29px] text-[#14876b] sm:text-[38px]">
              104.4
            </Value>

            <div className="mt-1 text-[10px] text-slate-500">
              مليون برميل يومياً
            </div>

          </div>

        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4">

          <div className="flex items-center gap-3">

            <Scale
              size={27}
              className="shrink-0 text-[#176ac8]"
            />

            <div>

              <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                فائض المعروض المتوقع
              </div>

              <div className="mt-1 text-[10px] text-slate-500">
                المعروض ناقص الطلب
              </div>

            </div>

          </div>

          <div className="text-left">

            <Value className="text-[27px] text-[#176ac8] sm:text-[35px]">
              +2.5
            </Value>

            <div className="text-[10px] text-slate-500">
              مليون برميل يومياً
            </div>

          </div>

        </div>

        <SourceCaption>
          المصدر:{" "}

          <ExternalSource href={RESEARCH.iea}>
            وكالة الطاقة الدولية – 11 ديسمبر 2026
          </ExternalSource>

          . الفائض يمثل الفرق بين إجمالي
          العرض والطلب المتوقع، وليس الفرق
          بين معدلي نمو العرض والطلب.
        </SourceCaption>

      </div>

    </div>
  );
}

/* =========================================================
   IEA SURPLUS FORECAST REVISION
========================================================= */

function SurplusRevision() {
  return (
    <div className="!my-6 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 sm:p-5">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

          <TrendingDown
            size={25}
            className="text-[#176ac8]"
          />

        </div>

        <div>

          <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
            لماذا تغيرت توقعات فائض النفط؟
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            مراجعة وكالة الطاقة الدولية
          </div>

        </div>

      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">

        <div className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center">

          <div className="text-[10px] font-bold text-slate-500">
            نوفمبر 2026
          </div>

          <Value className="mt-2 text-[29px] text-[#102747] sm:text-[38px]">
            3.8
          </Value>

          <div className="text-[9px] text-slate-500">
            مليون برميل يومياً
          </div>

        </div>

        <ArrowLeft
          size={23}
          className="text-[#176ac8]"
        />

        <div className="rounded-lg border border-blue-200 bg-[#edf4fc] p-3 text-center">

          <div className="text-[10px] font-bold text-slate-500">
            ديسمبر 2026
          </div>

          <Value className="mt-2 text-[29px] text-[#176ac8] sm:text-[38px]">
            2.5
          </Value>

          <div className="text-[9px] text-slate-500">
            مليون برميل يومياً
          </div>

        </div>

      </div>

      <div className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-3 text-[#176ac8]">

        <TrendingDown size={21} />

        <Value className="text-[23px]">
          {SURPLUS_REVISION.toFixed(1)}%
        </Value>

        <span className="text-[11px] font-bold sm:text-[13px]">
          انخفاض تقدير الفائض
        </span>

      </div>

      <SourceCaption>
        المصدر:{" "}

        <ExternalSource href={RESEARCH.reutersIEA}>
          Reuters – 11 ديسمبر 2026
        </ExternalSource>

        {" "}استناداً إلى بيانات وكالة الطاقة
        الدولية. النسبة محسوبة من التقديرين.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   SECTION 7 — BRENT VS WTI COMPARISON
========================================================= */

const OIL_COMPARISON = [
  {
    label: "الاسم الكامل",
    brent: "Brent Crude Oil",
    wti: "West Texas Intermediate",
  },
  {
    label: "السوق المرجعية",
    brent: "النفط المتداول دولياً",
    wti: "سوق النفط الأمريكي",
  },
  {
    label: "المنشأ المرجعي",
    brent: "بحر الشمال",
    wti: "الولايات المتحدة",
  },
  {
    label: "البورصة الرئيسية",
    brent: "ICE Futures Europe",
    wti: "NYMEX / CME Group",
  },
  {
    label: "الخصائص",
    brent: "خام خفيف منخفض الكبريت",
    wti: "خام خفيف منخفض الكبريت",
  },
  {
    label: "الرموز الشائعة لدى الوسطاء",
    brent: "UKOIL / XBRUSD",
    wti: "USOIL / XTIUSD",
  },
  {
    label: "أهم المؤثرات الإقليمية",
    brent: "الشحن البحري والإمدادات الدولية",
    wti: "الإنتاج الأمريكي والمخزونات والنقل",
  },
  {
    label: "متوسط السعر المتوقع 2027",
    brent: "$85.00",
    wti: "$78.85",
  },
];

function BrentWTIComparison() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="grid grid-cols-2">

        <div className="bg-[#176ac8] p-4 text-center">

          <Droplets
            size={29}
            className="mx-auto text-white"
          />

          <div className="mt-2 text-[16px] font-black !text-white sm:text-[20px]">
            خام برنت
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[11px] text-blue-100"
          >
            Brent Crude
          </div>

        </div>

        <div className="bg-[#14876b] p-4 text-center">

          <Fuel
            size={29}
            className="mx-auto text-white"
          />

          <div className="mt-2 text-[16px] font-black !text-white sm:text-[20px]">
            خام غرب تكساس
          </div>

          <div
            dir="ltr"
            className="mt-1 text-[11px] text-emerald-100"
          >
            WTI Crude
          </div>

        </div>

      </div>

      {OIL_COMPARISON.map((item, index) => (
        <div
          key={item.label}
          className={`border-t border-[#dce6ef] ${
            index % 2 === 0
              ? "bg-white"
              : "bg-[#f5f8fc]"
          }`}
        >

          <div className="px-3 pb-1 pt-3 text-center text-[10px] font-black text-slate-500 sm:text-[12px]">
            {item.label}
          </div>

          <div className="grid grid-cols-2 divide-x divide-x-reverse divide-[#dce6ef] pb-3">

            <div
              dir="auto"
              className="min-w-0 break-words px-3 py-2 text-center text-[11px] font-bold leading-6 text-[#176ac8] sm:text-[14px]"
            >
              {item.brent}
            </div>

            <div
              dir="auto"
              className="min-w-0 break-words px-3 py-2 text-center text-[11px] font-bold leading-6 text-[#14876b] sm:text-[14px]"
            >
              {item.wti}
            </div>

          </div>

        </div>
      ))}

      <div className="border-t border-[#dce6ef] bg-white px-3 pb-3">

        <SourceCaption>
          توقعات الأسعار من تقرير EIA
          لديسمبر 2026. رموز أدوات التداول
          تختلف بحسب الوسيط والمنصة.
          وقد تختلف مواصفات العقود التي
          تتبع السعر الفوري أو العقود الآجلة.
        </SourceCaption>

      </div>

    </div>
  );
}

/* =========================================================
   CHART 3 — BRENT WTI SPREAD
========================================================= */

function BrentWTISpreadChart() {
  const values =
    QUARTERLY_PRICES.map((item) => ({
      quarter: item.quarter,
      label: item.label,
      spread:
        Number(
          (item.brent - item.wti).toFixed(2)
        ),
    }));

  const width = 640;
  const height = 290;

  const plot = {
    left: 50,
    right: 610,
    top: 25,
    bottom: 235,
  };

  const maximum = 8;

  const step =
    (plot.right - plot.left) /
    values.length;

  const barWidth = 72;

  const y = (value: number) =>
    plot.bottom -
    (value / maximum) *
    (plot.bottom - plot.top);

  const annualSpread =
    (85 - 78.85).toFixed(2);

  return (
    <div className="!my-6 rounded-[17px] border border-[#dce6ef] bg-white p-3 sm:p-5">

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc]">

          <ArrowLeftRight
            size={24}
            className="text-[#176ac8]"
          />

        </div>

        <div>

          <div className="text-[15px] font-black text-[#102747] sm:text-[19px]">
            الفارق السعري بين برنت وWTI
          </div>

          <div className="mt-1 text-[10px] text-slate-500 sm:text-[12px]">
            Brent–WTI Spread — 2027
          </div>

        </div>

      </div>

      <div
        dir="ltr"
        className="mt-4 w-full"
      >

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="رسم بياني للفارق المتوقع بين سعر خام برنت وسعر خام غرب تكساس لعام 2027"
          className="block h-auto w-full"
        >

          {[0, 2, 4, 6, 8].map(
            (tick) => (
              <g key={tick}>

                <line
                  x1={plot.left}
                  y1={y(tick)}
                  x2={plot.right}
                  y2={y(tick)}
                  stroke="#dce6ef"
                  strokeDasharray="5 5"
                />

                <text
                  x={plot.left - 10}
                  y={y(tick) + 5}
                  textAnchor="end"
                  fontSize="15"
                  fill="#64748b"
                >
                  ${tick}
                </text>

              </g>
            )
          )}

          {values.map((item, index) => {
            const center =
              plot.left +
              step * index +
              step / 2;

            return (
              <g key={item.quarter}>

                <rect
                  x={center - barWidth / 2}
                  y={y(item.spread)}
                  width={barWidth}
                  height={
                    plot.bottom -
                    y(item.spread)
                  }
                  rx="7"
                  fill={
                    index === 0
                      ? "#102747"
                      : "#176ac8"
                  }
                />

                <text
                  x={center}
                  y={y(item.spread) - 12}
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="800"
                  fill="#102747"
                >
                  ${item.spread.toFixed(2)}
                </text>

                <text
                  x={center}
                  y={plot.bottom + 27}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#102747"
                >
                  {item.quarter}
                </text>

              </g>
            );
          })}

        </svg>

      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl bg-[#edf4fc] p-4">

        <div>

          <div className="text-[12px] font-black text-[#102747] sm:text-[15px]">
            الفارق بين المتوسطين السنويين
          </div>

          <div className="mt-1 text-[10px] text-slate-500">
            برنت ناقص غرب تكساس
          </div>

        </div>

        <div className="text-left">

          <Value className="text-[29px] text-[#176ac8] sm:text-[36px]">
            ${annualSpread}
          </Value>

          <div className="text-[10px] text-slate-500">
            للبرميل
          </div>

        </div>

      </div>

      <SourceCaption>
        حسابات بروكر العرب استناداً إلى{" "}

        <ExternalSource href={RESEARCH.eia}>
          توقعات EIA – ديسمبر 2026
        </ExternalSource>

        . الفارق محسوب من المتوسطات
        المتوقعة للخامين، ولا يمثل تكلفة
        تنفيذ صفقة أو سبريد الوسيط.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   SECTION 8 — OPEC+ OUTLOOK
========================================================= */

function OpecOutlookCards() {
  const items = [
    {
      icon: CalendarDays,

      title:
        "29 نوفمبر 2026",

      subtitle:
        "الاجتماع الوزاري الثاني والأربعون",

      description:
        "تأكيد استمرار التنسيق بين الدول المشاركة ومراقبة تطورات السوق العالمية.",
    },
    {
      icon: Factory,

      title:
        "الطاقة الإنتاجية المستدامة",

      subtitle:
        "مرجع مستويات الإنتاج لعام 2027",

      description:
        "اعتماد تقييمات الطاقة الإنتاجية المستدامة مرجعاً لتحديد خطوط الأساس الإنتاجية، مع استمرار بعض المشاورات.",
    },
    {
      icon: Activity,

      title:
        "مراجعة كل شهرين",

      subtitle:
        "لجنة المراقبة الوزارية المشتركة",

      description:
        "متابعة أوضاع السوق والإنتاج وإمكانية عقد اجتماعات إضافية عند الحاجة.",
    },
    {
      icon: CalendarDays,

      title:
        "6 يونيو 2027",

      subtitle:
        "الاجتماع الوزاري الثالث والأربعون",

      description:
        "الموعد المعلن للاجتماع المقبل لاتخاذ قرارات الفترة اللاحقة، مع إمكانية اتخاذ القرار في وقت أبكر إذا سمحت الظروف.",
    },
  ];

  return (
    <div className="!my-6">

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#102747]">

                  <Icon
                    size={23}
                    className="text-[#e8bd64]"
                  />

                </div>

                <div className="min-w-0">

                  <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                    {item.subtitle}
                  </div>

                </div>

              </div>

              <div className="mt-3 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

            </div>
          );
        })}

      </div>

      <SourceCaption>
        المصدر:{" "}

        <ExternalSource href={RESEARCH.opec}>
          البيان الرسمي لأوبك+ – 29 نوفمبر 2026
        </ExternalSource>

        .
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   OPEC DECISION IMPACT
========================================================= */

function OpecDecisionImpact() {
  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="bg-[#102747] px-4 py-3 text-[14px] font-black !text-white sm:text-[17px]">
        كيف يمكن أن تتفاعل أسعار النفط مع أوبك+؟
      </div>

      {[
        {
          action: "خفض الإنتاج الفعلي",
          impact: "انخفاض المعروض",
          result: "دعم محتمل للأسعار",
          color: "#14876b",
          icon: TrendingUp,
        },
        {
          action: "زيادة الإنتاج الفعلي",
          impact: "ارتفاع المعروض",
          result: "ضغط هبوطي محتمل",
          color: "#b94c4c",
          icon: TrendingDown,
        },
        {
          action: "الإبقاء على المستويات الحالية",
          impact: "استمرار التوازن القائم",
          result: "يعتمد على توقعات السوق",
          color: "#176ac8",
          icon: Activity,
        },
      ].map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.action}
            className="grid grid-cols-1 gap-2 border-t border-[#dce6ef] bg-white p-4 sm:grid-cols-3 sm:items-center"
          >

            <div className="text-[13px] font-black text-[#102747]">
              {item.action}
            </div>

            <div className="text-[12px] text-slate-600">
              {item.impact}
            </div>

            <div
              className="flex items-center gap-2 text-[12px] font-bold"
              style={{
                color: item.color,
              }}
            >

              <Icon
                size={19}
                className="shrink-0"
              />

              {item.result}

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   SECTION 9 — EDITORIAL SCENARIOS
========================================================= */

const OIL_SCENARIOS = [
  {
    id: "bullish",

    title: "السيناريو الصعودي",

    subtitle: "استمرار مخاطر نقص الإمدادات",

    range: "$95–$115+",

    color: "#14876b",

    background: "#edf8f4",

    border: "#c9e6da",

    icon: TrendingUp,

    conditions: [
      "تجدد الاضطرابات الكبيرة في الإنتاج أو الشحن.",
      "تراجع المخزونات بوتيرة تفوق التوقعات.",
      "تخفيضات إنتاج إضافية وفعالة من أوبك+.",
      "انتعاش الطلب العالمي بصورة أقوى من المتوقع.",
    ],

    description:
      "قد تعيد الأسواق تسعير مخاطر نقص الإمدادات، مما يدفع خام برنت إلى مستويات أعلى من السيناريو الأساسي.",
  },
  {
    id: "base",

    title: "السيناريو الأساسي",

    subtitle: "تعافٍ تدريجي للمعروض",

    range: "$75–$95",

    color: "#176ac8",

    background: "#edf4fc",

    border: "#cbdff3",

    icon: Target,

    conditions: [
      "تحسن تدفقات النفط العالمية تدريجياً.",
      "ارتفاع الإنتاج دون انهيار في الطلب.",
      "إعادة بناء المخزونات المستنزفة.",
      "استمرار علاوة مخاطر جيوسياسية محدودة.",
    ],

    description:
      "يتوافق الاتجاه العام لهذا السيناريو مع التراجع التدريجي الذي تشير إليه توقعات المؤسسات خلال عام 2027.",
  },
  {
    id: "bearish",

    title: "السيناريو الهبوطي",

    subtitle: "فائض معروض وضعف الطلب",

    range: "$60–$75",

    color: "#b94c4c",

    background: "#fdf2f2",

    border: "#eed1d1",

    icon: TrendingDown,

    conditions: [
      "عودة الإمدادات بوتيرة أسرع من المتوقع.",
      "تراكم كبير للمخزونات العالمية.",
      "ضعف النمو الاقتصادي والاستهلاك.",
      "عدم استجابة المنتجين لفائض المعروض.",
    ],

    description:
      "قد يتعرض النفط لضغوط إضافية إذا تزامن تحسن الإنتاج مع تباطؤ الطلب وتراجع علاوة المخاطر.",
  },
];

function OilScenarioCards() {
  return (
    <div className="!my-6">

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">

        {OIL_SCENARIOS.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-white"
              style={{
                borderColor: item.border,
              }}
            >

              <div
                className="p-4"
                style={{
                  backgroundColor:
                    item.background,
                }}
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                    <Icon
                      size={24}
                      style={{
                        color: item.color,
                      }}
                    />

                  </div>

                  <div className="min-w-0">

                    <div
                      className="text-[14px] font-black sm:text-[16px]"
                      style={{
                        color: item.color,
                      }}
                    >
                      {item.title}
                    </div>

                    <div className="mt-1 text-[10px] text-slate-500">
                      {item.subtitle}
                    </div>

                  </div>

                </div>

                <div
                  dir="ltr"
                  className="mt-5 text-center text-[31px] font-black tabular-nums sm:text-[36px]"
                  style={{
                    color: item.color,
                  }}
                >
                  {item.range}
                </div>

                <div className="mt-1 text-center text-[10px] text-slate-500">
                  نطاق تحليلي لخام برنت
                </div>

              </div>

              <div className="flex-1 p-4">

                <div className="text-[12px] font-black text-[#102747]">
                  الظروف المحتملة
                </div>

                <div className="mt-3 space-y-3">

                  {item.conditions.map(
                    (condition) => (
                      <div
                        key={condition}
                        className="flex items-start gap-2"
                      >

                        <CheckCircle2
                          size={16}
                          className="mt-1 shrink-0"
                          style={{
                            color: item.color,
                          }}
                        />

                        <span className="text-[11px] leading-6 text-slate-600 sm:text-[12px]">
                          {condition}
                        </span>

                      </div>
                    )
                  )}

                </div>

              </div>

              <div
                className="border-t p-4 text-[11px] leading-6 text-slate-600 sm:text-[12px]"
                style={{
                  borderColor:
                    item.border,

                  backgroundColor:
                    item.background,
                }}
              >
                {item.description}
              </div>

            </div>
          );
        })}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">

        <AlertTriangle
          size={19}
          className="mt-1 shrink-0 text-amber-700"
        />

        <div className="text-[11px] leading-6 text-amber-900 sm:text-[12px]">

          <strong>
            توضيح منهجية السيناريوهات:
          </strong>

          {" "}النطاقات السعرية أعلاه افتراضات
          تحريرية توضيحية لتحليل ظروف مختلفة
          خلال عام 2027، وليست توقعات رقمية
          صادرة عن البنوك أو أهدافاً استثمارية
          أو نطاقات ثقة إحصائية. وقد تتحرك
          الأسعار خارج هذه النطاقات.

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   SECTION 10 — OIL PRICE DRIVERS
========================================================= */

const OIL_DRIVERS = [
  {
    icon: Factory,

    title: "الإنتاج العالمي",

    subtitle:
      "الإمدادات من داخل أوبك+ وخارجها",

    description:
      "زيادة الإنتاج الفعلي قد تؤدي إلى تراكم المخزونات والضغط على الأسعار، بينما يدعم انخفاض الإنتاج الأسعار عندما يظل الطلب مستقراً.",

    priority: "عامل رئيسي",
  },
  {
    icon: Ship,

    title: "المخاطر الجيوسياسية والشحن",

    subtitle:
      "استمرارية صادرات النفط العالمية",

    description:
      "قد تؤدي اضطرابات الشحن أو البنية التحتية للطاقة إلى ارتفاع تكاليف النقل والتأمين وعلاوة المخاطر، حتى قبل ظهور نقص فعلي في الإمدادات.",

    priority: "عامل رئيسي",
  },
  {
    icon: Database,

    title: "مخزونات النفط",

    subtitle:
      "المخزونات التجارية والاستراتيجية",

    description:
      "يعطي ارتفاع المخزونات أو انخفاضها مؤشرات حول توازن السوق، لكن تفسير البيانات يتطلب مراعاة الإنتاج والواردات والصادرات وتشغيل المصافي.",

    priority: "عامل رئيسي",
  },
  {
    icon: Globe2,

    title: "النمو الاقتصادي العالمي",

    subtitle:
      "الصين والهند والولايات المتحدة",

    description:
      "يؤثر النشاط الصناعي والنقل والسفر والتجارة العالمية على استهلاك الوقود. وقد يؤدي تباطؤ الاقتصادات الرئيسية إلى تراجع نمو الطلب.",

    priority: "عامل مؤثر",
  },
  {
    icon: DollarSign,

    title: "قوة الدولار الأمريكي",

    subtitle:
      "تكلفة النفط بالعملات الأخرى",

    description:
      "يمكن أن يضغط ارتفاع الدولار على القدرة الشرائية للمستوردين، إلا أن أثره قد يتراجع أمام اضطرابات المعروض أو تغير الطلب الفعلي.",

    priority: "عامل مؤثر",
  },
  {
    icon: Landmark,

    title: "أسعار الفائدة العالمية",

    subtitle:
      "النمو والتمويل والسياسة النقدية",

    description:
      "قد تؤثر تكاليف الاقتراض المرتفعة على الاستثمار والاستهلاك، بينما يمكن أن يساهم تيسير السياسة النقدية في دعم النشاط الاقتصادي والطلب على الطاقة.",

    priority: "عامل غير مباشر",
  },
  {
    icon: Fuel,

    title: "الطلب على المنتجات النفطية",

    subtitle:
      "البنزين والديزل ووقود الطائرات",

    description:
      "تؤثر احتياجات المصافي والطلب الموسمي على الوقود في شراء النفط الخام، وقد تختلف ظروف سوق المنتجات النفطية عن توازن سوق الخام نفسه.",

    priority: "عامل مؤثر",
  },
  {
    icon: Activity,

    title: "التحول في أنماط استهلاك الطاقة",

    subtitle:
      "الكفاءة والمركبات الكهربائية",

    description:
      "تؤثر كفاءة الطاقة والمركبات الكهربائية والتحولات الصناعية في نمو الطلب على المدى الطويل، بينما تبقى ظروف الإنتاج والمخزونات مهمة على المدى القصير.",

    priority: "عامل هيكلي",
  },
];

function OilDriverCards() {
  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {OIL_DRIVERS.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#dce6ef] bg-white">

                <Icon
                  size={24}
                  className="text-[#176ac8]"
                />

              </div>

              <div className="min-w-0">

                <div className="text-[13px] font-black leading-6 text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[10px] leading-5 text-slate-500">
                  {item.subtitle}
                </div>

              </div>

            </div>

            <div className="mt-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {item.description}
            </div>

            <div className="mt-3 border-t border-[#dce6ef] pt-3">

              <span className="inline-flex rounded-md bg-[#edf4fc] px-2.5 py-1 text-[10px] font-bold text-[#176ac8]">
                {item.priority}
              </span>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   SECTION 11 — ARAB ECONOMIES
========================================================= */

const ARAB_ECONOMIES = [
  {
    code: "sa",

    country: "السعودية",

    role:
      "منتج ومصدر رئيسي للنفط",

    impact:
      "تراجع أسعار النفط قد يؤثر في الإيرادات النفطية والميزانية العامة، مع أهمية حجم الإنتاج والاستثمارات والإيرادات غير النفطية.",

    focus:
      "إيرادات النفط، الإنفاق العام، قرارات الإنتاج",
  },
  {
    code: "ae",

    country: "الإمارات",

    role:
      "منتج ومصدر للنفط واقتصاد متنوع",

    impact:
      "تتأثر عائدات قطاع الطاقة بأسعار النفط، بينما تساعد قطاعات التجارة والسياحة والخدمات والاستثمار على تنويع مصادر النشاط الاقتصادي.",

    focus:
      "الصادرات النفطية والتنويع الاقتصادي",
  },
  {
    code: "kw",

    country: "الكويت",

    role:
      "اقتصاد يعتمد بصورة كبيرة على النفط",

    impact:
      "يمكن أن ينعكس تغير أسعار النفط على الإيرادات العامة والفوائض المالية والحساب الخارجي، وفقاً لحجم الإنتاج والسياسة المالية.",

    focus:
      "الإيرادات العامة والصادرات",
  },
  {
    code: "qa",

    country: "قطر",

    role:
      "مصدر رئيسي للغاز الطبيعي المسال",

    impact:
      "قد تؤثر أسعار النفط على بعض عقود الغاز المرتبطة بالمؤشرات النفطية، لكن أسعار الغاز وشروط العقود وكميات التصدير لها أهمية مستقلة.",

    focus:
      "الغاز الطبيعي المسال وعقود الطاقة",
  },
  {
    code: "om",

    country: "سلطنة عمان",

    role:
      "منتج ومصدر للنفط والغاز",

    impact:
      "تؤثر أسعار الطاقة على الإيرادات الحكومية والتوازن المالي، إلى جانب حجم الإنتاج وإدارة الدين ونمو الأنشطة غير النفطية.",

    focus:
      "المالية العامة والإنتاج النفطي",
  },
  {
    code: "iq",

    country: "العراق",

    role:
      "منتج ومصدر رئيسي للنفط",

    impact:
      "قد يؤدي انخفاض أسعار النفط إلى ضغوط على الإيرادات الحكومية، خصوصاً مع أهمية الصادرات النفطية في تمويل الإنفاق العام.",

    focus:
      "إيرادات الصادرات وتمويل الميزانية",
  },
  {
    code: "eg",

    country: "مصر",

    role:
      "منتج ومستورد للطاقة والوقود",

    impact:
      "قد يساعد انخفاض أسعار النفط في تقليل بعض تكاليف استيراد الوقود، إلا أن الأثر النهائي يعتمد على سعر الصرف والإنتاج المحلي وأسعار الغاز وسياسات التسعير.",

    focus:
      "فاتورة الاستيراد والتضخم وسعر الصرف",
  },
];

function ArabEconomiesTable() {
  return (
    <div className="!my-6">

      <div className="hidden overflow-hidden rounded-xl border border-[#dce6ef] sm:block">

        <table className="!m-0 w-full border-collapse text-right">

          <thead className="bg-[#102747]">

            <tr>

              <th className="w-[20%] px-3 py-4 text-[12px] !text-white">
                الدولة
              </th>

              <th className="w-[27%] px-3 py-4 text-[12px] !text-white">
                الدور في سوق الطاقة
              </th>

              <th className="px-3 py-4 text-[12px] !text-white">
                التأثير المحتمل لتغير الأسعار
              </th>

            </tr>

          </thead>

          <tbody>

            {ARAB_ECONOMIES.map(
              (item, index) => (
                <tr
                  key={item.code}
                  className={`border-t border-[#dce6ef] ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-[#f5f8fc]"
                  }`}
                >

                  <td className="px-3 py-4 align-top">

                    <div className="flex items-center gap-2">

                      <CountryFlag
                        code={item.code}
                        name={item.country}
                      />

                      <span className="text-[12px] font-black text-[#102747]">
                        {item.country}
                      </span>

                    </div>

                  </td>

                  <td className="px-3 py-4 align-top text-[12px] font-bold leading-6 text-[#176ac8]">
                    {item.role}
                  </td>

                  <td className="px-3 py-4 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                    {item.impact}
                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

      <div className="space-y-3 sm:hidden">

        {ARAB_ECONOMIES.map((item) => (
          <div
            key={item.code}
            className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center gap-3 bg-[#edf4fc] px-3 py-3">

              <CountryFlag
                code={item.code}
                name={item.country}
              />

              <div>

                <div className="text-[14px] font-black text-[#102747]">
                  {item.country}
                </div>

                <div className="mt-1 text-[10px] text-[#176ac8]">
                  {item.role}
                </div>

              </div>

            </div>

            <div className="p-3 text-[12px] leading-7 text-slate-600">
              {item.impact}
            </div>

            <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3">

              <div className="text-[10px] font-black text-[#102747]">
                أبرز المؤشرات للمتابعة
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500">
                {item.focus}
              </div>

            </div>

          </div>
        ))}

      </div>

      <SourceCaption>
        تحليل تحريري للآثار الاقتصادية
        المحتملة. لا يمثل الجدول تقديرات
        رقمية للموازنات الحكومية أو أسعار
        التعادل المالي للدول.
      </SourceCaption>

    </div>
  );
}

/* =========================================================
   SECTION 12 — ECONOMIC INDICATORS
========================================================= */

const OIL_EVENTS = [
  {
    name: "مخزونات النفط الخام الأمريكية",

    english:
      "EIA Crude Oil Inventories",

    frequency: "أسبوعي",

    impact:
      "قياس التغير في المخزونات التجارية الأمريكية.",
  },
  {
    name: "تقرير توقعات الطاقة",

    english:
      "EIA Short-Term Energy Outlook",

    frequency: "شهري",

    impact:
      "توقعات الأسعار والإنتاج والاستهلاك.",
  },
  {
    name: "تقرير سوق النفط",

    english:
      "IEA Oil Market Report",

    frequency: "شهري",

    impact:
      "تقييم العرض والطلب والمخزونات العالمية.",
  },
  {
    name: "تقرير أوبك الشهري",

    english:
      "OPEC Monthly Oil Market Report",

    frequency: "شهري",

    impact:
      "توقعات الطلب والإنتاج وتوازن السوق.",
  },
  {
    name: "اجتماعات أوبك+",

    english:
      "OPEC+ Meetings",

    frequency: "حسب الجدول الرسمي",

    impact:
      "قرارات وتوجهات سياسات الإنتاج.",
  },
  {
    name: "قرارات الفائدة الأمريكية",

    english:
      "Federal Reserve Interest Rate Decision",

    frequency: "حسب جدول الفيدرالي",

    impact:
      "التأثير على الدولار والنمو وتوقعات الطلب.",
  },
  {
    name: "الناتج المحلي الإجمالي",

    english:
      "Gross Domestic Product – GDP",

    frequency: "حسب الدولة",

    impact:
      "تقييم النمو والنشاط الاقتصادي.",
  },
  {
    name: "مؤشرات مديري المشتريات",

    english:
      "Purchasing Managers' Index – PMI",

    frequency: "شهري",

    impact:
      "قياس النشاط الصناعي والخدمي.",
  },
];

function OilEventTable() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <CalendarDays
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div>

          <div className="text-[15px] font-black !text-white sm:text-[18px]">
            أهم البيانات الاقتصادية المؤثرة على النفط
          </div>

          <div className="mt-1 text-[10px] text-slate-300">
            أحداث وتقارير تستحق المتابعة خلال 2027
          </div>

        </div>

      </div>

      {OIL_EVENTS.map((event, index) => (
        <div
          key={event.english}
          className={`grid grid-cols-1 gap-2 border-t border-[#dce6ef] px-4 py-3.5 sm:grid-cols-[1.3fr_0.65fr_1fr] sm:items-center ${
            index % 2 === 0
              ? "bg-white"
              : "bg-[#f5f8fc]"
          }`}
        >

          <div className="min-w-0">

            <div className="text-[12px] font-black text-[#102747] sm:text-[13px]">
              {event.name}
            </div>

            <div
              dir="ltr"
              className="mt-1 break-words text-right text-[10px] leading-5 text-slate-500"
            >
              {event.english}
            </div>

          </div>

          <div>

            <span className="inline-flex rounded-md bg-[#edf4fc] px-2 py-1 text-[10px] font-bold text-[#176ac8]">
              {event.frequency}
            </span>

          </div>

          <div className="text-[11px] leading-6 text-slate-600 sm:text-[12px]">
            {event.impact}
          </div>

        </div>
      ))}

    </div>
  );
}

/* =========================================================
   ECONOMIC TOOLS SHOWCASE
========================================================= */

function EconomicToolsShowcase() {
  const tools = [
    {
      title: "التقويم الاقتصادي",

      subtitle:
        "الأخبار والبيانات الاقتصادية",

      description:
        "تابع الأحداث الاقتصادية المتاحة، وقارن النتائج الفعلية بالتوقعات والقراءات السابقة، واستعرض تأثير الأحداث المختارة على الأسواق.",

      href: LINKS.economicCalendar,

      button: "عرض التقويم الاقتصادي",

      icon: CalendarDays,
    },
    {
      title: "أسعار الفائدة العالمية",

      subtitle:
        "قرارات البنوك المركزية",

      description:
        "تابع معدلات الفائدة وتاريخ القرارات النقدية لفهم تأثير السياسة النقدية على الدولار والطلب العالمي على الطاقة.",

      href: LINKS.interestRates,

      button: "متابعة أسعار الفائدة",

      icon: Landmark,
    },
    {
      title: "ساعات التداول",

      subtitle:
        "توقيت الأسواق العالمية",

      description:
        "تعرف على ساعات الأسواق الرئيسية بتوقيتك المحلي، مع مراعاة ساعات عقود النفط المحددة لدى شركة التداول.",

      href: LINKS.marketHours,

      button: "عرض ساعات التداول",

      icon: Activity,
    },
    {
      title: "تراخيص شركات التداول",

      subtitle:
        "التحقق من الجهات الرقابية",

      description:
        "تعرف على الهيئات التنظيمية وآلية التحقق من تراخيص شركات تداول النفط وعقود الفروقات قبل فتح الحساب.",

      href: LINKS.licenses,

      button: "التحقق من التراخيص",

      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

      {tools.map((tool) => {
        const Icon = tool.icon;

        return (
          <div
            key={tool.href}
            className="flex flex-col rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102747]">

                <Icon
                  size={24}
                  className="text-[#e8bd64]"
                />

              </div>

              <div className="min-w-0">

                <div className="text-[14px] font-black text-[#102747] sm:text-[16px]">
                  {tool.title}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                  {tool.subtitle}
                </div>

              </div>

            </div>

            <div className="my-3 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {tool.description}
            </div>

            <Link
              href={tool.href}
              className="!flex min-h-[43px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-3 text-center text-[12px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50"
            >

              {tool.button}

              <ArrowLeft
                size={15}
                className="shrink-0"
              />

            </Link>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedArticles() {
  const articles = [
    {
      title:
        "كيف تؤثر قرارات أوبك على أسعار النفط؟",

      description:
        "تعرف على آلية تأثير قرارات الإنتاج واجتماعات أوبك+ في توازن أسواق النفط العالمية.",

      href: LINKS.opec,

      icon: Droplets,
    },
    {
      title:
        "توقعات الدولار الأمريكي 2027",

      description:
        "تحليل اتجاه الدولار الأمريكي والسياسة النقدية وأسعار الفائدة وتأثيرها على أسواق العملات والسلع.",

      href: LINKS.dollarForecast,

      icon: DollarSign,
    },
  ];

  return (
    <div className="!my-5 space-y-3">

      {articles.map((article) => {
        const Icon = article.icon;

        return (
          <Link
            key={article.href}
            href={article.href}
            className="group !flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-3 !no-underline transition hover:border-blue-300 hover:bg-[#edf4fc] sm:p-4"
          >

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white sm:h-12 sm:w-12">

              <Icon
                size={25}
                className="text-[#176ac8]"
              />

            </div>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !leading-6 !text-[#102747] group-hover:!text-[#176ac8] sm:text-[15px]">
                {article.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
                {article.description}
              </div>

            </div>

            <ArrowLeft
              size={19}
              className="shrink-0 text-[#176ac8]"
            />

          </Link>
        );
      })}

    </div>
  );
}

/* =========================================================
   CONCLUSION SUMMARY
========================================================= */

function ConclusionSummary() {
  return (
    <div className="!my-6 overflow-hidden rounded-xl border border-[#dce6ef]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

        <CheckCircle2
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="text-[15px] font-black !text-white sm:text-[19px]">
          أهم الأرقام التي يجب متابعتها في 2027
        </div>

      </div>

      <div className="grid grid-cols-2 gap-2 bg-[#f5f8fc] p-3 sm:grid-cols-4">

        {[
          {
            label: "متوسط برنت",
            value: "$85",
            source: "EIA",
          },
          {
            label: "متوسط WTI",
            value: "$78.85",
            source: "EIA",
          },
          {
            label: "برنت – الربع الرابع",
            value: "$76.94",
            source: "EIA",
          },
          {
            label: "فائض المعروض",
            value: "2.5M",
            source: "IEA – برميل يومياً",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
          >

            <div className="text-[10px] font-bold leading-5 text-slate-500 sm:text-[11px]">
              {item.label}
            </div>

            <Value className="mt-2 text-[25px] text-[#176ac8] sm:text-[28px]">
              {item.value}
            </Value>

            <div className="mt-2 text-[9px] text-slate-500">
              {item.source}
            </div>

          </div>
        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-white p-4 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
        البيانات مبنية على التقارير الصادرة
        في ديسمبر 2026، وقد تتغير عند
        مراجعة توقعات الإنتاج والطلب
        والمخزونات العالمية.
      </div>

    </div>
  );
}

/* =========================================================
   SOURCES AND REFERENCES
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-[#f8fafc]">

      {sources.map((source, index) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group !flex items-center gap-3 px-3 py-3.5 !no-underline transition hover:bg-blue-50 sm:px-4 ${
            index !== sources.length - 1
              ? "border-b border-[#dce6ef]"
              : ""
          }`}
        >

          <span
            dir="ltr"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#e7effb] text-[11px] font-black text-[#176ac8]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="min-w-0 flex-1 text-[11px] font-bold leading-6 !text-[#176ac8] group-hover:underline sm:text-[13px]">
            {source.title}
          </span>

          <ExternalLink
            size={15}
            className="shrink-0 text-slate-400"
          />

        </a>
      ))}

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
        __html:
          JSON.stringify(schema).replace(
            /</g,
            "\\u003c"
          ),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function OilPriceForecast2027Page() {
  const {
    firstGroup,
    secondGroup,
  } = await getBrokerGroups();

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
              ما هي توقعات أسعار النفط لعام 2027؟
            </Strong>{" "}
            تشير أحدث توقعات إدارة معلومات
            الطاقة الأمريكية إلى أن متوسط
            سعر خام برنت قد يبلغ 85 دولاراً
            للبرميل خلال عام 2027، مقابل
            78.85 دولاراً لخام غرب تكساس
            الوسيط، مع اتجاه تدريجي نحو
            انخفاض الأسعار خلال النصف الثاني
            من العام.
          </Paragraph>

          <Paragraph>
            وتأتي هذه التوقعات في ظل محاولات
            استعادة التوازن في أسواق الطاقة
            العالمية بعد اضطرابات الإمدادات
            خلال عام 2026، في وقت تتوقع فيه
            المؤسسات الدولية ارتفاع المعروض
            بوتيرة أسرع من تعافي الاستهلاك.
            إلا أن المخاطر الجيوسياسية وقرارات
            أوبك+ قد تغير هذا المسار.
          </Paragraph>

          <Paragraph>
            يستعرض فريق تحرير بروكر العرب
            أحدث توقعات أسعار خام برنت
            والنفط الأمريكي WTI لعام 2027،
            وتحليلات البنوك العالمية،
            وتوقعات العرض والطلب والمخزونات،
            والسيناريوهات المحتملة للأسعار،
            وتأثيرها على اقتصادات السعودية
            والإمارات والكويت والدول العربية.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
          OIL PRICE OUTLOOK SUMMARY
      ===================================================== */}

      <ArticleSection
        id="oil-outlook"
        eyebrow="توقعات أسواق الطاقة 2027"
        title="ملخص توقعات أسعار النفط لعام 2027"
      >

        <OilOutlookSummary />

        <Paragraph>
          تتوقع إدارة معلومات الطاقة الأمريكية
          انخفاض المتوسط السنوي لخام برنت
          بنحو 11.86% مقارنة بعام 2026،
          مقابل تراجع خام غرب تكساس الوسيط
          بنحو 9.37%. ويعكس هذا السيناريو
          احتمال تحسن توافر النفط تدريجياً
          بعد فترة من اضطرابات الإنتاج
          والتجارة العالمية.
        </Paragraph>

        <Paragraph>
          وتتفق توقعات Goldman Sachs
          وMorgan Stanley مع الاتجاه العام
          نحو انخفاض الأسعار خلال العام،
          لكنها تختلف في تقدير سرعة التعافي
          وحجم المخاطر المتبقية في السوق.
          ولذلك، فإن توقع انخفاض المتوسط
          السنوي لا يعني بالضرورة استمرار
          الهبوط دون فترات ارتفاع مؤقتة.
        </Paragraph>

        <Note title="التوقعات ليست أسعاراً لحظية">

          تعتمد هذه المقالة على التقارير
          المتاحة حتى 11 ديسمبر 2026.
          تمثل الأسعار المستقبلية توقعات
          ومتوسطات لفترات محددة، وقد تتغير
          بصورة جوهرية إذا اختلفت ظروف
          الإنتاج أو الطلب أو السياسة
          الجيوسياسية عن الافتراضات الأساسية.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
          OIL MARKET POSITION
      ===================================================== */}

      <ArticleSection
        id="oil-market-2026"
        eyebrow="أوضاع سوق النفط العالمي"
        title="أين تقف أسعار النفط مع نهاية عام 2026؟"
      >

        <Paragraph>
          شهدت أسواق النفط خلال عام 2026
          تحركات واسعة نتيجة تغير توافر
          الإمدادات ومخاطر الشحن والتطورات
          الجيوسياسية. ويأتي العام الجديد
          بعد فترة اتسمت بارتفاع المتوسطات
          السعرية مقارنة بعام 2025، رغم
          تراجع الأسعار عن بعض مستوياتها
          المرتفعة خلال الأشهر السابقة.
        </Paragraph>

        <AnnualPriceTable />

        <Paragraph>
          ولا تعتمد المقارنة بين عامي 2026
          و2027 على سعر النفط في يوم واحد،
          بل على المتوسطات السنوية. فقد
          يكون متوسط عام 2027 أقل من
          متوسط العام السابق حتى لو شهدت
          الأسواق ارتفاعات قوية في بعض الأشهر.
        </Paragraph>

        <SubHeading>
          أحدث تطورات الأسعار والمخزونات الأمريكية
        </SubHeading>

        <MarketSnapshot />

        <Paragraph>
          أظهرت بيانات المخزونات الأمريكية
          المنشورة في 9 ديسمبر زيادة أكبر
          من المتوقع في مخزونات الخام،
          بالتزامن مع ارتفاع مخزونات
          البنزين والمقطرات. وقد ساهمت
          هذه البيانات في الضغط على الأسعار،
          وفقاً لتغطية رويترز للأسواق.
        </Paragraph>

        <Paragraph>
          ويشير ذلك إلى أهمية التمييز بين
          حركة السعر اليومية والاتجاه
          الاقتصادي طويل الأجل، إذ تتأثر
          الأسعار في الأجل القصير بتوقعات
          المتداولين والمخزونات والمخاطر،
          وليس بالتوازن السنوي وحده.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          INSTITUTIONAL FORECASTS
      ===================================================== */}

      <ArticleSection
        id="institutional-forecasts"
        eyebrow="توقعات البنوك والمؤسسات العالمية"
        title="توقعات أسعار النفط 2027 من البنوك والمؤسسات المالية"
      >

        <Paragraph>
          تقدم المؤسسات المالية توقعات
          مختلفة للأسعار بناءً على نماذج
          العرض والطلب والإنتاج والمخزونات،
          بالإضافة إلى افتراضات تتعلق
          بالنمو الاقتصادي والمخاطر
          الجيوسياسية. وفيما يلي أبرز
          التوقعات الموثقة المتاحة حتى
          تاريخ إعداد المقالة.
        </Paragraph>

        <InstitutionalForecasts />

        <SubHeading>
          لماذا تختلف توقعات أسعار النفط بين المؤسسات؟
        </SubHeading>

        <Paragraph>
          يكمن الاختلاف الرئيسي في سرعة
          عودة الإمدادات إلى السوق، وحجم
          الطلب المتوقع، ومدى استمرار
          علاوة المخاطر الجيوسياسية.
          كما تختلف بعض التوقعات من حيث
          تعريف مؤشر السعر المستخدم،
          أو الفترة الزمنية التي تمثلها.
        </Paragraph>

        <Paragraph>
          ولذلك لا ينبغي مقارنة توقع سعر
          النفط في نهاية ديسمبر مباشرة
          بمتوسط سعره خلال عام كامل.
          قد تكون التوقعات متقاربة من حيث
          الاتجاه رغم اختلاف الأرقام
          المنشورة لكل فترة.
        </Paragraph>

        <Note title="الاتجاه المشترك للتوقعات">

          تميل التوقعات الأساسية المعروضة
          إلى تراجع أسعار النفط تدريجياً،
          لكنها لا تفترض بالضرورة اختفاء
          المخاطر أو استمرار الانخفاض
          بشكل منتظم طوال العام.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          QUARTERLY OIL PRICE FORECAST
      ===================================================== */}

      <ArticleSection
        id="quarterly-forecast"
        eyebrow="توقعات الأسعار الفصلية"
        title="توقعات أسعار برنت وغرب تكساس خلال أرباع عام 2027"
      >

        <Paragraph>
          يوفر التحليل الفصلي صورة أكثر
          تفصيلاً من المتوسط السنوي،
          لأنه يوضح متى تتوقع المؤسسات
          بدء انحسار الضغوط السعرية،
          وكيف يمكن أن يتغير توازن السوق
          مع مرور الوقت.
        </Paragraph>

        <QuarterlyForecastChart />

        <QuarterlyForecastTable />

        <SubHeading>
          النصف الأول من عام 2027
        </SubHeading>

        <Paragraph>
          تشير تقديرات إدارة معلومات الطاقة
          الأمريكية إلى بقاء متوسط برنت
          فوق 90 دولاراً في الربع الأول،
          قبل انخفاضه إلى 88.66 دولاراً
          في الربع الثاني. وقد يكون النصف
          الأول أكثر حساسية لأخبار استعادة
          الإنتاج وتطورات الشحن والمخزونات.
        </Paragraph>

        <SubHeading>
          النصف الثاني من عام 2027
        </SubHeading>

        <Paragraph>
          يفترض السيناريو الأساسي تحسناً
          أكبر في توافر النفط خلال النصف
          الثاني، مع انخفاض متوسط برنت
          إلى 76.94 دولاراً خلال الربع
          الرابع. ويعتمد تحقق هذا المسار
          على استمرار تعافي الإمدادات
          وعدم تعرضها لاضطرابات جديدة
          تفوق توقعات المؤسسات.
        </Paragraph>

        <Paragraph>
          ولا تعني هذه المتوسطات أن السعر
          سيصل بالضرورة إلى القيم المذكورة
          في آخر يوم من كل ربع، إذ يمكن
          أن يسجل السوق مستويات أعلى
          أو أقل منها خلال الفترة نفسها.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
          OIL TRADING BROKERS
      ===================================================== */}

      <ArticleSection
        id="oil-brokers"
        eyebrow="تداول النفط وأسواق الطاقة"
        title="شركات تداول خام برنت وغرب تكساس"
      >

        <Paragraph>
          تتيح بعض شركات التداول الوصول
          إلى أسواق النفط من خلال عقود
          الفروقات التي تتبع أسعار خام
          برنت أو غرب تكساس، سواء كانت
          مرتبطة بأسعار فورية أو بعقود
          آجلة. ويختلف نوع العقد وحجمه
          وساعات تداوله وتكاليفه من
          شركة إلى أخرى.
        </Paragraph>

        <BrokerShowcase
          brokers={firstGroup}
          variant="oil"
        />

        <Paragraph>
          عند مقارنة شركات تداول النفط،
          ينبغي مراجعة حجم العقد والحد
          الأدنى للتداول وتكاليف التمويل
          والسبريد ومواعيد انتهاء العقود
          إن وجدت، بالإضافة إلى طبيعة
          الترخيص والكيان القانوني الذي
          سيُفتح الحساب لديه.
        </Paragraph>

        <Paragraph>
          يمكنك استخدام صفحات{" "}

          <InternalLink href={LINKS.compare}>
            مقارنة شركات التداول
          </InternalLink>

          {" "}و{" "}

          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات التداول
          </InternalLink>

          {" "}لمراجعة المعلومات المتاحة،
          والرجوع إلى مواصفات عقود النفط
          الرسمية لدى كل وسيط للتحقق من
          الشروط الفعلية.
        </Paragraph>

        <Note title="الفرق بين تداول النفط وامتلاكه">

          لا يعني تداول عقود الفروقات
          على النفط امتلاك براميل فعلية
          من الخام. وتعكس هذه العقود
          تحركات أسعار الأدوات المرجعية،
          وقد تؤدي الرافعة المالية إلى
          خسائر كبيرة حتى عند حدوث
          تحركات سعرية محدودة.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          GLOBAL SUPPLY AND DEMAND
      ===================================================== */}

      <ArticleSection
        id="supply-demand"
        eyebrow="توازن أسواق النفط العالمية"
        title="توقعات العرض والطلب والمخزونات العالمية في 2027"
      >

        <Paragraph>
          يمثل التوازن بين إنتاج النفط
          واستهلاكه أحد أهم الأسس التي
          تستند إليها توقعات الأسعار.
          فإذا تجاوز المعروض الطلب لفترة
          طويلة، فقد تتراكم المخزونات
          وتزداد الضغوط الهبوطية، بينما
          يمكن أن يؤدي نقص المعروض إلى
          انخفاض المخزونات ودعم الأسعار.
        </Paragraph>

        <GlobalSupplyDemandChart />

        <Paragraph>
          أظهر تقرير وكالة الطاقة الدولية
          الصادر في 11 ديسمبر 2026 أن
          المعروض العالمي قد يتعافى خلال
          عام 2027 بوتيرة تفوق نمو الطلب،
          وهو ما يدعم توقع استمرار وجود
          فائض في السوق العالمية.
        </Paragraph>

        <SurplusRevision />

        <SubHeading>
          هل يؤدي فائض المعروض بالضرورة إلى انهيار أسعار النفط؟
        </SubHeading>

        <Paragraph>
          ليس بالضرورة. فقد تستوعب عمليات
          إعادة بناء المخزونات التجارية
          والاستراتيجية جزءاً من الإمدادات
          الإضافية. كما يمكن أن تختلف
          ظروف أسواق المنتجات النفطية
          مثل الديزل ووقود الطائرات عن
          التوازن الإجمالي للنفط.
        </Paragraph>

        <Paragraph>
          وقد تبقى الأسعار مرتفعة نسبياً
          إذا ظلت السوق معرضة لاحتمالات
          اضطراب الشحن أو الإنتاج، حتى
          مع وجود فائض متوقع في المتوسط
          السنوي.
        </Paragraph>

        <SubHeading>
          أهمية المخزونات خلال عام 2027
        </SubHeading>

        <Paragraph>
          تساعد المخزونات على امتصاص
          الاختلالات المؤقتة بين العرض
          والطلب. لذلك، فإن ارتفاع الإنتاج
          بعد فترة من انخفاض المخزون
          لا يؤدي دائماً إلى انخفاض
          فوري ومتناسب في أسعار النفط.
          وقد يكون حجم إعادة التخزين
          أحد المتغيرات المهمة في تقييم
          توقعات الأسعار خلال العام.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          BRENT VS WTI
      ===================================================== */}

      <ArticleSection
        id="brent-vs-wti"
        eyebrow="معايير تسعير النفط"
        title="ما الفرق بين خام برنت وغرب تكساس؟"
      >

        <Paragraph>
          يعد خام برنت وخام غرب تكساس
          الوسيط من أبرز المعايير المستخدمة
          لتسعير النفط الخام عالمياً.
          وعلى الرغم من ارتباط تحركاتهما،
          فإن اختلاف مواقع التسليم
          والمخزونات وتكاليف النقل
          وظروف العرض الإقليمية قد يؤدي
          إلى تفاوت أسعارهما.
        </Paragraph>

        <BrentWTIComparison />

        <SubHeading>
          الفارق السعري المتوقع بين برنت وWTI في 2027
        </SubHeading>

        <BrentWTISpreadChart />

        <Paragraph>
          تشير توقعات إدارة معلومات الطاقة
          الأمريكية إلى استمرار تداول
          خام برنت عند متوسطات أعلى
          من خام غرب تكساس خلال عام
          2027. وقد يعكس هذا الفارق
          اختلاف ظروف الإمدادات الدولية
          وتكاليف النقل والمخزونات
          في السوق الأمريكية.
        </Paragraph>

        <Paragraph>
          ويمكن أن يتغير الفارق بصورة
          مستقلة عن الاتجاه العام للنفط.
          فإذا ارتفع الخامان في الوقت نفسه،
          فقد يتسع الفارق أو يتقلص
          بحسب أيهما ارتفع بوتيرة أكبر.
        </Paragraph>

        <Note title="الفارق بين الخامين ليس سبريد التداول">

          الفارق السعري بين برنت وغرب تكساس
          هو الفرق بين سعر خامين مختلفين.
          أما السبريد لدى شركة التداول
          فهو الفرق بين سعر الشراء والبيع
          لأداة مالية واحدة، ولذلك يجب
          عدم الخلط بين المفهومين.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
          OPEC+ POLICY
      ===================================================== */}

      <ArticleSection
        id="opec-outlook"
        eyebrow="سياسات الإنتاج العالمية"
        title="كيف ستؤثر قرارات أوبك+ على أسعار النفط في 2027؟"
      >

        <Paragraph>
          ستكون سياسات تحالف أوبك+
          من المتغيرات الرئيسية المؤثرة
          في توقعات أسواق النفط لعام
          2027، خصوصاً إذا بدأت الإمدادات
          تتعافى بصورة أسرع من الطلب،
          أو إذا ظهرت اضطرابات جديدة
          في مستويات الإنتاج الفعلي.
        </Paragraph>

        <OpecOutlookCards />

        <Paragraph>
          لم يحدد بيان الاجتماع الوزاري
          الصادر في 29 نوفمبر 2026
          مساراً نهائياً جديداً لجميع
          مستويات الإنتاج خلال عام
          2027. وأبقى التحالف مجالاً
          لمراجعة ظروف السوق واتخاذ
          قرارات لاحقة وفق التطورات.
        </Paragraph>

        <OpecDecisionImpact />

        <Paragraph>
          ويعتمد تأثير أي قرار على
          الإنتاج الذي يصل فعلياً إلى
          السوق، وليس على التغيير المعلن
          في الحصص وحده. كما يمكن أن
          تكون بعض القرارات متوقعة مسبقاً
          ومُنعكسة جزئياً في الأسعار
          قبل الإعلان الرسمي.
        </Paragraph>

        <RelatedArticles />

      </ArticleSection>

      {/* =====================================================
          SECTION 9
          OIL PRICE SCENARIOS
      ===================================================== */}

      <ArticleSection
        id="oil-scenarios"
        eyebrow="السيناريوهات المستقبلية"
        title="هل سيرتفع النفط أم ينخفض في عام 2027؟"
      >

        <Paragraph>
          رغم أن معظم التوقعات الأساسية
          المعروضة تشير إلى انخفاض
          متوسط أسعار النفط خلال عام
          2027، فإن السوق لا يتحرك
          وفق مسار ثابت. وقد يؤدي
          تغير عدد محدود من الافتراضات
          المتعلقة بالإنتاج أو الاستهلاك
          إلى نتائج تختلف بصورة كبيرة
          عن التوقعات الحالية.
        </Paragraph>

        <OilScenarioCards />

        <SubHeading>
          هل يمكن أن يعود النفط فوق مستوى 100 دولار؟
        </SubHeading>

        <Paragraph>
          يبقى تجاوز هذا المستوى ممكناً
          إذا حدثت اضطرابات كبيرة في
          الإمدادات أو ارتفعت علاوة
          المخاطر بصورة مفاجئة.
          كما أن توقع متوسط سنوي أقل
          من 100 دولار لا يستبعد
          تسجيل الأسعار مستويات أعلى
          من ذلك في بعض الفترات.
        </Paragraph>

        <SubHeading>
          ما الذي قد يدفع النفط نحو مستويات أقل؟
        </SubHeading>

        <Paragraph>
          قد تؤدي عودة الإنتاج بصورة
          أسرع من المتوقع بالتزامن مع
          ضعف الطلب وتراكم المخزونات
          إلى ضغوط هبوطية أكبر.
          ويتوقف استمرار هذه الضغوط
          على استجابة المنتجين ومدى
          قدرة المستهلكين على الاستفادة
          من انخفاض تكاليف الطاقة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          KEY OIL PRICE DRIVERS
      ===================================================== */}

      <ArticleSection
        id="oil-price-drivers"
        eyebrow="العوامل المحركة لأسواق الطاقة"
        title="أهم العوامل المؤثرة على أسعار النفط في 2027"
      >

        <Paragraph>
          لا يتحرك النفط استجابة لعامل
          واحد فقط. فقد تتزامن زيادة
          المعروض مع نمو الطلب أو
          ارتفاع المخاطر الجيوسياسية،
          مما يجعل الاتجاه النهائي
          للأسعار نتيجة تفاعل عدة
          متغيرات اقتصادية وسياسية.
        </Paragraph>

        <OilDriverCards />

        <SubHeading>
          العلاقة بين أسعار النفط والدولار الأمريكي
        </SubHeading>

        <Paragraph>
          يتم تسعير معظم النفط المتداول
          عالمياً بالدولار الأمريكي.
          وعندما ترتفع قيمة الدولار،
          قد تزداد التكلفة بالعملة المحلية
          بالنسبة إلى بعض الدول المستوردة،
          مما قد يحد من نمو الاستهلاك.
          إلا أن هذه العلاقة ليست ثابتة،
          وقد يطغى أثر اضطرابات الإنتاج
          على تحركات العملات.
        </Paragraph>

        <Paragraph>
          يمكن الاطلاع على{" "}

          <InternalLink href={LINKS.dollarForecast}>
            توقعات الدولار الأمريكي 2027
          </InternalLink>

          {" "}ومتابعة{" "}

          <InternalLink href={LINKS.fed}>
            قرارات الفائدة الأمريكية
          </InternalLink>

          {" "}لفهم العلاقة بين السياسة
          النقدية وأسواق السلع والطاقة.
        </Paragraph>

        <SubHeading>
          لماذا يجب متابعة الطلب الصيني والهندي؟
        </SubHeading>

        <Paragraph>
          تمثل الصين والهند سوقين مهمين
          للاستهلاك العالمي للطاقة.
          ويمكن أن تؤثر التغيرات في
          النشاط الصناعي والنقل
          والاستيراد في الطلب العالمي،
          خصوصاً عندما تتزامن مع تغيرات
          الإنتاج في الدول المصدرة.
          ولذلك تحظى البيانات الاقتصادية
          الآسيوية بأهمية كبيرة في
          تحليل مستقبل أسعار النفط.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 11
          ARAB ECONOMIES
      ===================================================== */}

      <ArticleSection
        id="arab-economies"
        eyebrow="النفط واقتصادات المنطقة العربية"
        title="تأثير توقعات أسعار النفط 2027 على السعودية ودول الخليج"
      >

        <Paragraph>
          تحتل أسعار النفط أهمية اقتصادية
          خاصة في منطقة الخليج والشرق
          الأوسط، نظراً لدورها في
          إيرادات الصادرات والمالية
          العامة وتمويل الاستثمارات.
          إلا أن تأثير تغير الأسعار
          يختلف بين الدول المنتجة
          والمستوردة، وبين الاقتصادات
          التي تعتمد على النفط وتلك
          التي تمتلك مصادر دخل أكثر
          تنوعاً.
        </Paragraph>

        <ArabEconomiesTable />

        <SubHeading>
          هل يمثل انخفاض النفط بالضرورة مشكلة للاقتصادات الخليجية؟
        </SubHeading>

        <Paragraph>
          لا يعتمد التأثير المالي على
          سعر البرميل وحده، بل يرتبط
          أيضاً بحجم الصادرات الفعلية
          وتكاليف الإنتاج والإيرادات
          غير النفطية والسياسات المالية.
          فقد تعوض زيادة الكميات المصدرة
          جانباً من انخفاض الأسعار،
          بينما قد تؤدي تغيرات الإنفاق
          والإيرادات الأخرى إلى نتائج
          مختلفة بين الدول.
        </Paragraph>

        <Paragraph>
          أما بالنسبة للدول التي تستورد
          جزءاً من احتياجاتها النفطية،
          فقد يساهم انخفاض الأسعار
          في تخفيف تكاليف الطاقة والنقل،
          بشرط عدم تعويض هذا الانخفاض
          بارتفاع سعر الدولار أو زيادة
          أسعار المنتجات النفطية الأخرى.
        </Paragraph>

        <Note title="سعر برنت ليس سعر التصدير لجميع الدول">

          تختلف أسعار بيع الخامات
          العربية عن سعر برنت نتيجة
          اختلاف الجودة ومناطق التسليم
          وفروق التسعير وشروط العقود.
          لذلك لا يمكن استخدام توقع
          سعر برنت وحده لحساب الإيرادات
          النفطية لدولة معينة بدقة.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 12
          ECONOMIC CALENDAR AND BROKER COMPARISON
      ===================================================== */}

      <ArticleSection
        id="oil-market-monitor"
        eyebrow="أدوات متابعة أسواق النفط"
        title="كيف تتابع أخبار النفط وتوقعات الأسعار خلال عام 2027؟"
      >

        <Paragraph>
          تتطلب متابعة سوق النفط
          الجمع بين التقارير الاقتصادية
          الدورية والبيانات الأسبوعية
          والتطورات المفاجئة المتعلقة
          بالإنتاج والشحن. ويُفضل
          تقييم كل بيان في ضوء
          توقعات السوق والقراءات السابقة
          بدلاً من الاعتماد على النتيجة
          المنشورة بصورة منفصلة.
        </Paragraph>

        <OilEventTable />

        <Paragraph>
          يوفر{" "}

          <InternalLink href={LINKS.economicCalendar}>
            التقويم الاقتصادي لبروكر العرب
          </InternalLink>

          {" "}وسيلة لمتابعة البيانات
          الاقتصادية المتاحة ومواعيدها،
          ومقارنة النتائج الفعلية
          بالتوقعات والقراءات السابقة.
          ويمكن الرجوع إلى الجهات الرسمية
          لمتابعة التقارير والاجتماعات
          التي لا تظهر ضمن تغطية التقويم.
        </Paragraph>

        <EconomicToolsShowcase />

        <SubHeading>
          مقارنة شركات تداول النفط قبل فتح الحساب
        </SubHeading>

        <Paragraph>
          تتفاوت شركات تداول النفط
          في أنواع العقود المتاحة
          وتكاليف الاحتفاظ بالمراكز
          وساعات التداول ومتطلبات الهامش.
          ويمكن أن تكون هذه الاختلافات
          مؤثرة عند تداول أدوات ترتبط
          بالسلع ذات التقلبات المرتفعة.
        </Paragraph>

        <BrokerShowcase
          brokers={secondGroup}
          variant="compare"
        />

        <Paragraph>
          قبل فتح حساب لدى أي وسيط،
          يمكن الرجوع إلى قسم{" "}

          <InternalLink href={LINKS.brokers}>
            تقييمات شركات التداول
          </InternalLink>

          {" "}وقسم{" "}

          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>

          {" "}لمراجعة المعلومات التنظيمية
          المتاحة، والتحقق من مواصفات
          أدوات النفط لدى الكيان
          الذي يقدم الخدمة في بلد الإقامة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 13
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وإجابات"
        title="الأسئلة الشائعة حول توقعات أسعار النفط 2027"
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
          SECTION 14
          CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="الخلاصة والتحليل النهائي"
        title="الخلاصة: ما هو مستقبل أسعار النفط في 2027؟"
      >

        <ConclusionSummary />

        <Paragraph>
          تشير توقعات أسعار النفط لعام
          2027 المتاحة حتى 11 ديسمبر
          2026 إلى احتمال انخفاض متوسط
          الأسعار مقارنة بعام 2026،
          مع تراجع تدريجي في المتوسطات
          الفصلية لخام برنت وغرب تكساس.
          ويعتمد هذا الاتجاه بصورة
          أساسية على تحسن توافر النفط
          وارتفاع المخزونات وتعافي
          الإنتاج العالمي.
        </Paragraph>

        <Paragraph>
          وتوضح توقعات البنوك والمؤسسات
          المالية أهمية عدم استبعاد
          السيناريوهات البديلة، خصوصاً
          إذا تغيرت قرارات أوبك+
          أو ظهرت اضطرابات جديدة
          في الإمدادات أو تجاوز الطلب
          المستويات المتوقعة.
        </Paragraph>

        <Paragraph>
          ولذلك يبقى تحديث التحليل
          استناداً إلى البيانات الجديدة
          أكثر أهمية من التمسك بهدف
          سعري واحد طوال عام 2027.
          وينبغي التعامل مع هذه
          التوقعات باعتبارها سيناريوهات
          اقتصادية قابلة للمراجعة،
          وليست نتائج مستقبلية مؤكدة.
        </Paragraph>

        <Note title="منهجية إعداد توقعات النفط">

          تعتمد المقالة على التقارير
          الرسمية لإدارة معلومات الطاقة
          الأمريكية ووكالة الطاقة الدولية
          وأوبك، بالإضافة إلى الأبحاث
          المنشورة والتغطيات الموثوقة
          لتوقعات المؤسسات المالية.
          تم فصل البيانات التاريخية
          عن التوقعات المستقبلية،
          وتمييز السيناريوهات التحريرية
          عن توقعات الجهات الخارجية.

        </Note>

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={23}
            className="mt-1 shrink-0 text-amber-700"
          />

          <div className="min-w-0">

            <div className="text-[13px] font-black text-amber-900 sm:text-[15px]">
              تحذير مخاطر التداول
            </div>

            <div className="mt-2 text-[11px] leading-7 text-amber-900 sm:text-[12px]">

              هذه المقالة لأغراض المعلومات
              والتحليل الاقتصادي والتعليم،
              ولا تمثل توصية بشراء النفط
              أو بيعه أو فتح أي مركز تداول.
              ينطوي تداول عقود الفروقات
              والأدوات المالية ذات الرافعة
              المالية على مخاطر مرتفعة،
              وقد يؤدي إلى خسارة رأس المال.
              تختلف الخدمات والحماية
              التنظيمية بحسب الدولة
              والكيان القانوني للوسيط.

            </div>

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 15
          SOURCES
      ===================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="المصادر الرسمية والأبحاث"
        title="مصادر توقعات أسعار النفط لعام 2027"
      >

        <Paragraph>
          تم الاعتماد على المصادر التالية
          للتحقق من توقعات الأسعار
          والإنتاج والطلب والمخزونات
          والقرارات المتعلقة بأسواق النفط
          العالمية. ويمكن الرجوع إلى
          التقارير الأصلية لمراجعة
          الافتراضات والمنهجيات
          المستخدمة في إعداد التوقعات.
        </Paragraph>

        <ArticleSources />

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#f5f8fc] p-4">

          <BookOpen
            size={24}
            className="shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0">

            <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
              آخر مراجعة للمصادر والبيانات
            </div>

            <div className="mt-1 text-[11px] text-slate-500 sm:text-[12px]">
              11 ديسمبر 2026 – فريق تحرير بروكر العرب
            </div>

          </div>

        </div>

      </ArticleSection>

    </ArticleLayout>
  );
}