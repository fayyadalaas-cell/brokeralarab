import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Landmark,
  CalendarDays,
  TrendingUp,
  TrendingDown,
  ArrowLeft,
  ArrowLeftRight,
  ExternalLink,
  DollarSign,
  Percent,
  Activity,
  BarChart3,
  Coins,
  Clock,
  Info,
  CheckCircle2,
  ShieldCheck,
  Minus,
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
   ARABIC ARTICLE — US INTEREST RATE FORECAST 2027
========================================================= */

export const dynamic = "force-dynamic";

const SLUG = "us-interest-rate-forecast-2027";

const HERO_IMAGE =
  "/articles/us-interest-rate-forecast-2027.webp";

const CATEGORY = "الأسواق والاقتصاد";

const CATEGORY_HREF = "/articles";

const ARTICLE = {
  title:
    "توقعات أسعار الفائدة الأمريكية 2027 – رفع أم خفض الفائدة؟",

  seoTitle:
    "توقعات أسعار الفائدة الأمريكية 2027",

  titleMain:
    "توقعات أسعار الفائدة الأمريكية 2027",

  titleHighlight:
    "رفع أم خفض الفائدة؟",

  description:
    "تحليل توقعات أسعار الفائدة الأمريكية في 2027 وفق أحدث توقعات الفيدرالي، مع دراسة سيناريوهات رفع وخفض الفائدة وتأثيرها على الدولار والذهب والأسواق المالية.",

  subcategory: CATEGORY,

  articleType:
    "تحليل وتوقعات اقتصادية",

  breadcrumb:
    "توقعات الفائدة الأمريكية 2027",

  author:
    "فريق تحرير بروكر العرب",

  published: "2026-12-13",

  modified: "2026-12-13",

  heroAlt:
    "توقعات أسعار الفائدة الأمريكية لعام 2027 وتحليل السياسة النقدية للاحتياطي الفيدرالي وتأثيرها على الدولار والذهب",

  heroCaption:
    "تتوقف توقعات الفائدة الأمريكية لعام 2027 على تطورات التضخم والنمو الاقتصادي وسوق العمل والسياسة النقدية للفيدرالي.",
};

/* =========================================================
   INTERNAL LINKS
========================================================= */

const LINKS = {
  fed: "/interest-rates/fed",

  interestRates: "/interest-rates",

  economicCalendar:
    "/tools/economic-calendar",

  marketHours:
    "/tools/market-hours",

  brokers: "/brokers",

  compare: "/compare",

  compareAccounts: "/compare-accounts",

  licenses: "/licenses",

  dollar:
    "/articles/us-dollar-forecast-2027",

  gold:
    "/articles/gold-price-forecast-2027",

  silver:
    "/articles/silver-price-forecast-2027",

  oil:
    "/articles/oil-price-forecast-2027",

  goldFed:
    "/articles/gold-reaction-fed-decisions",

  goldInflation:
    "/articles/us-inflation-impact-on-gold",

  goldDollar:
    "/articles/gold-us-dollar-relationship",

  newYork:
    "/articles/new-york-forex-session",

  strongestCurrencies:
    "/articles/strongest-currencies-in-the-world",
};

/* =========================================================
   OFFICIAL SOURCES — TWO ONLY
========================================================= */

const sources = [
  {
    title:
      "الاحتياطي الفيدرالي — اجتماع ديسمبر 2026 والتوقعات الاقتصادية",

    url:
      "https://www.federalreserve.gov/monetarypolicy/fomcpresconf20261209.htm",
  },
  {
    title:
      "الاحتياطي الفيدرالي — الجدول المعدل لاجتماعات عام 2027",

    url:
      "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261112a.htm",
  },
];

/* =========================================================
   DATED OFFICIAL FORECAST SNAPSHOT
   Do not mix with the dynamically updated current rate.
========================================================= */

const FORECAST = {
  date: "2026-12-09",

  currentMidpointAtRelease: 4.125,

  currentUpperAtRelease: 4.25,

  median2027: 4.625,

  median2027Rounded: 4.6,

  impliedLower2027: 4.50,

  impliedUpper2027: 4.75,

  changeBps: 50,

  participants: 18,

  higher: 17,

  unchanged: 0,

  lower: 1,

  gdp2027: 2.5,

  pce2027: 2.4,

  corePce2027: 2.7,

  unemployment2027: 4.2,
};

const DOT_PLOT = [
  {
    rate: 4.875,
    count: 8,
    color: "#b98629",
    label: "نطاق 4.75% – 5.00%",
  },
  {
    rate: 4.625,
    count: 9,
    color: "#176ac8",
    label: "نطاق 4.50% – 4.75%",
  },
  {
    rate: 3.625,
    count: 1,
    color: "#14876b",
    label: "نطاق 3.50% – 3.75%",
  },
];

const PROJECTION_COMPARISON = [
  {
    name: "الفائدة الأمريكية",
    code: "Federal Funds Rate",
    september: 4.1,
    december: 4.6,
  },
  {
    name: "النمو الاقتصادي",
    code: "Real GDP",
    september: 2.4,
    december: 2.5,
  },
  {
    name: "التضخم",
    code: "PCE",
    september: 2.3,
    december: 2.4,
  },
  {
    name: "التضخم الأساسي",
    code: "Core PCE",
    september: 2.5,
    december: 2.7,
  },
  {
    name: "معدل البطالة",
    code: "Unemployment",
    september: 4.1,
    december: 4.2,
  },
];

const PROJECTED_RATE_PATH = [
  {
    year: "2026",
    september: 4.1,
    december: 4.1,
  },
  {
    year: "2027",
    september: 4.1,
    december: 4.6,
  },
  {
    year: "2028",
    september: 3.9,
    december: 4.1,
  },
  {
    year: "2029",
    september: 3.6,
    december: 3.6,
  },
];

/* =========================================================
   VERIFIED DATABASE TYPES
========================================================= */

type FedRate = {
  slug: string;

  current_rate: number | string | null;

  previous_rate: number | string | null;

  last_decision_date: string | null;

  last_decision_at: string | null;

  last_change_bps: number | null;

  last_decision_type: string | null;

  last_rate_verified_at: string | null;

  comparison_rate_basis: string;

  meetings: unknown;

  rate_history: unknown;
};

type FedMeeting = {
  id?: string;

  status?: string;

  meeting_date?: string;

  announcement_at?: string | null;

  decision_rate?: number | string | null;

  decision_type?: string | null;

  change_bps?: number | null;
};

type RateHistoryItem = {
  date?: string;

  rate?: number | string | null;

  decision_rate?: number | string | null;

  decision_date?: string;

  effective_date?: string;

  date_type?: string;

  change_bps?: number | null;
};

type HistoryPoint = {
  year: string;

  rate: number;

  date: string;
};

type Broker = {
  slug: string;

  name: string | null;

  name_en: string | null;

  logo: string | null;

  rating: number | string | null;

  real_account_url: string | null;
};

type PreparedBroker = Broker & {
  displayName: string;
};

/* =========================================================
   DATA HELPERS
========================================================= */

function toNumber(value: unknown): number | null {
  if (
    value === null ||
    value === undefined ||
    value === "" ||
    (
      typeof value !== "number" &&
      typeof value !== "string"
    )
  ) {
    return null;
  }

  if (
    typeof value === "string" &&
    value.trim() === ""
  ) {
    return null;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed)
    ? parsed
    : null;
}

function formatRate(
  value: unknown,
  digits = 2
) {
  const parsed = toNumber(value);

  return parsed === null
    ? "—"
    : `${parsed.toFixed(digits)}%`;
}

function formatRating(value: unknown) {
  const parsed = toNumber(value);

  return parsed === null
    ? "—"
    : parsed.toFixed(2);
}

function formatBps(value: unknown) {
  const parsed = toNumber(value);

  if (parsed === null) {
    return "—";
  }

  return `${parsed > 0 ? "+" : ""}${parsed}`;
}

function formatDate(value: string | null | undefined) {
  if (!value) {
    return "غير متاح";
  }

  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);

  const date = new Date(
    dateOnly
      ? `${value}T12:00:00Z`
      : value
  );

  if (Number.isNaN(date.getTime())) {
    return "غير متاح";
  }

  return new Intl.DateTimeFormat(
    "ar-SA-u-ca-gregory-nu-latn",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: dateOnly
        ? "UTC"
        : "America/New_York",
    }
  ).format(date);
}

function normalizeName(
  value: string | null | undefined
) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function readArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) {
    return value.filter(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        !Array.isArray(item)
    ) as T[];
  }

  if (typeof value === "string") {
    try {
      const parsed: unknown = JSON.parse(value);

      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item) =>
            item !== null &&
            typeof item === "object" &&
            !Array.isArray(item)
        ) as T[];
      }
    } catch {
      return [];
    }
  }

  return [];
}

function getDecisionLabel(
  decision: string | null | undefined,
  change: number | null | undefined
) {
  if (
    decision === "hike" ||
    (typeof change === "number" && change > 0)
  ) {
    return "رفع الفائدة";
  }

  if (
    decision === "cut" ||
    (typeof change === "number" && change < 0)
  ) {
    return "خفض الفائدة";
  }

  if (
    decision === "hold" ||
    change === 0
  ) {
    return "تثبيت الفائدة";
  }

  return "غير متاح";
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

/* =========================================================
   NEXT MEETING — FROM ACTUAL JSON STRUCTURE
========================================================= */

function getNextMeeting(
  meetings: unknown
): FedMeeting | null {
  const now = Date.now();

  const items =
    readArray<FedMeeting>(meetings);

  const upcoming = items
    .filter((meeting) => {
      if (
        meeting.status !== "scheduled" ||
        !meeting.meeting_date
      ) {
        return false;
      }

      const timestamp = Date.parse(
        meeting.announcement_at ||
        `${meeting.meeting_date}T23:59:59-05:00`
      );

      return (
        Number.isFinite(timestamp) &&
        timestamp > now
      );
    })
    .sort((a, b) => {
      const dateA = Date.parse(
        a.announcement_at ||
        `${a.meeting_date}T23:59:59-05:00`
      );

      const dateB = Date.parse(
        b.announcement_at ||
        `${b.meeting_date}T23:59:59-05:00`
      );

      return dateA - dateB;
    });

  return upcoming[0] ?? null;
}

/* =========================================================
   ANNUAL HISTORY — DERIVED FROM rate_history JSON
   Latest recorded observation of each year.
========================================================= */

function getAnnualHistory(
  history: unknown
): HistoryPoint[] {
  const items =
    readArray<RateHistoryItem>(history);

  const annual =
    new Map<string, HistoryPoint>();

  const today = new Date()
    .toISOString()
    .slice(0, 10);

  for (const item of items) {
    const date =
      item.effective_date ||
      item.date ||
      item.decision_date;

    const rate = toNumber(
      item.rate ?? item.decision_rate
    );

    if (
      !date ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      date > today ||
      rate === null ||
      rate < 0
    ) {
      continue;
    }

    const year = date.slice(0, 4);

    if (
      Number(year) < 2016 ||
      Number(year) > 2026
    ) {
      continue;
    }

    const existing = annual.get(year);

    if (!existing || date > existing.date) {
      annual.set(year, {
        year,
        rate,
        date,
      });
    }
  }

  return Array.from(annual.values())
    .sort(
      (a, b) =>
        Number(a.year) - Number(b.year)
    );
}

/* =========================================================
   BROKER SELECTION
========================================================= */

const BROKER_SELECTION = [
  {
    name: "Exness",
    aliases: ["exness"],
  },
  {
    name: "XS",
    aliases: ["xs", "xs-com", "xscom"],
  },
  {
    name: "IC Markets",
    aliases: [
      "ic-markets",
      "icmarkets",
      "ic-markets-global",
    ],
  },
];

/* =========================================================
   SUPABASE — TWO PARALLEL READ-ONLY QUERIES
========================================================= */

async function getArticleData(): Promise<{
  fed: FedRate | null;
  brokers: PreparedBroker[];
}> {
  try {
    const supabase = await createClient();

    const [fedResult, brokerResult] =
      await Promise.all([
        supabase
          .from("interest_rates")
          .select(`
            slug,
            current_rate,
            previous_rate,
            last_decision_date,
            last_decision_at,
            last_change_bps,
            last_decision_type,
            last_rate_verified_at,
            comparison_rate_basis,
            meetings,
            rate_history
          `)
          .eq("slug", "fed")
          .eq("is_published", true)
          .maybeSingle(),

        supabase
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
          .eq("is_full_review", true),
      ]);

    if (fedResult.error) {
      console.error(
        "[US Interest Rate Forecast AR] Fed:",
        fedResult.error.message
      );
    }

    if (brokerResult.error) {
      console.error(
        "[US Interest Rate Forecast AR] Brokers:",
        brokerResult.error.message
      );
    }

    const fed = fedResult.error
      ? null
      : (fedResult.data as FedRate | null);

    const allBrokers = brokerResult.error
      ? []
      : ((brokerResult.data ?? []) as Broker[]);

    const selected: PreparedBroker[] = [];

    for (const item of BROKER_SELECTION) {
      const broker = allBrokers.find((broker) => {
        const slug = normalizeName(broker.slug);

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

      if (
        broker &&
        !selected.some(
          (existing) =>
            existing.slug === broker.slug
        )
      ) {
        selected.push({
          ...broker,
          displayName: item.name,
        });
      }
    }

    return {
      fed,
      brokers: selected,
    };
  } catch (error) {
    console.error(
      "[US Interest Rate Forecast AR] Request:",
      error
    );

    return {
      fed: null,
      brokers: [],
    };
  }
}

/* =========================================================
   FREQUENTLY ASKED QUESTIONS
========================================================= */

function buildFAQs(fed: FedRate | null) {
  const current = toNumber(fed?.current_rate);

  const currentAnswer =
    current === null
      ? "يمكن متابعة أحدث سعر للفائدة الأمريكية وآخر قرارات الفيدرالي من خلال صفحة الاحتياطي الفيدرالي في بروكر العرب."
      : `يبلغ آخر سعر مسجل لدينا للفائدة الأمريكية ${current.toFixed(2)}%، وفق الحد الأعلى للنطاق المستهدف. ويعود آخر قرار مسجل إلى ${formatDate(fed?.last_decision_date)}.`;

  return [
    {
      question:
        "ما توقعات أسعار الفائدة الأمريكية في 2027؟",

      answer:
        "وفق توقعات الاحتياطي الفيدرالي الصادرة في 9 ديسمبر 2026، بلغ وسيط توقعات الفائدة لنهاية عام 2027 نحو 4.625%، وهو منتصف النطاق المستهدف. ويعادل ذلك نطاقاً من 4.50% إلى 4.75% إذا استمر استخدام نطاق بعرض 25 نقطة أساس. وقد تتغير التوقعات مع البيانات الاقتصادية.",
    },
    {
      question:
        "كم يبلغ سعر الفائدة الأمريكية حالياً؟",

      answer: currentAnswer,
    },
    {
      question:
        "هل سيخفض الفيدرالي الأمريكي الفائدة في 2027؟",

      answer:
        "لا تشير توقعات ديسمبر 2026 إلى أن خفض الفائدة هو المسار الأساسي لدى غالبية المشاركين. لكن تراجع التضخم أو ضعف سوق العمل أو حدوث تباطؤ اقتصادي حاد قد يدفع الفيدرالي إلى تغيير مساره.",
    },
    {
      question:
        "كم مرة قد يرفع الفيدرالي الفائدة خلال 2027؟",

      answer:
        "يعادل الفرق بين منتصف النطاق المستهدف في ديسمبر 2026 ووسيط توقعات نهاية 2027 نحو 50 نقطة أساس، أي ما يعادل زيادتين بمقدار 25 نقطة أساس. لكن ذلك لا يحدد عدد القرارات الفعلية أو مواعيدها.",
    },
    {
      question:
        "ما تأثير رفع الفائدة الأمريكية على الذهب؟",

      answer:
        "قد يؤدي رفع الفائدة إلى زيادة عوائد الأصول المدرة للدخل ودعم الدولار، مما يضغط على الذهب في بعض الظروف. لكن الفائدة الحقيقية والتضخم والمخاطر العالمية وتوقعات السوق قد تؤدي إلى نتائج مختلفة.",
    },
    {
      question:
        "هل ارتفاع الفائدة الأمريكية يؤدي دائماً إلى صعود الدولار؟",

      answer:
        "لا. يعتمد رد فعل الدولار على الفرق بين القرار وتوقعات الأسواق، والسياسات النقدية للبنوك المركزية الأخرى، ومستويات العوائد الحقيقية، والتطورات الاقتصادية والمالية.",
    },
    {
      question:
        "ما هو مخطط توقعات الفيدرالي Dot Plot؟",

      answer:
        "هو رسم يعرض تقييمات المشاركين في اجتماعات اللجنة الفيدرالية للسوق المفتوحة للمستوى المناسب للفائدة في نهاية سنوات محددة وعلى المدى الطويل. ولا يمثل التزاماً مسبقاً بالقرارات المستقبلية.",
    },
    {
      question:
        "متى تصدر قرارات الفائدة الأمريكية؟",

      answer:
        "تعلن اللجنة الفيدرالية للسوق المفتوحة قراراتها عادة في اليوم الثاني من اجتماعات السياسة النقدية المقررة. ويمكن متابعة المواعيد المحدثة من صفحة الفيدرالي والتقويم الاقتصادي في بروكر العرب.",
    },
  ];
}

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
    "الفائدة الأمريكية",
    "توقعات الفائدة 2027",
    "الاحتياطي الفيدرالي",
    "السياسة النقدية",
    "الدولار الأمريكي",
    "الأسواق المالية",
  ],

  keywords: [
    "توقعات أسعار الفائدة الأمريكية 2027",
    "توقعات الفائدة الأمريكية 2027",
    "توقعات الفيدرالي الأمريكي 2027",
    "متى يخفض الفيدرالي الفائدة",
    "هل سيرفع الفيدرالي الفائدة",
    "سعر الفائدة الأمريكية 2027",
    "قرارات الفائدة الأمريكية",
    "اجتماعات الفيدرالي 2027",
    "توقعات البنك المركزي الأمريكي",
    "تأثير الفائدة الأمريكية على الذهب",
    "تأثير الفائدة الأمريكية على الدولار",
    "توقعات السياسة النقدية الأمريكية",
    "Federal Reserve Dot Plot",
    "US Interest Rate Forecast 2027",
  ],

  about: [
    {
      "@type": "Thing",
      name: "Federal Funds Rate",
    },
    {
      "@type": "Thing",
      name: "Federal Reserve Monetary Policy",
    },
    {
      "@type": "Thing",
      name: "US Interest Rate Forecast 2027",
    },
    {
      "@type": "Thing",
      name: "Inflation",
    },
    {
      "@type": "Thing",
      name: "US Dollar",
    },
    {
      "@type": "Thing",
      name: "FOMC Economic Projections",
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
    id: "forecast-summary",
    label: "ملخص توقعات الفائدة الأمريكية 2027",
  },
  {
    id: "current-interest-rate",
    label: "سعر الفائدة الأمريكية حالياً",
  },
  {
    id: "historical-interest-rates",
    label: "تطور أسعار الفائدة الأمريكية",
  },
  {
    id: "federal-reserve-projections",
    label: "توقعات الاحتياطي الفيدرالي لعام 2027",
  },
  {
    id: "fed-dot-plot",
    label: "تحليل مخطط توقعات الفيدرالي",
  },
  {
    id: "forecast-comparison",
    label: "كيف تغيرت توقعات الفيدرالي؟",
  },
  {
    id: "rate-drivers",
    label: "العوامل المؤثرة على قرارات الفائدة",
  },
  {
    id: "rate-scenarios",
    label: "سيناريوهات الفائدة المحتملة في 2027",
  },
  {
    id: "fed-meetings",
    label: "مواعيد اجتماعات الفيدرالي 2027",
  },
  {
    id: "market-impact",
    label: "تأثير الفائدة على الأسواق المالية",
  },
  {
    id: "monitoring-fed",
    label: "كيفية متابعة قرارات الفيدرالي",
  },
  {
    id: "faq",
    label: "الأسئلة الشائعة",
  },
  {
    id: "conclusion",
    label: "الخلاصة والمصادر",
  },
];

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
      className="font-bold !text-[#176ac8] !no-underline transition hover:!underline"
    >
      {children}
    </Link>
  );
}

/* =========================================================
   SOURCE LINK
========================================================= */

function SourceLink({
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
      className="!inline-flex items-center gap-1.5 font-bold !text-[#176ac8] !no-underline hover:!underline"
    >
      {children}

      <ExternalLink
        size={13}
        className="shrink-0"
      />
    </a>
  );
}

/* =========================================================
   NUMBER DISPLAY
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
  caption?: ReactNode;
}) {
  return (
    <figure
      dir="rtl"
      className="!my-6 w-full min-w-0"
    >
      <div className="overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

        {/* DESKTOP AND TABLET */}

        <div className="hidden md:block">

          <table className="!m-0 !w-full !min-w-0 !table-fixed border-collapse">

            <thead>

              <tr className="bg-[#102747]">

                {headers.map((header, index) => (

                  <th
                    key={index}
                    scope="col"
                    style={{
                      width: widths?.[index],
                    }}
                    className={`!border-0 break-words px-3 py-3.5 text-[12px] font-black !leading-6 !text-white lg:text-[14px] ${
                      index === 0
                        ? "!pr-4 !text-right"
                        : "!text-center"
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
                  className="border-b border-[#dce6ef] odd:bg-white even:bg-[#f5f8fc] last:border-b-0"
                >

                  {row.map((cell, cellIndex) => (

                    <td
                      key={cellIndex}
                      className={`!border-0 break-words px-3 py-3.5 align-middle text-[12px] !leading-6 lg:text-[14px] ${
                        cellIndex === 0
                          ? "!pr-4 !text-right font-black text-[#102747]"
                          : "!text-center text-slate-600"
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

        {/* MOBILE CARDS */}

        <div className="divide-y divide-[#dce6ef] md:hidden">

          <div className="bg-[#102747] px-3 py-3 text-center text-[14px] font-black !text-white">
            {headers[0]}
          </div>

          {rows.map((row, rowIndex) => (

            <div
              key={rowIndex}
              className={`p-3 ${
                rowIndex % 2
                  ? "bg-[#f5f8fc]"
                  : "bg-white"
              }`}
            >

              <div className="mb-2.5 text-[15px] font-black !leading-6 text-[#102747]">
                {row[0]}
              </div>

              <div
                className={`grid gap-2 ${
                  row.length === 2
                    ? "grid-cols-1"
                    : "grid-cols-2"
                }`}
              >

                {row.slice(1).map((cell, index) => (

                  <div
                    key={index}
                    className={`min-w-0 rounded-lg border border-[#dce6ef] bg-white p-2.5 ${
                      row.length > 2 &&
                      row.length % 2 === 0 &&
                      index === row.length - 2
                        ? "col-span-2"
                        : ""
                    }`}
                  >

                    <div className="mb-1 text-[11px] font-bold !leading-5 text-slate-500">
                      {headers[index + 1]}
                    </div>

                    <div className="break-words text-[13px] !leading-6 text-[#102747]">
                      {cell}
                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

        {caption && (

          <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[11px] leading-6 text-slate-500">

            {caption}

          </figcaption>

        )}

      </div>
    </figure>
  );
}

/* =========================================================
   INTERNAL TOOL CTA
========================================================= */

function ToolCTA({
  href,
  title,
  description,
  icon,
}: {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group !flex min-w-0 items-center gap-3 rounded-xl border border-[#dce6ef] bg-[#edf4fc] p-3.5 !no-underline transition hover:border-[#176ac8] sm:p-4"
    >

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176ac8] sm:h-12 sm:w-12">

        {icon}

      </div>

      <div className="min-w-0 flex-1">

        <div className="text-[14px] font-black !leading-6 !text-[#102747] sm:text-[17px]">

          {title}

        </div>

        <div className="mt-1 text-[11px] !leading-6 text-slate-600 sm:text-[13px]">

          {description}

        </div>

      </div>

      <ArrowLeft
        size={20}
        className="shrink-0 text-[#176ac8] transition group-hover:-translate-x-1"
      />

    </Link>
  );
}

/* =========================================================
   OFFICIAL FORECAST SUMMARY
========================================================= */

function ForecastSummary() {
  const items = [
    {
      title: "فائدة نهاية 2027",
      value: "4.625%",
      description: "وسيط توقعات الفيدرالي",
      icon: Landmark,
    },
    {
      title: "التغير المتوقع",
      value: "+50",
      description: "نقطة أساس مقارنة بديسمبر 2026",
      icon: TrendingUp,
    },
    {
      title: "التضخم المتوقع",
      value: "2.4%",
      description: "مؤشر PCE في 2027",
      icon: Percent,
    },
    {
      title: "النمو المتوقع",
      value: "2.5%",
      description: "الناتج المحلي الحقيقي",
      icon: Activity,
    },
  ];

  return (
    <aside
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-gradient-to-l from-[#102747] to-[#24486c] px-4 py-4 sm:px-5">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">

          <Landmark
            size={28}
            className="text-[#e8bd64]"
          />

        </div>

        <div className="min-w-0 flex-1">

          <div className="text-[16px] font-black !leading-7 !text-white sm:text-[22px]">

            توقعات الفائدة الأمريكية 2027

          </div>

          <div className="text-[11px] leading-5 text-slate-300 sm:text-[13px]">

            توقعات الاحتياطي الفيدرالي — ديسمبر 2026

          </div>

        </div>

        <img
          src="https://flagcdn.com/us.svg"
          alt="علم الولايات المتحدة"
          width={38}
          height={25}
          loading="lazy"
          className="!m-0 !block !h-[25px] !w-[38px] !max-w-none shrink-0 !rounded-[3px] object-cover"
        />

      </div>

      <div className="grid grid-cols-2 items-stretch gap-2.5 bg-[#f5f8fc] p-3 sm:gap-3 sm:p-4 xl:grid-cols-4">

        {items.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
            >

              <div className="flex h-[44px] min-w-0 items-center gap-2">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8] sm:h-10 sm:w-10">

                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />

                </div>

                <div className="min-w-0 flex-1 text-[12px] font-black !leading-5 text-[#102747] sm:text-[14px]">

                  {item.title}

                </div>

              </div>

              <div
                dir="ltr"
                className="mt-3 text-center text-[27px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[36px]"
              >

                {item.value}

              </div>

              <div className="mt-2 text-center text-[10px] !leading-5 text-slate-500 sm:text-[12px]">

                {item.description}

              </div>

            </div>
          );
        })}

      </div>

      <div className="flex items-start gap-2 border-t border-[#dce6ef] bg-[#edf4fc] px-3 py-3 sm:px-4">

        <Info
          size={17}
          className="mt-1 shrink-0 text-[#176ac8]"
        />

        <div className="text-[11px] leading-6 text-slate-600 sm:text-[13px]">

          الفائدة المتوقعة هنا تمثل منتصف النطاق
          المستهدف في نهاية عام 2027، وفق التوقعات
          المنشورة بتاريخ 9 ديسمبر 2026.
          هذه ليست قرارات مستقبلية مؤكدة.

        </div>

      </div>

    </aside>
  );
}

/* =========================================================
   CURRENT FED RATE — DYNAMIC DATABASE DATA
========================================================= */

function CurrentFedRate({
  fed,
}: {
  fed: FedRate | null;
}) {
  const current =
    toNumber(fed?.current_rate);

  const previous =
    toNumber(fed?.previous_rate);

  const change =
    toNumber(fed?.last_change_bps);

  const nextMeeting =
    getNextMeeting(fed?.meetings);

  const label = getDecisionLabel(
    fed?.last_decision_type,
    fed?.last_change_bps
  );

  const color =
    change === null
      ? "#64748b"
      : change > 0
        ? "#b98629"
        : change < 0
          ? "#14876b"
          : "#176ac8";

  const DecisionIcon =
    change !== null && change > 0
      ? TrendingUp
      : change !== null && change < 0
        ? TrendingDown
        : Minus;

  return (
    <aside
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <Landmark
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[16px] font-black !leading-7 !text-white sm:text-[21px]">

            سعر الفائدة الأمريكية اليوم

          </div>

          <div className="text-[11px] leading-5 text-slate-300 sm:text-[12px]">

            بيانات صفحة الاحتياطي الفيدرالي في بروكر العرب

          </div>

        </div>

      </div>

      {current === null ? (

        <div className="p-5 text-center text-[13px] !leading-7 text-slate-600">

          تعذر عرض أحدث بيانات الفائدة في الوقت الحالي.
          يمكنك متابعة البيانات من خلال صفحة الفيدرالي.

        </div>

      ) : (

        <>

          <div className="grid gap-3 bg-[#f5f8fc] p-3 sm:grid-cols-2 sm:p-4">

            <div className="flex flex-col justify-center rounded-xl border border-[#dce6ef] bg-white p-4 text-center">

              <div className="flex items-center justify-center gap-2 text-[12px] font-bold text-slate-500 sm:text-[14px]">

                <Percent
                  size={17}
                  className="text-[#176ac8]"
                />

                الفائدة الحالية

              </div>

              <div
                dir="ltr"
                className="mt-3 text-[45px] font-black !leading-none tabular-nums text-[#176ac8] sm:text-[58px]"
              >

                {formatRate(current)}

              </div>

              <div className="mt-2 text-[11px] text-slate-500 sm:text-[12px]">

                {fed?.comparison_rate_basis === "upper"
                  ? "الحد الأعلى للنطاق المستهدف"
                  : "سعر الفائدة المسجل"}

              </div>

              <div
                style={{
                  color,
                }}
                className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#f5f8fc] px-3 py-3 text-[13px] font-black"
              >

                <DecisionIcon size={19} />

                {label}

                {change !== null && (

                  <bdi dir="ltr">
                    {formatBps(change)} bps
                  </bdi>

                )}

              </div>

            </div>

            <div className="grid grid-cols-2 gap-2.5">

              <div className="flex flex-col justify-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center">

                <div className="text-[11px] font-bold text-slate-500">

                  الفائدة السابقة

                </div>

                <div className="mt-2 text-[24px] font-black tabular-nums text-[#102747]">

                  <bdi dir="ltr">
                    {formatRate(previous)}
                  </bdi>

                </div>

              </div>

              <div className="flex flex-col justify-center rounded-xl border border-[#dce6ef] bg-white p-3 text-center">

                <div className="text-[11px] font-bold text-slate-500">

                  آخر قرار

                </div>

                <div className="mt-2 text-[14px] font-black !leading-6 text-[#102747]">

                  {formatDate(fed?.last_decision_date)}

                </div>

              </div>

              <div className="col-span-2 rounded-xl border border-[#dce6ef] bg-white p-3">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                    <CalendarDays size={23} />

                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="text-[11px] font-bold text-slate-500">

                      الاجتماع القادم المسجل

                    </div>

                    <div className="mt-1 text-[16px] font-black !leading-6 text-[#102747] sm:text-[19px]">

                      {nextMeeting
                        ? formatDate(nextMeeting.meeting_date)
                        : "راجع جدول الاجتماعات"}

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          <div className="flex items-center gap-2 border-t border-[#dce6ef] bg-[#f8fafc] px-4 py-3 text-[11px] leading-6 text-slate-500">

            <Clock
              size={15}
              className="shrink-0 text-[#176ac8]"
            />

            آخر تحقق مسجل من سعر الفائدة:

            {" "}

            {formatDate(fed?.last_rate_verified_at)}

          </div>

        </>

      )}

      <div className="border-t border-[#dce6ef] p-3 sm:p-4">

        <ToolCTA
          href={LINKS.fed}
          title="صفحة الاحتياطي الفيدرالي الأمريكي"
          description="أحدث سعر للفائدة وسجل القرارات التاريخية ومواعيد الاجتماعات المقبلة."
          icon={<Landmark size={25} />}
        />

      </div>

    </aside>
  );
}
/* =========================================================
   HISTORICAL INTEREST RATE CHART
   Dynamic data, static responsive SVG.
========================================================= */

function HistoricalRateChart({
  history,
}: {
  history: unknown;
}) {
  const points =
    getAnnualHistory(history);

  if (points.length < 2) {
    return (
      <div className="!my-5">

        <ToolCTA
          href={LINKS.fed}
          title="سجل أسعار الفائدة الأمريكية"
          description="تابع الرسم التاريخي والقرارات السابقة من صفحة الفيدرالي."
          icon={<BarChart3 size={24} />}
        />

      </div>
    );
  }

  const width = 720;

  const height = 300;

  const left = 52;

  const right = 26;

  const top = 30;

  const bottom = 50;

  const plotWidth =
    width - left - right;

  const plotHeight =
    height - top - bottom;

  const maximum = Math.max(
    6,
    Math.ceil(
      Math.max(
        ...points.map((point) => point.rate)
      )
    )
  );

  const x = (index: number) =>
    left +
    (
      index /
      Math.max(points.length - 1, 1)
    ) *
    plotWidth;

  const y = (rate: number) =>
    top +
    (
      1 - rate / maximum
    ) *
    plotHeight;

  const path = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${x(index)} ${y(point.rate)}`
    )
    .join(" ");

  const area =
    `${path} L ${x(points.length - 1)} ${y(0)} L ${x(0)} ${y(0)} Z`;

  const ticks = Array.from(
    {
      length: maximum + 1,
    },
    (_, index) => index
  );

  const peak = points.reduce(
    (highest, point) =>
      point.rate > highest.rate
        ? point
        : highest
  );

  const latest =
    points[points.length - 1];

  return (
    <figure className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <BarChart3
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[21px]">

            تطور أسعار الفائدة الأمريكية

          </div>

          <div className="text-[11px] leading-5 text-slate-300 sm:text-[12px]">

            {points[0].year} – {latest.year}

          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3 bg-[#f5f8fc] p-3 sm:p-4">

        <div className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">

            أعلى قراءة سنوية معروضة

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[25px] font-black text-[#102747] sm:text-[32px]"
          >

            {formatRate(peak.rate)}

          </div>

          <div className="mt-1 text-[11px] text-slate-500">

            عام {peak.year}

          </div>

        </div>

        <div className="rounded-xl border border-[#dce6ef] bg-white p-3 text-center">

          <div className="text-[11px] font-bold text-slate-500">

            آخر قراءة معروضة

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[25px] font-black text-[#176ac8] sm:text-[32px]"
          >

            {formatRate(latest.rate)}

          </div>

          <div className="mt-1 text-[11px] text-slate-500">

            {formatDate(latest.date)}

          </div>

        </div>

      </div>

      {/* RESPONSIVE SVG CHART */}

      <div
        dir="ltr"
        className="px-1 py-4 sm:px-4"
      >

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="الرسم التاريخي لأسعار الفائدة الأمريكية"
          className="block h-auto w-full overflow-visible"
        >

          <defs>

            <linearGradient
              id="fed-ar-history-fill"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#176ac8"
                stopOpacity="0.20"
              />

              <stop
                offset="100%"
                stopColor="#176ac8"
                stopOpacity="0.02"
              />

            </linearGradient>

          </defs>

          {ticks.map((tick) => (

            <g key={tick}>

              <line
                x1={left}
                y1={y(tick)}
                x2={width - right}
                y2={y(tick)}
                stroke="#dce6ef"
                strokeDasharray="4 4"
                strokeWidth={1}
              />

              <text
                x={left - 10}
                y={y(tick) + 4}
                textAnchor="end"
                fontSize={12}
                fill="#64748b"
              >

                {tick}%

              </text>

            </g>

          ))}

          <path
            d={area}
            fill="url(#fed-ar-history-fill)"
          />

          <path
            d={path}
            fill="none"
            stroke="#176ac8"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((point, index) => (

            <g key={point.year}>

              <circle
  cx={x(index)}
  cy={y(point.rate)}
  r={4.5}
  fill="#176ac8"
  stroke="#ffffff"
  strokeWidth={2}
/>

              <text
                x={x(index)}
                y={y(point.rate) - 13}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill="#102747"
              >

                {point.rate.toFixed(2)}

              </text>

              <text
                x={x(index)}
                y={height - 23}
                textAnchor="middle"
                fontSize={12}
                fill="#64748b"
              >

                {point.year}

              </text>

            </g>

          ))}

        </svg>

      </div>

      {/* READABLE MOBILE DATA */}

      <div className="grid grid-cols-3 gap-2 px-3 pb-4 sm:hidden">

        {points.map((point) => (

          <div
            key={point.year}
            className="rounded-lg border border-[#dce6ef] bg-[#f5f8fc] p-2 text-center"
          >

            <div className="text-[11px] font-bold text-slate-500">

              {point.year}

            </div>

            <div
              dir="ltr"
              className="mt-1 text-[15px] font-black text-[#176ac8]"
            >

              {formatRate(point.rate)}

            </div>

          </div>

        ))}

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[11px] leading-6 text-slate-500">

        يعرض الرسم آخر قراءة مسجلة لكل عام حتى 2026،
        وفق الحد الأعلى للنطاق المستهدف.
        يتم استخراج البيانات من السجل التاريخي
        للفيدرالي في قاعدة بيانات بروكر العرب.
        لا يمثل الرسم المتوسط السنوي للفائدة.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   FED ECONOMIC PROJECTIONS 2027
========================================================= */

function EconomicProjections() {
  const items = [
    {
      title: "النمو الاقتصادي",
      code: "GDP",
      value: FORECAST.gdp2027,
      description:
        "استمرار نمو النشاط الاقتصادي قد يمنح الفيدرالي مجالاً للإبقاء على سياسة نقدية مقيدة.",
      icon: Activity,
    },
    {
      title: "التضخم العام",
      code: "PCE",
      value: FORECAST.pce2027,
      description:
        "استمرار التضخم فوق الهدف البالغ 2% يحد من إمكانية التيسير النقدي السريع.",
      icon: Percent,
    },
    {
      title: "التضخم الأساسي",
      code: "Core PCE",
      value: FORECAST.corePce2027,
      description:
        "استمرار ضغوط الأسعار الأساسية قد يدعم بقاء أسعار الفائدة مرتفعة لفترة أطول.",
      icon: BarChart3,
    },
    {
      title: "معدل البطالة",
      code: "Unemployment",
      value: FORECAST.unemployment2027,
      description:
        "يعكس توقعات سوق العمل، وهو عامل أساسي في تحديد مدى الحاجة إلى خفض الفائدة.",
      icon: Activity,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.code}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-4"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#176ac8]">

                <Icon size={23} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[17px]">

                  {item.title}

                </div>

                <div
                  dir="ltr"
                  className="text-right text-[11px] font-semibold text-slate-500"
                >

                  {item.code}

                </div>

              </div>

              <bdi
                dir="ltr"
                className="shrink-0 text-[27px] font-black tabular-nums text-[#176ac8] sm:text-[34px]"
              >

                {item.value.toFixed(1)}%

              </bdi>

            </div>

            <div className="mt-3 flex-1 border-t border-[#e4ebf2] pt-3 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">

              {item.description}

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   DOT PLOT — OFFICIAL DISTRIBUTION
========================================================= */

function FedDotPlot() {
  return (
    <figure
      dir="rtl"
      className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white"
    >

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <BarChart3
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[21px]">

            مخطط توقعات الفيدرالي لنهاية 2027

          </div>

          <div className="text-[11px] leading-5 text-slate-300 sm:text-[12px]">

            Dot Plot — 9 ديسمبر 2026

          </div>

        </div>

      </div>

      <div className="border-b border-[#dce6ef] bg-[#edf4fc] p-4">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div>

            <div className="text-[12px] font-bold text-slate-500">

              وسيط التوقعات الرسمية

            </div>

            <div
              dir="ltr"
              className="mt-1 text-right text-[34px] font-black !leading-none text-[#176ac8] sm:text-[44px]"
            >

              4.625%

            </div>

          </div>

          <div className="rounded-xl border border-[#dce6ef] bg-white px-4 py-3 text-center">

            <div className="text-[11px] font-bold text-slate-500">

              عدد المشاركين

            </div>

            <div className="mt-1 text-[25px] font-black !leading-none text-[#102747]">

              18

            </div>

          </div>

        </div>

      </div>

      <div className="divide-y divide-[#e4ebf2] px-3 sm:px-5">

        {DOT_PLOT.map((item) => (

          <div
            key={item.rate}
            className="grid grid-cols-[70px_minmax(0,1fr)_44px] items-center gap-2 py-4 sm:grid-cols-[110px_minmax(0,1fr)_72px] sm:gap-4"
          >

            <div>

              <div
                dir="ltr"
                className="text-right text-[15px] font-black tabular-nums text-[#102747] sm:text-[21px]"
              >

                {item.rate.toFixed(3)}%

              </div>

              <div className="mt-1 text-[9px] !leading-4 text-slate-500 sm:text-[10px]">

                منتصف النطاق

              </div>

            </div>

            <div className="min-w-0">

              <div
                dir="ltr"
                aria-label={`${item.count} مشاركين`}
                className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2"
              >

                {Array.from({
                  length: item.count,
                }).map((_, index) => (

                  <span
                    key={index}
                    aria-hidden="true"
                    style={{
                      backgroundColor: item.color,
                    }}
                    className="block h-3.5 w-3.5 shrink-0 rounded-full sm:h-5 sm:w-5"
                  />

                ))}

              </div>

              <div
                dir="ltr"
                className="mt-2 text-right text-[10px] font-semibold !leading-5 text-slate-500 sm:text-[12px]"
              >

                {item.label.replace("نطاق ", "")}

              </div>

            </div>

            <div className="text-center">

              <div
                style={{
                  color: item.color,
                }}
                className="text-[21px] font-black sm:text-[26px]"
              >

                {item.count}

              </div>

              <div className="text-[9px] text-slate-500 sm:text-[11px]">

                مشارك

              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="grid grid-cols-2 gap-2.5 border-t border-[#dce6ef] bg-[#f5f8fc] p-3 sm:gap-3 sm:p-4">

        <div className="rounded-xl border border-[#e6d5a8] bg-white p-3.5 text-center">

          <div className="flex items-center justify-center gap-1.5">

            <TrendingUp
              size={19}
              className="text-[#b98629]"
            />

            <span className="text-[12px] font-bold text-slate-600">

              فائدة أعلى

            </span>

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[27px] font-black text-[#b98629] sm:text-[35px]"
          >

            94.4%

          </div>

          <div className="text-[11px] text-slate-500">

            17 من 18 مشاركاً

          </div>

        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-3.5 text-center">

          <div className="flex items-center justify-center gap-1.5">

            <TrendingDown
              size={19}
              className="text-[#14876b]"
            />

            <span className="text-[12px] font-bold text-slate-600">

              فائدة أقل

            </span>

          </div>

          <div
            dir="ltr"
            className="mt-2 text-[27px] font-black text-[#14876b] sm:text-[35px]"
          >

            5.6%

          </div>

          <div className="text-[11px] text-slate-500">

            مشارك واحد من 18

          </div>

        </div>

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[11px] leading-6 text-slate-500">

        تمثل كل نقطة تقييم أحد المشاركين للمستوى
        المناسب للفائدة في نهاية 2027.
        المقارنة مع منتصف النطاق في ديسمبر 2026،
        البالغ 4.125%.
        النسب تعبر عن توزيع التوقعات وليست
        احتمالات حدوث قرارات رفع أو خفض الفائدة.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   SEPTEMBER VS DECEMBER PROJECTIONS
========================================================= */

function ProjectionComparisonTable() {
  return (
    <DataTable
      headers={[
        "المؤشر لعام 2027",
        "سبتمبر 2026",
        "ديسمبر 2026",
        "التغير",
      ]}
      widths={[
        "37%",
        "21%",
        "21%",
        "21%",
      ]}
      rows={PROJECTION_COMPARISON.map((item) => {

        const difference =
          item.december - item.september;

        return [
          <div key="indicator">

            <div className="text-[14px] font-black text-[#102747]">

              {item.name}

            </div>

            <div
              dir="ltr"
              className="mt-1 text-right text-[11px] font-semibold text-slate-500"
            >

              {item.code}

            </div>

          </div>,

          <bdi
            key="september"
            dir="ltr"
            className="font-bold tabular-nums text-slate-600"
          >

            {item.september.toFixed(1)}%

          </bdi>,

          <Value key="december">

            {item.december.toFixed(1)}%

          </Value>,

          <bdi
            key="change"
            dir="ltr"
            className="font-black tabular-nums text-[#b98629]"
          >

            {difference > 0 ? "+" : ""}
            {difference.toFixed(1)}

          </bdi>,
        ];
      })}
      caption="وسيط توقعات المشاركين لعام 2027 وفق تقرير التوقعات الاقتصادية الصادر في ديسمبر 2026. التغير محسوب بالنقاط المئوية، وتوقعات الفائدة معروضة بالتقريب الرسمي إلى منزلة عشرية واحدة."
    />
  );
}

/* =========================================================
   PROJECTED RATE PATH — STATIC SVG
========================================================= */

function ProjectedRatePath() {
  const width = 640;

  const height = 310;

  const left = 48;

  const right = 36;

  const top = 30;

  const bottom = 52;

  const min = 3;

  const max = 5;

  const plotWidth =
    width - left - right;

  const plotHeight =
    height - top - bottom;

  const x = (index: number) =>
    left +
    (
      index /
      (PROJECTED_RATE_PATH.length - 1)
    ) *
    plotWidth;

  const y = (rate: number) =>
    top +
    (
      (max - rate) /
      (max - min)
    ) *
    plotHeight;

  const septemberPath =
    PROJECTED_RATE_PATH
      .map(
        (item, index) =>
          `${index === 0 ? "M" : "L"} ${x(index)} ${y(item.september)}`
      )
      .join(" ");

  const decemberPath =
    PROJECTED_RATE_PATH
      .map(
        (item, index) =>
          `${index === 0 ? "M" : "L"} ${x(index)} ${y(item.december)}`
      )
      .join(" ");

  return (
    <figure className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-white">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <TrendingUp
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">

            المسار المتوقع للفائدة الأمريكية

          </div>

          <div className="mt-1 text-[11px] text-slate-300">

            مقارنة توقعات سبتمبر وديسمبر 2026

          </div>

        </div>

      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 px-3 pt-4 text-[11px] font-bold text-slate-600 sm:text-[13px]">

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-5 rounded-full bg-slate-400" />

          توقعات سبتمبر

        </div>

        <div className="flex items-center gap-2">

          <span className="h-2.5 w-5 rounded-full bg-[#176ac8]" />

          توقعات ديسمبر

        </div>

      </div>

      <div
        dir="ltr"
        className="px-1 py-4 sm:px-4"
      >

        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="مقارنة المسار المتوقع للفائدة الأمريكية بين سبتمبر وديسمبر 2026"
          className="block h-auto w-full"
        >

          {[3, 3.5, 4, 4.5, 5].map((tick) => (

            <g key={tick}>

              <line
                x1={left}
                y1={y(tick)}
                x2={width - right}
                y2={y(tick)}
                stroke="#dce6ef"
                strokeDasharray="4 4"
              />

              <text
                x={left - 10}
                y={y(tick) + 4}
                textAnchor="end"
                fill="#64748b"
                fontSize={12}
              >

                {tick.toFixed(1)}%

              </text>

            </g>

          ))}

          <path
            d={septemberPath}
            fill="none"
            stroke="#94a3b8"
            strokeWidth={3}
            strokeDasharray="7 5"
            strokeLinecap="round"
          />

          <path
            d={decemberPath}
            fill="none"
            stroke="#176ac8"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {PROJECTED_RATE_PATH.map((item, index) => (

            <g key={item.year}>

              <circle
                cx={x(index)}
                cy={y(item.september)}
                r={4}
                fill="#94a3b8"
              />

              <circle
                cx={x(index)}
                cy={y(item.december)}
                r={5}
                fill="#176ac8"
                stroke="white"
                strokeWidth={2}
              />

              <text
                x={x(index)}
                y={y(item.december) - 14}
                textAnchor="middle"
                fill="#176ac8"
                fontSize={15}
                fontWeight={700}
              >

                {item.december.toFixed(1)}%

              </text>

              {item.september !== item.december && (

                <text
                  x={x(index)}
                  y={y(item.september) + 19}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize={13}
                  fontWeight={600}
                >

                  {item.september.toFixed(1)}%

                </text>

              )}

              <text
                x={x(index)}
                y={height - 22}
                textAnchor="middle"
                fill="#64748b"
                fontSize={14}
              >

                {item.year}

              </text>

            </g>

          ))}

        </svg>

      </div>

      <div className="grid grid-cols-2 gap-2 px-3 pb-4 sm:hidden">

        {PROJECTED_RATE_PATH.map((item) => (

          <div
            key={item.year}
            className="rounded-lg border border-[#dce6ef] bg-[#f5f8fc] p-2.5 text-center"
          >

            <div className="text-[12px] font-black text-[#102747]">

              {item.year}

            </div>

            <div
              dir="ltr"
              className="mt-1 flex items-center justify-center gap-3 text-[14px] font-bold"
            >

              <span className="text-slate-500">

                {item.september.toFixed(1)}%

              </span>

              <span className="text-[#176ac8]">

                {item.december.toFixed(1)}%

              </span>

            </div>

          </div>

        ))}

      </div>

      <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-3 !text-center text-[11px] leading-6 text-slate-500">

        يمثل الرسم وسيط توقعات منتصف النطاق المستهدف
        للفائدة في نهاية كل عام.
        الخطوط توضيحية ولا تمثل مساراً زمنياً
        مؤكداً لقرارات اللجنة الفيدرالية.

      </figcaption>

    </figure>
  );
}

/* =========================================================
   FACTORS AFFECTING THE FED
========================================================= */

function RateDrivers() {
  const items = [
    {
      title: "التضخم الأساسي",
      description:
        "استمرار ارتفاع أسعار الخدمات والتضخم الأساسي فوق الهدف قد يدفع الفيدرالي إلى الإبقاء على الفائدة المرتفعة أو زيادتها.",
      icon: Percent,
    },
    {
      title: "سوق العمل الأمريكي",
      description:
        "قوة التوظيف والأجور قد تدعم التشديد النقدي، بينما قد يؤدي ضعف التوظيف وارتفاع البطالة إلى زيادة فرص الخفض.",
      icon: Activity,
    },
    {
      title: "النمو الاقتصادي",
      description:
        "النمو القوي قد يقلل الحاجة إلى التحفيز النقدي، في حين يزيد التباطؤ الحاد من أهمية دعم الاقتصاد.",
      icon: TrendingUp,
    },
    {
      title: "السياسة المالية والتجارية",
      description:
        "قد تؤثر الضرائب والإنفاق الحكومي والرسوم الجمركية على الطلب والأسعار وتوقعات السياسة النقدية.",
      icon: Landmark,
    },
    {
      title: "أسعار الطاقة والسلع",
      description:
        "ارتفاع أسعار النفط والطاقة قد يزيد ضغوط التضخم، لكن تأثيرها على قرارات الفيدرالي يعتمد على استمرارية الصدمة.",
      icon: Coins,
    },
    {
      title: "الاستقرار المالي",
      description:
        "اضطرابات أسواق الائتمان أو الضغوط المصرفية قد تغير أولويات السياسة النقدية حتى مع استمرار مخاطر التضخم.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      {items.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-xl border border-[#dce6ef] bg-white p-3.5 sm:p-4"
          >

            <div className="flex min-h-[40px] items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[#176ac8]">

                <Icon size={22} />

              </div>

              <div className="text-[14px] font-black !leading-6 text-[#102747] sm:text-[16px]">

                {item.title}

              </div>

            </div>

            <div className="mt-3 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">

              {item.description}

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   SCENARIO ANALYSIS — EDITORIAL, NOT PROBABILITIES
========================================================= */

const SCENARIOS = [
  {
    title: "سيناريو رفع الفائدة",

    subtitle:
      "استمرار الضغوط التضخمية",

    range: "4.50–4.75%",

    description:
      "يتوافق هذا المثال مع وسيط توقعات الفيدرالي الصادرة في ديسمبر 2026، ويفترض استمرار التضخم فوق الهدف مع قدرة الاقتصاد على تحمل مزيد من التشديد.",

    conditions: [
      "استمرار التضخم الأساسي فوق الهدف.",
      "تماسك سوق العمل والنشاط الاقتصادي.",
      "عدم ظهور اضطرابات مالية واسعة.",
    ],

    icon: TrendingUp,

    color: "#b98629",

    background: "#fff7e6",

    border: "#e6d5a8",
  },
  {
    title: "سيناريو تثبيت الفائدة",

    subtitle:
      "توازن مخاطر التضخم والنمو",

    range: "4.00–4.25%",

    description:
      "يفترض هذا السيناريو بقاء الفائدة عند نطاق ديسمبر 2026، مع تراجع تدريجي للتضخم وتباطؤ اقتصادي لا يستدعي تغييراً كبيراً في السياسة النقدية.",

    conditions: [
      "تحسن تدريجي في مؤشرات الأسعار.",
      "تباطؤ محدود في التوظيف والنمو.",
      "انتظار أثر قرارات الفائدة السابقة.",
    ],

    icon: Minus,

    color: "#176ac8",

    background: "#edf4fc",

    border: "#dce6ef",
  },
  {
    title: "سيناريو خفض الفائدة",

    subtitle:
      "تباطؤ اقتصادي وتراجع التضخم",

    range: "3.50–3.75%",

    description:
      "يمثل هذا النطاق مثالاً لمسار تيسير نقدي أكثر وضوحاً، وقد يصبح مناسباً في حال تراجع التضخم بصورة ملموسة أو ضعف سوق العمل والنشاط الاقتصادي.",

    conditions: [
      "تراجع مستدام في التضخم.",
      "ارتفاع البطالة أو ضعف التوظيف.",
      "تزايد مخاطر التباطؤ الاقتصادي.",
    ],

    icon: TrendingDown,

    color: "#14876b",

    background: "#edf8f3",

    border: "#cde8da",
  },
];

function RateScenarios() {
  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 xl:grid-cols-3">

      {SCENARIOS.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            style={{
              borderColor: item.border,
            }}
            className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-white"
          >

            <div
              style={{
                backgroundColor: item.background,
              }}
              className="flex items-center gap-3 p-4"
            >

              <div
                style={{
                  color: item.color,
                }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white"
              >

                <Icon size={24} />

              </div>

              <div className="min-w-0 flex-1">

                <div className="text-[15px] font-black !leading-6 text-[#102747] sm:text-[17px]">

                  {item.title}

                </div>

                <div className="mt-0.5 text-[11px] text-slate-500">

                  {item.subtitle}

                </div>

              </div>

            </div>

            <div className="flex flex-1 flex-col p-4">

              <div
                dir="ltr"
                style={{
                  color: item.color,
                }}
                className="text-center text-[31px] font-black !leading-none tabular-nums sm:text-[36px]"
              >

                {item.range}

              </div>

              <div className="mt-2 text-center text-[11px] text-slate-500">

                مثال لنطاق الفائدة بنهاية 2027

              </div>

              <div className="mt-4 flex-1 text-[12px] !leading-7 text-slate-600 sm:text-[13px]">

                {item.description}

              </div>

              <div className="mt-4 space-y-2 border-t border-[#e4ebf2] pt-3">

                {item.conditions.map((condition) => (

                  <div
                    key={condition}
                    className="flex items-start gap-2 text-[12px] !leading-6 text-slate-600"
                  >

                    <CheckCircle2
                      size={16}
                      style={{
                        color: item.color,
                      }}
                      className="mt-1 shrink-0"
                    />

                    {condition}

                  </div>

                ))}

              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

/* =========================================================
   OFFICIAL REVISED FOMC SCHEDULE 2027
========================================================= */

const FED_MEETINGS_2027 = [
  {
    month: "يناير",
    dates: "26–27 يناير",
    decisionDate: "2027-01-27",
    type: "قرار الفائدة",
    strategyOnly: false,
  },
  {
    month: "مارس",
    dates: "16–17 مارس",
    decisionDate: "2027-03-17",
    type: "قرار الفائدة",
    strategyOnly: false,
  },
  {
    month: "أبريل",
    dates: "27–28 أبريل",
    decisionDate: "2027-04-28",
    type: "قرار الفائدة",
    strategyOnly: false,
  },
  {
    month: "يونيو",
    dates: "8–9 يونيو",
    decisionDate: "2027-06-09",
    type: "قرار الفائدة",
    strategyOnly: false,
  },
  {
    month: "يوليو",
    dates: "27–28 يوليو",
    decisionDate: "2027-07-28",
    type: "قرار الفائدة",
    strategyOnly: false,
  },
  {
    month: "سبتمبر",
    dates: "14–15 سبتمبر",
    decisionDate: "2027-09-15",
    type: "قرار الفائدة",
    strategyOnly: false,
  },
  {
    month: "أكتوبر",
    dates: "26–27 أكتوبر",
    decisionDate: null,
    type: "مناقشة استراتيجية السياسة النقدية",
    strategyOnly: true,
  },
  {
    month: "نوفمبر",
    dates: "16–17 نوفمبر",
    decisionDate: "2027-11-17",
    type: "قرار الفائدة",
    strategyOnly: false,
  },
];

function FedMeetingsTable({
  fed,
}: {
  fed: FedRate | null;
}) {
  const meetings =
    readArray<FedMeeting>(fed?.meetings);

  const rows = FED_MEETINGS_2027.map((item) => {
    const meeting = meetings.find(
      (meeting) =>
        item.decisionDate !== null &&
        meeting.meeting_date === item.decisionDate
    );

    const hasDecision =
      meeting?.status === "completed" &&
      toNumber(meeting.decision_rate) !== null;

    return {
      ...item,
      meeting,
      hasDecision,
    };
  });

  return (
    <>
      {/* DESKTOP VERSION */}

      <div className="hidden md:block">
        <DataTable
          headers={[
            "الاجتماع",
            "الموعد المعلن",
            "نوع الاجتماع",
            "القرار المسجل",
          ]}
          widths={[
            "20%",
            "25%",
            "30%",
            "25%",
          ]}
          rows={rows.map((item) => [
            <div
              key="month"
              className="flex items-center gap-2.5"
            >
              <CalendarDays
                size={18}
                className="shrink-0 text-[#176ac8]"
              />

              <span className="text-[14px] font-black text-[#102747]">
                {item.month}
              </span>
            </div>,

            <span
              key="dates"
              className="font-bold text-[#102747]"
            >
              {item.dates}
            </span>,

            <span
              key="type"
              className={
                item.strategyOnly
                  ? "font-bold text-[#b98629]"
                  : "text-slate-600"
              }
            >
              {item.type}
            </span>,

            <div key="result">
              {item.strategyOnly ? (
                <span className="text-[11px] text-slate-500">
                  ليس قراراً دورياً للفائدة
                </span>
              ) : item.hasDecision ? (
                <>
                  <Value>
                    {formatRate(item.meeting?.decision_rate)}
                  </Value>

                  <div className="mt-1 text-[11px] text-slate-500">
                    {getDecisionLabel(
                      item.meeting?.decision_type,
                      item.meeting?.change_bps
                    )}
                  </div>
                </>
              ) : (
                <span className="text-[11px] font-semibold text-slate-500">
                  لم يسجل القرار بعد
                </span>
              )}
            </div>,
          ])}
          caption="المواعيد وفق الجدول الرسمي المعدل الصادر في 12 نوفمبر 2026، وهي قابلة للتغيير. تعرض النتائج من قاعدة بيانات بروكر العرب وفق الحد الأعلى للنطاق المستهدف."
        />
      </div>

      {/* COMPACT MOBILE VERSION */}

      <div
        dir="rtl"
        className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:hidden"
      >
        <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5">
          <CalendarDays
            size={21}
            className="shrink-0 text-[#e8bd64]"
          />

          <div className="text-[15px] font-black !text-white">
            اجتماعات الفيدرالي 2027
          </div>
        </div>

        <div className="grid grid-cols-[1fr_110px] items-center gap-2 border-b border-[#dce6ef] bg-[#edf4fc] px-3.5 py-2.5">
          <div className="text-[12px] font-black text-[#102747]">
            موعد الاجتماع
          </div>

          <div className="text-center text-[12px] font-black text-[#102747]">
            القرار
          </div>
        </div>

        <div className="divide-y divide-[#dce6ef]">
          {rows.map((item, index) => (
            <div
              key={item.month}
              className={`grid min-h-[62px] grid-cols-[1fr_110px] items-center gap-2 px-3.5 py-2.5 ${
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#f5f8fc]"
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#dce6ef] bg-white text-[#176ac8]">
                  <CalendarDays size={17} />
                </div>

                <div className="min-w-0">
                  <div className="text-[14px] font-black !leading-6 text-[#102747]">
                    {item.dates}
                  </div>

                  <div className="text-[10px] !leading-5 text-slate-500">
                    {item.strategyOnly
                      ? "اجتماع استراتيجي"
                      : "قرار الفائدة"}
                  </div>
                </div>
              </div>

              <div className="text-center">
                {item.strategyOnly ? (
                  <span className="inline-block rounded-md bg-[#fff4db] px-2 py-1 text-[10px] font-bold text-[#9a701e]">
                    دون قرار دوري
                  </span>
                ) : item.hasDecision ? (
                  <>
                    <bdi
                      dir="ltr"
                      className="text-[17px] font-black tabular-nums text-[#176ac8]"
                    >
                      {formatRate(item.meeting?.decision_rate)}
                    </bdi>

                    <div className="text-[10px] !leading-5 text-slate-500">
                      {getDecisionLabel(
                        item.meeting?.decision_type,
                        item.meeting?.change_bps
                      )}
                    </div>
                  </>
                ) : (
                  <span className="inline-block rounded-md bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500">
                    بانتظار القرار
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-2.5 text-center text-[10px] !leading-5 text-slate-500">
          المواعيد قابلة للتغيير. تعرض القرارات المسجلة
          من قاعدة بيانات بروكر العرب.
        </div>
      </div>
    </>
  );
}

/* =========================================================
   MARKET IMPACT TABLE
========================================================= */

const MARKET_IMPACT = [
  {
    name: "الدولار الأمريكي",
    code: "USD",
    href: LINKS.dollar,
    hike: "دعم محتمل للدولار",
    cut: "ضغوط محتملة",
    reason: "فروق العوائد وتوقعات السياسة النقدية",
  },
  {
    name: "الذهب",
    code: "XAU/USD",
    href: LINKS.gold,
    hike: "ضغوط محتملة",
    cut: "دعم محتمل",
    reason: "العوائد الحقيقية وتكلفة الاحتفاظ بالذهب",
  },
  {
    name: "الفضة",
    code: "XAG/USD",
    href: LINKS.silver,
    hike: "ضغوط نقدية محتملة",
    cut: "دعم نقدي محتمل",
    reason: "الفائدة والطلب الصناعي",
  },
  {
    name: "النفط",
    code: "Oil",
    href: LINKS.oil,
    hike: "مخاوف بشأن الطلب",
    cut: "تحسن محتمل للطلب",
    reason: "النمو العالمي والعرض والطلب",
  },
  {
    name: "الأسهم الأمريكية",
    code: "US Equities",
    href: "/articles/us-stock-market-hours",
    hike: "ارتفاع تكلفة التمويل",
    cut: "انخفاض تكلفة التمويل",
    reason: "أرباح الشركات وتقييمات الأصول",
  },
  {
    name: "اليورو مقابل الدولار",
    code: "EUR/USD",
    href: null,
    hike: "ضغوط محتملة على الزوج",
    cut: "دعم محتمل للزوج",
    reason: "فروق الفائدة بين أمريكا وأوروبا",
  },
  {
    name: "الدولار مقابل الين",
    code: "USD/JPY",
    href: null,
    hike: "دعم محتمل للزوج",
    cut: "ضغوط محتملة على الزوج",
    reason: "فروق العوائد الأمريكية واليابانية",
  },
];

function MarketImpactTable() {
  return (
    <>
      {/* DESKTOP VERSION — UNCHANGED */}

      <div className="hidden md:block">
        <DataTable
          headers={[
            "الأداة المالية",
            "رفع الفائدة",
            "خفض الفائدة",
            "العامل الرئيسي",
          ]}
          widths={[
            "25%",
            "23%",
            "23%",
            "29%",
          ]}
          rows={MARKET_IMPACT.map((item) => [
            <div key="asset">
              <div className="text-[15px] font-black text-[#102747]">
                {item.name}
              </div>

              <div
                dir="ltr"
                className="mt-1 text-right text-[11px] font-semibold text-slate-500"
              >
                {item.code}
              </div>
            </div>,

            <span
              key="hike"
              className="font-bold text-slate-700"
            >
              {item.hike}
            </span>,

            <span
              key="cut"
              className="font-bold text-slate-700"
            >
              {item.cut}
            </span>,

            item.reason,
          ])}
          caption="التأثيرات الموضحة احتمالية ومشروطة بثبات العوامل الأخرى. قد تتحرك الأسواق في الاتجاه المعاكس تبعاً للتوقعات السابقة للقرار وتطورات الاقتصاد والسياسة النقدية العالمية."
        />
      </div>

      {/* COMPACT MOBILE VERSION */}

      <figure
        dir="rtl"
        className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white md:hidden"
      >
        {/* MAIN HEADER */}

        <div className="flex items-center gap-2.5 bg-[#102747] px-3.5 py-3.5">
          <BarChart3
            size={21}
            className="shrink-0 text-[#e8bd64]"
          />

          <div className="text-[15px] font-black !text-white">
            تأثير الفائدة على الأسواق
          </div>
        </div>

        {/* COLUMN HEADERS */}

        <div className="grid grid-cols-[1.15fr_1fr_1fr] items-center gap-2 border-b border-[#dce6ef] bg-[#edf4fc] px-2.5 py-3">

          <div className="text-[11px] font-black text-[#102747]">
            الأداة المالية
          </div>

          <div className="flex items-center justify-center gap-1 text-center text-[11px] font-black text-[#102747]">
            <TrendingUp
              size={13}
              className="shrink-0 text-[#b98629]"
            />
            رفع الفائدة
          </div>

          <div className="flex items-center justify-center gap-1 text-center text-[11px] font-black text-[#102747]">
            <TrendingDown
              size={13}
              className="shrink-0 text-[#14876b]"
            />
            خفض الفائدة
          </div>

        </div>

        {/* MARKET ROWS */}

        <div className="divide-y divide-[#dce6ef]">

          {MARKET_IMPACT.map((item, index) => {

            const Icon =
              index === 0
                ? DollarSign
                : index === 1 || index === 2
                  ? Coins
                  : index === 3
                    ? Activity
                    : index === 4
                      ? BarChart3
                      : ArrowLeftRight;

            return (
              <div
                key={item.code}
                className={`px-2.5 py-3 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#f5f8fc]"
                }`}
              >
                <div className="grid grid-cols-[1.15fr_1fr_1fr] items-center gap-2">

                  {/* ASSET NAME */}

                  <div className="min-w-0">

                    <div className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-md bg-[#edf4fc] text-[#176ac8]">
                      <Icon size={16} />
                    </div>

                    <div className="break-words text-[12px] font-black !leading-5 text-[#102747]">
                      {item.name}
                    </div>

                    <div
                      dir="ltr"
                      className="mt-0.5 text-right text-[10px] font-medium !leading-4 text-slate-500"
                    >
                      {item.code}
                    </div>

                  </div>

                  {/* RATE HIKE IMPACT */}

                  <div className="min-w-0 border-r border-[#e4ebf2] pr-1.5 text-center">

                    <div className="break-words text-[11px] font-bold !leading-5 text-slate-700">
                      {item.hike}
                    </div>

                  </div>

                  {/* RATE CUT IMPACT */}

                  <div className="min-w-0 border-r border-[#e4ebf2] pr-1.5 text-center">

                    <div className="break-words text-[11px] font-bold !leading-5 text-slate-700">
                      {item.cut}
                    </div>

                  </div>

                </div>

                {/* KEY TRANSMISSION FACTOR */}

                <div className="mt-2.5 flex items-start gap-1.5 rounded-md bg-[#edf2f7] px-2 py-1.5">

                  <Info
                    size={13}
                    className="mt-0.5 shrink-0 text-[#176ac8]"
                  />

                  <div className="text-[10px] !leading-5 text-slate-600">
                    {item.reason}
                  </div>

                </div>

              </div>
            );
          })}

        </div>

        {/* FOOTNOTE */}

        <figcaption className="border-t border-[#dce6ef] bg-[#f8fafc] px-3 py-2.5 !text-center text-[10px] !leading-5 text-slate-500">
          التأثيرات الموضحة احتمالية وليست نتائج مؤكدة.
          تعتمد حركة الأسواق على التوقعات والظروف
          الاقتصادية والسياسات النقدية العالمية.
        </figcaption>

      </figure>
    </>
  );
}


/* =========================================================
   BROKER SHOWCASE
   LARGE MOBILE LOGOS — NO DUPLICATE BROKER NAME
========================================================= */

function BrokerShowcase({
  brokers,
}: {
  brokers: PreparedBroker[];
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

        <ArrowLeftRight
          size={27}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-7 !text-white sm:text-[20px]">

            قارن شركات التداول في الأسواق العالمية

          </div>

          <div className="text-[11px] leading-5 text-slate-300 sm:text-[12px]">

            التقييمات والتراخيص وشروط تداول العملات والذهب

          </div>

        </div>

      </div>

      <div
        className={`grid grid-cols-1 items-stretch gap-3 p-3 sm:p-4 ${
          brokers.length === 3
            ? "lg:grid-cols-3"
            : brokers.length === 2
              ? "lg:grid-cols-2"
              : ""
        }`}
      >

        {brokers.map((broker) => (

          <div
            key={broker.slug}
            className="flex min-w-0 flex-col rounded-xl border border-[#dce6ef] bg-white p-3 sm:p-4"
          >

            {/* LOGO AND RATING */}

            <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:flex-col lg:items-stretch">

              <Link
                href={`/brokers/${broker.slug}`}
                aria-label={`تقييم شركة ${broker.displayName}`}
                className="!flex h-[100px] min-w-0 flex-1 items-center justify-center overflow-hidden !no-underline sm:!h-[115px] lg:!h-[95px] lg:w-full lg:flex-none"
              >

                {broker.logo ? (

                  <img
                    src={broker.logo}
                    alt={`شعار ${broker.displayName}`}
                    loading="lazy"
                    decoding="async"
                    className="!m-0 !block !h-[95px] !w-full !max-w-[280px] !max-h-none !rounded-none object-contain scale-[1.2] sm:!h-[110px] sm:scale-100 lg:!h-[90px]"
                  />

                ) : (

                  <span
                    dir="ltr"
                    className="text-center text-[19px] font-black text-[#102747]"
                  >

                    {broker.displayName}

                  </span>

                )}

              </Link>

              <div className="flex min-h-[70px] w-[80px] shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] p-2 text-center sm:w-[110px] lg:w-full">

                <div
                  dir="ltr"
                  className="flex items-center justify-center gap-1 text-[25px] font-black !leading-none tabular-nums text-[#176ac8]"
                >

                  {formatRating(broker.rating)}

                  {formatRating(broker.rating) !== "—" && (

                    <span className="text-[15px] text-amber-500">

                      ★

                    </span>

                  )}

                </div>

                <div className="mt-1.5 text-[9px] font-bold !leading-4 text-slate-500 sm:text-[11px]">

                  تقييم بروكر العرب

                </div>

              </div>

            </div>

            {/* BROKER NAME — DESKTOP ONLY */}

            <Link
              href={`/brokers/${broker.slug}`}
              dir="ltr"
              className="mt-3 hidden items-center justify-center gap-1.5 text-center text-[17px] font-black !text-[#176ac8] !no-underline hover:!underline lg:!flex"
            >

              {broker.displayName}

              <ArrowLeft
                size={14}
                className="shrink-0"
              />

            </Link>

            {/* REVIEW FEATURES */}

            <div className="mt-3 flex-1 space-y-2 border-t border-[#e4ebf2] pt-3">

              {[
                "تداول العملات والمعادن",
                "السبريد والعمولات وأنواع الحسابات",
                "التراخيص وشروط تنفيذ الصفقات",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-2 text-[12px] font-medium !leading-6 text-slate-600"
                >

                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-[#176ac8]"
                  />

                  {feature}

                </div>

              ))}

            </div>

            {/* ACTION BUTTONS */}

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">

              <Link
                href={`/brokers/${broker.slug}`}
                className="!flex min-h-[44px] min-w-0 items-center justify-center gap-1 rounded-lg border border-[#176ac8] bg-white px-2 text-center text-[12px] font-bold !text-[#176ac8] !no-underline hover:bg-blue-50"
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
                  className="!flex min-h-[44px] min-w-0 items-center justify-center gap-1 rounded-lg bg-[#14876b] px-2 text-center text-[12px] font-bold !text-white !no-underline hover:bg-[#10735b]"
                >

                  فتح حساب

                  <ExternalLink
                    size={14}
                    className="shrink-0"
                  />

                </a>

              ) : (

                <span className="flex min-h-[44px] items-center justify-center rounded-lg bg-slate-100 px-2 text-center text-[10px] font-bold text-slate-500">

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
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
        >

          <ArrowLeftRight
            size={16}
            className="shrink-0"
          />

          مقارنة الشركات

        </Link>

        <Link
          href={LINKS.compareAccounts}
          className="!flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2 text-center text-[12px] font-black !text-[#176ac8] !no-underline hover:bg-blue-50"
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
          قد يحصل بروكر العرب على مقابل من بعض
          روابط الإحالة التجارية.
          تختلف الخدمات وشروط التداول حسب
          الدولة والكيان التنظيمي.
          ينطوي تداول الفوركس وعقود الفروقات
          على مخاطر مالية مرتفعة.

        </span>

      </div>

    </aside>
  );
}

/* =========================================================
   RELATED FORECAST ARTICLES
========================================================= */

function RelatedForecasts() {
  const articles = [
    {
      title:
        "توقعات أسعار الذهب 2027",

      description:
        "تحليل أسعار الذهب وتأثير الفائدة والدولار والعوائد الحقيقية.",

      href: LINKS.gold,

      image:
        "/articles/gold-price-forecast-2027.webp",
    },
    {
      title:
        "توقعات الدولار الأمريكي 2027",

      description:
        "مستقبل العملة الأمريكية في ظل السياسة النقدية والاقتصاد العالمي.",

      href: LINKS.dollar,

      image:
        "/articles/us-dollar-forecast-2027.webp",
    },
    {
      title:
        "توقعات أسعار الفضة 2027",

      description:
        "تأثير السياسة النقدية والطلب الصناعي على أسعار الفضة.",

      href: LINKS.silver,

      image:
        "/articles/silver-price-forecast-2027.webp",
    },
    {
      title:
        "توقعات أسعار النفط 2027",

      description:
        "تحليل العرض والطلب والنمو العالمي ومستقبل أسعار الطاقة.",

      href: LINKS.oil,

      image:
        "/articles/oil-price-forecast-2027.webp",
    },
  ];

  return (
    <div className="!my-6 overflow-hidden rounded-[17px] border border-[#dce6ef] bg-[#f5f8fc]">

      <div className="flex items-center gap-3 bg-[#102747] px-4 py-4 sm:px-5">

        <BarChart3
          size={26}
          className="shrink-0 text-[#e8bd64]"
        />

        <div className="min-w-0 flex-1">

          <div className="text-[15px] font-black !leading-6 !text-white sm:text-[20px]">

            توقعات الأسواق المالية لعام 2027

          </div>

          <div className="mt-1 text-[11px] text-slate-300">

            سلسلة التحليلات والتوقعات من بروكر العرب

          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-4">

        {articles.map((article) => (

          <Link
            key={article.href}
            href={article.href}
            className="group !flex min-w-0 overflow-hidden rounded-xl border border-[#dce6ef] bg-white !no-underline transition hover:border-[#176ac8] sm:flex-col"
          >

            <div className="relative w-[105px] shrink-0 overflow-hidden bg-[#edf4fc] sm:aspect-[2/1] sm:w-full">

              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 !m-0 !h-full !w-full !max-w-none !rounded-none object-cover transition duration-300 group-hover:scale-105"
              />

            </div>

            <div className="flex min-w-0 flex-1 flex-col p-3">

              <div className="text-[13px] font-black !leading-6 !text-[#102747] group-hover:!text-[#176ac8] sm:text-[15px]">

                {article.title}

              </div>

              <div className="mt-1.5 flex-1 text-[11px] !leading-6 text-slate-500 sm:text-[12px]">

                {article.description}

              </div>

              <div className="mt-2 flex items-center gap-1 text-[11px] font-black text-[#176ac8] sm:text-[12px]">

                اقرأ التحليل

                <ArrowLeft size={14} />

              </div>

            </div>

          </Link>

        ))}

      </div>

    </div>
  );
}

/* =========================================================
   MONITORING TOOLS
========================================================= */

function MonitoringTools() {
  return (
    <div className="!my-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">

      <ToolCTA
        href={LINKS.fed}
        title="الفيدرالي الأمريكي"
        description="سعر الفائدة الحالي والقرارات السابقة والاجتماعات القادمة."
        icon={<Landmark size={25} />}
      />

      <ToolCTA
        href={LINKS.economicCalendar}
        title="التقويم الاقتصادي"
        description="مواعيد التضخم والتوظيف والنمو والقرارات النقدية."
        icon={<CalendarDays size={25} />}
      />

      <ToolCTA
        href={LINKS.interestRates}
        title="أسعار الفائدة العالمية"
        description="مقارنة السياسة النقدية بين البنوك المركزية الرئيسية."
        icon={<Percent size={25} />}
      />

      <ToolCTA
        href={LINKS.marketHours}
        title="ساعات عمل الأسواق"
        description="متابعة جلسات الفوركس حسب منطقتك الزمنية."
        icon={<Clock size={25} />}
      />

    </div>
  );
}

/* =========================================================
   OFFICIAL SOURCES — TWO ONLY
========================================================= */

function ArticleSources() {
  return (
    <div className="!my-5 overflow-hidden rounded-xl border border-[#dce6ef] bg-white">

      <div className="divide-y divide-[#dce6ef]">

        {sources.map((source, index) => (

          <div
            key={source.url}
            className="flex items-center gap-3 px-3 py-3 sm:px-4"
          >

            <div
              dir="ltr"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fc] text-[12px] font-black text-[#176ac8]"
            >

              {index + 1}

            </div>

            <div className="min-w-0 flex-1 text-[12px] !leading-6 sm:text-[14px]">

              <SourceLink href={source.url}>

                {source.title}

              </SourceLink>

            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-[#dce6ef] bg-[#f5f8fc] px-3 py-3 text-center text-[11px] leading-6 text-slate-500">

        التوقعات الرسمية تعود إلى اجتماع
        9 ديسمبر 2026.
        السيناريوهات وتحليل انعكاسات السياسة النقدية
        على الأسواق من إعداد فريق تحرير بروكر العرب.

      </div>

    </div>
  );
}

/* =========================================================
   FAQ STRUCTURED DATA
========================================================= */

function FAQStructuredData({
  faqs,
}: {
  faqs: ReturnType<typeof buildFAQs>;
}) {
  const structuredData = {
    "@context": "https://schema.org",

    "@type": "FAQPage",

    mainEntity: faqs.map((faq) => ({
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
        __html: JSON.stringify(
          structuredData
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* =========================================================
   MAIN ARTICLE PAGE
========================================================= */

export default async function USInterestRateForecastPage() {
  const { fed, brokers } =
    await getArticleData();

  const faqs =
    buildFAQs(fed);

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

          <FAQStructuredData
            faqs={faqs}
          />

        </>
      }
      introduction={
        <>

          <Paragraph>

            تشير{" "}

            <Strong>
              توقعات أسعار الفائدة الأمريكية لعام 2027
            </Strong>{" "}

            الصادرة عن الاحتياطي الفيدرالي في
            ديسمبر 2026 إلى احتمال استمرار
            السياسة النقدية المتشددة، حيث بلغ
            وسيط توقعات الفائدة لنهاية 2027
            نحو 4.625%، مقابل منتصف نطاق
            بلغ 4.125% عقب اجتماع ديسمبر 2026.

          </Paragraph>

          <Paragraph>

            وتعكس هذه التوقعات استمرار المخاوف
            بشأن التضخم، بالتزامن مع توقعات
            بنمو اقتصادي يبلغ 2.5% خلال 2027.
            لكن المسار الفعلي للفائدة سيظل
            مرتبطاً بتطورات الأسعار والتوظيف
            والاستقرار الاقتصادي.

          </Paragraph>

          <Paragraph>

            نستعرض في هذا التحليل توقعات
            الفيدرالي الرسمية، وسيناريوهات
            رفع وتثبيت وخفض الفائدة، وتأثير
            كل منها على الدولار والذهب والفضة
            والنفط وأسواق العملات العالمية.

          </Paragraph>

        </>
      }
    >

      {/* =====================================================
          SECTION 1 — FORECAST SUMMARY
      ===================================================== */}

      <ArticleSection
        id="forecast-summary"
        title="ملخص توقعات أسعار الفائدة الأمريكية 2027"
      >

        <Paragraph>

          يتوقع غالبية المشاركين في اجتماع
          الفيدرالي المنعقد في ديسمبر 2026
          أن يكون المستوى المناسب للفائدة
          في نهاية 2027 أعلى من المستوى
          المستهدف عند صدور التوقعات.

        </Paragraph>

        <ForecastSummary />

        <Paragraph>

          ويعادل وسيط التوقعات البالغ 4.625%
          نطاقاً مستهدفاً من 4.50% إلى 4.75%
          في حال استمرار استخدام نطاق بعرض
          25 نقطة أساس، ما يعكس ارتفاعاً
          إجمالياً محتملاً بمقدار 50 نقطة أساس
          مقارنة بنطاق ديسمبر 2026.

        </Paragraph>

        <Note title="التوقعات ليست قرارات مؤكدة">

          تمثل توقعات الفيدرالي تقييمات فردية
          للسياسة النقدية المناسبة وفق المعلومات
          المتاحة عند إعدادها.
          وقد تتغير مع صدور البيانات الاقتصادية
          أو حدوث تطورات مالية غير متوقعة.

        </Note>

      </ArticleSection>

      {/* =====================================================
          SECTION 2 — CURRENT FED RATE
      ===================================================== */}

      <ArticleSection
        id="current-interest-rate"
        title="كم يبلغ سعر الفائدة الأمريكية حالياً؟"
      >

        <Paragraph>

          يعتمد تحليل المسار المستقبلي للفائدة
          على معرفة المستوى الحالي للسياسة
          النقدية والقرارات الأخيرة للفيدرالي.
          تعرض البطاقة التالية أحدث البيانات
          المسجلة في قاعدة بيانات بروكر العرب.

        </Paragraph>

        <CurrentFedRate fed={fed} />

        <Paragraph>

          يستخدم الاحتياطي الفيدرالي نطاقاً
          مستهدفاً للفائدة على الأموال الفيدرالية.
          ويعرض بروكر العرب الحد الأعلى للنطاق
          عند مقارنة أسعار الفائدة العالمية،
          بينما تعتمد توقعات الفيدرالي عادة
          على منتصف النطاق المستهدف.

        </Paragraph>

        <Paragraph>

          لذلك يجب التمييز بين الفائدة
          الفعلية المعروضة في البطاقة وبين
          وسيط توقعات نهاية عام 2027.
          ولا ينبغي مقارنة الرقمين مباشرة
          دون توحيد أساس القياس.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 3 — HISTORICAL RATE DEVELOPMENT
      ===================================================== */}

      <ArticleSection
        id="historical-interest-rates"
        title="تطور أسعار الفائدة الأمريكية خلال السنوات الماضية"
      >

        <Paragraph>

          مرت السياسة النقدية الأمريكية
          بدورات مختلفة من التيسير والتشديد
          خلال السنوات الماضية، بدءاً من
          المستويات المنخفضة للفائدة، وصولاً
          إلى دورة الرفع القوية المرتبطة
          بارتفاع التضخم بعد الجائحة.

        </Paragraph>

        <HistoricalRateChart
          history={fed?.rate_history}
        />

        <Paragraph>

          يوضح المسار التاريخي أن الفيدرالي
          لا يتبع دورة ثابتة لرفع أو خفض
          الفائدة، وإنما يعدل السياسة النقدية
          وفق تغير الظروف الاقتصادية ومخاطر
          التضخم والتوظيف والاستقرار المالي.

        </Paragraph>

        <Paragraph>

          ويمكن مراجعة جميع القرارات السابقة
          وتواريخها ومقدار التغيير في كل قرار
          من خلال{" "}

          <InternalLink href={LINKS.fed}>

            سجل أسعار الفائدة لدى الاحتياطي الفيدرالي

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 4 — OFFICIAL FED PROJECTIONS
      ===================================================== */}

      <ArticleSection
        id="federal-reserve-projections"
        title="توقعات الاحتياطي الفيدرالي الأمريكي لعام 2027"
      >

        <Paragraph>

          يقدم تقرير التوقعات الاقتصادية
          Summary of Economic Projections
          صورة عن تقييمات المشاركين في
          اجتماعات الفيدرالي لمسار الاقتصاد
          والتضخم والبطالة والسياسة النقدية.

        </Paragraph>

        <EconomicProjections />

        <Paragraph>

          تعكس توقعات التضخم الأساسي البالغة
          2.7% استمرار ضغوط الأسعار خلال
          2027، رغم توقع انخفاض التضخم العام
          إلى 2.4%.
          ويظل كلا المؤشرين أعلى من هدف
          التضخم طويل الأجل للفيدرالي.

        </Paragraph>

        <Paragraph>

          وفي الوقت نفسه، تشير توقعات نمو
          الاقتصاد عند 2.5% إلى أن المشاركين
          لا يبنون تقييماتهم الأساسية على
          افتراض حدوث ركود اقتصادي حاد.
          وقد يقلل ذلك من الحاجة إلى خفض
          الفائدة بصورة سريعة.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 5 — DOT PLOT
      ===================================================== */}

      <ArticleSection
        id="fed-dot-plot"
        title="تحليل مخطط توقعات الفيدرالي Dot Plot لعام 2027"
      >

        <Paragraph>

          يعد مخطط النقاط من أهم الأدوات
          المستخدمة لفهم توجهات السياسة
          النقدية الأمريكية. ويعرض تقييم
          كل مشارك للمستوى المناسب للفائدة
          في نهاية العام، بناءً على توقعاته
          الخاصة للاقتصاد والتضخم.

        </Paragraph>

        <FedDotPlot />

        <Paragraph>

          يظهر توزيع ديسمبر 2026 أن 9 من
          أصل 18 مشاركاً وضعوا توقعاتهم
          عند منتصف نطاق يبلغ 4.625%،
          بينما وضع 8 مشاركين توقعاتهم
          عند 4.875%.
          وسجل مشارك واحد توقعاً عند 3.625%.

        </Paragraph>

        <SubHeading>

          هل يعني ذلك رفع الفائدة مرتين خلال 2027؟

        </SubHeading>

        <Paragraph>

          يعادل الفرق بين منتصف نطاق
          ديسمبر 2026 ووسيط توقعات نهاية
          2027 زيادتين بمقدار 25 نقطة أساس
          لكل منهما. لكن المخطط لا يحدد
          مواعيد الزيادات، ولا يضمن أن
          التغيير سيحدث على دفعتين.

        </Paragraph>

        <Paragraph>

          كما أن نسبة المشاركين الذين
          يتوقعون فائدة أعلى لا تمثل
          احتمالاً إحصائياً لحدوث الرفع،
          ولا تعكس بالضرورة تسعير الأسواق
          المالية لقرارات الفائدة المستقبلية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 6 — CHANGING FED EXPECTATIONS
      ===================================================== */}

      <ArticleSection
        id="forecast-comparison"
        title="كيف تغيرت توقعات الفائدة بين سبتمبر وديسمبر 2026؟"
      >

        <Paragraph>

          أصبحت توقعات السياسة النقدية
          أكثر تشدداً في ديسمبر 2026
          مقارنة بتوقعات سبتمبر، حيث
          ارتفع وسيط الفائدة المتوقع
          لنهاية 2027 بالتزامن مع ارتفاع
          توقعات التضخم الأساسي.

        </Paragraph>

        <ProjectionComparisonTable />

        <ProjectedRatePath />

        <Paragraph>

          وتوضح المقارنة أن توقعات ديسمبر
          لا تشير إلى تشديد دائم بالضرورة،
          إذ ينخفض وسيط الفائدة المتوقع
          في 2028 و2029 مقارنة بمستوى
          نهاية 2027.

        </Paragraph>

        <Paragraph>

          لكن هذه التوقعات تمثل مستويات
          مناسبة في نهاية كل عام وفق
          تقييمات المشاركين، وليست جدولاً
          زمنياً ملزماً لقرارات رفع وخفض
          الفائدة المستقبلية.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 7 — RATE DRIVERS
      ===================================================== */}

      <ArticleSection
        id="rate-drivers"
        title="ما العوامل التي ستحدد أسعار الفائدة الأمريكية في 2027؟"
      >

        <Paragraph>

          يعتمد الاحتياطي الفيدرالي في
          تحديد السياسة النقدية على تحقيق
          استقرار الأسعار ودعم الحد الأقصى
          المستدام للتوظيف.
          وتتأثر قراراته بمجموعة من العوامل
          الاقتصادية والمالية المترابطة.

        </Paragraph>

        <RateDrivers />

        <Paragraph>

          قد يصبح استمرار رفع الفائدة
          أكثر قابلية للتحقق إذا ظلت
          معدلات التضخم مرتفعة بالتزامن
          مع قوة النشاط الاقتصادي.
          أما التراجع السريع في التضخم
          وضعف التوظيف فقد يدفعان الفيدرالي
          إلى إعادة النظر في مسار التشديد.

        </Paragraph>

        <div className="!my-5">

          <ToolCTA
            href={LINKS.economicCalendar}
            title="تابع البيانات الاقتصادية الأمريكية"
            description="مؤشرات التضخم والوظائف والنمو وقرارات الفائدة عبر التقويم الاقتصادي."
            icon={<CalendarDays size={25} />}
          />

        </div>

      </ArticleSection>

      {/* =====================================================
          SECTION 8 — SCENARIOS
      ===================================================== */}

      <ArticleSection
        id="rate-scenarios"
        title="سيناريوهات رفع وخفض الفائدة الأمريكية في 2027"
      >

        <Paragraph>

          بناءً على التوقعات الرسمية
          الصادرة في ديسمبر 2026،
          يمكن دراسة ثلاثة مسارات
          محتملة للسياسة النقدية الأمريكية،
          وفق تطور التضخم والنمو وسوق العمل.

        </Paragraph>

        <RateScenarios />

        <Note title="منهجية السيناريوهات">

          النطاقات الواردة تمثل أمثلة
          تحليلية مشروطة بالظروف الاقتصادية،
          وليست نطاقات حصرية لجميع النتائج
          الممكنة أو توقعات ذات احتمالات
          إحصائية محددة.
          وقد تختلف الفائدة الفعلية عنها
          بصورة كبيرة.

        </Note>

        <Paragraph>

          استناداً إلى توقعات ديسمبر 2026،
          يظهر مسار بقاء الفائدة مرتفعة
          أو استمرار رفعها بوصفه الاتجاه
          الأكثر انسجاماً مع تقييمات غالبية
          المشاركين في الاجتماع.
          ومع ذلك، فإن البيانات الجديدة
          خلال 2027 قد تغير هذه الصورة.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 9 — FOMC MEETINGS
      ===================================================== */}

      <ArticleSection
        id="fed-meetings"
        title="مواعيد اجتماعات الفيدرالي الأمريكي 2027"
      >

        <Paragraph>

          أعلن الاحتياطي الفيدرالي في
          12 نوفمبر 2026 جدولاً معدلاً
          لاجتماعات اللجنة الفيدرالية للسوق
          المفتوحة خلال عام 2027.
          وتتضمن الاجتماعات الدورية مناقشة
          السياسة النقدية وإعلان القرارات
          في اليوم الثاني عادةً.

        </Paragraph>

        <FedMeetingsTable fed={fed} />

        <Note title="اجتماع أكتوبر 2027">

          وفق الجدول الرسمي المعدل،
          يخصص اجتماع 26 و27 أكتوبر
          لمناقشة القضايا العامة المتعلقة
          باستراتيجية السياسة النقدية،
          وليس ضمن الاجتماعات الدورية
          المخصصة لإعلان قرار الفائدة.

        </Note>

        <Paragraph>

          لمتابعة أي تعديلات على مواعيد
          الاجتماعات والقرارات المسجلة،
          يمكنك الرجوع إلى{" "}

          <InternalLink href={LINKS.fed}>

            صفحة الفيدرالي الأمريكي

          </InternalLink>{" "}

          أو متابعة{" "}

          <InternalLink href={LINKS.economicCalendar}>

            التقويم الاقتصادي

          </InternalLink>.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 10 — MARKET IMPACT
      ===================================================== */}

      <ArticleSection
        id="market-impact"
        title="تأثير توقعات الفائدة الأمريكية على الأسواق المالية"
      >

        <Paragraph>

          تتجاوز آثار السياسة النقدية
          الأمريكية حدود الاقتصاد المحلي،
          إذ تؤثر تكلفة التمويل وعوائد
          السندات الأمريكية واتجاه الدولار
          على تقييمات الأصول المالية
          وتدفقات رؤوس الأموال حول العالم.

        </Paragraph>

        <MarketImpactTable />

        <SubHeading>

          تأثير الفائدة الأمريكية على الدولار في 2027

        </SubHeading>

        <Paragraph>

          قد يدعم استمرار ارتفاع الفائدة
          جاذبية الأصول المقومة بالدولار،
          خاصة إذا اتجهت البنوك المركزية
          الأخرى نحو سياسات نقدية أكثر
          تيسيراً.
          لكن صعود الدولار ليس نتيجة
          حتمية، لأن الأسواق قد تكون
          استوعبت توقعات التشديد مسبقاً.

        </Paragraph>

        <Paragraph>

          لمعرفة العوامل الأخرى المؤثرة
          على العملة الأمريكية، يمكن
          الاطلاع على تحليل{" "}

          <InternalLink href={LINKS.dollar}>

            توقعات الدولار الأمريكي 2027

          </InternalLink>.

        </Paragraph>

        <SubHeading>

          تأثير الفائدة الأمريكية على الذهب والفضة

        </SubHeading>

        <Paragraph>

          لا يوفر الذهب عائداً دورياً
          مثل السندات، ولذلك قد يؤدي
          ارتفاع العوائد الحقيقية إلى
          زيادة تكلفة الفرصة البديلة
          للاحتفاظ به.
          لكن ارتفاع التضخم أو المخاطر
          المالية والجيوسياسية قد يدعم
          الطلب على الذهب رغم ارتفاع الفائدة.

        </Paragraph>

        <Paragraph>

          ويمكن فهم العلاقة بصورة أوسع
          من خلال تحليل{" "}

          <InternalLink href={LINKS.goldFed}>

            تأثير قرارات الفيدرالي على الذهب

          </InternalLink>{" "}

          ودراسة{" "}

          <InternalLink href={LINKS.goldDollar}>

            العلاقة بين الذهب والدولار الأمريكي

          </InternalLink>{" "}

          بالإضافة إلى تحليل{" "}

          <InternalLink href={LINKS.goldInflation}>

            تأثير التضخم الأمريكي على أسعار الذهب

          </InternalLink>.

        </Paragraph>

        <SubHeading>

          تأثير الفائدة على النفط والأسهم

        </SubHeading>

        <Paragraph>

          قد تؤدي الفائدة المرتفعة إلى
          زيادة تكاليف تمويل الشركات
          وإضعاف بعض مكونات الطلب الاقتصادي،
          مما يؤثر على الأسهم والطاقة.
          ومع ذلك، تظل أرباح الشركات
          وإمدادات النفط والعوامل الجيوسياسية
          محددات مهمة لحركة هذه الأسواق.

        </Paragraph>

        <SubHeading>

          تأثير قرارات الفيدرالي على سوق الفوركس

        </SubHeading>

        <Paragraph>

          تتأثر أزواج العملات بالفروق بين
          السياسات النقدية للدول، وليس
          بسعر الفائدة الأمريكية وحده.
          ولهذا قد تختلف استجابة اليورو
          والين والإسترليني لقرار الفيدرالي
          تبعاً لتوقعات البنوك المركزية الأخرى.

        </Paragraph>

        <Paragraph>

          يمكن متابعة الفروق النقدية عبر
          صفحة{" "}

          <InternalLink href={LINKS.interestRates}>

            أسعار الفائدة العالمية

          </InternalLink>{" "}

          والتعرف على خصائص العملات الرئيسية
          من خلال دليل{" "}

          <InternalLink href={LINKS.strongestCurrencies}>

            أقوى العملات في العالم

          </InternalLink>.

        </Paragraph>

        <RelatedForecasts />

        <BrokerShowcase brokers={brokers} />

      </ArticleSection>

      {/* =====================================================
          SECTION 11 — MONITORING THE FED
      ===================================================== */}

      <ArticleSection
        id="monitoring-fed"
        title="كيف تتابع قرارات الفيدرالي الأمريكي خلال 2027؟"
      >

        <Paragraph>

          لا يكفي متابعة قرار الفائدة
          وحده لفهم اتجاه الأسواق.
          فمن المهم أيضاً قراءة بيان
          السياسة النقدية والتوقعات الاقتصادية
          وتصريحات مسؤولي الفيدرالي،
          ومقارنة النتائج بتوقعات الأسواق.

        </Paragraph>

        <Paragraph>

          وتصدر العديد من المؤشرات الاقتصادية
          الأمريكية خلال{" "}

          <InternalLink href={LINKS.newYork}>

            جلسة نيويورك في الفوركس

          </InternalLink>،

          حيث يمكن أن ترتفع التقلبات
          وتتغير السيولة وفروق الأسعار،
          خصوصاً عند صدور بيانات غير متوقعة.

        </Paragraph>

        <MonitoringTools />

        <Paragraph>

          تجمع هذه الأدوات بين متابعة
          أسعار الفائدة والبيانات الاقتصادية
          ومواعيد نشاط الأسواق،
          مما يساعد القارئ على متابعة
          التطورات التي قد تغير توقعات
          السياسة النقدية خلال العام.

        </Paragraph>

      </ArticleSection>

      {/* =====================================================
          SECTION 12 — FAQ
      ===================================================== */}

      <ArticleSection
        id="faq"
        title="الأسئلة الشائعة حول توقعات الفائدة الأمريكية 2027"
      >

        <div className="space-y-3">

          {faqs.map((faq) => (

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
          SECTION 13 — CONCLUSION
      ===================================================== */}

      <ArticleSection
        id="conclusion"
        title="خلاصة توقعات أسعار الفائدة الأمريكية 2027"
      >

        <Paragraph>

          تشير التوقعات الرسمية الصادرة
          في ديسمبر 2026 إلى أن مسار
          الفائدة الأمريكية قد يظل
          متشدداً خلال 2027، مع وسيط
          توقعات يبلغ 4.625% في نهاية
          العام، وتوقعات باستمرار التضخم
          فوق المستوى المستهدف.

        </Paragraph>

        <Paragraph>

          وترى القراءة التحليلية لبروكر العرب
          أن استمرار التضخم وتماسك النمو
          قد يدعمان بقاء الفائدة مرتفعة،
          بينما يمثل ضعف التوظيف وتباطؤ
          النشاط الاقتصادي وتراجع ضغوط
          الأسعار عوامل قد تؤدي إلى
          إعادة تقييم هذا المسار.

        </Paragraph>

        <Paragraph>

          وتبقى متابعة البيانات الاقتصادية
          وقرارات الفيدرالي الفعلية أكثر
          أهمية من الاعتماد على أي توقع
          منفرد، خصوصاً عند تقييم مستقبل
          الدولار والذهب وأسواق العملات
          خلال عام 2027.

        </Paragraph>

        <SubHeading>

          المصادر الرسمية

        </SubHeading>

        <ArticleSources />

        <Note title="تنبيه بشأن التوقعات ومخاطر التداول">

          هذا التحليل لأغراض تعليمية
          ومعلوماتية فقط، ولا يمثل توصية
          استثمارية أو ضماناً لمسار أسعار
          الفائدة أو الأصول المالية.
          تتغير التوقعات مع الظروف الاقتصادية،
          وينطوي تداول الفوركس وعقود الفروقات
          على مخاطر مرتفعة قد تؤدي إلى
          خسارة رأس المال.

        </Note>

      </ArticleSection>

    </ArticleLayout>
  );
}