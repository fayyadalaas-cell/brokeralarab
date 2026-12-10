
import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Clock3,
  Globe2,
  ArrowLeft,
  ExternalLink,
  ChartNoAxesCombined,
  Landmark,
  CalendarDays,
  Timer,
  ArrowLeftRight,
  ShieldCheck,
  TrendingUp,
  Moon,
  Sun,
  CheckCircle2,
  AlertTriangle,
  Info,
  BarChart3,
  Building2,
  Layers3,
  BookOpen,
  DollarSign,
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
   ARABIC ARTICLE — US STOCK MARKET HOURS
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "us-stock-market-hours";

const HERO_IMAGE =
  "/articles/us-stock-market-hours.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles";

/* =========================================================
   ARTICLE INFORMATION
========================================================= */

const ARTICLE = {
  title:
    "مواعيد فتح وإغلاق البورصة الأمريكية",

  seoTitle:
    "مواعيد فتح وإغلاق البورصة الأمريكية بتوقيت الدول العربية",

  titleMain:
    "مواعيد فتح وإغلاق",

  titleHighlight:
    "البورصة الأمريكية",

  description:
    "تعرف على مواعيد فتح وإغلاق البورصة الأمريكية بتوقيت السعودية والكويت والإمارات والدول العربية، وساعات تداول NYSE وناسداك، والتداول الممتد وعطلات السوق الأمريكي.",

  subcategory:
    "الأسواق والاقتصاد",

  articleType:
    "دليل ساعات عمل الأسواق المالية",

  breadcrumb:
    "مواعيد البورصة الأمريكية",

  author:
    "فريق تحرير بروكر العرب",

  published:
    "2026-12-10",

  modified:
    "2026-12-10",

  heroAlt:
    "مواعيد افتتاح وإغلاق البورصة الأمريكية وساعات تداول الأسهم في بورصة نيويورك وناسداك",

  heroCaption:
    "تختلف مواعيد تداول الأسهم الأمريكية بالنسبة للدول العربية وفق التوقيت الصيفي والشتوي الأمريكي، مع توفر جلسات تداول ممتدة في بعض الأسواق.",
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

  marketHours:
    "/tools/market-hours",

  economicCalendar:
    "/tools/economic-calendar",

  fed:
    "/interest-rates/fed",

  interestRates:
    "/interest-rates",

  londonSession:
    "/articles/london-forex-session",

  forexMarketHours:
    "/articles/forex-market-hours",

  chooseBroker:
    "/articles/how-to-choose-forex-broker",

  startingCapital:
    "/articles/how-much-money-to-start-forex-trading",

  opec:
    "/articles/how-opec-decisions-affect-oil-prices",
};

/* =========================================================
   OFFICIAL SOURCES
========================================================= */

const sources = [
  {
    title:
      "بورصة نيويورك — ساعات التداول والعطلات الرسمية",

    url:
      "https://www.nyse.com/trade/hours-calendars",
  },
  {
    title:
      "ناسداك — ساعات التداول والعطلات",

    url:
      "https://www.nasdaq.com/market-activity/stock-market-holiday-schedule",
  },
  {
    title:
      "ناسداك — نظام التداول الممتد 23/5",

    url:
      "https://www.nasdaq.com/23-5-trading",
  },
  {
    title:
      "الاحتياطي الفيدرالي الأمريكي — السياسة النقدية",

    url:
      "https://www.federalreserve.gov/monetarypolicy.htm",
  },
  {
    title:
      "المعهد الوطني الأمريكي للمعايير والتكنولوجيا — التوقيت الصيفي",

    url:
      "https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst",
  },
];

/* =========================================================
   BROKER GROUPS
   NO DUPLICATE BROKERS
========================================================= */

const BROKER_GROUP_ONE = [
  {
    name: "Capital.com",
    aliases: [
      "capital",
      "capital-com",
      "capital.com",
      "capitalcom",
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
    aliases: ["pepperstone"],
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

  return group.map((item) => {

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
          nameEn === normalizeName(item.name) ||
          name === normalizeName(item.name)
        )
      );
    });

    if (!broker) return null;

    return {
      ...broker,
      displayName: item.name,
    };

  }).filter(
    (broker): broker is PreparedBroker =>
      broker !== null
  );
}

/* =========================================================
   FETCH BROKERS — SINGLE DATABASE REQUEST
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
        .eq(
          "publication_status",
          "published"
        )
        .eq(
          "is_full_review",
          true
        );

    if (error) {

      console.error(
        "[US Stock Market Hours] Broker query:",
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

    const firstSlugs =
      new Set(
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
          !firstSlugs.has(broker.slug)
      );

    return {
      firstGroup,
      secondGroup,
    };

  } catch (error) {

    console.error(
      "[US Stock Market Hours] Request failed:",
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
      "متى تفتح البورصة الأمريكية ومتى تغلق؟",

    answer:
      "تبدأ جلسة التداول الأساسية في بورصة نيويورك وناسداك الساعة 9:30 صباحاً وتنتهي الساعة 4:00 مساءً بتوقيت نيويورك المحلي، من الاثنين إلى الجمعة، باستثناء العطلات الرسمية وأيام الإغلاق المبكر.",
  },
  {
    question:
      "متى تفتح البورصة الأمريكية بتوقيت السعودية؟",

    answer:
      "تفتح البورصة الأمريكية الساعة 4:30 عصراً بتوقيت السعودية خلال التوقيت الصيفي الأمريكي، والساعة 5:30 مساءً خلال التوقيت الشتوي الأمريكي.",
  },
  {
    question:
      "متى تغلق البورصة الأمريكية بتوقيت السعودية؟",

    answer:
      "تغلق جلسة التداول الأساسية الساعة 11:00 مساءً بتوقيت السعودية خلال التوقيت الصيفي الأمريكي، وعند منتصف الليل خلال التوقيت الشتوي الأمريكي، باستثناء الإغلاقات المبكرة.",
  },
  {
    question:
      "متى يفتح السوق الأمريكي بتوقيت الكويت؟",

    answer:
      "يفتح السوق الأمريكي الساعة 4:30 عصراً بتوقيت الكويت خلال الصيف الأمريكي، والساعة 5:30 مساءً خلال الشتاء الأمريكي. وتستمر الجلسة الأساسية ست ساعات ونصف.",
  },
  {
    question:
      "متى تفتح البورصة الأمريكية بتوقيت الإمارات؟",

    answer:
      "تفتح البورصة الأمريكية الساعة 5:30 مساءً بتوقيت الإمارات خلال التوقيت الصيفي الأمريكي، والساعة 6:30 مساءً خلال التوقيت الشتوي الأمريكي.",
  },
  {
    question:
      "هل تعمل البورصة الأمريكية يوم السبت والأحد؟",

    answer:
      "لا تعمل جلسة الأسهم الأمريكية الأساسية يومي السبت والأحد. ومع نظام التداول الممتد في بعض البورصات، يمكن أن تبدأ جلسة التداول الخاصة بيوم الاثنين مساء الأحد بتوقيت نيويورك، وفق جدول السوق والعطلات.",
  },
  {
    question:
      "كم ساعة تعمل البورصة الأمريكية يومياً؟",

    answer:
      "تستمر الجلسة الأساسية ست ساعات ونصف يومياً. وتتوفر جلسات ممتدة تصل إلى 23 ساعة يومياً خلال أسبوع التداول في بعض البورصات مثل Nasdaq وNYSE Arca، وفق شروط السوق والوسيط.",
  },
  {
    question:
      "ما هو التداول قبل افتتاح السوق الأمريكي؟",

    answer:
      "التداول قبل الافتتاح أو Pre-Market هو تداول الأسهم المؤهلة قبل بداية الجلسة الأساسية. وقد يبدأ عند الساعة الرابعة صباحاً بتوقيت نيويورك في بعض الأسواق، لكن توفره وساعات الوصول إليه تختلف بين الوسطاء.",
  },
  {
    question:
      "ما هو التداول بعد إغلاق البورصة الأمريكية؟",

    answer:
      "التداول بعد الإغلاق أو After-Hours هو تداول الأسهم المؤهلة بعد انتهاء الجلسة الأساسية عند الرابعة مساءً. وقد تمتد هذه الفترة حتى الثامنة مساءً بتوقيت نيويورك في بعض الأسواق.",
  },
  {
    question:
      "هل أصبح السوق الأمريكي يعمل 23 ساعة يومياً؟",

    answer:
      "بدأت Nasdaq وNYSE Arca تطبيق جلسات تداول ممتدة تصل إلى 23 ساعة يومياً، خمسة أيام في الأسبوع، اعتباراً من مساء 6 ديسمبر 2026. ولا يعني ذلك أن جميع البورصات والوسطاء أو الأدوات المالية تعمل وفق الجدول نفسه.",
  },
  {
    question:
      "هل ساعات تداول ناسداك هي نفسها ساعات بورصة نيويورك؟",

    answer:
      "تتوافق ساعات الجلسة الأساسية للأسهم في ناسداك وبورصة نيويورك من 9:30 صباحاً إلى 4:00 مساءً بتوقيت نيويورك. وقد تختلف ساعات الجلسات الممتدة وآليات التنفيذ حسب البورصة.",
  },
  {
    question:
      "هل تتوقف البورصة الأمريكية في الأعياد الرسمية؟",

    answer:
      "نعم، تغلق البورصات الأمريكية في مجموعة من العطلات الرسمية وفق التقويم السنوي لكل بورصة، كما توجد بعض أيام التداول المختصرة التي تنتهي فيها جلسة الأسهم الأساسية عند الساعة الواحدة ظهراً.",
  },
  {
    question:
      "متى يكون سوق الأسهم الأمريكي أكثر نشاطاً؟",

    answer:
      "تكون فترات افتتاح السوق وإغلاقه من الفترات التي تشهد عادة نشاطاً ملحوظاً بسبب تنفيذ الأوامر وتفاعل المستثمرين مع الأخبار. وقد تختلف السيولة والتقلبات بين الأسهم والأيام، ولا توجد فترة تضمن نتائج تداول أفضل.",
  },
  {
    question:
      "هل ساعات تداول المؤشرات الأمريكية مثل ساعات الأسهم؟",

    answer:
      "ليس بالضرورة. قد تختلف ساعات تداول العقود الآجلة وعقود الفروقات على مؤشرات S&P 500 وناسداك وداو جونز عن ساعات تداول الأسهم الفعلية، وفق مواصفات العقد والسوق والوسيط.",
  },
  {
    question:
      "كيف أتابع الأخبار الاقتصادية قبل افتتاح البورصة الأمريكية؟",

    answer:
      "يمكن متابعة التقويم الاقتصادي لبروكر العرب للاطلاع على مواعيد البيانات الأمريكية المتاحة، مثل التضخم والوظائف والنمو وقرارات الفائدة، بالإضافة إلى متابعة الإعلانات الرسمية ونتائج أرباح الشركات.",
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
    "البورصة الأمريكية",
    "ساعات تداول الأسهم",
    "بورصة نيويورك",
    "ناسداك",
    "السوق الأمريكي",
    "مؤشرات الأسهم الأمريكية",
    "عطلات البورصة الأمريكية",
    "التداول الممتد",
  ],

  keywords: [
    "مواعيد فتح وإغلاق البورصة الأمريكية",
    "متى تفتح البورصة الأمريكية",
    "متى تغلق البورصة الأمريكية",
    "متى يفتح السوق الأمريكي",
    "متى يغلق السوق الأمريكي",
    "ساعات عمل البورصة الأمريكية",
    "ساعات تداول الأسهم الأمريكية",
    "مواعيد السوق الأمريكي بتوقيت السعودية",
    "متى يفتح السوق الأمريكي بتوقيت السعودية",
    "متى يغلق السوق الأمريكي بتوقيت السعودية",
    "مواعيد البورصة الأمريكية بتوقيت الكويت",
    "مواعيد البورصة الأمريكية بتوقيت الإمارات",
    "مواعيد البورصة الأمريكية بتوقيت قطر",
    "مواعيد البورصة الأمريكية بتوقيت الأردن",
    "مواعيد البورصة الأمريكية بتوقيت العراق",
    "مواعيد البورصة الأمريكية بتوقيت البحرين",
    "مواعيد البورصة الأمريكية بتوقيت عمان",
    "ساعات التداول في ناسداك",
    "مواعيد بورصة نيويورك",
    "التوقيت الصيفي للسوق الأمريكي",
    "التوقيت الشتوي للسوق الأمريكي",
    "عطلات البورصة الأمريكية 2027",
    "إجازات السوق الأمريكي",
    "التداول قبل افتتاح السوق الأمريكي",
    "التداول بعد إغلاق السوق الأمريكي",
    "التداول الليلي للأسهم الأمريكية",
    "التداول الأمريكي 23 ساعة",
    "التداول الممتد 23/5",
    "مؤشرات البورصة الأمريكية",
    "الفرق بين الأسهم والفوركس",
    "US Stock Market Hours",
    "NYSE Trading Hours",
    "NASDAQ Trading Hours",
    "Pre-Market Trading",
    "After-Hours Trading",
  ],

  about: [
    {
      "@type": "Organization",
      name: "New York Stock Exchange",
      url: "https://www.nyse.com/",
    },
    {
      "@type": "Organization",
      name: "Nasdaq",
      url: "https://www.nasdaq.com/",
    },
    {
      "@type": "Thing",
      name: "US Stock Market Trading Hours",
    },
    {
      "@type": "Thing",
      name: "Extended Hours Trading",
    },
    {
      "@type": "Thing",
      name: "Stock Market Holidays",
    },
    {
      "@type": "Thing",
      name: "Stock Market Indices",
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
    id: "us-market-opening-hours",
    label: "متى تفتح وتغلق البورصة الأمريكية؟",
  },
  {
    id: "arab-country-hours",
    label: "مواعيد البورصة الأمريكية بتوقيت الدول العربية",
  },
  {
    id: "daylight-saving-time",
    label: "التوقيت الصيفي والشتوي الأمريكي",
  },
  {
    id: "nyse-vs-nasdaq",
    label: "الفرق بين بورصة نيويورك وناسداك",
  },
  {
    id: "us-stock-trading-brokers",
    label: "شركات تداول الأسهم والمؤشرات الأمريكية",
  },
  {
    id: "extended-trading-hours",
    label: "التداول قبل الافتتاح وبعد الإغلاق",
  },
  {
    id: "23-hour-trading",
    label: "نظام التداول الأمريكي 23 ساعة",
  },
  {
    id: "us-stock-market-holidays",
    label: "عطلات البورصة الأمريكية 2027",
  },
  {
    id: "us-stock-market-indices",
    label: "أهم مؤشرات البورصة الأمريكية",
  },
  {
    id: "stock-market-vs-forex",
    label: "الفرق بين البورصة الأمريكية والفوركس",
  },
  {
    id: "global-market-hours",
    label: "ساعات عمل الأسواق العالمية",
  },
  {
    id: "economic-news",
    label: "الأخبار الاقتصادية المؤثرة على الأسهم",
  },
  {
    id: "market-activity",
    label: "متى يكون السوق الأمريكي أكثر نشاطاً؟",
  },
  {
    id: "stocks-vs-cfds",
    label: "الفرق بين الأسهم الحقيقية وعقود الفروقات",
  },
  {
    id: "compare-trading-brokers",
    label: "مقارنة شركات تداول المؤشرات الأمريكية",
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
    label: "المصادر الرسمية",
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

/* =========================================================
   COUNTRY FLAG
========================================================= */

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
      className="!m-0 !inline-block !h-[17px] !w-[25px] !max-w-none shrink-0 !rounded-[3px] object-contain shadow-sm sm:!h-[22px] sm:!w-[32px]"
    />
  );
}

/* =========================================================
   NUMERIC VALUE
========================================================= */

function Value({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <bdi
      dir="ltr"
      className="font-black tabular-nums text-[#176ac8]"
    >
      {children}
    </bdi>
  );
}

/* =========================================================
   RESPONSIVE DATA TABLE
========================================================= */

function DataTable({
  headers,
  rows,
  widths,
  caption,
}: {
  headers: string[];
  rows: ReactNode[][];
  widths?: string[];
  caption?: string;
}) {

  return (
    <figure className="!my-6 mx-auto w-full min-w-0">

      <div className="w-full overflow-hidden rounded-[14px] border border-[#dce6ef] bg-white">

        <table
          dir="rtl"
          className="!m-0 !w-full !min-w-0 !table-fixed border-collapse !text-center"
        >

          <thead>

            <tr className="bg-[#102747]">

              {headers.map(
                (header, index) => (

                  <th
                    key={index}
                    scope="col"
                    style={{
                      width: widths?.[index],
                    }}
                    className="!border-0 break-words px-1.5 py-3 !text-center align-middle text-[10px] font-black !leading-5 !text-white sm:px-3 sm:py-3.5 sm:text-[13px] sm:!leading-6"
                  >
                    {header}
                  </th>

                )
              )}

            </tr>

          </thead>

          <tbody>

            {rows.map(
              (row, rowIndex) => (

                <tr
                  key={rowIndex}
                  className="border-b border-[#e4ebf2] last:border-b-0 odd:bg-white even:bg-[#f5f8fc]"
                >

                  {row.map(
                    (cell, cellIndex) => (

                      <td
                        key={cellIndex}
                        className={`!border-0 break-words px-1.5 py-3 !text-center align-middle text-[11px] !leading-6 sm:px-3 sm:py-3.5 sm:text-[13px] ${
                          cellIndex === 0
                            ? "font-bold text-[#102747]"
                            : "text-slate-600"
                        }`}
                      >
                        {cell}
                      </td>

                    )
                  )}

                </tr>

              )
            )}

          </tbody>

        </table>

        {caption && (

          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
            {caption}
          </figcaption>

        )}

      </div>

    </figure>
  );
}

/* =========================================================
   US STOCK MARKET OVERVIEW
========================================================= */

function USMarketOverview() {

  return (
    <figure
      dir="rtl"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      {/* HEADER */}

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <img
          src="https://flagcdn.com/us.svg"
          alt="علم الولايات المتحدة الأمريكية"
          width={52}
          height={35}
          className="!m-0 !h-[31px] !w-[48px] !max-w-none shrink-0 rounded-md object-cover"
        />

        <div className="min-w-0 flex-1">

          <h3 className="!m-0 text-[17px] font-black !leading-7 !text-white sm:text-[23px]">
            ساعات البورصة الأمريكية
          </h3>

          <div
            dir="ltr"
            className="mt-1 text-right text-[10px] leading-5 text-slate-300 sm:text-[12px]"
          >
            NYSE & NASDAQ — Regular Trading
          </div>

        </div>

      </div>

      {/* OPENING AND CLOSING TIMES */}

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        <div className="flex min-w-0 flex-col items-center rounded-xl border border-blue-100 bg-white p-3 text-center sm:p-5">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#14876b]">

            <Clock3 size={24} />

          </div>

          <div className="mt-3 text-[12px] font-bold text-slate-500 sm:text-[14px]">
            افتتاح السوق
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[34px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[48px]"
          >
            09:30
          </div>

          <div className="mt-3 text-[11px] font-bold leading-5 text-[#102747] sm:text-[13px]">
            صباحاً بتوقيت نيويورك
          </div>

        </div>

        <div className="flex min-w-0 flex-col items-center rounded-xl border border-blue-100 bg-white p-3 text-center sm:p-5">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

            <Timer size={24} />

          </div>

          <div className="mt-3 text-[12px] font-bold text-slate-500 sm:text-[14px]">
            إغلاق السوق
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[34px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[48px]"
          >
            16:00
          </div>

          <div className="mt-3 text-[11px] font-bold leading-5 text-[#102747] sm:text-[13px]">
            مساءً بتوقيت نيويورك
          </div>

        </div>

      </div>

      {/* MARKET INFORMATION */}

      <div className="grid grid-cols-3 divide-x divide-x-reverse divide-[#dce6ef] border-t border-[#dce6ef]">

        {[
          {
            label: "مدة الجلسة",
            value: "6.5 ساعات",
          },
          {
            label: "أيام التداول",
            value: "الاثنين – الجمعة",
          },
          {
            label: "التوقيت المرجعي",
            value: "EST / EDT",
          },
        ].map((item) => (

          <div
            key={item.label}
            className="flex min-w-0 flex-col items-center justify-center px-1 py-3 text-center sm:px-4 sm:py-4"
          >

            <div className="text-[10px] font-bold text-slate-500 sm:text-[12px]">
              {item.label}
            </div>

            <div className="mt-1 text-[11px] font-black leading-6 text-[#102747] sm:text-[15px]">
              {item.value}
            </div>

          </div>

        ))}

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        تمثل هذه المواعيد جلسة التداول الأساسية
        للأسهم في بورصة نيويورك وناسداك، باستثناء
        العطلات الرسمية وأيام الإغلاق المبكر.
      </figcaption>

    </figure>
  );
}

/* =========================================================
   ARAB COUNTRY MARKET HOURS
========================================================= */

const COUNTRY_HOURS = [
  {
    name: "السعودية",
    code: "sa",
    summer: "16:30 – 23:00",
    winter: "17:30 – 00:00",
  },
  {
    name: "الكويت",
    code: "kw",
    summer: "16:30 – 23:00",
    winter: "17:30 – 00:00",
  },
  {
    name: "الإمارات",
    code: "ae",
    summer: "17:30 – 00:00",
    winter: "18:30 – 01:00",
  },
  {
    name: "قطر",
    code: "qa",
    summer: "16:30 – 23:00",
    winter: "17:30 – 00:00",
  },
  {
    name: "الأردن",
    code: "jo",
    summer: "16:30 – 23:00",
    winter: "17:30 – 00:00",
  },
  {
    name: "العراق",
    code: "iq",
    summer: "16:30 – 23:00",
    winter: "17:30 – 00:00",
  },
  {
    name: "البحرين",
    code: "bh",
    summer: "16:30 – 23:00",
    winter: "17:30 – 00:00",
  },
  {
    name: "عُمان",
    code: "om",
    summer: "17:30 – 00:00",
    winter: "18:30 – 01:00",
  },
];

function USMarketCountryHours() {

  function TradingTime({
    time,
  }: {
    time: string;
  }) {

    const [opening, closing] =
      time.split(" – ");

    const nextDay =
      closing === "00:00" ||
      closing === "01:00";

    return (
      <div
        dir="rtl"
        className="flex flex-col items-center justify-center gap-1 sm:gap-2"
      >

        <div className="flex items-center justify-center gap-1.5 sm:gap-2">

          <span className="text-[9px] font-medium text-slate-500 sm:text-[12px]">
            فتح
          </span>

          <bdi
            dir="ltr"
            className="whitespace-nowrap text-[12px] font-black tabular-nums text-[#14876b] sm:text-[17px]"
          >
            {opening}
          </bdi>

        </div>

        <div className="flex items-center justify-center gap-1.5 sm:gap-2">

          <span className="text-[9px] font-medium text-slate-500 sm:text-[12px]">
            إغلاق
          </span>

          <bdi
            dir="ltr"
            className="whitespace-nowrap text-[12px] font-black tabular-nums text-[#176ac8] sm:text-[17px]"
          >
            {closing}
          </bdi>

        </div>

        {nextDay && (

          <div className="text-[8px] font-medium !leading-4 text-slate-500 sm:text-[10px]">
            اليوم التالي
          </div>

        )}

      </div>
    );
  }

  return (
    <DataTable
      headers={[
        "الدولة",
        "التوقيت الصيفي الأمريكي EDT",
        "التوقيت الشتوي الأمريكي EST",
      ]}
      widths={[
        "30%",
        "35%",
        "35%",
      ]}
      rows={COUNTRY_HOURS.map(
        (item) => [

          <div
            key={item.code}
            className="flex min-w-0 items-center justify-start gap-1.5 text-right sm:gap-3 sm:pr-3"
          >

            <CountryFlag
              code={item.code}
              name={item.name}
            />

            <span className="text-[11px] font-bold sm:text-[14px]">
              {item.name}
            </span>

          </div>,

          <TradingTime
            key={`${item.code}-summer`}
            time={item.summer}
          />,

          <TradingTime
            key={`${item.code}-winter`}
            time={item.winter}
          />,

        ]
      )}
      caption="جميع المواعيد حسب التوقيت المحلي لكل دولة وبنظام 24 ساعة. اللون الأخضر يشير إلى موعد الافتتاح، واللون الأزرق يشير إلى موعد الإغلاق. المواعيد تخص الجلسة الأساسية للأسهم، باستثناء العطلات والإغلاقات المبكرة."
    />
  );
}

/* =========================================================
   DAYLIGHT SAVING TIME
========================================================= */

function DaylightSavingCards() {

  return (
    <div className="!my-6 grid grid-cols-2 gap-3">

      {[
        {
          title: "التوقيت الصيفي",
          code: "EDT",
          utc: "UTC−4",
          description:
            "يبدأ عادة في الأحد الثاني من مارس.",
          date: "14 مارس 2027",
          icon: Sun,
          color:
            "bg-amber-50 text-amber-600",
        },
        {
          title: "التوقيت الشتوي",
          code: "EST",
          utc: "UTC−5",
          description:
            "يبدأ عادة في الأحد الأول من نوفمبر.",
          date: "7 نوفمبر 2027",
          icon: Moon,
          color:
            "bg-[#edf4fc] text-[#176ac8]",
        },
      ].map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.code}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="bg-[#102747] px-2 py-3 text-center sm:px-4">

              <div className="text-[13px] font-black !text-white sm:text-[17px]">
                {item.title}
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[11px] font-bold text-[#e8bd64] sm:text-[13px]"
              >
                {item.code}
              </div>

            </div>

            <div className="flex flex-1 flex-col items-center p-3 text-center sm:p-5">

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
              >

                <Icon size={26} />

              </div>

              <div
                dir="ltr"
                className="mt-3 text-[23px] font-black text-[#176ac8] sm:text-[34px]"
              >
                {item.utc}
              </div>

              <div className="mt-2 flex-1 text-[11px] leading-6 text-slate-600 sm:text-[13px]">
                {item.description}
              </div>

              <div className="mt-4 w-full rounded-lg bg-[#f5f8fc] p-2.5">

                <div className="text-[10px] font-bold text-slate-500">
                  موعد التغيير في 2027
                </div>

                <div className="mt-1 text-[12px] font-black text-[#102747] sm:text-[15px]">
                  {item.date}
                </div>

              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   NYSE VS NASDAQ
========================================================= */

function ExchangeComparisonCards() {

  const exchanges = [
    {
      name: "NYSE",

      title: "بورصة نيويورك",

      description:
        "بورصة أمريكية رئيسية تضم شركات من قطاعات مالية وصناعية واستهلاكية وطاقة وغيرها.",

      companies: [
        {
          name: "Coca-Cola",
          symbol: "KO",
        },
        {
          name: "JPMorgan Chase",
          symbol: "JPM",
        },
        {
          name: "ExxonMobil",
          symbol: "XOM",
        },
      ],

      icon: Landmark,

      url: "https://www.nyse.com/",
    },
    {
      name: "NASDAQ",

      title: "بورصة ناسداك",

      description:
        "بورصة إلكترونية تضم شركات من قطاعات متعددة، ومن أبرزها شركات التكنولوجيا والاتصالات.",

      companies: [
        {
          name: "Apple",
          symbol: "AAPL",
        },
        {
          name: "Microsoft",
          symbol: "MSFT",
        },
        {
          name: "NVIDIA",
          symbol: "NVDA",
        },
      ],

      icon: Building2,

      url: "https://www.nasdaq.com/",
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {exchanges.map((exchange) => {

        const Icon = exchange.icon;

        return (
          <div
            key={exchange.name}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center justify-between gap-3 bg-[#102747] px-4 py-4">

              <div className="flex items-center gap-2">

                <Icon
                  size={23}
                  className="shrink-0 text-[#e8bd64]"
                />

                <div className="text-[13px] font-black !text-white sm:text-[15px]">
                  {exchange.title}
                </div>

              </div>

              <div
                dir="ltr"
                className="text-[23px] font-black text-[#e8bd64] sm:text-[28px]"
              >
                {exchange.name}
              </div>

            </div>

            <div className="flex flex-1 flex-col p-4">

              <p className="!m-0 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {exchange.description}
              </p>

              <div className="mt-4 rounded-lg border border-blue-100 bg-[#edf4fc] p-3 text-center">

                <div className="text-[10px] font-bold text-slate-500">
                  جلسة التداول الأساسية
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-[20px] font-black text-[#176ac8] sm:text-[23px]"
                >
                  09:30 – 16:00
                </div>

                <div className="mt-1 text-[10px] text-slate-500">
                  بتوقيت نيويورك
                </div>

              </div>

              <div className="mt-4 text-[12px] font-black text-[#102747] sm:text-[14px]">
                أمثلة على الشركات المدرجة
              </div>

              <div className="mt-2 divide-y divide-[#dce6ef] overflow-hidden rounded-lg border border-[#dce6ef]">

                {exchange.companies.map(
                  (company) => (

                    <div
                      key={company.symbol}
                      dir="ltr"
                      className="flex items-center justify-between gap-2 px-3 py-3 text-[12px] odd:bg-white even:bg-[#f5f8fc]"
                    >

                      <span className="font-bold text-[#102747]">
                        {company.name}
                      </span>

                      <span className="shrink-0 font-black text-[#176ac8]">
                        {company.symbol}
                      </span>

                    </div>

                  )
                )}

              </div>

              <a
                href={exchange.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 !flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white text-[12px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50"
              >

                الموقع الرسمي للبورصة

                <ExternalLink size={15} />

              </a>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   BROKER LOGO
========================================================= */

function BrokerLogo({
  broker,
}: {
  broker: PreparedBroker;
}) {

  return (
    <Link
      href={`/brokers/${broker.slug}`}
      aria-label={`تقييم شركة ${broker.displayName}`}
      className="!flex h-[80px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline lg:!h-[100px] lg:w-full lg:flex-none"
    >

      {broker.logo ? (

        <img
          src={broker.logo}
          alt={`شعار ${broker.displayName}`}
          loading="lazy"
          className="!m-0 !block !h-[65px] !w-[155px] !max-w-full !max-h-none !rounded-none object-contain scale-[1.4] lg:!h-[90px] lg:!w-[220px]"
        />

      ) : (

        <span
          dir="ltr"
          className="text-center text-[17px] font-black text-[#102747]"
        >
          {broker.displayName}
        </span>

      )}

    </Link>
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

      <Link
        href={`/brokers/${broker.slug}`}
        className="!flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[11px] font-bold !text-[#176ac8] !no-underline transition hover:bg-blue-50 sm:text-[13px]"
      >

        تقييم الشركة

        <ArrowLeft
          size={15}
          className="shrink-0"
        />

      </Link>

      {hasValidReferral(broker) ? (

        <a
          href={`/go/${broker.slug}?type=real&source=${SLUG}`}
          target="_blank"
          rel="noopener noreferrer sponsored"
          aria-label={`فتح حساب لدى ${broker.displayName}`}
          className="!flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#14876b] px-2 text-center text-[11px] font-bold !text-white !no-underline transition hover:bg-[#10735b] sm:text-[13px]"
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
  );
}

/* =========================================================
   BROKER SHOWCASE
   REUSABLE — TWO DIFFERENT GROUPS
========================================================= */

function BrokerShowcase({
  brokers,
  variant = "stocks",
}: {
  brokers: PreparedBroker[];
  variant?: "stocks" | "indices";
}) {

  if (!brokers.length) {
    return null;
  }

  const isStocks =
    variant === "stocks";

  const Icon =
    isStocks
      ? ChartNoAxesCombined
      : Layers3;

  return (
    <aside
      dir="rtl"
      className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]"
    >

      {/* HEADER */}

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <Icon
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[20px]">

            {isStocks
              ? "شركات تداول الأسهم والمؤشرات الأمريكية"
              : "قارن شركات تداول المؤشرات الأمريكية"}

          </div>

          <div className="mt-1 text-[10px] leading-5 text-slate-300 sm:text-[12px]">

            {isStocks
              ? "اطلع على تقييمات الشركات والأدوات المالية المتاحة لديها"
              : "تعرف على الحسابات والتكاليف ومواصفات عقود المؤشرات"}

          </div>

        </div>

      </div>

      {/* BROKER CARDS */}

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "sm:grid-cols-2"
              : "sm:grid-cols-1"
        }`}
      >

        {brokers.map((broker) => (

          <div
            key={broker.slug}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            <div className="flex items-center gap-3 lg:flex-col lg:items-stretch">

              <BrokerLogo broker={broker} />

              <div className="flex min-h-[65px] w-[90px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center lg:w-full">

                <div
                  dir="ltr"
                  className="flex items-center justify-center gap-1 text-[25px] font-black !leading-none text-[#176ac8]"
                >

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !== "—" && (

                    <span className="text-[16px] text-amber-500">
                      ★
                    </span>

                  )}

                </div>

                <div className="mt-2 text-[9px] font-bold leading-5 text-slate-500 sm:text-[11px]">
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
                isStocks
                  ? "الأدوات والأسهم المتاحة"
                  : "عقود المؤشرات المتاحة",

                "شروط حسابات التداول",

                isStocks
                  ? "التراخيص والرقابة"
                  : "السبريد ومواصفات العقود",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-2 text-[11px] font-medium leading-5 text-slate-600 sm:text-[12px]"
                >

                  <CheckCircle2
                    size={15}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {feature}

                </div>

              ))}

            </div>

            <div className="mt-auto pt-4">

              <BrokerActions broker={broker} />

            </div>

          </div>

        ))}

      </div>

      {/* COMPARISON LINKS */}

      <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:gap-3 sm:px-4 sm:pb-4">

        <Link
          href={LINKS.compare}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          مقارنة شركات التداول

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[10px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50 sm:text-[13px]"
        >

          مقارنة حسابات التداول

          <ArrowLeft
            size={15}
            className="shrink-0"
          />

        </Link>

      </div>

      {/* COMMERCIAL DISCLOSURE */}

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-white px-3 py-3 text-[10px] leading-6 text-slate-500 sm:px-4 sm:text-[11px]">

        <Info
          size={16}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <span>
          الشركات معروضة لأغراض المقارنة
          دون ترتيب تفضيلي. تحقق من توفر
          الأسهم والمؤشرات ونوع الأداة
          المالية وساعات التداول لدى الكيان
          المسؤول عن حسابك. قد يحصل بروكر
          العرب على مقابل من بعض روابط
          الإحالة التجارية. ينطوي تداول
          عقود الفروقات على مخاطر مرتفعة.
        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   EXTENDED TRADING SESSION CARDS
========================================================= */

function ExtendedTradingCards() {

  const items = [
    {
      name: "Pre-Market",

      title: "التداول قبل الافتتاح",

      time: "04:00 – 09:30",

      duration: "5.5 ساعات",

      description:
        "فترة تداول تسبق الجلسة الأساسية في الأسواق التي توفر هذه الساعات. قد يتفاعل المستثمرون خلالها مع الأخبار ونتائج الشركات.",

      icon: Sun,
    },
    {
      name: "After-Hours",

      title: "التداول بعد الإغلاق",

      time: "16:00 – 20:00",

      duration: "4 ساعات",

      description:
        "فترة تداول تلي الإغلاق الرسمي، وتتيح متابعة تحركات بعض الأسهم بعد انتهاء الجلسة الأساسية.",

      icon: Moon,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.name}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

              <Icon
                size={25}
                className="shrink-0 text-[#e8bd64]"
              />

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black !text-white sm:text-[16px]">
                  {item.title}
                </div>

                <div
                  dir="ltr"
                  className="mt-1 text-right text-[11px] text-slate-300"
                >
                  {item.name}
                </div>

              </div>

            </div>

            <div className="flex flex-1 flex-col p-4">

              <div className="rounded-xl border border-blue-100 bg-[#edf4fc] p-4 text-center">

                <div
                  dir="ltr"
                  className="text-[25px] font-black text-[#176ac8] sm:text-[28px]"
                >
                  {item.time}
                </div>

                <div className="mt-1 text-[11px] text-slate-500">
                  بتوقيت نيويورك
                </div>

                <div className="mt-2 text-[12px] font-bold text-[#102747]">
                  {item.duration}
                </div>

              </div>

              <p className="!mb-0 !mt-4 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   23/5 TRADING TIMELINE
========================================================= */

const TRADING_PHASES = [
  {
    name: "التداول الليلي",
    nameEn: "Overnight",
    time: "21:00 – 04:00",
    duration: "7 ساعات",
    color: "#64748b",
  },
  {
    name: "قبل افتتاح السوق",
    nameEn: "Pre-Market",
    time: "04:00 – 09:30",
    duration: "5.5 ساعات",
    color: "#719ed1",
  },
  {
    name: "الجلسة الأساسية",
    nameEn: "Regular",
    time: "09:30 – 16:00",
    duration: "6.5 ساعات",
    color: "#176ac8",
  },
  {
    name: "بعد إغلاق السوق",
    nameEn: "After-Hours",
    time: "16:00 – 20:00",
    duration: "4 ساعات",
    color: "#14876b",
  },
  {
    name: "فترة التوقف",
    nameEn: "Daily Break",
    time: "20:00 – 21:00",
    duration: "ساعة واحدة",
    color: "#cbd5e1",
  },
];

function TradingTimeline() {

  const segments = [
    {
      start: 0,
      end: 4,
      color: "#64748b",
    },
    {
      start: 4,
      end: 9.5,
      color: "#719ed1",
    },
    {
      start: 9.5,
      end: 16,
      color: "#176ac8",
    },
    {
      start: 16,
      end: 20,
      color: "#14876b",
    },
    {
      start: 20,
      end: 21,
      color: "#cbd5e1",
    },
    {
      start: 21,
      end: 24,
      color: "#64748b",
    },
  ];

  const ticks = [
    {
      hour: 0,
      label: "00:00",
    },
    {
      hour: 4,
      label: "04:00",
    },
    {
      hour: 9.5,
      label: "09:30",
    },
    {
      hour: 16,
      label: "16:00",
    },
    {
      hour: 20,
      label: "20:00",
    },
    {
      hour: 24,
      label: "24:00",
    },
  ];

  return (
    <figure className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <Clock3
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !text-white sm:text-[21px]">
            ساعات التداول الأمريكي الممتد
          </div>

          <div
            dir="ltr"
            className="mt-1 text-right text-[11px] text-slate-300 sm:text-[12px]"
          >
            NASDAQ & NYSE Arca — 23/5
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-5">

        <div className="rounded-xl border border-blue-100 bg-white p-3 text-center sm:p-5">

          <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
            ساعات التداول
          </div>

          <div className="mt-1 text-[34px] font-black !leading-tight text-[#176ac8] sm:text-[46px]">
            23
          </div>

          <div className="text-[11px] font-bold text-[#102747]">
            ساعة خلال يوم التداول
          </div>

        </div>

        <div className="rounded-xl border border-blue-100 bg-white p-3 text-center sm:p-5">

          <div className="text-[11px] font-bold text-slate-500 sm:text-[13px]">
            فترة التوقف اليومية
          </div>

          <div className="mt-1 text-[34px] font-black !leading-tight text-[#176ac8] sm:text-[46px]">
            1
          </div>

          <div className="text-[11px] font-bold text-[#102747]">
            ساعة واحدة
          </div>

        </div>

      </div>

      {/* TIMELINE */}

      <div className="border-y border-[#dce6ef] px-3 py-5 sm:px-6 sm:py-7">

        <div className="mb-5 text-center text-[11px] font-bold text-slate-500 sm:text-[13px]">
          توزيع ساعات التداول بتوقيت نيويورك
        </div>

        <div
          dir="ltr"
          className="relative h-7 w-full"
        >

          {ticks.map((tick) => (

            <span
              key={tick.hour}
              style={{
                left: `${(tick.hour / 24) * 100}%`,
              }}
              className={`absolute top-0 whitespace-nowrap text-[8px] font-bold tabular-nums text-slate-500 sm:text-[11px] ${
                tick.hour === 0
                  ? ""
                  : tick.hour === 24
                    ? "-translate-x-full"
                    : "-translate-x-1/2"
              }`}
            >
              {tick.label}
            </span>

          ))}

        </div>

        <div
          dir="ltr"
          className="relative h-[38px] overflow-hidden rounded-lg bg-slate-100 sm:h-[55px]"
        >

          {segments.map((segment) => (

            <div
              key={segment.start}
              style={{
                left: `${(segment.start / 24) * 100}%`,

                width: `${((segment.end - segment.start) / 24) * 100}%`,

                backgroundColor:
                  segment.color,
              }}
              className="absolute inset-y-0 border-r border-white/50"
            />

          ))}

        </div>

        <div
  dir="ltr"
  className="relative mt-2 h-4 w-full"
>

  <span
    style={{
      left: "87.5%",
    }}
    className="absolute -translate-x-1/2 whitespace-nowrap text-[9px] font-bold tabular-nums text-slate-500 sm:text-[11px]"
  >
    21:00
  </span>

</div>

      </div>

      {/* PHASE DETAILS */}

<div
  dir="rtl"
  className="divide-y divide-[#dce6ef]"
>

  <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center gap-2 bg-[#edf4fc] px-3 py-3 sm:grid-cols-[40%_40%_20%] sm:gap-0 sm:px-5">

    <div className="text-[11px] font-black text-[#102747] sm:text-[14px]">
      جلسة التداول
    </div>

    <div className="text-center text-[10px] font-black text-[#102747] sm:text-[14px]">
      التوقيت في نيويورك ET
    </div>

    <div className="hidden text-center text-[14px] font-black text-[#102747] sm:block">
      المدة
    </div>

  </div>

  {TRADING_PHASES.map((phase, index) => {

    const [opening, closing] =
      phase.time.split(" – ");

    const isOvernight =
      phase.nameEn === "Overnight";

    const isBreak =
      phase.nameEn === "Daily Break";

    return (

      <div
        key={phase.nameEn}
        className={`grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center gap-2 px-3 py-4 sm:grid-cols-[40%_40%_20%] sm:gap-0 sm:px-5 ${
          index % 2
            ? "bg-[#f5f8fc]"
            : "bg-white"
        }`}
      >

        {/* SESSION NAME */}

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">

          <span
            style={{
              backgroundColor: phase.color,
            }}
            className="h-3 w-3 shrink-0 rounded-sm sm:h-4 sm:w-4"
          />

          <div className="min-w-0">

            <div className="text-[11px] font-black !leading-5 text-[#102747] sm:text-[15px]">
              {phase.name}
            </div>

            <div
              dir="ltr"
              className="mt-1 text-right text-[9px] leading-5 text-slate-500 sm:text-[12px]"
            >
              {phase.nameEn}
            </div>

            <div className="mt-1 text-[10px] font-bold text-slate-500 sm:hidden">
              {phase.duration}
            </div>

          </div>

        </div>

        {/* START AND END TIMES */}

<div className="flex min-w-0 flex-col items-center justify-center gap-1.5 sm:flex-row sm:items-start sm:gap-5">

  {/* OPENING TIME */}

  <div className="flex flex-col items-center justify-center">

    <div className="flex items-center justify-center gap-1.5">

      <span className="text-[9px] font-medium text-slate-500 sm:text-[12px]">
        البداية
      </span>

      <bdi
        dir="ltr"
        className={`whitespace-nowrap text-[12px] font-black tabular-nums !leading-6 sm:text-[17px] ${
          isBreak
            ? "text-slate-600"
            : "text-[#14876b]"
        }`}
      >
        {opening}
      </bdi>

    </div>

    {isOvernight && (

      <div
        aria-hidden="true"
        className="hidden h-4 sm:block"
      />

    )}

  </div>

  {/* CLOSING TIME */}

  <div className="flex flex-col items-center justify-center">

    <div className="flex items-center justify-center gap-1.5">

      <span className="text-[9px] font-medium text-slate-500 sm:text-[12px]">
        النهاية
      </span>

      <bdi
        dir="ltr"
        className="whitespace-nowrap text-[12px] font-black tabular-nums !leading-6 text-[#176ac8] sm:text-[17px]"
      >
        {closing}
      </bdi>

    </div>

    {isOvernight && (

      <div className="h-4 whitespace-nowrap text-[8px] !leading-4 text-slate-500 sm:text-[10px]">
        اليوم التالي
      </div>

    )}

  </div>

</div>

        {/* SESSION DURATION */}

        <div className="hidden text-center text-[14px] font-bold text-slate-600 sm:block">
          {phase.duration}
        </div>

      </div>

    );
  })}

</div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        يوضح المخطط الجدول العام للتداول
        الممتد في Nasdaq وNYSE Arca خلال
        أيام التداول العادية. تختلف المواعيد
        خلال العطلات، ولا تتوفر جميع الجلسات
        بالضرورة لدى كل وسيط.
      </figcaption>

    </figure>
  );
}

/* =========================================================
   US STOCK MARKET HOLIDAYS — 2027
========================================================= */

const MARKET_HOLIDAYS_2027 = [
  {
    date: "2027-01-01",
    day: "الجمعة",
    name: "رأس السنة الميلادية",
  },
  {
    date: "2027-01-18",
    day: "الاثنين",
    name: "يوم مارتن لوثر كينغ",
  },
  {
    date: "2027-02-15",
    day: "الاثنين",
    name: "يوم الرؤساء",
  },
  {
    date: "2027-03-26",
    day: "الجمعة",
    name: "الجمعة العظيمة",
  },
  {
    date: "2027-05-31",
    day: "الاثنين",
    name: "يوم الذكرى",
  },
  {
    date: "2027-06-18",
    day: "الجمعة",
    name: "عطلة Juneteenth",
  },
  {
    date: "2027-07-05",
    day: "الاثنين",
    name: "عطلة عيد الاستقلال",
  },
  {
    date: "2027-09-06",
    day: "الاثنين",
    name: "عيد العمال",
  },
  {
    date: "2027-11-25",
    day: "الخميس",
    name: "عيد الشكر",
  },
  {
    date: "2027-12-24",
    day: "الجمعة",
    name: "عطلة عيد الميلاد",
  },
];

function HolidayCalendar() {

  return (
    <div className="!my-6 overflow-hidden rounded-[15px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <CalendarDays
          size={25}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !text-white sm:text-[19px]">
            عطلات بورصة نيويورك 2027
          </div>

          <div className="mt-1 text-[10px] text-slate-300 sm:text-[12px]">
            وفق جدول العطلات الرسمي المنشور
          </div>

        </div>

      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_82px_55px] items-center gap-2 bg-[#edf4fc] px-3 py-3 text-center sm:grid-cols-[minmax(0,1fr)_135px_90px] sm:px-5">

        <div className="text-right text-[11px] font-black text-[#102747] sm:text-[13px]">
          العطلة الرسمية
        </div>

        <div className="text-[11px] font-black text-[#102747] sm:text-[13px]">
          التاريخ
        </div>

        <div className="text-[11px] font-black text-[#102747] sm:text-[13px]">
          الحالة
        </div>

      </div>

      <div className="divide-y divide-[#dce6ef]">

        {MARKET_HOLIDAYS_2027.map(
          (holiday, index) => (

            <div
              key={holiday.date}
              className={`grid grid-cols-[minmax(0,1fr)_82px_55px] items-center gap-2 px-3 py-3.5 sm:grid-cols-[minmax(0,1fr)_135px_90px] sm:px-5 ${
                index % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <div className="min-w-0">

                <div className="text-[11px] font-bold leading-6 text-[#102747] sm:text-[13px]">
                  {holiday.name}
                </div>

                <div className="mt-1 text-[10px] text-slate-500 sm:text-[11px]">
                  {holiday.day}
                </div>

              </div>

              <div
                dir="ltr"
                className="whitespace-nowrap text-center text-[10px] font-black tabular-nums text-[#176ac8] sm:text-[13px]"
              >
                {holiday.date}
              </div>

              <div className="rounded-md bg-red-50 px-1 py-2 text-center text-[10px] font-bold text-[#b94c4c] sm:text-[12px]">
                مغلق
              </div>

            </div>

          )
        )}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-center">

        <a
          href="https://www.nyse.com/trade/hours-calendars"
          target="_blank"
          rel="noopener noreferrer"
          className="!inline-flex items-center justify-center gap-2 text-[11px] font-bold !text-[#176ac8] !no-underline hover:!underline sm:text-[12px]"
        >

          عرض التقويم الرسمي لبورصة نيويورك

          <ExternalLink size={14} />

        </a>

      </div>

    </div>
  );
}

/* =========================================================
   EARLY MARKET CLOSURES
========================================================= */

function EarlyCloseCard() {

  return (
    <aside className="!my-6 overflow-hidden rounded-xl border border-amber-200 bg-white">

      <div className="flex items-center gap-3 bg-amber-50 px-4 py-4">

        <Clock3
          size={25}
          className="shrink-0 text-amber-600"
        />

        <div>

          <div className="text-[14px] font-black text-[#102747] sm:text-[17px]">
            أيام الإغلاق المبكر للبورصة
          </div>

          <div className="mt-1 text-[10px] text-amber-800 sm:text-[12px]">
            جلسة تداول الأسهم المختصرة
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 p-3 sm:p-5">

        <div className="rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">
            الإغلاق المبكر
          </div>

          <div
            dir="ltr"
            className="mt-2 text-[30px] font-black !leading-none text-amber-700 sm:text-[40px]"
          >
            13:00
          </div>

          <div className="mt-2 text-[11px] font-bold text-[#102747]">
            بتوقيت نيويورك
          </div>

        </div>

        <div className="rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">
            مدة الجلسة
          </div>

          <div className="mt-2 text-[30px] font-black !leading-none text-[#176ac8] sm:text-[40px]">
            3.5
          </div>

          <div className="mt-2 text-[11px] font-bold text-[#102747]">
            ساعات تداول
          </div>

        </div>

      </div>

      <div className="space-y-3 px-3 pb-4 sm:px-5">

        <div className="rounded-lg border border-[#dce6ef] bg-[#f5f8fc] p-3">

          <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
            الخميس 24 ديسمبر 2026
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600">
            إغلاق مبكر في اليوم السابق لعيد الميلاد.
          </div>

        </div>

        <div className="rounded-lg border border-[#dce6ef] bg-[#f5f8fc] p-3">

          <div className="text-[12px] font-black text-[#102747] sm:text-[14px]">
            الجمعة 26 نوفمبر 2027
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-600">
            إغلاق مبكر في اليوم التالي لعيد الشكر.
          </div>

        </div>

      </div>

      <div className="border-t border-amber-200 bg-amber-50 px-3 py-3 text-center text-[10px] leading-6 text-amber-900 sm:text-[11px]">
        هذه المواعيد تخص جلسة الأسهم الأساسية
        بحسب تقويم بورصة نيويورك. قد تختلف
        مواعيد العقود الأخرى والجلسات الممتدة.
      </div>

    </aside>
  );
}

/* =========================================================
   US STOCK MARKET INDICES
========================================================= */

const US_INDICES = [
  {
    name: "S&P 500",

    title: "ستاندرد آند بورز 500",

    description:
      "مؤشر واسع يتابع أداء مجموعة كبيرة من الشركات الأمريكية الكبرى، ويستخدم على نطاق واسع لقياس أداء سوق الأسهم الأمريكية.",

    symbols: "US500 / SPX500",

    category: "الشركات الأمريكية الكبرى",
  },
  {
    name: "NASDAQ 100",

    title: "ناسداك 100",

    description:
      "يتابع أداء 100 شركة كبيرة غير مالية مدرجة في بورصة ناسداك، ويتميز بحضور بارز لشركات التكنولوجيا.",

    symbols: "US100 / NAS100",

    category: "الشركات غير المالية",
  },
  {
    name: "Dow Jones",

    title: "داو جونز الصناعي",

    description:
      "مؤشر يتابع أداء 30 شركة أمريكية بارزة، ويستخدم طريقة ترجيح تعتمد على أسعار الأسهم.",

    symbols: "US30 / DJ30",

    category: "30 شركة أمريكية",
  },
  {
    name: "Russell 2000",

    title: "راسل 2000",

    description:
      "مؤشر يعكس أداء شريحة واسعة من الشركات الأمريكية ذات القيمة السوقية الصغيرة نسبياً.",

    symbols: "US2000",

    category: "الشركات الصغيرة نسبياً",
  },
];

function USIndicesCards() {

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {US_INDICES.map((index) => (

        <div
          key={index.name}
          className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
        >

          <div className="flex items-center justify-between gap-2 bg-[#102747] px-4 py-3.5">

            <div className="min-w-0">

              <div
                dir="ltr"
                className="text-right text-[17px] font-black text-[#e8bd64] sm:text-[21px]"
              >
                {index.name}
              </div>

              <div className="mt-1 text-[11px] font-bold !text-white sm:text-[13px]">
                {index.title}
              </div>

            </div>

            <BarChart3
              size={26}
              className="shrink-0 text-[#e8bd64]"
            />

          </div>

          <div className="flex flex-1 flex-col p-4">

            <p className="!m-0 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
              {index.description}
            </p>

            <div className="mt-3 flex items-center gap-2 text-[11px] font-bold text-[#102747]">

              <CheckCircle2
                size={15}
                className="shrink-0 text-[#14876b]"
              />

              {index.category}

            </div>

            <div className="mt-4 rounded-lg border border-blue-100 bg-[#edf4fc] p-3 text-center">

              <div className="text-[10px] font-bold text-slate-500">
                أمثلة على رموز التداول
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[17px] font-black text-[#176ac8] sm:text-[20px]"
              >
                {index.symbols}
              </div>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

/* =========================================================
   STOCK MARKET VS FOREX
========================================================= */

function StockMarketForexTable() {

  return (
    <DataTable
      headers={[
        "المقارنة",
        "البورصة الأمريكية",
        "سوق الفوركس",
      ]}
      widths={[
        "30%",
        "35%",
        "35%",
      ]}
      rows={[
        [
          "الأصول المالية",
          "الأسهم والصناديق المتداولة",
          "أزواج العملات",
        ],
        [
          "طبيعة السوق",
          "بورصات منظمة وأسواق تداول متعددة",
          "سوق عالمي لا مركزي",
        ],
        [
          "مدة التداول",
          "6.5 ساعات للجلسة الأساسية",
          "تداول شبه متواصل خلال الأسبوع",
        ],
        [
          "افتتاح نيويورك",
          <Value key="stocks-open">
            09:30
          </Value>,
          <Value key="forex-open">
            08:00
          </Value>,
        ],
        [
          "التداول الممتد",
          "حسب البورصة والوسيط",
          "جلسات عالمية متداخلة",
        ],
        [
          "العطلات الرسمية",
          "وفق تقويم البورصة",
          "حسب السوق والوسيط والسيولة",
        ],
        [
          "الأخبار المؤثرة",
          "الأرباح والفائدة والاقتصاد",
          "الفائدة والتضخم والاقتصاد",
        ],
      ]}
      caption="ساعات افتتاح نيويورك معروضة بالتوقيت المحلي. افتتاح جلسة الفوركس عند 08:00 هو توقيت مرجعي متعارف عليه، وليس افتتاح بورصة مركزية."
    />
  );
}

/* =========================================================
   GLOBAL FOREX MARKET HOURS TOOL
========================================================= */

function MarketHoursCard() {

  const sessions = [
    {
      name: "سيدني",
      code: "au",
    },
    {
      name: "طوكيو",
      code: "jp",
    },
    {
      name: "لندن",
      code: "gb",
    },
    {
      name: "نيويورك",
      code: "us",
    },
  ];

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] p-4 sm:p-5">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 sm:h-14 sm:w-14">

          <Globe2
            size={28}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[16px] font-black !text-white sm:text-[21px]">
            ساعات عمل الأسواق العالمية
          </div>

          <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
            تعرف على مواعيد جلسات الفوركس
            حسب توقيت دولتك
          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-4 sm:p-5">

        {sessions.map((session) => (

          <div
            key={session.code}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#dce6ef] bg-white p-3 text-center"
          >

            <CountryFlag
              code={session.code}
              name={session.name}
            />

            <span className="text-[12px] font-black text-[#102747]">
              {session.name}
            </span>

          </div>

        ))}

      </div>

      <div className="p-3 sm:p-5">

        <Link
          href={LINKS.marketHours}
          className="!flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#176ac8] px-3 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[15px]"
        >

          <Clock3
            size={20}
            className="shrink-0"
          />

          عرض ساعات الأسواق حسب توقيت دولتك

          <ArrowLeft
            size={17}
            className="shrink-0"
          />

        </Link>

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] p-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        تعرض الأداة جلسات سوق الفوركس
        العالمية، ولا تمثل حالة بورصة
        الأسهم الأمريكية أو جدول عطلاتها.
      </div>

    </aside>
  );
}

/* =========================================================
   ECONOMIC NEWS TABLE
========================================================= */

function EconomicNewsTable() {

  return (
    <DataTable
      headers={[
        "الخبر الاقتصادي",
        "أهمية الخبر للسوق الأمريكي",
      ]}
      widths={[
        "37%",
        "63%",
      ]}
      rows={[
        [
          <strong key="fed">
            قرار الفائدة FOMC
          </strong>,
          "يؤثر على تكلفة التمويل وتوقعات تقييمات الشركات.",
        ],
        [
          <strong key="cpi">
            التضخم CPI
          </strong>,
          "يساعد في تشكيل توقعات السياسة النقدية وأسعار الفائدة.",
        ],
        [
          <strong key="nfp">
            الوظائف NFP
          </strong>,
          "يعكس تطورات سوق العمل والنشاط الاقتصادي.",
        ],
        [
          <strong key="gdp">
            الناتج المحلي GDP
          </strong>,
          "يوضح وتيرة النمو الاقتصادي والطلب الإجمالي.",
        ],
        [
          <strong key="retail">
            مبيعات التجزئة
          </strong>,
          "تعكس جانباً مهماً من الإنفاق الاستهلاكي.",
        ],
        [
          <strong key="pmi">
            مؤشرات PMI
          </strong>,
          "تعطي مؤشرات عن نشاط الشركات والقطاع الصناعي والخدمي.",
        ],
        [
          <strong key="earnings">
            أرباح الشركات
          </strong>,
          "قد تؤثر مباشرة على أسعار الأسهم الفردية والقطاعات المرتبطة بها.",
        ],
      ]}
    />
  );
}

/* =========================================================
   ECONOMIC CALENDAR + FED
========================================================= */

function EconomicToolsShowcase() {

  const items = [
    {
      title: "التقويم الاقتصادي",

      subtitle: "Economic Calendar",

      description:
        "تابع مواعيد صدور البيانات الاقتصادية الأمريكية، والنتائج الفعلية وتوقعات الأسواق والقراءات السابقة، وتحليل أثر الأحداث المختارة عند توفر البيانات.",

      features: [
        "التضخم والوظائف الأمريكية",
        "نتائج البيانات وتوقعات الأسواق",
        "تحليل أثر الأخبار الاقتصادية",
      ],

      href: LINKS.economicCalendar,

      button: "عرض التقويم الاقتصادي",

      icon: CalendarDays,
    },
    {
      title: "أسعار الفائدة الأمريكية",

      subtitle: "Federal Reserve — FOMC",

      description:
        "تعرف على سعر الفائدة الأمريكية وقرارات الاحتياطي الفيدرالي ومواعيد الاجتماعات القادمة، وسجل التغيرات التاريخية في السياسة النقدية.",

      features: [
        "مستوى الفائدة الأمريكية",
        "مواعيد اجتماعات الفيدرالي",
        "سجل قرارات أسعار الفائدة",
      ],

      href: LINKS.fed,

      button: "متابعة الفائدة الأمريكية",

      icon: Landmark,
    },
  ];

  return (
    <aside className="!my-7 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="relative overflow-hidden bg-gradient-to-l from-[#102747] to-[#24486c] px-4 py-5 sm:px-6 sm:py-6">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 -top-16 h-48 w-48 rounded-full border-[28px] border-white/5"
        />

        <div className="relative flex items-center gap-3">

          <ChartNoAxesCombined
            size={32}
            className="shrink-0 text-[#e8bd64]"
          />

          <div className="min-w-0 flex-1">

            <div className="text-[16px] font-black !leading-7 !text-white sm:text-[22px]">
              تابع الأخبار قبل افتتاح وول ستريت
            </div>

            <div className="mt-1 text-[11px] leading-6 text-slate-300 sm:text-[13px]">
              أدوات التحليل الاقتصادي من بروكر العرب
            </div>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-5">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.href}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={25} />

                </div>

                <div className="min-w-0 flex-1">

                  <div className="text-[14px] font-black leading-6 text-[#102747] sm:text-[17px]">
                    {item.title}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-right text-[10px] font-semibold leading-5 text-slate-500"
                  >
                    {item.subtitle}
                  </div>

                </div>

              </div>

              <p className="!mb-0 !mt-4 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>

              <div className="mt-4 flex-1 space-y-3">

                {item.features.map(
                  (feature) => (

                    <div
                      key={feature}
                      className="flex items-start gap-2 text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]"
                    >

                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-[#14876b]"
                      />

                      {feature}

                    </div>

                  )
                )}

              </div>

              <Link
                href={item.href}
                className="mt-5 !flex min-h-[45px] items-center justify-center gap-2 rounded-lg bg-[#176ac8] px-2 text-center text-[12px] font-black !text-white !no-underline transition hover:bg-[#1058a9] sm:text-[13px]"
              >

                {item.button}

                <ArrowLeft
                  size={16}
                  className="shrink-0"
                />

              </Link>

            </div>
          );
        })}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 text-center text-[10px] leading-6 text-slate-500 sm:text-[11px]">
        تابع البيانات الاقتصادية وفق مواعيد
        صدورها الفعلية. لا يشمل التقويم بالضرورة
        جميع إعلانات الشركات أو نتائج أرباحها.
      </div>

    </aside>
  );
}

/* =========================================================
   INTRADAY MARKET ACTIVITY
========================================================= */

const MARKET_ACTIVITY = [
  {
    title: "بداية الجلسة",

    time: "09:30 – 10:30",

    subtitle: "Opening Hour",

    description:
      "تفاعل مع الأخبار الصادرة قبل الافتتاح وتنفيذ الأوامر المتراكمة خلال الليل. قد تشهد بعض الأسهم تحركات سريعة.",

    icon: TrendingUp,

    color: "bg-[#edf4fc] text-[#176ac8]",
  },
  {
    title: "منتصف الجلسة",

    time: "10:30 – 15:00",

    subtitle: "Midday Trading",

    description:
      "تختلف مستويات النشاط بين الأسهم، وقد تهدأ وتيرة التداول في بعض الفترات ما لم تظهر أخبار أو أحداث جديدة.",

    icon: Sun,

    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "الساعة الأخيرة",

    time: "15:00 – 16:00",

    subtitle: "Closing Hour",

    description:
      "قد يزداد النشاط مع إعادة موازنة المحافظ وتنفيذ أوامر الإغلاق وتسوية بعض المراكز قبل نهاية الجلسة الأساسية.",

    icon: Timer,

    color: "bg-emerald-50 text-[#14876b]",
  },
];

function MarketActivityCards() {

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-3">

      {MARKET_ACTIVITY.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
          >

            <div className="bg-[#102747] px-4 py-3 text-center">

              <div className="text-[14px] font-black !text-white sm:text-[16px]">
                {item.title}
              </div>

              <div
                dir="ltr"
                className="mt-1 text-[10px] text-slate-300"
              >
                {item.subtitle}
              </div>

            </div>

            <div className="flex flex-1 flex-col items-center p-4">

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
              >

                <Icon size={25} />

              </div>

              <div
                dir="ltr"
                className="mt-3 text-center text-[23px] font-black text-[#176ac8]"
              >
                {item.time}
              </div>

              <div className="mt-1 text-[10px] text-slate-500">
                بتوقيت نيويورك
              </div>

              <p className="!mb-0 !mt-4 flex-1 text-center text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                {item.description}
              </p>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   REAL STOCKS VS STOCK CFDS
========================================================= */

function StocksCFDsComparison() {

  return (
    <div className="!my-6">

      <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

        {[
          {
            name: "Real Stocks",

            title: "الأسهم الحقيقية",

            description:
              "شراء أسهم فعلية يمثل امتلاك حصة في الشركة وفق نوع السهم وشروط حساب الاستثمار والحفظ.",

            features: [
              "ملكية الأسهم وفق هيكل الحساب",
              "قد تتوفر توزيعات أرباح",
              "التداول وفق ساعات السوق المتاحة",
              "حقوق المساهمين حسب نوع الملكية",
            ],

            icon: Building2,
          },
          {
            name: "Stock CFDs",

            title: "عقود الفروقات على الأسهم",

            description:
              "عقد مالي يتتبع تغير سعر الأصل دون امتلاك السهم الفعلي، وقد يسمح باستخدام الرافعة المالية.",

            features: [
              "عدم امتلاك السهم الفعلي",
              "قد تتوفر رافعة مالية",
              "إمكانية وجود تكاليف تمويل ليلي",
              "ساعات تداول يحددها الوسيط",
            ],

            icon: ArrowLeftRight,
          },
        ].map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce6ef] bg-white"
            >

              <div className="flex items-center gap-3 bg-[#102747] px-4 py-4">

                <Icon
                  size={24}
                  className="shrink-0 text-[#e8bd64]"
                />

                <div>

                  <div className="text-[14px] font-black !text-white sm:text-[16px]">
                    {item.title}
                  </div>

                  <div
                    dir="ltr"
                    className="mt-1 text-right text-[11px] text-slate-300"
                  >
                    {item.name}
                  </div>

                </div>

              </div>

              <div className="flex flex-1 flex-col p-4">

                <p className="!m-0 flex-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                  {item.description}
                </p>

                <div className="mt-4 space-y-3">

                  {item.features.map(
                    (feature) => (

                      <div
                        key={feature}
                        className="flex items-start gap-2 text-[11px] font-bold leading-6 text-[#102747] sm:text-[12px]"
                      >

                        <CheckCircle2
                          size={16}
                          className="mt-1 shrink-0 text-[#176ac8]"
                        />

                        {feature}

                      </div>

                    )
                  )}

                </div>

              </div>

            </div>
          );
        })}

      </div>

      <DataTable
        headers={[
          "المقارنة",
          "الأسهم الحقيقية",
          "عقود الفروقات",
        ]}
        widths={[
          "30%",
          "35%",
          "35%",
        ]}
        rows={[
          [
            "الملكية",
            "امتلاك سهم فعلي",
            "لا توجد ملكية مباشرة للسهم",
          ],
          [
            "الرافعة المالية",
            "تعتمد على نوع الحساب",
            "قد تتوفر وفق شروط الوسيط",
          ],
          [
            "ساعات التداول",
            "حسب السوق والوصول المتاح",
            "حسب مواصفات العقد",
          ],
          [
            "الأرباح الموزعة",
            "قد يستحقها المساهم",
            "قد تطبق تعديلات نقدية",
          ],
          [
            "التمويل الليلي",
            "يعتمد على استخدام الهامش",
            "قد يطبق على المراكز المفتوحة",
          ],
          [
            "التداول الممتد",
            "حسب السوق والوسيط",
            "ليس متاحاً تلقائياً",
          ],
        ]}
        caption="تختلف الشروط والمخاطر والحماية التنظيمية حسب الأداة المالية والوسيط والكيان القانوني."
      />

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
      className="!my-5 !flex min-w-0 items-center gap-3 rounded-xl border border-blue-100 bg-[#f5f8fc] p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:gap-4 sm:p-5"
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
   FINAL PLATFORM LINKS
========================================================= */

const PLATFORM_SECTIONS = [
  {
    title: "التقويم الاقتصادي",

    description:
      "تابع الأخبار والبيانات الاقتصادية المؤثرة على الأسواق.",

    href: LINKS.economicCalendar,

    icon: CalendarDays,
  },
  {
    title: "الفائدة الأمريكية",

    description:
      "تابع قرارات الفيدرالي وتطورات السياسة النقدية.",

    href: LINKS.fed,

    icon: Landmark,
  },
  {
    title: "ساعات الأسواق العالمية",

    description:
      "تعرف على مواعيد جلسات الفوركس حسب توقيت دولتك.",

    href: LINKS.marketHours,

    icon: Clock3,
  },
  {
    title: "مقارنة شركات التداول",

    description:
      "قارن تقييمات الشركات وشروط التداول والتراخيص.",

    href: LINKS.compare,

    icon: ArrowLeftRight,
  },
  {
    title: "مقارنة حسابات التداول",

    description:
      "اطلع على أنواع الحسابات والتكاليف ومواصفات التداول.",

    href: LINKS.compareAccounts,

    icon: Layers3,
  },
  {
    title: "تراخيص شركات التداول",

    description:
      "تعرف على الجهات الرقابية وكيفية التحقق من التراخيص.",

    href: LINKS.licenses,

    icon: ShieldCheck,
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
            className="!flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-white p-3.5 !no-underline transition hover:border-blue-300 hover:bg-blue-50 sm:p-4"
          >

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-12 sm:w-12">

              <Icon size={23} />

            </span>

            <div className="min-w-0 flex-1">

              <div className="text-[13px] font-black !text-[#102747] sm:text-[15px]">
                {item.title}
              </div>

              <div className="mt-1 text-[11px] leading-6 text-slate-500 sm:text-[12px]">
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
   OFFICIAL SOURCES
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
        __html: JSON.stringify(schema).replace(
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

export default async function USStockMarketHoursPage() {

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
              متى تفتح وتغلق البورصة الأمريكية؟
            </Strong>{" "}
            تبدأ جلسة التداول الأساسية في
            بورصة نيويورك وناسداك الساعة
            التاسعة والنصف صباحاً، وتنتهي
            الساعة الرابعة مساءً بتوقيت
            نيويورك المحلي، من الاثنين
            إلى الجمعة، باستثناء العطلات
            الرسمية وأيام الإغلاق المبكر.
          </Paragraph>

          <Paragraph>
            وتختلف مواعيد افتتاح السوق
            الأمريكي بالنسبة للمتداولين
            في السعودية والكويت والإمارات
            وبقية الدول العربية بسبب
            الانتقال بين التوقيت الصيفي
            والشتوي في الولايات المتحدة.
          </Paragraph>

          <Paragraph>
            وفي هذا الدليل من بروكر العرب،
            نستعرض ساعات تداول الأسهم
            الأمريكية بتوقيت الدول العربية،
            والفرق بين بورصة نيويورك وناسداك،
            ومواعيد التداول الممتد، وعطلات
            البورصة الأمريكية، وأهم الأخبار
            الاقتصادية التي تؤثر على حركة
            الأسهم والمؤشرات.
          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1
          REGULAR STOCK MARKET HOURS
      ===================================================== */}

      <ArticleSection
        id="us-market-opening-hours"
        eyebrow="ساعات تداول الأسهم الأمريكية"
        title="متى تفتح وتغلق البورصة الأمريكية؟"
      >

        <Paragraph>
          تعمل الجلسة الأساسية للأسهم في
          بورصة نيويورك NYSE وبورصة ناسداك
          NASDAQ وفق التوقيت الشرقي
          للولايات المتحدة Eastern Time،
          والذي يعرف اختصاراً باسم ET.
        </Paragraph>

        <USMarketOverview />

        <Paragraph>
          تستمر جلسة التداول الأساسية
          ست ساعات ونصف، وتعد الفترة
          المرجعية لافتتاح السوق وإغلاقه
          وتحديد أسعار الإغلاق الرسمية
          للأسهم.
        </Paragraph>

        <Paragraph>
          وقد تتوفر إمكانية تداول بعض
          الأسهم خارج هذه الساعات من
          خلال جلسات التداول الممتدة،
          لكن ذلك يعتمد على البورصة
          ونوع الأداة المالية والوسيط
          الذي يوفر الوصول إلى السوق.
        </Paragraph>

        <Note title="ساعات تداول الأسهم ليست ساعات الفوركس">
          لا ينبغي الخلط بين افتتاح البورصة
          الأمريكية في الساعة 9:30 صباحاً
          وافتتاح جلسة نيويورك في سوق
          الفوركس، الذي يعتمد عادة توقيتاً
          مرجعياً يبدأ عند الساعة الثامنة
          صباحاً بتوقيت نيويورك.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2
          ARAB COUNTRY HOURS
      ===================================================== */}

      <ArticleSection
        id="arab-country-hours"
        eyebrow="مواعيد السوق الأمريكي بالتوقيت المحلي"
        title="مواعيد فتح وإغلاق البورصة الأمريكية بتوقيت الدول العربية"
      >

        <Paragraph>
          يعتمد توقيت افتتاح وإغلاق
          السوق الأمريكي بالنسبة للدول
          العربية على فارق التوقيت
          بين نيويورك والدولة التي
          يتواجد فيها المتداول.
        </Paragraph>

        <Paragraph>
          يوضح الجدول التالي ساعات
          الجلسة الأساسية للبورصة
          الأمريكية خلال التوقيت الصيفي
          والشتوي الأمريكي، بالتوقيت
          المحلي لكل دولة.
        </Paragraph>

        <USMarketCountryHours />

        <SubHeading>
          مواعيد البورصة الأمريكية بتوقيت السعودية والكويت
        </SubHeading>

        <Paragraph>
          تفتح البورصة الأمريكية الساعة
          4:30 عصراً بتوقيت السعودية
          والكويت خلال التوقيت الصيفي
          الأمريكي، وتغلق الساعة
          11:00 مساءً.
        </Paragraph>

        <Paragraph>
          أما خلال التوقيت الشتوي الأمريكي،
          فتبدأ الجلسة الساعة 5:30 مساءً
          وتنتهي عند منتصف الليل بالتوقيت
          المحلي للسعودية والكويت.
        </Paragraph>

        <SubHeading>
          مواعيد البورصة الأمريكية بتوقيت الإمارات وعُمان
        </SubHeading>

        <Paragraph>
          تفتح البورصة الأمريكية الساعة
          5:30 مساءً بتوقيت الإمارات
          وعُمان خلال الصيف الأمريكي،
          وتنتهي الجلسة عند منتصف الليل.
        </Paragraph>

        <Paragraph>
          وفي الشتاء الأمريكي، تبدأ
          الجلسة الساعة 6:30 مساءً
          وتنتهي الساعة الواحدة بعد
          منتصف الليل في اليوم التالي.
        </Paragraph>

        <Note title="اختلاف التوقيت المحلي بين الدول">
          يشير الصيف والشتاء في الجدول
          إلى التوقيت الأمريكي، وليس
          الفصول المحلية للدول العربية.
          وقد تختلف طريقة تحويل الساعات
          في الدول التي تغير توقيتها
          المحلي خلال العام.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 3
          DAYLIGHT SAVING TIME
      ===================================================== */}

      <ArticleSection
        id="daylight-saving-time"
        eyebrow="فارق التوقيت بين نيويورك والدول العربية"
        title="كيف يؤثر التوقيت الصيفي والشتوي على مواعيد البورصة الأمريكية؟"
      >

        <Paragraph>
          تستخدم نيويورك التوقيت الشرقي
          القياسي EST خلال جزء من العام،
          والتوقيت الشرقي الصيفي EDT
          خلال الفترة الأخرى.
        </Paragraph>

        <DaylightSavingCards />

        <Paragraph>
          خلال التوقيت الشتوي، تكون
          نيويورك متأخرة عن التوقيت
          العالمي UTC بخمس ساعات،
          بينما ينخفض الفارق إلى أربع
          ساعات خلال التوقيت الصيفي.
        </Paragraph>

        <DataTable
          headers={[
            "التوقيت",
            "افتتاح السوق UTC",
            "إغلاق السوق UTC",
          ]}
          rows={[
            [
              "الصيف الأمريكي EDT",
              <Value key="summer-open">
                13:30
              </Value>,
              <Value key="summer-close">
                20:00
              </Value>,
            ],
            [
              "الشتاء الأمريكي EST",
              <Value key="winter-open">
                14:30
              </Value>,
              <Value key="winter-close">
                21:00
              </Value>,
            ],
          ]}
          caption="لا تتغير ساعة افتتاح الجلسة الأساسية بتوقيت نيويورك المحلي، وإنما يتغير فارق التوقيت مع بقية الدول."
        />

        <Paragraph>
          تبدأ فترة التوقيت الصيفي
          الأمريكي عادة في الأحد الثاني
          من شهر مارس، وتنتهي في الأحد
          الأول من نوفمبر.
        </Paragraph>

        <Paragraph>
          ولذلك يجب الانتباه إلى تغيير
          الساعة خلال هذه الفترات،
          خصوصاً عند متابعة مواعيد
          الأخبار الاقتصادية أو أوامر
          التداول المرتبطة بافتتاح
          السوق الأمريكي وإغلاقه.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4
          NYSE VS NASDAQ
      ===================================================== */}

      <ArticleSection
        id="nyse-vs-nasdaq"
        eyebrow="أسواق الأسهم الأمريكية"
        title="ما الفرق بين بورصة نيويورك NYSE وبورصة ناسداك؟"
      >

        <Paragraph>
          يشير مصطلح البورصة الأمريكية
          بصورة عامة إلى مجموعة من
          البورصات والأسواق التي يتم
          فيها تداول الأوراق المالية.
          وتعد بورصة نيويورك وناسداك
          من أبرز هذه البورصات.
        </Paragraph>

        <ExchangeComparisonCards />

        <Paragraph>
          تتوافق ساعات الجلسة الأساسية
          في البورصتين، لكنهما تختلفان
          في بعض آليات التداول والإدراج
          والتشغيل، وقد تختلف أيضاً
          مواعيد الجلسات الممتدة.
        </Paragraph>

        <SubHeading>
          هل ناسداك بورصة أم مؤشر مالي؟
        </SubHeading>

        <Paragraph>
          يجب التمييز بين بورصة ناسداك
          التي يتم إدراج وتداول الأسهم
          فيها، ومؤشرات مثل Nasdaq
          Composite وNasdaq-100 التي
          تستخدم لقياس أداء مجموعات
          محددة من الشركات.
        </Paragraph>

        <Paragraph>
          ولا يعني تداول عقد على مؤشر
          ناسداك 100 شراء جميع الأسهم
          التي تدخل في تكوين المؤشر.
          ويعتمد ذلك على نوع المنتج
          المالي المستخدم وطريقة
          التعرض لحركة المؤشر.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5
          FIRST BROKER GROUP
          CAPITAL.COM — EXNESS — XS
      ===================================================== */}

      <ArticleSection
        id="us-stock-trading-brokers"
        eyebrow="شركات تداول الأسواق الأمريكية"
        title="شركات تداول الأسهم والمؤشرات الأمريكية"
      >

        <Paragraph>
          توفر بعض شركات التداول إمكانية
          التعرض لحركة الأسهم والمؤشرات
          الأمريكية من خلال عقود الفروقات
          أو منتجات مالية أخرى.
        </Paragraph>

        <Paragraph>
          وتختلف الأدوات المتاحة وساعات
          تداولها ومواصفات العقود حسب
          الوسيط والكيان التنظيمي ونوع
          الحساب الذي يستخدمه المتداول.
        </Paragraph>

        <BrokerShowcase
          brokers={firstGroup}
          variant="stocks"
        />

        <Paragraph>
          قبل فتح الحساب، تحقق من توفر
          الأداة المالية التي تريد
          تداولها، سواء كانت سهماً
          فعلياً أو عقد فروقات على
          سهم أو مؤشر أمريكي.
        </Paragraph>

        <Paragraph>
          يمكنك الاستفادة من قسم{" "}
          <InternalLink href={LINKS.brokers}>
            تقييمات شركات التداول
          </InternalLink>
          {" "}للتعرف على تراخيص الشركات
          وحساباتها ومنصات التداول
          والأدوات المالية المتاحة لديها.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 6
          PRE-MARKET AND AFTER-HOURS
      ===================================================== */}

      <ArticleSection
        id="extended-trading-hours"
        eyebrow="ساعات التداول الممتدة"
        title="ما هو التداول قبل افتتاح السوق الأمريكي وبعد إغلاقه؟"
      >

        <Paragraph>
          لا تقتصر إمكانية تداول الأسهم
          الأمريكية المؤهلة على ساعات
          الجلسة الأساسية. فقد توفر بعض
          البورصات ومنصات التداول ساعات
          إضافية قبل الافتتاح وبعد الإغلاق.
        </Paragraph>

        <ExtendedTradingCards />

        <SubHeading>
          ما أهمية التداول قبل افتتاح البورصة؟
        </SubHeading>

        <Paragraph>
          قد تصدر بعض نتائج الشركات
          والبيانات الاقتصادية الأمريكية
          قبل بداية جلسة الأسهم الأساسية.
          ويمكن أن تتغير أسعار الأسهم
          خلال التداول الممتد استجابة
          لهذه المعلومات.
        </Paragraph>

        <SubHeading>
          ماذا يحدث بعد إغلاق السوق الأمريكي؟
        </SubHeading>

        <Paragraph>
          قد تعلن بعض الشركات نتائجها
          المالية بعد الإغلاق الرسمي،
          مما يؤدي إلى تغير أسعار
          الأسهم خلال فترة التداول
          بعد الإغلاق.
        </Paragraph>

        <Paragraph>
          ومع ذلك، قد تكون السيولة في
          بعض الأسهم أقل خارج الجلسة
          الأساسية، وقد يتسع الفرق
          بين سعري الشراء والبيع.
        </Paragraph>

        <Note title="مخاطر التداول خارج الجلسة الأساسية">
          لا يعني توفر ساعات تداول إضافية
          أن ظروف التنفيذ ستكون مماثلة
          للجلسة الأساسية. قد تكون بعض
          أنواع الأوامر غير متاحة، وقد
          تختلف السيولة والأسعار بين
          منصات التنفيذ.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 7
          23-HOUR TRADING
      ===================================================== */}

      <ArticleSection
        id="23-hour-trading"
        eyebrow="التداول الأمريكي الممتد 23/5"
        title="هل أصبحت البورصة الأمريكية تعمل 23 ساعة يومياً؟"
      >

        <Paragraph>
          شهدت أسواق الأسهم الأمريكية
          تطوراً مهماً في ديسمبر 2026
          مع بدء تطبيق ساعات تداول
          ممتدة في Nasdaq وNYSE Arca،
          تتيح التداول لمدة تصل إلى
          23 ساعة خلال يوم التداول.
        </Paragraph>

        <Paragraph>
          بدأ تطبيق الجدول الجديد مساء
          الأحد 6 ديسمبر 2026، مع
          الاحتفاظ بمواعيد افتتاح وإغلاق
          الجلسة الأساسية المعتادة من
          9:30 صباحاً إلى 4:00 مساءً
          بتوقيت نيويورك.
        </Paragraph>

        <TradingTimeline />

        <SubHeading>
          متى يبدأ أسبوع التداول الممتد ومتى ينتهي؟
        </SubHeading>

        <Paragraph>
          وفق الجدول المعتاد للتداول
          الممتد في هذه الأسواق، يبدأ
          أسبوع التداول مساء الأحد
          عند الساعة التاسعة بتوقيت
          نيويورك، وينتهي مساء الجمعة
          عند الساعة الثامنة، مع
          فترة توقف يومية بين الجلسات
          خلال أيام العمل.
        </Paragraph>

        <Paragraph>
          وتخصص الفترة من الساعة
          الثامنة إلى التاسعة مساءً
          لأعمال المعالجة والانتقال
          إلى يوم التداول التالي.
          وقد تتغير المواعيد عند
          حلول العطلات الرسمية.
        </Paragraph>

        <SubHeading>
          هل يستطيع جميع المتداولين استخدام هذه الساعات؟
        </SubHeading>

        <Paragraph>
          لا. يعتمد الوصول إلى التداول
          الليلي والممتد على عضوية
          السوق والخدمات التي يقدمها
          الوسيط والأدوات المالية
          المؤهلة للتداول.
        </Paragraph>

        <Paragraph>
          كما أن NYSE Arca تختلف عن
          سوق NYSE الرئيسي. ولذلك لا
          يعني توسيع ساعات تداول NYSE
          Arca أن جميع أسواق مجموعة
          بورصة نيويورك تعمل تلقائياً
          لمدة 23 ساعة يومياً.
        </Paragraph>

        <div className="!my-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-[#edf4fc] p-4">

          <Info
            size={22}
            className="mt-1 shrink-0 text-[#176ac8]"
          />

          <div className="min-w-0 flex-1">

            <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
              المصدر الرسمي للتداول الممتد
            </div>

            <p className="!mb-0 !mt-1 text-[12px] leading-7 text-slate-600">
              يمكنك الاطلاع على تفاصيل
              نظام التداول الممتد ومواعيد
              التشغيل من خلال الموقع
              الرسمي لبورصة ناسداك.
            </p>

            <a
              href="https://www.nasdaq.com/23-5-trading"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 !inline-flex items-center gap-2 text-[12px] font-black !text-[#176ac8] !no-underline hover:!underline"
            >

              Nasdaq 23/5 Trading

              <ExternalLink size={14} />

            </a>

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 8
          HOLIDAYS
      ===================================================== */}

      <ArticleSection
        id="us-stock-market-holidays"
        eyebrow="إجازات سوق الأسهم الأمريكية"
        title="عطلات البورصة الأمريكية ومواعيد الإغلاق المبكر لعام 2027"
      >

        <Paragraph>
          تعمل جلسة الأسهم الأمريكية
          الأساسية عادة من الاثنين إلى
          الجمعة، إلا أن البورصات تغلق
          خلال عدد من العطلات الرسمية
          المقررة في تقويم التداول.
        </Paragraph>

        <Paragraph>
          ويختلف تاريخ بعض العطلات
          من عام إلى آخر. وقد يتم
          اعتماد يوم عمل بديل للعطلة
          عندما يصادف موعدها يوم
          السبت أو الأحد، وفق قواعد
          البورصة.
        </Paragraph>

        <HolidayCalendar />

        <Note title="تأثير العطلات الرسمية على التداول الليلي">
  لا يقتصر تأثير العطلات على جلسة
  التداول الأساسية. وفق تقويم NYSE
  Arca، لا تبدأ جلسة التداول الليلي
  المعتادة في مساء اليوم السابق
  للعطلة الرسمية. وقد يستأنف التداول
  في مساء يوم العطلة عند الساعة
  التاسعة بتوقيت نيويورك، ما لم
  ينص جدول البورصة على موعد مختلف.
  لذلك ينبغي التحقق من التقويم الرسمي
  قبل التداول خلال فترات العطلات.
</Note>

        <SubHeading>
          متى تغلق البورصة الأمريكية مبكراً؟
        </SubHeading>

        <Paragraph>
          توجد أيام لا تكون فيها
          البورصة مغلقة طوال اليوم،
          لكنها تنهي جلسة التداول
          الأساسية قبل موعد الإغلاق
          المعتاد.
        </Paragraph>

        <EarlyCloseCard />

        <Paragraph>
          يؤدي الإغلاق عند الساعة
          الواحدة ظهراً بتوقيت نيويورك
          إلى انتهاء الجلسة قبل ثلاث
          ساعات من موعدها المعتاد.
        </Paragraph>

        <DataTable
          headers={[
            "الدولة",
            "الإغلاق المبكر صيفاً",
            "الإغلاق المبكر شتاءً",
          ]}
          rows={[
            [
              "السعودية والكويت",
              <Value key="sa-early-s">
                20:00
              </Value>,
              <Value key="sa-early-w">
                21:00
              </Value>,
            ],
            [
              "الإمارات وعُمان",
              <Value key="ae-early-s">
                21:00
              </Value>,
              <Value key="ae-early-w">
                22:00
              </Value>,
            ],
            [
              "قطر والأردن والعراق والبحرين",
              <Value key="ar-early-s">
                20:00
              </Value>,
              <Value key="ar-early-w">
                21:00
              </Value>,
            ],
          ]}
          caption="تحويل توقيت إغلاق الجلسة الأساسية عند 13:00 بتوقيت نيويورك، في حال وجود يوم إغلاق مبكر خلال الفترة الزمنية المعنية."
        />

        <Note title="تحقق من جدول العطلات قبل التداول">
          يعتمد جدول عام 2027 المعروض
          على التقويم المنشور لبورصة
          نيويورك. ينبغي مراجعة الموقع
          الرسمي للسوق والوسيط للتأكد
          من أي تعديلات أو إغلاقات
          استثنائية أو تغيرات في ساعات
          تداول العقود والجلسات الممتدة.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 9
          US STOCK MARKET INDICES
      ===================================================== */}

      <ArticleSection
        id="us-stock-market-indices"
        eyebrow="مؤشرات الأسهم الأمريكية"
        title="ما أهم مؤشرات البورصة الأمريكية التي يتابعها المتداولون؟"
      >

        <Paragraph>
          تساعد مؤشرات الأسهم الأمريكية
          المستثمرين والمتداولين على
          متابعة الأداء العام لمجموعات
          من الشركات، بدلاً من الاعتماد
          على حركة سهم واحد لفهم
          اتجاه السوق.
        </Paragraph>

        <USIndicesCards />

        <Paragraph>
          يستخدم المتداولون هذه المؤشرات
          لمتابعة أداء قطاعات مختلفة
          من الاقتصاد الأمريكي. وقد
          تتفاوت تحركاتها بسبب اختلاف
          الشركات المكونة لكل مؤشر
          وطريقة احتساب قيمته.
        </Paragraph>

        <SubHeading>
          هل تتداول المؤشرات الأمريكية خارج ساعات البورصة؟
        </SubHeading>

        <Paragraph>
          قد تتوفر عقود آجلة أو عقود
          فروقات مرتبطة بالمؤشرات
          الأمريكية خلال ساعات تختلف
          عن الجلسة الأساسية للأسهم.
        </Paragraph>

        <Paragraph>
          ولذلك ينبغي مراجعة مواصفات
          العقد ومواعيد افتتاحه وإغلاقه
          لدى الوسيط، وعدم افتراض أن
          جميع الأدوات المرتبطة بمؤشر
          معين تتبع ساعات البورصة نفسها.
        </Paragraph>

        <Note title="رموز المؤشرات تختلف بين منصات التداول">
          الرموز US500 وNAS100 وUS30
          وUS2000 أمثلة على التسميات
          المستخدمة لدى بعض الوسطاء.
          وقد تختلف أسماء الرموز ونوع
          العقود وساعات التداول وطريقة
          التسعير من منصة إلى أخرى.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 10
          STOCK MARKET VS FOREX
      ===================================================== */}

      <ArticleSection
        id="stock-market-vs-forex"
        eyebrow="الفرق بين الأسواق المالية"
        title="ما الفرق بين مواعيد البورصة الأمريكية وسوق الفوركس؟"
      >

        <Paragraph>
          تختلف طبيعة عمل سوق الأسهم
          الأمريكية عن سوق الفوركس.
          ففي حين يتم تداول الأسهم
          في بورصات وأسواق منظمة
          وفق جداول محددة، يعمل
          سوق العملات الأجنبية من
          خلال شبكة عالمية من البنوك
          والمؤسسات ومزودي السيولة.
        </Paragraph>

        <StockMarketForexTable />

        <Paragraph>
          عندما تفتح جلسة نيويورك
          للفوركس، تكون جلسة لندن
          لا تزال نشطة عادة، مما
          يؤدي إلى فترة تداخل بين
          النشاط المالي الأوروبي
          والأمريكي.
        </Paragraph>

        <Paragraph>
          لكن افتتاح جلسة نيويورك
          للفوركس لا يعني أن بورصة
          الأسهم الأمريكية قد افتتحت،
          إذ تبدأ جلسة الأسهم الأساسية
          عادة بعد ذلك بساعة ونصف.
        </Paragraph>

        <RelatedArticle
          href={LINKS.londonSession}
          title="جلسة لندن للفوركس – ساعات التداول وأهم العملات"
          description="تعرف على مواعيد جلسة لندن بتوقيت الدول العربية وفترة التداخل مع جلسة نيويورك وأهم أزواج العملات."
        />

        <RelatedArticle
          href={LINKS.forexMarketHours}
          title="متى يفتح ويغلق سوق الفوركس؟"
          description="دليل ساعات تداول العملات الأجنبية والجلسات العالمية الرئيسية خلال أسبوع التداول."
        />

      </ArticleSection>

      {/* =====================================================
          SECTION 11
          GLOBAL MARKET HOURS TOOL
      ===================================================== */}

      <ArticleSection
        id="global-market-hours"
        eyebrow="متابعة جلسات التداول العالمية"
        title="كيف تتابع ساعات عمل الأسواق المالية حسب توقيت دولتك؟"
      >

        <Paragraph>
          يعتمد توقيت جلسات الأسواق
          المالية على المنطقة الزمنية
          التي يعمل فيها كل مركز
          مالي، بالإضافة إلى التوقيت
          الصيفي والشتوي المحلي.
        </Paragraph>

        <Paragraph>
          ويمكن للمتداولين في سوق
          العملات الأجنبية متابعة
          مواعيد جلسات سيدني وطوكيو
          ولندن ونيويورك من خلال
          أداة ساعات الأسواق العالمية.
        </Paragraph>

        <MarketHoursCard />

        <Paragraph>
          تساعد هذه الأداة على معرفة
          جلسات الفوركس المفتوحة ومواعيد
          بدايتها ونهايتها وفق التوقيت
          المحلي المختار.
        </Paragraph>

        <Paragraph>
          أما لمعرفة حالة بورصة الأسهم
          الأمريكية تحديداً، فينبغي
          الرجوع إلى جدول ساعات التداول
          والعطلات الرسمية للبورصة،
          بالإضافة إلى مواعيد الأداة
          المالية لدى الوسيط.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 12
          ECONOMIC NEWS AND FED
      ===================================================== */}

      <ArticleSection
        id="economic-news"
        eyebrow="الأخبار الاقتصادية وسوق الأسهم"
        title="ما أهم الأخبار الاقتصادية المؤثرة على البورصة الأمريكية؟"
      >

        <Paragraph>
          تتأثر أسعار الأسهم الأمريكية
          بعوامل متعددة، تشمل نتائج
          أعمال الشركات والبيانات
          الاقتصادية والسياسة النقدية
          وتوقعات المستثمرين بشأن
          النمو والأرباح المستقبلية.
        </Paragraph>

        <EconomicNewsTable />

        <SubHeading>
          لماذا يتابع المستثمرون الأخبار قبل افتتاح السوق الأمريكي؟
        </SubHeading>

        <Paragraph>
          تصدر العديد من البيانات
          الاقتصادية الأمريكية المهمة
          عند الساعة 8:30 صباحاً
          بتوقيت نيويورك، أي قبل
          افتتاح جلسة الأسهم الأساسية
          بساعة واحدة، وفق الجدول
          المقرر لكل مؤشر اقتصادي.
        </Paragraph>

        <Paragraph>
          وقد تتفاعل العقود الآجلة
          والأسهم المتاحة للتداول
          الممتد مع هذه البيانات،
          مما قد يؤثر على مستويات
          الأسعار عند افتتاح الجلسة
          الأساسية.
        </Paragraph>

        <EconomicToolsShowcase />

        <SubHeading>
          كيف تؤثر قرارات الفيدرالي على البورصة الأمريكية؟
        </SubHeading>

        <Paragraph>
          تؤثر أسعار الفائدة على
          تكلفة اقتراض الشركات وقيمة
          التدفقات النقدية المستقبلية
          وتوقعات المستثمرين بشأن
          النشاط الاقتصادي.
        </Paragraph>

        <Paragraph>
          وقد يؤدي ارتفاع الفائدة
          إلى زيادة تكلفة التمويل
          والضغط على تقييمات بعض
          الأسهم، بينما قد يدعم
          انخفاضها النشاط الاقتصادي
          في ظروف معينة.
        </Paragraph>

        <Paragraph>
          ومع ذلك، لا ترتفع الأسهم
          دائماً عند خفض الفائدة،
          ولا تنخفض بالضرورة عند
          رفعها، لأن الأسواق تتفاعل
          أيضاً مع التوقعات والأسباب
          التي دفعت البنك المركزي
          إلى اتخاذ القرار.
        </Paragraph>

        <Paragraph>
          تابع{" "}
          <InternalLink href={LINKS.fed}>
            أسعار الفائدة الأمريكية
          </InternalLink>
          {" "}ومواعيد اجتماعات الفيدرالي،
          واستخدم{" "}
          <InternalLink href={LINKS.economicCalendar}>
            التقويم الاقتصادي
          </InternalLink>
          {" "}لمتابعة مواعيد البيانات
          الاقتصادية المتاحة قبل
          افتتاح السوق وخلال الجلسة.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 13
          MARKET ACTIVITY
      ===================================================== */}

      <ArticleSection
        id="market-activity"
        eyebrow="السيولة والتقلبات في السوق الأمريكي"
        title="متى يكون سوق الأسهم الأمريكي أكثر نشاطاً؟"
      >

        <Paragraph>
          تختلف مستويات السيولة والنشاط
          خلال يوم التداول، وقد تشهد
          الأسهم والمؤشرات تحركات
          ملحوظة عند بداية الجلسة
          الأساسية أو قرب إغلاقها.
        </Paragraph>

        <MarketActivityCards />

        <SubHeading>
          لماذا تتغير الأسعار عند افتتاح البورصة؟
        </SubHeading>

        <Paragraph>
          قد تتراكم أوامر التداول
          والمعلومات الجديدة خلال
          الفترة التي تسبق الافتتاح.
          وعندما تبدأ الجلسة الأساسية،
          يتم تنفيذ عدد من هذه الأوامر
          وفق آليات السوق.
        </Paragraph>

        <Paragraph>
          ويمكن أن يختلف سعر افتتاح
          السهم عن سعر إغلاقه في
          الجلسة السابقة بسبب الأخبار
          أو نتائج الأرباح أو التغيرات
          في توقعات المستثمرين.
        </Paragraph>

        <SubHeading>
          ما مخاطر التداول خلال أوقات النشاط المرتفع؟
        </SubHeading>

        <div className="!my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {[
            {
              title: "التقلبات السعرية",

              description:
                "قد تتحرك أسعار الأسهم والمؤشرات بسرعة عند صدور الأخبار أو افتتاح الجلسة.",
            },
            {
              title: "اتساع السبريد",

              description:
                "قد تتغير فروق أسعار الشراء والبيع بحسب السيولة والأداة المالية.",
            },
            {
              title: "الانزلاق السعري",

              description:
                "قد ينفذ أمر التداول بسعر مختلف عن السعر المطلوب في ظروف السوق السريعة.",
            },
            {
              title: "الفجوات السعرية",

              description:
                "قد يختلف سعر افتتاح السهم بصورة ملحوظة عن سعر إغلاق الجلسة السابقة.",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-[#f8fafc] p-4"
            >

              <AlertTriangle
                size={21}
                className="mt-1 shrink-0 text-amber-600"
              />

              <div className="min-w-0 flex-1">

                <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                  {item.title}
                </div>

                <div className="mt-1 text-[12px] leading-7 text-slate-600">
                  {item.description}
                </div>

              </div>

            </div>

          ))}

        </div>

        <Note title="ارتفاع النشاط لا يضمن فرص تداول أفضل">
          لا توجد ساعة معينة تضمن تحقيق
          الأرباح من تداول الأسهم أو
          المؤشرات. يعتمد مستوى المخاطر
          على حجم الصفقة والسيولة ونوع
          الأداة المالية والأخبار وظروف
          التنفيذ.
        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 14
          REAL STOCKS VS CFDS
      ===================================================== */}

      <ArticleSection
        id="stocks-vs-cfds"
        eyebrow="أنواع أدوات تداول الأسهم الأمريكية"
        title="ما الفرق بين شراء الأسهم الأمريكية وتداول عقود الفروقات؟"
      >

        <Paragraph>
          من المهم التمييز بين شراء
          الأسهم الأمريكية الفعلية
          والتداول على تغير أسعارها
          باستخدام عقود الفروقات CFD،
          لأن كل طريقة تعتمد على
          هيكل مختلف من حيث الملكية
          والتكاليف والمخاطر وساعات
          التداول.
        </Paragraph>

        <StocksCFDsComparison />

        <Paragraph>
          عندما يشتري المستثمر سهماً
          فعلياً، يكون لديه حق ملكية
          وفق طبيعة الحساب وطريقة
          حفظ الأوراق المالية.
          أما عقد الفروقات فيمثل
          اتفاقاً مالياً يرتبط بتغير
          سعر الأصل دون امتلاكه
          مباشرة.
        </Paragraph>

        <Paragraph>
          وقد تختلف ساعات تداول عقد
          الفروقات على سهم أمريكي عن
          ساعات تداول السهم الفعلي،
          خصوصاً عند وجود جلسات
          تداول ممتدة أو تغييرات في
          مواصفات الأداة لدى الوسيط.
        </Paragraph>

        <Paragraph>
          لذلك ينبغي قراءة مواصفات
          الأداة المالية وشروط الحساب
          والتحقق من حجم العقد ومتطلبات
          الهامش وتكاليف التداول قبل
          اتخاذ قرار بفتح صفقة.
        </Paragraph>

        <RelatedArticle
          href={LINKS.startingCapital}
          title="كم تحتاج من المال لبدء تداول الفوركس؟"
          description="تعرف على العلاقة بين رأس المال وحجم الصفقات والرافعة المالية والهامش وإدارة المخاطر."
        />

      </ArticleSection>

      {/* =====================================================
          SECTION 15
          SECOND BROKER GROUP
          IC MARKETS — PEPPERSTONE — ONEROYAL
      ===================================================== */}

      <ArticleSection
        id="compare-trading-brokers"
        eyebrow="مقارنة الوسطاء وحسابات التداول"
        title="مقارنة شركات تداول المؤشرات الأمريكية"
      >

        <Paragraph>
          تختلف شروط تداول المؤشرات
          الأمريكية بين شركات التداول
          من حيث السبريد والعمولات
          ومتطلبات الهامش وحجم العقد
          والحد الأدنى للصفقة وساعات
          التداول اليومية.
        </Paragraph>

        <Paragraph>
          ويمكن مراجعة تقييمات الشركات
          التالية للتعرف على حساباتها
          والأدوات المالية التي توفرها
          ومواصفات التداول قبل اختيار
          الوسيط.
        </Paragraph>

        <BrokerShowcase
          brokers={secondGroup}
          variant="indices"
        />

        <SubHeading>
          ما أهم العوامل عند اختيار شركة لتداول المؤشرات؟
        </SubHeading>

        <div className="!my-6 space-y-3">

          {[
            {
              title: "التراخيص والرقابة التنظيمية",

              description:
                "تحقق من الجهة الرقابية والكيان القانوني المسؤول عن حساب التداول.",

              icon: ShieldCheck,
            },
            {
              title: "ساعات تداول المؤشرات",

              description:
                "راجع مواعيد فتح وإغلاق كل عقد وفترات التوقف اليومية والعطلات.",

              icon: Clock3,
            },
            {
              title: "تكاليف التداول",

              description:
                "قارن السبريد والعمولات وتكاليف التمويل والاحتفاظ بالمراكز.",

              icon: DollarSign,
            },
            {
              title: "حجم العقد ومتطلبات الهامش",

              description:
                "تحقق من القيمة المالية لتحرك المؤشر وحجم الصفقة والرافعة المالية.",

              icon: Layers3,
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-[#dce6ef] bg-white p-4"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                  <Icon size={22} />

                </div>

                <div className="min-w-0 flex-1">

                  <div className="text-[13px] font-black text-[#102747] sm:text-[15px]">
                    {item.title}
                  </div>

                  <div className="mt-1 text-[12px] leading-7 text-slate-600 sm:text-[13px]">
                    {item.description}
                  </div>

                </div>

              </div>
            );
          })}

        </div>

        <Paragraph>
          يمكنك استخدام قسم{" "}
          <InternalLink href={LINKS.compareAccounts}>
            مقارنة حسابات التداول
          </InternalLink>
          {" "}لمراجعة الفروق بين الحسابات،
          بالإضافة إلى قسم{" "}
          <InternalLink href={LINKS.licenses}>
            تراخيص شركات التداول
          </InternalLink>
          {" "}للتعرف على الجهات الرقابية
          وكيفية التحقق من تراخيص الوسطاء.
        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 16
          FREQUENTLY ASKED QUESTIONS
      ===================================================== */}

      <ArticleSection
        id="faq"
        eyebrow="أسئلة وإجابات"
        title="الأسئلة الشائعة حول مواعيد البورصة الأمريكية"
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
          SECTION 17
          CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        eyebrow="خلاصة بروكر العرب"
        title="ما الذي يجب معرفته عن مواعيد فتح وإغلاق البورصة الأمريكية؟"
      >

        <Paragraph>
          تبدأ جلسة التداول الأساسية
          في بورصة نيويورك وناسداك
          الساعة 9:30 صباحاً وتنتهي
          الساعة 4:00 مساءً بتوقيت
          نيويورك، من الاثنين إلى
          الجمعة، باستثناء العطلات
          الرسمية والإغلاقات المبكرة.
        </Paragraph>

        <Paragraph>
          وتتغير ساعات افتتاح وإغلاق
          السوق الأمريكي بالنسبة
          للدول العربية عند انتقال
          الولايات المتحدة بين التوقيت
          الصيفي والشتوي، ولذلك من
          المهم مراجعة فارق التوقيت
          قبل متابعة افتتاح الجلسة.
        </Paragraph>

        <Paragraph>
          كما توسعت ساعات التداول
          في بعض البورصات الأمريكية
          لتشمل جلسات ليلية وممتدة،
          إلا أن الجلسة الأساسية
          لا تزال تحتفظ بمواعيدها
          المرجعية المعتادة.
        </Paragraph>

        <Paragraph>
          وتساعد متابعة{" "}
          <InternalLink href={LINKS.economicCalendar}>
            الأخبار الاقتصادية
          </InternalLink>
          {" "}وقرارات أسعار الفائدة
          ونتائج الشركات على فهم
          السياق الذي تتحرك خلاله
          الأسهم والمؤشرات الأمريكية،
          مع مراعاة المخاطر واختلاف
          ساعات الأدوات المالية.
        </Paragraph>

        <PlatformNavigation />

        <div className="!my-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

          <AlertTriangle
            size={21}
            className="mt-1 shrink-0 text-amber-600"
          />

          <div className="text-[12px] leading-7 text-amber-900 sm:text-[13px]">

            <strong>
              تحذير المخاطر:
            </strong>{" "}

            ينطوي تداول الأسهم والمؤشرات
            والعقود المالية على مخاطر.
            وقد تؤدي الرافعة المالية
            المستخدمة في عقود الفروقات
            إلى تضخيم الخسائر وخسارة
            كامل رأس المال المخصص
            للتداول. المعلومات الواردة
            في هذه المقالة تعليمية،
            ولا تمثل توصيات استثمارية
            أو ضمانات لتحقيق الأرباح.
            تختلف ساعات التداول والشروط
            والحماية التنظيمية بين
            الأسواق والوسطاء.

          </div>

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 18
          OFFICIAL SOURCES
      ===================================================== */}

      <ArticleSection
        id="sources"
        eyebrow="مصادر المعلومات"
        title="المصادر الرسمية لمواعيد البورصة الأمريكية"
      >

        <Paragraph>
          يمكن الرجوع إلى المصادر
          الرسمية التالية للتحقق من
          ساعات تداول البورصات الأمريكية
          والعطلات والإغلاقات المبكرة
          والتحديثات المتعلقة بساعات
          التداول الممتدة والسياسة النقدية.
        </Paragraph>

        <ArticleSources />

      </ArticleSection>

    </ArticleLayout>
  );
}
